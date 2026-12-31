// nonamed · 대시보드 위젯 AI (Supabase Edge Function: nm-widget-ai)
// 고객이 말로 적은 요청 → 위젯 설계도(spec) JSON.
// AI에게는 '칸 이름 목록'과 요청 문장만 보낸다. 거래 금액 같은 실제 데이터는 보내지 않는다.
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
// 메뉴·칸 목록은 화면이 보내 줌 (body.catalog). 항목이 늘어도 이 함수는 다시 배포할 필요 없음.
// catalog = { 메뉴: { 기간: bool, 묶기: [칸], 값: [숫자 칸…, "건수"], 조건: ["칸=값"] } } — 자료(금액)는 없음
type Cat = Record<string, { 기간: boolean; 칸: string[]; 묶기: string[]; 값: string[]; 조건: string[] }>;
const clean = (c: unknown): Cat => {
  const out: Cat = {};
  if (!c || typeof c !== "object") return out;
  for (const [m, v] of Object.entries(c as Record<string, any>).slice(0, 30)) {
    const arr = (x: unknown) => (Array.isArray(x) ? x.map(String).map((s) => s.slice(0, 40)).slice(0, 80) : []);
    out[String(m).slice(0, 20)] = { 기간: !!v?.기간, 칸: arr(v?.칸), 묶기: arr(v?.묶기), 값: arr(v?.값), 조건: arr(v?.조건) };
  }
  return out;
};
const toolFor = (menus: string[]) => ({
  name: "make_widget",
  description: "대시보드 위젯 설계도를 만든다. 반드시 이 도구를 한 번 호출해 답한다.",
  input_schema: {
    type: "object",
    properties: {
      menu: { type: "string", enum: menus, description: "데이터를 가져올 메뉴" },
      period: { type: "string", enum: ["오늘", "이번주", "이번달", "올해"], description: "기간 (기간 없는 메뉴는 무시됨)" },
      group: { type: "string", description: "묶을 칸 — 그 메뉴의 '묶기' 목록에 있는 이름 그대로(괄호 앞 이름). 묶지 않고 숫자 하나면 빈 문자열" },
      value: { type: "string", description: "보여줄 값 — 그 메뉴의 '값' 목록에 있는 이름 그대로" },
      agg: { type: "string", enum: ["합계", "평균", "최대", "최소"], description: "값 계산 방법 (건수면 합계)" },
      filter: { type: "string", description: "조건 — 그 메뉴의 '조건' 목록 중 하나 그대로, 없으면 빈 문자열" },
      top: { type: "integer", enum: [0, 3, 5, 10], description: "상위 몇 개 (0 = 전체). 월·주·일·요일로 묶으면 보통 0" },
      shape: { type: "string", enum: ["table", "hbar", "vbar", "list", "card", "calendar", "btn"], description: "table 라인별 표(내역·조회), hbar 가로 막대, vbar 세로 막대(추이), list 목록, card 숫자 하나, calendar 달력(날짜별 값·일정), btn 입력 버튼만" },
      cols: { type: "array", items: { type: "string" }, description: "table 일 때 보여줄 칸 — 그 메뉴의 '칸' 목록 이름 그대로, 사용자가 적은 순서대로" },
      size: { type: "integer", enum: [1, 2, 4], description: "가로 칸 수 (보통 2, 추이·표는 4, 숫자 카드는 1)" },
      title: { type: "string", description: "위젯 이름, 한국어 20자 안팎" },
      reply: { type: "string", description: "요청을 그대로 못 들어줄 때만 한국어 한 문장. 그 외에는 빈 문자열" },
    },
    required: ["menu", "period", "group", "value", "agg", "filter", "top", "shape", "cols", "size", "title", "reply"],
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

    // 로그인한 사람으로 서버 함수 호출 → 회사 구성원 확인 + 하루 사용 횟수 차감
    // 공개 키: 화면이 보낸 apikey(publishable) 우선, 없으면 Supabase 기본값
    const pub = req.headers.get("apikey") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || Deno.env.get("SUPABASE_ANON_KEY") || "";
    if (!req.headers.get("Authorization")) return json({ error: "NM_NO_LOGIN" }, 401);
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, pub, {
      global: { headers: { Authorization: req.headers.get("Authorization") || "" } },
    });
    let own = await pickOwnKey(req, sb, company);
    if (!own && !base) return json({ error: "NM_AI_NO_KEY" }, 500);
    let take = await takeUse(sb, company, "widget", !!own);
    if (take.error) return takeErr(take.error);

    const MENUS = clean(body.catalog);
    if (!Object.keys(MENUS).length) return json({ error: "NM_AI_NO_CATALOG" }, 400);
    const catalog = Object.entries(MENUS).map(([m, v]) =>
      `- ${m}${v.기간 ? " (기간 사용)" : " (기간 없음)"}\n  칸: ${v.칸.join(", ")}\n  묶기: ${v.묶기.join(", ")}\n  값: ${v.값.join(", ")}${v.조건.length ? "\n  조건: " + v.조건.join(", ") : ""}`).join("\n");
    const current = body.current && typeof body.current === "object" ? body.current : null;
    const system = [
      "너는 한국 중소기업 ERP(nonamed) 대시보드의 위젯 설계 도우미다.",
      "사용자 요청을 읽고 make_widget 도구를 정확히 한 번 호출한다. 다른 말은 하지 않는다.",
      "쓸 수 있는 메뉴와 칸은 아래 목록뿐이다. 목록에 없는 칸이 필요하면 가장 가까운 것으로 만들고 reply 에 한 문장으로 알린다.",
      catalog,
      "묶기의 '건별'은 합치지 않고 전표 한 건씩 보여주는 것(내역·목록·기록). '월·주·일·요일'은 날짜로 묶는 것. 괄호 안은 회사가 바꾼 화면 이름이니 사용자가 그 이름으로 말해도 알아듣고, 답에는 괄호 앞 이름을 쓴다.",
      "규칙: '내역'·'조회'·'라인별'처럼 줄마다 보고 싶으면 shape table + cols(사용자가 말한 칸 순서) + top 10 — 묶지 않는다. '금액'은 합계금액(또는 금액). 날짜로 묶으면 shape 은 vbar, top 은 0. 미수금·미지급금·재고 부족은 list 가 기본. '얼마', '합계', '총' 처럼 숫자 하나면 group 빈 문자열 + card.",
      "'평균', '가장 큰' 같은 말은 agg 로. '완료된', '면세', '방문' 처럼 조건 목록의 값이 나오면 filter 로.",
      "title 은 화면에 보일 짧은 한국어 이름. 예: '이번 달 거래처별 매출 상위 5'.",
      current ? "지금 위젯 설계도가 있다. 사용자의 말은 이걸 고쳐 달라는 요청이다. 말한 부분만 바꾸고 나머지는 유지한다:\n" + JSON.stringify(current) : "",
    ].filter(Boolean).join("\n");

    const call = (k: string) => fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": k, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: 600, system, tools: [toolFor(Object.keys(MENUS))], messages: [{ role: "user", content: text }] }),
    });
    let r = await call(own ? own.key : base);
    let note = "";
    // 연결한 키가 안 되면(잘못된 키·잔액 없음) 기본 AI로 한 번 더 — 하루 한도 적용
    if (own && (r.status === 401 || r.status === 403 || r.status === 400 && (await r.clone().text()).includes("credit"))) {
      if (!base) return json({ error: "NM_AI_KEY_BAD" }, 502);
      take = await takeUse(sb, company, "widget", false);
      if (take.error) return takeErr(take.error);
      own = null; note = "연결한 AI 키가 맞지 않아 기본 AI로 했습니다";
      r = await call(base);
    }
    const out = await r.json();
    if (!r.ok) return json({ error: "NM_AI_UPSTREAM", detail: out && out.error && out.error.message }, 502);
    const use = (out.content || []).find((c: { type: string; name?: string }) => c.type === "tool_use" && c.name === "make_widget");
    let spec = use ? use.input : null;
    if (!spec) {
      const t = (out.content || []).filter((c: { type: string }) => c.type === "text").map((c: { text: string }) => c.text).join("");
      const m = t.match(/\{[\s\S]*\}/);
      if (m) { try { spec = JSON.parse(m[0]); } catch { spec = null; } }
    }
    if (!spec) return json({ error: "NM_AI_NO_SPEC" }, 502);
    // 최종 확인은 화면(wFix)이 카탈로그로 다시 함
    if (!MENUS[spec.menu]) spec.menu = Object.keys(MENUS)[0];
    if (note && !spec.reply) spec.reply = note;
    return json({ spec, left: take.data, src: own ? own.src : "base", note });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
