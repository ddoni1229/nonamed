"use strict";

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef,
  useMemo = _React.useMemo;
var AD_KINDS = [{
  key: "mfg",
  label: "제조"
}, {
  key: "mold",
  label: "부품 · 금형"
}, {
  key: "food",
  label: "식품"
}, {
  key: "dist",
  label: "유통 (도소매)"
}, {
  key: "svc",
  label: "서비스"
}, {
  key: "food2",
  label: "음식점"
}, {
  key: "build",
  label: "건설 · 공사"
}, {
  key: "default",
  label: "기본 (직접 입력)"
}];
var AD_ROLE = {
  owner: "최고관리자",
  ops: "운영",
  support: "고객지원",
  sales: "영업"
};
var AD_STATUS = {
  draft: "초안",
  published: "발행 중",
  archived: "보관"
};
var AD_ACTION = {
  "staff.login": "운영자 접속",
  "company.create": "회사 생성",
  "company.join": "회사 합류",
  "template.draft": "템플릿 새 버전",
  "template.save": "템플릿 저장",
  "template.delete": "템플릿 초안 삭제",
  "template.publish": "템플릿 발행"
};
try {
  sessionStorage.removeItem("nonamed.tpl.v1");
  for (var i = sessionStorage.length - 1; i >= 0; i--) {
    var k = sessionStorage.key(i);
    if (k && k.indexOf("tplls:") === 0) sessionStorage.removeItem(k);
  }
  if (/[?&]tplexit=1/.test(location.search)) history.replaceState(null, "", location.pathname);
} catch (e) {}
var adCfg = window.NM_SUPABASE || {};
var adSb = adCfg.url && adCfg.anonKey && window.supabase ? window.supabase.createClient(adCfg.url, adCfg.anonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
    storageKey: "nonamed.admin.auth"
  }
}) : null;
function adErr(e) {
  var m = e && (e.message || e.error_description) || String(e || "");
  if (/Invalid login credentials/i.test(m)) return "이메일 또는 비밀번호가 맞지 않습니다.";
  if (/Email not confirmed/i.test(m)) return "이메일 인증이 안 된 계정입니다. Supabase에서 Auto Confirm으로 만든 계정을 써 주세요.";
  if (/NM_NOT_STAFF/.test(m)) return "운영자 권한이 없습니다. (운영자 등록 또는 2단계 인증 확인)";
  if (/Invalid TOTP|invalid.*code|otp/i.test(m)) return "인증 번호가 맞지 않습니다. 앱에 지금 보이는 6자리를 넣어 주세요.";
  if (/mfa.*disabled|MFA enroll is disabled|not enabled/i.test(m)) return "Supabase에서 2단계 인증(TOTP)이 꺼져 있습니다. Authentication › Multi-Factor 에서 켜 주세요.";
  if (/Failed to fetch|NetworkError/i.test(m)) return "서버에 연결할 수 없습니다";
  if (/function .* does not exist|Could not find the function/i.test(m)) return "서버에 운영자용 SQL(step5_admin_console.sql)이 아직 실행되지 않았습니다.";
  return m || "알 수 없는 오류가 발생했습니다.";
}
var adChk = function adChk(r) {
  if (r && r.error) throw r.error;
  return r ? r.data : null;
};
var adDate = function adDate(v) {
  if (!v) return "-";
  var d = new Date(v);
  var p = function p(n) {
    return String(n).padStart(2, "0");
  };
  return "".concat(d.getFullYear(), ".").concat(p(d.getMonth() + 1), ".").concat(p(d.getDate()), " ").concat(p(d.getHours()), ":").concat(p(d.getMinutes()));
};
var adKind = function adKind(k) {
  return (AD_KINDS.find(function (x) {
    return x.key === k;
  }) || {
    label: k || "-"
  }).label;
};
function AdGate(_ref) {
  var onReady = _ref.onReady;
  var _useState = useState("loading"),
    _useState2 = _slicedToArray(_useState, 2),
    stage = _useState2[0],
    setStage = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    email = _useState4[0],
    setEmail = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    pw = _useState6[0],
    setPw = _useState6[1];
  var _useState7 = useState(""),
    _useState8 = _slicedToArray(_useState7, 2),
    code = _useState8[0],
    setCode = _useState8[1];
  var _useState9 = useState(""),
    _useState0 = _slicedToArray(_useState9, 2),
    err = _useState0[0],
    setErr = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    busy = _useState10[0],
    setBusy = _useState10[1];
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    enroll = _useState12[0],
    setEnroll = _useState12[1];
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    factor = _useState14[0],
    setFactor = _useState14[1];
  var codeRef = useRef(null);
  var next = function () {
    var _ref2 = _asyncToGenerator(_regenerator().m(function _callee() {
      var isStaff, aal, role, u, fs, ok, _iterator, _step, f, en, _t, _t2, _t3, _t4, _t5, _t6, _t7;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _t = adChk;
            _context.n = 1;
            return adSb.rpc("nm_is_staff");
          case 1:
            isStaff = _t(_context.v);
            if (isStaff) {
              _context.n = 3;
              break;
            }
            _context.n = 2;
            return adSb.auth.signOut({
              scope: "local"
            });
          case 2:
            setStage("login");
            setErr("운영자로 등록된 계정이 아닙니다.");
            return _context.a(2);
          case 3:
            _t2 = adChk;
            _context.n = 4;
            return adSb.auth.mfa.getAuthenticatorAssuranceLevel();
          case 4:
            aal = _t2(_context.v);
            if (!(aal.currentLevel === "aal2")) {
              _context.n = 7;
              break;
            }
            _t3 = adChk;
            _context.n = 5;
            return adSb.rpc("nm_admin_hello");
          case 5:
            role = _t3(_context.v);
            _t4 = adChk;
            _context.n = 6;
            return adSb.auth.getUser();
          case 6:
            u = _t4(_context.v).user;
            onReady({
              role: role,
              email: u.email
            });
            return _context.a(2);
          case 7:
            _t5 = adChk;
            _context.n = 8;
            return adSb.auth.mfa.listFactors();
          case 8:
            fs = _t5(_context.v);
            ok = (fs.totp || []).find(function (f) {
              return f.status === "verified";
            });
            if (!ok) {
              _context.n = 9;
              break;
            }
            setFactor(ok.id);
            setStage("verify");
            setCode("");
            setTimeout(function () {
              return codeRef.current && codeRef.current.focus();
            }, 60);
            return _context.a(2);
          case 9:
            _iterator = _createForOfIteratorHelper((fs.all || []).filter(function (f) {
              return f.factor_type === "totp" && f.status !== "verified";
            }));
            _context.p = 10;
            _iterator.s();
          case 11:
            if ((_step = _iterator.n()).done) {
              _context.n = 13;
              break;
            }
            f = _step.value;
            _context.n = 12;
            return adSb.auth.mfa.unenroll({
              factorId: f.id
            });
          case 12:
            _context.n = 11;
            break;
          case 13:
            _context.n = 15;
            break;
          case 14:
            _context.p = 14;
            _t6 = _context.v;
            _iterator.e(_t6);
          case 15:
            _context.p = 15;
            _iterator.f();
            return _context.f(15);
          case 16:
            _t7 = adChk;
            _context.n = 17;
            return adSb.auth.mfa.enroll({
              factorType: "totp",
              friendlyName: "nonamed 운영자"
            });
          case 17:
            en = _t7(_context.v);
            setEnroll({
              id: en.id,
              qr: en.totp.qr_code,
              secret: en.totp.secret
            });
            setFactor(en.id);
            setStage("enroll");
            setCode("");
          case 18:
            return _context.a(2);
        }
      }, _callee, null, [[10, 14, 15, 16]]);
    }));
    return function next() {
      return _ref2.apply(this, arguments);
    };
  }();
  useEffect(function () {
    if (!adSb) {
      setStage("login");
      setErr("supabase-config.js 설정이 비어 있습니다.");
      return;
    }
    adSb.auth.getSession().then(function (r) {
      return r.data && r.data.session ? next() : setStage("login");
    })["catch"](function (x) {
      setStage("login");
      setErr(adErr(x));
    });
  }, []);
  var login = function () {
    var _ref3 = _asyncToGenerator(_regenerator().m(function _callee2(e) {
      var _t8, _t9;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            e.preventDefault();
            setErr("");
            if (!(!email.trim() || !pw)) {
              _context2.n = 1;
              break;
            }
            setErr("이메일과 비밀번호를 넣어 주세요.");
            return _context2.a(2);
          case 1:
            setBusy(true);
            _context2.p = 2;
            _t8 = adChk;
            _context2.n = 3;
            return adSb.auth.signInWithPassword({
              email: email.trim(),
              password: pw
            });
          case 3:
            _t8(_context2.v);
            setPw("");
            _context2.n = 4;
            return next();
          case 4:
            _context2.n = 6;
            break;
          case 5:
            _context2.p = 5;
            _t9 = _context2.v;
            setErr(adErr(_t9));
          case 6:
            _context2.p = 6;
            setBusy(false);
            return _context2.f(6);
          case 7:
            return _context2.a(2);
        }
      }, _callee2, null, [[2, 5, 6, 7]]);
    }));
    return function login(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  var verify = function () {
    var _ref4 = _asyncToGenerator(_regenerator().m(function _callee3(e) {
      var c, _t0, _t1;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            e.preventDefault();
            setErr("");
            c = code.replace(/\D/g, "");
            if (!(c.length !== 6)) {
              _context3.n = 1;
              break;
            }
            setErr("6자리 숫자를 넣어 주세요.");
            return _context3.a(2);
          case 1:
            setBusy(true);
            _context3.p = 2;
            _t0 = adChk;
            _context3.n = 3;
            return adSb.auth.mfa.challengeAndVerify({
              factorId: factor,
              code: c
            });
          case 3:
            _t0(_context3.v);
            _context3.n = 4;
            return next();
          case 4:
            _context3.n = 6;
            break;
          case 5:
            _context3.p = 5;
            _t1 = _context3.v;
            setErr(adErr(_t1));
            setCode("");
          case 6:
            _context3.p = 6;
            setBusy(false);
            return _context3.f(6);
          case 7:
            return _context3.a(2);
        }
      }, _callee3, null, [[2, 5, 6, 7]]);
    }));
    return function verify(_x2) {
      return _ref4.apply(this, arguments);
    };
  }();
  var cancel = function () {
    var _ref5 = _asyncToGenerator(_regenerator().m(function _callee4() {
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return adSb.auth.signOut({
              scope: "local"
            });
          case 1:
            setEnroll(null);
            setFactor(null);
            setErr("");
            setStage("login");
          case 2:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return function cancel() {
      return _ref5.apply(this, arguments);
    };
  }();
  if (stage === "loading") return React.createElement("div", {
    className: "ad-gate"
  }, React.createElement("p", {
    className: "ad-muted"
  }, "\uD655\uC778 \uC911\u2026"));
  return React.createElement("div", {
    className: "ad-gate"
  }, React.createElement("div", {
    className: "ad-card"
  }, React.createElement("div", {
    className: "ad-brand"
  }, "n.", React.createElement("span", null, "\uC6B4\uC601\uC790")), stage === "login" ? React.createElement("form", {
    onSubmit: login,
    noValidate: true
  }, React.createElement("h1", {
    className: "ad-h"
  }, "\uC6B4\uC601\uC790 \uB85C\uADF8\uC778"), React.createElement("p", {
    className: "ad-muted"
  }, "\uACE0\uAC1D \uACC4\uC815\uACFC \uB530\uB85C \uC4F0\uB294 \uC6B4\uC601\uC790 \uC804\uC6A9 \uD654\uBA74\uC785\uB2C8\uB2E4."), React.createElement("label", {
    className: "ad-fld"
  }, "\uC774\uBA54\uC77C", React.createElement("input", {
    type: "email",
    autoComplete: "username",
    value: email,
    onChange: function onChange(e) {
      return setEmail(e.target.value);
    },
    autoFocus: true
  })), React.createElement("label", {
    className: "ad-fld"
  }, "\uBE44\uBC00\uBC88\uD638", React.createElement("input", {
    type: "password",
    autoComplete: "current-password",
    value: pw,
    onChange: function onChange(e) {
      return setPw(e.target.value);
    }
  })), err ? React.createElement("p", {
    className: "ad-err",
    role: "alert"
  }, err) : null, React.createElement("button", {
    className: "ad-btn is-main is-wide",
    disabled: busy
  }, busy ? "확인 중…" : "다음")) : React.createElement("form", {
    onSubmit: verify,
    noValidate: true
  }, React.createElement("h1", {
    className: "ad-h"
  }, stage === "enroll" ? "2단계 인증 등록" : "2단계 인증"), stage === "enroll" ? React.createElement(React.Fragment, null, React.createElement("p", {
    className: "ad-muted"
  }, "\uCC98\uC74C \uD55C \uBC88\uB9CC \uD569\uB2C8\uB2E4. Google Authenticator \uAC19\uC740 OTP \uC571\uC5D0\uC11C \uC544\uB798 QR\uC744 \uCC0D\uACE0, \uC571\uC5D0 \uB098\uC628 6\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694."), React.createElement("div", {
    className: "ad-qr"
  }, enroll && enroll.qr ? React.createElement("img", {
    src: enroll.qr,
    alt: "2\uB2E8\uACC4 \uC778\uC99D QR \uCF54\uB4DC",
    width: "180",
    height: "180"
  }) : null), React.createElement("p", {
    className: "ad-muted ad-small"
  }, "QR\uC774 \uC548 \uCC0D\uD788\uBA74 \uC9C1\uC811 \uC785\uB825: ", React.createElement("code", {
    className: "ad-code"
  }, enroll ? enroll.secret : ""))) : React.createElement("p", {
    className: "ad-muted"
  }, "OTP \uC571\uC5D0 \uBCF4\uC774\uB294 6\uC790\uB9AC \uC22B\uC790\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694."), React.createElement("label", {
    className: "ad-fld"
  }, "\uC778\uC99D \uBC88\uD638", React.createElement("input", {
    ref: codeRef,
    inputMode: "numeric",
    autoComplete: "one-time-code",
    maxLength: 6,
    value: code,
    onChange: function onChange(e) {
      return setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
    },
    className: "ad-otp",
    placeholder: "000000"
  })), err ? React.createElement("p", {
    className: "ad-err",
    role: "alert"
  }, err) : null, React.createElement("button", {
    className: "ad-btn is-main is-wide",
    disabled: busy
  }, busy ? "확인 중…" : "확인"), React.createElement("button", {
    type: "button",
    className: "ad-link",
    onClick: cancel
  }, "\uB2E4\uB978 \uACC4\uC815\uC73C\uB85C \uB85C\uADF8\uC778"))));
}
function adApplyItems(config, entry) {
  var c = JSON.parse(JSON.stringify(config || {}));
  (entry.newItems || []).forEach(function (it) {
    if (!(it.key in c)) return;
    var v = c[it.key];
    if (v && _typeof(v) === "object" && !Array.isArray(v) && typeof v.$raw === "string") return;
    var list = it.path ? v && v[it.path] : v;
    if (!Array.isArray(list)) return;
    if (!list.includes(it.value)) list.push(it.value);
  });
  c.__applied = Array.from(new Set([].concat(_toConsumableArray(c.__applied || []), [entry.id])));
  return c;
}
function AdPending(_ref6) {
  var rows = _ref6.rows,
    role = _ref6.role,
    toast = _ref6.toast,
    reload = _ref6.reload;
  var _useState15 = useState([]),
    _useState16 = _slicedToArray(_useState15, 2),
    log = _useState16[0],
    setLog = _useState16[1];
  var _useState17 = useState(false),
    _useState18 = _slicedToArray(_useState17, 2),
    busy = _useState18[0],
    setBusy = _useState18[1];
  useEffect(function () {
    fetch("changelog.json?t=" + Date.now(), {
      cache: "no-store"
    }).then(function (r) {
      return r.json();
    }).then(function (j) {
      return setLog((j.entries || []).filter(function (e) {
        return e.id && e.newItems && e.newItems.length;
      }));
    })["catch"](function () {
      return setLog([]);
    });
  }, []);
  var canEdit = role === "owner" || role === "ops";
  var keys = Array.from(new Set((rows || []).map(function (r) {
    return r.key;
  })));
  var latest = function latest(k) {
    return (rows || []).filter(function (r) {
      return r.key === k && r.status !== "archived";
    }).sort(function (a, b) {
      return b.version - a.version;
    })[0];
  };
  var pend = [];
  log.forEach(function (e) {
    return keys.forEach(function (k) {
      var t = latest(k);
      if (t && !((t.config || {}).__applied || []).includes(e.id) && e.newItems.some(function (i) {
        return i.key in (t.config || {});
      })) pend.push({
        e: e,
        k: k,
        t: t
      });
    });
  });
  var approve = function () {
    var _ref8 = _asyncToGenerator(_regenerator().m(function _callee5(_ref7) {
      var e, k, t, v, _t10, _t11, _t12;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            e = _ref7.e, k = _ref7.k, t = _ref7.t;
            setBusy(true);
            _context5.p = 1;
            _t10 = adChk;
            _context5.n = 2;
            return adSb.rpc("nm_admin_new_draft", {
              p_key: k,
              p_from: t.version
            });
          case 2:
            v = _t10(_context5.v);
            _t11 = adChk;
            _context5.n = 3;
            return adSb.rpc("nm_admin_save_draft", {
              p_key: k,
              p_version: v,
              p_config: adApplyItems(t.config, e),
              p_note: "앱 변경 반영: " + e.title
            });
          case 3:
            _t11(_context5.v);
            toast(adKind(k) + " 새 초안 v" + v + "을 만들었습니다. 미리보기로 확인하고 발행해 주세요.");
            _context5.n = 4;
            return reload();
          case 4:
            _context5.n = 6;
            break;
          case 5:
            _context5.p = 5;
            _t12 = _context5.v;
            toast(adErr(_t12), true);
          case 6:
            _context5.p = 6;
            setBusy(false);
            return _context5.f(6);
          case 7:
            return _context5.a(2);
        }
      }, _callee5, null, [[1, 5, 6, 7]]);
    }));
    return function approve(_x3) {
      return _ref8.apply(this, arguments);
    };
  }();
  if (!pend.length) return null;
  return React.createElement("div", {
    className: "ad-pend"
  }, React.createElement("div", {
    className: "ad-bar"
  }, React.createElement("h3", {
    className: "ad-h3"
  }, "\uBC18\uC601 \uB300\uAE30 ", React.createElement("span", {
    className: "ad-muted ad-small"
  }, "\uC571\uC5D0 \uC0C8 \uBA54\uB274\xB7\uC5F4\uC774 \uC0DD\uACA8 \uD15C\uD50C\uB9BF\uC5D0 \uCD94\uAC00\uAC00 \uD544\uC694\uD55C \uAC83 \xB7 \uACE0\uAC1D \uD68C\uC0AC\uB294 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4"))), React.createElement("ul", null, pend.map(function (p) {
    return React.createElement("li", {
      key: p.e.id + p.k
    }, React.createElement("span", {
      className: "ad-tag is-draft"
    }, adKind(p.k), " v", p.t.version), React.createElement("b", null, p.e.title), React.createElement("span", {
      className: "ad-muted ad-small"
    }, (p.e.newItems || []).map(function (i) {
      return i.label || i.value;
    }).join(", "), " \uCD94\uAC00"), canEdit ? React.createElement("button", {
      className: "ad-btn",
      disabled: busy,
      onClick: function onClick() {
        return approve(p);
      }
    }, "\uC2B9\uC778 \u2192 \uC0C8 \uCD08\uC548") : null);
  })));
}
function AdTemplates(_ref9) {
  var role = _ref9.role,
    toast = _ref9.toast;
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    rows = _useState20[0],
    setRows = _useState20[1];
  var _useState21 = useState(""),
    _useState22 = _slicedToArray(_useState21, 2),
    err = _useState22[0],
    setErr = _useState22[1];
  var _useState23 = useState("mfg"),
    _useState24 = _slicedToArray(_useState23, 2),
    kind = _useState24[0],
    setKind = _useState24[1];
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    sel = _useState26[0],
    setSel = _useState26[1];
  var _useState27 = useState(""),
    _useState28 = _slicedToArray(_useState27, 2),
    text = _useState28[0],
    setText = _useState28[1];
  var _useState29 = useState(""),
    _useState30 = _slicedToArray(_useState29, 2),
    note = _useState30[0],
    setNote = _useState30[1];
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    busy = _useState32[0],
    setBusy = _useState32[1];
  var canEdit = role === "owner" || role === "ops";
  var _useState33 = useState(null),
    _useState34 = _slicedToArray(_useState33, 2),
    cos = _useState34[0],
    setCos = _useState34[1];
  var _useState35 = useState(""),
    _useState36 = _slicedToArray(_useState35, 2),
    from = _useState36[0],
    setFrom = _useState36[1];
  var loadCos = function loadCos() {
    if (cos) return;
    adSb.rpc("nm_admin_companies").then(function (r) {
      return setCos(adChk(r) || []);
    })["catch"](function () {
      return setCos([]);
    });
  };
  var importFrom = function importFrom() {
    if (!from) return;
    var c = (cos || []).find(function (x) {
      return x.id === from;
    });
    if (!confirm("'".concat(c ? c.name : "", "' \uC758 \uD654\uBA74 \uC124\uC815\uC73C\uB85C \uC774 \uCD08\uC548 \uB0B4\uC6A9\uC744 \uBC14\uAFB8\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? (\uC800\uC7A5 \uC804\uAE4C\uC9C0\uB294 \uBC18\uC601\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4)"))) return;
    run(_asyncToGenerator(_regenerator().m(function _callee6() {
      var cfg, _t13;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _t13 = adChk;
            _context6.n = 1;
            return adSb.rpc("nm_admin_company_settings", {
              p_company: from
            });
          case 1:
            cfg = _t13(_context6.v);
            setText(JSON.stringify(cfg || {}, null, 2));
            if (!note) setNote((c ? c.name : "") + " 화면 기준");
          case 2:
            return _context6.a(2);
        }
      }, _callee6);
    })), "불러왔습니다. 확인 후 저장해 주세요.");
  };
  var load = function () {
    var _ref1 = _asyncToGenerator(_regenerator().m(function _callee7(keepSel) {
      var d, t, _t14, _t15;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            _context7.p = 0;
            _t14 = adChk;
            _context7.n = 1;
            return adSb.from("nm_templates").select("key,version,status,config,note,created_at,published_at").order("version", {
              ascending: false
            });
          case 1:
            d = _t14(_context7.v);
            setRows(d || []);
            setErr("");
            if (keepSel) {
              t = (d || []).find(function (r) {
                return r.key === keepSel.key && r.version === keepSel.version;
              });
              pick(t || null);
            }
            _context7.n = 3;
            break;
          case 2:
            _context7.p = 2;
            _t15 = _context7.v;
            setErr(adErr(_t15));
            setRows([]);
          case 3:
            return _context7.a(2);
        }
      }, _callee7, null, [[0, 2]]);
    }));
    return function load(_x4) {
      return _ref1.apply(this, arguments);
    };
  }();
  useEffect(function () {
    load();
  }, []);
  var openLive = function openLive() {
    if (!cur) return;
    window.open("dashboard.html?tpl=" + encodeURIComponent(cur.key) + "&v=" + cur.version + "&label=" + encodeURIComponent(adKind(cur.key)), "_blank");
    toast("새 탭에서 편집하세요. 돌아오면 내용이 새로고침됩니다.");
  };
  var selRef = useRef(null);
  selRef.current = sel;
  var dirtyRef = useRef(false);
  useEffect(function () {
    var fn = function fn() {
      if (!dirtyRef.current && selRef.current) load(selRef.current);
    };
    window.addEventListener("focus", fn);
    return function () {
      return window.removeEventListener("focus", fn);
    };
  }, []);
  var pick = function pick(t) {
    setSel(t ? {
      key: t.key,
      version: t.version
    } : null);
    setText(t ? JSON.stringify(t.config || {}, null, 2) : "");
    setNote(t ? t.note || "" : "");
  };
  var list = (rows || []).filter(function (r) {
    return r.key === kind;
  });
  var cur = sel && (rows || []).find(function (r) {
    return r.key === sel.key && r.version === sel.version;
  });
  var live = function live(k) {
    return (rows || []).find(function (r) {
      return r.key === k && r.status === "published";
    });
  };
  var parsed = null,
    jsonErr = "";
  try {
    parsed = text.trim() ? JSON.parse(text) : {};
    if (!parsed || _typeof(parsed) !== "object" || Array.isArray(parsed)) {
      jsonErr = "{ } 모양이어야 합니다.";
      parsed = null;
    }
  } catch (x) {
    jsonErr = "JSON 형식 오류: " + x.message;
  }
  var dirty = cur && cur.status === "draft" && (JSON.stringify(cur.config || {}) !== JSON.stringify(parsed || {}) || (cur.note || "") !== note);
  dirtyRef.current = !!dirty;
  var run = function () {
    var _ref10 = _asyncToGenerator(_regenerator().m(function _callee8(fn, msg) {
      var r, _t16;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            setBusy(true);
            _context8.p = 1;
            _context8.n = 2;
            return fn();
          case 2:
            r = _context8.v;
            toast(msg);
            return _context8.a(2, r);
          case 3:
            _context8.p = 3;
            _t16 = _context8.v;
            toast(adErr(_t16), true);
            return _context8.a(2, null);
          case 4:
            _context8.p = 4;
            setBusy(false);
            return _context8.f(4);
          case 5:
            return _context8.a(2);
        }
      }, _callee8, null, [[1, 3, 4, 5]]);
    }));
    return function run(_x5, _x6) {
      return _ref10.apply(this, arguments);
    };
  }();
  var newDraft = function newDraft() {
    return run(_asyncToGenerator(_regenerator().m(function _callee9() {
      var v, _t17;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            _t17 = adChk;
            _context9.n = 1;
            return adSb.rpc("nm_admin_new_draft", {
              p_key: kind,
              p_from: cur ? cur.version : live(kind) ? live(kind).version : null
            });
          case 1:
            v = _t17(_context9.v);
            _context9.n = 2;
            return load({
              key: kind,
              version: v
            });
          case 2:
            return _context9.a(2);
        }
      }, _callee9);
    })), "새 초안을 만들었습니다.");
  };
  var save = function save() {
    if (!parsed) return;
    run(_asyncToGenerator(_regenerator().m(function _callee0() {
      var _t18;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            _t18 = adChk;
            _context0.n = 1;
            return adSb.rpc("nm_admin_save_draft", {
              p_key: cur.key,
              p_version: cur.version,
              p_config: parsed,
              p_note: note || null
            });
          case 1:
            _t18(_context0.v);
            _context0.n = 2;
            return load(sel);
          case 2:
            return _context0.a(2);
        }
      }, _callee0);
    })), "저장했습니다.");
  };
  var publish = function publish() {
    if (dirty) {
      toast("먼저 저장해 주세요", true);
      return;
    }
    if (!confirm("".concat(adKind(cur.key), " v").concat(cur.version, " \uC744 \uBC1C\uD589\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?\n\uC774 \uC5C5\uC885\uC73C\uB85C \uC0C8\uB85C \uB9CC\uB4DC\uB294 \uD68C\uC0AC\uBD80\uD130 \uC801\uC6A9\uB429\uB2C8\uB2E4"))) return;
    run(_asyncToGenerator(_regenerator().m(function _callee1() {
      var _t19;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            _t19 = adChk;
            _context1.n = 1;
            return adSb.rpc("nm_publish_template", {
              p_key: cur.key,
              p_version: cur.version
            });
          case 1:
            _t19(_context1.v);
            _context1.n = 2;
            return load(sel);
          case 2:
            return _context1.a(2);
        }
      }, _callee1);
    })), "발행했습니다");
  };
  var remove = function remove() {
    if (!confirm("v".concat(cur.version, " \uCD08\uC548\uC744 \uC9C0\uC6B0\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?"))) return;
    run(_asyncToGenerator(_regenerator().m(function _callee10() {
      var _t20;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            _t20 = adChk;
            _context10.n = 1;
            return adSb.rpc("nm_admin_delete_draft", {
              p_key: cur.key,
              p_version: cur.version
            });
          case 1:
            _t20(_context10.v);
            _context10.n = 2;
            return load();
          case 2:
            pick(null);
          case 3:
            return _context10.a(2);
        }
      }, _callee10);
    })), "초안을 지웠습니다.");
  };
  return React.createElement(React.Fragment, null, React.createElement(AdPending, {
    rows: rows,
    role: role,
    toast: toast,
    reload: function reload() {
      return load(sel);
    }
  }), React.createElement("section", {
    className: "ad-tpl"
  }, React.createElement("aside", {
    className: "ad-kinds",
    "aria-label": "\uC5C5\uC885"
  }, AD_KINDS.map(function (k) {
    var p = live(k.key);
    return React.createElement("button", {
      key: k.key,
      className: "ad-kind" + (kind === k.key ? " is-on" : ""),
      onClick: function onClick() {
        setKind(k.key);
        pick(null);
      }
    }, React.createElement("b", null, k.label), React.createElement("span", {
      className: "ad-mono"
    }, k.key), React.createElement("em", null, p ? "v" + p.version + " 발행 중" : "발행본 없음"));
  })), React.createElement("div", {
    className: "ad-tpl-main"
  }, React.createElement("div", {
    className: "ad-bar"
  }, React.createElement("h2", {
    className: "ad-h2"
  }, adKind(kind), " ", React.createElement("span", {
    className: "ad-mono ad-muted"
  }, kind)), canEdit ? React.createElement("button", {
    className: "ad-btn",
    onClick: newDraft,
    disabled: busy
  }, "+ \uC0C8 \uBC84\uC804 ", cur ? "(v".concat(cur.version, " \uBCF5\uC0AC)") : live(kind) ? "(v".concat(live(kind).version, " \uBCF5\uC0AC)") : "(빈 설정)") : null), err ? React.createElement("p", {
    className: "ad-err"
  }, err) : null, rows === null ? React.createElement("p", {
    className: "ad-muted"
  }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : !list.length ? React.createElement("p", {
    className: "ad-empty"
  }, "\uC544\uC9C1 \uBC84\uC804\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uBC1C\uD589\uBCF8\uC774 \uC5C6\uC73C\uBA74 \uC774 \uC5C5\uC885 \uD68C\uC0AC\uB294 ", React.createElement("b", null, "\uAE30\uBCF8(default)"), " \uBC1C\uD589\uBCF8\uC744 \uBC1B\uACE0, \uADF8\uAC83\uB3C4 \uC5C6\uC73C\uBA74 \uBE48 \uC124\uC815\uC73C\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4.") : React.createElement("table", {
    className: "ad-tbl"
  }, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uBC84\uC804"), React.createElement("th", null, "\uC0C1\uD0DC"), React.createElement("th", null, "\uBA54\uBAA8"), React.createElement("th", null, "\uB9CC\uB4E0 \uB54C"), React.createElement("th", null, "\uBC1C\uD589\uD55C \uB54C"))), React.createElement("tbody", null, list.map(function (t) {
    return React.createElement("tr", {
      key: t.version,
      className: cur && cur.version === t.version && cur.key === t.key ? "is-sel" : "",
      onClick: function onClick() {
        return pick(t);
      },
      tabIndex: 0,
      onKeyDown: function onKeyDown(e) {
        return e.key === "Enter" && pick(t);
      }
    }, React.createElement("td", {
      className: "ad-mono"
    }, "v", t.version), React.createElement("td", null, React.createElement("span", {
      className: "ad-tag is-" + t.status
    }, AD_STATUS[t.status])), React.createElement("td", null, t.note || ""), React.createElement("td", null, adDate(t.created_at)), React.createElement("td", null, adDate(t.published_at)));
  }))), cur ? React.createElement("div", {
    className: "ad-editor"
  }, React.createElement("div", {
    className: "ad-bar"
  }, React.createElement("h3", {
    className: "ad-h3"
  }, "v", cur.version, " \xB7 ", AD_STATUS[cur.status], cur.status !== "draft" ? " (읽기 전용 — 고치려면 새 버전)" : ""), React.createElement("div", {
    className: "ad-acts"
  }, canEdit && cur.status === "draft" ? React.createElement("button", {
    className: "ad-btn",
    onClick: remove,
    disabled: busy
  }, "\uCD08\uC548 \uC0AD\uC81C") : null, canEdit && cur.status === "draft" ? React.createElement("button", {
    className: "ad-btn is-main",
    onClick: openLive,
    disabled: busy || dirty
  }, "\uD654\uBA74\uC5D0\uC11C \uD3B8\uC9D1") : null, canEdit && cur.status === "draft" ? React.createElement("button", {
    className: "ad-btn",
    onClick: save,
    disabled: busy || !dirty || !parsed
  }, "\uC800\uC7A5") : null, role === "owner" && cur.status !== "published" ? React.createElement("button", {
    className: "ad-btn is-main",
    onClick: publish,
    disabled: busy || !parsed
  }, "\uBC1C\uD589") : null)), React.createElement("label", {
    className: "ad-fld"
  }, "\uBA54\uBAA8", React.createElement("input", {
    value: note,
    onChange: function onChange(e) {
      return setNote(e.target.value);
    },
    readOnly: cur.status !== "draft" || !canEdit,
    placeholder: "\uBB34\uC5C7\uC744 \uBC14\uAFE8\uB294\uC9C0"
  })), canEdit && cur.status === "draft" ? React.createElement("div", {
    className: "ad-import"
  }, React.createElement("span", null, "\uD68C\uC0AC \uD654\uBA74 \uAC00\uC838\uC624\uAE30"), React.createElement("select", {
    value: from,
    onFocus: loadCos,
    onMouseDown: loadCos,
    onChange: function onChange(e) {
      return setFrom(e.target.value);
    },
    "aria-label": "\uD654\uBA74\uC744 \uAC00\uC838\uC62C \uD68C\uC0AC"
  }, React.createElement("option", {
    value: ""
  }, cos === null ? "회사 고르기" : cos.length ? "회사 고르기" : "회사 없음"), (cos || []).map(function (c) {
    return React.createElement("option", {
      key: c.id,
      value: c.id
    }, c.name, c.ceo ? " \xB7 ".concat(c.ceo) : "");
  })), React.createElement("button", {
    className: "ad-btn",
    onClick: importFrom,
    disabled: busy || !from
  }, "\uAC00\uC838\uC624\uAE30")) : null, React.createElement("label", {
    className: "ad-fld"
  }, React.createElement("span", null, "\uD654\uBA74 \uC124\uC815 (JSON)", parsed ? React.createElement("span", {
    className: "ad-muted ad-small",
    style: {
      fontWeight: 400
    }
  }, " \xB7 ", Object.keys(parsed).length, "\uCE78") : null), React.createElement("textarea", {
    className: "ad-json",
    spellCheck: false,
    value: text,
    onChange: function onChange(e) {
      return setText(e.target.value);
    },
    readOnly: cur.status !== "draft" || !canEdit,
    rows: 16
  })), jsonErr ? React.createElement("p", {
    className: "ad-err"
  }, jsonErr) : React.createElement("p", {
    className: "ad-muted ad-small"
  }, "\uD0A4 = \uD654\uBA74 \uC124\uC815 \uC800\uC7A5 \uC774\uB984(\uC608: ", React.createElement("code", {
    className: "ad-code"
  }, "nonamed.nav.cfg.v1"), " \uBA54\uB274, ", React.createElement("code", {
    className: "ad-code"
  }, "nonamed.purchase.listCols.v1"), " \uB9E4\uC785 \uBAA9\uB85D \uC5F4). \uC9C1\uC811 \uACE0\uCE58\uAE30\uBCF4\uB2E4 ", React.createElement("b", null, "[\uD654\uBA74\uC5D0\uC11C \uD3B8\uC9D1]"), "\uC73C\uB85C \uC2E4\uC81C \uD654\uBA74\uC744 \uBCF4\uBA70 \uBC14\uAFB8\uC138\uC694(\uBC14\uAFB8\uBA74 \uC774 \uCD08\uC548\uC5D0 \uC790\uB3D9 \uC800\uC7A5). \uD68C\uC0AC\uB97C \uB9CC\uB4E4 \uB54C \uD55C \uBC88 \uBCF5\uC0AC\uB418\uACE0, \uC774\uBBF8 \uB9CC\uB4E0 \uD68C\uC0AC\uC5D0\uB294 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB300\uC2DC\uBCF4\uB4DC \uBC30\uCE58\uB294 \uC0AC\uB78C\uB9C8\uB2E4 \uB530\uB85C\uB77C \uD15C\uD50C\uB9BF\uC5D0 \uB123\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.")) : list.length ? React.createElement("p", {
    className: "ad-muted"
  }, "\uBC84\uC804\uC744 \uB204\uB974\uBA74 \uB0B4\uC6A9\uC744 \uBCF4\uACE0 \uACE0\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4.") : null, kind === "default" ? React.createElement(AdChangelog, null) : null)));
}
function AdChangelog() {
  var _useState37 = useState(null),
    _useState38 = _slicedToArray(_useState37, 2),
    log = _useState38[0],
    setLog = _useState38[1];
  var _useState39 = useState(""),
    _useState40 = _slicedToArray(_useState39, 2),
    err = _useState40[0],
    setErr = _useState40[1];
  var _useState41 = useState(false),
    _useState42 = _slicedToArray(_useState41, 2),
    all = _useState42[0],
    setAll = _useState42[1];
  useEffect(function () {
    fetch("changelog.json?t=" + Date.now(), {
      cache: "no-store"
    }).then(function (r) {
      return r.json();
    }).then(function (j) {
      return setLog(j.entries || []);
    })["catch"](function () {
      setErr("이력을 불러오지 못했습니다.");
      setLog([]);
    });
  }, []);
  var shown = (log || []).slice(0, all ? 999 : 8);
  return React.createElement("div", {
    className: "ad-log"
  }, React.createElement("div", {
    className: "ad-bar"
  }, React.createElement("h3", {
    className: "ad-h3"
  }, "\uC571 \uAE30\uBCF8\uAC12 \uBCC0\uACBD \uC774\uB825 ", React.createElement("span", {
    className: "ad-muted ad-small"
  }, "\uBAA8\uB4E0 \uD68C\uC0AC \uACF5\uD1B5 \uD654\uBA74 \xB7 Claude\uAC00 \uBC14\uAFC0 \uB54C\uB9C8\uB2E4 \uCD94\uAC00"))), err ? React.createElement("p", {
    className: "ad-err"
  }, err) : null, log === null ? React.createElement("p", {
    className: "ad-muted"
  }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : !log.length ? React.createElement("p", {
    className: "ad-empty"
  }, "\uC774\uB825\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : React.createElement("ol", {
    className: "ad-log-list"
  }, shown.map(function (e, i) {
    return React.createElement("li", {
      key: i,
      className: "ad-log-item"
    }, React.createElement("div", {
      className: "ad-log-h"
    }, React.createElement("span", {
      className: "ad-mono ad-small"
    }, e.date), React.createElement("span", {
      className: "ad-tag is-" + (e.area === "고객 화면" ? "published" : e.area === "운영자 화면" ? "draft" : "archived")
    }, e.area), React.createElement("b", null, e.title)), e.screens && e.screens.length ? React.createElement("div", {
      className: "ad-log-sc"
    }, e.screens.map(function (x) {
      return React.createElement("span", {
        key: x
      }, x);
    })) : null, React.createElement("ul", null, (e.items || []).map(function (t, j) {
      return React.createElement("li", {
        key: j
      }, t);
    })));
  })), log && log.length > 8 ? React.createElement("button", {
    className: "ad-link",
    onClick: function onClick() {
      return setAll(function (a) {
        return !a;
      });
    }
  }, all ? "접기" : "이전 이력 " + (log.length - 8) + "건 더 보기") : null);
}
function AdCompanies() {
  var _useState43 = useState(null),
    _useState44 = _slicedToArray(_useState43, 2),
    rows = _useState44[0],
    setRows = _useState44[1];
  var _useState45 = useState(""),
    _useState46 = _slicedToArray(_useState45, 2),
    err = _useState46[0],
    setErr = _useState46[1];
  var _useState47 = useState(""),
    _useState48 = _slicedToArray(_useState47, 2),
    q = _useState48[0],
    setQ = _useState48[1];
  useEffect(function () {
    adSb.rpc("nm_admin_companies").then(function (r) {
      setRows(adChk(r) || []);
    })["catch"](function (x) {
      setErr(adErr(x));
      setRows([]);
    });
  }, []);
  var shown = useMemo(function () {
    return (rows || []).filter(function (c) {
      return !q.trim() || [c.name, c.ceo, c.biz, c.biz_type].join(" ").toLowerCase().includes(q.trim().toLowerCase());
    });
  }, [rows, q]);
  return React.createElement("section", null, React.createElement("div", {
    className: "ad-bar"
  }, React.createElement("h2", {
    className: "ad-h2"
  }, "\uD68C\uC0AC ", React.createElement("span", {
    className: "ad-muted"
  }, rows ? rows.length : "")), React.createElement("input", {
    className: "ad-search",
    placeholder: "\uD68C\uC0AC\uBA85\xB7\uB300\uD45C\uC790\xB7\uC0AC\uC5C5\uC790\uBC88\uD638 \uAC80\uC0C9",
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    }
  })), React.createElement("p", {
    className: "ad-muted ad-small"
  }, "\uD68C\uC0AC \uAE30\uBCF8 \uC815\uBCF4\uB9CC \uBCF4\uC785\uB2C8\uB2E4. \uACE0\uAC1D\uC758 \uAC70\uB798 \uB370\uC774\uD130\uB294 \uACE0\uAC1D \uB3D9\uC758 \uC5C6\uC774\uB294 \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"), err ? React.createElement("p", {
    className: "ad-err"
  }, err) : null, rows === null ? React.createElement("p", {
    className: "ad-muted"
  }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : !shown.length ? React.createElement("p", {
    className: "ad-empty"
  }, rows.length ? "검색 결과가 없습니다" : "아직 가입한 회사가 없습니다") : React.createElement("div", {
    className: "ad-scroll"
  }, React.createElement("table", {
    className: "ad-tbl"
  }, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uD68C\uC0AC\uBA85"), React.createElement("th", null, "\uB300\uD45C\uC790"), React.createElement("th", null, "\uC0AC\uC5C5\uC790\uBC88\uD638"), React.createElement("th", null, "\uC5C5\uC885 \uD15C\uD50C\uB9BF"), React.createElement("th", null, "\uAD6C\uC131\uC6D0"), React.createElement("th", null, "\uB9CC\uB4E0 \uB54C"), React.createElement("th", null, "\uBB34\uB8CC \uCCB4\uD5D8 \uB05D"))), React.createElement("tbody", null, shown.map(function (c) {
    return React.createElement("tr", {
      key: c.id
    }, React.createElement("td", null, React.createElement("b", null, c.name)), React.createElement("td", null, c.ceo || "-"), React.createElement("td", {
      className: "ad-mono"
    }, c.biz || "-"), React.createElement("td", null, c.template_key ? "".concat(adKind(c.template_key), " v").concat(c.template_version) : React.createElement("span", {
      className: "ad-muted"
    }, "\uC5C6\uC74C")), React.createElement("td", {
      className: "ad-num"
    }, c.members), React.createElement("td", null, adDate(c.created_at)), React.createElement("td", null, adDate(c.trial_end)));
  })))));
}
function AdAudit(_ref15) {
  var role = _ref15.role;
  var _useState49 = useState(null),
    _useState50 = _slicedToArray(_useState49, 2),
    rows = _useState50[0],
    setRows = _useState50[1];
  var _useState51 = useState(""),
    _useState52 = _slicedToArray(_useState51, 2),
    err = _useState52[0],
    setErr = _useState52[1];
  useEffect(function () {
    if (role !== "owner") {
      setRows([]);
      return;
    }
    adSb.from("nm_audit_log").select("*").order("at", {
      ascending: false
    }).limit(300).then(function (r) {
      return setRows(adChk(r) || []);
    })["catch"](function (x) {
      setErr(adErr(x));
      setRows([]);
    });
  }, [role]);
  if (role !== "owner") return React.createElement("p", {
    className: "ad-empty"
  }, "\uAC10\uC0AC \uAE30\uB85D\uC740 \uCD5C\uACE0\uAD00\uB9AC\uC790\uB9CC \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.");
  return React.createElement("section", null, React.createElement("div", {
    className: "ad-bar"
  }, React.createElement("h2", {
    className: "ad-h2"
  }, "\uAC10\uC0AC \uAE30\uB85D ", React.createElement("span", {
    className: "ad-muted"
  }, "\uCD5C\uADFC 300\uAC74"))), React.createElement("p", {
    className: "ad-muted ad-small"
  }, "\uCD94\uAC00\uB9CC \uB418\uACE0 \uACE0\uCE58\uAC70\uB098 \uC9C0\uC6B8 \uC218 \uC5C6\uB294 \uAE30\uB85D\uC785\uB2C8\uB2E4."), err ? React.createElement("p", {
    className: "ad-err"
  }, err) : null, rows === null ? React.createElement("p", {
    className: "ad-muted"
  }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : !rows.length ? React.createElement("p", {
    className: "ad-empty"
  }, "\uAE30\uB85D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : React.createElement("div", {
    className: "ad-scroll"
  }, React.createElement("table", {
    className: "ad-tbl"
  }, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uB54C"), React.createElement("th", null, "\uB204\uAC00"), React.createElement("th", null, "\uBB34\uC5C7\uC744"), React.createElement("th", null, "\uB0B4\uC6A9"))), React.createElement("tbody", null, rows.map(function (a) {
    return React.createElement("tr", {
      key: a.id
    }, React.createElement("td", null, adDate(a.at)), React.createElement("td", null, a.actor_email || "-"), React.createElement("td", null, AD_ACTION[a.action] || a.action), React.createElement("td", {
      className: "ad-mono ad-small"
    }, a.detail ? JSON.stringify(a.detail) : ""));
  })))));
}
function AdStaff() {
  var _useState53 = useState(null),
    _useState54 = _slicedToArray(_useState53, 2),
    rows = _useState54[0],
    setRows = _useState54[1];
  var _useState55 = useState(""),
    _useState56 = _slicedToArray(_useState55, 2),
    err = _useState56[0],
    setErr = _useState56[1];
  useEffect(function () {
    adSb.from("nm_staff").select("email,role,active,created_at").order("created_at").then(function (r) {
      return setRows(adChk(r) || []);
    })["catch"](function (x) {
      setErr(adErr(x));
      setRows([]);
    });
  }, []);
  return React.createElement("section", null, React.createElement("div", {
    className: "ad-bar"
  }, React.createElement("h2", {
    className: "ad-h2"
  }, "\uC6B4\uC601\uC790")), React.createElement("p", {
    className: "ad-muted ad-small"
  }, "\uC6B4\uC601\uC790 \uCD94\uAC00\uB294 \uC9C0\uAE08\uC740 Supabase SQL\uB85C \uD569\uB2C8\uB2E4 (step4_admin.sql \uC758 \"\uC6B4\uC601\uC790 \uB4F1\uB85D\" \uBD80\uBD84\uC5D0 \uC774\uBA54\uC77C\uB9CC \uBC14\uAFD4 \uC2E4\uD589). \uC5ED\uD560: \uCD5C\uACE0\uAD00\uB9AC\uC790 \xB7 \uC6B4\uC601 \xB7 \uACE0\uAC1D\uC9C0\uC6D0 \xB7 \uC601\uC5C5."), err ? React.createElement("p", {
    className: "ad-err"
  }, err) : null, rows === null ? React.createElement("p", {
    className: "ad-muted"
  }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : React.createElement("table", {
    className: "ad-tbl"
  }, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uC774\uBA54\uC77C"), React.createElement("th", null, "\uC5ED\uD560"), React.createElement("th", null, "\uC0C1\uD0DC"), React.createElement("th", null, "\uB4F1\uB85D\uD55C \uB54C"))), React.createElement("tbody", null, rows.map(function (s) {
    return React.createElement("tr", {
      key: s.email
    }, React.createElement("td", null, s.email), React.createElement("td", null, AD_ROLE[s.role] || s.role), React.createElement("td", null, s.active ? "사용" : "중지"), React.createElement("td", null, adDate(s.created_at)));
  }))));
}
var PV_PAGES = [["dashboard.html", "대시보드"], ["매출관리.html", "매출"], ["매입관리.html", "매입"], ["거래처등록.html", "거래처"], ["품목리스트.html", "품목"], ["입출금관리.html", "입출금"], ["세금관리.html", "세금"]];
function AdPreview(_ref16) {
  var role = _ref16.role;
  var _useState57 = useState([]),
    _useState58 = _slicedToArray(_useState57, 2),
    rows = _useState58[0],
    setRows = _useState58[1];
  var _useState59 = useState("__default"),
    _useState60 = _slicedToArray(_useState59, 2),
    sel = _useState60[0],
    setSel = _useState60[1];
  var _useState61 = useState({}),
    _useState62 = _slicedToArray(_useState61, 2),
    ver = _useState62[0],
    setVer = _useState62[1];
  var _useState63 = useState("dashboard.html"),
    _useState64 = _slicedToArray(_useState63, 2),
    page = _useState64[0],
    setPage = _useState64[1];
  var _useState65 = useState("pc"),
    _useState66 = _slicedToArray(_useState65, 2),
    dev = _useState66[0],
    setDev = _useState66[1];
  var _useState67 = useState(0),
    _useState68 = _slicedToArray(_useState67, 2),
    nonce = _useState68[0],
    setNonce = _useState68[1];
  var boxRef = useRef(null);
  var _useState69 = useState(900),
    _useState70 = _slicedToArray(_useState69, 2),
    boxW = _useState70[0],
    setBoxW = _useState70[1];
  var canEdit = role === "owner" || role === "ops";
  var load = function load() {
    return adSb.from("nm_templates").select("key,version,status").order("version", {
      ascending: false
    }).then(function (r) {
      return setRows(adChk(r) || []);
    })["catch"](function () {
      return setRows([]);
    });
  };
  useEffect(function () {
    load();
  }, []);
  useEffect(function () {
    var fn = function fn() {
      load();
      setNonce(function (n) {
        return n + 1;
      });
    };
    window.addEventListener("focus", fn);
    return function () {
      return window.removeEventListener("focus", fn);
    };
  }, []);
  useEffect(function () {
    var el = boxRef.current;
    if (!el) return;
    var ro = new ResizeObserver(function () {
      return setBoxW(el.clientWidth);
    });
    ro.observe(el);
    setBoxW(el.clientWidth);
    return function () {
      return ro.disconnect();
    };
  }, []);
  var versOf = function versOf(k) {
    return rows.filter(function (r) {
      return r.key === k;
    });
  };
  var defVer = function defVer(k) {
    var vs = versOf(k);
    var p = vs.find(function (r) {
      return r.status === "published";
    });
    return p ? p.version : vs[0] ? vs[0].version : null;
  };
  var curVer = sel === "__default" ? null : ver[sel] != null ? ver[sel] : defVer(sel);
  var curRow = rows.find(function (r) {
    return r.key === sel && r.version === curVer;
  });
  var label = sel === "__default" ? "기본값" : adKind(sel);
  var src = sel === "__default" || curVer == null ? page + "?demo=1&embed=1&n=" + nonce : page + "?tplview=" + encodeURIComponent(sel) + "&v=" + curVer + "&label=" + encodeURIComponent(label) + "&embed=1&n=" + nonce;
  var W = dev === "pc" ? 1280 : 390,
    Hh = dev === "pc" ? 800 : 844;
  var scale = Math.min(1, (boxW - 34) / W);
  var openTab = function openTab() {
    return window.open(src.replace("&embed=1", ""), "_blank");
  };
  var edit = function edit() {
    return window.open(page + "?tpl=" + encodeURIComponent(sel) + "&v=" + curVer + "&label=" + encodeURIComponent(label), "_blank");
  };
  return React.createElement("section", {
    className: "ad-pv"
  }, React.createElement("aside", {
    className: "ad-kinds",
    "aria-label": "\uBBF8\uB9AC\uBCFC \uD654\uBA74"
  }, React.createElement("button", {
    className: "ad-kind" + (sel === "__default" ? " is-on" : ""),
    onClick: function onClick() {
      return setSel("__default");
    }
  }, React.createElement("b", null, "\uAE30\uBCF8\uAC12"), React.createElement("span", {
    className: "ad-mono"
  }, "\uBAA8\uB4E0 \uD68C\uC0AC"), React.createElement("em", null, "\uC571 \uAE30\uBCF8 \uD654\uBA74 (Claude\uAC00 \uB9CC\uB4DC\uB294 \uD654\uBA74)")), AD_KINDS.filter(function (k) {
    return k.key !== "default" || versOf("default").length;
  }).map(function (k) {
    var vs = versOf(k.key),
      d = defVer(k.key),
      p = vs.find(function (r) {
        return r.status === "published";
      });
    return React.createElement("button", {
      key: k.key,
      className: "ad-kind" + (sel === k.key ? " is-on" : ""),
      onClick: function onClick() {
        return setSel(k.key);
      }
    }, React.createElement("b", null, k.label), React.createElement("span", {
      className: "ad-mono"
    }, k.key), React.createElement("em", null, p ? "v" + p.version + " 발행 중" : d != null ? "초안 v" + d + "만 있음" : "템플릿 없음 → 기본값과 같음"));
  })), React.createElement("div", {
    className: "ad-pv-main"
  }, React.createElement("div", {
    className: "ad-bar"
  }, React.createElement("div", {
    className: "ad-pv-ctl"
  }, React.createElement("h2", {
    className: "ad-h2"
  }, label), sel !== "__default" && versOf(sel).length ? React.createElement("select", {
    className: "ad-sel",
    value: curVer == null ? "" : curVer,
    onChange: function onChange(e) {
      return setVer(function (v) {
        return _objectSpread(_objectSpread({}, v), {}, _defineProperty({}, sel, Number(e.target.value)));
      });
    },
    "aria-label": "\uBC84\uC804"
  }, versOf(sel).map(function (r) {
    return React.createElement("option", {
      key: r.version,
      value: r.version
    }, "v", r.version, " \xB7 ", AD_STATUS[r.status]);
  })) : null), React.createElement("div", {
    className: "ad-acts"
  }, React.createElement("div", {
    className: "ad-seg",
    role: "group",
    "aria-label": "\uAE30\uAE30"
  }, React.createElement("button", {
    className: dev === "pc" ? "is-on" : "",
    "aria-pressed": dev === "pc",
    onClick: function onClick() {
      return setDev("pc");
    }
  }, "PC"), React.createElement("button", {
    className: dev === "m" ? "is-on" : "",
    "aria-pressed": dev === "m",
    onClick: function onClick() {
      return setDev("m");
    }
  }, "\uD734\uB300\uD3F0")), React.createElement("button", {
    className: "ad-btn",
    onClick: function onClick() {
      return setNonce(function (n) {
        return n + 1;
      });
    }
  }, "\uC0C8\uB85C\uACE0\uCE68"), React.createElement("button", {
    className: "ad-btn",
    onClick: openTab
  }, "\uC0C8 \uD0ED\uC5D0\uC11C \uD06C\uAC8C"), canEdit && curRow && curRow.status === "draft" ? React.createElement("button", {
    className: "ad-btn is-main",
    onClick: edit
  }, "\uD654\uBA74\uC5D0\uC11C \uD3B8\uC9D1") : null)), React.createElement("nav", {
    className: "ad-pv-pages",
    "aria-label": "\uD654\uBA74"
  }, PV_PAGES.map(function (_ref17) {
    var _ref18 = _slicedToArray(_ref17, 2),
      f = _ref18[0],
      n = _ref18[1];
    return React.createElement("button", {
      key: f,
      className: "ad-tab" + (page === f ? " is-on" : ""),
      onClick: function onClick() {
        return setPage(f);
      }
    }, n);
  })), React.createElement("p", {
    className: "ad-muted ad-small"
  }, sel === "__default" ? "모든 회사의 기본 화면입니다. 업종 템플릿이 없거나 비어 있으면 이 화면으로 시작합니다." : curVer == null ? "이 업종은 템플릿이 없어서 기본값과 같은 화면으로 시작합니다." : "이 업종으로 가입하면 이 화면으로 시작합니다" + (curRow && curRow.status !== "published" ? " (발행해야 적용됩니다)" : "") + ".", " \uB370\uC774\uD130\uB294 \uACAC\uBCF8\uC774\uACE0, \uBBF8\uB9AC\uBCF4\uAE30 \uC548\uC5D0\uC11C \uBC14\uAFBC \uAC74 \uC800\uC7A5\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uD0ED\uC5D0\uC11C \uD3B8\uC9D1\uD558\uACE0 \uB3CC\uC544\uC624\uBA74 \uC790\uB3D9\uC73C\uB85C \uC0C8\uB85C\uACE0\uCE68\uB429\uB2C8\uB2E4."), React.createElement("div", {
    className: "ad-pv-box",
    ref: boxRef
  }, React.createElement("div", {
    className: "ad-pv-frame",
    style: {
      width: W * scale,
      height: Hh * scale
    }
  }, React.createElement("iframe", {
    key: src + dev,
    title: label + " 화면 미리보기",
    src: src,
    style: {
      width: W,
      height: Hh,
      transform: "scale(" + scale + ")"
    }
  })))));
}
var AD_TABS = [{
  key: "pv",
  label: "화면 미리보기"
}, {
  key: "tpl",
  label: "업종 템플릿"
}, {
  key: "co",
  label: "회사"
}, {
  key: "audit",
  label: "감사 기록"
}, {
  key: "staff",
  label: "운영자"
}];
function AdConsole(_ref19) {
  var me = _ref19.me,
    onOut = _ref19.onOut;
  var _useState71 = useState(function () {
      var h = location.hash.slice(1);
      return AD_TABS.some(function (t) {
        return t.key === h;
      }) ? h : "pv";
    }),
    _useState72 = _slicedToArray(_useState71, 2),
    tab = _useState72[0],
    setTab = _useState72[1];
  var _useState73 = useState(null),
    _useState74 = _slicedToArray(_useState73, 2),
    msg = _useState74[0],
    setMsg = _useState74[1];
  var toast = function toast(text, bad) {
    setMsg({
      text: text,
      bad: bad,
      at: Date.now()
    });
  };
  useEffect(function () {
    if (!msg) return;
    var t = setTimeout(function () {
      return setMsg(null);
    }, 3200);
    return function () {
      return clearTimeout(t);
    };
  }, [msg]);
  var go = function go(k) {
    setTab(k);
    history.replaceState(null, "", "#" + k);
  };
  return React.createElement("div", {
    className: "ad-app"
  }, React.createElement("header", {
    className: "ad-top"
  }, React.createElement("div", {
    className: "ad-brand"
  }, "n.", React.createElement("span", null, "\uC6B4\uC601\uC790")), React.createElement("nav", {
    className: "ad-tabs",
    role: "tablist"
  }, AD_TABS.map(function (t) {
    return React.createElement("button", {
      key: t.key,
      role: "tab",
      "aria-selected": tab === t.key,
      className: "ad-tab" + (tab === t.key ? " is-on" : ""),
      onClick: function onClick() {
        return go(t.key);
      }
    }, t.label);
  })), React.createElement("div", {
    className: "ad-me"
  }, React.createElement("span", null, me.email), React.createElement("em", null, AD_ROLE[me.role] || me.role), React.createElement("button", {
    className: "ad-btn",
    onClick: onOut
  }, "\uB85C\uADF8\uC544\uC6C3"))), React.createElement("main", {
    className: "ad-main"
  }, tab === "pv" ? React.createElement(AdPreview, {
    role: me.role
  }) : tab === "tpl" ? React.createElement(AdTemplates, {
    role: me.role,
    toast: toast
  }) : tab === "co" ? React.createElement(AdCompanies, null) : tab === "audit" ? React.createElement(AdAudit, {
    role: me.role
  }) : React.createElement(AdStaff, null)), msg ? React.createElement("div", {
    className: "ad-toast" + (msg.bad ? " is-bad" : ""),
    role: "status"
  }, msg.text) : null);
}
function AdminApp() {
  var _useState75 = useState(null),
    _useState76 = _slicedToArray(_useState75, 2),
    me = _useState76[0],
    setMe = _useState76[1];
  var out = function () {
    var _ref20 = _asyncToGenerator(_regenerator().m(function _callee11() {
      var _t21;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            _context11.p = 0;
            _context11.n = 1;
            return adSb.auth.signOut({
              scope: "local"
            });
          case 1:
            _context11.n = 3;
            break;
          case 2:
            _context11.p = 2;
            _t21 = _context11.v;
          case 3:
            setMe(null);
            history.replaceState(null, "", location.pathname);
          case 4:
            return _context11.a(2);
        }
      }, _callee11, null, [[0, 2]]);
    }));
    return function out() {
      return _ref20.apply(this, arguments);
    };
  }();
  return me ? React.createElement(AdConsole, {
    me: me,
    onOut: out
  }) : React.createElement(AdGate, {
    onReady: setMe
  });
}
ReactDOM.createRoot(document.getElementById("app")).render(React.createElement(AdminApp, null));