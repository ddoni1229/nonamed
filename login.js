"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["fmt"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef,
  useMemo = _React.useMemo;
var NM_CHO = "r R s e E f a q Q t T d w W c z x v g".split(" ");
var NM_JUNG = "k o i O j p u P h hk ho hl y n nj np nl b m ml l".split(" ");
var NM_JONG = [""].concat(_toConsumableArray("r R rt s sw sg e f fr fa fq ft fx fv fg a q qt t T d w c z x v g".split(" ")));
var NM_JAMO = "ㄱㄲㄳㄴㄵㄶㄷㄸㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅃㅄㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
var NM_JAMO_KEY = "r R rt s sw sg e E f fr fa fq ft fx fv fg a q Q qt t T d w W c z x v g k o i O j p u P h hk ho hl y n nj np nl b m ml l".split(" ");
var nmHasHan = function nmHasHan(s) {
  return /[\u3131-\u318E\uAC00-\uD7A3]/.test(s || "");
};
function nmHanToEng(str) {
  var out = "";
  var _iterator = _createForOfIteratorHelper(String(str || "")),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var ch = _step.value;
      var c = ch.charCodeAt(0);
      if (c >= 0xAC00 && c <= 0xD7A3) {
        var i = c - 0xAC00;
        out += NM_CHO[Math.floor(i / 588)] + NM_JUNG[Math.floor(i % 588 / 28)] + NM_JONG[i % 28];
      } else {
        var j = NM_JAMO.indexOf(ch);
        out += j >= 0 ? NM_JAMO_KEY[j] : ch;
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return out;
}
var NM_HAN_HINT = "한글 자판으로 입력돼도 영문 키 기준으로 처리됩니다.";
var TWEAK_DEFAULTS = {
  "palette": ["#D97757", "#1F1A14", "#FBF8F2"],
  "layout": "circle",
  "showOrbit": true,
  "size": 560,
  "tagline": "오늘의 매출을 가장 단순하게."
};
function Orbit(_ref) {
  var size = _ref.size,
    accent = _ref.accent;
  var VB = size + 420;
  var c = VB / 2;
  var r0 = size / 2;
  var layers = [{
    off: 6,
    sq: .965,
    rot: -7,
    w: 1.4,
    op: .55
  }, {
    off: 14,
    sq: .985,
    rot: 12,
    w: 1.1,
    op: .42
  }, {
    off: 22,
    sq: .952,
    rot: -22,
    w: 1.0,
    op: .34
  }, {
    off: 32,
    sq: .974,
    rot: 31,
    w: 0.9,
    op: .27
  }, {
    off: 44,
    sq: .940,
    rot: -5,
    w: 0.9,
    op: .22
  }, {
    off: 58,
    sq: .962,
    rot: 44,
    w: 0.9,
    op: .18
  }, {
    off: 72,
    sq: .928,
    rot: -38,
    w: 0.8,
    op: .15
  }, {
    off: 88,
    sq: .956,
    rot: 18,
    w: 0.8,
    op: .12
  }, {
    off: 106,
    sq: .940,
    rot: -55,
    w: 0.8,
    op: .10
  }, {
    off: 126,
    sq: .918,
    rot: 62,
    w: 0.7,
    op: .085
  }, {
    off: 148,
    sq: .946,
    rot: -14,
    w: 0.7,
    op: .07
  }, {
    off: 172,
    sq: .910,
    rot: 35,
    w: 0.7,
    op: .055
  }, {
    off: 198,
    sq: .934,
    rot: -48,
    w: 0.7,
    op: .04
  }];
  var feathers = [{
    off: 26,
    sq: .948,
    rot: 24,
    dash: "1 7",
    w: .9,
    op: .34
  }, {
    off: 38,
    sq: .972,
    rot: -16,
    dash: "1 11",
    w: .8,
    op: .28
  }, {
    off: 52,
    sq: .930,
    rot: 41,
    dash: "1 14",
    w: .7,
    op: .22
  }, {
    off: 68,
    sq: .958,
    rot: -29,
    dash: "1 18",
    w: .7,
    op: .18
  }, {
    off: 84,
    sq: .922,
    rot: 53,
    dash: "1 22",
    w: .7,
    op: .14
  }, {
    off: 100,
    sq: .946,
    rot: -42,
    dash: "1 26",
    w: .6,
    op: .11
  }, {
    off: 120,
    sq: .910,
    rot: 19,
    dash: "1 30",
    w: .6,
    op: .085
  }, {
    off: 142,
    sq: .938,
    rot: -58,
    dash: "1 34",
    w: .6,
    op: .065
  }];
  var ellipse = function ellipse(key, off, sq, rot, props) {
    var rx = r0 + off;
    var ry = (r0 + off) * sq;
    return React.createElement("ellipse", _extends({
      key: key,
      cx: c,
      cy: c,
      rx: rx,
      ry: ry,
      transform: "rotate(".concat(rot, " ").concat(c, " ").concat(c, ")"),
      fill: "none",
      stroke: "var(--ink)"
    }, props));
  };
  return React.createElement("svg", {
    className: "orbit",
    width: VB,
    height: VB,
    viewBox: "0 0 ".concat(VB, " ").concat(VB),
    "aria-hidden": "true"
  }, React.createElement("defs", null, React.createElement("radialGradient", {
    id: "og-core",
    cx: "50%",
    cy: "50%",
    r: "50%"
  }, React.createElement("stop", {
    offset: "55%",
    stopColor: "rgba(31,26,20,0)"
  }), React.createElement("stop", {
    offset: "100%",
    stopColor: "rgba(31,26,20,.05)"
  })), React.createElement("radialGradient", {
    id: "og-warm",
    cx: "50%",
    cy: "50%",
    r: "50%"
  }, React.createElement("stop", {
    offset: "0%",
    stopColor: accent,
    stopOpacity: "0"
  }), React.createElement("stop", {
    offset: "55%",
    stopColor: accent,
    stopOpacity: ".03"
  }), React.createElement("stop", {
    offset: "80%",
    stopColor: accent,
    stopOpacity: ".08"
  }), React.createElement("stop", {
    offset: "100%",
    stopColor: accent,
    stopOpacity: "0"
  })), React.createElement("filter", {
    id: "og-blur",
    x: "-20%",
    y: "-20%",
    width: "140%",
    height: "140%"
  }, React.createElement("feGaussianBlur", {
    stdDeviation: "6"
  })), React.createElement("filter", {
    id: "og-blur-strong",
    x: "-30%",
    y: "-30%",
    width: "160%",
    height: "160%"
  }, React.createElement("feGaussianBlur", {
    stdDeviation: "16"
  }))), React.createElement("circle", {
    cx: c,
    cy: c,
    r: r0 + 200,
    fill: "url(#og-warm)"
  }), React.createElement("ellipse", {
    cx: c,
    cy: c,
    rx: r0 + 18,
    ry: (r0 + 18) * .96,
    transform: "rotate(8 ".concat(c, " ").concat(c, ")"),
    fill: "none",
    stroke: "rgba(31,26,20,.10)",
    strokeWidth: "42",
    filter: "url(#og-blur-strong)",
    opacity: ".55"
  }), React.createElement("g", {
    className: "orbit-solid"
  }, layers.map(function (L, i) {
    return ellipse("s" + i, L.off, L.sq, L.rot, {
      strokeWidth: L.w,
      opacity: L.op,
      filter: L.blur ? "url(#og-blur)" : undefined
    });
  })), React.createElement("g", {
    className: "orbit-feather-a"
  }, feathers.filter(function (_, i) {
    return i % 2 === 0;
  }).map(function (F, i) {
    return ellipse("fa" + i, F.off, F.sq, F.rot, {
      strokeWidth: F.w,
      strokeDasharray: F.dash,
      strokeLinecap: "round",
      opacity: F.op
    });
  })), React.createElement("g", {
    className: "orbit-feather-b"
  }, feathers.filter(function (_, i) {
    return i % 2 === 1;
  }).map(function (F, i) {
    return ellipse("fb" + i, F.off, F.sq, F.rot, {
      strokeWidth: F.w,
      strokeDasharray: F.dash,
      strokeLinecap: "round",
      opacity: F.op
    });
  })), React.createElement("g", {
    className: "orbit-accent"
  }, React.createElement("ellipse", {
    cx: c,
    cy: c,
    rx: r0 + 40,
    ry: (r0 + 40) * .94,
    transform: "rotate(-12 ".concat(c, " ").concat(c, ")"),
    fill: "none",
    stroke: accent,
    strokeWidth: ".9",
    strokeDasharray: "2 22",
    opacity: ".55"
  }), React.createElement("ellipse", {
    cx: c,
    cy: c,
    rx: r0 + 110,
    ry: (r0 + 110) * .92,
    transform: "rotate(28 ".concat(c, " ").concat(c, ")"),
    fill: "none",
    stroke: accent,
    strokeWidth: ".8",
    strokeDasharray: "1 32",
    opacity: ".42"
  }), React.createElement("ellipse", {
    cx: c,
    cy: c,
    rx: r0 + 170,
    ry: (r0 + 170) * .9,
    transform: "rotate(-46 ".concat(c, " ").concat(c, ")"),
    fill: "none",
    stroke: accent,
    strokeWidth: ".7",
    strokeDasharray: "1 40",
    opacity: ".3"
  })), React.createElement("circle", {
    cx: c,
    cy: c,
    r: r0 - 8,
    fill: "url(#og-core)"
  }));
}
function Stat(_ref2) {
  var k = _ref2.k,
    v = _ref2.v,
    sub = _ref2.sub;
  return React.createElement("div", {
    className: "stat"
  }, React.createElement("div", {
    className: "stat-k"
  }, k), React.createElement("div", {
    className: "stat-v"
  }, v), sub ? React.createElement("div", {
    className: "stat-sub"
  }, sub) : null);
}
var LG_USERS = "nonamed.users.v1",
  LG_SESSION = "nonamed.session.v1",
  LG_FAIL = "nonamed.loginFail.v1",
  LG_SAVED_ID = "nonamed.savedId.v1";
var LG_SAVED_CO = "nonamed.savedCo.v1",
  LG_ATTEND = "nonamed.attendance.v1";
var LG_HELP = [{
  key: "short",
  label: "바로가기 만들기",
  sub: "바탕화면·홈 화면에서 바로 여세요.",
  icon: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"
}, {
  key: "call",
  label: "전화 상담 요청",
  sub: "남겨 주신 번호로 상담원이 전화드립니다.",
  icon: "M6.5 3.5l3 .8.8 3.7-1.8 1c.7 2.2 2.4 3.9 4.6 4.6l1-1.8 3.7.8.8 3c-7.2 1-13.1-4.9-12.1-12.1z"
}];
function HelpModal(_ref3) {
  var kind = _ref3.kind,
    onClose = _ref3.onClose,
    email = _ref3.email;
  var h = LG_HELP.find(function (x) {
    return x.key === kind;
  }) || LG_HELP[0];
  var me = function () {
    try {
      return JSON.parse(localStorage.getItem(LG_SESSION)) || {};
    } catch (x) {
      return {};
    }
  }();
  var meName = [me.ceo, me.company].filter(Boolean).join(" / ");
  var mePhone = me.phone ? sgPhone(me.phone) : "";
  var _useState = useState({
      name: meName,
      contact: kind === "mail" || kind === "issue" ? email || me.email || "" : mePhone,
      body: ""
    }),
    _useState2 = _slicedToArray(_useState, 2),
    f = _useState2[0],
    setF = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    err = _useState4[0],
    setErr = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    done = _useState6[0],
    setDone = _useState6[1];
  var set = function set(k) {
    return function (e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, e.target.value));
      });
    };
  };
  var send = function send(e) {
    e && e.preventDefault();
    setErr("");
    if (!f.name.trim()) return setErr("이름(또는 회사명)을 입력해 주세요.");
    if (!f.contact.trim()) return setErr(kind === "mail" ? "답변받을 이메일을 입력해 주세요." : "연락받을 번호를 입력해 주세요.");
    if (kind !== "call" && !f.body.trim()) return setErr("내용을 입력해 주세요.");
    try {
      var k = "nonamed.support.v1";
      var list = JSON.parse(localStorage.getItem(k)) || [];
      list.push(_objectSpread(_objectSpread({
        kind: kind
      }, f), {}, {
        at: new Date().toISOString()
      }));
      localStorage.setItem(k, JSON.stringify(list));
    } catch (x) {}
    setDone(true);
  };
  if (kind === "short") return React.createElement(LgModal, {
    title: "\uBC14\uB85C\uAC00\uAE30 \uB9CC\uB4E4\uAE30",
    sub: "nonamed\uB97C \uD504\uB85C\uADF8\uB7A8\uCC98\uB7FC \uBC14\uB85C \uC5F4 \uC218 \uC788\uC5B4\uC694.",
    onClose: onClose,
    foot: React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: onClose
    }, "\uD655\uC778")
  }, React.createElement("ol", {
    className: "lg-steps-list"
  }, React.createElement("li", null, React.createElement("b", null, "\uD06C\uB86C\xB7\uC5E3\uC9C0 (PC)"), " \uC8FC\uC18C\uCC3D \uC624\uB978\uCABD ", React.createElement("b", null, "\u22EE \uBA54\uB274 \u203A \uC800\uC7A5 \uBC0F \uACF5\uC720 \u203A \uBC14\uB85C\uAC00\uAE30 \uB9CC\uB4E4\uAE30"), " \u2192 \u300C\uCC3D\uC73C\uB85C \uC5F4\uAE30\u300D \uCCB4\uD06C"), React.createElement("li", null, React.createElement("b", null, "\uC990\uACA8\uCC3E\uAE30"), " ", React.createElement("kbd", null, "Ctrl"), " + ", React.createElement("kbd", null, "D")), React.createElement("li", null, React.createElement("b", null, "\uD734\uB300\uD3F0"), " \uBE0C\uB77C\uC6B0\uC800 \uBA54\uB274 \u203A ", React.createElement("b", null, "\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00"))));
  return React.createElement(LgModal, {
    title: h.label,
    sub: done ? "접수되었습니다." : h.sub,
    onClose: onClose,
    foot: done ? React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: onClose
    }, "\uD655\uC778") : React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "lg-btn",
      onClick: onClose
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: send
    }, kind === "call" ? "상담 요청" : kind === "remote" ? "원격 지원 요청" : "보내기"))
  }, done ? React.createElement("div", {
    className: "lg-msg is-info"
  }, kind === "remote" ? "상담원이 연락드려 접속 방법을 안내해 드립니다." : kind === "mail" ? "입력하신 이메일로 답변을 보내 드립니다." : "확인 후 연락드리겠습니다.") : React.createElement("form", {
    className: "lg-form",
    onSubmit: send
  }, React.createElement(LgField, {
    label: "\uC774\uB984 / \uD68C\uC0AC\uBA85"
  }, React.createElement("input", {
    className: "lg-inp",
    autoFocus: true,
    value: f.name,
    onChange: set("name")
  })), React.createElement(LgField, {
    label: kind === "mail" ? "답변받을 이메일" : "연락받을 번호"
  }, React.createElement("input", {
    className: "lg-inp is-mono",
    value: f.contact,
    onChange: set("contact"),
    inputMode: kind === "mail" ? "email" : "tel",
    type: kind === "mail" ? "email" : "tel"
  })), React.createElement(LgField, {
    label: kind === "call" ? "상담 내용 (선택)" : "내용"
  }, React.createElement("textarea", {
    className: "lg-inp lg-ta",
    rows: 4,
    value: f.body,
    onChange: set("body")
  })), React.createElement("button", {
    type: "submit",
    hidden: true
  })), err ? React.createElement("div", {
    className: "lg-msg is-err"
  }, err) : null);
}
var LG_MAX_FAIL = 5,
  LG_LOCK_MIN = 10;
