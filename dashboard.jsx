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
const docHref = (d) => (/^(S-|a-)/.test(d.id) ? "매출관리.html" : /^(P-|b-)/.test(d.id) ? "매입관리.html" : "입출금관리.html") + "?q=" + encodeURIComponent(d.id);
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
/* 상단 검색 → 거래처/품목 검색 팝업 (전표 입력의 거래처 검색 창과 같은 모양) */
const dbReadList = (k) => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
function dbSearchSets(q) {
  const H0 = window.HANA || {};
  const ps = dbReadList("nonamed.list.partners.v1"), is = dbReadList("nonamed.list.items.v1");
  const P = (ps && ps.length ? ps.filter(p => !p.stopped) : H0.PARTNERS || []).map(p => ({ code: String(p.code || p.id || ""), name: p.name || "", ceo: p.ceo || "", phone: p.phone || p.tel || p.mobile || "", region: p.region || ((String(p.addr || p.address || "").match(/\S+[구군시]/) || [""])[0]) }));
  const I = (is && is.length ? is.filter(x => !x.stopped && !/단종|사용중지/.test(x.status || "")) : H0.ITEMS || []).map(x => ({ code: String(x.code || x.id || ""), name: x.name || "", spec: x.spec || "", unit: x.unit || "" }));
  const t = String(q || "").trim().toLowerCase();
  const hit = (o, ks) => !t || ks.some(k => String(o[k] || "").toLowerCase().includes(t));
  return { 거래처: P.filter(p => hit(p, ["name", "code", "ceo", "phone", "region"])), 품목: I.filter(x => hit(x, ["name", "code", "spec"])) };
}
const DB_PICK_COLS = {
  거래처: [["code", "코드", "90px", 1], ["name", "거래처명", "minmax(120px,1.4fr)"], ["ceo", "대표자", "90px"], ["phone", "전화번호", "130px", 1], ["region", "지역", "90px"]],
  품목: [["code", "코드", "90px", 1], ["name", "품목명", "minmax(120px,1.4fr)"], ["spec", "규격", "100px"], ["unit", "단위", "70px"]],
};
const DB_NEW_HREF = { 거래처: "거래처등록.html?new=1", 품목: "품목리스트.html?new=1" };
function DbSearchPop({ q0, onPick, onClose }) {
  const [q, setQ] = useState(q0 || "");
  const [aq, setAq] = useState(q0 || "");   /* 목록에 반영된 검색어 — Enter 로 반영 */
  const sets = useMemo(() => dbSearchSets(aq), [aq]);
  const [kind, setKind] = useState(() => { const s0 = dbSearchSets(q0); return s0.거래처.length || !s0.품목.length ? "거래처" : "품목"; });
  const [act, setAct] = useState(0);
  const rowsAll = sets[kind] || [];
  const pg = useNmPage(rowsAll, aq + "|" + kind); const rows = pg.paged;
  React.useEffect(() => { setAct(0); }, [pg.page]);
  useEffect(() => { setAct(0); }, [aq, kind]);
  const inRef = useRef(null); useEffect(() => { inRef.current && inRef.current.focus(); }, []);
  const listRef = useRef(null);
  useEffect(() => { const el = listRef.current && listRef.current.children[act]; el && el.scrollIntoView({ block: "nearest" }); }, [act]);
  const addNew = () => { onClose(); window.dispatchEvent(new CustomEvent("nm:popup", { detail: { href: DB_NEW_HREF[kind] + (q.trim() ? "&name=" + encodeURIComponent(q.trim()) : ""), title: kind + " 신규" } })); };
  const key = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setAct(a => Math.min(rows.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAct(a => Math.max(0, a - 1)); }
    else if (e.key === "PageDown") { e.preventDefault(); pg.setPage(p => Math.min(pg.count, p + 1)); }
    else if (e.key === "PageUp") { e.preventDefault(); pg.setPage(p => Math.max(1, p - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); if (q !== aq) { setAq(q); return; } if (rows[act]) onPick(rows[act], kind); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); onClose(); }
    else if (e.key === "F2") { e.preventDefault(); addNew(); }
    else if (e.key === "Tab") { e.preventDefault(); setKind(k => k === "거래처" ? "품목" : "거래처"); }
  };
  const cols = DB_PICK_COLS[kind], tpl = cols.map(c => c[2]).join(" ");
  return (
    <div className="dbp-root" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dbp" role="dialog" aria-modal="true" aria-label={kind + " 검색"}>
        <header className="dbp-head">
          <div className="dbp-tabs" role="tablist">{["거래처", "품목"].map(k => <button key={k} type="button" role="tab" aria-selected={kind === k} className={kind === k ? "is-on" : ""} onClick={() => { setKind(k); inRef.current && inRef.current.focus(); }}>{k} 검색<em>{sets[k].length}</em></button>)}</div>
          <button type="button" className="dbp-x" aria-label="닫기" onClick={onClose}>{ic("M4 4l8 8M12 4l-8 8", 18, 1.6)}</button>
        </header>
        <label className="dbp-q">{ic(IC.search, 18)}<input ref={inRef} value={q} onChange={(e) => { setQ(e.target.value); if (!e.target.value) setAq(""); }} onKeyDown={key} /></label>
        <div className="dbp-tbl">
          <div className="dbp-row dbp-hd" style={{ gridTemplateColumns: tpl }}>{cols.map(c => <span key={c[0]}>{c[1]}</span>)}</div>
          <div className="dbp-list" ref={listRef}>
            {rows.length ? rows.map((r, i) => (
              <button key={r.code + i} type="button" className={"dbp-row" + (i === act ? " is-act" : "")} style={{ gridTemplateColumns: tpl }} onMouseEnter={() => setAct(i)} onClick={() => onPick(r, kind)}>
                {cols.map(c => <span key={c[0]} className={(c[3] ? "is-mono " : "") + (c[0] === "name" ? "is-name" : "")}>{r[c[0]] || ""}</span>)}
              </button>
            )) : <div className="dbp-empty">검색 결과가 없습니다</div>}
          </div>
        </div>
        <footer className="dbp-foot">
          <NmPager page={pg.page} count={pg.count} onPage={(n) => { pg.setPage(n); setTimeout(() => { const el = document.querySelector(".dbp-list"); if (el) el.scrollTop = 0; }, 0); }} pos="is-pick" />
          <span>{rowsAll.length}건 · ↑↓ 이동 · Enter 선택 · F2 신규</span>
          <button type="button" className="dbp-new" onClick={addNew}>+ 신규 <kbd>F2</kbd></button>
        </footer>
      </div>
    </div>
  );
}

function DbTop({ q, setQ }) {
  const [pop, setPop] = useState(null);
  const ref = useRef(null);
  /* 입력 중에는 그대로, 엔터를 눌러야 위젯에 반영 */
  const [txt, setTxt] = useState(q);
  useEffect(() => { setTxt(q); }, [q]);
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
      {window.AccountMenu ? <window.AccountMenu className="db-user" /> : null}
      <div className="db-grow" />
      <label className="db-search">
        {ic(IC.search, 15)}
        <span className="db-sr">통합 검색</span>
        <input ref={ref} value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const v = String(e.target.value).trim(); if (v) setPop({ q: v }); else setQ(""); } else if (e.key === "Escape") { setTxt(q); } }} enterKeyHint="search" placeholder="거래처 · 품목 검색" autoComplete="off" spellCheck={false} />
        {q || txt ? <button type="button" className="db-clear" onClick={() => { setTxt(""); setQ(""); }} aria-label="검색어 지우기">✕</button> : <kbd>Ctrl K</kbd>}
      </label>
      {pop ? <DbSearchPop q0={pop.q} onClose={() => setPop(null)} onPick={(r) => { setPop(null); setTxt(r.name); setQ(r.name); }} /> : null}
    </header>
  );
}


/* ══════════════════════════════════════════════════════════════
   대시보드 위젯 — 기본값은 빈 대시보드. 사람마다 위젯을 만들어 붙임.
   저장: nonamed.dash.widgets.v1 (개인 설정 · 서버 동기화 · 템플릿에 담으면 새 회사 시작값)
   위젯 설계도(spec): { id, title, menu, period, group, value, agg, filter, top, shape, size }
   메뉴·항목은 W_MENU_DEFS (입력항목 기준표: 항목유형·시스템/추가항목) — 화면 설정에서 켠 추가항목·바꾼 이름도 반영
   '만들기'는 지금은 이 화면 안의 문장 해석기로 만들고, AI 연결 뒤에는 같은 spec 을 AI가 만들어 줌.
   ══════════════════════════════════════════════════════════════ */
const W_KEY = "nonamed.dash.widgets.v1";
/* 코드 기준 묶음 — 공통 함수(colconfig)가 없는 화면에서도 동작하도록 감쌈 */
const wPK = (r) => (typeof nmPK === "function" ? nmPK(r) : String((r && r.partnerCode) || "~" + ((r && r.partner) || "")));
const wIK = (l) => (typeof nmIK === "function" ? nmIK(l) : String((l && l.code) || "~" + ((l && (l.item || l.name)) || "")));
const wPName = (k, f) => (typeof nmPName === "function" ? nmPName(k, f) : (f || String(k || "").replace(/^~/, "")));
const wIName = (k, f) => (typeof nmIName === "function" ? nmIName(k, f) : (f || String(k || "").replace(/^~/, "")));
/* ── 위젯 카탈로그: 메뉴별 데이터 구조 (입력항목 기준표 반영) ──
   항목유형 10종: 코드 문자 숫자 날짜 시간 전화 이메일 주소 선택 그룹
   s: true = 시스템 항목(이름 고정), false = 추가항목(이름 변경·숨김 가능)
   묶기 = 코드·문자·선택·그룹·주소 + 날짜(월/주/일/요일) · 값 = 숫자 (합계/평균/최대/최소) 또는 건수 · 조건 = 선택 항목 값 */
const W_BUCKETS = ["월", "주", "일", "요일"];
const W_AGGS = ["합계", "평균", "최대", "최소"];
const W_SHAPES = { table: "표 (라인별)", hbar: "가로 막대", vbar: "세로 막대", list: "목록", card: "숫자 카드", calendar: "달력", btn: "버튼만" };
/* 표(라인별 내역) 기본 칸 */
const W_COLS = {
  매출: ["일자", "거래처", "품목", "수량", "단가", "합계금액"], 매입: ["일자", "거래처", "품목", "수량", "단가", "합계금액"],
  수금: ["일자", "거래처", "금액", "메모"], 지급: ["일자", "거래처", "금액", "메모"], 입출금: ["일자", "구분", "거래처", "금액", "적요"],
  미수금: ["거래처", "금액"], 미지급금: ["거래처", "금액"], 거래처: ["거래처코드", "거래처", "대표", "구분", "지역"],
  품목: ["품목코드", "품목", "현재고", "안전재고", "판매가"], 재고조정: ["일자", "품목", "증감", "수량", "사유"],
  활동: ["일자", "유형", "거래처", "제목", "결과"], 세금: ["일자", "구분", "거래처", "증빙유형", "합계금액", "발행상태"],
};
const W_TOPS = { 3: "상위 3", 5: "상위 5", 10: "상위 10", 0: "전체" };
const W_SIZES = { 1: "1칸", 2: "2칸", 3: "3칸", 4: "4칸" };
const W_MONEY = /금액|단가|가액|부가세|입고가|판매가|잔액|차변|대변/;
const F = (k, t, s, opts) => ({ k, t, s: s !== false, ...(opts ? { opts } : {}) });
const wRd = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };

/* 화면 설정에서 켠 추가항목(이름 바꾼 것 포함)만 위젯 재료로 */
function wDocExtras(ns) {
  const hdr = wRd("nonamed." + ns + ".hdrFields.v1", []).filter(f => f && f.key && f.label).map(f => ({ ...F(f.label, "문자", false), src: "hdr", key: f.key }));
  const cols = wRd("nonamed." + ns + ".entryCols.v1", []).filter(c => c && c.key && c.label).map(c => ({ ...F(c.label, /money|num|number/.test(c.type || "") ? "숫자" : "문자", false), src: "line", key: c.key }));
  return hdr.concat(cols);
}
function wSlotExtras(metaKey) {
  const m = wRd(metaKey, {}) || {};
  const out = [];
  Object.keys(m).forEach(k => {
    const x = m[k] || {}, mm = /^x([tns])(\d+)$/.exec(k);
    if (!mm || !x.on || x.hide) return;
    const t = mm[1] === "n" ? "숫자" : mm[1] === "s" ? "그룹" : "문자";
    out.push({ ...F(x.label || (t === "숫자" ? "숫자형" : t === "그룹" ? "그룹" : "문자형") + mm[2], t, false), src: "slot", key: k });
  });
  return out;
}
function wDocFields(kind) {
  const ns = kind === "매출" ? "sales" : "purchase";
  const gm = wRd("nonamed." + ns + ".gridMeta.v1", {}) || {}, bl = wRd("nonamed." + ns + ".baseLabels.v1", {}) || {};
  const lab = (f, l) => (l && l !== f.k ? { ...f, label: l } : f);
  return [
    F("전표번호", "코드"), lab(F("일자", "날짜"), gm.date && gm.date.label), lab(F("거래처", "코드"), (gm.partner && gm.partner.label) || (kind === "매입" ? "매입처" : "")), F("거래처코드", "코드"),
    F("상태", "선택", true, ["주문", "완료"]), lab(F("담당자", "문자", false), gm.mgr && gm.mgr.label),
    F("품목코드", "코드"), lab(F("품목", "코드"), bl.name), lab(F("규격", "문자"), bl.spec), lab(F("단위", "문자"), bl.unit), F("과세구분", "선택", true, ["과세", "면세"]),
    lab(F("수량", "숫자"), bl.qty), lab(F("단가", "숫자"), bl.price), lab(F("공급가액", "숫자"), bl.supply), lab(F("부가세", "숫자"), bl.vat), F("합계금액", "숫자"),
    lab(F("적요", "문자", false), bl.memo),
  ].concat(wDocExtras(ns));
}

