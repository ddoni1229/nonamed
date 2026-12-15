/* admin.jsx — nonamed 운영자 화면
   고객 앱(nm-auth.js)과 로그인 상태를 공유하지 않는다 (storageKey 따로).
   들어오는 순서: 이메일·비밀번호 → 운영자 확인 → 2단계 인증(OTP 앱 6자리) → 콘솔 */
const { useState, useEffect, useRef, useMemo } = React;

const AD_KINDS = [
  { key: "mfg", label: "제조" }, { key: "mold", label: "부품 · 금형" }, { key: "food", label: "식품" },
  { key: "dist", label: "유통 (도소매)" }, { key: "svc", label: "서비스" }, { key: "food2", label: "음식점" },
  { key: "build", label: "건설 · 공사" }, { key: "default", label: "기본 (직접 입력)" },
];
const AD_ROLE = { owner: "최고관리자", ops: "운영", support: "고객지원", sales: "영업" };
const AD_STATUS = { draft: "초안", published: "발행 중", archived: "보관" };
const AD_ACTION = {
  "staff.login": "운영자 접속", "company.create": "회사 생성", "company.join": "회사 합류",
  "template.draft": "템플릿 새 버전", "template.save": "템플릿 저장", "template.delete": "템플릿 초안 삭제", "template.publish": "템플릿 발행",
};

/* 템플릿 편집 탭에서 [편집 끝내기]로 돌아오면 그 탭의 편집 모드를 끔 */
try { sessionStorage.removeItem("nonamed.tpl.v1"); for (let i = sessionStorage.length - 1; i >= 0; i--) { const k = sessionStorage.key(i); if (k && k.indexOf("tplls:") === 0) sessionStorage.removeItem(k); } if (/[?&]tplexit=1/.test(location.search)) history.replaceState(null, "", location.pathname); } catch (e) {}
const adCfg = window.NM_SUPABASE || {};
const adSb = (adCfg.url && adCfg.anonKey && window.supabase)
  ? window.supabase.createClient(adCfg.url, adCfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: "nonamed.admin.auth" } })
  : null;

