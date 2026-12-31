/* 계정·회사(사업장) 공통 모듈 — 가입은 개인, 데이터는 회사 단위.
   companies: [{ id, name, ceo, biz, phone, owner, invite, members:[{ userId, name, role, joined }] }]
   session(nonamed.session.v1) 에 companyId·company·role 기록. 실제 서버 연동은 배포 단계(BaaS). */
const AC_COMP = "nonamed.companies.v1", AC_SESSION = "nonamed.session.v1", AC_USERS = "nonamed.users.v1";
const AC_ROLES = ["관리자", "일반", "조회전용"];
const AC_ROLE_DESC = { "관리자": "모든 메뉴·설정·구성원 관리", "일반": "입력·조회 (구성원 관리 제외)", "조회전용": "조회만 가능" };
const acRead = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const acWrite = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const acCompanies = () => acRead(AC_COMP, []);
const acSession = () => acRead(AC_SESSION, null);
const acDigits = (v) => String(v || "").replace(/\D/g, "");
/* 회사 코드: 6자리 숫자 (다른 회사와 겹치지 않게) */
function acCode() { const used = new Set(acCompanies().map(c => String(c.invite || ""))); let s; do { s = String(Math.floor(Math.random() * 1e6)).padStart(6, "0"); } while (used.has(s)); return s; }
function acSetSession(patch) { const s = { ...(acSession() || {}), ...patch }; acWrite(AC_SESSION, s); window.dispatchEvent(new CustomEvent("nonamed:account")); return s; }
/* 부가세(라인) = 공급가액 × 부가세율(면세여부: 과세 10%, 면세 0) → 원 미만은 회사 설정(절사 기본·반올림·올림). 부가세 칸에 직접 적은 값이 있으면 그 값 */
const AC_VAT_ROUNDS = ["절사", "반올림", "올림"];
const NM_VAT_RATE = 0.1;
function nmVatRate(tax) { return String(tax || "과세") === "과세" ? NM_VAT_RATE : 0; }
function nmVatRound(v) { const c = acMyCompany(), m = (c && c.vatRound) || "절사"; const x = Math.round(v * 1000) / 1000; return m === "반올림" ? Math.round(x) : m === "올림" ? Math.ceil(x) : Math.floor(x); }
function nmLineVat(l) { if (!l) return 0; if (l.vat != null && l.vat !== "") return Number(l.vat) || 0; return nmVatRound((Number(l.qty) || 0) * (Number(l.price) || 0) * nmVatRate(l.tax)); }
window.nmVatRate = nmVatRate; window.nmLineVat = nmLineVat; window.nmVatRound = nmVatRound;
function acMyCompany() { const s = acSession(); return s && s.companyId ? acCompanies().find(c => c.id === s.companyId) || null : null; }
/* 요금·트라이얼 — 회사 생성 시 7일 무료, 만료 후 결제수단 등록 전까지 전체 잠금. 회사당 월 정액(구성원 무제한).
   실제 결제(PG 빌링키·정기결제)는 배포 단계에서 서버가 처리. 테스트: URL 에 ?expire=1 */
const AC_TRIAL_DAYS = 7;
const AC_PRICE = 29000; // 월 정액(VAT 별도) — 임시값
function acBilling(c) {
  if (!c) return { status: "none" };
  const created = new Date(c.created || Date.now()).getTime();
  const trialEnd = c.trialEnd ? new Date(c.trialEnd).getTime() : created + AC_TRIAL_DAYS * 864e5;
  if (c.billing && c.billing.status === "active") return { status: "active", trialEnd, ...c.billing };
  const force = /[?&]expire=1/.test(location.search);
  const left = Math.ceil((trialEnd - Date.now()) / 864e5);
  /* 실제 결제(PG) 연동 전: 서버 모드에서는 체험 만료 잠금·카드 입력을 끔. supabase-config.js 의 billing:true 로 켬 */
  if (acServer() && !(window.NM_SUPABASE && window.NM_SUPABASE.billing)) return { status: "beta", trialEnd, left };
  return (force || left <= 0) ? { status: "expired", trialEnd, left: 0 } : { status: "trial", trialEnd, left };
}
/* 메뉴별 권한 — 회사마다 역할(일반/조회전용)×메뉴 수준을 저장. 관리자는 항상 "입력" */
const AC_MENUS = [["home", "대시보드"], ["partners", "거래처"], ["items", "품목·재고"], ["purchase", "매입"], ["sales", "매출"], ["collect", "입출금"], ["tax", "세금"]];
const AC_LEVELS = ["입력", "조회", "숨김"];
const AC_LEVEL_DESC = { "입력": "신규·수정·삭제 가능", "조회": "보기만 가능 (신규·저장·삭제 버튼 숨김)", "숨김": "메뉴가 보이지 않고 접근 불가" };
const AC_DEFAULT_PERMS = {
  "일반":   { home: "조회", partners: "입력", items: "입력", purchase: "입력", sales: "입력", collect: "조회", tax: "조회" },
  "조회전용": { home: "조회", partners: "조회", items: "조회", purchase: "조회", sales: "조회", collect: "숨김", tax: "숨김" },
};
function acPermsOf(c) { const p = (c && c.perms) || {}; return { "일반": { ...AC_DEFAULT_PERMS["일반"], ...(p["일반"] || {}) }, "조회전용": { ...AC_DEFAULT_PERMS["조회전용"], ...(p["조회전용"] || {}) } }; }
function acLevel(menu) { const s = acSession(); if (!s || !s.role || s.role === "관리자") return "입력"; const c = acMyCompany(); if (!c) return "입력"; return (acPermsOf(c)[s.role] || {})[menu] || "입력"; }
/* Supabase 연동 여부 (nm-auth.js) */
const acServer = () => !!(window.nmAuth && window.nmAuth.on);
function acLogout() { if (acServer()) { window.nmAuth.signOut(); return; } try { localStorage.removeItem(AC_SESSION); sessionStorage.removeItem("nonamed.sessionAlive.v1"); document.cookie = "nm_alive=; path=/; max-age=0"; } catch (e) {} window.location.href = "login.html"; }
window.acLogout = acLogout;
function acSaveCompany(c) {
  const list = acCompanies(); const prev = list.find(x => x.id === c.id);
  acWrite(AC_COMP, prev ? list.map(x => x.id === c.id ? c : x) : [...list, c]); window.dispatchEvent(new CustomEvent("nonamed:account"));
  if (acServer() && prev) window.nmAuth.saveCompany(c, prev).catch(e => { if (window.showToast) window.showToast("서버 저장 실패: " + window.nmAuth.errMsg(e)); window.nmAuth.sync().catch(() => {}); });
}
function acCreateCompany({ name, ceo, biz, phone }) {
  const s = acSession() || {};
  const c = { id: "C-" + Date.now().toString(36).toUpperCase(), name: name.trim(), ceo: (ceo || "").trim(), biz: biz || "", phone: phone || "", owner: s.id, invite: acCode(), created: new Date().toISOString(), trialEnd: new Date(Date.now() + AC_TRIAL_DAYS * 864e5).toISOString(),
    members: [{ userId: s.id, name: s.ceo || s.id, role: "관리자", joined: new Date().toISOString() }] };
  acSaveCompany(c);
  acSetSession({ companyId: c.id, company: c.name, role: "관리자", needsProfile: false });
  return c;
}
function acJoinCompany(code) {
  const s = acSession() || {};
  const norm = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const c = acCompanies().find(x => x.invite.replace("-", "") === norm);
  if (!c) return null;
  if (!c.members.some(m => m.userId === s.id)) c.members.push({ userId: s.id, name: s.ceo || s.id, role: "일반", joined: new Date().toISOString() });
  acSaveCompany(c);
  const role = c.members.find(m => m.userId === s.id).role;
  acSetSession({ companyId: c.id, company: c.name, role, needsProfile: false });
  return c;
}
/* 회사 미지정 세션 정리 — 상세 가입(회사정보 보유)·데모 계정은 자동으로 회사 생성, 그 외(소셜 등)는 선택 팝업 */
function acNeedsOnboard() {
  const s = acSession(); if (!s || !s.id) return false;
  if (s.companyId && acMyCompany()) {
    const c = acMyCompany(); const m = c.members.find(x => x.userId === s.id);
    if (!m) { acSetSession({ companyId: null, company: "", role: null }); return true; }
    if (m.role !== s.role || c.name !== s.company) acSetSession({ role: m.role, company: c.name });
    return false;
  }
  if (acServer()) return true; // 서버 모드: 회사는 로그인 때 동기화됨 → 없으면 선택 팝업
  const u = acRead(AC_USERS, []).find(x => x.id === s.id);
  const mine = acCompanies().find(c => c.members.some(m => m.userId === s.id));
  if (mine) { acSetSession({ companyId: mine.id, company: mine.name, role: mine.members.find(m => m.userId === s.id).role }); return false; }
  if (s.id === "admin" || (u && u.company)) { acCreateCompany({ name: (u && u.company) || "nonamed", ceo: (u && u.ceo) || s.ceo || "관리자", biz: u && u.biz, phone: u && u.phone }); return false; }
  return true;
}

function AcModal({ title, sub, onClose, children, foot, width = 520, closable = true }) {
  React.useEffect(() => { if (!closable) return; const fn = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); onClose(); } }; window.addEventListener("keydown", fn, true); return () => window.removeEventListener("keydown", fn, true); }, [onClose, closable]);
  return (
    <div className="ac-root" role="dialog" aria-modal="true">
      <div className="ac-scrim" onClick={closable ? onClose : undefined} />
      <div className="ac-modal" style={{ width: `min(${width}px, 100%)` }}>
        <header className="ac-head"><div><h2 className="ac-title">{title}</h2>{sub ? <div className="ac-sub">{sub}</div> : null}</div>
          {closable ? <button type="button" className="ac-x" onClick={onClose} aria-label="닫기"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></button> : null}</header>
        <div className="ac-body">{children}</div>
        {foot ? <footer className="ac-foot">{foot}</footer> : null}
      </div>
    </div>
  );
}
const AcFld = ({ label, children, full }) => <label className={"ac-fld" + (full ? " is-full" : "")}><span>{label}</span>{children}</label>;
const acFmtBiz = (v) => { const d = acDigits(v).slice(0, 10); return d.length > 5 ? d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d; };
const acFmtPh = (v) => { const d = acDigits(v).slice(0, 11); return d.length > 7 ? d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d; };