/* 견본 자료에 없는 메뉴(활동·재고조정·세금)는 견본 전표에서 만들어 보여줌 */
function wDerived(data) {
  const tax = [];
  [["매출", data.sales], ["매입", data.purch]].forEach(([g, docs]) => docs.filter(d => d.status === "완료").forEach((d, i) => tax.push({
    전표번호: "T-" + d.id.slice(2), 일자: d.date, 구분: g, 거래처: d.partner, 증빙유형: d.vat ? "전자세금계산서" : "계산서",
    발행상태: i % 4 === 0 ? "발행대기" : i % 4 === 3 ? "전송마감" : "발행완료", 공급가액: d.supply, 부가세: d.vat, 합계금액: d.total })));
  const TY = ["통화", "방문", "미팅", "메모", "이메일"], RS = ["진행중", "완료", "재연락", "보류"];
  const act = data.sales.map((d, i) => ({ 활동번호: "A-" + d.id.slice(2), 일자: d.date, 유형: TY[i % 5], 거래처: d.partner, 제목: (TY[i % 5]) + " · " + (d.lines[0] ? d.lines[0].name : ""), 결과: RS[i % 4], 담당: d.mgr || "-" }));
  const RE = ["실사 차이", "파손·폐기", "분실", "샘플 사용", "기타"];
  const adj = data.items.slice(0, 8).map((it, i) => ({ 전표번호: "J-26-" + String(31 + i).padStart(4, "0"), 일자: (data.sales[i % (data.sales.length || 1)] || { date: "" }).date, 품목: it.name, 증감: i % 3 === 2 ? "+" : "-", 수량: 1 + (i * 3) % 7, 사유: RE[i % 5], 비고: "" }));
  return { tax, act, adj };
}
function wBalance(docs, cash, kind) {
  const m = {}, last = {}, nm = {};
  cash.filter(c => c.kind === kind).forEach(c => { const k = wPK(c); nm[k] = nm[k] || c.partner; if (!last[k] || c.date > last[k]) last[k] = c.date; });
  docs.forEach(d => { const k = wPK(d); nm[k] = nm[k] || d.partner; m[k] = (m[k] || 0) + d.total; });
  cash.filter(c => c.kind === kind).forEach(c => { const k = wPK(c); m[k] = (m[k] || 0) - c.amount; });
  return Object.entries(m).filter(([, v]) => v > 0).map(([k, v]) => ({ 거래처: wPName(k, nm[k]), _pk: k, 금액: v, _last: last[k] || "" }));
}
function wDocRows(docs, ns) {
  const ex = wDocExtras(ns), out = [];
  docs.forEach(d => (d.lines.length ? d.lines : [{}]).forEach(l => {
    const sup = (l.qty || 0) * (l.price || 0), vat = window.nmLineVat ? window.nmLineVat(l) : (l.tax === "과세" ? Math.floor(sup * 0.1) : 0);
    const r = { _doc: d.id, _pk: wPK(d), _ik: wIK(l), 전표번호: d.id, 일자: d.date, 거래처: d.partner, 거래처코드: d.partnerCode || "", 상태: d.status, 담당자: d.mgr || "",
      품목코드: l.code || "", 품목: l.name || "", 규격: l.spec || "", 단위: l.unit || "", 과세구분: l.tax || "", 수량: l.qty || 0, 단가: l.price || 0, 공급가액: sup, 부가세: vat, 합계금액: sup + vat, 적요: l.memo || "" };
    ex.forEach(f => { const v = f.src === "hdr" ? (d.hdr || {})[f.key] : l[f.key]; r[f.k] = f.t === "숫자" ? Number(String(v || "").replace(/[^0-9.-]/g, "")) || 0 : (v || ""); });
    out.push(r);
  }));
  return out;
}
const wSlotRow = (r, src, ex) => { ex.forEach(f => { const v = src[f.key]; r[f.k] = f.t === "숫자" ? Number(String(v || "").replace(/[^0-9.-]/g, "")) || 0 : (v || ""); }); return r; };

/* 메뉴 정의: fields(항목) · date(기간 쓰는 날짜 항목) · rows(자료 → 한 줄씩) · d(기본 설계) */
const W_MENU_DEFS = {
  매출: { date: true, fields: () => wDocFields("매출"), rows: (D) => wDocRows(D.sales, "sales"), d: { group: "거래처", value: "합계금액" } },
  매입: { date: true, fields: () => wDocFields("매입"), rows: (D) => wDocRows(D.purch, "purchase"), d: { group: "거래처", value: "합계금액" } },
  수금: { date: true, fields: () => [F("일자", "날짜"), F("거래처", "코드"), F("금액", "숫자"), F("메모", "문자")],
    rows: (D) => D.cash.filter(c => c.kind === "입금").map(c => ({ _pk: wPK(c), 일자: c.date, 거래처: c.partner, 금액: c.amount, 메모: c.memo || "" })), d: { group: "거래처", value: "금액" } },
  지급: { date: true, fields: () => [F("일자", "날짜"), F("거래처", "코드"), F("금액", "숫자"), F("메모", "문자")],
    rows: (D) => D.cash.filter(c => c.kind !== "입금").map(c => ({ _pk: wPK(c), 일자: c.date, 거래처: c.partner, 금액: c.amount, 메모: c.memo || "" })), d: { group: "거래처", value: "금액" } },
  입출금: { date: true, fields: () => [F("전표번호", "코드"), F("일자", "날짜"), F("구분", "선택", true, ["입금", "출금"]), F("계좌", "코드"), F("계정과목", "코드"), F("거래처", "코드"), F("금액", "숫자"), F("적요", "문자", false)],
    rows: (D) => D.cash.map(c => ({ _doc: c.id, 전표번호: c.id, 일자: c.date, 구분: c.kind === "입금" ? "입금" : "출금", 계좌: c.account || "기본 계좌", 계정과목: c.kind === "입금" ? "외상매출금" : "외상매입금", 거래처: c.partner, 금액: c.amount, 적요: c.memo || "" })), d: { group: "구분", value: "금액" } },
  미수금: { date: false, fields: () => [F("거래처", "코드"), F("금액", "숫자")], rows: (D) => wBalance(D.sales, D.cash, "입금"), d: { group: "거래처", value: "금액", shape: "list" } },
  미지급금: { date: false, fields: () => [F("거래처", "코드"), F("금액", "숫자")], rows: (D) => wBalance(D.purch, D.cash, "출금"), d: { group: "거래처", value: "금액", shape: "list" } },
  거래처: { date: false, fields: () => [F("거래처코드", "코드"), F("거래처", "문자"), F("대표", "문자"), F("구분", "그룹", false), F("지역", "주소")].concat(wSlotExtras("nonamed.partner.fldMeta.v1")),
    rows: (D) => { const ex = wSlotExtras("nonamed.partner.fldMeta.v1"); return D.partners.map(p => wSlotRow({ 거래처코드: p.code, 거래처: p.name, 대표: p.ceo || "", 구분: p.kind || "", 지역: p.region || p.addr || "" }, p, ex)); }, d: { group: "구분", value: "건수", shape: "list", top: 0 } },
  품목: { date: false, fields: () => [F("품목코드", "코드"), F("품목", "문자"), F("규격", "문자"), F("단위", "문자"), F("과세구분", "선택", true, ["과세", "면세"]), F("상태", "선택", true, ["판매중", "품절"]), F("주거래처", "코드"),
      F("입고가", "숫자"), F("판매가", "숫자"), F("현재고", "숫자"), F("안전재고", "숫자"), F("재고금액", "숫자")].concat(wSlotExtras("nonamed.item.fldMeta.v1")),
    rows: (D) => { const ex = wSlotExtras("nonamed.item.fldMeta.v1"); return D.items.map(i => wSlotRow({ 품목코드: i.code, 품목: i.name + (i.spec ? " " + i.spec : ""), 규격: i.spec || "", 단위: i.unit || "", 과세구분: i.tax || "", 상태: i.status || "", 주거래처: i.partner || "",
      입고가: i.cost || 0, 판매가: i.price || 0, 현재고: i.stock || 0, 안전재고: i.safety || 0, 재고금액: (i.stock || 0) * (i.cost || 0), _low: (i.stock || 0) < (i.safety || 0) }, i, ex)); }, d: { group: "품목", value: "재고금액" } },
  재고조정: { date: true, fields: () => [F("전표번호", "코드"), F("일자", "날짜"), F("품목", "코드"), F("증감", "선택", true, ["+", "-"]), F("수량", "숫자"), F("사유", "선택", true, ["실사 차이", "파손·폐기", "분실", "샘플 사용", "기타"]), F("비고", "문자", false)],
    rows: (D) => wDerived(D).adj, d: { group: "사유", value: "수량", period: "올해" } },
  활동: { date: true, fields: () => [F("활동번호", "코드"), F("일자", "날짜"), F("유형", "선택", true, ["통화", "방문", "미팅", "메모", "이메일"]), F("거래처", "코드"), F("제목", "문자"), F("결과", "선택", true, ["진행중", "완료", "재연락", "보류"]), F("담당", "문자", false)],
    rows: (D) => wDerived(D).act, d: { group: "유형", value: "건수" } },
  세금: { date: true, fields: () => [F("전표번호", "코드"), F("일자", "날짜"), F("구분", "선택", true, ["매출", "매입"]), F("거래처", "코드"), F("증빙유형", "선택", true, ["전자세금계산서", "계산서", "현금영수증", "신용카드"]),
      F("발행상태", "선택", true, ["발행대기", "발행완료", "전송마감"]), F("공급가액", "숫자"), F("부가세", "숫자"), F("합계금액", "숫자")],
    rows: (D) => wDerived(D).tax, d: { group: "구분", value: "부가세" } },
};
const W_MENUS = W_MENU_DEFS;
/* 위젯에 붙는 메뉴 바로가기: 입력 / 조회 / 현황 / 상세 (메뉴마다 있는 것만) */
const W_LINKS = {
  매출: { 입력: "매출관리.html?new=1", 조회: "매출관리.html?tab=조회", 현황: "매출관리.html?tab=기간요약", 상세: "매출관리.html?tab=상세" },
  매입: { 입력: "매입관리.html?new=1", 조회: "매입관리.html?tab=조회", 현황: "매입관리.html?tab=기간요약", 상세: "매입관리.html?tab=상세" },
  수금: { 입력: "입출금관리.html", 조회: "입출금관리.html", 현황: "매출관리.html?tab=미수금" },
  지급: { 입력: "입출금관리.html", 조회: "입출금관리.html", 현황: "매입관리.html?tab=미수금" },
  입출금: { 입력: "입출금관리.html", 조회: "입출금관리.html" },
  미수금: { 입력: "입출금관리.html", 조회: "매출관리.html?tab=미수금", 상세: "매출관리.html?tab=상세" },
  미지급금: { 입력: "입출금관리.html", 조회: "매입관리.html?tab=미수금", 상세: "매입관리.html?tab=상세" },
  거래처: { 입력: "거래처등록.html", 조회: "거래처등록.html" },
  품목: { 입력: "품목리스트.html?new=1", 조회: "품목리스트.html", 현황: "품목리스트.html?tab=현황", 상세: "품목리스트.html?tab=수불부" },
  재고조정: { 입력: "품목리스트.html?tab=조정", 조회: "품목리스트.html?tab=조정", 현황: "품목리스트.html?tab=변동표", 상세: "품목리스트.html?tab=수불부" },
  활동: { 입력: "거래처등록.html?tab=활동", 조회: "거래처등록.html?tab=활동" },
  세금: { 입력: "세금관리.html?new=1", 조회: "세금관리.html" },
};
const W_LINK_ORDER = ["입력", "조회", "현황", "상세"];
const wLinks = (s) => { const L = W_LINKS[s.menu] || {}; return (Array.isArray(s.links) ? s.links : ["입력", "조회"]).filter(k => L[k]).sort((a, b) => W_LINK_ORDER.indexOf(a) - W_LINK_ORDER.indexOf(b)).map(k => [k, L[k]]); };
const W_GROUP_T = ["코드", "문자", "선택", "그룹", "주소", "전화", "이메일"];
function wMenuInfo(menu) {
  const M = W_MENU_DEFS[menu] || W_MENU_DEFS.매출;
  const fields = M.fields();
  const groups = (M.date ? ["건별"] : []).concat(fields.filter(f => W_GROUP_T.includes(f.t) && !/(번호|코드)$/.test(f.k)).map(f => f.k)).concat(M.date ? W_BUCKETS : []);
  const values = fields.filter(f => f.t === "숫자").map(f => f.k).concat(["건수"]);
  const filters = [];
  fields.filter(f => f.t === "선택" && f.opts).forEach(f => f.opts.forEach(o => filters.push(f.k + "=" + o)));
  if (menu === "품목") filters.unshift("재고=부족");
  return { M, fields, groups, values, filters, label: (k) => { const f = fields.find(x => x.k === k); return (f && f.label) || k; } };
}
/* AI에게 보낼 카탈로그: 칸 이름·유형·선택값만 (자료 없음) */
function wCatalog() {
  const out = {};
  Object.keys(W_MENU_DEFS).forEach(m => {
    const I = wMenuInfo(m);
    out[m] = { 기간: !!I.M.date, 칸: I.fields.map(f => f.label && f.label !== f.k ? f.k + "(" + f.label + ")" : f.k), 묶기: I.groups.map(g => I.label(g) !== g ? g + "(" + I.label(g) + ")" : g), 값: I.values, 조건: I.filters };
  });
  return out;
}

