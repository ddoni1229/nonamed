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
const MENUS: Record<string, { groups: string[]; values: string[]; period: boolean }> = {
  매출: { groups: ["거래처", "품목", "담당자", "월", "일"], values: ["합계금액", "공급가액", "수량", "건수"], period: true },
  매입: { groups: ["거래처", "품목", "담당자", "월", "일"], values: ["합계금액", "공급가액", "수량", "건수"], period: true },
  입출금: { groups: ["거래처", "구분", "월", "일"], values: ["금액", "건수"], period: true },
  미수금: { groups: ["거래처"], values: ["금액"], period: false },
  재고: { groups: ["품목"], values: ["현재고"], period: false },
};
const ALL_GROUPS = [...new Set(Object.values(MENUS).flatMap((m) => m.groups))];
const ALL_VALUES = [...new Set(Object.values(MENUS).flatMap((m) => m.values))];

const TOOL = {
  name: "make_widget",
  description: "대시보드 위젯 설계도를 만든다. 반드시 이 도구를 한 번 호출해 답한다.",
  input_schema: {
    type: "object",
    properties: {
      menu: { type: "string", enum: Object.keys(MENUS), description: "데이터를 가져올 메뉴" },
      period: { type: "string", enum: ["오늘", "이번주", "이번달", "올해"], description: "기간 (미수금·재고는 무시됨)" },
      group: { type: "string", enum: ALL_GROUPS, description: "묶을 칸. 메뉴별로 쓸 수 있는 값만" },
      value: { type: "string", enum: ALL_VALUES, description: "보여줄 값. 메뉴별로 쓸 수 있는 값만" },
      top: { type: "integer", enum: [0, 3, 5, 10], description: "상위 몇 개 (0 = 전체). 월·일로 묶으면 보통 0" },
      shape: { type: "string", enum: ["hbar", "vbar", "list", "card"], description: "hbar 가로 막대, vbar 세로 막대(추이), list 목록, card 숫자 하나" },
      size: { type: "integer", enum: [1, 2, 4], description: "가로 칸 수 (보통 2, 추이·표는 4, 숫자 카드는 1)" },
      title: { type: "string", description: "위젯 이름, 한국어 20자 안팎" },
      reply: { type: "string", description: "요청을 그대로 못 들어줄 때만 한국어 한 문장. 그 외에는 빈 문자열" },
    },
    required: ["menu", "period", "group", "value", "top", "shape", "size", "title", "reply"],
  },
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try {
    const key = Deno.env.get("ANTHROPIC_API_KEY");
    if (!key) return json({ error: "NM_AI_NO_KEY" }, 500);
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
    const take = await sb.rpc("nm_ai_take", { p_company: company, p_kind: "widget" });
    if (take.error) {
      const m = take.error.message || "";
      return json({ error: /NM_AI_LIMIT/.test(m) ? "NM_AI_LIMIT" : /NM_NOT_MEMBER/.test(m) ? "NM_NOT_MEMBER" : m }, /NM_AI_LIMIT/.test(m) ? 429 : 403);
    }

    const catalog = Object.entries(MENUS).map(([m, v]) =>
      `- ${m}: 묶기 [${v.groups.join(", ")}] · 값 [${v.values.join(", ")}]${v.period ? " · 기간 사용" : " · 기간 없음"}`).join("\n");
    const current = body.current && typeof body.current === "object" ? body.current : null;
    const system = [
      "너는 한국 중소기업 ERP(nonamed) 대시보드의 위젯 설계 도우미다.",
      "사용자 요청을 읽고 make_widget 도구를 정확히 한 번 호출한다. 다른 말은 하지 않는다.",
      "쓸 수 있는 메뉴와 칸은 아래 목록뿐이다. 목록에 없는 칸이 필요하면 가장 가까운 것으로 만들고 reply 에 한 문장으로 알린다.",
      catalog,
      "규칙: 월·일로 묶으면 shape 은 vbar, top 은 0. 미수금·재고는 list 가 기본. '얼마', '합계', '총' 처럼 숫자 하나면 card.",
      "title 은 화면에 보일 짧은 한국어 이름. 예: '이번 달 거래처별 매출 상위 5'.",
      current ? "지금 위젯 설계도가 있다. 사용자의 말은 이걸 고쳐 달라는 요청이다. 말한 부분만 바꾸고 나머지는 유지한다:\n" + JSON.stringify(current) : "",
    ].filter(Boolean).join("\n");

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: 600, system, tools: [TOOL], messages: [{ role: "user", content: text }] }),
    });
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
    // 메뉴에 맞지 않는 칸은 바로잡기
    const M = MENUS[spec.menu] || MENUS["매출"];
    if (!MENUS[spec.menu]) spec.menu = "매출";
    if (!M.groups.includes(spec.group)) spec.group = M.groups[0];
    if (!M.values.includes(spec.value)) spec.value = M.values[0];
    return json({ spec, left: take.data });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