var lgDigits = function lgDigits(v) {
  return String(v || "").replace(/\D/g, "");
};
function lgUsers() {
  try {
    return JSON.parse(localStorage.getItem(LG_USERS)) || [];
  } catch (e) {
    return [];
  }
}
function lgSaveUsers(list) {
  try {
    localStorage.setItem(LG_USERS, JSON.stringify(list));
  } catch (e) {}
}
function lgFails() {
  try {
    return JSON.parse(localStorage.getItem(LG_FAIL)) || {};
  } catch (e) {
    return {};
  }
}
function lgSetFails(m) {
  try {
    localStorage.setItem(LG_FAIL, JSON.stringify(m));
  } catch (e) {}
}
function lgMask(id) {
  var s = String(id);
  if (s.length <= 2) return s[0] + "*";
  if (s.length <= 4) return s.slice(0, 2) + "*".repeat(s.length - 2);
  return s.slice(0, 3) + "*".repeat(s.length - 5) + s.slice(-2);
}
function LgModal(_ref4) {
  var title = _ref4.title,
    sub = _ref4.sub,
    onClose = _ref4.onClose,
    children = _ref4.children,
    foot = _ref4.foot;
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [onClose]);
  return React.createElement("div", {
    className: "lg-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "lg-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "lg-modal"
  }, React.createElement("header", {
    className: "lg-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "lg-title"
  }, title), sub ? React.createElement("div", {
    className: "lg-sub"
  }, sub) : null), React.createElement("button", {
    type: "button",
    className: "lg-x",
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
  })))), React.createElement("div", {
    className: "lg-body"
  }, children), foot ? React.createElement("footer", {
    className: "lg-foot"
  }, foot) : null));
}
function LgField(_ref5) {
  var label = _ref5.label,
    children = _ref5.children;
  return React.createElement("label", {
    className: "lg-fld"
  }, React.createElement("span", {
    className: "lg-fld-k"
  }, label), children);
}
var LG_SOCIAL = [{
  key: "kakao",
  label: "카카오",
  mark: "K",
  bg: "#FEE500",
  fg: "#191600"
}, {
  key: "naver",
  label: "네이버",
  mark: "N",
  bg: "#03C75A",
  fg: "#fff"
}, {
  key: "google",
  label: "구글",
  mark: "G",
  bg: "#fff",
  fg: "#1F1A14",
  line: true
}];
function SocialRow(_ref6) {
  var onPick = _ref6.onPick,
    _ref6$label = _ref6.label,
    label = _ref6$label === void 0 ? "간편 로그인" : _ref6$label;
  return React.createElement("div", {
    className: "lg-social"
  }, React.createElement("div", {
    className: "lg-social-k"
  }, React.createElement("span", null), label, React.createElement("span", null)), React.createElement("div", {
    className: "lg-social-row"
  }, LG_SOCIAL.map(function (s) {
    return React.createElement("button", {
      key: s.key,
      type: "button",
      className: "lg-soc ".concat(s.line ? "is-line" : ""),
      style: {
        background: s.bg,
        color: s.fg
      },
      onClick: function onClick() {
        return onPick(s);
      },
      title: "".concat(s.label, "\uB85C \uACC4\uC18D\uD558\uAE30"),
      "aria-label": "".concat(s.label, "\uB85C \uACC4\uC18D\uD558\uAE30")
    }, s.mark);
  })));
}
function SocialModal(_ref7) {
  var provider = _ref7.provider,
    keep = _ref7.keep,
    onClose = _ref7.onClose;
  var _useState7 = useState(""),
    _useState8 = _slicedToArray(_useState7, 2),
    name = _useState8[0],
    setName = _useState8[1];
  var _useState9 = useState(""),
    _useState0 = _slicedToArray(_useState9, 2),
    email = _useState0[0],
    setEmail = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    agree = _useState10[0],
    setAgree = _useState10[1];
  var _useState11 = useState(""),
    _useState12 = _slicedToArray(_useState11, 2),
    err = _useState12[0],
    setErr = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    busy = _useState14[0],
    setBusy = _useState14[1];
  var go = function go(e) {
    e && e.preventDefault();
    setErr("");
    if (!name.trim()) return setErr("이름을 입력해 주세요.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("이메일 형식을 확인해 주세요.");
    if (!agree) return setErr("서비스 이용약관에 동의해 주세요.");
    setBusy(true);
    var users = lgUsers();
    var em = email.trim().toLowerCase();
    var u = users.find(function (x) {
      return x.provider === provider.key && String(x.email || "").toLowerCase() === em;
    });
    if (!u) {
      u = {
        id: provider.key + "_" + em.split("@")[0],
        provider: provider.key,
        ceo: name.trim(),
        email: em,
        company: "",
        biz: "",
        phone: "",
        at: new Date().toISOString()
      };
      lgSaveUsers([].concat(_toConsumableArray(users), [u]));
    }
    try {
      localStorage.setItem(LG_SESSION, JSON.stringify({
        id: u.id,
        provider: provider.key,
        company: u.company || "",
        ceo: u.ceo,
        at: Date.now(),
        keep: keep,
        exp: keep ? Date.now() + 30 * 864e5 : null,
        needsProfile: !u.company
      }));
      if (!keep) sessionStorage.setItem("nonamed.sessionAlive.v1", "1");
    } catch (e) {}
    setTimeout(function () {
      window.location.href = "dashboard.html";
    }, 500);
  };
  return React.createElement(LgModal, {
    title: "".concat(provider.label, "\uB85C \uACC4\uC18D\uD558\uAE30"),
    sub: "\uCC98\uC74C\uC774\uBA74 \uC790\uB3D9\uC73C\uB85C \uAC00\uC785\uB429\uB2C8\uB2E4. \uD68C\uC0AC \uC815\uBCF4\uB294 \uB85C\uADF8\uC778 \uD6C4 \uC785\uB825\uD560 \uC218 \uC788\uC5B4\uC694.",
    onClose: onClose,
    foot: React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "lg-btn",
      onClick: onClose
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: go,
      disabled: busy
    }, busy ? "연결 중…" : "동의하고 계속"))
  }, React.createElement("div", {
    className: "lg-soc-badge"
  }, React.createElement("span", {
    className: "lg-soc is-sm ".concat(provider.line ? "is-line" : ""),
    style: {
      background: provider.bg,
      color: provider.fg
    }
  }, provider.mark), React.createElement("span", null, provider.label, " \uACC4\uC815 \uC815\uBCF4 ", React.createElement("em", null, "(\uBAA9\uC5C5 \u2014 \uC2E4\uC81C \uC5F0\uB3D9 \uC2DC \uC790\uB3D9\uC73C\uB85C \uCC44\uC6CC\uC9D1\uB2C8\uB2E4)"))), React.createElement("form", {
    className: "lg-form",
    onSubmit: go
  }, React.createElement(LgField, {
    label: "\uC774\uB984"
  }, React.createElement("input", {
    className: "lg-inp",
    autoFocus: true,
    value: name,
    onChange: function onChange(e) {
      return setName(e.target.value);
    }
  })), React.createElement(LgField, {
    label: "\uC774\uBA54\uC77C"
  }, React.createElement("input", {
    className: "lg-inp",
    type: "email",
    value: email,
    onChange: function onChange(e) {
      return setEmail(e.target.value);
    }
  })), React.createElement("button", {
    type: "button",
    className: "check ".concat(agree ? "on" : ""),
    onClick: function onClick() {
      return setAgree(function (a) {
        return !a;
      });
    },
    "aria-pressed": agree,
    style: {
      alignSelf: "flex-start"
    }
  }, React.createElement("span", {
    className: "check-box"
  }, agree ? React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 10 10"
  }, React.createElement("path", {
    d: "M2 5.2l2 2L8 3",
    stroke: "currentColor",
    strokeWidth: "1.6",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })) : null), React.createElement("span", null, "\uC11C\uBE44\uC2A4 \uC774\uC6A9\uC57D\uAD00\xB7\uAC1C\uC778\uC815\uBCF4 \uCC98\uB9AC\uBC29\uCE68 \uB3D9\uC758 (\uD544\uC218)")), React.createElement("button", {
    type: "submit",
    hidden: true
  })), err ? React.createElement("div", {
    className: "lg-msg is-err"
  }, err) : null);
}
function FindIdModal(_ref8) {
  var onClose = _ref8.onClose,
    onUseId = _ref8.onUseId;
  var _useState15 = useState(""),
    _useState16 = _slicedToArray(_useState15, 2),
    biz = _useState16[0],
    setBiz = _useState16[1];
  var _useState17 = useState(""),
    _useState18 = _slicedToArray(_useState17, 2),
    email = _useState18[0],
    setEmail = _useState18[1];
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    res = _useState20[0],
    setRes = _useState20[1];
  var _useState21 = useState(""),
    _useState22 = _slicedToArray(_useState21, 2),
    err = _useState22[0],
    setErr = _useState22[1];
  var fmtBiz = function fmtBiz(v) {
    var d = lgDigits(v).slice(0, 10);
    return d.length > 5 ? d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d;
  };
  var find = function find(e) {
    e && e.preventDefault();
    setErr("");
    if (lgDigits(biz).length !== 10) return setErr("사업자등록번호 10자리를 입력해 주세요.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("이메일 형식을 확인해 주세요.");
    var hit = lgUsers().filter(function (u) {
      return lgDigits(u.biz) === lgDigits(biz) && String(u.email || "").toLowerCase() === email.trim().toLowerCase();
    });
    setRes(hit);
  };
  return React.createElement(LgModal, {
    title: "\uC544\uC774\uB514 \uCC3E\uAE30",
    sub: "\uAC00\uC785 \uC2DC \uB4F1\uB85D\uD55C \uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638\uC640 \uC774\uBA54\uC77C\uC744 \uC785\uB825\uD558\uC138\uC694.",
    onClose: onClose,
    foot: res && res.length ? React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "lg-btn",
      onClick: onClose
    }, "\uB2EB\uAE30"), React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: function onClick() {
        return onUseId(res[0].id);
      }
    }, "\uC774 \uC544\uC774\uB514\uB85C \uB85C\uADF8\uC778")) : React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "lg-btn",
      onClick: onClose
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: find
    }, "\uCC3E\uAE30"))
  }, React.createElement("form", {
    onSubmit: find,
    className: "lg-form"
  }, React.createElement(LgField, {
    label: "\uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638"
  }, React.createElement("input", {
    className: "lg-inp is-mono",
    autoFocus: true,
    value: biz,
    onChange: function onChange(e) {
      setBiz(fmtBiz(e.target.value));
      setRes(null);
    },
    inputMode: "numeric"
  })), React.createElement(LgField, {
    label: "\uC774\uBA54\uC77C"
  }, React.createElement("input", {
    className: "lg-inp",
    value: email,
    onChange: function onChange(e) {
      setEmail(e.target.value);
      setRes(null);
    },
    type: "email"
  })), React.createElement("button", {
    type: "submit",
    hidden: true
  })), err ? React.createElement("div", {
    className: "lg-msg is-err"
  }, err) : null, res ? res.length ? React.createElement("div", {
    className: "lg-result"
  }, React.createElement("div", {
    className: "lg-result-k"
  }, "\uAC00\uC785\uB41C \uC544\uC774\uB514"), res.map(function (u) {
    return React.createElement("div", {
      key: u.id,
      className: "lg-result-row"
    }, React.createElement("b", {
      className: "is-mono"
    }, lgMask(u.id)), React.createElement("span", null, u.company, u.at ? " · " + String(u.at).slice(0, 10) + " 가입" : ""));
  })) : React.createElement("div", {
    className: "lg-msg is-err"
  }, "\uC77C\uCE58\uD558\uB294 \uACC4\uC815\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC785\uB825\uD55C \uC815\uBCF4\uB97C \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.") : null);
}
function ResetPwModal(_ref9) {
  var initialId = _ref9.initialId,
    onClose = _ref9.onClose;
  var _useState23 = useState(/@/.test(initialId || "") ? initialId : ""),
    _useState24 = _slicedToArray(_useState23, 2),
    email = _useState24[0],
    setEmail = _useState24[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    sent = _useState26[0],
    setSent = _useState26[1];
  var _useState27 = useState(false),
    _useState28 = _slicedToArray(_useState27, 2),
    busy = _useState28[0],
    setBusy = _useState28[1];
  var _useState29 = useState(""),
    _useState30 = _slicedToArray(_useState29, 2),
    err = _useState30[0],
    setErr = _useState30[1];
  var send = function () {
    var _ref0 = _asyncToGenerator(_regenerator().m(function _callee(e) {
      var _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            e && e.preventDefault();
            setErr("");
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
              _context.n = 1;
              break;
            }
            return _context.a(2, setErr("가입한 이메일을 입력해 주세요."));
          case 1:
            if (!(!window.nmAuth || !window.nmAuth.on)) {
              _context.n = 2;
              break;
            }
            return _context.a(2, setErr("서버 설정이 없어 재설정 메일을 보낼 수 없습니다."));
          case 2:
            setBusy(true);
            _context.p = 3;
            _context.n = 4;
            return window.nmAuth.resetPw(email);
          case 4:
            setSent(true);
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
            setErr(window.nmAuth.errMsg(_t));
          case 6:
            _context.p = 6;
            setBusy(false);
            return _context.f(6);
          case 7:
            return _context.a(2);
        }
      }, _callee, null, [[3, 5, 6, 7]]);
    }));
    return function send(_x) {
      return _ref0.apply(this, arguments);
    };
  }();
  return React.createElement(LgModal, {
    title: "\uBE44\uBC00\uBC88\uD638 \uC7AC\uC124\uC815",
    sub: sent ? "메일함을 확인해 주세요." : "가입한 이메일로 재설정 링크를 보내 드립니다.",
    onClose: onClose,
    foot: sent ? React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: onClose
    }, "\uD655\uC778") : React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "lg-btn",
      onClick: onClose
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: send,
      disabled: busy
    }, busy ? "보내는 중…" : "재설정 메일 받기"))
  }, sent ? React.createElement("div", {
    className: "lg-msg is-info"
  }, React.createElement("b", null, email.trim()), " \uB85C \uBA54\uC77C\uC744 \uBCF4\uB0C8\uC2B5\uB2C8\uB2E4. \uBA54\uC77C\uC758 \uB9C1\uD06C\uB97C \uB204\uB974\uBA74 \uC774 \uD654\uBA74\uC5D0\uC11C \uC0C8 \uBE44\uBC00\uBC88\uD638\uB97C \uC815\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBA54\uC77C\uC774 \uC548 \uBCF4\uC774\uBA74 \uC2A4\uD338\uD568\uB3C4 \uD655\uC778\uD574 \uC8FC\uC138\uC694.") : React.createElement("form", {
    className: "lg-form",
    onSubmit: send
  }, React.createElement(LgField, {
    label: "\uC774\uBA54\uC77C"
  }, React.createElement("input", {
    className: "lg-inp",
    type: "email",
    autoFocus: true,
    value: email,
    onChange: function onChange(e) {
      return setEmail(e.target.value);
    },
    autoComplete: "email"
  })), React.createElement("button", {
    type: "submit",
    hidden: true
  })), err ? React.createElement("div", {
    className: "lg-msg is-err"
  }, err) : null);
}
function NewPwModal(_ref1) {
  var onClose = _ref1.onClose,
    onDone = _ref1.onDone;
  var _useState31 = useState(""),
    _useState32 = _slicedToArray(_useState31, 2),
    pw1 = _useState32[0],
    setPw1 = _useState32[1];
  var _useState33 = useState(""),
    _useState34 = _slicedToArray(_useState33, 2),
    pw2 = _useState34[0],
    setPw2 = _useState34[1];
  var _useState35 = useState(""),
    _useState36 = _slicedToArray(_useState35, 2),
    err = _useState36[0],
    setErr = _useState36[1];
  var _useState37 = useState(false),
    _useState38 = _slicedToArray(_useState37, 2),
    busy = _useState38[0],
    setBusy = _useState38[1];
  var save = function () {
    var _ref10 = _asyncToGenerator(_regenerator().m(function _callee2(e) {
      var p1, p2, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            e && e.preventDefault();
            setErr("");
            p1 = nmHanToEng(pw1), p2 = nmHanToEng(pw2);
            if (!(p1.length < 8 || !/[A-Za-z]/.test(p1) || !/\d/.test(p1))) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2, setErr("영문·숫자를 포함해 8자 이상 입력해 주세요."));
          case 1:
            if (!(p1 !== p2)) {
              _context2.n = 2;
              break;
            }
            return _context2.a(2, setErr("비밀번호가 서로 다릅니다."));
          case 2:
            setBusy(true);
            _context2.p = 3;
            _context2.n = 4;
            return window.nmAuth.updatePw(p1);
          case 4:
            onDone();
            _context2.n = 6;
            break;
          case 5:
            _context2.p = 5;
            _t2 = _context2.v;
            setErr(window.nmAuth.errMsg(_t2) + " 재설정 메일을 다시 받아 주세요.");
          case 6:
            _context2.p = 6;
            setBusy(false);
            return _context2.f(6);
          case 7:
            return _context2.a(2);
        }
      }, _callee2, null, [[3, 5, 6, 7]]);
    }));
    return function save(_x2) {
      return _ref10.apply(this, arguments);
    };
  }();
  return React.createElement(LgModal, {
    title: "\uC0C8 \uBE44\uBC00\uBC88\uD638 \uC124\uC815",
    sub: "\uC0C8\uB85C \uC0AC\uC6A9\uD560 \uBE44\uBC00\uBC88\uD638\uB97C \uC785\uB825\uD558\uC138\uC694.",
    onClose: onClose,
    foot: React.createElement(React.Fragment, null, React.createElement("button", {
      type: "button",
      className: "lg-btn",
      onClick: onClose
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "lg-btn is-pri",
      onClick: save,
      disabled: busy
    }, busy ? "저장 중…" : "변경"))
  }, React.createElement("form", {
    className: "lg-form",
    onSubmit: save
  }, React.createElement(LgField, {
    label: "\uC0C8 \uBE44\uBC00\uBC88\uD638"
  }, React.createElement("input", {
    className: "lg-inp",
    type: "password",
    autoFocus: true,
    value: pw1,
    onChange: function onChange(e) {
      return setPw1(e.target.value);
    },
    autoComplete: "new-password"
  })), React.createElement(LgField, {
    label: "\uBE44\uBC00\uBC88\uD638 \uD655\uC778"
  }, React.createElement("input", {
    className: "lg-inp",
    type: "password",
    value: pw2,
    onChange: function onChange(e) {
      return setPw2(e.target.value);
    },
    autoComplete: "new-password"
  })), React.createElement("div", {
    className: "lg-msg"
  }, "\uC601\uBB38\xB7\uC22B\uC790 \uD3EC\uD568 8\uC790 \uC774\uC0C1"), React.createElement("button", {
    type: "submit",
    hidden: true
  })), err ? React.createElement("div", {
    className: "lg-msg is-err"
  }, err) : null);
}
var LG_VARIANT = window.__LOGIN_VARIANT || null;
var LG_FEATURES = [["매입·매출", "전표 입력부터 거래명세서 인쇄까지"], ["재고", "입·출고가 전표에서 자동으로 반영"], ["입출금", "미수금·미지급을 한 화면에서"]];
function LgMark(_ref11) {
  var className = _ref11.className;
  var ref = useRef(null);
  useEffect(function () {
    var src = document.querySelector(".brandbar-mark");
    if (src && ref.current) ref.current.innerHTML = src.innerHTML;
  }, []);
  return React.createElement("svg", {
    ref: ref,
    className: className,
    viewBox: "0 0 40 40",
    "aria-hidden": "true"
  });
}
function ArtPanel(_ref12) {
  var v = _ref12.v;
  var now = new Date();
  var date = "".concat(now.getFullYear(), ".").concat(String(now.getMonth() + 1).padStart(2, "0"), ".").concat(String(now.getDate()).padStart(2, "0"));
  return React.createElement("aside", {
    className: "lart lart-".concat(v)
  }, React.createElement("div", {
    className: "lart-top"
  }, React.createElement(LgMark, {
    className: "lart-mark"
  }), React.createElement("b", null, "nonamed")), v === "c" ? React.createElement("div", {
    className: "lart-mid"
  }, React.createElement("h1", {
    className: "lart-h"
  }, "\uC624\uB298 \uC7A5\uBD80,", React.createElement("br", null), "\uC5EC\uAE30\uC11C \uC2DC\uC791\uD569\uB2C8\uB2E4."), React.createElement("p", {
    className: "lart-p"
  }, "\uC791\uC740 \uC0AC\uC5C5\uC7A5\uC744 \uC704\uD55C \uD310\uB9E4\xB7\uC7AC\uACE0 \uAD00\uB9AC")) : React.createElement("div", {
    className: "lart-mid"
  }, React.createElement("h1", {
    className: "lart-h"
  }, "\uC7A5\uBD80\uB294 \uAC00\uBCCD\uAC8C,", React.createElement("br", null), "\uAC70\uB798\uB294 \uC815\uD655\uD558\uAC8C."), React.createElement("ul", {
    className: "lart-list"
  }, LG_FEATURES.map(function (_ref13) {
    var _ref14 = _slicedToArray(_ref13, 2),
      k = _ref14[0],
      d = _ref14[1];
    return React.createElement("li", {
      key: k
    }, React.createElement("b", null, k), React.createElement("span", null, d));
  }))), v === "b" ? React.createElement(LgMark, {
    className: "lart-bigmark"
  }) : null, v === "c" ? React.createElement("div", {
    className: "lart-word"
  }, "nonamed") : null, React.createElement("div", {
    className: "lart-foot"
  }, React.createElement("span", null, date), React.createElement("span", null, "v4.2.1")));
}
var sgPhone = function sgPhone(v) {
  var d = (v || "").replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return d.slice(0, 3) + "-" + d.slice(3);
  return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7);
};
var sgCode = function sgCode(v) {
  var r = (v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  return r.length > 4 ? r.slice(0, 4) + "-" + r.slice(4) : r;
};
var SG_EYE = React.createElement("svg", {
  width: "18",
  height: "18",
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": "true"
}, React.createElement("path", {
  d: "M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z",
  stroke: "currentColor",
  strokeWidth: "1.4"
}), React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "2.6",
  stroke: "currentColor",
  strokeWidth: "1.4"
}));
var SG_EYE_OFF = React.createElement("svg", {
  width: "18",
  height: "18",
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": "true"
}, React.createElement("path", {
  d: "M3 12s3.5-6.5 9-6.5c1.8 0 3.3.6 4.6 1.4M21 12s-3.5 6.5-9 6.5c-1.8 0-3.3-.6-4.6-1.4M4 4l16 16",
  stroke: "currentColor",
  strokeWidth: "1.4",
  strokeLinecap: "round"
}));
function SignupCard(_ref15) {
  var onLogin = _ref15.onLogin,
    initialEmail = _ref15.initialEmail,
    onPrivacy = _ref15.onPrivacy,
    onVerified = _ref15.onVerified;
  var invite = sgCode(new URLSearchParams(location.search).get("invite") || "");
  var _useState39 = useState({
      email: initialEmail || "",
      pw: "",
      pw2: "",
      name: "",
      phone: "",
      agree: false
    }),
    _useState40 = _slicedToArray(_useState39, 2),
    f = _useState40[0],
    setF = _useState40[1];
  var _useState41 = useState({}),
    _useState42 = _slicedToArray(_useState41, 2),
    errs = _useState42[0],
    setErrs = _useState42[1];
  var _useState43 = useState(false),
    _useState44 = _slicedToArray(_useState43, 2),
    showPw = _useState44[0],
    setShowPw = _useState44[1];
  var _useState45 = useState(false),
    _useState46 = _slicedToArray(_useState45, 2),
    submitting = _useState46[0],
    setSubmitting = _useState46[1];
  var _useState47 = useState(false),
    _useState48 = _slicedToArray(_useState47, 2),
    sent = _useState48[0],
    setSent = _useState48[1];
  var _useState49 = useState(""),
    _useState50 = _slicedToArray(_useState49, 2),
    resend = _useState50[0],
    setResend = _useState50[1];
  var _useState51 = useState(0),
    _useState52 = _slicedToArray(_useState51, 2),
    cool = _useState52[0],
    setCool = _useState52[1];
  useEffect(function () {
    if (cool <= 0) return;
    var t = setTimeout(function () {
      return setCool(function (c) {
        return c - 1;
      });
    }, 1000);
    return function () {
      return clearTimeout(t);
    };
  }, [cool]);
  var _useState53 = useState(""),
    _useState54 = _slicedToArray(_useState53, 2),
    serverErr = _useState54[0],
    setServerErr = _useState54[1];
  var firstRef = useRef(null);
  var preview = !!(window.nmAuth && window.nmAuth.preview);
  var set = function set(k) {
    return function (v) {
      setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, v));
      });
      setErrs(function (e) {
        var n = _objectSpread({}, e);
        delete n[k];
        if (k === "pw") delete n.pw2;
        return n;
      });
    };
  };
  useEffect(function () {
    setTimeout(function () {
      var _firstRef$current;
      return (_firstRef$current = firstRef.current) === null || _firstRef$current === void 0 ? void 0 : _firstRef$current.focus();
    }, 60);
  }, []);
  var validate = function validate() {
    var n = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) n.email = "이메일을 입력해 주세요.";
    var p1 = nmHanToEng(f.pw);
    if (p1.length < 8 || !/[A-Za-z]/.test(p1) || !/\d/.test(p1)) n.pw = "영문·숫자를 포함해 8자 이상 입력해 주세요.";
    if (!f.pw2) n.pw2 = "비밀번호를 한 번 더 입력해 주세요.";else if (nmHanToEng(f.pw2) !== p1) n.pw2 = "비밀번호가 일치하지 않습니다.";
    if (!f.name.trim()) n.name = "이름을 입력해 주세요.";
    if (f.phone.replace(/\D/g, "").length < 10) n.phone = "휴대폰 번호를 확인해 주세요.";
    if (!f.agree) n.agree = "이용약관과 개인정보처리방침에 동의해 주세요.";
    return n;
  };
  var submit = function () {
    var _ref16 = _asyncToGenerator(_regenerator().m(function _callee3(e) {
      var n, r, m, _t3;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            e.preventDefault();
            setServerErr("");
            n = validate();
            setErrs(n);
            if (!Object.keys(n).length) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2);
          case 1:
            if (!(!window.nmAuth || !window.nmAuth.on)) {
              _context3.n = 2;
              break;
            }
            setServerErr("서버 설정(supabase-config.js)이 비어 있습니다.");
            return _context3.a(2);
          case 2:
            setSubmitting(true);
            _context3.p = 3;
            _context3.n = 4;
            return window.nmAuth.signUp({
              email: f.email,
              pw: nmHanToEng(f.pw),
              name: f.name.trim(),
              phone: f.phone,
              invite: invite
            });
          case 4:
            r = _context3.v;
            setSubmitting(false);
            if (r.needConfirm) {
              setSent(true);
              setCool(60);
            } else window.location.href = "dashboard.html";
            _context3.n = 6;
            break;
          case 5:
            _context3.p = 5;
            _t3 = _context3.v;
            setSubmitting(false);
            m = window.nmAuth.errMsg(_t3);
            if (/이메일/.test(m)) setErrs({
              email: m
            });else setServerErr(m);
          case 6:
            return _context3.a(2);
        }
      }, _callee3, null, [[3, 5]]);
    }));
    return function submit(_x3) {
      return _ref16.apply(this, arguments);
    };
  }();
  var doResend = function () {
    var _ref17 = _asyncToGenerator(_regenerator().m(function _callee4() {
      var _t4;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            if (!(cool > 0)) {
              _context4.n = 1;
              break;
            }
            return _context4.a(2);
          case 1:
            setResend("busy");
            _context4.p = 2;
            _context4.n = 3;
            return window.nmAuth.resend(f.email);
          case 3:
            setResend("done");
            setCool(60);
            _context4.n = 5;
            break;
          case 4:
            _context4.p = 4;
            _t4 = _context4.v;
            setResend("");
            setServerErr(window.nmAuth.errMsg(_t4));
          case 5:
            return _context4.a(2);
        }
      }, _callee4, null, [[2, 4]]);
    }));
    return function doResend() {
      return _ref17.apply(this, arguments);
    };
  }();
  useEffect(function () {
    if (!sent || !window.nmAuth || !window.nmAuth.adopt || !onVerified) return;
    var done = false;
    var check = function check() {
      if (done) return;
      window.nmAuth.adopt().then(function (s) {
        if (s && s.id && !done) {
          done = true;
          onVerified(s);
        }
      })["catch"](function () {});
    };
    var onStore = function onStore(e) {
      if (!e.key || /sb\.auth/.test(e.key)) check();
    };
    var onVis = function onVis() {
      if (document.visibilityState === "visible") check();
    };
    window.addEventListener("storage", onStore);
    window.addEventListener("focus", check);
    document.addEventListener("visibilitychange", onVis);
    var t = setInterval(check, 4000);
    return function () {
      done = true;
      clearInterval(t);
      window.removeEventListener("storage", onStore);
      window.removeEventListener("focus", check);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [sent]);
  var fakeClick = function fakeClick() {
    window.nmAuth.verify && window.nmAuth.verify(f.email);
    window.location.href = "login.html?verified=1&email=" + encodeURIComponent(f.email.trim());
  };
  var pwState = f.pw2 ? nmHanToEng(f.pw2) === nmHanToEng(f.pw) ? "ok" : "no" : "";
  var fld = function fld(k, label, input) {
    return React.createElement("label", {
      className: "mn-fld"
    }, label, input, errs[k] ? React.createElement("span", {
      className: "mn-hint is-err",
      role: "alert"
    }, errs[k]) : null);
  };
  if (sent) return React.createElement("div", {
    className: "mn-card mn-sent mn-swap",
    role: "status"
  }, React.createElement("svg", {
    width: "44",
    height: "44",
    viewBox: "0 0 48 48",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("rect", {
    x: "6",
    y: "11",
    width: "36",
    height: "26",
    rx: "4",
    stroke: "#111111",
    strokeWidth: "1.5"
  }), React.createElement("path", {
    d: "M8 14l16 12 16-12",
    stroke: "#111111",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  })), React.createElement("h1", {
    className: "mn-h"
  }, "\uC778\uC99D \uBA54\uC77C\uC744 \uBCF4\uB0C8\uC5B4\uC694"), React.createElement("p", {
    className: "mn-p"
  }, React.createElement("b", null, f.email.trim()), " \uB85C \uBCF4\uB0B8 \uBA54\uC77C\uC5D0\uC11C", React.createElement("br", null), React.createElement("b", null, "\u300C\uC774\uBA54\uC77C \uC778\uC99D\uD558\uAE30\u300D"), " \uB9C1\uD06C\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.", React.createElement("br", null), "\uC778\uC99D\uC774 \uB05D\uB098\uBA74 \uC774 \uD654\uBA74\uC774 \uC790\uB3D9\uC73C\uB85C \uB2E4\uC74C \uB2E8\uACC4\uB85C \uB118\uC5B4\uAC00\uC694."), React.createElement("ol", {
    className: "mn-steps",
    "aria-label": "\uB2E4\uC74C \uC21C\uC11C"
  }, React.createElement("li", {
    className: "is-done"
  }, React.createElement("i", null, "1"), "\uAC00\uC785 \uC815\uBCF4 \uC785\uB825"), React.createElement("li", {
    className: "is-on"
  }, React.createElement("i", null, "2"), "\uBA54\uC77C \uB9C1\uD06C \uD074\uB9AD"), React.createElement("li", null, React.createElement("i", null, "3"), "\uB85C\uADF8\uC778"), React.createElement("li", null, React.createElement("i", null, "4"), "\uD68C\uC0AC \uC5F0\uACB0")), preview ? React.createElement("button", {
    type: "button",
    className: "mn-btn",
    onClick: fakeClick
  }, "\uBA54\uC77C \uB9C1\uD06C \uB204\uB978 \uAC83\uCC98\uB7FC \uC9C4\uD589") : null, React.createElement("nav", {
    className: "mn-links",
    "aria-label": "\uBA54\uC77C \uB3C4\uC6C0"
  }, React.createElement("button", {
    type: "button",
    className: "mn-linkbtn",
    onClick: doResend,
    disabled: resend === "busy" || cool > 0
  }, resend === "busy" ? "보내는 중…" : cool > 0 ? (resend === "done" ? "다시 보냈어요 · " : "메일 다시 보내기 · ") + cool + "초 후 가능" : "메일 다시 보내기"), React.createElement("span", {
    className: "mn-sep",
    "aria-hidden": "true"
  }), React.createElement("button", {
    type: "button",
    className: "mn-linkbtn",
    onClick: function onClick() {
      setSent(false);
      setResend("");
      setCool(0);
    }
  }, "\uC774\uBA54\uC77C \uB2E4\uC2DC \uC785\uB825"), React.createElement("span", {
    className: "mn-sep",
    "aria-hidden": "true"
  }), React.createElement("button", {
    type: "button",
    className: "mn-linkbtn is-strong",
    onClick: function onClick() {
      return onLogin(f.email.trim());
    }
  }, "\uB85C\uADF8\uC778")), serverErr ? React.createElement("div", {
    className: "mn-hint is-err",
    role: "alert"
  }, serverErr) : null, React.createElement("div", {
    className: "mn-hint"
  }, "\uBA54\uC77C\uC774 \uC548 \uBCF4\uC774\uBA74 \uC2A4\uD338\uD568\uB3C4 \uD655\uC778\uD574 \uC8FC\uC138\uC694."));
  return React.createElement("form", {
    className: "mn-card mn-swap",
    onSubmit: submit,
    noValidate: true
  }, React.createElement("h1", {
    className: "mn-h"
  }, "\uD68C\uC6D0\uAC00\uC785"), invite ? React.createElement("div", {
    className: "mn-note"
  }, "\uCD08\uB300\uCF54\uB4DC ", React.createElement("b", null, invite), " \uB85C \uAC00\uC785\uD569\uB2C8\uB2E4. \uCCAB \uB85C\uADF8\uC778 \uB54C \uADF8 \uD68C\uC0AC \uC7A5\uBD80\uC5D0 \uC790\uB3D9\uC73C\uB85C \uD569\uB958\uD574\uC694.") : null, React.createElement("div", {
    className: "mn-fields"
  }, fld("email", "이메일", React.createElement("input", {
    ref: firstRef,
    className: "mn-in" + (errs.email ? " is-err" : ""),
    type: "email",
    inputMode: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
    spellCheck: false,
    value: f.email,
    onChange: function onChange(e) {
      return set("email")(e.target.value);
    }
  })), fld("pw", "비밀번호", React.createElement("span", {
    className: "mn-pw"
  }, React.createElement("input", {
    className: "mn-in" + (errs.pw ? " is-err" : ""),
    type: showPw ? "text" : "password",
    autoComplete: "new-password",
    placeholder: "\uC601\uBB38\xB7\uC22B\uC790 8\uC790 \uC774\uC0C1",
    value: f.pw,
    onChange: function onChange(e) {
      return set("pw")(e.target.value);
    }
  }), React.createElement("button", {
    type: "button",
    className: "mn-eye",
    onClick: function onClick() {
      return setShowPw(function (s) {
        return !s;
      });
    },
    "aria-label": showPw ? "비밀번호 숨기기" : "비밀번호 표시"
  }, showPw ? SG_EYE_OFF : SG_EYE))), fld("pw2", "비밀번호 확인", React.createElement("span", {
    className: "mn-pw"
  }, React.createElement("input", {
    className: "mn-in" + (errs.pw2 || pwState === "no" ? " is-err" : pwState === "ok" ? " is-ok" : ""),
    type: showPw ? "text" : "password",
    autoComplete: "new-password",
    placeholder: "\uBE44\uBC00\uBC88\uD638\uB97C \uD55C \uBC88 \uB354 \uC785\uB825",
    value: f.pw2,
    onChange: function onChange(e) {
      return set("pw2")(e.target.value);
    },
    "aria-describedby": "pw2-state"
  }))), !errs.pw2 && pwState ? React.createElement("span", {
    id: "pw2-state",
    className: "mn-hint " + (pwState === "ok" ? "is-ok" : "is-err"),
    role: "status",
    style: {
      marginTop: -8
    }
  }, pwState === "ok" ? "비밀번호가 일치합니다." : "비밀번호가 일치하지 않습니다.") : null, nmHasHan(f.pw + f.pw2) ? React.createElement("span", {
    className: "mn-hint",
    style: {
      marginTop: -8
    }
  }, NM_HAN_HINT) : null, fld("name", "이름", React.createElement("input", {
    className: "mn-in" + (errs.name ? " is-err" : ""),
    type: "text",
    autoComplete: "name",
    value: f.name,
    onChange: function onChange(e) {
      return set("name")(e.target.value);
    }
  })), fld("phone", "휴대폰", React.createElement("input", {
    className: "mn-in" + (errs.phone ? " is-err" : ""),
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    placeholder: "010-0000-0000",
    value: f.phone,
    onChange: function onChange(e) {
      return set("phone")(sgPhone(e.target.value));
    }
  }))), React.createElement("div", {
    className: "mn-agree"
  }, React.createElement("label", {
    className: "mn-chk"
  }, React.createElement("input", {
    type: "checkbox",
    checked: f.agree,
    onChange: function onChange() {
      return set("agree")(!f.agree);
    }
  }), React.createElement("span", null, "\uC774\uC6A9\uC57D\uAD00 \uBC0F ", React.createElement("a", {
    href: "#privacy",
    onClick: function onClick(e) {
      e.preventDefault();
      e.stopPropagation();
      onPrivacy && onPrivacy();
    }
  }, "\uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68"), "\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4")), errs.agree ? React.createElement("span", {
    className: "mn-hint is-err",
    role: "alert"
  }, errs.agree) : null), serverErr ? React.createElement("div", {
    className: "mn-hint is-err",
    role: "alert"
  }, serverErr) : null, React.createElement("button", {
    type: "submit",
    className: "mn-btn",
    disabled: submitting
  }, submitting ? "처리 중…" : "가입하고 인증 메일 받기"), React.createElement("nav", {
    className: "mn-links",
    "aria-label": "\uACC4\uC815"
  }, React.createElement("span", {
    className: "mn-muted"
  }, "\uC774\uBBF8 \uACC4\uC815\uC774 \uC788\uC73C\uC2E0\uAC00\uC694?"), React.createElement("button", {
    type: "button",
    className: "mn-linkbtn is-strong",
    onClick: function onClick() {
      return onLogin(f.email.trim());
    }
  }, "\uB85C\uADF8\uC778")));
}
var cgBiz = function cgBiz(v) {
  var d = (v || "").replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 6) return d.slice(0, 3) + "-" + d.slice(3);
  return d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5);
};
var CG_TYPES = ["도매", "소매", "도소매", "서비스", "제조", "건설", "음식점", "정보통신", "운수", "부동산"];
var CG_KINDS = [{
  key: "mfg",
  mark: "제조.",
  title: "제조",
  type: "제조업",
  item: "",
  ex: "식료품·기계·전자부품",
  ksic: "C 제조업",
  art: "c-ink"
}, {
  key: "mold",
  mark: "금형.",
  title: "부품 · 금형",
  type: "제조업",
  item: "금형, 기계부품 가공",
  ex: "금형·사출·정밀가공",
  ksic: "C 제조업",
  art: "c-orange"
}, {
  key: "food",
  mark: "식품.",
  title: "식품",
  type: "제조업, 도소매업",
  item: "식료품",
  ex: "식품 제조·식자재 유통",
  ksic: "C 제조업 · G 도매 및 소매업",
  art: "c-lime"
}, {
  key: "dist",
  mark: "유통.",
  title: "유통 (도소매)",
  type: "도매 및 소매업",
  item: "",
  ex: "생활용품·전자부품·식자재",
  ksic: "G 도매 및 소매업",
  art: "c-blue"
}, {
  key: "svc",
  mark: "서비스.",
  title: "서비스",
  type: "서비스업",
  item: "",
  ex: "컨설팅·디자인·수리·교육",
  ksic: "M 전문·과학 및 기술 서비스업 · S 기타 개인 서비스업",
  art: "c-yellow"
}, {
  key: "food2",
  mark: "외식.",
  title: "음식점",
  type: "음식점업",
  item: "",
  ex: "한식·카페·주점",
  ksic: "I 숙박 및 음식점업",
  art: "c-pink"
}, {
  key: "build",
  mark: "건설.",
  title: "건설 · 공사",
  type: "건설업",
  item: "",
  ex: "인테리어·전기·설비공사",
  ksic: "F 건설업",
  art: "c-green"
}];
function CompanyCard(_ref18) {
  var who = _ref18.who,
    onDone = _ref18.onDone,
    onHelp = _ref18.onHelp;
  var _useState55 = useState("join"),
    _useState56 = _slicedToArray(_useState55, 2),
    pick = _useState56[0],
    setPick = _useState56[1];
  var _useState57 = useState("kind"),
    _useState58 = _slicedToArray(_useState57, 2),
    step = _useState58[0],
    setStep = _useState58[1];
  var _useState59 = useState(null),
    _useState60 = _slicedToArray(_useState59, 2),
    kind = _useState60[0],
    setKind = _useState60[1];
  var _useState61 = useState(""),
    _useState62 = _slicedToArray(_useState61, 2),
    code = _useState62[0],
    setCode = _useState62[1];
  var me = who && who.ceo || "";
  var _useState63 = useState({
      applicant: me,
      mobile: sgPhone(who && who.phone || ""),
      name: "",
      ceo: me,
      biz: "",
      type: "",
      item: "",
      founded: "",
      addr: "",
      addr2: ""
    }),
    _useState64 = _slicedToArray(_useState63, 2),
    co = _useState64[0],
    setCo = _useState64[1];
  var _useState65 = useState({}),
    _useState66 = _slicedToArray(_useState65, 2),
    errs = _useState66[0],
    setErrs = _useState66[1];
  var _useState67 = useState(""),
    _useState68 = _slicedToArray(_useState67, 2),
    err = _useState68[0],
    setErr = _useState68[1];
  var _useState69 = useState(false),
    _useState70 = _slicedToArray(_useState69, 2),
    busy = _useState70[0],
    setBusy = _useState70[1];
  var inRef = useRef(null);
  useEffect(function () {
    setTimeout(function () {
      return inRef.current && inRef.current.focus();
    }, 60);
  }, [pick]);
  var choose = function choose(k) {
    setPick(k);
    setErr("");
    setErrs({});
    if (k === "new") setStep(kind ? "info" : "kind");
  };
  var pickKind = function pickKind(g) {
    setKind(g);
    setCo(function (c) {
      return _objectSpread(_objectSpread({}, c), {}, {
        type: g ? g.type : c.type,
        item: g ? g.item : c.item
      });
    });
    setStep("info");
    setErr("");
  };
  var up = function up(k, fmt) {
    return function (e) {
      var v = fmt ? fmt(e.target.value) : e.target.value;
      setCo(function (c) {
        return _objectSpread(_objectSpread({}, c), {}, _defineProperty({}, k, v));
      });
      setErrs(function (x) {
        var n = _objectSpread({}, x);
        delete n[k];
        return n;
      });
      setErr("");
    };
  };
  var submit = function () {
    var _ref19 = _asyncToGenerator(_regenerator().m(function _callee5(e) {
      var n, r, _t5;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            e && e.preventDefault();
            if (!busy) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2);
          case 1:
            setErr("");
            if (!(pick === "join")) {
              _context5.n = 3;
              break;
            }
            if (!(code.length !== 6)) {
              _context5.n = 2;
              break;
            }
            setErr("회사 코드 6자리 숫자를 입력해 주세요.");
            return _context5.a(2);
          case 2:
            _context5.n = 5;
            break;
          case 3:
            if (!(step === "kind")) {
              _context5.n = 4;
              break;
            }
            setErr("업종을 골라 주세요. 해당이 없으면 [직접 입력]을 눌러 주세요.");
            return _context5.a(2);
          case 4:
            n = {};
            if (!co.name.trim()) n.name = "회사명(상호)을 입력해 주세요.";
            if (!co.ceo.trim()) n.ceo = "대표자 이름을 입력해 주세요.";
            if (co.biz && co.biz.replace(/\D/g, "").length !== 10) n.biz = "사업자등록번호 10자리를 확인해 주세요.";
            setErrs(n);
            if (!Object.keys(n).length) {
              _context5.n = 5;
              break;
            }
            setErr(Object.values(n)[0]);
            return _context5.a(2);
          case 5:
            setBusy(true);
            _context5.p = 6;
            if (!(pick === "join")) {
              _context5.n = 9;
              break;
            }
            _context5.n = 7;
            return window.nmAuth.joinCompany(code);
          case 7:
            r = _context5.v;
            if (!(!r || !r.companyId)) {
              _context5.n = 8;
              break;
            }
            throw new Error("일치하는 회사가 없습니다");
          case 8:
            _context5.n = 11;
            break;
          case 9:
            _context5.n = 10;
            return window.nmAuth.createCompany(_objectSpread(_objectSpread({}, co), {}, {
              kind: kind ? kind.key : "default",
              name: co.name.trim(),
              ceo: co.ceo.trim(),
              phone: co.mobile
            }));
          case 10:
            r = _context5.v;
          case 11:
            onDone(r);
            _context5.n = 13;
            break;
          case 12:
            _context5.p = 12;
            _t5 = _context5.v;
            setErr(window.nmAuth.errMsg(_t5));
            setBusy(false);
          case 13:
            return _context5.a(2);
        }
      }, _callee5, null, [[6, 12]]);
    }));
    return function submit(_x4) {
      return _ref19.apply(this, arguments);
    };
  }();
  var tile = function tile(k, no, title, desc, badgeK, badgeV, icon, onClick) {
    return React.createElement("button", {
      type: "button",
      role: k === "help" ? undefined : "radio",
      "aria-checked": k === "help" ? undefined : pick === k,
      className: "hb-tile" + (pick === k ? " is-on" : ""),
      onClick: onClick || function () {
        return choose(k);
      }
    }, React.createElement("span", {
      className: "hb-av",
      "aria-hidden": "true"
    }, React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none"
    }, React.createElement("path", {
      d: icon,
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))), React.createElement("i", {
      className: "hb-dot",
      "aria-hidden": "true"
    }), React.createElement("small", null, no), React.createElement("b", null, title), React.createElement("span", {
      className: "hb-badge"
    }, React.createElement("em", null, badgeK), badgeV));
  };
  var row = function row(k, label, input, req) {
    return React.createElement("label", {
      className: "hb-row" + (errs[k] ? " is-err" : "")
    }, React.createElement("span", {
      className: "hb-k"
    }, label, req ? React.createElement("em", null, "*") : null), input);
  };
  var inp = function inp(k) {
    var props = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var fmt = props.fmt,
      rest = _objectWithoutProperties(props, _excluded);
    return React.createElement("input", _extends({
      className: "hb-in",
      value: co[k],
      onChange: up(k, fmt)
    }, rest));
  };
  var panel = function panel(no, title, tag, art, artCls, rows, wide, live) {
    return React.createElement("article", {
      className: "hb-card" + (wide ? " is-wide" : "")
    }, React.createElement("div", {
      className: "hb-art " + artCls,
      "aria-hidden": live ? undefined : "true"
    }, art), React.createElement("header", {
      className: "hb-ch"
    }, React.createElement("span", {
      className: "hb-av is-sm"
    }, no), React.createElement("b", null, title), tag ? React.createElement("sup", null, tag) : null), rows);
  };
  return React.createElement("form", {
    className: "hb mn-swap",
    onSubmit: submit,
    noValidate: true
  }, React.createElement("button", {
    type: "button",
    className: "mn-back hb-back",
    onClick: function onClick() {
      return window.nmAuth.signOut();
    },
    "aria-label": "\uC774\uC804 \u2014 \uB85C\uADF8\uC778 \uD654\uBA74\uC73C\uB85C"
  }, React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M15 5l-7 7 7 7",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), "\uC774\uC804"), React.createElement("p", {
    className: "hb-eyebrow"
  }, "\uD68C\uC0AC \uC5F0\uACB0"), React.createElement("h1", {
    className: "hb-h"
  }, me ? me + "님, 처음 오셨네요." : "처음 오셨네요.", React.createElement("br", null), "\uC7A5\uBD80\uB294 \uD68C\uC0AC \uB2E8\uC704\uB85C \uAD00\uB9AC\uB3FC\uC694."), React.createElement("div", {
    className: "hb-meta"
  }, React.createElement("span", null, React.createElement("b", null, who && who.email || ""), who && who.email ? " 로 로그인됨" : ""), React.createElement("span", null, "\uC2DC\uC791 \uBC29\uBC95\uC744 \uC120\uD0DD\uD558\uC138\uC694")), React.createElement("div", {
    className: "hb-tiles",
    role: "radiogroup",
    "aria-label": "\uC2DC\uC791 \uBC29\uBC95"
  }, tile("join", "01", "회사 코드 입력", "관리자에게 받은 코드로 합류", "CODE", "6", "M8 7h8M8 12h8M8 17h5M5 3h14v18H5z"), tile("new", "02", "새 회사 만들기", "내가 관리자가 돼요", "ROLE", "관리자", "M12 5v14M5 12h14"), tile("help", "03", "전화 상담 요청", "가입·연결이 어려우면", "CALL", "상담", "M6.5 3.5l3 .8.8 3.7-1.8 1c.7 2.2 2.4 3.9 4.6 4.6l1-1.8 3.7.8.8 3c-7.2 1-13.1-4.9-12.1-12.1z", function () {
    return onHelp && onHelp();
  })), pick === "join" ? React.createElement("div", {
    className: "hb-grid",
    key: "join"
  }, panel("1", "회사 코드", "필수", React.createElement("input", {
    className: "hb-big hb-bigin is-mono",
    value: code,
    onChange: function onChange(e) {
      setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
      setErr("");
    },
    inputMode: "numeric",
    maxLength: 6,
    placeholder: "000000",
    "aria-label": "\uD68C\uC0AC \uCF54\uB4DC (\uD06C\uAC8C \uC785\uB825)",
    autoComplete: "off"
  }), "is-ink", React.createElement(React.Fragment, null, row("code", "코드", React.createElement("input", {
    ref: inRef,
    className: "hb-in is-mono",
    inputMode: "numeric",
    autoComplete: "off",
    maxLength: 6,
    placeholder: "6\uC790\uB9AC \uC22B\uC790",
    value: code,
    onChange: function onChange(e) {
      setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
      setErr("");
    }
  }), true)), true, true)) : step === "kind" ? React.createElement("div", {
    className: "hb-step",
    key: "kind"
  }, React.createElement("div", {
    className: "hb-steph"
  }, React.createElement("b", null, "1 / 2 \xB7 \uC5C5\uC885 \uACE0\uB974\uAE30")), React.createElement("div", {
    className: "hb-grid"
  }, CG_KINDS.map(function (g, i) {
    return React.createElement("button", {
      type: "button",
      key: g.key,
      className: "hb-card hb-pick" + (kind && kind.key === g.key ? " is-on" : ""),
      onClick: function onClick() {
        return pickKind(g);
      }
    }, React.createElement("span", {
      className: "hb-art " + g.art,
      "aria-hidden": "true"
    }, React.createElement("span", {
      className: "hb-big"
    }, g.mark)), React.createElement("span", {
      className: "hb-ch"
    }, React.createElement("span", {
      className: "hb-av is-sm"
    }, String(i + 1).padStart(2, "0")), React.createElement("b", null, g.title)));
  }), React.createElement("button", {
    type: "button",
    className: "hb-card hb-pick" + (step === "kind" && kind === null && co.type ? " is-on" : ""),
    onClick: function onClick() {
      return pickKind(null);
    }
  }, React.createElement("span", {
    className: "hb-art c-blank",
    "aria-hidden": "true"
  }, React.createElement("span", {
    className: "hb-big"
  }, "\uC9C1\uC811.")), React.createElement("span", {
    className: "hb-ch"
  }, React.createElement("span", {
    className: "hb-av is-sm"
  }, String(CG_KINDS.length + 1).padStart(2, "0")), React.createElement("b", null, "\uC9C1\uC811 \uC785\uB825"))))) : React.createElement("div", {
    className: "hb-step",
    key: "info"
  }, React.createElement("div", {
    className: "hb-steph"
  }, React.createElement("b", null, "2 / 2 \xB7 \uC0AC\uC5C5\uC790 \uC815\uBCF4"), React.createElement("button", {
    type: "button",
    className: "hb-link",
    onClick: function onClick() {
      return setStep("kind");
    }
  }, "\u2190 \uC5C5\uC885 \uB2E4\uC2DC \uACE0\uB974\uAE30")), React.createElement("div", {
    className: "hb-grid"
  }, panel("1", "회사", "필수", React.createElement("input", {
    className: "hb-big hb-bigin",
    value: co.name,
    onChange: up("name"),
    placeholder: "\uD68C\uC0AC\uBA85",
    "aria-label": "\uD68C\uC0AC\uBA85 (\uD06C\uAC8C \uC785\uB825)",
    autoComplete: "off"
  }), "is-ink", React.createElement(React.Fragment, null, row("name", "회사명", inp("name", {
    ref: inRef,
    autoComplete: "organization",
    placeholder: "상호"
  }), true), row("ceo", "대표자", inp("ceo", {
    placeholder: "대표자 이름"
  }), true)), false, true), panel("2", "사업자", "선택", React.createElement("input", {
    className: "hb-big hb-bigin is-mono is-sm",
    value: co.biz,
    onChange: up("biz", cgBiz),
    inputMode: "numeric",
    placeholder: "000-00-00000",
    "aria-label": "\uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638 (\uD06C\uAC8C \uC785\uB825)",
    autoComplete: "off"
  }), "is-paper", React.createElement(React.Fragment, null, row("biz", "등록번호", inp("biz", {
    inputMode: "numeric",
    placeholder: "000-00-00000",
    fmt: cgBiz
  })), row("founded", "설립일자", inp("founded", {
    type: "date",
    max: new Date().toISOString().slice(0, 10)
  }))), false, true), panel("3", "업태 / 종목", kind ? kind.title : "직접 입력", React.createElement("input", {
    className: "hb-big hb-bigin is-sm",
    value: co.type,
    onChange: up("type"),
    list: "cg-types",
    placeholder: kind ? kind.mark : "업태",
    "aria-label": "\uC5C5\uD0DC (\uD06C\uAC8C \uC785\uB825)",
    autoComplete: "off"
  }), kind ? kind.art : "is-line", React.createElement(React.Fragment, null, row("type", "업태", inp("type", {
    list: "cg-types",
    placeholder: "예: 제조업"
  })), row("item", "종목", inp("item", {
    placeholder: kind ? "예: " + kind.ex.split("·")[0] : "예: 금형"
  }))), false, true), panel("4", "주소", "선택", React.createElement("input", {
    className: "hb-big hb-bigin is-sm",
    value: co.addr,
    onChange: up("addr"),
    placeholder: "\uC8FC\uC18C",
    "aria-label": "\uB3C4\uB85C\uBA85 \uC8FC\uC18C (\uD06C\uAC8C \uC785\uB825)",
    autoComplete: "off"
  }), "is-stripe", React.createElement(React.Fragment, null, row("addr", "도로명", inp("addr", {
    autoComplete: "street-address",
    placeholder: "도로명 주소"
  })), row("addr2", "상세", inp("addr2", {
    placeholder: "상세 주소"
  }))), false, true)), React.createElement("datalist", {
    id: "cg-types"
  }, CG_TYPES.map(function (t) {
    return React.createElement("option", {
      key: t,
      value: t
    });
  }))), React.createElement("div", {
    className: "hb-bar"
  }, React.createElement("span", {
    className: "hb-note" + (err ? " is-err" : ""),
    role: err ? "alert" : undefined
  }, err || (pick === "join" ? "합류하면 「일반」 권한으로 시작해요." : step === "kind" ? "업종은 나중에 [회사 정보]에서 바꿀 수 있어요." : "신청자 " + (me || "-") + (who && who.email ? " · " + who.email : "") + " · 선택 항목은 나중에 채워도 돼요.")), pick === "new" && step === "kind" ? null : React.createElement("button", {
    type: "submit",
    className: "hb-go",
    disabled: busy
  }, busy ? "처리 중…" : pick === "join" ? "합류하고 시작" : "회사 만들고 시작", React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M5 12h14M13 6l6 6-6 6",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))));
}
function PrivacyCard(_ref20) {
  var onBack = _ref20.onBack;
  var PH = function PH(_ref21) {
    var children = _ref21.children;
    return React.createElement("span", {
      className: "mn-ph"
    }, children);
  };
  var toc = ["수집하는 개인정보 항목", "수집·이용 목적", "보유 및 이용 기간", "제3자 제공", "처리 위탁 및 국외 이전", "정보주체의 권리와 행사 방법", "파기 절차 및 방법", "안전성 확보 조치", "자동 수집 장치의 설치·운영 및 거부", "개인정보 보호책임자", "권익침해 구제 방법", "방침의 변경"];
  var top = useRef(null);
  useEffect(function () {
    top.current && top.current.focus();
  }, []);
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onBack();
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [onBack]);
  useEffect(function () {
    var o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      document.body.style.overflow = o;
    };
  }, []);
  return React.createElement("div", {
    className: "mn-modal-root"
  }, React.createElement("div", {
    className: "mn-scrim",
    onClick: onBack
  }), React.createElement("article", {
    className: "mn-modal mn-doc",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "pv-title"
  }, React.createElement("div", {
    className: "mn-doc-head"
  }, React.createElement("h1", {
    id: "pv-title",
    className: "mn-h",
    tabIndex: -1,
    ref: top
  }, "\uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68"), React.createElement("button", {
    type: "button",
    className: "mn-x",
    onClick: onBack,
    "aria-label": "\uB2EB\uAE30"
  }, React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M3.5 3.5l9 9M12.5 3.5l-9 9",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })))), React.createElement("div", {
    className: "mn-doc-body"
  }, React.createElement("p", {
    className: "mn-p"
  }, React.createElement(PH, null, "[\uC6B4\uC601\uC0AC\uBA85]"), "(\uC774\uD558 \u201C\uD68C\uC0AC\u201D)\uB294 nonamed \uC11C\uBE44\uC2A4(\uC774\uD558 \u201C\uC11C\uBE44\uC2A4\u201D)\uB97C \uC774\uC6A9\uD558\uB294 \uD68C\uC6D0\uC758 \uAC1C\uC778\uC815\uBCF4\uB97C \u300C\uAC1C\uC778\uC815\uBCF4 \uBCF4\uD638\uBC95\u300D \uB4F1 \uAD00\uB828 \uBC95\uB839\uC5D0 \uB530\uB77C \uBCF4\uD638\uD558\uACE0, \uC774\uC640 \uAD00\uB828\uD55C \uACE0\uCDA9\uC744 \uC6D0\uD65C\uD558\uAC8C \uCC98\uB9AC\uD558\uAE30 \uC704\uD558\uC5EC \uB2E4\uC74C\uACFC \uAC19\uC774 \uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68\uC744 \uC218\uB9BD\xB7\uACF5\uAC1C\uD569\uB2C8\uB2E4."), React.createElement("ol", {
    className: "mn-toc"
  }, toc.map(function (t, i) {
    return React.createElement("li", {
      key: i
    }, React.createElement("a", {
      href: "#pv" + (i + 1),
      onClick: function onClick(e) {
        e.preventDefault();
        var el = document.getElementById("pv" + (i + 1));
        el && el.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }, t));
  })), React.createElement("h2", {
    id: "pv1"
  }, "1. \uC218\uC9D1\uD558\uB294 \uAC1C\uC778\uC815\uBCF4 \uD56D\uBAA9"), React.createElement("div", {
    className: "mn-tbl"
  }, React.createElement("table", null, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uAD6C\uBD84"), React.createElement("th", null, "\uD56D\uBAA9"), React.createElement("th", null, "\uC218\uC9D1 \uC2DC\uC810"))), React.createElement("tbody", null, React.createElement("tr", null, React.createElement("td", null, "\uD544\uC218"), React.createElement("td", null, "\uC774\uBA54\uC77C, \uBE44\uBC00\uBC88\uD638(\uC554\uD638\uD654 \uC800\uC7A5), \uC774\uB984, \uD734\uB300\uD3F0 \uBC88\uD638"), React.createElement("td", null, "\uD68C\uC6D0\uAC00\uC785")), React.createElement("tr", null, React.createElement("td", null, "\uC120\uD0DD"), React.createElement("td", null, "\uD68C\uC0AC\uBA85(\uC0C1\uD638), \uB300\uD45C\uC790, \uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638, \uB300\uD45C \uC804\uD654"), React.createElement("td", null, "\uD68C\uC0AC \uB4F1\uB85D")), React.createElement("tr", null, React.createElement("td", null, "\uACB0\uC81C"), React.createElement("td", null, "\uCE74\uB4DC\uC0AC\uBA85, \uCE74\uB4DC\uBC88\uD638 \uB05D 4\uC790\uB9AC, \uACB0\uC81C \uC77C\uC2DC\xB7\uAE08\uC561 (\uCE74\uB4DC\uBC88\uD638 \uC804\uCCB4\uB294 \uACB0\uC81C\uB300\uD589\uC0AC\uAC00 \uCC98\uB9AC\uD558\uBA70 \uD68C\uC0AC\uB294 \uBCF4\uAD00\uD558\uC9C0 \uC54A\uC74C)"), React.createElement("td", null, "\uC720\uB8CC \uACB0\uC81C")), React.createElement("tr", null, React.createElement("td", null, "\uC0C1\uB2F4"), React.createElement("td", null, "\uC774\uB984 \uB610\uB294 \uD68C\uC0AC\uBA85, \uC5F0\uB77D\uCC98, \uC0C1\uB2F4 \uB0B4\uC6A9"), React.createElement("td", null, "\uC804\uD654 \uC0C1\uB2F4 \uC694\uCCAD")), React.createElement("tr", null, React.createElement("td", null, "\uC790\uB3D9 \uC218\uC9D1"), React.createElement("td", null, "\uC811\uC18D \uC77C\uC2DC, IP \uC8FC\uC18C, \uBE0C\uB77C\uC6B0\uC800\xB7\uAE30\uAE30 \uC815\uBCF4, \uC11C\uBE44\uC2A4 \uC774\uC6A9 \uAE30\uB85D"), React.createElement("td", null, "\uC11C\uBE44\uC2A4 \uC774\uC6A9 \uC911"))))), React.createElement("p", {
    className: "mn-hint"
  }, "\uC11C\uBE44\uC2A4 \uC548\uC5D0\uC11C \uD68C\uC6D0\uC774 \uC785\uB825\uD558\uB294 \uAC70\uB798\uCC98\xB7\uD488\uBAA9\xB7\uC804\uD45C \uB4F1 \uC5C5\uBB34 \uC790\uB8CC\uB294 \uD68C\uC6D0(\uD68C\uC0AC)\uC758 \uC790\uB8CC\uB85C\uC11C, \uD68C\uC0AC\uB294 \uC11C\uBE44\uC2A4 \uC81C\uACF5\uC744 \uC704\uD574\uC11C\uB9CC \uBCF4\uAD00\xB7\uCC98\uB9AC\uD569\uB2C8\uB2E4."), React.createElement("h2", {
    id: "pv2"
  }, "2. \uC218\uC9D1\xB7\uC774\uC6A9 \uBAA9\uC801"), React.createElement("ul", null, React.createElement("li", null, "\uD68C\uC6D0 \uC2DD\uBCC4, \uAC00\uC785 \uC758\uC0AC \uD655\uC778, \uB85C\uADF8\uC778 \uBC0F \uBCF8\uC778 \uD655\uC778(\uC774\uBA54\uC77C \uC778\uC99D, \uBE44\uBC00\uBC88\uD638 \uC7AC\uC124\uC815)"), React.createElement("li", null, "\uD68C\uC0AC(\uC0AC\uC5C5\uC7A5) \uB2E8\uC704 \uC7A5\uBD80 \uC81C\uACF5, \uAD6C\uC131\uC6D0 \uCD08\uB300 \uBC0F \uAD8C\uD55C \uAD00\uB9AC"), React.createElement("li", null, "\uC720\uB8CC \uC11C\uBE44\uC2A4 \uACB0\uC81C, \uC815\uAE30\uACB0\uC81C \uCC98\uB9AC \uBC0F \uC694\uAE08 \uC548\uB0B4"), React.createElement("li", null, "\uBB38\uC758\xB7\uC0C1\uB2F4 \uC751\uB300, \uACF5\uC9C0\uC0AC\uD56D \uBC0F \uC11C\uBE44\uC2A4 \uBCC0\uACBD \uC548\uB0B4"), React.createElement("li", null, "\uBD80\uC815 \uC774\uC6A9 \uBC29\uC9C0, \uC811\uC18D \uC7A5\uC560 \uB300\uC751, \uC11C\uBE44\uC2A4 \uD488\uC9C8 \uAC1C\uC120\uC744 \uC704\uD55C \uC774\uC6A9 \uD1B5\uACC4")), React.createElement("h2", {
    id: "pv3"
  }, "3. \uBCF4\uC720 \uBC0F \uC774\uC6A9 \uAE30\uAC04"), React.createElement("p", null, "\uD68C\uC0AC\uB294 \uD68C\uC6D0 \uD0C8\uD1F4 \uC2DC \uB610\uB294 \uC218\uC9D1\xB7\uC774\uC6A9 \uBAA9\uC801\uC774 \uB2EC\uC131\uB41C \uB54C \uAC1C\uC778\uC815\uBCF4\uB97C \uC9C0\uCCB4 \uC5C6\uC774 \uD30C\uAE30\uD569\uB2C8\uB2E4. \uB2E4\uB9CC \uAD00\uACC4 \uBC95\uB839\uC5D0 \uB530\uB77C \uBCF4\uC874\uD574\uC57C \uD558\uB294 \uC815\uBCF4\uB294 \uC544\uB798 \uAE30\uAC04 \uB3D9\uC548 \uBCF4\uAD00\uD569\uB2C8\uB2E4."), React.createElement("div", {
    className: "mn-tbl"
  }, React.createElement("table", null, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uBCF4\uC874 \uD56D\uBAA9"), React.createElement("th", null, "\uADFC\uAC70 \uBC95\uB839"), React.createElement("th", null, "\uAE30\uAC04"))), React.createElement("tbody", null, React.createElement("tr", null, React.createElement("td", null, "\uACC4\uC57D \uB610\uB294 \uCCAD\uC57D\uCCA0\uD68C \uB4F1\uC5D0 \uAD00\uD55C \uAE30\uB85D"), React.createElement("td", null, "\uC804\uC790\uC0C1\uAC70\uB798 \uB4F1\uC5D0\uC11C\uC758 \uC18C\uBE44\uC790\uBCF4\uD638\uC5D0 \uAD00\uD55C \uBC95\uB960"), React.createElement("td", null, "5\uB144")), React.createElement("tr", null, React.createElement("td", null, "\uB300\uAE08\uACB0\uC81C \uBC0F \uC7AC\uD654 \uB4F1\uC758 \uACF5\uAE09\uC5D0 \uAD00\uD55C \uAE30\uB85D"), React.createElement("td", null, "\uC804\uC790\uC0C1\uAC70\uB798 \uB4F1\uC5D0\uC11C\uC758 \uC18C\uBE44\uC790\uBCF4\uD638\uC5D0 \uAD00\uD55C \uBC95\uB960"), React.createElement("td", null, "5\uB144")), React.createElement("tr", null, React.createElement("td", null, "\uC18C\uBE44\uC790\uC758 \uBD88\uB9CC \uB610\uB294 \uBD84\uC7C1\uCC98\uB9AC\uC5D0 \uAD00\uD55C \uAE30\uB85D"), React.createElement("td", null, "\uC804\uC790\uC0C1\uAC70\uB798 \uB4F1\uC5D0\uC11C\uC758 \uC18C\uBE44\uC790\uBCF4\uD638\uC5D0 \uAD00\uD55C \uBC95\uB960"), React.createElement("td", null, "3\uB144")), React.createElement("tr", null, React.createElement("td", null, "\uC11C\uBE44\uC2A4 \uC811\uC18D \uAE30\uB85D(\uB85C\uADF8\uC778 \uAE30\uB85D)"), React.createElement("td", null, "\uD1B5\uC2E0\uBE44\uBC00\uBCF4\uD638\uBC95"), React.createElement("td", null, "3\uAC1C\uC6D4"))))), React.createElement("h2", {
    id: "pv4"
  }, "4. \uC81C3\uC790 \uC81C\uACF5"), React.createElement("p", null, "\uD68C\uC0AC\uB294 \uD68C\uC6D0\uC758 \uAC1C\uC778\uC815\uBCF4\uB97C \uC81C1\uD56D\uC758 \uBAA9\uC801 \uBC94\uC704 \uC548\uC5D0\uC11C\uB9CC \uCC98\uB9AC\uD558\uBA70, \uD68C\uC6D0\uC758 \uB3D9\uC758 \uC5C6\uC774 \uC81C3\uC790\uC5D0\uAC8C \uC81C\uACF5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB2E4\uB9CC \uBC95\uB839\uC5D0 \uD2B9\uBCC4\uD55C \uADDC\uC815\uC774 \uC788\uAC70\uB098 \uC218\uC0AC\uAE30\uAD00\uC774 \uBC95\uB839\uC5D0 \uC815\uD574\uC9C4 \uC808\uCC28\uC5D0 \uB530\uB77C \uC694\uAD6C\uD558\uB294 \uACBD\uC6B0\uC5D0\uB294 \uC608\uC678\uB85C \uD569\uB2C8\uB2E4."), React.createElement("h2", {
    id: "pv5"
  }, "5. \uCC98\uB9AC \uC704\uD0C1 \uBC0F \uAD6D\uC678 \uC774\uC804"), React.createElement("p", null, "\uD68C\uC0AC\uB294 \uC6D0\uD65C\uD55C \uC11C\uBE44\uC2A4 \uC81C\uACF5\uC744 \uC704\uD574 \uB2E4\uC74C\uACFC \uAC19\uC774 \uAC1C\uC778\uC815\uBCF4 \uCC98\uB9AC \uC5C5\uBB34\uB97C \uC704\uD0C1\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4."), React.createElement("div", {
    className: "mn-tbl"
  }, React.createElement("table", null, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uC218\uD0C1\uC790"), React.createElement("th", null, "\uC704\uD0C1 \uC5C5\uBB34"), React.createElement("th", null, "\uBCF4\uAD00 \uC704\uCE58"))), React.createElement("tbody", null, React.createElement("tr", null, React.createElement("td", null, "Supabase Inc."), React.createElement("td", null, "\uD68C\uC6D0 \uC778\uC99D, \uB370\uC774\uD130\uBCA0\uC774\uC2A4 \uC800\uC7A5 \uBC0F \uC6B4\uC601"), React.createElement("td", null, React.createElement(PH, null, "[\uBCF4\uAD00 \uC9C0\uC5ED]"))), React.createElement("tr", null, React.createElement("td", null, "GitHub, Inc."), React.createElement("td", null, "\uC11C\uBE44\uC2A4 \uD654\uBA74(\uC6F9\uD398\uC774\uC9C0) \uD638\uC2A4\uD305"), React.createElement("td", null, "\uBBF8\uAD6D \uB4F1")), React.createElement("tr", null, React.createElement("td", null, React.createElement(PH, null, "[\uACB0\uC81C\uB300\uD589\uC0AC]")), React.createElement("td", null, "\uACB0\uC81C \uCC98\uB9AC \uBC0F \uC815\uAE30\uACB0\uC81C"), React.createElement("td", null, "\uAD6D\uB0B4"))))), React.createElement("p", null, "\uAD6D\uC678\uC5D0 \uC788\uB294 \uC218\uD0C1\uC790\uC5D0\uAC8C \uCC98\uB9AC\uB97C \uC704\uD0C1\uD558\uB294 \uACBD\uC6B0, \uC774\uC804\uB418\uB294 \uD56D\uBAA9\uC740 \uC81C1\uD56D\uC758 \uC815\uBCF4\uC774\uBA70 \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uC744 \uD1B5\uD574 \uC11C\uBE44\uC2A4 \uC774\uC6A9 \uC2DC\uC810\uC5D0 \uC804\uC1A1\uB429\uB2C8\uB2E4. \uD68C\uC6D0\uC740 \uAD6D\uC678 \uC774\uC804\uC744 \uAC70\uBD80\uD560 \uC218 \uC788\uC73C\uB098, \uC774 \uACBD\uC6B0 \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC774 \uC81C\uD55C\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4."), React.createElement("h2", {
    id: "pv6"
  }, "6. \uC815\uBCF4\uC8FC\uCCB4\uC758 \uAD8C\uB9AC\uC640 \uD589\uC0AC \uBC29\uBC95"), React.createElement("ul", null, React.createElement("li", null, "\uD68C\uC6D0\uC740 \uC5B8\uC81C\uB4E0\uC9C0 \uC790\uC2E0\uC758 \uAC1C\uC778\uC815\uBCF4 \uC5F4\uB78C, \uC815\uC815, \uC0AD\uC81C, \uCC98\uB9AC \uC815\uC9C0\uB97C \uC694\uAD6C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."), React.createElement("li", null, "\uC694\uCCAD\uC740 \uC11C\uBE44\uC2A4 \uB0B4 \uC0AC\uC6A9\uC790 \uBA54\uB274 \uB610\uB294 \uC81C10\uD56D\uC758 \uAC1C\uC778\uC815\uBCF4 \uBCF4\uD638\uCC45\uC784\uC790\uC5D0\uAC8C \uC11C\uBA74\xB7\uC774\uBA54\uC77C\uB85C \uD560 \uC218 \uC788\uC73C\uBA70, \uD68C\uC0AC\uB294 \uC9C0\uCCB4 \uC5C6\uC774 \uC870\uCE58\uD569\uB2C8\uB2E4."), React.createElement("li", null, "\uB300\uB9AC\uC778\uC744 \uD1B5\uD574 \uC694\uCCAD\uD558\uB294 \uACBD\uC6B0 \uC704\uC784\uC7A5\uC744 \uC81C\uCD9C\uD574\uC57C \uD569\uB2C8\uB2E4."), React.createElement("li", null, "\uBC95\uB839\uC5D0\uC11C \uBCF4\uC874\uC744 \uC815\uD55C \uC815\uBCF4\uB294 \uC0AD\uC81C\uB97C \uC694\uAD6C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.")), React.createElement("h2", {
    id: "pv7"
  }, "7. \uD30C\uAE30 \uC808\uCC28 \uBC0F \uBC29\uBC95"), React.createElement("ul", null, React.createElement("li", null, "\uBCF4\uC720 \uAE30\uAC04\uC774 \uC9C0\uB098\uAC70\uB098 \uBAA9\uC801\uC774 \uB2EC\uC131\uB41C \uAC1C\uC778\uC815\uBCF4\uB294 \uC9C0\uCCB4 \uC5C6\uC774 \uD30C\uAE30\uD569\uB2C8\uB2E4."), React.createElement("li", null, "\uBC95\uB839\uC5D0 \uB530\uB77C \uBCF4\uC874\uD558\uB294 \uC815\uBCF4\uB294 \uBCC4\uB3C4\uB85C \uBD84\uB9AC\uD558\uC5EC \uBCF4\uAD00\uD558\uACE0, \uBCF4\uC874 \uAE30\uAC04\uC774 \uB05D\uB098\uBA74 \uD30C\uAE30\uD569\uB2C8\uB2E4."), React.createElement("li", null, "\uC804\uC790 \uD30C\uC77C\uC740 \uBCF5\uAD6C\uD560 \uC218 \uC5C6\uB294 \uBC29\uBC95\uC73C\uB85C \uC0AD\uC81C\uD558\uACE0, \uC885\uC774 \uBB38\uC11C\uB294 \uBD84\uC1C4\uD558\uAC70\uB098 \uC18C\uAC01\uD569\uB2C8\uB2E4.")), React.createElement("h2", {
    id: "pv8"
  }, "8. \uC548\uC804\uC131 \uD655\uBCF4 \uC870\uCE58"), React.createElement("ul", null, React.createElement("li", null, "\uBE44\uBC00\uBC88\uD638\uB294 \uBCF5\uD638\uD654\uD560 \uC218 \uC5C6\uB294 \uBC29\uC2DD\uC73C\uB85C \uC554\uD638\uD654\uD558\uC5EC \uC800\uC7A5\uD569\uB2C8\uB2E4."), React.createElement("li", null, "\uBAA8\uB4E0 \uD1B5\uC2E0 \uAD6C\uAC04\uC744 HTTPS\uB85C \uC554\uD638\uD654\uD569\uB2C8\uB2E4."), React.createElement("li", null, "\uD68C\uC0AC(\uC0AC\uC5C5\uC7A5)\uBCC4\uB85C \uB370\uC774\uD130 \uC811\uADFC \uAD8C\uD55C\uC744 \uBD84\uB9AC\uD558\uC5EC, \uAC19\uC740 \uD68C\uC0AC \uAD6C\uC131\uC6D0\uB9CC \uD574\uB2F9 \uC790\uB8CC\uB97C \uC870\uD68C\uD560 \uC218 \uC788\uB3C4\uB85D \uC81C\uD55C\uD569\uB2C8\uB2E4."), React.createElement("li", null, "\uAC1C\uC778\uC815\uBCF4\uC5D0 \uC811\uADFC\uD558\uB294 \uB2F4\uB2F9\uC790\uB97C \uCD5C\uC18C\uD654\uD558\uACE0 \uC811\uADFC \uAE30\uB85D\uC744 \uAD00\uB9AC\uD569\uB2C8\uB2E4.")), React.createElement("h2", {
    id: "pv9"
  }, "9. \uC790\uB3D9 \uC218\uC9D1 \uC7A5\uCE58\uC758 \uC124\uCE58\xB7\uC6B4\uC601 \uBC0F \uAC70\uBD80"), React.createElement("p", null, "\uD68C\uC0AC\uB294 \uB85C\uADF8\uC778 \uC0C1\uD0DC \uC720\uC9C0\uC640 \uD654\uBA74 \uC124\uC815(\uC774\uBA54\uC77C \uC800\uC7A5, \uBA54\uB274 \uC21C\uC11C \uB4F1)\uC744 \uC704\uD574 \uBE0C\uB77C\uC6B0\uC800 \uC800\uC7A5\uC18C(\uCFE0\uD0A4 \uBC0F \uB85C\uCEEC \uC800\uC7A5\uC18C)\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uD68C\uC6D0\uC740 \uBE0C\uB77C\uC6B0\uC800 \uC124\uC815\uC5D0\uC11C \uC800\uC7A5\uC744 \uAC70\uBD80\uD558\uAC70\uB098 \uC0AD\uC81C\uD560 \uC218 \uC788\uC73C\uBA70, \uC774 \uACBD\uC6B0 \uB85C\uADF8\uC778 \uC720\uC9C0 \uB4F1 \uC77C\uBD80 \uAE30\uB2A5\uC744 \uC774\uC6A9\uD558\uAE30 \uC5B4\uB824\uC6B8 \uC218 \uC788\uC2B5\uB2C8\uB2E4."), React.createElement("h2", {
    id: "pv10"
  }, "10. \uAC1C\uC778\uC815\uBCF4 \uBCF4\uD638\uCC45\uC784\uC790"), React.createElement("div", {
    className: "mn-tbl"
  }, React.createElement("table", null, React.createElement("tbody", null, React.createElement("tr", null, React.createElement("th", null, "\uC131\uBA85"), React.createElement("td", null, React.createElement(PH, null, "[\uCC45\uC784\uC790 \uC774\uB984]"))), React.createElement("tr", null, React.createElement("th", null, "\uC9C1\uCC45"), React.createElement("td", null, React.createElement(PH, null, "[\uC9C1\uCC45]"))), React.createElement("tr", null, React.createElement("th", null, "\uC5F0\uB77D\uCC98"), React.createElement("td", null, React.createElement(PH, null, "[\uC804\uD654\uBC88\uD638]"))), React.createElement("tr", null, React.createElement("th", null, "\uC774\uBA54\uC77C"), React.createElement("td", null, React.createElement(PH, null, "[\uC774\uBA54\uC77C \uC8FC\uC18C]")))))), React.createElement("h2", {
    id: "pv11"
  }, "11. \uAD8C\uC775\uCE68\uD574 \uAD6C\uC81C \uBC29\uBC95"), React.createElement("p", null, "\uAC1C\uC778\uC815\uBCF4 \uCE68\uD574\uC5D0 \uB300\uD55C \uC2E0\uACE0\uB098 \uC0C1\uB2F4\uC774 \uD544\uC694\uD55C \uACBD\uC6B0 \uC544\uB798 \uAE30\uAD00\uC5D0 \uBB38\uC758\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."), React.createElement("ul", null, React.createElement("li", null, "\uAC1C\uC778\uC815\uBCF4\uBD84\uC7C1\uC870\uC815\uC704\uC6D0\uD68C: 1833-6972 (www.kopico.go.kr)"), React.createElement("li", null, "\uAC1C\uC778\uC815\uBCF4\uCE68\uD574\uC2E0\uACE0\uC13C\uD130: \uAD6D\uBC88 \uC5C6\uC774 118 (privacy.kisa.or.kr)"), React.createElement("li", null, "\uB300\uAC80\uCC30\uCCAD: \uAD6D\uBC88 \uC5C6\uC774 1301 (www.spo.go.kr)"), React.createElement("li", null, "\uACBD\uCC30\uCCAD: \uAD6D\uBC88 \uC5C6\uC774 182 (ecrm.police.go.kr)")), React.createElement("h2", {
    id: "pv12"
  }, "12. \uBC29\uCE68\uC758 \uBCC0\uACBD"), React.createElement("p", null, "\uC774 \uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68\uC740 ", React.createElement(PH, null, "[\uC2DC\uD589\uC77C: 2026\uB144 \u25CB\uC6D4 \u25CB\uC77C]"), "\uBD80\uD130 \uC801\uC6A9\uB429\uB2C8\uB2E4. \uB0B4\uC6A9\uC774 \uCD94\uAC00\xB7\uC0AD\uC81C\xB7\uC218\uC815\uB418\uB294 \uACBD\uC6B0 \uC2DC\uD589 7\uC77C \uC804\uBD80\uD130 \uC11C\uBE44\uC2A4 \uACF5\uC9C0\uC0AC\uD56D\uC744 \uD1B5\uD574 \uC54C\uB9BD\uB2C8\uB2E4.")), React.createElement("div", {
    className: "mn-doc-foot"
  }, React.createElement("button", {
    type: "button",
    className: "mn-btn",
    onClick: onBack
  }, "\uD655\uC778"))));
}
function LoginCard() {
  var _t$palette, _t$palette2, _t$palette3;
  var _useTweaks = useTweaks(TWEAK_DEFAULTS),
    _useTweaks2 = _slicedToArray(_useTweaks, 2),
    t = _useTweaks2[0],
    setTweak = _useTweaks2[1];
  useEffect(function () {
    if (LG_VARIANT) document.body.classList.add("is-split");
  }, []);
  var lgQ = new URLSearchParams(window.location.search);
  var _useState71 = useState(function () {
      var q = lgQ.get("email");
      if (q) return q;
      try {
        return localStorage.getItem(LG_SAVED_ID) || "";
      } catch (e) {
        return "";
      }
    }),
    _useState72 = _slicedToArray(_useState71, 2),
    id = _useState72[0],
    setId = _useState72[1];
  var _useState73 = useState(""),
    _useState74 = _slicedToArray(_useState73, 2),
    pw = _useState74[0],
    setPw = _useState74[1];
  var _useState75 = useState(function () {
      try {
        return localStorage.getItem(LG_SAVED_ID) != null;
      } catch (e) {
        return true;
      }
    }),
    _useState76 = _slicedToArray(_useState75, 2),
    remember = _useState76[0],
    setRemember = _useState76[1];
  var _useState77 = useState(false),
    _useState78 = _slicedToArray(_useState77, 2),
    keep = _useState78[0],
    setKeep = _useState78[1];
  var _useState79 = useState(null),
    _useState80 = _slicedToArray(_useState79, 2),
    help = _useState80[0],
    setHelp = _useState80[1];
  var hashMode = function hashMode() {
    return location.hash === "#signup" ? "signup" : location.hash === "#company" ? "company" : "login";
  };
  var _useState81 = useState(function () {
      return (location.hash === "#login" || !location.hash) && /[?&]invite=/.test(location.search) ? "signup" : hashMode();
    }),
    _useState82 = _slicedToArray(_useState81, 2),
    mode = _useState82[0],
    setMode = _useState82[1];
  var _useState83 = useState(function () {
      return location.hash === "#privacy";
    }),
    _useState84 = _slicedToArray(_useState83, 2),
    privacyOpen = _useState84[0],
    setPrivacyOpen = _useState84[1];
  var _useState85 = useState(null),
    _useState86 = _slicedToArray(_useState85, 2),
    who = _useState86[0],
    setWho = _useState86[1];
  var goCompany = function goCompany(s) {
    setWho(s || null);
    setStatus(null);
    setNotice("");
    if (location.hash !== "#company") history.replaceState(null, "", location.pathname + location.search + "#company");
    setMode("company");
  };
  useEffect(function () {
    if (mode !== "company" || who) return;
    if (!window.nmAuth || !window.nmAuth.on) return;
    window.nmAuth.sync().then(function (s) {
      if (!s || !s.id) {
        history.replaceState(null, "", location.pathname + location.search);
        setMode("login");
        return;
      }
      if (s.companyId) {
        window.location.replace("dashboard.html");
        return;
      }
      setWho(s);
    })["catch"](function () {
      history.replaceState(null, "", location.pathname + location.search);
      setMode("login");
    });
  }, [mode]);
  var _useState87 = useState(mode === "signup"),
    _useState88 = _slicedToArray(_useState87, 2),
    signupSeen = _useState88[0],
    setSignupSeen = _useState88[1];
  useEffect(function () {
    if (mode === "signup") setSignupSeen(true);
  }, [mode]);
  useEffect(function () {
    var fn = function fn() {
      return setMode(hashMode());
    };
    window.addEventListener("hashchange", fn);
    return function () {
      return window.removeEventListener("hashchange", fn);
    };
  }, []);
  var goPrivacy = function goPrivacy(e) {
    e && e.preventDefault();
    setPrivacyOpen(true);
  };
  var closePrivacy = function closePrivacy() {
    setPrivacyOpen(false);
    if (location.hash === "#privacy") history.replaceState(null, "", location.pathname + location.search);
  };
  var goSignup = function goSignup(e) {
    e && e.preventDefault();
    setStatus(null);
    setNotice("");
    if (location.hash !== "#signup") location.hash = "signup";else setMode("signup");
  };
  var goLogin = function goLogin(email) {
    if (email) setId(email);
    history.replaceState(null, "", location.pathname + location.search);
    setMode("login");
    setTimeout(function () {
      return idRef.current && idRef.current.focus();
    }, 60);
  };
  var _useState89 = useState(false),
    _useState90 = _slicedToArray(_useState89, 2),
    findOpen = _useState90[0],
    setFindOpen = _useState90[1];
  var _useState91 = useState(false),
    _useState92 = _slicedToArray(_useState91, 2),
    resetOpen = _useState92[0],
    setResetOpen = _useState92[1];
  var _useState93 = useState(function () {
      return lgQ.get("verified") === "1" ? "이메일 인증이 완료되었습니다. 로그인해 주세요." : "";
    }),
    _useState94 = _slicedToArray(_useState93, 2),
    notice = _useState94[0],
    setNotice = _useState94[1];
  var afterVerify = function afterVerify(s) {
    if (s.companyId) window.location.replace("dashboard.html");else goCompany(s);
  };
  useEffect(function () {
    var h = location.hash,
      q = lgQ;
    if (/error_code=otp_expired|error=access_denied/.test(h)) {
      history.replaceState(null, "", location.pathname);
      setNotice("인증 링크가 만료됐거나 이미 사용됐어요. 로그인해 보시고, 안 되면 회원가입에서 메일을 다시 받아 주세요.");
      return;
    }
    if (!(q.get("verified") === "1" || /access_token=|type=signup/.test(h) || q.get("code"))) return;
    if (!window.nmAuth || !window.nmAuth.adopt) return;
    window.nmAuth.adopt().then(function (s) {
      if (s && s.id) afterVerify(s);
    })["catch"](function () {});
  }, []);
  var _useState95 = useState(function () {
      var k = new URLSearchParams(window.location.search).get("social");
      return LG_SOCIAL.find(function (s) {
        return s.key === k;
      }) || null;
    }),
    _useState96 = _slicedToArray(_useState95, 2),
    social = _useState96[0],
    setSocial = _useState96[1];
  var _useState97 = useState(function () {
      return !!(window.nmAuth && window.nmAuth.recovery);
    }),
    _useState98 = _slicedToArray(_useState97, 2),
    newPwOpen = _useState98[0],
    setNewPwOpen = _useState98[1];
  useEffect(function () {
    var fn = function fn() {
      return setNewPwOpen(true);
    };
    window.addEventListener("nonamed:recovery", fn);
    return function () {
      return window.removeEventListener("nonamed:recovery", fn);
    };
  }, []);
  useEffect(function () {
    if (window.nmAuth && window.nmAuth.recovery) return;
    var s = null;
    try {
      s = JSON.parse(localStorage.getItem(LG_SESSION));
    } catch (e) {}
    if (!(s && s.keep && (!s.exp || s.exp > Date.now()))) return;
    if (!window.nmAuth || !window.nmAuth.on) return;
    window.nmAuth.getSession().then(function (ss) {
      return ss ? window.nmAuth.sync() : null;
    }).then(function (s2) {
      if (!s2 || !s2.id) return;
      if (s2.companyId) window.location.replace("dashboard.html");else goCompany(s2);
    })["catch"](function () {});
  }, []);
  var _useState99 = useState(false),
    _useState100 = _slicedToArray(_useState99, 2),
    showPw = _useState100[0],
    setShowPw = _useState100[1];
  var _useState101 = useState(false),
    _useState102 = _slicedToArray(_useState101, 2),
    capsLock = _useState102[0],
    setCapsLock = _useState102[1];
  var _useState103 = useState(false),
    _useState104 = _slicedToArray(_useState103, 2),
    submitting = _useState104[0],
    setSubmitting = _useState104[1];
  var _useState105 = useState(null),
    _useState106 = _slicedToArray(_useState105, 2),
    status = _useState106[0],
    setStatus = _useState106[1];
  var _useState107 = useState(""),
    _useState108 = _slicedToArray(_useState107, 2),
    errMsg = _useState108[0],
    setErrMsg = _useState108[1];
  var _useState109 = useState(null),
    _useState110 = _slicedToArray(_useState109, 2),
    focused = _useState110[0],
    setFocused = _useState110[1];
  var idRef = useRef(null);
  useEffect(function () {
    var _idRef$current;
    (_idRef$current = idRef.current) === null || _idRef$current === void 0 || _idRef$current.focus();
  }, []);
  var _useState111 = useState(0),
    _useState112 = _slicedToArray(_useState111, 2),
    tick = _useState112[1];
  var lockInfo = function () {
    var f = lgFails()[id.trim()];
    return f && f.until && f.until > Date.now() ? f : null;
  }();
  useEffect(function () {
    if (!lockInfo) return;
    var i = setInterval(function () {
      return tick(function (n) {
        return n + 1;
      });
    }, 1000);
    return function () {
      return clearInterval(i);
    };
  }, [!!lockInfo]);
  var lockLeft = lockInfo ? Math.ceil((lockInfo.until - Date.now()) / 1000) : 0;
  var accent = ((_t$palette = t.palette) === null || _t$palette === void 0 ? void 0 : _t$palette[0]) || "#D97757";
  var ink = ((_t$palette2 = t.palette) === null || _t$palette2 === void 0 ? void 0 : _t$palette2[1]) || "#1F1A14";
  var card = ((_t$palette3 = t.palette) === null || _t$palette3 === void 0 ? void 0 : _t$palette3[2]) || "#FBF8F2";
  var _useState113 = useState(function () {
      return new Date();
    }),
    _useState114 = _slicedToArray(_useState113, 2),
    now = _useState114[0],
    setNow = _useState114[1];
  useEffect(function () {
    var i = setInterval(function () {
      return setNow(new Date());
    }, 1000);
    return function () {
      return clearInterval(i);
    };
  }, []);
  var hh = String(now.getHours()).padStart(2, "0");
  var mm = String(now.getMinutes()).padStart(2, "0");
  var ss = String(now.getSeconds()).padStart(2, "0");
  var date = "".concat(now.getFullYear(), ".").concat(String(now.getMonth() + 1).padStart(2, "0"), ".").concat(String(now.getDate()).padStart(2, "0"));
  var dow = ["일", "월", "화", "수", "목", "금", "토"][now.getDay()];
  var onKey = function onKey(e) {
    if (e.getModifierState) setCapsLock(e.getModifierState("CapsLock"));
  };
  var submit = function () {
    var _ref22 = _asyncToGenerator(_regenerator().m(function _callee6(e) {
      var email, _idRef$current2, pwN, ses, _t6;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            e.preventDefault();
            if (!submitting) {
              _context6.n = 1;
              break;
            }
            return _context6.a(2);
          case 1:
            setErrMsg("");
            setNotice("");
            email = id.trim();
            if (email) {
              _context6.n = 2;
              break;
            }
            setStatus("error");
            setErrMsg("이메일을 입력해 주세요.");
            (_idRef$current2 = idRef.current) === null || _idRef$current2 === void 0 || _idRef$current2.focus();
            return _context6.a(2);
          case 2:
            pwN = nmHanToEng(pw);
            if (!(pwN.length < 6)) {
              _context6.n = 3;
              break;
            }
            setStatus("error");
            setErrMsg("비밀번호를 입력해 주세요.");
            return _context6.a(2);
          case 3:
            if (!(!window.nmAuth || !window.nmAuth.on)) {
              _context6.n = 4;
              break;
            }
            setStatus("error");
            setErrMsg("서버 설정(supabase-config.js)이 비어 있습니다.");
            return _context6.a(2);
          case 4:
            setSubmitting(true);
            setStatus(null);
            _context6.p = 5;
            _context6.n = 6;
            return window.nmAuth.signIn(email, pwN, keep);
          case 6:
            ses = _context6.v;
            try {
              if (remember) localStorage.setItem(LG_SAVED_ID, email);else localStorage.removeItem(LG_SAVED_ID);
              localStorage.removeItem(LG_SAVED_CO);
            } catch (x) {}
            if (!(!ses || !ses.companyId)) {
              _context6.n = 7;
              break;
            }
            setSubmitting(false);
            setPw("");
            goCompany(ses);
            return _context6.a(2);
          case 7:
            setStatus("success");
            setSubmitting(false);
            setTimeout(function () {
              window.location.href = "dashboard.html";
            }, 600);
            _context6.n = 9;
            break;
          case 8:
            _context6.p = 8;
            _t6 = _context6.v;
            setStatus("error");
            setErrMsg(window.nmAuth.errMsg(_t6));
            setSubmitting(false);
          case 9:
            return _context6.a(2);
        }
      }, _callee6, null, [[5, 8]]);
    }));
    return function submit(_x5) {
      return _ref22.apply(this, arguments);
    };
  }();
  var eyeOpen = React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }), React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "2.6",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }));
  var eyeOff = React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M3 12s3.5-6.5 9-6.5c1.8 0 3.3.6 4.6 1.4M21 12s-3.5 6.5-9 6.5c-1.8 0-3.3-.6-4.6-1.4M4 4l16 16",
    stroke: "currentColor",
    strokeWidth: "1.4",
    strokeLinecap: "round"
  }));
  return React.createElement("div", {
    className: "mn-page"
  }, React.createElement("header", {
    className: "mn-top"
  }, React.createElement("a", {
    href: "index.html",
    className: "mn-logo",
    "aria-label": "nonamed \uCC98\uC74C \uD654\uBA74"
  }, "n.", function () {
    try {
      var c = localStorage.getItem("hana.lastCompany");
      return c ? React.createElement("span", {
        className: "mn-co"
      }, c) : null;
    } catch (e) {
      return null;
    }
  }())), React.createElement("main", {
    className: "mn-main" + (mode === "company" && who ? " is-hub" : "")
  }, signupSeen ? React.createElement("div", {
    hidden: mode !== "signup",
    style: {
      width: "100%",
      display: mode === "signup" ? "flex" : "none",
      justifyContent: "center"
    }
  }, React.createElement(SignupCard, {
    initialEmail: /@/.test(id) ? id.trim() : "",
    onLogin: goLogin,
    onPrivacy: goPrivacy,
    onVerified: afterVerify
  })) : null, mode === "company" ? who ? React.createElement(CompanyCard, {
    who: who,
    onHelp: function onHelp() {
      return setHelp("call");
    },
    onDone: function onDone() {
      setStatus("success");
      setTimeout(function () {
        window.location.href = "dashboard.html";
      }, 600);
    }
  }) : React.createElement("div", {
    className: "mn-card mn-sent",
    role: "status"
  }, React.createElement("div", {
    className: "mn-ring"
  })) : null, mode !== "login" ? null : React.createElement("form", {
    key: "login",
    className: "mn-card mn-swap",
    onSubmit: submit,
    onKeyUp: onKey,
    onKeyDown: onKey,
    noValidate: true
  }, React.createElement("h1", {
    className: "mn-h"
  }, "\uB85C\uADF8\uC778"), React.createElement("div", {
    className: "mn-fields"
  }, React.createElement("label", {
    className: "mn-fld"
  }, "\uC774\uBA54\uC77C", React.createElement("input", {
    ref: idRef,
    className: "mn-in",
    type: "email",
    inputMode: "email",
    autoComplete: "username email",
    placeholder: "you@example.com",
    spellCheck: false,
    value: id,
    onChange: function onChange(e) {
      setId(e.target.value);
      if (status === 'error') setStatus(null);
    }
  })), React.createElement("label", {
    className: "mn-fld"
  }, "\uBE44\uBC00\uBC88\uD638", React.createElement("span", {
    className: "mn-pw"
  }, React.createElement("input", {
    className: "mn-in",
    type: showPw ? "text" : "password",
    autoComplete: "current-password",
    value: pw,
    onChange: function onChange(e) {
      setPw(e.target.value);
      if (status === 'error') setStatus(null);
    }
  }), React.createElement("button", {
    type: "button",
    className: "mn-eye",
    onClick: function onClick() {
      return setShowPw(function (s) {
        return !s;
      });
    },
    "aria-label": showPw ? "비밀번호 숨기기" : "비밀번호 표시"
  }, showPw ? eyeOff : eyeOpen))), capsLock ? React.createElement("div", {
    className: "mn-hint"
  }, "Caps Lock\uC774 \uCF1C\uC838 \uC788\uC2B5\uB2C8\uB2E4.") : null, nmHasHan(pw) ? React.createElement("div", {
    className: "mn-hint"
  }, NM_HAN_HINT) : null, status === 'error' ? React.createElement("div", {
    className: "mn-hint is-err",
    role: "alert"
  }, errMsg) : null, notice ? React.createElement("div", {
    className: "mn-hint is-ok",
    role: "status"
  }, notice) : null), React.createElement("div", {
    className: "mn-opts"
  }, React.createElement("label", {
    className: "mn-chk"
  }, React.createElement("input", {
    type: "checkbox",
    checked: remember,
    onChange: function onChange() {
      return setRemember(function (r) {
        return !r;
      });
    }
  }), "\uC774\uBA54\uC77C \uC800\uC7A5"), React.createElement("label", {
    className: "mn-chk",
    title: "\uC774 \uAE30\uAE30\uC5D0\uC11C 30\uC77C\uAC04 \uB85C\uADF8\uC778 \uC720\uC9C0"
  }, React.createElement("input", {
    type: "checkbox",
    checked: keep,
    onChange: function onChange() {
      return setKeep(function (k) {
        return !k;
      });
    }
  }), "\uB85C\uADF8\uC778 \uC720\uC9C0")), React.createElement("button", {
    type: "submit",
    className: "mn-btn" + (status === 'success' ? " is-ok" : ""),
    disabled: submitting || status === 'success'
  }, status === 'success' ? "로그인 완료" : submitting ? "확인 중…" : "로그인"), React.createElement("nav", {
    className: "mn-links",
    "aria-label": "\uACC4\uC815"
  }, React.createElement("a", {
    href: "#signup",
    className: "is-strong",
    onClick: goSignup
  }, "\uD68C\uC6D0\uAC00\uC785"), React.createElement("span", {
    className: "mn-sep",
    "aria-hidden": "true"
  }), React.createElement("a", {
    href: "#",
    onClick: function onClick(e) {
      e.preventDefault();
      setResetOpen(true);
    }
  }, "\uBE44\uBC00\uBC88\uD638 \uC7AC\uC124\uC815"), React.createElement("span", {
    className: "mn-sep",
    "aria-hidden": "true"
  }), React.createElement("a", {
    href: "#privacy",
    className: "is-strong",
    onClick: goPrivacy
  }, "\uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68")))), React.createElement("footer", {
    className: "mn-foot"
  }, React.createElement("nav", {
    "aria-label": "\uACE0\uAC1D \uC9C0\uC6D0",
    className: "mn-help"
  }, LG_HELP.map(function (h) {
    return React.createElement("button", {
      key: h.key,
      type: "button",
      onClick: function onClick() {
        return setHelp(h.key);
      }
    }, h.label);
  })), React.createElement("span", null, "v4.2.1")), privacyOpen ? React.createElement(PrivacyCard, {
    onBack: closePrivacy
  }) : null, help ? React.createElement(HelpModal, {
    kind: help,
    email: id.trim(),
    onClose: function onClose() {
      return setHelp(null);
    }
  }) : null, resetOpen ? React.createElement(ResetPwModal, {
    initialId: id.trim(),
    onClose: function onClose() {
      return setResetOpen(false);
    }
  }) : null, newPwOpen ? React.createElement(NewPwModal, {
    onClose: function onClose() {
      setNewPwOpen(false);
      history.replaceState(null, "", location.pathname);
    },
    onDone: function onDone() {
      setNewPwOpen(false);
      history.replaceState(null, "", location.pathname);
      setPw("");
      setStatus(null);
      setNotice("비밀번호가 변경되었습니다. 새 비밀번호로 로그인해 주세요.");
      if (window.nmAuth && window.nmAuth.sb) window.nmAuth.sb.auth.signOut({
        scope: "local"
      })["catch"](function () {});
    }
  }) : null, status === 'success' ? React.createElement("div", {
    className: "mn-done",
    role: "status"
  }, React.createElement("div", {
    className: "mn-ring"
  }), "\uB300\uC2DC\uBCF4\uB4DC\uB85C \uC774\uB3D9\uD569\uB2C8\uB2E4\u2026") : null);
}
var css = "\n/* \uBD84\uD560 \uB808\uC774\uC544\uC6C3 (\uC2DC\uC548 A/B/C) */\nbody.is-split{ background:var(--bg) !important; }\nbody.is-split::before, body.is-split .brandbar, body.is-split .footbar{ display:none; }\nbody.is-split .stage{ display:block; padding:0; min-height:100vh; }\n.wrap.is-split{ display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,1fr); min-height:100vh; width:100%; place-items:stretch; }\n.wrap.is-split > .card{ grid-column:2; grid-row:1; align-self:center; justify-self:center; max-width:calc(100% - 48px); background:transparent; box-shadow:none; border:0; padding:24px 8px; }\n.wrap.is-split > .card .card-brand{ flex-direction:column; align-items:flex-start; gap:6px; width:100%; max-width:340px; }\n.wrap.is-split > .card .card-brand .logo-mark{ display:none; }\n.wrap.is-split > .card .cb-title{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:28px; font-weight:700; letter-spacing:-.02em; }\n.wrap.is-split > .card .cb-sub{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:13px; letter-spacing:0; text-transform:none; color:var(--ink-2); }\n.wrap.is-split .hint-demo{ position:static; transform:none; margin-top:6px; }\n.lart{ grid-column:1; grid-row:1; position:relative; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between; padding:44px 52px; min-height:100vh; }\n.lart-top{ display:flex; align-items:center; gap:10px; font-size:15px; position:relative; z-index:1; }\n.lart-mark{ width:34px; height:34px; overflow:visible; }\n.lart-mid{ position:relative; z-index:1; display:flex; flex-direction:column; gap:28px; max-width:460px; }\n.lart-h{ margin:0; font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:clamp(34px,3.6vw,52px); line-height:1.22; letter-spacing:-.01em; text-wrap:balance; }\n.lart-p{ margin:0; font-size:15px; }\n.lart-list{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:14px; }\n.lart-list li{ display:grid; grid-template-columns:72px minmax(0,1fr); gap:14px; font-size:14px; padding-top:14px; }\n.lart-list b{ font-weight:600; }\n.lart-foot{ position:relative; z-index:1; display:flex; justify-content:space-between; font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; letter-spacing:0; }\n/* A \u2014 \uC789\uD06C */\n.lart-a{ background:var(--ink); color:#F0F0F0; }\n.lart-a .lart-mark g{ stroke:#F0F0F0; }\n.lart-a .lart-list li{ border-top:1px solid rgba(240,240,240,.18); }\n.lart-a .lart-list span, .lart-a .lart-foot{ color:rgba(240,240,240,.62); }\n.lart-a .lart-list b{ color:var(--accent); }\n/* B \u2014 \uC885\uC774 */\n.lart-b{ background:var(--bg-2); color:var(--ink); border-right:1px solid rgba(31,26,20,.1); }\n.lart-b .lart-list li{ border-top:1px solid rgba(31,26,20,.14); }\n.lart-b .lart-list span, .lart-b .lart-foot{ color:var(--ink-2); }\n.lart-b .lart-h{ color:var(--ink); }\n.lart-bigmark{ position:absolute; right:-18%; bottom:-14%; width:78%; height:auto; overflow:visible; opacity:.16; z-index:0; }\n.lart-bigmark g{ stroke:var(--accent); }\n/* C \u2014 \uD14C\uB77C\uCF54\uD0C0 */\n.lart-c{ background:var(--accent); color:var(--ink); }\n.lart-c .lart-p, .lart-c .lart-foot{ color:color-mix(in oklab, var(--ink) 78%, transparent); }\n.lart-word{ position:absolute; left:40px; right:40px; bottom:62px; z-index:0; font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:clamp(72px,10vw,156px); line-height:.9; letter-spacing:-.04em; color:color-mix(in oklab, var(--ink) 16%, transparent); white-space:nowrap; overflow:hidden; }\n@media (max-width:900px){\n  .wrap.is-split{ grid-template-columns:1fr; }\n  .lart{ min-height:0; padding:28px 28px 24px; gap:22px; }\n  .lart-list, .lart-bigmark, .lart-word, .lart-foot{ display:none; }\n  .lart-h{ font-size:28px; }\n  .wrap.is-split > .card{ grid-column:1; grid-row:2; padding:32px 8px 56px; }\n}\n";
var cssBase = "\n.wrap{\n  position:relative;\n  display:grid;place-items:center;\n  width:100%;\n  word-break: keep-all;\n  overflow-wrap: break-word;\n}\n\n/* decorative feathered orbit */\n.orbit{\n  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);\n  z-index:0;pointer-events:none;\n}\n.orbit > g{ transform-origin: 50% 50%; transform-box: fill-box; }\n.orbit-solid       { animation: spinA 240s linear infinite; transform-origin:50% 50%; transform-box: view-box; }\n.orbit-feather-a   { animation: spinA 140s linear infinite; transform-origin:50% 50%; transform-box: view-box; }\n.orbit-feather-b   { animation: spinB 180s linear infinite; transform-origin:50% 50%; transform-box: view-box; }\n.orbit-accent      { animation: spinA 320s linear infinite; transform-origin:50% 50%; transform-box: view-box; }\n@keyframes spinA { to { transform: rotate(360deg); } }\n@keyframes spinB { to { transform: rotate(-360deg); } }\n\n/* circle / rounded card */\n.card{\n  position:relative;z-index:2;\n  background:var(--card);\n  border:1px solid rgba(31,26,20,.55);\n  box-shadow:\n    0 0 0 6px rgba(250,250,250,.7),\n    0 30px 80px -20px rgba(31,26,20,.18),\n    0 8px 24px -8px rgba(31,26,20,.10);\n  display:flex;flex-direction:column;align-items:center;justify-content:center;\n  gap:22px;\n  padding: 56px clamp(40px, 8%, 80px);\n  transition: border-radius .5s cubic-bezier(.6,.2,.2,1), transform .35s ease, box-shadow .35s ease;\n}\n.card-circle{ border-radius: 50%; aspect-ratio: 1/1; }\n.card-rounded{ border-radius: 36px; padding: 56px 56px 44px; }\n.card.is-success{ transform: scale(.985); }\n\n/* brand inside card */\n.card-brand{\n  display:flex;align-items:center;gap:12px;\n}\n.logo-mark{\n  width:38px;height:38px;display:block;\n  overflow:visible;\n}\n.card-brand-text .cb-title{\n  font-weight:700;font-size:18px;letter-spacing:-0.01em;\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n}\n.card-brand-text .cb-sub{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;font-size:9.5px;\n  letter-spacing:0;color:var(--ink-3);margin-top:2px;\n}\n\n/* fields */\n.fields{ display:flex;flex-direction:column;gap:10px;width:100%;max-width:340px; }\n.field{\n  position:relative;display:flex;align-items:center;\n  border-radius: var(--r-input);\n  background: rgba(31,26,20,.04);\n  border:1px solid transparent;\n  transition: background .2s, border-color .2s, box-shadow .2s;\n  padding: 0 14px 0 16px;height:48px;\n}\n.field.is-focus{\n  background:#fff;\n  border-color: var(--ink);\n  box-shadow: 0 0 0 4px rgba(31,26,20,.06);\n}\n.field-label{\n  position:absolute;left:18px;top:50%;transform:translateY(-50%);\n  font-size:14px;color:var(--ink-3);pointer-events:none;\n  transition: transform .18s ease, font-size .18s ease, color .18s ease, top .18s ease;\n}\n.field.is-focus .field-label,\n.field.is-filled .field-label{\n  top:9px;transform:none;font-size:10px;color:var(--ink-2);\n  letter-spacing:0;font-weight:500;\n}\n.field input{\n  appearance:none;border:0;outline:0;background:transparent;\n  width:100%;height:100%;padding: 14px 0 0 0;\n  font: 500 14.5px Inter,\"Noto Sans KR\",sans-serif;\n  color:var(--ink);letter-spacing:.005em;\n}\n.field input::placeholder{ color: rgba(31,26,20,.25); }\n.field.is-focus input::placeholder{ color: rgba(31,26,20,.32); }\n.field:not(.is-focus):not(.is-filled) input::placeholder{ color: transparent; }\n\n.field-clear, .field-eye{\n  appearance:none;border:0;background:transparent;\n  width:24px;height:24px;border-radius:50%;\n  display:grid;place-items:center;color:var(--ink-3);\n  cursor:pointer;flex-shrink:0;\n}\n.field-clear:hover, .field-eye:hover{ background: rgba(31,26,20,.08); color:var(--ink); }\n\n/* hints */\n.hint{\n  display:flex;align-items:center;gap:8px;\n  font-size:12px;padding:2px 4px;\n}\n.hint .dot{\n  width:6px;height:6px;border-radius:50%;background:currentColor;\n}\n.hint-warn{ color: oklch(0.55 0.13 70); }\n.hint-err{ color: var(--bad); animation: shakey .35s ease; }\n@keyframes shakey{\n  0%,100%{transform:translateX(0)}\n  20%{transform:translateX(-4px)} 40%{transform:translateX(4px)}\n  60%{transform:translateX(-2px)} 80%{transform:translateX(2px)}\n}\n\n/* options row */\n.lg-privacy{ font-weight:600; color:var(--ink) !important; }\n.lg-help{ position:fixed; right:max(32px, 4vw); bottom:64px; z-index:5; display:flex; flex-direction:column; align-items:flex-end; gap:4px; }\n.lg-help-k{ font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); margin-bottom:4px; }\n.lg-help-b{ appearance:none; border:0; background:transparent; cursor:pointer; display:inline-flex; align-items:center; gap:10px; padding:7px 4px 7px 10px; border-radius:10px; font:500 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.lg-help-b svg{ color:var(--accent-ink, #8C3F22); flex:none; }\n.lg-help-b:hover{ background:rgba(31,26,20,.06); color:var(--ink); }\n.lg-help-b:focus-visible{ outline:2px solid var(--ink); outline-offset:2px; }\n.lg-steps-list{ margin:0; padding-left:20px; display:flex; flex-direction:column; gap:10px; font-size:13.5px; line-height:1.6; color:var(--ink-2); }\n.lg-steps-list b{ color:var(--ink); }\n.lg-steps-list kbd{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; border:1px solid rgba(31,26,20,.2); border-bottom-width:2px; border-radius:5px; padding:1px 6px; background:#fff; }\n.lg-ta{ height:auto; min-height:92px; padding:10px 13px; resize:vertical; line-height:1.5; }\n@media (max-width: 1100px){ .lg-help{ position:static; flex-direction:row; flex-wrap:wrap; justify-content:center; align-items:center; margin-top:20px; } .lg-help-k{ width:100%; text-align:center; } }\n.row-opts{\n  display:flex;align-items:center;justify-content:space-between;gap:12px;\n  width:100%;max-width:340px;font-size:12px;color:var(--ink-2);\n}\n.check{\n  appearance:none;border:0;background:transparent;color:var(--ink-2);\n  display:flex;align-items:center;gap:8px;cursor:pointer;font:inherit;\n  padding:0;\n}\n.check-box{\n  width:16px;height:16px;border-radius:6px;\n  border:1.2px solid var(--ink-2);\n  display:grid;place-items:center;color:var(--card);\n  transition: background .15s, border-color .15s;\n}\n.check.on .check-box{ background:var(--ink); border-color:var(--ink); }\n.row-links{ display:flex;align-items:center;gap:10px; }\n.lg-social{ width:100%; max-width:340px; display:flex; flex-direction:column; align-items:center; gap:8px; }\n.lg-social-k{ width:100%; display:flex; align-items:center; gap:10px; font-size:11px; color:var(--ink-3); white-space:nowrap; }\n.lg-social-k span{ flex:1; height:1px; background:rgba(31,26,20,.12); }\n.lg-social-row{ display:flex; gap:12px; }\n.lg-soc{ appearance:none; width:40px; height:40px; border-radius:50%; border:0; cursor:pointer; display:grid; place-items:center; font:800 15px Inter,\"Noto Sans KR\",sans-serif; box-shadow:0 2px 6px -2px rgba(31,26,20,.25); transition:transform .15s; }\n.lg-soc:hover{ transform:translateY(-1px); }\n.lg-soc.is-line{ box-shadow:inset 0 0 0 1px rgba(31,26,20,.16), 0 2px 6px -2px rgba(31,26,20,.18); }\n.lg-soc.is-sm{ width:30px; height:30px; font-size:12px; flex:none; cursor:default; }\n.lg-soc-badge{ display:flex; align-items:center; gap:10px; font-size:12.5px; color:var(--ink-2); }\n.lg-soc-badge em{ font-style:normal; color:var(--ink-3); font-size:11.5px; }\n.lg-links{ justify-content:center; font-size:12px; margin-top:-4px; }\n.lg-lock a{ color:inherit; text-decoration:underline; margin-left:6px; }\n.lg-ok{ color:#2F7D4F; } .lg-ok .dot{ background:#2F7D4F; }\n.lg-root{ position:fixed; inset:0; z-index:100; display:grid; place-items:center; padding:20px; }\n.lg-scrim{ position:absolute; inset:0; background:rgba(31,26,20,.38); backdrop-filter:blur(2px); }\n.lg-modal{ position:relative; width:min(420px,100%); background:var(--card); color:var(--ink); border-radius:20px; box-shadow:0 30px 80px -20px rgba(31,26,20,.45); display:flex; flex-direction:column; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.lg-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:22px 24px 6px; }\n.lg-title{ margin:0; font-size:18px; font-weight:700; letter-spacing:-.01em; }\n.lg-sub{ margin-top:4px; font-size:12.5px; color:var(--ink-2); text-wrap:pretty; }\n.lg-x{ appearance:none; border:0; background:transparent; color:var(--ink-3); width:30px; height:30px; border-radius:8px; cursor:pointer; display:grid; place-items:center; flex:none; }\n.lg-x:hover{ background:rgba(31,26,20,.06); color:var(--ink); }\n.lg-body{ padding:14px 24px 6px; display:flex; flex-direction:column; gap:12px; }\n.lg-form{ display:flex; flex-direction:column; gap:12px; }\n.lg-fld{ display:flex; flex-direction:column; gap:6px; }\n.lg-fld-k{ font-size:12px; font-weight:600; color:var(--ink-2); }\n.lg-row{ display:flex; gap:8px; align-items:center; }\n.lg-row .lg-inp{ flex:1; min-width:0; }\n.lg-inp{ height:42px; padding:0 14px; border:1px solid rgba(31,26,20,.16); border-radius:11px; background:#fff; font:500 14px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); outline:none; }\n.lg-inp:focus{ border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent); }\n.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:.02em; }\n.lg-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid rgba(31,26,20,.16); background:#fff; color:var(--ink); font:600 13.5px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; white-space:nowrap; }\n.lg-btn:hover{ border-color:rgba(31,26,20,.32); }\n.lg-btn.is-pri{ background:var(--ink); border-color:var(--ink); color:var(--card); }\n.lg-btn.is-pri:hover{ background:color-mix(in oklab, var(--ink) 86%, var(--accent)); }\n.lg-btn:disabled{ opacity:.4; cursor:not-allowed; }\n.lg-btn.is-sm{ height:42px; padding:0 14px; font-size:12.5px; }\n.lg-foot{ display:flex; justify-content:flex-end; gap:8px; padding:14px 24px 22px; }\n.lg-msg{ font-size:12px; color:var(--ink-3); }\n.lg-msg.is-err{ color:#B5462F; }\n.lg-msg.is-info{ background:color-mix(in oklab, var(--accent) 12%, #fff); color:var(--ink); padding:9px 12px; border-radius:10px; }\n.lg-timer{ font:600 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent); min-width:44px; text-align:right; }\n.lg-timer.is-warn{ color:#B5462F; }\n.lg-result{ background:#fff; border:1px solid rgba(31,26,20,.1); border-radius:12px; padding:12px 14px; display:flex; flex-direction:column; gap:8px; }\n.lg-result-k{ font-size:11px; color:var(--ink-3); font-weight:600; }\n.lg-result-row{ display:flex; align-items:baseline; justify-content:space-between; gap:12px; font-size:13px; }\n.lg-result-row b{ font-size:16px; }\n.lg-result-row span{ color:var(--ink-2); font-size:12px; }\n.lg-steps{ display:flex; align-items:center; gap:10px; font-size:12px; color:var(--ink-3); font-weight:600; }\n.lg-steps .is-on{ color:var(--ink); } .lg-steps .is-done{ color:var(--accent); }\n.lg-steps-line{ flex:1; height:1px; background:rgba(31,26,20,.14); }\n.row-links a{ color:var(--ink-2);text-decoration:none; }\n.row-links a:hover{ color:var(--ink);text-decoration:underline;text-underline-offset:3px; }\n.dotsep{ width:3px;height:3px;border-radius:50%;background:var(--ink-3); }\n\n/* submit */\n.submit{\n  appearance:none;border:0;cursor:pointer;\n  width:100%;max-width:340px;height:52px;\n  border-radius: 999px;\n  background: var(--ink);color:#fff;\n  font: 600 15px Inter,\"Noto Sans KR\",sans-serif;\n  letter-spacing:.01em;\n  display:flex;align-items:center;justify-content:center;gap:10px;\n  position:relative;overflow:hidden;\n  transition: transform .12s ease, background .2s ease, opacity .2s;\n}\n.submit::before{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;\n  background: radial-gradient(120% 200% at 0% 0%, rgba(255,255,255,.18), transparent 50%);\n  pointer-events:none;\n}\n.submit:hover{ background: #2a241c; transform: translateY(-1px); }\n.submit:active{ transform: translateY(0); }\n.submit:disabled{ cursor: default; }\n.submit.is-loading .submit-arrow{\n  animation: pulse 1s ease-in-out infinite;\n}\n@keyframes pulse{ 0%,100%{opacity:.4} 50%{opacity:1} }\n.submit.is-success{ background: var(--good); }\n.submit-arrow{ display:grid;place-items:center; }\n\n/* card footer */\n.card-foot{\n  font-size:12px;color:var(--ink-3);\n  display:flex;align-items:center;gap:8px;\n}\n.card-foot a{ color:var(--ink); text-decoration:none; font-weight:500; }\n.card-foot a:hover{ text-decoration:underline; text-underline-offset:3px; }\n\n.hint-demo{\n  position:absolute;bottom:-28px;left:50%;transform:translateX(-50%);\n  font-family:Inter,\"Noto Sans KR\",sans-serif;font-size:10px;\n  color:var(--ink-3);letter-spacing:0;\n  background:rgba(31,26,20,.04);padding:4px 10px;border-radius:999px;\n  white-space:nowrap;\n}\n\n/* side panels */\n.side{\n  position:absolute;z-index:2;\n  pointer-events:none;\n}\n.side-l{ left: max(40px, 6vw); top: 50%; transform: translateY(-50%); max-width: 320px; }\n.side-r{ right: max(40px, 6vw); top: 50%; transform: translateY(-50%); max-width: 240px;\n         display:flex;flex-direction:column;gap:14px;align-items:flex-end; }\n\n.kicker{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;font-size:11px;\n  letter-spacing:0;color:var(--ink-3);text-transform:uppercase;\n  margin-bottom:14px;\n}\n.hero{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-weight:700;font-size: clamp(28px, 2.6vw, 38px);\n  line-height:1.2;letter-spacing:-0.02em;color:var(--ink);\n  margin:0 0 14px 0;\n}\n.sub{\n  font-size:14px;line-height:1.55;color:var(--ink-2);\n  margin:0 0 26px 0;max-width: 260px;\n}\n.stats{\n  display:flex;flex-direction:column;gap:14px;\n  padding:18px 0;border-top:1px solid rgba(31,26,20,.12);\n}\n.stat{ display:flex;flex-direction:column;gap:2px; }\n.stat-k{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;font-size:10px;\n  letter-spacing:0;color:var(--ink-3);text-transform:uppercase;\n}\n.stat-v{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;font-weight:700;\n  font-size: 22px;color:var(--ink);letter-spacing:-0.01em;\n}\n.stat-sub{ font-size:11.5px;color:var(--ink-2); }\n\n.chip{\n  pointer-events:auto;\n  display:inline-flex;align-items:center;gap:8px;\n  background: rgba(250,250,250,.7);\n  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);\n  border:1px solid rgba(31,26,20,.14);\n  border-radius:999px;padding:7px 12px;\n  font-size:11.5px;color:var(--ink-2);\n}\n.chip-dot{\n  width:6px;height:6px;border-radius:50%;background: var(--good);\n  box-shadow:0 0 0 3px color-mix(in oklab, var(--good) 30%, transparent);\n  animation: blink 2s ease-in-out infinite;\n}\n@keyframes blink{ 50%{opacity:.45} }\n.chip-sep{ width:1px;height:10px;background:rgba(31,26,20,.18); }\n.chip-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif;color:var(--ink);\n  font-variant-numeric: tabular-nums;\n}\n.chip-mono .ss{ color:var(--ink-3); }\n.datechip{\n  background: var(--ink);color:#FBF8F2;\n  border-radius:18px;padding:12px 16px;\n  display:flex;flex-direction:column;gap:2px;\n}\n.datechip .dc-day{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;font-size:13px;letter-spacing:.02em;\n}\n.datechip .dc-dow{\n  font-size:11px;color:rgba(250,250,250,.6);\n}\n\n/* success overlay */\n.success-overlay{\n  position:fixed;inset:0;z-index:50;display:grid;place-items:center;\n  background: rgba(240,240,240,.7);\n  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);\n  animation: fadeIn .25s ease;\n}\n.so-inner{ display:flex;flex-direction:column;align-items:center;gap:18px; }\n.so-ring{\n  width:46px;height:46px;border-radius:50%;\n  border:2px solid rgba(31,26,20,.15);border-top-color: var(--ink);\n  animation: spin2 .8s linear infinite;\n}\n.so-text{\n  font-size:13px;color:var(--ink-2);letter-spacing:.02em;\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n}\n@keyframes spin2{ to{transform:rotate(360deg)} }\n@keyframes fadeIn{ from{opacity:0} }\n\n/* responsive */\n@media (max-width: 1180px){\n  .side{ display:none; }\n}\n";
var MONO_CSS = "\n/* \u2500\u2500 \uC2DC\uC548 D \xB7 \uBAA8\uB178 \uCE74\uB4DC \u2500\u2500 */\nbody{ background:#F8F8F8 !important; }\n.mn-page{ min-height:100vh; box-sizing:border-box; background:#F8F8F8; color:#111111; font-family:\"Inter\",\"Noto Sans KR\",system-ui,sans-serif; padding:32px clamp(20px,4vw,56px) 28px; display:flex; flex-direction:column; gap:24px; word-break:keep-all; }\n.mn-top{ display:flex; align-items:center; }\n.mn-logo{ font:700 20px/1 Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.02em; color:#111111; text-decoration:none; }\n.mn-main{ flex:1; display:flex; align-items:center; justify-content:center; padding:16px 0; }\n.mn-card{ width:100%; max-width:420px; background:#FFFFFF; border-radius:12px; padding:40px 36px 32px; box-sizing:border-box; display:flex; flex-direction:column; gap:24px; }\n.mn-h{ margin:0; font:700 24px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.02em; }\n.mn-fields{ display:flex; flex-direction:column; gap:14px; }\n.mn-fld{ display:flex; flex-direction:column; gap:6px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-in{ height:48px; width:100%; border:1px solid #CFCCC6; border-radius:6px; background:#FFFFFF; padding:0 14px; font:400 15px \"Inter\",Inter,\"Noto Sans KR\",sans-serif; color:#111111; box-sizing:border-box; }\n.mn-in::placeholder{ color:#9C9890; }\n.mn-in:focus{ outline:none; border-color:#111111; box-shadow:0 0 0 3px rgba(17,17,17,.08); }\n.mn-pw{ position:relative; display:flex; }\n.mn-pw .mn-in{ padding-right:48px; }\n.mn-eye{ position:absolute; right:4px; top:4px; width:40px; height:40px; border:0; background:transparent; cursor:pointer; color:#6B6B6B; display:grid; place-items:center; border-radius:6px; }\n.mn-eye:hover{ color:#111111; }\n.mn-hint{ font-size:12.5px; color:#6B6B6B; }\n.mn-hint.is-err{ color:#B5462F; }\n.mn-hint.is-ok{ color:#2F7D4F; }\n.mn-opts{ display:flex; flex-wrap:wrap; gap:18px; font:400 13px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-chk{ display:inline-flex; align-items:center; gap:8px; cursor:pointer; }\n.mn-chk input{ appearance:none; -webkit-appearance:none; margin:0; width:16px; height:16px; border:1.2px solid #111111; border-radius:50%; display:inline-grid; place-content:center; cursor:pointer; flex:none; }\n.mn-chk input:checked{ background:#111111; }\n.mn-chk input:checked::after{ content:\"\"; width:6px; height:3px; border-left:1.5px solid #FFFFFF; border-bottom:1.5px solid #FFFFFF; transform:translateY(-1px) rotate(-45deg); }\n.mn-chk input:focus-visible{ outline:2px solid #111111; outline-offset:2px; }\n.mn-btn{ height:48px; border:1px solid #111111; border-radius:6px; background:#FFFFFF; color:#111111; font:600 14.5px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; transition:background .15s,color .15s; }\n.mn-btn:hover:not(:disabled){ background:#111111; color:#FFFFFF; }\n.mn-btn:disabled{ cursor:default; opacity:.85; }\n.mn-btn.is-ok{ background:#111111; color:#FFFFFF; }\n.mn-links{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:6px 14px; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; }\n.mn-links a{ color:#444444; text-decoration:none; }\n.mn-links a.is-strong{ color:#111111; font-weight:600; }\n.mn-links a:hover{ text-decoration:underline; text-underline-offset:3px; }\n.mn-sep{ width:1px; height:11px; background:#CFCCC6; }\n.mn-foot{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 24px; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; }\n.mn-help{ display:flex; flex-wrap:wrap; gap:8px 20px; }\n.mn-help button{ appearance:none; border:0; background:transparent; padding:4px 0; font:inherit; color:#111111; cursor:pointer; }\n.mn-help button:hover{ text-decoration:underline; text-underline-offset:3px; }\n.mn-done{ position:fixed; inset:0; z-index:20; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; background:rgba(248,248,248,.85); font:500 14px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-ring{ width:32px; height:32px; border-radius:50%; border:2px solid #E2E2E2; border-top-color:#111111; animation:mnSpin .9s linear infinite; }\n@keyframes mnSpin{ to{ transform:rotate(360deg); } }\n.mn-in.is-err{ border-color:#B5462F; }\n.mn-in.is-ok{ border-color:#2F7D4F; }\n.mn-note{ font:400 12.5px/1.6 Inter,\"Noto Sans KR\",sans-serif; color:#444444; background:#F8F8F8; border-radius:6px; padding:10px 12px; }\n.mn-agree{ display:flex; flex-direction:column; gap:6px; font:400 13px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-agree a{ color:#111111; font-weight:600; text-decoration:underline; text-underline-offset:3px; }\n.mn-muted{ color:#6B6B6B; }\n.mn-sent{ align-items:center; text-align:center; }\n.mn-p{ margin:0; font:400 14px/1.75 Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-p b{ color:#111111; font-weight:600; }\n.mn-steps{ list-style:none; margin:0; padding:0; display:flex; flex-wrap:wrap; justify-content:center; gap:14px; font:400 12px Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; }\n.mn-steps li{ display:flex; align-items:center; gap:6px; }\n.mn-steps i{ font:600 10px Inter,\"Noto Sans KR\",sans-serif; font-style:normal; width:18px; height:18px; border-radius:50%; border:1.2px solid #9C9890; display:grid; place-items:center; }\n.mn-steps li.is-done i, .mn-steps li.is-on i{ background:#111111; border-color:#111111; color:#FFFFFF; }\n.mn-steps li.is-on{ color:#111111; font-weight:600; }\n.mn-sent .mn-btn{ width:100%; }\n.mn-sub{ margin:8px 0 0; font:400 13.5px/1.65 Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; }\n.mn-card.is-wide{ max-width:600px; }\n.mn-back{ appearance:none; border:0; background:transparent; padding:4px 8px 4px 2px; margin:-8px 0 14px -4px; display:inline-flex; align-items:center; gap:4px; font:500 13px Inter,\"Noto Sans KR\",sans-serif; color:#444444; cursor:pointer; border-radius:6px; }\n.mn-back:hover{ color:#111111; background:#F8F8F8; }\n.mn-back:focus-visible{ outline:2px solid #111111; outline-offset:2px; }\n.mn-choices{ display:grid; grid-template-columns:1fr 1fr; gap:10px; }\n.mn-opt{ appearance:none; position:relative; text-align:left; display:flex; flex-direction:column; gap:6px; min-height:128px; padding:16px 18px; border:1px solid #CFCCC6; border-radius:10px; background:#FFFFFF; cursor:pointer; font:inherit; color:#111111; transition:background .2s,color .2s,border-color .2s; }\n.mn-opt:hover{ border-color:#111111; }\n.mn-opt small{ font:500 11px Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; letter-spacing:0; }\n.mn-opt b{ margin-top:auto; font:700 20px/1.2 \"Inter\",Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.03em; }\n.mn-opt span{ font:400 12px/1.5 Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; }\n.mn-opt i{ position:absolute; right:16px; top:18px; width:6px; height:6px; border-radius:50%; background:#CFCCC6; }\n.mn-opt.is-on{ background:#111111; border-color:#111111; color:#FFFFFF; }\n.mn-opt.is-on small, .mn-opt.is-on span{ color:rgba(255,255,255,.62); }\n.mn-opt.is-on i{ background:#FFFFFF; }\n.mn-opt:focus-visible{ outline:2px solid #111111; outline-offset:2px; }\n.mn-co{ margin-left:8px; font:600 15px/1 Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; color:#444; }\n.mn-code{ font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; }\n.mn-cofields{ display:grid; grid-template-columns:1fr 1fr; gap:14px 14px; }\n.mn-cofields .is-full{ grid-column:1 / -1; }\n.mn-sec{ grid-column:1 / -1; margin-top:6px; padding-bottom:8px; border-bottom:1px solid #EEEEEE; font:600 11px \"Inter\",Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; color:#6B6B6B; }\n.mn-sec:first-child{ margin-top:0; }\n.mn-sec{ display:flex; justify-content:space-between; gap:12px; }\n.mn-sec-who{ font-weight:400; letter-spacing:0; color:#9C9890; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.mn-lbl{ display:flex; align-items:center; gap:4px; }\n.mn-req{ font-style:normal; color:#B5462F; }\n.mn-opt-tag{ font-style:normal; font-weight:400; color:#9C9890; margin-left:4px; font-size:11px; }\n.mn-pair{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }\n.mn-pair.is-addr{ grid-template-columns:1.4fr 1fr; }\n.mn-cofields input[type=date]{ font-family:\"Inter\",Inter,\"Noto Sans KR\",sans-serif; }\n@media (max-width:520px){ .mn-cofields{ grid-template-columns:1fr; } .mn-spacer{ display:none; } .mn-pair.is-addr{ grid-template-columns:1fr; } }\n@media (max-width:420px){ .mn-choices{ grid-template-columns:1fr; } .mn-opt{ min-height:96px; } }\n.mn-linkbtn{ appearance:none; border:0; background:transparent; padding:2px 0; font:inherit; color:#444444; cursor:pointer; }\n.mn-linkbtn.is-strong{ color:#111111; font-weight:600; }\n.mn-linkbtn:hover{ text-decoration:underline; text-underline-offset:3px; }\n.mn-linkbtn:disabled{ color:#9C9890; cursor:default; }\n@media (prefers-reduced-motion: no-preference){\n  .mn-swap{ animation:mnSwap .32s cubic-bezier(.2,.7,.2,1); }\n  @keyframes mnSwap{ from{ opacity:0; transform:translateX(18px); } to{ opacity:1; transform:none; } }\n}\n.mn-modal-root{ position:fixed; inset:0; z-index:140; display:flex; align-items:center; justify-content:center; padding:24px 16px; }\n.mn-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.42); }\n.mn-modal{ position:relative; width:100%; max-width:760px; max-height:calc(100vh - 48px); background:#FFFFFF; border-radius:12px; box-shadow:0 30px 80px -24px rgba(17,17,17,.45); display:flex; flex-direction:column; overflow:hidden; }\n@media (prefers-reduced-motion: no-preference){ .mn-modal{ animation:mnPop .22s cubic-bezier(.2,.7,.2,1); } @keyframes mnPop{ from{ opacity:0; transform:translateY(10px) scale(.985); } to{ opacity:1; transform:none; } } }\n.mn-doc{ font:400 14px/1.75 Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-doc-head{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:22px clamp(20px,4vw,36px) 14px; border-bottom:1px solid #EEEEEE; }\n.mn-doc-body{ overflow-y:auto; padding:18px clamp(20px,4vw,36px) 8px; display:flex; flex-direction:column; gap:12px; }\n.mn-x{ width:36px; height:36px; border:0; border-radius:8px; background:transparent; color:#6B6B6B; cursor:pointer; display:grid; place-items:center; }\n.mn-x:hover{ background:#F3F3F3; color:#111111; }\n.mn-doc .mn-h:focus{ outline:none; }\n.mn-doc h2{ margin:18px 0 0; font:700 16px Inter,\"Noto Sans KR\",sans-serif; color:#111111; scroll-margin-top:24px; }\n.mn-doc p{ margin:0; }\n.mn-doc ul{ margin:0; padding-left:20px; }\n.mn-doc li{ margin:2px 0; }\n.mn-toc{ margin:0; padding:14px 16px 14px 34px; background:#F8F8F8; border-radius:8px; columns:2; column-gap:24px; font-size:13px; }\n.mn-toc li{ break-inside:avoid; }\n.mn-toc a{ color:#111111; text-decoration:none; }\n.mn-toc a:hover{ text-decoration:underline; text-underline-offset:3px; }\n.mn-tbl{ overflow-x:auto; }\n.mn-tbl table{ width:100%; border-collapse:collapse; font-size:13.5px; }\n.mn-tbl th, .mn-tbl td{ text-align:left; vertical-align:top; padding:9px 10px; border-bottom:1px solid #EEEEEE; }\n.mn-tbl th{ font-weight:600; color:#444444; background:#F8F8F8; white-space:nowrap; }\n.mn-ph{ background:#F1E7DA; color:#7A4A1F; border-radius:4px; padding:0 5px; font-weight:600; }\n.mn-doc-foot{ display:flex; justify-content:flex-end; padding:14px clamp(20px,4vw,36px) 18px; border-top:1px solid #EEEEEE; }\n.mn-doc-foot .mn-btn{ min-width:120px; height:42px; }\n@media (max-width:560px){ .mn-toc{ columns:1; } }\n@media (max-width:480px){ .mn-card{ padding:32px 22px 26px; } }\n/* \u2500\u2500 \uD68C\uC0AC \uC5F0\uACB0 (\uD5C8\uBE0C\uD615) \u2500\u2500 */\n.mn-main.is-hub{ align-items:flex-start; }\n.hb{ width:100%; max-width:1200px; display:flex; flex-direction:column; gap:28px; color:#111111; }\n.hb-back{ align-self:flex-start; margin:0; }\n.hb-eyebrow{ margin:8px 0 0; text-align:center; font:600 12px \"Inter\",Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; color:#6B6B6B; }\n.hb-h{ margin:-8px 0 0; text-align:center; font:800 clamp(36px,5.6vw,76px)/1.12 \"Noto Sans KR\",Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.045em; word-break:keep-all; }\n.hb-sub{ margin:-6px 0 0; text-align:center; font:400 15px/1.55 Inter,\"Noto Sans KR\",sans-serif; color:#111111; }\n.hb-meta{ display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 24px; margin-top:28px; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.hb-meta b{ color:#111111; font-weight:600; }\n.hb-tiles{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; }\n.hb-tile{ appearance:none; position:relative; min-height:200px; padding:28px 28px 24px; border:0; border-radius:8px; background:#111111; color:#FFFFFF; text-align:left; cursor:pointer; font:inherit; display:grid; grid-template-columns:1fr auto; grid-template-rows:auto 1fr auto auto; column-gap:16px; row-gap:6px; transition:transform .2s, box-shadow .2s, background .2s; }\n.hb-tile:hover{ transform:translateY(-2px); }\n.hb-tile{ transition:transform .2s, box-shadow .2s, opacity .25s; }\n.hb-tile:not(.is-on){ opacity:.28; }\n.hb-tile:not(.is-on):hover, .hb-tile:not(.is-on):focus-visible{ opacity:.6; }\n.hb-tile.is-on{ box-shadow:0 0 0 2px #F8F8F8, 0 0 0 4px #111111; }\n.hb-tile:focus-visible{ outline:2px solid #111111; outline-offset:4px; }\n.hb-av{ grid-column:1; grid-row:1; width:36px; height:36px; border-radius:50%; background:#3A3934; color:#FFFFFF; display:grid; place-items:center; }\n.hb-av.is-sm{ width:28px; height:28px; background:#111111; font:700 11px Inter,\"Noto Sans KR\",sans-serif; flex:none; }\n.hb-dot{ position:absolute; right:28px; top:40px; width:6px; height:6px; border-radius:50%; background:rgba(255,255,255,.35); }\n.hb-tile.is-on .hb-dot{ background:#FFFFFF; }\n.hb-tile small{ grid-column:1; grid-row:3; font:500 11px Inter,\"Noto Sans KR\",sans-serif; color:rgba(255,255,255,.7); letter-spacing:0; }\n.hb-tile b{ grid-column:1; grid-row:4; font:700 clamp(22px,2.4vw,30px)/1.1 \"Inter\",Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.04em; }\n.hb-badge{ grid-column:2; grid-row:3 / span 2; align-self:end; display:flex; flex-direction:column; align-items:center; justify-content:center; min-width:40px; padding:6px 8px; border:1px solid rgba(255,255,255,.6); border-radius:4px; font:700 14px/1.1 \"Inter\",Inter,\"Noto Sans KR\",sans-serif; }\n.hb-badge em{ font:500 9px Inter,\"Noto Sans KR\",sans-serif; font-style:normal; color:rgba(255,255,255,.75); margin-bottom:2px; }\n.hb-desc{ grid-column:1 / -1; grid-row:5; margin-top:18px; justify-self:end; font:400 12px Inter,\"Noto Sans KR\",sans-serif; color:rgba(255,255,255,.75); }\n.hb-grid{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; }\n.hb-card{ background:#FFFFFF; border-radius:8px; overflow:hidden; display:flex; flex-direction:column; }\n.hb-card.is-wide{ grid-column:span 2; }\n.hb-art{ height:200px; display:grid; place-items:center; padding:0 20px; overflow:hidden; text-align:center; }\n.hb-art.is-ink{ background:#111111; color:#FFFFFF; }\n.hb-art.is-paper{ background:#E7E5E0; color:#111111; }\n.hb-art.is-line{ background:#FFFFFF; color:#111111; border-bottom:1px solid #EEEEEE; background-image:repeating-linear-gradient(90deg, transparent 0 23px, #EEEEEE 23px 24px); }\n.hb-art.is-stripe{ background:#2B2A27; color:#FFFFFF; background-image:repeating-linear-gradient(90deg, rgba(255,255,255,.08) 0 2px, transparent 2px 9px); }\n.hb-big{ font:800 clamp(28px,3.4vw,44px)/1 \"Inter\",Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.04em; word-break:break-all; }\n.hb-big.is-sm{ font-size:clamp(20px,2.2vw,28px); }\n/* \uC704\uCABD \uD070 \uCE78\uC5D0\uC11C\uB3C4 \uBC14\uB85C \uC785\uB825 (\uC544\uB798 \uCE78\uACFC \uAC19\uC740 \uAC12) */\n.hb-bigin{ width:100%; min-width:0; padding:6px 0; border:0; border-bottom:2px solid transparent; background:transparent; color:inherit; text-align:center; outline:none; caret-color:currentColor; }\n.hb-bigin::placeholder{ color:currentColor; opacity:.4; }\n.hb-bigin:hover{ border-bottom-color:color-mix(in srgb, currentColor 25%, transparent); }\n.hb-bigin:focus{ border-bottom-color:color-mix(in srgb, currentColor 70%, transparent); }\n.hb-big.is-mono, .hb-in.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; }\n.hb-ch{ display:flex; align-items:center; gap:10px; padding:16px 18px; border-bottom:1px solid #EEEEEE; font:700 14px Inter,\"Noto Sans KR\",sans-serif; }\n.hb-ch sup{ font:500 9px \"Inter\",Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; vertical-align:super; }\n.hb-row{ display:grid; grid-template-columns:72px minmax(0,1fr); align-items:center; gap:10px; min-height:52px; padding:0 18px; border-bottom:1px solid #EEEEEE; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.hb-row:last-child{ border-bottom:0; }\n.hb-row.is-err{ background:#FBF1EE; }\n.hb-row.is-err .hb-k{ color:#B5462F; }\n.hb-k{ font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; color:#111111; }\n.hb-k em{ font-style:normal; color:#B5462F; margin-left:2px; }\n.hb-in{ width:100%; min-width:0; height:36px; border:0; border-bottom:1px solid transparent; background:transparent; padding:0; font:400 14px \"Inter\",Inter,\"Noto Sans KR\",sans-serif; color:#111111; outline:none; }\n.hb-in::placeholder{ color:#8A867F; }\n.hb-in:focus{ border-bottom-color:#111111; }\n.hb-link{ appearance:none; border:0; background:transparent; padding:0; font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#111111; cursor:pointer; text-align:left; }\n.hb-link:hover{ text-decoration:underline; text-underline-offset:3px; }\n.hb-bar{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 24px; padding:4px 0 8px; }\n.hb-note{ font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; }\n.hb-note.is-err{ color:#B5462F; }\n.hb-go{ appearance:none; height:52px; padding:0 22px 0 26px; border:0; border-radius:6px; background:#111111; color:#FFFFFF; font:600 14.5px Inter,\"Noto Sans KR\",sans-serif; display:inline-flex; align-items:center; gap:10px; cursor:pointer; }\n.hb-go:hover:not(:disabled){ background:#000000; }\n.hb-go:disabled{ opacity:.8; cursor:default; }\n.hb-step{ display:flex; flex-direction:column; gap:14px; }\n.hb-steph{ display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:6px 18px; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.hb-steph b{ font:700 13px Inter,\"Noto Sans KR\",sans-serif; color:#111111; }\n.hb-steph.is-foot{ justify-content:flex-end; }\n.hb-pick{ appearance:none; border:0; padding:0; text-align:left; font:inherit; color:#111111; cursor:pointer; transition:transform .2s, box-shadow .2s; }\n.hb-pick:hover{ transform:translateY(-2px); box-shadow:0 0 0 1px #111111; }\n.hb-pick.is-on{ box-shadow:0 0 0 2px #F8F8F8, 0 0 0 4px #111111; }\n.hb-pick:focus-visible{ outline:2px solid #111111; outline-offset:4px; }\n.hb-pick .hb-art{ height:150px; }\n.hb-pick .hb-row{ min-height:40px; }\n.hb-ksic{ font-size:11.5px; color:#6B6B6B; }\n/* \uC5C5\uC885 \uCE74\uB4DC \uC0C9 \u2014 \uC9C4\uD55C \uC6D0\uC0C9\uC73C\uB85C \uB208\uC5D0 \uB744\uAC8C (\uAE00\uC790\uC0C9\uC740 \uBC14\uD0D5\uACFC \uB300\uBE44 4.5:1 \uC774\uC0C1) */\n.hb-art.c-ink{ background:#111111; color:#FFFFFF; }\n.hb-art.c-orange{ background:#FF5A1F; color:#111111; }\n.hb-art.c-lime{ background:#C6F432; color:#111111; }\n.hb-art.c-blue{ background:#2B4BFF; color:#FFFFFF; }\n.hb-art.c-yellow{ background:#FFD12E; color:#111111; }\n.hb-art.c-pink{ background:#FF7EC8; color:#111111; }\n.hb-art.c-green{ background:#00B67A; color:#111111; }\n.hb-art.c-blank{ background:#FFFFFF; color:#111111; box-shadow:inset 0 0 0 2px #111111; background-image:repeating-linear-gradient(135deg, transparent 0 14px, #EEEEEE 14px 15px); }\n@media (max-width:980px){ .hb-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } }\n@media (max-width:720px){ .hb-tiles{ grid-template-columns:1fr; } .hb-tile{ min-height:170px; } }\n@media (max-width:560px){ .hb-grid{ grid-template-columns:1fr; } .hb-card.is-wide{ grid-column:auto; } .hb-go{ width:100%; justify-content:center; } }\n";
(function injectCss() {
  if (document.getElementById('login-css')) return;
  var s = document.createElement('style');
  s.id = 'login-css';
  s.textContent = cssBase + css + MONO_CSS;
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(LoginCard, null));