const wRead = () => { try { const v = JSON.parse(localStorage.getItem(W_KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
const wWrite = (v) => { try { localStorage.setItem(W_KEY, JSON.stringify(v)); } catch (e) {} };
const wId = () => "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

function wFix(sp) {
  let s = { ...sp };
  if (s.menu === "재고") s = { ...s, menu: "품목", filter: s.filter || "재고=부족", value: "현재고" };
  if (s.menu === "입출금" && s.group === "구분" && !s.value) s.value = "금액";
  const m = W_MENU_DEFS[s.menu] ? s.menu : "매출", I = wMenuInfo(m);
  s.menu = m;
  if (s.group === "품목" && m === "품목") s.group = "품목";
  if (s.group !== "" && !I.groups.includes(s.group)) s.group = I.M.d.group;
  if (!I.values.includes(s.value)) s.value = I.M.d.value;
  if (!W_AGGS.includes(s.agg)) s.agg = "합계";
  if (s.value === "건수") s.agg = "합계";
  if (s.filter && typeof s.filter === "object") s.filter = s.filter.f && s.filter.v ? s.filter.f + "=" + s.filter.v : "";
  if (!s.filter || !I.filters.includes(s.filter)) s.filter = "";
  if (!DB_PERIODS.includes(s.period)) s.period = I.M.d.period || "이번달";
  if (!(String(s.top) in W_TOPS)) s.top = 5;
  s.top = Number(s.top);
  if (!W_SHAPES[s.shape]) s.shape = "hbar";
  if (s.shape === "calendar" && !I.M.date) s.shape = "list";
  if (!W_SIZES[s.size]) s.size = 2;
  s.size = Number(s.size);
  const allK = I.fields.map(f => f.k);
  s.cols = (Array.isArray(s.cols) ? s.cols : []).filter((c, i, a) => allK.includes(c) && a.indexOf(c) === i);
  if (!s.cols.length) s.cols = (W_COLS[m] || allK.slice(0, 5)).filter(c => allK.includes(c));
  s.link = s.link !== false;
  s.f8 = !!s.f8;
  if (!Array.isArray(s.links)) s.links = ["입력", "조회"];
  return s;
}
function wTitle(s) {
  /* 사람이 붙인 것 같은 짧은 이름. 기간·조건은 이름 옆 작은 꼬리표(wTag)로 */
  const I = wMenuInfo(s.menu);
  if (s.shape === "btn") { const L = (s.links || []).filter(k => (W_LINKS[s.menu] || {})[k]); return s.menu + " " + (L.length === 1 ? L[0] : "바로가기"); }
  if (s.menu === "품목" && s.filter === "재고=부족") return "재고 부족";
  if (s.shape === "calendar") return s.menu + " 달력";
  if (s.shape === "table" || s.group === "건별") return s.menu + " 내역";
  const def = { 매출: "합계금액", 매입: "합계금액", 수금: "금액", 지급: "금액", 입출금: "금액", 미수금: "금액", 미지급금: "금액", 재고조정: "수량", 활동: "건수", 세금: "부가세" }[s.menu];
  const val = s.value === def || s.value === "건수" && s.menu === "활동" ? "" : " " + (s.value === "건수" ? "건수" : I.label(s.value));
  const agg = s.agg && s.agg !== "합계" ? " " + s.agg : "";
  if (!s.group) return s.menu + val + agg;
  if (s.group === "요일") return "요일별 " + s.menu + val + agg;
  if (W_BUCKETS.includes(s.group)) return s.menu + val + " 추이";
  if ((s.menu === "미수금" || s.menu === "미지급금") && s.group === "거래처") return s.menu;
  const by = (s.menu === "품목" && s.group === "품목") || (s.menu === "거래처" && s.group === "거래처") ? "" : I.label(s.group) + "별 ";
  const top = s.top && (s.shape === "hbar" || s.shape === "list" || s.shape === "vbar") ? " TOP" + s.top : "";
  return (by + s.menu + val + agg + top).trim();
}
const W_PER_TAG = { 오늘: "오늘", 이번주: "이번 주", 이번달: "이번 달", 올해: "올해" };
function wTag(sp) {
  const s = wFix(sp), I = wMenuInfo(s.menu), t = [];
  if (I.M.date && s.shape !== "btn" && s.shape !== "calendar") t.push(W_BUCKETS.includes(s.group) ? s.group + "별 · " + W_PER_TAG[s.period] : W_PER_TAG[s.period]);
  if (s.filter && s.filter !== "재고=부족") t.push(s.filter.split("=")[1]);
  return t.join(" · ");
}

/* 문장 → 설계도 (찾은 것만. '고쳐 달라고 하기'는 지금 설계도에 덮어씀) */
function wParse(text, cur) {
  const t = String(text || "").replace(/\s+/g, " ");
  const o = {};
  if (/미수|받을\s?돈|외상\s?매출/.test(t)) o.menu = "미수금";
  else if (/미지급|줄\s?돈|외상\s?매입/.test(t)) o.menu = "미지급금";
  else if (/세금|계산서|증빙|현금영수증|신용카드|발행/.test(t)) o.menu = "세금";
  else if (/활동|통화|방문|미팅|상담|연락/.test(t)) o.menu = "활동";
  else if (/조정|폐기|파손|분실|실사|샘플/.test(t)) o.menu = "재고조정";
  else if (/재고|부족|품절|판매가|입고가|단가표/.test(t)) o.menu = "품목";
  else if (/수금/.test(t)) o.menu = "수금";
  else if (/지급/.test(t)) o.menu = "지급";
  else if (/입금|출금|입출금|계좌|통장/.test(t)) o.menu = "입출금";
  else if (/매입|구매|사입/.test(t)) o.menu = "매입";
  else if (/매출|판매|팔린/.test(t)) o.menu = "매출";
  else if (/거래처\s?(수|목록|몇|등록|구분|지역)|거래처만|몇\s?곳/.test(t)) o.menu = "거래처";
  else if (/품목\s?(수|목록|몇|등록)/.test(t)) o.menu = "품목";
  const menu = o.menu || (cur && cur.menu) || "매출";
  const I = wMenuInfo(menu);
  if (/오늘|금일/.test(t)) o.period = "오늘";
  else if (/이번\s?주|금주|주간/.test(t)) o.period = "이번주";
  else if (/올해|금년|연간|1년|일년/.test(t)) o.period = "올해";
  else if (/이번\s?달|이달|금월|월간/.test(t)) o.period = "이번달";
  /* 묶기: "<항목>별" 우선, 날짜 묶음, 그다음 흔한 말 */
  const byName = I.groups.filter(g => !W_BUCKETS.includes(g)).sort((a, b) => b.length - a.length).find(g => new RegExp("(" + g + "|" + I.label(g) + ")\\s?(별|마다|기준)").test(t));
  /* 칸 목록: "일자/거래처/품목/수량/금액" 처럼 적은 칸을 적은 순서대로 */
  const syn = { 금액: I.fields.some(f => f.k === "합계금액") ? "합계금액" : "금액", 날짜: "일자", 판매일: "일자", 업체: "거래처", 상품: "품목", 품명: "품목", 품목명: "품목", 개수: "수량", 가격: "단가" };
  const colHits = [];
  t.split(/[\/,·|]|\s+/).map(w => w.replace(/(별|만|도|이랑|하고|랑)$/, "").trim()).filter(Boolean).forEach(w => {
    const f = I.fields.find(x => x.k === w || x.label === w) || (syn[w] && I.fields.find(x => x.k === syn[w]));
    if (f && !colHits.includes(f.k)) colHits.push(f.k);
  });
  /* 띄어쓰기 없이 쓴 말("품목코드도보이게해줘")도 칸 이름을 찾음 — 긴 이름부터, 겹치지 않게, 적은 순서대로 */
  if (!colHits.length) {
    const names = [];
    I.fields.forEach(f => { names.push([f.k, f.k]); if (f.label && f.label !== f.k) names.push([f.label, f.k]); });
    Object.keys(syn).forEach(w => { const f = I.fields.find(x => x.k === syn[w]); if (f) names.push([w, f.k]); });
    names.sort((a, b) => b[0].length - a[0].length);
    const used = [], found = [];
    names.forEach(([w, k]) => { let i = t.indexOf(w); while (i >= 0) { const j = i + w.length; if (!used.some(([a, b]) => i < b && j > a)) { used.push([i, j]); found.push([i, k]); break; } i = t.indexOf(w, i + 1); } });
    found.sort((a, b) => a[0] - b[0]).forEach(([, k]) => { if (!colHits.includes(k)) colHits.push(k); });
  }
  /* 지금 표에 칸 더하기·빼기: "품목코드도 보이게", "단가 빼줘" → 칸만 바꿈 */
  if (cur && cur.shape === "table" && Array.isArray(cur.cols) && colHits.length) {
    const del = /빼|없애|지워|숨겨|안\s?보이게|제외/.test(t), add = !del && /도|추가|넣어|보이게|보여|더|붙여/.test(t);
    if (del || add) {
      let cols = cur.cols.slice();
      if (del) cols = cols.filter(c => !colHits.includes(c));
      else colHits.forEach(k => { if (cols.includes(k)) return; const at = cols.indexOf(k.replace(/코드$/, "")); if (at >= 0) cols.splice(at, 0, k); else cols.push(k); });
      return { cols };
    }
  }
  if (/달력|캘린더|일정표|스케줄|월간\s?일정/.test(t)) { o.shape = "calendar"; o.period = "이번달"; if (!o.menu && /일정|약속|방문|미팅/.test(t)) o.menu = "활동"; }
  const wantRows = o.shape === "calendar" ? false : /내역|라인|건별|전표|기록|히스토리|하나씩|한\s?건씩|조회|표/.test(t) || colHits.length >= 3 || (/목록|리스트/.test(t) && !/별/.test(t) && I.M.date);
  if (wantRows && !byName && !/요일|월별|주별|일별/.test(t)) { o.shape = "table"; if (colHits.length >= 2) o.cols = I.M.date && !colHits.includes("일자") ? ["일자"].concat(colHits) : colHits; if (!/상위|\d+\s?(건|개|곳|줄)/.test(t)) o.top = /전체|전부|모두/.test(t) ? 0 : 10; }
  if (o.shape === "table" || o.shape === "calendar") {}
  else if (/요일/.test(t)) o.group = "요일";
  else if (/월별|달별|매월|추이|흐름/.test(t) && I.groups.includes("월")) { o.group = "월"; if (!o.period) o.period = "올해"; }
  else if (/주별|주간별|매주/.test(t) && I.groups.includes("주")) { o.group = "주"; if (!o.period) o.period = "올해"; }
  else if (/일별|날짜별|매일/.test(t) && I.groups.includes("일")) o.group = "일";
  else if (byName) o.group = byName;
  else if (/품목|상품|제품/.test(t) && I.groups.includes("품목")) o.group = "품목";
  else if (/담당|직원|사원|영업자/.test(t)) o.group = I.groups.includes("담당자") ? "담당자" : I.groups.includes("담당") ? "담당" : undefined;
  else if (/거래처|업체|고객/.test(t) && I.groups.includes("거래처") && menu !== "거래처") o.group = "거래처";
  else if (/합계만|총액|전체\s?합|얼마/.test(t)) o.group = "";
  if (o.group === undefined) delete o.group;
  /* 값 */
  const numHit = I.values.filter(v => v !== "건수").sort((a, b) => b.length - a.length).find(v => t.includes(v) || t.includes(I.label(v)));
  if (/건수|몇\s?건|횟수|몇\s?번|몇\s?곳|\S\s수(\s|$)/.test(t)) o.value = "건수";
  else if (numHit && numHit !== o.group) o.value = numHit;
  else if (/몇\s?개|갯수|개수/.test(t)) o.value = I.values.includes("수량") ? "수량" : "건수";
  else if (/재고/.test(t) && menu === "품목") o.value = "현재고";
  else if (/금액|매출액|매입액|얼마/.test(t)) o.value = I.values.includes("합계금액") ? "합계금액" : I.values.includes("금액") ? "금액" : undefined;
  if (o.value === undefined) delete o.value;
  if (/평균/.test(t)) o.agg = "평균"; else if (/최대|가장\s?큰|제일\s?큰|최고/.test(t)) o.agg = "최대"; else if (/최소|가장\s?작은|제일\s?작은|최저/.test(t)) o.agg = "최소";
  /* 조건: 선택 항목 값이 문장에 있으면 */
  if (/부족|모자란|품절\s?임박/.test(t) && menu === "품목") o.filter = "재고=부족";
  else {
    const t2 = t.replace(/입출금|미수금|미지급금|재고조정/g, " ").replace(menu, " ").replace(new RegExp((o.group || "@@") + "\\s?별", "g"), " ");
    const hit = I.filters.filter(f => f !== "재고=부족").map(f => [f, f.split("=")[1]]).filter(([, v]) => v.length > 1 && v !== menu && t2.includes(v)).sort((a, b) => b[1].length - a[1].length)[0];
    if (hit) o.filter = hit[0];
    else if (/조건\s?(없이|빼|해제)|전부\s?다/.test(t)) o.filter = "";
  }
  const n = t.match(/(?:상위|탑|top)\s*(\d+)|(\d+)\s*(?:곳|개|위|명|등)/i);
  if (n) { const v = Number(n[1] || n[2]); o.top = v <= 3 ? 3 : v <= 5 ? 5 : 10; }
  if (/전체|모두|전부/.test(t) && !/전체\s?합/.test(t)) o.top = 0;

  if (o.shape === "table" || o.shape === "calendar") {}
  else if (/바로\s?가기|버튼|입력\s?(창|화면|하기)?$|입력\s?버튼/.test(t)) { o.shape = "btn"; o.size = 1; if (/입력/.test(t) && !/조회|현황|상세/.test(t)) o.links = ["입력"]; else { const L = ["입력", "조회", "현황", "상세"].filter(k => t.includes(k)); if (L.length) o.links = L; } }
  else if (/목록|리스트|표/.test(t)) o.shape = "list";
  else if (/숫자|합계만|카드|총액|얼마/.test(t)) o.shape = "card";
  else if (/세로|추이|흐름|꺾은|월별|일별|주별|요일/.test(t)) o.shape = "vbar";
  else if (/가로|막대|그래프|차트/.test(t)) o.shape = "hbar";
  if (/검색\s?(따로|무시|안\s?따라|독립)|독립/.test(t)) o.link = false; else if (/검색\s?(따라|같이|묶)/.test(t)) o.link = true;
  if (o.shape === "btn") {} else if (/크게|넓게|한\s?줄/.test(t) || (o.shape === "table" && !cur)) o.size = 4;
  else if (/작게|좁게/.test(t)) o.size = 1;
  if (o.menu && cur && o.menu !== cur.menu) { if (!("group" in o)) o.group = wMenuInfo(o.menu).M.d.group; if (!("value" in o)) o.value = wMenuInfo(o.menu).M.d.value; if (!("filter" in o)) o.filter = ""; }
  return o;
}
function wBuild(text) {
  const p = wParse(text, null);
  const I = wMenuInfo(p.menu || "매출");
  const base = { menu: p.menu || "매출", period: "이번달", group: "거래처", value: "합계금액", agg: "합계", filter: "", top: 5, shape: "hbar", size: 2, ...I.M.d };
  if (p.filter === "재고=부족") Object.assign(base, { value: "현재고", shape: "list", top: 0 });
  const s = wFix({ ...base, ...p });
  if (s.group === "건별" && !("shape" in p)) s.shape = "list";
  if (s.shape === "table" && !("top" in p)) s.top = 10;
  if (p.shape === "calendar") { const mn = p.menu || "매출"; if (!("value" in p)) s.value = mn === "활동" ? "건수" : s.value; if (!("size" in p)) s.size = 2; }
  if (W_BUCKETS.includes(s.group) && !("shape" in p)) s.shape = "vbar";
  if (W_BUCKETS.includes(s.group) && !("top" in p)) s.top = 0;
  if (s.group === "" && !("shape" in p)) s.shape = "card";
  if (s.shape === "card" && !("group" in p) && !s.filter) s.group = "";
  return { ...s, title: wTitle(s) };
}

/* 설계도 → 숫자 (브라우저 안에서만 계산) */
const W_DOW = ["월", "화", "수", "목", "금", "토", "일"];
function wCompute(sp, data, anchor) {
  const s = wFix(sp), I = wMenuInfo(s.menu);
  let rows = I.M.rows(data);
  if (I.M.date) { const [ps, pe] = periodRange(s.period, anchor); rows = rows.filter(r => inRange(r.일자, ps, pe)); }
  if (s.filter === "재고=부족") rows = rows.filter(r => r._low);
  else if (s.filter) { const [f, v] = s.filter.split("="); rows = rows.filter(r => String(r[f]) === v); }
  if (s.shape === "table") {
    const sorted = I.M.date ? rows.map((r, i) => [r, i]).sort((a, b) => String(b[0].일자).localeCompare(String(a[0].일자)) || a[1] - b[1]).map(x => x[0]) : rows;
    const list = s.top ? sorted.slice(0, s.top) : sorted;
    const cols = s.cols.map(k => { const f = I.fields.find(x => x.k === k) || { k, t: "문자" }; return { k, label: I.label(k), num: f.t === "숫자", date: f.t === "날짜" }; });
    const sums = {}; cols.filter(c => c.num).forEach(c => { sums[c.k] = sorted.reduce((a, r) => a + (Number(r[c.k]) || 0), 0); });
    return { table: true, rows: list, all: sorted.length, cols, sums, spec: s, info: I, unit: "", total: 0, max: 1 };
  }
  /* 지난 기간 (비교용) */
  const prevRows = (() => {
    if (!I.M.date || s.shape === "table") return null;
    const pr = periodRange(s.period, anchor);
    let rr = I.M.rows(data).filter(r => inRange(r.일자, pr[2], pr[3]));
    if (s.filter && s.filter !== "재고=부족") { const [f, v] = s.filter.split("="); rr = rr.filter(r => String(r[f]) === v); }
    return rr;
  })();
  const sumOf = (rr) => s.value === "건수" ? new Set(rr.map((r, i) => r._doc || i)).size : rr.reduce((a, r) => a + (Number(r[s.value]) || 0), 0);
  const bucket = (d) => {
    const k = String(d || "").slice(0, 10); if (!k) return ["-", "-"];
    if (s.group === "월") return [Number(k.slice(5, 7)) + "월", k.slice(0, 7)];
    if (s.group === "일") return [Number(k.slice(5, 7)) + "/" + Number(k.slice(8, 10)), k];
    const dt = dParse(k);
    if (s.group === "요일") { const i = (dt.getDay() + 6) % 7; return [W_DOW[i], String(i)]; }
    const mon = dAdd(dt, -((dt.getDay() + 6) % 7)); return [(mon.getMonth() + 1) + "/" + mon.getDate() + "주", dKey(mon)];
  };
  const g = new Map();
  rows.forEach(r => {
    let id, k, o;
    if (s.group === "건별") { id = r._doc || r.전표번호 || r.활동번호 || ("#" + rows.indexOf(r)); k = r.거래처 || r.제목 || r.품목 || id; o = String(r.일자 || "") + id; }
    else {
      [k, o] = !s.group ? ["전체", ""] : W_BUCKETS.includes(s.group) ? bucket(r.일자) : [String(r[s.group] == null || r[s.group] === "" ? "(없음)" : r[s.group]), ""]; id = k;
      /* 거래처·품목 묶음은 코드 기준, 이름은 마스터 현재 이름 */
      if (s.group === "거래처" && r._pk) { id = "p:" + r._pk; k = wPName(r._pk, k); }
      else if (s.group === "품목" && r._ik) { id = "i:" + r._ik; k = wIName(r._ik, k); }
    }
    let e = g.get(id); if (!e) { e = { id, k, o, n: 0, sum: 0, max: -Infinity, min: Infinity, docs: new Set(), sub: "", r: 0, first: r }; g.set(id, e); }
    const v = s.value === "건수" ? 0 : Number(r[s.value]) || 0;
    e.n++; e.sum += v; e.max = Math.max(e.max, v); e.min = Math.min(e.min, v); e.docs.add(r._doc || e.n + ":" + k);
    if (s.filter === "재고=부족") { e.sub = "안전재고 " + won(r.안전재고); e.r = (r.현재고 || 0) / (r.안전재고 || 1); }
    if ("_last" in r && (s.menu === "미수금" || s.menu === "미지급금")) {
      if (!r._last) { e.sub = (s.menu === "미수금" ? "입금" : "지급") + " 기록 없음"; e.warn = true; }
      else { const dd = Math.round((anchor - dParse(r._last)) / 864e5); e.sub = "마지막 " + (s.menu === "미수금" ? "입금" : "지급") + " " + dd + "일 전"; e.warn = dd >= 30; }
    }
  });
  const subOf = (e) => {
    const r = e.first, d = String(r.일자 || "").slice(5).replace("-", "/");
    const tag = ["유형", "구분", "사유", "증감", "발행상태", "결과", "상태"].map(f => r[f]).filter(Boolean)[0] || "";
    const what = r.품목 && r.거래처 ? r.품목 + (e.n > 1 ? " 외 " + (e.n - 1) + "건" : "") : (r.적요 || r.메모 || (r.제목 && r.거래처 ? r.거래처 : "") || "");
    return [d, tag, what].filter(Boolean).join(" · ");
  };
  const out = [...g.values()].map(e => ({ id: e.id, k: e.k, o: e.o, sub: s.group === "건별" ? subOf(e) : e.sub, r: e.r, warn: e.warn,
    v: s.value === "건수" ? e.docs.size : s.agg === "평균" ? Math.round(e.sum / (e.n || 1)) : s.agg === "최대" ? e.max : s.agg === "최소" ? e.min : e.sum }));
  if (s.group === "건별") out.sort((a, b) => String(b.o).localeCompare(String(a.o)));
  else if (W_BUCKETS.includes(s.group)) out.sort((a, b) => String(a.o).localeCompare(String(b.o)));
  else if (s.filter === "재고=부족") out.sort((a, b) => a.r - b.r);
  else out.sort((a, b) => b.v - a.v);
  const list = s.top && s.group ? out.slice(0, s.top) : out;
  const unit = s.value === "건수" ? "건" : W_MONEY.test(s.value) || W_MONEY.test(I.label(s.value)) ? "원" : s.value === "수량" ? "개" : "";
  const total = s.value === "건수" ? new Set(rows.map((r, i) => r._doc || i)).size : list.reduce((a, r) => a + r.v, 0);
  let prev = null, prevBy = null;
  if (prevRows) {
    prev = sumOf(prevRows);
    if (s.group === "월" && s.period === "올해") { prevBy = {}; prevRows.forEach(r => { const k = Number(String(r.일자).slice(5, 7)) + "월"; prevBy[k] = (prevBy[k] || 0) + (s.value === "건수" ? 1 : Number(r[s.value]) || 0); }); }
  }
  const cur = sumOf(rows);
  return { rows: list, unit, total, cur, prev, prevBy, max: Math.max(1, ...list.map(r => r.v), ...(prevBy ? Object.values(prevBy) : [])), spec: s, info: I };
}

/* 달력: 이번 달 칸마다 그날 값, 날짜를 누르면 그날 내역 */
function WidgetCalendar({ spec, data, anchor }) {
  const s = wFix(spec), I = wMenuInfo(s.menu);
  const [off, setOff] = useState(0);
  const base = new Date(anchor.getFullYear(), anchor.getMonth() + off, 1);
  const y = base.getFullYear(), m = base.getMonth(), days = new Date(y, m + 1, 0).getDate(), lead = base.getDay();
  const ym = y + "-" + String(m + 1).padStart(2, "0");
  let rows = I.M.rows(data).filter(r => String(r.일자 || "").slice(0, 7) === ym);
  if (s.filter && s.filter !== "재고=부족") { const [f, v] = s.filter.split("="); rows = rows.filter(r => String(r[f]) === v); }
  const by = {};
  rows.forEach(r => { const d = Number(String(r.일자).slice(8, 10)); (by[d] = by[d] || []).push(r); });
  const val = (rr) => s.value === "건수" ? new Set(rr.map((r, i) => r._doc || i)).size : rr.reduce((a, r) => a + (Number(r[s.value]) || 0), 0);
  const todayKey = dKey(anchor), max = Math.max(1, ...Object.values(by).map(val));
  const [sel, setSel] = useState(null);
  const pick = sel && by[sel] ? by[sel] : null;
  const name = (r) => r.거래처 || r.제목 || r.품목 || r.전표번호 || "";
  const docs = pick ? Object.values(pick.reduce((a, r) => { const k = r._doc || name(r) + Math.random(); (a[k] = a[k] || { n: name(r), v: 0, c: 0, sub: r.유형 || r.상태 || r.구분 || "" }); a[k].v += s.value === "건수" ? 0 : Number(r[s.value]) || 0; a[k].c++; return a; }, {})) : [];
  const fmt = (v) => s.value === "건수" ? v + "건" : H.short(v);
  return (
    <div className="wg-cal">
      <div className="wg-cal-nav"><button type="button" onClick={() => { setOff(off - 1); setSel(null); }} aria-label="이전 달">‹</button><b className="num">{y}년 {m + 1}월</b><button type="button" onClick={() => { setOff(off + 1); setSel(null); }} aria-label="다음 달">›</button>{off ? <button type="button" className="wg-cal-today" onClick={() => { setOff(0); setSel(null); }}>이번 달</button> : null}<span className="db-grow" /><span className="num wg-cal-sum">{s.value === "건수" ? "합계 " : "합계 "}{s.value === "건수" ? val(rows) + "건" : won(val(rows)) + "원"}</span></div>
      <div className="wg-cal-grid" role="grid" aria-label={y + "년 " + (m + 1) + "월"}>
        {["일", "월", "화", "수", "목", "금", "토"].map((d, i) => <span key={d} className={"wg-cal-dow" + (i === 0 ? " is-sun" : "")}>{d}</span>)}
        {Array.from({ length: lead }, (_, i) => <span key={"b" + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const d = i + 1, rr = by[d], v = rr ? val(rr) : 0, key = ym + "-" + String(d).padStart(2, "0");
          const dow = (lead + i) % 7;
          return (
            <button key={d} type="button" role="gridcell" aria-selected={sel === d} className={"wg-cal-d" + (key === todayKey ? " is-today" : "") + (sel === d ? " is-sel" : "") + (rr ? " has" : "") + (dow === 0 ? " is-sun" : "")} onClick={() => setSel(sel === d ? null : d)}>
              <span className="num wg-cal-n">{d}</span>
              {rr ? <span className="num wg-cal-v">{fmt(v)}</span> : null}
              {rr ? <span className="wg-cal-bar" style={{ width: Math.max(12, v / max * 100) + "%" }} /> : null}
            </button>
          );
        })}
      </div>
      {pick ? (
        <div className="wg-cal-day">
          <div className="wg-cal-dh"><b>{m + 1}월 {sel}일</b><span className="num">{fmt(val(pick))}</span></div>
          {docs.slice(0, 6).map((x, i) => <div key={i} className="wg-cal-row"><span>{x.n}{x.sub ? <em>{x.sub}</em> : null}</span><b className="num">{s.value === "건수" ? x.c + "건" : won(x.v)}</b></div>)}
          {docs.length > 6 ? <div className="wg-cal-more">외 {docs.length - 6}건</div> : null}
        </div>
      ) : null}
    </div>
  );
}

function WidgetView({ spec, data, anchor }) {
  if (spec.shape === "btn") {
    const L = wLinks(wFix(spec));
    return <div className="wg-bigbtns">{L.length ? L.map(([k, h]) => <a key={k} href={h} className={k === "입력" ? "is-main" : ""} onClick={(e) => wOpen(e, k, h)}>{spec.menu} {k}{k === "입력" && spec.f8 ? <kbd className="wg-kbd">F8</kbd> : null}</a>) : <span className="wg-empty">버튼을 골라 주세요</span>}</div>;
  }
  if (wFix(spec).shape === "calendar") return <WidgetCalendar spec={spec} data={data} anchor={anchor} />;
  const r = wCompute(spec, data, anchor);
  const fmtV = (v) => won(v) + (r.unit === "원" ? "" : r.unit);
  if (r.table) {
    if (!r.rows.length) return <div className="wg-empty">{r.info.M.date ? "해당 기간에 자료가 없습니다" : "자료가 없습니다"}</div>;
    const cell = (c, v) => c.num ? won(v) : c.date ? String(v || "").slice(5).replace("-", "/") : (v === "" || v == null ? "-" : String(v));
    return (
      <div className="wg-tbl-w">
        <table className="wg-tbl">
          <thead><tr>{r.cols.map(c => <th key={c.k} className={c.num ? "is-n" : ""}>{c.label}</th>)}</tr></thead>
          <tbody>{r.rows.map((x, i) => <tr key={i}>{r.cols.map(c => <td key={c.k} className={c.num ? "is-n num" : ""}>{/^(상태|결과|발행상태)$/.test(c.k) && x[c.k] ? <span className={"wg-pill " + (/완료|발행완료|전송마감/.test(x[c.k]) ? "is-good" : /주문|대기|재연락|진행/.test(x[c.k]) ? "is-bad" : "")}>{x[c.k]}</span> : cell(c, x[c.k])}</td>)}</tr>)}</tbody>
          {r.cols.some(c => c.num) ? <tfoot><tr>{r.cols.map((c, i) => <td key={c.k} className={c.num ? "is-n num" : ""}>{c.num && !/단가|가$/.test(c.k) ? won(r.sums[c.k]) : i === 0 ? "합계 " + r.all + "줄" : ""}</td>)}</tr></tfoot> : null}
        </table>
        {r.all > r.rows.length ? <div className="wg-tbl-more">최근 {r.rows.length}줄 · 전체 {r.all}줄</div> : null}
      </div>
    );
  }
  const low = r.spec.filter === "재고=부족";
  const PREV_LBL = { 오늘: "어제보다", 이번주: "지난주보다", 이번달: "지난달보다", 올해: "작년보다" };
  const goodUp = ["매출", "수금", "입출금", "활동"].includes(r.spec.menu);
  const delta = (cur, prev) => {
    if (prev == null) return null;
    if (!prev) return cur ? <em className="wg-delta">{PREV_LBL[r.spec.period].replace("보다", "")} 자료 없음</em> : null;
    const pct = (cur - prev) / prev * 100, up = pct >= 0;
    return <em className={"wg-delta " + (Math.abs(pct) < 0.05 ? "" : (up === goodUp ? "is-good" : "is-bad"))}>{up ? "▲" : "▼"} {Math.abs(pct).toFixed(1)}%  {PREV_LBL[r.spec.period]}</em>;
  };
  if (!r.rows.length) return <div className="wg-empty">{low ? "부족한 품목이 없습니다" : r.info.M.date ? "해당 기간에 자료가 없습니다" : "자료가 없습니다"}</div>;
  if (r.spec.shape === "card") {
    const one = !r.spec.group || r.rows.length === 1;
    const big = low ? r.rows.length + "개" : one ? fmtV(r.rows[0].v) : fmtV(r.spec.agg === "합계" || r.spec.value === "건수" ? r.total : r.rows[0].v);
    const lbl = low ? "부족 품목" : one ? (r.spec.value === "건수" ? "건수" : r.info.label(r.spec.value) + (r.spec.agg !== "합계" ? " " + r.spec.agg : "")) : (r.spec.agg === "합계" || r.spec.value === "건수" ? "합계" : "1위 " + r.rows[0].k);
    const unitTxt = low ? "" : r.unit === "원" ? "원" : "";
    const showDelta = !low && (one || r.spec.agg === "합계" || r.spec.value === "건수") && r.spec.agg === "합계";
    return <div className="wg-card"><span>{lbl}</span><b className="num">{low ? big : String(big).replace(/(원|개|건)$/, "")}<small>{low ? "" : unitTxt || (String(big).match(/(개|건)$/) || [""])[0]}</small></b>{showDelta ? delta(r.cur, r.prev) : null}{!showDelta || r.prev == null ? <em>{r.spec.group ? (W_BUCKETS.includes(r.spec.group) ? r.spec.group : r.info.label(r.spec.group)) + " " + r.rows.length + (W_BUCKETS.includes(r.spec.group) ? "칸" : "곳") : r.spec.menu}</em> : null}</div>;
  }
  if (r.spec.shape === "list") return (
    <ol className="wg-list">{r.rows.map((x, i) => <li key={x.id || x.k}><span className="num wg-i">{i + 1}</span><span className="wg-n">{x.k}{x.sub ? <em className={x.warn ? "is-warn" : ""}>{x.sub}</em> : null}</span><b className="num">{fmtV(x.v)}</b></li>)}</ol>
  );
  if (r.spec.shape === "vbar") {
    const top = niceMax(r.max), ticks = [top, top / 2, 0];
    const last = r.rows.length - 1;
    return (
      <div className="wg-chart">
        <div className="wg-ax num">{ticks.map(t => <span key={t}>{t ? H.short(t) : "0"}</span>)}</div>
        <div className="wg-plot">
          {r.prevBy ? <div className="wg-legend"><span><i className="is-cur" />올해</span><span><i />작년</span></div> : null}
          {r.rows.map((x, i) => (
            <div key={x.id || x.k} className={"wg-vcol" + (i === last ? " is-last" : "")} title={x.k + " " + fmtV(x.v) + (r.prevBy && r.prevBy[x.k] ? " · 작년 " + fmtV(r.prevBy[x.k]) : "")}>
              {i === last ? <span className="num wg-vtip" style={{ bottom: "calc(" + (x.v / top * 100) + "% + 4px)" }}>{H.short(x.v)}</span> : null}
              <div className="wg-vpair">
                {r.prevBy ? <span className="wg-vb is-prev" style={{ height: ((r.prevBy[x.k] || 0) / top * 100) + "%" }} /> : null}
                <span className="wg-vb" style={{ height: Math.max(0.5, x.v / top * 100) + "%" }} />
              </div>
              <span className="wg-vk">{x.k}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="wg-hbar">{r.rows.map(x => (
      <div key={x.id || x.k} className="wg-hrow"><div className="wg-hl"><span className="wg-hk">{x.k}</span><b className="num">{fmtV(x.v)}</b></div><span className="wg-ht"><span style={{ width: (x.v / r.max * 100) + "%" }} /></span></div>
    ))}</div>
  );
}

/* 위젯 만들기 / 고치기 창 */
const W_IDEAS = ["매출 입력 버튼", "매입 입력 버튼", "오늘 판매 내역 일자/거래처/품목/수량/금액", "이번 달 거래처별 매출 상위 5", "미수금 거래처 목록", "재고 부족 품목", "올해 월별 매출 추이", "활동 유형별 건수", "세금계산서 발행대기 거래처", "이번 달 매출 달력", "활동 일정 달력", "요일별 매출 평균", "면세 품목 매입 합계"];
/* AI에게 묻기: 서버(nm-widget-ai)가 있으면 Claude가 설계도를 만들고, 없거나 실패하면 이 화면 안의 해석기로 */
async function wAsk(text, current) {
  const A = window.nmAuth;
  let sess = null; try { sess = JSON.parse(localStorage.getItem("nonamed.session.v1")); } catch (e) {}
  if (!A || !A.sb || !A.sb.functions || !sess || !sess.companyId || sess.companyId === "tpl") return { spec: null };
  try {
    const cur = current ? { menu: current.menu, period: current.period, group: current.group, value: current.value, agg: current.agg, filter: current.filter, cols: current.cols, top: current.top, shape: current.shape, size: current.size, title: current.title } : null;
    const r = await Promise.race([
      A.sb.functions.invoke("nm-widget-ai", { body: { text: String(text).slice(0, 300), current: cur, company: sess.companyId, catalog: wCatalog() } }),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 20000)),
    ]);
    if (r.error || !r.data || !r.data.spec) {
      let code = ""; try { code = (r.data && r.data.error) || (r.error && r.error.context && (await r.error.context.json()).error) || ""; } catch (e) {}
      return { spec: null, note: code === "NM_AI_LIMIT" ? "오늘 AI 사용 횟수를 다 썼습니다. 간단 해석으로 만들었습니다." : "" };
    }
    const { reply, ...sp } = r.data.spec;
    ["group", "value", "filter"].forEach(k => { if (typeof sp[k] === "string") sp[k] = sp[k].replace(/\s*\(.*\)\s*$/, "").trim(); });
    if (Array.isArray(sp.cols)) sp.cols = sp.cols.map(c => String(c).replace(/\s*\(.*\)\s*$/, "").trim());
    return { spec: sp, note: reply || "" };
  } catch (e) { return { spec: null }; }
}

/* 입력은 대시보드 위에 바로 띄우고, 조회·현황·상세는 메뉴로 이동 */
function wOpen(e, k, h) {
  if (k !== "입력") return;
  e.preventDefault();
  window.dispatchEvent(new CustomEvent("nm:popup", { detail: { href: h, title: k } }));
}
function EntryPopup({ href, onClose }) {
  const overlay = /[?&]new=1/.test(href);
  const keep = new URLSearchParams(location.search), qs = new URLSearchParams();
  ["demo", "tpl", "tplview", "v", "label"].forEach(k => { if (keep.get(k)) qs.set(k, keep.get(k)); });
  if (keep.get("demo") || keep.get("tpl") || keep.get("tplview")) qs.set("embed", "1");
  qs.set("popup", overlay ? "1" : "2");
  const src = href + (href.includes("?") ? "&" : "?") + qs.toString();
  useEffect(() => {
    const m = (e) => { if (e.origin === location.origin && e.data && e.data.nm === "popup-close") onClose(); };
    const k = (e) => { if (e.key === "Escape" && !overlay) onClose(); };
    window.addEventListener("message", m); window.addEventListener("keydown", k);
    return () => { window.removeEventListener("message", m); window.removeEventListener("keydown", k); };
  }, []);
  if (overlay) return <iframe className="wg-pop-ov" src={src} title="입력" />;
  return (
    <div className="wg-pop" role="dialog" aria-modal="true" aria-label="입력">
      <button type="button" className="wm-scrim" aria-label="닫기" onClick={onClose} />
      <section className="wg-pop-box">
        <button type="button" className="wg-pop-x" onClick={onClose} aria-label="닫기">{ic("M4 4l8 8M12 4l-8 8", 16, 1.6)}</button>
        <iframe src={src} title="입력" />
      </section>
    </div>
  );
}

function WidgetHead({ spec, q, children }) {
  const tag = wTag(spec);
  return (
    <div className="db-th wg-th">
      <h2>{spec.title}{tag ? <span className="wg-tag">{tag}</span> : null}{q ? <span className="wg-q" title="검색창과 묶임">{q}</span> : null}</h2>
      <div className="wg-th-r"><WidgetLinks spec={spec} q={q} />{children}</div>
    </div>
  );
}

function WidgetLinks({ spec, q }) {
  if (spec.shape === "btn") return null;
  const L = wLinks(wFix(spec));
  if (!L.length) return null;
  const add = (h) => q && /매출관리|매입관리/.test(h) && !/new=1/.test(h) ? h + (h.includes("?") ? "&" : "?") + "q=" + encodeURIComponent(q) : h;
  return <div className="wg-links">{L.map(([k, h]) => <a key={k} href={add(h)} className={k === "입력" ? "is-main" : ""} onClick={(e) => wOpen(e, k, h)}>{k}{k === "입력" && spec.f8 ? <kbd className="wg-kbd">F8</kbd> : null}</a>)}</div>;
}

function WidgetMaker({ initial, data, dataAll, anchor, onSave, onClose }) {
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
    else change({ ...spec, ...wParse(fix, spec) });
    setNote(r.note || ""); setFix(""); setBusy("");
  };
  const undo = () => { if (!hist.length) return; setSpec(hist[hist.length - 1]); setHist(h => h.slice(0, -1)); };
  const I = spec ? wMenuInfo(spec.menu) : null;
  const gl = (g) => g === "" ? "묶지 않음" : g === "건별" ? "건별 (내역)" : W_BUCKETS.includes(g) ? g + "별" : I.label(g);
  const fl = (f) => !f ? "없음" : f === "재고=부족" ? "재고 부족" : I.label(f.split("=")[0]) + ": " + f.split("=")[1];
  const colsChip = spec ? ["cols", "칸", I.fields.map(f => f.k), spec.cols, (v) => Array.isArray(v) ? v.map(k => I.label(k)).join("·") : I.label(v)] : null;
  const chips = spec && spec.shape === "table" ? [
    ["menu", "메뉴", Object.keys(W_MENU_DEFS), spec.menu, (v) => v],
    I.M.date ? ["period", "기간", DB_PERIODS, spec.period, (v) => v] : null,
    colsChip,
    I.filters.length ? ["filter", "조건", [""].concat(I.filters), spec.filter, fl] : null,
    ["top", "줄 수", [10, 5, 3, 0], spec.top, (v) => v ? "최근 " + v : "전체"],
    ["shape", "모양", Object.keys(W_SHAPES), spec.shape, (v) => W_SHAPES[v]],
  ].filter(Boolean) : spec && spec.shape === "btn" ? [["menu", "메뉴", Object.keys(W_MENU_DEFS), spec.menu, (v) => v], ["shape", "모양", Object.keys(W_SHAPES), spec.shape, (v) => W_SHAPES[v]]] : spec ? [
    ["menu", "메뉴", Object.keys(W_MENU_DEFS), spec.menu, (v) => v],
    I.M.date ? ["period", "기간", DB_PERIODS, spec.period, (v) => v] : null,
    ["group", "묶기", [""].concat(I.groups), spec.group, gl],
    ["value", "값", I.values, spec.value, (v) => I.label(v)],
    spec.value !== "건수" ? ["agg", "계산", W_AGGS, spec.agg, (v) => v] : null,
    I.filters.length ? ["filter", "조건", [""].concat(I.filters), spec.filter, fl] : null,
    spec.group ? ["top", "개수", Object.keys(W_TOPS).map(Number).sort((a, b) => (a || 99) - (b || 99)), spec.top, (v) => spec.group === "건별" && v ? "최근 " + v : W_TOPS[v]] : null,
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
            <textarea id="wm-ask" ref={askRef} rows={3} value={ask} onChange={(e) => setAsk(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); make(ask); } }} />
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
                          {k === "cols" ? opts.map(o => { const on = cur.includes(o); return <button key={o} type="button" role="option" aria-selected={on} className={on ? "is-on" : ""} onClick={() => { const nx = on ? cur.filter(x => x !== o) : [...cur, o]; if (nx.length) change({ ...spec, cols: nx }); }}>{on ? "✓ " : ""}{show(o)}{on ? <em className="wm-ord">{cur.indexOf(o) + 1}</em> : null}</button>; }) : opts.map(o => <button key={o} type="button" role="option" aria-selected={String(o) === String(cur)} className={String(o) === String(cur) ? "is-on" : ""} onClick={() => { setOpen(null); if (String(o) !== String(cur)) change(k === "menu" ? { ...spec, menu: o, group: wMenuInfo(o).M.d.group, value: wMenuInfo(o).M.d.value, filter: "", cols: [] } : { ...spec, [k]: k === "top" ? Number(o) : o }); }}>{show(o)}</button>)}
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
                <section className={"db-tray wg wm-prev" + (busy ? " is-busy" : "")}>
                  <WidgetHead spec={spec} q={spec.link ? data.q : ""} />
                  <div className="db-card wg-body"><WidgetView spec={spec} data={spec.link ? data : dataAll} anchor={anchor} /></div>
                </section>
                <label className="wm-fix">
                  {ic("M8 1.5l1.6 4.1 4.4.3-3.4 2.8 1.1 4.3L8 10.6 4.3 13l1.1-4.3L2 5.9l4.4-.3z", 14, 1.4)}
                  <input value={fix} onChange={(e) => setFix(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); refine(); } }} placeholder="고쳐 달라고 하기" aria-label="고쳐 달라고 하기" />
                  <button type="button" onClick={refine} disabled={!fix.trim() || !!busy}>{busy === "fix" ? "고치는 중…" : "고치기"}</button>
                </label>
                {note ? <p className="wm-note" role="status">{note}</p> : null}
                <div className="wm-opts">
                  <span className="wm-lbl2">검색창</span>
                  <div className="db-seg" role="group" aria-label="검색창">{[[true, "묶기"], [false, "독립"]].map(([v, l]) => <button key={l} type="button" className={spec.link === v ? "is-on" : ""} aria-pressed={spec.link === v} onClick={() => setSpec({ ...spec, link: v })}>{l}</button>)}</div>
                  <span className="wm-lbl2">버튼</span>
                  <div className="wm-btns" role="group" aria-label="위젯 버튼">{W_LINK_ORDER.filter(k => (W_LINKS[spec.menu] || {})[k]).map(k => { const on = spec.links.includes(k); return <button key={k} type="button" className={on ? "is-on" : ""} aria-pressed={on} onClick={() => setSpec({ ...spec, links: on ? spec.links.filter(x => x !== k) : [...spec.links, k], ...(k === "입력" && on ? { f8: false } : {}) })}>{k}</button>; })}</div>
                  {spec.links.includes("입력") && (W_LINKS[spec.menu] || {}).입력 ? <button type="button" className={"wm-f8" + (spec.f8 ? " is-on" : "")} aria-pressed={spec.f8} title="이 위젯의 입력 버튼을 F8로 열기 (대시보드에서 한 위젯만)" onClick={() => setSpec({ ...spec, f8: !spec.f8 })}><kbd>F8</kbd> 기본값</button> : null}
                </div>
                <div className="wm-foot">
                  <span className="wm-lbl2">크기</span>
                  <div className="db-seg" role="group" aria-label="크기">{Object.keys(W_SIZES).map(z => <button key={z} type="button" className={Number(z) === spec.size ? "is-on" : ""} aria-pressed={Number(z) === spec.size} onClick={() => setSpec({ ...spec, size: Number(z), w: undefined, h: undefined })}>{W_SIZES[z]}</button>)}</div>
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

/* 위젯 하나에서 오류가 나도 대시보드 전체가 빈 화면이 되지 않게 */
class WgSafe extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err) { try { console.error("[widget]", err); } catch (e) {} }
  render() { return this.state.err ? <div className="wg-empty">표시할 수 없습니다</div> : this.props.children; }
}
function App() {
  const [profileOpen, setProfileOpen] = useState(() => { try { const s = JSON.parse(localStorage.getItem("nonamed.session.v1")); return !!(s && s.needsProfile); } catch (e) { return false; } });
  const [q, setQ] = useState("");
  const [widgets, setWidgets] = useState(wRead);
  const save = (next) => { setWidgets(next); wWrite(next); };
  const [maker, setMaker] = useState(null); /* null | { spec? } */
  const [menuFor, setMenuFor] = useState(null);
  const [menuPos, setMenuPos] = useState(null);   /* 위젯 메뉴는 화면 기준(fixed)으로 띄워 위젯 칸에 잘리지 않게 */
  const openWMenu = (e, id) => {
    if (menuFor === id) { setMenuFor(null); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const below = window.innerHeight - r.bottom - 12, above = r.top - 12;
    const up = below < 340 && above > below;
    setMenuPos({ right: Math.max(8, window.innerWidth - r.right), top: up ? null : r.bottom + 6, bottom: up ? window.innerHeight - r.top + 6 : null, maxH: Math.max(160, (up ? above : below) - 6) });
    setMenuFor(id);
  };
  useEffect(() => { if (!menuFor) return; const f = (e) => { if (!e.target.closest(".wg-menu-w")) setMenuFor(null); }; document.addEventListener("mousedown", f); return () => document.removeEventListener("mousedown", f); }, [menuFor]);
  useEffect(() => { if (!menuFor || menuFor === "__head") return; const f = (e) => { const t = e.target; if (t && t.closest && t.closest(".wg-menu")) return; setMenuFor(null); }; window.addEventListener("scroll", f, true); window.addEventListener("resize", f); return () => { window.removeEventListener("scroll", f, true); window.removeEventListener("resize", f); }; }, [menuFor]);
  const data = useMemo(() => H.filterAll(q), [q]);
  const dataAll = useMemo(() => H.filterAll(""), []);
  const [popup, setPopup] = useState(null);
  useEffect(() => { const f = (e) => setPopup(e.detail); window.addEventListener("nm:popup", f); return () => window.removeEventListener("nm:popup", f); }, []);
  const toggleLink = (id) => save(widgets.map(w => w.id === id ? { ...w, link: w.link === false } : w));
  /* 드래그로 크기: 오른쪽 아래 손잡이를 끌면 칸 수(1~4)로 맞춰짐 */
  const gridRef = useRef(null);
  const [drag, setDrag] = useState(null); /* { id, size } */
  /* 자유 크기: 손잡이를 끌면 가로·세로 픽셀 단위로 자유롭게 (칸에 맞추지 않음). 메뉴의 1~4칸은 빠른 기본 크기 */
  const startResize = (e, w) => {
    e.preventDefault();
    const sec = e.currentTarget.closest(".wg"); if (!sec) return;
    const r0 = sec.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY;
    let cur = { w: Math.round(r0.width), h: Math.round(r0.height) };
    const mv = (ev) => { cur = { w: Math.max(200, Math.round(r0.width + ev.clientX - x0)), h: Math.max(120, Math.round(r0.height + ev.clientY - y0)) }; setDrag({ id: w.id, ...cur }); };
    const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); setDrag(null); resizeFree(w.id, cur.w, cur.h); document.body.classList.remove("wg-resizing"); };
    document.body.classList.add("wg-resizing"); setDrag({ id: w.id, ...cur });
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
  };
  const wgStyle = (w) => { const d = drag && drag.id === w.id ? drag : null; const W = d ? d.w : w.w, Hh = d ? d.h : w.h; return { ...(W ? { width: W + "px" } : null), ...(Hh ? { height: Hh + "px" } : null), ...(freeLay && w.x != null ? { left: w.x + "px", top: w.y + "px" } : null) }; };
  const anchor = useMemo(() => { const ds = H.SALES.concat(H.PURCH).map(d => d.date).sort(); return ds.length ? dParse(ds[ds.length - 1]) : new Date(); }, []);
  const put = (sp) => {
    const base = sp.f8 ? widgets.map(w => w.id === sp.id ? w : { ...w, f8: false }) : widgets;
    const i = base.findIndex(w => w.id === sp.id);
    let sp2 = sp;
    if (i < 0 && base.some(w => w.x != null)) { const g = gridRef.current; let h = 0; if (g) g.querySelectorAll(".wg[data-wid]").forEach(el => { h = Math.max(h, el.offsetTop + el.offsetHeight); }); sp2 = { ...sp, x: 0, y: Math.round((h + 16) / 8) * 8 }; }
    save(i >= 0 ? base.map(w => w.id === sp.id ? sp : w) : [...base, sp2]); setMaker(null);
  };
  const setF8 = (id) => save(widgets.map(w => ({ ...w, f8: w.id === id ? !w.f8 : false })));
  /* F8 = 기본값으로 정한 위젯의 [입력] (대시보드 위에 바로) */
  const wRef = useRef(widgets); wRef.current = widgets;
  useEffect(() => {
    const f = (e) => {
      if (e.key !== "F8" || document.querySelector(".wm-root, .wg-pop, .wg-pop-ov")) return;
      const w = wRef.current.find(x => x.f8);
      const L = w ? wLinks(wFix(w)).find(([k]) => k === "입력") : null;
      if (!L) return;
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("nm:popup", { detail: { href: L[1], title: "입력" } }));
    };
    window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f);
  }, []);
  const move = (id, d) => { const i = widgets.findIndex(w => w.id === id), j = i + d; if (j < 0 || j >= widgets.length) return; const a = widgets.slice(); [a[i], a[j]] = [a[j], a[i]]; save(a); };
  const resize = (id, size) => { const f = (w) => w.id === id ? { ...w, size, w: undefined, h: undefined } : w; if (arrRef.current) setArr(prev => prev.map(f)); else save(widgets.map(f)); };
  const resizeFree = (id, W, Hh) => { const f = (w) => w.id === id ? { ...w, w: W, h: Hh } : w; if (arrRef.current) setArr(prev => prev.map(f)); else save(widgets.map(f)); };
  /* 위치 변경: ⋯ › 위치 변경 → 위젯을 끌어 순서 바꾸기 → 저장 */
  const [arr, setArr] = useState(null);
  const [movingId, setMovingId] = useState(null);
  const list0 = arr || widgets;
  const freeLay = list0.some(w => w.x != null);
  /* 자유 배치일 때 휴대폰·읽기 순서는 위→아래, 왼쪽→오른쪽 */
  const list = freeLay ? list0.slice().sort((a, b) => ((a.y || 0) - (b.y || 0)) || ((a.x || 0) - (b.x || 0))) : list0;
  const [gridH, setGridH] = useState(0);
  React.useLayoutEffect(() => {
    const g = gridRef.current; if (!g || !freeLay) { if (gridH) setGridH(0); return; }
    let h = 0; g.querySelectorAll(".wg[data-wid]").forEach(el => { h = Math.max(h, el.offsetTop + el.offsetHeight); });
    if (h + 24 !== gridH) setGridH(h + 24);
  });
  const arrRef = useRef(null); arrRef.current = arr;
  /* 자유 배치: 위치 변경에서 위젯을 원하는 곳에 끌어다 둠(x·y 픽셀, 8px 단위). 한 번 옮기면 그 뒤로는 저장한 자리 그대로 */
  const measurePos = () => {
    const g = gridRef.current, out = {}; if (!g) return out;
    const gr = g.getBoundingClientRect();
    g.querySelectorAll(".wg[data-wid]").forEach(el => { const r = el.getBoundingClientRect(); out[el.dataset.wid] = { x: Math.round(r.left - gr.left), y: Math.round(r.top - gr.top) }; });
    return out;
  };
  const startArrange = () => {
    setMenuFor(null);
    const pos = widgets.some(w => w.x != null) ? {} : measurePos();
    let bottom = 0; widgets.forEach(w => { if (w.y != null) bottom = Math.max(bottom, w.y + 200); });
    setArr(widgets.map(w => w.x != null ? w : pos[w.id] ? { ...w, ...pos[w.id] } : { ...w, x: 0, y: (bottom += 16) }));
  };
  const saveArrange = () => { if (arr) save(arr); setArr(null); };
  const cancelArrange = () => setArr(null);
  useEffect(() => { if (!arr) return; const f = (e) => { if (e.key === "Escape") { e.preventDefault(); setArr(null); } }; window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f); }, [!!arr]);
  const startMove = (e, id) => {
    if (!arr || e.button > 0) return;
    if (e.target.closest && e.target.closest(".wg-rz")) return;
    e.preventDefault(); setMovingId(id);
    const it = (arrRef.current || []).find(w => w.id === id); if (!it) return;
    const x0 = it.x || 0, y0 = it.y || 0, sx = e.clientX, sy = e.clientY, snap = (v) => Math.max(0, Math.round(v / 8) * 8);
    const mv = (ev) => { const nx = snap(x0 + ev.clientX - sx), ny = snap(y0 + ev.clientY - sy); setArr(prev => prev.map(w => w.id === id ? { ...w, x: nx, y: ny } : w)); };
    const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); setMovingId(null); };
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  };
  const remove = (id) => { nmAsk({ title: "위젯 삭제", message: "이 위젯을 지우시겠습니까?", confirmLabel: "삭제", danger: true }).then(ok => { if (ok) save(widgets.filter(w => w.id !== id)); }); };

  return (
    <div className="layout db-root">
      <Sidebar active="home" />
      <div className="db-main">
        <DbTop q={q} setQ={setQ} />
        <main className="db-content">
          <div className="db-head">
            <div className="db-title"><div className="db-when">{(() => { const n = new Date(); return (n.getMonth() + 1) + "월 " + n.getDate() + "일 " + "일월화수목금토"[n.getDay()] + "요일 · " + (n.getHours() < 12 ? "오전 " : "오후 ") + ((n.getHours() % 12) || 12) + ":" + String(n.getMinutes()).padStart(2, "0") + " 기준"; })()}</div><h1>대시보드</h1>{data.q ? <span>검색: {data.q} <button type="button" className="db-clear" onClick={() => setQ("")} aria-label="검색 해제">✕</button></span> : null}</div>
            {!widgets.length ? null : arr ? (
              <div className="wg-head-acts">
                <button type="button" className="wg-add-btn" onClick={cancelArrange}>취소</button>
                <button type="button" className="wg-add-btn is-primary" onClick={saveArrange}>저장</button>
              </div>
            ) : (
              <div className="wg-head-acts">
                {menuFor === "__head" ? <button type="button" className="wg-add-btn" onMouseDown={(e) => e.stopPropagation()} onClick={() => { setMenuFor(null); setMaker({}); }}>{ic("M8 3v10M3 8h10", 14, 1.8)} 위젯</button> : null}
                <div className="wg-menu-w">
                  <button type="button" className="wg-add-btn wg-head-dots" aria-label="대시보드 메뉴" aria-expanded={menuFor === "__head"} onClick={() => setMenuFor(menuFor === "__head" ? null : "__head")}><NmDots size={16} /></button>
                  {menuFor === "__head" ? (
                    <div className="wg-menu" role="menu">
                      <button type="button" role="menuitem" disabled={!widgets.length} onClick={startArrange}>위치 변경</button>
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </div>
          {!widgets.length ? (
            <button type="button" className="wg-first" onClick={() => setMaker({})}>
              <span className="wg-first-ic">{ic("M8 3v10M3 8h10", 22, 1.6)}</span>
              <b>위젯</b>
            </button>
          ) : (
            <div className={"wg-scroll" + (arr ? " wg-arr" : "")}><div className={"wg-grid" + (freeLay ? " wg-freelay" : "")} ref={gridRef} style={freeLay && gridH ? { height: gridH + "px" } : undefined}>
              {list.map((w, i) => (
                <section key={w.id} data-wid={w.id} onPointerDown={arr ? (e) => startMove(e, w.id) : undefined} style={wgStyle(w)} className={"db-tray wg is-" + (w.size || 2) + (w.w ? " is-free" : "") + (w.h ? " is-freeh" : "") + (drag && drag.id === w.id ? " is-drag" : "") + (movingId === w.id ? " is-moving" : "")} aria-label={w.title}>
                  <WidgetHead spec={w} q={w.link !== false ? data.q : ""}>
                    <div className="wg-menu-w">
                      <button type="button" className="wg-dots" aria-label={w.title + " 메뉴"} aria-expanded={menuFor === w.id} onClick={(e) => openWMenu(e, w.id)}><NmDots size={16} /></button>
                      {menuFor === w.id ? (
                        <div className="wg-menu is-fixed" role="menu" style={menuPos ? { right: menuPos.right, top: menuPos.top == null ? "auto" : menuPos.top, bottom: menuPos.bottom == null ? "auto" : menuPos.bottom, maxHeight: menuPos.maxH } : undefined}>
                          <button type="button" role="menuitem" onClick={() => { setMenuFor(null); setMaker({ spec: w }); }}>고치기</button>
                          <div className="wg-menu-sz">{Object.keys(W_SIZES).map(z => <button key={z} type="button" className={Number(z) === (w.size || 2) && !w.w ? "is-on" : ""} onClick={() => resize(w.id, Number(z))}>{W_SIZES[z]}</button>)}</div>
                          {wLinks(wFix(w)).some(([k]) => k === "입력") ? <button type="button" role="menuitem" onClick={() => { setMenuFor(null); setF8(w.id); }}>{w.f8 ? "F8 기본값 해제" : "입력 버튼을 F8 기본값으로"}</button> : null}
                          <button type="button" role="menuitem" onClick={() => { setMenuFor(null); toggleLink(w.id); }}>{w.link === false ? "검색창과 묶기" : "검색창과 따로 (독립)"}</button>
                          <button type="button" role="menuitem" onClick={startArrange}>위치 변경</button>
                          <button type="button" role="menuitem" className="is-danger" onClick={() => { setMenuFor(null); remove(w.id); }}>지우기</button>
                        </div>
                      ) : null}
                    </div>
                  </WidgetHead>
                  <div className="db-card wg-body"><WgSafe key={data.q || ""}><WidgetView spec={w} data={w.link === false ? dataAll : data} anchor={anchor} /></WgSafe></div>
                  <span className="wg-rz" role="separator" aria-label={w.title + " 크기 조절 (끌기)"} title="끌어서 크기 조절" onPointerDown={(e) => { e.stopPropagation(); startResize(e, w); }} />
                  {drag && drag.id === w.id ? <span className="wg-rz-tip">{drag.w} × {drag.h}</span> : null}
                </section>
              ))}
              {arr || menuFor !== "__head" ? null : <button type="button" className="wg-plus" onMouseDown={(e) => e.stopPropagation()} onClick={() => { setMenuFor(null); setMaker({}); }} aria-label="위젯 추가">{ic("M8 3v10M3 8h10", 20, 1.6)}</button>}
            </div></div>
          )}
        </main>
      </div>
      {maker ? <WidgetMaker initial={maker.spec || null} data={data} dataAll={dataAll} anchor={anchor} onSave={put} onClose={() => setMaker(null)} /> : null}
      {popup ? <EntryPopup href={popup.href} onClose={() => setPopup(null)} /> : null}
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
.db-top .ac-menu{ left:0; right:auto; }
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
.wg-head-acts{ display:flex; align-items:center; gap:8px; }
.wg-head-acts .wg-menu-w{ position:relative; }
.wg-head-acts .wg-menu{ right:0; left:auto; top:calc(100% + 6px); }
.wg-add-btn.is-primary, .wg-add-btn.is-primary:hover{ background:#111 !important; color:#fff !important; border-color:#111 !important; }
.wg-head-dots{ padding-left:10px !important; padding-right:10px !important; }
.wg-arr .wg{ cursor:grab; touch-action:none; user-select:none; outline:2px dashed #CFCFCF; outline-offset:3px; border-radius:16px; }
.wg-arr .wg > *:not(.wg-rz){ pointer-events:none; }
.wg-arr .wg-dots{ display:none; }
.wg-arr .wg-rz{ opacity:1 !important; cursor:nwse-resize; }
.wg-arr .wg.is-moving{ cursor:grabbing; box-shadow:0 18px 48px rgba(0,0,0,.22); z-index:5; outline-color:#111; }
.wg-grid.wg-freelay{ position:relative; display:block; }
.wg-grid.wg-freelay > .wg{ position:absolute; }
.wg-arr .wg-grid.wg-freelay{ background-image:radial-gradient(#DADADA 1px, transparent 1px); background-size:16px 16px; border-radius:12px; min-height:60vh; }
body:has(.wg-arr .is-moving){ cursor:grabbing; }
.dbp-root{ position:fixed; inset:0; z-index:250; background:rgba(17,17,17,.32); display:grid; place-items:start center; padding:12vh 16px 16px; }
.dbp{ width:840px; max-width:100%; max-height:76vh; background:#fff; border-radius:16px; box-shadow:0 24px 60px rgba(0,0,0,.22); display:flex; flex-direction:column; overflow:hidden; }
.dbp-head{ display:flex; align-items:center; justify-content:space-between; padding:14px 18px 12px 18px; border-bottom:1px solid #EEE; }
.dbp-tabs{ display:flex; gap:4px; }
.dbp-tabs button{ appearance:none; border:0; background:none; font:700 19px "Noto Sans KR",Inter,sans-serif; color:#B5B5B5; padding:4px 8px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; }
.dbp-tabs button.is-on{ color:#111; }
.dbp-tabs em{ font:600 12px Inter,sans-serif; font-style:normal; color:#8A8A8A; background:#F2F2F2; border-radius:999px; padding:1px 7px; }
.dbp-x{ appearance:none; border:0; background:none; width:34px; height:34px; display:grid; place-items:center; border-radius:8px; cursor:pointer; color:#333; } .dbp-x:hover{ background:#F3F3F3; }
.dbp-q{ display:flex; align-items:center; gap:10px; padding:12px 24px; border-bottom:1px solid #EEE; color:#555; }
.dbp-q input{ flex:1; border:0 !important; outline:0 !important; box-shadow:none !important; padding:0 !important; height:auto !important; font:600 16px "Noto Sans KR",Inter,sans-serif; color:#111; background:none; min-width:0; }
.dbp-tbl{ display:flex; flex-direction:column; min-height:0; flex:1; }
.dbp-row{ display:grid; gap:12px; align-items:center; padding:0 20px; min-height:42px; font:13.5px "Noto Sans KR",Inter,sans-serif; color:#333; text-align:left; }
.dbp-hd{ background:#FAFAFA; color:#6B6B6B; font-size:12.5px; min-height:40px; border-bottom:1px solid #EEE; }
.dbp-list{ overflow-y:auto; min-height:90px; }
.dbp-list .dbp-row{ appearance:none; border:0; border-bottom:1px solid #F3F3F3; background:#fff; width:100%; cursor:pointer; }
.dbp-list .dbp-row.is-act{ background:#F3F3F3; }
.dbp-row span{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dbp-row .is-name{ font-weight:600; color:#111; } .dbp-row .is-mono{ font-family:Inter,monospace; font-variant-numeric:tabular-nums; }
.dbp-empty{ padding:36px 0; text-align:center; color:#6B6B6B; font-size:14px; }
.dbp-foot{ display:flex; align-items:center; justify-content:space-between; padding:14px 20px; border-top:1px solid #EEE; background:#FAFAFA; font-size:12.5px; color:#6B6B6B; }
.dbp-new{ appearance:none; border:0; background:#111; color:#fff; height:44px; padding:0 18px; border-radius:10px; font:700 14px "Noto Sans KR",Inter,sans-serif; display:inline-flex; align-items:center; gap:10px; cursor:pointer; }
.dbp-new kbd{ font:600 11px Inter,sans-serif; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.25); border-radius:5px; padding:1px 6px; }
@media (max-width:760px){
  .dbp-root{ padding:0; place-items:end stretch; }
  .dbp{ width:100%; max-height:88vh; border-radius:18px 18px 0 0; }
  .dbp-row{ padding:0 14px; gap:8px; }
  .dbp-row > span:nth-child(n+4){ display:none; }
  .dbp-row{ grid-template-columns:80px 1fr 80px !important; }
  .dbp-foot > span{ display:none; }
}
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
.wg-first{ appearance:none; cursor:pointer; margin-top:8px; min-height:220px; border:2px dashed #D4D4D4; border-radius:20px; background:linear-gradient(180deg,#FFFFFF,#F6F6F6); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; color:#111; transition:border-color .15s, transform .15s, box-shadow .15s; }
.wg-first:hover{ border-color:#111; box-shadow:0 12px 32px rgba(0,0,0,.06); }
.wg-first b{ font-size:14px; font-weight:500; color:#444; letter-spacing:-.01em; }
.wg-first-ic{ width:44px; height:44px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; box-shadow:0 10px 24px rgba(0,0,0,.18); transition:transform .15s; }
.wg-first:hover .wg-first-ic{ transform:scale(1.06); }
/* PC: 위젯은 칸에 묶이지 않음 — 줄 바꿈 배치, 크기는 끌어서 자유롭게(가로·세로). 기본 1~4칸 = 320px 단위 */
.wg-scroll{ overflow-x:auto; padding-bottom:4px; }
.wg-grid{ display:flex; flex-wrap:wrap; gap:16px; align-items:flex-start; }
.wg{ flex:0 0 auto; box-sizing:border-box; } .wg:not(.is-free){ max-width:100%; }
.wg.is-1{ width:320px; } .wg.is-2{ width:656px; } .wg.is-3{ width:992px; } .wg.is-4{ width:1328px; }
.wg.is-freeh{ display:flex; flex-direction:column; overflow:hidden; } .wg.is-freeh .wg-body{ flex:1; min-height:0; overflow:auto; }
.wg{ position:relative; }
.wg.is-drag{ box-shadow:0 0 0 2px #111; }
.wg-rz{ position:absolute; right:2px; bottom:2px; width:18px; height:18px; cursor:nwse-resize; touch-action:none; border-radius:4px; opacity:0; transition:opacity .15s;
  background:linear-gradient(135deg,transparent 0 45%,#9A9A9A 45% 52%,transparent 52% 64%,#9A9A9A 64% 71%,transparent 71%); }
.wg:hover .wg-rz, .wg.is-drag .wg-rz{ opacity:1; }
.wg-rz-tip{ position:absolute; right:24px; bottom:6px; background:#111; color:#fff; font-size:12px; font-weight:600; padding:3px 8px; border-radius:6px; pointer-events:none; }
body.wg-resizing{ cursor:nwse-resize; user-select:none; }
.wg-q{ display:inline-block; margin-left:8px; padding:1px 8px; border-radius:999px; background:#111; color:#fff !important; font-size:11px !important; font-weight:500 !important; vertical-align:2px; }
.wg-pop-ov{ position:fixed; inset:0; width:100%; height:100%; border:0; z-index:300; background:transparent; color-scheme:normal; }
.wg-pop{ position:fixed; inset:0; z-index:300; display:grid; place-items:center; }
.wg-pop-box{ position:relative; width:min(1280px,94vw); height:88vh; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 30px 80px rgba(0,0,0,.25); }
.wg-pop-box iframe{ width:100%; height:100%; border:0; display:block; }
.wg-pop-x{ position:absolute; right:10px; top:10px; z-index:2; width:36px; height:36px; border:0; border-radius:10px; background:#fff; box-shadow:0 2px 8px rgba(0,0,0,.15); display:grid; place-items:center; cursor:pointer; }
@media (max-width:760px){ .wg-pop-box{ width:100vw; height:100dvh; border-radius:0; } }
/* ── 위젯 모양: '업무 화면' 톤 (AI 티 안 나게) ──
   흰 카드 + 얇은 테두리, 짧은 이름 + 기간 꼬리표, 숫자엔 비교, 색은 의미(좋음 초록·주의 주황)에만, 버튼은 조용히 */
.wg{ background:#fff !important; border:1px solid #E6E5E1; border-radius:10px !important; padding:14px 18px 14px !important; gap:10px !important; }
.wg .db-card{ background:transparent; border-radius:0; }
.wg .wg-body{ padding:0 !important; min-height:0; }
.wg-th{ padding:0 !important; flex-wrap:nowrap !important; min-height:28px; }
.wg-th h2{ display:flex; align-items:center; gap:8px; min-width:0; font-size:14px !important; font-weight:600; white-space:nowrap; overflow:hidden; }
.wg-tag{ flex:none; font-size:11px !important; font-weight:500 !important; color:#6B6A66 !important; background:#F1F0EC; border-radius:4px; padding:2px 6px; margin:0 !important; }
.wg-th-r{ display:flex; align-items:center; gap:4px; flex:none; }
.wg-th .wg-links{ padding:0; gap:2px; opacity:.0; transition:opacity .15s; }
.wg:hover .wg-th .wg-links, .wg:focus-within .wg-th .wg-links, .wm-prev .wg-th .wg-links{ opacity:1; }
@media (hover:none){ .wg-th .wg-links{ opacity:1; } }
.wg-th .wg-links a{ height:26px; padding:0 8px; background:transparent; color:#55534E !important; font-size:12px; border-radius:6px; text-decoration:none !important; }
.wg-th .wg-links a:hover{ background:#F1F0EC; color:#111 !important; }
.wg-th .wg-links a.is-main{ background:#111; color:#fff !important; font-weight:600; }
.wg-th .wg-links a.is-main:hover{ background:#2A2A2A; color:#fff !important; }
.wg .wg-dots{ width:28px; height:28px; opacity:.4; transition:opacity .15s; }
.wg:hover .wg-dots, .wg-dots[aria-expanded="true"]{ opacity:1; }
.wg .wg-q{ margin-left:0 !important; }
.wg-card b{ font-size:26px !important; font-weight:700 !important; letter-spacing:-.01em !important; display:flex; align-items:baseline; gap:2px; }
.wg-card b small{ font-size:13px; font-weight:500; color:#6B6A66; }
.wg-card > span{ font-size:12px !important; color:#6B6A66 !important; }
.wg-delta{ font-style:normal; font-size:12px; color:#6B6A66; white-space:pre; }
.wg-delta.is-good{ color:#1F7A4D; } .wg-delta.is-bad{ color:#B4501F; }
.wg-list li{ padding:9px 0 !important; border-bottom:1px solid #F1F0EC !important; }
.wg-i{ color:#9A9892 !important; font-size:11px !important; }
.wg-n em.is-warn{ color:#B4501F !important; font-weight:600; }
.wg-hbar{ gap:10px !important; }
.wg-hrow{ display:flex !important; flex-direction:column; align-items:stretch !important; gap:4px; }
.wg-hl{ display:flex; justify-content:space-between; gap:10px; font-size:12px; }
.wg-hl .wg-hk{ font-weight:500; }
.wg-hl b{ font-weight:600; }
.wg-ht{ display:block; width:100%; height:6px !important; border-radius:3px !important; background:#F1F0EC !important; }
.wg-ht span{ border-radius:3px !important; }
.wg-chart{ display:grid; grid-template-columns:auto 1fr; gap:8px; height:220px; }
.wg-ax{ display:flex; flex-direction:column; justify-content:space-between; align-items:flex-end; font-size:10px; color:#9A9892; padding-bottom:20px; }
.wg-plot{ position:relative; display:flex; align-items:stretch; gap:8px; padding-bottom:20px; overflow-x:auto;
  background:linear-gradient(#EFEEEA,#EFEEEA) 0 0/100% 1px no-repeat, linear-gradient(#EFEEEA,#EFEEEA) 0 calc(50% - 10px)/100% 1px no-repeat, linear-gradient(#E4E2DC,#E4E2DC) 0 calc(100% - 20px)/100% 1px no-repeat; }
.wg-legend{ position:absolute; right:0; top:-4px; display:flex; gap:10px; font-size:11px; color:#55534E; z-index:1; background:#fff; padding:0 0 0 6px; }
.wg-legend span{ display:flex; align-items:center; gap:4px; } .wg-legend i{ width:9px; height:9px; border-radius:2px; background:#CFCDC6; } .wg-legend i.is-cur{ background:#141414; }
.wg-plot .wg-vcol{ position:relative; flex:1; min-width:22px; height:100%; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; gap:0; }
.wg-vpair{ display:flex; align-items:flex-end; justify-content:center; gap:2px; width:100%; height:100%; }
.wg-plot .wg-vb{ width:42%; max-width:18px; min-width:4px; border-radius:2px 2px 0 0; background:#3A3936; }
.wg-plot .wg-vb.is-prev{ background:#CFCDC6; }
.wg-plot .is-last .wg-vb:not(.is-prev){ background:#141414; }
.wg-plot .wg-vk{ position:absolute; bottom:-18px; font-size:10px; color:#9A9892; }
.wg-plot .is-last .wg-vk{ color:#141414; font-weight:600; }
.wg-vtip{ position:absolute; z-index:1; font-size:10px; font-weight:600; background:#141414; color:#fff; border-radius:4px; padding:2px 5px; white-space:nowrap; }
.wg-pill{ font-size:11px; font-weight:600; border-radius:999px; padding:2px 8px; background:#F1F0EC; color:#55534E; }
.wg-pill.is-good{ background:#E6F2EB; color:#1F7A4D; } .wg-pill.is-bad{ background:#FBEDE4; color:#B4501F; }
.wg-tbl th{ font-weight:500 !important; color:#9A9892 !important; font-size:11px !important; }
.db-when{ font-size:12px; color:#6B6A66; width:100%; }
.db-title{ flex-direction:column; align-items:flex-start !important; gap:2px !important; }
.wg-add-btn{ height:30px !important; padding:0 10px !important; background:#fff !important; color:#111 !important; border:1px solid #D9D8D3 !important; border-radius:8px !important; font-size:12.5px !important; font-weight:500 !important; gap:4px !important; }
.wg-add-btn svg{ width:12px; height:12px; }
.wg-add-btn:hover{ background:#F1F0EC !important; }
.wg-grid{ gap:12px !important; }
.wg-cal{ display:flex; flex-direction:column; gap:8px; }
.wg-cal-nav{ display:flex; align-items:center; gap:6px; font-size:13px; }
.wg-cal-nav button{ height:26px; min-width:26px; padding:0 6px; border:1px solid #E6E5E1; border-radius:6px; background:#fff; color:#333; font-size:14px; cursor:pointer; }
.wg-cal-nav button:hover{ background:#F1F0EC; }
.wg-cal-nav .wg-cal-today{ font-size:12px; }
.wg-cal-sum{ font-size:12px; color:#6B6A66; }
.wg-cal-grid{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:3px; }
.wg-cal-dow{ font-size:11px; color:#9A9892; text-align:center; padding:2px 0; } .wg-cal-dow.is-sun{ color:#B4501F; }
.wg-cal-d{ position:relative; min-height:52px; border:1px solid #F1F0EC; border-radius:6px; background:#fff; padding:4px 5px 6px; display:flex; flex-direction:column; align-items:flex-start; gap:2px; cursor:pointer; text-align:left; overflow:hidden; }
.wg-cal-d:hover{ border-color:#CFCDC6; }
.wg-cal-d.has{ background:#FAFAF8; }
.wg-cal-n{ font-size:11px; color:#55534E; } .wg-cal-d.is-sun .wg-cal-n{ color:#B4501F; }
.wg-cal-v{ font-size:11px; font-weight:600; color:#141414; white-space:nowrap; }
.wg-cal-bar{ position:absolute; left:5px; bottom:4px; height:3px; border-radius:2px; background:#141414; max-width:calc(100% - 10px); opacity:.85; }
.wg-cal-d.is-today{ border-color:#141414; }
.wg-cal-d.is-today .wg-cal-n{ font-weight:700; color:#141414; }
.wg-cal-d.is-sel{ background:#141414; border-color:#141414; }
.wg-cal-d.is-sel .wg-cal-n, .wg-cal-d.is-sel .wg-cal-v{ color:#fff; } .wg-cal-d.is-sel .wg-cal-bar{ background:#fff; }
.wg-cal-day{ border-top:1px solid #EFEEEA; padding-top:8px; display:flex; flex-direction:column; }
.wg-cal-dh{ display:flex; justify-content:space-between; font-size:13px; padding-bottom:4px; }
.wg-cal-row{ display:flex; justify-content:space-between; gap:10px; font-size:13px; padding:6px 0; border-bottom:1px solid #F3F2EE; }
.wg-cal-row em{ font-style:normal; font-size:11px; color:#9A9892; margin-left:6px; }
.wg-cal-more{ font-size:12px; color:#9A9892; padding-top:4px; }
@media (max-width:760px){ .wg-cal-d{ min-height:44px; } .wg-cal-v{ font-size:10px; } }
.wg-bigbtns{ display:flex; flex-wrap:wrap; gap:8px; }
.wg-bigbtns a{ flex:1 1 120px; height:56px; border-radius:12px; border:1px solid #111; background:#fff; color:#111; font-size:15px; font-weight:600; display:flex; align-items:center; justify-content:center; text-decoration:none; }
.wg-bigbtns a.is-main{ background:#111; color:#fff; } .wg-bigbtns a:hover{ opacity:.88; }
.wg-links{ display:flex; gap:4px; flex-wrap:wrap; padding:2px 6px 4px; }
.wg-links a{ height:28px; padding:0 10px; border-radius:7px; background:#fff; color:#111; font-size:12px; display:inline-flex; align-items:center; text-decoration:none; }
.wg-links a:hover{ background:#F3F3F3; } .wg-links a.is-main{ background:#111; color:#fff; } .wg-links a.is-main:hover{ background:#2A2A2A; }
.wm-opts{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.wm-btns{ display:flex; gap:4px; }
.wm-f8{ height:32px; padding:0 10px; border:1px dashed #CFCFCF; border-radius:8px; background:#fff; font-size:13px; color:#6B6B6B; cursor:pointer; display:inline-flex; align-items:center; gap:6px; }
.wm-f8.is-on{ border:1px solid #111; color:#111; font-weight:600; }
.wm-f8 kbd, .wg-kbd{ font:600 10px/1 Inter,sans-serif; padding:3px 5px; border-radius:4px; background:#EEEEEE; color:#111; }
.wg-kbd{ margin-left:6px; background:rgba(255,255,255,.2); color:inherit; }
.wm-btns button{ height:32px; padding:0 12px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font-size:13px; cursor:pointer; color:#6B6B6B; }
.wm-btns button.is-on{ border-color:#111; background:#111; color:#fff; font-weight:600; }
.wg-plus{ appearance:none; cursor:pointer; min-height:120px; width:320px; flex:0 0 auto; border:2px dashed #D4D4D4; border-radius:12px; background:transparent; color:#6B6B6B; display:grid; place-items:center; }
.wg-plus:hover{ border-color:#111; color:#111; background:#fff; }
.wg-body{ padding:16px 18px; min-height:120px; }
.wg-menu-w{ position:relative; }
.wg-dots{ width:32px; height:32px; border:0; border-radius:8px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#3A3A3A; }
.wg-dots:hover{ background:#E2E2E2; }
.wg-menu{ position:absolute; right:0; top:36px; z-index:20; min-width:170px; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }
.wg-menu.is-fixed{ position:fixed; z-index:60; overflow-y:auto; }
.wg-menu > button{ flex:none; height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; text-align:left; font-size:14px; cursor:pointer; color:#111; }
.wg-menu > button:hover:not(:disabled){ background:#F3F3F3; }
.wg-menu > button:disabled{ opacity:.35; cursor:default; }
.wg-menu > button.is-danger{ color:#B4501F; }
.wg-menu-sz{ display:flex; gap:3px; background:#EEEEEE; border-radius:8px; padding:3px; margin:2px 0; }
.wg-menu-sz button{ flex:1; height:30px; border:0; border-radius:6px; background:transparent; font-size:12px; cursor:pointer; }
.wg-menu-sz button.is-on{ background:#fff; font-weight:600; }
.wg-empty{ padding:28px 8px; text-align:center; font-size:13px; color:#6B6B6B; }
.wg-card{ display:flex; flex-direction:column; gap:6px; }
.wg-card span{ font-size:13px; color:#6B6B6B; } .wg-card b{ font-size:30px; font-weight:600; letter-spacing:-.03em; } .wg-card em{ font-style:normal; font-size:12px; color:#6B6B6B; }
.wg-tbl-w{ overflow:auto; max-height:420px; margin:-4px -6px; }
.wg-tbl{ width:100%; border-collapse:collapse; font-size:13px; }
.wg-tbl th{ position:sticky; top:0; background:#fff; text-align:left; font-weight:500; color:#6B6B6B; font-size:12px; padding:6px 8px; border-bottom:1px solid #E6E6E6; white-space:nowrap; }
.wg-tbl td{ padding:8px; border-bottom:1px solid #F3F3F3; white-space:nowrap; max-width:220px; overflow:hidden; text-overflow:ellipsis; }
.wg-tbl .is-n{ text-align:right; }
.wg-tbl tfoot td{ position:sticky; bottom:0; background:#FAFAFA; font-weight:600; border-bottom:0; border-top:1px solid #E6E6E6; }
.wg-tbl tbody tr:hover td{ background:#FAFAFA; }
.wg-tbl-more{ font-size:12px; color:#6B6B6B; padding:8px; }
.wm-ord{ font-style:normal; margin-left:6px; font-size:11px; color:#6B6B6B; }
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
.wm-pop{ position:absolute; left:0; top:42px; z-index:5; min-width:170px; max-height:320px; overflow:auto; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }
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
.btn-primary,.btn-ghost{ appearance:none; cursor:pointer; height:40px; padding:0 16px; border-radius:10px; display:inline-flex; align-items:center; gap:8px; font:500 13.5px Inter,"Noto Sans KR",sans-serif; white-space:nowrap; }
.btn-primary{ border:0; background:#111; color:#fff; }
.btn-ghost{ border:1px solid rgba(0,0,0,.14); background:#fff; color:#333; }
.btn-ghost:hover{ background:#F4F4F4; }
.btn-kbd{ font:600 10px Inter,"Noto Sans KR",sans-serif; opacity:.7; }

.psm-root{ position:fixed; inset:0; z-index:120; display:grid; place-items:center; padding:20px; }
.psm-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.4); backdrop-filter:blur(2px); }
.psm{ position:relative; width:min(520px,100%); background:var(--card); color:var(--ink); border-radius:20px; padding:26px 28px 22px; box-shadow:0 30px 80px -20px rgba(17,17,17,.45); display:flex; flex-direction:column; gap:14px; }
.psm h2{ margin:0; font-size:20px; letter-spacing:-.01em; }
.psm p{ margin:0; font-size:13px; color:var(--ink-2); text-wrap:pretty; }
.psm-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
.psm-fld{ display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:var(--ink-2); }
.psm-fld input{ height:42px; padding:0 13px; border:1px solid var(--line); border-radius:11px; background:#fff; font:500 14px Inter,"Noto Sans KR",sans-serif; color:var(--ink); outline:none; }
.psm-fld input:focus{ border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent); }
.psm-fld input.is-mono{ font-family:Inter,"Noto Sans KR",sans-serif; }
.psm-err{ font-size:12px; color:#B5462F; }
.psm-foot{ display:flex; justify-content:flex-end; gap:8px; margin-top:4px; }
.psm-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid var(--line); background:#fff; color:var(--ink); font:600 13.5px Inter,"Noto Sans KR",sans-serif; cursor:pointer; display:inline-flex; align-items:center; gap:8px; }
.psm-btn.is-pri{ background:var(--ink); border-color:var(--ink); color:var(--card); }
.psm-btn kbd{ font:600 10px Inter,"Noto Sans KR",sans-serif; opacity:.7; }
@media (max-width:560px){ .psm-grid{ grid-template-columns:1fr; } }`;
  document.head.appendChild(s);
})();

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