/* 첫 로그인 — 새 회사 만들기 / 초대코드로 합류 */
function OnboardModal({ onDone }) {
  const s = acSession() || {};
  const [mode, setMode] = React.useState("new");
  const [f, setF] = React.useState({ name: "", ceo: s.ceo || "", biz: "", phone: "" });
  const [code, setCode] = React.useState("");
  const [err, setErr] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const set = (k, fmt) => (e) => setF(p => ({ ...p, [k]: fmt ? fmt(e.target.value) : e.target.value }));
  const submit = async (e) => {
    e && e.preventDefault(); if (busy) return; setErr("");
    if (mode === "new") {
      if (!f.name.trim()) return setErr("회사명(상호)을 입력해 주세요.");
      if (f.biz && acDigits(f.biz).length !== 10) return setErr("사업자등록번호 10자리를 확인해 주세요.");
      if (!acServer()) { acCreateCompany(f); onDone(); return; }
      setBusy(true);
      try { await window.nmAuth.createCompany(f); onDone(); } catch (x) { setErr(window.nmAuth.errMsg(x)); } finally { setBusy(false); }
    } else {
      if (acDigits(code).length !== 6) return setErr("회사 코드 6자리 숫자를 입력해 주세요.");
      if (!acServer()) { if (!acJoinCompany(code)) return setErr("일치하는 회사가 없습니다. 초대코드를 다시 확인해 주세요."); onDone(); return; }
      setBusy(true);
      try { const s = await window.nmAuth.joinCompany(code); if (!s || !s.companyId) throw new Error("일치하는 회사가 없습니다"); onDone(); } catch (x) { setErr(window.nmAuth.errMsg(x)); } finally { setBusy(false); }
    }
  };
  React.useEffect(() => { const fn = (e) => { if (e.key === "F8") { e.preventDefault(); submit(); } }; window.addEventListener("keydown", fn); return () => window.removeEventListener("keydown", fn); });
  return (
    <AcModal closable={false} title={`환영합니다${s.ceo ? ", " + s.ceo + "님" : ""}`}
      foot={<><button type="button" className="ac-btn is-ghost" onClick={acLogout}>로그아웃</button><button type="button" className="ac-btn is-pri" onClick={submit} disabled={busy}>{busy ? "처리 중…" : mode === "new" ? "회사 만들고 시작" : "합류하기"} <kbd>F8</kbd></button></>}>
      <div className="ac-choice">
        <button type="button" className={"ac-opt" + (mode === "new" ? " is-on" : "")} onClick={() => { setMode("new"); setErr(""); }}>
          <b>새 회사 만들기</b>
        </button>
        <button type="button" className={"ac-opt" + (mode === "join" ? " is-on" : "")} onClick={() => { setMode("join"); setErr(""); }}>
          <b>초대코드로 합류</b>
        </button>
      </div>
      <form onSubmit={submit}>
        {mode === "new" ? (
          <div className="ac-grid">
            <AcFld label="회사명(상호) *" full><input className="ac-inp" autoFocus value={f.name} onChange={set("name")} /></AcFld>
            <AcFld label="대표자"><input className="ac-inp" value={f.ceo} onChange={set("ceo")} /></AcFld>
            <AcFld label="사업자등록번호"><input className="ac-inp is-mono" inputMode="numeric" value={f.biz} onChange={set("biz", acFmtBiz)} /></AcFld>
            <AcFld label="대표 전화" full><input className="ac-inp is-mono" inputMode="numeric" value={f.phone} onChange={set("phone", acFmtPh)} /></AcFld>
          </div>
        ) : (
          <div className="ac-grid">
            <AcFld label="초대코드" full><input className="ac-inp is-mono ac-code-inp" autoFocus value={code} inputMode="numeric" maxLength={6} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} /></AcFld>
          </div>
        )}
        <button type="submit" hidden />
      </form>
      {err ? <div className="ac-err">{err}</div> : null}
    </AcModal>
  );
}

/* 회사 정보 · 구성원 관리 */
/* 연결된 폰 (nonamed 앱 기기 출입증) — 문자·카톡 주문을 받는 폰 목록, [끊기] = 본인 폰 또는 관리자 */
function AcDevices({ cid, members, me, isAdmin }) {
  const [list, setList] = React.useState(null);
  const A = window.nmAuth;
  const load = React.useCallback(() => {
    if (!A || !A.sb || !cid) { setList([]); return; }
    A.sb.from("nm_devices").select("id,user_id,label,created_at,last_used_at").eq("company_id", cid).is("revoked_at", null).order("created_at", { ascending: false })
      .then((r) => setList(r && !r.error ? (r.data || []) : []), () => setList([]));
  }, [cid]);
  React.useEffect(() => { load(); }, [load]);
  if (!A || !A.sb || !list || !list.length) return null;
  const who = (uid) => { const m = (members || []).find(x => x.userId === uid); return m ? m.name : "—"; };
  const day = (t) => t ? String(t).slice(0, 10) : "";
  const cut = async (d) => {
    if (window.nmConfirm && !(await window.nmConfirm({ title: "폰 연결 끊기", message: `${who(d.user_id)}님의 폰(${d.label || "android"})에서 문자·카톡 주문을 더 이상 받지 않습니다`, confirmLabel: "끊기", danger: true }))) return;
    try { await A.sb.rpc("nm_device_revoke_id", { p_id: d.id }); } catch (e) {}
    load();
  };
  return (
    <div className="ac-dev">
      <div className="ac-dev-h">문자 받는 폰</div>
      {list.map(d => (
        <div key={d.id} className="ac-mem">
          <span className="ac-av">📱</span>
          <div className="ac-mem-n"><b>{who(d.user_id)}{d.user_id === me ? <em> (나)</em> : null}</b><span>{d.label || "android"} · {day(d.created_at)} 연결{d.last_used_at ? " · 마지막 " + day(d.last_used_at) : ""}</span></div>
          {isAdmin || d.user_id === me ? <button type="button" className="ac-btn is-sm is-ghost is-danger" onClick={() => cut(d)}>끊기</button> : <span className="ac-mem-sp" />}
        </div>
      ))}
    </div>
  );
}
/* AI 연결: 쓰는 순서 = 내 키 > 회사 키 > nonamed 기본(하루 한도). 키는 서버(Vault)에만, 화면엔 끝 4자리 */
function AcAiKeys({ cid }) {
  const A = window.nmAuth;
  const [st, setSt] = React.useState(null);
  const [inp, setInp] = React.useState({ company: "", user: "" });
  const [busy, setBusy] = React.useState("");
  const [err, setErr] = React.useState("");
  const load = React.useCallback(() => {
    if (!A || !A.on || !A.sb || !cid || cid === "tpl") { setSt({ off: true }); return; }
    A.sb.rpc("nm_ai_key_status", { p_cid: cid }).then(r => setSt(r && !r.error ? (r.data || {}) : { off: true }), () => setSt({ off: true }));
  }, [cid]);
  React.useEffect(() => { load(); }, [load]);
  if (!st) return null;
  if (st.off) return <div className="ac-ai"><div className="ac-ai-r"><b>nonamed 기본</b><span className="ac-ai-on">사용 중</span></div></div>;
  const save = async (scope) => {
    const k = inp[scope].trim(); if (!k || busy) return;
    setBusy(scope); setErr("");
    const r = await A.sb.rpc("nm_ai_key_set", { p_cid: cid, p_scope: scope, p_key: k }).catch(e => ({ error: e }));
    setBusy("");
    if (r.error) { const m = String(r.error.message || ""); setErr(/NM_BAD_KEY/.test(m) ? "키 형식이 맞지 않습니다 (sk-ant-…)" : /NM_ADMIN_ONLY/.test(m) ? "회사 키는 관리자만 바꿀 수 있습니다" : "저장하지 못했습니다"); return; }
    setInp(p => ({ ...p, [scope]: "" })); load();
    if (typeof showToast === "function") showToast("AI 키를 연결했습니다");
  };
  const clear = async (scope) => {
    if (window.nmConfirm && !(await window.nmConfirm({ title: "AI 키 끊기", message: scope === "company" ? "회사 키를 끊으면 회사 전체가 nonamed 기본 AI(하루 한도)로 돌아갑니다" : "내 키를 끊습니다", confirmLabel: "끊기", danger: true }))) return;
    await A.sb.rpc("nm_ai_key_clear", { p_cid: cid, p_scope: scope }).catch(() => null); load();
  };
  const using = st.mine ? "user" : st.company ? "company" : "base";
  const row = (scope, label, hint, can) => (
    <div className="ac-ai-r" key={scope}>
      <b>{label}</b>
      {hint ? <span className="ac-ai-k is-mono">sk-ant-…{hint}</span> : can ? (
        <input type="password" className="ac-ai-in" value={inp[scope]} autoComplete="off" spellCheck={false} placeholder="sk-ant-…" onChange={(e) => { const v = e.target.value; setInp(p => ({ ...p, [scope]: v })); setErr(""); }} onKeyDown={(e) => { if (e.key === "Enter") save(scope); }} />
      ) : <span className="ac-ai-k">—</span>}
      {using === scope ? <span className="ac-ai-on">사용 중</span> : <span />}
      {hint ? (can ? <button type="button" className="ac-btn is-sm is-ghost is-danger" onClick={() => clear(scope)}>끊기</button> : <span />) : can ? <button type="button" className="ac-btn is-sm" disabled={!inp[scope].trim() || !!busy} onClick={() => save(scope)}>{busy === scope ? "…" : "연결"}</button> : <span />}
    </div>
  );
  return (
    <div className="ac-ai">
      {row("user", "내 키", st.mine, true)}
      {row("company", "회사 키", st.company, !!st.admin)}
      <div className="ac-ai-r"><b>nonamed 기본</b><span className="ac-ai-k">하루 30번</span>{using === "base" ? <span className="ac-ai-on">사용 중</span> : <span />}<span /></div>
      {err ? <div className="ac-ai-err">{err}</div> : null}
      <a className="ac-ai-link" href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener noreferrer">Claude API 키 발급</a>
    </div>
  );
}
function CompanyModal({ initialTab = "members", onClose }) {
  const s = acSession() || {};
  const [c, setC] = React.useState(() => acMyCompany());
  const [tab, setTab] = React.useState(initialTab);
  const [f, setF] = React.useState(() => ({ name: c ? c.name : "", ceo: c ? c.ceo : "", biz: c ? c.biz : "", phone: c ? c.phone : "", vatRound: (c && c.vatRound) || "절사" }));
  const [msg, setMsg] = React.useState("");
  const isAdmin = s.role === "관리자";
  if (!c) return null;
  const save = (next) => { acSaveCompany(next); setC(next); if (next.name !== s.company) acSetSession({ company: next.name }); };
  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(""), 2200); };
  const copy = () => { const link = location.href.split("#")[0].split("?")[0].replace(/[^/]*$/, "") + "signup.html?invite=" + encodeURIComponent(c.invite); const t = `[nonamed] ${c.name} 장부 초대\n초대코드: ${c.invite}\n가입하기: ${link}\n(이미 가입했다면 로그인 후 「초대코드로 합류」에 코드를 입력하세요.)`; try { navigator.clipboard.writeText(t); flash("초대 안내가 복사되었습니다."); } catch (e) { flash(c.invite); } };
  const reissue = async () => { if (window.nmConfirm && !(await window.nmConfirm({ title: "초대코드 재발급", message: "초대코드를 재발급하시겠습니까? 기존 코드는 더 이상 쓸 수 없습니다", confirmLabel: "재발급" }))) return; save({ ...c, invite: acCode() }); flash("새 초대코드가 발급되었습니다."); };
  const setRole = (uid, role) => {
    if (c.members.filter(m => m.role === "관리자" && m.userId !== uid).length === 0 && role !== "관리자") return flash("관리자는 최소 1명 있어야 합니다.");
    save({ ...c, members: c.members.map(m => m.userId === uid ? { ...m, role } : m) });
    if (uid === s.id) acSetSession({ role });
  };
  const remove = async (m) => {
    if (window.nmConfirm && !(await window.nmConfirm({ title: "구성원 내보내기", message: `「${m.name}」님을 회사에서 내보내시겠습니까? 더 이상 이 장부를 볼 수 없습니다`, confirmLabel: "내보내기", danger: true }))) return;
    save({ ...c, members: c.members.filter(x => x.userId !== m.userId) });
  };
  const saveInfo = (e) => { e && e.preventDefault(); if (!f.name.trim()) return flash("회사명을 입력해 주세요."); save({ ...c, ...f, name: f.name.trim() }); flash("회사 정보가 저장되었습니다."); };
  return (
    <AcModal width={640} title={c.name} sub={`${c.members.length}명 · 내 권한: ${s.role || "-"}`} onClose={onClose}
      foot={tab === "info" && isAdmin ? <><button type="button" className="ac-btn" onClick={onClose}>닫기</button><button type="button" className="ac-btn is-pri" onClick={saveInfo}>저장 <kbd>F8</kbd></button></> : <button type="button" className="ac-btn" onClick={onClose}>닫기</button>}>
      <div className="ac-tabs">{[["members", "구성원"], ["perms", "권한 설정"], ["info", "회사 정보"], ["ai", "AI 연결"]].map(([k, l]) => <button key={k} type="button" className={"ac-tab" + (tab === k ? " is-on" : "")} onClick={() => setTab(k)}>{l}</button>)}</div>
      {tab === "ai" ? <AcAiKeys cid={c.id} /> : tab === "perms" ? (() => { const P = acPermsOf(c); const setLv = (role, menu, lv) => { if (!isAdmin) return; save({ ...c, perms: { ...P, [role]: { ...P[role], [menu]: lv } } }); }; return (
        <>
          <div className="ac-perm">
            <div className="ac-perm-h"><span>메뉴</span><span>관리자</span><span>일반</span><span>조회전용</span></div>
            {AC_MENUS.map(([k, l]) => (
              <div key={k} className="ac-perm-r">
                <b>{l}</b>
                <span className="ac-lv is-fixed">입력</span>
                {["일반", "조회전용"].map(role => (
                  <div key={role} className="ac-seg">{AC_LEVELS.map(lv => <button key={lv} type="button" disabled={!isAdmin} className={"ac-seg-b lv-" + lv + (P[role][k] === lv ? " is-on" : "")} onClick={() => setLv(role, k, lv)} title={AC_LEVEL_DESC[lv]}>{lv}</button>)}</div>
                ))}
              </div>
            ))}
          </div>
          <div className="ac-roles">{AC_LEVELS.map(lv => <div key={lv}><span className={"ac-lv lv-" + lv}>{lv}</span>{AC_LEVEL_DESC[lv]}</div>)}</div>
          {isAdmin ? <div className="ac-row-r"><button type="button" className="ac-btn is-sm is-ghost" onClick={() => { save({ ...c, perms: null }); flash("기본 권한으로 되돌렸습니다."); }}>기본값으로</button></div> : null}
        </>
      ); })() : tab === "members" ? (
        <>
          {isAdmin ? (
            <div className="ac-invite">
              <div><div className="ac-invite-k">초대코드</div><div className="ac-invite-v is-mono">{c.invite}</div></div>
              <div className="ac-invite-a"><button type="button" className="ac-btn is-sm" onClick={copy}>안내문 복사</button><button type="button" className="ac-btn is-sm is-ghost" onClick={reissue}>재발급</button></div>
            </div>
          ) : null}
          <div className="ac-mem-list">
            {c.members.map(m => (
              <div key={m.userId} className="ac-mem">
                <span className="ac-av">{String(m.name).slice(0, 1)}</span>
                <div className="ac-mem-n"><b>{m.name}{m.userId === s.id ? <em> (나)</em> : null}{m.userId === c.owner ? <i>소유자</i> : null}</b><span className="is-mono">{m.email || m.userId} · {String(m.joined).slice(0, 10)} 합류</span></div>
                {isAdmin ? (
                  <select className="ac-sel" value={m.role} onChange={(e) => setRole(m.userId, e.target.value)} title={AC_ROLE_DESC[m.role]}>{AC_ROLES.map(r => <option key={r} value={r}>{r}</option>)}</select>
                ) : <span className={"ac-role r-" + m.role}>{m.role}</span>}
                {isAdmin && m.userId !== s.id && m.userId !== c.owner ? <button type="button" className="ac-btn is-sm is-ghost is-danger" onClick={() => remove(m)}>내보내기</button> : <span className="ac-mem-sp" />}
              </div>
            ))}
          </div>
          <AcDevices cid={s.companyId} members={c.members} me={s.id} isAdmin={isAdmin} />
          <div className="ac-roles">{AC_ROLES.map(r => <div key={r}><span className={"ac-role r-" + r}>{r}</span>{AC_ROLE_DESC[r]}</div>)}</div>
        </>
      ) : (
        <form className="ac-grid" onSubmit={saveInfo}>
          <AcFld label="회사명(상호) *" full><input className="ac-inp" disabled={!isAdmin} value={f.name} onChange={(e) => setF(p => ({ ...p, name: e.target.value }))} /></AcFld>
          <AcFld label="대표자"><input className="ac-inp" disabled={!isAdmin} value={f.ceo} onChange={(e) => setF(p => ({ ...p, ceo: e.target.value }))} /></AcFld>
          <AcFld label="사업자등록번호"><input className="ac-inp is-mono" disabled={!isAdmin} value={f.biz} onChange={(e) => setF(p => ({ ...p, biz: acFmtBiz(e.target.value) }))} /></AcFld>
          <AcFld label="대표 전화" full><input className="ac-inp is-mono" disabled={!isAdmin} value={f.phone} onChange={(e) => setF(p => ({ ...p, phone: acFmtPh(e.target.value) }))} /></AcFld>
          <AcFld label="부가세 끝전 처리 (원 미만)" full><div className="ac-seg">{AC_VAT_ROUNDS.map(k => <button key={k} type="button" disabled={!isAdmin} className={"ac-seg-b" + (f.vatRound === k ? " is-on" : "")} onClick={() => setF(p => ({ ...p, vatRound: k }))}>{k}</button>)}</div></AcFld>

          <button type="submit" hidden />
        </form>
      )}
      {msg ? <div className="ac-flash">{msg}</div> : null}
    </AcModal>
  );
}

