"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u && null != _n.return) { var r = _n.return(); if (Object(r) !== r) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var AC_COMP = "nonamed.companies.v1",
  AC_SESSION = "nonamed.session.v1",
  AC_USERS = "nonamed.users.v1";
var AC_ROLES = ["관리자", "일반", "조회전용"];
var AC_ROLE_DESC = {
  "관리자": "모든 메뉴·설정·구성원 관리",
  "일반": "입력·조회 (구성원 관리 제외)",
  "조회전용": "조회만 가능"
};
var acRead = function acRead(k, d) {
  try {
    var v = JSON.parse(localStorage.getItem(k));
    return v == null ? d : v;
  } catch (e) {
    return d;
  }
};
var acWrite = function acWrite(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};
var acCompanies = function acCompanies() {
  return acRead(AC_COMP, []);
};
var acSession = function acSession() {
  return acRead(AC_SESSION, null);
};
var acDigits = function acDigits(v) {
  return String(v || "").replace(/\D/g, "");
};
function acCode() {
  var used = new Set(acCompanies().map(function (c) {
    return String(c.invite || "");
  }));
  var s;
  do {
    s = String(Math.floor(Math.random() * 1e6)).padStart(6, "0");
  } while (used.has(s));
  return s;
}
function acSetSession(patch) {
  var s = _objectSpread(_objectSpread({}, acSession() || {}), patch);
  acWrite(AC_SESSION, s);
  window.dispatchEvent(new CustomEvent("nonamed:account"));
  return s;
}
var AC_VAT_ROUNDS = ["절사", "반올림", "올림"];
var NM_VAT_RATE = 0.1;
function nmVatRate(tax) {
  return String(tax || "과세") === "과세" ? NM_VAT_RATE : 0;
}
function nmVatRound(v) {
  var c = acMyCompany(),
    m = c && c.vatRound || "절사";
  var x = Math.round(v * 1000) / 1000;
  return m === "반올림" ? Math.round(x) : m === "올림" ? Math.ceil(x) : Math.floor(x);
}
function nmLineVat(l) {
  if (!l) return 0;
  if (l.vat != null && l.vat !== "") return Number(l.vat) || 0;
  return nmVatRound((Number(l.qty) || 0) * (Number(l.price) || 0) * nmVatRate(l.tax));
}
window.nmVatRate = nmVatRate;
window.nmLineVat = nmLineVat;
window.nmVatRound = nmVatRound;
function acMyCompany() {
  var s = acSession();
  return s && s.companyId ? acCompanies().find(function (c) {
    return c.id === s.companyId;
  }) || null : null;
}
var AC_TRIAL_DAYS = 7;
var AC_PRICE = 29000;
function acBilling(c) {
  if (!c) return {
    status: "none"
  };
  var created = new Date(c.created || Date.now()).getTime();
  var trialEnd = c.trialEnd ? new Date(c.trialEnd).getTime() : created + AC_TRIAL_DAYS * 864e5;
  if (c.billing && c.billing.status === "active") return _objectSpread({
    status: "active",
    trialEnd: trialEnd
  }, c.billing);
  var force = /[?&]expire=1/.test(location.search);
  var left = Math.ceil((trialEnd - Date.now()) / 864e5);
  if (acServer() && !(window.NM_SUPABASE && window.NM_SUPABASE.billing)) return {
    status: "beta",
    trialEnd: trialEnd,
    left: left
  };
  return force || left <= 0 ? {
    status: "expired",
    trialEnd: trialEnd,
    left: 0
  } : {
    status: "trial",
    trialEnd: trialEnd,
    left: left
  };
}
var AC_MENUS = [["home", "대시보드"], ["partners", "거래처"], ["items", "품목·재고"], ["purchase", "매입"], ["sales", "매출"], ["collect", "입출금"], ["tax", "세금"]];
var AC_LEVELS = ["입력", "조회", "숨김"];
var AC_LEVEL_DESC = {
  "입력": "신규·수정·삭제 가능",
  "조회": "보기만 가능 (신규·저장·삭제 버튼 숨김)",
  "숨김": "메뉴가 보이지 않고 접근 불가"
};
var AC_DEFAULT_PERMS = {
  "일반": {
    home: "조회",
    partners: "입력",
    items: "입력",
    purchase: "입력",
    sales: "입력",
    collect: "조회",
    tax: "조회"
  },
  "조회전용": {
    home: "조회",
    partners: "조회",
    items: "조회",
    purchase: "조회",
    sales: "조회",
    collect: "숨김",
    tax: "숨김"
  }
};
function acPermsOf(c) {
  var p = c && c.perms || {};
  return {
    "일반": _objectSpread(_objectSpread({}, AC_DEFAULT_PERMS["일반"]), p["일반"] || {}),
    "조회전용": _objectSpread(_objectSpread({}, AC_DEFAULT_PERMS["조회전용"]), p["조회전용"] || {})
  };
}
function acLevel(menu) {
  var s = acSession();
  if (!s || !s.role || s.role === "관리자") return "입력";
  var c = acMyCompany();
  if (!c) return "입력";
  return (acPermsOf(c)[s.role] || {})[menu] || "입력";
}
var acServer = function acServer() {
  return !!(window.nmAuth && window.nmAuth.on);
};
function acLogout() {
  if (acServer()) {
    window.nmAuth.signOut();
    return;
  }
  try {
    localStorage.removeItem(AC_SESSION);
    sessionStorage.removeItem("nonamed.sessionAlive.v1");
    document.cookie = "nm_alive=; path=/; max-age=0";
  } catch (e) {}
  window.location.href = "login.html";
}
window.acLogout = acLogout;
function acSaveCompany(c) {
  var list = acCompanies();
  var prev = list.find(function (x) {
    return x.id === c.id;
  });
  acWrite(AC_COMP, prev ? list.map(function (x) {
    return x.id === c.id ? c : x;
  }) : [].concat(_toConsumableArray(list), [c]));
  window.dispatchEvent(new CustomEvent("nonamed:account"));
  if (acServer() && prev) window.nmAuth.saveCompany(c, prev).catch(function (e) {
    if (window.showToast) window.showToast("서버 저장 실패: " + window.nmAuth.errMsg(e));
    window.nmAuth.sync().catch(function () {});
  });
}
function acCreateCompany(_ref) {
  var name = _ref.name,
    ceo = _ref.ceo,
    biz = _ref.biz,
    phone = _ref.phone;
  var s = acSession() || {};
  var c = {
    id: "C-" + Date.now().toString(36).toUpperCase(),
    name: name.trim(),
    ceo: (ceo || "").trim(),
    biz: biz || "",
    phone: phone || "",
    owner: s.id,
    invite: acCode(),
    created: new Date().toISOString(),
    trialEnd: new Date(Date.now() + AC_TRIAL_DAYS * 864e5).toISOString(),
    members: [{
      userId: s.id,
      name: s.ceo || s.id,
      role: "관리자",
      joined: new Date().toISOString()
    }]
  };
  acSaveCompany(c);
  acSetSession({
    companyId: c.id,
    company: c.name,
    role: "관리자",
    needsProfile: false
  });
  return c;
}
function acJoinCompany(code) {
  var s = acSession() || {};
  var norm = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  var c = acCompanies().find(function (x) {
    return x.invite.replace("-", "") === norm;
  });
  if (!c) return null;
  if (!c.members.some(function (m) {
    return m.userId === s.id;
  })) c.members.push({
    userId: s.id,
    name: s.ceo || s.id,
    role: "일반",
    joined: new Date().toISOString()
  });
  acSaveCompany(c);
  var role = c.members.find(function (m) {
    return m.userId === s.id;
  }).role;
  acSetSession({
    companyId: c.id,
    company: c.name,
    role: role,
    needsProfile: false
  });
  return c;
}
function acNeedsOnboard() {
  var s = acSession();
  if (!s || !s.id) return false;
  if (s.companyId && acMyCompany()) {
    var c = acMyCompany();
    var m = c.members.find(function (x) {
      return x.userId === s.id;
    });
    if (!m) {
      acSetSession({
        companyId: null,
        company: "",
        role: null
      });
      return true;
    }
    if (m.role !== s.role || c.name !== s.company) acSetSession({
      role: m.role,
      company: c.name
    });
    return false;
  }
  if (acServer()) return true;
  var u = acRead(AC_USERS, []).find(function (x) {
    return x.id === s.id;
  });
  var mine = acCompanies().find(function (c) {
    return c.members.some(function (m) {
      return m.userId === s.id;
    });
  });
  if (mine) {
    acSetSession({
      companyId: mine.id,
      company: mine.name,
      role: mine.members.find(function (m) {
        return m.userId === s.id;
      }).role
    });
    return false;
  }
  if (s.id === "admin" || u && u.company) {
    acCreateCompany({
      name: u && u.company || "nonamed",
      ceo: u && u.ceo || s.ceo || "관리자",
      biz: u && u.biz,
      phone: u && u.phone
    });
    return false;
  }
  return true;
}
function AcModal(_ref2) {
  var title = _ref2.title,
    sub = _ref2.sub,
    onClose = _ref2.onClose,
    children = _ref2.children,
    foot = _ref2.foot,
    _ref2$width = _ref2.width,
    width = _ref2$width === void 0 ? 520 : _ref2$width,
    _ref2$closable = _ref2.closable,
    closable = _ref2$closable === void 0 ? true : _ref2$closable;
  React.useEffect(function () {
    if (!closable) return;
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [onClose, closable]);
  return React.createElement("div", {
    className: "ac-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "ac-scrim",
    onClick: closable ? onClose : undefined
  }), React.createElement("div", {
    className: "ac-modal",
    style: {
      width: "min(".concat(width, "px, 100%)")
    }
  }, React.createElement("header", {
    className: "ac-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "ac-title"
  }, title), sub ? React.createElement("div", {
    className: "ac-sub"
  }, sub) : null), closable ? React.createElement("button", {
    type: "button",
    className: "ac-x",
    onClick: onClose,
    "aria-label": "\uB2EB\uAE30"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14"
  }, React.createElement("path", {
    d: "M3 3l8 8M11 3l-8 8",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }))) : null), React.createElement("div", {
    className: "ac-body"
  }, children), foot ? React.createElement("footer", {
    className: "ac-foot"
  }, foot) : null));
}
var AcFld = function AcFld(_ref3) {
  var label = _ref3.label,
    children = _ref3.children,
    full = _ref3.full;
  return React.createElement("label", {
    className: "ac-fld" + (full ? " is-full" : "")
  }, React.createElement("span", null, label), children);
};
var acFmtBiz = function acFmtBiz(v) {
  var d = acDigits(v).slice(0, 10);
  return d.length > 5 ? d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d;
};
var acFmtPh = function acFmtPh(v) {
  var d = acDigits(v).slice(0, 11);
  return d.length > 7 ? d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d;
};
function OnboardModal(_ref4) {
  var onDone = _ref4.onDone;
  var s = acSession() || {};
  var _React$useState = React.useState("new"),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    mode = _React$useState2[0],
    setMode = _React$useState2[1];
  var _React$useState3 = React.useState({
      name: "",
      ceo: s.ceo || "",
      biz: "",
      phone: ""
    }),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    f = _React$useState4[0],
    setF = _React$useState4[1];
  var _React$useState5 = React.useState(""),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    code = _React$useState6[0],
    setCode = _React$useState6[1];
  var _React$useState7 = React.useState(""),
    _React$useState8 = _slicedToArray(_React$useState7, 2),
    err = _React$useState8[0],
    setErr = _React$useState8[1];
  var _React$useState9 = React.useState(false),
    _React$useState0 = _slicedToArray(_React$useState9, 2),
    busy = _React$useState0[0],
    setBusy = _React$useState0[1];
  var set = function set(k, fmt) {
    return function (e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, fmt ? fmt(e.target.value) : e.target.value));
      });
    };
  };
  var submit = function () {
    var _submit = _asyncToGenerator(_regenerator().m(function _callee(e) {
      var _s, _t, _t2;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            e && e.preventDefault();
            if (!busy) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            setErr("");
            if (!(mode === "new")) {
              _context.n = 10;
              break;
            }
            if (f.name.trim()) {
              _context.n = 2;
              break;
            }
            return _context.a(2, setErr("회사명(상호)을 입력해 주세요."));
          case 2:
            if (!(f.biz && acDigits(f.biz).length !== 10)) {
              _context.n = 3;
              break;
            }
            return _context.a(2, setErr("사업자등록번호 10자리를 확인해 주세요."));
          case 3:
            if (acServer()) {
              _context.n = 4;
              break;
            }
            acCreateCompany(f);
            onDone();
            return _context.a(2);
          case 4:
            setBusy(true);
            _context.p = 5;
            _context.n = 6;
            return window.nmAuth.createCompany(f);
          case 6:
            onDone();
            _context.n = 8;
            break;
          case 7:
            _context.p = 7;
            _t = _context.v;
            setErr(window.nmAuth.errMsg(_t));
          case 8:
            _context.p = 8;
            setBusy(false);
            return _context.f(8);
          case 9:
            _context.n = 19;
            break;
          case 10:
            if (!(acDigits(code).length !== 6)) {
              _context.n = 11;
              break;
            }
            return _context.a(2, setErr("회사 코드 6자리 숫자를 입력해 주세요."));
          case 11:
            if (acServer()) {
              _context.n = 13;
              break;
            }
            if (acJoinCompany(code)) {
              _context.n = 12;
              break;
            }
            return _context.a(2, setErr("일치하는 회사가 없습니다. 초대코드를 다시 확인해 주세요."));
          case 12:
            onDone();
            return _context.a(2);
          case 13:
            setBusy(true);
            _context.p = 14;
            _context.n = 15;
            return window.nmAuth.joinCompany(code);
          case 15:
            _s = _context.v;
            if (!(!_s || !_s.companyId)) {
              _context.n = 16;
              break;
            }
            throw new Error("일치하는 회사가 없습니다");
          case 16:
            onDone();
            _context.n = 18;
            break;
          case 17:
            _context.p = 17;
            _t2 = _context.v;
            setErr(window.nmAuth.errMsg(_t2));
          case 18:
            _context.p = 18;
            setBusy(false);
            return _context.f(18);
          case 19:
            return _context.a(2);
        }
      }, _callee, null, [[14, 17, 18, 19], [5, 7, 8, 9]]);
    }));
    function submit(_x) {
      return _submit.apply(this, arguments);
    }
    return submit;
  }();
  React.useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "F8") {
        e.preventDefault();
        submit();
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  });
  return React.createElement(AcModal, {
    closable: false,
    title: "\uD658\uC601\uD569\uB2C8\uB2E4".concat(s.ceo ? ", " + s.ceo + "님" : ""),
    foot: React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "ac-btn is-ghost",
      onClick: acLogout
    }, "\uB85C\uADF8\uC544\uC6C3"), React.createElement("button", {
      type: "button",
      className: "ac-btn is-pri",
      onClick: submit,
      disabled: busy
    }, busy ? "처리 중…" : mode === "new" ? "회사 만들고 시작" : "합류하기", " ", React.createElement("kbd", null, "F8")))
  }, React.createElement("div", {
    className: "ac-choice"
  }, React.createElement("button", {
    type: "button",
    className: "ac-opt" + (mode === "new" ? " is-on" : ""),
    onClick: function onClick() {
      setMode("new");
      setErr("");
    }
  }, React.createElement("b", null, "\uC0C8 \uD68C\uC0AC \uB9CC\uB4E4\uAE30")), React.createElement("button", {
    type: "button",
    className: "ac-opt" + (mode === "join" ? " is-on" : ""),
    onClick: function onClick() {
      setMode("join");
      setErr("");
    }
  }, React.createElement("b", null, "\uCD08\uB300\uCF54\uB4DC\uB85C \uD569\uB958"))), React.createElement("form", {
    onSubmit: submit
  }, mode === "new" ? React.createElement("div", {
    className: "ac-grid"
  }, React.createElement(AcFld, {
    label: "\uD68C\uC0AC\uBA85(\uC0C1\uD638) *",
    full: true
  }, React.createElement("input", {
    className: "ac-inp",
    autoFocus: true,
    value: f.name,
    onChange: set("name")
  })), React.createElement(AcFld, {
    label: "\uB300\uD45C\uC790"
  }, React.createElement("input", {
    className: "ac-inp",
    value: f.ceo,
    onChange: set("ceo")
  })), React.createElement(AcFld, {
    label: "\uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638"
  }, React.createElement("input", {
    className: "ac-inp is-mono",
    inputMode: "numeric",
    value: f.biz,
    onChange: set("biz", acFmtBiz)
  })), React.createElement(AcFld, {
    label: "\uB300\uD45C \uC804\uD654",
    full: true
  }, React.createElement("input", {
    className: "ac-inp is-mono",
    inputMode: "numeric",
    value: f.phone,
    onChange: set("phone", acFmtPh)
  }))) : React.createElement("div", {
    className: "ac-grid"
  }, React.createElement(AcFld, {
    label: "\uCD08\uB300\uCF54\uB4DC",
    full: true
  }, React.createElement("input", {
    className: "ac-inp is-mono ac-code-inp",
    autoFocus: true,
    value: code,
    inputMode: "numeric",
    maxLength: 6,
    onChange: function onChange(e) {
      return setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
    }
  }))), React.createElement("button", {
    type: "submit",
    hidden: true
  })), err ? React.createElement("div", {
    className: "ac-err"
  }, err) : null);
}
function AcDevices(_ref5) {
  var cid = _ref5.cid,
    members = _ref5.members,
    me = _ref5.me,
    isAdmin = _ref5.isAdmin;
  var _React$useState1 = React.useState(null),
    _React$useState10 = _slicedToArray(_React$useState1, 2),
    list = _React$useState10[0],
    setList = _React$useState10[1];
  var A = window.nmAuth;
  var load = React.useCallback(function () {
    if (!A || !A.sb || !cid) {
      setList([]);
      return;
    }
    A.sb.from("nm_devices").select("id,user_id,label,created_at,last_used_at").eq("company_id", cid).is("revoked_at", null).order("created_at", {
      ascending: false
    }).then(function (r) {
      return setList(r && !r.error ? r.data || [] : []);
    }, function () {
      return setList([]);
    });
  }, [cid]);
  React.useEffect(function () {
    load();
  }, [load]);
  if (!A || !A.sb || !list || !list.length) return null;
  var who = function who(uid) {
    var m = (members || []).find(function (x) {
      return x.userId === uid;
    });
    return m ? m.name : "—";
  };
  var day = function day(t) {
    return t ? String(t).slice(0, 10) : "";
  };
  var cut = function () {
    var _cut = _asyncToGenerator(_regenerator().m(function _callee2(d) {
      var _t3, _t4;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            _t3 = window.nmConfirm;
            if (!_t3) {
              _context2.n = 2;
              break;
            }
            _context2.n = 1;
            return window.nmConfirm({
              title: "폰 연결 끊기",
              message: "".concat(who(d.user_id), "\uB2D8\uC758 \uD3F0(").concat(d.label || "android", ")\uC5D0\uC11C \uBB38\uC790\xB7\uCE74\uD1A1 \uC8FC\uBB38\uC744 \uB354 \uC774\uC0C1 \uBC1B\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4"),
              confirmLabel: "끊기",
              danger: true
            });
          case 1:
            _t3 = !_context2.v;
          case 2:
            if (!_t3) {
              _context2.n = 3;
              break;
            }
            return _context2.a(2);
          case 3:
            _context2.p = 3;
            _context2.n = 4;
            return A.sb.rpc("nm_device_revoke_id", {
              p_id: d.id
            });
          case 4:
            _context2.n = 6;
            break;
          case 5:
            _context2.p = 5;
            _t4 = _context2.v;
          case 6:
            load();
          case 7:
            return _context2.a(2);
        }
      }, _callee2, null, [[3, 5]]);
    }));
    function cut(_x2) {
      return _cut.apply(this, arguments);
    }
    return cut;
  }();
  return React.createElement("div", {
    className: "ac-dev"
  }, React.createElement("div", {
    className: "ac-dev-h"
  }, "\uBB38\uC790 \uBC1B\uB294 \uD3F0"), list.map(function (d) {
    return React.createElement("div", {
      key: d.id,
      className: "ac-mem"
    }, React.createElement("span", {
      className: "ac-av"
    }, "\uD83D\uDCF1"), React.createElement("div", {
      className: "ac-mem-n"
    }, React.createElement("b", null, who(d.user_id), d.user_id === me ? React.createElement("em", null, " (\uB098)") : null), React.createElement("span", null, d.label || "android", " \xB7 ", day(d.created_at), " \uC5F0\uACB0", d.last_used_at ? " · 마지막 " + day(d.last_used_at) : "")), isAdmin || d.user_id === me ? React.createElement("button", {
      type: "button",
      className: "ac-btn is-sm is-ghost is-danger",
      onClick: function onClick() {
        return cut(d);
      }
    }, "\uB04A\uAE30") : React.createElement("span", {
      className: "ac-mem-sp"
    }));
  }));
}
function AcAiKeys(_ref6) {
  var cid = _ref6.cid;
  var A = window.nmAuth;
  var _React$useState11 = React.useState(null),
    _React$useState12 = _slicedToArray(_React$useState11, 2),
    st = _React$useState12[0],
    setSt = _React$useState12[1];
  var _React$useState13 = React.useState({
      company: "",
      user: ""
    }),
    _React$useState14 = _slicedToArray(_React$useState13, 2),
    inp = _React$useState14[0],
    setInp = _React$useState14[1];
  var _React$useState15 = React.useState(""),
    _React$useState16 = _slicedToArray(_React$useState15, 2),
    busy = _React$useState16[0],
    setBusy = _React$useState16[1];
  var _React$useState17 = React.useState(""),
    _React$useState18 = _slicedToArray(_React$useState17, 2),
    err = _React$useState18[0],
    setErr = _React$useState18[1];
  var load = React.useCallback(function () {
    if (!A || !A.on || !A.sb || !cid || cid === "tpl") {
      setSt({
        off: true
      });
      return;
    }
    A.sb.rpc("nm_ai_key_status", {
      p_cid: cid
    }).then(function (r) {
      return setSt(r && !r.error ? r.data || {} : {
        off: true
      });
    }, function () {
      return setSt({
        off: true
      });
    });
  }, [cid]);
  React.useEffect(function () {
    load();
  }, [load]);
  if (!st) return null;
  if (st.off) return React.createElement("div", {
    className: "ac-ai"
  }, React.createElement("div", {
    className: "ac-ai-r"
  }, React.createElement("b", null, "nonamed \uAE30\uBCF8"), React.createElement("span", {
    className: "ac-ai-on"
  }, "\uC0AC\uC6A9 \uC911")));
  var save = function () {
    var _save = _asyncToGenerator(_regenerator().m(function _callee3(scope) {
      var k, r, m;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            k = inp[scope].trim();
            if (!(!k || busy)) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2);
          case 1:
            setBusy(scope);
            setErr("");
            _context3.n = 2;
            return A.sb.rpc("nm_ai_key_set", {
              p_cid: cid,
              p_scope: scope,
              p_key: k
            }).catch(function (e) {
              return {
                error: e
              };
            });
          case 2:
            r = _context3.v;
            setBusy("");
            if (!r.error) {
              _context3.n = 3;
              break;
            }
            m = String(r.error.message || "");
            setErr(/NM_BAD_KEY/.test(m) ? "키 형식이 맞지 않습니다 (sk-ant-…)" : /NM_ADMIN_ONLY/.test(m) ? "회사 키는 관리자만 바꿀 수 있습니다" : "저장하지 못했습니다");
            return _context3.a(2);
          case 3:
            setInp(function (p) {
              return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, scope, ""));
            });
            load();
            if (typeof showToast === "function") showToast("AI 키를 연결했습니다");
          case 4:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    function save(_x3) {
      return _save.apply(this, arguments);
    }
    return save;
  }();
  var clear = function () {
    var _clear = _asyncToGenerator(_regenerator().m(function _callee4(scope) {
      var _t5;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _t5 = window.nmConfirm;
            if (!_t5) {
              _context4.n = 2;
              break;
            }
            _context4.n = 1;
            return window.nmConfirm({
              title: "AI 키 끊기",
              message: scope === "company" ? "회사 키를 끊으면 회사 전체가 nonamed 기본 AI(하루 한도)로 돌아갑니다" : "내 키를 끊습니다",
              confirmLabel: "끊기",
              danger: true
            });
          case 1:
            _t5 = !_context4.v;
          case 2:
            if (!_t5) {
              _context4.n = 3;
              break;
            }
            return _context4.a(2);
          case 3:
            _context4.n = 4;
            return A.sb.rpc("nm_ai_key_clear", {
              p_cid: cid,
              p_scope: scope
            }).catch(function () {
              return null;
            });
          case 4:
            load();
          case 5:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    function clear(_x4) {
      return _clear.apply(this, arguments);
    }
    return clear;
  }();
  var using = st.mine ? "user" : st.company ? "company" : "base";
  var row = function row(scope, label, hint, can) {
    return React.createElement("div", {
      className: "ac-ai-r",
      key: scope
    }, React.createElement("b", null, label), hint ? React.createElement("span", {
      className: "ac-ai-k is-mono"
    }, "sk-ant-\u2026", hint) : can ? React.createElement("input", {
      type: "password",
      className: "ac-ai-in",
      value: inp[scope],
      autoComplete: "off",
      spellCheck: false,
      placeholder: "sk-ant-\u2026",
      onChange: function onChange(e) {
        var v = e.target.value;
        setInp(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, scope, v));
        });
        setErr("");
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") save(scope);
      }
    }) : React.createElement("span", {
      className: "ac-ai-k"
    }, "\u2014"), using === scope ? React.createElement("span", {
      className: "ac-ai-on"
    }, "\uC0AC\uC6A9 \uC911") : React.createElement("span", null), hint ? can ? React.createElement("button", {
      type: "button",
      className: "ac-btn is-sm is-ghost is-danger",
      onClick: function onClick() {
        return clear(scope);
      }
    }, "\uB04A\uAE30") : React.createElement("span", null) : can ? React.createElement("button", {
      type: "button",
      className: "ac-btn is-sm",
      disabled: !inp[scope].trim() || !!busy,
      onClick: function onClick() {
        return save(scope);
      }
    }, busy === scope ? "…" : "연결") : React.createElement("span", null));
  };
  return React.createElement("div", {
    className: "ac-ai"
  }, row("user", "내 키", st.mine, true), row("company", "회사 키", st.company, !!st.admin), React.createElement("div", {
    className: "ac-ai-r"
  }, React.createElement("b", null, "nonamed \uAE30\uBCF8"), React.createElement("span", {
    className: "ac-ai-k"
  }, "\uD558\uB8E8 30\uBC88"), using === "base" ? React.createElement("span", {
    className: "ac-ai-on"
  }, "\uC0AC\uC6A9 \uC911") : React.createElement("span", null), React.createElement("span", null)), err ? React.createElement("div", {
    className: "ac-ai-err"
  }, err) : null, React.createElement("a", {
    className: "ac-ai-link",
    href: "https://console.anthropic.com/settings/keys",
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Claude API \uD0A4 \uBC1C\uAE09"));
}
function CompanyModal(_ref7) {
  var _ref7$initialTab = _ref7.initialTab,
    initialTab = _ref7$initialTab === void 0 ? "members" : _ref7$initialTab,
    onClose = _ref7.onClose;
  var s = acSession() || {};
  var _React$useState19 = React.useState(function () {
      return acMyCompany();
    }),
    _React$useState20 = _slicedToArray(_React$useState19, 2),
    c = _React$useState20[0],
    setC = _React$useState20[1];
  var _React$useState21 = React.useState(initialTab),
    _React$useState22 = _slicedToArray(_React$useState21, 2),
    tab = _React$useState22[0],
    setTab = _React$useState22[1];
  var _React$useState23 = React.useState(function () {
      return {
        name: c ? c.name : "",
        ceo: c ? c.ceo : "",
        biz: c ? c.biz : "",
        phone: c ? c.phone : "",
        vatRound: c && c.vatRound || "절사"
      };
    }),
    _React$useState24 = _slicedToArray(_React$useState23, 2),
    f = _React$useState24[0],
    setF = _React$useState24[1];
  var _React$useState25 = React.useState(""),
    _React$useState26 = _slicedToArray(_React$useState25, 2),
    msg = _React$useState26[0],
    setMsg = _React$useState26[1];
  var isAdmin = s.role === "관리자";
  if (!c) return null;
  var save = function save(next) {
    acSaveCompany(next);
    setC(next);
    if (next.name !== s.company) acSetSession({
      company: next.name
    });
  };
  var flash = function flash(m) {
    setMsg(m);
    setTimeout(function () {
      return setMsg("");
    }, 2200);
  };
  var copy = function copy() {
    var link = location.href.split("#")[0].split("?")[0].replace(/[^/]*$/, "") + "signup.html?invite=" + encodeURIComponent(c.invite);
    var t = "[nonamed] ".concat(c.name, " \uC7A5\uBD80 \uCD08\uB300\n\uCD08\uB300\uCF54\uB4DC: ").concat(c.invite, "\n\uAC00\uC785\uD558\uAE30: ").concat(link, "\n(\uC774\uBBF8 \uAC00\uC785\uD588\uB2E4\uBA74 \uB85C\uADF8\uC778 \uD6C4 \u300C\uCD08\uB300\uCF54\uB4DC\uB85C \uD569\uB958\u300D\uC5D0 \uCF54\uB4DC\uB97C \uC785\uB825\uD558\uC138\uC694.)");
    try {
      navigator.clipboard.writeText(t);
      flash("초대 안내가 복사되었습니다.");
    } catch (e) {
      flash(c.invite);
    }
  };
  var reissue = function () {
    var _reissue = _asyncToGenerator(_regenerator().m(function _callee5() {
      var _t6;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _t6 = window.nmConfirm;
            if (!_t6) {
              _context5.n = 2;
              break;
            }
            _context5.n = 1;
            return window.nmConfirm({
              title: "초대코드 재발급",
              message: "초대코드를 재발급하시겠습니까? 기존 코드는 더 이상 쓸 수 없습니다",
              confirmLabel: "재발급"
            });
          case 1:
            _t6 = !_context5.v;
          case 2:
            if (!_t6) {
              _context5.n = 3;
              break;
            }
            return _context5.a(2);
          case 3:
            save(_objectSpread(_objectSpread({}, c), {}, {
              invite: acCode()
            }));
            flash("새 초대코드가 발급되었습니다.");
          case 4:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    function reissue() {
      return _reissue.apply(this, arguments);
    }
    return reissue;
  }();
  var setRole = function setRole(uid, role) {
    if (c.members.filter(function (m) {
      return m.role === "관리자" && m.userId !== uid;
    }).length === 0 && role !== "관리자") return flash("관리자는 최소 1명 있어야 합니다.");
    save(_objectSpread(_objectSpread({}, c), {}, {
      members: c.members.map(function (m) {
        return m.userId === uid ? _objectSpread(_objectSpread({}, m), {}, {
          role: role
        }) : m;
      })
    }));
    if (uid === s.id) acSetSession({
      role: role
    });
  };
  var remove = function () {
    var _remove = _asyncToGenerator(_regenerator().m(function _callee6(m) {
      var _t7;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _t7 = window.nmConfirm;
            if (!_t7) {
              _context6.n = 2;
              break;
            }
            _context6.n = 1;
            return window.nmConfirm({
              title: "구성원 내보내기",
              message: "\u300C".concat(m.name, "\u300D\uB2D8\uC744 \uD68C\uC0AC\uC5D0\uC11C \uB0B4\uBCF4\uB0B4\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uB354 \uC774\uC0C1 \uC774 \uC7A5\uBD80\uB97C \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),
              confirmLabel: "내보내기",
              danger: true
            });
          case 1:
            _t7 = !_context6.v;
          case 2:
            if (!_t7) {
              _context6.n = 3;
              break;
            }
            return _context6.a(2);
          case 3:
            save(_objectSpread(_objectSpread({}, c), {}, {
              members: c.members.filter(function (x) {
                return x.userId !== m.userId;
              })
            }));
          case 4:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    function remove(_x5) {
      return _remove.apply(this, arguments);
    }
    return remove;
  }();
  var saveInfo = function saveInfo(e) {
    e && e.preventDefault();
    if (!f.name.trim()) return flash("회사명을 입력해 주세요.");
    save(_objectSpread(_objectSpread(_objectSpread({}, c), f), {}, {
      name: f.name.trim()
    }));
    flash("회사 정보가 저장되었습니다.");
  };
  return React.createElement(AcModal, {
    width: 640,
    title: c.name,
    sub: "".concat(c.members.length, "\uBA85 \xB7 \uB0B4 \uAD8C\uD55C: ").concat(s.role || "-"),
    onClose: onClose,
    foot: tab === "info" && isAdmin ? React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "ac-btn",
      onClick: onClose
    }, "\uB2EB\uAE30"), React.createElement("button", {
      type: "button",
      className: "ac-btn is-pri",
      onClick: saveInfo
    }, "\uC800\uC7A5 ", React.createElement("kbd", null, "F8"))) : React.createElement("button", {
      type: "button",
      className: "ac-btn",
      onClick: onClose
    }, "\uB2EB\uAE30")
  }, React.createElement("div", {
    className: "ac-tabs"
  }, [["members", "구성원"], ["perms", "권한 설정"], ["info", "회사 정보"], ["ai", "AI 연결"]].map(function (_ref8) {
    var _ref9 = _slicedToArray(_ref8, 2),
      k = _ref9[0],
      l = _ref9[1];
    return React.createElement("button", {
      key: k,
      type: "button",
      className: "ac-tab" + (tab === k ? " is-on" : ""),
      onClick: function onClick() {
        return setTab(k);
      }
    }, l);
  })), tab === "ai" ? React.createElement(AcAiKeys, {
    cid: c.id
  }) : tab === "perms" ? function () {
    var P = acPermsOf(c);
    var setLv = function setLv(role, menu, lv) {
      if (!isAdmin) return;
      save(_objectSpread(_objectSpread({}, c), {}, {
        perms: _objectSpread(_objectSpread({}, P), {}, _defineProperty({}, role, _objectSpread(_objectSpread({}, P[role]), {}, _defineProperty({}, menu, lv))))
      }));
    };
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "ac-perm"
    }, React.createElement("div", {
      className: "ac-perm-h"
    }, React.createElement("span", null, "\uBA54\uB274"), React.createElement("span", null, "\uAD00\uB9AC\uC790"), React.createElement("span", null, "\uC77C\uBC18"), React.createElement("span", null, "\uC870\uD68C\uC804\uC6A9")), AC_MENUS.map(function (_ref0) {
      var _ref1 = _slicedToArray(_ref0, 2),
        k = _ref1[0],
        l = _ref1[1];
      return React.createElement("div", {
        key: k,
        className: "ac-perm-r"
      }, React.createElement("b", null, l), React.createElement("span", {
        className: "ac-lv is-fixed"
      }, "\uC785\uB825"), ["일반", "조회전용"].map(function (role) {
        return React.createElement("div", {
          key: role,
          className: "ac-seg"
        }, AC_LEVELS.map(function (lv) {
          return React.createElement("button", {
            key: lv,
            type: "button",
            disabled: !isAdmin,
            className: "ac-seg-b lv-" + lv + (P[role][k] === lv ? " is-on" : ""),
            onClick: function onClick() {
              return setLv(role, k, lv);
            },
            title: AC_LEVEL_DESC[lv]
          }, lv);
        }));
      }));
    })), React.createElement("div", {
      className: "ac-roles"
    }, AC_LEVELS.map(function (lv) {
      return React.createElement("div", {
        key: lv
      }, React.createElement("span", {
        className: "ac-lv lv-" + lv
      }, lv), AC_LEVEL_DESC[lv]);
    })), isAdmin ? React.createElement("div", {
      className: "ac-row-r"
    }, React.createElement("button", {
      type: "button",
      className: "ac-btn is-sm is-ghost",
      onClick: function onClick() {
        save(_objectSpread(_objectSpread({}, c), {}, {
          perms: null
        }));
        flash("기본 권한으로 되돌렸습니다.");
      }
    }, "\uAE30\uBCF8\uAC12\uC73C\uB85C")) : null);
  }() : tab === "members" ? React.createElement(React.Fragment, null, isAdmin ? React.createElement("div", {
    className: "ac-invite"
  }, React.createElement("div", null, React.createElement("div", {
    className: "ac-invite-k"
  }, "\uCD08\uB300\uCF54\uB4DC"), React.createElement("div", {
    className: "ac-invite-v is-mono"
  }, c.invite)), React.createElement("div", {
    className: "ac-invite-a"
  }, React.createElement("button", {
    type: "button",
    className: "ac-btn is-sm",
    onClick: copy
  }, "\uC548\uB0B4\uBB38 \uBCF5\uC0AC"), React.createElement("button", {
    type: "button",
    className: "ac-btn is-sm is-ghost",
    onClick: reissue
  }, "\uC7AC\uBC1C\uAE09"))) : null, React.createElement("div", {
    className: "ac-mem-list"
  }, c.members.map(function (m) {
    return React.createElement("div", {
      key: m.userId,
      className: "ac-mem"
    }, React.createElement("span", {
      className: "ac-av"
    }, String(m.name).slice(0, 1)), React.createElement("div", {
      className: "ac-mem-n"
    }, React.createElement("b", null, m.name, m.userId === s.id ? React.createElement("em", null, " (\uB098)") : null, m.userId === c.owner ? React.createElement("i", null, "\uC18C\uC720\uC790") : null), React.createElement("span", {
      className: "is-mono"
    }, m.email || m.userId, " \xB7 ", String(m.joined).slice(0, 10), " \uD569\uB958")), isAdmin ? React.createElement("select", {
      className: "ac-sel",
      value: m.role,
      onChange: function onChange(e) {
        return setRole(m.userId, e.target.value);
      },
      title: AC_ROLE_DESC[m.role]
    }, AC_ROLES.map(function (r) {
      return React.createElement("option", {
        key: r,
        value: r
      }, r);
    })) : React.createElement("span", {
      className: "ac-role r-" + m.role
    }, m.role), isAdmin && m.userId !== s.id && m.userId !== c.owner ? React.createElement("button", {
      type: "button",
      className: "ac-btn is-sm is-ghost is-danger",
      onClick: function onClick() {
        return remove(m);
      }
    }, "\uB0B4\uBCF4\uB0B4\uAE30") : React.createElement("span", {
      className: "ac-mem-sp"
    }));
  })), React.createElement(AcDevices, {
    cid: s.companyId,
    members: c.members,
    me: s.id,
    isAdmin: isAdmin
  }), React.createElement("div", {
    className: "ac-roles"
  }, AC_ROLES.map(function (r) {
    return React.createElement("div", {
      key: r
    }, React.createElement("span", {
      className: "ac-role r-" + r
    }, r), AC_ROLE_DESC[r]);
  }))) : React.createElement("form", {
    className: "ac-grid",
    onSubmit: saveInfo
  }, React.createElement(AcFld, {
    label: "\uD68C\uC0AC\uBA85(\uC0C1\uD638) *",
    full: true
  }, React.createElement("input", {
    className: "ac-inp",
    disabled: !isAdmin,
    value: f.name,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          name: e.target.value
        });
      });
    }
  })), React.createElement(AcFld, {
    label: "\uB300\uD45C\uC790"
  }, React.createElement("input", {
    className: "ac-inp",
    disabled: !isAdmin,
    value: f.ceo,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          ceo: e.target.value
        });
      });
    }
  })), React.createElement(AcFld, {
    label: "\uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638"
  }, React.createElement("input", {
    className: "ac-inp is-mono",
    disabled: !isAdmin,
    value: f.biz,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          biz: acFmtBiz(e.target.value)
        });
      });
    }
  })), React.createElement(AcFld, {
    label: "\uB300\uD45C \uC804\uD654",
    full: true
  }, React.createElement("input", {
    className: "ac-inp is-mono",
    disabled: !isAdmin,
    value: f.phone,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          phone: acFmtPh(e.target.value)
        });
      });
    }
  })), React.createElement(AcFld, {
    label: "\uBD80\uAC00\uC138 \uB05D\uC804 \uCC98\uB9AC (\uC6D0 \uBBF8\uB9CC)",
    full: true
  }, React.createElement("div", {
    className: "ac-seg"
  }, AC_VAT_ROUNDS.map(function (k) {
    return React.createElement("button", {
      key: k,
      type: "button",
      disabled: !isAdmin,
      className: "ac-seg-b" + (f.vatRound === k ? " is-on" : ""),
      onClick: function onClick() {
        return setF(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            vatRound: k
          });
        });
      }
    }, k);
  }))), React.createElement("button", {
    type: "submit",
    hidden: true
  })), msg ? React.createElement("div", {
    className: "ac-flash"
  }, msg) : null);
}
function PaymentModal(_ref10) {
  var locked = _ref10.locked,
    onClose = _ref10.onClose,
    onDone = _ref10.onDone;
  var s = acSession() || {};
  var c = acMyCompany();
  var b = acBilling(c);
  var isAdmin = s.role === "관리자";
  var _React$useState27 = React.useState({
      num: "",
      exp: "",
      owner: "",
      pw: "",
      type: "개인"
    }),
    _React$useState28 = _slicedToArray(_React$useState27, 2),
    f = _React$useState28[0],
    setF = _React$useState28[1];
  var _React$useState29 = React.useState(false),
    _React$useState30 = _slicedToArray(_React$useState29, 2),
    agree = _React$useState30[0],
    setAgree = _React$useState30[1];
  var _React$useState31 = React.useState(""),
    _React$useState32 = _slicedToArray(_React$useState31, 2),
    err = _React$useState32[0],
    setErr = _React$useState32[1];
  var _React$useState33 = React.useState(false),
    _React$useState34 = _slicedToArray(_React$useState33, 2),
    busy = _React$useState34[0],
    setBusy = _React$useState34[1];
  var fmtNum = function fmtNum(v) {
    return acDigits(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1-");
  };
  var fmtExp = function fmtExp(v) {
    var d = acDigits(v).slice(0, 4);
    return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  };
  var logout = acLogout;
  var submit = function submit(e) {
    e && e.preventDefault();
    setErr("");
    var n = acDigits(f.num),
      x = acDigits(f.exp),
      o = acDigits(f.owner);
    if (n.length < 15) return setErr("카드번호를 확인해 주세요.");
    var mm = +x.slice(0, 2),
      yy = +x.slice(2);
    if (x.length !== 4 || mm < 1 || mm > 12) return setErr("유효기간(MM/YY)을 확인해 주세요.");
    var nowY = new Date().getFullYear() % 100,
      nowM = new Date().getMonth() + 1;
    if (yy < nowY || yy === nowY && mm < nowM) return setErr("유효기간이 지난 카드입니다.");
    if (f.type === "개인" ? o.length !== 6 : o.length !== 10) return setErr(f.type === "개인" ? "생년월일 6자리를 입력해 주세요." : "사업자등록번호 10자리를 입력해 주세요.");
    if (acDigits(f.pw).length !== 2) return setErr("카드 비밀번호 앞 2자리를 입력해 주세요.");
    if (!agree) return setErr("정기결제 이용에 동의해 주세요.");
    setBusy(true);
    setTimeout(function () {
      var next = new Date(Math.max(Date.now(), b.trialEnd || 0));
      next.setMonth(next.getMonth() + 1);
      acSaveCompany(_objectSpread(_objectSpread({}, c), {}, {
        billing: {
          status: "active",
          card: {
            last4: n.slice(-4),
            brand: n[0] === "4" ? "VISA" : n[0] === "5" ? "Master" : "국내카드",
            type: f.type
          },
          registered: new Date().toISOString(),
          nextBill: next.toISOString(),
          price: AC_PRICE
        }
      }));
      if (window.showToast) window.showToast("결제수단을 등록했습니다");
      onDone && onDone();
    }, 600);
  };
  React.useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "F8" && isAdmin) {
        e.preventDefault();
        e.stopImmediatePropagation();
        submit();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  });
  var trialEndStr = b.trialEnd ? new Date(b.trialEnd).toISOString().slice(0, 10) : "";
  if (!isAdmin) return React.createElement(AcModal, {
    closable: !locked,
    onClose: onClose,
    title: "\uBB34\uB8CC \uCCB4\uD5D8\uC774 \uB05D\uB0AC\uC2B5\uB2C8\uB2E4",
    sub: "".concat(c ? c.name : "", " \xB7 ").concat(trialEndStr, " \uB9CC\uB8CC"),
    foot: React.createElement("button", {
      type: "button",
      className: "ac-btn",
      onClick: logout
    }, "\uB85C\uADF8\uC544\uC6C3")
  }, React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: "var(--ink-2,#444444)",
      lineHeight: 1.6
    }
  }, "\uACC4\uC18D \uC0AC\uC6A9\uD558\uB824\uBA74 \uD68C\uC0AC \uAD00\uB9AC\uC790\uAC00 \uACB0\uC81C\uC218\uB2E8\uC744 \uB4F1\uB85D\uD574\uC57C \uD569\uB2C8\uB2E4. \uAD00\uB9AC\uC790\uC5D0\uAC8C \uC694\uCCAD\uD574 \uC8FC\uC138\uC694. \uC785\uB825\uD55C \uB370\uC774\uD130\uB294 \uADF8\uB300\uB85C \uBCF4\uAD00\uB429\uB2C8\uB2E4."));
  return React.createElement(AcModal, {
    width: 500,
    closable: !locked,
    onClose: onClose,
    title: locked ? "무료 체험이 끝났습니다" : "결제수단 등록",
    sub: locked ? "결제수단을 등록하면 바로 이어서 쓸 수 있습니다. 입력한 데이터는 그대로 보관됩니다." : b.status === "trial" ? "\uBB34\uB8CC \uCCB4\uD5D8 ".concat(b.left, "\uC77C \uB0A8\uC74C \xB7 \uC9C0\uAE08 \uB4F1\uB85D\uD574\uB3C4 \uCCB4\uD5D8\uC774 \uB05D\uB09C \uB4A4(").concat(trialEndStr, ")\uBD80\uD130 \uACB0\uC81C\uB429\uB2C8\uB2E4.") : "결제할 카드를 변경합니다.",
    foot: React.createElement(React.Fragment, null, locked ? React.createElement("button", {
      type: "button",
      className: "ac-btn is-ghost",
      onClick: logout
    }, "\uB85C\uADF8\uC544\uC6C3") : React.createElement("button", {
      type: "button",
      className: "ac-btn",
      onClick: onClose
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "ac-btn is-pri",
      onClick: submit,
      disabled: busy
    }, busy ? "확인 중…" : "등록하고 계속", " ", React.createElement("kbd", null, "F8")))
  }, React.createElement("div", {
    className: "ac-plan"
  }, React.createElement("div", null, React.createElement("b", null, "nonamed \uC6D4 \uC815\uC561"), React.createElement("span", null, "\uAD6C\uC131\uC6D0 \uBB34\uC81C\uD55C \xB7 \uC804 \uBA54\uB274")), React.createElement("div", {
    className: "ac-plan-p"
  }, React.createElement("b", {
    className: "is-mono"
  }, AC_PRICE.toLocaleString("ko-KR"), "\uC6D0"), React.createElement("span", null, "/\uC6D4 \xB7 VAT \uBCC4\uB3C4"))), React.createElement("form", {
    className: "ac-grid",
    onSubmit: submit
  }, React.createElement(AcFld, {
    label: "\uCE74\uB4DC\uBC88\uD638",
    full: true
  }, React.createElement("input", {
    className: "ac-inp is-mono",
    inputMode: "numeric",
    autoFocus: true,
    autoComplete: "cc-number",
    value: f.num,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          num: fmtNum(e.target.value)
        });
      });
    }
  })), React.createElement(AcFld, {
    label: "\uC720\uD6A8\uAE30\uAC04 (MM/YY)"
  }, React.createElement("input", {
    className: "ac-inp is-mono",
    inputMode: "numeric",
    autoComplete: "cc-exp",
    value: f.exp,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          exp: fmtExp(e.target.value)
        });
      });
    }
  })), React.createElement(AcFld, {
    label: "\uBE44\uBC00\uBC88\uD638 \uC55E 2\uC790\uB9AC"
  }, React.createElement("input", {
    className: "ac-inp is-mono",
    type: "password",
    inputMode: "numeric",
    maxLength: 2,
    value: f.pw,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          pw: acDigits(e.target.value).slice(0, 2)
        });
      });
    }
  })), React.createElement("div", {
    className: "ac-fld is-full"
  }, React.createElement("span", null, "\uCE74\uB4DC \uAD6C\uBD84"), React.createElement("div", {
    className: "ac-seg",
    style: {
      alignSelf: "flex-start"
    }
  }, ["개인", "법인"].map(function (t) {
    return React.createElement("button", {
      key: t,
      type: "button",
      className: "ac-seg-b lv-입력" + (f.type === t ? " is-on" : ""),
      style: {
        padding: "6px 18px"
      },
      onClick: function onClick() {
        return setF(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            type: t,
            owner: ""
          });
        });
      }
    }, t);
  }))), React.createElement(AcFld, {
    label: f.type === "개인" ? "생년월일 6자리 (YYMMDD)" : "사업자등록번호",
    full: true
  }, React.createElement("input", {
    className: "ac-inp is-mono",
    inputMode: "numeric",
    value: f.owner,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          owner: p.type === "개인" ? acDigits(e.target.value).slice(0, 6) : acFmtBiz(e.target.value)
        });
      });
    }
  })), React.createElement("button", {
    type: "button",
    className: "ac-agree is-full" + (agree ? " is-on" : ""),
    onClick: function onClick() {
      return setAgree(function (a) {
        return !a;
      });
    },
    "aria-pressed": agree
  }, React.createElement("span", {
    className: "ac-agree-box"
  }, agree ? "✓" : ""), "\uB9E4\uC6D4 \uC790\uB3D9\uACB0\uC81C(\uC815\uAE30\uACB0\uC81C)\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4. \uC5B8\uC81C\uB4E0 \uD574\uC9C0\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."), React.createElement("button", {
    type: "submit",
    hidden: true
  })), err ? React.createElement("div", {
    className: "ac-err"
  }, err) : null);
}
function AccountMenu(_ref11) {
  var _ref11$className = _ref11.className,
    className = _ref11$className === void 0 ? "user-pill" : _ref11$className,
    chevron = _ref11.chevron;
  var _React$useState35 = React.useState(0),
    _React$useState36 = _slicedToArray(_React$useState35, 2),
    bump = _React$useState36[1];
  var _React$useState37 = React.useState(false),
    _React$useState38 = _slicedToArray(_React$useState37, 2),
    open = _React$useState38[0],
    setOpen = _React$useState38[1];
  var _React$useState39 = React.useState(null),
    _React$useState40 = _slicedToArray(_React$useState39, 2),
    modal = _React$useState40[0],
    setModal = _React$useState40[1];
  var _React$useState41 = React.useState(function () {
      return acNeedsOnboard();
    }),
    _React$useState42 = _slicedToArray(_React$useState41, 2),
    onboard = _React$useState42[0],
    setOnboard = _React$useState42[1];
  React.useEffect(function () {
    if (onboard && acServer()) location.replace("login.html#company");
  }, [onboard]);
  React.useEffect(function () {
    var fn = function fn() {
      bump(function (n) {
        return n + 1;
      });
      setOnboard(function (o) {
        return o ? acNeedsOnboard() : o;
      });
    };
    window.addEventListener("nonamed:account", fn);
    window.addEventListener("storage", fn);
    return function () {
      window.removeEventListener("nonamed:account", fn);
      window.removeEventListener("storage", fn);
    };
  }, []);
  React.useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (!e.target.closest(".ac-menu-wrap")) setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return function () {
      return document.removeEventListener("mousedown", fn);
    };
  }, [open]);
  var s = acSession();
  var bill = acBilling(acMyCompany());
  var _React$useState43 = React.useState(false),
    _React$useState44 = _slicedToArray(_React$useState43, 2),
    payOpen = _React$useState44[0],
    setPayOpen = _React$useState44[1];
  var locked = !onboard && bill.status === "expired";
  var co = s && s.company || "회사 미지정";
  var nm = s && (s.ceo || s.id) || "사용자";
  var logout = acLogout;
  return React.createElement("span", {
    className: "ac-menu-wrap"
  }, React.createElement("button", {
    className: className,
    type: "button",
    onClick: function onClick() {
      return setOpen(function (o) {
        return !o;
      });
    },
    title: s ? "".concat(co, " \xB7 ").concat(s.email || s.id) : "로그인 정보 없음"
  }, React.createElement("span", {
    className: "user-av"
  }, String(nm).slice(0, 1)), React.createElement("span", {
    className: "user-name"
  }, React.createElement("span", {
    className: "ac-co"
  }, co), nm, s && s.role && s.role !== "관리자" ? React.createElement("span", {
    className: "ac-co is-role"
  }, s.role) : null), chevron || React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    width: "14",
    height: "14"
  }, React.createElement("path", {
    d: "M6 9l6 6 6-6",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), open ? React.createElement("div", {
    className: "ac-menu"
  }, React.createElement("div", {
    className: "ac-menu-h"
  }, React.createElement("b", null, nm), React.createElement("span", {
    className: "is-mono"
  }, s ? s.email || s.id : ""), React.createElement("span", null, co, " \xB7 ", s && s.role || "-"), bill.status === "trial" ? React.createElement("span", {
    className: "ac-trial"
  }, "\uBB34\uB8CC \uCCB4\uD5D8 ", bill.left, "\uC77C \uB0A8\uC74C") : bill.status === "active" && bill.card ? React.createElement("span", {
    className: "ac-trial is-ok"
  }, bill.card.brand, " \u2022\u2022\u2022\u2022 ", bill.card.last4, " \xB7 \uB2E4\uC74C \uACB0\uC81C ", String(bill.nextBill).slice(0, 10)) : null), s && s.role === "관리자" && bill.status !== "beta" ? React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOpen(false);
      setPayOpen(true);
    }
  }, bill.status === "active" ? "결제수단 변경" : "결제수단 등록") : null, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOpen(false);
      setModal("members");
    }
  }, "\uAD6C\uC131\uC6D0 \uAD00\uB9AC"), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOpen(false);
      setModal("perms");
    }
  }, "\uAD8C\uD55C \uC124\uC815"), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOpen(false);
      setModal("info");
    }
  }, "\uD68C\uC0AC \uC815\uBCF4"), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOpen(false);
      setModal("ai");
    }
  }, "AI \uC5F0\uACB0"), window.NmApp && window.NmApp.lockAvailable && window.NmApp.lockAvailable() ? React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOpen(false);
      var on = !window.NmApp.lockOn();
      window.NmApp.setLock(on);
      if (typeof showToast === "function") showToast(on ? "앱 잠금을 켰습니다" : "앱 잠금을 껐습니다");
    }
  }, window.NmApp.lockOn() ? "앱 잠금 끄기" : "앱 잠금 켜기") : null, window.nmDesktopView && (window.nmDesktopView.phone() || window.nmDesktopView.on()) ? React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOpen(false);
      window.nmDesktopView.set(!window.nmDesktopView.on());
    }
  }, window.nmDesktopView.on() ? "휴대폰 화면으로 보기" : "PC 화면으로 보기") : null, React.createElement("div", {
    className: "ac-menu-sep"
  }), React.createElement("button", {
    type: "button",
    className: "is-danger",
    onClick: logout
  }, "\uB85C\uADF8\uC544\uC6C3")) : null, modal ? React.createElement(CompanyModal, {
    initialTab: modal,
    onClose: function onClose() {
      return setModal(null);
    }
  }) : null, onboard && !acServer() ? React.createElement(OnboardModal, {
    onDone: function onDone() {
      setOnboard(false);
      bump(function (n) {
        return n + 1;
      });
    }
  }) : null, locked || payOpen ? React.createElement(PaymentModal, {
    locked: locked,
    onClose: function onClose() {
      return setPayOpen(false);
    },
    onDone: function onDone() {
      setPayOpen(false);
      if (/[?&]expire=1/.test(location.search)) history.replaceState(null, "", location.pathname);
      bump(function (n) {
        return n + 1;
      });
    }
  }) : null);
}
var AC_PAGE_MENU = {
  "dashboard.html": "home",
  "거래처등록.html": "partners",
  "활동관리.html": "partners",
  "품목리스트.html": "items",
  "매입관리.html": "purchase",
  "매출관리.html": "sales",
  "입출금관리.html": "collect",
  "세금관리.html": "tax"
};
function acPageMenu() {
  var f = decodeURIComponent(location.pathname.split("/").pop() || "");
  return AC_PAGE_MENU[f] || null;
}
var AC_EDIT_RE = /^\s*(\+\s*)?(신규|저장|수정저장|수정 저장|삭제|선택 삭제|일괄 삭제|가격 일괄수정|복사)(\s|$|F\d)/;
function acMarkEdit(root) {
  (root || document).querySelectorAll("button:not([data-perm-edit])").forEach(function (b) {
    if (b.closest(".ac-root, .ac-menu")) return;
    if (AC_EDIT_RE.test(b.textContent || "")) b.setAttribute("data-perm-edit", "");
  });
}
var acObs = null;
function acApplyPerm() {
  var m = acPageMenu();
  if (!m) return;
  var lv = acLevel(m);
  if (lv === "숨김" && m !== "home") {
    location.replace("dashboard.html");
    return;
  }
  document.body.dataset.perm = lv === "조회" ? "view" : "edit";
  if (lv === "조회") {
    acMarkEdit();
    if (!acObs) {
      acObs = new MutationObserver(function () {
        return acMarkEdit();
      });
      acObs.observe(document.body, {
        childList: true,
        subtree: true
      });
    }
  } else if (acObs) {
    acObs.disconnect();
    acObs = null;
    document.querySelectorAll("[data-perm-edit]").forEach(function (b) {
      return b.removeAttribute("data-perm-edit");
    });
  }
}
window.addEventListener("keydown", function (e) {
  if (document.body.dataset.perm !== "view") return;
  var inField = /INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName);
  var saveOpen = e.key === "F8" && _toConsumableArray(document.querySelectorAll("[data-perm-edit]")).some(function (b) {
    return /저장/.test(b.textContent);
  }) && !document.querySelector(".scm, .search-cond-modal, [data-search-modal]");
  if (e.key === "F2" || e.key === "F9" || saveOpen || e.key === "Delete" && !inField) {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (window.showToast) window.showToast("조회 전용이라 입력·수정할 수 없습니다");
  }
}, true);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", acApplyPerm);else acApplyPerm();
window.addEventListener("nonamed:account", acApplyPerm);
Object.assign(window, {
  AccountMenu: AccountMenu,
  OnboardModal: OnboardModal,
  CompanyModal: CompanyModal,
  PaymentModal: PaymentModal,
  acBilling: acBilling,
  acSession: acSession,
  acMyCompany: acMyCompany,
  acCompanies: acCompanies,
  acLevel: acLevel,
  AC_ROLES: AC_ROLES,
  AC_MENUS: AC_MENUS
});
(function () {
  if (document.getElementById("account-css")) return;
  var s = document.createElement("style");
  s.id = "account-css";
  s.textContent = "\n.ac-trial{ margin-top:6px; align-self:flex-start; padding:2px 8px; border-radius:999px; background:color-mix(in oklab, var(--accent,#111111) 16%, #fff); color:var(--ink,#111111); font-weight:600; font-size:11px; }\n.ac-trial.is-ok{ background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:500; }\n.ac-plan{ display:flex; align-items:center; justify-content:space-between; gap:14px; padding:14px 16px; border-radius:14px; background:var(--ink,#111111); color:var(--card,#FFFFFF); }\n.ac-plan > div{ display:flex; flex-direction:column; gap:2px; }\n.ac-plan b{ font-size:14px; } .ac-plan span{ font-size:11.5px; opacity:.7; }\n.ac-plan-p{ align-items:flex-end; } .ac-plan-p b{ font-size:22px; letter-spacing:-.01em; }\n.ac-agree{ appearance:none; border:0; background:transparent; padding:2px 0; display:flex; align-items:center; gap:9px; text-align:left; cursor:pointer; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2,#444444); }\n.ac-agree-box{ width:18px; height:18px; flex:none; border-radius:5px; border:1.5px solid rgba(17,17,17,.3); display:grid; place-items:center; font-size:11px; color:#fff; }\n.ac-agree.is-on .ac-agree-box{ background:var(--ink,#111111); border-color:var(--ink,#111111); }\n.ac-menu-wrap{ position:relative; display:inline-flex; }\n.ac-co{ display:inline-block; margin-right:6px; padding:1px 7px; border-radius:6px; background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); font-size:11px; font-weight:600; max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; vertical-align:middle; }\n.ac-co.is-role{ margin:0 0 0 6px; background:transparent; border:1px solid var(--line,rgba(17,17,17,.14)); }\n.ac-menu{ position:absolute; right:0; top:calc(100% + 6px); z-index:80; min-width:230px; background:var(--card,#FFFFFF); border:1px solid var(--line,rgba(17,17,17,.12)); border-radius:14px; box-shadow:0 18px 40px -12px rgba(17,17,17,.3); padding:6px; display:flex; flex-direction:column; }\n.ac-menu-h{ display:flex; flex-direction:column; gap:2px; padding:10px 12px 10px; border-bottom:1px solid var(--line,rgba(17,17,17,.1)); margin-bottom:4px; font-size:11.5px; color:var(--ink-3,#6B6B6B); }\n.ac-menu-h b{ font-size:14px; color:var(--ink,#111111); }\n.ac-menu > button{ appearance:none; border:0; background:transparent; text-align:left; padding:9px 12px; border-radius:9px; font:500 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink,#111111); cursor:pointer; }\n.ac-menu > button:hover{ background:var(--card-2,#F3F3F3); }\n.ac-menu > button.is-danger{ color:#B5462F; }\n.ac-menu-sep{ height:1px; background:var(--line,rgba(17,17,17,.1)); margin:4px 6px; }\n.ac-root{ position:fixed; inset:0; z-index:130; display:flex; overflow-y:auto; padding:20px; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.ac-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.4); }\n/* \uD31D\uC5C5 \uB4A4 \uBC30\uACBD\uC740 \uD750\uB9AC\uAC8C(\uBE14\uB7EC) \uD558\uC9C0 \uC54A\uC74C \u2014 \uBAA8\uB4E0 \uD654\uBA74 \uACF5\uD1B5 */\n/* \uC124\uC815 \uBAA8\uB4DC \uD45C\uC2DC\uC904 \u2014 \uAE00\uC790 \uC5C6\uC774 \uBC84\uD2BC\uB9CC \uC624\uB978\uCABD\uC5D0 */\nbody .cfg-hint{ background:none !important; border:0 !important; box-shadow:none !important; padding:0 !important; margin-bottom:6px !important; display:flex !important; justify-content:flex-end; align-items:center; gap:6px; }\n/* \uBA54\uB274 \uC717\uC904: [\uD0ED][+ \uC2E0\uADDC] \u2026\u2026\u2026 [excel][\uC5D1\uC140 \uC77C\uAD04 \uB4F1\uB85D][\u22EF] \u2014 \uBA54\uB274 \uC774\uB984\uC740 \uC544\uB798 \uBA54\uB274\uBC14\uC5D0 \uC788\uC73C\uB2C8 \uC81C\uBAA9 \uC5C6\uC74C */\nbody .page-head{ align-items:center; }\nbody .page-head .page-head-l{ display:flex; align-items:center; gap:10px; min-width:0; flex-wrap:wrap; }\nbody .page-head .view-row{ display:contents; }\nbody .page-head .page-head-l > *{ order:5; }\nbody .page-head .page-head-l .view-tabs{ order:1; }\nbody .page-head .page-head-l .title-add{ order:2; }\nbody .page-head .page-head-l .hist-strip{ order:3; margin-left:6px; }\nbody .page-head .hist-strip{ min-width:0; overflow:hidden; }\nbody .page-head .title-add{ height:28px !important; min-height:0 !important; padding:0 10px !important; font-size:12.5px !important; border-radius:8px !important; gap:4px; }\nbody .page-head .title-add svg{ display:none; }\nbody .page-head .btn-ghost{ height:28px !important; min-height:0 !important; padding:0 10px !important; font-size:12.5px !important; border-radius:8px !important; gap:5px; }\nbody .page-head .btn-ghost svg{ width:13px; height:13px; }\nbody .page-head .title-add .btn-kbd{ font-size:10px; padding:1px 4px; }\n/* \uBAA8\uB4E0 \uD31D\uC5C5 \uC81C\uBAA9\uC904 = \uBE0C\uB77C\uC6B0\uC800 \uD0ED \uB192\uC774(40px) */\nbody :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head){ min-height:40px; padding-top:4px !important; padding-bottom:4px !important; padding-left:16px !important; padding-right:8px !important; align-items:center !important; box-sizing:border-box; }\nbody :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head) :is(h1,h2,h3,.modal-title,.ac-title){ font-size:15px !important; line-height:1.3 !important; letter-spacing:-.01em; margin:0; }\nbody :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head) :is(.modal-sub,.ac-sub){ font-size:12px; margin-top:1px; }\nbody :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head) :is(.modal-close,.pick-close,.ac-close,.mc-close,.wm-close,.dbp-close,.nmsp-close,.imx-close){ width:28px !important; height:28px !important; min-height:0 !important; }\nbody :is(.modal-head,.pick-head,.nmsp-head,.dbp-head,.mc-head,.wm-head,.imx-head,.ac-head) :is(.pin-btn,.win-tool,.mc-btn,.vp-trigger,.btn-ghost,.btn-primary){ min-height:0 !important; height:28px !important; padding-top:0 !important; padding-bottom:0 !important; font-size:12.5px; }\n.modal-scrim, .pick-scrim, .ac-scrim, .psm-scrim, .wm-root, .mc-root{ backdrop-filter:none !important; -webkit-backdrop-filter:none !important; }\n.ac-modal{ position:relative; margin:auto; flex:none; max-width:100%; background:var(--card,#FFFFFF); color:var(--ink,#111111); border-radius:20px; box-shadow:0 30px 80px -20px rgba(17,17,17,.45); display:flex; flex-direction:column; }\n.ac-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:24px 26px 4px; }\n.ac-title{ margin:0; font-size:19px; font-weight:700; letter-spacing:-.01em; }\n.ac-sub{ margin-top:4px; font-size:12.5px; color:var(--ink-2,#444444); text-wrap:pretty; }\n.ac-x{ appearance:none; border:0; background:transparent; color:var(--ink-3,#6B6B6B); width:30px; height:30px; border-radius:8px; cursor:pointer; display:grid; place-items:center; flex:none; }\n.ac-x:hover{ background:rgba(17,17,17,.06); color:var(--ink,#111111); }\n.ac-body{ padding:16px 26px 8px; display:flex; flex-direction:column; gap:14px; }\n.ac-foot{ display:flex; justify-content:flex-end; gap:8px; padding:12px 26px 22px; }\n.ac-choice{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }\n.ac-opt{ appearance:none; text-align:left; cursor:pointer; padding:14px 16px; border-radius:14px; border:1.5px solid var(--line,rgba(17,17,17,.14)); background:#fff; display:flex; flex-direction:column; gap:4px; font-family:inherit; color:var(--ink,#111111); }\n.ac-opt b{ font-size:14px; } .ac-opt span{ font-size:12px; color:var(--ink-2,#444444); line-height:1.45; }\n.ac-opt:hover{ border-color:rgba(17,17,17,.3); }\n.ac-opt.is-on{ border-color:var(--accent,#111111); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent,#111111) 18%, transparent); }\n.ac-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }\n.ac-fld{ display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:var(--ink-2,#444444); }\n.ac-fld.is-full, .is-full{ grid-column:1/-1; }\n.ac-inp{ height:42px; padding:0 13px; border:1px solid var(--line,rgba(17,17,17,.16)); border-radius:11px; background:#fff; font:500 14px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink,#111111); outline:none; }\n.ac-inp:focus{ border-color:var(--accent,#111111); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent,#111111) 22%, transparent); }\n.ac-inp:disabled{ background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); }\n.ac-code-inp{ font-size:20px; letter-spacing:0; text-align:center; height:52px; }\n.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.ac-note{ font-size:12px; color:var(--ink-3,#6B6B6B); }\n.ac-err{ font-size:12.5px; color:#B5462F; }\n.ac-flash{ font-size:12.5px; color:#2F7D4F; }\n.ac-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid var(--line,rgba(17,17,17,.16)); background:#fff; color:var(--ink,#111111); font:600 13.5px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; white-space:nowrap; display:inline-flex; align-items:center; gap:8px; }\n.ac-btn:hover{ border-color:rgba(17,17,17,.32); }\n.ac-btn.is-pri{ background:var(--ink,#111111); border-color:var(--ink,#111111); color:var(--card,#FFFFFF); }\n.ac-btn.is-sm{ height:32px; padding:0 12px; font-size:12.5px; }\n.ac-btn.is-ghost{ background:transparent; }\n.ac-btn.is-danger{ color:#B5462F; }\n.ac-btn kbd{ font:600 10px Inter,\"Noto Sans KR\",sans-serif; opacity:.7; }\n.ac-tabs{ display:inline-flex; gap:4px; background:var(--card-2,#F3F3F3); border-radius:11px; padding:4px; align-self:flex-start; }\n.ac-tab{ appearance:none; border:0; background:transparent; padding:7px 16px; border-radius:8px; font:600 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2,#444444); cursor:pointer; }\n.ac-tab.is-on{ background:var(--ink,#111111); color:var(--card,#FFFFFF); }\n.ac-invite{ display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; padding:14px 16px; border-radius:14px; background:color-mix(in oklab, var(--accent,#111111) 10%, #fff); border:1px dashed color-mix(in oklab, var(--accent,#111111) 45%, transparent); }\n.ac-invite-k{ font-size:11px; font-weight:600; color:var(--ink-3,#6B6B6B); }\n.ac-invite-v{ font-size:22px; font-weight:700; letter-spacing:0; }\n.ac-invite-a{ display:flex; gap:6px; }\n.ac-mem-list{ display:flex; flex-direction:column; gap:6px; }\n.ac-dev{ margin-top:14px; display:flex; flex-direction:column; gap:6px; }\n.ac-ai{ display:flex; flex-direction:column; gap:8px; }\n.ac-ai-r{ display:grid; grid-template-columns:96px minmax(0,1fr) 56px 64px; align-items:center; gap:10px; padding:10px 12px; border:1px solid var(--line,#ECECEC); border-radius:12px; background:#fff; }\n.ac-ai-r b{ font-size:13.5px; font-weight:600; }\n.ac-ai-k{ font-size:13px; color:#666; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ac-ai-in{ height:32px; border:1px solid #E2E2E2; border-radius:8px; padding:0 10px; font-size:13px; min-width:0; outline:none; }\n.ac-ai-in:focus{ border-color:#111; }\n.ac-ai-on{ font-size:11.5px; font-weight:600; color:#1F7A3D; background:#E8F5EC; border-radius:6px; padding:2px 7px; justify-self:start; }\n.ac-ai-err{ font-size:12.5px; color:#C62828; padding:0 4px; }\n.ac-ai-link{ font-size:12.5px; color:#555; text-decoration:underline; align-self:flex-end; padding:0 4px; }\n@media (max-width:760px){ .ac-ai-r{ grid-template-columns:72px minmax(0,1fr) auto; } .ac-ai-r > :nth-child(3){ display:none; } }\n.ac-dev-h{ font-size:12.5px; font-weight:700; color:var(--ink-2,#555); margin:0 2px 2px; }\n.ac-dev .ac-mem{ grid-template-columns:34px minmax(0,1fr) 84px; }\n.ac-mem{ display:grid; grid-template-columns:34px minmax(0,1fr) 110px 84px; align-items:center; gap:12px; padding:10px 12px; border-radius:12px; background:#fff; border:1px solid var(--line,rgba(17,17,17,.1)); }\n.ac-av{ width:34px; height:34px; border-radius:50%; background:var(--ink,#111111); color:var(--card,#FFFFFF); display:grid; place-items:center; font-weight:700; font-size:13px; }\n.ac-mem-n{ display:flex; flex-direction:column; gap:2px; min-width:0; }\n.ac-mem-n b{ font-size:13.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.ac-mem-n em{ font-style:normal; color:var(--ink-3,#6B6B6B); font-weight:500; }\n.ac-mem-n i{ font-style:normal; margin-left:6px; font-size:10.5px; padding:1px 6px; border-radius:5px; background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); }\n.ac-mem-n span{ font-size:11px; color:var(--ink-3,#6B6B6B); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.ac-sel{ height:32px; border:1px solid var(--line,rgba(17,17,17,.16)); border-radius:9px; padding:0 8px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; background:#fff; color:var(--ink,#111111); }\n.ac-role{ display:inline-block; font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); white-space:nowrap; }\n.ac-role.r-\uAD00\uB9AC\uC790{ background:var(--ink,#111111); color:var(--card,#FFFFFF); }\n.ac-role.r-\uC77C\uBC18{ background:color-mix(in oklab, var(--accent,#111111) 18%, #fff); color:var(--ink,#111111); }\n.ac-roles{ display:flex; flex-direction:column; gap:6px; font-size:12px; color:var(--ink-2,#444444); padding:4px 2px; }\n.ac-roles > div{ display:flex; align-items:center; gap:10px; }\n.ac-roles .ac-role{ min-width:58px; text-align:center; }\n.ac-perm{ display:flex; flex-direction:column; gap:4px; }\n.ac-perm-h, .ac-perm-r{ display:grid; grid-template-columns:minmax(0,1fr) 62px 168px 168px; gap:10px; align-items:center; }\n.ac-perm-h{ font-size:11px; font-weight:600; color:var(--ink-3,#6B6B6B); padding:0 12px 4px; }\n.ac-perm-r{ padding:8px 12px; background:#fff; border:1px solid var(--line,rgba(17,17,17,.1)); border-radius:12px; }\n.ac-perm-r b{ font-size:13px; }\n.ac-seg{ display:inline-flex; background:var(--card-2,#F3F3F3); border-radius:9px; padding:3px; gap:2px; }\n.ac-seg-b{ appearance:none; border:0; background:transparent; flex:1; padding:5px 0; border-radius:7px; font:600 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3,#6B6B6B); cursor:pointer; }\n.ac-seg-b:disabled{ cursor:default; }\n.ac-seg-b.is-on:not([class*=\"lv-\"]){ background:var(--ink,#111111); color:var(--card,#FFFFFF); } .ac-seg > .ac-seg-b:not([class*=\"lv-\"]){ min-width:72px; padding:6px 12px; }\n.ac-seg-b.is-on.lv-\uC785\uB825{ background:var(--ink,#111111); color:var(--card,#FFFFFF); }\n.ac-seg-b.is-on.lv-\uC870\uD68C{ background:#fff; color:var(--ink,#111111); box-shadow:0 1px 3px rgba(17,17,17,.15); }\n.ac-seg-b.is-on.lv-\uC228\uAE40{ background:#F4DDD5; color:#9A3B26; }\n.ac-lv{ display:inline-block; font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; min-width:44px; text-align:center; background:var(--card-2,#F3F3F3); color:var(--ink-2,#444444); }\n.ac-lv.lv-\uC785\uB825, .ac-lv.is-fixed{ background:var(--ink,#111111); color:var(--card,#FFFFFF); }\n.ac-lv.lv-\uC228\uAE40{ background:#F4DDD5; color:#9A3B26; }\n.ac-row-r{ display:flex; justify-content:flex-end; }\nbody[data-perm=\"view\"] .title-add, body[data-perm=\"view\"] .btn-danger, body[data-perm=\"view\"] .bulk-del, body[data-perm=\"view\"] [data-perm-edit], body[data-perm=\"view\"] .pick-new{ display:none !important; }\nbody[data-perm=\"view\"] .main::before{ content:\"\uC870\uD68C \uAD8C\uD55C \u2014 \uBCF4\uAE30\uB9CC \uAC00\uB2A5\uD569\uB2C8\uB2E4\"; position:fixed; bottom:16px; left:50%; transform:translateX(-50%); z-index:70; padding:7px 14px; border-radius:999px; background:var(--ink,#111111); color:var(--card,#FFFFFF); font:600 12px Inter,\"Noto Sans KR\",sans-serif; box-shadow:0 8px 20px -8px rgba(17,17,17,.4); pointer-events:none; }\n@media (max-width:560px){ .ac-choice, .ac-grid{ grid-template-columns:1fr; } .ac-mem{ grid-template-columns:34px minmax(0,1fr); } .ac-perm-h, .ac-perm-r{ grid-template-columns:1fr; } }\n";
  document.head.appendChild(s);
})();
var nmTsIc = function nmTsIc(path) {
  var size = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 16;
  var sw = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1.4;
  return React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: path,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: sw,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
};
var NM_TS_SEARCH = "M7 12A5 5 0 107 2a5 5 0 000 10zM11 11l3.5 3.5";
var nmTsRead = function nmTsRead(k) {
  try {
    var v = JSON.parse(localStorage.getItem(k));
    return Array.isArray(v) ? v : null;
  } catch (e) {
    return null;
  }
};
function nmTsSets(q) {
  var H0 = window.HANA || {};
  var ps = nmTsRead("nonamed.list.partners.v1"),
    is = nmTsRead("nonamed.list.items.v1");
  var P = (ps && ps.length ? ps.filter(function (p) {
    return !p.stopped;
  }) : H0.PARTNERS || []).map(function (p) {
    return {
      code: String(p.code || p.id || ""),
      name: p.name || "",
      ceo: p.ceo || "",
      phone: p.phone || p.tel || p.mobile || "",
      region: p.region || (String(p.addr || p.address || "").match(/\S+[구군시]/) || [""])[0]
    };
  });
  var I = (is && is.length ? is.filter(function (x) {
    return !x.stopped && !/단종|사용중지/.test(x.status || "");
  }) : H0.ITEMS || []).map(function (x) {
    return {
      code: String(x.code || x.id || ""),
      name: x.name || "",
      spec: x.spec || "",
      unit: x.unit || ""
    };
  });
  var t = String(q || "").trim().toLowerCase();
  var hit = function hit(o, ks) {
    return !t || ks.some(function (k) {
      return String(o[k] || "").toLowerCase().includes(t);
    });
  };
  return {
    거래처: P.filter(function (p) {
      return hit(p, ["name", "code", "ceo", "phone", "region"]);
    }),
    품목: I.filter(function (x) {
      return hit(x, ["name", "code", "spec"]);
    })
  };
}
var NM_TS_COLS = {
  거래처: [["code", "코드", "90px", 1], ["name", "거래처명", "minmax(120px,1.4fr)"], ["ceo", "대표자", "90px"], ["phone", "전화번호", "130px", 1], ["region", "지역", "90px"]],
  품목: [["code", "코드", "90px", 1], ["name", "품목명", "minmax(120px,1.4fr)"], ["spec", "규격", "100px"], ["unit", "단위", "70px"]]
};
var NM_TS_NEW = {
  거래처: "거래처등록.html?new=1",
  품목: "품목리스트.html?new=1"
};
function NmSearchPop(_ref12) {
  var q0 = _ref12.q0,
    onPick = _ref12.onPick,
    onClose = _ref12.onClose;
  var _React$useState45 = React.useState(q0 || ""),
    _React$useState46 = _slicedToArray(_React$useState45, 2),
    q = _React$useState46[0],
    setQ = _React$useState46[1];
  var _React$useState47 = React.useState(q0 || ""),
    _React$useState48 = _slicedToArray(_React$useState47, 2),
    aq = _React$useState48[0],
    setAq = _React$useState48[1];
  var sets = React.useMemo(function () {
    return nmTsSets(aq);
  }, [aq]);
  var _React$useState49 = React.useState(function () {
      var s0 = nmTsSets(q0);
      return s0.거래처.length || !s0.품목.length ? "거래처" : "품목";
    }),
    _React$useState50 = _slicedToArray(_React$useState49, 2),
    kind = _React$useState50[0],
    setKind = _React$useState50[1];
  var _React$useState51 = React.useState(0),
    _React$useState52 = _slicedToArray(_React$useState51, 2),
    act = _React$useState52[0],
    setAct = _React$useState52[1];
  var rowsAll = sets[kind] || [];
  var pg = useNmPage(rowsAll, aq + "|" + kind);
  var rows = pg.paged;
  React.useEffect(function () {
    setAct(0);
  }, [pg.page]);
  React.useEffect(function () {
    setAct(0);
  }, [aq, kind]);
  var inRef = React.useRef(null);
  React.useEffect(function () {
    inRef.current && inRef.current.focus();
  }, []);
  var listRef = React.useRef(null);
  React.useEffect(function () {
    var el = listRef.current && listRef.current.children[act];
    el && el.scrollIntoView({
      block: "nearest"
    });
  }, [act]);
  var addNew = function addNew() {
    onClose();
    window.dispatchEvent(new CustomEvent("nm:popup", {
      detail: {
        href: NM_TS_NEW[kind] + (q.trim() ? "&name=" + encodeURIComponent(q.trim()) : ""),
        title: kind + " 신규"
      }
    }));
  };
  var key = function key(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAct(function (a) {
        return Math.min(rows.length - 1, a + 1);
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setAct(function (a) {
        return Math.max(0, a - 1);
      });
    } else if (e.key === "PageDown") {
      e.preventDefault();
      pg.setPage(function (p) {
        return Math.min(pg.count, p + 1);
      });
    } else if (e.key === "PageUp") {
      e.preventDefault();
      pg.setPage(function (p) {
        return Math.max(1, p - 1);
      });
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (q !== aq) {
        setAq(q);
        return;
      }
      if (rows[act]) onPick(rows[act], kind);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onClose();
    } else if (e.key === "F2") {
      e.preventDefault();
      addNew();
    } else if (e.key === "Tab") {
      e.preventDefault();
      setKind(function (k) {
        return k === "거래처" ? "품목" : "거래처";
      });
    }
  };
  var cols = NM_TS_COLS[kind],
    tpl = cols.map(function (c) {
      return c[2];
    }).join(" ");
  return React.createElement("div", {
    className: "dbp-root",
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) onClose();
    }
  }, React.createElement("div", {
    className: "dbp",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": kind + " 검색"
  }, React.createElement("header", {
    className: "dbp-head"
  }, React.createElement("div", {
    className: "dbp-tabs",
    role: "tablist"
  }, ["거래처", "품목"].map(function (k) {
    return React.createElement("button", {
      key: k,
      type: "button",
      role: "tab",
      "aria-selected": kind === k,
      className: kind === k ? "is-on" : "",
      onClick: function onClick() {
        setKind(k);
        inRef.current && inRef.current.focus();
      }
    }, k, " \uAC80\uC0C9", React.createElement("em", null, sets[k].length));
  })), React.createElement("button", {
    type: "button",
    className: "dbp-x",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }, nmTsIc("M4 4l8 8M12 4l-8 8", 18, 1.6))), React.createElement("label", {
    className: "dbp-q"
  }, nmTsIc(NM_TS_SEARCH, 18), React.createElement("input", {
    ref: inRef,
    value: q,
    onChange: function onChange(e) {
      setQ(e.target.value);
      if (!e.target.value) setAq("");
    },
    onKeyDown: key
  })), React.createElement("div", {
    className: "dbp-tbl"
  }, React.createElement("div", {
    className: "dbp-row dbp-hd",
    style: {
      gridTemplateColumns: tpl
    }
  }, cols.map(function (c) {
    return React.createElement("span", {
      key: c[0]
    }, c[1]);
  })), React.createElement("div", {
    className: "dbp-list",
    ref: listRef
  }, rows.length ? rows.map(function (r, i) {
    return React.createElement("button", {
      key: r.code + i,
      type: "button",
      className: "dbp-row" + (i === act ? " is-act" : ""),
      style: {
        gridTemplateColumns: tpl
      },
      onMouseEnter: function onMouseEnter() {
        return setAct(i);
      },
      onClick: function onClick() {
        return onPick(r, kind);
      }
    }, cols.map(function (c) {
      return React.createElement("span", {
        key: c[0],
        className: (c[3] ? "is-mono " : "") + (c[0] === "name" ? "is-name" : "")
      }, r[c[0]] || "");
    }));
  }) : React.createElement("div", {
    className: "dbp-empty"
  }, "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4"))), React.createElement("footer", {
    className: "dbp-foot"
  }, React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: function onPage(n) {
      pg.setPage(n);
      setTimeout(function () {
        var el = document.querySelector(".dbp-list");
        if (el) el.scrollTop = 0;
      }, 0);
    },
    pos: "is-pick"
  }), React.createElement("span", null, rowsAll.length, "\uAC74 \xB7 \u2191\u2193 \uC774\uB3D9 \xB7 Enter \uC120\uD0DD \xB7 F2 \uC2E0\uADDC"), React.createElement("button", {
    type: "button",
    className: "dbp-new",
    onClick: addNew
  }, "+ \uC2E0\uADDC ", React.createElement("kbd", null, "F2")))));
}
function NmTopBar(_ref13) {
  var q = _ref13.q,
    setQ = _ref13.setQ,
    _onPick = _ref13.onPick,
    sticky = _ref13.sticky;
  var _React$useState53 = React.useState(null),
    _React$useState54 = _slicedToArray(_React$useState53, 2),
    pop = _React$useState54[0],
    setPop = _React$useState54[1];
  var ref = React.useRef(null);
  var _React$useState55 = React.useState(q || ""),
    _React$useState56 = _slicedToArray(_React$useState55, 2),
    txt = _React$useState56[0],
    setTxt = _React$useState56[1];
  if (!setQ) setQ = function setQ() {};
  React.useEffect(function () {
    setTxt(q || "");
  }, [q]);
  React.useEffect(function () {
    var fn = function fn(e) {
      var a = document.activeElement,
        typing = a && /input|textarea|select/i.test(a.tagName);
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        ref.current && ref.current.focus();
        return;
      }
      if (e.key === "/" && !typing) {
        e.preventDefault();
        ref.current && ref.current.focus();
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, []);
  return React.createElement("header", {
    className: "db-top nm-top" + (sticky ? " topbar" : "")
  }, window.AccountMenu ? React.createElement(window.AccountMenu, {
    className: "db-user"
  }) : null, React.createElement("div", {
    className: "db-grow"
  }), React.createElement("label", {
    className: "db-search"
  }, nmTsIc(NM_TS_SEARCH, 15), React.createElement("span", {
    className: "db-sr"
  }, "\uD1B5\uD569 \uAC80\uC0C9"), React.createElement("input", {
    ref: ref,
    value: txt,
    onChange: function onChange(e) {
      return setTxt(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var v = String(e.target.value).trim();
        if (v) setPop({
          q: v
        });else setQ("");
      } else if (e.key === "Escape") {
        setTxt(q);
      }
    },
    enterKeyHint: "search",
    placeholder: "\uAC70\uB798\uCC98 \xB7 \uD488\uBAA9 \uAC80\uC0C9",
    autoComplete: "off",
    spellCheck: false
  }), q || txt ? React.createElement("button", {
    type: "button",
    className: "db-clear",
    onClick: function onClick() {
      setTxt("");
      setQ("");
    },
    "aria-label": "\uAC80\uC0C9\uC5B4 \uC9C0\uC6B0\uAE30"
  }, "\u2715") : React.createElement("kbd", null, "Ctrl K")), pop ? React.createElement(NmSearchPop, {
    q0: pop.q,
    onClose: function onClose() {
      return setPop(null);
    },
    onPick: function onPick(r, kind) {
      setPop(null);
      if (_onPick) {
        _onPick(r, kind);
        return;
      }
      setTxt(r.name);
      setQ(r.name);
    }
  }) : null);
}
window.NmTopBar = NmTopBar;
window.NmSearchPop = NmSearchPop;
(function injectNmTopCss() {
  if (document.getElementById("nm-top-css")) return;
  var s = document.createElement("style");
  s.id = "nm-top-css";
  s.textContent = "\n.db-top{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; padding:16px 24px; }\n.db-search{ position:relative; flex:1 1 260px; max-width:560px; display:flex; align-items:center; gap:10px; background:#EEEEEE; border-radius:10px; padding:0 12px 0 16px; height:42px; color:#555; }\n.db-search input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; color:#111; outline:none; }\n.db-search input::placeholder{ color:#6B6B6B; }\n.db-search kbd{ font:500 11px Inter,sans-serif; color:#555; border:1px solid #CFCFCF; border-radius:5px; padding:2px 6px; }\n.db-clear{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; color:#555; cursor:pointer; }\n.db-clear:hover{ background:#E2E2E2; }\n.db-user{ appearance:none; height:42px; display:inline-flex; align-items:center; gap:8px; padding:0 10px 0 5px; border:0; border-radius:10px; background:transparent; color:#111; cursor:pointer; font-size:13px; }\n.db-user:hover{ background:#EEEEEE; }\n.db-top .ac-menu{ left:0; right:auto; }\n.db-user .user-av{ width:32px; height:32px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; font-size:13px; font-weight:600; }\n.db-user .user-name{ display:flex; flex-direction:column; align-items:flex-start; line-height:1.25; font-weight:600; }\n.db-user .ac-co{ font-size:11px; font-weight:400; color:#6B6B6B; }\n.db-user .ac-co.is-role{ display:none; }\n.dbp-root{ position:fixed; inset:0; z-index:250; background:rgba(17,17,17,.32); display:grid; place-items:start center; padding:12vh 16px 16px; }\n.dbp{ width:840px; max-width:100%; max-height:76vh; background:#fff; border-radius:16px; box-shadow:0 24px 60px rgba(0,0,0,.22); display:flex; flex-direction:column; overflow:hidden; }\n.dbp-head{ display:flex; align-items:center; justify-content:space-between; padding:14px 18px 12px 18px; border-bottom:1px solid #EEE; }\n.dbp-tabs{ display:flex; gap:4px; }\n.dbp-tabs button{ appearance:none; border:0; background:none; font:700 19px \"Noto Sans KR\",Inter,sans-serif; color:#B5B5B5; padding:4px 8px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; }\n.dbp-tabs button.is-on{ color:#111; }\n.dbp-tabs em{ font:600 12px Inter,sans-serif; font-style:normal; color:#8A8A8A; background:#F2F2F2; border-radius:999px; padding:1px 7px; }\n.dbp-x{ appearance:none; border:0; background:none; width:34px; height:34px; display:grid; place-items:center; border-radius:8px; cursor:pointer; color:#333; } .dbp-x:hover{ background:#F3F3F3; }\n.dbp-q{ display:flex; align-items:center; gap:10px; padding:12px 24px; border-bottom:1px solid #EEE; color:#555; }\n.dbp-q input{ flex:1; border:0 !important; outline:0 !important; box-shadow:none !important; padding:0 !important; height:auto !important; font:600 16px \"Noto Sans KR\",Inter,sans-serif; color:#111; background:none; min-width:0; }\n.dbp-tbl{ display:flex; flex-direction:column; min-height:0; flex:1; }\n.dbp-row{ display:grid; gap:12px; align-items:center; padding:0 20px; min-height:42px; font:13.5px \"Noto Sans KR\",Inter,sans-serif; color:#333; text-align:left; }\n.dbp-hd{ background:#FAFAFA; color:#6B6B6B; font-size:12.5px; min-height:40px; border-bottom:1px solid #EEE; }\n.dbp-list{ overflow-y:auto; min-height:90px; }\n.dbp-list .dbp-row{ appearance:none; border:0; border-bottom:1px solid #F3F3F3; background:#fff; width:100%; cursor:pointer; }\n.dbp-list .dbp-row.is-act{ background:#F3F3F3; }\n.dbp-row span{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.dbp-row .is-name{ font-weight:600; color:#111; } .dbp-row .is-mono{ font-family:Inter,monospace; font-variant-numeric:tabular-nums; }\n.dbp-empty{ padding:36px 0; text-align:center; color:#6B6B6B; font-size:14px; }\n.dbp-foot{ display:flex; align-items:center; justify-content:space-between; padding:14px 20px; border-top:1px solid #EEE; background:#FAFAFA; font-size:12.5px; color:#6B6B6B; }\n.dbp-new{ appearance:none; border:0; background:#111; color:#fff; height:44px; padding:0 18px; border-radius:10px; font:700 14px \"Noto Sans KR\",Inter,sans-serif; display:inline-flex; align-items:center; gap:10px; cursor:pointer; }\n.dbp-new kbd{ font:600 11px Inter,sans-serif; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.25); border-radius:5px; padding:1px 6px; }\n.db-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }\n.topbar.nm-top{ padding:16px 24px; border-bottom:0; gap:12px; flex-wrap:nowrap; backdrop-filter:none !important; -webkit-backdrop-filter:none !important; }\n.nm-top .db-search{ margin-left:auto; }\n@media (max-width:760px){\n  .dbp-root{ padding:0; place-items:end stretch; }\n  .dbp{ width:100%; max-height:88vh; border-radius:18px 18px 0 0; }\n  .dbp-row{ padding:0 14px; gap:8px; }\n  .dbp-row > span:nth-child(n+4){ display:none; }\n  .dbp-row{ grid-template-columns:80px 1fr 80px !important; }\n  .dbp-foot > span{ display:none; }\n  .db-top, .topbar.nm-top{ padding:12px 16px; gap:8px; flex-wrap:nowrap; }\n  .nm-top .db-user .user-name{ display:none; }\n  .nm-top .db-user{ flex:none; }\n  .nm-top .db-search{ flex:1 1 0; min-width:0; max-width:none; padding:0 10px 0 12px; }\n  .nm-top .db-grow{ display:none; }\n}\n@media (max-width:760px), (hover:none){ .db-search kbd{ display:none; } }\n";
  document.head.appendChild(s);
})();
(function nmPopWin() {
  if (window.__nmPopWin) return;
  window.__nmPopWin = true;
  var SK = "nonamed.popwin.v1";
  var readAll = function readAll() {
    try {
      return JSON.parse(localStorage.getItem(SK)) || {};
    } catch (e) {
      return {};
    }
  };
  var read = function read(k) {
    return readAll()[k] || {};
  };
  var write = function write(k, v) {
    try {
      var a = readAll();
      if (v && Object.keys(v).length) a[k] = v;else delete a[k];
      localStorage.setItem(SK, JSON.stringify(a));
    } catch (e) {}
  };
  var PANELS = [[".pick-box", ".pick-head", ".modal-close", ".pick-thead", ".pick-trow"], [".nmsp", ".nmsp-head", ".nmsp-x", ".nmsp-hd", ".nmsp-row"], [".dbp", ".dbp-head", ".dbp-x", ".dbp-hd", ".dbp-row"]];
  var NMSP_TPL = "100px minmax(120px,1.4fr) 110px 70px";
  var isPhone = function isPhone() {
    return window.matchMedia && window.matchMedia("(max-width:760px)").matches;
  };
  var keyOf = function keyOf(head) {
    var h = head.querySelector("h3, h2, [role=tablist]");
    return (h && h.textContent || "검색").replace(/\d+/g, "").trim().slice(0, 40);
  };
  var splitTpl = function splitTpl(t) {
    var out = [];
    var d = 0,
      cur = "";
    var _iterator = _createForOfIteratorHelper(String(t || "")),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var ch = _step.value;
        if (ch === "(") d++;
        if (ch === ")") d--;
        if (ch === " " && d === 0) {
          if (cur) out.push(cur);
          cur = "";
        } else cur += ch;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (cur) out.push(cur);
    return out;
  };
  function applyCols(box) {
    var P = box.__nmPW;
    if (!P) return;
    var hide = new Set((read(P.key).hide || []).map(Number)),
      cfg = box.classList.contains("is-cfg");
    box.querySelectorAll(P.rowSel).forEach(function (row) {
      if (row.dataset.nmTpl == null) row.dataset.nmTpl = row.style.gridTemplateColumns || (row.matches(".nmsp-row") && !isPhone() ? NMSP_TPL : "");
      var tracks = splitTpl(row.dataset.nmTpl);
      var kids = Array.from(row.children);
      kids.forEach(function (c, i) {
        var h = hide.has(i);
        c.style.display = h && !cfg ? "none" : "";
        c.classList.toggle("nm-colhid", h && cfg);
      });
      if (tracks.length === kids.length && tracks.length) row.style.gridTemplateColumns = (cfg ? tracks : tracks.filter(function (_, i) {
        return !hide.has(i);
      })).join(" ");
    });
  }
  function enhance(box, head, closeSel, headSel, rowSel) {
    if (box.__nmPW) return;
    var key = keyOf(head);
    box.__nmPW = {
      key: key,
      headSel: headSel,
      rowSel: rowSel
    };
    box.classList.add("nm-pwin");
    var st = read(key);
    var pos = {
      x: 0,
      y: 0
    };
    var place = function place() {
      box.style.transform = pos.x || pos.y ? "translate(" + pos.x + "px," + pos.y + "px)" : "";
    };
    if (st.lock && !isPhone()) {
      pos = {
        x: st.x || 0,
        y: st.y || 0
      };
      place();
      if (st.w) box.style.width = st.w + "px";
      if (st.h) box.style.height = st.h + "px";
      box.style.maxWidth = "calc(100vw - 24px)";
      box.style.maxHeight = "calc(100vh - 24px)";
    }
    var tools = document.createElement("div");
    tools.className = "nm-ptools";
    var bWin = document.createElement("button");
    bWin.type = "button";
    bWin.className = "win-tool" + (st.lock ? " is-on" : "");
    bWin.textContent = "⛶";
    bWin.title = "드래그로 창 이동 / 모서리로 크기 조절 · 클릭하면 현재 위치·크기 고정(저장)";
    var bCfg = document.createElement("button");
    bCfg.type = "button";
    bCfg.className = "nm-pcfg";
    bCfg.title = "화면 설정";
    var dots = '<span class="nm-pdots"><i></i><i></i><i></i></span><span class="nm-sr">화면 설정</span>';
    bCfg.innerHTML = dots;
    tools.appendChild(bWin);
    tools.appendChild(bCfg);
    var x = head.querySelector(closeSel);
    if (x && x.parentNode === head) head.insertBefore(tools, x);else head.appendChild(tools);
    var saveWin = function saveWin() {
      var r = box.getBoundingClientRect();
      write(key, _objectSpread(_objectSpread({}, read(key)), {}, {
        lock: true,
        x: pos.x,
        y: pos.y,
        w: Math.round(r.width),
        h: Math.round(r.height)
      }));
    };
    var isLocked = function isLocked() {
      return bWin.classList.contains("is-on");
    };
    var dragMove = function dragMove(e, onClickNoMove) {
      var sx = e.clientX,
        sy = e.clientY,
        o = _objectSpread({}, pos);
      var moved = false;
      var mv = function mv(ev) {
        if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 4) moved = true;
        pos = {
          x: o.x + ev.clientX - sx,
          y: o.y + ev.clientY - sy
        };
        place();
      };
      var _up = function up() {
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", _up);
        if (!moved && onClickNoMove) onClickNoMove();else if (moved && isLocked()) saveWin();
      };
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", _up);
    };
    bWin.addEventListener("pointerdown", function (e) {
      if (e.button > 0 || isPhone()) return;
      e.preventDefault();
      e.stopPropagation();
      dragMove(e, function () {
        if (isLocked()) {
          bWin.classList.remove("is-on");
          var c = read(key);
          write(key, c.hide ? {
            hide: c.hide
          } : null);
        } else {
          bWin.classList.add("is-on");
          saveWin();
        }
      });
    });
    head.addEventListener("pointerdown", function (e) {
      if (e.button > 0 || isPhone() || e.target.closest("button, input, select, a")) return;
      dragMove(e);
    });
    var setCfg = function setCfg(on) {
      box.classList.toggle("is-cfg", on);
      bCfg.classList.toggle("is-on", on);
      bCfg.innerHTML = on ? "설정 완료" : dots;
      applyCols(box);
    };
    bCfg.addEventListener("click", function (e) {
      e.stopPropagation();
      setCfg(!box.classList.contains("is-cfg"));
    });
    box.addEventListener("click", function (e) {
      if (!box.classList.contains("is-cfg")) return;
      var hd = e.target.closest(headSel);
      if (!hd || !box.contains(hd)) return;
      var cell = Array.from(hd.children).find(function (c) {
        return c.contains(e.target);
      });
      if (!cell) return;
      e.preventDefault();
      e.stopPropagation();
      var i = Array.from(hd.children).indexOf(cell),
        cur = read(key),
        h = new Set(cur.hide || []);
      if (h.has(i)) h.delete(i);else if (hd.children.length - h.size > 1) h.add(i);
      write(key, _objectSpread(_objectSpread({}, cur), {}, {
        hide: Array.from(h).sort(function (a, b) {
          return a - b;
        })
      }));
      applyCols(box);
    }, true);
    var grip = document.createElement("span");
    grip.className = "nm-pgrip";
    grip.title = "끌어서 크기 조절";
    box.appendChild(grip);
    grip.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var r = box.getBoundingClientRect(),
        sx = e.clientX,
        sy = e.clientY;
      box.style.maxWidth = "calc(100vw - 24px)";
      box.style.maxHeight = "calc(100vh - 24px)";
      var mv = function mv(ev) {
        box.style.width = Math.max(360, r.width + ev.clientX - sx) + "px";
        box.style.height = Math.max(240, r.height + ev.clientY - sy) + "px";
      };
      var _up2 = function up() {
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", _up2);
        if (isLocked()) saveWin();
      };
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", _up2);
    });
    applyCols(box);
  }
  var scan = function scan() {
    return PANELS.forEach(function (_ref14) {
      var _ref15 = _slicedToArray(_ref14, 5),
        b = _ref15[0],
        h = _ref15[1],
        x = _ref15[2],
        hd = _ref15[3],
        row = _ref15[4];
      return document.querySelectorAll(b).forEach(function (box) {
        if (box.__nmPW) {
          applyCols(box);
          return;
        }
        var head = box.querySelector(":scope > " + h);
        if (head) enhance(box, head, x, hd, row);
      });
    });
  };
  var start = function start() {
    scan();
    new MutationObserver(scan).observe(document.body, {
      childList: true,
      subtree: true
    });
  };
  if (document.body) start();else document.addEventListener("DOMContentLoaded", start);
  var s = document.createElement("style");
  s.id = "nm-popwin-css";
  s.textContent = "\n.nm-pwin{ position:relative; }\n.nm-pwin > .pick-head, .nm-pwin > .nmsp-head, .nm-pwin > .dbp-head{ cursor:move; user-select:none; gap:8px; }\n.nm-pwin > .pick-head h3, .nm-pwin > .nmsp-head h3{ margin-right:auto; }\n.nm-pwin > .dbp-head .dbp-tabs{ margin-right:auto; }\n.nm-ptools{ display:flex; align-items:center; gap:6px; cursor:default; }\n.nm-ptools .win-tool{ appearance:none; cursor:pointer; border:1px solid var(--line,#E2E2E2); background:var(--card,#fff); color:var(--ink-2,#444); width:30px; height:30px; border-radius:8px; display:grid; place-items:center; font-size:14px; line-height:1; padding:0; }\n.nm-ptools .win-tool:hover{ background:var(--card-2,#F5F5F5); color:var(--ink,#111); }\n.nm-ptools .win-tool.is-on{ background:var(--accent,#111); color:#fff; border-color:transparent; }\n.nm-pcfg{ appearance:none; cursor:pointer; height:30px; padding:0 10px; border:1px solid var(--line,#E2E2E2); border-radius:999px; background:var(--card,#fff); color:var(--ink-2,#444); display:inline-flex; align-items:center; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.nm-pcfg:hover{ background:var(--card-2,#F5F5F5); }\n.nm-pcfg.is-on{ background:var(--accent,#111); color:#fff; border-color:transparent; }\n.nm-pdots{ display:inline-flex; gap:3px; } .nm-pdots i{ width:4px; height:4px; border-radius:50%; background:currentColor; }\n.nm-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }\n.nm-pwin.is-cfg .pick-thead > *, .nm-pwin.is-cfg .nmsp-hd > *, .nm-pwin.is-cfg .dbp-hd > *{ cursor:pointer; border-radius:6px; outline:1px dashed var(--line,#CFCFCF); outline-offset:-2px; }\n.nm-pwin.is-cfg .nm-colhid{ opacity:.35; text-decoration:line-through; }\n.nm-pgrip{ position:absolute; right:3px; bottom:3px; width:16px; height:16px; cursor:nwse-resize; z-index:3; touch-action:none;\n  background:linear-gradient(135deg,transparent 0 45%,#A6A6A6 45% 52%,transparent 52% 64%,#A6A6A6 64% 71%,transparent 71%); opacity:.7; }\n.nm-pgrip:hover{ opacity:1; }\n.dbp.nm-pwin .dbp-list{ flex:1; }\n@media (max-width:760px){ .nm-pgrip, .nm-ptools .win-tool{ display:none; } .nm-pwin > .pick-head, .nm-pwin > .nmsp-head, .nm-pwin > .dbp-head{ cursor:default; } }\n";
  document.head.appendChild(s);
})();
function NmPager(_ref16) {
  var page = _ref16.page,
    count = _ref16.count,
    onPage = _ref16.onPage,
    pos = _ref16.pos;
  var _React$useState57 = React.useState(""),
    _React$useState58 = _slicedToArray(_React$useState57, 2),
    jump = _React$useState58[0],
    setJump = _React$useState58[1];
  if (!count || count <= 1) return null;
  var cur = Math.min(Math.max(1, page), count);
  var GRP = pos === "is-pick" ? 5 : 10,
    start = Math.floor((cur - 1) / GRP) * GRP + 1,
    end = Math.min(count, start + GRP - 1);
  var nums = [];
  for (var i = start; i <= end; i++) nums.push(i);
  var go = function go(n) {
    var v = Math.min(count, Math.max(1, n));
    onPage(v);
    if (pos === "is-bot") {
      try {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      } catch (e) {}
    }
  };
  var submit = function submit() {
    var n = parseInt(jump, 10);
    if (n) go(n);
    setJump("");
  };
  return React.createElement("div", {
    className: "nm-pager " + (pos || "")
  }, start > 1 ? React.createElement("button", {
    type: "button",
    className: "nmpg-arw",
    title: "\uC774\uC804 \uD398\uC774\uC9C0 \uBB36\uC74C",
    onClick: function onClick() {
      return go(start - 1);
    }
  }, "\xAB") : null, nums.map(function (n) {
    return React.createElement("button", {
      key: n,
      type: "button",
      className: "nmpg-num" + (n === cur ? " is-on" : ""),
      onClick: function onClick() {
        return go(n);
      }
    }, n);
  }), end < count ? React.createElement("button", {
    type: "button",
    className: "nmpg-arw",
    title: "\uB2E4\uC74C \uD398\uC774\uC9C0 \uBB36\uC74C",
    onClick: function onClick() {
      return go(end + 1);
    }
  }, "\xBB") : null, React.createElement("input", {
    className: "nmpg-jump",
    inputMode: "numeric",
    value: jump,
    onChange: function onChange(e) {
      return setJump(e.target.value.replace(/\D/g, ""));
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") submit();
    },
    onBlur: function onBlur() {
      if (jump) submit();
    },
    "aria-label": "\uD398\uC774\uC9C0 \uC774\uB3D9"
  }), React.createElement("span", {
    className: "nmpg-total"
  }, "/ ", count));
}
window.NmPager = NmPager;
(function injectNmPagerCss() {
  if (document.getElementById("nmpg-css")) return;
  var s = document.createElement("style");
  s.id = "nmpg-css";
  s.textContent = "\n.nm-pager{ display:flex; align-items:center; justify-content:flex-end; gap:4px; font:500 13px Inter,\"Noto Sans KR\",sans-serif; }\n.nm-pager.is-top{ padding:0 4px 8px; justify-content:flex-start; }\n.nm-pager.is-bot{ padding:12px 4px 4px; justify-content:center; }\n.nmpg-num, .nmpg-arw{ appearance:none; border:0; background:transparent; cursor:pointer; min-width:26px; height:26px; padding:0 6px; border-radius:13px; color:var(--ink-3, #888); font:inherit; font-variant-numeric:tabular-nums; }\n.nmpg-num:hover, .nmpg-arw:hover{ color:var(--ink, #111); background:var(--bg-2, #f2f2f2); }\n.nmpg-num.is-on{ background:var(--accent, #111); color:#fff; font-weight:700; }\n.nmpg-jump{ width:44px; height:26px; margin-left:6px; border:1px solid var(--line, #ddd); border-radius:6px; background:var(--card, #fff); color:var(--ink, #111); text-align:center; font:inherit; }\n.nmpg-jump:focus{ outline:0; border-color:var(--ink, #111); }\n.nmpg-total{ color:var(--ink-3, #888); margin-left:2px; }\n.nm-pager.is-pick{ padding:0; gap:2px; flex:none; }\n.nm-pager.is-pick .nmpg-jump{ width:40px; }\n.nm-pager.is-pick + *{ margin-left:12px; margin-right:auto; }\n.pick-foot-cnt, .nmsp-foot > span, .dbp-foot > span{ white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }\n";
  document.head.appendChild(s);
})();
var NM_PAGE_SIZE = 200;
function useNmPage(list, resetKey) {
  var _React$useState59 = React.useState(1),
    _React$useState60 = _slicedToArray(_React$useState59, 2),
    page = _React$useState60[0],
    setPage = _React$useState60[1];
  var len = (list || []).length;
  var count = Math.max(1, Math.ceil(len / NM_PAGE_SIZE));
  var cur = Math.min(page, count);
  React.useEffect(function () {
    setPage(1);
  }, [resetKey]);
  var offset = (cur - 1) * NM_PAGE_SIZE;
  var paged = len > NM_PAGE_SIZE ? list.slice(offset, offset + NM_PAGE_SIZE) : list || [];
  return {
    page: cur,
    count: count,
    setPage: setPage,
    paged: paged,
    offset: offset
  };
}
window.useNmPage = useNmPage;
window.NM_PAGE_SIZE = NM_PAGE_SIZE;
(function nmConfirmEnter() {
  if (window.__nmConfirmEnter) return;
  window.__nmConfirmEnter = true;
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || e.repeat || e.isComposing || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
    var boxes = document.querySelectorAll(".modal-confirm");
    if (!boxes.length) return;
    var box = boxes[boxes.length - 1];
    var t = e.target;
    if (t && box.contains(t) && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    var btns = box.querySelectorAll(".modal-foot .btn-primary:not(:disabled)");
    var btn = btns[btns.length - 1];
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    btn.click();
  }, true);
})();
(function nmEscTop() {
  if (window.__nmEscTop) return;
  window.__nmEscTop = true;
  var ROOTS = ".modal-root, .pick-root, .ac-root, .mc-root, .nmdlg-root, .wm-root, .me-root, .nmsp-root, .psm-root, .dbp-root, .wg-pop-ov, .imx-root, .cc-pick-root, .mn-modal-root";
  var CLOSE = ".modal-close, .mc-x, .wm-x, .wg-pop-x, .dbp-x, .nmsp-x, .nm-lt-x, .imx-x, .ac-x, .pick-x, [aria-label='닫기']";
  function shown(el) {
    if (!el.getClientRects().length) return false;
    var cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden";
  }
  function zOf(el) {
    var z = 0;
    for (var e = el; e && e !== document.body; e = e.parentElement) {
      var v = parseInt(getComputedStyle(e).zIndex, 10);
      if (!isNaN(v)) z = Math.max(z, v);
    }
    return z;
  }
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    var list = Array.prototype.filter.call(document.querySelectorAll(ROOTS), shown);
    if (list.length < 2) return;
    var ord = list.map(function (el, i) {
      return {
        el: el,
        z: zOf(el),
        i: i
      };
    }).sort(function (x, y) {
      return y.z - x.z || y.i - x.i;
    });
    var top = ord[0].el;
    if (top.classList.contains("nmdlg-root")) return;
    var done = function done(f) {
      e.preventDefault();
      e.stopImmediatePropagation();
      f();
    };
    if (typeof top.__nmEsc === "function") return done(top.__nmEsc);
    var btn = Array.prototype.find.call(top.querySelectorAll(CLOSE), function (b) {
      return shown(b) && !b.disabled && b.closest(ROOTS) === top;
    });
    if (btn) return done(function () {
      btn.click();
    });
    for (var k = 1; k < ord.length; k++) {
      if (typeof ord[k].el.__nmEsc === "function") return done(ord[k].el.__nmEsc);
    }
  }, true);
})();
(function nmDblSearch() {
  if (window.__nmDblSearch) return;
  window.__nmDblSearch = true;
  var SEL = ".srch-btn, .el-codesearch, .mc-sbox-mag, .cc-lookup-btn";
  document.addEventListener("dblclick", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "INPUT" || t.readOnly || t.disabled) return;
    if (/^(checkbox|radio|button|submit|file|color|range)$/i.test(t.type || "")) return;
    if (String(t.value || "").trim()) return;
    var pk = Object.keys(t).find(function (k) {
      return k.indexOf("__reactProps$") === 0;
    });
    if (pk && t[pk] && t[pk].onDoubleClick) return;
    for (var el = t.parentElement, d = 0; el && d < 3; el = el.parentElement, d++) {
      if (el.querySelectorAll("input").length > 1) return;
      var b = el.querySelector(SEL);
      if (b) {
        if (!b.disabled) b.click();
        return;
      }
    }
  });
})();
(function nmDialogs() {
  if (window.nmAsk) return;
  var css = ".nmdlg-root{position:fixed;inset:0;z-index:2000;background:rgba(20,20,20,.34);display:flex;align-items:center;justify-content:center;padding:20px;animation:nmdlgIn .12s ease-out}" + ".nmdlg{width:min(440px,100%);background:var(--card,#fff);color:var(--ink,#111);border-radius:16px;box-shadow:0 30px 80px -20px rgba(0,0,0,.45);overflow:hidden;font-family:Inter,'Noto Sans KR',sans-serif}" + ".nmdlg-b{padding:22px 24px 18px}.nmdlg-t{margin:0 0 8px;font-size:16px;font-weight:700;letter-spacing:-.01em}.nmdlg-m{margin:0;font-size:13.5px;line-height:1.6;color:var(--ink-2,#555);white-space:pre-line;word-break:keep-all}" + ".nmdlg-f{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;background:var(--bg-2,#f6f6f4);border-top:1px solid var(--line,#e7e5e0)}" + ".nmdlg-f button{appearance:none;cursor:pointer;height:38px;min-width:72px;padding:0 16px;border-radius:10px;font:600 13px Inter,'Noto Sans KR',sans-serif}" + ".nmdlg-no{border:1px solid var(--line,#ddd);background:var(--card,#fff);color:var(--ink,#111)}.nmdlg-no:hover{border-color:var(--ink-3,#999)}" + ".nmdlg-ok{border:0;background:var(--accent,#111);color:#fff}.nmdlg-ok.is-danger{background:#c43c3c}.nmdlg-ok:hover{filter:brightness(1.08)}" + ".nmdlg-in{display:block;width:100%;box-sizing:border-box;margin-top:12px;height:40px;border:1px solid var(--line,#ddd);border-radius:10px;padding:0 12px;font:500 14px Inter,'Noto Sans KR',sans-serif;background:var(--card,#fff);color:var(--ink,#111)}.nmdlg-in:focus{outline:0;border-color:var(--ink,#111)}" + "@keyframes nmdlgIn{from{opacity:0}to{opacity:1}}";
  var ensureCss = function ensureCss() {
    if (document.getElementById("nmdlg-css")) return;
    var s = document.createElement("style");
    s.id = "nmdlg-css";
    s.textContent = css;
    document.head.appendChild(s);
  };
  var open = function open(o, two) {
    return new Promise(function (resolve) {
      ensureCss();
      var root = document.createElement("div");
      root.className = "nmdlg-root";
      var box = document.createElement("div");
      box.className = "nmdlg";
      box.setAttribute("role", "alertdialog");
      box.setAttribute("aria-modal", "true");
      var b = document.createElement("div");
      b.className = "nmdlg-b";
      var t = document.createElement("h3");
      t.className = "nmdlg-t";
      t.textContent = o.title || (two ? "확인" : "알림");
      var m = document.createElement("p");
      m.className = "nmdlg-m";
      m.textContent = o.message || "";
      b.appendChild(t);
      b.appendChild(m);
      var inp = null;
      if (o.input) {
        inp = document.createElement("input");
        inp.className = "nmdlg-in";
        inp.value = o.value == null ? "" : String(o.value);
        inp.placeholder = o.placeholder || "";
        b.appendChild(inp);
      }
      var f = document.createElement("div");
      f.className = "nmdlg-f";
      var no = null;
      if (two) {
        no = document.createElement("button");
        no.type = "button";
        no.className = "nmdlg-no";
        no.textContent = o.cancelLabel || "취소";
        f.appendChild(no);
      }
      var ok = document.createElement("button");
      ok.type = "button";
      ok.className = "nmdlg-ok" + (o.danger ? " is-danger" : "");
      ok.textContent = o.confirmLabel || "확인";
      f.appendChild(ok);
      box.appendChild(b);
      box.appendChild(f);
      root.appendChild(box);
      document.body.appendChild(root);
      var prev = document.activeElement;
      var done = function done(v) {
        window.removeEventListener("keydown", key, true);
        root.remove();
        try {
          prev && prev.focus && prev.focus();
        } catch (e) {}
        resolve(inp ? v ? inp.value : null : v);
      };
      var key = function key(e) {
        if (!document.body.contains(root)) return;
        var all = document.querySelectorAll(".nmdlg-root");
        if (all[all.length - 1] !== root) return;
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopImmediatePropagation();
          done(false);
        } else if (e.key === "Enter" && !e.isComposing) {
          e.preventDefault();
          e.stopImmediatePropagation();
          done(true);
        }
      };
      window.addEventListener("keydown", key, true);
      ok.onclick = function () {
        done(true);
      };
      if (no) no.onclick = function () {
        done(false);
      };
      root.addEventListener("mousedown", function (e) {
        if (e.target === root) done(false);
      });
      setTimeout(function () {
        if (inp) {
          inp.focus();
          inp.select();
        } else ok.focus();
      }, 0);
    });
  };
  window.nmAsk = function (o) {
    return open(typeof o === "string" ? {
      message: o
    } : o || {}, true);
  };
  window.nmPrompt = function (o) {
    return open(Object.assign({
      input: true
    }, typeof o === "string" ? {
      message: o
    } : o || {}), true);
  };
  window.nmAlert = function (msg, o) {
    return open(Object.assign({
      message: msg
    }, o || {}), false).then(function () {});
  };
})();