function adErr(e) {
  const m = (e && (e.message || e.error_description)) || String(e || "");
  if (/Invalid login credentials/i.test(m)) return "이메일 또는 비밀번호가 맞지 않습니다.";
  if (/Email not confirmed/i.test(m)) return "이메일 인증이 안 된 계정입니다. Supabase에서 Auto Confirm으로 만든 계정을 써 주세요.";
  if (/NM_NOT_STAFF/.test(m)) return "운영자 권한이 없습니다. (운영자 등록 또는 2단계 인증 확인)";
  if (/Invalid TOTP|invalid.*code|otp/i.test(m)) return "인증 번호가 맞지 않습니다. 앱에 지금 보이는 6자리를 넣어 주세요.";
  if (/mfa.*disabled|MFA enroll is disabled|not enabled/i.test(m)) return "Supabase에서 2단계 인증(TOTP)이 꺼져 있습니다. Authentication › Multi-Factor 에서 켜 주세요.";
  if (/Failed to fetch|NetworkError/i.test(m)) return "서버에 연결할 수 없습니다";
  if (/function .* does not exist|Could not find the function/i.test(m)) return "서버에 운영자용 SQL(step5_admin_console.sql)이 아직 실행되지 않았습니다.";
  return m || "알 수 없는 오류가 발생했습니다.";
}
const adChk = (r) => { if (r && r.error) throw r.error; return r ? r.data : null; };
const adDate = (v) => { if (!v) return "-"; const d = new Date(v); const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
const adKind = (k) => (AD_KINDS.find(x => x.key === k) || { label: k || "-" }).label;

/* ───────── 로그인 · 2단계 인증 ───────── */
function AdGate({ onReady }) {
  const [stage, setStage] = useState("loading"); // loading | login | enroll | verify
  const [email, setEmail] = useState(""); const [pw, setPw] = useState("");
  const [code, setCode] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const [enroll, setEnroll] = useState(null); /* { id, qr, secret } */
  const [factor, setFactor] = useState(null);
  const codeRef = useRef(null);

  const next = async () => {
    /* 로그인된 상태에서: 운영자인지 → 2단계 인증 단계 결정 */
    const isStaff = adChk(await adSb.rpc("nm_is_staff"));
    if (!isStaff) { await adSb.auth.signOut({ scope: "local" }); setStage("login"); setErr("운영자로 등록된 계정이 아닙니다."); return; }
    const aal = adChk(await adSb.auth.mfa.getAuthenticatorAssuranceLevel());
    if (aal.currentLevel === "aal2") { const role = adChk(await adSb.rpc("nm_admin_hello")); const u = adChk(await adSb.auth.getUser()).user; onReady({ role, email: u.email }); return; }
    const fs = adChk(await adSb.auth.mfa.listFactors());
    const ok = (fs.totp || []).find(f => f.status === "verified");
    if (ok) { setFactor(ok.id); setStage("verify"); setCode(""); setTimeout(() => codeRef.current && codeRef.current.focus(), 60); return; }
    for (const f of (fs.all || []).filter(f => f.factor_type === "totp" && f.status !== "verified")) await adSb.auth.mfa.unenroll({ factorId: f.id });
    const en = adChk(await adSb.auth.mfa.enroll({ factorType: "totp", friendlyName: "nonamed 운영자" }));
    setEnroll({ id: en.id, qr: en.totp.qr_code, secret: en.totp.secret }); setFactor(en.id); setStage("enroll"); setCode("");
  };

  useEffect(() => {
    if (!adSb) { setStage("login"); setErr("supabase-config.js 설정이 비어 있습니다."); return; }
    adSb.auth.getSession().then(r => (r.data && r.data.session) ? next() : setStage("login")).catch(x => { setStage("login"); setErr(adErr(x)); });
  }, []);

  const login = async (e) => {
    e.preventDefault(); setErr("");
    if (!email.trim() || !pw) { setErr("이메일과 비밀번호를 넣어 주세요."); return; }
    setBusy(true);
    try { adChk(await adSb.auth.signInWithPassword({ email: email.trim(), password: pw })); setPw(""); await next(); }
    catch (x) { setErr(adErr(x)); } finally { setBusy(false); }
  };
  const verify = async (e) => {
    e.preventDefault(); setErr("");
    const c = code.replace(/\D/g, "");
    if (c.length !== 6) { setErr("6자리 숫자를 넣어 주세요."); return; }
    setBusy(true);
    try { adChk(await adSb.auth.mfa.challengeAndVerify({ factorId: factor, code: c })); await next(); }
    catch (x) { setErr(adErr(x)); setCode(""); } finally { setBusy(false); }
  };
  const cancel = async () => { await adSb.auth.signOut({ scope: "local" }); setEnroll(null); setFactor(null); setErr(""); setStage("login"); };

  if (stage === "loading") return <div className="ad-gate"><p className="ad-muted">확인 중…</p></div>;
  return (
    <div className="ad-gate">
      <div className="ad-card">
        <div className="ad-brand">n.<span>운영자</span></div>
        {stage === "login" ? (
          <form onSubmit={login} noValidate>
            <h1 className="ad-h">운영자 로그인</h1>
            <p className="ad-muted">고객 계정과 따로 쓰는 운영자 전용 화면입니다.</p>
            <label className="ad-fld">이메일<input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} autoFocus /></label>
            <label className="ad-fld">비밀번호<input type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} /></label>
            {err ? <p className="ad-err" role="alert">{err}</p> : null}
            <button className="ad-btn is-main is-wide" disabled={busy}>{busy ? "확인 중…" : "다음"}</button>
          </form>
        ) : (
          <form onSubmit={verify} noValidate>
            <h1 className="ad-h">{stage === "enroll" ? "2단계 인증 등록" : "2단계 인증"}</h1>
            {stage === "enroll" ? (
              <>
                <p className="ad-muted">처음 한 번만 합니다. Google Authenticator 같은 OTP 앱에서 아래 QR을 찍고, 앱에 나온 6자리를 넣어 주세요.</p>
                <div className="ad-qr">{enroll && enroll.qr ? <img src={enroll.qr} alt="2단계 인증 QR 코드" width="180" height="180" /> : null}</div>
                <p className="ad-muted ad-small">QR이 안 찍히면 직접 입력: <code className="ad-code">{enroll ? enroll.secret : ""}</code></p>
              </>
            ) : <p className="ad-muted">OTP 앱에 보이는 6자리 숫자를 넣어 주세요.</p>}
            <label className="ad-fld">인증 번호<input ref={codeRef} inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={e => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} className="ad-otp" placeholder="000000" /></label>
            {err ? <p className="ad-err" role="alert">{err}</p> : null}
            <button className="ad-btn is-main is-wide" disabled={busy}>{busy ? "확인 중…" : "확인"}</button>
            <button type="button" className="ad-link" onClick={cancel}>다른 계정으로 로그인</button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ───────── 업종 템플릿 ───────── */

/* ───────── 앱 기본값 변경 → 템플릿 반영 대기 (승인하면 새 초안) ─────────
   changelog.json 항목에 newItems 가 있으면, '목록 전체를 저장한' 템플릿 설정에 새 항목을 끝에 추가해야 보인다.
   [승인] → 그 업종의 최신 버전을 복사한 새 초안 + 새 항목만 추가(기존 순서·숨김·이름 그대로). 고객 회사는 건드리지 않음. */
function adApplyItems(config, entry) {
  const c = JSON.parse(JSON.stringify(config || {}));
  (entry.newItems || []).forEach(it => {
    if (!(it.key in c)) return;                       // 템플릿이 이 설정을 저장 안 했으면 기본값이 그대로 따라감
    let v = c[it.key];
    if (v && typeof v === "object" && !Array.isArray(v) && typeof v.$raw === "string") return;
    const list = it.path ? (v && v[it.path]) : v;
    if (!Array.isArray(list)) return;
    if (!list.includes(it.value)) list.push(it.value);
  });
  c.__applied = Array.from(new Set([...(c.__applied || []), entry.id]));
  return c;
}
function AdPending({ rows, role, toast, reload }) {
  const [log, setLog] = useState([]); const [busy, setBusy] = useState(false);
  useEffect(() => { fetch("changelog.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.json()).then(j => setLog((j.entries || []).filter(e => e.id && e.newItems && e.newItems.length))).catch(() => setLog([])); }, []);
  const canEdit = role === "owner" || role === "ops";
  const keys = Array.from(new Set((rows || []).map(r => r.key)));
  const latest = (k) => (rows || []).filter(r => r.key === k && r.status !== "archived").sort((a, b) => b.version - a.version)[0];
  const pend = [];
  log.forEach(e => keys.forEach(k => { const t = latest(k); if (t && !((t.config || {}).__applied || []).includes(e.id) && e.newItems.some(i => i.key in (t.config || {}))) pend.push({ e, k, t }); })); // 그 설정을 저장 안 한 템플릿은 기본값이 그대로 따라감
  const approve = async ({ e, k, t }) => {
    setBusy(true);
    try {
      const v = adChk(await adSb.rpc("nm_admin_new_draft", { p_key: k, p_from: t.version }));
      adChk(await adSb.rpc("nm_admin_save_draft", { p_key: k, p_version: v, p_config: adApplyItems(t.config, e), p_note: "앱 변경 반영: " + e.title }));
      toast(adKind(k) + " 새 초안 v" + v + "을 만들었습니다. 미리보기로 확인하고 발행해 주세요.");
      await reload();
    } catch (x) { toast(adErr(x), true); } finally { setBusy(false); }
  };
  if (!pend.length) return null;
  return (
    <div className="ad-pend">
      <div className="ad-bar"><h3 className="ad-h3">반영 대기 <span className="ad-muted ad-small">앱에 새 메뉴·열이 생겨 템플릿에 추가가 필요한 것 · 고객 회사는 바뀌지 않습니다</span></h3></div>
      <ul>
        {pend.map(p => (
          <li key={p.e.id + p.k}>
            <span className="ad-tag is-draft">{adKind(p.k)} v{p.t.version}</span>
            <b>{p.e.title}</b>
            <span className="ad-muted ad-small">{(p.e.newItems || []).map(i => i.label || i.value).join(", ")} 추가</span>
            {canEdit ? <button className="ad-btn" disabled={busy} onClick={() => approve(p)}>승인 → 새 초안</button> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AdTemplates({ role, toast }) {
  const [rows, setRows] = useState(null); const [err, setErr] = useState("");
  const [kind, setKind] = useState("mfg"); const [sel, setSel] = useState(null);
  const [text, setText] = useState(""); const [note, setNote] = useState(""); const [busy, setBusy] = useState(false);
  const canEdit = role === "owner" || role === "ops";
  const [cos, setCos] = useState(null); const [from, setFrom] = useState("");
  const loadCos = () => { if (cos) return; adSb.rpc("nm_admin_companies").then(r => setCos(adChk(r) || [])).catch(() => setCos([])); };
  const importFrom = async () => { if (!from) return; const c = (cos || []).find(x => x.id === from);
    if (!(await nmAsk({ title: "화면 설정 불러오기", message: `'${c ? c.name : ""}' 의 화면 설정으로 이 초안 내용을 바꾸시겠습니까?\n저장 전까지는 반영되지 않습니다.`, confirmLabel: "불러오기" }))) return;
    run(async () => { const cfg = adChk(await adSb.rpc("nm_admin_company_settings", { p_company: from })); setText(JSON.stringify(cfg || {}, null, 2)); if (!note) setNote((c ? c.name : "") + " 화면 기준"); }, "불러왔습니다. 확인 후 저장해 주세요."); };

  const load = async (keepSel) => {
    try {
      const d = adChk(await adSb.from("nm_templates").select("key,version,status,config,note,created_at,published_at").order("version", { ascending: false }));
      setRows(d || []); setErr("");
      if (keepSel) { const t = (d || []).find(r => r.key === keepSel.key && r.version === keepSel.version); pick(t || null); }
    } catch (x) { setErr(adErr(x)); setRows([]); }
  };
  useEffect(() => { load(); }, []);
  /* 실제 앱 화면을 템플릿 편집 모드로 열기 — 그 탭에서 바꾼 화면 설정이 이 초안에 자동 저장됨 */
  const openLive = () => { if (!cur) return; window.open("dashboard.html?tpl=" + encodeURIComponent(cur.key) + "&v=" + cur.version + "&label=" + encodeURIComponent(adKind(cur.key)), "_blank"); toast("새 탭에서 편집하세요. 돌아오면 내용이 새로고침됩니다."); };
  const selRef = useRef(null); selRef.current = sel;
  const dirtyRef = useRef(false);
  useEffect(() => { const fn = () => { if (!dirtyRef.current && selRef.current) load(selRef.current); }; window.addEventListener("focus", fn); return () => window.removeEventListener("focus", fn); }, []);
  const pick = (t) => { setSel(t ? { key: t.key, version: t.version } : null); setText(t ? JSON.stringify(t.config || {}, null, 2) : ""); setNote(t ? (t.note || "") : ""); };

  const list = (rows || []).filter(r => r.key === kind);
  const cur = sel && (rows || []).find(r => r.key === sel.key && r.version === sel.version);
  const live = (k) => (rows || []).find(r => r.key === k && r.status === "published");
  let parsed = null, jsonErr = "";
  try { parsed = text.trim() ? JSON.parse(text) : {}; if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) { jsonErr = "{ } 모양이어야 합니다."; parsed = null; } } catch (x) { jsonErr = "JSON 형식 오류: " + x.message; }
  const dirty = cur && cur.status === "draft" && (JSON.stringify(cur.config || {}) !== JSON.stringify(parsed || {}) || (cur.note || "") !== note);
  dirtyRef.current = !!dirty;

  const run = async (fn, msg) => { setBusy(true); try { const r = await fn(); toast(msg); return r; } catch (x) { toast(adErr(x), true); return null; } finally { setBusy(false); } };
  const newDraft = () => run(async () => { const v = adChk(await adSb.rpc("nm_admin_new_draft", { p_key: kind, p_from: cur ? cur.version : (live(kind) ? live(kind).version : null) })); await load({ key: kind, version: v }); }, "새 초안을 만들었습니다.");
  const save = () => { if (!parsed) return; run(async () => { adChk(await adSb.rpc("nm_admin_save_draft", { p_key: cur.key, p_version: cur.version, p_config: parsed, p_note: note || null })); await load(sel); }, "저장했습니다."); };
  const publish = async () => { if (dirty) { toast("먼저 저장해 주세요", true); return; } if (!(await nmAsk({ title: "템플릿 발행", message: `${adKind(cur.key)} v${cur.version} 을 발행하시겠습니까?\n이 업종으로 새로 만드는 회사부터 적용됩니다.`, confirmLabel: "발행" }))) return; run(async () => { adChk(await adSb.rpc("nm_publish_template", { p_key: cur.key, p_version: cur.version })); await load(sel); }, "발행했습니다"); };
  const remove = async () => { if (!(await nmAsk({ title: "초안 삭제", message: `v${cur.version} 초안을 지우시겠습니까?`, confirmLabel: "삭제", danger: true }))) return; run(async () => { adChk(await adSb.rpc("nm_admin_delete_draft", { p_key: cur.key, p_version: cur.version })); await load(); pick(null); }, "초안을 지웠습니다."); };

  return (
    <>
    <AdPending rows={rows} role={role} toast={toast} reload={() => load(sel)} />
    <section className="ad-tpl">
      <aside className="ad-kinds" aria-label="업종">
        {AD_KINDS.map(k => { const p = live(k.key); return (
          <button key={k.key} className={"ad-kind" + (kind === k.key ? " is-on" : "")} onClick={() => { setKind(k.key); pick(null); }}>
            <b>{k.label}</b><span className="ad-mono">{k.key}</span><em>{p ? "v" + p.version + " 발행 중" : "발행본 없음"}</em>
          </button>); })}
      </aside>
      <div className="ad-tpl-main">
        <div className="ad-bar">
          <h2 className="ad-h2">{adKind(kind)} <span className="ad-mono ad-muted">{kind}</span></h2>
          {canEdit ? <button className="ad-btn" onClick={newDraft} disabled={busy}>+ 새 버전 {cur ? `(v${cur.version} 복사)` : live(kind) ? `(v${live(kind).version} 복사)` : "(빈 설정)"}</button> : null}
        </div>
        {err ? <p className="ad-err">{err}</p> : null}
        {rows === null ? <p className="ad-muted">불러오는 중…</p> : !list.length ? <p className="ad-empty">아직 버전이 없습니다. 발행본이 없으면 이 업종 회사는 <b>기본(default)</b> 발행본을 받고, 그것도 없으면 빈 설정으로 시작합니다.</p> : (
          <table className="ad-tbl">
            <thead><tr><th>버전</th><th>상태</th><th>메모</th><th>만든 때</th><th>발행한 때</th></tr></thead>
            <tbody>{list.map(t => (
              <tr key={t.version} className={cur && cur.version === t.version && cur.key === t.key ? "is-sel" : ""} onClick={() => pick(t)} tabIndex={0} onKeyDown={e => e.key === "Enter" && pick(t)}>
                <td className="ad-mono">v{t.version}</td><td><span className={"ad-tag is-" + t.status}>{AD_STATUS[t.status]}</span></td>
                <td>{t.note || ""}</td><td>{adDate(t.created_at)}</td><td>{adDate(t.published_at)}</td>
              </tr>))}</tbody>
          </table>
        )}
        {cur ? (
          <div className="ad-editor">
            <div className="ad-bar">
              <h3 className="ad-h3">v{cur.version} · {AD_STATUS[cur.status]}{cur.status !== "draft" ? " (읽기 전용 — 고치려면 새 버전)" : ""}</h3>
              <div className="ad-acts">
                {canEdit && cur.status === "draft" ? <button className="ad-btn" onClick={remove} disabled={busy}>초안 삭제</button> : null}
                {canEdit && cur.status === "draft" ? <button className="ad-btn is-main" onClick={openLive} disabled={busy || dirty}>화면에서 편집</button> : null}
                {canEdit && cur.status === "draft" ? <button className="ad-btn" onClick={save} disabled={busy || !dirty || !parsed}>저장</button> : null}
                {role === "owner" && cur.status !== "published" ? <button className="ad-btn is-main" onClick={publish} disabled={busy || !parsed}>발행</button> : null}
              </div>
            </div>
            <label className="ad-fld">메모<input value={note} onChange={e => setNote(e.target.value)} readOnly={cur.status !== "draft" || !canEdit} placeholder="무엇을 바꿨는지" /></label>
            {canEdit && cur.status === "draft" ? (
              <div className="ad-import">
                <span>회사 화면 가져오기</span>
                <select value={from} onFocus={loadCos} onMouseDown={loadCos} onChange={e => setFrom(e.target.value)} aria-label="화면을 가져올 회사">
                  <option value="">{cos === null ? "회사 고르기" : cos.length ? "회사 고르기" : "회사 없음"}</option>
                  {(cos || []).map(c => <option key={c.id} value={c.id}>{c.name}{c.ceo ? ` · ${c.ceo}` : ""}</option>)}
                </select>
                <button className="ad-btn" onClick={importFrom} disabled={busy || !from}>가져오기</button>
              </div>
            ) : null}
            <label className="ad-fld"><span>화면 설정 (JSON){parsed ? <span className="ad-muted ad-small" style={{ fontWeight: 400 }}> · {Object.keys(parsed).length}칸</span> : null}</span>
              <textarea className="ad-json" spellCheck={false} value={text} onChange={e => setText(e.target.value)} readOnly={cur.status !== "draft" || !canEdit} rows={16} />
            </label>
            {jsonErr ? <p className="ad-err">{jsonErr}</p> : <p className="ad-muted ad-small">키 = 화면 설정 저장 이름(예: <code className="ad-code">nonamed.nav.cfg.v1</code> 메뉴, <code className="ad-code">nonamed.purchase.listCols.v1</code> 매입 목록 열). 직접 고치기보다 <b>[화면에서 편집]</b>으로 실제 화면을 보며 바꾸세요(바꾸면 이 초안에 자동 저장). 회사를 만들 때 한 번 복사되고, 이미 만든 회사에는 바뀌지 않습니다. 대시보드 배치는 사람마다 따로라 템플릿에 넣지 않습니다.</p>}
          </div>
        ) : list.length ? <p className="ad-muted">버전을 누르면 내용을 보고 고칠 수 있습니다.</p> : null}
        {kind === "default" ? <AdChangelog /> : null}
      </div>
    </section>
    </>
  );
}


/* ───────── 앱 기본값 변경 이력 (changelog.json — Claude가 화면을 바꿀 때마다 추가) ───────── */
function AdChangelog() {
  const [log, setLog] = useState(null); const [err, setErr] = useState(""); const [all, setAll] = useState(false);
  useEffect(() => { fetch("changelog.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.json()).then(j => setLog(j.entries || [])).catch(() => { setErr("이력을 불러오지 못했습니다."); setLog([]); }); }, []);
  const shown = (log || []).slice(0, all ? 999 : 8);
  return (
    <div className="ad-log">
      <div className="ad-bar"><h3 className="ad-h3">앱 기본값 변경 이력 <span className="ad-muted ad-small">모든 회사 공통 화면 · Claude가 바꿀 때마다 추가</span></h3></div>
      {err ? <p className="ad-err">{err}</p> : null}
      {log === null ? <p className="ad-muted">불러오는 중…</p> : !log.length ? <p className="ad-empty">이력이 없습니다</p> : (
        <ol className="ad-log-list">
          {shown.map((e, i) => (
            <li key={i} className="ad-log-item">
              <div className="ad-log-h"><span className="ad-mono ad-small">{e.date}</span><span className={"ad-tag is-" + (e.area === "고객 화면" ? "published" : e.area === "운영자 화면" ? "draft" : "archived")}>{e.area}</span><b>{e.title}</b></div>
              {e.screens && e.screens.length ? <div className="ad-log-sc">{e.screens.map(x => <span key={x}>{x}</span>)}</div> : null}
              <ul>{(e.items || []).map((t, j) => <li key={j}>{t}</li>)}</ul>
            </li>
          ))}
        </ol>
      )}
      {log && log.length > 8 ? <button className="ad-link" onClick={() => setAll(a => !a)}>{all ? "접기" : "이전 이력 " + (log.length - 8) + "건 더 보기"}</button> : null}
    </div>
  );
}

/* ───────── 회사 ───────── */
function AdCompanies() {
  const [rows, setRows] = useState(null); const [err, setErr] = useState(""); const [q, setQ] = useState("");
  useEffect(() => { adSb.rpc("nm_admin_companies").then(r => { setRows(adChk(r) || []); }).catch(x => { setErr(adErr(x)); setRows([]); }); }, []);
  const shown = useMemo(() => (rows || []).filter(c => !q.trim() || [c.name, c.ceo, c.biz, c.biz_type].join(" ").toLowerCase().includes(q.trim().toLowerCase())), [rows, q]);
  return (
    <section>
      <div className="ad-bar">
        <h2 className="ad-h2">회사 <span className="ad-muted">{rows ? rows.length : ""}</span></h2>
        <input className="ad-search" placeholder="회사명·대표자·사업자번호 검색" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <p className="ad-muted ad-small">회사 기본 정보만 보입니다. 고객의 거래 데이터는 고객 동의 없이는 볼 수 없습니다</p>
      {err ? <p className="ad-err">{err}</p> : null}
      {rows === null ? <p className="ad-muted">불러오는 중…</p> : !shown.length ? <p className="ad-empty">{rows.length ? "검색 결과가 없습니다" : "아직 가입한 회사가 없습니다"}</p> : (
        <div className="ad-scroll"><table className="ad-tbl">
          <thead><tr><th>회사명</th><th>대표자</th><th>사업자번호</th><th>업종 템플릿</th><th>구성원</th><th>만든 때</th><th>무료 체험 끝</th></tr></thead>
          <tbody>{shown.map(c => (
            <tr key={c.id}><td><b>{c.name}</b></td><td>{c.ceo || "-"}</td><td className="ad-mono">{c.biz || "-"}</td>
              <td>{c.template_key ? `${adKind(c.template_key)} v${c.template_version}` : <span className="ad-muted">없음</span>}</td>
              <td className="ad-num">{c.members}</td><td>{adDate(c.created_at)}</td><td>{adDate(c.trial_end)}</td></tr>))}</tbody>
        </table></div>
      )}
    </section>
  );
}

/* ───────── 감사 기록 ───────── */
function AdAudit({ role }) {
  const [rows, setRows] = useState(null); const [err, setErr] = useState("");
  useEffect(() => {
    if (role !== "owner") { setRows([]); return; }
    adSb.from("nm_audit_log").select("*").order("at", { ascending: false }).limit(300).then(r => setRows(adChk(r) || [])).catch(x => { setErr(adErr(x)); setRows([]); });
  }, [role]);
  if (role !== "owner") return <p className="ad-empty">감사 기록은 최고관리자만 볼 수 있습니다.</p>;
  return (
    <section>
      <div className="ad-bar"><h2 className="ad-h2">감사 기록 <span className="ad-muted">최근 300건</span></h2></div>
      <p className="ad-muted ad-small">추가만 되고 고치거나 지울 수 없는 기록입니다.</p>
      {err ? <p className="ad-err">{err}</p> : null}
      {rows === null ? <p className="ad-muted">불러오는 중…</p> : !rows.length ? <p className="ad-empty">기록이 없습니다</p> : (
        <div className="ad-scroll"><table className="ad-tbl">
          <thead><tr><th>때</th><th>누가</th><th>무엇을</th><th>내용</th></tr></thead>
          <tbody>{rows.map(a => (
            <tr key={a.id}><td>{adDate(a.at)}</td><td>{a.actor_email || "-"}</td><td>{AD_ACTION[a.action] || a.action}</td>
              <td className="ad-mono ad-small">{a.detail ? JSON.stringify(a.detail) : ""}</td></tr>))}</tbody>
        </table></div>
      )}
    </section>
  );
}

/* ───────── 운영자 ───────── */
function AdStaff() {
  const [rows, setRows] = useState(null); const [err, setErr] = useState("");
  useEffect(() => { adSb.from("nm_staff").select("email,role,active,created_at").order("created_at").then(r => setRows(adChk(r) || [])).catch(x => { setErr(adErr(x)); setRows([]); }); }, []);
  return (
    <section>
      <div className="ad-bar"><h2 className="ad-h2">운영자</h2></div>
      <p className="ad-muted ad-small">운영자 추가는 지금은 Supabase SQL로 합니다 (step4_admin.sql 의 "운영자 등록" 부분에 이메일만 바꿔 실행). 역할: 최고관리자 · 운영 · 고객지원 · 영업.</p>
      {err ? <p className="ad-err">{err}</p> : null}
      {rows === null ? <p className="ad-muted">불러오는 중…</p> : (
        <table className="ad-tbl">
          <thead><tr><th>이메일</th><th>역할</th><th>상태</th><th>등록한 때</th></tr></thead>
          <tbody>{rows.map(s => <tr key={s.email}><td>{s.email}</td><td>{AD_ROLE[s.role] || s.role}</td><td>{s.active ? "사용" : "중지"}</td><td>{adDate(s.created_at)}</td></tr>)}</tbody>
        </table>
      )}
    </section>
  );
}


/* ───────── 화면 미리보기 (기본값 · 업종별) ───────── */
const PV_PAGES = [["dashboard.html", "대시보드"], ["매출관리.html", "매출"], ["매입관리.html", "매입"], ["거래처등록.html", "거래처"], ["품목리스트.html", "품목"], ["입출금관리.html", "입출금"], ["세금관리.html", "세금"]];
function AdPreview({ role }) {
  const [rows, setRows] = useState([]);
  const [sel, setSel] = useState("__default");
  const [ver, setVer] = useState({});
  const [page, setPage] = useState("dashboard.html");
  const [dev, setDev] = useState("pc");
  const [nonce, setNonce] = useState(0);
  const boxRef = useRef(null);
  const [boxW, setBoxW] = useState(900);
  const canEdit = role === "owner" || role === "ops";
  const load = () => adSb.from("nm_templates").select("key,version,status").order("version", { ascending: false }).then(r => setRows(adChk(r) || [])).catch(() => setRows([]));
  useEffect(() => { load(); }, []);
  useEffect(() => { const fn = () => { load(); setNonce(n => n + 1); }; window.addEventListener("focus", fn); return () => window.removeEventListener("focus", fn); }, []);
  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth)); ro.observe(el); setBoxW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  const versOf = (k) => rows.filter(r => r.key === k);
  const defVer = (k) => { const vs = versOf(k); const p = vs.find(r => r.status === "published"); return p ? p.version : vs[0] ? vs[0].version : null; };
  const curVer = sel === "__default" ? null : (ver[sel] != null ? ver[sel] : defVer(sel));
  const curRow = rows.find(r => r.key === sel && r.version === curVer);
  const label = sel === "__default" ? "기본값" : adKind(sel);
  const src = sel === "__default" || curVer == null
    ? page + "?demo=1&embed=1&n=" + nonce
    : page + "?tplview=" + encodeURIComponent(sel) + "&v=" + curVer + "&label=" + encodeURIComponent(label) + "&embed=1&n=" + nonce;
  const W = dev === "pc" ? 1280 : 390, Hh = dev === "pc" ? 800 : 844;
  const scale = Math.min(1, (boxW - 34) / W);
  const openTab = () => window.open(src.replace("&embed=1", ""), "_blank");
  const edit = () => window.open(page + "?tpl=" + encodeURIComponent(sel) + "&v=" + curVer + "&label=" + encodeURIComponent(label), "_blank");
  return (
    <section className="ad-pv">
      <aside className="ad-kinds" aria-label="미리볼 화면">
        <button className={"ad-kind" + (sel === "__default" ? " is-on" : "")} onClick={() => setSel("__default")}>
          <b>기본값</b><span className="ad-mono">모든 회사</span><em>앱 기본 화면 (Claude가 만드는 화면)</em>
        </button>
        {AD_KINDS.filter(k => k.key !== "default" || versOf("default").length).map(k => {
          const vs = versOf(k.key), d = defVer(k.key), p = vs.find(r => r.status === "published");
          return (
            <button key={k.key} className={"ad-kind" + (sel === k.key ? " is-on" : "")} onClick={() => setSel(k.key)}>
              <b>{k.label}</b><span className="ad-mono">{k.key}</span>
              <em>{p ? "v" + p.version + " 발행 중" : d != null ? "초안 v" + d + "만 있음" : "템플릿 없음 → 기본값과 같음"}</em>
            </button>
          );
        })}
      </aside>
      <div className="ad-pv-main">
        <div className="ad-bar">
          <div className="ad-pv-ctl">
            <h2 className="ad-h2">{label}</h2>
            {sel !== "__default" && versOf(sel).length ? (
              <select className="ad-sel" value={curVer == null ? "" : curVer} onChange={e => setVer(v => ({ ...v, [sel]: Number(e.target.value) }))} aria-label="버전">
                {versOf(sel).map(r => <option key={r.version} value={r.version}>v{r.version} · {AD_STATUS[r.status]}</option>)}
              </select>
            ) : null}
          </div>
          <div className="ad-acts">
            <div className="ad-seg" role="group" aria-label="기기">
              <button className={dev === "pc" ? "is-on" : ""} aria-pressed={dev === "pc"} onClick={() => setDev("pc")}>PC</button>
              <button className={dev === "m" ? "is-on" : ""} aria-pressed={dev === "m"} onClick={() => setDev("m")}>휴대폰</button>
            </div>
            <button className="ad-btn" onClick={() => setNonce(n => n + 1)}>새로고침</button>
            <button className="ad-btn" onClick={openTab}>새 탭에서 크게</button>
            {canEdit && curRow && curRow.status === "draft" ? <button className="ad-btn is-main" onClick={edit}>화면에서 편집</button> : null}
          </div>
        </div>
        <nav className="ad-pv-pages" aria-label="화면">
          {PV_PAGES.map(([f, n]) => <button key={f} className={"ad-tab" + (page === f ? " is-on" : "")} onClick={() => setPage(f)}>{n}</button>)}
        </nav>
        <p className="ad-muted ad-small">{sel === "__default" ? "모든 회사의 기본 화면입니다. 업종 템플릿이 없거나 비어 있으면 이 화면으로 시작합니다." : curVer == null ? "이 업종은 템플릿이 없어서 기본값과 같은 화면으로 시작합니다." : "이 업종으로 가입하면 이 화면으로 시작합니다" + (curRow && curRow.status !== "published" ? " (발행해야 적용됩니다)" : "") + "."} 데이터는 견본이고, 미리보기 안에서 바꾼 건 저장되지 않습니다. 다른 탭에서 편집하고 돌아오면 자동으로 새로고침됩니다.</p>
        <div className="ad-pv-box" ref={boxRef}>
          <div className="ad-pv-frame" style={{ width: W * scale, height: Hh * scale }}>
            <iframe key={src + dev} title={label + " 화면 미리보기"} src={src} style={{ width: W, height: Hh, transform: "scale(" + scale + ")" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 콘솔 ───────── */
const AD_TABS = [{ key: "pv", label: "화면 미리보기" }, { key: "tpl", label: "업종 템플릿" }, { key: "co", label: "회사" }, { key: "audit", label: "감사 기록" }, { key: "staff", label: "운영자" }];
function AdConsole({ me, onOut }) {
  const [tab, setTab] = useState(() => { const h = location.hash.slice(1); return AD_TABS.some(t => t.key === h) ? h : "pv"; });
  const [msg, setMsg] = useState(null);
  const toast = (text, bad) => { setMsg({ text, bad, at: Date.now() }); };
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(null), 3200); return () => clearTimeout(t); }, [msg]);
  const go = (k) => { setTab(k); history.replaceState(null, "", "#" + k); };
  return (
    <div className="ad-app">
      <header className="ad-top">
        <div className="ad-brand">n.<span>운영자</span></div>
        <nav className="ad-tabs" role="tablist">{AD_TABS.map(t => <button key={t.key} role="tab" aria-selected={tab === t.key} className={"ad-tab" + (tab === t.key ? " is-on" : "")} onClick={() => go(t.key)}>{t.label}</button>)}</nav>
        <div className="ad-me"><span>{me.email}</span><em>{AD_ROLE[me.role] || me.role}</em><button className="ad-btn" onClick={onOut}>로그아웃</button></div>
      </header>
      <main className="ad-main">
        {tab === "pv" ? <AdPreview role={me.role} /> : tab === "tpl" ? <AdTemplates role={me.role} toast={toast} /> : tab === "co" ? <AdCompanies /> : tab === "audit" ? <AdAudit role={me.role} /> : <AdStaff />}
      </main>
      {msg ? <div className={"ad-toast" + (msg.bad ? " is-bad" : "")} role="status">{msg.text}</div> : null}
    </div>
  );
}

function AdminApp() {
  const [me, setMe] = useState(null);
  const out = async () => { try { await adSb.auth.signOut({ scope: "local" }); } catch (e) {} setMe(null); history.replaceState(null, "", location.pathname); };
  return me ? <AdConsole me={me} onOut={out} /> : <AdGate onReady={setMe} />;
}

ReactDOM.createRoot(document.getElementById("app")).render(<AdminApp />);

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
