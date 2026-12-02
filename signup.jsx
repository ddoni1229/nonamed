// signup.jsx — nonamed 회원가입
// ① 이메일·비밀번호·이름·휴대폰 → ② 인증 메일 발송 화면 → (메일 링크 클릭) → 로그인 화면
// 회사 정보는 첫 로그인 때 회사 선택 창(새 회사 만들기 / 초대코드로 합류)에서 받는다.
// 초대 링크(signup.html?invite=XXXX-XXXX)로 들어오면 첫 로그인 때 그 회사에 자동 합류.
const { useState, useEffect, useRef } = React;

const SU_ACCENT = "#D97757", SU_INK = "#1F1A14", SU_CARD = "#FBF8F2";
const suFormatBiz = (v) => { const d = (v || "").replace(/\D/g, "").slice(0, 10); if (d.length < 4) return d; if (d.length < 6) return d.slice(0, 3) + "-" + d.slice(3); return d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5); };
const suFormatCode = (v) => { const r = (v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8); return r.length > 4 ? r.slice(0, 4) + "-" + r.slice(4) : r; };
const suFormatPhone = (v) => { const d = (v || "").replace(/\D/g, "").slice(0, 11); if (d.length < 4) return d; if (d.length < 8) return d.slice(0, 3) + "-" + d.slice(3); return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7); };

function SuField({ k, label, value, onChange, type = "text", focused, setFocused, autoComplete, inputMode, right, err, inputRef }) {
  return (
    <div className="su-fw">
      <label className={`field ${focused === k ? "is-focus" : ""} ${value ? "is-filled" : ""} ${err ? "is-err" : ""}`}>
        <span className="field-label">{label}</span>
        <input ref={inputRef} type={type} value={value} autoComplete={autoComplete} inputMode={inputMode} spellCheck={false}
          onChange={(e) => onChange(e.target.value)} onFocus={() => setFocused(k)} onBlur={() => setFocused(null)} />
        {right || null}
      </label>
      {err ? <div className="hint hint-err" role="alert"><span className="dot" /> {err}</div> : null}
    </div>
  );
}