/* 결제수단 등록 팝업 — locked=true 면 닫기 불가(트라이얼 만료) */
function PaymentModal({ locked, onClose, onDone }) {
  const s = acSession() || {}; const c = acMyCompany(); const b = acBilling(c);
  const isAdmin = s.role === "관리자";
  const [f, setF] = React.useState({ num: "", exp: "", owner: "", pw: "", type: "개인" });
  const [agree, setAgree] = React.useState(false);
  const [err, setErr] = React.useState(""); const [busy, setBusy] = React.useState(false);
  const fmtNum = (v) => acDigits(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1-");
  const fmtExp = (v) => { const d = acDigits(v).slice(0, 4); return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d; };
  const logout = acLogout;
  const submit = (e) => {
    e && e.preventDefault(); setErr("");
    const n = acDigits(f.num), x = acDigits(f.exp), o = acDigits(f.owner);
    if (n.length < 15) return setErr("카드번호를 확인해 주세요.");
    const mm = +x.slice(0, 2), yy = +x.slice(2);
    if (x.length !== 4 || mm < 1 || mm > 12) return setErr("유효기간(MM/YY)을 확인해 주세요.");
    const nowY = new Date().getFullYear() % 100, nowM = new Date().getMonth() + 1;
    if (yy < nowY || (yy === nowY && mm < nowM)) return setErr("유효기간이 지난 카드입니다.");
    if (f.type === "개인" ? o.length !== 6 : o.length !== 10) return setErr(f.type === "개인" ? "생년월일 6자리를 입력해 주세요." : "사업자등록번호 10자리를 입력해 주세요.");
    if (acDigits(f.pw).length !== 2) return setErr("카드 비밀번호 앞 2자리를 입력해 주세요.");
    if (!agree) return setErr("정기결제 이용에 동의해 주세요.");
    setBusy(true);
    setTimeout(() => {
      const next = new Date(Math.max(Date.now(), b.trialEnd || 0)); next.setMonth(next.getMonth() + 1);
      acSaveCompany({ ...c, billing: { status: "active", card: { last4: n.slice(-4), brand: n[0] === "4" ? "VISA" : n[0] === "5" ? "Master" : "국내카드", type: f.type }, registered: new Date().toISOString(), nextBill: next.toISOString(), price: AC_PRICE } });
      if (window.showToast) window.showToast("결제수단을 등록했습니다");
      onDone && onDone();
    }, 600);
  };
  React.useEffect(() => { const fn = (e) => { if (e.key === "F8" && isAdmin) { e.preventDefault(); e.stopImmediatePropagation(); submit(); } }; window.addEventListener("keydown", fn, true); return () => window.removeEventListener("keydown", fn, true); });
  const trialEndStr = b.trialEnd ? new Date(b.trialEnd).toISOString().slice(0, 10) : "";
  if (!isAdmin) return (
    <AcModal closable={!locked} onClose={onClose} title="무료 체험이 끝났습니다" sub={`${c ? c.name : ""} · ${trialEndStr} 만료`}
      foot={<button type="button" className="ac-btn" onClick={logout}>로그아웃</button>}>
      <div style={{ fontSize: 13.5, color: "var(--ink-2,#444444)", lineHeight: 1.6 }}>계속 사용하려면 회사 관리자가 결제수단을 등록해야 합니다. 관리자에게 요청해 주세요. 입력한 데이터는 그대로 보관됩니다.</div>
    </AcModal>
  );
  return (
    <AcModal width={500} closable={!locked} onClose={onClose}
      title={locked ? "무료 체험이 끝났습니다" : "결제수단 등록"}
      sub={locked ? "결제수단을 등록하면 바로 이어서 쓸 수 있습니다. 입력한 데이터는 그대로 보관됩니다." : (b.status === "trial" ? `무료 체험 ${b.left}일 남음 · 지금 등록해도 체험이 끝난 뒤(${trialEndStr})부터 결제됩니다.` : "결제할 카드를 변경합니다.")}
      foot={<>{locked ? <button type="button" className="ac-btn is-ghost" onClick={logout}>로그아웃</button> : <button type="button" className="ac-btn" onClick={onClose}>취소</button>}<button type="button" className="ac-btn is-pri" onClick={submit} disabled={busy}>{busy ? "확인 중…" : "등록하고 계속"} <kbd>F8</kbd></button></>}>
      <div className="ac-plan"><div><b>nonamed 월 정액</b><span>구성원 무제한 · 전 메뉴</span></div><div className="ac-plan-p"><b className="is-mono">{AC_PRICE.toLocaleString("ko-KR")}원</b><span>/월 · VAT 별도</span></div></div>
      <form className="ac-grid" onSubmit={submit}>
        <AcFld label="카드번호" full><input className="ac-inp is-mono" inputMode="numeric" autoFocus autoComplete="cc-number" value={f.num} onChange={(e) => setF(p => ({ ...p, num: fmtNum(e.target.value) }))} /></AcFld>
        <AcFld label="유효기간 (MM/YY)"><input className="ac-inp is-mono" inputMode="numeric" autoComplete="cc-exp" value={f.exp} onChange={(e) => setF(p => ({ ...p, exp: fmtExp(e.target.value) }))} /></AcFld>
        <AcFld label="비밀번호 앞 2자리"><input className="ac-inp is-mono" type="password" inputMode="numeric" maxLength={2} value={f.pw} onChange={(e) => setF(p => ({ ...p, pw: acDigits(e.target.value).slice(0, 2) }))} /></AcFld>
        <div className="ac-fld is-full"><span>카드 구분</span><div className="ac-seg" style={{ alignSelf: "flex-start" }}>{["개인", "법인"].map(t => <button key={t} type="button" className={"ac-seg-b lv-입력" + (f.type === t ? " is-on" : "")} style={{ padding: "6px 18px" }} onClick={() => setF(p => ({ ...p, type: t, owner: "" }))}>{t}</button>)}</div></div>
        <AcFld label={f.type === "개인" ? "생년월일 6자리 (YYMMDD)" : "사업자등록번호"} full><input className="ac-inp is-mono" inputMode="numeric" value={f.owner} onChange={(e) => setF(p => ({ ...p, owner: p.type === "개인" ? acDigits(e.target.value).slice(0, 6) : acFmtBiz(e.target.value) }))} /></AcFld>
        <button type="button" className={"ac-agree is-full" + (agree ? " is-on" : "")} onClick={() => setAgree(a => !a)} aria-pressed={agree}><span className="ac-agree-box">{agree ? "✓" : ""}</span>매월 자동결제(정기결제)에 동의합니다. 언제든 해지할 수 있습니다.</button>
        <button type="submit" hidden />
      </form>
      {err ? <div className="ac-err">{err}</div> : null}
    </AcModal>
  );
}

/* 상단 사용자 버튼 + 메뉴 (전 화면 공통). 회사 미지정이면 OnboardModal 을 띄운다 */
function AccountMenu({ className = "user-pill", chevron }) {
  const [, bump] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [modal, setModal] = React.useState(null);
  const [onboard, setOnboard] = React.useState(() => acNeedsOnboard());
  /* 회사가 연결되지 않은 계정은 로그인 화면의 [회사 연결] 카드로 보낸다 */
  React.useEffect(() => { if (onboard && acServer()) location.replace("login.html#company"); }, [onboard]);
  React.useEffect(() => { const fn = () => { bump(n => n + 1); setOnboard(o => o ? acNeedsOnboard() : o); }; window.addEventListener("nonamed:account", fn); window.addEventListener("storage", fn); return () => { window.removeEventListener("nonamed:account", fn); window.removeEventListener("storage", fn); }; }, []);
  React.useEffect(() => { if (!open) return; const fn = (e) => { if (!e.target.closest(".ac-menu-wrap")) setOpen(false); }; document.addEventListener("mousedown", fn); return () => document.removeEventListener("mousedown", fn); }, [open]);
  const s = acSession();
  const bill = acBilling(acMyCompany());
  const [payOpen, setPayOpen] = React.useState(false);
  const locked = !onboard && bill.status === "expired";
  const co = (s && s.company) || "회사 미지정"; const nm = (s && (s.ceo || s.id)) || "사용자";
  const logout = acLogout;
  return (
    <span className="ac-menu-wrap">
      <button className={className} type="button" onClick={() => setOpen(o => !o)} title={s ? `${co} · ${s.email || s.id}` : "로그인 정보 없음"}>
        <span className="user-av">{String(nm).slice(0, 1)}</span>
        <span className="user-name"><span className="ac-co">{co}</span>{nm}{s && s.role && s.role !== "관리자" ? <span className="ac-co is-role">{s.role}</span> : null}</span>
        {chevron || <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
      {open ? (
        <div className="ac-menu">
          <div className="ac-menu-h"><b>{nm}</b><span className="is-mono">{s ? (s.email || s.id) : ""}</span><span>{co} · {(s && s.role) || "-"}</span>{bill.status === "trial" ? <span className="ac-trial">무료 체험 {bill.left}일 남음</span> : bill.status === "active" && bill.card ? <span className="ac-trial is-ok">{bill.card.brand} •••• {bill.card.last4} · 다음 결제 {String(bill.nextBill).slice(0, 10)}</span> : null}</div>
          {s && s.role === "관리자" && bill.status !== "beta" ? <button type="button" onClick={() => { setOpen(false); setPayOpen(true); }}>{bill.status === "active" ? "결제수단 변경" : "결제수단 등록"}</button> : null}
          <button type="button" onClick={() => { setOpen(false); setModal("members"); }}>구성원 관리</button>
          <button type="button" onClick={() => { setOpen(false); setModal("perms"); }}>권한 설정</button>
          <button type="button" onClick={() => { setOpen(false); setModal("info"); }}>회사 정보</button>
          <button type="button" onClick={() => { setOpen(false); setModal("ai"); }}>AI 연결</button>
          {window.NmApp && window.NmApp.lockAvailable && window.NmApp.lockAvailable() ? <button type="button" onClick={() => { setOpen(false); const on = !window.NmApp.lockOn(); window.NmApp.setLock(on); if (typeof showToast === "function") showToast(on ? "앱 잠금을 켰습니다" : "앱 잠금을 껐습니다"); }}>{window.NmApp.lockOn() ? "앱 잠금 끄기" : "앱 잠금 켜기"}</button> : null}
          {window.nmDesktopView && (window.nmDesktopView.phone() || window.nmDesktopView.on()) ? <button type="button" onClick={() => { setOpen(false); window.nmDesktopView.set(!window.nmDesktopView.on()); }}>{window.nmDesktopView.on() ? "휴대폰 화면으로 보기" : "PC 화면으로 보기"}</button> : null}
          <div className="ac-menu-sep" />
          <button type="button" className="is-danger" onClick={logout}>로그아웃</button>
        </div>
      ) : null}
      {modal ? <CompanyModal initialTab={modal} onClose={() => setModal(null)} /> : null}
      {onboard && !acServer() ? <OnboardModal onDone={() => { setOnboard(false); bump(n => n + 1); }} /> : null}
      {locked || payOpen ? <PaymentModal locked={locked} onClose={() => setPayOpen(false)} onDone={() => { setPayOpen(false); if (/[?&]expire=1/.test(location.search)) history.replaceState(null, "", location.pathname); bump(n => n + 1); }} /> : null}
    </span>
  );
}

/* 현재 화면에 권한 적용 — 숨김: 대시보드로, 조회: body[data-perm=view] (입력 버튼 숨김 + F2/F8/Delete 차단) */
const AC_PAGE_MENU = { "dashboard.html": "home", "거래처등록.html": "partners", "활동관리.html": "partners", "품목리스트.html": "items", "매입관리.html": "purchase", "매출관리.html": "sales", "입출금관리.html": "collect", "세금관리.html": "tax" };
function acPageMenu() { const f = decodeURIComponent((location.pathname.split("/").pop() || "")); return AC_PAGE_MENU[f] || null; }
/* 조회 모드: 저장·신규·삭제 버튼만 표식(data-perm-edit) — 검색·설정 완료·확인 등은 그대로 */
const AC_EDIT_RE = /^\s*(\+\s*)?(신규|저장|수정저장|수정 저장|삭제|선택 삭제|일괄 삭제|가격 일괄수정|복사)(\s|$|F\d)/;
function acMarkEdit(root) { (root || document).querySelectorAll("button:not([data-perm-edit])").forEach(b => { if (b.closest(".ac-root, .ac-menu")) return; if (AC_EDIT_RE.test(b.textContent || "")) b.setAttribute("data-perm-edit", ""); }); }
let acObs = null;
function acApplyPerm() {
  const m = acPageMenu(); if (!m) return;
  const lv = acLevel(m);
  if (lv === "숨김" && m !== "home") { location.replace("dashboard.html"); return; }
  document.body.dataset.perm = lv === "조회" ? "view" : "edit";
  if (lv === "조회") { acMarkEdit(); if (!acObs) { acObs = new MutationObserver(() => acMarkEdit()); acObs.observe(document.body, { childList: true, subtree: true }); } }
  else if (acObs) { acObs.disconnect(); acObs = null; document.querySelectorAll("[data-perm-edit]").forEach(b => b.removeAttribute("data-perm-edit")); }
}
window.addEventListener("keydown", (e) => {
  if (document.body.dataset.perm !== "view") return;
  const inField = /INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName);
  // F8 은 저장 버튼이 떠 있을 때만 차단 (조건검색 F8 은 허용)
  const saveOpen = e.key === "F8" && [...document.querySelectorAll("[data-perm-edit]")].some(b => /저장/.test(b.textContent)) && !document.querySelector(".scm, .search-cond-modal, [data-search-modal]");
  if (e.key === "F2" || e.key === "F9" || saveOpen || (e.key === "Delete" && !inField)) { e.preventDefault(); e.stopImmediatePropagation(); if (window.showToast) window.showToast("조회 전용이라 입력·수정할 수 없습니다"); }
}, true);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", acApplyPerm); else acApplyPerm();
window.addEventListener("nonamed:account", acApplyPerm);

Object.assign(window, { AccountMenu, OnboardModal, CompanyModal, PaymentModal, acBilling, acSession, acMyCompany, acCompanies, acLevel, AC_ROLES, AC_MENUS });

(function () {
  if (document.getElementById("account-css")) return;
  const s = document.createElement("style"); s.id = "account-css";
  s.textContent = `
.ac-trial{ margin-top:6px; align-self:flex-start; padding:2px 8px; border-radius:999px; background:color-mix(in oklab, var(--accent,#111111) 16%, #fff); color:var(--ink,#111111); font-weight:600; font-size:11px; }
.ac-trial.is-ok{ background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); font-family:Inter,"Noto Sans KR",sans-serif; font-weight:500; }
.ac-plan{ display:flex; align-items:center; justify-content:space-between; gap:14px; padding:14px 16px; border-radius:14px; background:var(--ink,#111111); color:var(--card,#FFFFFF); }
.ac-plan > div{ display:flex; flex-direction:column; gap:2px; }
.ac-plan b{ font-size:14px; } .ac-plan span{ font-size:11.5px; opacity:.7; }
.ac-plan-p{ align-items:flex-end; } .ac-plan-p b{ font-size:22px; letter-spacing:-.01em; }
.ac-agree{ appearance:none; border:0; background:transparent; padding:2px 0; display:flex; align-items:center; gap:9px; text-align:left; cursor:pointer; font:500 12.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-2,#444444); }
.ac-agree-box{ width:18px; height:18px; flex:none; border-radius:5px; border:1.5px solid rgba(17,17,17,.3); display:grid; place-items:center; font-size:11px; color:#fff; }
.ac-agree.is-on .ac-agree-box{ background:var(--ink,#111111); border-color:var(--ink,#111111); }
.ac-menu-wrap{ position:relative; display:inline-flex; }
.ac-co{ display:inline-block; margin-right:6px; padding:1px 7px; border-radius:6px; background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); font-size:11px; font-weight:600; max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; vertical-align:middle; }
.ac-co.is-role{ margin:0 0 0 6px; background:transparent; border:1px solid var(--line,rgba(17,17,17,.14)); }
.ac-menu{ position:absolute; right:0; top:calc(100% + 6px); z-index:80; min-width:230px; background:var(--card,#FFFFFF); border:1px solid var(--line,rgba(17,17,17,.12)); border-radius:14px; box-shadow:0 18px 40px -12px rgba(17,17,17,.3); padding:6px; display:flex; flex-direction:column; }
.ac-menu-h{ display:flex; flex-direction:column; gap:2px; padding:10px 12px 10px; border-bottom:1px solid var(--line,rgba(17,17,17,.1)); margin-bottom:4px; font-size:11.5px; color:var(--ink-3,#6B6B6B); }
.ac-menu-h b{ font-size:14px; color:var(--ink,#111111); }
.ac-menu > button{ appearance:none; border:0; background:transparent; text-align:left; padding:9px 12px; border-radius:9px; font:500 13px Inter,"Noto Sans KR",sans-serif; color:var(--ink,#111111); cursor:pointer; }
.ac-menu > button:hover{ background:var(--card-2,#F3F3F3); }
.ac-menu > button.is-danger{ color:#B5462F; }
.ac-menu-sep{ height:1px; background:var(--line,rgba(17,17,17,.1)); margin:4px 6px; }
.ac-root{ position:fixed; inset:0; z-index:130; display:flex; overflow-y:auto; padding:20px; font-family:Inter,"Noto Sans KR",sans-serif; }
.ac-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.4); }
/* 팝업 뒤 배경은 흐리게(블러) 하지 않음 — 모든 화면 공통 */
/* 설정 모드 표시줄 — 글자 없이 버튼만 오른쪽에 */
body .cfg-hint{ background:none !important; border:0 !important; box-shadow:none !important; padding:0 !important; margin-bottom:6px !important; display:flex !important; justify-content:flex-end; align-items:center; gap:6px; }
/* 메뉴 윗줄: [탭][+ 신규] ……… [excel][엑셀 일괄 등록][⋯] — 메뉴 이름은 아래 메뉴바에 있으니 제목 없음 */
body .page-head{ align-items:center; }
body .page-head .page-head-l{ display:flex; align-items:center; gap:10px; min-width:0; flex-wrap:wrap; }
body .page-head .view-row{ display:contents; }
body .page-head .page-head-l > *{ order:5; }
body .page-head .page-head-l .view-tabs{ order:1; }
body .page-head .page-head-l .title-add{ order:2; }
body .page-head .page-head-l .hist-strip{ order:3; margin-left:6px; }
body .page-head .hist-strip{ min-width:0; overflow:hidden; }
body .page-head .title-add{ height:28px !important; min-height:0 !important; padding:0 10px !important; font-size:12.5px !important; border-radius:8px !important; gap:4px; }
body .page-head .title-add svg{ display:none; }
body .page-head .btn-ghost{ height:28px !important; min-height:0 !important; padding:0 10px !important; font-size:12.5px !important; border-radius:8px !important; gap:5px; }
body .page-head .btn-ghost svg{ width:13px; height:13px; }
body .page-head .title-add .btn-kbd{ font-size:10px; padding:1px 4px; }
/* 모든 팝업 제목줄 = 브라우저 탭 높이(40px) */
body :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head){ min-height:40px; padding-top:4px !important; padding-bottom:4px !important; padding-left:16px !important; padding-right:8px !important; align-items:center !important; box-sizing:border-box; }
body :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head) :is(h1,h2,h3,.modal-title,.ac-title){ font-size:15px !important; line-height:1.3 !important; letter-spacing:-.01em; margin:0; }
body :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head) :is(.modal-sub,.ac-sub){ font-size:12px; margin-top:1px; }
body :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head) :is(.modal-close,.pick-close,.ac-close,.mc-close,.wm-close,.dbp-close,.nmsp-close,.imx-close){ width:28px !important; height:28px !important; min-height:0 !important; }
body :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head) :is(.pin-btn,.win-tool,.mc-btn,.vp-trigger,.btn-ghost,.btn-primary){ min-height:0 !important; height:28px !important; padding-top:0 !important; padding-bottom:0 !important; font-size:12.5px; }
.modal-scrim, .pick-scrim, .ac-scrim, .psm-scrim, .wm-root, .mc-root{ backdrop-filter:none !important; -webkit-backdrop-filter:none !important; }
.ac-modal{ position:relative; margin:auto; flex:none; max-width:100%; background:var(--card,#FFFFFF); color:var(--ink,#111111); border-radius:20px; box-shadow:0 30px 80px -20px rgba(17,17,17,.45); display:flex; flex-direction:column; }
.ac-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:24px 26px 4px; }
.ac-title{ margin:0; font-size:19px; font-weight:700; letter-spacing:-.01em; }
.ac-sub{ margin-top:4px; font-size:12.5px; color:var(--ink-2,#444444); text-wrap:pretty; }
.ac-x{ appearance:none; border:0; background:transparent; color:var(--ink-3,#6B6B6B); width:30px; height:30px; border-radius:8px; cursor:pointer; display:grid; place-items:center; flex:none; }
.ac-x:hover{ background:rgba(17,17,17,.06); color:var(--ink,#111111); }
.ac-body{ padding:16px 26px 8px; display:flex; flex-direction:column; gap:14px; }
.ac-foot{ display:flex; justify-content:flex-end; gap:8px; padding:12px 26px 22px; }
.ac-choice{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
.ac-opt{ appearance:none; text-align:left; cursor:pointer; padding:14px 16px; border-radius:14px; border:1.5px solid var(--line,rgba(17,17,17,.14)); background:#fff; display:flex; flex-direction:column; gap:4px; font-family:inherit; color:var(--ink,#111111); }
.ac-opt b{ font-size:14px; } .ac-opt span{ font-size:12px; color:var(--ink-2,#444444); line-height:1.45; }
.ac-opt:hover{ border-color:rgba(17,17,17,.3); }
.ac-opt.is-on{ border-color:var(--accent,#111111); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent,#111111) 18%, transparent); }
.ac-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
.ac-fld{ display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:var(--ink-2,#444444); }
.ac-fld.is-full, .is-full{ grid-column:1/-1; }
.ac-inp{ height:42px; padding:0 13px; border:1px solid var(--line,rgba(17,17,17,.16)); border-radius:11px; background:#fff; font:500 14px Inter,"Noto Sans KR",sans-serif; color:var(--ink,#111111); outline:none; }
.ac-inp:focus{ border-color:var(--accent,#111111); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent,#111111) 22%, transparent); }
.ac-inp:disabled{ background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); }
.ac-code-inp{ font-size:20px; letter-spacing:0; text-align:center; height:52px; }
.is-mono{ font-family:Inter,"Noto Sans KR",sans-serif; }
.ac-note{ font-size:12px; color:var(--ink-3,#6B6B6B); }
.ac-err{ font-size:12.5px; color:#B5462F; }
.ac-flash{ font-size:12.5px; color:#2F7D4F; }
.ac-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid var(--line,rgba(17,17,17,.16)); background:#fff; color:var(--ink,#111111); font:600 13.5px Inter,"Noto Sans KR",sans-serif; cursor:pointer; white-space:nowrap; display:inline-flex; align-items:center; gap:8px; }
.ac-btn:hover{ border-color:rgba(17,17,17,.32); }
.ac-btn.is-pri{ background:var(--ink,#111111); border-color:var(--ink,#111111); color:var(--card,#FFFFFF); }
.ac-btn.is-sm{ height:32px; padding:0 12px; font-size:12.5px; }
.ac-btn.is-ghost{ background:transparent; }
.ac-btn.is-danger{ color:#B5462F; }
.ac-btn kbd{ font:600 10px Inter,"Noto Sans KR",sans-serif; opacity:.7; }
.ac-tabs{ display:inline-flex; gap:4px; background:var(--card-2,#F3F3F3); border-radius:11px; padding:4px; align-self:flex-start; }
.ac-tab{ appearance:none; border:0; background:transparent; padding:7px 16px; border-radius:8px; font:600 13px Inter,"Noto Sans KR",sans-serif; color:var(--ink-2,#444444); cursor:pointer; }
.ac-tab.is-on{ background:var(--ink,#111111); color:var(--card,#FFFFFF); }
.ac-invite{ display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; padding:14px 16px; border-radius:14px; background:color-mix(in oklab, var(--accent,#111111) 10%, #fff); border:1px dashed color-mix(in oklab, var(--accent,#111111) 45%, transparent); }
.ac-invite-k{ font-size:11px; font-weight:600; color:var(--ink-3,#6B6B6B); }
.ac-invite-v{ font-size:22px; font-weight:700; letter-spacing:0; }
.ac-invite-a{ display:flex; gap:6px; }
.ac-mem-list{ display:flex; flex-direction:column; gap:6px; }
.ac-dev{ margin-top:14px; display:flex; flex-direction:column; gap:6px; }
.ac-ai{ display:flex; flex-direction:column; gap:8px; }
.ac-ai-r{ display:grid; grid-template-columns:96px minmax(0,1fr) 56px 64px; align-items:center; gap:10px; padding:10px 12px; border:1px solid var(--line,#ECECEC); border-radius:12px; background:#fff; }
.ac-ai-r b{ font-size:13.5px; font-weight:600; }
.ac-ai-k{ font-size:13px; color:#666; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ac-ai-in{ height:32px; border:1px solid #E2E2E2; border-radius:8px; padding:0 10px; font-size:13px; min-width:0; outline:none; }
.ac-ai-in:focus{ border-color:#111; }
.ac-ai-on{ font-size:11.5px; font-weight:600; color:#1F7A3D; background:#E8F5EC; border-radius:6px; padding:2px 7px; justify-self:start; }
.ac-ai-err{ font-size:12.5px; color:#C62828; padding:0 4px; }
.ac-ai-link{ font-size:12.5px; color:#555; text-decoration:underline; align-self:flex-end; padding:0 4px; }
@media (max-width:760px){ .ac-ai-r{ grid-template-columns:72px minmax(0,1fr) auto; } .ac-ai-r > :nth-child(3){ display:none; } }
.ac-dev-h{ font-size:12.5px; font-weight:700; color:var(--ink-2,#555); margin:0 2px 2px; }
.ac-dev .ac-mem{ grid-template-columns:34px minmax(0,1fr) 84px; }
.ac-mem{ display:grid; grid-template-columns:34px minmax(0,1fr) 110px 84px; align-items:center; gap:12px; padding:10px 12px; border-radius:12px; background:#fff; border:1px solid var(--line,rgba(17,17,17,.1)); }
.ac-av{ width:34px; height:34px; border-radius:50%; background:var(--ink,#111111); color:var(--card,#FFFFFF); display:grid; place-items:center; font-weight:700; font-size:13px; }
.ac-mem-n{ display:flex; flex-direction:column; gap:2px; min-width:0; }
.ac-mem-n b{ font-size:13.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ac-mem-n em{ font-style:normal; color:var(--ink-3,#6B6B6B); font-weight:500; }
.ac-mem-n i{ font-style:normal; margin-left:6px; font-size:10.5px; padding:1px 6px; border-radius:5px; background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); }
.ac-mem-n span{ font-size:11px; color:var(--ink-3,#6B6B6B); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ac-sel{ height:32px; border:1px solid var(--line,rgba(17,17,17,.16)); border-radius:9px; padding:0 8px; font:500 12.5px Inter,"Noto Sans KR",sans-serif; background:#fff; color:var(--ink,#111111); }
.ac-role{ display:inline-block; font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); white-space:nowrap; }
.ac-role.r-관리자{ background:var(--ink,#111111); color:var(--card,#FFFFFF); }
.ac-role.r-일반{ background:color-mix(in oklab, var(--accent,#111111) 18%, #fff); color:var(--ink,#111111); }
.ac-roles{ display:flex; flex-direction:column; gap:6px; font-size:12px; color:var(--ink-2,#444444); padding:4px 2px; }
.ac-roles > div{ display:flex; align-items:center; gap:10px; }
.ac-roles .ac-role{ min-width:58px; text-align:center; }
.ac-perm{ display:flex; flex-direction:column; gap:4px; }
.ac-perm-h, .ac-perm-r{ display:grid; grid-template-columns:minmax(0,1fr) 62px 168px 168px; gap:10px; align-items:center; }
.ac-perm-h{ font-size:11px; font-weight:600; color:var(--ink-3,#6B6B6B); padding:0 12px 4px; }
.ac-perm-r{ padding:8px 12px; background:#fff; border:1px solid var(--line,rgba(17,17,17,.1)); border-radius:12px; }
.ac-perm-r b{ font-size:13px; }
.ac-seg{ display:inline-flex; background:var(--card-2,#F3F3F3); border-radius:9px; padding:3px; gap:2px; }
.ac-seg-b{ appearance:none; border:0; background:transparent; flex:1; padding:5px 0; border-radius:7px; font:600 12px Inter,"Noto Sans KR",sans-serif; color:var(--ink-3,#6B6B6B); cursor:pointer; }
.ac-seg-b:disabled{ cursor:default; }
.ac-seg-b.is-on:not([class*="lv-"]){ background:var(--ink,#111111); color:var(--card,#FFFFFF); } .ac-seg > .ac-seg-b:not([class*="lv-"]){ min-width:72px; padding:6px 12px; }
.ac-seg-b.is-on.lv-입력{ background:var(--ink,#111111); color:var(--card,#FFFFFF); }
.ac-seg-b.is-on.lv-조회{ background:#fff; color:var(--ink,#111111); box-shadow:0 1px 3px rgba(17,17,17,.15); }
.ac-seg-b.is-on.lv-숨김{ background:#F4DDD5; color:#9A3B26; }
.ac-lv{ display:inline-block; font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; min-width:44px; text-align:center; background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); }
.ac-lv.lv-입력, .ac-lv.is-fixed{ background:var(--ink,#111111); color:var(--card,#FFFFFF); }
.ac-lv.lv-숨김{ background:#F4DDD5; color:#9A3B26; }
.ac-row-r{ display:flex; justify-content:flex-end; }
body[data-perm="view"] .title-add, body[data-perm="view"] .btn-danger, body[data-perm="view"] .bulk-del, body[data-perm="view"] [data-perm-edit], body[data-perm="view"] .pick-new{ display:none !important; }
body[data-perm="view"] .main::before{ content:"조회 권한 — 보기만 가능합니다"; position:fixed; bottom:16px; left:50%; transform:translateX(-50%); z-index:70; padding:7px 14px; border-radius:999px; background:var(--ink,#111111); color:var(--card,#FFFFFF); font:600 12px Inter,"Noto Sans KR",sans-serif; box-shadow:0 8px 20px -8px rgba(17,17,17,.4); pointer-events:none; }
@media (max-width:560px){ .ac-choice, .ac-grid{ grid-template-columns:1fr; } .ac-mem{ grid-template-columns:34px minmax(0,1fr); } .ac-perm-h, .ac-perm-r{ grid-template-columns:1fr; } }
`;
  document.head.appendChild(s);
})();

/* ══ 상단 바 (전 화면 공통: 사용자 버튼 + 거래처·품목 통합 검색) — 대시보드와 같은 모양 ══ */
const nmTsIc = (path, size = 16, sw = 1.4) => <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true"><path d={path} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" /></svg>;
const NM_TS_SEARCH = "M7 12A5 5 0 107 2a5 5 0 000 10zM11 11l3.5 3.5";
const nmTsRead = (k) => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
function nmTsSets(q) {
  const H0 = window.HANA || {};
  const ps = nmTsRead("nonamed.list.partners.v1"), is = nmTsRead("nonamed.list.items.v1");
  const P = (ps && ps.length ? ps.filter(p => !p.stopped) : H0.PARTNERS || []).map(p => ({ code: String(p.code || p.id || ""), name: p.name || "", ceo: p.ceo || "", phone: p.phone || p.tel || p.mobile || "", region: p.region || ((String(p.addr || p.address || "").match(/\S+[구군시]/) || [""])[0]) }));
  const I = (is && is.length ? is.filter(x => !x.stopped && !/단종|사용중지/.test(x.status || "")) : H0.ITEMS || []).map(x => ({ code: String(x.code || x.id || ""), name: x.name || "", spec: x.spec || "", unit: x.unit || "" }));
  const t = String(q || "").trim().toLowerCase();
  const hit = (o, ks) => !t || ks.some(k => String(o[k] || "").toLowerCase().includes(t));
  return { 거래처: P.filter(p => hit(p, ["name", "code", "ceo", "phone", "region"])), 품목: I.filter(x => hit(x, ["name", "code", "spec"])) };
}
const NM_TS_COLS = {
  거래처: [["code", "코드", "90px", 1], ["name", "거래처명", "minmax(120px,1.4fr)"], ["ceo", "대표자", "90px"], ["phone", "전화번호", "130px", 1], ["region", "지역", "90px"]],
  품목: [["code", "코드", "90px", 1], ["name", "품목명", "minmax(120px,1.4fr)"], ["spec", "규격", "100px"], ["unit", "단위", "70px"]],
};
const NM_TS_NEW = { 거래처: "거래처등록.html?new=1", 품목: "품목리스트.html?new=1" };
function NmSearchPop({ q0, onPick, onClose }) {
  const [q, setQ] = React.useState(q0 || "");
  const [aq, setAq] = React.useState(q0 || "");   /* 목록에 반영된 검색어 — Enter 로 반영 */
  const sets = React.useMemo(() => nmTsSets(aq), [aq]);
  const [kind, setKind] = React.useState(() => { const s0 = nmTsSets(q0); return s0.거래처.length || !s0.품목.length ? "거래처" : "품목"; });
  const [act, setAct] = React.useState(0);
  const rowsAll = sets[kind] || [];
  const pg = useNmPage(rowsAll, aq + "|" + kind); const rows = pg.paged;
  React.useEffect(() => { setAct(0); }, [pg.page]);
  React.useEffect(() => { setAct(0); }, [aq, kind]);
  const inRef = React.useRef(null); React.useEffect(() => { inRef.current && inRef.current.focus(); }, []);
  const listRef = React.useRef(null);
  React.useEffect(() => { const el = listRef.current && listRef.current.children[act]; el && el.scrollIntoView({ block: "nearest" }); }, [act]);
  const addNew = () => { onClose(); window.dispatchEvent(new CustomEvent("nm:popup", { detail: { href: NM_TS_NEW[kind] + (q.trim() ? "&name=" + encodeURIComponent(q.trim()) : ""), title: kind + " 신규" } })); };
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
  const cols = NM_TS_COLS[kind], tpl = cols.map(c => c[2]).join(" ");
  return (
    <div className="dbp-root" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dbp" role="dialog" aria-modal="true" aria-label={kind + " 검색"}>
        <header className="dbp-head">
          <div className="dbp-tabs" role="tablist">{["거래처", "품목"].map(k => <button key={k} type="button" role="tab" aria-selected={kind === k} className={kind === k ? "is-on" : ""} onClick={() => { setKind(k); inRef.current && inRef.current.focus(); }}>{k} 검색<em>{sets[k].length}</em></button>)}</div>
          <button type="button" className="dbp-x" aria-label="닫기" onClick={onClose}>{nmTsIc("M4 4l8 8M12 4l-8 8", 18, 1.6)}</button>
        </header>
        <label className="dbp-q">{nmTsIc(NM_TS_SEARCH, 18)}<input ref={inRef} value={q} onChange={(e) => { setQ(e.target.value); if (!e.target.value) setAq(""); }} onKeyDown={key} /></label>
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

function NmTopBar({ q, setQ, onPick, sticky }) {
  const [pop, setPop] = React.useState(null);
  const ref = React.useRef(null);
  /* 입력 중에는 그대로, 엔터를 눌러야 위젯에 반영 */
  const [txt, setTxt] = React.useState(q || "");
  if (!setQ) setQ = () => {};
  React.useEffect(() => { setTxt(q || ""); }, [q]);
  React.useEffect(() => {
    const fn = (e) => {
      const a = document.activeElement, typing = a && /input|textarea|select/i.test(a.tagName);
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ref.current && ref.current.focus(); return; }
      if (e.key === "/" && !typing) { e.preventDefault(); ref.current && ref.current.focus(); }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);
  return (
    <header className={"db-top nm-top" + (sticky ? " topbar" : "")}>
      {window.AccountMenu ? <window.AccountMenu className="db-user" /> : null}
      <div className="db-grow" />
      <label className="db-search">
        {nmTsIc(NM_TS_SEARCH, 15)}
        <span className="db-sr">통합 검색</span>
        <input ref={ref} value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const v = String(e.target.value).trim(); if (v) setPop({ q: v }); else setQ(""); } else if (e.key === "Escape") { setTxt(q); } }} enterKeyHint="search" placeholder="거래처 · 품목 검색" autoComplete="off" spellCheck={false} />
        {q || txt ? <button type="button" className="db-clear" onClick={() => { setTxt(""); setQ(""); }} aria-label="검색어 지우기">✕</button> : <kbd>Ctrl K</kbd>}
      </label>
      {pop ? <NmSearchPop q0={pop.q} onClose={() => setPop(null)} onPick={(r, kind) => { setPop(null); if (onPick) { onPick(r, kind); return; } setTxt(r.name); setQ(r.name); }} /> : null}
    </header>
  );
}
window.NmTopBar = NmTopBar; window.NmSearchPop = NmSearchPop;
(function injectNmTopCss() {
  if (document.getElementById("nm-top-css")) return;
  const s = document.createElement("style"); s.id = "nm-top-css";
  s.textContent = `
.db-top{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; padding:16px 24px; }
.db-search{ position:relative; flex:1 1 260px; max-width:560px; display:flex; align-items:center; gap:10px; background:#EEEEEE; border-radius:10px; padding:0 12px 0 16px; height:42px; color:#555; }
.db-search input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; color:#111; outline:none; }
.db-search input::placeholder{ color:#6B6B6B; }
.db-search kbd{ font:500 11px Inter,sans-serif; color:#555; border:1px solid #CFCFCF; border-radius:5px; padding:2px 6px; }
.db-clear{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; color:#555; cursor:pointer; }
.db-clear:hover{ background:#E2E2E2; }
.db-user{ appearance:none; height:42px; display:inline-flex; align-items:center; gap:8px; padding:0 10px 0 5px; border:0; border-radius:10px; background:transparent; color:#111; cursor:pointer; font-size:13px; }
.db-user:hover{ background:#EEEEEE; }
.db-top .ac-menu{ left:0; right:auto; }
.db-user .user-av{ width:32px; height:32px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; font-size:13px; font-weight:600; }
.db-user .user-name{ display:flex; flex-direction:column; align-items:flex-start; line-height:1.25; font-weight:600; }
.db-user .ac-co{ font-size:11px; font-weight:400; color:#6B6B6B; }
.db-user .ac-co.is-role{ display:none; }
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
.db-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
.topbar.nm-top{ padding:16px 24px; border-bottom:0; gap:12px; flex-wrap:nowrap; backdrop-filter:none !important; -webkit-backdrop-filter:none !important; }
.nm-top .db-search{ margin-left:auto; }
@media (max-width:760px){
  .dbp-root{ padding:0; place-items:end stretch; }
  .dbp{ width:100%; max-height:88vh; border-radius:18px 18px 0 0; }
  .dbp-row{ padding:0 14px; gap:8px; }
  .dbp-row > span:nth-child(n+4){ display:none; }
  .dbp-row{ grid-template-columns:80px 1fr 80px !important; }
  .dbp-foot > span{ display:none; }
  .db-top, .topbar.nm-top{ padding:12px 16px; gap:8px; flex-wrap:nowrap; }
  .nm-top .db-user .user-name{ display:none; }
  .nm-top .db-user{ flex:none; }
  .nm-top .db-search{ flex:1 1 0; min-width:0; max-width:none; padding:0 10px 0 12px; }
  .nm-top .db-grow{ display:none; }
}
@media (max-width:760px), (hover:none){ .db-search kbd{ display:none; } }
`;
  document.head.appendChild(s);
})();

/* ══ 검색 팝업 = 매출 입력 창과 같은 독립 창 (전 화면 공통)
   ⛶ : 누른 채 끌면 창 이동 · 클릭하면 지금 위치·크기 고정(저장, 켜짐 표시) — 다시 누르면 해제
   ⋯ : 화면 설정 — 켜면 머리글 칸을 눌러 칸 숨김/표시, [설정 완료]로 저장
   ✕ : 닫기. 제목줄 끌어 이동, 오른쪽 아래 모서리 끌어 크기 조절(고정 상태면 저장)
   대상: .pick-box(거래처·항목 검색) · .nmsp(품목 검색) · .dbp(통합 검색). 저장: nonamed.popwin.v1 {창제목: {lock, x, y, w, h, hide:[칸번호]}} ══ */
(function nmPopWin() {
  if (window.__nmPopWin) return; window.__nmPopWin = true;
  const SK = "nonamed.popwin.v1";
  const readAll = () => { try { return JSON.parse(localStorage.getItem(SK)) || {}; } catch (e) { return {}; } };
  const read = (k) => readAll()[k] || {};
  const write = (k, v) => { try { const a = readAll(); if (v && Object.keys(v).length) a[k] = v; else delete a[k]; localStorage.setItem(SK, JSON.stringify(a)); } catch (e) {} };
  const PANELS = [[".pick-box", ".pick-head", ".modal-close", ".pick-thead", ".pick-trow"], [".nmsp", ".nmsp-head", ".nmsp-x", ".nmsp-hd", ".nmsp-row"], [".dbp", ".dbp-head", ".dbp-x", ".dbp-hd", ".dbp-row"]];
  const NMSP_TPL = "100px minmax(120px,1.4fr) 110px 70px";
  const isPhone = () => window.matchMedia && window.matchMedia("(max-width:760px)").matches;
  const keyOf = (head) => { const h = head.querySelector("h3, h2, [role=tablist]"); return ((h && h.textContent) || "검색").replace(/\d+/g, "").trim().slice(0, 40); };
  const splitTpl = (t) => { const out = []; let d = 0, cur = ""; for (const ch of String(t || "")) { if (ch === "(") d++; if (ch === ")") d--; if (ch === " " && d === 0) { if (cur) out.push(cur); cur = ""; } else cur += ch; } if (cur) out.push(cur); return out; };
  function applyCols(box) {
    const P = box.__nmPW; if (!P) return;
    const hide = new Set((read(P.key).hide || []).map(Number)), cfg = box.classList.contains("is-cfg");
    box.querySelectorAll(P.rowSel).forEach(row => {
      if (row.dataset.nmTpl == null) row.dataset.nmTpl = row.style.gridTemplateColumns || (row.matches(".nmsp-row") && !isPhone() ? NMSP_TPL : "");
      const tracks = splitTpl(row.dataset.nmTpl);
      const kids = Array.from(row.children);
      kids.forEach((c, i) => { const h = hide.has(i); c.style.display = h && !cfg ? "none" : ""; c.classList.toggle("nm-colhid", h && cfg); });
      if (tracks.length === kids.length && tracks.length) row.style.gridTemplateColumns = (cfg ? tracks : tracks.filter((_, i) => !hide.has(i))).join(" ");
    });
  }
  function enhance(box, head, closeSel, headSel, rowSel) {
    if (box.__nmPW) return;
    const key = keyOf(head);
    box.__nmPW = { key, headSel, rowSel };
    box.classList.add("nm-pwin");
    const st = read(key);
    let pos = { x: 0, y: 0 };
    const place = () => { box.style.transform = (pos.x || pos.y) ? "translate(" + pos.x + "px," + pos.y + "px)" : ""; };
    if (st.lock && !isPhone()) { pos = { x: st.x || 0, y: st.y || 0 }; place(); if (st.w) box.style.width = st.w + "px"; if (st.h) box.style.height = st.h + "px"; box.style.maxWidth = "calc(100vw - 24px)"; box.style.maxHeight = "calc(100vh - 24px)"; }
    const tools = document.createElement("div"); tools.className = "nm-ptools";
    const bWin = document.createElement("button"); bWin.type = "button"; bWin.className = "win-tool" + (st.lock ? " is-on" : ""); bWin.textContent = "⛶";
    bWin.title = "드래그로 창 이동 / 모서리로 크기 조절 · 클릭하면 현재 위치·크기 고정(저장)";
    const bCfg = document.createElement("button"); bCfg.type = "button"; bCfg.className = "nm-pcfg"; bCfg.title = "화면 설정";
    const dots = '<span class="nm-pdots"><i></i><i></i><i></i></span><span class="nm-sr">화면 설정</span>';
    bCfg.innerHTML = dots;
    tools.appendChild(bWin); tools.appendChild(bCfg);
    const x = head.querySelector(closeSel);
    if (x && x.parentNode === head) head.insertBefore(tools, x); else head.appendChild(tools);
    const saveWin = () => { const r = box.getBoundingClientRect(); write(key, { ...read(key), lock: true, x: pos.x, y: pos.y, w: Math.round(r.width), h: Math.round(r.height) }); };
    const isLocked = () => bWin.classList.contains("is-on");
    const dragMove = (e, onClickNoMove) => {
      const sx = e.clientX, sy = e.clientY, o = { ...pos }; let moved = false;
      const mv = (ev) => { if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 4) moved = true; pos = { x: o.x + ev.clientX - sx, y: o.y + ev.clientY - sy }; place(); };
      const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); if (!moved && onClickNoMove) onClickNoMove(); else if (moved && isLocked()) saveWin(); };
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
    };
    bWin.addEventListener("pointerdown", (e) => { if (e.button > 0 || isPhone()) return; e.preventDefault(); e.stopPropagation(); dragMove(e, () => {
      if (isLocked()) { bWin.classList.remove("is-on"); const c = read(key); write(key, c.hide ? { hide: c.hide } : null); }
      else { bWin.classList.add("is-on"); saveWin(); }
    }); });
    head.addEventListener("pointerdown", (e) => { if (e.button > 0 || isPhone() || e.target.closest("button, input, select, a")) return; dragMove(e); });
    /* 화면 설정: 머리글 칸을 눌러 숨김/표시 */
    const setCfg = (on) => { box.classList.toggle("is-cfg", on); bCfg.classList.toggle("is-on", on); bCfg.innerHTML = on ? "설정 완료" : dots; applyCols(box); };
    bCfg.addEventListener("click", (e) => { e.stopPropagation(); setCfg(!box.classList.contains("is-cfg")); });
    box.addEventListener("click", (e) => {
      if (!box.classList.contains("is-cfg")) return;
      const hd = e.target.closest(headSel); if (!hd || !box.contains(hd)) return;
      const cell = Array.from(hd.children).find(c => c.contains(e.target)); if (!cell) return;
      e.preventDefault(); e.stopPropagation();
      const i = Array.from(hd.children).indexOf(cell), cur = read(key), h = new Set(cur.hide || []);
      if (h.has(i)) h.delete(i); else if (hd.children.length - h.size > 1) h.add(i);
      write(key, { ...cur, hide: Array.from(h).sort((a, b) => a - b) }); applyCols(box);
    }, true);
    /* 크기 조절 손잡이 */
    const grip = document.createElement("span"); grip.className = "nm-pgrip"; grip.title = "끌어서 크기 조절"; box.appendChild(grip);
    grip.addEventListener("pointerdown", (e) => {
      e.preventDefault(); e.stopPropagation();
      const r = box.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
      box.style.maxWidth = "calc(100vw - 24px)"; box.style.maxHeight = "calc(100vh - 24px)";
      const mv = (ev) => { box.style.width = Math.max(360, r.width + ev.clientX - sx) + "px"; box.style.height = Math.max(240, r.height + ev.clientY - sy) + "px"; };
      const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); if (isLocked()) saveWin(); };
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
    });
    applyCols(box);
  }
  const scan = () => PANELS.forEach(([b, h, x, hd, row]) => document.querySelectorAll(b).forEach(box => {
    if (box.__nmPW) { applyCols(box); return; }
    const head = box.querySelector(":scope > " + h); if (head) enhance(box, head, x, hd, row);
  }));
  const start = () => { scan(); new MutationObserver(scan).observe(document.body, { childList: true, subtree: true }); };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  const s = document.createElement("style"); s.id = "nm-popwin-css";
  s.textContent = `
.nm-pwin{ position:relative; }
.nm-pwin > .pick-head, .nm-pwin > .nmsp-head, .nm-pwin > .dbp-head{ cursor:move; user-select:none; gap:8px; }
.nm-pwin > .pick-head h3, .nm-pwin > .nmsp-head h3{ margin-right:auto; }
.nm-pwin > .dbp-head .dbp-tabs{ margin-right:auto; }
.nm-ptools{ display:flex; align-items:center; gap:6px; cursor:default; }
.nm-ptools .win-tool{ appearance:none; cursor:pointer; border:1px solid var(--line,#E2E2E2); background:var(--card,#fff); color:var(--ink-2,#444); width:30px; height:30px; border-radius:8px; display:grid; place-items:center; font-size:14px; line-height:1; padding:0; }
.nm-ptools .win-tool:hover{ background:var(--card-2,#F5F5F5); color:var(--ink,#111); }
.nm-ptools .win-tool.is-on{ background:var(--accent,#111); color:#fff; border-color:transparent; }
.nm-pcfg{ appearance:none; cursor:pointer; height:30px; padding:0 10px; border:1px solid var(--line,#E2E2E2); border-radius:999px; background:var(--card,#fff); color:var(--ink-2,#444); display:inline-flex; align-items:center; font:500 12.5px Inter,"Noto Sans KR",sans-serif; white-space:nowrap; }
.nm-pcfg:hover{ background:var(--card-2,#F5F5F5); }
.nm-pcfg.is-on{ background:var(--accent,#111); color:#fff; border-color:transparent; }
.nm-pdots{ display:inline-flex; gap:3px; } .nm-pdots i{ width:4px; height:4px; border-radius:50%; background:currentColor; }
.nm-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
.nm-pwin.is-cfg .pick-thead > *, .nm-pwin.is-cfg .nmsp-hd > *, .nm-pwin.is-cfg .dbp-hd > *{ cursor:pointer; border-radius:6px; outline:1px dashed var(--line,#CFCFCF); outline-offset:-2px; }
.nm-pwin.is-cfg .nm-colhid{ opacity:.35; text-decoration:line-through; }
.nm-pgrip{ position:absolute; right:3px; bottom:3px; width:16px; height:16px; cursor:nwse-resize; z-index:3; touch-action:none;
  background:linear-gradient(135deg,transparent 0 45%,#A6A6A6 45% 52%,transparent 52% 64%,#A6A6A6 64% 71%,transparent 71%); opacity:.7; }
.nm-pgrip:hover{ opacity:1; }
.dbp.nm-pwin .dbp-list{ flex:1; }
@media (max-width:760px){ .nm-pgrip, .nm-ptools .win-tool{ display:none; } .nm-pwin > .pick-head, .nm-pwin > .nmsp-head, .nm-pwin > .dbp-head{ cursor:default; } }
`;
  document.head.appendChild(s);
})();

