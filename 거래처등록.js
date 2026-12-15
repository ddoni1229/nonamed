"use strict";

var _excluded = ["label", "value", "onChange", "placeholder", "required", "hint", "monospace"];
function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u && null != _n.return) { var r = _n.return(); if (Object(r) !== r) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useMemo = _React.useMemo,
  useRef = _React.useRef;
var TWEAK_DEFAULTS = {
  "formLayout": "2열",
  "afterSave": "목록으로",
  "showHelper": true
};
var ALL_COLUMNS = [{
  key: "code",
  label: "거래처코드",
  width: "110px",
  kind: "mono"
}, {
  key: "name",
  label: "거래처명",
  width: "minmax(160px, 1.6fr)",
  kind: "name",
  locked: true
}, {
  key: "mobile",
  label: "휴대전화",
  width: "130px",
  kind: "mono"
}, {
  key: "phone",
  label: "전화",
  width: "130px",
  kind: "mono"
}, {
  key: "fax",
  label: "팩스",
  width: "130px",
  kind: "mono"
}, {
  key: "email",
  label: "이메일",
  width: "minmax(160px, 1.2fr)",
  kind: "mono"
}, {
  key: "ceo",
  label: "대표",
  width: "90px",
  kind: "text"
}, {
  key: "biz",
  label: "사업자",
  width: "140px",
  kind: "mono"
}, {
  key: "addr",
  label: "주소",
  width: "minmax(180px, 2fr)",
  kind: "muted"
}, {
  key: "industry",
  label: "업태",
  width: "100px",
  kind: "text"
}, {
  key: "category",
  label: "종목",
  width: "100px",
  kind: "text"
}, {
  key: "note",
  label: "메모",
  width: "minmax(140px, 1.2fr)",
  kind: "muted"
}, {
  key: "grp1",
  label: "그룹1",
  width: "90px",
  kind: "text"
}, {
  key: "grp2",
  label: "그룹2",
  width: "90px",
  kind: "text"
}];
var DEFAULT_VISIBLE_COLS = ["code", "name", "mobile", "phone", "ceo", "biz", "addr"];
var COL_STORAGE_KEY = "nonamed.partners.columns.v1";
var I = {
  home: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "8.5",
    cy: "8.5",
    r: "1.7",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "15.5",
    cy: "8.5",
    r: "1.7",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "8.5",
    cy: "15.5",
    r: "1.7",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "15.5",
    cy: "15.5",
    r: "1.7",
    fill: "currentColor"
  })),
  partners: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "9",
    cy: "9",
    r: "2",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "15.5",
    cy: "9",
    r: "2",
    fill: "currentColor"
  }), React.createElement("path", {
    d: "M5 16.5h14",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })),
  items: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "6.5",
    cy: "7.5",
    r: "1.5",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "6.5",
    cy: "12",
    r: "1.5",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "6.5",
    cy: "16.5",
    r: "1.5",
    fill: "currentColor"
  }), React.createElement("path", {
    d: "M11 7.5h8M11 12h8M11 16.5h8",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })),
  orders: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "6.5",
    cy: "8",
    r: "1.5",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "6.5",
    cy: "15",
    r: "1.5",
    fill: "currentColor"
  }), React.createElement("path", {
    d: "M11 8h8M11 15h8",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })),
  sales: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M5 16l5-5 3 3 6-7",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), React.createElement("circle", {
    cx: "19",
    cy: "7",
    r: "1.7",
    fill: "currentColor"
  })),
  purchase: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M5 8l5 5 3-3 6 7",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), React.createElement("circle", {
    cx: "19",
    cy: "17",
    r: "1.7",
    fill: "currentColor"
  })),
  collect: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 9h12",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }), React.createElement("circle", {
    cx: "17.5",
    cy: "9",
    r: "1.6",
    fill: "currentColor"
  }), React.createElement("path", {
    d: "M6 15h12",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }), React.createElement("circle", {
    cx: "6.5",
    cy: "15",
    r: "1.6",
    fill: "currentColor"
  })),
  tax: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "8.5",
    cy: "8.5",
    r: "1.7",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "15.5",
    cy: "15.5",
    r: "1.7",
    fill: "currentColor"
  }), React.createElement("path", {
    d: "M17 7L7 17",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })),
  stock: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M4 9l8-4 8 4v8l-8 4-8-4V9z",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinejoin: "round"
  }), React.createElement("path", {
    d: "M4 9l8 4 8-4M12 13v8",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinejoin: "round"
  })),
  search: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "10.5",
    cy: "10.5",
    r: "6.5",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M16 16l5 5",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })),
  chevron: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 9l6 6 6-6",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  plus: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M12 5v14M5 12h14",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  upload: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M12 16V4M7 9l5-5 5 5",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), React.createElement("path", {
    d: "M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })),
  download: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M12 4v12M7 11l5 5 5-5",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), React.createElement("path", {
    d: "M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })),
  check: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M5 12l4.5 4.5L19 7",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  trash: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M5 7h14M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M6 7l1 12a1 1 0 001 1h8a1 1 0 001-1l1-12",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  edit: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M4 20h4l10-10-4-4L4 16v4z",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinejoin: "round"
  }), React.createElement("path", {
    d: "M13 6l4 4",
    stroke: "currentColor",
    strokeWidth: "1.6"
  })),
  reset: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M3 12a9 9 0 1015 4M3 4v6h6",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  close: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 6l12 12M18 6l-12 12",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  })),
  cog: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06A1.7 1.7 0 0015 19.4a1.7 1.7 0 00-1 1.55V21a2 2 0 11-4 0v-.09A1.7 1.7 0 009 19.4a1.7 1.7 0 00-1.87.34l-.06.06A2 2 0 114.24 16.97l.06-.06A1.7 1.7 0 004.6 15a1.7 1.7 0 00-1.55-1H3a2 2 0 110-4h.09A1.7 1.7 0 004.6 9a1.7 1.7 0 00-.34-1.87l-.06-.06A2 2 0 117.03 4.24l.06.06A1.7 1.7 0 009 4.6a1.7 1.7 0 001-1.55V3a2 2 0 114 0v.09A1.7 1.7 0 0015 4.6a1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06A1.7 1.7 0 0019.4 9a1.7 1.7 0 001.55 1H21a2 2 0 110 4h-.09a1.7 1.7 0 00-1.51 1z",
    stroke: "currentColor",
    strokeWidth: "1.4",
    strokeLinejoin: "round"
  })),
  up: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 15l6-6 6 6",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  down: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 9l6 6 6-6",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  drag: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "9",
    cy: "6",
    r: "1.4",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "15",
    cy: "6",
    r: "1.4",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "9",
    cy: "12",
    r: "1.4",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "15",
    cy: "12",
    r: "1.4",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "9",
    cy: "18",
    r: "1.4",
    fill: "currentColor"
  }), React.createElement("circle", {
    cx: "15",
    cy: "18",
    r: "1.4",
    fill: "currentColor"
  }))
};
var INITIAL_PARTNERS = [{
  id: "P-001",
  name: "한양식자재",
  ceo: "이한양",
  phone: "02-555-1241",
  addr: "서울 강남구 역삼동 123",
  mgr: "박지영",
  kind: "납품처",
  payment: "외상",
  biz: "123-45-67890",
  mobile: "010-2211-5510",
  fax: "02-555-1249",
  email: "hanyang@ex.kr",
  industry: "도소매",
  category: "식자재",
  note: "정기 납품",
  grp1: "A그룹",
  grp2: "수도권"
}, {
  id: "P-002",
  name: "송파유통",
  ceo: "김송파",
  phone: "02-411-3320",
  addr: "서울 송파구 잠실동 88-2",
  mgr: "최영민",
  kind: "납품처",
  payment: "월말정산",
  biz: "214-81-12345",
  mobile: "010-3388-4120",
  fax: "02-411-3329",
  email: "songpa@ex.kr",
  industry: "도소매",
  category: "청과",
  note: "월말 마감",
  grp1: "A그룹",
  grp2: "수도권"
}, {
  id: "P-003",
  name: "동대문푸드",
  ceo: "정대문",
  phone: "02-967-2002",
  addr: "서울 동대문구 답십리동 412",
  mgr: "이수진",
  kind: "납품처",
  payment: "외상",
  biz: "305-22-54321",
  mobile: "010-5512-7788",
  fax: "02-967-2009",
  email: "ddmfood@ex.kr",
  industry: "유통",
  category: "수산·냉동",
  note: "",
  grp1: "B그룹",
  grp2: "수도권"
}, {
  id: "P-004",
  name: "마포정육점",
  ceo: "강마포",
  phone: "02-322-7700",
  addr: "서울 마포구 합정동 14",
  mgr: "강마포",
  kind: "매입처",
  payment: "현금",
  biz: "118-09-77654",
  mobile: "010-4477-1220",
  fax: "02-322-7709",
  email: "mapo@ex.kr",
  industry: "소매",
  category: "정육",
  note: "현금 결제",
  grp1: "B그룹",
  grp2: "서울"
}, {
  id: "P-005",
  name: "성수냉동",
  ceo: "오성수",
  phone: "02-488-1820",
  addr: "서울 성동구 성수동 200-1",
  mgr: "문호철",
  kind: "매입처",
  payment: "현금",
  biz: "206-12-88990",
  mobile: "010-9080-3311",
  fax: "02-488-1829",
  email: "sscold@ex.kr",
  industry: "제조",
  category: "냉동식품",
  note: "",
  grp1: "C그룹",
  grp2: "서울"
}, {
  id: "P-006",
  name: "종로식자재마트",
  ceo: "한종로",
  phone: "02-733-5050",
  addr: "서울 종로구 종로3가 64",
  mgr: "한종로",
  kind: "둘다",
  payment: "월말정산",
  biz: "101-08-11122",
  mobile: "010-2255-6070",
  fax: "02-733-5059",
  email: "jongro@ex.kr",
  industry: "도소매",
  category: "종합식자재",
  note: "대량 거래",
  grp1: "A그룹",
  grp2: "수도권"
}, {
  id: "P-007",
  name: "강서물산",
  ceo: "문강서",
  phone: "02-655-4100",
  addr: "서울 강서구 화곡동 33",
  mgr: "문강서",
  kind: "납품처",
  payment: "외상",
  biz: "509-31-66700",
  mobile: "010-7788-2140",
  fax: "02-655-4109",
  email: "gangseo@ex.kr",
  industry: "유통",
  category: "곡물",
  note: "",
  grp1: "C그룹",
  grp2: "수도권"
}, {
  id: "P-008",
  name: "광진수산",
  ceo: "권광진",
  phone: "02-454-9912",
  addr: "서울 광진구 자양동 78",
  mgr: "권광진",
  kind: "매입처",
  payment: "현금",
  biz: "217-19-44488",
  mobile: "010-6611-9930",
  fax: "02-454-9919",
  email: "gwangjin@ex.kr",
  industry: "도소매",
  category: "수산",
  note: "",
  grp1: "B그룹",
  grp2: "서울"
}];
(function seedPartnerGroups() {
  var G1 = {
    "A그룹": "A-001",
    "B그룹": "A-002",
    "C그룹": "A-003"
  };
  var G2 = {
    "수도권": "R-01",
    "지방": "R-02",
    "해외": "R-03",
    "온라인": "R-04",
    "직영마트": "R-05"
  };
  var norm = function norm(v, map, pre, i) {
    if (!v) return "";
    if (/·/.test(v)) return v;
    var code = map[v] || pre + String(i + 1).padStart(2, "0");
    return code + " · " + v;
  };
  INITIAL_PARTNERS.forEach(function (p, i) {
    p.grp1 = norm(p.grp1, G1, "A-0", i);
    p.grp2 = norm(p.grp2, G2, "R-", i);
  });
})();
INITIAL_PARTNERS.length = 0;
var KIND_OPTIONS = ["납품처", "매입처", "둘다"];
var PARTNER_TABS = ["거래처", "계좌", "사원", "활동"];
var PARTNER_IMPORT_BASE = [{
  key: "code",
  label: "거래처코드",
  required: true,
  aliases: ["코드", "거래처 코드", "업체코드", "고객코드", "거래처번호"],
  example: ""
}, {
  key: "name",
  label: "거래처명",
  required: true,
  aliases: ["상호", "상호명", "업체명", "거래처", "회사명", "고객명", "거래처(상호)"],
  example: "한양식자재"
}, {
  key: "mobile",
  label: "휴대전화",
  type: "phone",
  aliases: ["휴대폰", "핸드폰", "모바일", "HP", "휴대폰번호", "핸드폰번호"],
  example: "01012345678"
}, {
  key: "phone",
  label: "전화",
  type: "phone",
  aliases: ["전화번호", "연락처", "TEL", "대표전화", "회사전화"],
  example: "02-1234-5678"
}, {
  key: "fax",
  label: "팩스",
  type: "phone",
  aliases: ["FAX", "팩스번호"]
}, {
  key: "email",
  label: "이메일",
  type: "email",
  aliases: ["메일", "E-mail", "email", "전자우편", "이메일주소"]
}, {
  key: "ceo",
  label: "대표",
  aliases: ["대표자", "대표자명", "대표이사", "성명"],
  example: "이한양"
}, {
  key: "biz",
  label: "사업자",
  type: "biz",
  aliases: ["사업자번호", "사업자등록번호", "등록번호", "사업자No"],
  example: "1234567890"
}, {
  key: "addr",
  label: "주소",
  aliases: ["주소1", "사업장주소", "사업장 주소", "소재지"]
}, {
  key: "industry",
  label: "업태"
}, {
  key: "category",
  label: "종목"
}, {
  key: "note",
  label: "메모",
  aliases: ["비고", "적요", "특이사항"]
}, {
  key: "grp1",
  label: "그룹1",
  aliases: ["거래처그룹1", "거래처그룹"]
}, {
  key: "grp2",
  label: "그룹2",
  aliases: ["거래처그룹2"]
}, {
  key: "kind",
  label: "거래처 구분",
  type: "select",
  options: KIND_OPTIONS,
  aliases: ["구분", "거래처구분", "거래구분"],
  synonyms: {
    "매출처": "납품처",
    "판매처": "납품처",
    "고객": "납품처",
    "구매처": "매입처",
    "공급처": "매입처",
    "매입": "매입처",
    "매출": "납품처",
    "공통": "둘다",
    "매입매출": "둘다"
  }
}, {
  key: "payment",
  label: "결제조건",
  type: "select",
  options: ["현금", "외상", "월말정산", "선결제"],
  aliases: ["결제", "결제방법", "결제방식"]
}];
var BASE_FIELDS = [{
  key: "code",
  label: "거래처코드",
  required: true,
  mono: true
}, {
  key: "name",
  label: "거래처명",
  required: true
}, {
  key: "mobile",
  label: "휴대전화",
  mono: true,
  inputMode: "tel",
  format: formatPhone
}, {
  key: "phone",
  label: "전화",
  mono: true,
  inputMode: "tel",
  format: formatPhone
}, {
  key: "fax",
  label: "팩스",
  mono: true,
  format: formatPhone
}, {
  key: "email",
  label: "이메일",
  mono: true,
  type: "email"
}, {
  key: "ceo",
  label: "대표"
}, {
  key: "biz",
  label: "사업자",
  mono: true,
  inputMode: "numeric",
  format: formatBiz
}, {
  key: "addr",
  label: "주소"
}, {
  key: "industry",
  label: "업태"
}, {
  key: "category",
  label: "종목"
}, {
  key: "note",
  label: "메모"
}, {
  key: "grp1",
  label: "그룹1"
}, {
  key: "grp2",
  label: "그룹2"
}];
function activeEntrySlots() {
  var m = {};
  try {
    m = JSON.parse(localStorage.getItem(PM.ns + ".fldMeta.v1")) || {};
  } catch (e) {}
  return EXTRA_SLOTS.map(function (s) {
    return {
      key: s.label,
      label: (m[s.key] || {}).label || s.label,
      type: s.type === "num" ? "money" : s.type === "lookup" ? "lookup" : s.type === "date" ? "date" : "text"
    };
  });
}
var SRC_COLUMNS = [].concat(_toConsumableArray(ALL_COLUMNS), [{
  key: "zip",
  label: "우편번호"
}, {
  key: "addrDetail",
  label: "상세주소"
}]);
var LIST_SRC_GROUPS = function () {
  var slots = [].concat(_toConsumableArray(Array.from({
    length: 10
  }, function (_, i) {
    return "문자형" + (i + 1);
  })), _toConsumableArray(Array.from({
    length: 10
  }, function (_, i) {
    return "숫자형" + (i + 1);
  })), _toConsumableArray(Array.from({
    length: 10
  }, function (_, i) {
    return "그룹형" + (i + 1);
  })), _toConsumableArray(Array.from({
    length: 10
  }, function (_, i) {
    return "일자형" + (i + 1);
  })));
  return {
    "조회 기술키": ["순번", "인쇄"],
    "입력 기술키": ["거래처코드", "거래처명", "휴대전화", "전화", "팩스", "이메일", "대표", "사업자", "우편번호", "주소", "상세주소", "업태", "종목", "메모", "그룹1", "그룹2"],
    "입력 추가키": slots,
    "조회 추가키": slots
  };
}();
var EXTRA_SLOTS = [].concat(_toConsumableArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
  return {
    key: "xt" + n,
    label: "문자형" + n,
    type: "text"
  };
})), _toConsumableArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
  return {
    key: "xn" + n,
    label: "숫자형" + n,
    type: "num"
  };
})), _toConsumableArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
  return {
    key: "xs" + n,
    label: "그룹형" + n,
    type: "lookup"
  };
})), _toConsumableArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
  return {
    key: "xd" + n,
    label: "일자형" + n,
    type: "date"
  };
})));
var PM_ORIG = {
  ALL_COLUMNS: ALL_COLUMNS,
  DEFAULT_VISIBLE_COLS: DEFAULT_VISIBLE_COLS,
  INITIAL_PARTNERS: INITIAL_PARTNERS,
  PARTNER_IMPORT_BASE: PARTNER_IMPORT_BASE,
  BASE_FIELDS: BASE_FIELDS,
  SRC_COLUMNS: SRC_COLUMNS,
  LIST_SRC_GROUPS: LIST_SRC_GROUPS
};
var PMODES = {
  거래처: {
    mode: "거래처",
    ns: "nonamed.partner",
    lns: "nonamed.partners",
    noun: "거래처",
    obj: "거래처를",
    sbj: "거래처가",
    codeLabel: "거래처코드",
    nameLabel: "거래처명",
    add: []
  },
  계좌: {
    mode: "계좌",
    ns: "nonamed.account",
    lns: "nonamed.accounts",
    noun: "계좌",
    obj: "계좌를",
    sbj: "계좌가",
    codeLabel: "계좌코드",
    nameLabel: "계좌명",
    add: [{
      key: "acctType",
      label: "계정",
      width: "110px",
      kind: "text",
      required: true,
      dflt: "보통예금"
    }]
  },
  사원: {
    mode: "사원",
    ns: "nonamed.employee",
    lns: "nonamed.employees",
    noun: "사원",
    obj: "사원을",
    sbj: "사원이",
    codeLabel: "사원코드",
    nameLabel: "사원명",
    add: [{
      key: "dept",
      label: "부서",
      width: "110px",
      kind: "text"
    }]
  }
};
var PM = PMODES.거래처;
function applyPMode(mode) {
  var m = PMODES[mode] || PMODES.거래처;
  if (PM === m && m.mode !== "거래처") return;
  PM = m;
  var O = PM_ORIG;
  if (m.mode === "거래처") {
    ALL_COLUMNS = O.ALL_COLUMNS;
    DEFAULT_VISIBLE_COLS = O.DEFAULT_VISIBLE_COLS;
    INITIAL_PARTNERS = O.INITIAL_PARTNERS;
    PARTNER_IMPORT_BASE = O.PARTNER_IMPORT_BASE;
    BASE_FIELDS = O.BASE_FIELDS;
    SRC_COLUMNS = O.SRC_COLUMNS;
    LIST_SRC_GROUPS = O.LIST_SRC_GROUPS;
    return;
  }
  var relabel = function relabel(x) {
    return x.key === "code" ? _objectSpread(_objectSpread({}, x), {}, {
      label: m.codeLabel
    }) : x.key === "name" ? _objectSpread(_objectSpread({}, x), {}, {
      label: m.nameLabel
    }) : x;
  };
  var ins = function ins(arr, extra) {
    var out = [];
    arr.forEach(function (x) {
      out.push(x);
      if (x.key === "name") extra.forEach(function (e) {
        return out.push(e);
      });
    });
    return out;
  };
  var KEEP = ["code", "name"];
  ALL_COLUMNS = ins(O.ALL_COLUMNS.filter(function (x) {
    return KEEP.includes(x.key);
  }).map(relabel), m.add);
  DEFAULT_VISIBLE_COLS = ["code", "name"].concat(_toConsumableArray(m.add.map(function (x) {
    return x.key;
  })));
  INITIAL_PARTNERS = [];
  PARTNER_IMPORT_BASE = ins(O.PARTNER_IMPORT_BASE.filter(function (x) {
    return KEEP.includes(x.key);
  }).map(function (x) {
    return x.key === "code" ? _objectSpread(_objectSpread({}, x), {}, {
      label: m.codeLabel,
      aliases: ["코드", m.codeLabel]
    }) : x.key === "name" ? _objectSpread(_objectSpread({}, x), {}, {
      label: m.nameLabel,
      aliases: [m.nameLabel, "이름", "명칭"],
      example: ""
    }) : x;
  }), m.add.map(function (e) {
    return {
      key: e.key,
      label: e.label,
      required: !!e.required,
      aliases: []
    };
  }));
  BASE_FIELDS = ins(O.BASE_FIELDS.filter(function (x) {
    return KEEP.includes(x.key);
  }).map(relabel), m.add.map(function (e) {
    return {
      key: e.key,
      label: e.label,
      mono: !!e.mono,
      required: !!e.required,
      dflt: e.dflt
    };
  }));
  SRC_COLUMNS = _toConsumableArray(ALL_COLUMNS);
  LIST_SRC_GROUPS = _objectSpread(_objectSpread({}, O.LIST_SRC_GROUPS), {}, {
    "입력 기술키": BASE_FIELDS.map(function (x) {
      return x.label;
    })
  });
}
var PAYMENT_OPTIONS = ["현금", "외상", "월말정산", "선결제"];
var AFTER_SAVE_OPTIONS = ["목록으로", "계속 등록"];
function useColumnSettings() {
  var initial = useMemo(function () {
    try {
      var raw = localStorage.getItem(PM.lns + ".columns.v1");
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          var validKeys = new Set(ALL_COLUMNS.map(function (c) {
            return c.key;
          }));
          var seen = new Set();
          var cleaned = parsed.filter(function (s) {
            if (!s || !validKeys.has(s.key) || seen.has(s.key)) return false;
            seen.add(s.key);
            return true;
          });
          var _iterator = _createForOfIteratorHelper(ALL_COLUMNS),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var c = _step.value;
              if (!seen.has(c.key)) cleaned.push({
                key: c.key,
                visible: false
              });
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          return cleaned;
        }
      }
    } catch (err) {}
    return ALL_COLUMNS.map(function (c) {
      return {
        key: c.key,
        visible: DEFAULT_VISIBLE_COLS.includes(c.key)
      };
    });
  }, []);
  var _useState = useState(initial),
    _useState2 = _slicedToArray(_useState, 2),
    settings = _useState2[0],
    setSettings = _useState2[1];
  useEffect(function () {
    try {
      localStorage.setItem(PM.lns + ".columns.v1", JSON.stringify(settings));
    } catch (err) {}
  }, [settings]);
  var reset = function reset() {
    setSettings(ALL_COLUMNS.map(function (c) {
      return {
        key: c.key,
        visible: DEFAULT_VISIBLE_COLS.includes(c.key)
      };
    }));
  };
  var toggle = function toggle(key) {
    setSettings(function (prev) {
      return prev.map(function (s) {
        return s.key === key ? _objectSpread(_objectSpread({}, s), {}, {
          visible: !s.visible
        }) : s;
      });
    });
  };
  var move = function move(key, dir) {
    setSettings(function (prev) {
      var idx = prev.findIndex(function (s) {
        return s.key === key;
      });
      if (idx < 0) return prev;
      var next = _toConsumableArray(prev);
      var to = idx + dir;
      if (to < 0 || to >= next.length) return prev;
      var _ref = [next[to], next[idx]];
      next[idx] = _ref[0];
      next[to] = _ref[1];
      return next;
    });
  };
  var visibleColumns = useMemo(function () {
    var defMap = new Map(ALL_COLUMNS.map(function (c) {
      return [c.key, c];
    }));
    return settings.filter(function (s) {
      var _defMap$get;
      return s.visible || ((_defMap$get = defMap.get(s.key)) === null || _defMap$get === void 0 ? void 0 : _defMap$get.locked);
    }).map(function (s) {
      return defMap.get(s.key);
    }).filter(Boolean);
  }, [settings]);
  return {
    settings: settings,
    visibleColumns: visibleColumns,
    toggle: toggle,
    move: move,
    reset: reset
  };
}
function ColumnSettingsModal(_ref2) {
  var open = _ref2.open,
    settings = _ref2.settings,
    toggle = _ref2.toggle,
    move = _ref2.move,
    reset = _ref2.reset,
    onClose = _ref2.onClose;
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [open, onClose]);
  useEffect(function () {
    if (!open) return;
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      document.body.style.overflow = prev;
    };
  }, [open]);
  if (!open) return null;
  var defMap = new Map(ALL_COLUMNS.map(function (c) {
    return [c.key, c];
  }));
  var lockedCount = ALL_COLUMNS.filter(function (c) {
    return c.locked;
  }).length;
  var visibleCount = settings.filter(function (s) {
    var _defMap$get2;
    return s.visible && !((_defMap$get2 = defMap.get(s.key)) !== null && _defMap$get2 !== void 0 && _defMap$get2.locked);
  }).length + lockedCount;
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "col-modal-title"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-sm"
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    id: "col-modal-title",
    className: "modal-title"
  }, "\uD654\uBA74 \uC124\uC815")), React.createElement("div", {
    className: "modal-head-actions"
  }, React.createElement("button", {
    type: "button",
    className: "modal-close",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }, I.close))), React.createElement("div", {
    className: "col-list"
  }, settings.map(function (s, idx) {
    var def = defMap.get(s.key);
    if (!def) return null;
    var isLocked = !!def.locked;
    var isOn = s.visible || isLocked;
    return React.createElement("div", {
      key: s.key,
      className: "col-row ".concat(isOn ? "is-on" : "", " ").concat(isLocked ? "is-locked" : "")
    }, React.createElement("span", {
      className: "col-handle",
      "aria-hidden": "true"
    }, I.drag), React.createElement("span", {
      className: "col-name"
    }, def.label, isLocked ? React.createElement("span", {
      className: "col-lock"
    }, "\uACE0\uC815") : null), React.createElement("div", {
      className: "col-order"
    }, React.createElement("button", {
      type: "button",
      className: "iconbtn iconbtn-sm",
      "aria-label": "\uC704\uB85C",
      disabled: idx === 0,
      onClick: function onClick() {
        return move(s.key, -1);
      }
    }, I.up), React.createElement("button", {
      type: "button",
      className: "iconbtn iconbtn-sm",
      "aria-label": "\uC544\uB798\uB85C",
      disabled: idx === settings.length - 1,
      onClick: function onClick() {
        return move(s.key, 1);
      }
    }, I.down)), React.createElement("button", {
      type: "button",
      className: "switch ".concat(isOn ? "is-on" : ""),
      role: "switch",
      "aria-checked": isOn,
      disabled: isLocked,
      onClick: function onClick() {
        return toggle(s.key);
      }
    }, React.createElement("span", {
      className: "switch-knob"
    })));
  })), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }, React.createElement("span", {
    className: "ff-k"
  }, "\uD45C\uC2DC \uC911"), React.createElement("span", {
    className: "ff-v"
  }, visibleCount, "\uAC1C \uCEEC\uB7FC")), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: reset
  }, I.reset, " \uAE30\uBCF8\uAC12\uC73C\uB85C"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: onClose
  }, "\uB2EB\uAE30")))));
}
function TopBar() {
  return React.createElement(CommonTopBar, {
    crumb: "\uAC70\uB798\uCC98"
  });
}
function Label(_ref3) {
  var required = _ref3.required,
    children = _ref3.children,
    hint = _ref3.hint;
  return React.createElement("span", {
    className: "fld-label"
  }, children, required ? React.createElement("span", {
    className: "req"
  }, "*") : null, hint ? React.createElement("span", {
    className: "fld-hint"
  }, hint) : null);
}
function TextField(_ref4) {
  var label = _ref4.label,
    value = _ref4.value,
    _onChange = _ref4.onChange,
    placeholder = _ref4.placeholder,
    required = _ref4.required,
    hint = _ref4.hint,
    monospace = _ref4.monospace,
    rest = _objectWithoutProperties(_ref4, _excluded);
  return React.createElement("label", {
    className: "fld"
  }, React.createElement(Label, {
    required: required,
    hint: hint
  }, label), React.createElement("input", _objectSpread({
    type: "text",
    className: "fld-input ".concat(monospace ? "is-mono" : ""),
    value: value || "",
    onChange: function onChange(e) {
      return _onChange(e.target.value);
    },
    placeholder: placeholder
  }, rest)));
}
function SegmentField(_ref5) {
  var label = _ref5.label,
    value = _ref5.value,
    onChange = _ref5.onChange,
    options = _ref5.options,
    required = _ref5.required;
  return React.createElement("div", {
    className: "fld"
  }, React.createElement(Label, {
    required: required
  }, label), React.createElement("div", {
    className: "seg"
  }, options.map(function (o) {
    return React.createElement("button", {
      key: o,
      type: "button",
      className: "seg-item ".concat(value === o ? "is-on" : ""),
      onClick: function onClick() {
        return onChange(o);
      }
    }, o);
  })));
}
function ZipFindModal(_ref6) {
  var onPick = _ref6.onPick,
    onClose = _ref6.onClose;
  var DATA = [["06236", "서울특별시 강남구 테헤란로 152"], ["04524", "서울특별시 중구 세종대로 110"], ["07327", "서울특별시 영등포구 여의대로 108"], ["13529", "경기도 성남시 분당구 판교역로 235"], ["16489", "경기도 수원시 팔달구 인계로 178"], ["21554", "인천광역시 남동구 예술로 152"], ["61947", "광주광역시 서구 내방로 111"], ["54968", "전라북도 전주시 완산구 효자로 225"], ["48058", "부산광역시 해운대구 센텀중앙로 97"], ["41911", "대구광역시 중구 공평로 88"], ["35242", "대전광역시 서구 둔산로 100"], ["44706", "울산광역시 남구 중앙로 201"], ["63122", "제주특별자치도 제주시 문연로 6"], ["24328", "강원특별자치도 춘천시 중앙로 1"], ["28644", "충청북도 청주시 상당구 상당로 82"]];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    q = _useState4[0],
    setQ = _useState4[1];
  var list = q.trim() ? DATA.filter(function (_ref7) {
    var _ref8 = _slicedToArray(_ref7, 2),
      z = _ref8[0],
      a = _ref8[1];
    return z.includes(q.trim()) || a.includes(q.trim());
  }) : DATA;
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [onClose]);
  return React.createElement("div", {
    className: "modal-root",
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) onClose();
    }
  }, React.createElement("div", {
    className: "modal",
    style: {
      width: 520,
      maxWidth: "94vw"
    },
    onMouseDown: function onMouseDown(e) {
      return e.stopPropagation();
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uC6B0\uD3B8\uBC88\uD638 \uCC3E\uAE30")), React.createElement("div", {
    className: "modal-head-actions"
  }, React.createElement("button", {
    type: "button",
    className: "iconbtn",
    title: "\uB2EB\uAE30",
    onClick: onClose
  }, I.x))), React.createElement("div", {
    className: "modal-body"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAC80\uC0C9"), React.createElement("input", {
    className: "fld-input",
    autoFocus: true,
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    placeholder: "\uC8FC\uC18C \uAC80\uC0C9"
  })), React.createElement("div", {
    className: "lk-list",
    style: {
      marginTop: 12,
      maxHeight: 320,
      overflow: "auto",
      border: "1px solid var(--line)",
      borderRadius: 10
    }
  }, list.length ? list.map(function (_ref9) {
    var _ref0 = _slicedToArray(_ref9, 2),
      z = _ref0[0],
      a = _ref0[1];
    return React.createElement("button", {
      key: z,
      type: "button",
      className: "lk-row",
      style: {
        display: "grid",
        gridTemplateColumns: "78px 1fr",
        gap: 10,
        width: "100%",
        textAlign: "left",
        padding: "10px 12px",
        border: 0,
        borderBottom: "1px solid var(--line)",
        background: "transparent",
        cursor: "pointer",
        font: "inherit"
      },
      onClick: function onClick() {
        return onPick(z, a);
      }
    }, React.createElement("span", {
      className: "is-mono",
      style: {
        color: "var(--accent)",
        fontWeight: 700
      }
    }, z), React.createElement("span", null, a));
  }) : React.createElement("div", {
    style: {
      padding: "16px 12px",
      color: "var(--ink-3)",
      fontSize: 13
    }
  }, "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4"))), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onClose
  }, "\uB2EB\uAE30")))));
}
function PartnerModal(_ref1) {
  var open = _ref1.open,
    initial = _ref1.initial,
    existingCodes = _ref1.existingCodes,
    formLayout = _ref1.formLayout,
    afterSave = _ref1.afterSave,
    setAfterSave = _ref1.setAfterSave,
    showHelper = _ref1.showHelper,
    onSave = _ref1.onSave,
    onDelete = _ref1.onDelete,
    onClose = _ref1.onClose,
    setToast = _ref1.setToast;
  var blank = {
    code: "",
    name: "",
    ceo: "",
    biz: "",
    industry: "",
    category: "",
    phone: "",
    mobile: "",
    fax: "",
    email: "",
    zip: "",
    addr: "",
    addrDetail: "",
    kind: PM.mode === "거래처" ? "납품처" : "",
    payment: PM.mode === "거래처" ? "외상" : "",
    mgrName: "",
    mgrRole: "",
    note: "",
    grp1: "",
    grp2: ""
  };
  BASE_FIELDS.forEach(function (f) {
    if (f.dflt) blank[f.key] = f.dflt;
  });
  var _useState5 = useState(blank),
    _useState6 = _slicedToArray(_useState5, 2),
    form = _useState6[0],
    setForm = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    pcfg = _useState8[0],
    setPcfg = _useState8[1];
  var _useState9 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem(PM.ns + ".entryViews.v1"));
        return Array.isArray(v) ? v : [];
      } catch (e) {
        return [];
      }
    }),
    _useState0 = _slicedToArray(_useState9, 2),
    pViews = _useState0[0],
    setPViews = _useState0[1];
  var _useState1 = useState(function () {
      try {
        return localStorage.getItem(PM.ns + ".entryView") || null;
      } catch (e) {
        return null;
      }
    }),
    _useState10 = _slicedToArray(_useState1, 2),
    pActive = _useState10[0],
    setPActive = _useState10[1];
  useEffect(function () {
    try {
      localStorage.setItem(PM.ns + ".entryViews.v1", JSON.stringify(pViews));
      if (pActive) localStorage.setItem(PM.ns + ".entryView", pActive);
    } catch (e) {}
  }, [pViews, pActive]);
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    pViewPick = _useState12[0],
    setPViewPick = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    pSaveOpen = _useState14[0],
    setPSaveOpen = _useState14[1];
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    pOwCode = _useState16[0],
    setPOwCode = _useState16[1];
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    pRenameCode = _useState18[0],
    setPRenameCode = _useState18[1];
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    pDelCode = _useState20[0],
    setPDelCode = _useState20[1];
  var _useState21 = useState(false),
    _useState22 = _slicedToArray(_useState21, 2),
    pDonePrompt = _useState22[0],
    setPDonePrompt = _useState22[1];
  var wf = useWinFrame(PM.ns + ".entry", 860, open);
  var psnap = useRef(null);
  var appliedOnce = useRef(false);
  var applyPView = function applyPView(code) {
    var v = pViews.find(function (x) {
      return x.code === code;
    });
    if (!v) return;
    var c = v.config || {};
    setFldOrder(c.fldOrder || null);
    setFldSpan(c.fldSpan || {});
    setFldMeta(c.fldMeta || {});
    setPActive(code);
  };
  useEffect(function () {
    if (!open) {
      appliedOnce.current = false;
      return;
    }
    if (appliedOnce.current) return;
    appliedOnce.current = true;
    if (pActive && pViews.some(function (v) {
      return v.code === pActive;
    })) applyPView(pActive);
  }, [open, pActive, pViews]);
  var _useState23 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem(PM.ns + ".fldOrder.v1"));
        return Array.isArray(v) ? v : null;
      } catch (e) {
        return null;
      }
    }),
    _useState24 = _slicedToArray(_useState23, 2),
    fldOrder = _useState24[0],
    setFldOrder = _useState24[1];
  useEffect(function () {
    try {
      localStorage.setItem(PM.ns + ".fldOrder.v1", JSON.stringify(fldOrder));
    } catch (e) {}
  }, [fldOrder]);
  var _useState25 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem(PM.ns + ".fldMeta.v1"));
        return v && _typeof(v) === "object" ? _objectSpread(_objectSpread(_objectSpread({}, CODE_FLD_DEFAULT), v), {}, {
          code: _objectSpread(_objectSpread({}, CODE_FLD_DEFAULT.code), v.code || {})
        }) : _objectSpread({}, CODE_FLD_DEFAULT);
      } catch (e) {
        return _objectSpread({}, CODE_FLD_DEFAULT);
      }
    }),
    _useState26 = _slicedToArray(_useState25, 2),
    fldMeta = _useState26[0],
    setFldMeta = _useState26[1];
  useEffect(function () {
    try {
      localStorage.setItem(PM.ns + ".fldMeta.v1", JSON.stringify(fldMeta));
    } catch (e) {}
  }, [fldMeta]);
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    fldCfgFor = _useState28[0],
    setFldCfgFor = _useState28[1];
  var _useState29 = useState(null),
    _useState30 = _slicedToArray(_useState29, 2),
    lookupFor = _useState30[0],
    setLookupFor = _useState30[1];
  var _useState31 = useState(null),
    _useState32 = _slicedToArray(_useState31, 2),
    lkSug = _useState32[0],
    setLkSug = _useState32[1];
  var _useState33 = useState(null),
    _useState34 = _slicedToArray(_useState33, 2),
    newEntry = _useState34[0],
    setNewEntry = _useState34[1];
  useEffect(function () {
    window.__ccExtLookup = !!lookupFor;
    if (!lookupFor) return;
    var h = function h(e) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        e.preventDefault();
        if (newEntry) {
          setNewEntry(null);
          return;
        }
        setLookupFor(null);
      }
    };
    window.addEventListener("keydown", h, true);
    return function () {
      window.removeEventListener("keydown", h, true);
      window.__ccExtLookup = false;
    };
  }, [lookupFor, newEntry]);
  var _useState35 = useState(false),
    _useState36 = _slicedToArray(_useState35, 2),
    editMode = _useState36[0],
    setEditMode = _useState36[1];
  var LK_BUILTIN = {
    "거래처": INITIAL_PARTNERS.map(function (p) {
      return "".concat(p.id, " \xB7 ").concat(p.name);
    }),
    "품목": ["I-001 · 유기농 대파", "I-002 · 국내산 양파 15kg", "I-003 · 감자 20kg", "I-004 · 당근 10kg", "I-005 · 애호박 박스"],
    "재고": ["창고A", "창고B", "냉장1", "냉동1"]
  };
  var lkAll = function lkAll(k) {
    var cat = (fldMeta[k] || {}).srcCat || labelOf(k, (EXTRA_SLOTS.find(function (x) {
      return x.key === k;
    }) || {}).label || (k === "grp1" ? "그룹1" : k === "grp2" ? "그룹2" : ""));
    var lists = {};
    try {
      lists = JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}");
    } catch (e) {}
    try {
      var pl = partnerLookupOptions(),
        il = itemLookupOptions();
      if (pl.length) lists["거래처"] = pl;
      if (il.length) {
        lists["품목"] = il;
        lists["재고"] = il;
      }
    } catch (e) {}
    return lists[cat] || LK_BUILTIN[cat] || [];
  };
  var sugPos = function sugPos(r, n) {
    if (!r) return {};
    var h = Math.min(n * 34 + 8, 220);
    var below = window.innerHeight - r.bottom;
    var up = below < h + 12;
    return {
      position: "fixed",
      left: r.left,
      width: r.width,
      top: up ? undefined : r.bottom + 4,
      bottom: up ? window.innerHeight - r.top + 4 : undefined,
      maxHeight: h
    };
  };
  var lkOptions = function lkOptions(k) {
    var q = (form[k] || "").trim().toLowerCase();
    if (!q) return [];
    return lkAll(k).filter(function (o) {
      return o.toLowerCase().includes(q) && o.toLowerCase() !== q;
    });
  };
  var labelOf = function labelOf(k, fallback) {
    return fldMeta[k] && fldMeta[k].label || fallback;
  };
  var dfltOf = function dfltOf(k) {
    return fldMeta[k] && fldMeta[k].dflt || "";
  };
  var _useState37 = useState(null),
    _useState38 = _slicedToArray(_useState37, 2),
    fldMenu = _useState38[0],
    setFldMenu = _useState38[1];
  var _useState39 = useState(false),
    _useState40 = _slicedToArray(_useState39, 2),
    addSlotOpen = _useState40[0],
    setAddSlotOpen = _useState40[1];
  var cellCfg = function cellCfg(k, label) {
    return pcfg ? {
      onClick: function onClick(e) {
        e.stopPropagation();
        setFldMenu(function (m) {
          return m && m.key === k ? null : {
            key: k,
            label: label
          };
        });
      }
    } : {};
  };
  var CfgBtn = function CfgBtn(_ref10) {
    var k = _ref10.k,
      label = _ref10.label;
    return pcfg ? React.createElement("span", {
      className: "fld-menu-wrap"
    }, fldMenu && fldMenu.key === k ? React.createElement("div", {
      className: "fld-menu",
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      },
      onClick: function onClick(e) {
        return e.stopPropagation();
      }
    }, React.createElement("div", {
      className: "fld-menu-h"
    }, React.createElement("span", {
      className: "fld-menu-dot"
    }), label), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        setFldMenu(null);
        setFldCfgFor(function () {
          var sl = EXTRA_SLOTS.find(function (s) {
            return s.key === k;
          });
          var m = fldMeta[k] || {};
          return {
            key: k,
            label: label,
            dflt: dfltOf(k),
            type: sl ? sl.type === "num" ? "money" : sl.type === "lookup" ? "lookup" : sl.type === "date" ? "date" : "text" : k === "grp1" || k === "grp2" ? "lookup" : "dflt",
            slot: sl ? sl.label : null,
            srcCat: m.srcCat,
            source: m.source,
            fmt: m.fmt,
            maxLen: m.maxLen,
            autoPat: m.autoPat
          };
        }());
      }
    }, "\uC124\uC815"), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        setFldMenu(null);
        setAddSlotOpen(true);
      }
    }, "\uD56D\uBAA9 \uCD94\uAC00"), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        setFldMenu(null);
        cycleSpan(k);
      }
    }, "\uB108\uBE44 ", spanOf(k) >= 12 ? "반칸으로" : "전체로"), k === "code" || k === "name" ? null : React.createElement("button", {
      type: "button",
      className: "is-danger",
      onClick: function onClick() {
        setFldMenu(null);
        setFldMeta(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, _objectSpread(_objectSpread({}, p[k] || {}), {}, {
            hide: true,
            on: false
          })));
        });
      }
    }, "\uC0AD\uC81C")) : null) : null;
  };
  var _useState41 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem(PM.ns + ".fldSpan.v1"));
        return v && _typeof(v) === "object" ? v : {};
      } catch (e) {
        return {};
      }
    }),
    _useState42 = _slicedToArray(_useState41, 2),
    fldSpan = _useState42[0],
    setFldSpan = _useState42[1];
  useEffect(function () {
    try {
      localStorage.setItem(PM.ns + ".fldSpan.v1", JSON.stringify(fldSpan));
    } catch (e) {}
  }, [fldSpan]);
  var spanOf = function spanOf(k) {
    var v = fldSpan[k];
    if (v === 1) return 6;
    if (v === 2) return 12;
    return v || (k === "addr" ? 12 : 6);
  };
  var cycleSpan = function cycleSpan(k) {
    return setFldSpan(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, spanOf(k) >= 12 ? 6 : 12));
    });
  };
  var spanStyle = function spanStyle(k) {
    return {
      gridColumn: "span ".concat(spanOf(k))
    };
  };
  var gridRef = useRef(null);
  useEffect(function () {
    if (!open || pcfg) return;
    var t = setTimeout(function () {
      var g = gridRef.current;
      if (!g) return;
      var el = g.querySelector('input:not([disabled])');
      if (el) {
        el.focus();
        el.select && el.select();
      }
    }, 60);
    return function () {
      return clearTimeout(t);
    };
  }, [open, pcfg]);
  var _useState43 = useState(false),
    _useState44 = _slicedToArray(_useState43, 2),
    zipOpen = _useState44[0],
    setZipOpen = _useState44[1];
  var _useState45 = useState(false),
    _useState46 = _slicedToArray(_useState45, 2),
    resetAsk = _useState46[0],
    setResetAsk = _useState46[1];
  var doResetForm = function doResetForm() {
    var base = {
      code: {
        fmt: "auto",
        autoPat: "00001",
        maxLen: 5
      }
    };
    setFldMeta(base);
    setFldOrder(null);
    setFldSpan({});
    setFldMenu(null);
    try {
      localStorage.setItem(PM.ns + ".fldMeta.v1", JSON.stringify(base));
      localStorage.removeItem(PM.ns + ".fldOrder.v1");
      localStorage.removeItem(PM.ns + ".fldSpan.v1");
    } catch (e) {}
    wf.resetWin();
    setForm(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        code: nextAutoCode("00001", (existingCodes || []).map(function (c) {
          return String(c);
        }), 5)
      });
    });
    setResetAsk(false);
  };
  var startColResize = function startColResize(e, k) {
    e.preventDefault();
    e.stopPropagation();
    var grid = gridRef.current;
    if (!grid) return;
    var gw = grid.clientWidth,
      colW = gw / 12;
    var x0 = e.clientX,
      s0 = spanOf(k);
    var mv = function mv(ev) {
      var n = Math.max(2, Math.min(12, Math.round(s0 + (ev.clientX - x0) / colW)));
      setFldSpan(function (p) {
        return p[k] === n ? p : _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, n));
      });
    };
    var _up = function up() {
      window.removeEventListener("mousemove", mv);
      window.removeEventListener("mouseup", _up);
    };
    window.addEventListener("mousemove", mv);
    window.addEventListener("mouseup", _up);
  };
  var RzBtn = function RzBtn(_ref11) {
    var k = _ref11.k;
    return pcfg ? React.createElement("span", {
      className: "fld-rz",
      title: "\uB4DC\uB798\uADF8\uD574\uC11C \uB108\uBE44 \uC870\uC808",
      onMouseDown: function onMouseDown(e) {
        return startColResize(e, k);
      },
      onClick: function onClick(e) {
        return e.stopPropagation();
      }
    }) : null;
  };
  var SpanBtn = function SpanBtn() {
    return null;
  };
  var applyRule = function applyRule(k, xtype, v) {
    var m = fldMeta[k] || {};
    var fmt = m.fmt || (xtype === "num" ? "num" : "free");
    var out = v;
    if (fmt === "num") out = out.replace(/[^\d.-]/g, "");else if (fmt === "alnum") out = out.replace(/[^A-Za-z0-9\-]/g, "");else if (fmt === "ko") out = out.replace(/[^\u3131-\u318E\uAC00-\uD7A3\s]/g, "");
    if (m.maxLen) out = out.slice(0, m.maxLen);
    return out;
  };
  var xf = EXTRA_SLOTS.filter(function (s) {
    return fldMeta[s.key] && fldMeta[s.key].on && !fldMeta[s.key].hide;
  });
  var labelFor = function labelFor(k) {
    var b = BASE_FIELDS.find(function (f) {
      return f.key === k;
    });
    if (b) return b.label;
    var s = EXTRA_SLOTS.find(function (f) {
      return f.key === k;
    });
    return s ? s.label : k;
  };
  var hiddenKeys = [].concat(_toConsumableArray(BASE_FIELDS), _toConsumableArray(EXTRA_SLOTS)).map(function (f) {
    return f.key;
  }).filter(function (k) {
    return fldMeta[k] && fldMeta[k].hide;
  });
  var setSlotOn = function setSlotOn(k, on) {
    return setFldMeta(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, _objectSpread(_objectSpread({}, p[k] || {}), {}, {
        on: on
      })));
    });
  };
  useEffect(function () {
    if (!fldMenu) return;
    var fn = function fn() {
      return setFldMenu(null);
    };
    window.addEventListener("mousedown", fn);
    return function () {
      return window.removeEventListener("mousedown", fn);
    };
  }, [fldMenu]);
  var fldKeys = function () {
    var base = [].concat(_toConsumableArray(BASE_FIELDS.map(function (f) {
      return f.key;
    })), _toConsumableArray(xf.map(function (f) {
      return f.key;
    }))).filter(function (k) {
      return !(fldMeta[k] && fldMeta[k].hide);
    });
    if (!fldOrder) return base;
    var kept = fldOrder.filter(function (k) {
      return base.includes(k);
    });
    base.forEach(function (k) {
      if (!kept.includes(k)) kept.push(k);
    });
    return kept;
  }();
  var orderOf = function orderOf(key) {
    var i = fldKeys.indexOf(key);
    return i < 0 ? 90 : i;
  };
  var fdrag = useRef(null);
  var moveFld = function moveFld(from, to) {
    if (from === to) return;
    var a = fldKeys.slice();
    var fi = a.indexOf(from),
      ti = a.indexOf(to);
    if (fi < 0 || ti < 0) return;
    a.splice(ti, 0, a.splice(fi, 1)[0]);
    setFldOrder(a);
  };
  var fldDrag = function fldDrag(key) {
    return {
      draggable: true,
      onDragStart: function onDragStart(e) {
        fdrag.current = key;
        e.dataTransfer.effectAllowed = "move";
      },
      onDragOver: function onDragOver(e) {
        e.preventDefault();
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        if (fdrag.current) moveFld(fdrag.current, key);
        fdrag.current = null;
      },
      onDragEnd: function onDragEnd() {
        fdrag.current = null;
      }
    };
  };
  var _useState47 = useState({}),
    _useState48 = _slicedToArray(_useState47, 2),
    errors = _useState48[0],
    setErrors = _useState48[1];
  useEffect(function () {
    if (open) {
      var defs = {};
      Object.keys(fldMeta || {}).forEach(function (k) {
        if (fldMeta[k] && fldMeta[k].dflt) defs[k] = fldMeta[k].dflt;
      });
      (xf || []).forEach(function (f) {
        if (f.dflt) defs[f.key] = f.dflt;
      });
      if (!initial) {
        Object.keys(fldMeta || {}).forEach(function (k) {
          var m = fldMeta[k];
          if (!m || m.fmt !== "auto") return;
          defs[k] = nextAutoCode(m.autoPat, (existingCodes || []).map(function (c2) {
            return String(c2);
          }), m.maxLen || 5);
        });
      }
      var pre = initial && initial.__prefill;
      setForm(_objectSpread(_objectSpread(_objectSpread({}, blank), initial && !pre ? {} : defs), pre ? {
        name: initial.name || ""
      } : initial || {}));
      setErrors({});
    }
  }, [open, initial === null || initial === void 0 ? void 0 : initial.id, JSON.stringify(fldMeta), JSON.stringify((xf || []).map(function (f) {
    return [f.key, f.dflt];
  })), (existingCodes || []).length]);
  useEffect(function () {
    if (open) {
      var t = setTimeout(function () {
        var el = gridRef.current && gridRef.current.querySelector('.fld-code input, .fld input:not([disabled])');
        if (el) {
          el.focus();
          el.select && el.select();
        }
      }, 60);
      return function () {
        return clearTimeout(t);
      };
    }
  }, [open]);
  useEffect(function () {
    if (open) {
      setPcfg(false);
      setFldMenu(null);
      setPDonePrompt(false);
    }
  }, [open]);
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") {
        if (newEntry) {
          e.stopImmediatePropagation();
          e.preventDefault();
          setNewEntry(null);
          return;
        }
        if (lookupFor) {
          e.stopImmediatePropagation();
          e.preventDefault();
          setLookupFor(null);
          return;
        }
        if (lkSug) {
          e.stopImmediatePropagation();
          e.preventDefault();
          setLkSug(null);
          return;
        }
        if (pSaveOpen || pOwCode || pRenameCode || pDelCode || pDonePrompt || fldCfgFor || addSlotOpen) return;
        e.stopImmediatePropagation();
        e.preventDefault();
        if (pcfg) {
          setPDonePrompt(true);
          return;
        }
        onClose();
      }
      if (e.key === "F8") {
        e.preventDefault();
        var f = document.querySelector(".modal-root form.modal");
        if (f) f.requestSubmit();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  });
  useEffect(function () {
    if (!open) return;
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      document.body.style.overflow = prev;
    };
  }, [open]);
  if (!open) return null;
  var set = function set(k) {
    return function (v) {
      return setForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, k, v));
      });
    };
  };
  var isEdit = !!(initial !== null && initial !== void 0 && initial.id);
  var submit = function submit(e) {
    e.preventDefault();
    var next = {};
    if (!form.code.trim()) next.code = PM.codeLabel + "를 입력해 주세요";else if ((existingCodes || []).some(function (c) {
      return c.toLowerCase() === form.code.trim().toLowerCase() && c !== (initial && initial.id);
    })) next.code = "이미 쓰는 코드입니다 (거래처·계좌·사원 공통)";else if (isEdit && form.code.trim() !== String(initial.code || initial.id) && nmCodeUsed("partner", String(initial.code || initial.id))) next.code = "전표에 쓰인 코드라 바꿀 수 없습니다.";
    if (!form.name.trim()) next.name = PM.nameLabel + " 칸을 입력해 주세요";
    BASE_FIELDS.forEach(function (f) {
      if (f.required && f.key !== "code" && f.key !== "name" && !String(form[f.key] || "").trim()) next[f.key] = f.label + " 칸을 입력해 주세요";
    });
    xf.forEach(function (f) {
      if ((fldMeta[f.key] || {}).required && !(form[f.key] || "").trim()) next[f.key] = "필수 값입니다.";
    });
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave === null || onSave === void 0 || onSave(form, isEdit);
    setToast === null || setToast === void 0 || setToast("\u300C".concat(form.name, "\u300D ").concat(PM.obj, " ").concat(isEdit ? "수정" : "등록", "\uD588\uC2B5\uB2C8\uB2E4"));
    if (afterSave === "목록으로" || isEdit) {
      onClose();
    } else {
      setForm(blank);
      setErrors({});
    }
  };
  var reset = function reset() {
    setForm(blank);
    setErrors({});
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "modal-title"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: function onClick() {
      if (pcfg) setPDonePrompt(true);
    }
  }), React.createElement("form", {
    className: "modal",
    onSubmit: submit,
    style: wf.winStyle
  }, React.createElement(wf.WinResize, null), React.createElement("header", {
    className: "modal-head modal-head-drag",
    onMouseDown: wf.onWinDragDown
  }, React.createElement("div", null, React.createElement("h2", {
    id: "modal-title",
    className: "modal-title"
  }, isEdit ? PM.noun + " 정보 수정" : "새 " + PM.noun + " 등록"), pViews.length > 0 ? function () {
    var av = pViews.find(function (v) {
      return v.code === pActive;
    });
    return React.createElement("div", {
      className: "active-view-wrap",
      style: {
        marginTop: 6
      },
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      }
    }, React.createElement("button", {
      type: "button",
      className: "active-view ".concat(av ? "" : "is-none"),
      title: "\uD654\uBA74 \uC120\uD0DD",
      onClick: function onClick() {
        return setPViewPick(function (o) {
          return !o;
        });
      }
    }, React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      width: "14",
      height: "14"
    }, React.createElement("path", {
      d: "M4 7l8-3 8 3-8 3-8-3z",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), React.createElement("path", {
      d: "M4 12l8 3 8-3M4 17l8 3 8-3",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    })), av ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "active-view-code"
    }, av.code), React.createElement("span", {
      className: "active-view-name"
    }, av.name)) : React.createElement("span", {
      className: "active-view-name"
    }, "\uD654\uBA74 \uC120\uD0DD"), React.createElement("span", {
      className: "active-view-caret"
    }, I.chevron)), pViewPick ? React.createElement(React.Fragment, null, React.createElement("div", {
      className: "vpm-scrim",
      onClick: function onClick() {
        return setPViewPick(false);
      }
    }), React.createElement("div", {
      className: "vpm-menu active-view-menu"
    }, React.createElement("div", {
      className: "vpm-menu-h"
    }, "\uD654\uBA74 \uC120\uD0DD"), React.createElement("div", {
      className: "vpm-list"
    }, pViews.map(function (v) {
      return React.createElement("button", {
        key: v.code,
        type: "button",
        className: "vpm-item vpm-pick ".concat(v.code === pActive ? "is-on" : ""),
        onClick: function onClick() {
          applyPView(v.code);
          setPViewPick(false);
        }
      }, React.createElement("span", {
        className: "vpm-code"
      }, v.code), React.createElement("span", {
        className: "vpm-name"
      }, v.name), v.code === pActive ? React.createElement("span", {
        className: "vpm-dot"
      }) : null);
    })))) : null);
  }() : null), React.createElement("div", {
    className: "modal-head-actions"
  }, React.createElement(wf.WinTools, null), React.createElement(ViewPresetMenu, {
    views: pViews,
    activeCode: pActive,
    enabled: pcfg,
    onApply: applyPView,
    onSaveNew: function onSaveNew() {
      return setPSaveOpen(true);
    },
    onOverwrite: function onOverwrite(c) {
      return setPOwCode(c);
    },
    onRename: function onRename(c) {
      return setPRenameCode(c);
    },
    onDelete: function onDelete(c) {
      return setPDelCode(c);
    }
  }), pcfg ? React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    title: "\uAE30\uBCF8 \uD56D\uBAA9\xB7\uC21C\uC11C\xB7\uB108\uBE44\uB85C \uB418\uB3CC\uB9AC\uAE30",
    onClick: function onClick() {
      return setResetAsk(true);
    }
  }, "\uCD08\uAE30\uD654") : null, React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm ".concat(pcfg ? "is-on-cfg" : ""),
    onClick: function onClick() {
      if (pcfg) setPDonePrompt(true);else {
        psnap.current = {
          fldOrder: fldOrder ? _toConsumableArray(fldOrder) : null,
          fldSpan: _objectSpread({}, fldSpan),
          fldMeta: _objectSpread({}, fldMeta)
        };
        setPcfg(true);
      }
    }
  }, React.createElement(CfgLabel, {
    on: pcfg
  })), isEdit ? React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-danger",
    onClick: function onClick() {
      return onDelete === null || onDelete === void 0 ? void 0 : onDelete(initial);
    }
  }, React.createElement("span", {
    className: "bi"
  }, I.trash), " \uC0AD\uC81C") : null, React.createElement("button", {
    type: "button",
    className: "modal-close",
    "aria-label": "\uB2EB\uAE30",
    onClick: function onClick() {
      if (pcfg) setPDonePrompt(true);else onClose();
    }
  }, I.close))), React.createElement("div", {
    className: "modal-body cols-".concat(formLayout === "1열" ? "1" : "2")
  }, React.createElement("section", {
    className: "fset fset-wide"
  }, React.createElement("h3", {
    className: "fset-h"
  }), React.createElement("div", {
    className: "fset-grid",
    ref: gridRef,
    onKeyDown: function onKeyDown(e) {
      if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
      e.preventDefault();
      var grid = e.currentTarget;
      var cells = _toConsumableArray(grid.querySelectorAll(".fld")).sort(function (a, b) {
        return (+getComputedStyle(a).order || 0) - (+getComputedStyle(b).order || 0);
      });
      var list = [];
      cells.forEach(function (c) {
        return _callSpread(list.push, list, _toConsumableArray(c.querySelectorAll("input:not([disabled])")));
      });
      var i = list.indexOf(e.target);
      if (i >= 0 && i + 1 < list.length) {
        list[i + 1].focus();
        list[i + 1].select && list[i + 1].select();
      }
    }
  }, fldKeys.map(function (k) {
    var x = xf.find(function (f) {
      return f.key === k;
    }) || (k === "grp1" || k === "grp2" ? {
      key: k,
      label: labelFor(k),
      type: "lookup"
    } : null);
    var style = {
      order: orderOf(k)
    };
    var drag = pcfg ? fldDrag(k) : {};
    if (x) return React.createElement("div", _objectSpread(_objectSpread({
      className: "fld" + (pcfg ? " is-drag" : ""),
      key: k,
      style: _objectSpread(_objectSpread({}, style), spanStyle(k))
    }, drag), cellCfg(k, labelOf(k, x.label))), React.createElement(RzBtn, {
      k: k
    }), React.createElement("span", {
      className: "fld-label"
    }, labelOf(k, x.label), pcfg ? React.createElement("span", {
      className: "xf-tag xf-".concat(x.type)
    }, (EXTRA_SLOTS.find(function (s) {
      return s.key === k;
    }) || {}).label || "") : null, (fldMeta[k] || {}).required ? React.createElement("span", {
      className: "req"
    }, "*") : null, React.createElement(CfgBtn, {
      k: k,
      label: labelOf(k, x.label)
    }), React.createElement(SpanBtn, {
      k: k
    })), x.type === "lookup" ? React.createElement("div", {
      className: "cc-lookup"
    }, React.createElement(NmCodeInput, {
      className: "fld-input ".concat(errors[k] ? "is-invalid" : ""),
      value: form[k] || "",
      options: lkAll(k),
      onChange: function onChange(v) {
        return set(k)(v);
      },
      onLookup: function onLookup(q) {
        return setLookupFor({
          key: k,
          label: labelOf(k, x.label),
          cat: (fldMeta[k] || {}).srcCat || labelOf(k, x.label),
          q: q
        });
      }
    }), React.createElement("button", {
      type: "button",
      className: "cc-lookup-btn",
      title: "\uCF54\uB4DC\uB3C4\uC6C0",
      onClick: function onClick() {
        return setLookupFor({
          key: k,
          label: labelOf(k, x.label),
          cat: (fldMeta[k] || {}).srcCat || labelOf(k, x.label)
        });
      }
    }, I.search)) : x.type === "date" ? React.createElement(NmDate, {
      max: "9999-12-31",
      className: "fld-input is-mono ".concat(errors[k] ? "is-invalid" : ""),
      value: form[k] || "",
      onChange: function onChange(e) {
        return set(k)(e.target.value);
      }
    }) : React.createElement("input", {
      className: "fld-input ".concat(x.type === "num" || (fldMeta[k] || {}).fmt === "num" ? "is-mono" : "", " ").concat(errors[k] ? "is-invalid" : ""),
      inputMode: x.type === "num" || (fldMeta[k] || {}).fmt === "num" ? "numeric" : undefined,
      maxLength: (fldMeta[k] || {}).maxLen || undefined,
      value: form[k] || "",
      onChange: function onChange(e) {
        return set(k)(applyRule(k, x.type, e.target.value));
      }
    }), errors[k] ? React.createElement("div", {
      className: "fset-err"
    }, errors[k]) : null);
    var d = BASE_FIELDS.find(function (b) {
      return b.key === k;
    });
    if (!d) return null;
    if (k === "addr") return React.createElement("div", _objectSpread(_objectSpread({
      className: "fld" + (pcfg ? " is-drag" : ""),
      key: k,
      style: _objectSpread(_objectSpread({}, style), spanStyle(k))
    }, drag), cellCfg("addr", labelOf("addr", "주소"))), React.createElement(RzBtn, {
      k: k
    }), React.createElement("span", {
      className: "fld-label"
    }, labelOf("addr", "주소"), React.createElement(CfgBtn, {
      k: "addr",
      label: labelOf("addr", "주소")
    }), React.createElement(SpanBtn, {
      k: k
    })), React.createElement("div", {
      className: "addr-row"
    }, React.createElement("input", {
      type: "text",
      className: "fld-input is-mono zip",
      value: form.zip,
      onChange: function onChange(e) {
        return set("zip")(e.target.value.replace(/\D/g, "").slice(0, 5));
      },
      placeholder: "\uC6B0\uD3B8\uBC88\uD638",
      inputMode: "numeric"
    })), React.createElement("input", {
      type: "text",
      className: "fld-input",
      value: form.addr,
      onChange: function onChange(e) {
        return set("addr")(e.target.value);
      },
      placeholder: "\uAE30\uBCF8 \uC8FC\uC18C"
    }), React.createElement("input", {
      type: "text",
      className: "fld-input",
      value: form.addrDetail,
      onChange: function onChange(e) {
        return set("addrDetail")(e.target.value);
      },
      placeholder: "\uC0C1\uC138 \uC8FC\uC18C"
    }));
    if (k === "kind") return React.createElement("div", _objectSpread(_objectSpread({
      className: "fld" + (pcfg ? " is-drag" : ""),
      key: k,
      style: _objectSpread(_objectSpread({}, style), spanStyle(k))
    }, drag), cellCfg("kind", labelOf("kind", "거래처 구분"))), React.createElement(RzBtn, {
      k: k
    }), React.createElement(SegmentField, {
      label: React.createElement(React.Fragment, null, labelOf("kind", "거래처 구분"), React.createElement(CfgBtn, {
        k: "kind",
        label: labelOf("kind", "거래처 구분")
      }), React.createElement(SpanBtn, {
        k: k
      })),
      required: true,
      value: form.kind,
      onChange: set("kind"),
      options: KIND_OPTIONS
    }));
    return React.createElement("div", _objectSpread(_objectSpread({
      className: "fld" + (pcfg ? " is-drag" : ""),
      key: k,
      style: _objectSpread(_objectSpread({}, style), spanStyle(k))
    }, drag), cellCfg(k, labelOf(k, d.label))), React.createElement(RzBtn, {
      k: k
    }), React.createElement("span", {
      className: "fld-label"
    }, labelOf(k, d.label), d.required ? React.createElement("span", {
      className: "req"
    }, "*") : null, React.createElement(CfgBtn, {
      k: k,
      label: labelOf(k, d.label)
    }), React.createElement(SpanBtn, {
      k: k
    })), React.createElement("input", {
      type: d.type || "text",
      className: "fld-input ".concat(d.mono ? "is-mono" : "", " ").concat(errors[k] ? "is-invalid" : ""),
      inputMode: d.inputMode,
      maxLength: (fldMeta[k] || {}).maxLen || undefined,
      value: form[k] || "",
      onChange: function onChange(e) {
        var raw = (fldMeta[k] || {}).fmt ? applyRule(k, null, e.target.value) : e.target.value;
        set(k)(d.format ? d.format(raw) : raw);
      },
      placeholder: d.placeholder || ""
    }), errors[k] ? React.createElement("div", {
      className: "fset-err"
    }, errors[k]) : null);
  })), pcfg && hiddenKeys.length ? React.createElement("div", {
    className: "xf-slots"
  }, React.createElement("div", {
    className: "xf-row"
  }, React.createElement("span", {
    className: "xf-row-h"
  }, "\uC0AD\uC81C\uB428"), hiddenKeys.map(function (k) {
    return React.createElement("button", {
      key: k,
      type: "button",
      className: "xf-slot",
      title: "\uB204\uB974\uBA74 \uB2E4\uC2DC \uD45C\uC2DC",
      onClick: function onClick() {
        return setFldMeta(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, _objectSpread(_objectSpread({}, p[k] || {}), {}, {
            hide: false,
            on: k.startsWith("x") ? true : undefined
          })));
        });
      }
    }, labelOf(k, labelFor(k)));
  }))) : null)), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, isEdit ? React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onClose
  }, "\uCDE8\uC18C") : null, pcfg ? React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      return setPDonePrompt(true);
    }
  }, "\uC124\uC815 \uC644\uB8CC") : React.createElement("button", {
    type: "submit",
    className: "btn-primary"
  }, isEdit ? "수정저장" : "저장", " ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8")), isEdit ? null : null))), lookupFor ? function () {
    var lists = {};
    try {
      lists = JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}");
    } catch (e) {}
    var BUILTIN = {
      "거래처": INITIAL_PARTNERS.map(function (p) {
        return "".concat(p.id, " \xB7 ").concat(p.name);
      }),
      "품목": ["I-001 · 유기농 대파", "I-002 · 국내산 양파 15kg", "I-003 · 감자 20kg", "I-004 · 당근 10kg", "I-005 · 애호박 박스"],
      "재고": ["창고A", "창고B", "냉장1", "냉동1"]
    };
    var all = lists[lookupFor.cat] || BUILTIN[lookupFor.cat] || [];
    var q = (lookupFor.q || "").trim();
    var opts = q ? all.filter(function (o) {
      return o.toLowerCase().includes(q.toLowerCase());
    }) : all;
    var nextCode = function nextCode() {
      var nums = all.map(function (o) {
        var m = String(o).match(/(\d{3,})/);
        return m ? parseInt(m[1], 10) : 0;
      });
      var mx = nums.length ? Math.max.apply(Math, _toConsumableArray(nums)) : 0;
      return String(mx + 1).padStart(5, "0");
    };
    var addNew = function addNew() {
      setNewEntry({
        code: nextCode(),
        name: q,
        orig: null
      });
    };
    var isCustom = !!(lookupFor.cat && !BUILTIN[lookupFor.cat]);
    var writeList = function writeList(arr) {
      var next = _objectSpread(_objectSpread({}, lists), {}, _defineProperty({}, lookupFor.cat, arr));
      try {
        localStorage.setItem("cc.customLists.v1", JSON.stringify(next));
      } catch (e) {}
    };
    var saveNewEntry = function saveNewEntry() {
      var code = (newEntry.code || "").trim(),
        nm = (newEntry.name || "").trim();
      if (!code || !nm) return;
      var val = "".concat(code, " \xB7 ").concat(nm);
      if (isCustom) {
        var cur = lists[lookupFor.cat] || [];
        writeList(newEntry.orig ? cur.map(function (o) {
          return o === newEntry.orig ? val : o;
        }) : [].concat(_toConsumableArray(cur), [val]));
      }
      if (lookupFor.key) {
        set(lookupFor.key)(val);
        setLookupFor(null);
      }
      setNewEntry(null);
      setToast && setToast(newEntry.orig ? "\u300C".concat(nm, "\u300D\uB85C \uC218\uC815\uD588\uC2B5\uB2C8\uB2E4.") : "\u300C".concat(nm, "\u300D\uB97C \uB4F1\uB85D\uD588\uC2B5\uB2C8\uB2E4."));
    };
    var deleteEntry = function deleteEntry() {
      if (!isCustom || !newEntry.orig) return;
      writeList((lists[lookupFor.cat] || []).filter(function (o) {
        return o !== newEntry.orig;
      }));
      setNewEntry(null);
      setLookupFor(function (f) {
        return _objectSpread({}, f);
      });
      setToast && setToast("항목을 삭제했습니다.");
    };
    return React.createElement("div", {
      className: "pick-root",
      role: "dialog",
      "aria-modal": "true"
    }, React.createElement("div", {
      className: "pick-scrim",
      onClick: function onClick() {
        return setLookupFor(null);
      }
    }), React.createElement("div", {
      className: "pick-box"
    }, React.createElement("header", {
      className: "pick-head"
    }, React.createElement("h3", null, lookupFor.label, " \uAC80\uC0C9"), React.createElement("button", {
      type: "button",
      className: "modal-close",
      onClick: function onClick() {
        return setLookupFor(null);
      }
    }, I.close)), React.createElement("div", {
      className: "pick-search"
    }, React.createElement("span", {
      className: "pick-ico"
    }, I.search), React.createElement("input", {
      autoFocus: true,
      value: lookupFor.q || "",
      placeholder: "\uAC80\uC0C9",
      onChange: function onChange(e) {
        return setLookupFor(function (f) {
          return _objectSpread(_objectSpread({}, f), {}, {
            q: e.target.value
          });
        });
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          if (opts[0]) {
            set(lookupFor.key)(opts[0]);
            setLookupFor(null);
          } else addNew();
        } else if (e.key === "F2") {
          e.preventDefault();
          addNew();
        } else if (e.key === "Escape") {
          e.preventDefault();
          setLookupFor(null);
        }
      }
    })), React.createElement("div", {
      className: "pick-table"
    }, React.createElement("div", {
      className: "pick-trow pick-thead",
      style: {
        gridTemplateColumns: "110px 1fr auto"
      }
    }, React.createElement("div", {
      className: "pk-cell"
    }, "\uCF54\uB4DC"), React.createElement("div", {
      className: "pk-cell"
    }, lookupFor.cat || lookupFor.label), React.createElement("div", {
      className: "pk-cell"
    }, editMode && isCustom ? "클릭하여 수정" : "")), React.createElement("div", {
      className: "pick-tbody"
    }, opts.length === 0 ? React.createElement("div", {
      className: "pick-empty"
    }, q ? "\u300C".concat(q, "\u300D\uC640 \uC77C\uCE58\uD558\uB294 \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : "등록된 항목이 없습니다") : null, opts.map(function (o, i) {
      var mm = String(o).match(/^(\S+)\s*·\s*(.+)$/);
      return React.createElement("div", {
        key: o + i,
        className: "pick-trow pick-opt",
        style: {
          gridTemplateColumns: "110px 1fr auto",
          cursor: "pointer"
        },
        onClick: function onClick() {
          if (lookupFor.onPick) {
            lookupFor.onPick(o);
            setLookupFor(null);
          } else if ((editMode || !lookupFor.key) && isCustom) {
            var m = String(o).match(/^(\S+)\s*·\s*(.+)$/);
            setNewEntry({
              code: m ? m[1] : "",
              name: m ? m[2] : o,
              orig: o
            });
          } else if (lookupFor.key) {
            set(lookupFor.key)(o);
            setLookupFor(null);
          }
        }
      }, React.createElement("div", {
        className: "pk-cell is-mono",
        style: {
          color: "var(--accent-ink)"
        }
      }, mm ? mm[1] : ""), React.createElement("div", {
        className: "pk-cell is-strong"
      }, mm ? mm[2] : o), editMode && isCustom ? React.createElement("span", {
        className: "pk-cell",
        style: {
          color: "var(--accent-ink)",
          fontSize: 12
        }
      }, "\uC218\uC815") : React.createElement("div", null));
    }))), React.createElement("footer", {
      className: "pick-foot"
    }, React.createElement("span", {
      className: "pick-foot-cnt"
    }, opts.length, "\uAC74 \xB7 ", editMode ? "항목 클릭 · 수정" : "Enter 선택 · F2 신규"), React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center"
      }
    }, isCustom ? React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-sm ".concat(editMode ? "is-on-cfg" : ""),
      onClick: function onClick() {
        return setEditMode(function (v) {
          return !v;
        });
      }
    }, editMode ? "수정 종료" : "수정") : null, isCustom || q ? React.createElement("button", {
      type: "button",
      className: "pick-new",
      onClick: addNew
    }, "+ \uC2E0\uADDC ", React.createElement("kbd", {
      className: "btn-kbd"
    }, "F2")) : null))), newEntry ? React.createElement("div", {
      className: "modal-root",
      style: {
        zIndex: 140
      },
      onMouseDown: function onMouseDown(e) {
        if (e.target === e.currentTarget) setNewEntry(null);
      }
    }, React.createElement("div", {
      className: "modal",
      style: {
        width: 380,
        maxWidth: "92vw"
      }
    }, React.createElement("header", {
      className: "modal-head"
    }, React.createElement("div", null, React.createElement("h2", {
      className: "modal-title"
    }, newEntry.orig ? "항목 수정" : "신규"), React.createElement("div", {
      className: "modal-sub"
    }, lookupFor.cat || lookupFor.label, " \uB9AC\uC2A4\uD2B8", newEntry.orig ? " 항목을 수정합니다." : "에 추가합니다.")), React.createElement("button", {
      type: "button",
      className: "modal-close",
      onClick: function onClick() {
        return setNewEntry(null);
      }
    }, I.close)), React.createElement("div", {
      className: "modal-body",
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 12
      }
    }, React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uAC80\uC0C9\uCF54\uB4DC"), React.createElement("input", {
      className: "fld-input is-mono",
      value: newEntry.code,
      onChange: function onChange(e) {
        return setNewEntry(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            code: e.target.value.replace(/[^\d]/g, "")
          });
        });
      }
    })), React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uAC80\uC0C9\uBA85"), React.createElement("input", {
      className: "fld-input",
      autoFocus: true,
      value: newEntry.name,
      onChange: function onChange(e) {
        return setNewEntry(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            name: e.target.value
          });
        });
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          saveNewEntry();
        }
      }
    }))), React.createElement("footer", {
      className: "modal-foot"
    }, React.createElement("div", {
      className: "ff-left"
    }, newEntry.orig ? React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      style: {
        color: "var(--bad)"
      },
      onClick: deleteEntry
    }, "\uC0AD\uC81C") : null), React.createElement("div", {
      className: "ff-right"
    }, React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        return setNewEntry(null);
      }
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      onClick: saveNewEntry
    }, "\uC800\uC7A5 ", React.createElement("kbd", {
      className: "btn-kbd"
    }, "F8")))))) : null);
  }() : null, React.createElement(ConfirmModal, {
    open: resetAsk,
    title: "\uC591\uC2DD \uCD08\uAE30\uD654",
    message: "\uC785\uB825 \uC591\uC2DD\uC744 \uAE30\uBCF8 \uC0C1\uD0DC\uB85C \uB418\uB3CC\uB9AC\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uCD94\uAC00\uD55C \uD56D\uBAA9\xB7\uC21C\uC11C\xB7\uB108\uBE44 \uC124\uC815\uC774 \uC0AC\uB77C\uC9C0\uACE0 \uAC70\uB798\uCC98\uCF54\uB4DC\uB294 00001 \uC790\uB3D9\uBD80\uC5EC\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4",
    confirmLabel: "\uCD08\uAE30\uD654",
    danger: true,
    onConfirm: doResetForm,
    onClose: function onClose() {
      return setResetAsk(false);
    }
  }), fldCfgFor ? React.createElement(AddColModal, {
    onManageList: function onManageList(cat) {
      return setLookupFor({
        key: null,
        label: cat,
        cat: cat,
        q: ""
      });
    },
    onPickValue: function onPickValue(cat, cb) {
      return setLookupFor({
        key: null,
        label: cat,
        cat: cat,
        q: "",
        onPick: cb
      });
    },
    initial: _objectSpread(_objectSpread({}, fldCfgFor), {}, {
      required: !!(fldMeta[fldCfgFor.key] || {}).required
    }),
    types: ["dflt"],
    noFmt: fldCfgFor.key !== "code",
    onAdd: function onAdd(c) {
      setFldMeta(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, fldCfgFor.key, _objectSpread(_objectSpread({}, p[fldCfgFor.key] || {}), {}, {
          label: c.label,
          dflt: c.dflt || "",
          srcCat: c.srcCat,
          source: c.source,
          fmt: c.fmt,
          maxLen: c.maxLen,
          autoPat: c.autoPat,
          required: c.required
        })));
      });
      setFldCfgFor(null);
    },
    onClose: function onClose() {
      return setFldCfgFor(null);
    }
  }) : null, React.createElement(ColPickModal, {
    open: addSlotOpen,
    scope: "\uAC70\uB798\uCC98",
    baseKeys: BASE_FIELDS.map(function (d) {
      return d.label;
    }),
    activeSlots: EXTRA_SLOTS.map(function (s) {
      return {
        key: s.label,
        label: (fldMeta[s.key] || {}).label || s.label,
        type: s.type === "num" ? "money" : s.type === "lookup" ? "lookup" : s.type === "date" ? "date" : "text"
      };
    }),
    existing: [].concat(_toConsumableArray(BASE_FIELDS.filter(function (d) {
      return !(fldMeta[d.key] || {}).hide;
    }).map(function (d) {
      return {
        label: d.label
      };
    })), _toConsumableArray(EXTRA_SLOTS.filter(function (s) {
      return fldMeta[s.key] && fldMeta[s.key].on;
    }).map(function (s) {
      return {
        label: s.label
      };
    }))),
    onApply: function onApply(cols) {
      setFldMeta(function (p) {
        var next = _objectSpread({}, p);
        cols.forEach(function (c) {
          var base = BASE_FIELDS.find(function (d) {
            return d.label === c.label;
          });
          if (base) {
            next[base.key] = _objectSpread(_objectSpread({}, next[base.key] || {}), {}, {
              hide: false
            });
            return;
          }
          var slot = EXTRA_SLOTS.find(function (s) {
            return s.label === c.label;
          });
          if (slot) next[slot.key] = _objectSpread(_objectSpread({}, next[slot.key] || {}), {}, {
            on: true,
            hide: false,
            label: (next[slot.key] || {}).label || slot.label
          });
        });
        return next;
      });
    },
    onClose: function onClose() {
      return setAddSlotOpen(false);
    }
  }), null, React.createElement(SaveViewModal, {
    open: pSaveOpen,
    code: nextViewCode(pViews),
    onSave: function onSave(n) {
      var code = nextViewCode(pViews);
      setPViews(function (prev) {
        return [].concat(_toConsumableArray(prev), [{
          code: code,
          name: n,
          config: {
            fldOrder: fldOrder ? _toConsumableArray(fldOrder) : null,
            fldSpan: _objectSpread({}, fldSpan),
            fldMeta: _objectSpread({}, fldMeta)
          }
        }]);
      });
      setPActive(code);
      setPSaveOpen(false);
      setPDonePrompt(false);
      setPcfg(false);
    },
    onClose: function onClose() {
      return setPSaveOpen(false);
    }
  }), React.createElement(SaveViewModal, {
    open: !!pRenameCode,
    title: "\uD654\uBA74 \uC774\uB984 \uBCC0\uACBD",
    saveLabel: "\uBCC0\uACBD",
    initialName: (pViews.find(function (v) {
      return v.code === pRenameCode;
    }) || {}).name || "",
    onSave: function onSave(n) {
      setPViews(function (prev) {
        return prev.map(function (v) {
          return v.code === pRenameCode ? _objectSpread(_objectSpread({}, v), {}, {
            name: n
          }) : v;
        });
      });
      setPRenameCode(null);
    },
    onClose: function onClose() {
      return setPRenameCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!pOwCode,
    title: "\uD654\uBA74 \uB36E\uC5B4\uC4F0\uAE30",
    message: function () {
      var v = pViews.find(function (x) {
        return x.code === pOwCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC9C0\uAE08 \uD654\uBA74 \uAD6C\uC131\uC73C\uB85C \uB36E\uC5B4\uC4F0\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    confirmLabel: "\uB36E\uC5B4\uC4F0\uAE30",
    onConfirm: function onConfirm() {
      setPViews(function (prev) {
        return prev.map(function (v) {
          return v.code === pOwCode ? _objectSpread(_objectSpread({}, v), {}, {
            config: {
              fldOrder: fldOrder ? _toConsumableArray(fldOrder) : null,
              fldSpan: _objectSpread({}, fldSpan),
              fldMeta: _objectSpread({}, fldMeta)
            }
          }) : v;
        });
      });
      setPActive(pOwCode);
      setPOwCode(null);
    },
    onClose: function onClose() {
      return setPOwCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!pDelCode,
    title: "\uD654\uBA74 \uC0AD\uC81C",
    danger: true,
    message: function () {
      var v = pViews.find(function (x) {
        return x.code === pDelCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    confirmLabel: "\uC0AD\uC81C",
    onConfirm: function onConfirm() {
      setPViews(function (prev) {
        return prev.filter(function (v) {
          return v.code !== pDelCode;
        });
      });
      if (pActive === pDelCode) setPActive(null);
      setPDelCode(null);
    },
    onClose: function onClose() {
      return setPDelCode(null);
    }
  }), pDonePrompt ? function () {
    var av = pViews.find(function (v) {
      return v.code === pActive;
    });
    return React.createElement("div", {
      className: "modal-root",
      role: "dialog",
      "aria-modal": "true",
      style: {
        zIndex: 90
      }
    }, React.createElement("div", {
      className: "modal-scrim",
      onClick: function onClick() {
        return setPDonePrompt(false);
      }
    }), React.createElement("div", {
      className: "modal confirm-modal"
    }, React.createElement("div", {
      className: "confirm-body"
    }, React.createElement("h2", {
      className: "confirm-title"
    }, "\uD654\uBA74 \uC124\uC815 \uC644\uB8CC"), React.createElement("p", {
      className: "confirm-msg"
    }, "\uBCC0\uACBD\uD55C \uC785\uB825\uD56D\uBAA9 \uAD6C\uC131\uC744 \uC800\uC7A5\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?")), React.createElement("footer", {
      className: "modal-foot"
    }, React.createElement("div", {
      className: "ff-left"
    }), React.createElement("div", {
      className: "ff-right"
    }, React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        setPDonePrompt(false);
        setPcfg(false);
        var sn = psnap.current;
        if (sn) {
          setFldOrder(sn.fldOrder ? _toConsumableArray(sn.fldOrder) : null);
          setFldSpan(_objectSpread({}, sn.fldSpan));
          setFldMeta(_objectSpread({}, sn.fldMeta));
        }
      }
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        setPDonePrompt(false);
        setPcfg(false);
        if (av) {
          setPViews(function (prev) {
            return prev.map(function (v) {
              return v.code === av.code ? _objectSpread(_objectSpread({}, v), {}, {
                config: {
                  fldOrder: fldOrder ? _toConsumableArray(fldOrder) : null,
                  fldSpan: _objectSpread({}, fldSpan),
                  fldMeta: _objectSpread({}, fldMeta)
                }
              }) : v;
            });
          });
        }
      }
    }, "\uD604\uC7AC \uC591\uC2DD\uC5D0 \uC801\uC6A9"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      onClick: function onClick() {
        setPDonePrompt(false);
        setPSaveOpen(true);
      }
    }, "\uC2E0\uADDC \uC800\uC7A5")))));
  }() : null);
}
function App(props) {
  var _useTweaks = useTweaks(TWEAK_DEFAULTS),
    _useTweaks2 = _slicedToArray(_useTweaks, 2),
    t = _useTweaks2[0],
    setTweak = _useTweaks2[1];
  var cc = useColConfig({
    allColumns: ALL_COLUMNS,
    defaultVisible: DEFAULT_VISIBLE_COLS,
    prefix: PM.lns
  });
  var visibleColumns = cc.visibleCols;
  var displayCols = cc.visibleCols;
  var dragKey = useRef(null);
  var _useState49 = useState(null),
    _useState50 = _slicedToArray(_useState49, 2),
    colPop = _useState50[0],
    setColPop = _useState50[1];
  var _useState51 = useState(false),
    _useState52 = _slicedToArray(_useState51, 2),
    addColOpen = _useState52[0],
    setAddColOpen = _useState52[1];
  var srcGroups = React.useMemo(function () {
    var fm = {};
    try {
      fm = JSON.parse(localStorage.getItem(PM.ns + ".fldMeta.v1")) || {};
    } catch (e) {}
    var mk = function mk(arr) {
      return arr.map(function (f) {
        return {
          value: f.label,
          alias: (fm[f.key] || {}).label || ""
        };
      });
    };
    return [{
      title: "기준키",
      items: mk(BASE_FIELDS)
    }, {
      title: "추가항목키",
      items: mk(EXTRA_SLOTS).filter(function (_, i) {
        return (fm[EXTRA_SLOTS[i].key] || {}).on;
      })
    }];
  }, [addColOpen, editCol]);
  var _useState53 = useState(null),
    _useState54 = _slicedToArray(_useState53, 2),
    editCol = _useState54[0],
    setEditCol = _useState54[1];
  var _useState55 = useState(false),
    _useState56 = _slicedToArray(_useState55, 2),
    saveOpen = _useState56[0],
    setSaveOpen = _useState56[1];
  var _useState57 = useState(false),
    _useState58 = _slicedToArray(_useState57, 2),
    viewPickOpen = _useState58[0],
    setViewPickOpen = _useState58[1];
  var _useState59 = useState(null),
    _useState60 = _slicedToArray(_useState59, 2),
    renameCode = _useState60[0],
    setRenameCode = _useState60[1];
  var _useState61 = useState(null),
    _useState62 = _slicedToArray(_useState61, 2),
    owCode = _useState62[0],
    setOwCode = _useState62[1];
  var _useState63 = useState(null),
    _useState64 = _slicedToArray(_useState63, 2),
    delCode = _useState64[0],
    setDelCode = _useState64[1];
  var openColPop = function openColPop(e, col) {
    var cell = e.currentTarget;
    var card = cell.closest(".table-card");
    var cr = card ? card.getBoundingClientRect() : {
      left: 0,
      top: 0
    };
    var b = cell.getBoundingClientRect();
    setColPop({
      key: col.key,
      x: b.left - cr.left + b.width / 2,
      y: b.bottom - cr.top + 4
    });
  };
  var _useState65 = useState({}),
    _useState66 = _slicedToArray(_useState65, 2),
    tmpW = _useState66[0],
    setTmpW = _useState66[1];
  var _useState67 = useState(false),
    _useState68 = _slicedToArray(_useState67, 2),
    listResetAsk = _useState68[0],
    setListResetAsk = _useState68[1];
  var _useState69 = useState(false),
    _useState70 = _slicedToArray(_useState69, 2),
    listDonePrompt = _useState70[0],
    setListDonePrompt = _useState70[1];
  var listCfgSnap = useRef(null);
  var enterListCfg = function enterListCfg() {
    listCfgSnap.current = cc.snapshot();
    cc.setCfg(true);
  };
  var finishListCfg = function finishListCfg() {
    if (listCfgSnap.current && JSON.stringify(cc.snapshot()) === JSON.stringify(listCfgSnap.current)) {
      cc.setCfg(false);
      showToast("바뀐 내용이 없습니다", "info");
    } else setListDonePrompt(true);
  };
  var cancelListCfg = function cancelListCfg() {
    setListDonePrompt(false);
    if (listCfgSnap.current) cc.restore(listCfgSnap.current);
    cc.setCfg(false);
  };
  var startResize = function startResize(e, col) {
    e.preventDefault();
    e.stopPropagation();
    var sx = e.clientX;
    var sw = parseInt(tmpW[col.key] || col.width) || 120;
    var move = function move(ev) {
      var w = Math.max(60, sw + ev.clientX - sx);
      if (cc.cfg) cc.setWidth(col.key, w);else setTmpW(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, col.key, w));
      });
    };
    var _up2 = function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", _up2);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", _up2);
  };
  var _usePersistedList = usePersistedList(PM.mode === "거래처" ? NM_LIST_KEY.거래처 : NM_LIST_KEY[PM.mode], INITIAL_PARTNERS),
    _usePersistedList2 = _slicedToArray(_usePersistedList, 2),
    partners = _usePersistedList2[0],
    setPartners = _usePersistedList2[1];
  var _useState71 = useState(false),
    _useState72 = _slicedToArray(_useState71, 2),
    importOpen = _useState72[0],
    setImportOpen = _useState72[1];
  var importAdapter = useMemo(function () {
    return !importOpen ? null : {
      id: PM.mode === "거래처" ? "partner" : PM.ns.replace("nonamed.", ""),
      title: PM.noun + " 엑셀 일괄 등록",
      noun: PM.noun,
      fields: window.imxFieldsFrom(PARTNER_IMPORT_BASE, PM.ns + ".fldMeta.v1", EXTRA_SLOTS),
      match: ["code"],
      makeCode: window.imxCodeGen(PM.ns + ".fldMeta.v1", "", 5),
      toRecord: function toRecord(v, prev) {
        return prev ? stampSaved(_objectSpread(_objectSpread(_objectSpread({}, prev), v), {}, {
          id: prev.id,
          code: prev.code || prev.id
        })) : stampSaved(_objectSpread(_objectSpread({
          kind: "납품처",
          payment: "외상",
          mgr: "—"
        }, v), {}, {
          id: v.code,
          code: v.code
        }));
      }
    };
  }, [importOpen]);
  var _useState73 = useState(""),
    _useState74 = _slicedToArray(_useState73, 2),
    query = _useState74[0],
    setQuery = _useState74[1];
  var qIn = useNmQueryInput(query, setQuery);
  var _useState75 = useState("전체"),
    _useState76 = _slicedToArray(_useState75, 2),
    kindFilter = _useState76[0],
    setKindFilter = _useState76[1];
  var _useState77 = useState(false),
    _useState78 = _slicedToArray(_useState77, 2),
    searchOpen = _useState78[0],
    setSearchOpen = _useState78[1];
  var _useState79 = useState({}),
    _useState80 = _slicedToArray(_useState79, 2),
    cond = _useState80[0],
    setCond = _useState80[1];
  var _useState81 = useState({}),
    _useState82 = _slicedToArray(_useState81, 2),
    dcond = _useState82[0],
    setDcond = _useState82[1];
  useEffect(function () {
    if (searchOpen) setDcond(cond);
  }, [searchOpen]);
  var _useState83 = useState(function () {
      return new Set();
    }),
    _useState84 = _slicedToArray(_useState83, 2),
    checked = _useState84[0],
    setChecked = _useState84[1];
  var _useState85 = useState("사용중"),
    _useState86 = _slicedToArray(_useState85, 2),
    useView = _useState86[0],
    setUseView = _useState86[1];
  var _useState87 = useState(false),
    _useState88 = _slicedToArray(_useState87, 2),
    modalOpen = _useState88[0],
    setModalOpen = _useState88[1];
  var _useState89 = useState(null),
    _useState90 = _slicedToArray(_useState89, 2),
    editing = _useState90[0],
    setEditing = _useState90[1];
  var _useState91 = useState(null),
    _useState92 = _slicedToArray(_useState91, 2),
    toast = _useState92[0],
    setToast = _useState92[1];
  var toastTimerRef = useRef(null);
  var showToast = function showToast(msg) {
    setToast(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(function () {
      return setToast(null);
    }, 2400);
  };
  var exportExcel = function exportExcel() {
    var cols = cc.visibleCols.filter(function (c) {
      return c.key !== "print";
    });
    var headers = cols.map(function (c) {
      return c.label;
    });
    var matrix = filtered.map(function (p) {
      return cols.map(function (c) {
        var _p$c$key;
        if (c.isCustom) return calcFlatCol(c.def, p, SRC_COLUMNS) || "";
        var v = (_p$c$key = p[c.key]) !== null && _p$c$key !== void 0 ? _p$c$key : c.key === "code" ? p.id : "";
        return v == null ? "" : String(v);
      });
    });
    nmExcel("".concat(PM.noun, "\uBAA9\uB85D_").concat(new Date().toISOString().slice(0, 10)), headers, matrix);
    showToast("".concat(PM.noun, " ").concat(filtered.length, "\uAC74\uC744 \uB0B4\uB824\uBC1B\uC558\uC2B5\uB2C8\uB2E4"));
  };
  var searchFields = useMemo(function () {
    var meta = {};
    try {
      meta = JSON.parse(localStorage.getItem(PM.ns + ".fldMeta.v1")) || {};
    } catch (e) {}
    var base = BASE_FIELDS.filter(function (f) {
      return !(meta[f.key] && meta[f.key].hide);
    }).map(function (f) {
      return {
        key: f.key,
        label: meta[f.key] && meta[f.key].label || f.label
      };
    });
    var slots = EXTRA_SLOTS.filter(function (s) {
      return meta[s.key] && meta[s.key].on && !meta[s.key].hide;
    }).map(function (s) {
      return {
        key: s.key,
        label: (meta[s.key] || {}).label || s.label
      };
    });
    return [].concat(_toConsumableArray(base), _toConsumableArray(slots));
  }, [searchOpen]);
  var filtered = useMemo(function () {
    var has = function has(v, s) {
      return !String(v || "").trim() || (s || "").toLowerCase().includes(String(v).trim().toLowerCase());
    };
    return partners.filter(function (p) {
      if (useView === "사용중" && p.stopped) return false;
      if (useView === "사용중지" && !p.stopped) return false;
      var _iterator2 = _createForOfIteratorHelper(searchFields),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var f = _step2.value;
          var v = cond[f.key];
          if (!v) continue;
          var pv = f.key === "code" ? p.code || p.id : p[f.key];
          if (!has(v, pv)) return false;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if (!query.trim()) return true;
      return nmSearchRow(p, cc.visibleCols, query, function (r, c) {
        var _r$c$key;
        return c.isCustom ? calcFlatCol(c.def, r, SRC_COLUMNS) : (_r$c$key = r[c.key]) !== null && _r$c$key !== void 0 ? _r$c$key : c.key === "code" ? r.id : "";
      });
    });
  }, [partners, query, cond, searchFields, cc.visibleCols, useView]);
  var stopCnt = partners.filter(function (p) {
    return p.stopped;
  }).length;
  var setStopped = function setStopped(on) {
    var ids = new Set(checked);
    var n = partners.filter(function (p) {
      return ids.has(p.id) && !!p.stopped !== on;
    }).length;
    if (!n) return;
    setPartners(function (prev) {
      return prev.map(function (p) {
        return ids.has(p.id) ? _objectSpread(_objectSpread({}, p), {}, {
          stopped: on || undefined
        }) : p;
      });
    });
    setChecked(new Set());
    showToast("".concat(n, "\uACF3 ").concat(on ? "사용중지" : "사용중으로 변경"));
  };
  var toggle = function toggle(id) {
    setChecked(function (prev) {
      var next = new Set(prev);
      if (next.has(id)) next.delete(id);else next.add(id);
      return next;
    });
  };
  var printPartner = function printPartner(p) {
    var rows = ALL_COLUMNS.map(function (c) {
      return [c.label, (c.key === "code" ? p.code || p.id : p[c.key]) || "-"];
    });
    var w = window.open("", "_blank", "width=760,height=900");
    if (!w) return;
    w.document.write('<html><head><title>' + (p.name || "거래처") + ' 정보</title><style>body{font-family:Inter,"Noto Sans KR",sans-serif;padding:36px;color:#111111}h1{font-size:20px;margin:0 0 18px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ddd;padding:8px 10px;font-size:13px;text-align:left}th{background:#F3F3F3;width:140px}</style></head><body>');
    w.document.write('<h1>' + (p.name || "") + ' 거래처 정보</h1><table>' + rows.map(function (r) {
      return '<tr><th>' + r[0] + '</th><td>' + String(r[1]) + '</td></tr>';
    }).join("") + '</table>');
    w.document.write('</body></html>');
    w.document.close();
    w.focus();
    w.print();
  };
  var PAGE_SIZE = NM_PAGE_SIZE;
  var pagerEl = function pagerEl(pos) {
    return React.createElement(NmPager, {
      page: Math.min(page, pageCount),
      count: pageCount,
      onPage: setPage,
      pos: pos
    });
  };
  var _useState93 = useState(1),
    _useState94 = _slicedToArray(_useState93, 2),
    page = _useState94[0],
    setPage = _useState94[1];
  useEffect(function () {
    setPage(1);
  }, [query, cond, useView]);
  var pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  var paged = filtered.slice((Math.min(page, pageCount) - 1) * PAGE_SIZE, Math.min(page, pageCount) * PAGE_SIZE);
  var toggleAll = function toggleAll() {
    if (checked.size === filtered.length) setChecked(new Set());else setChecked(new Set(filtered.map(function (p) {
      return p.id;
    })));
  };
  var allChecked = filtered.length > 0 && checked.size === filtered.length;
  var openNew = function openNew() {
    if (cc.cfg) return;
    setEditing(null);
    setModalOpen(true);
  };
  var tab = props.tab,
    setTab = props.setTab;
  useEffect(function () {
    var nw = new URLSearchParams(window.location.search);
    var ed = nw.get("edit");
    if (ed && PM.mode === "거래처") {
      var hit = partners.find(function (x) {
        return String(x.code || x.id) === ed;
      });
      window.history.replaceState(null, "", window.location.pathname);
      if (hit) {
        setEditing(hit);
        setModalOpen(true);
      }
      return;
    }
    if (nw.get("new") === "1") {
      var nm = nw.get("name") || "";
      setEditing(nm ? {
        name: nm,
        __prefill: true
      } : null);
      setModalOpen(true);
    }
  }, []);
  var cfgRef = useRef(false);
  var rowDrag = useRef(null);
  useEffect(function () {
    var up = function up() {
      rowDrag.current = null;
    };
    window.addEventListener("mouseup", up);
    return function () {
      return window.removeEventListener("mouseup", up);
    };
  }, []);
  cfgRef.current = cc.cfg;
  var tabRef = useRef(tab);
  tabRef.current = tab;
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "F2" && tabRef.current === "거래처" && !modalOpen && !cfgRef.current) {
        e.preventDefault();
        openNew();
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [modalOpen]);
  var openEdit = function openEdit(p) {
    if (cc.cfg) return;
    setEditing(p);
    setModalOpen(true);
  };
  useHotkeys({
    F9: function F9() {
      if (tabRef.current === "거래처" && !cc.cfg) setSearchOpen(true);
    },
    F10: function F10() {
      if (tabRef.current !== "거래처") return;
      if (cc.cfg) finishListCfg();else enterListCfg();
    }
  });
  useEffect(function () {
    if (!searchOpen) return;
    var fn = function fn(e) {
      if (e.key === "F8") {
        e.preventDefault();
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [searchOpen]);
  var handleSave = function handleSave(form, isEdit) {
    try {
      nmBackfillCodes();
    } catch (e) {}
    if (isEdit) {
      setPartners(function (prev) {
        return prev.map(function (p) {
          return p.id === editing.id ? stampSaved(_objectSpread(_objectSpread(_objectSpread({}, p), form), {}, {
            id: form.code || p.id,
            code: form.code || p.code || p.id,
            name: form.name,
            ceo: form.ceo,
            phone: form.phone,
            addr: [form.addr, form.addrDetail].filter(Boolean).join(" "),
            mgr: form.mgrName || p.mgr,
            kind: form.kind,
            payment: form.payment,
            biz: form.biz
          })) : p;
        });
      });
    } else {
      var nextId = form.code || nmNextCode(PM.ns + ".fldMeta.v1", partners.map(function (x) {
        return x.code || x.id;
      }));
      setPartners(function (prev) {
        return [stampSaved(_objectSpread(_objectSpread({}, form), {}, {
          id: nextId,
          name: form.name,
          ceo: form.ceo,
          phone: form.phone,
          addr: [form.addr, form.addrDetail].filter(Boolean).join(" "),
          mgr: form.mgrName || "—",
          kind: form.kind,
          payment: form.payment,
          biz: form.biz
        }))].concat(_toConsumableArray(prev));
      });
    }
  };
  var partnerDocCount = function partnerDocCount(p) {
    return nmCodeUsed("partner", String(p.code || p.id));
  };
  var handleDelete = function () {
    var _handleDelete = _asyncToGenerator(_regenerator().m(function _callee(p) {
      var used, r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            used = partnerDocCount(p);
            if (!used) {
              _context.n = 3;
              break;
            }
            _context.n = 1;
            return nmConfirm({
              title: "삭제할 수 없음",
              message: "\u300C".concat(p.name, "\u300D ").concat(PM.noun, "\uB294 \uB9E4\uC785\xB7\uB9E4\uCD9C \uC804\uD45C ").concat(used, "\uAC74\uC5D0 \uC0AC\uC6A9 \uC911\uC774\uB77C \uC0AD\uC81C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC804\uD45C\uB97C \uBA3C\uC800 \uBC14\uAFD4 \uC8FC\uC138\uC694"),
              confirmLabel: "확인",
              extraLabel: "내역 보기"
            });
          case 1:
            r = _context.v;
            if (!(r === "extra")) {
              _context.n = 2;
              break;
            }
            _context.n = 2;
            return nmDocList({
              title: "\u300C".concat(p.name, "\u300D \uC0AC\uC6A9 \uC804\uD45C"),
              docs: nmUsedDocs({
                partnerCode: String(p.code || p.id)
              })
            });
          case 2:
            return _context.a(2);
          case 3:
            _context.n = 4;
            return nmConfirm({
              title: PM.noun + " 삭제",
              message: "\u300C".concat(p.name, "\u300D ").concat(PM.obj, " \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?"),
              confirmLabel: "삭제",
              danger: true
            });
          case 4:
            if (_context.v) {
              _context.n = 5;
              break;
            }
            return _context.a(2);
          case 5:
            setPartners(function (prev) {
              return prev.filter(function (x) {
                return x.id !== p.id;
              });
            });
            setModalOpen(false);
            showToast("\u300C".concat(p.name, "\u300D ").concat(PM.obj, " \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4"));
          case 6:
            return _context.a(2);
        }
      }, _callee);
    }));
    function handleDelete(_x) {
      return _handleDelete.apply(this, arguments);
    }
    return handleDelete;
  }();
  var handleBulkDelete = function () {
    var _handleBulkDelete = _asyncToGenerator(_regenerator().m(function _callee2() {
      var blocked, r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!(checked.size === 0)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            blocked = partners.filter(function (p) {
              return checked.has(p.id) && partnerDocCount(p) > 0;
            });
            if (!blocked.length) {
              _context2.n = 4;
              break;
            }
            _context2.n = 2;
            return nmConfirm({
              title: "삭제할 수 없음",
              message: "".concat(blocked.map(function (p) {
                return "「" + p.name + "」";
              }).join(", "), " \u2014 \uB9E4\uC785\xB7\uB9E4\uCD9C \uC804\uD45C\uC5D0 \uC0AC\uC6A9 \uC911\uC778 \uAC70\uB798\uCC98\uAC00 \uD3EC\uD568\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uD574\uB2F9 \uAC70\uB798\uCC98\uB97C \uC120\uD0DD \uD574\uC81C\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."),
              confirmLabel: "확인",
              extraLabel: "내역 보기"
            });
          case 2:
            r = _context2.v;
            if (!(r === "extra")) {
              _context2.n = 3;
              break;
            }
            _context2.n = 3;
            return nmDocList({
              title: "사용 중인 전표",
              docs: blocked.flatMap(function (p) {
                return nmUsedDocs({
                  partnerCode: String(p.code || p.id)
                });
              })
            });
          case 3:
            return _context2.a(2);
          case 4:
            _context2.n = 5;
            return nmConfirm({
              title: "선택 삭제",
              message: "\uC120\uD0DD\uD55C ".concat(checked.size, "\uAC1C ").concat(PM.noun, " \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),
              confirmLabel: "삭제",
              danger: true
            });
          case 5:
            if (_context2.v) {
              _context2.n = 6;
              break;
            }
            return _context2.a(2);
          case 6:
            setPartners(function (prev) {
              return prev.filter(function (p) {
                return !checked.has(p.id);
              });
            });
            showToast("".concat(checked.size, "\uAC1C ").concat(PM.noun, " \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4"));
            setChecked(new Set());
          case 7:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    function handleBulkDelete() {
      return _handleBulkDelete.apply(this, arguments);
    }
    return handleBulkDelete;
  }();
  return React.createElement("div", {
    className: "layout"
  }, React.createElement(Sidebar, {
    active: "partners"
  }), React.createElement("div", {
    className: "main"
  }, React.createElement(TopBar, null), tab === "활동" && window.ActivityApp ? React.createElement(window.ActivityApp, {
    embedded: true,
    onView: setTab
  }) : React.createElement("div", {
    className: "content ".concat(cc.cfg ? "is-cfg-mode" : "")
  }, React.createElement("header", {
    className: "page-head"
  }, React.createElement("div", {
    className: "page-head-l"
  }, React.createElement("h1", {
    className: "page-title"
  }, "\uAC70\uB798\uCC98"), React.createElement("button", {
    type: "button",
    className: "btn-primary title-add",
    disabled: cc.cfg,
    title: cc.cfg ? "화면 설정 중에는 사용할 수 없습니다" : undefined,
    onClick: function onClick() {
      if (cc.cfg) return;
      openNew();
    }
  }, I.plus, " \uC2E0\uADDC ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F2")), cc.views.length > 0 ? function () {
    var av = cc.views.find(function (v) {
      return v.code === cc.activeView;
    });
    return React.createElement("div", {
      className: "active-view-wrap"
    }, React.createElement("button", {
      type: "button",
      className: "active-view ".concat(av ? "" : "is-none"),
      title: "\uD654\uBA74 \uC120\uD0DD",
      onClick: function onClick() {
        return setViewPickOpen(function (o) {
          return !o;
        });
      }
    }, React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      width: "14",
      height: "14"
    }, React.createElement("path", {
      d: "M4 7l8-3 8 3-8 3-8-3z",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), React.createElement("path", {
      d: "M4 12l8 3 8-3M4 17l8 3 8-3",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    })), av ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "active-view-code"
    }, av.code), React.createElement("span", {
      className: "active-view-name"
    }, av.name)) : React.createElement("span", {
      className: "active-view-name"
    }, "\uD654\uBA74 \uC120\uD0DD"), React.createElement("span", {
      className: "active-view-caret"
    }, I.chevron)), viewPickOpen ? React.createElement(React.Fragment, null, React.createElement("div", {
      className: "vpm-scrim",
      onClick: function onClick() {
        return setViewPickOpen(false);
      }
    }), React.createElement("div", {
      className: "vpm-menu active-view-menu"
    }, React.createElement("div", {
      className: "vpm-menu-h"
    }, "\uD654\uBA74 \uC120\uD0DD"), React.createElement("div", {
      className: "vpm-list"
    }, cc.views.map(function (v) {
      return React.createElement("button", {
        key: v.code,
        type: "button",
        className: "vpm-item vpm-pick ".concat(v.code === cc.activeView ? "is-on" : ""),
        onClick: function onClick() {
          cc.applyView(v.code);
          setViewPickOpen(false);
        }
      }, React.createElement("span", {
        className: "vpm-code"
      }, v.code), React.createElement("span", {
        className: "vpm-name"
      }, v.name), v.code === cc.activeView ? React.createElement("span", {
        className: "vpm-dot"
      }) : null);
    })))) : null);
  }() : null), React.createElement("div", {
    className: "page-actions"
  }, React.createElement(ViewPresetMenu, {
    views: cc.views,
    activeCode: cc.activeView,
    enabled: cc.cfg,
    onApply: cc.applyView,
    onSaveNew: function onSaveNew() {
      return setSaveOpen(true);
    },
    onOverwrite: function onOverwrite(c) {
      return setOwCode(c);
    },
    onRename: function onRename(c) {
      return setRenameCode(c);
    },
    onDelete: function onDelete(c) {
      return setDelCode(c);
    }
  }), cc.cfg ? React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    title: "\uAE30\uBCF8 \uC5F4\xB7\uC21C\uC11C\xB7\uB108\uBE44\uB85C \uB418\uB3CC\uB9AC\uAE30",
    onClick: function onClick() {
      return setListResetAsk(true);
    }
  }, "\uCD08\uAE30\uD654") : null, React.createElement("button", {
    type: "button",
    className: "btn-ghost ".concat(cc.cfg ? "is-on-cfg" : ""),
    onClick: function onClick() {
      if (cc.cfg) finishListCfg();else enterListCfg();
    }
  }, React.createElement(CfgLabel, {
    on: cc.cfg
  })), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    disabled: cc.cfg,
    onClick: function onClick() {
      if (!cc.cfg) exportExcel();
    }
  }, I.download, " excel"), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    disabled: cc.cfg,
    onClick: function onClick() {
      if (!cc.cfg) setImportOpen(true);
    }
  }, I.upload, " \uC5D1\uC140 \uC77C\uAD04 \uB4F1\uB85D"))), window.ActivityApp ? React.createElement("div", {
    className: "view-row"
  }, React.createElement("div", {
    className: "view-tabs"
  }, PARTNER_TABS.map(function (v) {
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "view-tab ".concat(tab === v ? "is-on" : "", " ").concat(cc.cfg ? "is-disabled" : ""),
      disabled: cc.cfg,
      onClick: function onClick() {
        if (!cc.cfg) setTab(v);
      }
    }, v);
  }))) : null, React.createElement("div", {
    className: "toolbar tb-one"
  }, React.createElement("div", {
    className: "list-search"
  }, React.createElement("span", {
    className: "ls-icon"
  }, I.search), React.createElement("input", {
    type: "text",
    value: qIn.value,
    onChange: qIn.onChange,
    onKeyDown: qIn.onKeyDown,
    placeholder: nmSearchHint(cc.visibleCols)
  })), React.createElement("div", {
    className: "tb-meta"
  }, checked.size > 0 ? function () {
    var sel = partners.filter(function (p) {
      return checked.has(p.id);
    });
    var act = sel.filter(function (p) {
        return !p.stopped;
      }).length,
      stp = sel.length - act;
    return React.createElement(React.Fragment, null, React.createElement("span", {
      className: "tb-sel"
    }, checked.size, "\uACF3 \uC120\uD0DD"), act ? React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-sm",
      onClick: function onClick() {
        return setStopped(true);
      }
    }, "\uC0AC\uC6A9\uC911\uC9C0", stp ? " (".concat(act, ")") : "") : null, stp ? React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-sm",
      onClick: function onClick() {
        return setStopped(false);
      }
    }, "\uC0AC\uC6A9\uC911\uC73C\uB85C", act ? " (".concat(stp, ")") : "") : null, React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-danger btn-sm",
      onClick: handleBulkDelete
    }, I.trash, " \uC120\uD0DD \uC0AD\uC81C"));
  }() : React.createElement("div", {
    className: "use-seg",
    role: "group",
    "aria-label": "\uC0AC\uC6A9 \uC5EC\uBD80"
  }, [["사용중", partners.length - stopCnt], ["사용중지", stopCnt], ["전체", partners.length]].map(function (_ref12) {
    var _ref13 = _slicedToArray(_ref12, 2),
      k = _ref13[0],
      n = _ref13[1];
    return React.createElement("button", {
      key: k,
      type: "button",
      className: useView === k ? "is-on" : "",
      "aria-pressed": useView === k,
      onClick: function onClick() {
        setUseView(k);
        setChecked(new Set());
      }
    }, k, " ", React.createElement("span", {
      className: "num"
    }, n));
  }))), React.createElement("button", {
    type: "button",
    className: "period-search",
    disabled: cc.cfg,
    title: cc.cfg ? "화면 설정 중에는 사용할 수 없습니다" : undefined,
    onClick: function onClick() {
      if (cc.cfg) return;
      setSearchOpen(true);
    }
  }, I.search, " \uC870\uAC74 \uAC80\uC0C9"), React.createElement("div", {
    className: "tb-break"
  }), React.createElement(SearchCondChips, {
    items: searchFields.map(function (f) {
      return {
        key: f.key,
        label: f.label,
        value: cond[f.key]
      };
    }),
    onClear: function onClear() {
      setCond({});
      setDcond({});
    }
  })), pagerEl("is-top"), React.createElement("div", {
    className: "table-card",
    style: {
      "--cols-template": "84px " + displayCols.map(function (c) {
        return cc.cfg && c.hidden ? "110px" : tmpW[c.key] ? tmpW[c.key] + "px" : String(c.width).replace(/minmax\(\s*([\d.]+px)\s*,[^)]*\)/, "$1");
      }).join(" ") + " 56px",
      "--row-min": "max-content"
    }
  }, cc.cfg ? React.createElement("div", {
    className: "cfg-hint"
  }, React.createElement("button", {
    type: "button",
    className: "cfg-reset",
    onClick: cc.resetCols
  }, "\u21BA \uAE30\uBCF8\uAC12")) : null, cc.cfg && colPop ? function () {
    var pc = cc.allCols.find(function (c) {
      return c.key === colPop.key;
    });
    return React.createElement(ColCfgPopover, {
      col: pc,
      x: colPop.x,
      y: colPop.y,
      onAddNew: function onAddNew() {
        return setAddColOpen(true);
      },
      onRename: cc.renameCol,
      onToggle: cc.toggleCol,
      onRemove: cc.removeCol,
      onEdit: function onEdit(def) {
        return setEditCol(def);
      },
      onClose: function onClose() {
        return setColPop(null);
      }
    });
  }() : null, React.createElement("div", {
    className: "t-scroll"
  }, React.createElement("div", {
    className: "t-row t-head"
  }, React.createElement("div", {
    className: "tc-check"
  }, React.createElement("button", {
    type: "button",
    className: "cbx ".concat(allChecked ? "is-on" : ""),
    "aria-label": "\uC804\uCCB4 \uC120\uD0DD",
    onClick: toggleAll
  }, allChecked ? I.check : null)), displayCols.map(function (c) {
    return React.createElement("div", {
      key: c.key,
      className: "tc tc-".concat(c.key, " ck-").concat(c.kind, " ").concat(cc.cfg ? "th-drag is-cfg" : "", " ").concat(cc.cfg && c.hidden ? "is-colhidden" : ""),
      draggable: cc.cfg,
      onClick: cc.cfg ? function (e) {
        return openColPop(e, c);
      } : undefined,
      onDragStart: function onDragStart() {
        dragKey.current = c.key;
      },
      onDragOver: function onDragOver(e) {
        if (cc.cfg) e.preventDefault();
      },
      onDrop: function onDrop(e) {
        if (!cc.cfg) return;
        e.preventDefault();
        cc.moveCol(dragKey.current, c.key);
        dragKey.current = null;
      }
    }, c.label, React.createElement("span", {
      className: "th-resize",
      onMouseDown: function onMouseDown(e) {
        return startResize(e, c);
      },
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      draggable: false
    }));
  }), React.createElement("div", {
    className: "tc tc-act"
  })), filtered.length === 0 ? React.createElement("div", {
    className: "t-empty"
  }, "\uC870\uAC74\uC5D0 \uB9DE\uB294 ", PM.noun, PM.sbj.slice(PM.noun.length), " \uC5C6\uC2B5\uB2C8\uB2E4", React.createElement("button", {
    type: "button",
    className: "btn-link",
    onClick: function onClick() {
      setQuery("");
      setCond({});
    }
  }, "\uD544\uD130 \uCD08\uAE30\uD654")) : null, paged.map(function (p, rowIdx) {
    var on = checked.has(p.id);
    return React.createElement("div", {
      key: p.id,
      role: "button",
      tabIndex: 0,
      className: "t-row ".concat(on ? "is-checked" : "", " ").concat(isRecent(p) ? "row-new" : "", " ").concat(p.stopped ? "is-stopped" : ""),
      onClick: function onClick() {
        return openEdit(p);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          openEdit(p);
        }
      }
    }, React.createElement("div", {
      className: "tc-check",
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      onMouseDown: function onMouseDown(e) {
        e.preventDefault();
        rowDrag.current = {
          val: !on
        };
        toggle(p.id);
      },
      onMouseEnter: function onMouseEnter() {
        var d = rowDrag.current;
        if (d && checked.has(p.id) !== d.val) toggle(p.id);
      }
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(on ? "is-on" : "", " ").concat(isRecent(p) ? "cbx-new" : ""),
      "aria-label": "\uC120\uD0DD"
    }, on ? I.check : null), isRecent(p) ? React.createElement("span", {
      className: "new-flag",
      title: "\uC624\uB298 \uC785\uB825\xB7\uC218\uC815\uD55C \uAC74"
    }, "\uCD5C\uADFC\uC791\uC131") : null), displayCols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: "tc tc-".concat(c.key, " ck-").concat(c.kind, " ").concat(cc.cfg && c.hidden ? "is-colhidden" : "")
      }, c.isCustom && (c.def.source === "순번" || c.def.slot === "순번") ? React.createElement("span", {
        className: "tc-val is-mono"
      }, (Math.min(page, pageCount) - 1) * PAGE_SIZE + rowIdx + 1) : c.isCustom && (c.def.source === "인쇄" || c.def.slot === "인쇄") ? React.createElement("button", {
        type: "button",
        className: "btn-ghost btn-sm",
        onClick: function onClick(e) {
          e.stopPropagation();
          printPartner(p);
        }
      }, "\uC778\uC1C4") : c.isCustom ? React.createElement("span", {
        className: "tc-val"
      }, calcFlatCol(c.def, p, SRC_COLUMNS) || "") : c.kind === "chip" && c.key === "kind" ? React.createElement("span", {
        className: "kind-chip k-".concat(p.kind)
      }, p.kind) : c.kind === "name" ? React.createElement("span", {
        className: "ln-text"
      }, p.name, p.stopped ? React.createElement("span", {
        className: "stop-chip"
      }, "\uC0AC\uC6A9\uC911\uC9C0") : null) : React.createElement("span", {
        className: "tc-val"
      }, (c.key === "code" ? p.code || p.id : p[c.key] === "—" ? "" : p[c.key]) || ""));
    }));
  }))), pagerEl("is-bot"))), importOpen && window.ImportWizard ? React.createElement(window.ImportWizard, {
    open: true,
    adapter: importAdapter,
    list: partners,
    setList: setPartners,
    onClose: function onClose() {
      return setImportOpen(false);
    }
  }) : null, React.createElement(PartnerModal, {
    open: modalOpen,
    existingCodes: [].concat(_toConsumableArray(partners.map(function (p) {
      return p.id;
    })), _toConsumableArray(nmSharedCodes().filter(function (c) {
      return !partners.some(function (p) {
        return String(p.id) === c;
      });
    }))),
    initial: editing ? _objectSpread(_objectSpread({}, editing), {}, {
      id: editing.id,
      code: editing.code || editing.id,
      mgrName: editing.mgrName || editing.mgr || ""
    }) : null,
    formLayout: t.formLayout,
    afterSave: t.afterSave,
    setAfterSave: function setAfterSave(v) {
      return setTweak("afterSave", v);
    },
    showHelper: t.showHelper,
    onSave: handleSave,
    onDelete: handleDelete,
    onClose: function onClose() {
      return setModalOpen(false);
    },
    setToast: showToast
  }), listDonePrompt ? function () {
    var av = cc.views.find(function (v) {
      return v.code === cc.activeView;
    });
    return React.createElement("div", {
      className: "modal-root",
      role: "dialog",
      "aria-modal": "true",
      style: {
        zIndex: 95
      }
    }, React.createElement("div", {
      className: "modal-scrim",
      onClick: cancelListCfg
    }), React.createElement("div", {
      className: "modal modal-confirm confirm-modal"
    }, React.createElement("div", {
      className: "confirm-body"
    }, React.createElement("h2", {
      className: "confirm-title"
    }, "\uD654\uBA74 \uC124\uC815 \uC800\uC7A5"), React.createElement("p", {
      className: "confirm-msg"
    }, av ? React.createElement(React.Fragment, null, "\uD604\uC7AC \uC801\uC6A9\uB41C \uC591\uC2DD: ", React.createElement("b", null, av.code, " \"", av.name, "\""), React.createElement("br", null)) : React.createElement(React.Fragment, null, "\uD604\uC7AC \uC801\uC6A9\uB41C \uC800\uC7A5 \uC591\uC2DD\uC774 \uC5C6\uC2B5\uB2C8\uB2E4", React.createElement("br", null)), "\uBCC0\uACBD\uD55C \uD654\uBA74 \uC124\uC815\uC744 \uC5B4\uB5BB\uAC8C \uC800\uC7A5\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?")), React.createElement("footer", {
      className: "modal-foot"
    }, React.createElement("div", {
      className: "ff-left"
    }), React.createElement("div", {
      className: "ff-right"
    }, React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: cancelListCfg
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        setListDonePrompt(false);
        cc.setCfg(false);
        if (av) cc.overwriteView(av.code);
      }
    }, "\uD604\uC7AC \uC591\uC2DD\uC5D0 \uC801\uC6A9"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      onClick: function onClick() {
        setListDonePrompt(false);
        cc.setCfg(false);
        setSaveOpen(true);
      }
    }, "\uC2E0\uADDC \uC800\uC7A5")))));
  }() : null, React.createElement(ConfirmModal, {
    open: listResetAsk,
    title: "\uD654\uBA74 \uCD08\uAE30\uD654",
    message: "\uBAA9\uB85D \uD654\uBA74\uC744 \uAE30\uBCF8 \uAD6C\uC131\uC73C\uB85C \uB418\uB3CC\uB9AC\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uCD94\uAC00\uD55C \uC5F4\xB7\uC21C\uC11C\xB7\uB108\uBE44\xB7\uC774\uB984 \uC124\uC815\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4",
    confirmLabel: "\uCD08\uAE30\uD654",
    danger: true,
    onConfirm: function onConfirm() {
      cc.resetCols();
      setTmpW({});
      setListResetAsk(false);
      showToast("기본 구성으로 되돌렸습니다");
    },
    onClose: function onClose() {
      return setListResetAsk(false);
    }
  }), React.createElement(ColPickModal, {
    open: addColOpen,
    scope: "\uAC70\uB798\uCC98",
    baseKeys: LIST_SRC_GROUPS["입력 기술키"],
    srcGroups: LIST_SRC_GROUPS,
    activeSlots: activeEntrySlots(),
    existing: (cc.allCols || []).map(function (c) {
      return {
        label: c.label
      };
    }),
    onApply: function onApply(cols) {
      return cc.addCustomMany(cols);
    },
    onClose: function onClose() {
      return setAddColOpen(false);
    }
  }), editCol ? React.createElement(AddColModal, {
    activeSlots: activeEntrySlots(),
    types: ["source", "formula", "money", "dflt"],
    srcGroups: LIST_SRC_GROUPS,
    initial: editCol,
    existing: (cc.customCols || []).map(function (c) {
      return {
        code: c.code,
        label: c.label,
        type: c.type,
        slot: c.slot
      };
    }),
    onAdd: function onAdd(c) {
      if (editCol._base) cc.renameCol(editCol.key, c.label);else cc.updateCustom(editCol.key, c);
      setEditCol(null);
    },
    onClose: function onClose() {
      return setEditCol(null);
    }
  }) : null, React.createElement(SearchCondModal, {
    open: searchOpen,
    prefix: "partners",
    sub: "\uAC70\uB798\uCC98 \uC785\uB825\uD654\uBA74\uC5D0 \uC801\uC6A9\uB41C \uD56D\uBAA9\uC73C\uB85C \uAC80\uC0C9\uD569\uB2C8\uB2E4.",
    fields: searchFields.map(function (f) {
      return {
        key: f.key,
        label: f.label,
        node: React.createElement("label", {
          className: "fld",
          key: f.key
        }, React.createElement("span", {
          className: "fld-label"
        }, f.label), React.createElement("input", {
          type: "text",
          className: "fld-input",
          value: dcond[f.key] || "",
          onChange: function onChange(e) {
            return setDcond(function (c) {
              return _objectSpread(_objectSpread({}, c), {}, _defineProperty({}, f.key, e.target.value));
            });
          },
          placeholder: f.label
        }))
      };
    }),
    onReset: function onReset() {
      setDcond({});
      setCond({});
      setQuery("");
    },
    onSearch: function onSearch() {
      setCond(dcond);
      setSearchOpen(false);
    },
    onClose: function onClose() {
      return setSearchOpen(false);
    }
  }), React.createElement(SaveViewModal, {
    open: saveOpen,
    code: nextViewCode(cc.views),
    onSave: function onSave(n) {
      cc.saveView(n);
      setSaveOpen(false);
    },
    onClose: function onClose() {
      return setSaveOpen(false);
    }
  }), React.createElement(SaveViewModal, {
    open: !!renameCode,
    title: "\uD654\uBA74 \uC774\uB984 \uBCC0\uACBD",
    saveLabel: "\uBCC0\uACBD",
    initialName: (cc.views.find(function (v) {
      return v.code === renameCode;
    }) || {}).name || "",
    onSave: function onSave(n) {
      cc.renameView(renameCode, n);
      setRenameCode(null);
    },
    onClose: function onClose() {
      return setRenameCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!owCode,
    title: "\uD654\uBA74 \uB36E\uC5B4\uC4F0\uAE30",
    message: function () {
      var v = cc.views.find(function (x) {
        return x.code === owCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC9C0\uAE08 \uD654\uBA74 \uAD6C\uC131\uC73C\uB85C \uB36E\uC5B4\uC4F0\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    confirmLabel: "\uB36E\uC5B4\uC4F0\uAE30",
    onConfirm: function onConfirm() {
      cc.overwriteView(owCode);
      setOwCode(null);
    },
    onClose: function onClose() {
      return setOwCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!delCode,
    title: "\uD654\uBA74 \uC0AD\uC81C",
    danger: true,
    confirmLabel: "\uC0AD\uC81C",
    message: function () {
      var v = cc.views.find(function (x) {
        return x.code === delCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC774 \uC791\uC5C5\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4") : "";
    }(),
    onConfirm: function onConfirm() {
      cc.deleteView(delCode);
      setDelCode(null);
    },
    onClose: function onClose() {
      return setDelCode(null);
    }
  }), toast ? React.createElement("div", {
    className: "page-toast",
    role: "status"
  }, toast) : null, React.createElement(TweaksPanel, {
    title: "Tweaks"
  }, React.createElement(TweakSection, {
    label: "\uBAA8\uB2EC \uD3FC"
  }), React.createElement(TweakRadio, {
    label: "\uD3FC \uC5F4 \uC218",
    value: t.formLayout,
    options: ["1열", "2열"],
    onChange: function onChange(v) {
      return setTweak("formLayout", v);
    }
  }), React.createElement(TweakSection, {
    label: "\uC800\uC7A5 \uB3D9\uC791"
  }), React.createElement(TweakRadio, {
    label: "\uC800\uC7A5 \uD6C4",
    value: t.afterSave,
    options: AFTER_SAVE_OPTIONS,
    onChange: function onChange(v) {
      return setTweak("afterSave", v);
    }
  }), React.createElement(TweakSection, {
    label: "\uC548\uB0B4 \uBB38\uAD6C"
  }), React.createElement(TweakToggle, {
    label: "\uD544\uB4DC \uB3C4\uC6C0\uB9D0 \uD45C\uC2DC",
    value: t.showHelper,
    onChange: function onChange(v) {
      return setTweak("showHelper", v);
    }
  })));
}
var css = "\n.layout{\n  display: grid;\n  grid-template-columns: 88px 1fr;\n  min-height: 100vh;\n  background: var(--bg);\n}\n\n/* \u2500\u2500 Sidebar \u2500\u2500 */\n.sidebar{\n  position: sticky; top: 0; align-self: start;\n  height: 100vh;\n  background: var(--card);\n  border-right: 1px solid var(--line);\n  display: flex; flex-direction: column; align-items: center;\n  padding: 22px 0 24px; gap: 14px;\n}\n.sb-logo{ width:44px; height:44px; display:grid; place-items:center; text-decoration:none; }\n.sb-nav{ flex:1; margin-top:22px; display:flex; flex-direction:column; gap:6px; width:100%; padding:0 14px; }\n.sb-item{\n  appearance:none; cursor:pointer; background:transparent; border:0;\n  display:flex; flex-direction:column; align-items:center; gap:4px;\n  width:100%; padding:11px 6px; border-radius:14px;\n  color: var(--ink-3);\n  transition: background .15s, color .15s;\n  position:relative;\n}\n.sb-item:hover{ background: var(--card-2); color: var(--ink); }\n.sb-item.is-active{ background: var(--ink); color: var(--card); }\n.sb-item.is-active::before{\n  content:\"\"; position:absolute; left:-14px; top:50%; transform:translateY(-50%);\n  width:4px; height:22px; border-radius:0 4px 4px 0; background: var(--accent);\n}\n.sb-icon{ width:24px; height:24px; display:grid; place-items:center; }\n.sb-icon svg{ width:22px; height:22px; }\n.sb-label{ font-size:11px; font-weight:500; white-space:nowrap; }\n.sb-plus{\n  appearance:none; cursor:pointer; border:0;\n  width:48px; height:48px; border-radius:50%;\n  background: var(--accent); color:#fff;\n  display:grid; place-items:center;\n  box-shadow:\n    0 0 0 6px color-mix(in oklab, var(--accent) 14%, transparent),\n    0 12px 26px -10px color-mix(in oklab, var(--accent) 50%, transparent);\n}\n.sb-plus svg{ width:22px; height:22px; }\n\n/* \u2500\u2500 Top bar \u2500\u2500 */\n.main{ display:flex; flex-direction:column; min-width:0; }\n.content{ overflow: visible; }\n.topbar{\n  position:sticky; top:0; z-index:5;\n  background: rgba(248,248,248,.85);\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--line-soft);\n  padding: 18px clamp(20px, 3vw, 40px);\n  display:flex; align-items:center; gap:18px;\n}\n.bread{ display:flex; align-items:center; gap:8px; font-size:13.5px; color: var(--ink-3); }\n.bd-item{ text-decoration:none; color: var(--ink-2); }\n.bd-item:hover{ color: var(--ink); }\n.bd-item.is-current{ color: var(--ink); font-weight:600; }\n.bd-sep{ color: var(--ink-3); }\n.topbar-right{ margin-left:auto; }\n.user-pill{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:10px;\n  background: var(--card); border:1px solid var(--line);\n  border-radius:999px; padding: 5px 14px 5px 5px; height:44px;\n}\n.user-av{ width:34px; height:34px; border-radius:50%; background: var(--ink); color:#fff;\n         display:grid; place-items:center; font-weight:700; font-size:13px; }\n.user-name{ font-size:14px; font-weight:500; }\n.user-chev{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.user-chev svg{ width:16px; height:16px; }\n\n/* \u2500\u2500 Content \u2500\u2500 */\n.content{\n  padding: 24px clamp(20px, 3vw, 40px) 60px;\n  width:100%; max-width: 1640px;\n  display:flex; flex-direction:column; gap:16px;\n}\n.page-head{\n  display:flex; align-items:flex-end; justify-content:space-between; gap:18px; flex-wrap:wrap;\n}\n.page-head-l{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }\n.title-add{ height:38px; }\n.btn-ghost:disabled, .btn-primary:disabled, .period-search:disabled{ opacity:.45; cursor:not-allowed; }\n.active-view{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px 0 12px; border-radius:999px; background:var(--accent-soft); color:var(--accent-ink); border:1px solid color-mix(in oklab, var(--accent) 30%, transparent); cursor:pointer; }\n.active-view:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--accent-soft)); }\n.active-view.is-none{ background:var(--card); color:var(--ink-3); border-style:dashed; }\n.active-view-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; }\n.active-view-name{ font:600 13px Inter,\"Noto Sans KR\",sans-serif; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.active-view-caret{ display:grid; place-items:center; color:currentColor; opacity:.7; }\n.active-view-caret svg{ width:14px; height:14px; }\n.active-view-wrap{ position:relative; display:inline-block; }\n.active-view-menu{ left:0; right:auto; }\n.active-view-menu .vpm-pick{ width:100%; }\n.page-title{\n  font-family:\"Noto Sans KR\",Inter,\"Noto Sans KR\",sans-serif;\n  font-weight:700; font-size:30px; letter-spacing:-.02em; margin:0;\n}\n.page-sub{ font-size:13.5px; color: var(--ink-3); margin-top:4px; }\n.page-sub b{ color: var(--ink); font-weight:600; }\n.page-actions{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }\n.use-seg{ display:inline-flex; gap:2px; padding:2px; border-radius:8px; background:#F1F1F1; margin-left:8px; }\n.use-seg button{ appearance:none; border:0; background:transparent; height:26px; padding:0 10px; border-radius:6px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; cursor:pointer; }\n.use-seg button.is-on{ background:#fff; color:#111; box-shadow:0 1px 2px rgba(0,0,0,.08); }\n.use-seg .num{ margin-left:3px; color:#9A9A9A; font-variant-numeric:tabular-nums; }\n.t-row.is-stopped:not(.t-head) .tc-val, .t-row.is-stopped:not(.t-head) .ln-text{ color:#9A9A9A; }\n.stop-chip{ display:inline-block; margin-left:6px; padding:1px 6px; border-radius:4px; background:#EDEDED; color:#6B6B6B; font-size:11px; font-weight:500; vertical-align:1px; }\n/* \u2500\u2500 Buttons \u2500\u2500 */\n.btn-primary, .btn-ghost{ white-space:nowrap; flex:none; }\n.btn-primary{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:8px;\n  background: var(--ink); color: var(--card);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 16px; height: 40px;\n  border-radius: 10px;\n  transition: background .15s, transform .12s;\n}\n.btn-primary:hover{ background: #2A2A2A; transform: translateY(-1px); }\n.btn-primary svg{ width:16px; height:16px; }\n\n.btn-ghost{\n  appearance:none; cursor:pointer;\n  background: var(--card); color: var(--ink-2);\n  border: 1px solid var(--line);\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 14px; height: 40px;\n  border-radius: 10px;\n  display:inline-flex; align-items:center; gap:7px;\n  transition: background .15s, color .15s, border-color .15s;\n}\n.btn-ghost:hover{ background: var(--card-2); color: var(--ink); border-color: rgba(17,17,17,.22); }\n.btn-ghost svg{ width:16px; height:16px; }\n.btn-sm{ height: 32px; padding: 0 10px; font-size: 12.5px; }\n.btn-danger{ color: var(--bad); }\n.btn-danger:hover{\n  background: color-mix(in oklab, var(--bad) 10%, var(--card));\n  color: var(--bad);\n  border-color: color-mix(in oklab, var(--bad) 30%, var(--line));\n}\n.btn-find{ height: 42px; }\n.btn-link{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  color: var(--ink); text-decoration: underline; text-underline-offset: 3px;\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif;\n  margin-left: 8px;\n}\n\n/* \u2500\u2500 Period bar \u2500\u2500 */\n.modal-newitem{ width: min(560px, 100%); }\n.ni-body{ padding: 20px 26px 8px; }\n.ni-grid{ display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px 16px; }\n.tb-one{ flex-wrap:wrap; }\n.tb-one .list-search{ flex:1; min-width:200px; }\n.tb-one .period-search{ margin-left:0; }\n.tb-break{ flex-basis:100%; height:0; margin:-5px 0; }\n.tb-one .sc-chips{ font-size:12px; }\n.period-bar{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:10px 14px; }\n.period-search{ margin-left:auto; display:inline-flex; align-items:center; gap:6px; height:32px; padding:0 14px; border-radius:9px; border:0; background:var(--accent); color:#fff; font:600 13px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; }\n.period-search:hover{ background:var(--accent-ink); }\n.period-search svg{ width:15px; height:15px; }\n\n/* \u2500\u2500 Toolbar \u2500\u2500 */\n.toolbar{\n  display:flex; align-items:center; gap:12px; flex-wrap: wrap;\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  padding: 10px 14px;\n}\n.list-search{\n  flex: 1; min-width: 260px;\n  display:flex; align-items:center; gap:10px;\n  background: var(--bg-2);\n  border: 1px solid transparent;\n  border-radius: 10px;\n  padding: 0 14px; height: 42px;\n}\n.list-search:focus-within{ background: #fff; border-color: var(--ink); }\n.ls-icon{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.ls-icon svg{ width:18px; height:18px; }\n.list-search input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  height:100%; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.list-search input::placeholder{ color: rgba(17,17,17,.32); font-weight:400; }\n\n.tb-meta{\n  margin-left: auto;\n  display:flex; align-items:center; gap:12px;\n  font-size: 12.5px; color: var(--ink-3);\n}\n.tb-meta b{ color: var(--ink); font-weight: 600; }\n.tb-sel{ color: var(--ink); font-weight: 500; padding-left: 10px; border-left: 1px solid var(--line); }\n\n/* \u2500\u2500 Table \u2500\u2500 */\n.table-card{\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  overflow: visible;\n  margin-right: calc(-1 * clamp(20px, 3vw, 40px));\n  border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 0;\n}\n.t-scroll{ overflow: visible; padding-right: 1px; }\n.table-card{ width: max-content; min-width: 100%; flex: none; max-width: none; }\n.pager{ display:flex; align-items:center; justify-content:center; gap:12px; padding:12px 0 4px; }\n.pager.is-top{ padding:0 0 8px; justify-content:flex-end; }\n.pager-info{ font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.t-scroll .t-row{ min-width: 100%; width: var(--row-min, auto); }\n.t-scroll::-webkit-scrollbar{ height: 10px; }\n.t-scroll::-webkit-scrollbar-thumb{ background: rgba(0,0,0,.22); border-radius: 6px; }\n.t-scroll::-webkit-scrollbar-track{ background: rgba(0,0,0,.05); }\n.t-row{\n  cursor:pointer; text-align:left;\n  display: grid;\n  grid-template-columns: var(--cols-template, 84px minmax(180px, 1.6fr) 90px 130px minmax(220px, 2fr) 100px 56px);\n  align-items: center;\n  gap: 12px;\n  padding: 7px 16px;\n  border-bottom: 1px solid var(--line-soft);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  transition: background .12s;\n  outline: 0;\n}\n.t-row:last-child{ border-bottom: 0; }\n.t-row:hover{ background: var(--card-2); }\n.t-row:focus-visible{ background: var(--card-2); box-shadow: inset 3px 0 0 var(--accent); }\n.t-row.is-checked{ background: color-mix(in oklab, var(--accent-soft) 28%, var(--card)); }\n\n.t-row.t-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size:12px; font-weight:600; letter-spacing:0; text-transform:none;\n  color: var(--ink-3); cursor: default;\n  padding: 11px 18px;\n}\n.t-row.t-head:hover{ background: var(--card-2); }\n.t-row.t-head .tc, .t-row.t-head .tc-val{ font-family:Inter,\"Noto Sans KR\",sans-serif !important; font-size:12px !important; font-weight:600; letter-spacing:0; color:var(--ink-3); }\n\n.tc-check{ display:flex; align-items:center; justify-content:center; gap:5px; overflow:hidden; }\n.tc-check .cbx{ flex:none; }\n.new-flag{ flex:none; }\n.table-card .t-row > *{ align-self: stretch; display: flex; align-items: center; }\n.table-card .t-row > *:not(:last-child){ border-right: 1px solid var(--line-soft); }\n.table-card .t-row .tc > *{ min-width: 0; }\n.table-card .t-row .tc[style*=\"text-align: right\"]{ justify-content: flex-end; }\n.t-row.row-new{ box-shadow: inset 3px 0 0 var(--accent); background: color-mix(in oklab, var(--accent-soft) 14%, var(--card)); }\n.new-flag{ display:inline-block; white-space: nowrap; font: 700 9.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing: .2px; color: var(--accent-ink); background: var(--accent-soft); border: 1px solid color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius: 5px; padding: 1px 4px; }\n.cbx.cbx-new{ border-color: var(--accent); box-shadow: 0 0 0 2px color-mix(in oklab, var(--accent-soft) 60%, transparent); }\n.tc{ min-width: 0; overflow: hidden; white-space: normal; overflow-wrap: anywhere; word-break: break-word; }\n.tc-val{ overflow:hidden; white-space:normal; overflow-wrap:anywhere; display:inline-block; max-width:100%; }\n.table-card .t-row{ align-items: stretch; }\n.table-card .t-row > *{ padding-top: 6px; padding-bottom: 6px; }\n.t-row.t-head .tc{ white-space: nowrap; position: relative; }\n\n.ck-name .ln-text{ font-weight: 600; color: var(--ink); }\n.ck-text{ color: var(--ink-2); }\n.ck-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 13.5px; color: var(--ink-2); font-variant-numeric: tabular-nums; }\n.ck-muted{ color: var(--ink-3); font-size: 13px; }\n.ck-chip .kind-chip{ display: inline-grid; }\n.cbx{\n  appearance:none; cursor:pointer;\n  width: 20px; height: 20px; border-radius: 6px;\n  border: 1.5px solid rgba(17,17,17,.28);\n  background: var(--card);\n  display:grid; place-items:center;\n  color: var(--card);\n  transition: background .15s, border-color .15s;\n}\n.cbx.is-on{ background: var(--ink); border-color: var(--ink); }\n.cbx svg{ width:12px; height:12px; }\n\n.tc-name{ display:flex; align-items:center; gap:10px; min-width:0; }\n.ln-text{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight: 600; color: var(--ink); }\n.kind-chip{\n  display: inline-grid; place-items:center;\n  padding: 3px 9px; border-radius: 999px;\n  font-size: 10.5px; letter-spacing:0; font-weight: 600;\n  flex: none;\n}\n.kind-chip.k-\uB0A9\uD488\uCC98{ background: color-mix(in oklab, var(--accent) 18%, transparent); color: var(--accent-ink); }\n.kind-chip.k-\uB9E4\uC785\uCC98{ background: #E5DDEF; color: #5A4E68; }\n.kind-chip.k-\uB458\uB2E4  { background: rgba(17,17,17,.08); color: var(--ink); }\n\n.tc-act{ display:flex; align-items:center; justify-content:flex-end; }\n\n.iconbtn{\n  appearance:none; cursor:pointer; border:0;\n  width: 32px; height: 32px; border-radius: 8px;\n  background: transparent; color: var(--ink-3);\n  display:grid; place-items:center;\n  transition: background .15s, color .15s;\n}\n.iconbtn:hover{ background: var(--bg-2); color: var(--ink); }\n.iconbtn:disabled{ opacity: .35; cursor: default; }\n.iconbtn:disabled:hover{ background: transparent; color: var(--ink-3); }\n.iconbtn svg{ width: 18px; height: 18px; }\n.iconbtn-sm{ width: 26px; height: 26px; border-radius: 6px; }\n.iconbtn-sm svg{ width: 16px; height: 16px; }\n\n/* \u2500\u2500 Column settings modal \u2500\u2500 */\n.modal-sm{ width: min(520px, 100%); }\n.col-list{\n  padding: 8px 26px 8px;\n  overflow-y: auto;\n  flex: 1;\n  display: flex; flex-direction: column;\n}\n.col-row{\n  display: grid;\n  grid-template-columns: 22px 1fr auto auto;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 4px;\n  border-bottom: 1px dashed var(--line-soft);\n  color: var(--ink-2);\n}\n.col-row:last-child{ border-bottom: 0; }\n.col-handle{\n  width: 22px; height: 22px; color: var(--ink-3);\n  display: grid; place-items: center;\n  opacity: .6;\n}\n.col-handle svg{ width: 18px; height: 18px; }\n.col-name{\n  font-size: 14.5px; color: var(--ink);\n  display: inline-flex; align-items: center; gap: 8px;\n}\n.col-row:not(.is-on) .col-name{ color: var(--ink-3); }\n.col-lock{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size: 10px; letter-spacing:0;\n  background: rgba(17,17,17,.06); color: var(--ink-3);\n  padding: 2px 7px; border-radius: 999px; text-transform: uppercase;\n}\n.col-order{ display:flex; gap: 2px; }\n\n.switch{\n  appearance:none; cursor:pointer; border:0;\n  width: 38px; height: 22px; border-radius: 999px;\n  background: rgba(17,17,17,.18);\n  position: relative;\n  transition: background .15s;\n  padding: 0;\n}\n.switch:hover{ background: rgba(17,17,17,.28); }\n.switch.is-on{ background: var(--ink); }\n.switch:disabled{ opacity: .4; cursor: default; }\n.switch-knob{\n  position: absolute;\n  top: 2px; left: 2px;\n  width: 18px; height: 18px; border-radius: 50%;\n  background: var(--card);\n  box-shadow: 0 1px 2px rgba(17,17,17,.18);\n  transition: transform .18s cubic-bezier(.2,.7,.3,1);\n}\n.switch.is-on .switch-knob{ transform: translateX(16px); }\n\n.ff-v{ color: var(--ink); font-weight: 500; font-size: 13px; }\n\n.t-empty{\n  padding: 60px 24px;\n  text-align: center;\n  color: var(--ink-3);\n  font-size: 14px;\n}\n\n/* \u2500\u2500 Modal \u2500\u2500 */\n.modal-root{\n  position: fixed; inset: 0; z-index: 50;\n  display: grid; place-items: center;\n  padding: clamp(16px, 4vw, 40px);\n}\n.modal-scrim{\n  position: absolute; inset: 0;\n  background: rgba(17,17,17,.42);\n  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);\n  animation: scrimIn .18s ease-out;\n}\n@keyframes scrimIn{ from { opacity: 0; } }\n\n.modal{\n  position: relative;\n  width: min(960px, 100%);\n  max-height: calc(100vh - 80px);\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  box-shadow: 0 40px 80px -20px rgba(17,17,17,.28);\n  display: flex; flex-direction: column;\n  overflow: hidden;\n  animation: modalIn .22s cubic-bezier(.2,.7,.3,1);\n}\n@keyframes modalIn{ from { opacity: 0; transform: translateY(10px) scale(.985); } }\n\n.modal-head{\n  display:flex; align-items:flex-start; justify-content:space-between; gap:12px;\n  padding: 22px 26px 18px;\n  border-bottom: 1px solid var(--line-soft);\n}\n.modal-title{\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700;\n  font-size: 22px; letter-spacing:-.015em; margin: 0;\n}\n.modal-sub{ font-size: 12.5px; color: var(--ink-3); margin-top: 4px; }\n.req{ color: var(--accent); font-weight: 700; margin-left: 2px; }\n.modal-head-actions{ display:flex; align-items:center; gap: 8px; }\n.modal-close{\n  appearance:none; cursor:pointer; border:0;\n  width: 36px; height: 36px; border-radius: 10px;\n  background: transparent; color: var(--ink-2);\n  display: grid; place-items: center;\n  transition: background .15s, color .15s;\n}\n.modal-close:hover{ background: var(--bg-2); color: var(--ink); }\n.modal-close svg{ width: 20px; height: 20px; }\n\n.modal-body{\n  padding: 20px 26px 8px;\n  display: grid;\n  gap: 22px;\n  overflow-y: auto;\n  flex: 1;\n}\n.modal-body.cols-2{ grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.modal-body.cols-1{ grid-template-columns: 1fr; }\n.fset-wide{ grid-column: 1 / -1; }\n\n.fset{ display:flex; flex-direction:column; gap:10px; }\n.fset-count{ font:400 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:none; color:var(--ink-3); margin-left:10px; }\n.xf-tag{ display:inline-block; margin-left:6px; padding:1px 6px; border-radius:4px; font:600 10px Inter,\"Noto Sans KR\",sans-serif; background:var(--card-2); color:var(--ink-3); border:1px solid var(--line); }\n.xf-tag.xf-num{ background:oklch(0.95 0.03 240); color:oklch(0.45 0.1 240); }\n.xf-tag.xf-lookup{ background:var(--accent-soft); color:var(--accent-ink); }\n.xf-tag.xf-date{ background:oklch(0.95 0.03 150); color:oklch(0.42 0.1 150); }\n.xf-add{ display:flex; gap:8px; flex-wrap:wrap; margin-top:4px; }\n.xf-slots{ margin-top:10px; padding-top:10px; border-top:1px dashed var(--line); display:flex; flex-direction:column; gap:6px; }\n.xf-row{ display:flex; align-items:center; gap:6px; flex-wrap:wrap; }\n.xf-row-h{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); width:48px; flex:none; }\n.xf-slot{ appearance:none; border:1px dashed var(--line); background:var(--card-2); color:var(--ink-3); border-radius:7px; padding:4px 10px; font:500 12px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; }\n.xf-slot:hover{ border-color:var(--accent); color:var(--accent-ink); }\n.xf-slot.is-on{ border-style:solid; background:var(--accent-soft); color:var(--accent-ink); border-color:color-mix(in oklab, var(--accent) 40%, transparent); }\n.xf-add .btn-sm:disabled{ opacity:.45; cursor:not-allowed; }\n.xf-n{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); margin-left:4px; }\n.fld-menu-wrap{ position:static; }\n.fset-grid .fld-label:has(.fld-menu-wrap){ position:relative; }\n.fset-grid .fld.is-drag{ cursor:pointer; }\n.fset-grid .fld.is-drag:hover > .fld-label{ color:var(--accent-ink); }\n.fld-label-hit{ position:absolute !important; inset:0; width:100%; height:100%; display:flex; align-items:center; justify-content:flex-end; background:transparent; border:0; padding:0; color:var(--ink-3); cursor:pointer; }\n.fset-grid .fld-label:has(.fld-menu-wrap):hover{ color:var(--accent-ink); }\n.fld-menu{ position:absolute; top:100%; left:0; margin-top:4px; z-index:70; min-width:132px; background:var(--card); border:1px solid var(--line); border-radius:10px; box-shadow:0 12px 28px rgba(0,0,0,.14); padding:5px; display:flex; flex-direction:column; }\n.fld-menu-h{ display:flex; align-items:center; gap:6px; font:600 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); padding:5px 8px 6px; border-bottom:1px solid var(--line); margin-bottom:4px; }\n.fld-menu-dot{ width:9px; height:9px; border-radius:3px; background:var(--accent); flex:none; }\n.fld-menu button{ appearance:none; border:0; background:transparent; text-align:left; padding:7px 9px; border-radius:7px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; }\n.fld-menu button:hover{ background:var(--card-2); }\n.fld-menu button.is-danger:hover{ background:color-mix(in oklab, var(--bad) 12%, transparent); color:var(--bad); }\n.hdr-rm{ appearance:none; border:0; background:transparent; color:var(--ink-3); cursor:pointer; width:16px; height:16px; display:inline-grid; place-items:center; border-radius:4px; margin-left:4px; vertical-align:middle; }\n.hdr-rm svg{ width:11px; height:11px; }\n.hdr-rm:hover{ background:var(--bad); color:#fff; }\n.cc-lookup{ position:relative; display:flex; align-items:center; }\n.cc-lookup .fld-input{ padding-right:38px; }\n.cc-lookup-btn{ position:absolute; right:6px; width:26px; height:26px; display:flex; align-items:center; justify-content:center; border:1px solid var(--line); background:#fff; border-radius:6px; color:var(--ink-3); cursor:pointer; }\n.cc-lookup-btn:hover{ border-color:var(--accent); color:var(--accent); }\n.cc-lookup-btn svg{ width:14px; height:14px; }\n.cc-codechip{ flex:none; margin-left:6px; margin-right:34px; padding:1px 6px; border-radius:6px; background:var(--accent-soft); color:var(--accent-ink); font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:10.5px; font-weight:600; white-space:nowrap; }\n.cc-sug{ position:fixed; z-index:120; background:#fff; border:1px solid var(--line); border-radius:8px; box-shadow:0 8px 24px rgba(0,0,0,.12); max-height:220px; overflow-y:auto; display:flex; flex-direction:column; padding:4px; }\n.cc-sug-item{ text-align:left; padding:7px 10px; border:0; background:none; border-radius:6px; font-size:13px; color:var(--ink); cursor:pointer; }\n.cc-sug-item:hover{ background:var(--card-2); }\n.pick-root{ position:fixed; inset:0; z-index:130; display:grid; place-items:center; padding:24px; }\n.pick-scrim{ position:absolute; inset:0; background:rgba(20,22,26,.5); backdrop-filter:blur(3px); }\n.pick-box{ position:relative; width:min(560px,100%); max-height:70vh; background:#fff; border:1px solid var(--line); border-radius:16px; box-shadow:0 40px 80px -20px rgba(20,22,26,.4); display:flex; flex-direction:column; overflow:hidden; }\n.pick-head{ display:flex; align-items:center; justify-content:space-between; padding:16px 20px 12px; border-bottom:1px solid var(--line); }\n.pick-head h3{ font-size:17px; font-weight:700; margin:0; color:var(--ink); }\n.pick-search{ display:flex; align-items:center; gap:10px; padding:12px 20px; border-bottom:1px solid var(--line); }\n.pick-ico{ width:18px; height:18px; color:var(--ink-3); display:grid; place-items:center; }\n.pick-ico svg{ width:18px; height:18px; }\n.pick-search input{ flex:1; border:0; outline:0; background:transparent; font-size:15px; color:var(--ink); }\n.pick-table{ display:flex; flex-direction:column; overflow:hidden; flex:1; min-height:0; }\n.pick-trow{ display:grid; align-items:center; gap:10px; padding:10px 18px; }\n.pick-thead{ background:var(--card-2); border-bottom:1px solid var(--line); font-size:11px; letter-spacing:0; color:var(--ink-3); }\n.pick-tbody{ overflow-y:auto; flex:1; }\n.pick-opt{ appearance:none; cursor:pointer; border:0; background:transparent; width:100%; text-align:left; border-bottom:1px solid var(--line); font-size:13.5px; color:var(--ink-2); }\n.pick-opt:hover{ background:var(--card-2); }\n.pick-empty{ padding:30px; text-align:center; color:var(--ink-3); font-size:13.5px; }\n.pk-cell{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.pk-cell.is-strong{ font-weight:600; color:var(--ink); }\n.pick-foot{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px 20px; border-top:1px solid var(--line); background:var(--card-2); }\n.pick-foot-cnt{ font-size:11.5px; color:var(--ink-3); }\n.pick-new{ appearance:none; cursor:pointer; border:0; background:var(--accent); color:#fff; font-size:13px; font-weight:600; padding:8px 16px; border-radius:9px; }\n.fset-h{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size: 11px; letter-spacing:0; text-transform: uppercase;\n  color: var(--ink-3);\n  margin: 0 0 2px;\n}\n.fset-grid{\n  display:grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 16px;\n}\n.fld-rz{ position:absolute; top:0; right:-9px; width:12px; height:100%; cursor:col-resize; z-index:5; }\n.fld-rz::after{ content:\"\"; position:absolute; top:4px; bottom:4px; left:5px; width:2px; border-radius:2px; background:color-mix(in oklab, var(--accent) 55%, transparent); opacity:.55; }\n.fld-rz:hover::after{ opacity:1; }\n.fset-grid .fld{ position:relative; }\n.modal-body.cols-1 .fset-grid .fld{ grid-column: span 12 !important; }\n.fld-wide{ grid-column:1 / -1; }\n.fld-span{ appearance:none; border:1px solid var(--line); background:var(--card-2); color:var(--ink-3); cursor:pointer; width:18px; height:16px; display:inline-grid; place-items:center; border-radius:4px; margin-left:4px; vertical-align:middle; font-size:10px; line-height:1; }\n.fld-span:hover{ border-color:var(--accent); color:var(--accent); }\n.fld.is-drag{ cursor:grab; outline:1px dashed color-mix(in oklab, var(--accent) 45%, transparent); outline-offset:4px; border-radius:8px; }\n.fld.is-drag:active{ cursor:grabbing; }\n.modal-body.cols-1 .fset-grid{ }\n.fset-err{ font-size: 12px; color: var(--bad); }\n.fld-input.is-invalid{ border-color: var(--bad) !important; box-shadow: 0 0 0 1px var(--bad) inset; }\n\n.fld{ display:flex; flex-direction:column; gap:6px; min-width:0; }\n.fld-label{\n  font-size: 12.5px; color: var(--ink-2); font-weight: 500;\n  display: inline-flex; align-items: baseline; gap: 6px;\n}\n.fld-hint{ color: var(--ink-3); font-weight: 400; font-size: 11.5px; }\n\n.fld-input, .fld-area{\n  appearance:none; outline:0;\n  width:100%;\n  background: var(--bg-2);\n  border: 1px solid transparent;\n  border-radius: 10px;\n  padding: 0 14px;\n  height: 42px;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  color: var(--ink);\n  transition: border-color .15s, background .15s, box-shadow .15s;\n}\n.fld-area{ padding: 12px 14px; height: auto; resize: vertical; line-height:1.5; }\n.fld-input::placeholder, .fld-area::placeholder{ color: rgba(17,17,17,.3); font-weight: 400; }\n.fld-input:focus, .fld-area:focus{\n  background:#fff;\n  border-color: var(--ink);\n  box-shadow: 0 0 0 3px rgba(17,17,17,.06);\n}\n.fld-input.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; letter-spacing: .01em; }\n\n.seg{\n  display:inline-flex; gap: 2px;\n  background: var(--bg-2);\n  border-radius: 10px;\n  padding: 3px;\n}\n.seg-sm{ padding: 2px; }\n.seg-item{\n  appearance:none; cursor:pointer; border:0;\n  background: transparent; color: var(--ink-2);\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 7px 14px; border-radius: 7px;\n  transition: background .12s, color .12s;\n}\n.seg-sm .seg-item{ font-size: 12px; padding: 5px 10px; }\n.seg-item:hover{ color: var(--ink); }\n.seg-item.is-on{ background: var(--card); color: var(--ink); box-shadow: 0 1px 0 rgba(17,17,17,.04); }\n\n.addr-row{ display:flex; gap: 8px; }\n.fld-input.zip{ width: 140px; flex:none; }\n\n.modal-foot{\n  padding: 16px 26px;\n  border-top: 1px solid var(--line-soft);\n  background: var(--card-2);\n  display:flex; align-items:center; gap:16px; flex-wrap: wrap;\n}\n.ff-left{ display:flex; align-items:center; gap:10px; }\n.ff-k{ font-size: 12px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform: uppercase; }\n.ff-right{ margin-left:auto; display:flex; align-items:center; gap:8px; }\n\n/* \u2500\u2500 Toast \u2500\u2500 */\n.page-toast{\n  position:fixed; left:50%; bottom: 36px; transform: translateX(-50%);\n  z-index: 60;\n  background: var(--ink); color: var(--card);\n  padding: 12px 22px; border-radius: 999px;\n  font-size: 14px;\n  box-shadow: 0 24px 60px -20px rgba(17,17,17,.4);\n  animation: toastIn .2s ease-out;\n}\n@keyframes toastIn{ from { opacity:0; transform: translate(-50%, 8px); } }\n\n/* responsive */\n@media (max-width: 1280px){\n  /* hide addr column on medium; users can re-add via column settings if needed */\n}\n@media (max-width: 880px){\n  .modal-body.cols-2{ grid-template-columns: 1fr; }\n  .fset-grid .fld{ grid-column: span 12 !important; }\n  .layout{ grid-template-columns: 72px 1fr; }\n}\n";
(function injectCss() {
  if (document.getElementById('partners-css')) return;
  var s = document.createElement('style');
  s.id = 'partners-css';
  s.textContent = css;
  document.head.appendChild(s);
})();
function PartnerEntryModal(_ref14) {
  var initialName = _ref14.initialName,
    mode = _ref14.mode,
    onSaved = _ref14.onSaved,
    onClose = _ref14.onClose;
  var pmode = mode || "거래처";
  if (PM.mode !== pmode) applyPMode(pmode);
  var LK = pmode === "거래처" ? NM_LIST_KEY.거래처 : NM_LIST_KEY[pmode];
  var _usePersistedList3 = usePersistedList(LK, pmode === "거래처" ? INITIAL_PARTNERS : []),
    _usePersistedList4 = _slicedToArray(_usePersistedList3, 2),
    partners = _usePersistedList4[0],
    setPartners = _usePersistedList4[1];
  var initial = useMemo(function () {
    return initialName ? {
      name: initialName,
      __prefill: true
    } : null;
  }, [initialName]);
  var handleSave = function handleSave(form) {
    var nextId = form.code || nmNextCode(PM.ns + ".fldMeta.v1", partners.map(function (x) {
      return x.code || x.id;
    }));
    var rec = stampSaved(_objectSpread(_objectSpread({}, form), {}, {
      id: nextId,
      code: form.code || nextId,
      name: form.name,
      ceo: form.ceo,
      phone: form.phone,
      addr: [form.addr, form.addrDetail].filter(Boolean).join(" "),
      mgr: form.mgrName || "—",
      kind: form.kind,
      payment: form.payment,
      biz: form.biz
    }));
    try {
      var k = LK;
      var cur = JSON.parse(localStorage.getItem(k)) || [];
      localStorage.setItem(k, JSON.stringify([rec].concat(_toConsumableArray(cur.filter(function (x) {
        return x.id !== rec.id;
      })))));
      window.dispatchEvent(new CustomEvent("nonamed:list", {
        detail: {
          key: k
        }
      }));
    } catch (e) {}
    setPartners(function (prev) {
      return [rec].concat(_toConsumableArray(prev.filter(function (x) {
        return x.id !== rec.id;
      })));
    });
    if (onSaved) onSaved({
      name: rec.name,
      code: rec.code,
      ceo: rec.ceo || "",
      phone: rec.phone || rec.mobile || "",
      region: rec.addr || "",
      biz: rec.biz || "",
      dept: rec.dept || ""
    });
  };
  return React.createElement(PartnerModal, {
    open: true,
    initial: initial,
    existingCodes: [].concat(_toConsumableArray(partners.map(function (p) {
      return p.id;
    })), _toConsumableArray(nmSharedCodes().filter(function (c) {
      return !partners.some(function (p) {
        return String(p.id) === c;
      });
    }))),
    formLayout: TWEAK_DEFAULTS.formLayout,
    afterSave: "\uBAA9\uB85D\uC73C\uB85C",
    setAfterSave: function setAfterSave() {},
    showHelper: false,
    onSave: handleSave,
    onDelete: function onDelete() {},
    onClose: onClose,
    setToast: showToast
  });
}
window.PartnerEntryModal = PartnerEntryModal;
function PartnerRoot() {
  var _useState95 = useState(function () {
      var t = new URLSearchParams(window.location.search).get("tab");
      return ["활동", "계좌", "사원"].includes(t) ? t : "거래처";
    }),
    _useState96 = _slicedToArray(_useState95, 2),
    tab = _useState96[0],
    setTab = _useState96[1];
  useNavTab("partners", tab, setTab);
  var mode = tab === "계좌" || tab === "사원" ? tab : "거래처";
  applyPMode(mode);
  return React.createElement(App, {
    key: mode,
    tab: tab,
    setTab: setTab
  });
}
if (!window.__PARTNERS_NO_MOUNT) ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(PartnerRoot, null));