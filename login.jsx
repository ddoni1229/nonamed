// login.jsx — nonamed 메출관리 프로그램 로그인

const { useState, useEffect, useRef, useMemo } = React;

/* 비밀번호: 한글 자판 상태로 쳐도 영문 자판 키로 바꿔서 처리 (예: ㅁㄴㅇㄹ1234 → asdf1234) */
const NM_CHO = "r R s e E f a q Q t T d w W c z x v g".split(" ");
const NM_JUNG = "k o i O j p u P h hk ho hl y n nj np nl b m ml l".split(" ");
const NM_JONG = ["", ..."r R rt s sw sg e f fr fa fq ft fx fv fg a q qt t T d w c z x v g".split(" ")];
const NM_JAMO = "ㄱㄲㄳㄴㄵㄶㄷㄸㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅃㅄㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const NM_JAMO_KEY = "r R rt s sw sg e E f fr fa fq ft fx fv fg a q Q qt t T d w W c z x v g k o i O j p u P h hk ho hl y n nj np nl b m ml l".split(" ");
const nmHasHan = (s) => /[\u3131-\u318E\uAC00-\uD7A3]/.test(s || "");
function nmHanToEng(str) {
  let out = "";
  for (const ch of String(str || "")) {
    const c = ch.charCodeAt(0);
    if (c >= 0xAC00 && c <= 0xD7A3) {
      const i = c - 0xAC00;
      out += NM_CHO[Math.floor(i / 588)] + NM_JUNG[Math.floor((i % 588) / 28)] + NM_JONG[i % 28];
    } else {
      const j = NM_JAMO.indexOf(ch);
      out += j >= 0 ? NM_JAMO_KEY[j] : ch;
    }
  }
  return out;
}
const NM_HAN_HINT = "한글 자판으로 입력돼도 영문 키 기준으로 처리됩니다.";

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": ["#D97757", "#1F1A14", "#FBF8F2"],
  "layout": "circle",
  "showOrbit": true,
  "size": 560,
  "tagline": "오늘의 매출을 가장 단순하게."
}/*EDITMODE-END*/;

/* ───── circular login card ───── */

function Orbit({ size, accent }) {
  // feathered halo of slightly-distorted, layered ellipses around the card
  const VB = size + 420;
  const c  = VB / 2;
  const r0 = size / 2;

  // each ring: offset from card edge, squash ratio (ry/rx), rotation, stroke
  // jittered angles + aspect ratios so layers overlap organically
  const layers = [
    { off:  6, sq:.965, rot:  -7, w:1.4, op:.55 },
    { off: 14, sq:.985, rot:  12, w:1.1, op:.42 },
    { off: 22, sq:.952, rot: -22, w:1.0, op:.34 },
    { off: 32, sq:.974, rot:  31, w:0.9, op:.27 },
    { off: 44, sq:.940, rot:  -5, w:0.9, op:.22 },
    { off: 58, sq:.962, rot:  44, w:0.9, op:.18 },
    { off: 72, sq:.928, rot: -38, w:0.8, op:.15 },
    { off: 88, sq:.956, rot:  18, w:0.8, op:.12 },
    { off:106, sq:.940, rot: -55, w:0.8, op:.10 },
    { off:126, sq:.918, rot:  62, w:0.7, op:.085 },
    { off:148, sq:.946, rot: -14, w:0.7, op:.07 },
    { off:172, sq:.910, rot:  35, w:0.7, op:.055 },
    { off:198, sq:.934, rot: -48, w:0.7, op:.04 },
  ];

  // dashed filament ellipses interleaved between solid layers
  const feathers = [
    { off: 26,  sq:.948, rot:  24, dash:"1 7",  w:.9, op:.34 },
    { off: 38,  sq:.972, rot: -16, dash:"1 11", w:.8, op:.28 },
    { off: 52,  sq:.930, rot:  41, dash:"1 14", w:.7, op:.22 },
    { off: 68,  sq:.958, rot: -29, dash:"1 18", w:.7, op:.18 },
    { off: 84,  sq:.922, rot:  53, dash:"1 22", w:.7, op:.14 },
    { off:100,  sq:.946, rot: -42, dash:"1 26", w:.6, op:.11 },
    { off:120,  sq:.910, rot:  19, dash:"1 30", w:.6, op:.085 },
    { off:142,  sq:.938, rot: -58, dash:"1 34", w:.6, op:.065 },
  ];

  const ellipse = (key, off, sq, rot, props) => {
    const rx = r0 + off;
    const ry = (r0 + off) * sq;
    return (
      <ellipse key={key} cx={c} cy={c} rx={rx} ry={ry}
               transform={`rotate(${rot} ${c} ${c})`}
               fill="none" stroke="var(--ink)" {...props} />
    );
  };

  return (
    <svg className="orbit" width={VB} height={VB}
         viewBox={`0 0 ${VB} ${VB}`} aria-hidden="true">
      <defs>
        <radialGradient id="og-core" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="rgba(31,26,20,0)" />
          <stop offset="100%" stopColor="rgba(31,26,20,.05)" />
        </radialGradient>
        <radialGradient id="og-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%"  stopColor={accent} stopOpacity="0" />
          <stop offset="55%" stopColor={accent} stopOpacity=".03" />
          <stop offset="80%" stopColor={accent} stopOpacity=".08" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <filter id="og-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="og-blur-strong" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {/* outer warm wash */}
      <circle cx={c} cy={c} r={r0 + 200} fill="url(#og-warm)" />

      {/* diffuse halo just outside the card */}
      <ellipse cx={c} cy={c} rx={r0 + 18} ry={(r0 + 18) * .96}
               transform={`rotate(8 ${c} ${c})`}
               fill="none" stroke="rgba(31,26,20,.10)" strokeWidth="42"
               filter="url(#og-blur-strong)" opacity=".55" />

      {/* solid ellipse layers — each individually tilted & squashed */}
      <g className="orbit-solid">
        {layers.map((L,i) => ellipse("s"+i, L.off, L.sq, L.rot,
          { strokeWidth: L.w, opacity: L.op,
            filter: L.blur ? "url(#og-blur)" : undefined }))}
      </g>

      {/* dashed filament ellipses, split into counter-rotating groups */}
      <g className="orbit-feather-a">
        {feathers.filter((_,i)=>i%2===0).map((F,i) => ellipse("fa"+i, F.off, F.sq, F.rot,
          { strokeWidth: F.w, strokeDasharray: F.dash, strokeLinecap: "round", opacity: F.op }))}
      </g>
      <g className="orbit-feather-b">
        {feathers.filter((_,i)=>i%2===1).map((F,i) => ellipse("fb"+i, F.off, F.sq, F.rot,
          { strokeWidth: F.w, strokeDasharray: F.dash, strokeLinecap: "round", opacity: F.op }))}
      </g>

      {/* warm accent traces — tilted ellipses */}
      <g className="orbit-accent">
        <ellipse cx={c} cy={c} rx={r0 + 40} ry={(r0 + 40) * .94}
                 transform={`rotate(-12 ${c} ${c})`}
                 fill="none" stroke={accent} strokeWidth=".9"
                 strokeDasharray="2 22" opacity=".55" />
        <ellipse cx={c} cy={c} rx={r0 + 110} ry={(r0 + 110) * .92}
                 transform={`rotate(28 ${c} ${c})`}
                 fill="none" stroke={accent} strokeWidth=".8"
                 strokeDasharray="1 32" opacity=".42" />
        <ellipse cx={c} cy={c} rx={r0 + 170} ry={(r0 + 170) * .9}
                 transform={`rotate(-46 ${c} ${c})`}
                 fill="none" stroke={accent} strokeWidth=".7"
                 strokeDasharray="1 40" opacity=".3" />
      </g>

      {/* faint core wash overlapping card */}
      <circle cx={c} cy={c} r={r0 - 8} fill="url(#og-core)" />
    </svg>
  );
}

function Stat({ k, v, sub }) {
  return (
    <div className="stat">
      <div className="stat-k">{k}</div>
      <div className="stat-v">{v}</div>
      {sub ? <div className="stat-sub">{sub}</div> : null}
    </div>
  );
}

