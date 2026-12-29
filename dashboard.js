"use strict";

var _excluded = ["reply"];
function _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _inherits(t, r) { if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(r && r.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), r && _setPrototypeOf(t, r); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _callSuper(e, c, p) { return c = _getPrototypeOf(c), _possibleConstructorReturn(e, _isNativeReflectConstruct() ? Reflect.construct(c, p || [], _getPrototypeOf(e).constructor) : c.apply(e, p)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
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
  return (/^(S-|a-)/.test(d.id) ? "매출관리.html" : /^(P-|b-)/.test(d.id) ? "매입관리.html" : "입출금관리.html") + "?q=" + encodeURIComponent(d.id);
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
    }, React.createElement("span", null, label), React.createElement("input", _objectSpread({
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
  }, React.createElement("h2", null, "\uD658\uC601\uD569\uB2C8\uB2E4", s.ceo ? ", ".concat(s.ceo, "\uB2D8") : ""), React.createElement("div", {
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
var dbReadList = function dbReadList(k) {
  try {
    var v = JSON.parse(localStorage.getItem(k));
    return Array.isArray(v) ? v : null;
  } catch (e) {
    return null;
  }
};
function dbSearchSets(q) {
  var H0 = window.HANA || {};
  var ps = dbReadList("nonamed.list.partners.v1"),
    is = dbReadList("nonamed.list.items.v1");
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
var DB_PICK_COLS = {
  거래처: [["code", "코드", "90px", 1], ["name", "거래처명", "minmax(120px,1.4fr)"], ["ceo", "대표자", "90px"], ["phone", "전화번호", "130px", 1], ["region", "지역", "90px"]],
  품목: [["code", "코드", "90px", 1], ["name", "품목명", "minmax(120px,1.4fr)"], ["spec", "규격", "100px"], ["unit", "단위", "70px"]]
};
var DB_NEW_HREF = {
  거래처: "거래처등록.html?new=1",
  품목: "품목리스트.html?new=1"
};
function DbSearchPop(_ref2) {
  var q0 = _ref2.q0,
    onPick = _ref2.onPick,
    onClose = _ref2.onClose;
  var _useState5 = useState(q0 || ""),
    _useState6 = _slicedToArray(_useState5, 2),
    q = _useState6[0],
    setQ = _useState6[1];
  var _useState7 = useState(q0 || ""),
    _useState8 = _slicedToArray(_useState7, 2),
    aq = _useState8[0],
    setAq = _useState8[1];
  var sets = useMemo(function () {
    return dbSearchSets(aq);
  }, [aq]);
  var _useState9 = useState(function () {
      var s0 = dbSearchSets(q0);
      return s0.거래처.length || !s0.품목.length ? "거래처" : "품목";
    }),
    _useState0 = _slicedToArray(_useState9, 2),
    kind = _useState0[0],
    setKind = _useState0[1];
  var _useState1 = useState(0),
    _useState10 = _slicedToArray(_useState1, 2),
    act = _useState10[0],
    setAct = _useState10[1];
  var rowsAll = sets[kind] || [];
  var pg = useNmPage(rowsAll, aq + "|" + kind);
  var rows = pg.paged;
  React.useEffect(function () {
    setAct(0);
  }, [pg.page]);
  useEffect(function () {
    setAct(0);
  }, [aq, kind]);
  var inRef = useRef(null);
  useEffect(function () {
    inRef.current && inRef.current.focus();
  }, []);
  var listRef = useRef(null);
  useEffect(function () {
    var el = listRef.current && listRef.current.children[act];
    el && el.scrollIntoView({
      block: "nearest"
    });
  }, [act]);
  var addNew = function addNew() {
    onClose();
    window.dispatchEvent(new CustomEvent("nm:popup", {
      detail: {
        href: DB_NEW_HREF[kind] + (q.trim() ? "&name=" + encodeURIComponent(q.trim()) : ""),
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
  var cols = DB_PICK_COLS[kind],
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
  }, ic("M4 4l8 8M12 4l-8 8", 18, 1.6))), React.createElement("label", {
    className: "dbp-q"
  }, ic(IC.search, 18), React.createElement("input", {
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
function DbTop(_ref3) {
  var q = _ref3.q,
    setQ = _ref3.setQ;
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    pop = _useState12[0],
    setPop = _useState12[1];
  var ref = useRef(null);
  var _useState13 = useState(q),
    _useState14 = _slicedToArray(_useState13, 2),
    txt = _useState14[0],
    setTxt = _useState14[1];
  useEffect(function () {
    setTxt(q);
  }, [q]);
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
  }, window.AccountMenu ? React.createElement(window.AccountMenu, {
    className: "db-user"
  }) : null, React.createElement("div", {
    className: "db-grow"
  }), React.createElement("label", {
    className: "db-search"
  }, ic(IC.search, 15), React.createElement("span", {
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
  }, "\u2715") : React.createElement("kbd", null, "Ctrl K")), pop ? React.createElement(DbSearchPop, {
    q0: pop.q,
    onClose: function onClose() {
      return setPop(null);
    },
    onPick: function onPick(r) {
      setPop(null);
      setTxt(r.name);
      setQ(r.name);
    }
  }) : null);
}
var W_KEY = "nonamed.dash.widgets.v1";
var wPK = function wPK(r) {
  return typeof nmPK === "function" ? nmPK(r) : String(r && r.partnerCode || "~" + (r && r.partner || ""));
};
var wIK = function wIK(l) {
  return typeof nmIK === "function" ? nmIK(l) : String(l && l.code || "~" + (l && (l.item || l.name) || ""));
};
var wPName = function wPName(k, f) {
  return typeof nmPName === "function" ? nmPName(k, f) : f || String(k || "").replace(/^~/, "");
};
var wIName = function wIName(k, f) {
  return typeof nmIName === "function" ? nmIName(k, f) : f || String(k || "").replace(/^~/, "");
};
var W_BUCKETS = ["월", "주", "일", "요일"];
var W_AGGS = ["합계", "평균", "최대", "최소"];
var W_SHAPES = {
  table: "표 (라인별)",
  hbar: "가로 막대",
  vbar: "세로 막대",
  list: "목록",
  card: "숫자 카드",
  calendar: "달력",
  btn: "버튼만"
};
var W_COLS = {
  매출: ["일자", "거래처", "품목", "수량", "단가", "합계금액"],
  매입: ["일자", "거래처", "품목", "수량", "단가", "합계금액"],
  수금: ["일자", "거래처", "금액", "메모"],
  지급: ["일자", "거래처", "금액", "메모"],
  입출금: ["일자", "구분", "거래처", "금액", "적요"],
  미수금: ["거래처", "금액"],
  미지급금: ["거래처", "금액"],
  거래처: ["거래처코드", "거래처", "대표", "구분", "지역"],
  품목: ["품목코드", "품목", "현재고", "안전재고", "판매가"],
  재고조정: ["일자", "품목", "증감", "수량", "사유"],
  활동: ["일자", "유형", "거래처", "제목", "결과"],
  세금: ["일자", "구분", "거래처", "증빙유형", "합계금액", "발행상태"]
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
  3: "3칸",
  4: "4칸"
};
var W_MONEY = /금액|단가|가액|부가세|입고가|판매가|잔액|차변|대변/;
var F = function F(k, t, s, opts) {
  return _objectSpread({
    k: k,
    t: t,
    s: s !== false
  }, opts ? {
    opts: opts
  } : {});
};
var wRd = function wRd(k, d) {
  try {
    var v = JSON.parse(localStorage.getItem(k));
    return v == null ? d : v;
  } catch (e) {
    return d;
  }
};
function wDocExtras(ns) {
  var hdr = wRd("nonamed." + ns + ".hdrFields.v1", []).filter(function (f) {
    return f && f.key && f.label;
  }).map(function (f) {
    return _objectSpread(_objectSpread({}, F(f.label, "문자", false)), {}, {
      src: "hdr",
      key: f.key
    });
  });
  var cols = wRd("nonamed." + ns + ".entryCols.v1", []).filter(function (c) {
    return c && c.key && c.label;
  }).map(function (c) {
    return _objectSpread(_objectSpread({}, F(c.label, /money|num|number/.test(c.type || "") ? "숫자" : "문자", false)), {}, {
      src: "line",
      key: c.key
    });
  });
  return hdr.concat(cols);
}
function wSlotExtras(metaKey) {
  var m = wRd(metaKey, {}) || {};
  var out = [];
  Object.keys(m).forEach(function (k) {
    var x = m[k] || {},
      mm = /^x([tns])(\d+)$/.exec(k);
    if (!mm || !x.on || x.hide) return;
    var t = mm[1] === "n" ? "숫자" : mm[1] === "s" ? "그룹" : "문자";
    out.push(_objectSpread(_objectSpread({}, F(x.label || (t === "숫자" ? "숫자형" : t === "그룹" ? "그룹" : "문자형") + mm[2], t, false)), {}, {
      src: "slot",
      key: k
    }));
  });
  return out;
}
function wDocFields(kind) {
  var ns = kind === "매출" ? "sales" : "purchase";
  var gm = wRd("nonamed." + ns + ".gridMeta.v1", {}) || {},
    bl = wRd("nonamed." + ns + ".baseLabels.v1", {}) || {};
  var lab = function lab(f, l) {
    return l && l !== f.k ? _objectSpread(_objectSpread({}, f), {}, {
      label: l
    }) : f;
  };
  return [F("전표번호", "코드"), lab(F("일자", "날짜"), gm.date && gm.date.label), lab(F("거래처", "코드"), gm.partner && gm.partner.label || (kind === "매입" ? "매입처" : "")), F("거래처코드", "코드"), F("상태", "선택", true, ["주문", "완료"]), lab(F("담당자", "문자", false), gm.mgr && gm.mgr.label), F("품목코드", "코드"), lab(F("품목", "코드"), bl.name), lab(F("규격", "문자"), bl.spec), lab(F("단위", "문자"), bl.unit), F("과세구분", "선택", true, ["과세", "면세"]), lab(F("수량", "숫자"), bl.qty), lab(F("단가", "숫자"), bl.price), lab(F("공급가액", "숫자"), bl.supply), lab(F("부가세", "숫자"), bl.vat), F("합계금액", "숫자"), lab(F("적요", "문자", false), bl.memo)].concat(wDocExtras(ns));
}
function wDerived(data) {
  var tax = [];
  [["매출", data.sales], ["매입", data.purch]].forEach(function (_ref4) {
    var _ref5 = _slicedToArray(_ref4, 2),
      g = _ref5[0],
      docs = _ref5[1];
    return docs.filter(function (d) {
      return d.status === "완료";
    }).forEach(function (d, i) {
      return tax.push({
        전표번호: "T-" + d.id.slice(2),
        일자: d.date,
        구분: g,
        거래처: d.partner,
        증빙유형: d.vat ? "전자세금계산서" : "계산서",
        발행상태: i % 4 === 0 ? "발행대기" : i % 4 === 3 ? "전송마감" : "발행완료",
        공급가액: d.supply,
        부가세: d.vat,
        합계금액: d.total
      });
    });
  });
  var TY = ["통화", "방문", "미팅", "메모", "이메일"],
    RS = ["진행중", "완료", "재연락", "보류"];
  var act = data.sales.map(function (d, i) {
    return {
      활동번호: "A-" + d.id.slice(2),
      일자: d.date,
      유형: TY[i % 5],
      거래처: d.partner,
      제목: TY[i % 5] + " · " + (d.lines[0] ? d.lines[0].name : ""),
      결과: RS[i % 4],
      담당: d.mgr || "-"
    };
  });
  var RE = ["실사 차이", "파손·폐기", "분실", "샘플 사용", "기타"];
  var adj = data.items.slice(0, 8).map(function (it, i) {
    return {
      전표번호: "J-26-" + String(31 + i).padStart(4, "0"),
      일자: (data.sales[i % (data.sales.length || 1)] || {
        date: ""
      }).date,
      품목: it.name,
      증감: i % 3 === 2 ? "+" : "-",
      수량: 1 + i * 3 % 7,
      사유: RE[i % 5],
      비고: ""
    };
  });
  return {
    tax: tax,
    act: act,
    adj: adj
  };
}
function wBalance(docs, cash, kind) {
  var m = {},
    last = {},
    nm = {};
  cash.filter(function (c) {
    return c.kind === kind;
  }).forEach(function (c) {
    var k = wPK(c);
    nm[k] = nm[k] || c.partner;
    if (!last[k] || c.date > last[k]) last[k] = c.date;
  });
  docs.forEach(function (d) {
    var k = wPK(d);
    nm[k] = nm[k] || d.partner;
    m[k] = (m[k] || 0) + d.total;
  });
  cash.filter(function (c) {
    return c.kind === kind;
  }).forEach(function (c) {
    var k = wPK(c);
    m[k] = (m[k] || 0) - c.amount;
  });
  return Object.entries(m).filter(function (_ref6) {
    var _ref7 = _slicedToArray(_ref6, 2),
      v = _ref7[1];
    return v > 0;
  }).map(function (_ref8) {
    var _ref9 = _slicedToArray(_ref8, 2),
      k = _ref9[0],
      v = _ref9[1];
    return {
      거래처: wPName(k, nm[k]),
      _pk: k,
      금액: v,
      _last: last[k] || ""
    };
  });
}
function wDocRows(docs, ns) {
  var ex = wDocExtras(ns),
    out = [];
  docs.forEach(function (d) {
    return (d.lines.length ? d.lines : [{}]).forEach(function (l) {
      var sup = (l.qty || 0) * (l.price || 0),
        vat = window.nmLineVat ? window.nmLineVat(l) : l.tax === "과세" ? Math.floor(sup * 0.1) : 0;
      var r = {
        _doc: d.id,
        _pk: wPK(d),
        _ik: wIK(l),
        전표번호: d.id,
        일자: d.date,
        거래처: d.partner,
        거래처코드: d.partnerCode || "",
        상태: d.status,
        담당자: d.mgr || "",
        품목코드: l.code || "",
        품목: l.name || "",
        규격: l.spec || "",
        단위: l.unit || "",
        과세구분: l.tax || "",
        수량: l.qty || 0,
        단가: l.price || 0,
        공급가액: sup,
        부가세: vat,
        합계금액: sup + vat,
        적요: l.memo || ""
      };
      ex.forEach(function (f) {
        var v = f.src === "hdr" ? (d.hdr || {})[f.key] : l[f.key];
        r[f.k] = f.t === "숫자" ? Number(String(v || "").replace(/[^0-9.-]/g, "")) || 0 : v || "";
      });
      out.push(r);
    });
  });
  return out;
}
var wSlotRow = function wSlotRow(r, src, ex) {
  ex.forEach(function (f) {
    var v = src[f.key];
    r[f.k] = f.t === "숫자" ? Number(String(v || "").replace(/[^0-9.-]/g, "")) || 0 : v || "";
  });
  return r;
};
var W_MENU_DEFS = {
  매출: {
    date: true,
    fields: function fields() {
      return wDocFields("매출");
    },
    rows: function rows(D) {
      return wDocRows(D.sales, "sales");
    },
    d: {
      group: "거래처",
      value: "합계금액"
    }
  },
  매입: {
    date: true,
    fields: function fields() {
      return wDocFields("매입");
    },
    rows: function rows(D) {
      return wDocRows(D.purch, "purchase");
    },
    d: {
      group: "거래처",
      value: "합계금액"
    }
  },
  수금: {
    date: true,
    fields: function fields() {
      return [F("일자", "날짜"), F("거래처", "코드"), F("금액", "숫자"), F("메모", "문자")];
    },
    rows: function rows(D) {
      return D.cash.filter(function (c) {
        return c.kind === "입금";
      }).map(function (c) {
        return {
          _pk: wPK(c),
          일자: c.date,
          거래처: c.partner,
          금액: c.amount,
          메모: c.memo || ""
        };
      });
    },
    d: {
      group: "거래처",
      value: "금액"
    }
  },
  지급: {
    date: true,
    fields: function fields() {
      return [F("일자", "날짜"), F("거래처", "코드"), F("금액", "숫자"), F("메모", "문자")];
    },
    rows: function rows(D) {
      return D.cash.filter(function (c) {
        return c.kind !== "입금";
      }).map(function (c) {
        return {
          _pk: wPK(c),
          일자: c.date,
          거래처: c.partner,
          금액: c.amount,
          메모: c.memo || ""
        };
      });
    },
    d: {
      group: "거래처",
      value: "금액"
    }
  },
  입출금: {
    date: true,
    fields: function fields() {
      return [F("전표번호", "코드"), F("일자", "날짜"), F("구분", "선택", true, ["입금", "출금"]), F("계좌", "코드"), F("계정과목", "코드"), F("거래처", "코드"), F("금액", "숫자"), F("적요", "문자", false)];
    },
    rows: function rows(D) {
      return D.cash.map(function (c) {
        return {
          _doc: c.id,
          전표번호: c.id,
          일자: c.date,
          구분: c.kind === "입금" ? "입금" : "출금",
          계좌: c.account || "기본 계좌",
          계정과목: c.kind === "입금" ? "외상매출금" : "외상매입금",
          거래처: c.partner,
          금액: c.amount,
          적요: c.memo || ""
        };
      });
    },
    d: {
      group: "구분",
      value: "금액"
    }
  },
  미수금: {
    date: false,
    fields: function fields() {
      return [F("거래처", "코드"), F("금액", "숫자")];
    },
    rows: function rows(D) {
      return wBalance(D.sales, D.cash, "입금");
    },
    d: {
      group: "거래처",
      value: "금액",
      shape: "list"
    }
  },
  미지급금: {
    date: false,
    fields: function fields() {
      return [F("거래처", "코드"), F("금액", "숫자")];
    },
    rows: function rows(D) {
      return wBalance(D.purch, D.cash, "출금");
    },
    d: {
      group: "거래처",
      value: "금액",
      shape: "list"
    }
  },
  거래처: {
    date: false,
    fields: function fields() {
      return [F("거래처코드", "코드"), F("거래처", "문자"), F("대표", "문자"), F("구분", "그룹", false), F("지역", "주소")].concat(wSlotExtras("nonamed.partner.fldMeta.v1"));
    },
    rows: function rows(D) {
      var ex = wSlotExtras("nonamed.partner.fldMeta.v1");
      return D.partners.map(function (p) {
        return wSlotRow({
          거래처코드: p.code,
          거래처: p.name,
          대표: p.ceo || "",
          구분: p.kind || "",
          지역: p.region || p.addr || ""
        }, p, ex);
      });
    },
    d: {
      group: "구분",
      value: "건수",
      shape: "list",
      top: 0
    }
  },
  품목: {
    date: false,
    fields: function fields() {
      return [F("품목코드", "코드"), F("품목", "문자"), F("규격", "문자"), F("단위", "문자"), F("과세구분", "선택", true, ["과세", "면세"]), F("상태", "선택", true, ["판매중", "품절"]), F("주거래처", "코드"), F("입고가", "숫자"), F("판매가", "숫자"), F("현재고", "숫자"), F("안전재고", "숫자"), F("재고금액", "숫자")].concat(wSlotExtras("nonamed.item.fldMeta.v1"));
    },
    rows: function rows(D) {
      var ex = wSlotExtras("nonamed.item.fldMeta.v1");
      return D.items.map(function (i) {
        return wSlotRow({
          품목코드: i.code,
          품목: i.name + (i.spec ? " " + i.spec : ""),
          규격: i.spec || "",
          단위: i.unit || "",
          과세구분: i.tax || "",
          상태: i.status || "",
          주거래처: i.partner || "",
          입고가: i.cost || 0,
          판매가: i.price || 0,
          현재고: i.stock || 0,
          안전재고: i.safety || 0,
          재고금액: (i.stock || 0) * (i.cost || 0),
          _low: (i.stock || 0) < (i.safety || 0)
        }, i, ex);
      });
    },
    d: {
      group: "품목",
      value: "재고금액"
    }
  },
  재고조정: {
    date: true,
    fields: function fields() {
      return [F("전표번호", "코드"), F("일자", "날짜"), F("품목", "코드"), F("증감", "선택", true, ["+", "-"]), F("수량", "숫자"), F("사유", "선택", true, ["실사 차이", "파손·폐기", "분실", "샘플 사용", "기타"]), F("비고", "문자", false)];
    },
    rows: function rows(D) {
      return wDerived(D).adj;
    },
    d: {
      group: "사유",
      value: "수량",
      period: "올해"
    }
  },
  활동: {
    date: true,
    fields: function fields() {
      return [F("활동번호", "코드"), F("일자", "날짜"), F("유형", "선택", true, ["통화", "방문", "미팅", "메모", "이메일"]), F("거래처", "코드"), F("제목", "문자"), F("결과", "선택", true, ["진행중", "완료", "재연락", "보류"]), F("담당", "문자", false)];
    },
    rows: function rows(D) {
      return wDerived(D).act;
    },
    d: {
      group: "유형",
      value: "건수"
    }
  },
  세금: {
    date: true,
    fields: function fields() {
      return [F("전표번호", "코드"), F("일자", "날짜"), F("구분", "선택", true, ["매출", "매입"]), F("거래처", "코드"), F("증빙유형", "선택", true, ["전자세금계산서", "계산서", "현금영수증", "신용카드"]), F("발행상태", "선택", true, ["발행대기", "발행완료", "전송마감"]), F("공급가액", "숫자"), F("부가세", "숫자"), F("합계금액", "숫자")];
    },
    rows: function rows(D) {
      return wDerived(D).tax;
    },
    d: {
      group: "구분",
      value: "부가세"
    }
  }
};
var W_MENUS = W_MENU_DEFS;
var W_LINKS = {
  매출: {
    입력: "매출관리.html?new=1",
    조회: "매출관리.html?tab=조회",
    현황: "매출관리.html?tab=기간요약",
    상세: "매출관리.html?tab=상세"
  },
  매입: {
    입력: "매입관리.html?new=1",
    조회: "매입관리.html?tab=조회",
    현황: "매입관리.html?tab=기간요약",
    상세: "매입관리.html?tab=상세"
  },
  수금: {
    입력: "입출금관리.html",
    조회: "입출금관리.html",
    현황: "매출관리.html?tab=미수금"
  },
  지급: {
    입력: "입출금관리.html",
    조회: "입출금관리.html",
    현황: "매입관리.html?tab=미수금"
  },
  입출금: {
    입력: "입출금관리.html",
    조회: "입출금관리.html"
  },
  미수금: {
    입력: "입출금관리.html",
    조회: "매출관리.html?tab=미수금",
    상세: "매출관리.html?tab=상세"
  },
  미지급금: {
    입력: "입출금관리.html",
    조회: "매입관리.html?tab=미수금",
    상세: "매입관리.html?tab=상세"
  },
  거래처: {
    입력: "거래처등록.html",
    조회: "거래처등록.html"
  },
  품목: {
    입력: "품목리스트.html?new=1",
    조회: "품목리스트.html",
    현황: "품목리스트.html?tab=현황",
    상세: "품목리스트.html?tab=수불부"
  },
  재고조정: {
    입력: "품목리스트.html?tab=조정",
    조회: "품목리스트.html?tab=조정",
    현황: "품목리스트.html?tab=변동표",
    상세: "품목리스트.html?tab=수불부"
  },
  활동: {
    입력: "거래처등록.html?tab=활동",
    조회: "거래처등록.html?tab=활동"
  },
  세금: {
    입력: "세금관리.html?new=1",
    조회: "세금관리.html"
  }
};
var W_LINK_ORDER = ["입력", "조회", "현황", "상세"];
var wLinks = function wLinks(s) {
  var L = W_LINKS[s.menu] || {};
  return (Array.isArray(s.links) ? s.links : ["입력", "조회"]).filter(function (k) {
    return L[k];
  }).sort(function (a, b) {
    return W_LINK_ORDER.indexOf(a) - W_LINK_ORDER.indexOf(b);
  }).map(function (k) {
    return [k, L[k]];
  });
};
var W_GROUP_T = ["코드", "문자", "선택", "그룹", "주소", "전화", "이메일"];
function wMenuInfo(menu) {
  var M = W_MENU_DEFS[menu] || W_MENU_DEFS.매출;
  var fields = M.fields();
  var groups = (M.date ? ["건별"] : []).concat(fields.filter(function (f) {
    return W_GROUP_T.includes(f.t) && !/(번호|코드)$/.test(f.k);
  }).map(function (f) {
    return f.k;
  })).concat(M.date ? W_BUCKETS : []);
  var values = fields.filter(function (f) {
    return f.t === "숫자";
  }).map(function (f) {
    return f.k;
  }).concat(["건수"]);
  var filters = [];
  fields.filter(function (f) {
    return f.t === "선택" && f.opts;
  }).forEach(function (f) {
    return f.opts.forEach(function (o) {
      return filters.push(f.k + "=" + o);
    });
  });
  if (menu === "품목") filters.unshift("재고=부족");
  return {
    M: M,
    fields: fields,
    groups: groups,
    values: values,
    filters: filters,
    label: function label(k) {
      var f = fields.find(function (x) {
        return x.k === k;
      });
      return f && f.label || k;
    }
  };
}
function wCatalog() {
  var out = {};
  Object.keys(W_MENU_DEFS).forEach(function (m) {
    var I = wMenuInfo(m);
    out[m] = {
      기간: !!I.M.date,
      칸: I.fields.map(function (f) {
        return f.label && f.label !== f.k ? f.k + "(" + f.label + ")" : f.k;
      }),
      묶기: I.groups.map(function (g) {
        return I.label(g) !== g ? g + "(" + I.label(g) + ")" : g;
      }),
      값: I.values,
      조건: I.filters
    };
  });
  return out;
}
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
  var s = _objectSpread({}, sp);
  if (s.menu === "재고") s = _objectSpread(_objectSpread({}, s), {}, {
    menu: "품목",
    filter: s.filter || "재고=부족",
    value: "현재고"
  });
  if (s.menu === "입출금" && s.group === "구분" && !s.value) s.value = "금액";
  var m = W_MENU_DEFS[s.menu] ? s.menu : "매출",
    I = wMenuInfo(m);
  s.menu = m;
  if (s.group === "품목" && m === "품목") s.group = "품목";
  if (s.group !== "" && !I.groups.includes(s.group)) s.group = I.M.d.group;
  if (!I.values.includes(s.value)) s.value = I.M.d.value;
  if (!W_AGGS.includes(s.agg)) s.agg = "합계";
  if (s.value === "건수") s.agg = "합계";
  if (s.filter && _typeof(s.filter) === "object") s.filter = s.filter.f && s.filter.v ? s.filter.f + "=" + s.filter.v : "";
  if (!s.filter || !I.filters.includes(s.filter)) s.filter = "";
  if (!DB_PERIODS.includes(s.period)) s.period = I.M.d.period || "이번달";
  if (!(String(s.top) in W_TOPS)) s.top = 5;
  s.top = Number(s.top);
  if (!W_SHAPES[s.shape]) s.shape = "hbar";
  if (s.shape === "calendar" && !I.M.date) s.shape = "list";
  if (!W_SIZES[s.size]) s.size = 2;
  s.size = Number(s.size);
  var allK = I.fields.map(function (f) {
    return f.k;
  });
  s.cols = (Array.isArray(s.cols) ? s.cols : []).filter(function (c, i, a) {
    return allK.includes(c) && a.indexOf(c) === i;
  });
  if (!s.cols.length) s.cols = (W_COLS[m] || allK.slice(0, 5)).filter(function (c) {
    return allK.includes(c);
  });
  s.link = s.link !== false;
  s.f8 = !!s.f8;
  if (!Array.isArray(s.links)) s.links = ["입력", "조회"];
  return s;
}
function wTitle(s) {
  var I = wMenuInfo(s.menu);
  if (s.shape === "btn") {
    var L = (s.links || []).filter(function (k) {
      return (W_LINKS[s.menu] || {})[k];
    });
    return s.menu + " " + (L.length === 1 ? L[0] : "바로가기");
  }
  if (s.menu === "품목" && s.filter === "재고=부족") return "재고 부족";
  if (s.shape === "calendar") return s.menu + " 달력";
  if (s.shape === "table" || s.group === "건별") return s.menu + " 내역";
  var def = {
    매출: "합계금액",
    매입: "합계금액",
    수금: "금액",
    지급: "금액",
    입출금: "금액",
    미수금: "금액",
    미지급금: "금액",
    재고조정: "수량",
    활동: "건수",
    세금: "부가세"
  }[s.menu];
  var val = s.value === def || s.value === "건수" && s.menu === "활동" ? "" : " " + (s.value === "건수" ? "건수" : I.label(s.value));
  var agg = s.agg && s.agg !== "합계" ? " " + s.agg : "";
  if (!s.group) return s.menu + val + agg;
  if (s.group === "요일") return "요일별 " + s.menu + val + agg;
  if (W_BUCKETS.includes(s.group)) return s.menu + val + " 추이";
  if ((s.menu === "미수금" || s.menu === "미지급금") && s.group === "거래처") return s.menu;
  var by = s.menu === "품목" && s.group === "품목" || s.menu === "거래처" && s.group === "거래처" ? "" : I.label(s.group) + "별 ";
  var top = s.top && (s.shape === "hbar" || s.shape === "list" || s.shape === "vbar") ? " TOP" + s.top : "";
  return (by + s.menu + val + agg + top).trim();
}
var W_PER_TAG = {
  오늘: "오늘",
  이번주: "이번 주",
  이번달: "이번 달",
  올해: "올해"
};
function wTag(sp) {
  var s = wFix(sp),
    I = wMenuInfo(s.menu),
    t = [];
  if (I.M.date && s.shape !== "btn" && s.shape !== "calendar") t.push(W_BUCKETS.includes(s.group) ? s.group + "별 · " + W_PER_TAG[s.period] : W_PER_TAG[s.period]);
  if (s.filter && s.filter !== "재고=부족") t.push(s.filter.split("=")[1]);
  return t.join(" · ");
}
function wParse(text, cur) {
  var t = String(text || "").replace(/\s+/g, " ");
  var o = {};
  if (/미수|받을\s?돈|외상\s?매출/.test(t)) o.menu = "미수금";else if (/미지급|줄\s?돈|외상\s?매입/.test(t)) o.menu = "미지급금";else if (/세금|계산서|증빙|현금영수증|신용카드|발행/.test(t)) o.menu = "세금";else if (/활동|통화|방문|미팅|상담|연락/.test(t)) o.menu = "활동";else if (/조정|폐기|파손|분실|실사|샘플/.test(t)) o.menu = "재고조정";else if (/재고|부족|품절|판매가|입고가|단가표/.test(t)) o.menu = "품목";else if (/수금/.test(t)) o.menu = "수금";else if (/지급/.test(t)) o.menu = "지급";else if (/입금|출금|입출금|계좌|통장/.test(t)) o.menu = "입출금";else if (/매입|구매|사입/.test(t)) o.menu = "매입";else if (/매출|판매|팔린/.test(t)) o.menu = "매출";else if (/거래처\s?(수|목록|몇|등록|구분|지역)|거래처만|몇\s?곳/.test(t)) o.menu = "거래처";else if (/품목\s?(수|목록|몇|등록)/.test(t)) o.menu = "품목";
  var menu = o.menu || cur && cur.menu || "매출";
  var I = wMenuInfo(menu);
  if (/오늘|금일/.test(t)) o.period = "오늘";else if (/이번\s?주|금주|주간/.test(t)) o.period = "이번주";else if (/올해|금년|연간|1년|일년/.test(t)) o.period = "올해";else if (/이번\s?달|이달|금월|월간/.test(t)) o.period = "이번달";
  var byName = I.groups.filter(function (g) {
    return !W_BUCKETS.includes(g);
  }).sort(function (a, b) {
    return b.length - a.length;
  }).find(function (g) {
    return new RegExp("(" + g + "|" + I.label(g) + ")\\s?(별|마다|기준)").test(t);
  });
  var syn = {
    금액: I.fields.some(function (f) {
      return f.k === "합계금액";
    }) ? "합계금액" : "금액",
    날짜: "일자",
    판매일: "일자",
    업체: "거래처",
    상품: "품목",
    품명: "품목",
    품목명: "품목",
    개수: "수량",
    가격: "단가"
  };
  var colHits = [];
  t.split(/[\/,·|]|\s+/).map(function (w) {
    return w.replace(/(별|만|도|이랑|하고|랑)$/, "").trim();
  }).filter(Boolean).forEach(function (w) {
    var f = I.fields.find(function (x) {
      return x.k === w || x.label === w;
    }) || syn[w] && I.fields.find(function (x) {
      return x.k === syn[w];
    });
    if (f && !colHits.includes(f.k)) colHits.push(f.k);
  });
  if (!colHits.length) {
    var names = [];
    I.fields.forEach(function (f) {
      names.push([f.k, f.k]);
      if (f.label && f.label !== f.k) names.push([f.label, f.k]);
    });
    Object.keys(syn).forEach(function (w) {
      var f = I.fields.find(function (x) {
        return x.k === syn[w];
      });
      if (f) names.push([w, f.k]);
    });
    names.sort(function (a, b) {
      return b[0].length - a[0].length;
    });
    var used = [],
      found = [];
    names.forEach(function (_ref0) {
      var _ref1 = _slicedToArray(_ref0, 2),
        w = _ref1[0],
        k = _ref1[1];
      var i = t.indexOf(w);
      var _loop = function _loop() {
        var j = i + w.length;
        if (!used.some(function (_ref10) {
          var _ref11 = _slicedToArray(_ref10, 2),
            a = _ref11[0],
            b = _ref11[1];
          return i < b && j > a;
        })) {
          used.push([i, j]);
          found.push([i, k]);
          return 1;
        }
        i = t.indexOf(w, i + 1);
      };
      while (i >= 0) {
        if (_loop()) break;
      }
    });
    found.sort(function (a, b) {
      return a[0] - b[0];
    }).forEach(function (_ref12) {
      var _ref13 = _slicedToArray(_ref12, 2),
        k = _ref13[1];
      if (!colHits.includes(k)) colHits.push(k);
    });
  }
  if (cur && cur.shape === "table" && Array.isArray(cur.cols) && colHits.length) {
    var del = /빼|없애|지워|숨겨|안\s?보이게|제외/.test(t),
      add = !del && /도|추가|넣어|보이게|보여|더|붙여/.test(t);
    if (del || add) {
      var cols = cur.cols.slice();
      if (del) cols = cols.filter(function (c) {
        return !colHits.includes(c);
      });else colHits.forEach(function (k) {
        if (cols.includes(k)) return;
        var at = cols.indexOf(k.replace(/코드$/, ""));
        if (at >= 0) cols.splice(at, 0, k);else cols.push(k);
      });
      return {
        cols: cols
      };
    }
  }
  if (/달력|캘린더|일정표|스케줄|월간\s?일정/.test(t)) {
    o.shape = "calendar";
    o.period = "이번달";
    if (!o.menu && /일정|약속|방문|미팅/.test(t)) o.menu = "활동";
  }
  var wantRows = o.shape === "calendar" ? false : /내역|라인|건별|전표|기록|히스토리|하나씩|한\s?건씩|조회|표/.test(t) || colHits.length >= 3 || /목록|리스트/.test(t) && !/별/.test(t) && I.M.date;
  if (wantRows && !byName && !/요일|월별|주별|일별/.test(t)) {
    o.shape = "table";
    if (colHits.length >= 2) o.cols = I.M.date && !colHits.includes("일자") ? ["일자"].concat(colHits) : colHits;
    if (!/상위|\d+\s?(건|개|곳|줄)/.test(t)) o.top = /전체|전부|모두/.test(t) ? 0 : 10;
  }
  if (o.shape === "table" || o.shape === "calendar") {} else if (/요일/.test(t)) o.group = "요일";else if (/월별|달별|매월|추이|흐름/.test(t) && I.groups.includes("월")) {
    o.group = "월";
    if (!o.period) o.period = "올해";
  } else if (/주별|주간별|매주/.test(t) && I.groups.includes("주")) {
    o.group = "주";
    if (!o.period) o.period = "올해";
  } else if (/일별|날짜별|매일/.test(t) && I.groups.includes("일")) o.group = "일";else if (byName) o.group = byName;else if (/품목|상품|제품/.test(t) && I.groups.includes("품목")) o.group = "품목";else if (/담당|직원|사원|영업자/.test(t)) o.group = I.groups.includes("담당자") ? "담당자" : I.groups.includes("담당") ? "담당" : undefined;else if (/거래처|업체|고객/.test(t) && I.groups.includes("거래처") && menu !== "거래처") o.group = "거래처";else if (/합계만|총액|전체\s?합|얼마/.test(t)) o.group = "";
  if (o.group === undefined) delete o.group;
  var numHit = I.values.filter(function (v) {
    return v !== "건수";
  }).sort(function (a, b) {
    return b.length - a.length;
  }).find(function (v) {
    return t.includes(v) || t.includes(I.label(v));
  });
  if (/건수|몇\s?건|횟수|몇\s?번|몇\s?곳|\S\s수(\s|$)/.test(t)) o.value = "건수";else if (numHit && numHit !== o.group) o.value = numHit;else if (/몇\s?개|갯수|개수/.test(t)) o.value = I.values.includes("수량") ? "수량" : "건수";else if (/재고/.test(t) && menu === "품목") o.value = "현재고";else if (/금액|매출액|매입액|얼마/.test(t)) o.value = I.values.includes("합계금액") ? "합계금액" : I.values.includes("금액") ? "금액" : undefined;
  if (o.value === undefined) delete o.value;
  if (/평균/.test(t)) o.agg = "평균";else if (/최대|가장\s?큰|제일\s?큰|최고/.test(t)) o.agg = "최대";else if (/최소|가장\s?작은|제일\s?작은|최저/.test(t)) o.agg = "최소";
  if (/부족|모자란|품절\s?임박/.test(t) && menu === "품목") o.filter = "재고=부족";else {
    var t2 = t.replace(/입출금|미수금|미지급금|재고조정/g, " ").replace(menu, " ").replace(new RegExp((o.group || "@@") + "\\s?별", "g"), " ");
    var hit = I.filters.filter(function (f) {
      return f !== "재고=부족";
    }).map(function (f) {
      return [f, f.split("=")[1]];
    }).filter(function (_ref14) {
      var _ref15 = _slicedToArray(_ref14, 2),
        v = _ref15[1];
      return v.length > 1 && v !== menu && t2.includes(v);
    }).sort(function (a, b) {
      return b[1].length - a[1].length;
    })[0];
    if (hit) o.filter = hit[0];else if (/조건\s?(없이|빼|해제)|전부\s?다/.test(t)) o.filter = "";
  }
  var n = t.match(/(?:상위|탑|top)\s*(\d+)|(\d+)\s*(?:곳|개|위|명|등)/i);
  if (n) {
    var v = Number(n[1] || n[2]);
    o.top = v <= 3 ? 3 : v <= 5 ? 5 : 10;
  }
  if (/전체|모두|전부/.test(t) && !/전체\s?합/.test(t)) o.top = 0;
  if (o.shape === "table" || o.shape === "calendar") {} else if (/바로\s?가기|버튼|입력\s?(창|화면|하기)?$|입력\s?버튼/.test(t)) {
    o.shape = "btn";
    o.size = 1;
    if (/입력/.test(t) && !/조회|현황|상세/.test(t)) o.links = ["입력"];else {
      var L = ["입력", "조회", "현황", "상세"].filter(function (k) {
        return t.includes(k);
      });
      if (L.length) o.links = L;
    }
  } else if (/목록|리스트|표/.test(t)) o.shape = "list";else if (/숫자|합계만|카드|총액|얼마/.test(t)) o.shape = "card";else if (/세로|추이|흐름|꺾은|월별|일별|주별|요일/.test(t)) o.shape = "vbar";else if (/가로|막대|그래프|차트/.test(t)) o.shape = "hbar";
  if (/검색\s?(따로|무시|안\s?따라|독립)|독립/.test(t)) o.link = false;else if (/검색\s?(따라|같이|묶)/.test(t)) o.link = true;
  if (o.shape === "btn") {} else if (/크게|넓게|한\s?줄/.test(t) || o.shape === "table" && !cur) o.size = 4;else if (/작게|좁게/.test(t)) o.size = 1;
  if (o.menu && cur && o.menu !== cur.menu) {
    if (!("group" in o)) o.group = wMenuInfo(o.menu).M.d.group;
    if (!("value" in o)) o.value = wMenuInfo(o.menu).M.d.value;
    if (!("filter" in o)) o.filter = "";
  }
  return o;
}
function wBuild(text) {
  var p = wParse(text, null);
  var I = wMenuInfo(p.menu || "매출");
  var base = _objectSpread({
    menu: p.menu || "매출",
    period: "이번달",
    group: "거래처",
    value: "합계금액",
    agg: "합계",
    filter: "",
    top: 5,
    shape: "hbar",
    size: 2
  }, I.M.d);
  if (p.filter === "재고=부족") Object.assign(base, {
    value: "현재고",
    shape: "list",
    top: 0
  });
  var s = wFix(_objectSpread(_objectSpread({}, base), p));
  if (s.group === "건별" && !("shape" in p)) s.shape = "list";
  if (s.shape === "table" && !("top" in p)) s.top = 10;
  if (p.shape === "calendar") {
    var mn = p.menu || "매출";
    if (!("value" in p)) s.value = mn === "활동" ? "건수" : s.value;
    if (!("size" in p)) s.size = 2;
  }
  if (W_BUCKETS.includes(s.group) && !("shape" in p)) s.shape = "vbar";
  if (W_BUCKETS.includes(s.group) && !("top" in p)) s.top = 0;
  if (s.group === "" && !("shape" in p)) s.shape = "card";
  if (s.shape === "card" && !("group" in p) && !s.filter) s.group = "";
  return _objectSpread(_objectSpread({}, s), {}, {
    title: wTitle(s)
  });
}
var W_DOW = ["월", "화", "수", "목", "금", "토", "일"];
function wCompute(sp, data, anchor) {
  var s = wFix(sp),
    I = wMenuInfo(s.menu);
  var rows = I.M.rows(data);
  if (I.M.date) {
    var _periodRange = periodRange(s.period, anchor),
      _periodRange2 = _slicedToArray(_periodRange, 2),
      ps = _periodRange2[0],
      pe = _periodRange2[1];
    rows = rows.filter(function (r) {
      return inRange(r.일자, ps, pe);
    });
  }
  if (s.filter === "재고=부족") rows = rows.filter(function (r) {
    return r._low;
  });else if (s.filter) {
    var _s$filter$split = s.filter.split("="),
      _s$filter$split2 = _slicedToArray(_s$filter$split, 2),
      f = _s$filter$split2[0],
      v = _s$filter$split2[1];
    rows = rows.filter(function (r) {
      return String(r[f]) === v;
    });
  }
  if (s.shape === "table") {
    var sorted = I.M.date ? rows.map(function (r, i) {
      return [r, i];
    }).sort(function (a, b) {
      return String(b[0].일자).localeCompare(String(a[0].일자)) || a[1] - b[1];
    }).map(function (x) {
      return x[0];
    }) : rows;
    var _list = s.top ? sorted.slice(0, s.top) : sorted;
    var cols = s.cols.map(function (k) {
      var f = I.fields.find(function (x) {
        return x.k === k;
      }) || {
        k: k,
        t: "문자"
      };
      return {
        k: k,
        label: I.label(k),
        num: f.t === "숫자",
        date: f.t === "날짜"
      };
    });
    var sums = {};
    cols.filter(function (c) {
      return c.num;
    }).forEach(function (c) {
      sums[c.k] = sorted.reduce(function (a, r) {
        return a + (Number(r[c.k]) || 0);
      }, 0);
    });
    return {
      table: true,
      rows: _list,
      all: sorted.length,
      cols: cols,
      sums: sums,
      spec: s,
      info: I,
      unit: "",
      total: 0,
      max: 1
    };
  }
  var prevRows = function () {
    if (!I.M.date || s.shape === "table") return null;
    var pr = periodRange(s.period, anchor);
    var rr = I.M.rows(data).filter(function (r) {
      return inRange(r.일자, pr[2], pr[3]);
    });
    if (s.filter && s.filter !== "재고=부족") {
      var _s$filter$split3 = s.filter.split("="),
        _s$filter$split4 = _slicedToArray(_s$filter$split3, 2),
        _f = _s$filter$split4[0],
        _v = _s$filter$split4[1];
      rr = rr.filter(function (r) {
        return String(r[_f]) === _v;
      });
    }
    return rr;
  }();
  var sumOf = function sumOf(rr) {
    return s.value === "건수" ? new Set(rr.map(function (r, i) {
      return r._doc || i;
    })).size : rr.reduce(function (a, r) {
      return a + (Number(r[s.value]) || 0);
    }, 0);
  };
  var bucket = function bucket(d) {
    var k = String(d || "").slice(0, 10);
    if (!k) return ["-", "-"];
    if (s.group === "월") return [Number(k.slice(5, 7)) + "월", k.slice(0, 7)];
    if (s.group === "일") return [Number(k.slice(5, 7)) + "/" + Number(k.slice(8, 10)), k];
    var dt = dParse(k);
    if (s.group === "요일") {
      var i = (dt.getDay() + 6) % 7;
      return [W_DOW[i], String(i)];
    }
    var mon = dAdd(dt, -((dt.getDay() + 6) % 7));
    return [mon.getMonth() + 1 + "/" + mon.getDate() + "주", dKey(mon)];
  };
  var g = new Map();
  rows.forEach(function (r) {
    var id, k, o;
    if (s.group === "건별") {
      id = r._doc || r.전표번호 || r.활동번호 || "#" + rows.indexOf(r);
      k = r.거래처 || r.제목 || r.품목 || id;
      o = String(r.일자 || "") + id;
    } else {
      var _ref16 = !s.group ? ["전체", ""] : W_BUCKETS.includes(s.group) ? bucket(r.일자) : [String(r[s.group] == null || r[s.group] === "" ? "(없음)" : r[s.group]), ""];
      var _ref17 = _slicedToArray(_ref16, 2);
      k = _ref17[0];
      o = _ref17[1];
      id = k;
      if (s.group === "거래처" && r._pk) {
        id = "p:" + r._pk;
        k = wPName(r._pk, k);
      } else if (s.group === "품목" && r._ik) {
        id = "i:" + r._ik;
        k = wIName(r._ik, k);
      }
    }
    var e = g.get(id);
    if (!e) {
      e = {
        id: id,
        k: k,
        o: o,
        n: 0,
        sum: 0,
        max: -Infinity,
        min: Infinity,
        docs: new Set(),
        sub: "",
        r: 0,
        first: r
      };
      g.set(id, e);
    }
    var v = s.value === "건수" ? 0 : Number(r[s.value]) || 0;
    e.n++;
    e.sum += v;
    e.max = Math.max(e.max, v);
    e.min = Math.min(e.min, v);
    e.docs.add(r._doc || e.n + ":" + k);
    if (s.filter === "재고=부족") {
      e.sub = "안전재고 " + won(r.안전재고);
      e.r = (r.현재고 || 0) / (r.안전재고 || 1);
    }
    if ("_last" in r && (s.menu === "미수금" || s.menu === "미지급금")) {
      if (!r._last) {
        e.sub = (s.menu === "미수금" ? "입금" : "지급") + " 기록 없음";
        e.warn = true;
      } else {
        var dd = Math.round((anchor - dParse(r._last)) / 864e5);
        e.sub = "마지막 " + (s.menu === "미수금" ? "입금" : "지급") + " " + dd + "일 전";
        e.warn = dd >= 30;
      }
    }
  });
  var subOf = function subOf(e) {
    var r = e.first,
      d = String(r.일자 || "").slice(5).replace("-", "/");
    var tag = ["유형", "구분", "사유", "증감", "발행상태", "결과", "상태"].map(function (f) {
      return r[f];
    }).filter(Boolean)[0] || "";
    var what = r.품목 && r.거래처 ? r.품목 + (e.n > 1 ? " 외 " + (e.n - 1) + "건" : "") : r.적요 || r.메모 || (r.제목 && r.거래처 ? r.거래처 : "") || "";
    return [d, tag, what].filter(Boolean).join(" · ");
  };
  var out = _toConsumableArray(g.values()).map(function (e) {
    return {
      id: e.id,
      k: e.k,
      o: e.o,
      sub: s.group === "건별" ? subOf(e) : e.sub,
      r: e.r,
      warn: e.warn,
      v: s.value === "건수" ? e.docs.size : s.agg === "평균" ? Math.round(e.sum / (e.n || 1)) : s.agg === "최대" ? e.max : s.agg === "최소" ? e.min : e.sum
    };
  });
  if (s.group === "건별") out.sort(function (a, b) {
    return String(b.o).localeCompare(String(a.o));
  });else if (W_BUCKETS.includes(s.group)) out.sort(function (a, b) {
    return String(a.o).localeCompare(String(b.o));
  });else if (s.filter === "재고=부족") out.sort(function (a, b) {
    return a.r - b.r;
  });else out.sort(function (a, b) {
    return b.v - a.v;
  });
  var list = s.top && s.group ? out.slice(0, s.top) : out;
  var unit = s.value === "건수" ? "건" : W_MONEY.test(s.value) || W_MONEY.test(I.label(s.value)) ? "원" : s.value === "수량" ? "개" : "";
  var total = s.value === "건수" ? new Set(rows.map(function (r, i) {
    return r._doc || i;
  })).size : list.reduce(function (a, r) {
    return a + r.v;
  }, 0);
  var prev = null,
    prevBy = null;
  if (prevRows) {
    prev = sumOf(prevRows);
    if (s.group === "월" && s.period === "올해") {
      prevBy = {};
      prevRows.forEach(function (r) {
        var k = Number(String(r.일자).slice(5, 7)) + "월";
        prevBy[k] = (prevBy[k] || 0) + (s.value === "건수" ? 1 : Number(r[s.value]) || 0);
      });
    }
  }
  var cur = sumOf(rows);
  return {
    rows: list,
    unit: unit,
    total: total,
    cur: cur,
    prev: prev,
    prevBy: prevBy,
    max: _callSpread(Math.max, Math, [1].concat(_toConsumableArray(list.map(function (r) {
      return r.v;
    })), _toConsumableArray(prevBy ? Object.values(prevBy) : []))),
    spec: s,
    info: I
  };
}
function WidgetCalendar(_ref18) {
  var spec = _ref18.spec,
    data = _ref18.data,
    anchor = _ref18.anchor;
  var s = wFix(spec),
    I = wMenuInfo(s.menu);
  var _useState15 = useState(0),
    _useState16 = _slicedToArray(_useState15, 2),
    off = _useState16[0],
    setOff = _useState16[1];
  var base = new Date(anchor.getFullYear(), anchor.getMonth() + off, 1);
  var y = base.getFullYear(),
    m = base.getMonth(),
    days = new Date(y, m + 1, 0).getDate(),
    lead = base.getDay();
  var ym = y + "-" + String(m + 1).padStart(2, "0");
  var rows = I.M.rows(data).filter(function (r) {
    return String(r.일자 || "").slice(0, 7) === ym;
  });
  if (s.filter && s.filter !== "재고=부족") {
    var _s$filter$split5 = s.filter.split("="),
      _s$filter$split6 = _slicedToArray(_s$filter$split5, 2),
      f = _s$filter$split6[0],
      v = _s$filter$split6[1];
    rows = rows.filter(function (r) {
      return String(r[f]) === v;
    });
  }
  var by = {};
  rows.forEach(function (r) {
    var d = Number(String(r.일자).slice(8, 10));
    (by[d] = by[d] || []).push(r);
  });
  var val = function val(rr) {
    return s.value === "건수" ? new Set(rr.map(function (r, i) {
      return r._doc || i;
    })).size : rr.reduce(function (a, r) {
      return a + (Number(r[s.value]) || 0);
    }, 0);
  };
  var todayKey = dKey(anchor),
    max = _callSpread(Math.max, Math, [1].concat(_toConsumableArray(Object.values(by).map(val))));
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    sel = _useState18[0],
    setSel = _useState18[1];
  var pick = sel && by[sel] ? by[sel] : null;
  var name = function name(r) {
    return r.거래처 || r.제목 || r.품목 || r.전표번호 || "";
  };
  var docs = pick ? Object.values(pick.reduce(function (a, r) {
    var k = r._doc || name(r) + Math.random();
    a[k] = a[k] || {
      n: name(r),
      v: 0,
      c: 0,
      sub: r.유형 || r.상태 || r.구분 || ""
    };
    a[k].v += s.value === "건수" ? 0 : Number(r[s.value]) || 0;
    a[k].c++;
    return a;
  }, {})) : [];
  var fmt = function fmt(v) {
    return s.value === "건수" ? v + "건" : H.short(v);
  };
  return React.createElement("div", {
    className: "wg-cal"
  }, React.createElement("div", {
    className: "wg-cal-nav"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOff(off - 1);
      setSel(null);
    },
    "aria-label": "\uC774\uC804 \uB2EC"
  }, "\u2039"), React.createElement("b", {
    className: "num"
  }, y, "\uB144 ", m + 1, "\uC6D4"), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setOff(off + 1);
      setSel(null);
    },
    "aria-label": "\uB2E4\uC74C \uB2EC"
  }, "\u203A"), off ? React.createElement("button", {
    type: "button",
    className: "wg-cal-today",
    onClick: function onClick() {
      setOff(0);
      setSel(null);
    }
  }, "\uC774\uBC88 \uB2EC") : null, React.createElement("span", {
    className: "db-grow"
  }), React.createElement("span", {
    className: "num wg-cal-sum"
  }, s.value === "건수" ? "합계 " : "합계 ", s.value === "건수" ? val(rows) + "건" : won(val(rows)) + "원")), React.createElement("div", {
    className: "wg-cal-grid",
    role: "grid",
    "aria-label": y + "년 " + (m + 1) + "월"
  }, ["일", "월", "화", "수", "목", "금", "토"].map(function (d, i) {
    return React.createElement("span", {
      key: d,
      className: "wg-cal-dow" + (i === 0 ? " is-sun" : "")
    }, d);
  }), Array.from({
    length: lead
  }, function (_, i) {
    return React.createElement("span", {
      key: "b" + i
    });
  }), Array.from({
    length: days
  }, function (_, i) {
    var d = i + 1,
      rr = by[d],
      v = rr ? val(rr) : 0,
      key = ym + "-" + String(d).padStart(2, "0");
    var dow = (lead + i) % 7;
    return React.createElement("button", {
      key: d,
      type: "button",
      role: "gridcell",
      "aria-selected": sel === d,
      className: "wg-cal-d" + (key === todayKey ? " is-today" : "") + (sel === d ? " is-sel" : "") + (rr ? " has" : "") + (dow === 0 ? " is-sun" : ""),
      onClick: function onClick() {
        return setSel(sel === d ? null : d);
      }
    }, React.createElement("span", {
      className: "num wg-cal-n"
    }, d), rr ? React.createElement("span", {
      className: "num wg-cal-v"
    }, fmt(v)) : null, rr ? React.createElement("span", {
      className: "wg-cal-bar",
      style: {
        width: Math.max(12, v / max * 100) + "%"
      }
    }) : null);
  })), pick ? React.createElement("div", {
    className: "wg-cal-day"
  }, React.createElement("div", {
    className: "wg-cal-dh"
  }, React.createElement("b", null, m + 1, "\uC6D4 ", sel, "\uC77C"), React.createElement("span", {
    className: "num"
  }, fmt(val(pick)))), docs.slice(0, 6).map(function (x, i) {
    return React.createElement("div", {
      key: i,
      className: "wg-cal-row"
    }, React.createElement("span", null, x.n, x.sub ? React.createElement("em", null, x.sub) : null), React.createElement("b", {
      className: "num"
    }, s.value === "건수" ? x.c + "건" : won(x.v)));
  }), docs.length > 6 ? React.createElement("div", {
    className: "wg-cal-more"
  }, "\uC678 ", docs.length - 6, "\uAC74") : null) : null);
}
function WidgetView(_ref19) {
  var spec = _ref19.spec,
    data = _ref19.data,
    anchor = _ref19.anchor;
  if (spec.shape === "btn") {
    var L = wLinks(wFix(spec));
    return React.createElement("div", {
      className: "wg-bigbtns"
    }, L.length ? L.map(function (_ref20) {
      var _ref21 = _slicedToArray(_ref20, 2),
        k = _ref21[0],
        h = _ref21[1];
      return React.createElement("a", {
        key: k,
        href: h,
        className: k === "입력" ? "is-main" : "",
        onClick: function onClick(e) {
          return wOpen(e, k, h);
        }
      }, spec.menu, " ", k, k === "입력" && spec.f8 ? React.createElement("kbd", {
        className: "wg-kbd"
      }, "F8") : null);
    }) : React.createElement("span", {
      className: "wg-empty"
    }, "\uBC84\uD2BC\uC744 \uACE8\uB77C \uC8FC\uC138\uC694"));
  }
  if (wFix(spec).shape === "calendar") return React.createElement(WidgetCalendar, {
    spec: spec,
    data: data,
    anchor: anchor
  });
  var r = wCompute(spec, data, anchor);
  var fmtV = function fmtV(v) {
    return won(v) + (r.unit === "원" ? "" : r.unit);
  };
  if (r.table) {
    if (!r.rows.length) return React.createElement("div", {
      className: "wg-empty"
    }, r.info.M.date ? "해당 기간에 자료가 없습니다" : "자료가 없습니다");
    var cell = function cell(c, v) {
      return c.num ? won(v) : c.date ? String(v || "").slice(5).replace("-", "/") : v === "" || v == null ? "-" : String(v);
    };
    return React.createElement("div", {
      className: "wg-tbl-w"
    }, React.createElement("table", {
      className: "wg-tbl"
    }, React.createElement("thead", null, React.createElement("tr", null, r.cols.map(function (c) {
      return React.createElement("th", {
        key: c.k,
        className: c.num ? "is-n" : ""
      }, c.label);
    }))), React.createElement("tbody", null, r.rows.map(function (x, i) {
      return React.createElement("tr", {
        key: i
      }, r.cols.map(function (c) {
        return React.createElement("td", {
          key: c.k,
          className: c.num ? "is-n num" : ""
        }, /^(상태|결과|발행상태)$/.test(c.k) && x[c.k] ? React.createElement("span", {
          className: "wg-pill " + (/완료|발행완료|전송마감/.test(x[c.k]) ? "is-good" : /주문|대기|재연락|진행/.test(x[c.k]) ? "is-bad" : "")
        }, x[c.k]) : cell(c, x[c.k]));
      }));
    })), r.cols.some(function (c) {
      return c.num;
    }) ? React.createElement("tfoot", null, React.createElement("tr", null, r.cols.map(function (c, i) {
      return React.createElement("td", {
        key: c.k,
        className: c.num ? "is-n num" : ""
      }, c.num && !/단가|가$/.test(c.k) ? won(r.sums[c.k]) : i === 0 ? "합계 " + r.all + "줄" : "");
    }))) : null), r.all > r.rows.length ? React.createElement("div", {
      className: "wg-tbl-more"
    }, "\uCD5C\uADFC ", r.rows.length, "\uC904 \xB7 \uC804\uCCB4 ", r.all, "\uC904") : null);
  }
  var low = r.spec.filter === "재고=부족";
  var PREV_LBL = {
    오늘: "어제보다",
    이번주: "지난주보다",
    이번달: "지난달보다",
    올해: "작년보다"
  };
  var goodUp = ["매출", "수금", "입출금", "활동"].includes(r.spec.menu);
  var delta = function delta(cur, prev) {
    if (prev == null) return null;
    if (!prev) return cur ? React.createElement("em", {
      className: "wg-delta"
    }, PREV_LBL[r.spec.period].replace("보다", ""), " \uC790\uB8CC \uC5C6\uC74C") : null;
    var pct = (cur - prev) / prev * 100,
      up = pct >= 0;
    return React.createElement("em", {
      className: "wg-delta " + (Math.abs(pct) < 0.05 ? "" : up === goodUp ? "is-good" : "is-bad")
    }, up ? "▲" : "▼", " ", Math.abs(pct).toFixed(1), "%  ", PREV_LBL[r.spec.period]);
  };
  if (!r.rows.length) return React.createElement("div", {
    className: "wg-empty"
  }, low ? "부족한 품목이 없습니다" : r.info.M.date ? "해당 기간에 자료가 없습니다" : "자료가 없습니다");
  if (r.spec.shape === "card") {
    var one = !r.spec.group || r.rows.length === 1;
    var big = low ? r.rows.length + "개" : one ? fmtV(r.rows[0].v) : fmtV(r.spec.agg === "합계" || r.spec.value === "건수" ? r.total : r.rows[0].v);
    var lbl = low ? "부족 품목" : one ? r.spec.value === "건수" ? "건수" : r.info.label(r.spec.value) + (r.spec.agg !== "합계" ? " " + r.spec.agg : "") : r.spec.agg === "합계" || r.spec.value === "건수" ? "합계" : "1위 " + r.rows[0].k;
    var unitTxt = low ? "" : r.unit === "원" ? "원" : "";
    var showDelta = !low && (one || r.spec.agg === "합계" || r.spec.value === "건수") && r.spec.agg === "합계";
    return React.createElement("div", {
      className: "wg-card"
    }, React.createElement("span", null, lbl), React.createElement("b", {
      className: "num"
    }, low ? big : String(big).replace(/(원|개|건)$/, ""), React.createElement("small", null, low ? "" : unitTxt || (String(big).match(/(개|건)$/) || [""])[0])), showDelta ? delta(r.cur, r.prev) : null, !showDelta || r.prev == null ? React.createElement("em", null, r.spec.group ? (W_BUCKETS.includes(r.spec.group) ? r.spec.group : r.info.label(r.spec.group)) + " " + r.rows.length + (W_BUCKETS.includes(r.spec.group) ? "칸" : "곳") : r.spec.menu) : null);
  }
  if (r.spec.shape === "list") return React.createElement("ol", {
    className: "wg-list"
  }, r.rows.map(function (x, i) {
    return React.createElement("li", {
      key: x.id || x.k
    }, React.createElement("span", {
      className: "num wg-i"
    }, i + 1), React.createElement("span", {
      className: "wg-n"
    }, x.k, x.sub ? React.createElement("em", {
      className: x.warn ? "is-warn" : ""
    }, x.sub) : null), React.createElement("b", {
      className: "num"
    }, fmtV(x.v)));
  }));
  if (r.spec.shape === "vbar") {
    var top = niceMax(r.max),
      ticks = [top, top / 2, 0];
    var last = r.rows.length - 1;
    return React.createElement("div", {
      className: "wg-chart"
    }, React.createElement("div", {
      className: "wg-ax num"
    }, ticks.map(function (t) {
      return React.createElement("span", {
        key: t
      }, t ? H.short(t) : "0");
    })), React.createElement("div", {
      className: "wg-plot"
    }, r.prevBy ? React.createElement("div", {
      className: "wg-legend"
    }, React.createElement("span", null, React.createElement("i", {
      className: "is-cur"
    }), "\uC62C\uD574"), React.createElement("span", null, React.createElement("i", null), "\uC791\uB144")) : null, r.rows.map(function (x, i) {
      return React.createElement("div", {
        key: x.id || x.k,
        className: "wg-vcol" + (i === last ? " is-last" : ""),
        title: x.k + " " + fmtV(x.v) + (r.prevBy && r.prevBy[x.k] ? " · 작년 " + fmtV(r.prevBy[x.k]) : "")
      }, i === last ? React.createElement("span", {
        className: "num wg-vtip",
        style: {
          bottom: "calc(" + x.v / top * 100 + "% + 4px)"
        }
      }, H.short(x.v)) : null, React.createElement("div", {
        className: "wg-vpair"
      }, r.prevBy ? React.createElement("span", {
        className: "wg-vb is-prev",
        style: {
          height: (r.prevBy[x.k] || 0) / top * 100 + "%"
        }
      }) : null, React.createElement("span", {
        className: "wg-vb",
        style: {
          height: Math.max(0.5, x.v / top * 100) + "%"
        }
      })), React.createElement("span", {
        className: "wg-vk"
      }, x.k));
    })));
  }
  return React.createElement("div", {
    className: "wg-hbar"
  }, r.rows.map(function (x) {
    return React.createElement("div", {
      key: x.id || x.k,
      className: "wg-hrow"
    }, React.createElement("div", {
      className: "wg-hl"
    }, React.createElement("span", {
      className: "wg-hk"
    }, x.k), React.createElement("b", {
      className: "num"
    }, fmtV(x.v))), React.createElement("span", {
      className: "wg-ht"
    }, React.createElement("span", {
      style: {
        width: x.v / r.max * 100 + "%"
      }
    })));
  }));
}
var W_IDEAS = ["매출 입력 버튼", "매입 입력 버튼", "오늘 판매 내역 일자/거래처/품목/수량/금액", "이번 달 거래처별 매출 상위 5", "미수금 거래처 목록", "재고 부족 품목", "올해 월별 매출 추이", "활동 유형별 건수", "세금계산서 발행대기 거래처", "이번 달 매출 달력", "활동 일정 달력", "요일별 매출 평균", "면세 품목 매입 합계"];
function wAsk(_x, _x2) {
  return _wAsk.apply(this, arguments);
}
function _wAsk() {
  _wAsk = _asyncToGenerator(_regenerator().m(function _callee3(text, current) {
    var A, sess, cur, _r, code, _r$data$spec, reply, sp, _t, _t2, _t3, _t4, _t5;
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
            agg: current.agg,
            filter: current.filter,
            cols: current.cols,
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
              company: sess.companyId,
              catalog: wCatalog()
            }
          }), new Promise(function (_, rej) {
            return setTimeout(function () {
              return rej(new Error("timeout"));
            }, 20000);
          })]);
        case 2:
          _r = _context3.v;
          if (!(_r.error || !_r.data || !_r.data.spec)) {
            _context3.n = 10;
            break;
          }
          code = "";
          _context3.p = 3;
          _t2 = _r.data && _r.data.error;
          if (_t2) {
            _context3.n = 6;
            break;
          }
          _t3 = _r.error && _r.error.context;
          if (!_t3) {
            _context3.n = 5;
            break;
          }
          _context3.n = 4;
          return _r.error.context.json();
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
            note: code === "NM_AI_LIMIT" ? "오늘 AI 사용 횟수를 다 썼습니다. 간단 해석으로 만들었습니다." : ""
          });
        case 10:
          _r$data$spec = _r.data.spec, reply = _r$data$spec.reply, sp = _objectWithoutProperties(_r$data$spec, _excluded);
          ["group", "value", "filter"].forEach(function (k) {
            if (typeof sp[k] === "string") sp[k] = sp[k].replace(/\s*\(.*\)\s*$/, "").trim();
          });
          if (Array.isArray(sp.cols)) sp.cols = sp.cols.map(function (c) {
            return String(c).replace(/\s*\(.*\)\s*$/, "").trim();
          });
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
function wOpen(e, k, h) {
  if (k !== "입력") return;
  e.preventDefault();
  window.dispatchEvent(new CustomEvent("nm:popup", {
    detail: {
      href: h,
      title: k
    }
  }));
}
function EntryPopup(_ref22) {
  var href = _ref22.href,
    onClose = _ref22.onClose;
  var overlay = /[?&]new=1/.test(href);
  var keep = new URLSearchParams(location.search),
    qs = new URLSearchParams();
  ["demo", "tpl", "tplview", "v", "label"].forEach(function (k) {
    if (keep.get(k)) qs.set(k, keep.get(k));
  });
  if (keep.get("demo") || keep.get("tpl") || keep.get("tplview")) qs.set("embed", "1");
  qs.set("popup", overlay ? "1" : "2");
  var src = href + (href.includes("?") ? "&" : "?") + qs.toString();
  useEffect(function () {
    var m = function m(e) {
      if (e.origin === location.origin && e.data && e.data.nm === "popup-close") onClose();
    };
    var k = function k(e) {
      if (e.key === "Escape" && !overlay) onClose();
    };
    window.addEventListener("message", m);
    window.addEventListener("keydown", k);
    return function () {
      window.removeEventListener("message", m);
      window.removeEventListener("keydown", k);
    };
  }, []);
  if (overlay) return React.createElement("iframe", {
    className: "wg-pop-ov",
    src: src,
    title: "\uC785\uB825"
  });
  return React.createElement("div", {
    className: "wg-pop",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "\uC785\uB825"
  }, React.createElement("button", {
    type: "button",
    className: "wm-scrim",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }), React.createElement("section", {
    className: "wg-pop-box"
  }, React.createElement("button", {
    type: "button",
    className: "wg-pop-x",
    onClick: onClose,
    "aria-label": "\uB2EB\uAE30"
  }, ic("M4 4l8 8M12 4l-8 8", 16, 1.6)), React.createElement("iframe", {
    src: src,
    title: "\uC785\uB825"
  })));
}
function WidgetHead(_ref23) {
  var spec = _ref23.spec,
    q = _ref23.q,
    children = _ref23.children;
  var tag = wTag(spec);
  return React.createElement("div", {
    className: "db-th wg-th"
  }, React.createElement("h2", null, spec.title, tag ? React.createElement("span", {
    className: "wg-tag"
  }, tag) : null, q ? React.createElement("span", {
    className: "wg-q",
    title: "\uAC80\uC0C9\uCC3D\uACFC \uBB36\uC784"
  }, q) : null), React.createElement("div", {
    className: "wg-th-r"
  }, React.createElement(WidgetLinks, {
    spec: spec,
    q: q
  }), children));
}
function WidgetLinks(_ref24) {
  var spec = _ref24.spec,
    q = _ref24.q;
  if (spec.shape === "btn") return null;
  var L = wLinks(wFix(spec));
  if (!L.length) return null;
  var add = function add(h) {
    return q && /매출관리|매입관리/.test(h) && !/new=1/.test(h) ? h + (h.includes("?") ? "&" : "?") + "q=" + encodeURIComponent(q) : h;
  };
  return React.createElement("div", {
    className: "wg-links"
  }, L.map(function (_ref25) {
    var _ref26 = _slicedToArray(_ref25, 2),
      k = _ref26[0],
      h = _ref26[1];
    return React.createElement("a", {
      key: k,
      href: add(h),
      className: k === "입력" ? "is-main" : "",
      onClick: function onClick(e) {
        return wOpen(e, k, h);
      }
    }, k, k === "입력" && spec.f8 ? React.createElement("kbd", {
      className: "wg-kbd"
    }, "F8") : null);
  }));
}
function WidgetMaker(_ref27) {
  var initial = _ref27.initial,
    data = _ref27.data,
    dataAll = _ref27.dataAll,
    anchor = _ref27.anchor,
    onSave = _ref27.onSave,
    onClose = _ref27.onClose;
  var _useState19 = useState(initial ? "" : ""),
    _useState20 = _slicedToArray(_useState19, 2),
    ask = _useState20[0],
    setAsk = _useState20[1];
  var _useState21 = useState(initial || null),
    _useState22 = _slicedToArray(_useState21, 2),
    spec = _useState22[0],
    setSpec = _useState22[1];
  var _useState23 = useState(!!(initial && initial.title && initial.title !== wTitle(wFix(initial)))),
    _useState24 = _slicedToArray(_useState23, 2),
    titleEdited = _useState24[0],
    setTitleEdited = _useState24[1];
  var _useState25 = useState([]),
    _useState26 = _slicedToArray(_useState25, 2),
    hist = _useState26[0],
    setHist = _useState26[1];
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    open = _useState28[0],
    setOpen = _useState28[1];
  var _useState29 = useState(""),
    _useState30 = _slicedToArray(_useState29, 2),
    fix = _useState30[0],
    setFix = _useState30[1];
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
  var _useState31 = useState(""),
    _useState32 = _slicedToArray(_useState31, 2),
    busy = _useState32[0],
    setBusy = _useState32[1];
  var _useState33 = useState(""),
    _useState34 = _slicedToArray(_useState33, 2),
    note = _useState34[0],
    setNote = _useState34[1];
  var make = function () {
    var _make = _asyncToGenerator(_regenerator().m(function _callee(text) {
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
    function make(_x3) {
      return _make.apply(this, arguments);
    }
    return make;
  }();
  var refine = function () {
    var _refine = _asyncToGenerator(_regenerator().m(function _callee2() {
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
            } else change(_objectSpread(_objectSpread({}, spec), wParse(fix, spec)));
            setNote(r.note || "");
            setFix("");
            setBusy("");
          case 3:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    function refine() {
      return _refine.apply(this, arguments);
    }
    return refine;
  }();
  var undo = function undo() {
    if (!hist.length) return;
    setSpec(hist[hist.length - 1]);
    setHist(function (h) {
      return h.slice(0, -1);
    });
  };
  var I = spec ? wMenuInfo(spec.menu) : null;
  var gl = function gl(g) {
    return g === "" ? "묶지 않음" : g === "건별" ? "건별 (내역)" : W_BUCKETS.includes(g) ? g + "별" : I.label(g);
  };
  var fl = function fl(f) {
    return !f ? "없음" : f === "재고=부족" ? "재고 부족" : I.label(f.split("=")[0]) + ": " + f.split("=")[1];
  };
  var colsChip = spec ? ["cols", "칸", I.fields.map(function (f) {
    return f.k;
  }), spec.cols, function (v) {
    return Array.isArray(v) ? v.map(function (k) {
      return I.label(k);
    }).join("·") : I.label(v);
  }] : null;
  var chips = spec && spec.shape === "table" ? [["menu", "메뉴", Object.keys(W_MENU_DEFS), spec.menu, function (v) {
    return v;
  }], I.M.date ? ["period", "기간", DB_PERIODS, spec.period, function (v) {
    return v;
  }] : null, colsChip, I.filters.length ? ["filter", "조건", [""].concat(I.filters), spec.filter, fl] : null, ["top", "줄 수", [10, 5, 3, 0], spec.top, function (v) {
    return v ? "최근 " + v : "전체";
  }], ["shape", "모양", Object.keys(W_SHAPES), spec.shape, function (v) {
    return W_SHAPES[v];
  }]].filter(Boolean) : spec && spec.shape === "btn" ? [["menu", "메뉴", Object.keys(W_MENU_DEFS), spec.menu, function (v) {
    return v;
  }], ["shape", "모양", Object.keys(W_SHAPES), spec.shape, function (v) {
    return W_SHAPES[v];
  }]] : spec ? [["menu", "메뉴", Object.keys(W_MENU_DEFS), spec.menu, function (v) {
    return v;
  }], I.M.date ? ["period", "기간", DB_PERIODS, spec.period, function (v) {
    return v;
  }] : null, ["group", "묶기", [""].concat(I.groups), spec.group, gl], ["value", "값", I.values, spec.value, function (v) {
    return I.label(v);
  }], spec.value !== "건수" ? ["agg", "계산", W_AGGS, spec.agg, function (v) {
    return v;
  }] : null, I.filters.length ? ["filter", "조건", [""].concat(I.filters), spec.filter, fl] : null, spec.group ? ["top", "개수", Object.keys(W_TOPS).map(Number).sort(function (a, b) {
    return (a || 99) - (b || 99);
  }), spec.top, function (v) {
    return spec.group === "건별" && v ? "최근 " + v : W_TOPS[v];
  }] : null, ["shape", "모양", Object.keys(W_SHAPES), spec.shape, function (v) {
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
    }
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
  }, chips.map(function (_ref28) {
    var _ref29 = _slicedToArray(_ref28, 5),
      k = _ref29[0],
      label = _ref29[1],
      opts = _ref29[2],
      cur = _ref29[3],
      show = _ref29[4];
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
    }, k === "cols" ? opts.map(function (o) {
      var on = cur.includes(o);
      return React.createElement("button", {
        key: o,
        type: "button",
        role: "option",
        "aria-selected": on,
        className: on ? "is-on" : "",
        onClick: function onClick() {
          var nx = on ? cur.filter(function (x) {
            return x !== o;
          }) : [].concat(_toConsumableArray(cur), [o]);
          if (nx.length) change(_objectSpread(_objectSpread({}, spec), {}, {
            cols: nx
          }));
        }
      }, on ? "✓ " : "", show(o), on ? React.createElement("em", {
        className: "wm-ord"
      }, cur.indexOf(o) + 1) : null);
    }) : opts.map(function (o) {
      return React.createElement("button", {
        key: o,
        type: "button",
        role: "option",
        "aria-selected": String(o) === String(cur),
        className: String(o) === String(cur) ? "is-on" : "",
        onClick: function onClick() {
          setOpen(null);
          if (String(o) !== String(cur)) change(k === "menu" ? _objectSpread(_objectSpread({}, spec), {}, {
            menu: o,
            group: wMenuInfo(o).M.d.group,
            value: wMenuInfo(o).M.d.value,
            filter: "",
            cols: []
          }) : _objectSpread(_objectSpread({}, spec), {}, _defineProperty({}, k, k === "top" ? Number(o) : o)));
        }
      }, show(o));
    })) : null);
  })), React.createElement("section", {
    className: "db-tray wg wm-prev" + (busy ? " is-busy" : "")
  }, React.createElement(WidgetHead, {
    spec: spec,
    q: spec.link ? data.q : ""
  }), React.createElement("div", {
    className: "db-card wg-body"
  }, React.createElement(WidgetView, {
    spec: spec,
    data: spec.link ? data : dataAll,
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
    placeholder: "\uACE0\uCCD0 \uB2EC\uB77C\uACE0 \uD558\uAE30",
    "aria-label": "\uACE0\uCCD0 \uB2EC\uB77C\uACE0 \uD558\uAE30"
  }), React.createElement("button", {
    type: "button",
    onClick: refine,
    disabled: !fix.trim() || !!busy
  }, busy === "fix" ? "고치는 중…" : "고치기")), note ? React.createElement("p", {
    className: "wm-note",
    role: "status"
  }, note) : null, React.createElement("div", {
    className: "wm-opts"
  }, React.createElement("span", {
    className: "wm-lbl2"
  }, "\uAC80\uC0C9\uCC3D"), React.createElement("div", {
    className: "db-seg",
    role: "group",
    "aria-label": "\uAC80\uC0C9\uCC3D"
  }, [[true, "묶기"], [false, "독립"]].map(function (_ref30) {
    var _ref31 = _slicedToArray(_ref30, 2),
      v = _ref31[0],
      l = _ref31[1];
    return React.createElement("button", {
      key: l,
      type: "button",
      className: spec.link === v ? "is-on" : "",
      "aria-pressed": spec.link === v,
      onClick: function onClick() {
        return setSpec(_objectSpread(_objectSpread({}, spec), {}, {
          link: v
        }));
      }
    }, l);
  })), React.createElement("span", {
    className: "wm-lbl2"
  }, "\uBC84\uD2BC"), React.createElement("div", {
    className: "wm-btns",
    role: "group",
    "aria-label": "\uC704\uC82F \uBC84\uD2BC"
  }, W_LINK_ORDER.filter(function (k) {
    return (W_LINKS[spec.menu] || {})[k];
  }).map(function (k) {
    var on = spec.links.includes(k);
    return React.createElement("button", {
      key: k,
      type: "button",
      className: on ? "is-on" : "",
      "aria-pressed": on,
      onClick: function onClick() {
        return setSpec(_objectSpread(_objectSpread({}, spec), {}, {
          links: on ? spec.links.filter(function (x) {
            return x !== k;
          }) : [].concat(_toConsumableArray(spec.links), [k])
        }, k === "입력" && on ? {
          f8: false
        } : {}));
      }
    }, k);
  })), spec.links.includes("입력") && (W_LINKS[spec.menu] || {}).입력 ? React.createElement("button", {
    type: "button",
    className: "wm-f8" + (spec.f8 ? " is-on" : ""),
    "aria-pressed": spec.f8,
    title: "\uC774 \uC704\uC82F\uC758 \uC785\uB825 \uBC84\uD2BC\uC744 F8\uB85C \uC5F4\uAE30 (\uB300\uC2DC\uBCF4\uB4DC\uC5D0\uC11C \uD55C \uC704\uC82F\uB9CC)",
    onClick: function onClick() {
      return setSpec(_objectSpread(_objectSpread({}, spec), {}, {
        f8: !spec.f8
      }));
    }
  }, React.createElement("kbd", null, "F8"), " \uAE30\uBCF8\uAC12") : null), React.createElement("div", {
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
          size: Number(z),
          w: undefined,
          h: undefined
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
var WgSafe = function (_React$Component) {
  function WgSafe(p) {
    var _this;
    _classCallCheck(this, WgSafe);
    _this = _callSuper(this, WgSafe, [p]);
    _this.state = {
      err: null
    };
    return _this;
  }
  _inherits(WgSafe, _React$Component);
  return _createClass(WgSafe, [{
    key: "componentDidCatch",
    value: function componentDidCatch(err) {
      try {
        console.error("[widget]", err);
      } catch (e) {}
    }
  }, {
    key: "render",
    value: function render() {
      return this.state.err ? React.createElement("div", {
        className: "wg-empty"
      }, "\uD45C\uC2DC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4") : this.props.children;
    }
  }], [{
    key: "getDerivedStateFromError",
    value: function getDerivedStateFromError(err) {
      return {
        err: err
      };
    }
  }]);
}(React.Component);
function App() {
  var _useState35 = useState(function () {
      try {
        var s = JSON.parse(localStorage.getItem("nonamed.session.v1"));
        return !!(s && s.needsProfile);
      } catch (e) {
        return false;
      }
    }),
    _useState36 = _slicedToArray(_useState35, 2),
    profileOpen = _useState36[0],
    setProfileOpen = _useState36[1];
  var _useState37 = useState(""),
    _useState38 = _slicedToArray(_useState37, 2),
    q = _useState38[0],
    setQ = _useState38[1];
  var _useState39 = useState(wRead),
    _useState40 = _slicedToArray(_useState39, 2),
    widgets = _useState40[0],
    setWidgets = _useState40[1];
  var save = function save(next) {
    setWidgets(next);
    wWrite(next);
  };
  var _useState41 = useState(null),
    _useState42 = _slicedToArray(_useState41, 2),
    maker = _useState42[0],
    setMaker = _useState42[1];
  var _useState43 = useState(null),
    _useState44 = _slicedToArray(_useState43, 2),
    menuFor = _useState44[0],
    setMenuFor = _useState44[1];
  var _useState45 = useState(null),
    _useState46 = _slicedToArray(_useState45, 2),
    menuPos = _useState46[0],
    setMenuPos = _useState46[1];
  var openWMenu = function openWMenu(e, id) {
    if (menuFor === id) {
      setMenuFor(null);
      return;
    }
    var r = e.currentTarget.getBoundingClientRect();
    var below = window.innerHeight - r.bottom - 12,
      above = r.top - 12;
    var up = below < 340 && above > below;
    setMenuPos({
      right: Math.max(8, window.innerWidth - r.right),
      top: up ? null : r.bottom + 6,
      bottom: up ? window.innerHeight - r.top + 6 : null,
      maxH: Math.max(160, (up ? above : below) - 6)
    });
    setMenuFor(id);
  };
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
  useEffect(function () {
    if (!menuFor || menuFor === "__head") return;
    var f = function f(e) {
      var t = e.target;
      if (t && t.closest && t.closest(".wg-menu")) return;
      setMenuFor(null);
    };
    window.addEventListener("scroll", f, true);
    window.addEventListener("resize", f);
    return function () {
      window.removeEventListener("scroll", f, true);
      window.removeEventListener("resize", f);
    };
  }, [menuFor]);
  var data = useMemo(function () {
    return H.filterAll(q);
  }, [q]);
  var dataAll = useMemo(function () {
    return H.filterAll("");
  }, []);
  var _useState47 = useState(null),
    _useState48 = _slicedToArray(_useState47, 2),
    popup = _useState48[0],
    setPopup = _useState48[1];
  useEffect(function () {
    var f = function f(e) {
      return setPopup(e.detail);
    };
    window.addEventListener("nm:popup", f);
    return function () {
      return window.removeEventListener("nm:popup", f);
    };
  }, []);
  var toggleLink = function toggleLink(id) {
    return save(widgets.map(function (w) {
      return w.id === id ? _objectSpread(_objectSpread({}, w), {}, {
        link: w.link === false
      }) : w;
    }));
  };
  var gridRef = useRef(null);
  var _useState49 = useState(null),
    _useState50 = _slicedToArray(_useState49, 2),
    drag = _useState50[0],
    setDrag = _useState50[1];
  var startResize = function startResize(e, w) {
    e.preventDefault();
    var sec = e.currentTarget.closest(".wg");
    if (!sec) return;
    var r0 = sec.getBoundingClientRect(),
      x0 = e.clientX,
      y0 = e.clientY;
    var cur = {
      w: Math.round(r0.width),
      h: Math.round(r0.height)
    };
    var mv = function mv(ev) {
      cur = {
        w: Math.max(200, Math.round(r0.width + ev.clientX - x0)),
        h: Math.max(120, Math.round(r0.height + ev.clientY - y0))
      };
      setDrag(_objectSpread({
        id: w.id
      }, cur));
    };
    var _up = function up() {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", _up);
      setDrag(null);
      resizeFree(w.id, cur.w, cur.h);
      document.body.classList.remove("wg-resizing");
    };
    document.body.classList.add("wg-resizing");
    setDrag(_objectSpread({
      id: w.id
    }, cur));
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", _up);
  };
  var wgStyle = function wgStyle(w) {
    var d = drag && drag.id === w.id ? drag : null;
    var W = d ? d.w : w.w,
      Hh = d ? d.h : w.h;
    return _objectSpread(_objectSpread(_objectSpread({}, W ? {
      width: W + "px"
    } : null), Hh ? {
      height: Hh + "px"
    } : null), freeLay && w.x != null ? {
      left: w.x + "px",
      top: w.y + "px"
    } : null);
  };
  var anchor = useMemo(function () {
    var ds = H.SALES.concat(H.PURCH).map(function (d) {
      return d.date;
    }).sort();
    return ds.length ? dParse(ds[ds.length - 1]) : new Date();
  }, []);
  var put = function put(sp) {
    var base = sp.f8 ? widgets.map(function (w) {
      return w.id === sp.id ? w : _objectSpread(_objectSpread({}, w), {}, {
        f8: false
      });
    }) : widgets;
    var i = base.findIndex(function (w) {
      return w.id === sp.id;
    });
    var sp2 = sp;
    if (i < 0 && base.some(function (w) {
      return w.x != null;
    })) {
      var g = gridRef.current;
      var h = 0;
      if (g) g.querySelectorAll(".wg[data-wid]").forEach(function (el) {
        h = Math.max(h, el.offsetTop + el.offsetHeight);
      });
      sp2 = _objectSpread(_objectSpread({}, sp), {}, {
        x: 0,
        y: Math.round((h + 16) / 8) * 8
      });
    }
    save(i >= 0 ? base.map(function (w) {
      return w.id === sp.id ? sp : w;
    }) : [].concat(_toConsumableArray(base), [sp2]));
    setMaker(null);
  };
  var setF8 = function setF8(id) {
    return save(widgets.map(function (w) {
      return _objectSpread(_objectSpread({}, w), {}, {
        f8: w.id === id ? !w.f8 : false
      });
    }));
  };
  var wRef = useRef(widgets);
  wRef.current = widgets;
  useEffect(function () {
    var f = function f(e) {
      if (e.key !== "F8" || document.querySelector(".wm-root, .wg-pop, .wg-pop-ov")) return;
      var w = wRef.current.find(function (x) {
        return x.f8;
      });
      var L = w ? wLinks(wFix(w)).find(function (_ref32) {
        var _ref33 = _slicedToArray(_ref32, 1),
          k = _ref33[0];
        return k === "입력";
      }) : null;
      if (!L) return;
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("nm:popup", {
        detail: {
          href: L[1],
          title: "입력"
        }
      }));
    };
    window.addEventListener("keydown", f);
    return function () {
      return window.removeEventListener("keydown", f);
    };
  }, []);
  var move = function move(id, d) {
    var i = widgets.findIndex(function (w) {
        return w.id === id;
      }),
      j = i + d;
    if (j < 0 || j >= widgets.length) return;
    var a = widgets.slice();
    var _ref34 = [a[j], a[i]];
    a[i] = _ref34[0];
    a[j] = _ref34[1];
    save(a);
  };
  var resize = function resize(id, size) {
    var f = function f(w) {
      return w.id === id ? _objectSpread(_objectSpread({}, w), {}, {
        size: size,
        w: undefined,
        h: undefined
      }) : w;
    };
    if (arrRef.current) setArr(function (prev) {
      return prev.map(f);
    });else save(widgets.map(f));
  };
  var resizeFree = function resizeFree(id, W, Hh) {
    var f = function f(w) {
      return w.id === id ? _objectSpread(_objectSpread({}, w), {}, {
        w: W,
        h: Hh
      }) : w;
    };
    if (arrRef.current) setArr(function (prev) {
      return prev.map(f);
    });else save(widgets.map(f));
  };
  var _useState51 = useState(null),
    _useState52 = _slicedToArray(_useState51, 2),
    arr = _useState52[0],
    setArr = _useState52[1];
  var _useState53 = useState(null),
    _useState54 = _slicedToArray(_useState53, 2),
    movingId = _useState54[0],
    setMovingId = _useState54[1];
  var list0 = arr || widgets;
  var freeLay = list0.some(function (w) {
    return w.x != null;
  });
  var list = freeLay ? list0.slice().sort(function (a, b) {
    return (a.y || 0) - (b.y || 0) || (a.x || 0) - (b.x || 0);
  }) : list0;
  var _useState55 = useState(0),
    _useState56 = _slicedToArray(_useState55, 2),
    gridH = _useState56[0],
    setGridH = _useState56[1];
  React.useLayoutEffect(function () {
    var g = gridRef.current;
    if (!g || !freeLay) {
      if (gridH) setGridH(0);
      return;
    }
    var h = 0;
    g.querySelectorAll(".wg[data-wid]").forEach(function (el) {
      h = Math.max(h, el.offsetTop + el.offsetHeight);
    });
    if (h + 24 !== gridH) setGridH(h + 24);
  });
  var arrRef = useRef(null);
  arrRef.current = arr;
  var measurePos = function measurePos() {
    var g = gridRef.current,
      out = {};
    if (!g) return out;
    var gr = g.getBoundingClientRect();
    g.querySelectorAll(".wg[data-wid]").forEach(function (el) {
      var r = el.getBoundingClientRect();
      out[el.dataset.wid] = {
        x: Math.round(r.left - gr.left),
        y: Math.round(r.top - gr.top)
      };
    });
    return out;
  };
  var startArrange = function startArrange() {
    setMenuFor(null);
    var pos = widgets.some(function (w) {
      return w.x != null;
    }) ? {} : measurePos();
    var bottom = 0;
    widgets.forEach(function (w) {
      if (w.y != null) bottom = Math.max(bottom, w.y + 200);
    });
    setArr(widgets.map(function (w) {
      return w.x != null ? w : pos[w.id] ? _objectSpread(_objectSpread({}, w), pos[w.id]) : _objectSpread(_objectSpread({}, w), {}, {
        x: 0,
        y: bottom += 16
      });
    }));
  };
  var saveArrange = function saveArrange() {
    if (arr) save(arr);
    setArr(null);
  };
  var cancelArrange = function cancelArrange() {
    return setArr(null);
  };
  useEffect(function () {
    if (!arr) return;
    var f = function f(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        setArr(null);
      }
    };
    window.addEventListener("keydown", f);
    return function () {
      return window.removeEventListener("keydown", f);
    };
  }, [!!arr]);
  var startMove = function startMove(e, id) {
    if (!arr || e.button > 0) return;
    if (e.target.closest && e.target.closest(".wg-rz")) return;
    e.preventDefault();
    setMovingId(id);
    var it = (arrRef.current || []).find(function (w) {
      return w.id === id;
    });
    if (!it) return;
    var x0 = it.x || 0,
      y0 = it.y || 0,
      sx = e.clientX,
      sy = e.clientY,
      snap = function snap(v) {
        return Math.max(0, Math.round(v / 8) * 8);
      };
    var mv = function mv(ev) {
      var nx = snap(x0 + ev.clientX - sx),
        ny = snap(y0 + ev.clientY - sy);
      setArr(function (prev) {
        return prev.map(function (w) {
          return w.id === id ? _objectSpread(_objectSpread({}, w), {}, {
            x: nx,
            y: ny
          }) : w;
        });
      });
    };
    var _up2 = function up() {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", _up2);
      window.removeEventListener("pointercancel", _up2);
      setMovingId(null);
    };
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", _up2);
    window.addEventListener("pointercancel", _up2);
  };
  var remove = function remove(id) {
    nmAsk({
      title: "위젯 삭제",
      message: "이 위젯을 지우시겠습니까?",
      confirmLabel: "삭제",
      danger: true
    }).then(function (ok) {
      if (ok) save(widgets.filter(function (w) {
        return w.id !== id;
      }));
    });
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
  }, React.createElement("div", {
    className: "db-when"
  }, function () {
    var n = new Date();
    return n.getMonth() + 1 + "월 " + n.getDate() + "일 " + "일월화수목금토"[n.getDay()] + "요일 · " + (n.getHours() < 12 ? "오전 " : "오후 ") + (n.getHours() % 12 || 12) + ":" + String(n.getMinutes()).padStart(2, "0") + " 기준";
  }()), React.createElement("h1", null, "\uB300\uC2DC\uBCF4\uB4DC"), data.q ? React.createElement("span", null, "\uAC80\uC0C9: ", data.q, " ", React.createElement("button", {
    type: "button",
    className: "db-clear",
    onClick: function onClick() {
      return setQ("");
    },
    "aria-label": "\uAC80\uC0C9 \uD574\uC81C"
  }, "\u2715")) : null), !widgets.length ? null : arr ? React.createElement("div", {
    className: "wg-head-acts"
  }, React.createElement("button", {
    type: "button",
    className: "wg-add-btn",
    onClick: cancelArrange
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "wg-add-btn is-primary",
    onClick: saveArrange
  }, "\uC800\uC7A5")) : React.createElement("div", {
    className: "wg-head-acts"
  }, menuFor === "__head" ? React.createElement("button", {
    type: "button",
    className: "wg-add-btn",
    onMouseDown: function onMouseDown(e) {
      return e.stopPropagation();
    },
    onClick: function onClick() {
      setMenuFor(null);
      setMaker({});
    }
  }, ic("M8 3v10M3 8h10", 14, 1.8), " \uC704\uC82F") : null, React.createElement("div", {
    className: "wg-menu-w"
  }, React.createElement("button", {
    type: "button",
    className: "wg-add-btn wg-head-dots",
    "aria-label": "\uB300\uC2DC\uBCF4\uB4DC \uBA54\uB274",
    "aria-expanded": menuFor === "__head",
    onClick: function onClick() {
      return setMenuFor(menuFor === "__head" ? null : "__head");
    }
  }, React.createElement(NmDots, {
    size: 16
  })), menuFor === "__head" ? React.createElement("div", {
    className: "wg-menu",
    role: "menu"
  }, React.createElement("button", {
    type: "button",
    role: "menuitem",
    disabled: !widgets.length,
    onClick: startArrange
  }, "\uC704\uCE58 \uBCC0\uACBD")) : null))), !widgets.length ? React.createElement("button", {
    type: "button",
    className: "wg-first",
    onClick: function onClick() {
      return setMaker({});
    }
  }, React.createElement("span", {
    className: "wg-first-ic"
  }, ic("M8 3v10M3 8h10", 22, 1.6)), React.createElement("b", null, "\uC704\uC82F")) : React.createElement("div", {
    className: "wg-scroll" + (arr ? " wg-arr" : "")
  }, React.createElement("div", {
    className: "wg-grid" + (freeLay ? " wg-freelay" : ""),
    ref: gridRef,
    style: freeLay && gridH ? {
      height: gridH + "px"
    } : undefined
  }, list.map(function (w, i) {
    return React.createElement("section", {
      key: w.id,
      "data-wid": w.id,
      onPointerDown: arr ? function (e) {
        return startMove(e, w.id);
      } : undefined,
      style: wgStyle(w),
      className: "db-tray wg is-" + (w.size || 2) + (w.w ? " is-free" : "") + (w.h ? " is-freeh" : "") + (drag && drag.id === w.id ? " is-drag" : "") + (movingId === w.id ? " is-moving" : ""),
      "aria-label": w.title
    }, React.createElement(WidgetHead, {
      spec: w,
      q: w.link !== false ? data.q : ""
    }, React.createElement("div", {
      className: "wg-menu-w"
    }, React.createElement("button", {
      type: "button",
      className: "wg-dots",
      "aria-label": w.title + " 메뉴",
      "aria-expanded": menuFor === w.id,
      onClick: function onClick(e) {
        return openWMenu(e, w.id);
      }
    }, React.createElement(NmDots, {
      size: 16
    })), menuFor === w.id ? React.createElement("div", {
      className: "wg-menu is-fixed",
      role: "menu",
      style: menuPos ? {
        right: menuPos.right,
        top: menuPos.top == null ? "auto" : menuPos.top,
        bottom: menuPos.bottom == null ? "auto" : menuPos.bottom,
        maxHeight: menuPos.maxH
      } : undefined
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
        className: Number(z) === (w.size || 2) && !w.w ? "is-on" : "",
        onClick: function onClick() {
          return resize(w.id, Number(z));
        }
      }, W_SIZES[z]);
    })), wLinks(wFix(w)).some(function (_ref35) {
      var _ref36 = _slicedToArray(_ref35, 1),
        k = _ref36[0];
      return k === "입력";
    }) ? React.createElement("button", {
      type: "button",
      role: "menuitem",
      onClick: function onClick() {
        setMenuFor(null);
        setF8(w.id);
      }
    }, w.f8 ? "F8 기본값 해제" : "입력 버튼을 F8 기본값으로") : null, React.createElement("button", {
      type: "button",
      role: "menuitem",
      onClick: function onClick() {
        setMenuFor(null);
        toggleLink(w.id);
      }
    }, w.link === false ? "검색창과 묶기" : "검색창과 따로 (독립)"), React.createElement("button", {
      type: "button",
      role: "menuitem",
      onClick: startArrange
    }, "\uC704\uCE58 \uBCC0\uACBD"), React.createElement("button", {
      type: "button",
      role: "menuitem",
      className: "is-danger",
      onClick: function onClick() {
        setMenuFor(null);
        remove(w.id);
      }
    }, "\uC9C0\uC6B0\uAE30")) : null)), React.createElement("div", {
      className: "db-card wg-body"
    }, React.createElement(WgSafe, {
      key: data.q || ""
    }, React.createElement(WidgetView, {
      spec: w,
      data: w.link === false ? dataAll : data,
      anchor: anchor
    }))), React.createElement("span", {
      className: "wg-rz",
      role: "separator",
      "aria-label": w.title + " 크기 조절 (끌기)",
      title: "\uB04C\uC5B4\uC11C \uD06C\uAE30 \uC870\uC808",
      onPointerDown: function onPointerDown(e) {
        e.stopPropagation();
        startResize(e, w);
      }
    }), drag && drag.id === w.id ? React.createElement("span", {
      className: "wg-rz-tip"
    }, drag.w, " \xD7 ", drag.h) : null);
  }), arr || menuFor !== "__head" ? null : React.createElement("button", {
    type: "button",
    className: "wg-plus",
    onMouseDown: function onMouseDown(e) {
      return e.stopPropagation();
    },
    onClick: function onClick() {
      setMenuFor(null);
      setMaker({});
    },
    "aria-label": "\uC704\uC82F \uCD94\uAC00"
  }, ic("M8 3v10M3 8h10", 20, 1.6)))))), maker ? React.createElement(WidgetMaker, {
    initial: maker.spec || null,
    data: data,
    dataAll: dataAll,
    anchor: anchor,
    onSave: put,
    onClose: function onClose() {
      return setMaker(null);
    }
  }) : null, popup ? React.createElement(EntryPopup, {
    href: popup.href,
    onClose: function onClose() {
      return setPopup(null);
    }
  }) : null, profileOpen ? React.createElement(ProfileSetupModal, {
    onClose: function onClose() {
      return setProfileOpen(false);
    }
  }) : null);
}
(function () {
  var s = document.createElement("style");
  s.textContent = "\n.db-root{ --bg:#F8F8F8; background:#F8F8F8; color:#111; font-family:Inter,\"Noto Sans KR\",system-ui,sans-serif; font-size:14px; letter-spacing:-.01em; display:grid; min-height:100vh; }\n.db-root .num{ font-feature-settings:\"tnum\" 1; }\n.db-main{ min-width:0; display:flex; flex-direction:column; }\n.db-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }\n.db-grow{ flex:1; }\n.db-root button, .db-root select, .db-root input{ font-family:inherit; }\n.db-root a{ color:#111; text-decoration:none; }\n.db-root :focus-visible{ outline:2px solid #111; outline-offset:2px; }\n\n.db-top{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; padding:16px 24px; }\n.db-search{ position:relative; flex:1 1 260px; max-width:560px; display:flex; align-items:center; gap:10px; background:#EEEEEE; border-radius:10px; padding:0 12px 0 16px; height:42px; color:#555; }\n.db-search input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; color:#111; outline:none; }\n.db-search input::placeholder{ color:#6B6B6B; }\n.db-search kbd{ font:500 11px Inter,sans-serif; color:#555; border:1px solid #CFCFCF; border-radius:5px; padding:2px 6px; }\n.db-clear{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; color:#555; cursor:pointer; }\n.db-clear:hover{ background:#E2E2E2; }\n.db-btn{ height:42px; padding:0 20px; border:1px solid #111; border-radius:8px; background:#fff; color:#111 !important; font-size:14px; font-weight:500; display:inline-flex; align-items:center; white-space:nowrap; }\n.db-btn.is-main{ background:#111; color:#fff !important; }\n.db-btn:hover{ background:#F2F2F2; }.db-btn.is-main:hover{ background:#2A2A2A; }\n.db-user{ appearance:none; height:42px; display:inline-flex; align-items:center; gap:8px; padding:0 10px 0 5px; border:0; border-radius:10px; background:transparent; color:#111; cursor:pointer; font-size:13px; }\n.db-user:hover{ background:#EEEEEE; }\n.db-top .ac-menu{ left:0; right:auto; }\n.db-user .user-av{ width:32px; height:32px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; font-size:13px; font-weight:600; }\n.db-user .user-name{ display:flex; flex-direction:column; align-items:flex-start; line-height:1.25; font-weight:600; }\n.db-user .ac-co{ font-size:11px; font-weight:400; color:#6B6B6B; }\n.db-user .ac-co.is-role{ display:none; }\n@media (max-width:900px){ .db-user .user-name{ display:none; } }\n\n.db-tray{ background:#EEEEEE; border-radius:12px; padding:6px; display:flex; flex-direction:column; gap:6px; min-width:0; }\n.db-card{ background:#fff; border-radius:8px; }\n.db-filters{ margin:0 24px; flex-direction:row; flex-wrap:wrap; align-items:center; }\n.db-chip{ position:relative; height:44px; display:inline-flex; align-items:center; gap:8px; padding:0 18px 0 22px; border:0; border-radius:8px; background:#fff; color:#111; font-size:14px; cursor:pointer; white-space:nowrap; }\n.db-chip select{ appearance:none; -webkit-appearance:none; border:0; background:transparent; font-size:14px; color:#111; cursor:pointer; padding:0 2px 0 0; max-width:180px; outline:none; }\n.db-chip select:focus-visible{ outline:none; }\n.db-chip:focus-within{ box-shadow:inset 0 0 0 2px #111; }\n.db-chip.is-on{ box-shadow:inset 0 0 0 1.5px #111; font-weight:600; }\n.db-chip.is-on select{ font-weight:600; }\n.db-chip.is-static{ cursor:default; padding-right:8px; }\n.db-chip.is-static button{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; cursor:pointer; color:#555; }\n.db-reset{ padding:0 18px 0 22px; }\n.db-reset:hover{ background:#FAFAFA; }\n.db-count{ height:44px; min-width:48px; background:#fff; border-radius:8px; display:grid; place-items:center; }\n.db-count b{ background:#F4A27A; color:#111; font-size:12px; font-weight:600; border-radius:5px; padding:2px 7px; }\n\n.db-content{ padding:28px 24px 56px; display:flex; flex-direction:column; gap:16px; }\n.wg-head-acts{ display:flex; align-items:center; gap:8px; }\n.wg-head-acts .wg-menu-w{ position:relative; }\n.wg-head-acts .wg-menu{ right:0; left:auto; top:calc(100% + 6px); }\n.wg-add-btn.is-primary, .wg-add-btn.is-primary:hover{ background:#111 !important; color:#fff !important; border-color:#111 !important; }\n.wg-head-dots{ padding-left:10px !important; padding-right:10px !important; }\n.wg-arr .wg{ cursor:grab; touch-action:none; user-select:none; outline:2px dashed #CFCFCF; outline-offset:3px; border-radius:16px; }\n.wg-arr .wg > *:not(.wg-rz){ pointer-events:none; }\n.wg-arr .wg-dots{ display:none; }\n.wg-arr .wg-rz{ opacity:1 !important; cursor:nwse-resize; }\n.wg-arr .wg.is-moving{ cursor:grabbing; box-shadow:0 18px 48px rgba(0,0,0,.22); z-index:5; outline-color:#111; }\n.wg-grid.wg-freelay{ position:relative; display:block; }\n.wg-grid.wg-freelay > .wg{ position:absolute; }\n.wg-arr .wg-grid.wg-freelay{ background-image:radial-gradient(#DADADA 1px, transparent 1px); background-size:16px 16px; border-radius:12px; min-height:60vh; }\nbody:has(.wg-arr .is-moving){ cursor:grabbing; }\n.dbp-root{ position:fixed; inset:0; z-index:250; background:rgba(17,17,17,.32); display:grid; place-items:start center; padding:12vh 16px 16px; }\n.dbp{ width:840px; max-width:100%; max-height:76vh; background:#fff; border-radius:16px; box-shadow:0 24px 60px rgba(0,0,0,.22); display:flex; flex-direction:column; overflow:hidden; }\n.dbp-head{ display:flex; align-items:center; justify-content:space-between; padding:14px 18px 12px 18px; border-bottom:1px solid #EEE; }\n.dbp-tabs{ display:flex; gap:4px; }\n.dbp-tabs button{ appearance:none; border:0; background:none; font:700 19px \"Noto Sans KR\",Inter,sans-serif; color:#B5B5B5; padding:4px 8px; border-radius:8px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; }\n.dbp-tabs button.is-on{ color:#111; }\n.dbp-tabs em{ font:600 12px Inter,sans-serif; font-style:normal; color:#8A8A8A; background:#F2F2F2; border-radius:999px; padding:1px 7px; }\n.dbp-x{ appearance:none; border:0; background:none; width:34px; height:34px; display:grid; place-items:center; border-radius:8px; cursor:pointer; color:#333; } .dbp-x:hover{ background:#F3F3F3; }\n.dbp-q{ display:flex; align-items:center; gap:10px; padding:12px 24px; border-bottom:1px solid #EEE; color:#555; }\n.dbp-q input{ flex:1; border:0 !important; outline:0 !important; box-shadow:none !important; padding:0 !important; height:auto !important; font:600 16px \"Noto Sans KR\",Inter,sans-serif; color:#111; background:none; min-width:0; }\n.dbp-tbl{ display:flex; flex-direction:column; min-height:0; flex:1; }\n.dbp-row{ display:grid; gap:12px; align-items:center; padding:0 20px; min-height:42px; font:13.5px \"Noto Sans KR\",Inter,sans-serif; color:#333; text-align:left; }\n.dbp-hd{ background:#FAFAFA; color:#6B6B6B; font-size:12.5px; min-height:40px; border-bottom:1px solid #EEE; }\n.dbp-list{ overflow-y:auto; min-height:90px; }\n.dbp-list .dbp-row{ appearance:none; border:0; border-bottom:1px solid #F3F3F3; background:#fff; width:100%; cursor:pointer; }\n.dbp-list .dbp-row.is-act{ background:#F3F3F3; }\n.dbp-row span{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.dbp-row .is-name{ font-weight:600; color:#111; } .dbp-row .is-mono{ font-family:Inter,monospace; font-variant-numeric:tabular-nums; }\n.dbp-empty{ padding:36px 0; text-align:center; color:#6B6B6B; font-size:14px; }\n.dbp-foot{ display:flex; align-items:center; justify-content:space-between; padding:14px 20px; border-top:1px solid #EEE; background:#FAFAFA; font-size:12.5px; color:#6B6B6B; }\n.dbp-new{ appearance:none; border:0; background:#111; color:#fff; height:44px; padding:0 18px; border-radius:10px; font:700 14px \"Noto Sans KR\",Inter,sans-serif; display:inline-flex; align-items:center; gap:10px; cursor:pointer; }\n.dbp-new kbd{ font:600 11px Inter,sans-serif; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.25); border-radius:5px; padding:1px 6px; }\n@media (max-width:760px){\n  .dbp-root{ padding:0; place-items:end stretch; }\n  .dbp{ width:100%; max-height:88vh; border-radius:18px 18px 0 0; }\n  .dbp-row{ padding:0 14px; gap:8px; }\n  .dbp-row > span:nth-child(n+4){ display:none; }\n  .dbp-row{ grid-template-columns:80px 1fr 80px !important; }\n  .dbp-foot > span{ display:none; }\n}\n.db-head{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding:0 8px 4px; }\n.db-title{ display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; }\n.db-title h1{ margin:0; font-size:20px; font-weight:600; letter-spacing:-.02em; }\n.db-title span{ font-size:13px; color:#6B6B6B; }\n.db-seg{ display:flex; background:#EEEEEE; border-radius:10px; padding:4px; gap:4px; }\n.db-seg button{ height:34px; padding:0 16px; border:0; border-radius:7px; background:transparent; font-size:13px; color:#111; cursor:pointer; }\n.db-seg button.is-on{ background:#fff; font-weight:600; }\n\n.db-kpis{ display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); }\n.db-kpi{ padding:18px 20px; display:flex; flex-direction:column; gap:8px; }\n.db-kpi span{ font-size:13px; color:#6B6B6B; }\n.db-kpi b{ font-size:24px; font-weight:600; letter-spacing:-.03em; }\n.db-kpi em{ font-style:normal; font-size:12px; color:#6B6B6B; }\n\n.db-row2{ display:grid; grid-template-columns:minmax(0,2fr) minmax(0,1fr); gap:16px; align-items:start; }\n@media (max-width:1100px){ .db-row2{ grid-template-columns:minmax(0,1fr); } }\n.db-col{ display:flex; flex-direction:column; gap:16px; min-width:0; }\n.db-th{ display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; padding:8px 12px 4px; }\n.db-th.is-tight{ padding:4px 4px 0 12px; }\n.db-th h2{ margin:0; font-size:14px; font-weight:600; }\n.db-th h2 span{ font-weight:400; color:#6B6B6B; font-size:12px; margin-left:6px; }\n.db-th a{ font-size:13px; color:#444 !important; }\n.db-th a:hover{ color:#111 !important; text-decoration:underline; }\n.db-legend{ display:flex; gap:16px; font-size:12px; color:#6B6B6B; }\n.db-legend span{ display:flex; align-items:center; gap:6px; }\n.db-legend i{ display:inline-block; width:14px; }\n.db-legend i.is-sale{ height:2px; background:#111; }\n.db-legend i.is-buy{ border-top:2px dashed #8A8A8A; }\n\n.db-chart{ align-self:stretch; }\n.db-chart-in{ padding:20px 24px 16px; flex:1; display:flex; flex-direction:column; gap:18px; }\n.db-focus{ display:flex; gap:32px; flex-wrap:wrap; }\n.db-focus div{ display:flex; flex-direction:column; gap:4px; }\n.db-focus span{ font-size:12px; color:#6B6B6B; }\n.db-focus b{ font-size:18px; font-weight:600; }\n.db-focus em{ font-style:normal; font-size:12px; color:#6B6B6B; font-weight:400; margin-left:2px; }\n.db-plot{ display:flex; gap:12px; }\n.db-yax{ position:relative; width:44px; height:240px; font-size:11px; color:#6B6B6B; flex:none; }\n.db-yax span{ position:absolute; right:0; line-height:14px; }\n.db-area{ flex:1; min-width:0; display:flex; flex-direction:column; gap:10px; }\n.db-canvas{ position:relative; height:240px; }\n.db-canvas svg{ position:absolute; inset:0; width:100%; height:240px; overflow:visible; }\n.db-grid{ position:absolute; left:0; right:0; border-top:1px dashed #EDEDED; }\n.db-grid.is-base{ border-top:1px solid #DADADA; }\n.db-cross{ position:absolute; top:0; bottom:0; border-left:1px solid #DADADA; pointer-events:none; }\n.db-dot{ position:absolute; width:10px; height:10px; margin-left:-5px; border-radius:50%; box-shadow:0 0 0 2px #fff; pointer-events:none; }\n.db-dot.is-sale{ background:#111; }.db-dot.is-buy{ background:#8A8A8A; }\n.db-hit{ position:absolute; inset:0; display:flex; }\n.db-hit div{ flex:1; height:100%; }\n.db-xax{ display:flex; justify-content:space-between; }\n.db-xax span{ flex:1; text-align:center; font-size:11px; color:#6B6B6B; white-space:nowrap; }\n.db-xax span:first-child{ text-align:left; }.db-xax span:last-child{ text-align:right; }\n.db-xax span.is-on{ color:#111; font-weight:600; }\n\n.db-cal-nav{ display:flex; gap:4px; }\n.db-cal-nav button{ width:36px; height:36px; border:0; border-radius:8px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#111; }\n.db-cal-nav button:hover{ background:#E2E2E2; }\n.db-cal-in{ padding:12px 12px 8px; }\n.db-cal-w{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); text-align:center; font-size:11px; color:#6B6B6B; padding-bottom:6px; }\n.db-cal-w .is-sun{ color:#B4501F; }\n.db-cal-g{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:2px; }\n.db-cal-d{ height:44px; border:0; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; font-size:13px; background:transparent; cursor:pointer; color:#111; padding:0; }\n.db-cal-d:hover{ background:#F4F4F4; }\n.db-cal-d.is-sel{ background:#EEEEEE; font-weight:600; }\n.db-cal-n{ width:26px; height:26px; line-height:26px; border-radius:50%; }\n.db-cal-n.is-sun{ color:#B4501F; }\n.db-cal-n.is-today{ background:#111; color:#fff; font-weight:600; }\n.db-cal-dot{ width:4px; height:4px; border-radius:50%; }\n.db-cal-dot.is-on{ background:#F28A55; }\n.db-cal-h{ display:flex; justify-content:space-between; align-items:center; padding:6px 12px 0; }\n.db-cal-h b{ font-size:13px; }.db-cal-h span{ font-size:12px; color:#6B6B6B; }\n.db-ev{ padding:11px 14px; display:flex; align-items:center; gap:12px; }\n.db-ev:hover{ background:#FAFAFA; }\n.db-ev-t{ flex:1; min-width:0; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.db-ev-a{ font-weight:600; }\n.db-more{ font-size:12px; color:#6B6B6B; padding:0 12px 4px; }\n\n.db-tag{ display:inline-block; font-size:12px; padding:2px 8px; border-radius:5px; border:1px solid #D6D6D6; background:#fff; white-space:nowrap; }\n.db-tag.is-\uB9E4\uC785{ background:#EEEEEE; border-color:#EEEEEE; }\n.db-tag.is-\uC785\uAE08{ background:#E8F1EA; border-color:#E8F1EA; }\n.db-tag.is-\uCD9C\uAE08{ background:#F9E3D6; border-color:#F9E3D6; }\n\n.db-tbl-wrap{ padding:4px 8px; overflow-x:auto; }\n.db-tbl{ width:100%; border-collapse:collapse; min-width:600px; }\n.db-tbl th{ text-align:left; padding:12px 10px; font-size:12px; font-weight:500; color:#6B6B6B; border-bottom:1px solid #ECECEC; white-space:nowrap; }\n.db-tbl td{ padding:13px 10px; border-bottom:1px solid #F3F3F3; color:#444; white-space:nowrap; }\n.db-tbl tr:last-child td{ border-bottom:0; }\n.db-tbl td a{ color:#444 !important; }\n.db-tbl td a:hover{ color:#111 !important; text-decoration:underline; }\n.db-tbl .is-r{ text-align:right; }\n.db-tbl .is-b{ color:#111; font-weight:500; }\n.db-tbl .is-m{ max-width:220px; overflow:hidden; text-overflow:ellipsis; }\n\n.db-li{ padding:12px 16px; display:flex; justify-content:space-between; align-items:center; gap:12px; }\n.db-li > div{ display:flex; flex-direction:column; gap:2px; min-width:0; }\n.db-li > div b{ font-weight:500; }\n.db-li > div span{ font-size:12px; color:#6B6B6B; }\n.db-li > b{ font-weight:600; }\n.db-badge{ background:#F4A27A; color:#111; font-size:12px; font-weight:600; border-radius:5px; padding:2px 8px; }\n.db-empty{ padding:16px; font-size:13px; color:#6B6B6B; text-align:center; }\n\n@media (max-width:760px){\n  .db-kpis{ grid-template-columns:repeat(2,minmax(0,1fr)); }\n  .db-kpi{ padding:14px; }\n  .db-kpi b{ font-size:19px; }\n  .db-root{ padding-bottom:90px; }\n  .db-top{ padding:12px 16px; }\n  .db-filters{ margin:0 16px; }\n  .db-content{ padding:20px 16px 40px; }\n  .db-chip{ padding:0 14px; }\n  .db-focus{ gap:20px; }\n}\n\n/* \u2500\u2500 \uC704\uC82F \u2500\u2500 */\n.wg-add-btn{ height:40px; padding:0 16px; border:0; border-radius:10px; background:#111; color:#fff; font-size:14px; font-weight:600; display:inline-flex; align-items:center; gap:6px; cursor:pointer; }\n.wg-add-btn:hover{ background:#2A2A2A; }\n.wg-first{ appearance:none; cursor:pointer; margin-top:8px; min-height:220px; border:2px dashed #D4D4D4; border-radius:20px; background:linear-gradient(180deg,#FFFFFF,#F6F6F6); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; color:#111; transition:border-color .15s, transform .15s, box-shadow .15s; }\n.wg-first:hover{ border-color:#111; box-shadow:0 12px 32px rgba(0,0,0,.06); }\n.wg-first b{ font-size:14px; font-weight:500; color:#444; letter-spacing:-.01em; }\n.wg-first-ic{ width:44px; height:44px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; box-shadow:0 10px 24px rgba(0,0,0,.18); transition:transform .15s; }\n.wg-first:hover .wg-first-ic{ transform:scale(1.06); }\n/* PC: \uC704\uC82F\uC740 \uCE78\uC5D0 \uBB36\uC774\uC9C0 \uC54A\uC74C \u2014 \uC904 \uBC14\uAFC8 \uBC30\uCE58, \uD06C\uAE30\uB294 \uB04C\uC5B4\uC11C \uC790\uC720\uB86D\uAC8C(\uAC00\uB85C\xB7\uC138\uB85C). \uAE30\uBCF8 1~4\uCE78 = 320px \uB2E8\uC704 */\n.wg-scroll{ overflow-x:auto; padding-bottom:4px; }\n.wg-grid{ display:flex; flex-wrap:wrap; gap:16px; align-items:flex-start; }\n.wg{ flex:0 0 auto; box-sizing:border-box; } .wg:not(.is-free){ max-width:100%; }\n.wg.is-1{ width:320px; } .wg.is-2{ width:656px; } .wg.is-3{ width:992px; } .wg.is-4{ width:1328px; }\n.wg.is-freeh{ display:flex; flex-direction:column; overflow:hidden; } .wg.is-freeh .wg-body{ flex:1; min-height:0; overflow:auto; }\n.wg{ position:relative; }\n.wg.is-drag{ box-shadow:0 0 0 2px #111; }\n.wg-rz{ position:absolute; right:2px; bottom:2px; width:18px; height:18px; cursor:nwse-resize; touch-action:none; border-radius:4px; opacity:0; transition:opacity .15s;\n  background:linear-gradient(135deg,transparent 0 45%,#9A9A9A 45% 52%,transparent 52% 64%,#9A9A9A 64% 71%,transparent 71%); }\n.wg:hover .wg-rz, .wg.is-drag .wg-rz{ opacity:1; }\n.wg-rz-tip{ position:absolute; right:24px; bottom:6px; background:#111; color:#fff; font-size:12px; font-weight:600; padding:3px 8px; border-radius:6px; pointer-events:none; }\nbody.wg-resizing{ cursor:nwse-resize; user-select:none; }\n.wg-q{ display:inline-block; margin-left:8px; padding:1px 8px; border-radius:999px; background:#111; color:#fff !important; font-size:11px !important; font-weight:500 !important; vertical-align:2px; }\n.wg-pop-ov{ position:fixed; inset:0; width:100%; height:100%; border:0; z-index:300; background:transparent; color-scheme:normal; }\n.wg-pop{ position:fixed; inset:0; z-index:300; display:grid; place-items:center; }\n.wg-pop-box{ position:relative; width:min(1280px,94vw); height:88vh; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 30px 80px rgba(0,0,0,.25); }\n.wg-pop-box iframe{ width:100%; height:100%; border:0; display:block; }\n.wg-pop-x{ position:absolute; right:10px; top:10px; z-index:2; width:36px; height:36px; border:0; border-radius:10px; background:#fff; box-shadow:0 2px 8px rgba(0,0,0,.15); display:grid; place-items:center; cursor:pointer; }\n@media (max-width:760px){ .wg-pop-box{ width:100vw; height:100dvh; border-radius:0; } }\n/* \u2500\u2500 \uC704\uC82F \uBAA8\uC591: '\uC5C5\uBB34 \uD654\uBA74' \uD1A4 (AI \uD2F0 \uC548 \uB098\uAC8C) \u2500\u2500\n   \uD770 \uCE74\uB4DC + \uC587\uC740 \uD14C\uB450\uB9AC, \uC9E7\uC740 \uC774\uB984 + \uAE30\uAC04 \uAF2C\uB9AC\uD45C, \uC22B\uC790\uC5D4 \uBE44\uAD50, \uC0C9\uC740 \uC758\uBBF8(\uC88B\uC74C \uCD08\uB85D\xB7\uC8FC\uC758 \uC8FC\uD669)\uC5D0\uB9CC, \uBC84\uD2BC\uC740 \uC870\uC6A9\uD788 */\n.wg{ background:#fff !important; border:1px solid #E6E5E1; border-radius:10px !important; padding:14px 18px 14px !important; gap:10px !important; }\n.wg .db-card{ background:transparent; border-radius:0; }\n.wg .wg-body{ padding:0 !important; min-height:0; }\n.wg-th{ padding:0 !important; flex-wrap:nowrap !important; min-height:28px; }\n.wg-th h2{ display:flex; align-items:center; gap:8px; min-width:0; font-size:14px !important; font-weight:600; white-space:nowrap; overflow:hidden; }\n.wg-tag{ flex:none; font-size:11px !important; font-weight:500 !important; color:#6B6A66 !important; background:#F1F0EC; border-radius:4px; padding:2px 6px; margin:0 !important; }\n.wg-th-r{ display:flex; align-items:center; gap:4px; flex:none; }\n.wg-th .wg-links{ padding:0; gap:2px; opacity:.0; transition:opacity .15s; }\n.wg:hover .wg-th .wg-links, .wg:focus-within .wg-th .wg-links, .wm-prev .wg-th .wg-links{ opacity:1; }\n@media (hover:none){ .wg-th .wg-links{ opacity:1; } }\n.wg-th .wg-links a{ height:26px; padding:0 8px; background:transparent; color:#55534E !important; font-size:12px; border-radius:6px; text-decoration:none !important; }\n.wg-th .wg-links a:hover{ background:#F1F0EC; color:#111 !important; }\n.wg-th .wg-links a.is-main{ background:#111; color:#fff !important; font-weight:600; }\n.wg-th .wg-links a.is-main:hover{ background:#2A2A2A; color:#fff !important; }\n.wg .wg-dots{ width:28px; height:28px; opacity:.4; transition:opacity .15s; }\n.wg:hover .wg-dots, .wg-dots[aria-expanded=\"true\"]{ opacity:1; }\n.wg .wg-q{ margin-left:0 !important; }\n.wg-card b{ font-size:26px !important; font-weight:700 !important; letter-spacing:-.01em !important; display:flex; align-items:baseline; gap:2px; }\n.wg-card b small{ font-size:13px; font-weight:500; color:#6B6A66; }\n.wg-card > span{ font-size:12px !important; color:#6B6A66 !important; }\n.wg-delta{ font-style:normal; font-size:12px; color:#6B6A66; white-space:pre; }\n.wg-delta.is-good{ color:#1F7A4D; } .wg-delta.is-bad{ color:#B4501F; }\n.wg-list li{ padding:9px 0 !important; border-bottom:1px solid #F1F0EC !important; }\n.wg-i{ color:#9A9892 !important; font-size:11px !important; }\n.wg-n em.is-warn{ color:#B4501F !important; font-weight:600; }\n.wg-hbar{ gap:10px !important; }\n.wg-hrow{ display:flex !important; flex-direction:column; align-items:stretch !important; gap:4px; }\n.wg-hl{ display:flex; justify-content:space-between; gap:10px; font-size:12px; }\n.wg-hl .wg-hk{ font-weight:500; }\n.wg-hl b{ font-weight:600; }\n.wg-ht{ display:block; width:100%; height:6px !important; border-radius:3px !important; background:#F1F0EC !important; }\n.wg-ht span{ border-radius:3px !important; }\n.wg-chart{ display:grid; grid-template-columns:auto 1fr; gap:8px; height:220px; }\n.wg-ax{ display:flex; flex-direction:column; justify-content:space-between; align-items:flex-end; font-size:10px; color:#9A9892; padding-bottom:20px; }\n.wg-plot{ position:relative; display:flex; align-items:stretch; gap:8px; padding-bottom:20px; overflow-x:auto;\n  background:linear-gradient(#EFEEEA,#EFEEEA) 0 0/100% 1px no-repeat, linear-gradient(#EFEEEA,#EFEEEA) 0 calc(50% - 10px)/100% 1px no-repeat, linear-gradient(#E4E2DC,#E4E2DC) 0 calc(100% - 20px)/100% 1px no-repeat; }\n.wg-legend{ position:absolute; right:0; top:-4px; display:flex; gap:10px; font-size:11px; color:#55534E; z-index:1; background:#fff; padding:0 0 0 6px; }\n.wg-legend span{ display:flex; align-items:center; gap:4px; } .wg-legend i{ width:9px; height:9px; border-radius:2px; background:#CFCDC6; } .wg-legend i.is-cur{ background:#141414; }\n.wg-plot .wg-vcol{ position:relative; flex:1; min-width:22px; height:100%; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; gap:0; }\n.wg-vpair{ display:flex; align-items:flex-end; justify-content:center; gap:2px; width:100%; height:100%; }\n.wg-plot .wg-vb{ width:42%; max-width:18px; min-width:4px; border-radius:2px 2px 0 0; background:#3A3936; }\n.wg-plot .wg-vb.is-prev{ background:#CFCDC6; }\n.wg-plot .is-last .wg-vb:not(.is-prev){ background:#141414; }\n.wg-plot .wg-vk{ position:absolute; bottom:-18px; font-size:10px; color:#9A9892; }\n.wg-plot .is-last .wg-vk{ color:#141414; font-weight:600; }\n.wg-vtip{ position:absolute; z-index:1; font-size:10px; font-weight:600; background:#141414; color:#fff; border-radius:4px; padding:2px 5px; white-space:nowrap; }\n.wg-pill{ font-size:11px; font-weight:600; border-radius:999px; padding:2px 8px; background:#F1F0EC; color:#55534E; }\n.wg-pill.is-good{ background:#E6F2EB; color:#1F7A4D; } .wg-pill.is-bad{ background:#FBEDE4; color:#B4501F; }\n.wg-tbl th{ font-weight:500 !important; color:#9A9892 !important; font-size:11px !important; }\n.db-when{ font-size:12px; color:#6B6A66; width:100%; }\n.db-title{ flex-direction:column; align-items:flex-start !important; gap:2px !important; }\n.wg-add-btn{ height:30px !important; padding:0 10px !important; background:#fff !important; color:#111 !important; border:1px solid #D9D8D3 !important; border-radius:8px !important; font-size:12.5px !important; font-weight:500 !important; gap:4px !important; }\n.wg-add-btn svg{ width:12px; height:12px; }\n.wg-add-btn:hover{ background:#F1F0EC !important; }\n.wg-grid{ gap:12px !important; }\n.wg-cal{ display:flex; flex-direction:column; gap:8px; }\n.wg-cal-nav{ display:flex; align-items:center; gap:6px; font-size:13px; }\n.wg-cal-nav button{ height:26px; min-width:26px; padding:0 6px; border:1px solid #E6E5E1; border-radius:6px; background:#fff; color:#333; font-size:14px; cursor:pointer; }\n.wg-cal-nav button:hover{ background:#F1F0EC; }\n.wg-cal-nav .wg-cal-today{ font-size:12px; }\n.wg-cal-sum{ font-size:12px; color:#6B6A66; }\n.wg-cal-grid{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:3px; }\n.wg-cal-dow{ font-size:11px; color:#9A9892; text-align:center; padding:2px 0; } .wg-cal-dow.is-sun{ color:#B4501F; }\n.wg-cal-d{ position:relative; min-height:52px; border:1px solid #F1F0EC; border-radius:6px; background:#fff; padding:4px 5px 6px; display:flex; flex-direction:column; align-items:flex-start; gap:2px; cursor:pointer; text-align:left; overflow:hidden; }\n.wg-cal-d:hover{ border-color:#CFCDC6; }\n.wg-cal-d.has{ background:#FAFAF8; }\n.wg-cal-n{ font-size:11px; color:#55534E; } .wg-cal-d.is-sun .wg-cal-n{ color:#B4501F; }\n.wg-cal-v{ font-size:11px; font-weight:600; color:#141414; white-space:nowrap; }\n.wg-cal-bar{ position:absolute; left:5px; bottom:4px; height:3px; border-radius:2px; background:#141414; max-width:calc(100% - 10px); opacity:.85; }\n.wg-cal-d.is-today{ border-color:#141414; }\n.wg-cal-d.is-today .wg-cal-n{ font-weight:700; color:#141414; }\n.wg-cal-d.is-sel{ background:#141414; border-color:#141414; }\n.wg-cal-d.is-sel .wg-cal-n, .wg-cal-d.is-sel .wg-cal-v{ color:#fff; } .wg-cal-d.is-sel .wg-cal-bar{ background:#fff; }\n.wg-cal-day{ border-top:1px solid #EFEEEA; padding-top:8px; display:flex; flex-direction:column; }\n.wg-cal-dh{ display:flex; justify-content:space-between; font-size:13px; padding-bottom:4px; }\n.wg-cal-row{ display:flex; justify-content:space-between; gap:10px; font-size:13px; padding:6px 0; border-bottom:1px solid #F3F2EE; }\n.wg-cal-row em{ font-style:normal; font-size:11px; color:#9A9892; margin-left:6px; }\n.wg-cal-more{ font-size:12px; color:#9A9892; padding-top:4px; }\n@media (max-width:760px){ .wg-cal-d{ min-height:44px; } .wg-cal-v{ font-size:10px; } }\n.wg-bigbtns{ display:flex; flex-wrap:wrap; gap:8px; }\n.wg-bigbtns a{ flex:1 1 120px; height:56px; border-radius:12px; border:1px solid #111; background:#fff; color:#111; font-size:15px; font-weight:600; display:flex; align-items:center; justify-content:center; text-decoration:none; }\n.wg-bigbtns a.is-main{ background:#111; color:#fff; } .wg-bigbtns a:hover{ opacity:.88; }\n.wg-links{ display:flex; gap:4px; flex-wrap:wrap; padding:2px 6px 4px; }\n.wg-links a{ height:28px; padding:0 10px; border-radius:7px; background:#fff; color:#111; font-size:12px; display:inline-flex; align-items:center; text-decoration:none; }\n.wg-links a:hover{ background:#F3F3F3; } .wg-links a.is-main{ background:#111; color:#fff; } .wg-links a.is-main:hover{ background:#2A2A2A; }\n.wm-opts{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }\n.wm-btns{ display:flex; gap:4px; }\n.wm-f8{ height:32px; padding:0 10px; border:1px dashed #CFCFCF; border-radius:8px; background:#fff; font-size:13px; color:#6B6B6B; cursor:pointer; display:inline-flex; align-items:center; gap:6px; }\n.wm-f8.is-on{ border:1px solid #111; color:#111; font-weight:600; }\n.wm-f8 kbd, .wg-kbd{ font:600 10px/1 Inter,sans-serif; padding:3px 5px; border-radius:4px; background:#EEEEEE; color:#111; }\n.wg-kbd{ margin-left:6px; background:rgba(255,255,255,.2); color:inherit; }\n.wm-btns button{ height:32px; padding:0 12px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font-size:13px; cursor:pointer; color:#6B6B6B; }\n.wm-btns button.is-on{ border-color:#111; background:#111; color:#fff; font-weight:600; }\n.wg-plus{ appearance:none; cursor:pointer; min-height:120px; width:320px; flex:0 0 auto; border:2px dashed #D4D4D4; border-radius:12px; background:transparent; color:#6B6B6B; display:grid; place-items:center; }\n.wg-plus:hover{ border-color:#111; color:#111; background:#fff; }\n.wg-body{ padding:16px 18px; min-height:120px; }\n.wg-menu-w{ position:relative; }\n.wg-dots{ width:32px; height:32px; border:0; border-radius:8px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#3A3A3A; }\n.wg-dots:hover{ background:#E2E2E2; }\n.wg-menu{ position:absolute; right:0; top:36px; z-index:20; min-width:170px; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }\n.wg-menu.is-fixed{ position:fixed; z-index:60; overflow-y:auto; }\n.wg-menu > button{ flex:none; height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; text-align:left; font-size:14px; cursor:pointer; color:#111; }\n.wg-menu > button:hover:not(:disabled){ background:#F3F3F3; }\n.wg-menu > button:disabled{ opacity:.35; cursor:default; }\n.wg-menu > button.is-danger{ color:#B4501F; }\n.wg-menu-sz{ display:flex; gap:3px; background:#EEEEEE; border-radius:8px; padding:3px; margin:2px 0; }\n.wg-menu-sz button{ flex:1; height:30px; border:0; border-radius:6px; background:transparent; font-size:12px; cursor:pointer; }\n.wg-menu-sz button.is-on{ background:#fff; font-weight:600; }\n.wg-empty{ padding:28px 8px; text-align:center; font-size:13px; color:#6B6B6B; }\n.wg-card{ display:flex; flex-direction:column; gap:6px; }\n.wg-card span{ font-size:13px; color:#6B6B6B; } .wg-card b{ font-size:30px; font-weight:600; letter-spacing:-.03em; } .wg-card em{ font-style:normal; font-size:12px; color:#6B6B6B; }\n.wg-tbl-w{ overflow:auto; max-height:420px; margin:-4px -6px; }\n.wg-tbl{ width:100%; border-collapse:collapse; font-size:13px; }\n.wg-tbl th{ position:sticky; top:0; background:#fff; text-align:left; font-weight:500; color:#6B6B6B; font-size:12px; padding:6px 8px; border-bottom:1px solid #E6E6E6; white-space:nowrap; }\n.wg-tbl td{ padding:8px; border-bottom:1px solid #F3F3F3; white-space:nowrap; max-width:220px; overflow:hidden; text-overflow:ellipsis; }\n.wg-tbl .is-n{ text-align:right; }\n.wg-tbl tfoot td{ position:sticky; bottom:0; background:#FAFAFA; font-weight:600; border-bottom:0; border-top:1px solid #E6E6E6; }\n.wg-tbl tbody tr:hover td{ background:#FAFAFA; }\n.wg-tbl-more{ font-size:12px; color:#6B6B6B; padding:8px; }\n.wm-ord{ font-style:normal; margin-left:6px; font-size:11px; color:#6B6B6B; }\n.wg-list{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; }\n.wg-list li{ display:flex; align-items:center; gap:10px; padding:10px 2px; border-bottom:1px solid #F3F3F3; }\n.wg-list li:last-child{ border-bottom:0; }\n.wg-i{ width:18px; color:#6B6B6B; font-size:12px; }\n.wg-n{ flex:1; min-width:0; display:flex; flex-direction:column; gap:1px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.wg-n em{ font-style:normal; font-size:11px; color:#6B6B6B; }\n.wg-hbar{ display:flex; flex-direction:column; gap:12px; }\n.wg-hrow{ display:grid; grid-template-columns:minmax(70px,120px) 1fr auto; align-items:center; gap:10px; font-size:13px; }\n.wg-hk{ font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.wg-ht{ height:10px; border-radius:5px; background:#F0F0F0; overflow:hidden; } .wg-ht span{ display:block; height:100%; border-radius:5px; background:#111; }\n.wg-vbar{ display:flex; align-items:flex-end; gap:10px; height:200px; overflow-x:auto; }\n.wg-vcol{ flex:1; min-width:28px; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:5px; }\n.wg-vv{ font-size:10px; color:#444; }\n.wg-vb{ width:100%; max-width:44px; border-radius:5px 5px 0 0; background:#111; }\n.wg-vk{ font-size:11px; color:#6B6B6B; white-space:nowrap; max-width:100%; overflow:hidden; text-overflow:ellipsis; }\n/* \uC704\uC82F \uB9CC\uB4E4\uAE30 \uCC3D */\n.wm-root{ position:fixed; inset:0; z-index:70; display:grid; place-items:center; padding:24px; }\n.wm-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); cursor:default; }\n.wm{ position:relative; width:min(1040px,100%); max-height:calc(100dvh - 48px); overflow:auto; background:#fff; border-radius:18px; box-shadow:0 30px 80px rgba(0,0,0,.25); display:flex; flex-direction:column; font-family:Inter,\"Noto Sans KR\",system-ui,sans-serif; color:#111; }\n.wm-head{ display:flex; align-items:center; justify-content:space-between; padding:18px 24px 14px; border-bottom:1px solid #F0F0F0; position:sticky; top:0; background:#fff; z-index:2; }\n.wm-head h2{ margin:0; font-size:20px; font-weight:700; }\n.wm-x{ width:36px; height:36px; border:0; border-radius:10px; background:transparent; display:grid; place-items:center; cursor:pointer; }\n.wm-x:hover{ background:#F3F3F3; }\n.wm-body{ display:grid; grid-template-columns:340px 1fr; min-height:560px; }\n.wm-ask{ padding:20px 24px; border-right:1px solid #F0F0F0; display:flex; flex-direction:column; gap:12px; }\n.wm-lbl{ font-size:13px; font-weight:600; color:#444; }\n.wm-ask textarea{ border:2px solid #111; border-radius:12px; padding:12px 14px; font:15px/1.5 Inter,\"Noto Sans KR\",sans-serif; resize:none; outline:none; color:#111; }\n.wm-go{ height:46px; border:0; border-radius:12px; background:#111; color:#fff; font-size:15px; font-weight:600; cursor:pointer; }\n.wm-go:disabled{ opacity:.35; cursor:default; }\n.wm-ideas{ display:flex; flex-wrap:wrap; gap:6px; }\n.wm-ideas button{ height:32px; padding:0 12px; border:1px solid #E2E2E2; border-radius:999px; background:#fff; font-size:13px; color:#111; cursor:pointer; }\n.wm-ideas button:hover{ border-color:#111; }\n.wm-pv{ padding:20px 24px; display:flex; flex-direction:column; gap:14px; background:#FBFBFB; min-width:0; }\n.wm-blank.is-busy{ color:#111; }\n.wm-dots{ display:flex; gap:6px; }\n.wm-dots i{ width:8px; height:8px; border-radius:50%; background:#111; animation:wmDot 1s infinite ease-in-out; }\n.wm-dots i:nth-child(2){ animation-delay:.15s; } .wm-dots i:nth-child(3){ animation-delay:.3s; }\n@keyframes wmDot{ 0%,80%,100%{ opacity:.2; transform:translateY(0); } 40%{ opacity:1; transform:translateY(-4px); } }\n.wm-prev.is-busy{ opacity:.45; transition:opacity .2s; }\n.wm-note{ margin:0; font-size:12px; color:#6B6B6B; }\n.wm-blank{ flex:1; display:grid; place-items:center; color:#CFCFCF; border:2px dashed #E6E6E6; border-radius:14px; min-height:300px; }\n.wm-name{ display:flex; align-items:center; gap:10px; height:44px; border-radius:10px; background:#fff; border:1px solid #E2E2E2; padding:0 12px; color:#6B6B6B; }\n.wm-name span{ font-size:13px; flex:none; }\n.wm-name input{ flex:1; min-width:0; border:0; outline:none; background:transparent; font-size:15px; font-weight:600; color:#111; }\n.wm-name:focus-within{ border-color:#111; }\n.wm-chips{ display:flex; flex-wrap:wrap; gap:6px; }\n.wm-chip-w{ position:relative; }\n.wm-chip{ height:36px; padding:0 12px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:13px; color:#111; display:flex; align-items:center; gap:6px; cursor:pointer; }\n.wm-chip span{ color:#6B6B6B; } .wm-chip b{ font-weight:600; }\n.wm-chip.is-open,.wm-chip:hover{ border-color:#111; }\n.wm-pop{ position:absolute; left:0; top:42px; z-index:5; min-width:170px; max-height:320px; overflow:auto; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }\n.wm-pop button{ height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; font-size:14px; text-align:left; cursor:pointer; color:#111; }\n.wm-pop button:hover{ background:#F6F6F6; } .wm-pop button.is-on{ background:#F0F0F0; font-weight:600; }\n.wm-prev{ min-width:0; }\n.wm-fix{ display:flex; align-items:center; gap:8px; height:48px; border-radius:12px; background:#EEEEEE; padding:0 6px 0 14px; color:#555; }\n.wm-fix input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; outline:none; color:#111; }\n.wm-fix button{ height:36px; padding:0 14px; border:0; border-radius:9px; background:#111; color:#fff; font-size:13px; font-weight:600; cursor:pointer; }\n.wm-fix button:disabled{ opacity:.35; cursor:default; }\n.wm-foot{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }\n.wm-lbl2{ font-size:13px; color:#6B6B6B; }\n.wm-btn{ height:44px; padding:0 18px; border:1px solid #DADADA; border-radius:12px; background:#fff; font-size:14px; cursor:pointer; color:#111; }\n.wm-btn:disabled{ opacity:.35; cursor:default; }\n.wm-btn.is-main{ border:0; background:#111; color:#fff; font-weight:600; padding:0 20px; }\n@media (max-width:760px){\n  .wm-root{ padding:0; place-items:end stretch; }\n  .wm{ width:100%; max-height:calc(100dvh - 24px); border-radius:18px 18px 0 0; }\n  .wm-body{ grid-template-columns:minmax(0,1fr); }\n  .wm-ask{ border-right:0; border-bottom:1px solid #F0F0F0; padding:16px; }\n  .wm-pv{ padding:16px; }\n  .wg-first{ min-height:260px; }\n}\n\n/* \uBA54\uB274 \uC124\uC815 \uD31D\uC5C5 (\uC774 \uD654\uBA74\uC5D0\uB294 \uACF5\uD1B5 \uD31D\uC5C5 \uC2A4\uD0C0\uC77C\uC774 \uC5C6\uC5B4 \uB530\uB85C \uB460) */\n.modal-root{ position:fixed; inset:0; z-index:50; display:grid; place-items:center; padding:clamp(16px,4vw,40px); }\n.modal-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.42); }\n.modal{ position:relative; width:min(960px,100%); max-height:calc(100vh - 80px); background:#fff; border:1px solid rgba(0,0,0,.1); border-radius:16px; box-shadow:0 40px 80px -20px rgba(0,0,0,.28); display:flex; flex-direction:column; overflow:hidden; font-family:Inter,\"Noto Sans KR\",sans-serif; color:#111; }\n.modal-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:22px 24px 16px; border-bottom:1px solid #F0F0F0; }\n.modal-title{ font-weight:700; font-size:20px; letter-spacing:-.015em; margin:0; }\n.modal-close{ border:0; width:36px; height:36px; border-radius:10px; background:transparent; cursor:pointer; color:#444; }\n.modal-close:hover{ background:#EEEEEE; }\n.modal-foot{ padding:14px 24px; border-top:1px solid #F0F0F0; background:#FAFAFA; display:flex; align-items:center; gap:16px; flex-wrap:wrap; }\n.btn-primary,.btn-ghost{ appearance:none; cursor:pointer; height:40px; padding:0 16px; border-radius:10px; display:inline-flex; align-items:center; gap:8px; font:500 13.5px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.btn-primary{ border:0; background:#111; color:#fff; }\n.btn-ghost{ border:1px solid rgba(0,0,0,.14); background:#fff; color:#333; }\n.btn-ghost:hover{ background:#F4F4F4; }\n.btn-kbd{ font:600 10px Inter,\"Noto Sans KR\",sans-serif; opacity:.7; }\n\n.psm-root{ position:fixed; inset:0; z-index:120; display:grid; place-items:center; padding:20px; }\n.psm-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.4); backdrop-filter:blur(2px); }\n.psm{ position:relative; width:min(520px,100%); background:var(--card); color:var(--ink); border-radius:20px; padding:26px 28px 22px; box-shadow:0 30px 80px -20px rgba(17,17,17,.45); display:flex; flex-direction:column; gap:14px; }\n.psm h2{ margin:0; font-size:20px; letter-spacing:-.01em; }\n.psm p{ margin:0; font-size:13px; color:var(--ink-2); text-wrap:pretty; }\n.psm-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }\n.psm-fld{ display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:var(--ink-2); }\n.psm-fld input{ height:42px; padding:0 13px; border:1px solid var(--line); border-radius:11px; background:#fff; font:500 14px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); outline:none; }\n.psm-fld input:focus{ border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent); }\n.psm-fld input.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.psm-err{ font-size:12px; color:#B5462F; }\n.psm-foot{ display:flex; justify-content:flex-end; gap:8px; margin-top:4px; }\n.psm-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid var(--line); background:#fff; color:var(--ink); font:600 13.5px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; display:inline-flex; align-items:center; gap:8px; }\n.psm-btn.is-pri{ background:var(--ink); border-color:var(--ink); color:var(--card); }\n.psm-btn kbd{ font:600 10px Inter,\"Noto Sans KR\",sans-serif; opacity:.7; }\n@media (max-width:560px){ .psm-grid{ grid-template-columns:1fr; } }";
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App, null));