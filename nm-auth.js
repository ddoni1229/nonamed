/* nm-auth.js — Supabase 로그인·회사 연동 (3단계)
   모든 화면에서 supabase-js · supabase-config.js 다음, babel 스크립트 전에 로드.
   화면 코드(account.jsx 등)는 기존처럼 localStorage 캐시(nonamed.session.v1 / nonamed.companies.v1)를 읽고,
   이 파일이 로그인할 때·화면을 열 때마다 서버(nm_* 표)에서 그 캐시를 다시 채운다. */
/* 휴대폰에서 "PC 화면으로 보기": 화면 폭을 1280 으로 잡아 PC 화면 그대로 (이 기기에만, 서버 동기화 안 함) */
(function () {
  try {
    if (localStorage.getItem("nm_desktop_view") === "1") {
      var m = document.querySelector('meta[name="viewport"]');
      var sc = Math.min(1, Math.round(((Math.min(screen.width || 1280, screen.height || 1280)) / 1280) * 1000) / 1000);
      if (m) m.setAttribute("content", "width=1280, initial-scale=" + sc + ", minimum-scale=" + sc);
      document.documentElement.classList.add("nm-desktop-view");
    }
  } catch (e) {}
})();
window.nmDesktopView = {
  on: function () { try { return localStorage.getItem("nm_desktop_view") === "1"; } catch (e) { return false; } },
  phone: function () { var w = Math.min(screen.width || 9999, screen.height || 9999); return w <= 900; },
  set: function (v) {
    try { if (v) localStorage.setItem("nm_desktop_view", "1"); else localStorage.removeItem("nm_desktop_view"); } catch (e) {}
    try { if (window.NmApp && window.NmApp.setDesktop) window.NmApp.setDesktop(!!v); } catch (e) {}
    location.reload();
  }
};
(function () {
  var cfg = window.NM_SUPABASE || {};
  var LS_SESSION = "nonamed.session.v1", LS_COMP = "nonamed.companies.v1", ALIVE = "nonamed.sessionAlive.v1";
  /* 로그인 표시 = 세션 쿠키(만료 없음): 같은 브라우저의 모든 탭에서 보이고, 브라우저를 닫으면 사라짐 → 다시 로그인. '로그인 유지' 없음(보안) */
  var setAlive = function () { try { document.cookie = "nm_alive=1; path=/; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : ""); } catch (e) {} };
  var clearAlive = function () { try { document.cookie = "nm_alive=; path=/; max-age=0"; sessionStorage.removeItem(ALIVE); } catch (e) {} };
  var isAlive = function () { try { return /(?:^|;\s*)nm_alive=1/.test(document.cookie); } catch (e) { return false; } };
  var page = decodeURIComponent(location.pathname.split("/").pop() || "");
  var isAuthPage = /^(login|signup)\.html$/.test(page);
  var base = cfg.siteUrl || location.href.split("#")[0].split("?")[0].replace(/[^/]*$/, "");

  /* ── 화면 보기 모드 ──────────────────────────────────────────
     실제 사이트(github.io, 또는 supabase-config.js 의 liveHosts)가 아니면 서버에 연결하지 않고
     이 브라우저 안에서만 가입·로그인·회사 만들기가 돌아가게 한다. 화면 확인용. */
  var live = /\.github\.io$/.test(location.hostname) || (cfg.liveHosts || []).indexOf(location.hostname) >= 0;

  /* ── 업종 템플릿 편집 모드 (운영자 화면 › [화면에서 편집]) ─────────────────
     이 탭에서만: localStorage 를 탭 전용 저장소(sessionStorage)로 바꿔 고객 설정과 섞이지 않게 하고,
     화면 설정을 바꾸면 그 업종 템플릿 '초안'에 바로 저장한다. 데이터는 견본, 서버의 고객 자료는 건드리지 않음. */
  var TPL_KEY = "nonamed.tpl.v1", TPL_PFX = "tplls:";
  var tpl = null;
  (function () {
    try {
      var q = new URLSearchParams(location.search);
      if (q.get("demo")) {
        /* 기본값 보기: 회사·개인 설정 없이 앱 기본 화면만 (이 탭에서만, 저장 안 함) */
        tpl = { key: "__default", demo: true, v: 0, label: "기본값", loaded: true, embed: q.get("embed") === "1" };
        for (var j = sessionStorage.length - 1; j >= 0; j--) { var kk = sessionStorage.key(j); if (kk && kk.indexOf(TPL_PFX) === 0) sessionStorage.removeItem(kk); }
        sessionStorage.setItem(TPL_KEY, JSON.stringify(tpl));
      } else if (q.get("tpl") || q.get("tplview")) {
        /* tpl = 초안 편집(자동 저장) / tplview = 보기만(발행본도 가능) */
        tpl = { key: q.get("tpl") || q.get("tplview"), view: !q.get("tpl"), embed: q.get("embed") === "1", v: Number(q.get("v")) || 0, label: q.get("label") || q.get("tpl") || q.get("tplview"), loaded: false };
        for (var i = sessionStorage.length - 1; i >= 0; i--) { var k = sessionStorage.key(i); if (k && k.indexOf(TPL_PFX) === 0) sessionStorage.removeItem(k); }
        sessionStorage.setItem(TPL_KEY, JSON.stringify(tpl));
      } else if (q.get("tplexit")) { sessionStorage.removeItem(TPL_KEY); }
      else tpl = JSON.parse(sessionStorage.getItem(TPL_KEY) || "null");
    } catch (e) { tpl = null; }
  })();
  if (tpl && tpl.key && !isAuthPage) {
    var realLS = window.localStorage, ss = window.sessionStorage;
    var keysOf = function () { var out = []; for (var i = 0; i < ss.length; i++) { var k = ss.key(i); if (k && k.indexOf(TPL_PFX) === 0) out.push(k.slice(TPL_PFX.length)); } return out; };
    var tSave = null, tTimer = null;
    var shim = {
      getItem: function (k) { var v = ss.getItem(TPL_PFX + k); return v == null ? null : v; },
      setItem: function (k, v) { ss.setItem(TPL_PFX + k, String(v)); if (tSave && setKind(String(k))) { clearTimeout(tTimer); tTimer = setTimeout(tSave, 800); } },
      removeItem: function (k) { ss.removeItem(TPL_PFX + k); if (tSave && setKind(String(k))) { clearTimeout(tTimer); tTimer = setTimeout(tSave, 800); } },
      key: function (i) { return keysOf()[i] || null; },
      clear: function () { keysOf().forEach(function (k) { ss.removeItem(TPL_PFX + k); }); },
      get length() { return keysOf().length; }
    };
    try { Object.defineProperty(window, "localStorage", { configurable: true, get: function () { return shim; } }); } catch (e) {}
    var wrS = function (k, v) { ss.setItem(TPL_PFX + k, JSON.stringify(v)); };
    wrS(LS_SESSION, { id: "tpl", ceo: "템플릿", email: "", company: tpl.label + " 템플릿 v" + tpl.v, companyId: "tpl", role: "관리자", keep: true, exp: Date.now() + 864e5 });
    wrS(LS_COMP, [{ id: "tpl", name: tpl.label + " 템플릿 v" + tpl.v, invite: "000000", trialEnd: "2099-12-31T00:00:00Z", billing: null, perms: null, owner: "tpl", members: [{ userId: "tpl", name: "템플릿", role: "관리자" }] }]);
    var asb = (cfg.url && cfg.anonKey && window.supabase) ? window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: "nonamed.admin.auth", storage: realLS } }) : null;
    var bar = function (msg, bad) {
      var b = document.getElementById("nm-tpl-bar");
      if (!b) {
        b = document.createElement("div"); b.id = "nm-tpl-bar";
        b.setAttribute("style", "position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;max-width:calc(100% - 24px);padding:6px 6px 6px 14px;border-radius:999px;background:#C2410C;color:#fff;font:600 13px Inter,'Noto Sans KR',system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.2)");
        b.innerHTML = '<span id="nm-tpl-msg" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span><a href="' + (tpl.demo ? "dashboard.html" : "admin.html") + '?tplexit=1" style="flex:none;height:30px;padding:0 12px;border-radius:999px;background:#fff;color:#C2410C;display:flex;align-items:center;text-decoration:none">' + (tpl.demo ? "보기 끝내기" : "편집 끝내기") + '</a>';
        document.body.appendChild(b);
      }
      var m = document.getElementById("nm-tpl-msg"); m.textContent = msg; b.style.background = bad ? "#7F1D1D" : "#C2410C";
    };
    var showBar = function (msg, bad) { if (tpl.embed && !bad) return; if (document.body) bar(msg, bad); else document.addEventListener("DOMContentLoaded", function () { bar(msg, bad); }); };
    var head = tpl.label + " 템플릿 v" + tpl.v + (tpl.view ? " 보기" : " 편집 중");
    var fail = function (m) { showBar(head + " · " + m, true); tSave = null; };
    if (tpl.demo) { showBar("앱 기본값 보기 · 여기서 바꾼 건 저장되지 않아요"); wrS(LS_SESSION, { id: "tpl", ceo: "견본", company: "기본 화면", companyId: "tpl", role: "관리자", keep: true, exp: Date.now() + 864e5 }); wrS(LS_COMP, [{ id: "tpl", name: "기본 화면", invite: "000000", trialEnd: "2099-12-31T00:00:00Z", billing: null, perms: null, owner: "tpl", members: [{ userId: "tpl", name: "견본", role: "관리자" }] }]); }
    else if (!asb) fail("서버 설정이 없습니다");
    else if (!tpl.loaded) {
      /* 처음 들어올 때: 운영자 확인 → 초안 내용을 이 탭 저장소에 채우고 한 번 새로고침 */
      showBar(head + " · 불러오는 중…");
      (async function () {
        try {
          var role = (await asb.rpc("nm_staff_role")).data;
          if (role !== "owner" && role !== "ops") return fail("운영자 화면에서 2단계 인증까지 로그인한 뒤 다시 열어 주세요");
          var r = await asb.from("nm_templates").select("status,config").eq("key", tpl.key).eq("version", tpl.v).maybeSingle();
          if (r.error || !r.data) return fail("템플릿을 찾을 수 없습니다");
          if (!tpl.view && r.data.status !== "draft") return fail("발행·보관된 버전은 고칠 수 없어요. 운영자 화면에서 새 버전을 만들어 주세요");
          var c = r.data.config || {};
          Object.keys(c).forEach(function (k) { if (setKind(k)) ss.setItem(TPL_PFX + k, setDec(c[k])); });
          tpl.loaded = true; ss.setItem(TPL_KEY, JSON.stringify(tpl));
          location.replace(location.pathname);
        } catch (e) { fail("불러오지 못했습니다"); }
      })();
    } else {
      showBar(head + (tpl.view ? " · 여기서 바꾼 건 저장되지 않아요" : " · 바꾸면 자동 저장"));
      if (tpl.view) tSave = null; else
      tSave = async function () {
        var conf = {}; keysOf().forEach(function (k) { if (setKind(k)) conf[k] = setEnc(ss.getItem(TPL_PFX + k)); });
        try {
          var r = await asb.rpc("nm_admin_save_draft", { p_key: tpl.key, p_version: tpl.v, p_config: conf, p_note: null });
          if (r.error) throw r.error;
          showBar(head + " · 저장됨 " + new Date().toTimeString().slice(0, 5));
        } catch (e) { showBar(head + " · 저장 실패: " + ((e && e.message) || e), true); }
      };
      window.addEventListener("pagehide", function () { if (tTimer) { clearTimeout(tTimer); tSave && tSave(); } });
    }
  }

  if (!live || (tpl && tpl.key && !isAuthPage)) {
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
      pWr(LS_SESSION, { id: u.id, email: u.email, username: u.username, ceo: u.name || u.username || u.email.split("@")[0], phone: u.phone || "", at: Date.now(), keep: false, exp: null });
      setAlive();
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
      signOut: async function () { try { localStorage.removeItem(LS_SESSION); } catch (e) {} clearAlive(); location.href = "login.html"; },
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
      b.textContent = "화면 보기 모드 · 서버에 저장되지 않습니다";
      b.setAttribute("style", "position:fixed;right:12px;top:12px;z-index:9999;padding:6px 12px;border-radius:999px;background:#1F1A14;color:#FBF8F2;font:500 12px 'IBM Plex Sans KR',system-ui,sans-serif;opacity:.88;pointer-events:none");
      document.body.appendChild(b);
    };
    if (!tpl) { if (document.body) badge(); else document.addEventListener("DOMContentLoaded", badge); }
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

  /* 새 버전 확인: 화면(html)은 브라우저·앱이 최대 10분 저장해 둠 → 열 때·다시 볼 때 최신 html 의 버전(?v=)과 비교해 다르면 새로고침 */
  (function verCheck() {
    try {
      var me = document.querySelector('script[src*="nm-auth.js"]'); var m = me && /[?&]v=(\d+)/.exec(me.getAttribute("src") || "");
      if (!m || !window.fetch || location.protocol === "file:") return;
      var cur = m[1], busy = false;
      var run = function () {
        if (busy) return; busy = true;
        fetch(location.pathname + "?_=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
          busy = false; var n = /nm-auth\.js\?v=(\d+)/.exec(t || ""); if (!n || n[1] === cur) return;
          var last = 0; try { last = Number(sessionStorage.getItem("nonamed.verReload") || 0); } catch (e) {}
          if (Date.now() - last < 60000) return;
          if (document.querySelector(".modal-root, .me-root, .pick-root, .mc-root")) return;   /* 입력 중이면 다음 기회에 */
          try { sessionStorage.setItem("nonamed.verReload", String(Date.now())); } catch (e) {}
          location.reload();
        }).catch(function () { busy = false; });
      };
      setTimeout(run, 2000);
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") run(); });
    } catch (e) {}
  })();

  /* nonamed 앱(안드로이드): 받은 문자·카톡을 받은 주문함(nm_inbox)에 넣을 수 있게 로그인 정보(토큰·회사)를 앱에 넘김.
     앱은 토큰을 새로 고치지 않음(웹이 새로 고칠 때마다 다시 넘김) → 웹 로그인이 끊기지 않음 */
  /* 기기 출입증: 이 폰 전용 비밀값 — 앱이 꺼져 있어도 받은 주문함에 바로 넣을 수 있음 (step10_devices.sql)
     로그인·회사가 정해지면 발급, 로그아웃·회사 바뀜이면 폐기 */
  var devBusy = false;
  function appDevice(who) {
    try {
      var A = window.NmApp; if (!A || !A.deviceInfo || !A.setDevice || !A.revokeDevice || who == null || devBusy) return;
      var info = {}; try { info = JSON.parse(A.deviceInfo() || "{}") || {}; } catch (e) {}
      if (who === false) { if (info.has) A.revokeDevice(); return; }          /* 로그아웃 */
      if (!who.cid || !who.uid) return;
      if (info.has && info.cid === who.cid && info.uid === who.uid) return;   /* 이미 있음 */
      if (info.has) A.revokeDevice();                                       /* 다른 회사·사람 → 폐기 후 새로 */
      devBusy = true;
      var label = "android"; try { if (A.model) label = A.model() || label; } catch (e) {}
      sb.rpc("nm_device_register", { p_cid: who.cid, p_label: label }).then(function (r) {
        devBusy = false;
        if (r && !r.error && r.data) A.setDevice(JSON.stringify({ secret: r.data, cid: who.cid, uid: who.uid, url: cfg.url, key: cfg.anonKey }));
      }, function () { devBusy = false; });
    } catch (e) { devBusy = false; }
  }
  function appBridge() {
    try {
      if (!window.NmApp || !window.NmApp.setSession || !sb) return;
      sb.auth.getSession().then(function (r) {
        var ss = r && r.data && r.data.session; var s = rd(LS_SESSION, null);
        var cid = (s && s.companyId && s.companyId !== "tpl") ? s.companyId : "", uid = ss && ss.user ? ss.user.id : "";
        window.NmApp.setSession(JSON.stringify({ url: cfg.url, key: cfg.anonKey, token: ss ? ss.access_token : "", exp: ss ? ss.expires_at : 0, uid: uid, cid: cid }));
        appDevice(r && r.error ? null : (ss ? { cid: cid, uid: uid } : false));
      }).catch(function () {});
    } catch (e) {}
  }
  if (sb && window.NmApp) {
    try { sb.auth.onAuthStateChange(function () { setTimeout(appBridge, 0); }); } catch (e) {}
    window.addEventListener("nonamed:account", appBridge);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") appBridge(); });
    setInterval(appBridge, 5 * 60 * 1000);
    setTimeout(appBridge, 1500);
  }

  function rd(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function emit() { window.dispatchEvent(new CustomEvent("nonamed:account")); }
  function clearLocal() {
    try { localStorage.removeItem(LS_SESSION); localStorage.removeItem(LS_COMP); } catch (e) {} clearAlive();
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

  /* ── 화면 설정 서버 저장 ───────────────────────────────────
     화면들은 설정을 localStorage 에 저장한다. 그 중 "화면 설정" 키만 골라 서버에도 저장해서
     같은 회사의 다른 사람·다른 기기에서도 같은 화면이 나오게 한다.
       회사 공통(nm_settings)  : 메뉴·열·입력칸·보기 등 — 업종 템플릿이 처음에 채워 주는 것
       사람별(nm_user_settings): 대시보드 배치, 마지막으로 고른 보기 등
       이 기기만(저장 안 함)    : 창 크기·위치, 로그인·거래 데이터 */
  var SET_META = "nonamed.settings.meta.v1";
  function setKind(k) {
    if (!/^(nonamed|cc|nm|purchase|sales)\./.test(k)) return null;
    if (/^nonamed\.(list|docs|preview|settings|sb|admin|data)\./.test(k)) return null;            // 거래 데이터·내부(자료 동기화 기록 포함)
    if (/^nonamed\.(session|sessionAlive|users|companies|loginFail|savedId)\.v1$/.test(k)) return null; // 로그인
    if (/^nonamed\.sb\.auth|^nonamed\.admin\.auth/.test(k)) return null;
    if (/^nonamed\.(activity\.docs|activity\.seedPurged|sales\.inbox|purchase\.inbox)\b/.test(k)) return null;
    if (/^nonamed\.(sales|purchase)\.inboxHold\./.test(k)) return null;                              // 받은 문자 잠깐 보관(이 기기만)
    if (/\.(winW|winPos|winLock|entryW|entryPos)$/.test(k)) return null;                            // 창 크기·위치
    if (/^nonamed\.popwin\./.test(k)) return null;                                                 // 검색창 위치·크기(이 기기만)
    if (/^nonamed\.dash\./.test(k) || /^nonamed\.nav\.(open|collapsed|pos)\./.test(k) || /\.(activeViewByView|kpiOpen)\.v1$/.test(k) || /\.enterSeq$/.test(k)) return "user";
    return "company";
  }
  function setEnc(raw) { try { var v = JSON.parse(raw); if (JSON.stringify(v) === raw) return v; } catch (e) {} return { $raw: raw }; }
  /* 서버(jsonb)는 객체 키 순서를 바꿔 저장함 → 키 정렬 후 비교해야 '바뀜'으로 잘못 보지 않음(매번 새로고침 방지) */
  function setCanon(raw) {
    if (raw == null) return raw;
    var srt = function (v) { if (Array.isArray(v)) return v.map(srt); if (v && typeof v === "object") { var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = srt(v[k]); }); return o; } return v; };
    try { return JSON.stringify(srt(JSON.parse(raw))); } catch (e) { return raw; }
  }
  function setDec(v) { return (v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 1 && typeof v.$raw === "string") ? v.$raw : JSON.stringify(v); }

  var rawSet = Storage.prototype.setItem, rawDel = Storage.prototype.removeItem;
  var setScope = null;           /* { cid, uid } — 서버 설정을 받은 뒤에만 올림 */
  var setQueue = { company: {}, user: {} }, setTimer = null;
  function setLocal(k, raw) { try { if (raw == null) rawDel.call(localStorage, k); else rawSet.call(localStorage, k, raw); } catch (e) {} }
  function setQueuePush(k, raw) {
    var kind = setKind(k); if (!kind || !setScope) return;
    setQueue[kind][k] = raw;
    clearTimeout(setTimer); setTimer = setTimeout(setFlush, 1200);
  }
  Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === window.localStorage) { setQueuePush(String(k), String(v)); dataMark(String(k)); } };
  Storage.prototype.removeItem = function (k) { rawDel.call(this, k); if (this === window.localStorage) setQueuePush(String(k), null); };

  async function setFlush() {
    if (!sb || !setScope) return;
    var sc = setScope, q = setQueue; setQueue = { company: {}, user: {} };
    var now = new Date().toISOString();
    var up = function (kind) { return Object.keys(q[kind]).filter(function (k) { return q[kind][k] != null; }); };
    var del = function (kind) { return Object.keys(q[kind]).filter(function (k) { return q[kind][k] == null; }); };
    try {
      var cu = up("company"), cd = del("company"), uu = up("user"), ud = del("user");
      if (cu.length) chk(await sb.from("nm_settings").upsert(cu.map(function (k) { return { company_id: sc.cid, key: k, value: setEnc(q.company[k]), updated_at: now }; }), { onConflict: "company_id,key" }));
      if (cd.length) chk(await sb.from("nm_settings").delete().eq("company_id", sc.cid).in("key", cd));
      if (uu.length) chk(await sb.from("nm_user_settings").upsert(uu.map(function (k) { return { user_id: sc.uid, company_id: sc.cid, key: k, value: setEnc(q.user[k]), updated_at: now }; }), { onConflict: "user_id,company_id,key" }));
      if (ud.length) chk(await sb.from("nm_user_settings").delete().eq("user_id", sc.uid).eq("company_id", sc.cid).in("key", ud));
    } catch (e) { console.warn("[nonamed] 화면 설정 저장 실패:", errMsg(e)); }   // 조회전용 등 권한 없으면 이 기기에만 남음
  }
  window.addEventListener("pagehide", function () { if (setTimer) { clearTimeout(setTimer); setFlush(); } });

  /* 서버 → 이 브라우저. 바뀐 칸 수를 돌려줌 */
  async function setPull(s) {
    if (!sb || !s || !s.id || !s.companyId) { setScope = null; return 0; }
    var cid = s.companyId, uid = s.id;
    var co = chk(await sb.from("nm_settings").select("key,value").eq("company_id", cid)) || [];
    var us = chk(await sb.from("nm_user_settings").select("key,value").eq("user_id", uid).eq("company_id", cid)) || [];
    var meta = rd(SET_META, null);
    var same = !!(meta && meta.cid === cid && meta.uid === uid);
    var first = !meta;                       /* 이 기능이 생기기 전부터 쓰던 브라우저 */
    var changed = 0, seed = { company: {}, user: {} };
    var apply = function (rows, kind) {
      var have = {};
      rows.forEach(function (r) { if (setKind(r.key) !== kind) return; have[r.key] = 1; var raw = setDec(r.value), cur = localStorage.getItem(r.key); if (cur !== raw && setCanon(cur) !== setCanon(raw)) { setLocal(r.key, raw); changed++; } });
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i); if (setKind(k) !== kind || have[k]) continue;
        if (same || (first && !rows.length)) seed[kind][k] = localStorage.getItem(k);   // 서버에 없는 내 설정 → 올림
        else { setLocal(k, null); changed++; }                                           // 다른 회사·다른 사람 설정 → 지움
      }
    };
    /* 템플릿에 담겨 온 사람별 설정(메뉴 위치 등)은 '회사 기본값' — 본인이 바꾼 적 없으면 그 값으로 시작 */
    var mine = {}; us.forEach(function (r) { mine[r.key] = 1; });
    var userRows = us.concat(co.filter(function (r) { return setKind(r.key) === "user" && !mine[r.key]; }));
    apply(co, "company"); apply(userRows, "user");
    rawSet.call(localStorage, SET_META, JSON.stringify({ cid: cid, uid: uid }));
    setScope = { cid: cid, uid: uid };
    ["company", "user"].forEach(function (kind) { Object.keys(seed[kind]).forEach(function (k) { setQueue[kind][k] = seed[kind][k]; }); });
    if (Object.keys(seed.company).length || Object.keys(seed.user).length) { clearTimeout(setTimer); setTimer = setTimeout(setFlush, 300); }
    return changed;
  }

  /* ── 업무 자료(거래처·품목·전표·입출금 …) 서버 저장 ─────────────────
     nm_records 한 줄 = 기록 하나 (company_id, kind, id). 화면은 지금처럼 localStorage 를 읽고 쓰고,
     여기서 바뀐 기록만 골라 서버에 올리고(올린 상태는 DATA_SNAP 에 지문으로 기억), 서버에서 바뀐 것만 받아온다.
     - 이 기기에서 처음 동기화: 서버 자료 + 이 기기에만 있는 기록을 합쳐서 올림 (PC 자료가 첫 자료가 됨)
     - 그 뒤: 서버 기준. 페이지를 열 때·화면으로 돌아올 때·1분마다 받아옴
     - 기록을 지우면 서버에는 deleted=true 로 남겨 다른 기기도 지움
     - localStorage.removeItem(로그아웃 정리 등)은 서버에 아무것도 하지 않음 */
  var DATA_KIND = {
    "nonamed.list.partners.v1": "partner", "nonamed.list.items.v1": "item", "nonamed.list.sales.v1": "sales", "nonamed.list.purchase.v1": "purchase",
    "nonamed.list.tax.v1": "tax", "nonamed.list.accounts.v1": "account", "nonamed.list.employees.v1": "employee",
    "nonamed.docs.adjust.v1": "adjust", "nonamed.activity.docs.v1": "activity", "hana.cash.records.v1": "cash"
  };
  var DATA_KEY_OF = {}; Object.keys(DATA_KIND).forEach(function (k) { DATA_KEY_OF[DATA_KIND[k]] = k; });
  var DATA_LIVE = { activity: 1, adjust: 1, cash: 1 };  /* 화면이 바뀜 알림을 안 듣는 자료 → 처음 열 때 바뀌었으면 새로고침 */
  var DATA_META = "nonamed.data.meta.v1", DATA_SNAP = "nonamed.data.snap.v1", DATA_PEND = "nonamed.data.pend.v1";
  var dataScope = null, dataTimer = null, dataLock = Promise.resolve(), dataWarned = false;
  /* 올리기·받아오기는 한 번에 하나씩 (지문 기록이 서로 덮어쓰지 않게) */
  function dataLocked(fn) { var r = dataLock.then(fn, fn); dataLock = r.catch(function () {}); return r; }
  function dataRd(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function dataArr(k) { var v = dataRd(k, null); return Array.isArray(v) ? v : null; }
  function dataCanon(v) { if (Array.isArray(v)) return v.map(dataCanon); if (v && typeof v === "object") { var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = dataCanon(v[k]); }); return o; } return v; }
  function dataSig(r) { return dataHash(JSON.stringify(dataCanon(r))); }
  function dataHash(str) { var h = 5381, i = str.length; while (i) h = (h * 33) ^ str.charCodeAt(--i); return (h >>> 0).toString(36) + "." + str.length.toString(36); }
  function dataRid(r) {
    if (r && r.id != null && r.id !== "") return String(r.id);
    if (r && r.code != null && r.code !== "") return "c:" + r.code;
    return "h:" + dataSig(r);
  }
  function dataMark(k) {
    if (!DATA_KIND[k]) return;
    var pend = dataRd(DATA_PEND, {}); pend[k] = (Number(pend[k]) || 0) + 1; setLocal(DATA_PEND, JSON.stringify(pend));   /* 숫자 = 바뀐 횟수(올리는 중에 또 바뀌었는지 알기 위해) */
    if (!dataScope) return;                                   /* 서버 자료를 받은 뒤에 올림 */
    clearTimeout(dataTimer); dataTimer = setTimeout(function () { dataFlush().catch(function () {}); }, 400);
  }
  function dataEmit(k) {
    try {
      window.dispatchEvent(new CustomEvent("nonamed:list", { detail: { key: k } }));
      var kind = DATA_KIND[k];
      if (kind === "sales" || kind === "purchase") window.dispatchEvent(new CustomEvent("nonamed:docs", { detail: { kind: kind === "sales" ? "매출" : "매입" } }));
      if (kind === "cash") window.dispatchEvent(new CustomEvent("nonamed:cash"));
      if (kind === "activity") window.dispatchEvent(new CustomEvent("nonamed:activity"));
    } catch (e) {}
  }
  /* 이 기기에서 바뀐 기록 → 서버 */
  function dataFlush() { return dataLocked(dataFlushNow); }
  async function dataFlushNow() {
    if (!sb || !dataScope) return false;
    return (async function () {
      var pend = dataRd(DATA_PEND, {}), keys = Object.keys(pend).filter(function (k) { return DATA_KIND[k]; }), done = {};
      if (!keys.length) return true;
      var cid = dataScope.cid, snapAll = dataRd(DATA_SNAP, {}), ok = true;
      for (var ki = 0; ki < keys.length; ki++) {
        var k = keys[ki], kind = DATA_KIND[k], arr = dataArr(k);
        if (!arr) { done[k] = 1; continue; }                    /* 지워진 키(로그아웃 정리 등)는 서버에 손대지 않음 */
        var snap = snapAll[k] || {}, seen = {}, ups = [], nextSnap = {};
        arr.forEach(function (r, i) {
          if (!r || typeof r !== "object") return;
          var id = dataRid(r); if (seen[id]) return; seen[id] = 1;
          var h = dataSig(r); nextSnap[id] = h;
          if (snap[id] !== h) ups.push({ company_id: cid, kind: kind, id: id, data: r, pos: i, deleted: false });
        });
        Object.keys(snap).forEach(function (id) { if (!seen[id]) ups.push({ company_id: cid, kind: kind, id: id, data: {}, deleted: true }); });
        try {
          for (var b = 0; b < ups.length; b += 400) chk(await sb.from("nm_records").upsert(ups.slice(b, b + 400), { onConflict: "company_id,kind,id" }));
          snapAll[k] = nextSnap; done[k] = 1;
        } catch (e) {
          ok = false;
          var m = String((e && (e.message || e.code)) || e);
          /* 실패해도 이 기기 자료는 지우지 않고 대기 목록에 남겨 다음에 다시 올림 */
          var denied = /42501|row-level security|permission/i.test(m);
          console.warn("[nonamed] 자료 저장 실패(다음에 다시 올림):", errMsg(e));
          if (!dataWarned) { dataWarned = true; try { if (window.showToast) window.showToast(denied ? "서버 저장이 막혀 있습니다(권한·이용 기간). 이 기기에만 저장됩니다" : "서버 저장 실패 — 잠시 뒤 다시 올립니다"); } catch (er) {} }
        }
      }
      setLocal(DATA_SNAP, JSON.stringify(snapAll));
      var cur = dataRd(DATA_PEND, {});                         /* 올리는 동안 또 바뀐 키는 남김 */
      Object.keys(done).forEach(function (k) { if (cur[k] === pend[k]) delete cur[k]; });
      setLocal(DATA_PEND, JSON.stringify(cur));
      return ok;
    })();
  }
  /* 서버 → 이 기기. 처음 열 때 새로고침이 필요한 바뀜 수를 돌려줌 */
  function dataPull(s, quiet) { return dataLocked(function () { return dataPullNow(s, quiet); }); }
  async function dataPullNow(s, quiet) {
    if (!sb || !s || !s.id || !s.companyId) { dataScope = null; return 0; }
    var cid = s.companyId, meta = dataRd(DATA_META, null);
    var first = !meta, other = !!(meta && meta.cid !== cid);
    /* 아직 못 올린 이 기기의 변경은 그대로 두고(받아온 뒤 올림), 서버에서 바뀐 기록만 덮어씀 — 같은 기록이 양쪽에서 바뀌었으면 서버 쪽 */
    var since = (!first && !other && meta.at) ? new Date(new Date(meta.at).getTime() - 10000).toISOString() : null;
    var rows = [], from = 0, maxAt = (meta && !other && meta.at) || null;
    for (;;) {
      var q = sb.from("nm_records").select("kind,id,data,pos,deleted,updated_at").eq("company_id", cid).order("updated_at", { ascending: true }).range(from, from + 999);
      if (since) q = q.gte("updated_at", since);
      var part = chk(await q) || []; rows = rows.concat(part);
      if (part.length < 1000) break; from += 1000;
    }
    rows.forEach(function (r) { if (!maxAt || r.updated_at > maxAt) maxAt = r.updated_at; });
    var byKey = {}; rows.forEach(function (r) { var k = DATA_KEY_OF[r.kind]; if (k) (byKey[k] = byKey[k] || []).push(r); });
    var prevSnapAll = (first || other) ? {} : dataRd(DATA_SNAP, {});
    var snapAll = (first || other) ? {} : dataRd(DATA_SNAP, {}), pend = other ? {} : dataRd(DATA_PEND, {}), live = 0;
    Object.keys(DATA_KIND).forEach(function (k) {
      var list = byKey[k] || [], local = dataArr(k), snap = snapAll[k] || {}, out;
      if (since) {                                              /* 바뀐 것만 반영 */
        if (!list.length) return;
        out = (local || []).slice();
        list.forEach(function (r) {
          var at = -1; for (var i = 0; i < out.length; i++) if (dataRid(out[i]) === r.id) { at = i; break; }
          if (r.deleted) { if (!(r.id in snap)) return; if (at >= 0) out.splice(at, 1); delete snap[r.id]; return; }
          var h = dataSig(r.data);
          if (snap[r.id] === h) return;                        /* 이미 받은(또는 내가 올린) 그대로 → 이 기기의 안 올린 변경을 덮지 않음 */
          snap[r.id] = h;
          if (at >= 0) out[at] = r.data; else out.splice(Math.max(0, Math.min(out.length, r.pos == null ? 0 : r.pos)), 0, r.data);
        });
      } else {                                                  /* 처음·회사가 바뀜: 서버 전체 */
        var alive = list.filter(function (r) { return !r.deleted; }).sort(function (a, b) {
          var pa = a.pos == null ? 1e15 : a.pos, pb = b.pos == null ? 1e15 : b.pos;
          return pa - pb || (a.updated_at < b.updated_at ? 1 : -1);
        });
        var gone = {}; list.forEach(function (r) { if (r.deleted) gone[r.id] = 1; });
        snap = {}; alive.forEach(function (r) { snap[r.id] = dataSig(r.data); });
        out = alive.map(function (r) { return r.data; });
        if (!other && local && local.length) {
          /* 서버에 없는 이 기기 기록: 처음이면 전부, 그 뒤로는 '서버에 올라간 적 없는 것'(지난 지문에 없음)만 남겨 다시 올림.
             지난 지문에 있었는데 서버에 없으면 다른 기기에서 지운 것 → 지움 */
          var prev = prevSnapAll[k] || {};
          var mine = local.filter(function (r) { if (!r || typeof r !== "object") return false; var id = dataRid(r); return !snap[id] && !gone[id] && (first || !(id in prev)); });
          if (mine.length) { out = alive.length ? out.concat(mine) : mine.slice(); pend[k] = (Number(pend[k]) || 0) + 1; }
          /* 서버는 그대로인데 이 기기에서 고친 기록(아직 못 올림)은 이 기기 쪽을 남김 */
          if (pend[k] && !first) {
            var lmap = {}; local.forEach(function (r) { if (r && typeof r === "object") lmap[dataRid(r)] = r; });
            out = out.map(function (r) { var id = dataRid(r), l = lmap[id]; if (!l || !(id in prev)) return r; var ls = dataSig(l); return (ls !== prev[id] && snap[id] === prev[id]) ? l : r; });
          }
        }
      }
      snapAll[k] = snap;
      var raw = JSON.stringify(out), cur = localStorage.getItem(k);
      if (local == null && !out.length) return;
      if (cur !== raw) { setLocal(k, raw); dataEmit(k); if (DATA_LIVE[DATA_KIND[k]]) live++; }
    });
    setLocal(DATA_SNAP, JSON.stringify(snapAll));
    setLocal(DATA_PEND, JSON.stringify(pend));
    setLocal(DATA_META, JSON.stringify({ cid: cid, at: maxAt }));
    dataScope = { cid: cid, s: s };
    if (Object.keys(pend).length) { clearTimeout(dataTimer); dataTimer = setTimeout(function () { dataFlush().catch(function () {}); }, 200); }
    return quiet ? 0 : live;
  }
  /* 화면으로 돌아올 때·1분마다 받아오기 (바뀐 것만) */
  var dataPullBusy = false;
  function dataTick() {
    if (!dataScope || dataPullBusy || document.visibilityState === "hidden") return;
    dataPullBusy = true;
    dataPull(dataScope.s, true).catch(function (e) { console.warn("[nonamed] 자료 받아오기 실패:", errMsg(e)); }).then(function () { dataPullBusy = false; });
  }
  setInterval(dataTick, 60000);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") dataTick(); else if (dataScope) dataFlush().catch(function () {}); });
  window.addEventListener("pagehide", function () { if (dataScope) dataFlush().catch(function () {}); });
  var lastPull = 0;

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
    try { lastPull = await setPull(s); } catch (e) { lastPull = 0; console.warn("[nonamed] 화면 설정 불러오기 실패:", errMsg(e)); }
    try { lastPull += await dataPull(s); } catch (e) { console.warn("[nonamed] 자료 불러오기 실패:", errMsg(e)); }
    return s;
  }

  function markLogin(keep) {
    wr(LS_SESSION, { at: Date.now(), keep: false, exp: null });
    setAlive();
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
    else setAlive();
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
    try { if (window.NmApp && window.NmApp.revokeDevice) window.NmApp.revokeDevice(); } catch (e) {}   /* 앱: 이 폰 출입증 폐기 */
    try { if (sb) await sb.auth.signOut({ scope: "local" }); } catch (e) {}
    clearLocal();
    location.href = "login.html";
  }

  /* 비밀번호 재설정 링크로 생긴 임시 로그인을 끝냄(이동 없음) — 새 비밀번호로 다시 로그인하게 */
  async function endRecovery() {
    try { if (sb) await sb.auth.signOut({ scope: "local" }); } catch (e) {}
    clearLocal(); recovery = false; if (window.nmAuth) window.nmAuth.recovery = false;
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
    sync: sync, adopt: adopt, dataFlush: dataFlush, dataPull: function () { return dataScope ? dataPull(dataScope.s, true) : Promise.resolve(0); }, signIn: signIn, signUp: signUp, resetPw: resetPw, resend: resend, updatePw: updatePw, signOut: signOut, endRecovery: endRecovery,
    createCompany: createCompany, joinCompany: joinCompany, saveCompany: saveCompany,
    getSession: async function () { if (!sb) return null; return chk(await sb.auth.getSession()).session; }
  };

  /* 앱 화면 보호: 로그인 안 했으면 로그인 화면으로, 했으면 회사·권한 캐시 갱신 */
  if (sb && !isAuthPage) {
    var ls = rd(LS_SESSION, null);
    if (ls && ls.id !== "tpl" && !isAlive()) { signOut(); return; }  // 브라우저를 닫았다 연 경우 → 다시 로그인 (예전 '로그인 유지' 세션 포함)
    sb.auth.getSession().then(function (r) {
      if (!r.data || !r.data.session) { clearLocal(); location.replace("login.html"); return; }
      sync().then(function () {
        /* 다른 기기·템플릿에서 화면 설정이 바뀌어 왔으면 한 번만 새로고침 */
        if (!lastPull) return;
        var at = 0; try { at = Number(sessionStorage.getItem("nonamed.settings.reload")) || 0; } catch (e) {}
        if (Date.now() - at < 5000) return;
        try { sessionStorage.setItem("nonamed.settings.reload", String(Date.now())); } catch (e) {}
        location.reload();
      }).catch(function (e) { console.warn("[nonamed] 동기화 실패:", errMsg(e)); });
    });
  }
})();