/* ─── 계정 헬퍼 (목업 — localStorage) ─── */
const LG_USERS = "nonamed.users.v1", LG_SESSION = "nonamed.session.v1", LG_FAIL = "nonamed.loginFail.v1", LG_SAVED_ID = "nonamed.savedId.v1";
const LG_SAVED_CO = "nonamed.savedCo.v1", LG_ATTEND = "nonamed.attendance.v1";
/* 고객 지원 (로그인 화면 오른쪽) — 화면 보기 단계: 접수 내용은 이 브라우저에만 남는다. 실제 접수 창구는 배포 단계에서 연결 */
const LG_HELP = [
  { key: "short",  label: "바로가기 만들기", sub: "바탕화면·홈 화면에서 바로 여세요.", icon: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" },
  { key: "call",   label: "전화 상담 요청", sub: "남겨 주신 번호로 상담원이 전화드립니다.", icon: "M6.5 3.5l3 .8.8 3.7-1.8 1c.7 2.2 2.4 3.9 4.6 4.6l1-1.8 3.7.8.8 3c-7.2 1-13.1-4.9-12.1-12.1z" },
];
function HelpModal({ kind, onClose, email }) {
  const h = LG_HELP.find(x => x.key === kind) || LG_HELP[0];
  /* 로그인한 사람이면 이름·번호를 미리 채움 (세션: 이름 ceo, 휴대폰 phone, 회사명 company) */
  const me = (() => { try { return JSON.parse(localStorage.getItem(LG_SESSION)) || {}; } catch (x) { return {}; } })();
  const meName = [me.ceo, me.company].filter(Boolean).join(" / ");
  const mePhone = me.phone ? sgPhone(me.phone) : "";
  const [f, setF] = useState({ name: meName, contact: kind === "mail" || kind === "issue" ? (email || me.email || "") : mePhone, body: "" });
  const [err, setErr] = useState(""); const [done, setDone] = useState(false);
  const set = (k) => (e) => setF(p => ({ ...p, [k]: e.target.value }));
  const send = (e) => {
    e && e.preventDefault(); setErr("");
    if (!f.name.trim()) return setErr("이름(또는 회사명)을 입력해 주세요.");
    if (!f.contact.trim()) return setErr(kind === "mail" ? "답변받을 이메일을 입력해 주세요." : "연락받을 번호를 입력해 주세요.");
    if (kind !== "call" && !f.body.trim()) return setErr("내용을 입력해 주세요.");
    try { const k = "nonamed.support.v1"; const list = JSON.parse(localStorage.getItem(k)) || []; list.push({ kind, ...f, at: new Date().toISOString() }); localStorage.setItem(k, JSON.stringify(list)); } catch (x) {}
    setDone(true);
  };
  if (kind === "short") return (
    <LgModal title="바로가기 만들기" sub="nonamed를 프로그램처럼 바로 열 수 있어요." onClose={onClose} foot={<button type="button" className="lg-btn is-pri" onClick={onClose}>확인</button>}>
      <ol className="lg-steps-list">
        <li><b>크롬·엣지 (PC)</b> 주소창 오른쪽 <b>⋮ 메뉴 › 저장 및 공유 › 바로가기 만들기</b> → 「창으로 열기」 체크</li>
        <li><b>즐겨찾기</b> <kbd>Ctrl</kbd> + <kbd>D</kbd></li>
        <li><b>휴대폰</b> 브라우저 메뉴 › <b>홈 화면에 추가</b></li>
      </ol>
    </LgModal>
  );
  return (
    <LgModal title={h.label} sub={done ? "접수되었습니다." : h.sub} onClose={onClose}
      foot={done ? <button type="button" className="lg-btn is-pri" onClick={onClose}>확인</button>
        : <><button type="button" className="lg-btn" onClick={onClose}>취소</button><button type="button" className="lg-btn is-pri" onClick={send}>{kind === "call" ? "상담 요청" : kind === "remote" ? "원격 지원 요청" : "보내기"}</button></>}>
      {done ? (
        <div className="lg-msg is-info">{kind === "remote" ? "상담원이 연락드려 접속 방법을 안내해 드립니다." : kind === "mail" ? "입력하신 이메일로 답변을 보내 드립니다." : "확인 후 연락드리겠습니다."}</div>
      ) : (
        <form className="lg-form" onSubmit={send}>
          <LgField label="이름 / 회사명"><input className="lg-inp" autoFocus value={f.name} onChange={set("name")} /></LgField>
          <LgField label={kind === "mail" ? "답변받을 이메일" : "연락받을 번호"}><input className="lg-inp is-mono" value={f.contact} onChange={set("contact")} inputMode={kind === "mail" ? "email" : "tel"} type={kind === "mail" ? "email" : "tel"} /></LgField>
          <LgField label={kind === "call" ? "상담 내용 (선택)" : "내용"}><textarea className="lg-inp lg-ta" rows={4} value={f.body} onChange={set("body")} /></LgField>
          <button type="submit" hidden />
        </form>
      )}
      {err ? <div className="lg-msg is-err">{err}</div> : null}
    </LgModal>
  );
}
const LG_MAX_FAIL = 5, LG_LOCK_MIN = 10;
const lgDigits = (v) => String(v || "").replace(/\D/g, "");
function lgUsers() { try { return JSON.parse(localStorage.getItem(LG_USERS)) || []; } catch (e) { return []; } }
function lgSaveUsers(list) { try { localStorage.setItem(LG_USERS, JSON.stringify(list)); } catch (e) {} }
function lgFails() { try { return JSON.parse(localStorage.getItem(LG_FAIL)) || {}; } catch (e) { return {}; } }
function lgSetFails(m) { try { localStorage.setItem(LG_FAIL, JSON.stringify(m)); } catch (e) {} }
function lgMask(id) { const s = String(id); if (s.length <= 2) return s[0] + "*"; if (s.length <= 4) return s.slice(0, 2) + "*".repeat(s.length - 2); return s.slice(0, 3) + "*".repeat(s.length - 5) + s.slice(-2); }

function LgModal({ title, sub, onClose, children, foot }) {
  useEffect(() => { const fn = (e) => { if (e.key === "Escape") { e.preventDefault(); onClose(); } }; window.addEventListener("keydown", fn); return () => window.removeEventListener("keydown", fn); }, [onClose]);
  return (
    <div className="lg-root" role="dialog" aria-modal="true">
      <div className="lg-scrim" onClick={onClose} />
      <div className="lg-modal">
        <header className="lg-head">
          <div><h2 className="lg-title">{title}</h2>{sub ? <div className="lg-sub">{sub}</div> : null}</div>
          <button type="button" className="lg-x" onClick={onClose} aria-label="닫기"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></button>
        </header>
        <div className="lg-body">{children}</div>
        {foot ? <footer className="lg-foot">{foot}</footer> : null}
      </div>
    </div>
  );
}
function LgField({ label, children }) { return <label className="lg-fld"><span className="lg-fld-k">{label}</span>{children}</label>; }

/* 소셜 로그인 (목업) — 실제 OAuth 연동은 배포 단계(BaaS). 처음이면 자동 가입 후 로그인 */
const LG_SOCIAL = [
  { key: "kakao",  label: "카카오", mark: "K", bg: "#FEE500", fg: "#191600" },
  { key: "naver",  label: "네이버", mark: "N", bg: "#03C75A", fg: "#fff" },
  { key: "google", label: "구글",   mark: "G", bg: "#fff",    fg: "#1F1A14", line: true },
];
function SocialRow({ onPick, label = "간편 로그인" }) {
  return (
    <div className="lg-social">
      <div className="lg-social-k"><span />{label}<span /></div>
      <div className="lg-social-row">
        {LG_SOCIAL.map(s => <button key={s.key} type="button" className={`lg-soc ${s.line ? "is-line" : ""}`} style={{ background: s.bg, color: s.fg }} onClick={() => onPick(s)} title={`${s.label}로 계속하기`} aria-label={`${s.label}로 계속하기`}>{s.mark}</button>)}
      </div>
    </div>
  );
}
function SocialModal({ provider, keep, onClose }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const go = (e) => {
    e && e.preventDefault(); setErr("");
    if (!name.trim()) return setErr("이름을 입력해 주세요.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("이메일 형식을 확인해 주세요.");
    if (!agree) return setErr("서비스 이용약관에 동의해 주세요.");
    setBusy(true);
    const users = lgUsers(); const em = email.trim().toLowerCase();
    let u = users.find(x => x.provider === provider.key && String(x.email || "").toLowerCase() === em);
    if (!u) { u = { id: provider.key + "_" + em.split("@")[0], provider: provider.key, ceo: name.trim(), email: em, company: "", biz: "", phone: "", at: new Date().toISOString() }; lgSaveUsers([...users, u]); }
    try {
      localStorage.setItem(LG_SESSION, JSON.stringify({ id: u.id, provider: provider.key, company: u.company || "", ceo: u.ceo, at: Date.now(), keep, exp: keep ? Date.now() + 30 * 864e5 : null, needsProfile: !u.company }));
      if (!keep) sessionStorage.setItem("nonamed.sessionAlive.v1", "1");
    } catch (e) {}
    setTimeout(() => { window.location.href = "dashboard.html"; }, 500);
  };
  return (
    <LgModal title={`${provider.label}로 계속하기`} sub="처음이면 자동으로 가입됩니다. 회사 정보는 로그인 후 입력할 수 있어요." onClose={onClose}
      foot={<><button type="button" className="lg-btn" onClick={onClose}>취소</button><button type="button" className="lg-btn is-pri" onClick={go} disabled={busy}>{busy ? "연결 중…" : "동의하고 계속"}</button></>}>
      <div className="lg-soc-badge"><span className={`lg-soc is-sm ${provider.line ? "is-line" : ""}`} style={{ background: provider.bg, color: provider.fg }}>{provider.mark}</span><span>{provider.label} 계정 정보 <em>(목업 — 실제 연동 시 자동으로 채워집니다)</em></span></div>
      <form className="lg-form" onSubmit={go}>
        <LgField label="이름"><input className="lg-inp" autoFocus value={name} onChange={(e) => setName(e.target.value)} /></LgField>
        <LgField label="이메일"><input className="lg-inp" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></LgField>
        <button type="button" className={`check ${agree ? "on" : ""}`} onClick={() => setAgree(a => !a)} aria-pressed={agree} style={{ alignSelf: "flex-start" }}>
          <span className="check-box">{agree ? <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5.2l2 2L8 3" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg> : null}</span>
          <span>서비스 이용약관·개인정보 처리방침 동의 (필수)</span>
        </button>
        <button type="submit" hidden />
      </form>
      {err ? <div className="lg-msg is-err">{err}</div> : null}
    </LgModal>
  );
}

/* 아이디 찾기 — 사업자번호 + 이메일 */
function FindIdModal({ onClose, onUseId }) {
  const [biz, setBiz] = useState(""); const [email, setEmail] = useState("");
  const [res, setRes] = useState(null); const [err, setErr] = useState("");
  const fmtBiz = (v) => { const d = lgDigits(v).slice(0, 10); return d.length > 5 ? d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d; };
  const find = (e) => {
    e && e.preventDefault(); setErr("");
    if (lgDigits(biz).length !== 10) return setErr("사업자등록번호 10자리를 입력해 주세요.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("이메일 형식을 확인해 주세요.");
    const hit = lgUsers().filter(u => lgDigits(u.biz) === lgDigits(biz) && String(u.email || "").toLowerCase() === email.trim().toLowerCase());
    setRes(hit);
  };
  return (
    <LgModal title="아이디 찾기" sub="가입 시 등록한 사업자등록번호와 이메일을 입력하세요." onClose={onClose}
      foot={res && res.length ? <><button type="button" className="lg-btn" onClick={onClose}>닫기</button><button type="button" className="lg-btn is-pri" onClick={() => onUseId(res[0].id)}>이 아이디로 로그인</button></>
        : <><button type="button" className="lg-btn" onClick={onClose}>취소</button><button type="button" className="lg-btn is-pri" onClick={find}>찾기</button></>}>
      <form onSubmit={find} className="lg-form">
        <LgField label="사업자등록번호"><input className="lg-inp is-mono" autoFocus value={biz} onChange={(e) => { setBiz(fmtBiz(e.target.value)); setRes(null); }} inputMode="numeric" /></LgField>
        <LgField label="이메일"><input className="lg-inp" value={email} onChange={(e) => { setEmail(e.target.value); setRes(null); }} type="email" /></LgField>
        <button type="submit" hidden />
      </form>
      {err ? <div className="lg-msg is-err">{err}</div> : null}
      {res ? (res.length ? (
        <div className="lg-result">
          <div className="lg-result-k">가입된 아이디</div>
          {res.map(u => <div key={u.id} className="lg-result-row"><b className="is-mono">{lgMask(u.id)}</b><span>{u.company}{u.at ? " · " + String(u.at).slice(0, 10) + " 가입" : ""}</span></div>)}
        </div>
      ) : <div className="lg-msg is-err">일치하는 계정이 없습니다. 입력한 정보를 다시 확인해 주세요.</div>) : null}
    </LgModal>
  );
}

/* 비밀번호 재설정 — 가입 이메일로 재설정 링크 발송 (Supabase) */
function ResetPwModal({ initialId, onClose }) {
  const [email, setEmail] = useState(/@/.test(initialId || "") ? initialId : "");
  const [sent, setSent] = useState(false); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const send = async (e) => {
    e && e.preventDefault(); setErr("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("가입한 이메일을 입력해 주세요.");
    if (!window.nmAuth || !window.nmAuth.on) return setErr("서버 설정이 없어 재설정 메일을 보낼 수 없습니다.");
    setBusy(true);
    try { await window.nmAuth.resetPw(email); setSent(true); } catch (x) { setErr(window.nmAuth.errMsg(x)); } finally { setBusy(false); }
  };
  return (
    <LgModal title="비밀번호 재설정" sub={sent ? "메일함을 확인해 주세요." : "가입한 이메일로 재설정 링크를 보내 드립니다."} onClose={onClose}
      foot={sent ? <button type="button" className="lg-btn is-pri" onClick={onClose}>확인</button>
        : <><button type="button" className="lg-btn" onClick={onClose}>취소</button><button type="button" className="lg-btn is-pri" onClick={send} disabled={busy}>{busy ? "보내는 중…" : "재설정 메일 받기"}</button></>}>
      {sent ? (
        <div className="lg-msg is-info"><b>{email.trim()}</b> 로 메일을 보냈습니다. 메일의 링크를 누르면 이 화면에서 새 비밀번호를 정할 수 있습니다. 메일이 안 보이면 스팸함도 확인해 주세요.</div>
      ) : (
        <form className="lg-form" onSubmit={send}>
          <LgField label="이메일"><input className="lg-inp" type="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></LgField>
          <button type="submit" hidden />
        </form>
      )}
      {err ? <div className="lg-msg is-err">{err}</div> : null}
    </LgModal>
  );
}

/* 재설정 메일 링크로 들어왔을 때 — 새 비밀번호 저장 */
function NewPwModal({ onClose, onDone }) {
  const [pw1, setPw1] = useState(""); const [pw2, setPw2] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const save = async (e) => {
    e && e.preventDefault(); setErr("");
    const p1 = nmHanToEng(pw1), p2 = nmHanToEng(pw2);
    if (p1.length < 8 || !/[A-Za-z]/.test(p1) || !/\d/.test(p1)) return setErr("영문·숫자를 포함해 8자 이상 입력해 주세요.");
    if (p1 !== p2) return setErr("비밀번호가 서로 다릅니다.");
    setBusy(true);
    try { await window.nmAuth.updatePw(p1); onDone(); } catch (x) { setErr(window.nmAuth.errMsg(x) + " 재설정 메일을 다시 받아 주세요."); } finally { setBusy(false); }
  };
  return (
    <LgModal title="새 비밀번호 설정" sub="새로 사용할 비밀번호를 입력하세요." onClose={onClose}
      foot={<><button type="button" className="lg-btn" onClick={onClose}>취소</button><button type="button" className="lg-btn is-pri" onClick={save} disabled={busy}>{busy ? "저장 중…" : "변경"}</button></>}>
      <form className="lg-form" onSubmit={save}>
        <LgField label="새 비밀번호"><input className="lg-inp" type="password" autoFocus value={pw1} onChange={(e) => setPw1(e.target.value)} autoComplete="new-password" /></LgField>
        <LgField label="비밀번호 확인"><input className="lg-inp" type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" /></LgField>
        <div className="lg-msg">영문·숫자 포함 8자 이상</div>
        <button type="submit" hidden />
      </form>
      {err ? <div className="lg-msg is-err">{err}</div> : null}
    </LgModal>
  );
}

/* 분할 레이아웃 좌측 브랜드 패널 — window.__LOGIN_VARIANT: "a"(잉크) | "b"(종이) | "c"(테라코타) */
const LG_VARIANT = window.__LOGIN_VARIANT || null;
const LG_FEATURES = [["매입·매출", "전표 입력부터 거래명세서 인쇄까지"], ["재고", "입·출고가 전표에서 자동으로 반영"], ["입출금", "미수금·미지급을 한 화면에서"]];
function LgMark({ className }) {
  const ref = useRef(null);
  useEffect(() => { const src = document.querySelector(".brandbar-mark"); if (src && ref.current) ref.current.innerHTML = src.innerHTML; }, []);
  return <svg ref={ref} className={className} viewBox="0 0 40 40" aria-hidden="true" />;
}
function ArtPanel({ v }) {
  const now = new Date();
  const date = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
  return (
    <aside className={`lart lart-${v}`}>
      <div className="lart-top"><LgMark className="lart-mark" /><b>nonamed</b></div>
      {v === "c" ? (
        <div className="lart-mid">
          <h1 className="lart-h">오늘 장부,<br />여기서 시작합니다.</h1>
          <p className="lart-p">작은 사업장을 위한 판매·재고 관리</p>
        </div>
      ) : (
        <div className="lart-mid">
          <h1 className="lart-h">장부는 가볍게,<br />거래는 정확하게.</h1>
          <ul className="lart-list">{LG_FEATURES.map(([k, d]) => <li key={k}><b>{k}</b><span>{d}</span></li>)}</ul>
        </div>
      )}
      {v === "b" ? <LgMark className="lart-bigmark" /> : null}
      {v === "c" ? <div className="lart-word">nonamed</div> : null}
      <div className="lart-foot"><span>{date}</span><span>v4.2.1</span></div>
    </aside>
  );
}

/* ─── 회원가입 카드 (로그인 화면 안에서 카드만 바꿔 보여줌) ───
   ① 이메일·비밀번호·이름·휴대폰 → ② 인증 메일 발송 → (메일 링크) → 로그인
   회사 정보는 첫 로그인 때 회사 선택 창에서 받는다. 초대 링크(?invite=)면 첫 로그인 때 자동 합류. */
const sgPhone = (v) => { const d = (v || "").replace(/\D/g, "").slice(0, 11); if (d.length < 4) return d; if (d.length < 8) return d.slice(0, 3) + "-" + d.slice(3); return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7); };
const sgCode = (v) => { const r = (v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8); return r.length > 4 ? r.slice(0, 4) + "-" + r.slice(4) : r; };
const SG_EYE = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" stroke="currentColor" strokeWidth="1.4"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.4"/></svg>;
const SG_EYE_OFF = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12s3.5-6.5 9-6.5c1.8 0 3.3.6 4.6 1.4M21 12s-3.5 6.5-9 6.5c-1.8 0-3.3-.6-4.6-1.4M4 4l16 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>;
function SignupCard({ onLogin, initialEmail, onPrivacy, onVerified }) {
  const invite = sgCode(new URLSearchParams(location.search).get("invite") || "");
  const [f, setF] = useState({ email: initialEmail || "", pw: "", pw2: "", name: "", phone: "", agree: false });
  const [errs, setErrs] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [resend, setResend] = useState("");
  const [cool, setCool] = useState(0); /* 메일 다시 보내기 대기 시간(초) */
  useEffect(() => { if (cool <= 0) return; const t = setTimeout(() => setCool(c => c - 1), 1000); return () => clearTimeout(t); }, [cool]);
  const [serverErr, setServerErr] = useState("");
  const firstRef = useRef(null);
  const preview = !!(window.nmAuth && window.nmAuth.preview);
  const set = (k) => (v) => { setF(p => ({ ...p, [k]: v })); setErrs(e => { const n = { ...e }; delete n[k]; if (k === "pw") delete n.pw2; return n; }); };
  useEffect(() => { setTimeout(() => firstRef.current?.focus(), 60); }, []);
  const validate = () => {
    const n = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) n.email = "이메일을 입력해 주세요.";
    const p1 = nmHanToEng(f.pw);
    if (p1.length < 8 || !/[A-Za-z]/.test(p1) || !/\d/.test(p1)) n.pw = "영문·숫자를 포함해 8자 이상 입력해 주세요.";
    if (!f.pw2) n.pw2 = "비밀번호를 한 번 더 입력해 주세요.";
    else if (nmHanToEng(f.pw2) !== p1) n.pw2 = "비밀번호가 일치하지 않습니다.";
    if (!f.name.trim()) n.name = "이름을 입력해 주세요.";
    if (f.phone.replace(/\D/g, "").length < 10) n.phone = "휴대폰 번호를 확인해 주세요.";
    if (!f.agree) n.agree = "이용약관과 개인정보처리방침에 동의해 주세요.";
    return n;
  };
  const submit = async (e) => {
    e.preventDefault(); setServerErr("");
    const n = validate(); setErrs(n); if (Object.keys(n).length) return;
    if (!window.nmAuth || !window.nmAuth.on) { setServerErr("서버 설정(supabase-config.js)이 비어 있습니다."); return; }
    setSubmitting(true);
    try {
      const r = await window.nmAuth.signUp({ email: f.email, pw: nmHanToEng(f.pw), name: f.name.trim(), phone: f.phone, invite });
      setSubmitting(false);
      if (r.needConfirm) { setSent(true); setCool(60); } else window.location.href = "dashboard.html";
    } catch (x) {
      setSubmitting(false);
      const m = window.nmAuth.errMsg(x);
      if (/이메일/.test(m)) setErrs({ email: m }); else setServerErr(m);
    }
  };
  const doResend = async () => { if (cool > 0) return; setResend("busy"); try { await window.nmAuth.resend(f.email); setResend("done"); setCool(60); } catch (x) { setResend(""); setServerErr(window.nmAuth.errMsg(x)); } };
  /* 다른 탭(메일 링크)에서 인증이 끝나면 이 화면도 바로 다음 단계로 */
  useEffect(() => {
    if (!sent || !window.nmAuth || !window.nmAuth.adopt || !onVerified) return;
    let done = false;
    const check = () => { if (done) return; window.nmAuth.adopt().then(s => { if (s && s.id && !done) { done = true; onVerified(s); } }).catch(() => {}); };
    const onStore = (e) => { if (!e.key || /sb\.auth/.test(e.key)) check(); };
    const onVis = () => { if (document.visibilityState === "visible") check(); };
    window.addEventListener("storage", onStore); window.addEventListener("focus", check); document.addEventListener("visibilitychange", onVis);
    const t = setInterval(check, 4000);
    return () => { done = true; clearInterval(t); window.removeEventListener("storage", onStore); window.removeEventListener("focus", check); document.removeEventListener("visibilitychange", onVis); };
  }, [sent]);
  const fakeClick = () => { window.nmAuth.verify && window.nmAuth.verify(f.email); window.location.href = "login.html?verified=1&email=" + encodeURIComponent(f.email.trim()); };
  const pwState = f.pw2 ? (nmHanToEng(f.pw2) === nmHanToEng(f.pw) ? "ok" : "no") : "";
  const fld = (k, label, input) => <label className="mn-fld">{label}{input}{errs[k] ? <span className="mn-hint is-err" role="alert">{errs[k]}</span> : null}</label>;

  if (sent) return (
    <div className="mn-card mn-sent mn-swap" role="status">
      <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="6" y="11" width="36" height="26" rx="4" stroke="#111111" strokeWidth="1.5"/><path d="M8 14l16 12 16-12" stroke="#111111" strokeWidth="1.5" strokeLinejoin="round"/></svg>
      <h1 className="mn-h">인증 메일을 보냈어요</h1>
      <p className="mn-p"><b>{f.email.trim()}</b> 로 보낸 메일에서<br /><b>「이메일 인증하기」</b> 링크를 눌러 주세요.<br />인증이 끝나면 이 화면이 자동으로 다음 단계로 넘어가요.</p>
      <ol className="mn-steps" aria-label="다음 순서">
        <li className="is-done"><i>1</i>가입 정보 입력</li>
        <li className="is-on"><i>2</i>메일 링크 클릭</li>
        <li><i>3</i>로그인</li>
        <li><i>4</i>회사 연결</li>
      </ol>
      {preview ? <button type="button" className="mn-btn" onClick={fakeClick}>메일 링크 누른 것처럼 진행</button> : null}
      <nav className="mn-links" aria-label="메일 도움">
        <button type="button" className="mn-linkbtn" onClick={doResend} disabled={resend === "busy" || cool > 0}>{resend === "busy" ? "보내는 중…" : cool > 0 ? (resend === "done" ? "다시 보냈어요 · " : "메일 다시 보내기 · ") + cool + "초 후 가능" : "메일 다시 보내기"}</button>
        <span className="mn-sep" aria-hidden="true" />
        <button type="button" className="mn-linkbtn" onClick={() => { setSent(false); setResend(""); setCool(0); }}>이메일 다시 입력</button>
        <span className="mn-sep" aria-hidden="true" />
        <button type="button" className="mn-linkbtn is-strong" onClick={() => onLogin(f.email.trim())}>로그인</button>
      </nav>
      {serverErr ? <div className="mn-hint is-err" role="alert">{serverErr}</div> : null}
      <div className="mn-hint">메일이 안 보이면 스팸함도 확인해 주세요.</div>
    </div>
  );

  return (
    <form className="mn-card mn-swap" onSubmit={submit} noValidate>
      <h1 className="mn-h">회원가입</h1>
      {invite ? <div className="mn-note">초대코드 <b>{invite}</b> 로 가입합니다. 첫 로그인 때 그 회사 장부에 자동으로 합류해요.</div> : null}
      <div className="mn-fields">
        {fld("email", "이메일", <input ref={firstRef} className={"mn-in" + (errs.email ? " is-err" : "")} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" spellCheck={false} value={f.email} onChange={(e) => set("email")(e.target.value)} />)}
        {fld("pw", "비밀번호", <span className="mn-pw"><input className={"mn-in" + (errs.pw ? " is-err" : "")} type={showPw ? "text" : "password"} autoComplete="new-password" placeholder="영문·숫자 8자 이상" value={f.pw} onChange={(e) => set("pw")(e.target.value)} /><button type="button" className="mn-eye" onClick={() => setShowPw(s => !s)} aria-label={showPw ? "비밀번호 숨기기" : "비밀번호 표시"}>{showPw ? SG_EYE_OFF : SG_EYE}</button></span>)}
        {fld("pw2", "비밀번호 확인", <span className="mn-pw"><input className={"mn-in" + (errs.pw2 || pwState === "no" ? " is-err" : pwState === "ok" ? " is-ok" : "")} type={showPw ? "text" : "password"} autoComplete="new-password" placeholder="비밀번호를 한 번 더 입력" value={f.pw2} onChange={(e) => set("pw2")(e.target.value)} aria-describedby="pw2-state" /></span>)}
        {!errs.pw2 && pwState ? <span id="pw2-state" className={"mn-hint " + (pwState === "ok" ? "is-ok" : "is-err")} role="status" style={{ marginTop: -8 }}>{pwState === "ok" ? "비밀번호가 일치합니다." : "비밀번호가 일치하지 않습니다."}</span> : null}
        {nmHasHan(f.pw + f.pw2) ? <span className="mn-hint" style={{ marginTop: -8 }}>{NM_HAN_HINT}</span> : null}
        {fld("name", "이름", <input className={"mn-in" + (errs.name ? " is-err" : "")} type="text" autoComplete="name" value={f.name} onChange={(e) => set("name")(e.target.value)} />)}
        {fld("phone", "휴대폰", <input className={"mn-in" + (errs.phone ? " is-err" : "")} type="tel" inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" value={f.phone} onChange={(e) => set("phone")(sgPhone(e.target.value))} />)}
      </div>
      <div className="mn-agree">
        <label className="mn-chk"><input type="checkbox" checked={f.agree} onChange={() => set("agree")(!f.agree)} /><span>이용약관 및 <a href="#privacy" onClick={(e) => { e.preventDefault(); e.stopPropagation(); onPrivacy && onPrivacy(); }}>개인정보처리방침</a>에 동의합니다</span></label>
        {errs.agree ? <span className="mn-hint is-err" role="alert">{errs.agree}</span> : null}
      </div>
      {serverErr ? <div className="mn-hint is-err" role="alert">{serverErr}</div> : null}
      <button type="submit" className="mn-btn" disabled={submitting}>{submitting ? "처리 중…" : "가입하고 인증 메일 받기"}</button>
      <nav className="mn-links" aria-label="계정">
        <span className="mn-muted">이미 계정이 있으신가요?</span>
        <button type="button" className="mn-linkbtn is-strong" onClick={() => onLogin(f.email.trim())}>로그인</button>
      </nav>
    </form>
  );
}

/* ─── 개인정보처리방침 팝업 (로그인·회원가입 화면 위에 띄움) ─── */
/* 첫 로그인 — 회사 코드 입력(합류) 또는 새 회사 만들기. 회사가 연결돼야 대시보드로 들어간다 */
const cgBiz = (v) => { const d = (v || "").replace(/\D/g, "").slice(0, 10); if (d.length < 4) return d; if (d.length < 6) return d.slice(0, 3) + "-" + d.slice(3); return d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5); };
const CG_TYPES = ["도매", "소매", "도소매", "서비스", "제조", "건설", "음식점", "정보통신", "운수", "부동산"];
/* 업종 고르기 카드 — 업태·종목 예시. 분류는 한국표준산업분류(KSIC) 대분류 기호 */
const CG_KINDS = [
  { key: "mfg",   mark: "제조.",   title: "제조",       type: "제조업",          item: "",                 ex: "식료품·기계·전자부품",     ksic: "C 제조업",                 art: "c-ink" },
  { key: "mold",  mark: "금형.",   title: "부품 · 금형", type: "제조업",          item: "금형, 기계부품 가공", ex: "금형·사출·정밀가공",       ksic: "C 제조업",                 art: "c-orange" },
  { key: "food",  mark: "식품.",   title: "식품",       type: "제조업, 도소매업", item: "식료품",             ex: "식품 제조·식자재 유통",     ksic: "C 제조업 · G 도매 및 소매업", art: "c-lime" },
  { key: "dist",  mark: "유통.",   title: "유통 (도소매)", type: "도매 및 소매업",   item: "",                 ex: "생활용품·전자부품·식자재",  ksic: "G 도매 및 소매업",          art: "c-blue" },
  { key: "svc",   mark: "서비스.", title: "서비스",     type: "서비스업",        item: "",                 ex: "컨설팅·디자인·수리·교육",   ksic: "M 전문·과학 및 기술 서비스업 · S 기타 개인 서비스업", art: "c-yellow" },
  { key: "food2", mark: "외식.",   title: "음식점",     type: "음식점업",        item: "",                 ex: "한식·카페·주점",          ksic: "I 숙박 및 음식점업",         art: "c-pink" },
  { key: "build", mark: "건설.",   title: "건설 · 공사", type: "건설업",          item: "",                 ex: "인테리어·전기·설비공사",    ksic: "F 건설업",                 art: "c-green" },
];
function CompanyCard({ who, onDone, onHelp }) {
  const [pick, setPick] = useState("join");
  const [step, setStep] = useState("kind"); /* 새 회사: kind(업종 고르기) → info(사업자 정보) */
  const [kind, setKind] = useState(null);
  const [code, setCode] = useState("");
  const me = (who && who.ceo) || "";
  const [co, setCo] = useState({ applicant: me, mobile: sgPhone((who && who.phone) || ""), name: "", ceo: me, biz: "", type: "", item: "", founded: "", addr: "", addr2: "" });
  const [errs, setErrs] = useState({});
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const inRef = useRef(null);
  useEffect(() => { setTimeout(() => inRef.current && inRef.current.focus(), 60); }, [pick]);
  const choose = (k) => { setPick(k); setErr(""); setErrs({}); if (k === "new") setStep(kind ? "info" : "kind"); };
  const pickKind = (g) => { setKind(g); setCo(c => ({ ...c, type: g ? g.type : c.type, item: g ? g.item : c.item })); setStep("info"); setErr(""); };
  const up = (k, fmt) => (e) => { const v = fmt ? fmt(e.target.value) : e.target.value; setCo(c => ({ ...c, [k]: v })); setErrs(x => { const n = { ...x }; delete n[k]; return n; }); setErr(""); };
  const submit = async (e) => {
    e && e.preventDefault(); if (busy) return; setErr("");
    if (pick === "join") {
      if (code.length !== 6) { setErr("회사 코드 6자리 숫자를 입력해 주세요."); return; }
    } else if (step === "kind") { setErr("업종을 골라 주세요. 해당이 없으면 [직접 입력]을 눌러 주세요."); return;
    } else {
      const n = {};
      if (!co.name.trim()) n.name = "회사명(상호)을 입력해 주세요.";
      if (!co.ceo.trim()) n.ceo = "대표자 이름을 입력해 주세요.";
      if (co.biz && co.biz.replace(/\D/g, "").length !== 10) n.biz = "사업자등록번호 10자리를 확인해 주세요.";
      setErrs(n); if (Object.keys(n).length) { setErr(Object.values(n)[0]); return; }
    }
    setBusy(true);
    try {
      let r;
      if (pick === "join") { r = await window.nmAuth.joinCompany(code); if (!r || !r.companyId) throw new Error("일치하는 회사가 없습니다"); }
      else r = await window.nmAuth.createCompany({ ...co, kind: kind ? kind.key : "default", name: co.name.trim(), ceo: co.ceo.trim(), phone: co.mobile });
      onDone(r);
    } catch (x) { setErr(window.nmAuth.errMsg(x)); setBusy(false); }
  };
  /* 위: 검은 선택 카드 3장 */
  const tile = (k, no, title, desc, badgeK, badgeV, icon, onClick) => (
    <button type="button" role={k === "help" ? undefined : "radio"} aria-checked={k === "help" ? undefined : pick === k}
      className={"hb-tile" + (pick === k ? " is-on" : "")} onClick={onClick || (() => choose(k))}>
      <span className="hb-av" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d={icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
      <i className="hb-dot" aria-hidden="true" />
      <small>{no}</small>
      <b>{title}</b>
      <span className="hb-badge"><em>{badgeK}</em>{badgeV}</span>
    </button>
  );
  /* 아래: 흰 카드 (위쪽 미리보기 + 항목 줄) */
  const row = (k, label, input, req) => (
    <label className={"hb-row" + (errs[k] ? " is-err" : "")}>
      <span className="hb-k">{label}{req ? <em>*</em> : null}</span>
      {input}
    </label>
  );
  const inp = (k, props = {}) => { const { fmt, ...rest } = props; return <input className="hb-in" value={co[k]} onChange={up(k, fmt)} {...rest} />; };
  const panel = (no, title, tag, art, artCls, rows, wide, live) => (
    <article className={"hb-card" + (wide ? " is-wide" : "")}>
      <div className={"hb-art " + artCls} aria-hidden={live ? undefined : "true"}>{art}</div>
      <header className="hb-ch"><span className="hb-av is-sm">{no}</span><b>{title}</b>{tag ? <sup>{tag}</sup> : null}</header>
      {rows}
    </article>
  );
  return (
    <form className="hb mn-swap" onSubmit={submit} noValidate>
      <button type="button" className="mn-back hb-back" onClick={() => window.nmAuth.signOut()} aria-label="이전 — 로그인 화면으로">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>이전
      </button>
      <p className="hb-eyebrow">회사 연결</p>
      <h1 className="hb-h">{me ? me + "님, 처음 오셨네요." : "처음 오셨네요."}<br />장부는 회사 단위로 관리돼요.</h1>

      <div className="hb-meta">
        <span><b>{(who && who.email) || ""}</b>{who && who.email ? " 로 로그인됨" : ""}</span>
        <span>시작 방법을 선택하세요</span>
      </div>

      <div className="hb-tiles" role="radiogroup" aria-label="시작 방법">
        {tile("join", "01", "회사 코드 입력", "관리자에게 받은 코드로 합류", "CODE", "6", "M8 7h8M8 12h8M8 17h5M5 3h14v18H5z")}
        {tile("new", "02", "새 회사 만들기", "내가 관리자가 돼요", "ROLE", "관리자", "M12 5v14M5 12h14")}
        {tile("help", "03", "전화 상담 요청", "가입·연결이 어려우면", "CALL", "상담", "M6.5 3.5l3 .8.8 3.7-1.8 1c.7 2.2 2.4 3.9 4.6 4.6l1-1.8 3.7.8.8 3c-7.2 1-13.1-4.9-12.1-12.1z", () => onHelp && onHelp())}
      </div>

      {pick === "join" ? (
        <div className="hb-grid" key="join">
          {panel("1", "회사 코드", "필수", <input className="hb-big hb-bigin is-mono" value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 6)); setErr(""); }} inputMode="numeric" maxLength={6} placeholder="000000" aria-label="회사 코드 (크게 입력)" autoComplete="off" />, "is-ink",
            <>{row("code", "코드", <input ref={inRef} className="hb-in is-mono" inputMode="numeric" autoComplete="off" maxLength={6} placeholder="6자리 숫자" value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 6)); setErr(""); }} />, true)}
              </>, true, true)}
        </div>
      ) : (
        step === "kind" ? (
        <div className="hb-step" key="kind">
          <div className="hb-steph"><b>1 / 2 · 업종 고르기</b></div>
          <div className="hb-grid">
            {CG_KINDS.map((g, i) => (
              <button type="button" key={g.key} className={"hb-card hb-pick" + (kind && kind.key === g.key ? " is-on" : "")} onClick={() => pickKind(g)}>
                <span className={"hb-art " + g.art} aria-hidden="true"><span className="hb-big">{g.mark}</span></span>
                <span className="hb-ch"><span className="hb-av is-sm">{String(i + 1).padStart(2, "0")}</span><b>{g.title}</b></span>
              </button>
            ))}
            <button type="button" className={"hb-card hb-pick" + (step === "kind" && kind === null && co.type ? " is-on" : "")} onClick={() => pickKind(null)}>
              <span className="hb-art c-blank" aria-hidden="true"><span className="hb-big">직접.</span></span>
              <span className="hb-ch"><span className="hb-av is-sm">{String(CG_KINDS.length + 1).padStart(2, "0")}</span><b>직접 입력</b></span>
            </button>
          </div>
        </div>
        ) : (
        <div className="hb-step" key="info">
          <div className="hb-steph"><b>2 / 2 · 사업자 정보</b><button type="button" className="hb-link" onClick={() => setStep("kind")}>← 업종 다시 고르기</button></div>
          <div className="hb-grid">
          {panel("1", "회사", "필수", <input className="hb-big hb-bigin" value={co.name} onChange={up("name")} placeholder="회사명" aria-label="회사명 (크게 입력)" autoComplete="off" />, "is-ink",
            <>{row("name", "회사명", inp("name", { ref: inRef, autoComplete: "organization", placeholder: "상호" }), true)}
              {row("ceo", "대표자", inp("ceo", { placeholder: "대표자 이름" }), true)}</>, false, true)}
          {panel("2", "사업자", "선택", <input className="hb-big hb-bigin is-mono is-sm" value={co.biz} onChange={up("biz", cgBiz)} inputMode="numeric" placeholder="000-00-00000" aria-label="사업자등록번호 (크게 입력)" autoComplete="off" />, "is-paper",
            <>{row("biz", "등록번호", inp("biz", { inputMode: "numeric", placeholder: "000-00-00000", fmt: cgBiz }))}
              {row("founded", "설립일자", inp("founded", { type: "date", max: new Date().toISOString().slice(0, 10) }))}</>, false, true)}
          {panel("3", "업태 / 종목", kind ? kind.title : "직접 입력", <input className="hb-big hb-bigin is-sm" value={co.type} onChange={up("type")} list="cg-types" placeholder={kind ? kind.mark : "업태"} aria-label="업태 (크게 입력)" autoComplete="off" />, kind ? kind.art : "is-line",
            <>{row("type", "업태", inp("type", { list: "cg-types", placeholder: "예: 제조업" }))}
              {row("item", "종목", inp("item", { placeholder: kind ? "예: " + kind.ex.split("·")[0] : "예: 금형" }))}</>, false, true)}
          {panel("4", "주소", "선택", <input className="hb-big hb-bigin is-sm" value={co.addr} onChange={up("addr")} placeholder="주소" aria-label="도로명 주소 (크게 입력)" autoComplete="off" />, "is-stripe",
            <>{row("addr", "도로명", inp("addr", { autoComplete: "street-address", placeholder: "도로명 주소" }))}
              {row("addr2", "상세", inp("addr2", { placeholder: "상세 주소" }))}</>, false, true)}
          </div>
          <datalist id="cg-types">{CG_TYPES.map(t => <option key={t} value={t} />)}</datalist>
        </div>
        )
      )}

      <div className="hb-bar">
        <span className={"hb-note" + (err ? " is-err" : "")} role={err ? "alert" : undefined}>
          {err || (pick === "join" ? "합류하면 「일반」 권한으로 시작해요." : step === "kind" ? "업종은 나중에 [회사 정보]에서 바꿀 수 있어요." : "신청자 " + (me || "-") + (who && who.email ? " · " + who.email : "") + " · 선택 항목은 나중에 채워도 돼요.")}
        </span>
        {pick === "new" && step === "kind" ? null : <button type="submit" className="hb-go" disabled={busy}>{busy ? "처리 중…" : pick === "join" ? "합류하고 시작" : "회사 만들고 시작"}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></button>}
      </div>
    </form>
  );
}