/* ── 공통 페이지 이동: [«] 1 2 3 … [»] [ ] / N ── page(1부터), count(전체 페이지), onPage(n), pos "is-top"|"is-bot" */
function NmPager({ page, count, onPage, pos }) {
  const [jump, setJump] = React.useState("");
  if (!count || count <= 1) return null;
  const cur = Math.min(Math.max(1, page), count);
  const GRP = pos === "is-pick" ? 5 : 10, start = Math.floor((cur - 1) / GRP) * GRP + 1, end = Math.min(count, start + GRP - 1);
  const nums = []; for (let i = start; i <= end; i++) nums.push(i);
  const go = (n) => { const v = Math.min(count, Math.max(1, n)); onPage(v); if (pos === "is-bot") { try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} } };
  const submit = () => { const n = parseInt(jump, 10); if (n) go(n); setJump(""); };
  return (
    <div className={"nm-pager " + (pos || "")}>
      {start > 1 ? <button type="button" className="nmpg-arw" title="이전 페이지 묶음" onClick={() => go(start - 1)}>«</button> : null}
      {nums.map(n => <button key={n} type="button" className={"nmpg-num" + (n === cur ? " is-on" : "")} onClick={() => go(n)}>{n}</button>)}
      {end < count ? <button type="button" className="nmpg-arw" title="다음 페이지 묶음" onClick={() => go(end + 1)}>»</button> : null}
      <input className="nmpg-jump" inputMode="numeric" value={jump} onChange={(e) => setJump(e.target.value.replace(/\D/g, ""))}
        onKeyDown={(e) => { if (e.key === "Enter") submit(); }} onBlur={() => { if (jump) submit(); }} aria-label="페이지 이동" />
      <span className="nmpg-total">/ {count}</span>
    </div>
  );
}
window.NmPager = NmPager;
(function injectNmPagerCss(){
  if (document.getElementById("nmpg-css")) return;
  const s = document.createElement("style"); s.id = "nmpg-css";
  s.textContent = `
.nm-pager{ display:flex; align-items:center; justify-content:flex-end; gap:4px; font:500 13px Inter,"Noto Sans KR",sans-serif; }
.nm-pager.is-top{ padding:0 4px 8px; justify-content:flex-start; }
.nm-pager.is-bot{ padding:12px 4px 4px; justify-content:center; }
.nmpg-num, .nmpg-arw{ appearance:none; border:0; background:transparent; cursor:pointer; min-width:26px; height:26px; padding:0 6px; border-radius:13px; color:var(--ink-3, #888); font:inherit; font-variant-numeric:tabular-nums; }
.nmpg-num:hover, .nmpg-arw:hover{ color:var(--ink, #111); background:var(--bg-2, #f2f2f2); }
.nmpg-num.is-on{ background:var(--accent, #111); color:#fff; font-weight:700; }
.nmpg-jump{ width:44px; height:26px; margin-left:6px; border:1px solid var(--line, #ddd); border-radius:6px; background:var(--card, #fff); color:var(--ink, #111); text-align:center; font:inherit; }
.nmpg-jump:focus{ outline:0; border-color:var(--ink, #111); }
.nmpg-total{ color:var(--ink-3, #888); margin-left:2px; }
.nm-pager.is-pick{ padding:0; gap:2px; flex:none; }
.nm-pager.is-pick .nmpg-jump{ width:40px; }
.nm-pager.is-pick + *{ margin-left:12px; margin-right:auto; }
.pick-foot-cnt, .nmsp-foot > span, .dbp-foot > span{ white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }
`;
  document.head.appendChild(s);
})();