function SignupApp() {
  const invite = suFormatCode(new URLSearchParams(location.search).get("invite") || ""); // 초대 링크로 들어온 경우
  const [f, setF] = useState({ email: "", pw: "", name: "", phone: "", agree: false });
  const [errs, setErrs] = useState({});
  const [focused, setFocused] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);       // 인증 메일 발송 화면
  const [resend, setResend] = useState("");      // "" | "busy" | "done"
  const [serverErr, setServerErr] = useState("");
  const firstRef = useRef(null);
  const preview = !!(window.nmAuth && window.nmAuth.preview);
  const set = (k) => (v) => { setF(p => ({ ...p, [k]: v })); setErrs(e => { const n = { ...e }; delete n[k]; return n; }); };
  useEffect(() => { setTimeout(() => firstRef.current?.focus(), 60); }, []);

  const validate = () => {
    const n = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) n.email = "이메일을 입력해 주세요.";
    if (f.pw.length < 8 || !/[A-Za-z]/.test(f.pw) || !/\d/.test(f.pw)) n.pw = "영문·숫자를 포함해 8자 이상 입력해 주세요.";
    if (!f.name.trim()) n.name = "이름을 입력해 주세요.";
    if (f.phone.replace(/\D/g, "").length < 10) n.phone = "휴대폰 번호를 확인해 주세요.";
    if (!f.agree) n.agree = "이용약관과 개인정보 처리방침에 동의해 주세요.";
    return n;
  };
  const submit = async (e) => {
    e.preventDefault(); setServerErr("");
    const n = validate(); setErrs(n); if (Object.keys(n).length) return;
    if (!window.nmAuth || !window.nmAuth.on) { setServerErr("서버 설정(supabase-config.js)이 비어 있습니다."); return; }
    setSubmitting(true);
    try {
      const r = await window.nmAuth.signUp({ email: f.email, pw: f.pw, name: f.name.trim(), phone: f.phone, invite });
      setSubmitting(false);
      if (r.needConfirm) setSent(true);
      else window.location.href = "dashboard.html"; // 이메일 인증을 꺼 둔 프로젝트
    } catch (x) {
      setSubmitting(false);
      const m = window.nmAuth.errMsg(x);
      if (/이메일/.test(m)) setErrs({ email: m }); else setServerErr(m);
    }
  };
  const doResend = async () => {
    setResend("busy");
    try { await window.nmAuth.resend(f.email); setResend("done"); } catch (x) { setResend(""); setServerErr(window.nmAuth.errMsg(x)); }
  };
  const fakeClick = () => { window.nmAuth.verify && window.nmAuth.verify(f.email); window.location.href = "login.html?verified=1&email=" + encodeURIComponent(f.email.trim()); };

  const eyeOpen = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" stroke="currentColor" strokeWidth="1.4"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.4"/></svg>;
  const eyeOff = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12s3.5-6.5 9-6.5c1.8 0 3.3.6 4.6 1.4M21 12s-3.5 6.5-9 6.5c-1.8 0-3.3-.6-4.6-1.4M4 4l16 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>;
  const top = <header className="mn-top"><a href="login.html" className="mn-logo" aria-label="로그인 화면으로">n.</a></header>;
  const foot = <footer className="mn-foot"><span /><span>v4.2.1</span></footer>;
  const fld = (k, label, input) => (
    <label className="mn-fld">{label}{input}{errs[k] ? <span className="mn-hint is-err" role="alert">{errs[k]}</span> : null}</label>
  );

  /* ② 인증 메일 발송 화면 */
  if (sent) return (
    <div className="mn-page">
      {top}
      <main className="mn-main">
        <div className="mn-card mn-sent" role="status">
          <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="6" y="11" width="36" height="26" rx="4" stroke="#111111" strokeWidth="1.5"/><path d="M8 14l16 12 16-12" stroke="#111111" strokeWidth="1.5" strokeLinejoin="round"/></svg>
          <h1 className="mn-h">인증 메일을 보냈어요</h1>
          <p className="mn-p"><b>{f.email.trim()}</b> 로 보낸 메일에서<br /><b>「이메일 인증하기」</b> 링크를 눌러 주세요.<br />인증이 끝나면 로그인 화면으로 이동합니다.</p>
          <ol className="mn-steps" aria-label="다음 순서">
            <li className="is-done"><i>1</i>가입 정보 입력</li>
            <li className="is-on"><i>2</i>메일 링크 클릭</li>
            <li><i>3</i>로그인</li>
          </ol>
          {preview ? <button type="button" className="mn-btn" onClick={fakeClick}>메일 링크 누른 것처럼 진행</button> : null}
          <nav className="mn-links" aria-label="메일 도움">
            <button type="button" className="mn-linkbtn" onClick={doResend} disabled={resend === "busy"}>{resend === "busy" ? "보내는 중…" : resend === "done" ? "다시 보냈어요" : "메일 다시 보내기"}</button>
            <span className="mn-sep" aria-hidden="true" />
            <button type="button" className="mn-linkbtn" onClick={() => { setSent(false); setResend(""); }}>이메일 다시 입력</button>
            <span className="mn-sep" aria-hidden="true" />
            <a href="login.html" className="is-strong">로그인</a>
          </nav>
          {serverErr ? <div className="mn-hint is-err" role="alert">{serverErr}</div> : null}
          <div className="mn-hint">메일이 안 보이면 스팸함도 확인해 주세요.</div>
        </div>
      </main>
      {foot}
    </div>
  );

  /* ① 가입 정보 입력 화면 */
  return (
    <div className="mn-page">
      {top}
      <main className="mn-main">
        <form className="mn-card" onSubmit={submit} noValidate>
          <h1 className="mn-h">회원가입</h1>
          {invite ? <div className="mn-note">초대코드 <b>{invite}</b> 로 가입합니다. 첫 로그인 때 그 회사 장부에 자동으로 합류해요.</div> : null}

          <div className="mn-fields">
            {fld("email", "이메일", <input ref={firstRef} className={"mn-in" + (errs.email ? " is-err" : "")} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" spellCheck={false} value={f.email} onChange={(e) => set("email")(e.target.value)} />)}
            {fld("pw", "비밀번호", <span className="mn-pw"><input className={"mn-in" + (errs.pw ? " is-err" : "")} type={showPw ? "text" : "password"} autoComplete="new-password" placeholder="영문·숫자 8자 이상" value={f.pw} onChange={(e) => set("pw")(e.target.value)} /><button type="button" className="mn-eye" onClick={() => setShowPw(s => !s)} aria-label={showPw ? "비밀번호 숨기기" : "비밀번호 표시"}>{showPw ? eyeOff : eyeOpen}</button></span>)}
            {fld("name", "이름", <input className={"mn-in" + (errs.name ? " is-err" : "")} type="text" autoComplete="name" value={f.name} onChange={(e) => set("name")(e.target.value)} />)}
            {fld("phone", "휴대폰", <input className={"mn-in" + (errs.phone ? " is-err" : "")} type="tel" inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" value={f.phone} onChange={(e) => set("phone")(suFormatPhone(e.target.value))} />)}
          </div>

          <div className="mn-agree">
            <label className="mn-chk"><input type="checkbox" checked={f.agree} onChange={() => set("agree")(!f.agree)} /><span>이용약관 및 <a href="privacy.html" target="_blank" rel="noopener">개인정보처리방침</a>에 동의합니다</span></label>
            {errs.agree ? <span className="mn-hint is-err" role="alert">{errs.agree}</span> : null}
          </div>

          {serverErr ? <div className="mn-hint is-err" role="alert">{serverErr}</div> : null}
          <button type="submit" className="mn-btn" disabled={submitting}>{submitting ? "처리 중…" : "가입하고 인증 메일 받기"}</button>

          <nav className="mn-links" aria-label="계정">
            <span className="mn-muted">이미 계정이 있으신가요?</span>
            <a href="login.html" className="is-strong">로그인</a>
          </nav>
        </form>
      </main>
      {foot}
    </div>
  );
}

const suCss = `
.wrap{ position:relative; display:grid; place-items:center; width:100%; }
.card{ position:relative; z-index:2; background:var(--card); border:1px solid rgba(31,26,20,.55); box-shadow:0 0 0 6px rgba(250,250,250,.7),0 30px 80px -20px rgba(31,26,20,.18),0 8px 24px -8px rgba(31,26,20,.10); display:flex; flex-direction:column; align-items:center; gap:22px; transition:transform .35s ease; }
.card-rounded{ border-radius:36px; padding:48px 56px 40px; }
.su-card{ width:min(560px, 94vw); }
.card.is-success{ transform:scale(.985); }
.card-brand{ display:flex; align-items:center; gap:12px; }
.card-brand-text .cb-title{ font-weight:700; font-size:18px; letter-spacing:-0.01em; font-family:Inter,"Noto Sans KR",sans-serif; }
.card-brand-text .cb-sub{ font-family:Inter,"Noto Sans KR",sans-serif; font-size:9.5px; letter-spacing:0; color:var(--ink-3); margin-top:2px; }
.su-steps{ display:flex; align-items:center; gap:10px; font-size:12px; color:var(--ink-3); }
.su-step{ display:flex; align-items:center; gap:6px; }
.su-step i{ font-style:normal; width:18px; height:18px; border-radius:50%; display:grid; place-items:center; border:1.2px solid var(--ink-3); font:600 10px Inter,"Noto Sans KR",sans-serif; }
.su-step.is-on{ color:var(--ink); font-weight:600; } .su-step.is-on i{ background:var(--ink); border-color:var(--ink); color:#fff; }
.su-step.is-done i{ background:var(--accent); border-color:var(--accent); color:#fff; }
.su-step-line{ width:36px; height:1px; background:rgba(31,26,20,.2); }
.fields{ display:flex; flex-direction:column; gap:10px; width:100%; max-width:380px; }
.su-fw{ display:flex; flex-direction:column; gap:4px; min-width:0; }
.su-2col{ display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.su-kind{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:4px; }
.su-kind-b{ appearance:none; cursor:pointer; text-align:left; display:flex; flex-direction:column; gap:2px; padding:10px 14px; border-radius:16px; border:1px solid rgba(31,26,20,.16); background:transparent; color:var(--ink-2); font:inherit; transition:border-color .15s,background .15s; }
.su-kind-b b{ font-size:14px; font-weight:600; color:var(--ink); }
.su-kind-b span{ font-size:11.5px; color:var(--ink-2); }
.su-kind-b:hover{ border-color:rgba(31,26,20,.4); }
.su-kind-b.is-on{ border-color:var(--ink); background:#fff; box-shadow:0 0 0 3px rgba(31,26,20,.06); }
.su-kind-b:focus-visible{ outline:2px solid var(--ink); outline-offset:2px; }
.su-note{ font-size:12px; color:var(--ink-2); padding:2px 8px 0; line-height:1.55; }
.su-sent{ text-align:center; gap:16px; }
.su-mail{ color:var(--ink); }
.su-h{ margin:0; font:700 22px/1.3 Inter,"Noto Sans KR",sans-serif; letter-spacing:-.01em; }
.su-p{ margin:0; font-size:14px; line-height:1.7; color:var(--ink-2); }
.su-p b{ color:var(--ink); font-weight:600; }
.su-flow{ list-style:none; margin:4px 0 0; padding:0; display:flex; gap:14px; font-size:12px; color:var(--ink-2); flex-wrap:wrap; justify-content:center; }
.su-flow li{ display:flex; align-items:center; gap:6px; }
.su-flow i{ font-style:normal; width:18px; height:18px; border-radius:50%; display:grid; place-items:center; border:1.2px solid var(--ink-3); font:600 10px Inter,"Noto Sans KR",sans-serif; }
.su-flow li.is-done i{ background:var(--accent); border-color:var(--accent); color:#fff; }
.su-flow li.is-on{ color:var(--ink); font-weight:600; } .su-flow li.is-on i{ background:var(--ink); border-color:var(--ink); color:#fff; }
.su-fake{ flex:none; width:100%; max-width:320px; background:var(--accent); }
.su-fake:hover{ background:#c4664a; }
.su-sent-links{ display:flex; align-items:center; gap:8px; font-size:12.5px; color:var(--ink-3); flex-wrap:wrap; justify-content:center; }
.su-link{ appearance:none; border:0; background:transparent; padding:4px 2px; font:500 12.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink); cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
.su-link:disabled{ color:var(--ink-3); cursor:default; }
.su-invite{ max-width:380px; padding:10px 14px; border-radius:14px; background:#fff; border:1px solid rgba(31,26,20,.12); }
.field{ position:relative; display:flex; align-items:center; border-radius:999px; background:rgba(31,26,20,.04); border:1px solid transparent; transition:background .2s,border-color .2s,box-shadow .2s; padding:0 14px 0 16px; height:48px; }
.field.is-focus{ background:#fff; border-color:var(--ink); box-shadow:0 0 0 4px rgba(31,26,20,.06); }
.field.is-err{ border-color:var(--bad); }
.field-label{ position:absolute; left:18px; top:50%; transform:translateY(-50%); font-size:14px; color:var(--ink-3); pointer-events:none; white-space:nowrap; transition:transform .18s,font-size .18s,color .18s,top .18s; }
.field.is-focus .field-label,.field.is-filled .field-label{ top:9px; transform:none; font-size:10px; color:var(--ink-2); letter-spacing:0; font-weight:500; }
.field input{ appearance:none; border:0; outline:0; background:transparent; width:100%; height:100%; padding:14px 0 0; font:500 14.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink); min-width:0; }
.field-eye{ appearance:none; border:0; background:transparent; width:24px; height:24px; border-radius:50%; display:grid; place-items:center; color:var(--ink-3); cursor:pointer; flex-shrink:0; }
.field-eye:hover{ background:rgba(31,26,20,.08); color:var(--ink); }
.hint{ display:flex; align-items:center; gap:8px; font-size:12px; padding:0 8px; }
.hint .dot{ width:6px; height:6px; border-radius:50%; background:currentColor; flex:none; }
.hint-err{ color:var(--bad); }
.su-agree{ display:flex; flex-direction:column; gap:6px; padding:4px 6px 0; font-size:12.5px; color:var(--ink-2); }
.check{ appearance:none; border:0; background:transparent; color:var(--ink-2); display:flex; align-items:flex-start; gap:8px; cursor:pointer; font:inherit; padding:0; text-align:left; }
.check-box{ width:16px; height:16px; border-radius:6px; border:1.2px solid var(--ink-2); display:grid; place-items:center; color:var(--card); flex:none; margin-top:1px; transition:background .15s,border-color .15s; }
.check.on .check-box{ background:var(--ink); border-color:var(--ink); }
.check a{ color:var(--ink); font-weight:500; text-decoration:underline; text-underline-offset:3px; }
.su-actions{ display:flex; align-items:center; gap:12px; width:100%; max-width:380px; }
.su-back{ appearance:none; border:0; background:transparent; color:var(--ink-2); font:500 13px Inter,"Noto Sans KR",sans-serif; cursor:pointer; padding:8px 6px; white-space:nowrap; }
.su-back:hover{ color:var(--ink); }
.submit{ appearance:none; border:0; cursor:pointer; flex:1; height:52px; border-radius:999px; background:var(--ink); color:#fff; font:600 15px Inter,"Noto Sans KR",sans-serif; display:flex; align-items:center; justify-content:center; gap:10px; position:relative; overflow:hidden; transition:transform .12s,background .2s; }
.submit:hover{ background:#2a241c; transform:translateY(-1px); } .submit:disabled{ cursor:default; }
.submit.is-loading .submit-arrow{ animation:suPulse 1s ease-in-out infinite; } @keyframes suPulse{ 0%,100%{opacity:.4} 50%{opacity:1} }
.submit.is-success{ background:var(--good); }
.card-foot{ font-size:12px; color:var(--ink-3); display:flex; align-items:center; gap:8px; }
.card-foot a{ color:var(--ink); text-decoration:none; font-weight:500; } .card-foot a:hover{ text-decoration:underline; text-underline-offset:3px; }
.success-overlay{ position:fixed; inset:0; z-index:20; display:grid; place-items:center; background:rgba(240,240,240,.72); backdrop-filter:blur(4px); }
.so-inner{ display:flex; flex-direction:column; align-items:center; gap:14px; color:var(--ink-2); font-size:14px; }
.so-ring{ width:36px; height:36px; border-radius:50%; border:2px solid rgba(31,26,20,.15); border-top-color:var(--good); animation:suSpin .9s linear infinite; } @keyframes suSpin{ to{ transform:rotate(360deg); } }
@media (max-width:560px){ .card-rounded{ padding:36px 24px 30px; } .su-2col{ grid-template-columns:1fr; } }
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
@media (max-width:480px){ .mn-card{ padding:32px 22px 26px; } }
.mn-in.is-err{ border-color:#B5462F; }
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
.mn-linkbtn{ appearance:none; border:0; background:transparent; padding:2px 0; font:inherit; color:#444444; cursor:pointer; }
.mn-linkbtn:hover{ text-decoration:underline; text-underline-offset:3px; }
.mn-linkbtn:disabled{ color:#9C9890; cursor:default; }
`;
(function(){ const s = document.createElement("style"); s.id = "signup-css"; s.textContent = MONO_CSS; document.head.appendChild(s); })();

ReactDOM.createRoot(document.getElementById("app")).render(<SignupApp />);
