// dashboard.jsx — nonamed 대시보드 (기본은 빈 화면 · 사람마다 위젯을 만들어 붙임)
// 데이터: window.HANA (dashdata.js). 기준일 = 매출·매입 전표의 가장 최근 날짜(없으면 오늘).

const { useState, useEffect, useMemo, useRef } = React;
const H = window.HANA;

/* ── 날짜 도우미 ───────────────────────── */
const dPad = (n) => String(n).padStart(2, "0");
const dKey = (d) => d.getFullYear() + "-" + dPad(d.getMonth() + 1) + "-" + dPad(d.getDate());
const dParse = (s) => { const [y, m, d] = String(s).slice(0, 10).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const dAdd = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
const won = (n) => Math.round(n || 0).toLocaleString("ko-KR");
const DB_PERIODS = ["오늘", "이번주", "이번달", "올해"];

function periodRange(p, a) {
  const y = a.getFullYear(), m = a.getMonth();
  if (p === "오늘") return [a, a, dAdd(a, -1), dAdd(a, -1)];
  if (p === "이번주") { const s = dAdd(a, -((a.getDay() + 6) % 7)); return [s, dAdd(s, 6), dAdd(s, -7), dAdd(s, -1)]; }
  if (p === "올해") return [new Date(y, 0, 1), new Date(y, 11, 31), new Date(y - 1, 0, 1), new Date(y - 1, 11, 31)];
  return [new Date(y, m, 1), new Date(y, m + 1, 0), new Date(y, m - 1, 1), new Date(y, m, 0)];
}
const inRange = (date, s, e) => { const k = String(date).slice(0, 10); return k >= dKey(s) && k <= dKey(e); };
const chg = (cur, prev) => !prev ? (cur ? "이전 기간 거래 없음" : "거래 없음") : "이전 기간 대비 " + ((cur - prev) / prev * 100 >= 0 ? "+" : "") + ((cur - prev) / prev * 100).toFixed(1) + "%";
const niceMax = (v) => { if (!v) return 10000; const p = Math.pow(10, Math.floor(Math.log10(v))); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; };
const docHref = (d) => (d.id.startsWith("S-") ? "매출관리.html" : d.id.startsWith("P-") ? "매입관리.html" : "입출금관리.html") + "?q=" + encodeURIComponent(d.id);
const docSummary = (d) => d.lines && d.lines.length ? d.lines[0].name + (d.lines.length > 1 ? " 외 " + (d.lines.length - 1) + "건" : "") : (d.memo || "");

const ic = (path, size = 16, sw = 1.4) => <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true"><path d={path} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" /></svg>;
const IC = {
  search: "M7 12A5 5 0 107 2a5 5 0 000 10zM11 11l3.5 3.5",
  chev: "M4 6l4 4 4-4",
  left: "M10 3.5L5.5 8l4.5 4.5",
  right: "M6 3.5L10.5 8 6 12.5",
  reset: "M3 8a5 5 0 109-3M12 2v3H9",
  plus: "M8 3v10M3 8h10",
};

/* 소셜 가입 직후 첫 로그인 — 회사 정보 입력 팝업 (나중에 가능) */
function ProfileSetupModal({ onClose }) {
  let s = {}; try { s = JSON.parse(localStorage.getItem("nonamed.session.v1")) || {}; } catch (e) {}
  const [f, setF] = useState({ company: "", ceo: s.ceo || "", biz: "", phone: "" });
  const [err, setErr] = useState("");
  const dg = (v) => String(v || "").replace(/\D/g, "");
  const fmtBiz = (v) => { const d = dg(v).slice(0, 10); return d.length > 5 ? d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d; };
  const fmtPh = (v) => { const d = dg(v).slice(0, 11); return d.length > 7 ? d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d; };
  const later = () => { try { localStorage.setItem("nonamed.session.v1", JSON.stringify({ ...s, needsProfile: false, profileSkipped: true })); } catch (e) {} onClose(); };
  const save = (e) => {
    e && e.preventDefault(); setErr("");
    if (!f.company.trim()) return setErr("회사명을 입력해 주세요.");
    if (f.biz && dg(f.biz).length !== 10) return setErr("사업자등록번호 10자리를 확인해 주세요.");
    try {
      const users = JSON.parse(localStorage.getItem("nonamed.users.v1")) || [];
      localStorage.setItem("nonamed.users.v1", JSON.stringify(users.map(u => u.id === s.id ? { ...u, company: f.company.trim(), ceo: f.ceo.trim() || u.ceo, biz: f.biz, phone: f.phone } : u)));
      localStorage.setItem("nonamed.session.v1", JSON.stringify({ ...s, company: f.company.trim(), ceo: f.ceo.trim() || s.ceo, needsProfile: false }));
    } catch (e) {}
    onClose(true);
  };
  useEffect(() => { const fn = (e) => { if (e.key === "Escape") later(); }; window.addEventListener("keydown", fn); return () => window.removeEventListener("keydown", fn); }, []);
  const fld = (k, label, fmt, extra) => (
    <label className="psm-fld"><span>{label}</span><input value={f[k]} onChange={(e) => setF(p => ({ ...p, [k]: fmt ? fmt(e.target.value) : e.target.value }))} {...extra} /></label>
  );
  return (
    <div className="psm-root" role="dialog" aria-modal="true">
      <div className="psm-scrim" />
      <form className="psm" onSubmit={save}>
        <h2>환영합니다{s.ceo ? `, ${s.ceo}님` : ""}</h2>
        <p>회사 정보를 입력하면 거래명세서·세금계산서에 자동으로 들어갑니다. 나중에 입력해도 됩니다.</p>
        <div className="psm-grid">
          {fld("company", "회사명 *", null, { autoFocus: true })}
          {fld("ceo", "대표자")}
          {fld("biz", "사업자등록번호", fmtBiz, { inputMode: "numeric", className: "is-mono" })}
          {fld("phone", "휴대폰", fmtPh, { inputMode: "numeric", className: "is-mono" })}
        </div>
        {err ? <div className="psm-err">{err}</div> : null}
        <div className="psm-foot"><button type="button" className="psm-btn" onClick={later}>나중에</button><button type="submit" className="psm-btn is-pri">저장 <kbd>F8</kbd></button></div>
      </form>
    </div>
  );
}

/* ── 상단: 검색 · 입력 버튼 · 계정 ───────────── */
function DbTop({ q, setQ }) {
  const ref = useRef(null);
  useEffect(() => {
    const fn = (e) => {
      const a = document.activeElement, typing = a && /input|textarea|select/i.test(a.tagName);
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ref.current && ref.current.focus(); return; }
      if (e.key === "/" && !typing) { e.preventDefault(); ref.current && ref.current.focus(); }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);
  return (
    <header className="db-top">
      <label className="db-search">
        {ic(IC.search, 15)}
        <span className="db-sr">통합 검색</span>
        <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="거래처 · 품목 검색" autoComplete="off" spellCheck={false} />
        {q ? <button type="button" className="db-clear" onClick={() => setQ("")} aria-label="검색어 지우기">✕</button> : <kbd>Ctrl K</kbd>}
      </label>
      <div className="db-grow" />
      <a className="db-btn is-main" href="매출관리.html?new=1">매출 입력</a>
      <a className="db-btn" href="매입관리.html?new=1">매입 입력</a>
      {window.AccountMenu ? <window.AccountMenu className="db-user" /> : null}
    </header>
  );
}


/* ══════════════════════════════════════════════════════════════
   대시보드 위젯 — 기본값은 빈 대시보드. 사람마다 위젯을 만들어 붙임.
   저장: nonamed.dash.widgets.v1 (개인 설정 · 서버 동기화 · 템플릿에 담으면 새 회사 시작값)
   위젯 설계도(spec): { id, title, menu, period, group, value, top, shape, size }
   '만들기'는 지금은 이 화면 안의 문장 해석기로 만들고, AI 연결 뒤에는 같은 spec 을 AI가 만들어 줌.
   ══════════════════════════════════════════════════════════════ */
const W_KEY = "nonamed.dash.widgets.v1";
const W_MENUS = {
  매출: { groups: ["거래처", "품목", "담당자", "월", "일"], values: ["합계금액", "공급가액", "수량", "건수"], period: true },
  매입: { groups: ["거래처", "품목", "담당자", "월", "일"], values: ["합계금액", "공급가액", "수량", "건수"], period: true },
  입출금: { groups: ["거래처", "구분", "월", "일"], values: ["금액", "건수"], period: true },
  미수금: { groups: ["거래처"], values: ["금액"], period: false },
  재고: { groups: ["품목"], values: ["현재고"], period: false },
};
const W_SHAPES = { hbar: "가로 막대", vbar: "세로 막대", list: "목록", card: "숫자 카드" };
const W_TOPS = { 3: "상위 3", 5: "상위 5", 10: "상위 10", 0: "전체" };
const W_SIZES = { 1: "1칸", 2: "2칸", 4: "4칸" };
const wRead = () => { try { const v = JSON.parse(localStorage.getItem(W_KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
const wWrite = (v) => { try { localStorage.setItem(W_KEY, JSON.stringify(v)); } catch (e) {} };
const wId = () => "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

function wFix(sp) {
  const m = W_MENUS[sp.menu] ? sp.menu : "매출", M = W_MENUS[m];
  const s = { ...sp, menu: m };
  if (!M.groups.includes(s.group)) s.group = M.groups[0];
  if (!M.values.includes(s.value)) s.value = M.values[0];
  if (!W_PERIOD_OK(s.period)) s.period = "이번달";
  if (!(String(s.top) in W_TOPS)) s.top = 5;
  if (!W_SHAPES[s.shape]) s.shape = "hbar";
  if (!W_SIZES[s.size]) s.size = 2;
  return s;
}
function W_PERIOD_OK(p) { return DB_PERIODS.includes(p); }
function wTitle(s) {
  if (s.menu === "미수금") return "미수금 거래처" + (s.top ? " 상위 " + s.top : "");
  if (s.menu === "재고") return "재고 부족 품목";
  const per = s.period === "이번달" ? "이번 달" : s.period === "이번주" ? "이번 주" : s.period;
  const by = s.group === "월" ? "월별" : s.group === "일" ? "일별" : s.group + "별";
  const val = s.value === "합계금액" || s.value === "금액" ? "" : " " + s.value;
  return per + " " + by + " " + s.menu + val + (s.top && s.group !== "월" && s.group !== "일" ? " 상위 " + s.top : "");
}

/* 문장 → 설계도 (찾은 것만 돌려줌. '고쳐 달라고 하기'는 이걸 지금 설계도에 덮어씀) */
function wParse(text) {
  const t = String(text || "").replace(/\s+/g, " ");
  const o = {};
  if (/미수|받을\s?돈|외상/.test(t)) o.menu = "미수금";
  else if (/재고|부족|품절/.test(t)) o.menu = "재고";
  else if (/입금|출금|입출금|수금|지급/.test(t)) o.menu = "입출금";
  else if (/매입|구매|사입/.test(t)) o.menu = "매입";
  else if (/매출|판매|팔린/.test(t)) o.menu = "매출";
  if (/오늘|금일/.test(t)) o.period = "오늘";
  else if (/이번\s?주|금주|주간/.test(t)) o.period = "이번주";
  else if (/올해|금년|연간|1년|일년/.test(t)) o.period = "올해";
  else if (/이번\s?달|이달|금월|월간/.test(t)) o.period = "이번달";
  if (/품목|상품|제품/.test(t)) o.group = "품목";
  else if (/담당|직원|사원|영업자/.test(t)) o.group = "담당자";
  else if (/월별|달별|매월|추이|흐름/.test(t)) { o.group = "월"; if (!o.period) o.period = "올해"; }
  else if (/일별|날짜별|매일/.test(t)) o.group = "일";
  else if (/입금.*출금|출금.*입금|구분/.test(t)) o.group = "구분";
  else if (/거래처|업체|고객/.test(t)) o.group = "거래처";
  if (/건수|몇\s?건|횟수/.test(t)) o.value = "건수";
  else if (/수량|몇\s?개|갯수|개수/.test(t)) o.value = "수량";
  else if (/공급가/.test(t)) o.value = "공급가액";
  else if (/금액|합계|매출액|매입액/.test(t)) o.value = "합계금액";
  const n = t.match(/(?:상위|탑|top)\s*(\d+)|(\d+)\s*(?:곳|개|위|명|등)/i);
  if (n) { const v = Number(n[1] || n[2]); o.top = v <= 3 ? 3 : v <= 5 ? 5 : 10; }
  if (/전체|모두|전부/.test(t)) o.top = 0;
  if (/목록|리스트|표/.test(t)) o.shape = "list";
  else if (/숫자|합계만|카드|총액|얼마/.test(t)) o.shape = "card";
  else if (/세로|추이|흐름|꺾은|월별|일별/.test(t)) o.shape = "vbar";
  else if (/가로|막대|그래프|차트/.test(t)) o.shape = "hbar";
  if (/크게|넓게|한\s?줄/.test(t)) o.size = 4;
  else if (/작게|좁게/.test(t)) o.size = 1;
  return o;
}
function wBuild(text) {
  const p = wParse(text);
  const base = { menu: "매출", period: "이번달", group: "거래처", value: "합계금액", top: 5, shape: "hbar", size: 2 };
  if (p.menu === "미수금") Object.assign(base, { group: "거래처", value: "금액", shape: "list", top: 5 });
  if (p.menu === "재고") Object.assign(base, { group: "품목", value: "현재고", shape: "list", top: 5 });
  if (p.menu === "입출금") Object.assign(base, { value: "금액" });
  const s = wFix({ ...base, ...p });
  if ((s.group === "월" || s.group === "일") && !("shape" in p)) s.shape = "vbar";
  if ((s.group === "월" || s.group === "일") && !("top" in p)) s.top = 0;
  return { ...s, title: wTitle(s) };
}

/* 설계도 → 숫자 (브라우저 안에서만 계산) */
function wCompute(sp, data, anchor) {
  const s = wFix(sp), out = [];
  const add = (k, v, extra) => { const r = out.find(x => x.k === k); if (r) r.v += v; else out.push({ k, v, ...(extra || {}) }); };
  const [ps, pe] = periodRange(s.period, anchor);
  const mon = (d) => Number(String(d).slice(5, 7)) + "월";
  const day = (d) => Number(String(d).slice(5, 7)) + "/" + Number(String(d).slice(8, 10));
  let order = "desc";
  if (s.menu === "매출" || s.menu === "매입") {
    const docs = (s.menu === "매출" ? data.sales : data.purch).filter(d => inRange(d.date, ps, pe));
    docs.forEach(d => {
      if (s.group === "품목" || s.value === "수량") {
        d.lines.forEach(l => {
          const sup = l.qty * l.price, tot = sup + (l.tax === "과세" ? Math.round(sup * 0.1) : 0);
          const key = s.group === "품목" ? l.name : s.group === "거래처" ? d.partner : s.group === "담당자" ? (d.mgr || "-") : s.group === "월" ? mon(d.date) : day(d.date);
          add(key, s.value === "수량" ? l.qty : s.value === "건수" ? 1 : s.value === "공급가액" ? sup : tot, { o: d.date });
        });
      } else {
        const key = s.group === "거래처" ? d.partner : s.group === "담당자" ? (d.mgr || "-") : s.group === "월" ? mon(d.date) : day(d.date);
        add(key, s.value === "건수" ? 1 : s.value === "공급가액" ? d.supply : d.total, { o: d.date });
      }
    });
  } else if (s.menu === "입출금") {
    data.cash.filter(c => inRange(c.date, ps, pe)).forEach(c => {
      const key = s.group === "거래처" ? c.partner : s.group === "구분" ? c.kind : s.group === "월" ? mon(c.date) : day(c.date);
      add(key, s.value === "건수" ? 1 : c.amount, { o: c.date });
    });
  } else if (s.menu === "미수금") {
    const ar = {};
    data.sales.forEach(d => { ar[d.partner] = (ar[d.partner] || 0) + d.total; });
    data.cash.filter(c => c.kind === "입금").forEach(c => { ar[c.partner] = (ar[c.partner] || 0) - c.amount; });
    Object.entries(ar).filter(([, v]) => v > 0).forEach(([k, v]) => add(k, v));
  } else if (s.menu === "재고") {
    data.items.filter(i => i.stock < i.safety).forEach(i => add(i.name + (i.spec ? " " + i.spec : ""), i.stock, { sub: "안전재고 " + i.safety, r: i.stock / (i.safety || 1) }));
    order = "stock";
  }
  if (s.group === "월" || s.group === "일") out.sort((a, b) => String(a.o).localeCompare(String(b.o)));
  else if (order === "stock") out.sort((a, b) => a.r - b.r);
  else out.sort((a, b) => b.v - a.v);
  const rows = s.top ? out.slice(0, s.top) : out;
  const unit = s.value === "수량" ? "개" : s.value === "건수" ? "건" : s.value === "현재고" ? "" : "원";
  const total = rows.reduce((a, r) => a + r.v, 0);
  return { rows, unit, total, max: Math.max(1, ...rows.map(r => r.v)), spec: s };
}

function WidgetView({ spec, data, anchor }) {
  const r = wCompute(spec, data, anchor);
  const fmtV = (v) => won(v) + (r.unit === "원" ? "" : r.unit);
  if (!r.rows.length) return <div className="wg-empty">{spec.menu === "재고" ? "부족한 품목이 없어요" : "해당 기간에 자료가 없어요"}</div>;
  if (r.spec.shape === "card") return (
    <div className="wg-card"><span>{r.spec.menu === "재고" ? "부족 품목" : "합계"}</span><b className="num">{r.spec.menu === "재고" ? r.rows.length + "개" : fmtV(r.total)}</b><em>{r.spec.group} {r.rows.length}{r.spec.group === "월" || r.spec.group === "일" ? "칸" : "곳"}{W_MENUS[r.spec.menu].period ? " · " + r.spec.period : ""}</em></div>
  );
  if (r.spec.shape === "list") return (
    <ol className="wg-list">{r.rows.map((x, i) => <li key={x.k}><span className="num wg-i">{i + 1}</span><span className="wg-n">{x.k}{x.sub ? <em>{x.sub}</em> : null}</span><b className="num">{fmtV(x.v)}</b></li>)}</ol>
  );
  if (r.spec.shape === "vbar") return (
    <div className="wg-vbar">{r.rows.map(x => (
      <div key={x.k} className="wg-vcol" title={x.k + " " + fmtV(x.v)}>
        <span className="num wg-vv">{H.short(x.v)}</span>
        <span className="wg-vb" style={{ height: Math.max(2, x.v / r.max * 150) + "px" }} />
        <span className="wg-vk">{x.k}</span>
      </div>
    ))}</div>
  );
  return (
    <div className="wg-hbar">{r.rows.map(x => (
      <div key={x.k} className="wg-hrow"><span className="wg-hk">{x.k}</span><span className="wg-ht"><span style={{ width: (x.v / r.max * 100) + "%" }} /></span><b className="num">{fmtV(x.v)}</b></div>
    ))}</div>
  );
}

/* 위젯 만들기 / 고치기 창 */
const W_IDEAS = ["이번 달 거래처별 매출 상위 5", "미수금 거래처 목록", "이번 주 품목별 매입 수량", "담당자별 매출 합계", "재고 부족 품목", "올해 월별 매출 추이"];
/* AI에게 묻기: 서버(nm-widget-ai)가 있으면 Claude가 설계도를 만들고, 없거나 실패하면 이 화면 안의 해석기로 */
async function wAsk(text, current) {
  const A = window.nmAuth;
  let sess = null; try { sess = JSON.parse(localStorage.getItem("nonamed.session.v1")); } catch (e) {}
  if (!A || !A.sb || !A.sb.functions || !sess || !sess.companyId || sess.companyId === "tpl") return { spec: null };
  try {
    const cur = current ? { menu: current.menu, period: current.period, group: current.group, value: current.value, top: current.top, shape: current.shape, size: current.size, title: current.title } : null;
    const r = await Promise.race([
      A.sb.functions.invoke("nm-widget-ai", { body: { text: String(text).slice(0, 300), current: cur, company: sess.companyId } }),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 20000)),
    ]);
    if (r.error || !r.data || !r.data.spec) {
      let code = ""; try { code = (r.data && r.data.error) || (r.error && r.error.context && (await r.error.context.json()).error) || ""; } catch (e) {}
      return { spec: null, note: code === "NM_AI_LIMIT" ? "오늘 AI 사용 횟수를 다 썼어요. 간단 해석으로 만들었어요." : "" };
    }
    const { reply, ...sp } = r.data.spec;
    return { spec: sp, note: reply || "" };
  } catch (e) { return { spec: null }; }
}

function WidgetMaker({ initial, data, anchor, onSave, onClose }) {
  const [ask, setAsk] = useState(initial ? "" : "");
  const [spec, setSpec] = useState(initial || null);
  const [titleEdited, setTitleEdited] = useState(!!(initial && initial.title && initial.title !== wTitle(wFix(initial))));
  const [hist, setHist] = useState([]);
  const [open, setOpen] = useState(null);
  const [fix, setFix] = useState("");
  const askRef = useRef(null);
  useEffect(() => { const k = (e) => { if (e.key === "Escape") { if (open) setOpen(null); else onClose(); } }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [open]);
  useEffect(() => { if (!initial && askRef.current) askRef.current.focus(); }, []);
  const change = (next) => { setHist(h => spec ? [...h, spec] : h); const f = wFix(next); setSpec({ ...f, title: titleEdited ? next.title : wTitle(f) }); };
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");
  const make = async (text) => {
    if (!String(text).trim() || busy) return;
    setBusy("make"); setNote("");
    const r = await wAsk(text, null);
    const b = r.spec ? (() => { const f = wFix(r.spec); return { ...f, title: r.spec.title || wTitle(f) }; })() : wBuild(text);
    setHist(h => spec ? [...h, spec] : h); setTitleEdited(false); setSpec({ ...b, id: spec ? spec.id : undefined }); setNote(r.note || ""); setBusy("");
  };
  const refine = async () => {
    if (!fix.trim() || !spec || busy) return;
    setBusy("fix"); setNote("");
    const r = await wAsk(fix, spec);
    if (r.spec) { setHist(h => [...h, spec]); const f = wFix({ ...spec, ...r.spec }); setSpec({ ...f, id: spec.id, size: r.spec.size ? f.size : spec.size, title: titleEdited ? spec.title : (r.spec.title || wTitle(f)) }); }
    else change({ ...spec, ...wParse(fix) });
    setNote(r.note || ""); setFix(""); setBusy("");
  };
  const undo = () => { if (!hist.length) return; setSpec(hist[hist.length - 1]); setHist(h => h.slice(0, -1)); };
  const M = spec ? W_MENUS[spec.menu] : null;
  const chips = spec ? [
    ["menu", "메뉴", Object.keys(W_MENUS), spec.menu, (v) => v],
    M.period ? ["period", "기간", DB_PERIODS, spec.period, (v) => v] : null,
    M.groups.length > 1 ? ["group", "묶기", M.groups, spec.group, (v) => v] : null,
    M.values.length > 1 ? ["value", "값", M.values, spec.value, (v) => v] : null,
    ["top", "개수", Object.keys(W_TOPS).map(Number).sort((a, b) => (a || 99) - (b || 99)), spec.top, (v) => W_TOPS[v]],
    ["shape", "모양", Object.keys(W_SHAPES), spec.shape, (v) => W_SHAPES[v]],
  ].filter(Boolean) : [];
  return (
    <div className="wm-root" role="dialog" aria-modal="true" aria-label={initial ? "위젯 고치기" : "위젯 만들기"}>
      <button type="button" className="wm-scrim" aria-label="닫기" onClick={onClose} />
      <section className="wm">
        <header className="wm-head"><h2>{initial ? "위젯 고치기" : "위젯 만들기"}</h2><button type="button" className="wm-x" onClick={onClose} aria-label="닫기">{ic("M4 4l8 8M12 4l-8 8", 16, 1.6)}</button></header>
        <div className="wm-body">
          <div className="wm-ask">
            <label className="wm-lbl" htmlFor="wm-ask">무엇을 볼까요?</label>
            <textarea id="wm-ask" ref={askRef} rows={3} value={ask} onChange={(e) => setAsk(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); make(ask); } }} placeholder="예: 이번 달 거래처별 매출 상위 5곳 막대그래프" />
            <button type="button" className="wm-go" onClick={() => make(ask)} disabled={!ask.trim() || !!busy}>{busy === "make" ? "만드는 중…" : "만들기"}</button>
            <div className="wm-ideas">{W_IDEAS.map(i => <button key={i} type="button" disabled={!!busy} onClick={() => { setAsk(i); make(i); }}>{i}</button>)}</div>
          </div>
          <div className="wm-pv">
            {busy === "make" && !spec ? <div className="wm-blank is-busy" aria-live="polite"><span className="wm-dots"><i /><i /><i /></span></div> : !spec ? <div className="wm-blank">{ic("M8 1.5l1.6 4.1 4.4.3-3.4 2.8 1.1 4.3L8 10.6 4.3 13l1.1-4.3L2 5.9l4.4-.3z", 28, 1.2)}</div> : (
              <>
                <label className="wm-name"><span>이름</span><input value={spec.title} onChange={(e) => { setTitleEdited(true); setSpec({ ...spec, title: e.target.value }); }} />{ic("M10.5 2.5l3 3L6 13H3v-3z", 14, 1.3)}</label>
                <div className="wm-chips">
                  {chips.map(([k, label, opts, cur, show]) => (
                    <div key={k} className="wm-chip-w">
                      <button type="button" className={"wm-chip" + (open === k ? " is-open" : "")} aria-expanded={open === k} onClick={() => setOpen(open === k ? null : k)}><span>{label}</span><b>{show(cur)}</b>{ic(IC.chev, 9, 1.6)}</button>
                      {open === k ? (
                        <div className="wm-pop" role="listbox" aria-label={label}>
                          {opts.map(o => <button key={o} type="button" role="option" aria-selected={String(o) === String(cur)} className={String(o) === String(cur) ? "is-on" : ""} onClick={() => { setOpen(null); if (String(o) !== String(cur)) change({ ...spec, [k]: k === "top" ? Number(o) : o }); }}>{show(o)}</button>)}
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
                <section className={"db-tray wm-prev" + (busy ? " is-busy" : "")}>
                  <div className="db-th"><h2>{spec.title}</h2></div>
                  <div className="db-card wg-body"><WidgetView spec={spec} data={data} anchor={anchor} /></div>
                </section>
                <label className="wm-fix">
                  {ic("M8 1.5l1.6 4.1 4.4.3-3.4 2.8 1.1 4.3L8 10.6 4.3 13l1.1-4.3L2 5.9l4.4-.3z", 14, 1.4)}
                  <input value={fix} onChange={(e) => setFix(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); refine(); } }} placeholder="고쳐 달라고 하기 (예: 담당자별로 바꿔줘)" aria-label="고쳐 달라고 하기" />
                  <button type="button" onClick={refine} disabled={!fix.trim() || !!busy}>{busy === "fix" ? "고치는 중…" : "고치기"}</button>
                </label>
                {note ? <p className="wm-note" role="status">{note}</p> : null}
                <div className="wm-foot">
                  <span className="wm-lbl2">크기</span>
                  <div className="db-seg" role="group" aria-label="크기">{Object.keys(W_SIZES).map(z => <button key={z} type="button" className={Number(z) === spec.size ? "is-on" : ""} aria-pressed={Number(z) === spec.size} onClick={() => setSpec({ ...spec, size: Number(z) })}>{W_SIZES[z]}</button>)}</div>
                  <div className="db-grow" />
                  <button type="button" className="wm-btn" onClick={undo} disabled={!hist.length}>이전 결과로</button>
                  <button type="button" className="wm-btn is-main" onClick={() => onSave({ ...spec, id: spec.id || wId() })}>{initial ? "저장" : "대시보드에 추가"}</button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [profileOpen, setProfileOpen] = useState(() => { try { const s = JSON.parse(localStorage.getItem("nonamed.session.v1")); return !!(s && s.needsProfile); } catch (e) { return false; } });
  const [q, setQ] = useState("");
  const [widgets, setWidgets] = useState(wRead);
  const save = (next) => { setWidgets(next); wWrite(next); };
  const [maker, setMaker] = useState(null); /* null | { spec? } */
  const [menuFor, setMenuFor] = useState(null);
  useEffect(() => { if (!menuFor) return; const f = (e) => { if (!e.target.closest(".wg-menu-w")) setMenuFor(null); }; document.addEventListener("mousedown", f); return () => document.removeEventListener("mousedown", f); }, [menuFor]);
  const data = useMemo(() => H.filterAll(q), [q]);
  const anchor = useMemo(() => { const ds = H.SALES.concat(H.PURCH).map(d => d.date).sort(); return ds.length ? dParse(ds[ds.length - 1]) : new Date(); }, []);
  const put = (sp) => { const i = widgets.findIndex(w => w.id === sp.id); save(i >= 0 ? widgets.map(w => w.id === sp.id ? sp : w) : [...widgets, sp]); setMaker(null); };
  const move = (id, d) => { const i = widgets.findIndex(w => w.id === id), j = i + d; if (j < 0 || j >= widgets.length) return; const a = widgets.slice(); [a[i], a[j]] = [a[j], a[i]]; save(a); };
  const resize = (id, size) => save(widgets.map(w => w.id === id ? { ...w, size } : w));
  const remove = (id) => { if (window.confirm("이 위젯을 지울까요?")) save(widgets.filter(w => w.id !== id)); };

  return (
    <div className="layout db-root">
      <Sidebar active="home" />
      <div className="db-main">
        <DbTop q={q} setQ={setQ} />
        <main className="db-content">
          <div className="db-head">
            <div className="db-title"><h1>대시보드</h1>{data.q ? <span>검색: {data.q} <button type="button" className="db-clear" onClick={() => setQ("")} aria-label="검색 해제">✕</button></span> : null}</div>
            {widgets.length ? <button type="button" className="wg-add-btn" onClick={() => setMaker({})}>{ic("M8 3v10M3 8h10", 14, 1.8)} 위젯</button> : null}
          </div>
          {!widgets.length ? (
            <button type="button" className="wg-first" onClick={() => setMaker({})}>
              <span className="wg-first-ic">{ic("M8 3v10M3 8h10", 22, 1.6)}</span>
              <b>위젯</b>
            </button>
          ) : (
            <div className="wg-grid">
              {widgets.map((w, i) => (
                <section key={w.id} className={"db-tray wg is-" + (w.size || 2)} aria-label={w.title}>
                  <div className="db-th">
                    <h2>{w.title}</h2>
                    <div className="wg-menu-w">
                      <button type="button" className="wg-dots" aria-label={w.title + " 메뉴"} aria-expanded={menuFor === w.id} onClick={() => setMenuFor(menuFor === w.id ? null : w.id)}>{ic("M3.5 8h.01M8 8h.01M12.5 8h.01", 16, 2.4)}</button>
                      {menuFor === w.id ? (
                        <div className="wg-menu" role="menu">
                          <button type="button" role="menuitem" onClick={() => { setMenuFor(null); setMaker({ spec: w }); }}>고치기</button>
                          <div className="wg-menu-sz">{Object.keys(W_SIZES).map(z => <button key={z} type="button" className={Number(z) === (w.size || 2) ? "is-on" : ""} onClick={() => resize(w.id, Number(z))}>{W_SIZES[z]}</button>)}</div>
                          <button type="button" role="menuitem" disabled={i === 0} onClick={() => { setMenuFor(null); move(w.id, -1); }}>앞으로</button>
                          <button type="button" role="menuitem" disabled={i === widgets.length - 1} onClick={() => { setMenuFor(null); move(w.id, 1); }}>뒤로</button>
                          <button type="button" role="menuitem" className="is-danger" onClick={() => { setMenuFor(null); remove(w.id); }}>지우기</button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="db-card wg-body"><WidgetView spec={w} data={data} anchor={anchor} /></div>
                </section>
              ))}
              <button type="button" className="wg-plus" onClick={() => setMaker({})} aria-label="위젯 추가">{ic("M8 3v10M3 8h10", 20, 1.6)}</button>
            </div>
          )}
        </main>
      </div>
      {maker ? <WidgetMaker initial={maker.spec || null} data={data} anchor={anchor} onSave={put} onClose={() => setMaker(null)} /> : null}
      {profileOpen ? <ProfileSetupModal onClose={() => setProfileOpen(false)} /> : null}
    </div>
  );
}

/* ── 스타일 ───────────────────────── */
(() => {
  const s = document.createElement("style");
  s.textContent = `
.db-root{ --bg:#F8F8F8; background:#F8F8F8; color:#111; font-family:Inter,"Noto Sans KR",system-ui,sans-serif; font-size:14px; letter-spacing:-.01em; display:grid; min-height:100vh; }
.db-root .num{ font-feature-settings:"tnum" 1; }
.db-main{ min-width:0; display:flex; flex-direction:column; }
.db-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
.db-grow{ flex:1; }
.db-root button, .db-root select, .db-root input{ font-family:inherit; }
.db-root a{ color:#111; text-decoration:none; }
.db-root :focus-visible{ outline:2px solid #111; outline-offset:2px; }

.db-top{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; padding:16px 24px; }
.db-search{ position:relative; flex:1 1 260px; max-width:560px; display:flex; align-items:center; gap:10px; background:#EEEEEE; border-radius:10px; padding:0 12px 0 16px; height:42px; color:#555; }
.db-search input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; color:#111; outline:none; }
.db-search input::placeholder{ color:#6B6B6B; }
.db-search kbd{ font:500 11px Inter,sans-serif; color:#555; border:1px solid #CFCFCF; border-radius:5px; padding:2px 6px; }
.db-clear{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; color:#555; cursor:pointer; }
.db-clear:hover{ background:#E2E2E2; }
.db-btn{ height:42px; padding:0 20px; border:1px solid #111; border-radius:8px; background:#fff; color:#111 !important; font-size:14px; font-weight:500; display:inline-flex; align-items:center; white-space:nowrap; }
.db-btn.is-main{ background:#111; color:#fff !important; }
.db-btn:hover{ background:#F2F2F2; }.db-btn.is-main:hover{ background:#2A2A2A; }
.db-user{ appearance:none; height:42px; display:inline-flex; align-items:center; gap:8px; padding:0 10px 0 5px; border:0; border-radius:10px; background:transparent; color:#111; cursor:pointer; font-size:13px; }
.db-user:hover{ background:#EEEEEE; }
.db-user .user-av{ width:32px; height:32px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; font-size:13px; font-weight:600; }
.db-user .user-name{ display:flex; flex-direction:column; align-items:flex-start; line-height:1.25; font-weight:600; }
.db-user .ac-co{ font-size:11px; font-weight:400; color:#6B6B6B; }
.db-user .ac-co.is-role{ display:none; }
@media (max-width:900px){ .db-user .user-name{ display:none; } }

.db-tray{ background:#EEEEEE; border-radius:12px; padding:6px; display:flex; flex-direction:column; gap:6px; min-width:0; }
.db-card{ background:#fff; border-radius:8px; }
.db-filters{ margin:0 24px; flex-direction:row; flex-wrap:wrap; align-items:center; }
.db-chip{ position:relative; height:44px; display:inline-flex; align-items:center; gap:8px; padding:0 18px 0 22px; border:0; border-radius:8px; background:#fff; color:#111; font-size:14px; cursor:pointer; white-space:nowrap; }
.db-chip select{ appearance:none; -webkit-appearance:none; border:0; background:transparent; font-size:14px; color:#111; cursor:pointer; padding:0 2px 0 0; max-width:180px; outline:none; }
.db-chip select:focus-visible{ outline:none; }
.db-chip:focus-within{ box-shadow:inset 0 0 0 2px #111; }
.db-chip.is-on{ box-shadow:inset 0 0 0 1.5px #111; font-weight:600; }
.db-chip.is-on select{ font-weight:600; }
.db-chip.is-static{ cursor:default; padding-right:8px; }
.db-chip.is-static button{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; cursor:pointer; color:#555; }
.db-reset{ padding:0 18px 0 22px; }
.db-reset:hover{ background:#FAFAFA; }
.db-count{ height:44px; min-width:48px; background:#fff; border-radius:8px; display:grid; place-items:center; }
.db-count b{ background:#F4A27A; color:#111; font-size:12px; font-weight:600; border-radius:5px; padding:2px 7px; }

.db-content{ padding:28px 24px 56px; display:flex; flex-direction:column; gap:16px; }
.db-head{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding:0 8px 4px; }
.db-title{ display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; }
.db-title h1{ margin:0; font-size:20px; font-weight:600; letter-spacing:-.02em; }
.db-title span{ font-size:13px; color:#6B6B6B; }
.db-seg{ display:flex; background:#EEEEEE; border-radius:10px; padding:4px; gap:4px; }
.db-seg button{ height:34px; padding:0 16px; border:0; border-radius:7px; background:transparent; font-size:13px; color:#111; cursor:pointer; }
.db-seg button.is-on{ background:#fff; font-weight:600; }

.db-kpis{ display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); }
.db-kpi{ padding:18px 20px; display:flex; flex-direction:column; gap:8px; }
.db-kpi span{ font-size:13px; color:#6B6B6B; }
.db-kpi b{ font-size:24px; font-weight:600; letter-spacing:-.03em; }
.db-kpi em{ font-style:normal; font-size:12px; color:#6B6B6B; }

.db-row2{ display:grid; grid-template-columns:minmax(0,2fr) minmax(0,1fr); gap:16px; align-items:start; }
@media (max-width:1100px){ .db-row2{ grid-template-columns:minmax(0,1fr); } }
.db-col{ display:flex; flex-direction:column; gap:16px; min-width:0; }
.db-th{ display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; padding:8px 12px 4px; }
.db-th.is-tight{ padding:4px 4px 0 12px; }
.db-th h2{ margin:0; font-size:14px; font-weight:600; }
.db-th h2 span{ font-weight:400; color:#6B6B6B; font-size:12px; margin-left:6px; }
.db-th a{ font-size:13px; color:#444 !important; }
.db-th a:hover{ color:#111 !important; text-decoration:underline; }
.db-legend{ display:flex; gap:16px; font-size:12px; color:#6B6B6B; }
.db-legend span{ display:flex; align-items:center; gap:6px; }
.db-legend i{ display:inline-block; width:14px; }
.db-legend i.is-sale{ height:2px; background:#111; }
.db-legend i.is-buy{ border-top:2px dashed #8A8A8A; }

.db-chart{ align-self:stretch; }
.db-chart-in{ padding:20px 24px 16px; flex:1; display:flex; flex-direction:column; gap:18px; }
.db-focus{ display:flex; gap:32px; flex-wrap:wrap; }
.db-focus div{ display:flex; flex-direction:column; gap:4px; }
.db-focus span{ font-size:12px; color:#6B6B6B; }
.db-focus b{ font-size:18px; font-weight:600; }
.db-focus em{ font-style:normal; font-size:12px; color:#6B6B6B; font-weight:400; margin-left:2px; }
.db-plot{ display:flex; gap:12px; }
.db-yax{ position:relative; width:44px; height:240px; font-size:11px; color:#6B6B6B; flex:none; }
.db-yax span{ position:absolute; right:0; line-height:14px; }
.db-area{ flex:1; min-width:0; display:flex; flex-direction:column; gap:10px; }
.db-canvas{ position:relative; height:240px; }
.db-canvas svg{ position:absolute; inset:0; width:100%; height:240px; overflow:visible; }
.db-grid{ position:absolute; left:0; right:0; border-top:1px dashed #EDEDED; }
.db-grid.is-base{ border-top:1px solid #DADADA; }
.db-cross{ position:absolute; top:0; bottom:0; border-left:1px solid #DADADA; pointer-events:none; }
.db-dot{ position:absolute; width:10px; height:10px; margin-left:-5px; border-radius:50%; box-shadow:0 0 0 2px #fff; pointer-events:none; }
.db-dot.is-sale{ background:#111; }.db-dot.is-buy{ background:#8A8A8A; }
.db-hit{ position:absolute; inset:0; display:flex; }
.db-hit div{ flex:1; height:100%; }
.db-xax{ display:flex; justify-content:space-between; }
.db-xax span{ flex:1; text-align:center; font-size:11px; color:#6B6B6B; white-space:nowrap; }
.db-xax span:first-child{ text-align:left; }.db-xax span:last-child{ text-align:right; }
.db-xax span.is-on{ color:#111; font-weight:600; }

.db-cal-nav{ display:flex; gap:4px; }
.db-cal-nav button{ width:36px; height:36px; border:0; border-radius:8px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#111; }
.db-cal-nav button:hover{ background:#E2E2E2; }
.db-cal-in{ padding:12px 12px 8px; }
.db-cal-w{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); text-align:center; font-size:11px; color:#6B6B6B; padding-bottom:6px; }
.db-cal-w .is-sun{ color:#B4501F; }
.db-cal-g{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:2px; }
.db-cal-d{ height:44px; border:0; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; font-size:13px; background:transparent; cursor:pointer; color:#111; padding:0; }
.db-cal-d:hover{ background:#F4F4F4; }
.db-cal-d.is-sel{ background:#EEEEEE; font-weight:600; }
.db-cal-n{ width:26px; height:26px; line-height:26px; border-radius:50%; }
.db-cal-n.is-sun{ color:#B4501F; }
.db-cal-n.is-today{ background:#111; color:#fff; font-weight:600; }
.db-cal-dot{ width:4px; height:4px; border-radius:50%; }
.db-cal-dot.is-on{ background:#F28A55; }
.db-cal-h{ display:flex; justify-content:space-between; align-items:center; padding:6px 12px 0; }
.db-cal-h b{ font-size:13px; }.db-cal-h span{ font-size:12px; color:#6B6B6B; }
.db-ev{ padding:11px 14px; display:flex; align-items:center; gap:12px; }
.db-ev:hover{ background:#FAFAFA; }
.db-ev-t{ flex:1; min-width:0; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.db-ev-a{ font-weight:600; }
.db-more{ font-size:12px; color:#6B6B6B; padding:0 12px 4px; }

.db-tag{ display:inline-block; font-size:12px; padding:2px 8px; border-radius:5px; border:1px solid #D6D6D6; background:#fff; white-space:nowrap; }
.db-tag.is-매입{ background:#EEEEEE; border-color:#EEEEEE; }
.db-tag.is-입금{ background:#E8F1EA; border-color:#E8F1EA; }
.db-tag.is-출금{ background:#F9E3D6; border-color:#F9E3D6; }

.db-tbl-wrap{ padding:4px 8px; overflow-x:auto; }
.db-tbl{ width:100%; border-collapse:collapse; min-width:600px; }
.db-tbl th{ text-align:left; padding:12px 10px; font-size:12px; font-weight:500; color:#6B6B6B; border-bottom:1px solid #ECECEC; white-space:nowrap; }
.db-tbl td{ padding:13px 10px; border-bottom:1px solid #F3F3F3; color:#444; white-space:nowrap; }
.db-tbl tr:last-child td{ border-bottom:0; }
.db-tbl td a{ color:#444 !important; }
.db-tbl td a:hover{ color:#111 !important; text-decoration:underline; }
.db-tbl .is-r{ text-align:right; }
.db-tbl .is-b{ color:#111; font-weight:500; }
.db-tbl .is-m{ max-width:220px; overflow:hidden; text-overflow:ellipsis; }

.db-li{ padding:12px 16px; display:flex; justify-content:space-between; align-items:center; gap:12px; }
.db-li > div{ display:flex; flex-direction:column; gap:2px; min-width:0; }
.db-li > div b{ font-weight:500; }
.db-li > div span{ font-size:12px; color:#6B6B6B; }
.db-li > b{ font-weight:600; }
.db-badge{ background:#F4A27A; color:#111; font-size:12px; font-weight:600; border-radius:5px; padding:2px 8px; }
.db-empty{ padding:16px; font-size:13px; color:#6B6B6B; text-align:center; }

@media (max-width:760px){
  .db-kpis{ grid-template-columns:repeat(2,minmax(0,1fr)); }
  .db-kpi{ padding:14px; }
  .db-kpi b{ font-size:19px; }
  .db-root{ padding-bottom:90px; }
  .db-top{ padding:12px 16px; }
  .db-filters{ margin:0 16px; }
  .db-content{ padding:20px 16px 40px; }
  .db-chip{ padding:0 14px; }
  .db-focus{ gap:20px; }
}

/* ── 위젯 ── */
.wg-add-btn{ height:40px; padding:0 16px; border:0; border-radius:10px; background:#111; color:#fff; font-size:14px; font-weight:600; display:inline-flex; align-items:center; gap:6px; cursor:pointer; }
.wg-add-btn:hover{ background:#2A2A2A; }
.wg-first{ appearance:none; cursor:pointer; margin-top:8px; min-height:360px; border:2px dashed #D4D4D4; border-radius:20px; background:linear-gradient(180deg,#FFFFFF,#F6F6F6); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; color:#111; transition:border-color .15s, transform .15s, box-shadow .15s; }
.wg-first:hover{ border-color:#111; box-shadow:0 12px 32px rgba(0,0,0,.06); }
.wg-first b{ font-size:18px; font-weight:600; letter-spacing:-.02em; }
.wg-first-ic{ width:64px; height:64px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; box-shadow:0 10px 24px rgba(0,0,0,.18); transition:transform .15s; }
.wg-first:hover .wg-first-ic{ transform:scale(1.06); }
.wg-grid{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:16px; align-items:start; }
.wg.is-1{ grid-column:span 1; } .wg.is-2{ grid-column:span 2; } .wg.is-4{ grid-column:span 4; }
@media (max-width:1100px){ .wg-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } .wg.is-4,.wg.is-2{ grid-column:span 2; } }
@media (max-width:760px){ .wg-grid{ grid-template-columns:minmax(0,1fr); } .wg.is-1,.wg.is-2,.wg.is-4{ grid-column:span 1; } }
.wg-plus{ appearance:none; cursor:pointer; min-height:120px; border:2px dashed #D4D4D4; border-radius:12px; background:transparent; color:#6B6B6B; display:grid; place-items:center; }
.wg-plus:hover{ border-color:#111; color:#111; background:#fff; }
.wg-body{ padding:16px 18px; min-height:120px; }
.wg-menu-w{ position:relative; }
.wg-dots{ width:32px; height:32px; border:0; border-radius:8px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#444; }
.wg-dots:hover{ background:#E2E2E2; }
.wg-menu{ position:absolute; right:0; top:36px; z-index:20; min-width:170px; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }
.wg-menu > button{ height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; text-align:left; font-size:14px; cursor:pointer; color:#111; }
.wg-menu > button:hover:not(:disabled){ background:#F3F3F3; }
.wg-menu > button:disabled{ opacity:.35; cursor:default; }
.wg-menu > button.is-danger{ color:#B4501F; }
.wg-menu-sz{ display:flex; gap:3px; background:#EEEEEE; border-radius:8px; padding:3px; margin:2px 0; }
.wg-menu-sz button{ flex:1; height:30px; border:0; border-radius:6px; background:transparent; font-size:12px; cursor:pointer; }
.wg-menu-sz button.is-on{ background:#fff; font-weight:600; }
.wg-empty{ padding:28px 8px; text-align:center; font-size:13px; color:#6B6B6B; }
.wg-card{ display:flex; flex-direction:column; gap:6px; }
.wg-card span{ font-size:13px; color:#6B6B6B; } .wg-card b{ font-size:30px; font-weight:600; letter-spacing:-.03em; } .wg-card em{ font-style:normal; font-size:12px; color:#6B6B6B; }
.wg-list{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; }
.wg-list li{ display:flex; align-items:center; gap:10px; padding:10px 2px; border-bottom:1px solid #F3F3F3; }
.wg-list li:last-child{ border-bottom:0; }
.wg-i{ width:18px; color:#6B6B6B; font-size:12px; }
.wg-n{ flex:1; min-width:0; display:flex; flex-direction:column; gap:1px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.wg-n em{ font-style:normal; font-size:11px; color:#6B6B6B; }
.wg-hbar{ display:flex; flex-direction:column; gap:12px; }
.wg-hrow{ display:grid; grid-template-columns:minmax(70px,120px) 1fr auto; align-items:center; gap:10px; font-size:13px; }
.wg-hk{ font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.wg-ht{ height:10px; border-radius:5px; background:#F0F0F0; overflow:hidden; } .wg-ht span{ display:block; height:100%; border-radius:5px; background:#111; }
.wg-vbar{ display:flex; align-items:flex-end; gap:10px; height:200px; overflow-x:auto; }
.wg-vcol{ flex:1; min-width:28px; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:5px; }
.wg-vv{ font-size:10px; color:#444; }
.wg-vb{ width:100%; max-width:44px; border-radius:5px 5px 0 0; background:#111; }
.wg-vk{ font-size:11px; color:#6B6B6B; white-space:nowrap; max-width:100%; overflow:hidden; text-overflow:ellipsis; }
/* 위젯 만들기 창 */
.wm-root{ position:fixed; inset:0; z-index:70; display:grid; place-items:center; padding:24px; }
.wm-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); cursor:default; }
.wm{ position:relative; width:min(1040px,100%); max-height:calc(100dvh - 48px); overflow:auto; background:#fff; border-radius:18px; box-shadow:0 30px 80px rgba(0,0,0,.25); display:flex; flex-direction:column; font-family:Inter,"Noto Sans KR",system-ui,sans-serif; color:#111; }
.wm-head{ display:flex; align-items:center; justify-content:space-between; padding:18px 24px 14px; border-bottom:1px solid #F0F0F0; position:sticky; top:0; background:#fff; z-index:2; }
.wm-head h2{ margin:0; font-size:20px; font-weight:700; }
.wm-x{ width:36px; height:36px; border:0; border-radius:10px; background:transparent; display:grid; place-items:center; cursor:pointer; }
.wm-x:hover{ background:#F3F3F3; }
.wm-body{ display:grid; grid-template-columns:340px 1fr; min-height:560px; }
.wm-ask{ padding:20px 24px; border-right:1px solid #F0F0F0; display:flex; flex-direction:column; gap:12px; }
.wm-lbl{ font-size:13px; font-weight:600; color:#444; }
.wm-ask textarea{ border:2px solid #111; border-radius:12px; padding:12px 14px; font:15px/1.5 Inter,"Noto Sans KR",sans-serif; resize:none; outline:none; color:#111; }
.wm-go{ height:46px; border:0; border-radius:12px; background:#111; color:#fff; font-size:15px; font-weight:600; cursor:pointer; }
.wm-go:disabled{ opacity:.35; cursor:default; }
.wm-ideas{ display:flex; flex-wrap:wrap; gap:6px; }
.wm-ideas button{ height:32px; padding:0 12px; border:1px solid #E2E2E2; border-radius:999px; background:#fff; font-size:13px; color:#111; cursor:pointer; }
.wm-ideas button:hover{ border-color:#111; }
.wm-pv{ padding:20px 24px; display:flex; flex-direction:column; gap:14px; background:#FBFBFB; min-width:0; }
.wm-blank.is-busy{ color:#111; }
.wm-dots{ display:flex; gap:6px; }
.wm-dots i{ width:8px; height:8px; border-radius:50%; background:#111; animation:wmDot 1s infinite ease-in-out; }
.wm-dots i:nth-child(2){ animation-delay:.15s; } .wm-dots i:nth-child(3){ animation-delay:.3s; }
@keyframes wmDot{ 0%,80%,100%{ opacity:.2; transform:translateY(0); } 40%{ opacity:1; transform:translateY(-4px); } }
.wm-prev.is-busy{ opacity:.45; transition:opacity .2s; }
.wm-note{ margin:0; font-size:12px; color:#6B6B6B; }
.wm-blank{ flex:1; display:grid; place-items:center; color:#CFCFCF; border:2px dashed #E6E6E6; border-radius:14px; min-height:300px; }
.wm-name{ display:flex; align-items:center; gap:10px; height:44px; border-radius:10px; background:#fff; border:1px solid #E2E2E2; padding:0 12px; color:#6B6B6B; }
.wm-name span{ font-size:13px; flex:none; }
.wm-name input{ flex:1; min-width:0; border:0; outline:none; background:transparent; font-size:15px; font-weight:600; color:#111; }
.wm-name:focus-within{ border-color:#111; }
.wm-chips{ display:flex; flex-wrap:wrap; gap:6px; }
.wm-chip-w{ position:relative; }
.wm-chip{ height:36px; padding:0 12px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:13px; color:#111; display:flex; align-items:center; gap:6px; cursor:pointer; }
.wm-chip span{ color:#6B6B6B; } .wm-chip b{ font-weight:600; }
.wm-chip.is-open,.wm-chip:hover{ border-color:#111; }
.wm-pop{ position:absolute; left:0; top:42px; z-index:5; min-width:170px; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }
.wm-pop button{ height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; font-size:14px; text-align:left; cursor:pointer; color:#111; }
.wm-pop button:hover{ background:#F6F6F6; } .wm-pop button.is-on{ background:#F0F0F0; font-weight:600; }
.wm-prev{ min-width:0; }
.wm-fix{ display:flex; align-items:center; gap:8px; height:48px; border-radius:12px; background:#EEEEEE; padding:0 6px 0 14px; color:#555; }
.wm-fix input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; outline:none; color:#111; }
.wm-fix button{ height:36px; padding:0 14px; border:0; border-radius:9px; background:#111; color:#fff; font-size:13px; font-weight:600; cursor:pointer; }
.wm-fix button:disabled{ opacity:.35; cursor:default; }
.wm-foot{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.wm-lbl2{ font-size:13px; color:#6B6B6B; }
.wm-btn{ height:44px; padding:0 18px; border:1px solid #DADADA; border-radius:12px; background:#fff; font-size:14px; cursor:pointer; color:#111; }
.wm-btn:disabled{ opacity:.35; cursor:default; }
.wm-btn.is-main{ border:0; background:#111; color:#fff; font-weight:600; padding:0 20px; }
@media (max-width:760px){
  .wm-root{ padding:0; place-items:end stretch; }
  .wm{ width:100%; max-height:calc(100dvh - 24px); border-radius:18px 18px 0 0; }
  .wm-body{ grid-template-columns:minmax(0,1fr); }
  .wm-ask{ border-right:0; border-bottom:1px solid #F0F0F0; padding:16px; }
  .wm-pv{ padding:16px; }
  .wg-first{ min-height:260px; }
}

/* 메뉴 설정 팝업 (이 화면에는 공통 팝업 스타일이 없어 따로 둠) */
.modal-root{ position:fixed; inset:0; z-index:50; display:grid; place-items:center; padding:clamp(16px,4vw,40px); }
.modal-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.42); }
.modal{ position:relative; width:min(960px,100%); max-height:calc(100vh - 80px); background:#fff; border:1px solid rgba(0,0,0,.1); border-radius:16px; box-shadow:0 40px 80px -20px rgba(0,0,0,.28); display:flex; flex-direction:column; overflow:hidden; font-family:Inter,"Noto Sans KR",sans-serif; color:#111; }
.modal-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:22px 24px 16px; border-bottom:1px solid #F0F0F0; }
.modal-title{ font-weight:700; font-size:20px; letter-spacing:-.015em; margin:0; }
.modal-close{ border:0; width:36px; height:36px; border-radius:10px; background:transparent; cursor:pointer; color:#444; }
.modal-close:hover{ background:#EEEEEE; }
.modal-foot{ padding:14px 24px; border-top:1px solid #F0F0F0; background:#FAFAFA; display:flex; align-items:center; gap:16px; flex-wrap:wrap; }
.btn-primary,.btn-ghost{ appearance:none; cursor:pointer; height:40px; padding:0 16px; border-radius:10px; display:inline-flex; align-items:center; gap:8px; font:500 13.5px "Noto Sans KR",sans-serif; white-space:nowrap; }
.btn-primary{ border:0; background:#111; color:#fff; }
.btn-ghost{ border:1px solid rgba(0,0,0,.14); background:#fff; color:#333; }
.btn-ghost:hover{ background:#F4F4F4; }
.btn-kbd{ font:600 10px "JetBrains Mono",monospace; opacity:.7; }

.psm-root{ position:fixed; inset:0; z-index:120; display:grid; place-items:center; padding:20px; }
.psm-scrim{ position:absolute; inset:0; background:rgba(31,30,28,.4); backdrop-filter:blur(2px); }
.psm{ position:relative; width:min(520px,100%); background:var(--card); color:var(--ink); border-radius:20px; padding:26px 28px 22px; box-shadow:0 30px 80px -20px rgba(31,30,28,.45); display:flex; flex-direction:column; gap:14px; }
.psm h2{ margin:0; font-size:20px; letter-spacing:-.01em; }
.psm p{ margin:0; font-size:13px; color:var(--ink-2); text-wrap:pretty; }
.psm-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
.psm-fld{ display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:var(--ink-2); }
.psm-fld input{ height:42px; padding:0 13px; border:1px solid var(--line); border-radius:11px; background:#fff; font:500 14px "Noto Sans KR",sans-serif; color:var(--ink); outline:none; }
.psm-fld input:focus{ border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent); }
.psm-fld input.is-mono{ font-family:"JetBrains Mono",monospace; }
.psm-err{ font-size:12px; color:#B5462F; }
.psm-foot{ display:flex; justify-content:flex-end; gap:8px; margin-top:4px; }
.psm-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid var(--line); background:#fff; color:var(--ink); font:600 13.5px "Noto Sans KR",sans-serif; cursor:pointer; display:inline-flex; align-items:center; gap:8px; }
.psm-btn.is-pri{ background:var(--ink); border-color:var(--ink); color:var(--card); }
.psm-btn kbd{ font:600 10px "JetBrains Mono",monospace; opacity:.7; }
@media (max-width:560px){ .psm-grid{ grid-template-columns:1fr; } }`;
  document.head.appendChild(s);
})();

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
