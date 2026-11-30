/* nm-auth.js — Supabase 로그인·회사 연동 (3단계)
   모든 화면에서 supabase-js · supabase-config.js 다음, babel 스크립트 전에 로드.
   화면 코드(account.jsx 등)는 기존처럼 localStorage 캐시(nonamed.session.v1 / nonamed.companies.v1)를 읽고,
   이 파일이 로그인할 때·화면을 열 때마다 서버(nm_* 표)에서 그 캐시를 다시 채운다. */
(function () {
  var cfg = window.NM_SUPABASE || {};
  var LS_SESSION = "nonamed.session.v1", LS_COMP = "nonamed.companies.v1", ALIVE = "nonamed.sessionAlive.v1";
  var page = decodeURIComponent(location.pathname.split("/").pop() || "");
  var isAuthPage = /^(login|signup)\.html$/.test(page);
  var base = cfg.siteUrl || location.href.split("#")[0].split("?")[0].replace(/[^/]*$/, "");

  /* ── 화면 보기 모드 ──────────────────────────────────────────
     실제 사이트(github.io, 또는 supabase-config.js 의 liveHosts)가 아니면 서버에 연결하지 않고
     이 브라우저 안에서만 가입·로그인·회사 만들기가 돌아가게 한다. 화면 확인용. */
  var live = /\.github\.io$/.test(location.hostname) || (cfg.liveHosts || []).indexOf(location.hostname) >= 0;
  if (!live) {
    var P_USERS = "nonamed.preview.users.v1";
    var pRd = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
    var pWr = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    var pEmit = function () { window.dispatchEvent(new CustomEvent("nonamed:account")); };
    var pWait = function () { return new Promise(function (r) { setTimeout(r, 450); }); };
    var pCode = function () { var used = pRd(LS_COMP, []).map(function (c) { return String(c.invite || ""); }), s; do { s = String(Math.floor(Math.random() * 1e6)); while (s.length < 6) s = "0" + s; } while (used.indexOf(s) >= 0); return s; }; // 회사 코드: 6자리 숫자
    var pSync = function () {
      var s = pRd(LS_SESSION, null); if (!s || !s.id) return null;
      var comps = pRd(LS_COMP, []);
      var mine = comps.filter(function (c) { return (c.members || []).some(function (m) { return m.userId === s.id; }); });
      var cur = mine.filter(function (c) { return c.id === s.companyId; })[0] || mine[0] || null;
      var me = cur ? cur.members.filter(function (m) { return m.userId === s.id; })[0] : null;
      s = Object.assign({}, s, { companyId: cur ? cur.id : null, company: cur ? cur.name : "", role: me ? me.role : null });
      pWr(LS_SESSION, s); pEmit(); return s;
    };
    var pLogin = function (u, keep) {
      pWr(LS_SESSION, { id: u.id, email: u.email, username: u.username, ceo: u.name || u.username || u.email.split("@")[0], phone: u.phone || "", at: Date.now(), keep: !!keep, exp: keep ? Date.now() + 30 * 864e5 : null });
      try { if (keep) sessionStorage.removeItem(ALIVE); else sessionStorage.setItem(ALIVE, "1"); } catch (e) {}
    };
    var pJoin = function (code) {
      var s = pRd(LS_SESSION, {}), comps = pRd(LS_COMP, []);
      var norm = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
      var c = comps.filter(function (x) { return String(x.invite).replace(/-/g, "") === norm; })[0];
      if (!c) throw new Error("일치하는 회사가 없습니다");
      if (!c.members.some(function (m) { return m.userId === s.id; })) c.members.push({ userId: s.id, name: s.ceo || s.username, email: s.email, role: "일반", joined: new Date().toISOString() });
      pWr(LS_COMP, comps.map(function (x) { return x.id === c.id ? c : x; }));
      pWr(LS_SESSION, Object.assign({}, s, { companyId: c.id }));
      return pSync();
    };
    window.nmAuth = {
      on: true, preview: true, sb: null, recovery: false,
      errMsg: function (e) {
        var m = String((e && e.message) || e || "");
        if (/USERNAME_TAKEN/.test(m)) return "이미 사용 중인 아이디입니다.";
        if (/EMAIL_TAKEN/.test(m)) return "이미 가입된 이메일입니다. 로그인하거나 비밀번호를 재설정해 주세요.";
        if (/NOT_VERIFIED/.test(m)) return "이메일 인증이 아직 안 됐습니다. 받은 메일의 링크를 누른 뒤 로그인해 주세요.";
        if (/BAD_LOGIN/.test(m)) return "이메일(아이디) 또는 비밀번호가 올바르지 않습니다.";
        if (/일치하는 회사가 없습니다/.test(m)) return "일치하는 회사가 없습니다. 초대코드를 다시 확인해 주세요.";
        return m || "알 수 없는 오류가 발생했습니다.";
      },
      sync: async function () { return pSync(); },
      getSession: async function () { var s = pRd(LS_SESSION, null); return s && s.id ? s : null; },
      signUp: async function (f) {
        await pWait();
        var users = pRd(P_USERS, []), em = String(f.email).trim().toLowerCase(), un = String(f.username || "").trim().toLowerCase();
        if (un && users.some(function (u) { return u.username === un; })) throw new Error("USERNAME_TAKEN");
        if (users.some(function (u) { return u.email === em; })) throw new Error("EMAIL_TAKEN");
        var u = { id: "pv-" + Date.now().toString(36), email: em, username: un, name: f.name || "", phone: f.phone || "", pw: f.pw, invite: f.invite || "", verified: false };
        pWr(P_USERS, users.concat([u]));
        return { needConfirm: true }; // 인증 메일 발송 화면으로
      },
      signIn: async function (idOrEmail, pw, keep) {
        await pWait();
        var k = String(idOrEmail).trim().toLowerCase();
        var u = pRd(P_USERS, []).filter(function (x) { return (x.email === k || x.username === k) && x.pw === pw; })[0];
        if (!u) throw new Error("BAD_LOGIN");
        if (!u.verified) throw new Error("NOT_VERIFIED");
        pLogin(u, keep);
        var s0 = pSync();
        if (s0 && !s0.companyId && u.invite) { try { pJoin(u.invite); } catch (e) {} s0 = pSync(); }
        return s0;
      },
      resetPw: async function () { await pWait(); },
      resend: async function () { await pWait(); },
      verify: function (email) { var em = String(email || "").trim().toLowerCase(); pWr(P_USERS, pRd(P_USERS, []).map(function (u) { return u.email === em ? Object.assign({}, u, { verified: true }) : u; })); },
      updatePw: async function () { await pWait(); },
      signOut: async function () { try { localStorage.removeItem(LS_SESSION); sessionStorage.removeItem(ALIVE); } catch (e) {} location.href = "login.html"; },
      createCompany: async function (f) {
        await pWait();
        var s = pRd(LS_SESSION, {}), comps = pRd(LS_COMP, []);
        var c = { id: "C-" + Date.now().toString(36).toUpperCase(), name: String(f.name || "").trim(), ceo: f.ceo || "", biz: f.biz || "", phone: f.phone || "", owner: s.id, invite: pCode(),
          applicant: f.applicant || "", bizType: f.type || "", bizItem: f.item || "", founded: f.founded || "", addr: f.addr || "", addr2: f.addr2 || "",
          created: new Date().toISOString(), trialEnd: new Date(Date.now() + 7 * 864e5).toISOString(), billing: null, perms: null,
          members: [{ userId: s.id, name: f.ceo || s.ceo || s.username, email: s.email, role: "관리자", joined: new Date().toISOString() }] };
        pWr(LS_COMP, comps.concat([c])); pWr(LS_SESSION, Object.assign({}, s, { companyId: c.id }));
        return pSync();
      },
      joinCompany: async function (code) { await pWait(); return pJoin(code); },
      saveCompany: async function () { return pSync(); }
    };
    /* 앱 화면: 로그인 안 했으면 로그인 화면으로 */
    if (!isAuthPage) { var ps = pRd(LS_SESSION, null); if (!ps || !ps.id) { location.replace("login.html"); return; } }
    /* 화면 보기 모드 표시 */
    var badge = function () {
      if (document.getElementById("nm-preview-badge")) return;
      var b = document.createElement("div"); b.id = "nm-preview-badge";
      b.textContent = "화면 보기 모드 · 서버에 저장되지 않아요";
      b.setAttribute("style", "position:fixed;right:12px;top:12px;z-index:9999;padding:6px 12px;border-radius:999px;background:#1F1A14;color:#FBF8F2;font:500 12px 'IBM Plex Sans KR',system-ui,sans-serif;opacity:.88;pointer-events:none");
      document.body.appendChild(b);
    };
    if (document.body) badge(); else document.addEventListener("DOMContentLoaded", badge);
    return;
  }

  var sb = null;
  if (cfg.url && cfg.anonKey && window.supabase && window.supabase.createClient) {
    sb = window.supabase.createClient(cfg.url, cfg.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "nonamed.sb.auth" }
    });
  } else {
    console.warn("[nonamed] Supabase 설정이 없어 브라우저 저장 모드로 동작합니다.");
  }

  function rd(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function emit() { window.dispatchEvent(new CustomEvent("nonamed:account")); }
  function clearLocal() {
    try { localStorage.removeItem(LS_SESSION); localStorage.removeItem(LS_COMP); sessionStorage.removeItem(ALIVE); } catch (e) {}
  }

  /* Supabase 오류 → 한국어 문구 */
  function errMsg(err) {
    var m = String((err && (err.message || err.error_description)) || err || "");
    if (/Invalid login credentials/i.test(m)) return "이메일 또는 비밀번호가 올바르지 않습니다.";
    if (/Email not confirmed/i.test(m)) return "이메일 인증이 아직 안 됐습니다. 받은 메일의 링크를 누른 뒤 로그인해 주세요.";
    if (/already registered|already been registered|User already exists/i.test(m)) return "이미 가입된 이메일입니다. 로그인하거나 비밀번호를 재설정해 주세요.";
    if (/Password should be at least/i.test(m)) return "비밀번호가 너무 짧습니다.";
    if (/NM_JOIN_LOCKED/.test(m)) return "회사 코드를 여러 번 틀렸어요. 10분 뒤 다시 시도해 주세요.";
    if (/rate limit|For security purposes|too many/i.test(m)) return "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.";
    if (/invalid.*email|Unable to validate email/i.test(m)) return "이메일 형식을 확인해 주세요.";
    if (/Auth session missing|JWT expired|refresh token/i.test(m)) return "로그인이 만료되었습니다. 다시 로그인해 주세요.";
    if (/USERNAME_TAKEN/.test(m)) return "이미 사용 중인 아이디입니다.";
    if (/일치하는 회사가 없습니다/.test(m)) return "일치하는 회사가 없습니다. 회사 코드를 다시 확인해 주세요.";
    if (/Failed to fetch|NetworkError/i.test(m)) return "서버에 연결할 수 없습니다. 인터넷 연결을 확인해 주세요.";
    return m || "알 수 없는 오류가 발생했습니다.";
  }
  function need() { if (!sb) throw new Error("Supabase 설정(supabase-config.js)이 비어 있습니다."); }
  function chk(r) { if (r && r.error) throw r.error; return r ? r.data : null; }

  /* 서버 → localStorage 캐시 */
  async function sync() {
    need();
    var sess = chk(await sb.auth.getSession()).session;
    if (!sess) return null;
    var u = sess.user, meta = u.user_metadata || {};
    var prof = chk(await sb.from("nm_profiles").select("*").eq("id", u.id).maybeSingle());
    var name = (prof && prof.name) || meta.name || meta.username || String(u.email || "").split("@")[0];
    var mine = chk(await sb.from("nm_members").select("company_id").eq("user_id", u.id)) || [];
    var ids = mine.map(function (m) { return m.company_id; });
    var comps = [];
    if (ids.length) {
      var cs = chk(await sb.from("nm_companies").select("*").in("id", ids)) || [];
      var ms = chk(await sb.from("nm_members").select("company_id,user_id,name,email,role,joined_at").in("company_id", ids)) || [];
      comps = cs.map(function (c) {
        return {
          id: c.id, name: c.name, ceo: c.ceo || "", biz: c.biz || "", phone: c.phone || "", owner: c.owner, invite: c.invite,
          created: c.created_at, trialEnd: c.trial_end, billing: c.billing || null, perms: c.perms || null,
          members: ms.filter(function (m) { return m.company_id === c.id; }).map(function (m) {
            return { userId: m.user_id, name: m.name || m.email || "구성원", email: m.email || "", role: m.role, joined: m.joined_at };
          })
        };
      });
    }
    var old = rd(LS_SESSION, {}) || {};
    var cur = comps.filter(function (c) { return c.id === old.companyId; })[0] || comps[0] || null;
    var me = cur ? cur.members.filter(function (m) { return m.userId === u.id; })[0] : null;
    var s = {
      id: u.id, email: u.email, username: (prof && prof.username) || meta.username || "", ceo: name, phone: (prof && prof.phone) || meta.phone || "", at: old.at || Date.now(), keep: !!old.keep, exp: old.exp || null,
      companyId: cur ? cur.id : null, company: cur ? cur.name : "", role: me ? me.role : null
    };
    wr(LS_COMP, comps); wr(LS_SESSION, s); emit();
    return s;
  }

  function markLogin(keep) {
    wr(LS_SESSION, { at: Date.now(), keep: !!keep, exp: keep ? Date.now() + 30 * 864e5 : null });
    try { if (keep) sessionStorage.removeItem(ALIVE); else sessionStorage.setItem(ALIVE, "1"); } catch (e) {}
  }

  /* 첫 로그인 설정: 사장님 가입(회사 정보 있음) → 회사 생성 / 직원 가입(초대코드 있음) → 자동 합류.
     초대코드가 틀리면 조용히 넘어가고, 화면의 회사 선택 창에서 다시 입력받는다. */
  async function createCompanyFromMeta(meta) {
    if (!meta) return false;
    if (meta.company) {
      chk(await sb.rpc("nm_create_company", { p_name: meta.company, p_ceo: meta.name || null, p_biz: meta.biz || null, p_phone: meta.phone || null }));
      return true;
    }
    if (meta.invite) {
      try { chk(await sb.rpc("nm_join_company", { p_code: String(meta.invite) })); return true; }
      catch (e) { console.warn("[nonamed] 초대코드 자동 합류 실패:", errMsg(e)); return false; }
    }
    return false;
  }

  /* 메일 인증 링크로 생긴 로그인 상태를 이어받음 (링크를 연 탭, 그리고 가입하던 원래 탭 둘 다) */
  async function adopt() {
    need();
    var ss = chk(await sb.auth.getSession()).session;
    if (!ss) return null;
    var cur = rd(LS_SESSION, null);
    if (!(cur && cur.id === ss.user.id)) markLogin(false);
    else { try { if (!cur.keep) sessionStorage.setItem(ALIVE, "1"); } catch (e) {} }
    var s = await sync();
    if (s && !s.companyId && await createCompanyFromMeta(ss.user.user_metadata)) s = await sync();
    return s;
  }

  /* 이메일 또는 아이디로 로그인: 아이디면 가입 이메일을 찾아서 로그인 */
  async function signIn(idOrEmail, pw, keep) {
    need();
    var email = String(idOrEmail).trim();
    if (email.indexOf("@") < 0) {
      email = chk(await sb.rpc("nm_login_email", { p: email }));
      if (!email) throw new Error("Invalid login credentials");
    }
    var d = chk(await sb.auth.signInWithPassword({ email: email, password: pw }));
    markLogin(keep);
    var s = await sync();
    // 아직 회사가 없으면: 가입 때 적은 회사 정보로 생성(관리자) 또는 초대코드로 합류(일반)
    if (s && !s.companyId && await createCompanyFromMeta(d.user && d.user.user_metadata)) s = await sync();
    return s;
  }

  async function signUp(f) {
    need();
    if (f.username && chk(await sb.rpc("nm_username_taken", { p: f.username }))) throw new Error("USERNAME_TAKEN");
    var d = chk(await sb.auth.signUp({
      email: String(f.email).trim(), password: f.pw,
      options: { data: { name: f.name || f.username || "", username: f.username || "", phone: f.phone || "", company: f.company || "", biz: f.biz || "", invite: f.invite || "" }, emailRedirectTo: base + "login.html?verified=1" }
    }));
    // 이메일 인증을 켜 둔 경우 이미 가입된 이메일이면 identities 가 비어서 온다
    if (d.user && d.user.identities && d.user.identities.length === 0) throw new Error("User already registered");
    if (!d.session) return { needConfirm: true };
    markLogin(false);
    await sync();
    await createCompanyFromMeta(d.user && d.user.user_metadata);
    await sync();
    return { needConfirm: false };
  }

  async function resetPw(email) {
    need();
    chk(await sb.auth.resetPasswordForEmail(String(email).trim(), { redirectTo: base + "login.html?reset=1" }));
  }
  async function resend(email) {
    need();
    chk(await sb.auth.resend({ type: "signup", email: String(email).trim(), options: { emailRedirectTo: base + "login.html?verified=1" } }));
  }
  async function updatePw(pw) { need(); chk(await sb.auth.updateUser({ password: pw })); }

  async function signOut() {
    // scope:"local" — 이 브라우저만 로그아웃 (같은 계정의 trade-system 로그인은 유지)
    try { if (sb) await sb.auth.signOut({ scope: "local" }); } catch (e) {}
    clearLocal();
    location.href = "login.html";
  }

  async function createCompany(f) {
    need();
    var c = chk(await sb.rpc("nm_create_company", { p_name: String(f.name || "").trim(), p_ceo: f.ceo || null, p_biz: f.biz || null, p_phone: f.phone || null, p_kind: f.kind || null }));
    var row = Array.isArray(c) ? c[0] : c;
    /* 추가 회사 정보(신청자·업태/종목·설립일자·주소) — 컬럼은 step3.sql 에서 추가. 없으면 조용히 건너뜀 */
    if (row && row.id) { try { await sb.from("nm_companies").update({ applicant: f.applicant || null, biz_type: f.type || null, biz_item: f.item || null, founded: f.founded || null, addr: f.addr || null, addr2: f.addr2 || null }).eq("id", row.id); } catch (e) {} }
    var s = rd(LS_SESSION, {}) || {}; if (row && row.id) wr(LS_SESSION, Object.assign({}, s, { companyId: row.id }));
    return sync();
  }
  async function joinCompany(code) {
    need();
    var c = chk(await sb.rpc("nm_join_company", { p_code: String(code || "") }));
    var row = Array.isArray(c) ? c[0] : c;
    var s = rd(LS_SESSION, {}) || {}; if (row && row.id) wr(LS_SESSION, Object.assign({}, s, { companyId: row.id }));
    return sync();
  }

  /* 회사 정보·권한·구성원 변경을 서버에 반영 (결제 정보는 5단계 서버 함수만 기록) */
  async function saveCompany(next, prev) {
    need();
    chk(await sb.from("nm_companies").update({
      name: next.name, ceo: next.ceo || null, biz: next.biz || null, phone: next.phone || null, invite: next.invite, perms: next.perms || null
    }).eq("id", next.id));
    var before = (prev && prev.members) || [];
    for (var i = 0; i < next.members.length; i++) {
      var m = next.members[i], p = before.filter(function (x) { return x.userId === m.userId; })[0];
      if (p && p.role !== m.role) chk(await sb.from("nm_members").update({ role: m.role }).eq("company_id", next.id).eq("user_id", m.userId));
    }
    for (var j = 0; j < before.length; j++) {
      var q = before[j];
      if (!next.members.some(function (x) { return x.userId === q.userId; }))
        chk(await sb.from("nm_members").delete().eq("company_id", next.id).eq("user_id", q.userId));
    }
    return sync();
  }

  var recovery = /[?&]reset=1/.test(location.search) || /type=recovery/.test(location.hash);
  if (sb) sb.auth.onAuthStateChange(function (ev) {
    if (ev === "PASSWORD_RECOVERY") { recovery = true; window.nmAuth.recovery = true; window.dispatchEvent(new CustomEvent("nonamed:recovery")); }
  });

  window.nmAuth = {
    sb: sb, on: !!sb, recovery: recovery, errMsg: errMsg,
    sync: sync, adopt: adopt, signIn: signIn, signUp: signUp, resetPw: resetPw, resend: resend, updatePw: updatePw, signOut: signOut,
    createCompany: createCompany, joinCompany: joinCompany, saveCompany: saveCompany,
    getSession: async function () { if (!sb) return null; return chk(await sb.auth.getSession()).session; }
  };

  /* 앱 화면 보호: 로그인 안 했으면 로그인 화면으로, 했으면 회사·권한 캐시 갱신 */
  if (sb && !isAuthPage) {
    var ls = rd(LS_SESSION, null);
    var alive = false; try { alive = !!sessionStorage.getItem(ALIVE); } catch (e) {}
    if (ls && !ls.keep && !alive) { signOut(); return; }           // "로그인 유지" 안 하고 브라우저를 닫았다 연 경우
    if (ls && ls.keep && ls.exp && ls.exp < Date.now()) { signOut(); return; } // 30일 지남
    sb.auth.getSession().then(function (r) {
      if (!r.data || !r.data.session) { clearLocal(); location.replace("login.html"); return; }
      sync().catch(function (e) { console.warn("[nonamed] 동기화 실패:", errMsg(e)); });
    });
  }
})();