/* 목록 페이지 나누기(한 페이지 최대 NM_PAGE_SIZE줄). resetKey 가 바뀌면 1페이지로. */
const NM_PAGE_SIZE = 200;
function useNmPage(list, resetKey) {
  const [page, setPage] = React.useState(1);
  const len = (list || []).length;
  const count = Math.max(1, Math.ceil(len / NM_PAGE_SIZE));
  const cur = Math.min(page, count);
  React.useEffect(() => { setPage(1); }, [resetKey]);
  const offset = (cur - 1) * NM_PAGE_SIZE;
  const paged = len > NM_PAGE_SIZE ? list.slice(offset, offset + NM_PAGE_SIZE) : (list || []);
  return { page: cur, count, setPage, paged, offset };
}
window.useNmPage = useNmPage; window.NM_PAGE_SIZE = NM_PAGE_SIZE;

/* 확인창(.modal-confirm) 공통: Enter = 오른쪽 기본 버튼(닫기·삭제·저장 등). 맨 위 확인창 하나에만, 확인창 안 입력칸에서는 그대로 둠 */
(function nmConfirmEnter(){
  if (window.__nmConfirmEnter) return; window.__nmConfirmEnter = true;
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || e.repeat || e.isComposing || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
    var boxes = document.querySelectorAll(".modal-confirm"); if (!boxes.length) return;
    var box = boxes[boxes.length - 1];
    var t = e.target; if (t && box.contains(t) && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    var btns = box.querySelectorAll(".modal-foot .btn-primary:not(:disabled)"); var btn = btns[btns.length - 1];
    if (!btn) return;
    e.preventDefault(); e.stopImmediatePropagation(); btn.click();
  }, true);
})();

