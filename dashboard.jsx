// dashboard.jsx — nonamed 대시보드 (요약 · 매출/매입 추이 · 거래 달력 · 최근 거래 · 미수금 · 재고 부족)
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

/* ── 필터 트레이 ───────────────────────── */
function DbFilter({ label, value, options, onChange }) {
  return (
    <label className={"db-chip" + (value ? " is-on" : "")}>
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
        <option value="">{label}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      {ic(IC.chev, 10, 1.6)}
    </label>
  );
}

/* ── 매출·매입 추이 ───────────────────────── */
function DbChart({ buckets, title, sub }) {
  const n = buckets.length;
  const [hov, setHov] = useState(null);
  const h = hov == null || hov >= n ? n - 1 : hov;
  const MAX = niceMax(Math.max(0, ...buckets.map(b => Math.max(b.sale, b.buy))));
  const HH = 240, W = 400;
  const x = (i) => n > 1 ? i / (n - 1) * W : W / 2;
  const y = (v) => HH - v / MAX * HH;
  const path = (k) => buckets.map((b, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(b[k]).toFixed(1)).join(" ");
  const saleLine = path("sale"), buyLine = path("buy");
  const saleArea = n > 1 ? saleLine + " L" + W + " " + HH + " L0 " + HH + " Z" : "";
  const ticks = [0, MAX / 2, MAX];
  const pct = (n > 1 ? h / (n - 1) * 100 : 50).toFixed(2) + "%";
  const f = buckets[h] || { label: "-", sale: 0, buy: 0 };
  const step = n > 16 ? Math.ceil(n / 8) : 1;
  return (
    <section className="db-tray db-chart" aria-label={title}>
      <div className="db-th">
        <h2>{title} <span>{sub}</span></h2>
        <div className="db-legend"><span><i className="is-sale" />매출</span><span><i className="is-buy" />매입</span></div>
      </div>
      <div className="db-card db-chart-in">
        <div className="db-focus">
          <div><span>{f.label} 매출</span><b className="num">{won(f.sale)}<em>원</em></b></div>
          <div><span>{f.label} 매입</span><b className="num">{won(f.buy)}<em>원</em></b></div>
          <div><span>차이</span><b className="num">{won(f.sale - f.buy)}<em>원</em></b></div>
        </div>
        <div className="db-plot">
          <div className="db-yax num" aria-hidden="true">
            {ticks.map((t, i) => <span key={i} style={{ top: (y(t) - 7) + "px" }}>{t ? H.short(t) : "0"}</span>)}
          </div>
          <div className="db-area">
            <div className="db-canvas">
              {ticks.map((t, i) => <div key={i} className={"db-grid" + (t ? "" : " is-base")} style={{ top: y(t) + "px" }} />)}
              <svg viewBox={"0 0 " + W + " " + HH} preserveAspectRatio="none" role="img" aria-label={title + " — 매출과 매입 추이"}>
                {saleArea ? <path d={saleArea} fill="#111" fillOpacity="0.05" /> : null}
                <path d={buyLine} fill="none" stroke="#8A8A8A" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                <path d={saleLine} fill="none" stroke="#111" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="db-cross" style={{ left: pct }} />
              <div className="db-dot is-buy" style={{ left: pct, top: (y(f.buy) - 5) + "px" }} />
              <div className="db-dot is-sale" style={{ left: pct, top: (y(f.sale) - 5) + "px" }} />
              <div className="db-hit" onMouseLeave={() => setHov(null)}>
                {buckets.map((b, i) => <div key={i} onMouseEnter={() => setHov(i)} />)}
              </div>
            </div>
            <div className="db-xax">
              {buckets.map((b, i) => <span key={i} className={i === h ? "is-on" : ""}>{i % step === 0 || i === n - 1 ? b.short : ""}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 거래 달력 ───────────────────────── */
function DbCalendar({ anchor, docs }) {
  const [ym, setYm] = useState(() => [anchor.getFullYear(), anchor.getMonth()]);
  const [sel, setSel] = useState(() => dKey(anchor));
  useEffect(() => { setYm([anchor.getFullYear(), anchor.getMonth()]); setSel(dKey(anchor)); }, [dKey(anchor)]);
  const [y, m] = ym;
  const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = first.getDay();
  const byDay = useMemo(() => { const o = {}; docs.forEach(d => { const k = String(d.date).slice(0, 10); (o[k] = o[k] || []).push(d); }); return o; }, [docs]);
  const today = dKey(new Date());
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  const move = (n) => setYm(([yy, mm]) => { const t = new Date(yy, mm + n, 1); return [t.getFullYear(), t.getMonth()]; });
  const list = (byDay[sel] || []).slice().sort((a, b) => a.id < b.id ? 1 : -1);
  const sd = dParse(sel);
  return (
    <section className="db-tray db-cal" aria-label="거래 달력">
      <div className="db-th is-tight">
        <h2>{y}년 {m + 1}월 <span>거래 달력</span></h2>
        <div className="db-cal-nav">
          <button type="button" onClick={() => move(-1)} aria-label="이전 달">{ic(IC.left, 12, 1.5)}</button>
          <button type="button" onClick={() => move(1)} aria-label="다음 달">{ic(IC.right, 12, 1.5)}</button>
        </div>
      </div>
      <div className="db-card db-cal-in">
        <div className="db-cal-w" aria-hidden="true">{WEEK.map((w, i) => <span key={w} className={i === 0 ? "is-sun" : ""}>{w}</span>)}</div>
        <div className="db-cal-g">
          {cells.map((d, i) => {
            if (!d) return <span key={i} className="db-cal-x" />;
            const k = y + "-" + dPad(m + 1) + "-" + dPad(d), has = !!byDay[k];
            return (
              <button key={i} type="button" className={"db-cal-d" + (k === sel ? " is-sel" : "")} onClick={() => setSel(k)} aria-pressed={k === sel} aria-label={(m + 1) + "월 " + d + "일" + (has ? ", 거래 " + byDay[k].length + "건" : "")}>
                <span className={"db-cal-n" + (k === today ? " is-today" : i % 7 === 0 ? " is-sun" : "")}>{d}</span>
                <span className={"db-cal-dot" + (has ? " is-on" : "")} />
              </button>
            );
          })}
        </div>
      </div>
      <div className="db-cal-h">
        <b>{sd.getMonth() + 1}월 {sd.getDate()}일 ({WEEK[sd.getDay()]}){sel === today ? " · 오늘" : ""}</b>
        <span>{list.length ? "거래 " + list.length + "건" : ""}</span>
      </div>
      {list.length ? list.slice(0, 2).map(d => (
        <a key={d.id} className="db-card db-ev" href={docHref(d)}>
          <span className={"db-tag is-" + d.kind}>{d.kind}</span>
          <span className="db-ev-t">{d.partner}</span>
          <span className="num db-ev-a">{won(d.total != null ? d.total : d.amount)}</span>
        </a>
      )) : <div className="db-card db-empty">거래가 없어요</div>}
      {list.length > 2 ? <div className="db-more">외 {list.length - 2}건</div> : null}
    </section>
  );
}

function App() {
  const [profileOpen, setProfileOpen] = useState(() => { try { const s = JSON.parse(localStorage.getItem("nonamed.session.v1")); return !!(s && s.needsProfile); } catch (e) { return false; } });
  const [q, setQ] = useState("");
  const [period, setPeriod] = useState(() => { try { const v = JSON.parse(localStorage.getItem("nonamed.dash.period.v1")); return DB_PERIODS.includes(v) ? v : "이번달"; } catch (e) { return "이번달"; } });
  useEffect(() => { try { localStorage.setItem("nonamed.dash.period.v1", JSON.stringify(period)); } catch (e) {} }, [period]);
  const [fl, setFl] = useState({ partner: "", mgr: "", tax: "" });
  const setF = (k) => (v) => setFl(p => ({ ...p, [k]: v }));
  const activeCount = Object.values(fl).filter(Boolean).length;

  const base = useMemo(() => H.filterAll(q), [q]);
  const all = useMemo(() => {
    const keepLines = (d) => {
      if (!fl.tax) return d;
      const lines = d.lines.filter(l => l.tax === fl.tax); if (!lines.length) return null;
      const supply = lines.reduce((a, l) => a + l.qty * l.price, 0), vat = lines.reduce((a, l) => a + (l.tax === "과세" ? Math.round(l.qty * l.price * 0.1) : 0), 0);
      return { ...d, lines, supply, vat, total: supply + vat };
    };
    const pass = (d) => (!fl.partner || d.partner === fl.partner) && (!fl.mgr || d.mgr === fl.mgr);
    const sales = base.sales.filter(pass).map(keepLines).filter(Boolean).map(d => ({ ...d, kind: "매출" }));
    const purch = base.purch.filter(pass).map(keepLines).filter(Boolean).map(d => ({ ...d, kind: "매입" }));
    const cash = fl.mgr || fl.tax ? [] : base.cash.filter(c => !fl.partner || c.partner === fl.partner).map(c => ({ ...c, kind: c.kind }));
    return { sales, purch, cash };
  }, [base, fl]);

  const anchor = useMemo(() => {
    const ds = H.SALES.concat(H.PURCH).map(d => d.date).sort();
    return ds.length ? dParse(ds[ds.length - 1]) : new Date();
  }, []);
  const [s0, e0, ps, pe] = periodRange(period, anchor);
  const sum = (arr, s, e) => arr.filter(d => inRange(d.date, s, e)).reduce((a, d) => a + d.total, 0);
  const saleCur = sum(all.sales, s0, e0), salePrev = sum(all.sales, ps, pe);
  const buyCur = sum(all.purch, s0, e0), buyPrev = sum(all.purch, ps, pe);

  /* 미수금·미지급금: 기준일까지 누적 (거래처별 매출 - 입금 / 매입 - 출금) */
  const bal = useMemo(() => {
    const ar = {}, ap = {}, lastIn = {};
    all.sales.forEach(d => { ar[d.partner] = (ar[d.partner] || 0) + d.total; });
    all.purch.forEach(d => { ap[d.partner] = (ap[d.partner] || 0) + d.total; });
    (fl.mgr || fl.tax ? [] : base.cash.filter(c => !fl.partner || c.partner === fl.partner)).forEach(c => {
      if (c.kind === "입금") { ar[c.partner] = (ar[c.partner] || 0) - c.amount; if (!lastIn[c.partner] || lastIn[c.partner] < c.date) lastIn[c.partner] = c.date; }
      else ap[c.partner] = (ap[c.partner] || 0) - c.amount;
    });
    const pos = (o) => Object.entries(o).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    return { ar: pos(ar), ap: pos(ap), lastIn };
  }, [all, base, fl]);
  const arSum = bal.ar.reduce((a, [, v]) => a + v, 0), apSum = bal.ap.reduce((a, [, v]) => a + v, 0);
  const kpis = [
    { label: "매출", value: won(saleCur), sub: chg(saleCur, salePrev) },
    { label: "매입", value: won(buyCur), sub: chg(buyCur, buyPrev) },
    { label: "미수금", value: won(arSum), sub: bal.ar.length ? "거래처 " + bal.ar.length + "곳" : "받을 돈 없음" },
    { label: "미지급금", value: won(apSum), sub: bal.ap.length ? "거래처 " + bal.ap.length + "곳" : "줄 돈 없음" },
  ];

  /* 추이 차트 칸 */
  const chart = useMemo(() => {
    const mk = (label, short, s, e) => ({ label, short, sale: sum(all.sales, s, e), buy: sum(all.purch, s, e) });
    if (period === "올해") {
      const y = anchor.getFullYear();
      return { title: "월별 매출 · 매입", sub: y + "년 · 단위 원", buckets: Array.from({ length: 12 }, (_, i) => mk((i + 1) + "월", (i + 1) + "월", new Date(y, i, 1), new Date(y, i + 1, 0))) };
    }
    if (period === "이번달") {
      const y = anchor.getFullYear(), m = anchor.getMonth(), n = new Date(y, m + 1, 0).getDate();
      return { title: "일별 매출 · 매입", sub: (m + 1) + "월 · 단위 원", buckets: Array.from({ length: n }, (_, i) => { const d = new Date(y, m, i + 1); return mk((m + 1) + "/" + (i + 1), String(i + 1), d, d); }) };
    }
    const end = period === "이번주" ? e0 : anchor;
    return { title: "일별 매출 · 매입", sub: "최근 7일 · 단위 원", buckets: Array.from({ length: 7 }, (_, i) => { const d = dAdd(end, i - 6); return mk((d.getMonth() + 1) + "/" + d.getDate(), (d.getMonth() + 1) + "/" + d.getDate() + " " + WEEK[d.getDay()], d, d); }) };
  }, [all, period, anchor]);

  const calDocs = useMemo(() => all.sales.concat(all.purch, all.cash.map(c => ({ ...c, total: c.amount }))), [all]);
  const recent = useMemo(() => all.sales.concat(all.purch).sort((a, b) => a.date === b.date ? (a.id < b.id ? 1 : -1) : a.date < b.date ? 1 : -1).slice(0, 8), [all]);
  const lowStock = useMemo(() => base.items.filter(i => i.stock < i.safety).sort((a, b) => a.stock / a.safety - b.stock / b.safety).slice(0, 4), [base]);
  const partners = useMemo(() => [...new Set(H.SALES.concat(H.PURCH).map(d => d.partner))].sort(), []);
  const mgrs = useMemo(() => [...new Set(H.SALES.concat(H.PURCH).map(d => d.mgr).filter(Boolean))].sort(), []);
  const fmtMD = (s) => { const d = dParse(s); return dPad(d.getMonth() + 1) + "." + dPad(d.getDate()); };

  return (
    <div className="layout db-root">
      <Sidebar active="home" />
      <div className="db-main">
        <DbTop q={q} setQ={setQ} />
        <div className="db-tray db-filters" role="group" aria-label="필터">
          <DbFilter label="거래처" value={fl.partner} options={partners} onChange={setF("partner")} />
          <DbFilter label="담당자" value={fl.mgr} options={mgrs} onChange={setF("mgr")} />
          <DbFilter label="과세구분" value={fl.tax} options={["과세", "면세"]} onChange={setF("tax")} />
          {base.q ? <span className="db-chip is-on is-static">{base.kind} · {base.q}<button type="button" onClick={() => setQ("")} aria-label="검색 해제">✕</button></span> : null}
          <div className="db-grow" />
          <span className="db-count" aria-label={"적용된 필터 " + (activeCount + (base.q ? 1 : 0)) + "개"}><b className="num">{activeCount + (base.q ? 1 : 0)}</b></span>
          <button type="button" className="db-chip db-reset" onClick={() => { setFl({ partner: "", mgr: "", tax: "" }); setQ(""); }}>필터 초기화 {ic(IC.reset, 15, 1.3)}</button>
        </div>

        <main className="db-content">
          <div className="db-head">
            <div className="db-title"><h1>대시보드</h1><span>기준일 {anchor.getFullYear()}.{dPad(anchor.getMonth() + 1)}.{dPad(anchor.getDate())} ({WEEK[anchor.getDay()]})</span></div>
            <div className="db-seg" role="group" aria-label="기간">
              {DB_PERIODS.map(p => <button key={p} type="button" className={p === period ? "is-on" : ""} aria-pressed={p === period} onClick={() => setPeriod(p)}>{p}</button>)}
            </div>
          </div>

          <section className="db-tray db-kpis" aria-label="요약">
            {kpis.map(k => (
              <div key={k.label} className="db-card db-kpi"><span>{k.label}</span><b className="num">{k.value}</b><em>{k.sub}</em></div>
            ))}
          </section>

          <div className="db-row2">
            <DbChart buckets={chart.buckets} title={chart.title} sub={chart.sub} />
            <DbCalendar anchor={anchor} docs={calDocs} />
          </div>

          <div className="db-row2">
            <section className="db-tray" aria-label="최근 거래">
              <div className="db-th"><h2>최근 거래</h2><a href="매출관리.html">전체 보기 ›</a></div>
              <div className="db-card db-tbl-wrap">
                {recent.length ? (
                  <table className="db-tbl">
                    <thead><tr><th>전표번호</th><th>일자</th><th>구분</th><th>거래처</th><th>품목</th><th className="is-r">합계금액</th></tr></thead>
                    <tbody>
                      {recent.map(d => (
                        <tr key={d.id}>
                          <td className="num"><a href={docHref(d)}>{d.id}</a></td>
                          <td className="num">{fmtMD(d.date)}</td>
                          <td><span className={"db-tag is-" + d.kind}>{d.kind}</span></td>
                          <td className="is-b">{d.partner}</td>
                          <td className="is-m">{docSummary(d)}</td>
                          <td className="num is-r is-b">{won(d.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : <div className="db-empty">해당 조건의 거래가 없어요</div>}
              </div>
            </section>

            <div className="db-col">
              <section className="db-tray" aria-label="미수금 상위">
                <div className="db-th"><h2>미수금 상위</h2><a href="매출관리.html?tab=미수금">미수금 ›</a></div>
                {bal.ar.length ? bal.ar.slice(0, 3).map(([name, v]) => (
                  <div key={name} className="db-card db-li">
                    <div><b>{name}</b><span>{bal.lastIn[name] ? "최종 입금 " + fmtMD(bal.lastIn[name]) : "입금 기록 없음"}</span></div>
                    <b className="num">{won(v)}</b>
                  </div>
                )) : <div className="db-card db-empty">받을 돈이 없어요</div>}
              </section>
              <section className="db-tray" aria-label="재고 부족">
                <div className="db-th"><h2>재고 부족</h2><a href="품목리스트.html?tab=현황">재고 현황 ›</a></div>
                {lowStock.length ? lowStock.map(it => (
                  <div key={it.code} className="db-card db-li">
                    <div><b>{it.name}{it.spec ? " " + it.spec : ""}</b><span>{it.code} · 안전재고 {it.safety}</span></div>
                    <span className="num db-badge">{it.stock}</span>
                  </div>
                )) : <div className="db-card db-empty">부족한 품목이 없어요</div>}
              </section>
            </div>
          </div>
        </main>
      </div>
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
