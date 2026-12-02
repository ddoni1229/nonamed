"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["reply"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useMemo = _React.useMemo,
  useRef = _React.useRef;
var H = window.HANA;
var dPad = function dPad(n) {
  return String(n).padStart(2, "0");
};
var dKey = function dKey(d) {
  return d.getFullYear() + "-" + dPad(d.getMonth() + 1) + "-" + dPad(d.getDate());
};
var dParse = function dParse(s) {
  var _String$slice$split$m = String(s).slice(0, 10).split("-").map(Number),
    _String$slice$split$m2 = _slicedToArray(_String$slice$split$m, 3),
    y = _String$slice$split$m2[0],
    m = _String$slice$split$m2[1],
    d = _String$slice$split$m2[2];
  return new Date(y, (m || 1) - 1, d || 1);
};
var dAdd = function dAdd(d, n) {
  var x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
var WEEK = ["일", "월", "화", "수", "목", "금", "토"];
var won = function won(n) {
  return Math.round(n || 0).toLocaleString("ko-KR");
};
var DB_PERIODS = ["오늘", "이번주", "이번달", "올해"];
function periodRange(p, a) {
  var y = a.getFullYear(),
    m = a.getMonth();
  if (p === "오늘") return [a, a, dAdd(a, -1), dAdd(a, -1)];
  if (p === "이번주") {
    var s = dAdd(a, -((a.getDay() + 6) % 7));
    return [s, dAdd(s, 6), dAdd(s, -7), dAdd(s, -1)];
  }
  if (p === "올해") return [new Date(y, 0, 1), new Date(y, 11, 31), new Date(y - 1, 0, 1), new Date(y - 1, 11, 31)];
  return [new Date(y, m, 1), new Date(y, m + 1, 0), new Date(y, m - 1, 1), new Date(y, m, 0)];
}
var inRange = function inRange(date, s, e) {
  var k = String(date).slice(0, 10);
  return k >= dKey(s) && k <= dKey(e);
};
var chg = function chg(cur, prev) {
  return !prev ? cur ? "이전 기간 거래 없음" : "거래 없음" : "이전 기간 대비 " + ((cur - prev) / prev * 100 >= 0 ? "+" : "") + ((cur - prev) / prev * 100).toFixed(1) + "%";
};
var niceMax = function niceMax(v) {
  if (!v) return 10000;
  var p = Math.pow(10, Math.floor(Math.log10(v)));
  var n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
};
var docHref = function docHref(d) {
  return (d.id.startsWith("S-") ? "매출관리.html" : d.id.startsWith("P-") ? "매입관리.html" : "입출금관리.html") + "?q=" + encodeURIComponent(d.id);
};
var docSummary = function docSummary(d) {
  return d.lines && d.lines.length ? d.lines[0].name + (d.lines.length > 1 ? " 외 " + (d.lines.length - 1) + "건" : "") : d.memo || "";
};
var ic = function ic(path) {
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
var IC = {
  search: "M7 12A5 5 0 107 2a5 5 0 000 10zM11 11l3.5 3.5",
  chev: "M4 6l4 4 4-4",
  left: "M10 3.5L5.5 8l4.5 4.5",
  right: "M6 3.5L10.5 8 6 12.5",
  reset: "M3 8a5 5 0 109-3M12 2v3H9",
  plus: "M8 3v10M3 8h10"
};
function ProfileSetupModal(_ref) {
  var onClose = _ref.onClose;
  var s = {};
  try {
    s = JSON.parse(localStorage.getItem("nonamed.session.v1")) || {};
  } catch (e) {}
  var _useState = useState({
      company: "",
      ceo: s.ceo || "",
      biz: "",
      phone: ""
    }),
    _useState2 = _slicedToArray(_useState, 2),
    f = _useState2[0],
    setF = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    err = _useState4[0],
    setErr = _useState4[1];
  var dg = function dg(v) {
    return String(v || "").replace(/\D/g, "");
  };
  var fmtBiz = function fmtBiz(v) {
    var d = dg(v).slice(0, 10);
    return d.length > 5 ? d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d;
  };
  var fmtPh = function fmtPh(v) {
    var d = dg(v).slice(0, 11);
    return d.length > 7 ? d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d;
  };
  var later = function later() {
    try {
      localStorage.setItem("nonamed.session.v1", JSON.stringify(_objectSpread(_objectSpread({}, s), {}, {
        needsProfile: false,
        profileSkipped: true
      })));
    } catch (e) {}
    onClose();
  };
  var save = function save(e) {
    e && e.preventDefault();
    setErr("");
    if (!f.company.trim()) return setErr("회사명을 입력해 주세요.");
    if (f.biz && dg(f.biz).length !== 10) return setErr("사업자등록번호 10자리를 확인해 주세요.");
    try {
      var users = JSON.parse(localStorage.getItem("nonamed.users.v1")) || [];
      localStorage.setItem("nonamed.users.v1", JSON.stringify(users.map(function (u) {
        return u.id === s.id ? _objectSpread(_objectSpread({}, u), {}, {
          company: f.company.trim(),
          ceo: f.ceo.trim() || u.ceo,
          biz: f.biz,
          phone: f.phone
        }) : u;
      })));
      localStorage.setItem("nonamed.session.v1", JSON.stringify(_objectSpread(_objectSpread({}, s), {}, {
        company: f.company.trim(),
        ceo: f.ceo.trim() || s.ceo,
        needsProfile: false
      })));
    } catch (e) {}
    onClose(true);
  };
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") later();
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, []);
  var fld = function fld(k, label, fmt, extra) {
    return React.createElement("label", {
      className: "psm-fld"
    }, React.createElement("span", null, label), React.createElement("input", _extends({
      value: f[k],
      onChange: function onChange(e) {
        return setF(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, fmt ? fmt(e.target.value) : e.target.value));
        });
      }
    }, extra)));
  };
  return React.createElement("div", {
    className: "psm-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "psm-scrim"
  }), React.createElement("form", {
    className: "psm",
    onSubmit: save
  }, React.createElement("h2", null, "\uD658\uC601\uD569\uB2C8\uB2E4", s.ceo ? ", ".concat(s.ceo, "\uB2D8") : ""), React.createElement("p", null, "\uD68C\uC0AC \uC815\uBCF4\uB97C \uC785\uB825\uD558\uBA74 \uAC70\uB798\uBA85\uC138\uC11C\xB7\uC138\uAE08\uACC4\uC0B0\uC11C\uC5D0 \uC790\uB3D9\uC73C\uB85C \uB4E4\uC5B4\uAC11\uB2C8\uB2E4. \uB098\uC911\uC5D0 \uC785\uB825\uD574\uB3C4 \uB429\uB2C8\uB2E4."), React.createElement("div", {
    className: "psm-grid"
  }, fld("company", "회사명 *", null, {
    autoFocus: true
  }), fld("ceo", "대표자"), fld("biz", "사업자등록번호", fmtBiz, {
    inputMode: "numeric",
    className: "is-mono"
  }), fld("phone", "휴대폰", fmtPh, {
    inputMode: "numeric",
    className: "is-mono"
  })), err ? React.createElement("div", {
    className: "psm-err"
  }, err) : null, React.createElement("div", {
    className: "psm-foot"
  }, React.createElement("button", {
    type: "button",
    className: "psm-btn",
    onClick: later
  }, "\uB098\uC911\uC5D0"), React.createElement("button", {
    type: "submit",
    className: "psm-btn is-pri"
  }, "\uC800\uC7A5 ", React.createElement("kbd", null, "F8")))));
}
function DbTop(_ref2) {
  var q = _ref2.q,
    setQ = _ref2.setQ;
  var ref = useRef(null);
  useEffect(function () {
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
    className: "db-top"
  }, React.createElement("label", {
    className: "db-search"
  }, ic(IC.search, 15), React.createElement("span", {
    className: "db-sr"
  }, "\uD1B5\uD569 \uAC80\uC0C9"), React.createElement("input", {
    ref: ref,
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    placeholder: "\uAC70\uB798\uCC98 \xB7 \uD488\uBAA9 \uAC80\uC0C9",
    autoComplete: "off",
    spellCheck: false
  }), q ? React.createElement("button", {
    type: "button",
    className: "db-clear",
    onClick: function onClick() {
      return setQ("");
    },
    "aria-label": "\uAC80\uC0C9\uC5B4 \uC9C0\uC6B0\uAE30"
  }, "\u2715") : React.createElement("kbd", null, "Ctrl K")), React.createElement("div", {
    className: "db-grow"
  }), React.createElement("a", {
    className: "db-btn is-main",
    href: "\uB9E4\uCD9C\uAD00\uB9AC.html?new=1"
  }, "\uB9E4\uCD9C \uC785\uB825"), React.createElement("a", {
    className: "db-btn",
    href: "\uB9E4\uC785\uAD00\uB9AC.html?new=1"
  }, "\uB9E4\uC785 \uC785\uB825"), window.AccountMenu ? React.createElement(window.AccountMenu, {
    className: "db-user"
  }) : null);
}
var W_KEY = "nonamed.dash.widgets.v1";
var W_MENUS = {
  매출: {
    groups: ["거래처", "품목", "담당자", "월", "일"],
    values: ["합계금액", "공급가액", "수량", "건수"],
    period: true
  },
  매입: {
    groups: ["거래처", "품목", "담당자", "월", "일"],
    values: ["합계금액", "공급가액", "수량", "건수"],
    period: true
  },
  입출금: {
    groups: ["거래처", "구분", "월", "일"],
    values: ["금액", "건수"],
    period: true
  },
  미수금: {
    groups: ["거래처"],
    values: ["금액"],
    period: false
  },
  재고: {
    groups: ["품목"],
    values: ["현재고"],
    period: false
  }
};
var W_SHAPES = {
  hbar: "가로 막대",
  vbar: "세로 막대",
  list: "목록",
  card: "숫자 카드"
};
var W_TOPS = {
  3: "상위 3",
  5: "상위 5",
  10: "상위 10",
  0: "전체"
};
var W_SIZES = {
  1: "1칸",
  2: "2칸",
  4: "4칸"
};
var wRead = function wRead() {
  try {
    var v = JSON.parse(localStorage.getItem(W_KEY));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
};
var wWrite = function wWrite(v) {
  try {
    localStorage.setItem(W_KEY, JSON.stringify(v));
  } catch (e) {}
};
var wId = function wId() {
  return "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
};
function wFix(sp) {
  var m = W_MENUS[sp.menu] ? sp.menu : "매출",
    M = W_MENUS[m];
  var s = _objectSpread(_objectSpread({}, sp), {}, {
    menu: m
  });
  if (!M.groups.includes(s.group)) s.group = M.groups[0];
  if (!M.values.includes(s.value)) s.value = M.values[0];
  if (!W_PERIOD_OK(s.period)) s.period = "이번달";
  if (!(String(s.top) in W_TOPS)) s.top = 5;
  if (!W_SHAPES[s.shape]) s.shape = "hbar";
  if (!W_SIZES[s.size]) s.size = 2;
  return s;
}
function W_PERIOD_OK(p) {
  return DB_PERIODS.includes(p);
}
function wTitle(s) {
  if (s.menu === "미수금") return "미수금 거래처" + (s.top ? " 상위 " + s.top : "");
  if (s.menu === "재고") return "재고 부족 품목";
  var per = s.period === "이번달" ? "이번 달" : s.period === "이번주" ? "이번 주" : s.period;
  var by = s.group === "월" ? "월별" : s.group === "일" ? "일별" : s.group + "별";
  var val = s.value === "합계금액" || s.value === "금액" ? "" : " " + s.value;
  return per + " " + by + " " + s.menu + val + (s.top && s.group !== "월" && s.group !== "일" ? " 상위 " + s.top : "");
}
function wParse(text) {
  var t = String(text || "").replace(/\s+/g, " ");
  var o = {};
  if (/미수|받을\s?돈|외상/.test(t)) o.menu = "미수금";else if (/재고|부족|품절/.test(t)) o.menu = "재고";else if (/입금|출금|입출금|수금|지급/.test(t)) o.menu = "입출금";else if (/매입|구매|사입/.test(t)) o.menu = "매입";else if (/매출|판매|팔린/.test(t)) o.menu = "매출";
  if (/오늘|금일/.test(t)) o.period = "오늘";else if (/이번\s?주|금주|주간/.test(t)) o.period = "이번주";else if (/올해|금년|연간|1년|일년/.test(t)) o.period = "올해";else if (/이번\s?달|이달|금월|월간/.test(t)) o.period = "이번달";
  if (/품목|상품|제품/.test(t)) o.group = "품목";else if (/담당|직원|사원|영업자/.test(t)) o.group = "담당자";else if (/월별|달별|매월|추이|흐름/.test(t)) {
    o.group = "월";
    if (!o.period) o.period = "올해";
  } else if (/일별|날짜별|매일/.test(t)) o.group = "일";else if (/입금.*출금|출금.*입금|구분/.test(t)) o.group = "구분";else if (/거래처|업체|고객/.test(t)) o.group = "거래처";
  if (/건수|몇\s?건|횟수/.test(t)) o.value = "건수";else if (/수량|몇\s?개|갯수|개수/.test(t)) o.value = "수량";else if (/공급가/.test(t)) o.value = "공급가액";else if (/금액|합계|매출액|매입액/.test(t)) o.value = "합계금액";
  var n = t.match(/(?:상위|탑|top)\s*(\d+)|(\d+)\s*(?:곳|개|위|명|등)/i);
  if (n) {
    var v = Number(n[1] || n[2]);
    o.top = v <= 3 ? 3 : v <= 5 ? 5 : 10;
  }
  if (/전체|모두|전부/.test(t)) o.top = 0;
  if (/목록|리스트|표/.test(t)) o.shape = "list";else if (/숫자|합계만|카드|총액|얼마/.test(t)) o.shape = "card";else if (/세로|추이|흐름|꺾은|월별|일별/.test(t)) o.shape = "vbar";else if (/가로|막대|그래프|차트/.test(t)) o.shape = "hbar";
  if (/크게|넓게|한\s?줄/.test(t)) o.size = 4;else if (/작게|좁게/.test(t)) o.size = 1;
  return o;
}
function wBuild(text) {
  var p = wParse(text);
  var base = {
    menu: "매출",
    period: "이번달",
    group: "거래처",
    value: "합계금액",
    top: 5,
    shape: "hbar",
    size: 2
  };
  if (p.menu === "미수금") Object.assign(base, {
    group: "거래처",
    value: "금액",
    shape: "list",
    top: 5
  });
  if (p.menu === "재고") Object.assign(base, {
    group: "품목",
    value: "현재고",
    shape: "list",
    top: 5
  });
  if (p.menu === "입출금") Object.assign(base, {
    value: "금액"
  });
  var s = wFix(_objectSpread(_objectSpread({}, base), p));
  if ((s.group === "월" || s.group === "일") && !("shape" in p)) s.shape = "vbar";
  if ((s.group === "월" || s.group === "일") && !("top" in p)) s.top = 0;
  return _objectSpread(_objectSpread({}, s), {}, {
    title: wTitle(s)
  });
}
function wCompute(sp, data, anchor) {
  var s = wFix(sp),
    out = [];
  var add = function add(k, v, extra) {
    var r = out.find(function (x) {
      return x.k === k;
    });
    if (r) r.v += v;else out.push(_objectSpread({
      k: k,
      v: v
    }, extra || {}));
  };
  var _periodRange = periodRange(s.period, anchor),
    _periodRange2 = _slicedToArray(_periodRange, 2),
    ps = _periodRange2[0],
    pe = _periodRange2[1];
  var mon = function mon(d) {
    return Number(String(d).slice(5, 7)) + "월";
  };
  var day = function day(d) {
    return Number(String(d).slice(5, 7)) + "/" + Number(String(d).slice(8, 10));
  };
  var order = "desc";
  if (s.menu === "매출" || s.menu === "매입") {
    var docs = (s.menu === "매출" ? data.sales : data.purch).filter(function (d) {
      return inRange(d.date, ps, pe);
    });
    docs.forEach(function (d) {
      if (s.group === "품목" || s.value === "수량") {
        d.lines.forEach(function (l) {
          var sup = l.qty * l.price,
            tot = sup + (l.tax === "과세" ? Math.round(sup * 0.1) : 0);
          var key = s.group === "품목" ? l.name : s.group === "거래처" ? d.partner : s.group === "담당자" ? d.mgr || "-" : s.group === "월" ? mon(d.date) : day(d.date);
          add(key, s.value === "수량" ? l.qty : s.value === "건수" ? 1 : s.value === "공급가액" ? sup : tot, {
            o: d.date
          });
        });
      } else {
        var key = s.group === "거래처" ? d.partner : s.group === "담당자" ? d.mgr || "-" : s.group === "월" ? mon(d.date) : day(d.date);
        add(key, s.value === "건수" ? 1 : s.value === "공급가액" ? d.supply : d.total, {
          o: d.date
        });
      }
    });
  } else if (s.menu === "입출금") {
    data.cash.filter(function (c) {
      return inRange(c.date, ps, pe);
    }).forEach(function (c) {
      var key = s.group === "거래처" ? c.partner : s.group === "구분" ? c.kind : s.group === "월" ? mon(c.date) : day(c.date);
      add(key, s.value === "건수" ? 1 : c.amount, {
        o: c.date
      });
    });
  } else if (s.menu === "미수금") {
    var ar = {};
    data.sales.forEach(function (d) {
      ar[d.partner] = (ar[d.partner] || 0) + d.total;
    });
    data.cash.filter(function (c) {
      return c.kind === "입금";
    }).forEach(function (c) {
      ar[c.partner] = (ar[c.partner] || 0) - c.amount;
    });
    Object.entries(ar).filter(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 2),
        v = _ref4[1];
      return v > 0;
    }).forEach(function (_ref5) {
      var _ref6 = _slicedToArray(_ref5, 2),
        k = _ref6[0],
        v = _ref6[1];
      return add(k, v);
    });
  } else if (s.menu === "재고") {
    data.items.filter(function (i) {
      return i.stock < i.safety;
    }).forEach(function (i) {
      return add(i.name + (i.spec ? " " + i.spec : ""), i.stock, {
        sub: "안전재고 " + i.safety,
        r: i.stock / (i.safety || 1)
      });
    });
    order = "stock";
  }
  if (s.group === "월" || s.group === "일") out.sort(function (a, b) {
    return String(a.o).localeCompare(String(b.o));
  });else if (order === "stock") out.sort(function (a, b) {
    return a.r - b.r;
  });else out.sort(function (a, b) {
    return b.v - a.v;
  });
  var rows = s.top ? out.slice(0, s.top) : out;
  var unit = s.value === "수량" ? "개" : s.value === "건수" ? "건" : s.value === "현재고" ? "" : "원";
  var total = rows.reduce(function (a, r) {
    return a + r.v;
  }, 0);
  return {
    rows: rows,
    unit: unit,
    total: total,
    max: Math.max.apply(Math, [1].concat(_toConsumableArray(rows.map(function (r) {
      return r.v;
    })))),
    spec: s
  };
}
function WidgetView(_ref7) {
  var spec = _ref7.spec,
    data = _ref7.data,
    anchor = _ref7.anchor;
  var r = wCompute(spec, data, anchor);
  var fmtV = function fmtV(v) {
    return won(v) + (r.unit === "원" ? "" : r.unit);
  };
  if (!r.rows.length) return React.createElement("div", {
    className: "wg-empty"
  }, spec.menu === "재고" ? "부족한 품목이 없어요" : "해당 기간에 자료가 없어요");
  if (r.spec.shape === "card") return React.createElement("div", {
    className: "wg-card"
  }, React.createElement("span", null, r.spec.menu === "재고" ? "부족 품목" : "합계"), React.createElement("b", {
    className: "num"
  }, r.spec.menu === "재고" ? r.rows.length + "개" : fmtV(r.total)), React.createElement("em", null, r.spec.group, " ", r.rows.length, r.spec.group === "월" || r.spec.group === "일" ? "칸" : "곳", W_MENUS[r.spec.menu].period ? " · " + r.spec.period : ""));
  if (r.spec.shape === "list") return React.createElement("ol", {
    className: "wg-list"
  }, r.rows.map(function (x, i) {
    return React.createElement("li", {
      key: x.k
    }, React.createElement("span", {
      className: "num wg-i"
    }, i + 1), React.createElement("span", {
      className: "wg-n"
    }, x.k, x.sub ? React.createElement("em", null, x.sub) : null), React.createElement("b", {
      className: "num"
    }, fmtV(x.v)));
  }));
  if (r.spec.shape === "vbar") return React.createElement("div", {
    className: "wg-vbar"
  }, r.rows.map(function (x) {
    return React.createElement("div", {
      key: x.k,
      className: "wg-vcol",
      title: x.k + " " + fmtV(x.v)
    }, React.createElement("span", {
      className: "num wg-vv"
    }, H["short"](x.v)), React.createElement("span", {
      className: "wg-vb",
      style: {
        height: Math.max(2, x.v / r.max * 150) + "px"
      }
    }), React.createElement("span", {
      className: "wg-vk"
    }, x.k));
  }));
  return React.createElement("div", {
    className: "wg-hbar"
  }, r.rows.map(function (x) {
    return React.createElement("div", {
      key: x.k,
      className: "wg-hrow"
    }, React.createElement("span", {
      className: "wg-hk"
    }, x.k), React.createElement("span", {
      className: "wg-ht"
    }, React.createElement("span", {
      style: {
        width: x.v / r.max * 100 + "%"
      }
    })), React.createElement("b", {
      className: "num"
    }, fmtV(x.v)));
  }));
}
var W_IDEAS = ["이번 달 거래처별 매출 상위 5", "미수금 거래처 목록", "이번 주 품목별 매입 수량", "담당자별 매출 합계", "재고 부족 품목", "올해 월별 매출 추이"];
function wAsk(_x, _x2) {
  return _wAsk.apply(this, arguments);
}
function _wAsk() {
  _wAsk = _asyncToGenerator(_regenerator().m(function _callee3(text, current) {
    var A, sess, cur, r, code, _r$data$spec, reply, sp, _t, _t2, _t3, _t4, _t5;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          A = window.nmAuth;
          sess = null;
          try {
            sess = JSON.parse(localStorage.getItem("nonamed.session.v1"));
          } catch (e) {}
          if (!(!A || !A.sb || !A.sb.functions || !sess || !sess.companyId || sess.companyId === "tpl")) {
            _context3.n = 1;
            break;
          }
          return _context3.a(2, {
            spec: null
          });
        case 1:
          _context3.p = 1;
          cur = current ? {
            menu: current.menu,
            period: current.period,
            group: current.group,
            value: current.value,
            top: current.top,
            shape: current.shape,
            size: current.size,
            title: current.title
          } : null;
          _context3.n = 2;
          return Promise.race([A.sb.functions.invoke("nm-widget-ai", {
            body: {
              text: String(text).slice(0, 300),
              current: cur,
              company: sess.companyId
            }
          }), new Promise(function (_, rej) {
            return setTimeout(function () {
              return rej(new Error("timeout"));
            }, 20000);
          })]);
        case 2:
          r = _context3.v;
          if (!(r.error || !r.data || !r.data.spec)) {
            _context3.n = 10;
            break;
          }
          code = "";
          _context3.p = 3;
          _t2 = r.data && r.data.error;
          if (_t2) {
            _context3.n = 6;
            break;
          }
          _t3 = r.error && r.error.context;
          if (!_t3) {
            _context3.n = 5;
            break;
          }
          _context3.n = 4;
          return r.error.context.json();
        case 4:
          _t3 = _context3.v.error;
        case 5:
          _t2 = _t3;
        case 6:
          _t = _t2;
          if (_t) {
            _context3.n = 7;
            break;
          }
          _t = "";
        case 7:
          code = _t;
          _context3.n = 9;
          break;
        case 8:
          _context3.p = 8;
          _t4 = _context3.v;
        case 9:
          return _context3.a(2, {
            spec: null,
            note: code === "NM_AI_LIMIT" ? "오늘 AI 사용 횟수를 다 썼어요. 간단 해석으로 만들었어요." : ""
          });
        case 10:
          _r$data$spec = r.data.spec, reply = _r$data$spec.reply, sp = _objectWithoutProperties(_r$data$spec, _excluded);
          return _context3.a(2, {
            spec: sp,
            note: reply || ""
          });
        case 11:
          _context3.p = 11;
          _t5 = _context3.v;
          return _context3.a(2, {
            spec: null
          });
      }
    }, _callee3, null, [[3, 8], [1, 11]]);
  }));
  return _wAsk.apply(this, arguments);
}
function WidgetMaker(_ref8) {
  var initial = _ref8.initial,
    data = _ref8.data,
    anchor = _ref8.anchor,
    onSave = _ref8.onSave,
    onClose = _ref8.onClose;
  var _useState5 = useState(initial ? "" : ""),
    _useState6 = _slicedToArray(_useState5, 2),
    ask = _useState6[0],
    setAsk = _useState6[1];
  var _useState7 = useState(initial || null),
    _useState8 = _slicedToArray(_useState7, 2),
    spec = _useState8[0],
    setSpec = _useState8[1];
  var _useState9 = useState(!!(initial && initial.title && initial.title !== wTitle(wFix(initial)))),
    _useState0 = _slicedToArray(_useState9, 2),
    titleEdited = _useState0[0],
    setTitleEdited = _useState0[1];
  var _useState1 = useState([]),
    _useState10 = _slicedToArray(_useState1, 2),
    hist = _useState10[0],
    setHist = _useState10[1];
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    open = _useState12[0],
    setOpen = _useState12[1];
  var _useState13 = useState(""),
    _useState14 = _slicedToArray(_useState13, 2),
    fix = _useState14[0],
    setFix = _useState14[1];
  var askRef = useRef(null);
  useEffect(function () {
    var k = function k(e) {
      if (e.key === "Escape") {
        if (open) setOpen(null);else onClose();
      }
    };
    window.addEventListener("keydown", k);
    return function () {
      return window.removeEventListener("keydown", k);
    };
  }, [open]);
  useEffect(function () {
    if (!initial && askRef.current) askRef.current.focus();
  }, []);
  var change = function change(next) {
    setHist(function (h) {
      return spec ? [].concat(_toConsumableArray(h), [spec]) : h;
    });
    var f = wFix(next);
    setSpec(_objectSpread(_objectSpread({}, f), {}, {
      title: titleEdited ? next.title : wTitle(f)
    }));
  };
  var _useState15 = useState(""),
    _useState16 = _slicedToArray(_useState15, 2),
    busy = _useState16[0],
    setBusy = _useState16[1];
  var _useState17 = useState(""),
    _useState18 = _slicedToArray(_useState17, 2),
    note = _useState18[0],
    setNote = _useState18[1];
  var make = function () {
    var _ref9 = _asyncToGenerator(_regenerator().m(function _callee(text) {
      var r, b;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!(!String(text).trim() || busy)) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            setBusy("make");
            setNote("");
            _context.n = 2;
            return wAsk(text, null);
          case 2:
            r = _context.v;
            b = r.spec ? function () {
              var f = wFix(r.spec);
              return _objectSpread(_objectSpread({}, f), {}, {
                title: r.spec.title || wTitle(f)
              });
            }() : wBuild(text);
            setHist(function (h) {
              return spec ? [].concat(_toConsumableArray(h), [spec]) : h;
            });
            setTitleEdited(false);
            setSpec(_objectSpread(_objectSpread({}, b), {}, {
              id: spec ? spec.id : undefined
            }));
            setNote(r.note || "");
            setBusy("");
          case 3:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function make(_x3) {
      return _ref9.apply(this, arguments);
    };
  }();
  var refine = function () {
    var _ref0 = _asyncToGenerator(_regenerator().m(function _callee2() {
      var r, f;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!(!fix.trim() || !spec || busy)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            setBusy("fix");
            setNote("");
            _context2.n = 2;
            return wAsk(fix, spec);
          case 2:
            r = _context2.v;
            if (r.spec) {
              setHist(function (h) {
                return [].concat(_toConsumableArray(h), [spec]);
              });
              f = wFix(_objectSpread(_objectSpread({}, spec), r.spec));
              setSpec(_objectSpread(_objectSpread({}, f), {}, {
                id: spec.id,
                size: r.spec.size ? f.size : spec.size,
                title: titleEdited ? spec.title : r.spec.title || wTitle(f)
              }));
            } else change(_objectSpread(_objectSpread({}, spec), wParse(fix)));
            setNote(r.note || "");
            setFix("");
            setBusy("");
          case 3:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function refine() {
      return _ref0.apply(this, arguments);
    };
  }();
  var undo = function undo() {
    if (!hist.length) return;
    setSpec(hist[hist.length - 1]);
    setHist(function (h) {
      return h.slice(0, -1);
    });
  };
  var M = spec ? W_MENUS[spec.menu] : null;
  var chips = spec ? [["menu", "메뉴", Object.keys(W_MENUS), spec.menu, function (v) {
    return v;
  }], M.period ? ["period", "기간", DB_PERIODS, spec.period, function (v) {
    return v;
  }] : null, M.groups.length > 1 ? ["group", "묶기", M.groups, spec.group, function (v) {
    return v;
  }] : null, M.values.length > 1 ? ["value", "값", M.values, spec.value, function (v) {
    return v;
  }] : null, ["top", "개수", Object.keys(W_TOPS).map(Number).sort(function (a, b) {
    return (a || 99) - (b || 99);
  }), spec.top, function (v) {
    return W_TOPS[v];
  }], ["shape", "모양", Object.keys(W_SHAPES), spec.shape, function (v) {
    return W_SHAPES[v];
  }]].filter(Boolean) : [];
  return React.createElement("div", {
    className: "wm-root",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": initial ? "위젯 고치기" : "위젯 만들기"
  }, React.createElement("button", {
    type: "button",
    className: "wm-scrim",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }), React.createElement("section", {
    className: "wm"
  }, React.createElement("header", {
    className: "wm-head"
  }, React.createElement("h2", null, initial ? "위젯 고치기" : "위젯 만들기"), React.createElement("button", {
    type: "button",
    className: "wm-x",
    onClick: onClose,
    "aria-label": "\uB2EB\uAE30"
  }, ic("M4 4l8 8M12 4l-8 8", 16, 1.6))), React.createElement("div", {
    className: "wm-body"
  }, React.createElement("div", {
    className: "wm-ask"
  }, React.createElement("label", {
    className: "wm-lbl",
    htmlFor: "wm-ask"
  }, "\uBB34\uC5C7\uC744 \uBCFC\uAE4C\uC694?"), React.createElement("textarea", {
    id: "wm-ask",
    ref: askRef,
    rows: 3,
    value: ask,
    onChange: function onChange(e) {
      return setAsk(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        make(ask);
      }
    },
    placeholder: "\uC608: \uC774\uBC88 \uB2EC \uAC70\uB798\uCC98\uBCC4 \uB9E4\uCD9C \uC0C1\uC704 5\uACF3 \uB9C9\uB300\uADF8\uB798\uD504"
  }), React.createElement("button", {
    type: "button",
    className: "wm-go",
    onClick: function onClick() {
      return make(ask);
    },
    disabled: !ask.trim() || !!busy
  }, busy === "make" ? "만드는 중…" : "만들기"), React.createElement("div", {
    className: "wm-ideas"
  }, W_IDEAS.map(function (i) {
    return React.createElement("button", {
      key: i,
      type: "button",
      disabled: !!busy,
      onClick: function onClick() {
        setAsk(i);
        make(i);
      }
    }, i);
  }))), React.createElement("div", {
    className: "wm-pv"
  }, busy === "make" && !spec ? React.createElement("div", {
    className: "wm-blank is-busy",
    "aria-live": "polite"
  }, React.createElement("span", {
    className: "wm-dots"
  }, React.createElement("i", null), React.createElement("i", null), React.createElement("i", null))) : !spec ? React.createElement("div", {
    className: "wm-blank"
  }, ic("M8 1.5l1.6 4.1 4.4.3-3.4 2.8 1.1 4.3L8 10.6 4.3 13l1.1-4.3L2 5.9l4.4-.3z", 28, 1.2)) : React.createElement(React.Fragment, null, React.createElement("label", {
    className: "wm-name"
  }, React.createElement("span", null, "\uC774\uB984"), React.createElement("input", {
    value: spec.title,
    onChange: function onChange(e) {
      setTitleEdited(true);
      setSpec(_objectSpread(_objectSpread({}, spec), {}, {
        title: e.target.value
      }));
    }
  }), ic("M10.5 2.5l3 3L6 13H3v-3z", 14, 1.3)), React.createElement("div", {
    className: "wm-chips"
  }, chips.map(function (_ref1) {
    var _ref10 = _slicedToArray(_ref1, 5),
      k = _ref10[0],
      label = _ref10[1],
      opts = _ref10[2],
      cur = _ref10[3],
      show = _ref10[4];
    return React.createElement("div", {
      key: k,
      className: "wm-chip-w"
    }, React.createElement("button", {
      type: "button",
      className: "wm-chip" + (open === k ? " is-open" : ""),
      "aria-expanded": open === k,
      onClick: function onClick() {
        return setOpen(open === k ? null : k);
      }
    }, React.createElement("span", null, label), React.createElement("b", null, show(cur)), ic(IC.chev, 9, 1.6)), open === k ? React.createElement("div", {
      className: "wm-pop",
      role: "listbox",
      "aria-label": label
    }, opts.map(function (o) {
      return React.createElement("button", {
        key: o,
        type: "button",
        role: "option",
        "aria-selected": String(o) === String(cur),
        className: String(o) === String(cur) ? "is-on" : "",
        onClick: function onClick() {
          setOpen(null);
          if (String(o) !== String(cur)) change(_objectSpread(_objectSpread({}, spec), {}, _defineProperty({}, k, k === "top" ? Number(o) : o)));
        }
      }, show(o));
    })) : null);
  })), React.createElement("section", {
    className: "db-tray wm-prev" + (busy ? " is-busy" : "")
  }, React.createElement("div", {
    className: "db-th"
  }, React.createElement("h2", null, spec.title)), React.createElement("div", {
    className: "db-card wg-body"
  }, React.createElement(WidgetView, {
    spec: spec,
    data: data,
    anchor: anchor
  }))), React.createElement("label", {
    className: "wm-fix"
  }, ic("M8 1.5l1.6 4.1 4.4.3-3.4 2.8 1.1 4.3L8 10.6 4.3 13l1.1-4.3L2 5.9l4.4-.3z", 14, 1.4), React.createElement("input", {
    value: fix,
    onChange: function onChange(e) {
      return setFix(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        refine();
      }
    },
    placeholder: "\uACE0\uCCD0 \uB2EC\uB77C\uACE0 \uD558\uAE30 (\uC608: \uB2F4\uB2F9\uC790\uBCC4\uB85C \uBC14\uAFD4\uC918)",
    "aria-label": "\uACE0\uCCD0 \uB2EC\uB77C\uACE0 \uD558\uAE30"
  }), React.createElement("button", {
    type: "button",
    onClick: refine,
    disabled: !fix.trim() || !!busy
  }, busy === "fix" ? "고치는 중…" : "고치기")), note ? React.createElement("p", {
    className: "wm-note",
    role: "status"
  }, note) : null, React.createElement("div", {
    className: "wm-foot"
  }, React.createElement("span", {
    className: "wm-lbl2"
  }, "\uD06C\uAE30"), React.createElement("div", {
    className: "db-seg",
    role: "group",
    "aria-label": "\uD06C\uAE30"
  }, Object.keys(W_SIZES).map(function (z) {
    return React.createElement("button", {
      key: z,
      type: "button",
      className: Number(z) === spec.size ? "is-on" : "",
      "aria-pressed": Number(z) === spec.size,
      onClick: function onClick() {
        return setSpec(_objectSpread(_objectSpread({}, spec), {}, {
          size: Number(z)
        }));
      }
    }, W_SIZES[z]);
  })), React.createElement("div", {
    className: "db-grow"
  }), React.createElement("button", {
    type: "button",
    className: "wm-btn",
    onClick: undo,
    disabled: !hist.length
  }, "\uC774\uC804 \uACB0\uACFC\uB85C"), React.createElement("button", {
    type: "button",
    className: "wm-btn is-main",
    onClick: function onClick() {
      return onSave(_objectSpread(_objectSpread({}, spec), {}, {
        id: spec.id || wId()
      }));
    }
  }, initial ? "저장" : "대시보드에 추가")))))));
}
function App() {
  var _useState19 = useState(function () {
      try {
        var s = JSON.parse(localStorage.getItem("nonamed.session.v1"));
        return !!(s && s.needsProfile);
      } catch (e) {
        return false;
      }
    }),
    _useState20 = _slicedToArray(_useState19, 2),
    profileOpen = _useState20[0],
    setProfileOpen = _useState20[1];
  var _useState21 = useState(""),
    _useState22 = _slicedToArray(_useState21, 2),
    q = _useState22[0],
    setQ = _useState22[1];
  var _useState23 = useState(wRead),
    _useState24 = _slicedToArray(_useState23, 2),
    widgets = _useState24[0],
    setWidgets = _useState24[1];
  var save = function save(next) {
    setWidgets(next);
    wWrite(next);
  };
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    maker = _useState26[0],
    setMaker = _useState26[1];
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    menuFor = _useState28[0],
    setMenuFor = _useState28[1];
  useEffect(function () {
    if (!menuFor) return;
    var f = function f(e) {
      if (!e.target.closest(".wg-menu-w")) setMenuFor(null);
    };
    document.addEventListener("mousedown", f);
    return function () {
      return document.removeEventListener("mousedown", f);
    };
  }, [menuFor]);
  var data = useMemo(function () {
    return H.filterAll(q);
  }, [q]);
  var anchor = useMemo(function () {
    var ds = H.SALES.concat(H.PURCH).map(function (d) {
      return d.date;
    }).sort();
    return ds.length ? dParse(ds[ds.length - 1]) : new Date();
  }, []);
  var put = function put(sp) {
    var i = widgets.findIndex(function (w) {
      return w.id === sp.id;
    });
    save(i >= 0 ? widgets.map(function (w) {
      return w.id === sp.id ? sp : w;
    }) : [].concat(_toConsumableArray(widgets), [sp]));
    setMaker(null);
  };
  var move = function move(id, d) {
    var i = widgets.findIndex(function (w) {
        return w.id === id;
      }),
      j = i + d;
    if (j < 0 || j >= widgets.length) return;
    var a = widgets.slice();
    var _ref11 = [a[j], a[i]];
    a[i] = _ref11[0];
    a[j] = _ref11[1];
    save(a);
  };
  var resize = function resize(id, size) {
    return save(widgets.map(function (w) {
      return w.id === id ? _objectSpread(_objectSpread({}, w), {}, {
        size: size
      }) : w;
    }));
  };
  var remove = function remove(id) {
    if (window.confirm("이 위젯을 지울까요?")) save(widgets.filter(function (w) {
      return w.id !== id;
    }));
  };
  return React.createElement("div", {
    className: "layout db-root"
  }, React.createElement(Sidebar, {
    active: "home"
  }), React.createElement("div", {
    className: "db-main"
  }, React.createElement(DbTop, {
    q: q,
    setQ: setQ
  }), React.createElement("main", {
    className: "db-content"
  }, React.createElement("div", {
    className: "db-head"
  }, React.createElement("div", {
    className: "db-title"
  }, React.createElement("h1", null, "\uB300\uC2DC\uBCF4\uB4DC"), data.q ? React.createElement("span", null, "\uAC80\uC0C9: ", data.q, " ", React.createElement("button", {
    type: "button",
    className: "db-clear",
    onClick: function onClick() {
      return setQ("");
    },
    "aria-label": "\uAC80\uC0C9 \uD574\uC81C"
  }, "\u2715")) : null), widgets.length ? React.createElement("button", {
    type: "button",
    className: "wg-add-btn",
    onClick: function onClick() {
      return setMaker({});
    }
  }, ic("M8 3v10M3 8h10", 14, 1.8), " \uC704\uC82F") : null), !widgets.length ? React.createElement("button", {
    type: "button",
    className: "wg-first",
    onClick: function onClick() {
      return setMaker({});
    }
  }, React.createElement("span", {
    className: "wg-first-ic"
  }, ic("M8 3v10M3 8h10", 22, 1.6)), React.createElement("b", null, "\uC704\uC82F")) : React.createElement("div", {
    className: "wg-grid"
  }, widgets.map(function (w, i) {
    return React.createElement("section", {
      key: w.id,
      className: "db-tray wg is-" + (w.size || 2),
      "aria-label": w.title
    }, React.createElement("div", {
      className: "db-th"
    }, React.createElement("h2", null, w.title), React.createElement("div", {
      className: "wg-menu-w"
    }, React.createElement("button", {
      type: "button",
      className: "wg-dots",
      "aria-label": w.title + " 메뉴",
      "aria-expanded": menuFor === w.id,
      onClick: function onClick() {
        return setMenuFor(menuFor === w.id ? null : w.id);
      }
    }, ic("M3.5 8h.01M8 8h.01M12.5 8h.01", 16, 2.4)), menuFor === w.id ? React.createElement("div", {
      className: "wg-menu",
      role: "menu"
    }, React.createElement("button", {
      type: "button",
      role: "menuitem",
      onClick: function onClick() {
        setMenuFor(null);
        setMaker({
          spec: w
        });
      }
    }, "\uACE0\uCE58\uAE30"), React.createElement("div", {
      className: "wg-menu-sz"
    }, Object.keys(W_SIZES).map(function (z) {
      return React.createElement("button", {
        key: z,
        type: "button",
        className: Number(z) === (w.size || 2) ? "is-on" : "",
        onClick: function onClick() {
          return resize(w.id, Number(z));
        }
      }, W_SIZES[z]);
    })), React.createElement("button", {
      type: "button",
      role: "menuitem",
      disabled: i === 0,
      onClick: function onClick() {
        setMenuFor(null);
        move(w.id, -1);
      }
    }, "\uC55E\uC73C\uB85C"), React.createElement("button", {
      type: "button",
      role: "menuitem",
      disabled: i === widgets.length - 1,
      onClick: function onClick() {
        setMenuFor(null);
        move(w.id, 1);
      }
    }, "\uB4A4\uB85C"), React.createElement("button", {
      type: "button",
      role: "menuitem",
      className: "is-danger",
      onClick: function onClick() {
        setMenuFor(null);
        remove(w.id);
      }
    }, "\uC9C0\uC6B0\uAE30")) : null)), React.createElement("div", {
      className: "db-card wg-body"
    }, React.createElement(WidgetView, {
      spec: w,
      data: data,
      anchor: anchor
    })));
  }), React.createElement("button", {
    type: "button",
    className: "wg-plus",
    onClick: function onClick() {
      return setMaker({});
    },
    "aria-label": "\uC704\uC82F \uCD94\uAC00"
  }, ic("M8 3v10M3 8h10", 20, 1.6))))), maker ? React.createElement(WidgetMaker, {
    initial: maker.spec || null,
    data: data,
    anchor: anchor,
    onSave: put,
    onClose: function onClose() {
      return setMaker(null);
    }
  }) : null, profileOpen ? React.createElement(ProfileSetupModal, {
    onClose: function onClose() {
      return setProfileOpen(false);
    }
  }) : null);
}
(function () {
  var s = document.createElement("style");
  s.textContent = "\n.db-root{ --bg:#F8F8F8; background:#F8F8F8; color:#111; font-family:Inter,\"Noto Sans KR\",system-ui,sans-serif; font-size:14px; letter-spacing:-.01em; display:grid; min-height:100vh; }\n.db-root .num{ font-feature-settings:\"tnum\" 1; }\n.db-main{ min-width:0; display:flex; flex-direction:column; }\n.db-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }\n.db-grow{ flex:1; }\n.db-root button, .db-root select, .db-root input{ font-family:inherit; }\n.db-root a{ color:#111; text-decoration:none; }\n.db-root :focus-visible{ outline:2px solid #111; outline-offset:2px; }\n\n.db-top{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; padding:16px 24px; }\n.db-search{ position:relative; flex:1 1 260px; max-width:560px; display:flex; align-items:center; gap:10px; background:#EEEEEE; border-radius:10px; padding:0 12px 0 16px; height:42px; color:#555; }\n.db-search input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; color:#111; outline:none; }\n.db-search input::placeholder{ color:#6B6B6B; }\n.db-search kbd{ font:500 11px Inter,sans-serif; color:#555; border:1px solid #CFCFCF; border-radius:5px; padding:2px 6px; }\n.db-clear{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; color:#555; cursor:pointer; }\n.db-clear:hover{ background:#E2E2E2; }\n.db-btn{ height:42px; padding:0 20px; border:1px solid #111; border-radius:8px; background:#fff; color:#111 !important; font-size:14px; font-weight:500; display:inline-flex; align-items:center; white-space:nowrap; }\n.db-btn.is-main{ background:#111; color:#fff !important; }\n.db-btn:hover{ background:#F2F2F2; }.db-btn.is-main:hover{ background:#2A2A2A; }\n.db-user{ appearance:none; height:42px; display:inline-flex; align-items:center; gap:8px; padding:0 10px 0 5px; border:0; border-radius:10px; background:transparent; color:#111; cursor:pointer; font-size:13px; }\n.db-user:hover{ background:#EEEEEE; }\n.db-user .user-av{ width:32px; height:32px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; font-size:13px; font-weight:600; }\n.db-user .user-name{ display:flex; flex-direction:column; align-items:flex-start; line-height:1.25; font-weight:600; }\n.db-user .ac-co{ font-size:11px; font-weight:400; color:#6B6B6B; }\n.db-user .ac-co.is-role{ display:none; }\n@media (max-width:900px){ .db-user .user-name{ display:none; } }\n\n.db-tray{ background:#EEEEEE; border-radius:12px; padding:6px; display:flex; flex-direction:column; gap:6px; min-width:0; }\n.db-card{ background:#fff; border-radius:8px; }\n.db-filters{ margin:0 24px; flex-direction:row; flex-wrap:wrap; align-items:center; }\n.db-chip{ position:relative; height:44px; display:inline-flex; align-items:center; gap:8px; padding:0 18px 0 22px; border:0; border-radius:8px; background:#fff; color:#111; font-size:14px; cursor:pointer; white-space:nowrap; }\n.db-chip select{ appearance:none; -webkit-appearance:none; border:0; background:transparent; font-size:14px; color:#111; cursor:pointer; padding:0 2px 0 0; max-width:180px; outline:none; }\n.db-chip select:focus-visible{ outline:none; }\n.db-chip:focus-within{ box-shadow:inset 0 0 0 2px #111; }\n.db-chip.is-on{ box-shadow:inset 0 0 0 1.5px #111; font-weight:600; }\n.db-chip.is-on select{ font-weight:600; }\n.db-chip.is-static{ cursor:default; padding-right:8px; }\n.db-chip.is-static button{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; cursor:pointer; color:#555; }\n.db-reset{ padding:0 18px 0 22px; }\n.db-reset:hover{ background:#FAFAFA; }\n.db-count{ height:44px; min-width:48px; background:#fff; border-radius:8px; display:grid; place-items:center; }\n.db-count b{ background:#F4A27A; color:#111; font-size:12px; font-weight:600; border-radius:5px; padding:2px 7px; }\n\n.db-content{ padding:28px 24px 56px; display:flex; flex-direction:column; gap:16px; }\n.db-head{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding:0 8px 4px; }\n.db-title{ display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; }\n.db-title h1{ margin:0; font-size:20px; font-weight:600; letter-spacing:-.02em; }\n.db-title span{ font-size:13px; color:#6B6B6B; }\n.db-seg{ display:flex; background:#EEEEEE; border-radius:10px; padding:4px; gap:4px; }\n.db-seg button{ height:34px; padding:0 16px; border:0; border-radius:7px; background:transparent; font-size:13px; color:#111; cursor:pointer; }\n.db-seg button.is-on{ background:#fff; font-weight:600; }\n\n.db-kpis{ display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); }\n.db-kpi{ padding:18px 20px; display:flex; flex-direction:column; gap:8px; }\n.db-kpi span{ font-size:13px; color:#6B6B6B; }\n.db-kpi b{ font-size:24px; font-weight:600; letter-spacing:-.03em; }\n.db-kpi em{ font-style:normal; font-size:12px; color:#6B6B6B; }\n\n.db-row2{ display:grid; grid-template-columns:minmax(0,2fr) minmax(0,1fr); gap:16px; align-items:start; }\n@media (max-width:1100px){ .db-row2{ grid-template-columns:minmax(0,1fr); } }\n.db-col{ display:flex; flex-direction:column; gap:16px; min-width:0; }\n.db-th{ display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; padding:8px 12px 4px; }\n.db-th.is-tight{ padding:4px 4px 0 12px; }\n.db-th h2{ margin:0; font-size:14px; font-weight:600; }\n.db-th h2 span{ font-weight:400; color:#6B6B6B; font-size:12px; margin-left:6px; }\n.db-th a{ font-size:13px; color:#444 !important; }\n.db-th a:hover{ color:#111 !important; text-decoration:underline; }\n.db-legend{ display:flex; gap:16px; font-size:12px; color:#6B6B6B; }\n.db-legend span{ display:flex; align-items:center; gap:6px; }\n.db-legend i{ display:inline-block; width:14px; }\n.db-legend i.is-sale{ height:2px; background:#111; }\n.db-legend i.is-buy{ border-top:2px dashed #8A8A8A; }\n\n.db-chart{ align-self:stretch; }\n.db-chart-in{ padding:20px 24px 16px; flex:1; display:flex; flex-direction:column; gap:18px; }\n.db-focus{ display:flex; gap:32px; flex-wrap:wrap; }\n.db-focus div{ display:flex; flex-direction:column; gap:4px; }\n.db-focus span{ font-size:12px; color:#6B6B6B; }\n.db-focus b{ font-size:18px; font-weight:600; }\n.db-focus em{ font-style:normal; font-size:12px; color:#6B6B6B; font-weight:400; margin-left:2px; }\n.db-plot{ display:flex; gap:12px; }\n.db-yax{ position:relative; width:44px; height:240px; font-size:11px; color:#6B6B6B; flex:none; }\n.db-yax span{ position:absolute; right:0; line-height:14px; }\n.db-area{ flex:1; min-width:0; display:flex; flex-direction:column; gap:10px; }\n.db-canvas{ position:relative; height:240px; }\n.db-canvas svg{ position:absolute; inset:0; width:100%; height:240px; overflow:visible; }\n.db-grid{ position:absolute; left:0; right:0; border-top:1px dashed #EDEDED; }\n.db-grid.is-base{ border-top:1px solid #DADADA; }\n.db-cross{ position:absolute; top:0; bottom:0; border-left:1px solid #DADADA; pointer-events:none; }\n.db-dot{ position:absolute; width:10px; height:10px; margin-left:-5px; border-radius:50%; box-shadow:0 0 0 2px #fff; pointer-events:none; }\n.db-dot.is-sale{ background:#111; }.db-dot.is-buy{ background:#8A8A8A; }\n.db-hit{ position:absolute; inset:0; display:flex; }\n.db-hit div{ flex:1; height:100%; }\n.db-xax{ display:flex; justify-content:space-between; }\n.db-xax span{ flex:1; text-align:center; font-size:11px; color:#6B6B6B; white-space:nowrap; }\n.db-xax span:first-child{ text-align:left; }.db-xax span:last-child{ text-align:right; }\n.db-xax span.is-on{ color:#111; font-weight:600; }\n\n.db-cal-nav{ display:flex; gap:4px; }\n.db-cal-nav button{ width:36px; height:36px; border:0; border-radius:8px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#111; }\n.db-cal-nav button:hover{ background:#E2E2E2; }\n.db-cal-in{ padding:12px 12px 8px; }\n.db-cal-w{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); text-align:center; font-size:11px; color:#6B6B6B; padding-bottom:6px; }\n.db-cal-w .is-sun{ color:#B4501F; }\n.db-cal-g{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:2px; }\n.db-cal-d{ height:44px; border:0; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; font-size:13px; background:transparent; cursor:pointer; color:#111; padding:0; }\n.db-cal-d:hover{ background:#F4F4F4; }\n.db-cal-d.is-sel{ background:#EEEEEE; font-weight:600; }\n.db-cal-n{ width:26px; height:26px; line-height:26px; border-radius:50%; }\n.db-cal-n.is-sun{ color:#B4501F; }\n.db-cal-n.is-today{ background:#111; color:#fff; font-weight:600; }\n.db-cal-dot{ width:4px; height:4px; border-radius:50%; }\n.db-cal-dot.is-on{ background:#F28A55; }\n.db-cal-h{ display:flex; justify-content:space-between; align-items:center; padding:6px 12px 0; }\n.db-cal-h b{ font-size:13px; }.db-cal-h span{ font-size:12px; color:#6B6B6B; }\n.db-ev{ padding:11px 14px; display:flex; align-items:center; gap:12px; }\n.db-ev:hover{ background:#FAFAFA; }\n.db-ev-t{ flex:1; min-width:0; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.db-ev-a{ font-weight:600; }\n.db-more{ font-size:12px; color:#6B6B6B; padding:0 12px 4px; }\n\n.db-tag{ display:inline-block; font-size:12px; padding:2px 8px; border-radius:5px; border:1px solid #D6D6D6; background:#fff; white-space:nowrap; }\n.db-tag.is-\uB9E4\uC785{ background:#EEEEEE; border-color:#EEEEEE; }\n.db-tag.is-\uC785\uAE08{ background:#E8F1EA; border-color:#E8F1EA; }\n.db-tag.is-\uCD9C\uAE08{ background:#F9E3D6; border-color:#F9E3D6; }\n\n.db-tbl-wrap{ padding:4px 8px; overflow-x:auto; }\n.db-tbl{ width:100%; border-collapse:collapse; min-width:600px; }\n.db-tbl th{ text-align:left; padding:12px 10px; font-size:12px; font-weight:500; color:#6B6B6B; border-bottom:1px solid #ECECEC; white-space:nowrap; }\n.db-tbl td{ padding:13px 10px; border-bottom:1px solid #F3F3F3; color:#444; white-space:nowrap; }\n.db-tbl tr:last-child td{ border-bottom:0; }\n.db-tbl td a{ color:#444 !important; }\n.db-tbl td a:hover{ color:#111 !important; text-decoration:underline; }\n.db-tbl .is-r{ text-align:right; }\n.db-tbl .is-b{ color:#111; font-weight:500; }\n.db-tbl .is-m{ max-width:220px; overflow:hidden; text-overflow:ellipsis; }\n\n.db-li{ padding:12px 16px; display:flex; justify-content:space-between; align-items:center; gap:12px; }\n.db-li > div{ display:flex; flex-direction:column; gap:2px; min-width:0; }\n.db-li > div b{ font-weight:500; }\n.db-li > div span{ font-size:12px; color:#6B6B6B; }\n.db-li > b{ font-weight:600; }\n.db-badge{ background:#F4A27A; color:#111; font-size:12px; font-weight:600; border-radius:5px; padding:2px 8px; }\n.db-empty{ padding:16px; font-size:13px; color:#6B6B6B; text-align:center; }\n\n@media (max-width:760px){\n  .db-kpis{ grid-template-columns:repeat(2,minmax(0,1fr)); }\n  .db-kpi{ padding:14px; }\n  .db-kpi b{ font-size:19px; }\n  .db-root{ padding-bottom:90px; }\n  .db-top{ padding:12px 16px; }\n  .db-filters{ margin:0 16px; }\n  .db-content{ padding:20px 16px 40px; }\n  .db-chip{ padding:0 14px; }\n  .db-focus{ gap:20px; }\n}\n\n/* \u2500\u2500 \uC704\uC82F \u2500\u2500 */\n.wg-add-btn{ height:40px; padding:0 16px; border:0; border-radius:10px; background:#111; color:#fff; font-size:14px; font-weight:600; display:inline-flex; align-items:center; gap:6px; cursor:pointer; }\n.wg-add-btn:hover{ background:#2A2A2A; }\n.wg-first{ appearance:none; cursor:pointer; margin-top:8px; min-height:360px; border:2px dashed #D4D4D4; border-radius:20px; background:linear-gradient(180deg,#FFFFFF,#F6F6F6); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; color:#111; transition:border-color .15s, transform .15s, box-shadow .15s; }\n.wg-first:hover{ border-color:#111; box-shadow:0 12px 32px rgba(0,0,0,.06); }\n.wg-first b{ font-size:18px; font-weight:600; letter-spacing:-.02em; }\n.wg-first-ic{ width:64px; height:64px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; box-shadow:0 10px 24px rgba(0,0,0,.18); transition:transform .15s; }\n.wg-first:hover .wg-first-ic{ transform:scale(1.06); }\n.wg-grid{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:16px; align-items:start; }\n.wg.is-1{ grid-column:span 1; } .wg.is-2{ grid-column:span 2; } .wg.is-4{ grid-column:span 4; }\n@media (max-width:1100px){ .wg-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } .wg.is-4,.wg.is-2{ grid-column:span 2; } }\n@media (max-width:760px){ .wg-grid{ grid-template-columns:minmax(0,1fr); } .wg.is-1,.wg.is-2,.wg.is-4{ grid-column:span 1; } }\n.wg-plus{ appearance:none; cursor:pointer; min-height:120px; border:2px dashed #D4D4D4; border-radius:12px; background:transparent; color:#6B6B6B; display:grid; place-items:center; }\n.wg-plus:hover{ border-color:#111; color:#111; background:#fff; }\n.wg-body{ padding:16px 18px; min-height:120px; }\n.wg-menu-w{ position:relative; }\n.wg-dots{ width:32px; height:32px; border:0; border-radius:8px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#444; }\n.wg-dots:hover{ background:#E2E2E2; }\n.wg-menu{ position:absolute; right:0; top:36px; z-index:20; min-width:170px; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }\n.wg-menu > button{ height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; text-align:left; font-size:14px; cursor:pointer; color:#111; }\n.wg-menu > button:hover:not(:disabled){ background:#F3F3F3; }\n.wg-menu > button:disabled{ opacity:.35; cursor:default; }\n.wg-menu > button.is-danger{ color:#B4501F; }\n.wg-menu-sz{ display:flex; gap:3px; background:#EEEEEE; border-radius:8px; padding:3px; margin:2px 0; }\n.wg-menu-sz button{ flex:1; height:30px; border:0; border-radius:6px; background:transparent; font-size:12px; cursor:pointer; }\n.wg-menu-sz button.is-on{ background:#fff; font-weight:600; }\n.wg-empty{ padding:28px 8px; text-align:center; font-size:13px; color:#6B6B6B; }\n.wg-card{ display:flex; flex-direction:column; gap:6px; }\n.wg-card span{ font-size:13px; color:#6B6B6B; } .wg-card b{ font-size:30px; font-weight:600; letter-spacing:-.03em; } .wg-card em{ font-style:normal; font-size:12px; color:#6B6B6B; }\n.wg-list{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; }\n.wg-list li{ display:flex; align-items:center; gap:10px; padding:10px 2px; border-bottom:1px solid #F3F3F3; }\n.wg-list li:last-child{ border-bottom:0; }\n.wg-i{ width:18px; color:#6B6B6B; font-size:12px; }\n.wg-n{ flex:1; min-width:0; display:flex; flex-direction:column; gap:1px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.wg-n em{ font-style:normal; font-size:11px; color:#6B6B6B; }\n.wg-hbar{ display:flex; flex-direction:column; gap:12px; }\n.wg-hrow{ display:grid; grid-template-columns:minmax(70px,120px) 1fr auto; align-items:center; gap:10px; font-size:13px; }\n.wg-hk{ font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.wg-ht{ height:10px; border-radius:5px; background:#F0F0F0; overflow:hidden; } .wg-ht span{ display:block; height:100%; border-radius:5px; background:#111; }\n.wg-vbar{ display:flex; align-items:flex-end; gap:10px; height:200px; overflow-x:auto; }\n.wg-vcol{ flex:1; min-width:28px; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:5px; }\n.wg-vv{ font-size:10px; color:#444; }\n.wg-vb{ width:100%; max-width:44px; border-radius:5px 5px 0 0; background:#111; }\n.wg-vk{ font-size:11px; color:#6B6B6B; white-space:nowrap; max-width:100%; overflow:hidden; text-overflow:ellipsis; }\n/* \uC704\uC82F \uB9CC\uB4E4\uAE30 \uCC3D */\n.wm-root{ position:fixed; inset:0; z-index:70; display:grid; place-items:center; padding:24px; }\n.wm-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); cursor:default; }\n.wm{ position:relative; width:min(1040px,100%); max-height:calc(100dvh - 48px); overflow:auto; background:#fff; border-radius:18px; box-shadow:0 30px 80px rgba(0,0,0,.25); display:flex; flex-direction:column; font-family:Inter,\"Noto Sans KR\",system-ui,sans-serif; color:#111; }\n.wm-head{ display:flex; align-items:center; justify-content:space-between; padding:18px 24px 14px; border-bottom:1px solid #F0F0F0; position:sticky; top:0; background:#fff; z-index:2; }\n.wm-head h2{ margin:0; font-size:20px; font-weight:700; }\n.wm-x{ width:36px; height:36px; border:0; border-radius:10px; background:transparent; display:grid; place-items:center; cursor:pointer; }\n.wm-x:hover{ background:#F3F3F3; }\n.wm-body{ display:grid; grid-template-columns:340px 1fr; min-height:560px; }\n.wm-ask{ padding:20px 24px; border-right:1px solid #F0F0F0; display:flex; flex-direction:column; gap:12px; }\n.wm-lbl{ font-size:13px; font-weight:600; color:#444; }\n.wm-ask textarea{ border:2px solid #111; border-radius:12px; padding:12px 14px; font:15px/1.5 Inter,\"Noto Sans KR\",sans-serif; resize:none; outline:none; color:#111; }\n.wm-go{ height:46px; border:0; border-radius:12px; background:#111; color:#fff; font-size:15px; font-weight:600; cursor:pointer; }\n.wm-go:disabled{ opacity:.35; cursor:default; }\n.wm-ideas{ display:flex; flex-wrap:wrap; gap:6px; }\n.wm-ideas button{ height:32px; padding:0 12px; border:1px solid #E2E2E2; border-radius:999px; background:#fff; font-size:13px; color:#111; cursor:pointer; }\n.wm-ideas button:hover{ border-color:#111; }\n.wm-pv{ padding:20px 24px; display:flex; flex-direction:column; gap:14px; background:#FBFBFB; min-width:0; }\n.wm-blank.is-busy{ color:#111; }\n.wm-dots{ display:flex; gap:6px; }\n.wm-dots i{ width:8px; height:8px; border-radius:50%; background:#111; animation:wmDot 1s infinite ease-in-out; }\n.wm-dots i:nth-child(2){ animation-delay:.15s; } .wm-dots i:nth-child(3){ animation-delay:.3s; }\n@keyframes wmDot{ 0%,80%,100%{ opacity:.2; transform:translateY(0); } 40%{ opacity:1; transform:translateY(-4px); } }\n.wm-prev.is-busy{ opacity:.45; transition:opacity .2s; }\n.wm-note{ margin:0; font-size:12px; color:#6B6B6B; }\n.wm-blank{ flex:1; display:grid; place-items:center; color:#CFCFCF; border:2px dashed #E6E6E6; border-radius:14px; min-height:300px; }\n.wm-name{ display:flex; align-items:center; gap:10px; height:44px; border-radius:10px; background:#fff; border:1px solid #E2E2E2; padding:0 12px; color:#6B6B6B; }\n.wm-name span{ font-size:13px; flex:none; }\n.wm-name input{ flex:1; min-width:0; border:0; outline:none; background:transparent; font-size:15px; font-weight:600; color:#111; }\n.wm-name:focus-within{ border-color:#111; }\n.wm-chips{ display:flex; flex-wrap:wrap; gap:6px; }\n.wm-chip-w{ position:relative; }\n.wm-chip{ height:36px; padding:0 12px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:13px; color:#111; display:flex; align-items:center; gap:6px; cursor:pointer; }\n.wm-chip span{ color:#6B6B6B; } .wm-chip b{ font-weight:600; }\n.wm-chip.is-open,.wm-chip:hover{ border-color:#111; }\n.wm-pop{ position:absolute; left:0; top:42px; z-index:5; min-width:170px; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }\n.wm-pop button{ height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; font-size:14px; text-align:left; cursor:pointer; color:#111; }\n.wm-pop button:hover{ background:#F6F6F6; } .wm-pop button.is-on{ background:#F0F0F0; font-weight:600; }\n.wm-prev{ min-width:0; }\n.wm-fix{ display:flex; align-items:center; gap:8px; height:48px; border-radius:12px; background:#EEEEEE; padding:0 6px 0 14px; color:#555; }\n.wm-fix input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; outline:none; color:#111; }\n.wm-fix button{ height:36px; padding:0 14px; border:0; border-radius:9px; background:#111; color:#fff; font-size:13px; font-weight:600; cursor:pointer; }\n.wm-fix button:disabled{ opacity:.35; cursor:default; }\n.wm-foot{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }\n.wm-lbl2{ font-size:13px; color:#6B6B6B; }\n.wm-btn{ height:44px; padding:0 18px; border:1px solid #DADADA; border-radius:12px; background:#fff; font-size:14px; cursor:pointer; color:#111; }\n.wm-btn:disabled{ opacity:.35; cursor:default; }\n.wm-btn.is-main{ border:0; background:#111; color:#fff; font-weight:600; padding:0 20px; }\n@media (max-width:760px){\n  .wm-root{ padding:0; place-items:end stretch; }\n  .wm{ width:100%; max-height:calc(100dvh - 24px); border-radius:18px 18px 0 0; }\n  .wm-body{ grid-template-columns:minmax(0,1fr); }\n  .wm-ask{ border-right:0; border-bottom:1px solid #F0F0F0; padding:16px; }\n  .wm-pv{ padding:16px; }\n  .wg-first{ min-height:260px; }\n}\n\n/* \uBA54\uB274 \uC124\uC815 \uD31D\uC5C5 (\uC774 \uD654\uBA74\uC5D0\uB294 \uACF5\uD1B5 \uD31D\uC5C5 \uC2A4\uD0C0\uC77C\uC774 \uC5C6\uC5B4 \uB530\uB85C \uB460) */\n.modal-root{ position:fixed; inset:0; z-index:50; display:grid; place-items:center; padding:clamp(16px,4vw,40px); }\n.modal-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.42); }\n.modal{ position:relative; width:min(960px,100%); max-height:calc(100vh - 80px); background:#fff; border:1px solid rgba(0,0,0,.1); border-radius:16px; box-shadow:0 40px 80px -20px rgba(0,0,0,.28); display:flex; flex-direction:column; overflow:hidden; font-family:Inter,\"Noto Sans KR\",sans-serif; color:#111; }\n.modal-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:22px 24px 16px; border-bottom:1px solid #F0F0F0; }\n.modal-title{ font-weight:700; font-size:20px; letter-spacing:-.015em; margin:0; }\n.modal-close{ border:0; width:36px; height:36px; border-radius:10px; background:transparent; cursor:pointer; color:#444; }\n.modal-close:hover{ background:#EEEEEE; }\n.modal-foot{ padding:14px 24px; border-top:1px solid #F0F0F0; background:#FAFAFA; display:flex; align-items:center; gap:16px; flex-wrap:wrap; }\n.btn-primary,.btn-ghost{ appearance:none; cursor:pointer; height:40px; padding:0 16px; border-radius:10px; display:inline-flex; align-items:center; gap:8px; font:500 13.5px \"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.btn-primary{ border:0; background:#111; color:#fff; }\n.btn-ghost{ border:1px solid rgba(0,0,0,.14); background:#fff; color:#333; }\n.btn-ghost:hover{ background:#F4F4F4; }\n.btn-kbd{ font:600 10px \"JetBrains Mono\",monospace; opacity:.7; }\n\n.psm-root{ position:fixed; inset:0; z-index:120; display:grid; place-items:center; padding:20px; }\n.psm-scrim{ position:absolute; inset:0; background:rgba(31,30,28,.4); backdrop-filter:blur(2px); }\n.psm{ position:relative; width:min(520px,100%); background:var(--card); color:var(--ink); border-radius:20px; padding:26px 28px 22px; box-shadow:0 30px 80px -20px rgba(31,30,28,.45); display:flex; flex-direction:column; gap:14px; }\n.psm h2{ margin:0; font-size:20px; letter-spacing:-.01em; }\n.psm p{ margin:0; font-size:13px; color:var(--ink-2); text-wrap:pretty; }\n.psm-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }\n.psm-fld{ display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:var(--ink-2); }\n.psm-fld input{ height:42px; padding:0 13px; border:1px solid var(--line); border-radius:11px; background:#fff; font:500 14px \"Noto Sans KR\",sans-serif; color:var(--ink); outline:none; }\n.psm-fld input:focus{ border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent); }\n.psm-fld input.is-mono{ font-family:\"JetBrains Mono\",monospace; }\n.psm-err{ font-size:12px; color:#B5462F; }\n.psm-foot{ display:flex; justify-content:flex-end; gap:8px; margin-top:4px; }\n.psm-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid var(--line); background:#fff; color:var(--ink); font:600 13.5px \"Noto Sans KR\",sans-serif; cursor:pointer; display:inline-flex; align-items:center; gap:8px; }\n.psm-btn.is-pri{ background:var(--ink); border-color:var(--ink); color:var(--card); }\n.psm-btn kbd{ font:600 10px \"JetBrains Mono\",monospace; opacity:.7; }\n@media (max-width:560px){ .psm-grid{ grid-template-columns:1fr; } }";
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App, null));