/* ── Esc = 화면 맨 위 팝업 하나만 닫기 — 팝업이 겹쳐 있을 때 아래 창까지 같이 닫히지 않게 (모든 화면 공통) ── */
(function nmEscTop(){
  if (window.__nmEscTop) return; window.__nmEscTop = true;
  var ROOTS = ".modal-root, .pick-root, .ac-root, .mc-root, .nmdlg-root, .wm-root, .me-root, .nmsp-root, .psm-root, .dbp-root, .wg-pop-ov, .imx-root, .cc-pick-root, .mn-modal-root";
  var CLOSE = ".modal-close, .mc-x, .wm-x, .wg-pop-x, .dbp-x, .nmsp-x, .nm-lt-x, .imx-x, .ac-x, .pick-x, [aria-label='닫기']";
  function shown(el) { if (!el.getClientRects().length) return false; var cs = getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden"; }
  function zOf(el) { var z = 0; for (var e = el; e && e !== document.body; e = e.parentElement) { var v = parseInt(getComputedStyle(e).zIndex, 10); if (!isNaN(v)) z = Math.max(z, v); } return z; }
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    var list = Array.prototype.filter.call(document.querySelectorAll(ROOTS), shown);
    if (list.length < 2) return;                       /* 팝업이 하나면 각 화면의 원래 Esc 그대로 */
    /* 위에 보이는 순서(높이 → 나중에 열린 것)로 정렬 */
    var ord = list.map(function (el, i) { return { el: el, z: zOf(el), i: i }; }).sort(function (x, y) { return y.z - x.z || y.i - x.i; });
    var top = ord[0].el;
    if (top.classList.contains("nmdlg-root")) return;   /* 확인창은 자체 처리 */
    var done = function (f) { e.preventDefault(); e.stopImmediatePropagation(); f(); };
    if (typeof top.__nmEsc === "function") return done(top.__nmEsc);   /* 창 안에 단계가 있는 팝업은 자기 순서대로 닫음 */
    var btn = Array.prototype.find.call(top.querySelectorAll(CLOSE), function (b) { return shown(b) && !b.disabled && b.closest(ROOTS) === top; });
    if (btn) return done(function () { btn.click(); });
    /* 맨 위 작은 창에 닫기 버튼이 없으면, 그 창을 연 팝업(단계 처리 가능)에게 맡김 */
    for (var k = 1; k < ord.length; k++) { if (typeof ord[k].el.__nmEsc === "function") return done(ord[k].el.__nmEsc); }
  }, true);
})();

