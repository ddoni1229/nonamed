"use strict";

var _excluded = ["label", "value", "onChange", "placeholder", "required", "hint", "monospace", "suffix"];
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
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
  copy: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("rect", {
    x: "8",
    y: "8",
    width: "12",
    height: "12",
    rx: "2",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2",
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
  })),
  price: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M3 7l5-3 13 5-5 11-13-5V7z",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinejoin: "round"
  }), React.createElement("circle", {
    cx: "9",
    cy: "9",
    r: "1.4",
    fill: "currentColor"
  })),
  history: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M3 12a9 9 0 109-9 9 9 0 00-6.5 2.7M3 5v4h4M12 7v5l3 2",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))
};
var UNIT_OPTIONS = ["개", "박스", "kg", "g", "L", "병", "캔", "포"];
var TAX_OPTIONS = ["과세", "면세"];
var STATUS_OPTIONS = ["발행대기", "발행완료", "전송마감"];
var KIND_OPTIONS = ["매출", "매입"];
var DOC_OPTIONS = ["전자세금계산서", "계산서", "현금영수증", "신용카드"];
var ITEM_FIELDS = [{
  key: "code",
  label: "전표번호",
  required: true,
  mono: true,
  placeholder: "자동 생성됨"
}, {
  key: "date",
  label: "작성일자",
  required: true,
  mono: true,
  placeholder: "2026-06-30"
}, {
  key: "kind",
  label: "구분",
  kind: "segment",
  options: KIND_OPTIONS
}, {
  key: "name",
  label: "거래처",
  required: true,
  placeholder: "예: 한양식자재"
}, {
  key: "docType",
  label: "증빙유형",
  kind: "select",
  options: DOC_OPTIONS
}, {
  key: "supply",
  label: "공급가액",
  required: true,
  mono: true,
  money: true
}, {
  key: "vat",
  label: "부가세",
  mono: true,
  money: true
}, {
  key: "status",
  label: "발행상태",
  kind: "segment",
  options: STATUS_OPTIONS
}];
var ITEM_EXTRA_SLOTS = [].concat(_toConsumableArray([1, 2, 3, 4, 5].map(function (n) {
  return {
    key: "xt" + n,
    label: "문자형" + n,
    type: "text"
  };
})), _toConsumableArray([1, 2, 3, 4, 5].map(function (n) {
  return {
    key: "xn" + n,
    label: "숫자형" + n,
    type: "num"
  };
})), _toConsumableArray([1, 2, 3, 4, 5].map(function (n) {
  return {
    key: "xs" + n,
    label: "검색형" + n,
    type: "lookup"
  };
})));
var AFTER_SAVE_OPTIONS = ["목록으로", "계속 등록"];
var PARTNERS = ["한양식자재", "송파유통", "동대문푸드", "마포정육점", "성수냉동", "종로식자재마트", "강서물산", "광진수산"];
var INITIAL_ITEMS = [{
  id: "TX-0001",
  code: "T-26-0012",
  date: "2026-06-30",
  kind: "매출",
  name: "한양식자재",
  docType: "전자세금계산서",
  supply: 1284000,
  vat: 0,
  total: 1284000,
  status: "발행완료",
  partner: "한양식자재",
  note: ""
}, {
  id: "TX-0002",
  code: "T-26-0011",
  date: "2026-06-30",
  kind: "매출",
  name: "송파유통",
  docType: "전자세금계산서",
  supply: 412000,
  vat: 41200,
  total: 453200,
  status: "발행완료",
  partner: "송파유통",
  note: ""
}, {
  id: "TX-0003",
  code: "T-26-0010",
  date: "2026-06-29",
  kind: "매입",
  name: "동대문푸드",
  docType: "전자세금계산서",
  supply: 286800,
  vat: 28680,
  total: 315480,
  status: "발행완료",
  partner: "동대문푸드",
  note: ""
}, {
  id: "TX-0004",
  code: "T-26-0009",
  date: "2026-06-28",
  kind: "매출",
  name: "마포정육점",
  docType: "계산서",
  supply: 399200,
  vat: 0,
  total: 399200,
  status: "발행대기",
  partner: "마포정육점",
  note: ""
}, {
  id: "TX-0005",
  code: "T-26-0008",
  date: "2026-06-27",
  kind: "매출",
  name: "성수냉동",
  docType: "전자세금계산서",
  supply: 249000,
  vat: 0,
  total: 249000,
  status: "발행대기",
  partner: "성수냉동",
  note: ""
}, {
  id: "TX-0006",
  code: "T-26-0007",
  date: "2026-06-26",
  kind: "매입",
  name: "광진수산",
  docType: "전자세금계산서",
  supply: 302000,
  vat: 0,
  total: 302000,
  status: "발행완료",
  partner: "광진수산",
  note: ""
}, {
  id: "TX-0007",
  code: "T-26-0006",
  date: "2026-06-25",
  kind: "매출",
  name: "종로식자재마트",
  docType: "전자세금계산서",
  supply: 744000,
  vat: 0,
  total: 744000,
  status: "발행완료",
  partner: "종로식자재마트",
  note: ""
}, {
  id: "TX-0008",
  code: "T-26-0005",
  date: "2026-06-24",
  kind: "매출",
  name: "강서물산",
  docType: "현금영수증",
  supply: 114000,
  vat: 11400,
  total: 125400,
  status: "발행완료",
  partner: "강서물산",
  note: ""
}, {
  id: "TX-0009",
  code: "T-26-0004",
  date: "2026-06-20",
  kind: "매입",
  name: "한양식자재",
  docType: "전자세금계산서",
  supply: 93600,
  vat: 0,
  total: 93600,
  status: "전송마감",
  partner: "한양식자재",
  note: ""
}, {
  id: "TX-0010",
  code: "T-26-0003",
  date: "2026-06-18",
  kind: "매출",
  name: "송파유통",
  docType: "신용카드",
  supply: 176400,
  vat: 17640,
  total: 194040,
  status: "발행완료",
  partner: "송파유통",
  note: ""
}, {
  id: "TX-0011",
  code: "T-26-0002",
  date: "2026-06-15",
  kind: "매출",
  name: "동대문푸드",
  docType: "전자세금계산서",
  supply: 521500,
  vat: 52150,
  total: 573650,
  status: "발행대기",
  partner: "동대문푸드",
  note: ""
}, {
  id: "TX-0012",
  code: "T-26-0001",
  date: "2026-06-10",
  kind: "매입",
  name: "성수냉동",
  docType: "전자세금계산서",
  supply: 249000,
  vat: 0,
  total: 249000,
  status: "발행완료",
  partner: "성수냉동",
  note: ""
}];
INITIAL_ITEMS.length = 0;
var ALL_COLUMNS = [{
  key: "code",
  label: "전표번호",
  width: "120px",
  kind: "mono"
}, {
  key: "date",
  label: "작성일자",
  width: "110px",
  kind: "mono"
}, {
  key: "kind",
  label: "구분",
  width: "80px",
  kind: "text"
}, {
  key: "name",
  label: "거래처",
  width: "minmax(160px, 1.4fr)",
  kind: "name",
  locked: true
}, {
  key: "docType",
  label: "증빙유형",
  width: "140px",
  kind: "text"
}, {
  key: "supply",
  label: "공급가액",
  width: "120px",
  kind: "price"
}, {
  key: "vat",
  label: "부가세",
  width: "110px",
  kind: "price"
}, {
  key: "total",
  label: "합계",
  width: "130px",
  kind: "price"
}, {
  key: "status",
  label: "발행상태",
  width: "100px",
  kind: "chip"
}];
var DEFAULT_VISIBLE_COLS = ["code", "date", "kind", "name", "supply", "vat", "total", "status"];
var COL_STORAGE_KEY = "nonamed.tax.columns.v1";
function formatMoney(n) {
  if (n === null || n === undefined || n === "") return "";
  return Number(n).toLocaleString("ko-KR");
}
function nextCode(items) {
  var num = items.length + 1;
  return "T-26-" + String(num).padStart(4, "0");
}
function useColumnSettings() {
  var initial = useMemo(function () {
    try {
      var raw = localStorage.getItem(COL_STORAGE_KEY);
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
          for (var _i = 0, _ALL_COLUMNS = ALL_COLUMNS; _i < _ALL_COLUMNS.length; _i++) {
            var c = _ALL_COLUMNS[_i];
            if (!seen.has(c.key)) cleaned.push({
              key: c.key,
              visible: false
            });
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
      localStorage.setItem(COL_STORAGE_KEY, JSON.stringify(settings));
    } catch (err) {}
  }, [settings]);
  var reset = function reset() {
    return setSettings(ALL_COLUMNS.map(function (c) {
      return {
        key: c.key,
        visible: DEFAULT_VISIBLE_COLS.includes(c.key)
      };
    }));
  };
  var toggle = function toggle(key) {
    return setSettings(function (prev) {
      return prev.map(function (s) {
        return s.key === key ? _objectSpread(_objectSpread({}, s), {}, {
          visible: !s.visible
        }) : s;
      });
    });
  };
  var move = function move(key, dir) {
    return setSettings(function (prev) {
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
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-sm"
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uD654\uBA74 \uC124\uC815"), React.createElement("div", {
    className: "modal-sub"
  }, "\uD45C\uC2DC\uD560 \uCEEC\uB7FC\uACFC \uC21C\uC11C\uB97C \uC870\uC815\uD558\uC138\uC694. \uD488\uBAA9\uBA85\uC740 \uD56D\uC0C1 \uD45C\uC2DC\uB429\uB2C8\uB2E4.")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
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
      className: "col-handle"
    }, I.drag), React.createElement("span", {
      className: "col-name"
    }, def.label, isLocked ? React.createElement("span", {
      className: "col-lock"
    }, "\uACE0\uC815") : null), React.createElement("div", {
      className: "col-order"
    }, React.createElement("button", {
      type: "button",
      className: "iconbtn iconbtn-sm",
      disabled: idx === 0,
      onClick: function onClick() {
        return move(s.key, -1);
      }
    }, I.up), React.createElement("button", {
      type: "button",
      className: "iconbtn iconbtn-sm",
      disabled: idx === settings.length - 1,
      onClick: function onClick() {
        return move(s.key, 1);
      }
    }, I.down)), React.createElement("button", {
      type: "button",
      className: "switch ".concat(isOn ? "is-on" : ""),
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
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: reset
  }, "\uCD08\uAE30\uD654")), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: onClose
  }, "\uC644\uB8CC")))));
}
function TopBar() {
  return React.createElement(CommonTopBar, {
    crumb: "\uC138\uAE08"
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
    suffix = _ref4.suffix,
    rest = _objectWithoutProperties(_ref4, _excluded);
  return React.createElement("label", {
    className: "fld"
  }, React.createElement(Label, {
    required: required,
    hint: hint
  }, label), React.createElement("div", {
    className: "fld-wrap ".concat(suffix ? "has-suffix" : "")
  }, React.createElement("input", _extends({
    type: "text",
    className: "fld-input ".concat(monospace ? "is-mono" : ""),
    value: value || "",
    onChange: function onChange(e) {
      return _onChange(e.target.value);
    },
    placeholder: placeholder
  }, rest)), suffix ? React.createElement("span", {
    className: "fld-suffix"
  }, suffix) : null));
}
function MoneyField(_ref5) {
  var label = _ref5.label,
    value = _ref5.value,
    _onChange2 = _ref5.onChange,
    placeholder = _ref5.placeholder,
    required = _ref5.required;
  return React.createElement("label", {
    className: "fld"
  }, React.createElement(Label, {
    required: required
  }, label), React.createElement("div", {
    className: "fld-wrap has-suffix"
  }, React.createElement("input", {
    type: "text",
    className: "fld-input is-mono is-right",
    value: value === "" || value === null || value === undefined ? "" : formatMoney(value),
    onChange: function onChange(e) {
      var digits = e.target.value.replace(/[^\d]/g, "");
      _onChange2(digits === "" ? "" : Number(digits));
    },
    placeholder: placeholder || "0",
    inputMode: "numeric"
  }), React.createElement("span", {
    className: "fld-suffix"
  }, "\uC6D0")));
}
function NumberField(_ref6) {
  var label = _ref6.label,
    value = _ref6.value,
    _onChange3 = _ref6.onChange,
    placeholder = _ref6.placeholder,
    suffix = _ref6.suffix;
  return React.createElement("label", {
    className: "fld"
  }, React.createElement(Label, null, label), React.createElement("div", {
    className: "fld-wrap ".concat(suffix ? "has-suffix" : "")
  }, React.createElement("input", {
    type: "text",
    className: "fld-input is-mono is-right",
    value: value === "" || value === null || value === undefined ? "" : value,
    onChange: function onChange(e) {
      var digits = e.target.value.replace(/[^\d]/g, "");
      _onChange3(digits === "" ? "" : Number(digits));
    },
    placeholder: placeholder || "0",
    inputMode: "numeric"
  }), suffix ? React.createElement("span", {
    className: "fld-suffix"
  }, suffix) : null));
}
function SegmentField(_ref7) {
  var label = _ref7.label,
    value = _ref7.value,
    onChange = _ref7.onChange,
    options = _ref7.options,
    required = _ref7.required;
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
function SelectField(_ref8) {
  var label = _ref8.label,
    value = _ref8.value,
    _onChange4 = _ref8.onChange,
    options = _ref8.options,
    placeholder = _ref8.placeholder;
  return React.createElement("label", {
    className: "fld"
  }, React.createElement(Label, null, label), React.createElement("div", {
    className: "fld-wrap fld-select"
  }, React.createElement("select", {
    className: "fld-input",
    value: value || "",
    onChange: function onChange(e) {
      return _onChange4(e.target.value);
    }
  }, React.createElement("option", {
    value: ""
  }, placeholder || "선택"), options.map(function (o) {
    return React.createElement("option", {
      key: o,
      value: o
    }, o);
  })), React.createElement("span", {
    className: "fld-chev"
  }, I.chevron)));
}
function ItemModal(_ref9) {
  var open = _ref9.open,
    initial = _ref9.initial,
    items = _ref9.items,
    formLayout = _ref9.formLayout,
    afterSave = _ref9.afterSave,
    setAfterSave = _ref9.setAfterSave,
    showHelper = _ref9.showHelper,
    onSave = _ref9.onSave,
    onDelete = _ref9.onDelete,
    onClose = _ref9.onClose,
    setToast = _ref9.setToast,
    openHistory = _ref9.openHistory;
  var wf = useWinFrame("nonamed.item.entry", 860, open);
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    pcfg = _useState4[0],
    setPcfg = _useState4[1];
  var psnap = useRef(null);
  useEffect(function () {
    if (pcfg) psnap.current = {
      fldOrder: fldOrder ? _toConsumableArray(fldOrder) : null,
      fldSpan: _objectSpread({}, fldSpan),
      fldMeta: _objectSpread({}, fldMeta)
    };
  }, [pcfg]);
  var _useState5 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.item.entryViews.v1"));
        return Array.isArray(v) ? v : [];
      } catch (e) {
        return [];
      }
    }),
    _useState6 = _slicedToArray(_useState5, 2),
    pViews = _useState6[0],
    setPViews = _useState6[1];
  var _useState7 = useState(function () {
      try {
        return localStorage.getItem("nonamed.item.entryView") || null;
      } catch (e) {
        return null;
      }
    }),
    _useState8 = _slicedToArray(_useState7, 2),
    pActive = _useState8[0],
    setPActive = _useState8[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.item.entryViews.v1", JSON.stringify(pViews));
      if (pActive) localStorage.setItem("nonamed.item.entryView", pActive);
    } catch (e) {}
  }, [pViews, pActive]);
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    pSaveOpen = _useState0[0],
    setPSaveOpen = _useState0[1];
  var _useState1 = useState(null),
    _useState10 = _slicedToArray(_useState1, 2),
    pOwCode = _useState10[0],
    setPOwCode = _useState10[1];
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    pRenameCode = _useState12[0],
    setPRenameCode = _useState12[1];
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    pDelCode = _useState14[0],
    setPDelCode = _useState14[1];
  var _useState15 = useState(false),
    _useState16 = _slicedToArray(_useState15, 2),
    pDonePrompt = _useState16[0],
    setPDonePrompt = _useState16[1];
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
  var _useState17 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.item.fldOrder.v1"));
        return Array.isArray(v) ? v : null;
      } catch (e) {
        return null;
      }
    }),
    _useState18 = _slicedToArray(_useState17, 2),
    fldOrder = _useState18[0],
    setFldOrder = _useState18[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.item.fldOrder.v1", JSON.stringify(fldOrder));
    } catch (e) {}
  }, [fldOrder]);
  var _useState19 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.item.fldMeta.v1"));
        return v && _typeof(v) === "object" ? _objectSpread(_objectSpread(_objectSpread({}, CODE_FLD_DEFAULT), v), {}, {
          code: _objectSpread(_objectSpread({}, CODE_FLD_DEFAULT.code), v.code || {})
        }) : _objectSpread({}, CODE_FLD_DEFAULT);
      } catch (e) {
        return _objectSpread({}, CODE_FLD_DEFAULT);
      }
    }),
    _useState20 = _slicedToArray(_useState19, 2),
    fldMeta = _useState20[0],
    setFldMeta = _useState20[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.item.fldMeta.v1", JSON.stringify(fldMeta));
    } catch (e) {}
  }, [fldMeta]);
  var lk = useCcLookup({
    fldMeta: fldMeta,
    setValue: function setValue(k, v) {
      return setForm(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, k, v));
      });
    },
    setToast: setToast,
    builtin: {
      "거래처": ["P-001 · 한양식자재", "P-002 · 속파유통", "P-003 · 동대문푸드"],
      "품목": ["I-001 · 유기농 대파", "I-002 · 국내산 양파 15kg"],
      "재고": ["창고A", "창고B", "냉윅1", "냉동1"]
    }
  });
  var _useState21 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.item.fldSpan.v1"));
        return v && _typeof(v) === "object" ? v : {};
      } catch (e) {
        return {};
      }
    }),
    _useState22 = _slicedToArray(_useState21, 2),
    fldSpan = _useState22[0],
    setFldSpan = _useState22[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.item.fldSpan.v1", JSON.stringify(fldSpan));
    } catch (e) {}
  }, [fldSpan]);
  var _useState23 = useState(null),
    _useState24 = _slicedToArray(_useState23, 2),
    fldCfgFor = _useState24[0],
    setFldCfgFor = _useState24[1];
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    fldMenu = _useState26[0],
    setFldMenu = _useState26[1];
  var _useState27 = useState(false),
    _useState28 = _slicedToArray(_useState27, 2),
    addSlotOpen = _useState28[0],
    setAddSlotOpen = _useState28[1];
  var labelOf = function labelOf(k, fallback) {
    return fldMeta[k] && fldMeta[k].label || fallback;
  };
  var dfltOf = function dfltOf(k) {
    return fldMeta[k] && fldMeta[k].dflt || "";
  };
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
  var spanOf = function spanOf(k) {
    var v = fldSpan[k];
    if (v === 1) return 6;
    if (v === 2) return 12;
    return v || (k === "note" ? 12 : 6);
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
  var startColResize = function startColResize(e, k) {
    e.preventDefault();
    e.stopPropagation();
    var grid = gridRef.current;
    if (!grid) return;
    var colW = grid.clientWidth / 12,
      x0 = e.clientX,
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
  var RzBtn = function RzBtn(_ref0) {
    var k = _ref0.k;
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
  var CfgBtn = function CfgBtn(_ref1) {
    var k = _ref1.k,
      label = _ref1.label;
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
        setFldCfgFor({
          key: k,
          label: label,
          dflt: dfltOf(k),
          type: "dflt",
          fmt: (fldMeta[k] || {}).fmt,
          maxLen: (fldMeta[k] || {}).maxLen,
          autoPat: (fldMeta[k] || {}).autoPat
        });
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
  var applyRule = function applyRule(k, xtype, v) {
    var m = fldMeta[k] || {};
    var fmt = m.fmt || (xtype === "num" ? "num" : "free");
    var out = String(v);
    if (fmt === "num") out = out.replace(/[^\d.-]/g, "");else if (fmt === "alnum") out = out.replace(/[^A-Za-z0-9\-]/g, "");else if (fmt === "ko") out = out.replace(/[^\u3131-\u318E\uAC00-\uD7A3\s]/g, "");
    if (m.maxLen) out = out.slice(0, m.maxLen);
    return out;
  };
  var xf = ITEM_EXTRA_SLOTS.filter(function (s2) {
    return fldMeta[s2.key] && fldMeta[s2.key].on && !fldMeta[s2.key].hide;
  });
  var labelFor = function labelFor(k) {
    var b = ITEM_FIELDS.find(function (x) {
      return x.key === k;
    });
    if (b) return b.label;
    var s2 = ITEM_EXTRA_SLOTS.find(function (x) {
      return x.key === k;
    });
    return s2 ? s2.label : k;
  };
  var hiddenKeys = [].concat(ITEM_FIELDS, _toConsumableArray(ITEM_EXTRA_SLOTS)).map(function (x) {
    return x.key;
  }).filter(function (k) {
    return fldMeta[k] && fldMeta[k].hide;
  });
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
    var base = [].concat(_toConsumableArray(ITEM_FIELDS.map(function (x) {
      return x.key;
    })), _toConsumableArray(xf.map(function (x) {
      return x.key;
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
  var blank = {
    code: "",
    date: "",
    kind: "매출",
    name: "",
    docType: "전자세금계산서",
    supply: "",
    vat: "",
    total: "",
    status: "발행대기",
    partner: "",
    note: ""
  };
  var _useState29 = useState(blank),
    _useState30 = _slicedToArray(_useState29, 2),
    form = _useState30[0],
    setForm = _useState30[1];
  var _useState31 = useState({}),
    _useState32 = _slicedToArray(_useState31, 2),
    errors = _useState32[0],
    setErrors = _useState32[1];
  var _useState33 = useState(true),
    _useState34 = _slicedToArray(_useState33, 2),
    autoCode = _useState34[0],
    setAutoCode = _useState34[1];
  var margin = useMemoMargin(form.cost, form.price);
  useEffect(function () {
    if (open) {
      setPcfg(false);
      setFldMenu(null);
      setPDonePrompt(false);
    }
  }, [open]);
  useEffect(function () {
    if (open) {
      if (initial) {
        setForm(_objectSpread(_objectSpread({}, blank), initial));
        setAutoCode(false);
      } else {
        var defs = {};
        Object.keys(fldMeta || {}).forEach(function (k) {
          if (fldMeta[k] && fldMeta[k].dflt) defs[k] = fldMeta[k].dflt;
        });
        Object.keys(fldMeta || {}).forEach(function (k) {
          var m = fldMeta[k];
          if (!m || m.fmt !== "auto") return;
          var used = (items || []).map(function (r) {
            return String(r && (r[k] != null ? r[k] : r.code) || "");
          });
          defs[k] = nextAutoCode(m.autoPat, used, m.maxLen || 5);
        });
        setForm(_objectSpread(_objectSpread({}, blank), {}, {
          code: nextCode(items)
        }, defs));
        setAutoCode(true);
      }
      setErrors({});
    }
  }, [open, initial === null || initial === void 0 ? void 0 : initial.id]);
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") {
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
    if (!form.name.trim()) next.name = "품목명을 입력해 주세요.";
    if (form.price === "" || form.price === null) next.price = "판매단가를 입력해 주세요.";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave === null || onSave === void 0 || onSave(form, isEdit);
    setToast === null || setToast === void 0 || setToast("\u300C".concat(form.name, "\u300D \uD488\uBAA9\uC774 ").concat(isEdit ? "수정" : "등록", "\uB418\uC5C8\uC2B5\uB2C8\uB2E4."));
    if (afterSave === "목록으로" || isEdit) {
      onClose();
    } else {
      setForm(_objectSpread(_objectSpread({}, blank), {}, {
        code: nextCode([].concat(_toConsumableArray(items), [form]))
      }));
      setAutoCode(true);
      setErrors({});
    }
  };
  var reset = function reset() {
    setForm(_objectSpread(_objectSpread({}, blank), {}, {
      code: nextCode(items)
    }));
    setAutoCode(true);
    setErrors({});
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true"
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
    className: "modal-title"
  }, isEdit ? "증빙 수정" : "새 증빙 등록")), React.createElement("div", {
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
      setFldMeta({});
      setFldOrder(null);
      setFldSpan({});
      setFldMenu(null);
      try {
        localStorage.removeItem("nonamed.item.fldMeta.v1");
        localStorage.removeItem("nonamed.item.fldOrder.v1");
        localStorage.removeItem("nonamed.item.fldSpan.v1");
      } catch (e) {}
      wf.resetWin();
    }
  }, "\uCD08\uAE30\uD654") : null, React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm ".concat(pcfg ? "is-on-cfg" : ""),
    onClick: function onClick() {
      if (pcfg) setPDonePrompt(true);else setPcfg(true);
    }
  }, React.createElement(CfgLabel, {
    on: pcfg
  })), isEdit ? React.createElement(React.Fragment, null, React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return openHistory(initial);
    }
  }, I.history, " \uC218\uC815 \uC774\uB825"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-danger",
    onClick: function onClick() {
      return onDelete === null || onDelete === void 0 ? void 0 : onDelete(initial);
    }
  }, I.trash, " \uC0AD\uC81C")) : null, React.createElement("button", {
    type: "button",
    className: "modal-close",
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
      var cells = _toConsumableArray(e.currentTarget.querySelectorAll(".fld")).sort(function (a, b) {
        return (+getComputedStyle(a).order || 0) - (+getComputedStyle(b).order || 0);
      });
      var list = [];
      cells.forEach(function (c) {
        return list.push.apply(list, _toConsumableArray(c.querySelectorAll("input:not([disabled])")));
      });
      var i = list.indexOf(e.target);
      if (i >= 0 && i + 1 < list.length) {
        list[i + 1].focus();
        list[i + 1].select && list[i + 1].select();
      }
    }
  }, fldKeys.map(function (k) {
    var x = xf.find(function (ff) {
      return ff.key === k;
    });
    var style = {
      order: orderOf(k)
    };
    var drag = pcfg ? fldDrag(k) : {};
    if (x) return React.createElement("div", _extends({
      className: "fld" + (pcfg ? " is-drag" : ""),
      key: k,
      style: _objectSpread(_objectSpread({}, style), spanStyle(k))
    }, drag, cellCfg(k, labelOf(k, x.label))), React.createElement(RzBtn, {
      k: k
    }), React.createElement("span", {
      className: "fld-label"
    }, labelOf(k, x.label), React.createElement("span", {
      className: "xf-tag xf-".concat(x.type)
    }, x.type === "text" ? "문자" : x.type === "num" ? "숫자" : "검색"), React.createElement(CfgBtn, {
      k: k,
      label: labelOf(k, x.label)
    })), x.type === "lookup" ? React.createElement(lk.LookupField, {
      k: k,
      label: labelOf(k, x.label),
      value: form[k] || "",
      onChange: function onChange(v) {
        return set(k)(v);
      }
    }) : React.createElement("input", {
      className: "fld-input ".concat(x.type === "num" ? "is-mono" : ""),
      inputMode: x.type === "num" ? "numeric" : undefined,
      maxLength: (fldMeta[k] || {}).maxLen || undefined,
      value: form[k] || "",
      onChange: function onChange(e) {
        return set(k)(applyRule(k, x.type, e.target.value));
      }
    }));
    var d = ITEM_FIELDS.find(function (b) {
      return b.key === k;
    });
    if (!d) return null;
    var lbl = React.createElement(React.Fragment, null, labelOf(k, d.label), d.required ? React.createElement("span", {
      className: "req"
    }, "*") : null, React.createElement(CfgBtn, {
      k: k,
      label: labelOf(k, d.label)
    }));
    return React.createElement("div", _extends({
      className: "fld" + (pcfg ? " is-drag" : ""),
      key: k,
      style: _objectSpread(_objectSpread({}, style), spanStyle(k))
    }, drag, cellCfg(k, labelOf(k, d.label))), React.createElement(RzBtn, {
      k: k
    }), d.kind === "select" ? React.createElement(SelectField, {
      label: lbl,
      value: form[k],
      onChange: set(k),
      options: d.options
    }) : d.kind === "segment" ? React.createElement(SegmentField, {
      label: lbl,
      value: form[k],
      onChange: set(k),
      options: d.options
    }) : React.createElement(React.Fragment, null, React.createElement("span", {
      className: "fld-label"
    }, lbl), React.createElement("input", {
      className: "fld-input ".concat(d.mono ? "is-mono" : ""),
      inputMode: d.money ? "numeric" : d.inputMode,
      maxLength: (fldMeta[k] || {}).maxLen || undefined,
      disabled: k === "code" && isEdit,
      value: form[k] === 0 ? "0" : form[k] || "",
      onChange: function onChange(e) {
        var v = e.target.value;
        if (d.money) v = v.replace(/[^\d.-]/g, "");else if ((fldMeta[k] || {}).fmt) v = applyRule(k, null, v);
        set(k)(v);
      },
      placeholder: d.placeholder || ""
    }), errors[k] ? React.createElement("div", {
      className: "fset-err"
    }, errors[k]) : null));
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
  }, "\uCDE8\uC18C") : null, React.createElement("button", {
    type: "submit",
    className: "btn-primary"
  }, isEdit ? "수정저장" : "저장", " ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))))), React.createElement(lk.UI, null), fldCfgFor ? React.createElement(AddColModal, {
    initial: fldCfgFor,
    types: ["dflt"],
    onAdd: function onAdd(c) {
      setFldMeta(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, fldCfgFor.key, _objectSpread(_objectSpread({}, p[fldCfgFor.key] || {}), {}, {
          label: c.label,
          dflt: c.dflt || "",
          fmt: c.fmt,
          maxLen: c.maxLen,
          autoPat: c.autoPat
        })));
      });
      setFldCfgFor(null);
    },
    onClose: function onClose() {
      return setFldCfgFor(null);
    }
  }) : null, addSlotOpen ? React.createElement(AddColModal, {
    types: ["source", "formula", "date", "text", "money"],
    nextCode: "열추가 " + String.fromCharCode(65 + xf.length),
    existing: xf.map(function (ff, i) {
      return {
        key: ff.key,
        code: "열추가 " + String.fromCharCode(65 + i),
        label: labelOf(ff.key, ff.label),
        type: ff.type === "num" ? "금액" : ff.type === "lookup" ? "정보" : "문자"
      };
    }),
    onAdd: function onAdd(c) {
      var want = c.type === "money" || c.type === "formula" ? "num" : c.type === "source" ? "lookup" : "text";
      var slot = ITEM_EXTRA_SLOTS.filter(function (s2) {
        return s2.type === want;
      }).find(function (s2) {
        return !(fldMeta[s2.key] && fldMeta[s2.key].on);
      });
      if (!slot) {
        setToast && setToast((want === "num" ? "숫자형" : want === "lookup" ? "검색형" : "문자형") + " 추가 항목은 최대 5개까지입니다.");
        setAddSlotOpen(false);
        return;
      }
      setFldMeta(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, slot.key, _objectSpread(_objectSpread({}, p[slot.key] || {}), {}, {
          on: true,
          hide: false,
          label: c.label,
          dflt: c.dflt || "",
          source: c.source,
          srcCat: c.srcCat,
          fmt: c.fmt,
          maxLen: c.maxLen,
          autoPat: c.autoPat
        })));
      });
      setAddSlotOpen(false);
    },
    onClose: function onClose() {
      return setAddSlotOpen(false);
    }
  }) : null, React.createElement(SaveViewModal, {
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
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC9C0\uAE08 \uD654\uBA74 \uAD6C\uC131\uC73C\uB85C \uB36E\uC5B4\uC4F8\uAE4C\uC694?") : "";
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
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?") : "";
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
    }, "\uBCC0\uACBD\uD55C \uC785\uB825\uD56D\uBAA9 \uAD6C\uC131\uC744 \uC800\uC7A5\uD560\uAE4C\uC694?")), React.createElement("footer", {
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
function useMemoMargin(cost, price) {
  return useMemo(function () {
    var c = Number(cost) || 0;
    var p = Number(price) || 0;
    if (!c || !p) return {
      text: "—",
      warn: false
    };
    var profit = p - c;
    var rate = profit / p * 100;
    return {
      text: "".concat(formatMoney(profit), "\uC6D0 (").concat(rate.toFixed(1), "%)"),
      warn: rate < 10
    };
  }, [cost, price]);
}
function BulkPriceModal(_ref10) {
  var open = _ref10.open,
    count = _ref10.count,
    onApply = _ref10.onApply,
    onClose = _ref10.onClose;
  var _useState35 = useState("percent"),
    _useState36 = _slicedToArray(_useState35, 2),
    mode = _useState36[0],
    setMode = _useState36[1];
  var _useState37 = useState("price"),
    _useState38 = _slicedToArray(_useState37, 2),
    target = _useState38[0],
    setTarget = _useState38[1];
  var _useState39 = useState(""),
    _useState40 = _slicedToArray(_useState39, 2),
    value = _useState40[0],
    setValue = _useState40[1];
  useEffect(function () {
    if (open) {
      setValue("");
      setMode("percent");
      setTarget("price");
    }
  }, [open]);
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  });
  if (!open) return null;
  var apply = function apply(e) {
    e.preventDefault();
    var v = Number(value);
    if (!v && v !== 0) return;
    onApply({
      mode: mode,
      target: target,
      value: v
    });
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal modal-sm",
    onSubmit: apply
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uAC00\uACA9 \uC77C\uAD04 \uC218\uC815"), React.createElement("div", {
    className: "modal-sub"
  }, "\uC120\uD0DD\uD55C ", React.createElement("b", null, count, "\uAC1C"), " \uD488\uBAA9\uC758 \uAC00\uACA9\uC744 \uD55C\uBC88\uC5D0 \uC870\uC815\uD569\uB2C8\uB2E4.")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "modal-body cols-1",
    style: {
      padding: "20px 26px"
    }
  }, React.createElement("div", {
    className: "fset"
  }, React.createElement("h3", {
    className: "fset-h"
  }, "\uB300\uC0C1"), React.createElement("div", {
    className: "seg",
    style: {
      alignSelf: "flex-start"
    }
  }, React.createElement("button", {
    type: "button",
    className: "seg-item ".concat(target === "price" ? "is-on" : ""),
    onClick: function onClick() {
      return setTarget("price");
    }
  }, "\uD310\uB9E4\uB2E8\uAC00"), React.createElement("button", {
    type: "button",
    className: "seg-item ".concat(target === "cost" ? "is-on" : ""),
    onClick: function onClick() {
      return setTarget("cost");
    }
  }, "\uB9E4\uC785\uB2E8\uAC00"))), React.createElement("div", {
    className: "fset"
  }, React.createElement("h3", {
    className: "fset-h"
  }, "\uC870\uC815 \uBC29\uC2DD"), React.createElement("div", {
    className: "seg",
    style: {
      alignSelf: "flex-start"
    }
  }, React.createElement("button", {
    type: "button",
    className: "seg-item ".concat(mode === "percent" ? "is-on" : ""),
    onClick: function onClick() {
      return setMode("percent");
    }
  }, "%\uB85C \uC870\uC815"), React.createElement("button", {
    type: "button",
    className: "seg-item ".concat(mode === "fixed" ? "is-on" : ""),
    onClick: function onClick() {
      return setMode("fixed");
    }
  }, "\uACE0\uC815 \uAE08\uC561 \uB354\uD558\uAE30"))), React.createElement("div", {
    className: "fset"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement(Label, null, mode === "percent" ? "변동률 (% — 음수도 가능)" : "변동 금액 (원 — 음수도 가능)"), React.createElement("div", {
    className: "fld-wrap has-suffix"
  }, React.createElement("input", {
    type: "text",
    className: "fld-input is-mono is-right",
    value: value,
    onChange: function onChange(e) {
      return setValue(e.target.value.replace(/[^\d.\-]/g, ""));
    },
    placeholder: mode === "percent" ? "예: 5  또는  -10" : "예: 500  또는  -1000",
    autoFocus: true
  }), React.createElement("span", {
    className: "fld-suffix"
  }, mode === "percent" ? "%" : "원"))), React.createElement("div", {
    className: "bulk-hint"
  }, mode === "percent" ? "예) 5 입력 → 단가가 5% 인상 / -10 입력 → 10% 인하" : "예) 500 입력 → 단가에 500원 가산 / -1000 입력 → 1,000원 차감"))), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onClose
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "submit",
    className: "btn-primary",
    disabled: value === ""
  }, "\uC801\uC6A9\uD558\uAE30")))));
}
function HistoryModal(_ref11) {
  var open = _ref11.open,
    item = _ref11.item,
    onClose = _ref11.onClose;
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  });
  if (!open || !item) return null;
  var entries = [{
    date: item.updated || "2026-05-25",
    who: "김영수",
    action: "판매단가 수정",
    detail: "".concat(formatMoney(Math.round(item.price * 0.95)), "\uC6D0 \u2192 ").concat(formatMoney(item.price), "\uC6D0")
  }, {
    date: "2026-05-12",
    who: "김영수",
    action: "재고 수정",
    detail: "".concat(item.stock + 10, "\uAC1C \u2192 ").concat(item.stock, "\uAC1C")
  }, {
    date: "2026-04-30",
    who: "박지영",
    action: "안전재고 설정",
    detail: "0 \u2192 ".concat(item.safety)
  }, {
    date: "2026-04-12",
    who: "김영수",
    action: "최초 등록",
    detail: item.name
  }];
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-sm"
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uC218\uC815 \uC774\uB825"), React.createElement("div", {
    className: "modal-sub"
  }, item.name, " \xB7 ", item.code)), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "hist-list"
  }, entries.map(function (e, i) {
    return React.createElement("div", {
      key: i,
      className: "hist-row"
    }, React.createElement("div", {
      className: "hist-date"
    }, e.date), React.createElement("div", {
      className: "hist-rail"
    }, React.createElement("span", {
      className: "hist-dot"
    }), i < entries.length - 1 ? React.createElement("span", {
      className: "hist-line"
    }) : null), React.createElement("div", {
      className: "hist-body"
    }, React.createElement("div", {
      className: "hist-action"
    }, e.action), React.createElement("div", {
      className: "hist-detail"
    }, e.detail), React.createElement("div", {
      className: "hist-who"
    }, e.who)));
  })), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }, React.createElement("span", {
    className: "ff-k"
  }, "\uCD1D"), React.createElement("span", {
    className: "ff-v"
  }, entries.length, "\uAC74")), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: onClose
  }, "\uB2EB\uAE30")))));
}
function App() {
  var _useTweaks = useTweaks(TWEAK_DEFAULTS),
    _useTweaks2 = _slicedToArray(_useTweaks, 2),
    t = _useTweaks2[0],
    setTweak = _useTweaks2[1];
  var cc = useColConfig({
    allColumns: ALL_COLUMNS,
    defaultVisible: DEFAULT_VISIBLE_COLS,
    prefix: "nonamed.tax.v1"
  });
  var visibleColumns = cc.visibleCols;
  var displayCols = cc.cfg ? cc.allCols : cc.visibleCols;
  var dragKey = useRef(null);
  var _useState41 = useState(null),
    _useState42 = _slicedToArray(_useState41, 2),
    colPop = _useState42[0],
    setColPop = _useState42[1];
  var _useState43 = useState(false),
    _useState44 = _slicedToArray(_useState43, 2),
    addColOpen = _useState44[0],
    setAddColOpen = _useState44[1];
  var _useState45 = useState(null),
    _useState46 = _slicedToArray(_useState45, 2),
    editCol = _useState46[0],
    setEditCol = _useState46[1];
  var _useState47 = useState(false),
    _useState48 = _slicedToArray(_useState47, 2),
    saveOpen = _useState48[0],
    setSaveOpen = _useState48[1];
  var _useState49 = useState(false),
    _useState50 = _slicedToArray(_useState49, 2),
    viewPickOpen = _useState50[0],
    setViewPickOpen = _useState50[1];
  var _useState51 = useState(null),
    _useState52 = _slicedToArray(_useState51, 2),
    renameCode = _useState52[0],
    setRenameCode = _useState52[1];
  var _useState53 = useState(null),
    _useState54 = _slicedToArray(_useState53, 2),
    owCode = _useState54[0],
    setOwCode = _useState54[1];
  var _useState55 = useState(null),
    _useState56 = _slicedToArray(_useState55, 2),
    delCode = _useState56[0],
    setDelCode = _useState56[1];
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
  var _usePersistedList = usePersistedList(NM_LIST_KEY.세금, INITIAL_ITEMS),
    _usePersistedList2 = _slicedToArray(_usePersistedList, 2),
    items = _usePersistedList2[0],
    setItems = _usePersistedList2[1];
  var _useState57 = useState(""),
    _useState58 = _slicedToArray(_useState57, 2),
    query = _useState58[0],
    setQuery = _useState58[1];
  var _useState59 = useState("전체"),
    _useState60 = _slicedToArray(_useState59, 2),
    statusFilter = _useState60[0],
    setStatusFilter = _useState60[1];
  var _useState61 = useState(false),
    _useState62 = _slicedToArray(_useState61, 2),
    searchOpen = _useState62[0],
    setSearchOpen = _useState62[1];
  var _useState63 = useState({
      code: "",
      name: "",
      spec: "",
      unit: "",
      tax: "전체"
    }),
    _useState64 = _slicedToArray(_useState63, 2),
    cond = _useState64[0],
    setCond = _useState64[1];
  var _useState65 = useState({
      code: "",
      name: "",
      spec: "",
      unit: "",
      tax: "전체"
    }),
    _useState66 = _slicedToArray(_useState65, 2),
    dcond = _useState66[0],
    setDcond = _useState66[1];
  useEffect(function () {
    if (searchOpen) setDcond(cond);
  }, [searchOpen]);
  var _useState67 = useState(function () {
      return new Set();
    }),
    _useState68 = _slicedToArray(_useState67, 2),
    checked = _useState68[0],
    setChecked = _useState68[1];
  var _useState69 = useState(false),
    _useState70 = _slicedToArray(_useState69, 2),
    modalOpen = _useState70[0],
    setModalOpen = _useState70[1];
  var _useState71 = useState(null),
    _useState72 = _slicedToArray(_useState71, 2),
    editing = _useState72[0],
    setEditing = _useState72[1];
  var _useState73 = useState(false),
    _useState74 = _slicedToArray(_useState73, 2),
    bulkOpen = _useState74[0],
    setBulkOpen = _useState74[1];
  var _useState75 = useState(null),
    _useState76 = _slicedToArray(_useState75, 2),
    histItem = _useState76[0],
    setHistItem = _useState76[1];
  var _useState77 = useState(null),
    _useState78 = _slicedToArray(_useState77, 2),
    toast = _useState78[0],
    setToast = _useState78[1];
  var toastTimerRef = useRef(null);
  var showToast = function showToast(msg) {
    setToast(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(function () {
      return setToast(null);
    }, 2400);
  };
  var filtered = useMemo(function () {
    var has = function has(v, s) {
      return !v.trim() || (s || "").toLowerCase().includes(v.trim().toLowerCase());
    };
    return items.filter(function (p) {
      if (statusFilter !== "전체" && p.status !== statusFilter) return false;
      if (cond.tax !== "전체" && p.kind !== cond.tax) return false;
      if (!has(cond.code, p.code) || !has(cond.name, p.name) || !has(cond.spec, p.date) || !has(cond.unit, p.docType)) return false;
      if (!query.trim()) return true;
      var q = query.trim().toLowerCase();
      return [p.code, p.name, p.date, p.docType, p.kind].some(function (s) {
        return (s || "").toLowerCase().includes(q);
      });
    });
  }, [items, query, statusFilter, cond]);
  var toggle = function toggle(id) {
    setChecked(function (prev) {
      var next = new Set(prev);
      if (next.has(id)) next["delete"](id);else next.add(id);
      return next;
    });
  };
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
  var cfgRef = useRef(false);
  cfgRef.current = cc.cfg;
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "F2" && !modalOpen && !cfgRef.current) {
        e.preventDefault();
        openNew();
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [modalOpen]);
  useEffect(function () {
    var nw = new URLSearchParams(window.location.search);
    if (nw.get("new") === "1") {
      var nm = nw.get("name") || "";
      setEditing(nm ? {
        name: nm
      } : null);
      setModalOpen(true);
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);
  var openEdit = function openEdit(p) {
    if (cc.cfg) return;
    setEditing(p);
    setModalOpen(true);
  };
  var _useState79 = useState(false),
    _useState80 = _slicedToArray(_useState79, 2),
    listResetAsk = _useState80[0],
    setListResetAsk = _useState80[1];
  var _useState81 = useState(false),
    _useState82 = _slicedToArray(_useState81, 2),
    listDonePrompt = _useState82[0],
    setListDonePrompt = _useState82[1];
  var _useState83 = useState({}),
    _useState84 = _slicedToArray(_useState83, 2),
    tmpW = _useState84[0],
    setTmpW = _useState84[1];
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
  var listCfgSnap = useRef(null);
  var enterListCfg = function enterListCfg() {
    listCfgSnap.current = cc.snapshot();
    cc.setCfg(true);
  };
  var finishListCfg = function finishListCfg() {
    if (listCfgSnap.current && JSON.stringify(cc.snapshot()) === JSON.stringify(listCfgSnap.current)) {
      cc.setCfg(false);
      showToast("변경사항이 없어 설정을 종료했어요", "info");
    } else setListDonePrompt(true);
  };
  var cancelListCfg = function cancelListCfg() {
    setListDonePrompt(false);
    if (listCfgSnap.current) cc.restore(listCfgSnap.current);
    cc.setCfg(false);
  };
  var exportExcel = function exportExcel() {
    var cols = cc.visibleCols;
    var headers = cols.map(function (c) {
      return c.label;
    });
    var matrix = filtered.map(function (p) {
      return cols.map(function (c) {
        var _p$c$key;
        if (c.isCustom) return calcFlatCol(c.def, p, ALL_COLUMNS) || "";
        var v = (_p$c$key = p[c.key]) !== null && _p$c$key !== void 0 ? _p$c$key : c.key === "code" ? p.id : "";
        return v == null ? "" : String(v);
      });
    });
    var esc = function esc(v) {
      var t2 = v == null ? "" : String(v);
      return /[",\n]/.test(t2) ? '"' + t2.replace(/"/g, '""') + '"' : t2;
    };
    var lines = [headers.map(esc).join(",")].concat(_toConsumableArray(matrix.map(function (r) {
      return r.map(esc).join(",");
    })));
    var blob = new Blob(["\uFEFF" + lines.join("\r\n")], {
      type: "text/csv;charset=utf-8;"
    });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "\uC138\uAE08\uBAA9\uB85D_".concat(new Date().toISOString().slice(0, 10), ".csv");
    a.click();
    setTimeout(function () {
      return URL.revokeObjectURL(url);
    }, 1000);
    showToast("".concat(filtered.length, "\uAC74\uC744 \uB0B4\uB824\uBC1B\uC558\uC2B5\uB2C8\uB2E4."));
  };
  useHotkeys({
    F9: function F9() {
      if (!cc.cfg) setSearchOpen(true);
    },
    F10: function F10() {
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
  var openCopy = function openCopy(p, e) {
    e === null || e === void 0 || e.stopPropagation();
    var copy = _objectSpread(_objectSpread({}, p), {}, {
      id: undefined,
      name: p.name + " (복사본)",
      code: "",
      stock: 0,
      updated: new Date().toISOString().slice(0, 10)
    });
    setEditing(null);
    setEditing(copy);
    setTimeout(function () {
      return setEditing(_objectSpread(_objectSpread({}, copy), {}, {
        id: undefined
      }));
    }, 0);
    setModalOpen(true);
    showToast("\u300C".concat(p.name, "\u300D\uC744(\uB97C) \uBCF5\uC0AC\uD558\uC5EC \uC0C8 \uD488\uBAA9\uC73C\uB85C \uB4F1\uB85D\uD569\uB2C8\uB2E4."));
  };
  var today = function today() {
    return new Date().toISOString().slice(0, 10);
  };
  var toNum = function toNum(v) {
    var n = Number(String(v == null ? "" : v).replace(/[^0-9.-]/g, ""));
    return isNaN(n) ? 0 : n;
  };
  var withTotal = function withTotal(f) {
    return _objectSpread(_objectSpread({}, f), {}, {
      total: toNum(f.supply) + toNum(f.vat)
    });
  };
  var handleSave = function handleSave(form0, isEdit) {
    var form = withTotal(form0);
    if (isEdit) {
      setItems(function (prev) {
        return prev.map(function (it) {
          return it.id === editing.id ? _objectSpread(_objectSpread(_objectSpread({}, it), form), {}, {
            updated: today()
          }) : it;
        });
      });
    } else {
      var nextId = "I-" + String(items.length + 1).padStart(4, "0");
      setItems(function (prev) {
        return [_objectSpread(_objectSpread({
          id: nextId
        }, form), {}, {
          updated: today()
        })].concat(_toConsumableArray(prev));
      });
    }
  };
  var handleDelete = function () {
    var _ref12 = _asyncToGenerator(_regenerator().m(function _callee(p) {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return nmConfirm({
              title: "삭제",
              message: "\u300C".concat(p.name, "\u300D \uAC74\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?"),
              confirmLabel: "삭제",
              danger: true
            });
          case 1:
            if (_context.v) {
              _context.n = 2;
              break;
            }
            return _context.a(2);
          case 2:
            setItems(function (prev) {
              return prev.filter(function (x) {
                return x.id !== p.id;
              });
            });
            setModalOpen(false);
            showToast("\u300C".concat(p.name, "\u300D \uD488\uBAA9\uC774 \uC0AD\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4."));
          case 3:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function handleDelete(_x) {
      return _ref12.apply(this, arguments);
    };
  }();
  var handleBulkDelete = function () {
    var _ref13 = _asyncToGenerator(_regenerator().m(function _callee2() {
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!(checked.size === 0)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            _context2.n = 2;
            return nmConfirm({
              title: "선택 삭제",
              message: "\uC120\uD0DD\uD55C ".concat(checked.size, "\uAC74\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694? \uC0AD\uC81C \uD6C4\uC5D0\uB294 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."),
              confirmLabel: "삭제",
              danger: true
            });
          case 2:
            if (_context2.v) {
              _context2.n = 3;
              break;
            }
            return _context2.a(2);
          case 3:
            setItems(function (prev) {
              return prev.filter(function (p) {
                return !checked.has(p.id);
              });
            });
            showToast("".concat(checked.size, "\uAC1C \uD488\uBAA9\uC774 \uC0AD\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4."));
            setChecked(new Set());
          case 4:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function handleBulkDelete() {
      return _ref13.apply(this, arguments);
    };
  }();
  var handleBulkPrice = function handleBulkPrice(_ref14) {
    var mode = _ref14.mode,
      target = _ref14.target,
      value = _ref14.value;
    setItems(function (prev) {
      return prev.map(function (it) {
        if (!checked.has(it.id)) return it;
        var cur = Number(it[target]) || 0;
        var next;
        if (mode === "percent") next = Math.round(cur * (1 + value / 100));else next = cur + value;
        if (next < 0) next = 0;
        return _objectSpread(_objectSpread({}, it), {}, _defineProperty(_defineProperty({}, target, next), "updated", today()));
      });
    });
    showToast("".concat(checked.size, "\uAC1C \uD488\uBAA9\uC758 ").concat(target === "price" ? "판매단가" : "매입단가", "\uAC00 ").concat(mode === "percent" ? value + "%" : (value > 0 ? "+" : "") + formatMoney(Math.abs(value)) + "원", " \uC870\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4."));
    setBulkOpen(false);
  };
  return React.createElement("div", {
    className: "layout"
  }, React.createElement(Sidebar, {
    active: "tax"
  }), React.createElement("div", {
    className: "main"
  }, React.createElement(TopBar, null), React.createElement("div", {
    className: "content ".concat(cc.cfg ? "is-cfg-mode" : "")
  }, React.createElement("header", {
    className: "page-head"
  }, React.createElement("div", {
    className: "page-head-l"
  }, React.createElement("h1", {
    className: "page-title"
  }, "\uC138\uAE08"), React.createElement("button", {
    type: "button",
    className: "btn-primary title-add",
    onClick: openNew
  }, I.plus, " \uC0C8 \uC99D\uBE59 ", React.createElement("kbd", {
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
    disabled: cc.cfg
  }, I.upload, " \uC5D1\uC140 \uC77C\uAD04 \uB4F1\uB85D"))), React.createElement("div", {
    className: "period-bar"
  }, React.createElement("button", {
    type: "button",
    className: "period-search",
    disabled: cc.cfg,
    title: cc.cfg ? "화면 설정 중에는 사용할 수 없습니다" : undefined,
    onClick: function onClick() {
      if (cc.cfg) return;
      setSearchOpen(true);
    }
  }, I.search, " \uC870\uAC74 \uAC80\uC0C9"), React.createElement(SearchCondChips, {
    items: [{
      key: "code",
      label: "전표번호",
      value: cond.code
    }, {
      key: "name",
      label: "거래처",
      value: cond.name
    }, {
      key: "spec",
      label: "작성일자",
      value: cond.spec
    }, {
      key: "unit",
      label: "증빙유형",
      value: cond.unit
    }, {
      key: "tax",
      label: "구분",
      value: cond.tax
    }],
    onClear: function onClear() {
      var z = {
        code: "",
        name: "",
        spec: "",
        unit: "",
        tax: "전체"
      };
      setCond(z);
      setDcond(z);
    }
  })), React.createElement("div", {
    className: "toolbar"
  }, React.createElement("div", {
    className: "list-search"
  }, React.createElement("span", {
    className: "ls-icon"
  }, I.search), React.createElement("input", {
    type: "text",
    value: query,
    onChange: function onChange(e) {
      return setQuery(e.target.value);
    },
    placeholder: "\uC804\uD45C\uBC88\uD638, \uAC70\uB798\uCC98, \uC791\uC131\uC77C\uC790, \uC99D\uBE59\uC720\uD615 \uAC80\uC0C9"
  })), React.createElement("div", {
    className: "tb-meta"
  }, React.createElement("span", null, React.createElement("b", null, filtered.length), "\uAC74 \uD45C\uC2DC"), checked.size > 0 ? React.createElement(React.Fragment, null, React.createElement("span", {
    className: "tb-sel"
  }, checked.size, "\uAC1C \uC120\uD0DD\uB428"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return setBulkOpen(true);
    }
  }, I.price, " \uAC00\uACA9 \uC77C\uAD04\uC218\uC815"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-danger btn-sm",
    onClick: handleBulkDelete
  }, I.trash, " \uC120\uD0DD \uC0AD\uC81C")) : null)), React.createElement("div", {
    className: "table-card",
    style: {
      "--cols-template": "84px " + displayCols.map(function (c) {
        return cc.cfg && c.hidden ? "110px" : tmpW[c.key] ? tmpW[c.key] + "px" : String(c.width).replace(/minmax\(\s*([\d.]+px)\s*,[^)]*\)/, "$1");
      }).join(" ") + " 88px",
      "--row-min": "max-content"
    }
  }, cc.cfg ? React.createElement("div", {
    className: "cfg-hint"
  }, "\u2699 \uC124\uC815 \uBAA8\uB4DC \u2014 \uC5F4 \uC81C\uBAA9\uC744 \uB204\uB974\uBA74 \uCD94\uAC00\xB7\uC774\uB984\uC218\uC815\xB7\uC228\uAE40\xB7\uC0AD\uC81C\uD560 \uC218 \uC788\uC5B4\uC694. \uB4DC\uB798\uADF8\uB85C \uC21C\uC11C \uBCC0\uACBD, \uC624\uB978\uCABD \uACBD\uACC4 \uB4DC\uB798\uADF8\uB85C \uB108\uBE44 \uC870\uC808.", React.createElement("button", {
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
  }, "\uC870\uAC74\uC5D0 \uB9DE\uB294 \uC790\uB8CC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.", React.createElement("button", {
    type: "button",
    className: "btn-link",
    onClick: function onClick() {
      setQuery("");
      setStatusFilter("전체");
    }
  }, "\uD544\uD130 \uCD08\uAE30\uD654")) : null, filtered.map(function (p) {
    var on = checked.has(p.id);
    var lowStock = p.stock !== "" && p.safety !== "" && Number(p.stock) <= Number(p.safety);
    return React.createElement("div", {
      key: p.id,
      role: "button",
      tabIndex: 0,
      className: "t-row ".concat(on ? "is-checked" : ""),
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
      }
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(on ? "is-on" : ""),
      "aria-label": "\uC120\uD0DD",
      onClick: function onClick() {
        return toggle(p.id);
      }
    }, on ? I.check : null)), displayCols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: "tc tc-".concat(c.key, " ck-").concat(c.kind, " ").concat(cc.cfg && c.hidden ? "is-colhidden" : "")
      }, c.isCustom ? React.createElement("span", {
        className: "tc-val"
      }, calcFlatCol(c.def, p, ALL_COLUMNS) || "—") : c.kind === "name" ? React.createElement("span", {
        className: "ln-text"
      }, p.name) : c.kind === "chip" && c.key === "status" ? React.createElement("span", {
        className: "status-chip s-".concat(p.status)
      }, p.status) : c.kind === "price" ? React.createElement("span", {
        className: "tc-val"
      }, formatMoney(p[c.key]), React.createElement("span", {
        className: "price-won"
      }, "\uC6D0")) : c.kind === "stock" ? React.createElement("span", {
        className: "tc-val stock-num ".concat(lowStock && c.key === "stock" ? "is-low" : "")
      }, formatMoney(p[c.key])) : c.kind === "num" ? React.createElement("span", {
        className: "tc-val"
      }, formatMoney(p[c.key])) : React.createElement("span", {
        className: "tc-val"
      }, p[c.key] || "—"));
    }), React.createElement("div", {
      className: "tc tc-act",
      onClick: function onClick(e) {
        return e.stopPropagation();
      }
    }));
  })))), React.createElement(ItemModal, {
    open: modalOpen,
    initial: editing,
    items: items,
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
    setToast: showToast,
    openHistory: function openHistory(it) {
      return setHistItem(it);
    }
  }), React.createElement(ColPickModal, {
    open: addColOpen,
    scope: "\uC138\uAE08",
    baseKeys: ALL_COLUMNS.map(function (c) {
      return c.label;
    }),
    srcGroups: {
      "조회 기술키": ["순번", "인쇄"],
      "입력 기술키": ALL_COLUMNS.map(function (c) {
        return c.label;
      })
    },
    activeSlots: ITEM_EXTRA_SLOTS.map(function (s2) {
      return {
        key: s2.label,
        label: s2.label,
        type: s2.type === "num" ? "money" : s2.type === "lookup" ? "lookup" : "text"
      };
    }),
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
  }), React.createElement(ConfirmModal, {
    open: listResetAsk,
    title: "\uD654\uBA74 \uCD08\uAE30\uD654",
    message: "\uBAA9\uB85D \uD654\uBA74\uC744 \uAE30\uBCF8 \uAD6C\uC131\uC73C\uB85C \uB418\uB3CC\uB9B4\uAE4C\uC694? \uCD94\uAC00\uD55C \uC5F4\xB7\uC21C\uC11C\xB7\uB108\uBE44\xB7\uC774\uB984 \uC124\uC815\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4.",
    confirmLabel: "\uCD08\uAE30\uD654",
    danger: true,
    onConfirm: function onConfirm() {
      cc.resetCols();
      setTmpW({});
      setListResetAsk(false);
      showToast("기본 구성으로 되돌렸습니다.");
    },
    onClose: function onClose() {
      return setListResetAsk(false);
    }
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
    }, av ? React.createElement(React.Fragment, null, "\uD604\uC7AC \uC801\uC6A9\uB41C \uC591\uC2DD: ", React.createElement("b", null, av.code, " \"", av.name, "\""), React.createElement("br", null)) : React.createElement(React.Fragment, null, "\uD604\uC7AC \uC801\uC6A9\uB41C \uC800\uC7A5 \uC591\uC2DD\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.", React.createElement("br", null)), "\uBCC0\uACBD\uD55C \uD654\uBA74 \uC124\uC815\uC744 \uC5B4\uB5BB\uAC8C \uC800\uC7A5\uD560\uAE4C\uC694?")), React.createElement("footer", {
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
  }() : null, React.createElement(FlatAddColModal, {
    open: !!editCol,
    initial: editCol,
    baseColumns: ALL_COLUMNS,
    onAdd: function onAdd(c) {
      if (editCol._base) cc.renameCol(editCol.key, c.label);else cc.updateCustom(editCol.key, c);
      setEditCol(null);
    },
    onClose: function onClose() {
      return setEditCol(null);
    }
  }), React.createElement(SearchCondModal, {
    open: searchOpen,
    prefix: "tax",
    sub: "\uC804\uD45C\uBC88\uD638\xB7\uAC70\uB798\uCC98\xB7\uC791\uC131\uC77C\uC790\xB7\uC99D\uBE59\uC720\uD615\uC73C\uB85C \uAC80\uC0C9\uD569\uB2C8\uB2E4.",
    fields: [{
      key: "code",
      label: "전표번호",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uC804\uD45C\uBC88\uD638"), React.createElement("input", {
        type: "text",
        className: "fld-input is-mono",
        value: dcond.code,
        onChange: function onChange(e) {
          return setDcond(function (c) {
            return _objectSpread(_objectSpread({}, c), {}, {
              code: e.target.value
            });
          });
        },
        placeholder: "\uC804\uD45C\uBC88\uD638"
      }))
    }, {
      key: "name",
      label: "거래처",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uAC70\uB798\uCC98"), React.createElement("input", {
        type: "text",
        className: "fld-input",
        value: dcond.name,
        onChange: function onChange(e) {
          return setDcond(function (c) {
            return _objectSpread(_objectSpread({}, c), {}, {
              name: e.target.value
            });
          });
        },
        placeholder: "\uAC70\uB798\uCC98"
      }))
    }, {
      key: "spec",
      label: "작성일자",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uC791\uC131\uC77C\uC790"), React.createElement("input", {
        type: "text",
        className: "fld-input is-mono",
        value: dcond.spec,
        onChange: function onChange(e) {
          return setDcond(function (c) {
            return _objectSpread(_objectSpread({}, c), {}, {
              spec: e.target.value
            });
          });
        },
        placeholder: "2026-06"
      }))
    }, {
      key: "unit",
      label: "증빙유형",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uC99D\uBE59\uC720\uD615"), React.createElement("input", {
        type: "text",
        className: "fld-input",
        value: dcond.unit || "",
        onChange: function onChange(e) {
          return setDcond(function (c) {
            return _objectSpread(_objectSpread({}, c), {}, {
              unit: e.target.value
            });
          });
        },
        placeholder: "\uC804\uC790\uC138\uAE08\uACC4\uC0B0\uC11C"
      }))
    }, {
      key: "tax",
      label: "구분",
      node: React.createElement("div", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uAD6C\uBD84"), React.createElement("div", {
        className: "seg seg-sm"
      }, ["전체", "매출", "매입"].map(function (k) {
        return React.createElement("button", {
          key: k,
          type: "button",
          className: "seg-item ".concat(dcond.tax === k ? "is-on" : ""),
          onClick: function onClick() {
            return setDcond(function (c) {
              return _objectSpread(_objectSpread({}, c), {}, {
                tax: k
              });
            });
          }
        }, k);
      })))
    }],
    onReset: function onReset() {
      var z = {
        code: "",
        name: "",
        spec: "",
        unit: "",
        tax: "전체"
      };
      setDcond(z);
      setCond(z);
      setStatusFilter("전체");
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
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC9C0\uAE08 \uD654\uBA74 \uAD6C\uC131\uC73C\uB85C \uB36E\uC5B4\uC4F8\uAE4C\uC694?") : "";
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
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694? \uC774 \uC791\uC5C5\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.") : "";
    }(),
    onConfirm: function onConfirm() {
      cc.deleteView(delCode);
      setDelCode(null);
    },
    onClose: function onClose() {
      return setDelCode(null);
    }
  }), React.createElement(BulkPriceModal, {
    open: bulkOpen,
    count: checked.size,
    onApply: handleBulkPrice,
    onClose: function onClose() {
      return setBulkOpen(false);
    }
  }), React.createElement(HistoryModal, {
    open: !!histItem,
    item: histItem,
    onClose: function onClose() {
      return setHistItem(null);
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
var css = "\n.layout{ display: grid; grid-template-columns: 88px 1fr; min-height: 100vh; background: var(--bg); }\n\n/* Sidebar */\n.sidebar{\n  position: sticky; top: 0; align-self: start; height: 100vh;\n  background: var(--card); border-right: 1px solid var(--line);\n  display: flex; flex-direction: column; align-items: center;\n  padding: 22px 0 24px; gap: 14px;\n}\n.sb-logo{ width:44px; height:44px; display:grid; place-items:center; text-decoration:none; }\n.sb-nav{ flex:1; margin-top:22px; display:flex; flex-direction:column; gap:6px; width:100%; padding:0 14px; }\n.sb-item{\n  appearance:none; cursor:pointer; background:transparent; border:0;\n  display:flex; flex-direction:column; align-items:center; gap:4px;\n  width:100%; padding:11px 6px; border-radius:14px;\n  color: var(--ink-3);\n  transition: background .15s, color .15s;\n  position:relative;\n}\n.sb-item:hover{ background: var(--card-2); color: var(--ink); }\n.sb-item.is-active{ background: var(--ink); color: var(--card); }\n.sb-item.is-active::before{\n  content:\"\"; position:absolute; left:-14px; top:50%; transform:translateY(-50%);\n  width:4px; height:22px; border-radius:0 4px 4px 0; background: var(--accent);\n}\n.sb-icon{ width:24px; height:24px; display:grid; place-items:center; }\n.sb-icon svg{ width:22px; height:22px; }\n.sb-label{ font-size:11px; font-weight:500; }\n.sb-plus{\n  appearance:none; cursor:pointer; border:0;\n  width:48px; height:48px; border-radius:50%;\n  background: var(--accent); color:#fff;\n  display:grid; place-items:center;\n  box-shadow: 0 0 0 6px color-mix(in oklab, var(--accent) 14%, transparent),\n              0 12px 26px -10px color-mix(in oklab, var(--accent) 50%, transparent);\n}\n.sb-plus svg{ width:22px; height:22px; }\n\n/* Top bar */\n.main{ display:flex; flex-direction:column; min-width:0; }\n.topbar{\n  position:sticky; top:0; z-index:5;\n  background: rgba(248,248,248,.85);\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--line-soft);\n  padding: 18px clamp(20px, 3vw, 40px);\n  display:flex; align-items:center; gap:18px;\n}\n.bread{ display:flex; align-items:center; gap:8px; font-size:13.5px; color: var(--ink-3); }\n.bd-item{ text-decoration:none; color: var(--ink-2); }\n.bd-item:hover{ color: var(--ink); }\n.bd-item.is-current{ color: var(--ink); font-weight:600; }\n.bd-sep{ color: var(--ink-3); }\n.topbar-right{ margin-left:auto; }\n.user-pill{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:10px;\n  background: var(--card); border:1px solid var(--line);\n  border-radius:999px; padding: 5px 14px 5px 5px; height:44px;\n}\n.user-av{ width:34px; height:34px; border-radius:50%; background: var(--ink); color:#fff;\n         display:grid; place-items:center; font-weight:700; font-size:13px; }\n.user-name{ font-size:14px; font-weight:500; }\n.user-chev{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.user-chev svg{ width:16px; height:16px; }\n\n/* Content */\n.content{\n  padding: 24px clamp(20px, 3vw, 40px) 60px;\n  max-width: 1640px; width:100%;\n  display:flex; flex-direction:column; gap:16px;\n}\n.page-head{ display:flex; align-items:flex-end; justify-content:space-between; gap:18px; flex-wrap:wrap; }\n.page-head-l{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }\n.title-add{ height:38px; }\n.active-view{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px 0 12px; border-radius:999px; background:var(--accent-soft); color:var(--accent-ink); border:1px solid color-mix(in oklab, var(--accent) 30%, transparent); cursor:pointer; }\n.active-view:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--accent-soft)); }\n.active-view.is-none{ background:var(--card); color:var(--ink-3); border-style:dashed; }\n.active-view-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; }\n.active-view-name{ font:600 13px Inter,\"Noto Sans KR\",sans-serif; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.active-view-caret{ display:grid; place-items:center; color:currentColor; opacity:.7; }\n.active-view-caret svg{ width:14px; height:14px; }\n.active-view-wrap{ position:relative; display:inline-block; }\n.active-view-menu{ left:0; right:auto; }\n.active-view-menu .vpm-pick{ width:100%; }\n.page-title{\n  font-family:\"Noto Sans KR\",Inter,\"Noto Sans KR\",sans-serif;\n  font-weight:700; font-size:30px; letter-spacing:-.02em; margin:0;\n}\n.page-sub{ font-size:13.5px; color: var(--ink-3); margin-top:4px; }\n.page-sub b{ color: var(--ink); font-weight:600; }\n.page-actions{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }\n\n/* Buttons */\n.btn-primary{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:8px;\n  background: var(--ink); color: var(--card);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 16px; height: 40px;\n  border-radius: 10px;\n  transition: background .15s, transform .12s;\n}\n.btn-primary:hover{ background: #2A2A2A; transform: translateY(-1px); }\n.btn-primary:disabled{ opacity:.5; cursor: default; transform: none; }\n.btn-primary svg{ width:16px; height:16px; }\n\n.btn-ghost{\n  appearance:none; cursor:pointer;\n  background: var(--card); color: var(--ink-2);\n  border: 1px solid var(--line);\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 14px; height: 40px;\n  border-radius: 10px;\n  display:inline-flex; align-items:center; gap:7px;\n  transition: background .15s, color .15s, border-color .15s;\n}\n.btn-ghost:hover{ background: var(--card-2); color: var(--ink); border-color: rgba(17,17,17,.22); }\n.btn-ghost svg{ width:16px; height:16px; }\n.btn-sm{ height: 32px; padding: 0 10px; font-size: 12.5px; }\n.btn-danger{ color: var(--bad); }\n.btn-danger:hover{\n  background: color-mix(in oklab, var(--bad) 10%, var(--card));\n  color: var(--bad);\n  border-color: color-mix(in oklab, var(--bad) 30%, var(--line));\n}\n.btn-link{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  color: var(--ink); text-decoration: underline; text-underline-offset: 3px;\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif;\n  margin-left: 8px;\n}\n\n/* Period bar */\n.period-bar{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:10px 14px; }\n.period-search{ margin-left:auto; display:inline-flex; align-items:center; gap:6px; height:32px; padding:0 14px; border-radius:9px; border:0; background:var(--accent); color:#fff; font:600 13px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; }\n.period-search:hover{ background:var(--accent-ink); }\n.period-search svg{ width:15px; height:15px; }\n.modal-newitem{ width:min(560px,100%); }\n.ni-body{ padding:20px 26px 8px; }\n.ni-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px 16px; }\n\n/* Toolbar */\n.toolbar{\n  display:flex; align-items:center; gap:12px; flex-wrap: wrap;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 14px; padding: 10px 14px;\n}\n.list-search{\n  flex: 1; min-width: 260px;\n  display:flex; align-items:center; gap:10px;\n  background: var(--bg-2); border: 1px solid transparent;\n  border-radius: 10px; padding: 0 14px; height: 42px;\n}\n.list-search:focus-within{ background: #fff; border-color: var(--ink); }\n.ls-icon{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.ls-icon svg{ width:18px; height:18px; }\n.list-search input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  height:100%; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.list-search input::placeholder{ color: rgba(17,17,17,.32); font-weight:400; }\n.tb-meta{\n  margin-left: auto;\n  display:flex; align-items:center; gap:8px;\n  font-size: 12.5px; color: var(--ink-3); flex-wrap: wrap;\n}\n.tb-meta b{ color: var(--ink); font-weight: 600; }\n.tb-sel{ color: var(--ink); font-weight: 500; padding-left: 10px; border-left: 1px solid var(--line); }\n\n/* Table */\n.table-card{\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 14px; overflow-x: auto; overflow-y: hidden;\n}\n.t-row{\n  cursor:pointer; text-align:left;\n  display: grid;\n  grid-template-columns: var(--cols-template);\n  align-items: center; gap: 12px;\n  padding: 13px 18px;\n  border-bottom: 1px solid var(--line-soft);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  transition: background .12s; outline: 0;\n}\n.t-row:last-child{ border-bottom: 0; }\n.t-row:hover{ background: var(--card-2); }\n.t-row:focus-visible{ background: var(--card-2); box-shadow: inset 3px 0 0 var(--accent); }\n.t-row.is-checked{ background: color-mix(in oklab, var(--accent-soft) 28%, var(--card)); }\n.t-row.t-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size:10.5px; letter-spacing:0; text-transform:uppercase;\n  color: var(--ink-3); cursor: default;\n  padding: 11px 18px;\n}\n.t-row.t-head:hover{ background: var(--card-2); }\n\n.tc-check{ display:flex; align-items:center; justify-content:center; gap:5px; overflow:hidden; }\n.tc-check .cbx{ flex:none; }\n.tc{ min-width: 0; overflow: hidden; white-space: normal; overflow-wrap: anywhere; word-break: break-word; }\n.t-row.t-head .tc{ white-space: nowrap; position: relative; }\n.table-card{ width: max-content; min-width: 100%; flex: none; max-width: none; overflow: visible; }\n.content{ overflow: visible; }\n.table-card .t-row{ align-items: stretch; }\n.table-card .t-row > *{ align-self: stretch; display: flex; align-items: center; padding-top: 6px; padding-bottom: 6px; }\n.table-card .t-row > *:not(:last-child){ border-right: 1px solid var(--line-soft); }\n.t-row.row-new{ box-shadow: inset 3px 0 0 var(--accent); background: color-mix(in oklab, var(--accent-soft) 14%, var(--card)); }\n.new-flag{ display:inline-block; white-space: nowrap; font: 700 9.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing: .2px; color: var(--accent-ink); background: var(--accent-soft); border: 1px solid color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius: 5px; padding: 1px 4px; }\n.cbx.cbx-new{ border-color: var(--accent); box-shadow: 0 0 0 2px color-mix(in oklab, var(--accent-soft) 60%, transparent); }\n.btn-ghost:disabled, .btn-primary:disabled, .period-search:disabled{ opacity:.45; cursor:not-allowed; }\n.tc-val{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; display:inline-block; max-width:100%; }\n\n/* column kind styles */\n.ck-name .ln-text{ font-weight: 600; color: var(--ink); }\n.ck-text{ color: var(--ink-2); }\n.ck-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 13px; color: var(--ink-2); font-variant-numeric: tabular-nums; }\n.ck-muted{ color: var(--ink-3); font-size: 13px; }\n.ck-price{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  color: var(--ink); font-weight: 500;\n}\n.ck-price.t-head{ font-weight: inherit; }\n.t-head.ck-price, .t-row.t-head .ck-price{ text-align: right; }\n.price-won{ color: var(--ink-3); font-size: 11px; margin-left: 3px; font-weight: 400; }\n.ck-stock, .ck-num{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  color: var(--ink-2);\n}\n.stock-num.is-low{ color: var(--bad); font-weight: 600; }\n.ck-chip .status-chip{ display: inline-grid; }\n\n.cbx{\n  appearance:none; cursor:pointer;\n  width: 20px; height: 20px; border-radius: 6px;\n  border: 1.5px solid rgba(17,17,17,.28);\n  background: var(--card);\n  display:grid; place-items:center; color: var(--card);\n  transition: background .15s, border-color .15s;\n}\n.cbx.is-on{ background: var(--ink); border-color: var(--ink); }\n.cbx svg{ width:12px; height:12px; }\n\n.status-chip{\n  display: inline-grid; place-items:center;\n  padding: 3px 9px; border-radius: 999px;\n  font-size: 10.5px; letter-spacing:0; font-weight: 600;\n}\n.status-chip.s-\uBC1C\uD589\uB300\uAE30{ background: color-mix(in oklab, var(--warn) 22%, transparent); color: oklch(0.46 0.11 75); }\n.status-chip.s-\uBC1C\uD589\uC644\uB8CC{ background: color-mix(in oklab, var(--good) 18%, transparent); color: oklch(0.42 0.12 150); }\n.status-chip.s-\uC804\uC1A1\uB9C8\uAC10{ background: rgba(17,17,17,.08); color: var(--ink-2); }\n.status-chip.s-\uD310\uB9E4\uC911{ background: color-mix(in oklab, var(--good) 18%, transparent); color: oklch(0.42 0.12 150); }\n.status-chip.s-\uB2E8\uC885  { background: rgba(17,17,17,.08); color: var(--ink-2); }\n.status-chip.s-\uD488\uC808  { background: color-mix(in oklab, var(--bad) 15%, transparent); color: var(--bad); }\n\n.tc-act{ display:flex; align-items:center; justify-content:flex-end; gap: 2px; }\n\n.iconbtn{\n  appearance:none; cursor:pointer; border:0;\n  width: 32px; height: 32px; border-radius: 8px;\n  background: transparent; color: var(--ink-3);\n  display:grid; place-items:center;\n  transition: background .15s, color .15s;\n}\n.iconbtn:hover{ background: var(--bg-2); color: var(--ink); }\n.iconbtn:disabled{ opacity: .35; cursor: default; }\n.iconbtn:disabled:hover{ background: transparent; color: var(--ink-3); }\n.iconbtn svg{ width: 18px; height: 18px; }\n.iconbtn-sm{ width: 26px; height: 26px; border-radius: 6px; }\n.iconbtn-sm svg{ width: 16px; height: 16px; }\n\n.t-empty{\n  padding: 60px 24px; text-align: center;\n  color: var(--ink-3); font-size: 14px;\n}\n\n/* Modal */\n.modal-root{\n  position: fixed; inset: 0; z-index: 50;\n  display: grid; place-items: center;\n  padding: clamp(16px, 4vw, 40px);\n}\n.modal-scrim{\n  position: absolute; inset: 0;\n  background: rgba(17,17,17,.42);\n  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);\n  animation: scrimIn .18s ease-out;\n}\n@keyframes scrimIn{ from { opacity: 0; } }\n.modal{\n  position: relative;\n  width: min(960px, 100%);\n  max-height: calc(100vh - 80px);\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 18px;\n  box-shadow: 0 40px 80px -20px rgba(17,17,17,.28);\n  display: flex; flex-direction: column;\n  overflow: hidden;\n  animation: modalIn .22s cubic-bezier(.2,.7,.3,1);\n}\n.modal-sm{ width: min(540px, 100%); }\n@keyframes modalIn{ from { opacity: 0; transform: translateY(10px) scale(.985); } }\n\n.modal-head{\n  display:flex; align-items:flex-start; justify-content:space-between; gap:12px;\n  padding: 22px 26px 18px;\n  border-bottom: 1px solid var(--line-soft);\n}\n.modal-title{\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700;\n  font-size: 22px; letter-spacing:-.015em; margin: 0;\n}\n.modal-sub{ font-size: 12.5px; color: var(--ink-3); margin-top: 4px; }\n.modal-sub b{ color: var(--ink); font-weight: 600; }\n.req{ color: var(--accent); font-weight: 700; margin-left: 2px; }\n.modal-head-actions{ display:flex; align-items:center; gap: 6px; flex-shrink: 0; }\n.modal-close{\n  appearance:none; cursor:pointer; border:0;\n  width: 36px; height: 36px; border-radius: 10px;\n  background: transparent; color: var(--ink-2);\n  display: grid; place-items: center;\n  transition: background .15s, color .15s;\n}\n.modal-close:hover{ background: var(--bg-2); color: var(--ink); }\n.modal-close svg{ width: 20px; height: 20px; }\n\n.modal-body{\n  padding: 20px 26px 8px;\n  display: grid; gap: 22px;\n  overflow-y: auto; flex: 1;\n}\n.modal-body.cols-2{ grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.modal-body.cols-1{ grid-template-columns: 1fr; }\n.fset-wide{ grid-column: 1 / -1; }\n\n.fset{ display:flex; flex-direction:column; gap:10px; }\n.fset-h{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size: 11px; letter-spacing:0; text-transform: uppercase;\n  color: var(--ink-3); margin: 0 0 2px;\n}\n.fset-grid{\n  display:grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 16px;\n}\n.fset-grid .fld{ position:relative; }\n.fset-grid .fld.is-drag{ cursor:pointer; }\n.fset-grid .fld.is-drag:hover > .fld-label{ color:var(--accent-ink); }\n.fld-rz{ position:absolute; top:0; right:-9px; width:12px; height:100%; cursor:col-resize; z-index:5; }\n.fld-rz::after{ content:\"\"; position:absolute; top:4px; bottom:4px; left:5px; width:2px; border-radius:2px; background:color-mix(in oklab, var(--accent) 55%, transparent); opacity:.55; }\n.fld-rz:hover::after{ opacity:1; }\n.fld-menu-wrap{ position:static; }\n.fld-menu{ position:absolute; top:100%; left:0; z-index:60; background:var(--card); border:1px solid var(--line); border-radius:10px; box-shadow:0 12px 26px rgba(15,23,42,.14); padding:4px; display:flex; flex-direction:column; min-width:130px; }\n.fld-menu-h{ display:flex; align-items:center; gap:6px; padding:6px 10px 4px; font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.fld-menu-dot{ width:5px; height:5px; border-radius:50%; background:var(--accent); }\n.fld-menu button{ appearance:none; background:transparent; border:0; text-align:left; padding:7px 10px; border-radius:7px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; white-space:nowrap; }\n.fld-menu button:hover{ background:color-mix(in oklab, var(--accent) 12%, transparent); }\n.fld-menu button.is-danger{ color:var(--bad); }\n.xf-slots{ margin-top:12px; }\n.xf-row{ display:flex; align-items:center; gap:6px; flex-wrap:wrap; }\n.xf-row-h{ font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.xf-slot{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12px Inter,\"Noto Sans KR\",sans-serif; border-radius:999px; padding:3px 10px; }\n.xf-slot:hover{ border-color:var(--accent); color:var(--accent-ink); }\n.xf-tag{ margin-left:6px; font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); border:1px solid var(--line); border-radius:999px; padding:1px 6px; }\n.modal-body.cols-1 .fset-grid .fld{ grid-column: span 12 !important; }\n.fset-err{ font-size: 12px; color: var(--bad); }\n\n.fld{ display:flex; flex-direction:column; gap:6px; min-width:0; }\n.fld-label{\n  font-size: 12.5px; color: var(--ink-2); font-weight: 500;\n  display: inline-flex; align-items: baseline; gap: 6px;\n}\n.fld-hint{ color: var(--ink-3); font-weight: 400; font-size: 11.5px; }\n\n.fld-wrap{ position: relative; display: flex; align-items: stretch; }\n.fld-wrap.has-suffix .fld-input{ padding-right: 36px; }\n.fld-suffix{\n  position: absolute; right: 14px; top: 50%; transform: translateY(-50%);\n  color: var(--ink-3); font-size: 12.5px; pointer-events: none;\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n}\n.fld-select select{ appearance: none; padding-right: 36px; cursor: pointer; }\n.fld-chev{\n  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);\n  width: 18px; height: 18px; color: var(--ink-3); pointer-events: none;\n  display: grid; place-items: center;\n}\n.fld-chev svg{ width: 16px; height: 16px; }\n\n.fld-input, .fld-area{\n  appearance:none; outline:0; width:100%;\n  background: var(--bg-2); border: 1px solid transparent;\n  border-radius: 10px; padding: 0 14px; height: 42px;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  color: var(--ink);\n  transition: border-color .15s, background .15s, box-shadow .15s;\n}\n.fld-area{ padding: 12px 14px; height: auto; resize: vertical; line-height:1.5; }\n.fld-input::placeholder, .fld-area::placeholder{ color: rgba(17,17,17,.3); font-weight: 400; }\n.fld-input:focus, .fld-area:focus{\n  background:#fff; border-color: var(--ink);\n  box-shadow: 0 0 0 3px rgba(17,17,17,.06);\n}\n.fld-input:disabled{ background: rgba(17,17,17,.04); color: var(--ink-2); cursor: not-allowed; }\n.fld-input.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; letter-spacing: .01em; }\n.fld-input.is-right{ text-align: right; padding-right: 36px; }\n\n.margin-display{\n  height: 42px; padding: 0 14px;\n  background: var(--bg-2); border-radius: 10px;\n  display: flex; align-items: center;\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  color: var(--ink); font-size: 13.5px; font-weight: 500;\n}\n.margin-display.is-warn{ color: var(--bad); }\n\n.seg{\n  display:inline-flex; gap: 2px;\n  background: var(--bg-2); border-radius: 10px; padding: 3px;\n}\n.seg-sm{ padding: 2px; }\n.seg-item{\n  appearance:none; cursor:pointer; border:0;\n  background: transparent; color: var(--ink-2);\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 7px 14px; border-radius: 7px;\n  transition: background .12s, color .12s;\n}\n.seg-sm .seg-item{ font-size: 12px; padding: 5px 10px; }\n.seg-item:hover{ color: var(--ink); }\n.seg-item.is-on{ background: var(--card); color: var(--ink); box-shadow: 0 1px 0 rgba(17,17,17,.04); }\n\n.modal-foot{\n  padding: 16px 26px;\n  border-top: 1px solid var(--line-soft);\n  background: var(--card-2);\n  display:flex; align-items:center; gap:16px; flex-wrap: wrap;\n}\n.ff-left{ display:flex; align-items:center; gap:10px; }\n.ff-k{ font-size: 12px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform: uppercase; }\n.ff-v{ color: var(--ink); font-weight: 500; font-size: 13px; }\n.ff-right{ margin-left:auto; display:flex; align-items:center; gap:8px; }\n\n/* Column settings */\n.col-list{\n  padding: 8px 26px;\n  overflow-y: auto; flex: 1;\n  display: flex; flex-direction: column;\n}\n.col-row{\n  display: grid;\n  grid-template-columns: 22px 1fr auto auto;\n  align-items: center; gap: 12px;\n  padding: 12px 4px;\n  border-bottom: 1px dashed var(--line-soft);\n  color: var(--ink-2);\n}\n.col-row:last-child{ border-bottom: 0; }\n.col-handle{\n  width: 22px; height: 22px; color: var(--ink-3);\n  display: grid; place-items: center; opacity: .6;\n}\n.col-handle svg{ width: 18px; height: 18px; }\n.col-name{\n  font-size: 14.5px; color: var(--ink);\n  display: inline-flex; align-items: center; gap: 8px;\n}\n.col-row:not(.is-on) .col-name{ color: var(--ink-3); }\n.col-lock{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size: 10px; letter-spacing:0;\n  background: rgba(17,17,17,.06); color: var(--ink-3);\n  padding: 2px 7px; border-radius: 999px; text-transform: uppercase;\n}\n.col-order{ display:flex; gap: 2px; }\n\n.switch{\n  appearance:none; cursor:pointer; border:0;\n  width: 38px; height: 22px; border-radius: 999px;\n  background: rgba(17,17,17,.18);\n  position: relative; transition: background .15s; padding: 0;\n}\n.switch:hover{ background: rgba(17,17,17,.28); }\n.switch.is-on{ background: var(--ink); }\n.switch:disabled{ opacity: .4; cursor: default; }\n.switch-knob{\n  position: absolute; top: 2px; left: 2px;\n  width: 18px; height: 18px; border-radius: 50%;\n  background: var(--card);\n  box-shadow: 0 1px 2px rgba(17,17,17,.18);\n  transition: transform .18s cubic-bezier(.2,.7,.3,1);\n}\n.switch.is-on .switch-knob{ transform: translateX(16px); }\n\n/* Bulk price */\n.bulk-hint{\n  font-size: 12.5px; color: var(--ink-3);\n  padding: 8px 12px; background: var(--bg-2);\n  border-radius: 8px; line-height: 1.4;\n}\n\n/* History */\n.hist-list{\n  padding: 14px 26px 16px;\n  overflow-y: auto; flex: 1;\n  display: flex; flex-direction: column;\n}\n.hist-row{\n  display: grid;\n  grid-template-columns: 80px 24px 1fr;\n  gap: 12px; padding: 4px 0;\n}\n.hist-date{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size: 11.5px; color: var(--ink-3);\n  padding-top: 10px;\n}\n.hist-rail{ position: relative; align-self: stretch; display: flex; justify-content: center; }\n.hist-dot{\n  width: 10px; height: 10px; border-radius: 50%;\n  background: var(--accent); margin-top: 14px;\n  box-shadow: 0 0 0 3px var(--card); z-index: 1;\n}\n.hist-line{\n  position: absolute; left: 50%; top: 26px; bottom: -8px;\n  transform: translateX(-50%);\n  width: 1px; background: var(--line);\n}\n.hist-body{ padding: 8px 0 14px; }\n.hist-action{ font-size: 14px; font-weight: 600; color: var(--ink); }\n.hist-detail{ font-size: 13px; color: var(--ink-2); margin-top: 2px; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.hist-who{ font-size: 11.5px; color: var(--ink-3); margin-top: 4px; }\n\n/* Toast */\n.page-toast{\n  position:fixed; left:50%; bottom: 36px; transform: translateX(-50%);\n  z-index: 60;\n  background: var(--ink); color: var(--card);\n  padding: 12px 22px; border-radius: 999px;\n  font-size: 14px;\n  box-shadow: 0 24px 60px -20px rgba(17,17,17,.4);\n  animation: toastIn .2s ease-out;\n}\n@keyframes toastIn{ from { opacity:0; transform: translate(-50%, 8px); } }\n\n/* responsive */\n@media (max-width: 1280px){\n  .content{ max-width: none; }\n}\n@media (max-width: 880px){\n  .modal-body.cols-2{ grid-template-columns: 1fr; }\n  .fset-grid .fld{ grid-column: span 12 !important; }\n  .layout{ grid-template-columns: 72px 1fr; }\n}\n";
(function injectCss() {
  if (document.getElementById('items-css')) return;
  var s = document.createElement('style');
  s.id = 'items-css';
  s.textContent = css;
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App, null));