function PrivacyCard({ onBack }) {
  const PH = ({ children }) => <span className="mn-ph">{children}</span>;
  const toc = ["수집하는 개인정보 항목", "수집·이용 목적", "보유 및 이용 기간", "제3자 제공", "처리 위탁 및 국외 이전", "정보주체의 권리와 행사 방법", "파기 절차 및 방법", "안전성 확보 조치", "자동 수집 장치의 설치·운영 및 거부", "개인정보 보호책임자", "권익침해 구제 방법", "방침의 변경"];
  const top = useRef(null);
  useEffect(() => { top.current && top.current.focus(); }, []);
  useEffect(() => { const fn = (e) => { if (e.key === "Escape") { e.preventDefault(); onBack(); } }; window.addEventListener("keydown", fn); return () => window.removeEventListener("keydown", fn); }, [onBack]);
  useEffect(() => { const o = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = o; }; }, []);
  return (
    <div className="mn-modal-root">
      <div className="mn-scrim" onClick={onBack} />
      <article className="mn-modal mn-doc" role="dialog" aria-modal="true" aria-labelledby="pv-title">
      <div className="mn-doc-head">
        <h1 id="pv-title" className="mn-h" tabIndex={-1} ref={top}>개인정보처리방침</h1>
        <button type="button" className="mn-x" onClick={onBack} aria-label="닫기"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></button>
      </div>
      <div className="mn-doc-body">
      <p className="mn-p"><PH>[운영사명]</PH>(이하 “회사”)는 nonamed 서비스(이하 “서비스”)를 이용하는 회원의 개인정보를 「개인정보 보호법」 등 관련 법령에 따라 보호하고, 이와 관련한 고충을 원활하게 처리하기 위하여 다음과 같이 개인정보처리방침을 수립·공개합니다.</p>
      <ol className="mn-toc">{toc.map((t, i) => <li key={i}><a href={"#pv" + (i + 1)} onClick={(e) => { e.preventDefault(); const el = document.getElementById("pv" + (i + 1)); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); }}>{t}</a></li>)}</ol>

      <h2 id="pv1">1. 수집하는 개인정보 항목</h2>
      <div className="mn-tbl"><table><thead><tr><th>구분</th><th>항목</th><th>수집 시점</th></tr></thead><tbody>
        <tr><td>필수</td><td>이메일, 비밀번호(암호화 저장), 이름, 휴대폰 번호</td><td>회원가입</td></tr>
        <tr><td>선택</td><td>회사명(상호), 대표자, 사업자등록번호, 대표 전화</td><td>회사 등록</td></tr>
        <tr><td>결제</td><td>카드사명, 카드번호 끝 4자리, 결제 일시·금액 (카드번호 전체는 결제대행사가 처리하며 회사는 보관하지 않음)</td><td>유료 결제</td></tr>
        <tr><td>상담</td><td>이름 또는 회사명, 연락처, 상담 내용</td><td>전화 상담 요청</td></tr>
        <tr><td>자동 수집</td><td>접속 일시, IP 주소, 브라우저·기기 정보, 서비스 이용 기록</td><td>서비스 이용 중</td></tr>
      </tbody></table></div>
      <p className="mn-hint">서비스 안에서 회원이 입력하는 거래처·품목·전표 등 업무 자료는 회원(회사)의 자료로서, 회사는 서비스 제공을 위해서만 보관·처리합니다.</p>

      <h2 id="pv2">2. 수집·이용 목적</h2>
      <ul>
        <li>회원 식별, 가입 의사 확인, 로그인 및 본인 확인(이메일 인증, 비밀번호 재설정)</li>
        <li>회사(사업장) 단위 장부 제공, 구성원 초대 및 권한 관리</li>
        <li>유료 서비스 결제, 정기결제 처리 및 요금 안내</li>
        <li>문의·상담 응대, 공지사항 및 서비스 변경 안내</li>
        <li>부정 이용 방지, 접속 장애 대응, 서비스 품질 개선을 위한 이용 통계</li>
      </ul>

      <h2 id="pv3">3. 보유 및 이용 기간</h2>
      <p>회사는 회원 탈퇴 시 또는 수집·이용 목적이 달성된 때 개인정보를 지체 없이 파기합니다. 다만 관계 법령에 따라 보존해야 하는 정보는 아래 기간 동안 보관합니다.</p>
      <div className="mn-tbl"><table><thead><tr><th>보존 항목</th><th>근거 법령</th><th>기간</th></tr></thead><tbody>
        <tr><td>계약 또는 청약철회 등에 관한 기록</td><td>전자상거래 등에서의 소비자보호에 관한 법률</td><td>5년</td></tr>
        <tr><td>대금결제 및 재화 등의 공급에 관한 기록</td><td>전자상거래 등에서의 소비자보호에 관한 법률</td><td>5년</td></tr>
        <tr><td>소비자의 불만 또는 분쟁처리에 관한 기록</td><td>전자상거래 등에서의 소비자보호에 관한 법률</td><td>3년</td></tr>
        <tr><td>서비스 접속 기록(로그인 기록)</td><td>통신비밀보호법</td><td>3개월</td></tr>
      </tbody></table></div>

      <h2 id="pv4">4. 제3자 제공</h2>
      <p>회사는 회원의 개인정보를 제1항의 목적 범위 안에서만 처리하며, 회원의 동의 없이 제3자에게 제공하지 않습니다. 다만 법령에 특별한 규정이 있거나 수사기관이 법령에 정해진 절차에 따라 요구하는 경우에는 예외로 합니다.</p>

      <h2 id="pv5">5. 처리 위탁 및 국외 이전</h2>
      <p>회사는 원활한 서비스 제공을 위해 다음과 같이 개인정보 처리 업무를 위탁하고 있습니다.</p>
      <div className="mn-tbl"><table><thead><tr><th>수탁자</th><th>위탁 업무</th><th>보관 위치</th></tr></thead><tbody>
        <tr><td>Supabase Inc.</td><td>회원 인증, 데이터베이스 저장 및 운영</td><td><PH>[보관 지역]</PH></td></tr>
        <tr><td>GitHub, Inc.</td><td>서비스 화면(웹페이지) 호스팅</td><td>미국 등</td></tr>
        <tr><td><PH>[결제대행사]</PH></td><td>결제 처리 및 정기결제</td><td>국내</td></tr>
      </tbody></table></div>
      <p>국외에 있는 수탁자에게 처리를 위탁하는 경우, 이전되는 항목은 제1항의 정보이며 정보통신망을 통해 서비스 이용 시점에 전송됩니다. 회원은 국외 이전을 거부할 수 있으나, 이 경우 서비스 이용이 제한될 수 있습니다.</p>

      <h2 id="pv6">6. 정보주체의 권리와 행사 방법</h2>
      <ul>
        <li>회원은 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요구할 수 있습니다.</li>
        <li>요청은 서비스 내 사용자 메뉴 또는 제10항의 개인정보 보호책임자에게 서면·이메일로 할 수 있으며, 회사는 지체 없이 조치합니다.</li>
        <li>대리인을 통해 요청하는 경우 위임장을 제출해야 합니다.</li>
        <li>법령에서 보존을 정한 정보는 삭제를 요구할 수 없습니다.</li>
      </ul>

      <h2 id="pv7">7. 파기 절차 및 방법</h2>
      <ul>
        <li>보유 기간이 지나거나 목적이 달성된 개인정보는 지체 없이 파기합니다.</li>
        <li>법령에 따라 보존하는 정보는 별도로 분리하여 보관하고, 보존 기간이 끝나면 파기합니다.</li>
        <li>전자 파일은 복구할 수 없는 방법으로 삭제하고, 종이 문서는 분쇄하거나 소각합니다.</li>
      </ul>

      <h2 id="pv8">8. 안전성 확보 조치</h2>
      <ul>
        <li>비밀번호는 복호화할 수 없는 방식으로 암호화하여 저장합니다.</li>
        <li>모든 통신 구간을 HTTPS로 암호화합니다.</li>
        <li>회사(사업장)별로 데이터 접근 권한을 분리하여, 같은 회사 구성원만 해당 자료를 조회할 수 있도록 제한합니다.</li>
        <li>개인정보에 접근하는 담당자를 최소화하고 접근 기록을 관리합니다.</li>
      </ul>

      <h2 id="pv9">9. 자동 수집 장치의 설치·운영 및 거부</h2>
      <p>회사는 로그인 상태 유지와 화면 설정(이메일 저장, 메뉴 순서 등)을 위해 브라우저 저장소(쿠키 및 로컬 저장소)를 사용합니다. 회원은 브라우저 설정에서 저장을 거부하거나 삭제할 수 있으며, 이 경우 로그인 유지 등 일부 기능을 이용하기 어려울 수 있습니다.</p>

      <h2 id="pv10">10. 개인정보 보호책임자</h2>
      <div className="mn-tbl"><table><tbody>
        <tr><th>성명</th><td><PH>[책임자 이름]</PH></td></tr>
        <tr><th>직책</th><td><PH>[직책]</PH></td></tr>
        <tr><th>연락처</th><td><PH>[전화번호]</PH></td></tr>
        <tr><th>이메일</th><td><PH>[이메일 주소]</PH></td></tr>
      </tbody></table></div>

      <h2 id="pv11">11. 권익침해 구제 방법</h2>
      <p>개인정보 침해에 대한 신고나 상담이 필요한 경우 아래 기관에 문의할 수 있습니다.</p>
      <ul>
        <li>개인정보분쟁조정위원회: 1833-6972 (www.kopico.go.kr)</li>
        <li>개인정보침해신고센터: 국번 없이 118 (privacy.kisa.or.kr)</li>
        <li>대검찰청: 국번 없이 1301 (www.spo.go.kr)</li>
        <li>경찰청: 국번 없이 182 (ecrm.police.go.kr)</li>
      </ul>

      <h2 id="pv12">12. 방침의 변경</h2>
      <p>이 개인정보처리방침은 <PH>[시행일: 2026년 ○월 ○일]</PH>부터 적용됩니다. 내용이 추가·삭제·수정되는 경우 시행 7일 전부터 서비스 공지사항을 통해 알립니다.</p>

      </div>
      <div className="mn-doc-foot"><button type="button" className="mn-btn" onClick={onBack}>확인</button></div>
    </article>
    </div>
  );
}