/* ── 빈 검색칸 더블클릭 = 옆 돋보기(검색 팝업) — 모든 화면 공통 (이미 더블클릭을 처리하는 칸은 그대로) ── */
(function nmDblSearch(){
  if (window.__nmDblSearch) return; window.__nmDblSearch = true;
  var SEL = ".srch-btn, .el-codesearch, .mc-sbox-mag, .cc-lookup-btn";
  document.addEventListener("dblclick", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "INPUT" || t.readOnly || t.disabled) return;
    if (/^(checkbox|radio|button|submit|file|color|range)$/i.test(t.type || "")) return;
    if (String(t.value || "").trim()) return;
    var pk = Object.keys(t).find(function (k) { return k.indexOf("__reactProps$") === 0; });
    if (pk && t[pk] && t[pk].onDoubleClick) return;
    for (var el = t.parentElement, d = 0; el && d < 3; el = el.parentElement, d++) {
      if (el.querySelectorAll("input").length > 1) return;
      var b = el.querySelector(SEL);
      if (b) { if (!b.disabled) b.click(); return; }
    }
  });
})();

/* ── 화면 디자인 팝업(브라우저 confirm/alert 대신) — 모든 화면 공통 ──
   nmAsk({ title, message, confirmLabel, cancelLabel, danger }) → Promise<boolean>
   nmPrompt({ title, message, value, placeholder }) → Promise<string|null>
   nmAlert(message, { title, label }) → Promise<void>      Enter = 확인, Esc = 취소 */
