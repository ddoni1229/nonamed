// nonamed · 매출·매입 입력 매크로 AI (Supabase Edge Function: nm-macro-ai)
// 고객이 말로 적은 매크로 → 이름만 뽑은 설계도(spec). 거래처·품목 코드는 화면이 직접 찾는다.
// AI에게는 요청 문장과 '칸 이름 목록'만 보낸다. 거래처·품목 목록이나 거래 자료는 보내지 않는다.
// 필요한 비밀값: ANTHROPIC_API_KEY (Supabase › Edge Functions › Secrets 에서 직접 넣기)
import { createClient } from "jsr:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const MODEL = "claude-haiku-5-5";
const tool = (targets: string[], pfields: string[]) => ({
  name: "make_macro",
  description: "매출·매입 입력 매크로를 만든다. 반드시 이 도구를 한 번 호출해 답한다.",
  input_schema: {
    type: "object",
    properties: {
      anyPartner: { type: "boolean", description: "특정 거래처가 아니라 '거래처가 입력되면/아무 거래처' 이면 true" },
      partner: { type: "string", description: "조건 거래처 이름(사용자가 쓴 그대로). anyPartner 면 빈 문자열" },
      partnerCode: { type: "string", description: "사용자가 거래처 코드를 적었으면 그 코드 그대로, 아니면 빈 문자열" },
      items: { type: "array", description: "넣을 품목", items: { type: "object", properties: { code: { type: "string", description: "사용자가 품목 코드를 적었으면 그대로, 아니면 빈 문자열" }, name: { type: "string" }, qty: { type: "number" }, price: { type: "number", description: "단가를 말했을 때만, 아니면 0" } }, required: ["code", "name", "qty", "price"] } },
      fills: { type: "array", description: "칸 채우기", items: { type: "object", properties: {
        target: { type: "string", enum: ["담당자", ...targets], description: "채울 칸" },
        src: { type: "string", enum: ["partner", "text", "today"], description: "partner 거래처 정보 · text 직접 쓴 값 · today 오늘 날짜" },
        field: { type: "string", enum: ["", ...pfields], description: "src=partner 일 때 거래처 항목" },
        value: { type: "string", description: "src=text 일 때 넣을 값" } }, required: ["target", "src", "field", "value"] } },
      when: { type: "array", items: { type: "string" }, description: "거래처 말고 다른 조건을 짧은 한국어로 하나씩: '매주 화요일', '평일', '매월 1일', '말일', '2026-12-24', '담당자가 김철수면', '상태가 주문이면', '<칸 이름>이 <값>이면'. 없으면 빈 배열" },
      manual: { type: "boolean", description: "'버튼으로', '눌렀을 때만' 처럼 자동 실행이 아니면 true" },
      reply: { type: "string", description: "요청을 그대로 못 만들 때만 한국어 한 문장, 아니면 빈 문자열" },
    },
    required: ["anyPartner", "partner", "partnerCode", "when", "items", "fills", "manual", "reply"],
  },
});

// AI 키 고르기: 내 키 > 회사 키 > nonamed 기본(ANTHROPIC_API_KEY, 회사 하루 한도). 회사·개인 키는 Vault 에서 서버 권한으로만 꺼냄
async function pickOwnKey(req: Request, sb: any, company: string): Promise<{ key: string; src: string } | null> {
  try {
    const svc = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || Deno.env.get("SUPABASE_SECRET_KEY");
    const tok = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    if (!svc || !tok || !company) return null;
    const u = await sb.auth.getUser(tok);
    const uid = u && u.data && u.data.user ? u.data.user.id : "";
    if (!uid) return null;
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, svc, { auth: { persistSession: false } });
    const r = await admin.rpc("nm_ai_key_pick", { p_cid: company, p_uid: uid });
    const row = !r.error && Array.isArray(r.data) ? r.data[0] : null;
    return row && row.key ? { key: String(row.key), src: String(row.src || "") } : null;
  } catch (_) { return null; }
}
const takeUse = (sb: any, company: string, kind: string, own: boolean) =>
  own ? sb.rpc("nm_ai_take", { p_company: company, p_kind: kind, p_own: true }) : sb.rpc("nm_ai_take", { p_company: company, p_kind: kind });
const takeErr = (e: any) => { const m = (e && e.message) || ""; return json({ error: /NM_AI_LIMIT/.test(m) ? "NM_AI_LIMIT" : /NM_NOT_MEMBER/.test(m) ? "NM_NOT_MEMBER" : m }, /NM_AI_LIMIT/.test(m) ? 429 : 403); };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try {
    const base = Deno.env.get("ANTHROPIC_API_KEY") || "";
    const body = await req.json().catch(() => ({}));
    const text = String(body.text || "").slice(0, 300).trim();
    const company = String(body.company || "");
    if (!text) return json({ error: "NM_AI_EMPTY" }, 400);
    const pub = req.headers.get("apikey") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || Deno.env.get("SUPABASE_ANON_KEY") || "";
    if (!req.headers.get("Authorization")) return json({ error: "NM_NO_LOGIN" }, 401);
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, pub, { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } });
    let own = await pickOwnKey(req, sb, company);
    if (!own && !base) return json({ error: "NM_AI_NO_KEY" }, 500);
    let take = await takeUse(sb, company, "macro", !!own);
    if (take.error) return takeErr(take.error);
    const arr = (x: unknown) => (Array.isArray(x) ? x.map(String).map((s) => s.slice(0, 30)).slice(0, 40) : []);
    const targets = arr(body.targets), pfields = arr(body.pfields);
    const system = [
      "너는 한국 중소기업 ERP(nonamed)의 매출·매입 입력 매크로 도우미다. make_macro 도구를 정확히 한 번 호출한다.",
      "매크로 = 조건(거래처) + 할 일(품목 넣기, 칸 채우기). 이름은 사용자가 쓴 그대로 옮기고, 코드는 사용자가 적은 것만 그대로 옮긴다(만들지 않는다). 같은 이름이 여러 개일 수 있어 코드가 기준이다.",
      "채울 수 있는 칸: 담당자, " + (targets.join(", ") || "(추가 칸 없음)") + ". 거래처 항목: " + pfields.join(", ") + ".",
      "'개', '박스' 같은 단위 말은 빼고 수량만 숫자로. 수량을 말하지 않으면 1.",
    ].join("\n");
    const call = (k: string) => fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": k, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: 600, system, tools: [tool(targets, pfields)], tool_choice: { type: "tool", name: "make_macro" }, messages: [{ role: "user", content: text }] }),
    });
    let r = await call(own ? own.key : base);
    let note = "";
    // 연결한 키가 안 되면(잘못된 키·잔액 없음) 기본 AI로 한 번 더 — 하루 한도 적용
    if (own && (r.status === 401 || r.status === 403 || r.status === 400 && (await r.clone().text()).includes("credit"))) {
      if (!base) return json({ error: "NM_AI_KEY_BAD" }, 502);
      take = await takeUse(sb, company, "macro", false);
      if (take.error) return takeErr(take.error);
      own = null; note = "연결한 AI 키가 맞지 않아 기본 AI로 했습니다";
      r = await call(base);
    }
    const out = await r.json();
    if (!r.ok) return json({ error: "NM_AI_UPSTREAM", detail: out && out.error && out.error.message }, 502);
    const use = (out.content || []).find((c: { type: string; name?: string }) => c.type === "tool_use" && c.name === "make_macro");
    if (!use) return json({ error: "NM_AI_NO_SPEC" }, 502);
    return json({ spec: use.input, left: take.data, src: own ? own.src : "base", note });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