function LoginCard() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useEffect(() => { if (LG_VARIANT) document.body.classList.add("is-split"); }, []);

  const lgQ = new URLSearchParams(window.location.search);
  const [id, setId] = useState(() => { const q = lgQ.get("email"); if (q) return q; try { return localStorage.getItem(LG_SAVED_ID) || ""; } catch (e) { return ""; } });
  const [pw, setPw] = useState("");
  const [remember, setRemember] = useState(() => { try { return localStorage.getItem(LG_SAVED_ID) != null; } catch (e) { return true; } });
  const [keep, setKeep] = useState(false);
  const [help, setHelp] = useState(null);
  /* 로그인 ↔ 회원가입: 같은 화면에서 카드만 바꿈. 주소 #signup (뒤로가기 지원), 초대 링크(?invite=)는 바로 회원가입 */
  const hashMode = () => location.hash === "#signup" ? "signup" : location.hash === "#company" ? "company" : "login";
  const [mode, setMode] = useState(() => (location.hash === "#login" || !location.hash) && /[?&]invite=/.test(location.search) ? "signup" : hashMode());
  const [privacyOpen, setPrivacyOpen] = useState(() => location.hash === "#privacy");
  const [who, setWho] = useState(null); /* 회사 연결 카드에 쓸 로그인 사용자 */
  const goCompany = (s) => { setWho(s || null); setStatus(null); setNotice(""); if (location.hash !== "#company") history.replaceState(null, "", location.pathname + location.search + "#company"); setMode("company"); };
  /* #company 로 들어왔는데 로그인 상태가 아니면 로그인 카드로 */
  useEffect(() => {
    if (mode !== "company" || who) return;
    if (!window.nmAuth || !window.nmAuth.on) return;
    window.nmAuth.sync().then(s => {
      if (!s || !s.id) { history.replaceState(null, "", location.pathname + location.search); setMode("login"); return; }
      if (s.companyId) { window.location.replace("dashboard.html"); return; }
      setWho(s);
    }).catch(() => { history.replaceState(null, "", location.pathname + location.search); setMode("login"); });
  }, [mode]);
  const [signupSeen, setSignupSeen] = useState(mode === "signup");
  useEffect(() => { if (mode === "signup") setSignupSeen(true); }, [mode]);
  useEffect(() => { const fn = () => setMode(hashMode()); window.addEventListener("hashchange", fn); return () => window.removeEventListener("hashchange", fn); }, []);
  const goPrivacy = (e) => { e && e.preventDefault(); setPrivacyOpen(true); };
  const closePrivacy = () => { setPrivacyOpen(false); if (location.hash === "#privacy") history.replaceState(null, "", location.pathname + location.search); };
  const goSignup = (e) => { e && e.preventDefault(); setStatus(null); setNotice(""); if (location.hash !== "#signup") location.hash = "signup"; else setMode("signup"); };
  const goLogin = (email) => { if (email) setId(email); history.replaceState(null, "", location.pathname + location.search); setMode("login"); setTimeout(() => idRef.current && idRef.current.focus(), 60); };
  const [findOpen, setFindOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [notice, setNotice] = useState(() => lgQ.get("verified") === "1" ? "이메일 인증이 완료되었습니다. 로그인해 주세요." : "");
  /* 메일 인증 링크로 들어옴: 로그인 상태를 이어받아 바로 회사 연결(또는 대시보드)로 */
  const afterVerify = (s) => { if (s.companyId) window.location.replace("dashboard.html"); else goCompany(s); };
  useEffect(() => {
    const h = location.hash, q = lgQ;
    if (/error_code=otp_expired|error=access_denied/.test(h)) { history.replaceState(null, "", location.pathname); setNotice("인증 링크가 만료됐거나 이미 사용됐어요. 로그인해 보시고, 안 되면 회원가입에서 메일을 다시 받아 주세요."); return; }
    if (!(q.get("verified") === "1" || /access_token=|type=signup/.test(h) || q.get("code"))) return;
    if (!window.nmAuth || !window.nmAuth.adopt) return;
    window.nmAuth.adopt().then(s => { if (s && s.id) afterVerify(s); }).catch(() => {});
  }, []);
  const [social, setSocial] = useState(() => { const k = new URLSearchParams(window.location.search).get("social"); return LG_SOCIAL.find(s => s.key === k) || null; });
  // 자동 로그인: "로그인 유지"로 저장된 세션이 있으면 바로 대시보드로
  const [newPwOpen, setNewPwOpen] = useState(() => !!(window.nmAuth && window.nmAuth.recovery));
  useEffect(() => { const fn = () => setNewPwOpen(true); window.addEventListener("nonamed:recovery", fn); return () => window.removeEventListener("nonamed:recovery", fn); }, []);
  useEffect(() => {
    if (window.nmAuth && window.nmAuth.recovery) return;
    let s = null; try { s = JSON.parse(localStorage.getItem(LG_SESSION)); } catch (e) {}
    if (!(s && s.keep && (!s.exp || s.exp > Date.now()))) return;
    if (!window.nmAuth || !window.nmAuth.on) return;
    window.nmAuth.getSession().then(ss => ss ? window.nmAuth.sync() : null).then(s2 => { if (!s2 || !s2.id) return; if (s2.companyId) window.location.replace("dashboard.html"); else goCompany(s2); }).catch(() => {});
  }, []);
  const [showPw, setShowPw] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // null | 'error' | 'success'
  const [errMsg, setErrMsg] = useState("");
  const [focused, setFocused] = useState(null);

  const idRef = useRef(null);

  useEffect(() => { idRef.current?.focus(); }, []);
  const [, tick] = useState(0);
  const lockInfo = (() => { const f = lgFails()[id.trim()]; return f && f.until && f.until > Date.now() ? f : null; })();
  useEffect(() => { if (!lockInfo) return; const i = setInterval(() => tick(n => n + 1), 1000); return () => clearInterval(i); }, [!!lockInfo]);
  const lockLeft = lockInfo ? Math.ceil((lockInfo.until - Date.now()) / 1000) : 0;

  const accent = t.palette?.[0] || "#D97757";
  const ink    = t.palette?.[1] || "#1F1A14";
  const card   = t.palette?.[2] || "#FBF8F2";

  // live clock for the chip
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  const hh = String(now.getHours()).padStart(2,"0");
  const mm = String(now.getMinutes()).padStart(2,"0");
  const ss = String(now.getSeconds()).padStart(2,"0");
  const date = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,"0")}.${String(now.getDate()).padStart(2,"0")}`;
  const dow = ["일","월","화","수","목","금","토"][now.getDay()];

  const onKey = (e) => {
    if (e.getModifierState) setCapsLock(e.getModifierState("CapsLock"));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setErrMsg(""); setNotice("");
    const email = id.trim();
    if (!email) { setStatus("error"); setErrMsg("이메일을 입력해 주세요."); idRef.current?.focus(); return; }
    const pwN = nmHanToEng(pw);
    if (pwN.length < 6) { setStatus("error"); setErrMsg("비밀번호를 입력해 주세요."); return; }
    if (!window.nmAuth || !window.nmAuth.on) { setStatus("error"); setErrMsg("서버 설정(supabase-config.js)이 비어 있습니다."); return; }
    setSubmitting(true);
    setStatus(null);
    try {
      const ses = await window.nmAuth.signIn(email, pwN, keep);
      try { if (remember) localStorage.setItem(LG_SAVED_ID, email); else localStorage.removeItem(LG_SAVED_ID); localStorage.removeItem(LG_SAVED_CO); } catch (x) {}
      /* 최초 로그인(연결된 회사 없음) → 대시보드 대신 회사 연결 카드 */
      if (!ses || !ses.companyId) { setSubmitting(false); setPw(""); goCompany(ses); return; }
      setStatus("success");
      setSubmitting(false);
      setTimeout(() => { window.location.href = "dashboard.html"; }, 600);
    } catch (x) {
      setStatus("error");
      setErrMsg(window.nmAuth.errMsg(x));
      setSubmitting(false);
    }
  };

  /* ── 화면 (시안 D · 모노 카드) ── */
  const eyeOpen = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" stroke="currentColor" strokeWidth="1.4"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.4"/></svg>;
  const eyeOff = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12s3.5-6.5 9-6.5c1.8 0 3.3.6 4.6 1.4M21 12s-3.5 6.5-9 6.5c-1.8 0-3.3-.6-4.6-1.4M4 4l16 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>;
  return (
    <div className="mn-page">
      <header className="mn-top"><a href="index.html" className="mn-logo" aria-label="nonamed 처음 화면">n.{(() => { try { const c = localStorage.getItem("hana.lastCompany"); return c ? <span className="mn-co">{c}</span> : null; } catch (e) { return null; } })()}</a></header>

      <main className={"mn-main" + (mode === "company" && who ? " is-hub" : "")}>
        {signupSeen ? <div hidden={mode !== "signup"} style={{ width: "100%", display: mode === "signup" ? "flex" : "none", justifyContent: "center" }}><SignupCard initialEmail={/@/.test(id) ? id.trim() : ""} onLogin={goLogin} onPrivacy={goPrivacy} onVerified={afterVerify} /></div> : null}
        {mode === "company" ? (who ? <CompanyCard who={who} onHelp={() => setHelp("call")} onDone={() => { setStatus("success"); setTimeout(() => { window.location.href = "dashboard.html"; }, 600); }} /> : <div className="mn-card mn-sent" role="status"><div className="mn-ring" /></div>) : null}
        {mode !== "login" ? null : (
        <form key="login" className="mn-card mn-swap" onSubmit={submit} onKeyUp={onKey} onKeyDown={onKey} noValidate>
          <h1 className="mn-h">로그인</h1>

          <div className="mn-fields">
            <label className="mn-fld">이메일
              <input ref={idRef} className="mn-in" type="email" inputMode="email" autoComplete="username email" placeholder="you@example.com" spellCheck={false}
                value={id} onChange={e => { setId(e.target.value); if (status === 'error') setStatus(null); }} />
            </label>
            <label className="mn-fld">비밀번호
              <span className="mn-pw">
                <input className="mn-in" type={showPw ? "text" : "password"} autoComplete="current-password"
                  value={pw} onChange={e => { setPw(e.target.value); if (status === 'error') setStatus(null); }} />
                <button type="button" className="mn-eye" onClick={() => setShowPw(s => !s)} aria-label={showPw ? "비밀번호 숨기기" : "비밀번호 표시"}>{showPw ? eyeOff : eyeOpen}</button>
              </span>
            </label>
            {capsLock ? <div className="mn-hint">Caps Lock이 켜져 있습니다.</div> : null}
            {nmHasHan(pw) ? <div className="mn-hint">{NM_HAN_HINT}</div> : null}
            {status === 'error' ? <div className="mn-hint is-err" role="alert">{errMsg}</div> : null}
            {notice ? <div className="mn-hint is-ok" role="status">{notice}</div> : null}
          </div>

          <div className="mn-opts">
            <label className="mn-chk"><input type="checkbox" checked={remember} onChange={() => setRemember(r => !r)} />이메일 저장</label>
            <label className="mn-chk" title="이 기기에서 30일간 로그인 유지"><input type="checkbox" checked={keep} onChange={() => setKeep(k => !k)} />로그인 유지</label>
          </div>

          <button type="submit" className={"mn-btn" + (status === 'success' ? " is-ok" : "")} disabled={submitting || status === 'success'}>
            {status === 'success' ? "로그인 완료" : submitting ? "확인 중…" : "로그인"}
          </button>

          <nav className="mn-links" aria-label="계정">
            <a href="#signup" className="is-strong" onClick={goSignup}>회원가입</a>
            <span className="mn-sep" aria-hidden="true" />
            <a href="#" onClick={(e) => { e.preventDefault(); setResetOpen(true); }}>비밀번호 재설정</a>
            <span className="mn-sep" aria-hidden="true" />
            <a href="#privacy" className="is-strong" onClick={goPrivacy}>개인정보처리방침</a>
          </nav>
        </form>
        )}
      </main>

      <footer className="mn-foot">
        <nav aria-label="고객 지원" className="mn-help">
          {LG_HELP.map(h => <button key={h.key} type="button" onClick={() => setHelp(h.key)}>{h.label}</button>)}
        </nav>
        <span>v4.2.1</span>
      </footer>

      {privacyOpen ? <PrivacyCard onBack={closePrivacy} /> : null}
      {help ? <HelpModal kind={help} email={id.trim()} onClose={() => setHelp(null)} /> : null}
      {resetOpen ? <ResetPwModal initialId={id.trim()} onClose={() => setResetOpen(false)} /> : null}
      {newPwOpen ? <NewPwModal onClose={() => { setNewPwOpen(false); history.replaceState(null, "", location.pathname); }} onDone={() => { setNewPwOpen(false); history.replaceState(null, "", location.pathname); setPw(""); setStatus(null); setNotice("비밀번호가 변경되었습니다. 새 비밀번호로 로그인해 주세요."); if (window.nmAuth && window.nmAuth.sb) window.nmAuth.sb.auth.signOut({ scope: "local" }).catch(() => {}); }} /> : null}
      {status === 'success' ? <div className="mn-done" role="status"><div className="mn-ring" />대시보드로 이동합니다…</div> : null}
    </div>
  );
}

/* ─── styles ─── */
const css = `
/* 분할 레이아웃 (시안 A/B/C) */
body.is-split{ background:var(--bg) !important; }
body.is-split::before, body.is-split .brandbar, body.is-split .footbar{ display:none; }
body.is-split .stage{ display:block; padding:0; min-height:100vh; }
.wrap.is-split{ display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,1fr); min-height:100vh; width:100%; place-items:stretch; }
.wrap.is-split > .card{ grid-column:2; grid-row:1; align-self:center; justify-self:center; max-width:calc(100% - 48px); background:transparent; box-shadow:none; border:0; padding:24px 8px; }
.wrap.is-split > .card .card-brand{ flex-direction:column; align-items:flex-start; gap:6px; width:100%; max-width:340px; }
.wrap.is-split > .card .card-brand .logo-mark{ display:none; }
.wrap.is-split > .card .cb-title{ font-family:Inter,"Noto Sans KR",sans-serif; font-size:28px; font-weight:700; letter-spacing:-.02em; }
.wrap.is-split > .card .cb-sub{ font-family:Inter,"Noto Sans KR",sans-serif; font-size:13px; letter-spacing:0; text-transform:none; color:var(--ink-2); }
.wrap.is-split .hint-demo{ position:static; transform:none; margin-top:6px; }
.lart{ grid-column:1; grid-row:1; position:relative; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between; padding:44px 52px; min-height:100vh; }
.lart-top{ display:flex; align-items:center; gap:10px; font-size:15px; position:relative; z-index:1; }
.lart-mark{ width:34px; height:34px; overflow:visible; }
.lart-mid{ position:relative; z-index:1; display:flex; flex-direction:column; gap:28px; max-width:460px; }
.lart-h{ margin:0; font-family:Inter,"Noto Sans KR",sans-serif; font-weight:700; font-size:clamp(34px,3.6vw,52px); line-height:1.22; letter-spacing:-.01em; text-wrap:balance; }
.lart-p{ margin:0; font-size:15px; }
.lart-list{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:14px; }
.lart-list li{ display:grid; grid-template-columns:72px minmax(0,1fr); gap:14px; font-size:14px; padding-top:14px; }
.lart-list b{ font-weight:600; }
.lart-foot{ position:relative; z-index:1; display:flex; justify-content:space-between; font-family:Inter,"Noto Sans KR",sans-serif; font-size:11px; letter-spacing:0; }
/* A — 잉크 */
.lart-a{ background:var(--ink); color:#F0F0F0; }
.lart-a .lart-mark g{ stroke:#F0F0F0; }
.lart-a .lart-list li{ border-top:1px solid rgba(240,240,240,.18); }
.lart-a .lart-list span, .lart-a .lart-foot{ color:rgba(240,240,240,.62); }
.lart-a .lart-list b{ color:var(--accent); }
/* B — 종이 */
.lart-b{ background:var(--bg-2); color:var(--ink); border-right:1px solid rgba(31,26,20,.1); }
.lart-b .lart-list li{ border-top:1px solid rgba(31,26,20,.14); }
.lart-b .lart-list span, .lart-b .lart-foot{ color:var(--ink-2); }
.lart-b .lart-h{ color:var(--ink); }
.lart-bigmark{ position:absolute; right:-18%; bottom:-14%; width:78%; height:auto; overflow:visible; opacity:.16; z-index:0; }
.lart-bigmark g{ stroke:var(--accent); }
/* C — 테라코타 */
.lart-c{ background:var(--accent); color:var(--ink); }
.lart-c .lart-p, .lart-c .lart-foot{ color:color-mix(in oklab, var(--ink) 78%, transparent); }
.lart-word{ position:absolute; left:40px; right:40px; bottom:62px; z-index:0; font-family:Inter,"Noto Sans KR",sans-serif; font-weight:700; font-size:clamp(72px,10vw,156px); line-height:.9; letter-spacing:-.04em; color:color-mix(in oklab, var(--ink) 16%, transparent); white-space:nowrap; overflow:hidden; }
@media (max-width:900px){
  .wrap.is-split{ grid-template-columns:1fr; }
  .lart{ min-height:0; padding:28px 28px 24px; gap:22px; }
  .lart-list, .lart-bigmark, .lart-word, .lart-foot{ display:none; }
  .lart-h{ font-size:28px; }
  .wrap.is-split > .card{ grid-column:1; grid-row:2; padding:32px 8px 56px; }
}
`;
const cssBase = `
.wrap{
  position:relative;
  display:grid;place-items:center;
  width:100%;
  word-break: keep-all;
  overflow-wrap: break-word;
}

/* decorative feathered orbit */
.orbit{
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  z-index:0;pointer-events:none;
}
.orbit > g{ transform-origin: 50% 50%; transform-box: fill-box; }
.orbit-solid       { animation: spinA 240s linear infinite; transform-origin:50% 50%; transform-box: view-box; }
.orbit-feather-a   { animation: spinA 140s linear infinite; transform-origin:50% 50%; transform-box: view-box; }
.orbit-feather-b   { animation: spinB 180s linear infinite; transform-origin:50% 50%; transform-box: view-box; }
.orbit-accent      { animation: spinA 320s linear infinite; transform-origin:50% 50%; transform-box: view-box; }
@keyframes spinA { to { transform: rotate(360deg); } }
@keyframes spinB { to { transform: rotate(-360deg); } }

/* circle / rounded card */
.card{
  position:relative;z-index:2;
  background:var(--card);
  border:1px solid rgba(31,26,20,.55);
  box-shadow:
    0 0 0 6px rgba(250,250,250,.7),
    0 30px 80px -20px rgba(31,26,20,.18),
    0 8px 24px -8px rgba(31,26,20,.10);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:22px;
  padding: 56px clamp(40px, 8%, 80px);
  transition: border-radius .5s cubic-bezier(.6,.2,.2,1), transform .35s ease, box-shadow .35s ease;
}
.card-circle{ border-radius: 50%; aspect-ratio: 1/1; }
.card-rounded{ border-radius: 36px; padding: 56px 56px 44px; }
.card.is-success{ transform: scale(.985); }

/* brand inside card */
.card-brand{
  display:flex;align-items:center;gap:12px;
}
.logo-mark{
  width:38px;height:38px;display:block;
  overflow:visible;
}
.card-brand-text .cb-title{
  font-weight:700;font-size:18px;letter-spacing:-0.01em;
  font-family:Inter,"Noto Sans KR",sans-serif;
}
.card-brand-text .cb-sub{
  font-family:Inter,"Noto Sans KR",sans-serif;font-size:9.5px;
  letter-spacing:0;color:var(--ink-3);margin-top:2px;
}

/* fields */
.fields{ display:flex;flex-direction:column;gap:10px;width:100%;max-width:340px; }
.field{
  position:relative;display:flex;align-items:center;
  border-radius: var(--r-input);
  background: rgba(31,26,20,.04);
  border:1px solid transparent;
  transition: background .2s, border-color .2s, box-shadow .2s;
  padding: 0 14px 0 16px;height:48px;
}
.field.is-focus{
  background:#fff;
  border-color: var(--ink);
  box-shadow: 0 0 0 4px rgba(31,26,20,.06);
}
.field-label{
  position:absolute;left:18px;top:50%;transform:translateY(-50%);
  font-size:14px;color:var(--ink-3);pointer-events:none;
  transition: transform .18s ease, font-size .18s ease, color .18s ease, top .18s ease;
}
.field.is-focus .field-label,
.field.is-filled .field-label{
  top:9px;transform:none;font-size:10px;color:var(--ink-2);
  letter-spacing:0;font-weight:500;
}
.field input{
  appearance:none;border:0;outline:0;background:transparent;
  width:100%;height:100%;padding: 14px 0 0 0;
  font: 500 14.5px Inter,"Noto Sans KR",sans-serif;
  color:var(--ink);letter-spacing:.005em;
}
.field input::placeholder{ color: rgba(31,26,20,.25); }
.field.is-focus input::placeholder{ color: rgba(31,26,20,.32); }
.field:not(.is-focus):not(.is-filled) input::placeholder{ color: transparent; }

.field-clear, .field-eye{
  appearance:none;border:0;background:transparent;
  width:24px;height:24px;border-radius:50%;
  display:grid;place-items:center;color:var(--ink-3);
  cursor:pointer;flex-shrink:0;
}
.field-clear:hover, .field-eye:hover{ background: rgba(31,26,20,.08); color:var(--ink); }

/* hints */
.hint{
  display:flex;align-items:center;gap:8px;
  font-size:12px;padding:2px 4px;
}
.hint .dot{
  width:6px;height:6px;border-radius:50%;background:currentColor;
}
.hint-warn{ color: oklch(0.55 0.13 70); }
.hint-err{ color: var(--bad); animation: shakey .35s ease; }
@keyframes shakey{
  0%,100%{transform:translateX(0)}
  20%{transform:translateX(-4px)} 40%{transform:translateX(4px)}
  60%{transform:translateX(-2px)} 80%{transform:translateX(2px)}
}

/* options row */
.lg-privacy{ font-weight:600; color:var(--ink) !important; }
.lg-help{ position:fixed; right:max(32px, 4vw); bottom:64px; z-index:5; display:flex; flex-direction:column; align-items:flex-end; gap:4px; }
.lg-help-k{ font:600 11.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-2); margin-bottom:4px; }
.lg-help-b{ appearance:none; border:0; background:transparent; cursor:pointer; display:inline-flex; align-items:center; gap:10px; padding:7px 4px 7px 10px; border-radius:10px; font:500 13px Inter,"Noto Sans KR",sans-serif; color:var(--ink-2); }
.lg-help-b svg{ color:var(--accent-ink, #8C3F22); flex:none; }
.lg-help-b:hover{ background:rgba(31,26,20,.06); color:var(--ink); }
.lg-help-b:focus-visible{ outline:2px solid var(--ink); outline-offset:2px; }
.lg-steps-list{ margin:0; padding-left:20px; display:flex; flex-direction:column; gap:10px; font-size:13.5px; line-height:1.6; color:var(--ink-2); }
.lg-steps-list b{ color:var(--ink); }
.lg-steps-list kbd{ font:600 11px Inter,"Noto Sans KR",sans-serif; border:1px solid rgba(31,26,20,.2); border-bottom-width:2px; border-radius:5px; padding:1px 6px; background:#fff; }
.lg-ta{ height:auto; min-height:92px; padding:10px 13px; resize:vertical; line-height:1.5; }
@media (max-width: 1100px){ .lg-help{ position:static; flex-direction:row; flex-wrap:wrap; justify-content:center; align-items:center; margin-top:20px; } .lg-help-k{ width:100%; text-align:center; } }
.row-opts{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  width:100%;max-width:340px;font-size:12px;color:var(--ink-2);
}
.check{
  appearance:none;border:0;background:transparent;color:var(--ink-2);
  display:flex;align-items:center;gap:8px;cursor:pointer;font:inherit;
  padding:0;
}
.check-box{
  width:16px;height:16px;border-radius:6px;
  border:1.2px solid var(--ink-2);
  display:grid;place-items:center;color:var(--card);
  transition: background .15s, border-color .15s;
}
.check.on .check-box{ background:var(--ink); border-color:var(--ink); }
.row-links{ display:flex;align-items:center;gap:10px; }
.lg-social{ width:100%; max-width:340px; display:flex; flex-direction:column; align-items:center; gap:8px; }
.lg-social-k{ width:100%; display:flex; align-items:center; gap:10px; font-size:11px; color:var(--ink-3); white-space:nowrap; }
.lg-social-k span{ flex:1; height:1px; background:rgba(31,26,20,.12); }
.lg-social-row{ display:flex; gap:12px; }
.lg-soc{ appearance:none; width:40px; height:40px; border-radius:50%; border:0; cursor:pointer; display:grid; place-items:center; font:800 15px Inter,"Noto Sans KR",sans-serif; box-shadow:0 2px 6px -2px rgba(31,26,20,.25); transition:transform .15s; }
.lg-soc:hover{ transform:translateY(-1px); }
.lg-soc.is-line{ box-shadow:inset 0 0 0 1px rgba(31,26,20,.16), 0 2px 6px -2px rgba(31,26,20,.18); }
.lg-soc.is-sm{ width:30px; height:30px; font-size:12px; flex:none; cursor:default; }
.lg-soc-badge{ display:flex; align-items:center; gap:10px; font-size:12.5px; color:var(--ink-2); }
.lg-soc-badge em{ font-style:normal; color:var(--ink-3); font-size:11.5px; }
.lg-links{ justify-content:center; font-size:12px; margin-top:-4px; }
.lg-lock a{ color:inherit; text-decoration:underline; margin-left:6px; }
.lg-ok{ color:#2F7D4F; } .lg-ok .dot{ background:#2F7D4F; }
.lg-root{ position:fixed; inset:0; z-index:100; display:grid; place-items:center; padding:20px; }
.lg-scrim{ position:absolute; inset:0; background:rgba(31,26,20,.38); backdrop-filter:blur(2px); }
.lg-modal{ position:relative; width:min(420px,100%); background:var(--card); color:var(--ink); border-radius:20px; box-shadow:0 30px 80px -20px rgba(31,26,20,.45); display:flex; flex-direction:column; font-family:Inter,"Noto Sans KR",sans-serif; }
.lg-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:22px 24px 6px; }
.lg-title{ margin:0; font-size:18px; font-weight:700; letter-spacing:-.01em; }
.lg-sub{ margin-top:4px; font-size:12.5px; color:var(--ink-2); text-wrap:pretty; }
.lg-x{ appearance:none; border:0; background:transparent; color:var(--ink-3); width:30px; height:30px; border-radius:8px; cursor:pointer; display:grid; place-items:center; flex:none; }
.lg-x:hover{ background:rgba(31,26,20,.06); color:var(--ink); }
.lg-body{ padding:14px 24px 6px; display:flex; flex-direction:column; gap:12px; }
.lg-form{ display:flex; flex-direction:column; gap:12px; }
.lg-fld{ display:flex; flex-direction:column; gap:6px; }
.lg-fld-k{ font-size:12px; font-weight:600; color:var(--ink-2); }
.lg-row{ display:flex; gap:8px; align-items:center; }
.lg-row .lg-inp{ flex:1; min-width:0; }
.lg-inp{ height:42px; padding:0 14px; border:1px solid rgba(31,26,20,.16); border-radius:11px; background:#fff; font:500 14px Inter,"Noto Sans KR",sans-serif; color:var(--ink); outline:none; }
.lg-inp:focus{ border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent); }
.is-mono{ font-family:Inter,"Noto Sans KR",sans-serif; letter-spacing:.02em; }
.lg-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid rgba(31,26,20,.16); background:#fff; color:var(--ink); font:600 13.5px Inter,"Noto Sans KR",sans-serif; cursor:pointer; white-space:nowrap; }
.lg-btn:hover{ border-color:rgba(31,26,20,.32); }
.lg-btn.is-pri{ background:var(--ink); border-color:var(--ink); color:var(--card); }
.lg-btn.is-pri:hover{ background:color-mix(in oklab, var(--ink) 86%, var(--accent)); }
.lg-btn:disabled{ opacity:.4; cursor:not-allowed; }
.lg-btn.is-sm{ height:42px; padding:0 14px; font-size:12.5px; }
.lg-foot{ display:flex; justify-content:flex-end; gap:8px; padding:14px 24px 22px; }
.lg-msg{ font-size:12px; color:var(--ink-3); }
.lg-msg.is-err{ color:#B5462F; }
.lg-msg.is-info{ background:color-mix(in oklab, var(--accent) 12%, #fff); color:var(--ink); padding:9px 12px; border-radius:10px; }
.lg-timer{ font:600 13px Inter,"Noto Sans KR",sans-serif; color:var(--accent); min-width:44px; text-align:right; }
.lg-timer.is-warn{ color:#B5462F; }
.lg-result{ background:#fff; border:1px solid rgba(31,26,20,.1); border-radius:12px; padding:12px 14px; display:flex; flex-direction:column; gap:8px; }
.lg-result-k{ font-size:11px; color:var(--ink-3); font-weight:600; }
.lg-result-row{ display:flex; align-items:baseline; justify-content:space-between; gap:12px; font-size:13px; }
.lg-result-row b{ font-size:16px; }
.lg-result-row span{ color:var(--ink-2); font-size:12px; }
.lg-steps{ display:flex; align-items:center; gap:10px; font-size:12px; color:var(--ink-3); font-weight:600; }
.lg-steps .is-on{ color:var(--ink); } .lg-steps .is-done{ color:var(--accent); }
.lg-steps-line{ flex:1; height:1px; background:rgba(31,26,20,.14); }
.row-links a{ color:var(--ink-2);text-decoration:none; }
.row-links a:hover{ color:var(--ink);text-decoration:underline;text-underline-offset:3px; }
.dotsep{ width:3px;height:3px;border-radius:50%;background:var(--ink-3); }

/* submit */
.submit{
  appearance:none;border:0;cursor:pointer;
  width:100%;max-width:340px;height:52px;
  border-radius: 999px;
  background: var(--ink);color:#fff;
  font: 600 15px Inter,"Noto Sans KR",sans-serif;
  letter-spacing:.01em;
  display:flex;align-items:center;justify-content:center;gap:10px;
  position:relative;overflow:hidden;
  transition: transform .12s ease, background .2s ease, opacity .2s;
}
.submit::before{
  content:"";position:absolute;inset:0;border-radius:inherit;
  background: radial-gradient(120% 200% at 0% 0%, rgba(255,255,255,.18), transparent 50%);
  pointer-events:none;
}
.submit:hover{ background: #2a241c; transform: translateY(-1px); }
.submit:active{ transform: translateY(0); }
.submit:disabled{ cursor: default; }
.submit.is-loading .submit-arrow{
  animation: pulse 1s ease-in-out infinite;
}
@keyframes pulse{ 0%,100%{opacity:.4} 50%{opacity:1} }
.submit.is-success{ background: var(--good); }
.submit-arrow{ display:grid;place-items:center; }

/* card footer */
.card-foot{
  font-size:12px;color:var(--ink-3);
  display:flex;align-items:center;gap:8px;
}
.card-foot a{ color:var(--ink); text-decoration:none; font-weight:500; }
.card-foot a:hover{ text-decoration:underline; text-underline-offset:3px; }

.hint-demo{
  position:absolute;bottom:-28px;left:50%;transform:translateX(-50%);
  font-family:Inter,"Noto Sans KR",sans-serif;font-size:10px;
  color:var(--ink-3);letter-spacing:0;
  background:rgba(31,26,20,.04);padding:4px 10px;border-radius:999px;
  white-space:nowrap;
}

/* side panels */
.side{
  position:absolute;z-index:2;
  pointer-events:none;
}
.side-l{ left: max(40px, 6vw); top: 50%; transform: translateY(-50%); max-width: 320px; }
.side-r{ right: max(40px, 6vw); top: 50%; transform: translateY(-50%); max-width: 240px;
         display:flex;flex-direction:column;gap:14px;align-items:flex-end; }

.kicker{
  font-family:Inter,"Noto Sans KR",sans-serif;font-size:11px;
  letter-spacing:0;color:var(--ink-3);text-transform:uppercase;
  margin-bottom:14px;
}
.hero{
  font-family:Inter,"Noto Sans KR",sans-serif;
  font-weight:700;font-size: clamp(28px, 2.6vw, 38px);
  line-height:1.2;letter-spacing:-0.02em;color:var(--ink);
  margin:0 0 14px 0;
}
.sub{
  font-size:14px;line-height:1.55;color:var(--ink-2);
  margin:0 0 26px 0;max-width: 260px;
}
.stats{
  display:flex;flex-direction:column;gap:14px;
  padding:18px 0;border-top:1px solid rgba(31,26,20,.12);
}
.stat{ display:flex;flex-direction:column;gap:2px; }
.stat-k{
  font-family:Inter,"Noto Sans KR",sans-serif;font-size:10px;
  letter-spacing:0;color:var(--ink-3);text-transform:uppercase;
}
.stat-v{
  font-family:Inter,"Noto Sans KR",sans-serif;font-weight:700;
  font-size: 22px;color:var(--ink);letter-spacing:-0.01em;
}
.stat-sub{ font-size:11.5px;color:var(--ink-2); }

.chip{
  pointer-events:auto;
  display:inline-flex;align-items:center;gap:8px;
  background: rgba(250,250,250,.7);
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
  border:1px solid rgba(31,26,20,.14);
  border-radius:999px;padding:7px 12px;
  font-size:11.5px;color:var(--ink-2);
}
.chip-dot{
  width:6px;height:6px;border-radius:50%;background: var(--good);
  box-shadow:0 0 0 3px color-mix(in oklab, var(--good) 30%, transparent);
  animation: blink 2s ease-in-out infinite;
}
@keyframes blink{ 50%{opacity:.45} }
.chip-sep{ width:1px;height:10px;background:rgba(31,26,20,.18); }
.chip-mono{ font-family:Inter,"Noto Sans KR",sans-serif;color:var(--ink);
  font-variant-numeric: tabular-nums;
}
.chip-mono .ss{ color:var(--ink-3); }
.datechip{
  background: var(--ink);color:#FBF8F2;
  border-radius:18px;padding:12px 16px;
  display:flex;flex-direction:column;gap:2px;
}
.datechip .dc-day{
  font-family:Inter,"Noto Sans KR",sans-serif;font-size:13px;letter-spacing:.02em;
}
.datechip .dc-dow{
  font-size:11px;color:rgba(250,250,250,.6);
}

/* success overlay */
.success-overlay{
  position:fixed;inset:0;z-index:50;display:grid;place-items:center;
  background: rgba(240,240,240,.7);
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
  animation: fadeIn .25s ease;
}
.so-inner{ display:flex;flex-direction:column;align-items:center;gap:18px; }
.so-ring{
  width:46px;height:46px;border-radius:50%;
  border:2px solid rgba(31,26,20,.15);border-top-color: var(--ink);
  animation: spin2 .8s linear infinite;
}
.so-text{
  font-size:13px;color:var(--ink-2);letter-spacing:.02em;
  font-family:Inter,"Noto Sans KR",sans-serif;
}
@keyframes spin2{ to{transform:rotate(360deg)} }
@keyframes fadeIn{ from{opacity:0} }

/* responsive */
@media (max-width: 1180px){
  .side{ display:none; }
}
`;

const MONO_CSS = `
/* ── 시안 D · 모노 카드 ── */
body{ background:#F8F8F8 !important; }
.mn-page{ min-height:100vh; box-sizing:border-box; background:#F8F8F8; color:#111111; font-family:"Inter","Noto Sans KR",system-ui,sans-serif; padding:32px clamp(20px,4vw,56px) 28px; display:flex; flex-direction:column; gap:24px; word-break:keep-all; }
.mn-top{ display:flex; align-items:center; }
.mn-logo{ font:700 20px/1 Inter,"Noto Sans KR",sans-serif; letter-spacing:-.02em; color:#111111; text-decoration:none; }
.mn-main{ flex:1; display:flex; align-items:center; justify-content:center; padding:16px 0; }
.mn-card{ width:100%; max-width:420px; background:#FFFFFF; border-radius:12px; padding:40px 36px 32px; box-sizing:border-box; display:flex; flex-direction:column; gap:24px; }
.mn-h{ margin:0; font:700 24px Inter,"Noto Sans KR",sans-serif; letter-spacing:-.02em; }
.mn-fields{ display:flex; flex-direction:column; gap:14px; }
.mn-fld{ display:flex; flex-direction:column; gap:6px; font:500 12.5px Inter,"Noto Sans KR",sans-serif; color:#444444; }
.mn-in{ height:48px; width:100%; border:1px solid #CFCCC6; border-radius:6px; background:#FFFFFF; padding:0 14px; font:400 15px "Inter",Inter,"Noto Sans KR",sans-serif; color:#111111; box-sizing:border-box; }
.mn-in::placeholder{ color:#9C9890; }
.mn-in:focus{ outline:none; border-color:#111111; box-shadow:0 0 0 3px rgba(17,17,17,.08); }
.mn-pw{ position:relative; display:flex; }
.mn-pw .mn-in{ padding-right:48px; }
.mn-eye{ position:absolute; right:4px; top:4px; width:40px; height:40px; border:0; background:transparent; cursor:pointer; color:#6B6B6B; display:grid; place-items:center; border-radius:6px; }
.mn-eye:hover{ color:#111111; }
.mn-hint{ font-size:12.5px; color:#6B6B6B; }
.mn-hint.is-err{ color:#B5462F; }
.mn-hint.is-ok{ color:#2F7D4F; }
.mn-opts{ display:flex; flex-wrap:wrap; gap:18px; font:400 13px Inter,"Noto Sans KR",sans-serif; color:#444444; }
.mn-chk{ display:inline-flex; align-items:center; gap:8px; cursor:pointer; }
.mn-chk input{ appearance:none; -webkit-appearance:none; margin:0; width:16px; height:16px; border:1.2px solid #111111; border-radius:50%; display:inline-grid; place-content:center; cursor:pointer; flex:none; }
.mn-chk input:checked{ background:#111111; }
.mn-chk input:checked::after{ content:""; width:6px; height:3px; border-left:1.5px solid #FFFFFF; border-bottom:1.5px solid #FFFFFF; transform:translateY(-1px) rotate(-45deg); }
.mn-chk input:focus-visible{ outline:2px solid #111111; outline-offset:2px; }
.mn-btn{ height:48px; border:1px solid #111111; border-radius:6px; background:#FFFFFF; color:#111111; font:600 14.5px Inter,"Noto Sans KR",sans-serif; cursor:pointer; transition:background .15s,color .15s; }
.mn-btn:hover:not(:disabled){ background:#111111; color:#FFFFFF; }
.mn-btn:disabled{ cursor:default; opacity:.85; }
.mn-btn.is-ok{ background:#111111; color:#FFFFFF; }
.mn-links{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:6px 14px; font:400 12.5px Inter,"Noto Sans KR",sans-serif; }
.mn-links a{ color:#444444; text-decoration:none; }
.mn-links a.is-strong{ color:#111111; font-weight:600; }
.mn-links a:hover{ text-decoration:underline; text-underline-offset:3px; }
.mn-sep{ width:1px; height:11px; background:#CFCCC6; }
.mn-foot{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 24px; font:400 12.5px Inter,"Noto Sans KR",sans-serif; color:#6B6B6B; }
.mn-help{ display:flex; flex-wrap:wrap; gap:8px 20px; }
.mn-help button{ appearance:none; border:0; background:transparent; padding:4px 0; font:inherit; color:#111111; cursor:pointer; }
.mn-help button:hover{ text-decoration:underline; text-underline-offset:3px; }
.mn-done{ position:fixed; inset:0; z-index:20; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; background:rgba(248,248,248,.85); font:500 14px Inter,"Noto Sans KR",sans-serif; color:#444444; }
.mn-ring{ width:32px; height:32px; border-radius:50%; border:2px solid #E2E2E2; border-top-color:#111111; animation:mnSpin .9s linear infinite; }
@keyframes mnSpin{ to{ transform:rotate(360deg); } }
.mn-in.is-err{ border-color:#B5462F; }
.mn-in.is-ok{ border-color:#2F7D4F; }
.mn-note{ font:400 12.5px/1.6 Inter,"Noto Sans KR",sans-serif; color:#444444; background:#F8F8F8; border-radius:6px; padding:10px 12px; }
.mn-agree{ display:flex; flex-direction:column; gap:6px; font:400 13px Inter,"Noto Sans KR",sans-serif; color:#444444; }
.mn-agree a{ color:#111111; font-weight:600; text-decoration:underline; text-underline-offset:3px; }
.mn-muted{ color:#6B6B6B; }
.mn-sent{ align-items:center; text-align:center; }
.mn-p{ margin:0; font:400 14px/1.75 Inter,"Noto Sans KR",sans-serif; color:#444444; }
.mn-p b{ color:#111111; font-weight:600; }
.mn-steps{ list-style:none; margin:0; padding:0; display:flex; flex-wrap:wrap; justify-content:center; gap:14px; font:400 12px Inter,"Noto Sans KR",sans-serif; color:#6B6B6B; }
.mn-steps li{ display:flex; align-items:center; gap:6px; }
.mn-steps i{ font:600 10px Inter,"Noto Sans KR",sans-serif; font-style:normal; width:18px; height:18px; border-radius:50%; border:1.2px solid #9C9890; display:grid; place-items:center; }
.mn-steps li.is-done i, .mn-steps li.is-on i{ background:#111111; border-color:#111111; color:#FFFFFF; }
.mn-steps li.is-on{ color:#111111; font-weight:600; }
.mn-sent .mn-btn{ width:100%; }
.mn-sub{ margin:8px 0 0; font:400 13.5px/1.65 Inter,"Noto Sans KR",sans-serif; color:#6B6B6B; }
.mn-card.is-wide{ max-width:600px; }
.mn-back{ appearance:none; border:0; background:transparent; padding:4px 8px 4px 2px; margin:-8px 0 14px -4px; display:inline-flex; align-items:center; gap:4px; font:500 13px Inter,"Noto Sans KR",sans-serif; color:#444444; cursor:pointer; border-radius:6px; }
.mn-back:hover{ color:#111111; background:#F8F8F8; }
.mn-back:focus-visible{ outline:2px solid #111111; outline-offset:2px; }
.mn-choices{ display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.mn-opt{ appearance:none; position:relative; text-align:left; display:flex; flex-direction:column; gap:6px; min-height:128px; padding:16px 18px; border:1px solid #CFCCC6; border-radius:10px; background:#FFFFFF; cursor:pointer; font:inherit; color:#111111; transition:background .2s,color .2s,border-color .2s; }
.mn-opt:hover{ border-color:#111111; }
.mn-opt small{ font:500 11px Inter,"Noto Sans KR",sans-serif; color:#6B6B6B; letter-spacing:0; }
.mn-opt b{ margin-top:auto; font:700 20px/1.2 "Inter",Inter,"Noto Sans KR",sans-serif; letter-spacing:-.03em; }
.mn-opt span{ font:400 12px/1.5 Inter,"Noto Sans KR",sans-serif; color:#6B6B6B; }
.mn-opt i{ position:absolute; right:16px; top:18px; width:6px; height:6px; border-radius:50%; background:#CFCCC6; }
.mn-opt.is-on{ background:#111111; border-color:#111111; color:#FFFFFF; }
.mn-opt.is-on small, .mn-opt.is-on span{ color:rgba(255,255,255,.62); }
.mn-opt.is-on i{ background:#FFFFFF; }
.mn-opt:focus-visible{ outline:2px solid #111111; outline-offset:2px; }
.mn-co{ margin-left:8px; font:600 15px/1 Inter,"Noto Sans KR",sans-serif; letter-spacing:0; color:#444; }
.mn-code{ font-family:Inter,"Noto Sans KR",sans-serif; letter-spacing:0; text-transform:uppercase; }
.mn-cofields{ display:grid; grid-template-columns:1fr 1fr; gap:14px 14px; }
.mn-cofields .is-full{ grid-column:1 / -1; }
.mn-sec{ grid-column:1 / -1; margin-top:6px; padding-bottom:8px; border-bottom:1px solid #EEEEEE; font:600 11px "Inter",Inter,"Noto Sans KR",sans-serif; letter-spacing:0; color:#6B6B6B; }
.mn-sec:first-child{ margin-top:0; }
.mn-sec{ display:flex; justify-content:space-between; gap:12px; }
.mn-sec-who{ font-weight:400; letter-spacing:0; color:#9C9890; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mn-lbl{ display:flex; align-items:center; gap:4px; }
.mn-req{ font-style:normal; color:#B5462F; }
.mn-opt-tag{ font-style:normal; font-weight:400; color:#9C9890; margin-left:4px; font-size:11px; }
.mn-pair{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.mn-pair.is-addr{ grid-template-columns:1.4fr 1fr; }
.mn-cofields input[type=date]{ font-family:"Inter",Inter,"Noto Sans KR",sans-serif; }
@media (max-width:520px){ .mn-cofields{ grid-template-columns:1fr; } .mn-spacer{ display:none; } .mn-pair.is-addr{ grid-template-columns:1fr; } }
@media (max-width:420px){ .mn-choices{ grid-template-columns:1fr; } .mn-opt{ min-height:96px; } }
.mn-linkbtn{ appearance:none; border:0; background:transparent; padding:2px 0; font:inherit; color:#444444; cursor:pointer; }
.mn-linkbtn.is-strong{ color:#111111; font-weight:600; }
.mn-linkbtn:hover{ text-decoration:underline; text-underline-offset:3px; }
.mn-linkbtn:disabled{ color:#9C9890; cursor:default; }
@media (prefers-reduced-motion: no-preference){
  .mn-swap{ animation:mnSwap .32s cubic-bezier(.2,.7,.2,1); }
  @keyframes mnSwap{ from{ opacity:0; transform:translateX(18px); } to{ opacity:1; transform:none; } }
}
.mn-modal-root{ position:fixed; inset:0; z-index:140; display:flex; align-items:center; justify-content:center; padding:24px 16px; }
.mn-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.42); }
.mn-modal{ position:relative; width:100%; max-width:760px; max-height:calc(100vh - 48px); background:#FFFFFF; border-radius:12px; box-shadow:0 30px 80px -24px rgba(17,17,17,.45); display:flex; flex-direction:column; overflow:hidden; }
@media (prefers-reduced-motion: no-preference){ .mn-modal{ animation:mnPop .22s cubic-bezier(.2,.7,.2,1); } @keyframes mnPop{ from{ opacity:0; transform:translateY(10px) scale(.985); } to{ opacity:1; transform:none; } } }
.mn-doc{ font:400 14px/1.75 Inter,"Noto Sans KR",sans-serif; color:#444444; }
.mn-doc-head{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:22px clamp(20px,4vw,36px) 14px; border-bottom:1px solid #EEEEEE; }
.mn-doc-body{ overflow-y:auto; padding:18px clamp(20px,4vw,36px) 8px; display:flex; flex-direction:column; gap:12px; }
.mn-x{ width:36px; height:36px; border:0; border-radius:8px; background:transparent; color:#6B6B6B; cursor:pointer; display:grid; place-items:center; }
.mn-x:hover{ background:#F3F3F3; color:#111111; }
.mn-doc .mn-h:focus{ outline:none; }
.mn-doc h2{ margin:18px 0 0; font:700 16px Inter,"Noto Sans KR",sans-serif; color:#111111; scroll-margin-top:24px; }
.mn-doc p{ margin:0; }
.mn-doc ul{ margin:0; padding-left:20px; }
.mn-doc li{ margin:2px 0; }
.mn-toc{ margin:0; padding:14px 16px 14px 34px; background:#F8F8F8; border-radius:8px; columns:2; column-gap:24px; font-size:13px; }
.mn-toc li{ break-inside:avoid; }
.mn-toc a{ color:#111111; text-decoration:none; }
.mn-toc a:hover{ text-decoration:underline; text-underline-offset:3px; }
.mn-tbl{ overflow-x:auto; }
.mn-tbl table{ width:100%; border-collapse:collapse; font-size:13.5px; }
.mn-tbl th, .mn-tbl td{ text-align:left; vertical-align:top; padding:9px 10px; border-bottom:1px solid #EEEEEE; }
.mn-tbl th{ font-weight:600; color:#444444; background:#F8F8F8; white-space:nowrap; }
.mn-ph{ background:#F1E7DA; color:#7A4A1F; border-radius:4px; padding:0 5px; font-weight:600; }
.mn-doc-foot{ display:flex; justify-content:flex-end; padding:14px clamp(20px,4vw,36px) 18px; border-top:1px solid #EEEEEE; }
.mn-doc-foot .mn-btn{ min-width:120px; height:42px; }
@media (max-width:560px){ .mn-toc{ columns:1; } }
@media (max-width:480px){ .mn-card{ padding:32px 22px 26px; } }
/* ── 회사 연결 (허브형) ── */
.mn-main.is-hub{ align-items:flex-start; }
.hb{ width:100%; max-width:1200px; display:flex; flex-direction:column; gap:28px; color:#111111; }
.hb-back{ align-self:flex-start; margin:0; }
.hb-eyebrow{ margin:8px 0 0; text-align:center; font:600 12px "Inter",Inter,"Noto Sans KR",sans-serif; letter-spacing:0; color:#6B6B6B; }
.hb-h{ margin:-8px 0 0; text-align:center; font:800 clamp(36px,5.6vw,76px)/1.12 "Noto Sans KR",Inter,"Noto Sans KR",sans-serif; letter-spacing:-.045em; word-break:keep-all; }
.hb-sub{ margin:-6px 0 0; text-align:center; font:400 15px/1.55 Inter,"Noto Sans KR",sans-serif; color:#111111; }
.hb-meta{ display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 24px; margin-top:28px; font:400 12.5px Inter,"Noto Sans KR",sans-serif; color:#444444; }
.hb-meta b{ color:#111111; font-weight:600; }
.hb-tiles{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; }
.hb-tile{ appearance:none; position:relative; min-height:200px; padding:28px 28px 24px; border:0; border-radius:8px; background:#111111; color:#FFFFFF; text-align:left; cursor:pointer; font:inherit; display:grid; grid-template-columns:1fr auto; grid-template-rows:auto 1fr auto auto; column-gap:16px; row-gap:6px; transition:transform .2s, box-shadow .2s, background .2s; }
.hb-tile:hover{ transform:translateY(-2px); }
.hb-tile{ transition:transform .2s, box-shadow .2s, opacity .25s; }
.hb-tile:not(.is-on){ opacity:.28; }
.hb-tile:not(.is-on):hover, .hb-tile:not(.is-on):focus-visible{ opacity:.6; }
.hb-tile.is-on{ box-shadow:0 0 0 2px #F8F8F8, 0 0 0 4px #111111; }
.hb-tile:focus-visible{ outline:2px solid #111111; outline-offset:4px; }
.hb-av{ grid-column:1; grid-row:1; width:36px; height:36px; border-radius:50%; background:#3A3934; color:#FFFFFF; display:grid; place-items:center; }
.hb-av.is-sm{ width:28px; height:28px; background:#111111; font:700 11px Inter,"Noto Sans KR",sans-serif; flex:none; }
.hb-dot{ position:absolute; right:28px; top:40px; width:6px; height:6px; border-radius:50%; background:rgba(255,255,255,.35); }
.hb-tile.is-on .hb-dot{ background:#FFFFFF; }
.hb-tile small{ grid-column:1; grid-row:3; font:500 11px Inter,"Noto Sans KR",sans-serif; color:rgba(255,255,255,.7); letter-spacing:0; }
.hb-tile b{ grid-column:1; grid-row:4; font:700 clamp(22px,2.4vw,30px)/1.1 "Inter",Inter,"Noto Sans KR",sans-serif; letter-spacing:-.04em; }
.hb-badge{ grid-column:2; grid-row:3 / span 2; align-self:end; display:flex; flex-direction:column; align-items:center; justify-content:center; min-width:40px; padding:6px 8px; border:1px solid rgba(255,255,255,.6); border-radius:4px; font:700 14px/1.1 "Inter",Inter,"Noto Sans KR",sans-serif; }
.hb-badge em{ font:500 9px Inter,"Noto Sans KR",sans-serif; font-style:normal; color:rgba(255,255,255,.75); margin-bottom:2px; }
.hb-desc{ grid-column:1 / -1; grid-row:5; margin-top:18px; justify-self:end; font:400 12px Inter,"Noto Sans KR",sans-serif; color:rgba(255,255,255,.75); }
.hb-grid{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; }
.hb-card{ background:#FFFFFF; border-radius:8px; overflow:hidden; display:flex; flex-direction:column; }
.hb-card.is-wide{ grid-column:span 2; }
.hb-art{ height:200px; display:grid; place-items:center; padding:0 20px; overflow:hidden; text-align:center; }
.hb-art.is-ink{ background:#111111; color:#FFFFFF; }
.hb-art.is-paper{ background:#E7E5E0; color:#111111; }
.hb-art.is-line{ background:#FFFFFF; color:#111111; border-bottom:1px solid #EEEEEE; background-image:repeating-linear-gradient(90deg, transparent 0 23px, #EEEEEE 23px 24px); }
.hb-art.is-stripe{ background:#2B2A27; color:#FFFFFF; background-image:repeating-linear-gradient(90deg, rgba(255,255,255,.08) 0 2px, transparent 2px 9px); }
.hb-big{ font:800 clamp(28px,3.4vw,44px)/1 "Inter",Inter,"Noto Sans KR",sans-serif; letter-spacing:-.04em; word-break:break-all; }
.hb-big.is-sm{ font-size:clamp(20px,2.2vw,28px); }
/* 위쪽 큰 칸에서도 바로 입력 (아래 칸과 같은 값) */
.hb-bigin{ width:100%; min-width:0; padding:6px 0; border:0; border-bottom:2px solid transparent; background:transparent; color:inherit; text-align:center; outline:none; caret-color:currentColor; }
.hb-bigin::placeholder{ color:currentColor; opacity:.4; }
.hb-bigin:hover{ border-bottom-color:color-mix(in srgb, currentColor 25%, transparent); }
.hb-bigin:focus{ border-bottom-color:color-mix(in srgb, currentColor 70%, transparent); }
.hb-big.is-mono, .hb-in.is-mono{ font-family:Inter,"Noto Sans KR",sans-serif; letter-spacing:0; }
.hb-ch{ display:flex; align-items:center; gap:10px; padding:16px 18px; border-bottom:1px solid #EEEEEE; font:700 14px Inter,"Noto Sans KR",sans-serif; }
.hb-ch sup{ font:500 9px "Inter",Inter,"Noto Sans KR",sans-serif; color:#6B6B6B; vertical-align:super; }
.hb-row{ display:grid; grid-template-columns:72px minmax(0,1fr); align-items:center; gap:10px; min-height:52px; padding:0 18px; border-bottom:1px solid #EEEEEE; font:400 12.5px Inter,"Noto Sans KR",sans-serif; color:#444444; }
.hb-row:last-child{ border-bottom:0; }
.hb-row.is-err{ background:#FBF1EE; }
.hb-row.is-err .hb-k{ color:#B5462F; }
.hb-k{ font:600 11.5px Inter,"Noto Sans KR",sans-serif; color:#111111; }
.hb-k em{ font-style:normal; color:#B5462F; margin-left:2px; }
.hb-in{ width:100%; min-width:0; height:36px; border:0; border-bottom:1px solid transparent; background:transparent; padding:0; font:400 14px "Inter",Inter,"Noto Sans KR",sans-serif; color:#111111; outline:none; }
.hb-in::placeholder{ color:#8A867F; }
.hb-in:focus{ border-bottom-color:#111111; }
.hb-link{ appearance:none; border:0; background:transparent; padding:0; font:600 12.5px Inter,"Noto Sans KR",sans-serif; color:#111111; cursor:pointer; text-align:left; }
.hb-link:hover{ text-decoration:underline; text-underline-offset:3px; }
.hb-bar{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 24px; padding:4px 0 8px; }
.hb-note{ font:400 12.5px Inter,"Noto Sans KR",sans-serif; color:#6B6B6B; }
.hb-note.is-err{ color:#B5462F; }
.hb-go{ appearance:none; height:52px; padding:0 22px 0 26px; border:0; border-radius:6px; background:#111111; color:#FFFFFF; font:600 14.5px Inter,"Noto Sans KR",sans-serif; display:inline-flex; align-items:center; gap:10px; cursor:pointer; }
.hb-go:hover:not(:disabled){ background:#000000; }
.hb-go:disabled{ opacity:.8; cursor:default; }
.hb-step{ display:flex; flex-direction:column; gap:14px; }
.hb-steph{ display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:6px 18px; font:400 12.5px Inter,"Noto Sans KR",sans-serif; color:#444444; }
.hb-steph b{ font:700 13px Inter,"Noto Sans KR",sans-serif; color:#111111; }
.hb-steph.is-foot{ justify-content:flex-end; }
.hb-pick{ appearance:none; border:0; padding:0; text-align:left; font:inherit; color:#111111; cursor:pointer; transition:transform .2s, box-shadow .2s; }
.hb-pick:hover{ transform:translateY(-2px); box-shadow:0 0 0 1px #111111; }
.hb-pick.is-on{ box-shadow:0 0 0 2px #F8F8F8, 0 0 0 4px #111111; }
.hb-pick:focus-visible{ outline:2px solid #111111; outline-offset:4px; }
.hb-pick .hb-art{ height:150px; }
.hb-pick .hb-row{ min-height:40px; }
.hb-ksic{ font-size:11.5px; color:#6B6B6B; }
/* 업종 카드 색 — 진한 원색으로 눈에 띄게 (글자색은 바탕과 대비 4.5:1 이상) */
.hb-art.c-ink{ background:#111111; color:#FFFFFF; }
.hb-art.c-orange{ background:#FF5A1F; color:#111111; }
.hb-art.c-lime{ background:#C6F432; color:#111111; }
.hb-art.c-blue{ background:#2B4BFF; color:#FFFFFF; }
.hb-art.c-yellow{ background:#FFD12E; color:#111111; }
.hb-art.c-pink{ background:#FF7EC8; color:#111111; }
.hb-art.c-green{ background:#00B67A; color:#111111; }
.hb-art.c-blank{ background:#FFFFFF; color:#111111; box-shadow:inset 0 0 0 2px #111111; background-image:repeating-linear-gradient(135deg, transparent 0 14px, #EEEEEE 14px 15px); }
@media (max-width:980px){ .hb-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:720px){ .hb-tiles{ grid-template-columns:1fr; } .hb-tile{ min-height:170px; } }
@media (max-width:560px){ .hb-grid{ grid-template-columns:1fr; } .hb-card.is-wide{ grid-column:auto; } .hb-go{ width:100%; justify-content:center; } }
`;

(function injectCss(){
  if (document.getElementById('login-css')) return;
  const s = document.createElement('style');
  s.id = 'login-css';
  s.textContent = cssBase + css + MONO_CSS;
  document.head.appendChild(s);
})();

ReactDOM.createRoot(document.getElementById('app')).render(<LoginCard />);