(function nmDialogs(){
  if (window.nmAsk) return;
  var css = ".nmdlg-root{position:fixed;inset:0;z-index:2000;background:rgba(20,20,20,.34);display:flex;align-items:center;justify-content:center;padding:20px;animation:nmdlgIn .12s ease-out}"
    + ".nmdlg{width:min(440px,100%);background:var(--card,#fff);color:var(--ink,#111);border-radius:16px;box-shadow:0 30px 80px -20px rgba(0,0,0,.45);overflow:hidden;font-family:Inter,'Noto Sans KR',sans-serif}"
    + ".nmdlg-b{padding:22px 24px 18px}.nmdlg-t{margin:0 0 8px;font-size:16px;font-weight:700;letter-spacing:-.01em}.nmdlg-m{margin:0;font-size:13.5px;line-height:1.6;color:var(--ink-2,#555);white-space:pre-line;word-break:keep-all}"
    + ".nmdlg-f{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;background:var(--bg-2,#f6f6f4);border-top:1px solid var(--line,#e7e5e0)}"
    + ".nmdlg-f button{appearance:none;cursor:pointer;height:38px;min-width:72px;padding:0 16px;border-radius:10px;font:600 13px Inter,'Noto Sans KR',sans-serif}"
    + ".nmdlg-no{border:1px solid var(--line,#ddd);background:var(--card,#fff);color:var(--ink,#111)}.nmdlg-no:hover{border-color:var(--ink-3,#999)}"
    + ".nmdlg-ok{border:0;background:var(--accent,#111);color:#fff}.nmdlg-ok.is-danger{background:#c43c3c}.nmdlg-ok:hover{filter:brightness(1.08)}"
    + ".nmdlg-in{display:block;width:100%;box-sizing:border-box;margin-top:12px;height:40px;border:1px solid var(--line,#ddd);border-radius:10px;padding:0 12px;font:500 14px Inter,'Noto Sans KR',sans-serif;background:var(--card,#fff);color:var(--ink,#111)}.nmdlg-in:focus{outline:0;border-color:var(--ink,#111)}"
    + "@keyframes nmdlgIn{from{opacity:0}to{opacity:1}}";
  var ensureCss = function () { if (document.getElementById("nmdlg-css")) return; var s = document.createElement("style"); s.id = "nmdlg-css"; s.textContent = css; document.head.appendChild(s); };
  var open = function (o, two) {
    return new Promise(function (resolve) {
      ensureCss();
      var root = document.createElement("div"); root.className = "nmdlg-root";
      var box = document.createElement("div"); box.className = "nmdlg"; box.setAttribute("role", "alertdialog"); box.setAttribute("aria-modal", "true");
      var b = document.createElement("div"); b.className = "nmdlg-b";
      var t = document.createElement("h3"); t.className = "nmdlg-t"; t.textContent = o.title || (two ? "확인" : "알림");
      var m = document.createElement("p"); m.className = "nmdlg-m"; m.textContent = o.message || "";
      b.appendChild(t); b.appendChild(m);
      var inp = null;
      if (o.input) { inp = document.createElement("input"); inp.className = "nmdlg-in"; inp.value = o.value == null ? "" : String(o.value); inp.placeholder = o.placeholder || ""; b.appendChild(inp); }
      var f = document.createElement("div"); f.className = "nmdlg-f";
      var no = null;
      if (two) { no = document.createElement("button"); no.type = "button"; no.className = "nmdlg-no"; no.textContent = o.cancelLabel || "취소"; f.appendChild(no); }
      var ok = document.createElement("button"); ok.type = "button"; ok.className = "nmdlg-ok" + (o.danger ? " is-danger" : ""); ok.textContent = o.confirmLabel || "확인"; f.appendChild(ok);
      box.appendChild(b); box.appendChild(f); root.appendChild(box); document.body.appendChild(root);
      var prev = document.activeElement;
      var done = function (v) { window.removeEventListener("keydown", key, true); root.remove(); try { prev && prev.focus && prev.focus(); } catch (e) {} resolve(inp ? (v ? inp.value : null) : v); };
      var key = function (e) {
        if (!document.body.contains(root)) return;
        var all = document.querySelectorAll(".nmdlg-root"); if (all[all.length - 1] !== root) return;
        if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); done(false); }
        else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); e.stopImmediatePropagation(); done(true); }
      };
      window.addEventListener("keydown", key, true);
      ok.onclick = function () { done(true); };
      if (no) no.onclick = function () { done(false); };
      root.addEventListener("mousedown", function (e) { if (e.target === root) done(false); });
      setTimeout(function () { if (inp) { inp.focus(); inp.select(); } else ok.focus(); }, 0);
    });
  };
  window.nmAsk = function (o) { return open(typeof o === "string" ? { message: o } : (o || {}), true); };
  window.nmPrompt = function (o) { return open(Object.assign({ input: true }, typeof o === "string" ? { message: o } : (o || {})), true); };
  window.nmAlert = function (msg, o) { return open(Object.assign({ message: msg }, o || {}), false).then(function () {}); };
})();
