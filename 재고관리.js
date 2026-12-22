"use strict";

var _excluded = ["label", "value", "onChange", "placeholder", "required", "hint", "monospace", "suffix"];
function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
(function () {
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
  var STATUS_OPTIONS = ["사용중", "사용중지"];
  var ITEM_FIELDS = [{
    key: "code",
    label: "품목코드",
    required: true,
    mono: true,
    placeholder: "자동 생성됨"
  }, {
    key: "name",
    label: "품목명",
    required: true
  }, {
    key: "spec",
    label: "규격"
  }, {
    key: "unit",
    label: "단위"
  }, {
    key: "stock",
    label: "현재고",
    required: true,
    mono: true
  }, {
    key: "safety",
    label: "안전재고",
    mono: true
  }, {
    key: "cost",
    label: "재고단가",
    mono: true,
    money: true
  }, {
    key: "storage",
    label: "보관방법"
  }, {
    key: "status",
    label: "상태",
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
  var STOCK_VIEW_TABS = ["현황", "변동표", "수불부", "조정"];
  var STOCK_PERIODS = ["오늘", "이번 주", "이번 달", "지난 달", "올해", "기본"];
  var STOCK_TODAY = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  function clampDateStr(v) {
    if (!v) return v;
    var p = v.split("-");
    if (p[0] && p[0].length > 4) p[0] = p[0].slice(0, 4);
    return p.join("-");
  }
  function stockPeriodRange(period, custom) {
    var d = new Date(STOCK_TODAY + "T00:00:00");
    var iso = function iso(x) {
      return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
    };
    var y = d.getFullYear(),
      m = d.getMonth();
    if (period === "오늘") return {
      from: STOCK_TODAY,
      to: STOCK_TODAY
    };
    if (period === "이번 주") {
      var s = new Date(d);
      s.setDate(d.getDate() - (d.getDay() + 6) % 7);
      return {
        from: iso(s),
        to: STOCK_TODAY
      };
    }
    if (period === "이번 달") return {
      from: iso(new Date(y, m, 1)),
      to: iso(new Date(y, m + 1, 0))
    };
    if (period === "지난 달") return {
      from: iso(new Date(y, m - 1, 1)),
      to: iso(new Date(y, m, 0))
    };
    if (period === "올해") return {
      from: y + "-01-01",
      to: y + "-12-31"
    };
    return custom || {
      from: "",
      to: ""
    };
  }
  function docsToMoves(items, shared, range) {
    var P = shared && shared.매입,
      S = shared && shared.매출;
    if (!P && !S && !(shared && shared.조정 && shared.조정.length)) return null;
    var inRange = function inRange(dt) {
      return (!range.from || dt >= range.from) && (!range.to || dt <= range.to);
    };
    var norm = function norm(s) {
      return String(s || "").replace(/\s+/g, "").replace(/\(.*?\)/g, "").toLowerCase();
    };
    var byName = new Map(items.map(function (it) {
      return [norm(it.name), it];
    }));
    var byCode = new Map(items.map(function (it) {
      return [norm(it.code), it];
    }));
    var find = function find(label) {
      var n = norm(label);
      if (!n) return null;
      return byCode.get(n) || byName.get(n) || items.find(function (it) {
        var m = norm(it.name);
        return m && (m.indexOf(n) === 0 || n.indexOf(m) === 0);
      }) || null;
    };
    var out = [];
    var push = function push(docs, type, refPre) {
      return (docs || []).forEach(function (d) {
        if (!d.date || !inRange(String(d.date).slice(0, 10))) return;
        if (d.deleted || d.status && d.status !== "완료") return;
        (d.lines || []).forEach(function (l, i) {
          var it = l.code && byCode.get(norm(l.code)) || find(l.item);
          var q = Number(l.qty) || 0;
          if (!it || !q) return;
          out.push({
            id: d.id + "-" + i,
            date: d.date,
            itemId: it.id,
            type: type,
            qty: q,
            ref: refPre + " " + d.id,
            partner: d.partner || "",
            by: ""
          });
        });
      });
    };
    push(P, "입고", "매입");
    push(S, "출고", "매출");
    nmResolveAdj(shared.조정 || []).forEach(function (e) {
      if (!e.date || !inRange(e.date)) return;
      var it = byCode.get(norm(e.code));
      var q = Number(e.qty) || 0;
      if (!it || !q) return;
      out.push({
        id: e.id,
        date: e.date,
        itemId: it.id,
        type: "조정",
        qty: q,
        ref: "조정 " + e.docId + (e.reason ? " · " + e.reason : ""),
        partner: "",
        by: e.by || ""
      });
    });
    return out.sort(function (a, b) {
      return a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1;
    });
  }
  var ADJ_DOC_KEY = "nonamed.docs.adjust.v1";
  function readAdjDocs() {
    try {
      var v = JSON.parse(localStorage.getItem(ADJ_DOC_KEY));
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  }
  function writeAdjDocs(docs) {
    try {
      localStorage.setItem(ADJ_DOC_KEY, JSON.stringify(docs));
    } catch (e) {}
    window.dispatchEvent(new CustomEvent("nonamed:docs", {
      detail: {
        kind: "조정"
      }
    }));
  }
  var ADJ_REASONS = ["실사 차이", "파손·폐기", "분실", "샘플 사용", "기타"];
  function AdjEntryModal(_ref) {
    var open = _ref.open,
      initial = _ref.initial,
      items = _ref.items,
      onSave = _ref.onSave,
      onDelete = _ref.onDelete,
      onClose = _ref.onClose;
    var wf = useWinFrame("nonamed.stock.adjentry", 900, open);
    var blankLine = function blankLine() {
      return {
        code: "",
        qty: "",
        memo: ""
      };
    };
    var _useState = useState(STOCK_TODAY),
      _useState2 = _slicedToArray(_useState, 2),
      date = _useState2[0],
      setDate = _useState2[1];
    var _useState3 = useState(""),
      _useState4 = _slicedToArray(_useState3, 2),
      mgr = _useState4[0],
      setMgr = _useState4[1];
    var _useState5 = useState([blankLine(), blankLine(), blankLine()]),
      _useState6 = _slicedToArray(_useState5, 2),
      lines = _useState6[0],
      setLines = _useState6[1];
    var _useState7 = useState(null),
      _useState8 = _slicedToArray(_useState7, 2),
      pick = _useState8[0],
      setPick = _useState8[1];
    var _useState9 = useState(""),
      _useState0 = _slicedToArray(_useState9, 2),
      err = _useState0[0],
      setErr = _useState0[1];
    useEffect(function () {
      if (!open) return;
      setErr("");
      setPick(null);
      if (initial) {
        setDate(initial.date || STOCK_TODAY);
        setMgr(initial.mgr || "");
        var ls = (initial.lines || []).map(function (l) {
          var _l$qty;
          return {
            code: l.code,
            qty: String((_l$qty = l.qty) !== null && _l$qty !== void 0 ? _l$qty : ""),
            memo: l.memo || ""
          };
        });
        while (ls.length < 3) ls.push(blankLine());
        setLines(ls);
      } else {
        setDate(STOCK_TODAY);
        setMgr("");
        setLines([blankLine(), blankLine(), blankLine()]);
      }
    }, [open]);
    var byCode = function byCode(c) {
      return items.find(function (x) {
        return String(x.code || x.id) === String(c);
      }) || null;
    };
    var setLine = function setLine(i, patch) {
      return setLines(function (prev) {
        var next = prev.map(function (l, j) {
          return j === i ? _objectSpread(_objectSpread({}, l), patch) : l;
        });
        if (i === next.length - 1 && (next[i].code || next[i].qty)) next.push(blankLine());
        return next;
      });
    };
    var save = function save() {
      var ls = lines.filter(function (l) {
        return l.code;
      }).map(function (l) {
        var it = byCode(l.code);
        return {
          code: l.code,
          name: it ? it.name : "",
          spec: it ? it.spec || "" : "",
          unit: it ? it.unit || "" : "",
          qty: Number(String(l.qty).replace(/[^\d.-]/g, "")),
          memo: l.memo.trim()
        };
      });
      if (!date) {
        setErr("일자를 입력하세요.");
        return;
      }
      if (!ls.length) {
        setErr("품목을 입력하세요.");
        return;
      }
      if (ls.some(function (l) {
        return lines.find(function (x) {
          return x.code === l.code;
        }).qty === "" || isNaN(l.qty);
      })) {
        setErr("수량을 입력하세요.");
        return;
      }
      if (new Set(ls.map(function (l) {
        return l.code;
      })).size !== ls.length) {
        setErr("같은 품목이 두 줄 있습니다.");
        return;
      }
      onSave(_objectSpread(_objectSpread({}, initial || {}), {}, {
        date: date,
        mgr: mgr.trim(),
        lines: ls
      }));
    };
    useEffect(function () {
      if (!open) return;
      var fn = function fn(e) {
        if (document.querySelector(".nmsp-root")) return;
        if (e.key === "Escape") {
          e.stopImmediatePropagation();
          if (pick) setPick(null);else onClose();
        } else if (e.key === "F8") {
          e.stopImmediatePropagation();
          e.preventDefault();
          save();
        }
      };
      window.addEventListener("keydown", fn, true);
      return function () {
        return window.removeEventListener("keydown", fn, true);
      };
    });
    if (!open) return null;
    var loadStock = function loadStock() {
      setLines(function (prev) {
        return prev.map(function (l) {
          return l.code ? _objectSpread(_objectSpread({}, l), {}, {
            qty: String(nmStockAt(l.code, date, initial && initial.id))
          }) : l;
        });
      });
    };
    var sugg = function sugg(q) {
      var t = String(q || "").trim().toLowerCase();
      return items.filter(function (x) {
        return !nmItemStopped(x) && (!t || ((x.code || "") + " " + x.name + " " + (x.spec || "")).toLowerCase().includes(t));
      }).slice(0, 10);
    };
    return React.createElement("div", {
      className: "modal-root",
      role: "dialog",
      "aria-modal": "true"
    }, React.createElement("div", {
      className: "modal-scrim",
      onClick: onClose
    }), React.createElement("div", {
      className: "modal adj-entry",
      style: wf.winStyle
    }, React.createElement(wf.WinResize, null), React.createElement("header", {
      className: "modal-head modal-head-drag",
      onMouseDown: wf.onWinDragDown
    }, React.createElement("div", null, React.createElement("h2", {
      className: "modal-title"
    }, initial ? "재고 조정 수정" : "재고 조정")), React.createElement("div", {
      className: "modal-head-actions"
    }, React.createElement(wf.WinTools, null), initial ? React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-danger",
      onClick: function onClick() {
        return onDelete(initial);
      }
    }, I.trash, " \uC0AD\uC81C") : null, React.createElement("button", {
      type: "button",
      className: "modal-close",
      onClick: onClose
    }, I.close))), React.createElement("div", {
      className: "ae-body"
    }, React.createElement("div", {
      className: "ae-head"
    }, React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uC77C\uC790"), React.createElement(NmDate, {
      className: "fld-input is-mono",
      value: date,
      max: "9999-12-31",
      onChange: function onChange(e) {
        return setDate(clampDateStr(e.target.value));
      }
    })), React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uB2F4\uB2F9\uC790"), React.createElement("input", {
      className: "fld-input",
      value: mgr,
      onChange: function onChange(e) {
        return setMgr(e.target.value);
      }
    }))), React.createElement("div", {
      className: "ae-tools"
    }, React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-sm",
      onClick: loadStock
    }, "\uC7AC\uACE0\uBD88\uB7EC\uC624\uAE30")), React.createElement("div", {
      className: "nm-lt",
      style: {
        "--lt-cols": "44px 120px minmax(140px,1.4fr) 100px 70px 100px minmax(120px,1fr) 32px"
      }
    }, React.createElement("div", {
      className: "nm-lt-row nm-lt-hd"
    }, React.createElement("span", null, "No"), React.createElement("span", null, "\uD488\uBAA9\uCF54\uB4DC"), React.createElement("span", null, "\uD488\uBAA9\uBA85"), React.createElement("span", null, "\uADDC\uACA9"), React.createElement("span", null, "\uB2E8\uC704"), React.createElement("span", {
      className: "r"
    }, "\uC218\uB7C9"), React.createElement("span", null, "\uC801\uC694"), React.createElement("span", null)), lines.map(function (l, i) {
      var it = byCode(l.code);
      return React.createElement("div", {
        className: "nm-lt-row",
        key: i
      }, React.createElement("span", {
        className: "nm-lt-no"
      }, i + 1), React.createElement("span", {
        className: "nm-lt-c",
        "data-l": "\uD488\uBAA9\uCF54\uB4DC"
      }, React.createElement(NmItemCell, {
        items: items,
        value: l.code,
        exclude: lines.filter(function (x, j) {
          return j !== i;
        }).map(function (x) {
          return x.code;
        }).filter(Boolean),
        onChange: function onChange(c) {
          return setLine(i, {
            code: c
          });
        }
      })), React.createElement("span", {
        className: "nm-lt-c nm-lt-ro is-w is-t",
        "data-l": "\uD488\uBAA9\uBA85"
      }, it ? it.name : ""), React.createElement("span", {
        className: "nm-lt-c nm-lt-ro",
        "data-l": "\uADDC\uACA9"
      }, it ? it.spec || "" : ""), React.createElement("span", {
        className: "nm-lt-c nm-lt-ro",
        "data-l": "\uB2E8\uC704"
      }, it ? it.unit || "" : ""), React.createElement("span", {
        className: "nm-lt-c",
        "data-l": "\uC218\uB7C9"
      }, React.createElement("input", {
        className: "nm-lt-in is-mono r",
        inputMode: "decimal",
        value: l.qty,
        onChange: function onChange(e) {
          return setLine(i, {
            qty: e.target.value.replace(/[^\d.-]/g, "")
          });
        }
      })), React.createElement("span", {
        className: "nm-lt-c is-f",
        "data-l": "\uC801\uC694"
      }, React.createElement("input", {
        className: "nm-lt-in",
        value: l.memo,
        onChange: function onChange(e) {
          return setLine(i, {
            memo: e.target.value
          });
        }
      })), React.createElement("button", {
        type: "button",
        className: "nm-lt-x",
        "aria-label": "\uC904 \uC0AD\uC81C",
        onClick: function onClick() {
          return setLines(function (prev) {
            return prev.length > 1 ? prev.filter(function (_, j) {
              return j !== i;
            }) : [blankLine()];
          });
        }
      }, I.close));
    }), React.createElement("div", {
      className: "nm-lt-row nm-lt-ft"
    }, React.createElement("span", null), React.createElement("span", null), React.createElement("span", null), React.createElement("span", null), React.createElement("span", null), React.createElement("span", {
      className: "r is-mono nm-lt-sum"
    }, formatMoney(lines.reduce(function (a, l) {
      return a + (Number(l.qty) || 0);
    }, 0))), React.createElement("span", null), React.createElement("span", null))), err ? React.createElement("div", {
      className: "entry-err"
    }, err) : null), React.createElement("footer", {
      className: "modal-foot"
    }, React.createElement("div", {
      className: "ff-left"
    }), React.createElement("div", {
      className: "ff-right"
    }, React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: onClose
    }, "\uB2EB\uAE30"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      onClick: save
    }, "\uC800\uC7A5 ", React.createElement("kbd", {
      className: "btn-kbd"
    }, "F8"))))));
  }
  function AdjustModal(_ref2) {
    var open = _ref2.open,
      items = _ref2.items,
      onSave = _ref2.onSave,
      onClose = _ref2.onClose;
    var _useState1 = useState(""),
      _useState10 = _slicedToArray(_useState1, 2),
      itemId = _useState10[0],
      setItemId = _useState10[1];
    var _useState11 = useState(STOCK_TODAY),
      _useState12 = _slicedToArray(_useState11, 2),
      date = _useState12[0],
      setDate = _useState12[1];
    var _useState13 = useState("+"),
      _useState14 = _slicedToArray(_useState13, 2),
      dir = _useState14[0],
      setDir = _useState14[1];
    var _useState15 = useState(""),
      _useState16 = _slicedToArray(_useState15, 2),
      qty = _useState16[0],
      setQty = _useState16[1];
    var _useState17 = useState(ADJ_REASONS[0]),
      _useState18 = _slicedToArray(_useState17, 2),
      reason = _useState18[0],
      setReason = _useState18[1];
    var _useState19 = useState(""),
      _useState20 = _slicedToArray(_useState19, 2),
      memo = _useState20[0],
      setMemo = _useState20[1];
    var _useState21 = useState(""),
      _useState22 = _slicedToArray(_useState21, 2),
      q = _useState22[0],
      setQ = _useState22[1];
    useEffect(function () {
      if (open) {
        setItemId("");
        setDate(STOCK_TODAY);
        setDir("+");
        setQty("");
        setReason(ADJ_REASONS[0]);
        setMemo("");
        setQ("");
      }
    }, [open]);
    useEffect(function () {
      if (!open) return;
      var fn = function fn(e) {
        if (e.key === "Escape") {
          e.stopImmediatePropagation();
          onClose();
        } else if (e.key === "F8") {
          e.stopImmediatePropagation();
          e.preventDefault();
          submit();
        }
      };
      window.addEventListener("keydown", fn, true);
      return function () {
        return window.removeEventListener("keydown", fn, true);
      };
    });
    if (!open) return null;
    var it = items.find(function (x) {
      return x.id === itemId;
    });
    var n = Math.abs(Number(qty) || 0);
    var signed = dir === "+" ? n : -n;
    var after = it ? (Number(it.stock) || 0) + signed : null;
    var list = items.filter(function (x) {
      var s = q.trim().toLowerCase();
      return !s || [x.code, x.name, x.spec].some(function (v) {
        return (v || "").toLowerCase().includes(s);
      });
    }).slice(0, 8);
    var submit = function submit() {
      if (!it || !n) return;
      onSave({
        itemId: it.id,
        item: it.name,
        date: date,
        qty: signed,
        reason: reason,
        memo: memo
      });
    };
    return React.createElement("div", {
      className: "modal-root",
      role: "dialog",
      "aria-modal": "true"
    }, React.createElement("div", {
      className: "modal-scrim",
      onClick: onClose
    }), React.createElement("div", {
      className: "modal modal-sm adj-modal"
    }, React.createElement("header", {
      className: "modal-head"
    }, React.createElement("div", null, React.createElement("h2", {
      className: "modal-title"
    }, "\uC7AC\uACE0 \uC870\uC815")), React.createElement("button", {
      type: "button",
      className: "modal-close",
      onClick: onClose
    }, I.close)), React.createElement("div", {
      className: "adj-body"
    }, React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uD488\uBAA9"), it ? React.createElement("div", {
      className: "adj-picked"
    }, React.createElement("span", {
      className: "adj-code"
    }, it.code), React.createElement("b", null, it.name), React.createElement("span", {
      className: "adj-spec"
    }, it.spec), React.createElement("span", {
      className: "adj-stock"
    }, "\uD604\uC7AC \uC7AC\uACE0 ", formatMoney(it.stock), " ", it.unit), React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-sm",
      onClick: function onClick() {
        return setItemId("");
      }
    }, "\uBCC0\uACBD")) : React.createElement("div", {
      className: "adj-pick"
    }, React.createElement("input", {
      className: "fld-input",
      autoFocus: true,
      placeholder: "\uD488\uBAA9\uCF54\uB4DC\xB7\uD488\uBAA9\uBA85 \uAC80\uC0C9",
      value: q,
      onChange: function onChange(e) {
        return setQ(e.target.value);
      }
    }), React.createElement("div", {
      className: "adj-list"
    }, list.map(function (x) {
      return React.createElement("button", {
        key: x.id,
        type: "button",
        className: "adj-opt",
        onClick: function onClick() {
          return setItemId(x.id);
        }
      }, React.createElement("span", {
        className: "adj-code"
      }, x.code), React.createElement("span", null, x.name), React.createElement("span", {
        className: "adj-spec"
      }, x.spec), React.createElement("span", {
        className: "adj-stock"
      }, formatMoney(x.stock), " ", x.unit));
    }), list.length === 0 ? React.createElement("div", {
      className: "adj-empty"
    }, "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4") : null))), React.createElement("div", {
      className: "adj-row"
    }, React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uC870\uC815\uC77C"), React.createElement(NmDate, {
      className: "fld-input is-mono",
      value: date,
      onChange: function onChange(e) {
        return setDate(clampDateStr(e.target.value));
      }
    })), React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uC99D\uAC10"), React.createElement("div", {
      className: "seg adj-seg"
    }, React.createElement("button", {
      type: "button",
      className: "seg-item ".concat(dir === "+" ? "is-on" : ""),
      onClick: function onClick() {
        return setDir("+");
      }
    }, "+ \uC99D\uAC00"), React.createElement("button", {
      type: "button",
      className: "seg-item ".concat(dir === "-" ? "is-on" : ""),
      onClick: function onClick() {
        return setDir("-");
      }
    }, "\u2212 \uAC10\uC18C"))), React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uC218\uB7C9"), React.createElement("input", {
      type: "number",
      min: "0",
      className: "fld-input is-mono",
      value: qty,
      onChange: function onChange(e) {
        return setQty(e.target.value);
      },
      placeholder: "0"
    }))), React.createElement("div", {
      className: "adj-row"
    }, React.createElement(SelectField, {
      label: "\uC0AC\uC720",
      value: reason,
      onChange: setReason,
      options: ADJ_REASONS
    }), React.createElement("label", {
      className: "fld"
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uBE44\uACE0"), React.createElement("input", {
      className: "fld-input",
      value: memo,
      onChange: function onChange(e) {
        return setMemo(e.target.value);
      },
      placeholder: "\uC120\uD0DD"
    }))), it && n ? React.createElement("div", {
      className: "adj-preview"
    }, formatMoney(it.stock), " \u2192 ", React.createElement("b", null, formatMoney(after)), " ", it.unit, " ", React.createElement("span", {
      className: signed > 0 ? "sv-in" : "sv-out"
    }, "(", signed > 0 ? "+" : "−", formatMoney(n), ")")) : null), React.createElement("footer", {
      className: "modal-foot"
    }, React.createElement("div", {
      className: "ff-left"
    }), React.createElement("div", {
      className: "ff-right"
    }, React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: onClose
    }, "\uB2EB\uAE30"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      disabled: !it || !n,
      onClick: submit
    }, "\uC870\uC815 \uC800\uC7A5 ", React.createElement("kbd", {
      className: "btn-kbd"
    }, "F8"))))));
  }
  function buildStockMoves(items, range) {
    var out = [];
    var ym = (range.from || range.to || STOCK_TODAY).slice(0, 7);
    var inRange = function inRange(dt) {
      return (!range.from || dt >= range.from) && (!range.to || dt <= range.to);
    };
    var REFS_IN = ["매입 PO-", "반품입고 RT-"],
      REFS_OUT = ["매출 SO-", "폐기 WS-"];
    items.forEach(function (it, i) {
      var seed = i * 7 + 3;
      var n = 3 + seed % 4;
      for (var k = 0; k < n; k++) {
        var day = String(1 + seed * (k + 2) * 5 % 28).padStart(2, "0");
        var t = (seed + k) % 5;
        var type = t === 4 ? "조정" : t % 2 === 0 ? "입고" : "출고";
        var base = Math.max(1, Math.round((Number(it.stock) || 10) * (0.15 + (seed + k) % 4 * 0.1)));
        var qty = type === "조정" ? ((seed + k) % 2 ? -1 : 1) * Math.max(1, Math.round(base / 3)) : base;
        var ref = type === "입고" ? REFS_IN[k % 2] + String(1000 + i * 7 + k) : type === "출고" ? REFS_OUT[k % 2] + String(2000 + i * 5 + k) : "실사 조정";
        out.push({
          id: it.id + "-" + k,
          date: ym + "-" + day,
          itemId: it.id,
          type: type,
          qty: qty,
          ref: ref,
          partner: type === "입고" ? it.partner : type === "출고" ? PARTNERS[(i + k) % PARTNERS.length] : "",
          by: ["김예진", "박동훈", "이수민"][(i + k) % 3]
        });
      }
    });
    return out.filter(function (m) {
      return inRange(m.date);
    }).sort(function (a, b) {
      return a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1;
    });
  }
  function stockMoveSummary(it, moves) {
    var inQ = 0,
      outQ = 0,
      adj = 0;
    moves.filter(function (m) {
      return m.itemId === it.id;
    }).forEach(function (m) {
      if (m.type === "입고") inQ += m.qty;else if (m.type === "출고") outQ += m.qty;else adj += m.qty;
    });
    var end = Number(it.stock) || 0;
    var open = end - inQ + outQ - adj;
    return {
      open: open,
      inQ: inQ,
      outQ: outQ,
      adj: adj,
      end: end
    };
  }
  var PARTNERS = ["한양식자재", "송파유통", "동대문푸드", "마포정육점", "성수냉동", "종로식자재마트", "강서물산", "광진수산"];
  var INITIAL_ITEMS = [{
    id: "I-0001",
    code: "VG-001",
    name: "양배추",
    spec: "1kg",
    category: "채소 > 엽채류",
    unit: "kg",
    cost: 1200,
    price: 1800,
    stock: 48,
    safety: 20,
    status: "판매중",
    tax: "면세",
    partner: "한양식자재",
    barcode: "8801234500011",
    expiry: "7일",
    storage: "냉장 0~4℃",
    note: "국내산",
    updated: "2026-05-25"
  }, {
    id: "I-0002",
    code: "VG-002",
    name: "백김치",
    spec: "500g",
    category: "가공식품 > 김치",
    unit: "개",
    cost: 4800,
    price: 5200,
    stock: 32,
    safety: 15,
    status: "판매중",
    tax: "면세",
    partner: "한양식자재",
    barcode: "8801234500028",
    expiry: "30일",
    storage: "냉장 0~4℃",
    note: "",
    updated: "2026-05-26"
  }, {
    id: "I-0003",
    code: "NL-001",
    name: "신라면",
    spec: "5입",
    category: "가공식품 > 라면",
    unit: "박스",
    cost: 3600,
    price: 4500,
    stock: 12,
    safety: 20,
    status: "판매중",
    tax: "과세",
    partner: "송파유통",
    barcode: "8801043033006",
    expiry: "6개월",
    storage: "실온",
    note: "품절 주의",
    updated: "2026-05-24"
  }, {
    id: "I-0004",
    code: "MT-001",
    name: "한우 등심",
    spec: "500g",
    category: "육류 > 한우",
    unit: "kg",
    cost: 48000,
    price: 62000,
    stock: 6,
    safety: 5,
    status: "판매중",
    tax: "면세",
    partner: "마포정육점",
    barcode: "",
    expiry: "3일",
    storage: "냉장 0~2℃",
    note: "1++ 등급",
    updated: "2026-05-27"
  }, {
    id: "I-0005",
    code: "MT-002",
    name: "삼겹살",
    spec: "1kg",
    category: "육류 > 돼지",
    unit: "kg",
    cost: 14000,
    price: 18900,
    stock: 14,
    safety: 10,
    status: "판매중",
    tax: "면세",
    partner: "마포정육점",
    barcode: "",
    expiry: "3일",
    storage: "냉장 0~2℃",
    note: "",
    updated: "2026-05-26"
  }, {
    id: "I-0006",
    code: "SF-001",
    name: "새우 (대)",
    spec: "500g",
    category: "수산물 > 갑각류",
    unit: "kg",
    cost: 18000,
    price: 24000,
    stock: 8,
    safety: 6,
    status: "판매중",
    tax: "면세",
    partner: "광진수산",
    barcode: "",
    expiry: "30일",
    storage: "냉동 -18℃",
    note: "베트남산",
    updated: "2026-05-23"
  }, {
    id: "I-0007",
    code: "OI-001",
    name: "식용유 (콩)",
    spec: "1.8L",
    category: "가공식품 > 유지",
    unit: "병",
    cost: 5200,
    price: 6900,
    stock: 24,
    safety: 12,
    status: "판매중",
    tax: "과세",
    partner: "동대문푸드",
    barcode: "8801007033219",
    expiry: "18개월",
    storage: "실온",
    note: "",
    updated: "2026-05-20"
  }, {
    id: "I-0008",
    code: "RC-001",
    name: "백미",
    spec: "20kg",
    category: "곡물",
    unit: "포",
    cost: 48000,
    price: 62000,
    stock: 5,
    safety: 3,
    status: "판매중",
    tax: "면세",
    partner: "종로식자재마트",
    barcode: "",
    expiry: "12개월",
    storage: "실온 건조",
    note: "국내산",
    updated: "2026-05-18"
  }, {
    id: "I-0009",
    code: "SP-001",
    name: "고추장",
    spec: "3kg",
    category: "가공식품 > 장류",
    unit: "통",
    cost: 11000,
    price: 14500,
    stock: 18,
    safety: 8,
    status: "판매중",
    tax: "과세",
    partner: "동대문푸드",
    barcode: "8801043501293",
    expiry: "24개월",
    storage: "실온",
    note: "",
    updated: "2026-05-22"
  }, {
    id: "I-0010",
    code: "DR-001",
    name: "콜라",
    spec: "500ml",
    category: "음료",
    unit: "캔",
    cost: 600,
    price: 1200,
    stock: 120,
    safety: 48,
    status: "판매중",
    tax: "과세",
    partner: "송파유통",
    barcode: "8801056100016",
    expiry: "9개월",
    storage: "실온",
    note: "",
    updated: "2026-05-19"
  }, {
    id: "I-0011",
    code: "DR-002",
    name: "보리음료",
    spec: "500ml",
    category: "음료",
    unit: "병",
    cost: 800,
    price: 1400,
    stock: 0,
    safety: 24,
    status: "품절",
    tax: "과세",
    partner: "송파유통",
    barcode: "",
    expiry: "6개월",
    storage: "실온",
    note: "단가 재계약 예정",
    updated: "2026-05-15"
  }, {
    id: "I-0012",
    code: "VG-003",
    name: "대파",
    spec: "500g",
    category: "채소 > 양념채소",
    unit: "단",
    cost: 2200,
    price: 3000,
    stock: 30,
    safety: 15,
    status: "판매중",
    tax: "면세",
    partner: "한양식자재",
    barcode: "",
    expiry: "7일",
    storage: "냉장 0~4℃",
    note: "",
    updated: "2026-05-26"
  }, {
    id: "I-0013",
    code: "SF-002",
    name: "고등어",
    spec: "마리",
    category: "수산물 > 어류",
    unit: "마리",
    cost: 3500,
    price: 5500,
    stock: 20,
    safety: 10,
    status: "판매중",
    tax: "면세",
    partner: "광진수산",
    barcode: "",
    expiry: "3일",
    storage: "냉장 0~2℃",
    note: "노르웨이산",
    updated: "2026-05-25"
  }, {
    id: "I-0014",
    code: "SP-002",
    name: "참기름",
    spec: "320ml",
    category: "가공식품 > 유지",
    unit: "병",
    cost: 6800,
    price: 9200,
    stock: 14,
    safety: 8,
    status: "판매중",
    tax: "과세",
    partner: "동대문푸드",
    barcode: "8801007088201",
    expiry: "12개월",
    storage: "실온",
    note: "",
    updated: "2026-05-21"
  }, {
    id: "I-0015",
    code: "FR-001",
    name: "닭가슴살 (냉동)",
    spec: "1kg",
    category: "육류 > 닭",
    unit: "kg",
    cost: 7800,
    price: 10500,
    stock: 22,
    safety: 12,
    status: "판매중",
    tax: "면세",
    partner: "성수냉동",
    barcode: "",
    expiry: "6개월",
    storage: "냉동 -18℃",
    note: "",
    updated: "2026-05-24"
  }];
  INITIAL_ITEMS.length = 0;
  var ALL_COLUMNS = [{
    key: "code",
    label: "품목코드",
    width: "110px",
    kind: "mono"
  }, {
    key: "name",
    label: "품목명",
    width: "minmax(180px, 1.6fr)",
    kind: "name",
    locked: true
  }, {
    key: "spec",
    label: "규격",
    width: "110px",
    kind: "text"
  }, {
    key: "unit",
    label: "단위",
    width: "70px",
    kind: "text"
  }, {
    key: "stock",
    label: "현재고",
    width: "100px",
    kind: "stock"
  }, {
    key: "safety",
    label: "안전재고",
    width: "100px",
    kind: "num"
  }, {
    key: "cost",
    label: "재고단가",
    width: "110px",
    kind: "price"
  }, {
    key: "storage",
    label: "보관",
    width: "130px",
    kind: "text"
  }, {
    key: "updated",
    label: "최종반영",
    width: "110px",
    kind: "text"
  }, {
    key: "status",
    label: "사용여부",
    width: "90px",
    kind: "chip"
  }];
  var DEFAULT_VISIBLE_COLS = ["code", "name", "spec", "unit", "stock", "safety", "cost", "status"];
  var MOVE_COLS = [{
    key: "code",
    label: "품목코드",
    width: "110px",
    kind: "mono"
  }, {
    key: "name",
    label: "품목명",
    width: "minmax(180px,1.6fr)",
    kind: "name",
    locked: true
  }, {
    key: "spec",
    label: "규격",
    width: "90px",
    kind: "text"
  }, {
    key: "unit",
    label: "단위",
    width: "64px",
    kind: "text"
  }, {
    key: "open",
    label: "기초재고",
    width: "96px",
    kind: "num"
  }, {
    key: "inQ",
    label: "입고",
    width: "96px",
    kind: "num"
  }, {
    key: "outQ",
    label: "출고",
    width: "96px",
    kind: "num"
  }, {
    key: "adj",
    label: "조정",
    width: "96px",
    kind: "num"
  }, {
    key: "end",
    label: "기말재고",
    width: "104px",
    kind: "num"
  }];
  var LEDGER_COLS = [{
    key: "date",
    label: "일자",
    width: "96px",
    kind: "mono",
    locked: true
  }, {
    key: "type",
    label: "구분",
    width: "80px",
    kind: "text"
  }, {
    key: "ref",
    label: "적요 (전표)",
    width: "minmax(160px,1.4fr)",
    kind: "text"
  }, {
    key: "partner",
    label: "거래처",
    width: "minmax(110px,1fr)",
    kind: "text"
  }, {
    key: "inQ",
    label: "입고",
    width: "84px",
    kind: "num"
  }, {
    key: "outQ",
    label: "출고",
    width: "84px",
    kind: "num"
  }, {
    key: "bal",
    label: "잔량",
    width: "90px",
    kind: "num"
  }, {
    key: "by",
    label: "담당",
    width: "72px",
    kind: "text"
  }];
  var ADJ_COLS = [{
    key: "id",
    label: "전표번호",
    width: "110px",
    kind: "mono",
    locked: true
  }, {
    key: "date",
    label: "조정일",
    width: "104px",
    kind: "mono"
  }, {
    key: "code",
    label: "품목코드",
    width: "100px",
    kind: "mono"
  }, {
    key: "item",
    label: "품목명",
    width: "minmax(180px,1.6fr)",
    kind: "name"
  }, {
    key: "unit",
    label: "단위",
    width: "64px",
    kind: "text"
  }, {
    key: "qty",
    label: "증감",
    width: "96px",
    kind: "num"
  }, {
    key: "after",
    label: "조정 후",
    width: "96px",
    kind: "num"
  }, {
    key: "reason",
    label: "사유",
    width: "120px",
    kind: "text"
  }, {
    key: "memo",
    label: "비고",
    width: "minmax(120px,1fr)",
    kind: "text"
  }, {
    key: "by",
    label: "작성자",
    width: "72px",
    kind: "text"
  }];
  var colW = function colW(c, cfg) {
    return cfg && c.hidden ? "110px" : cfg ? String(c.width).replace(/minmax\(\s*([\d.]+px)\s*,[^)]*\)/, "$1") : String(c.width);
  };
  var COL_STORAGE_KEY = "nonamed.stock.columns.v1";
  function formatMoney(n) {
    if (n === null || n === undefined || n === "") return "";
    return Number(n).toLocaleString("ko-KR");
  }
  function nextCode(items) {
    var num = items.length + 1;
    return "I-" + String(num).padStart(4, "0");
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
    var _useState23 = useState(initial),
      _useState24 = _slicedToArray(_useState23, 2),
      settings = _useState24[0],
      setSettings = _useState24[1];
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
        var _ref3 = [next[to], next[idx]];
        next[idx] = _ref3[0];
        next[to] = _ref3[1];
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
  function ColumnSettingsModal(_ref4) {
    var open = _ref4.open,
      settings = _ref4.settings,
      toggle = _ref4.toggle,
      move = _ref4.move,
      reset = _ref4.reset,
      onClose = _ref4.onClose;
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
    }, "\uD654\uBA74 \uC124\uC815")), React.createElement("button", {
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
      crumb: "\uC7AC\uACE0"
    });
  }
  function Label(_ref5) {
    var required = _ref5.required,
      children = _ref5.children,
      hint = _ref5.hint;
    return React.createElement("span", {
      className: "fld-label"
    }, children, required ? React.createElement("span", {
      className: "req"
    }, "*") : null, hint ? React.createElement("span", {
      className: "fld-hint"
    }, hint) : null);
  }
  function TextField(_ref6) {
    var label = _ref6.label,
      value = _ref6.value,
      _onChange = _ref6.onChange,
      placeholder = _ref6.placeholder,
      required = _ref6.required,
      hint = _ref6.hint,
      monospace = _ref6.monospace,
      suffix = _ref6.suffix,
      rest = _objectWithoutProperties(_ref6, _excluded);
    return React.createElement("label", {
      className: "fld"
    }, React.createElement(Label, {
      required: required,
      hint: hint
    }, label), React.createElement("div", {
      className: "fld-wrap ".concat(suffix ? "has-suffix" : "")
    }, React.createElement("input", _objectSpread({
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
  function MoneyField(_ref7) {
    var label = _ref7.label,
      value = _ref7.value,
      _onChange2 = _ref7.onChange,
      placeholder = _ref7.placeholder,
      required = _ref7.required;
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
  function NumberField(_ref8) {
    var label = _ref8.label,
      value = _ref8.value,
      _onChange3 = _ref8.onChange,
      placeholder = _ref8.placeholder,
      suffix = _ref8.suffix;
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
  function SegmentField(_ref9) {
    var label = _ref9.label,
      value = _ref9.value,
      onChange = _ref9.onChange,
      options = _ref9.options,
      required = _ref9.required;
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
  function SelectField(_ref0) {
    var label = _ref0.label,
      value = _ref0.value,
      _onChange4 = _ref0.onChange,
      options = _ref0.options,
      placeholder = _ref0.placeholder;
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
  function ItemModal(_ref1) {
    var open = _ref1.open,
      initial = _ref1.initial,
      items = _ref1.items,
      formLayout = _ref1.formLayout,
      afterSave = _ref1.afterSave,
      setAfterSave = _ref1.setAfterSave,
      showHelper = _ref1.showHelper,
      onSave = _ref1.onSave,
      onDelete = _ref1.onDelete,
      onClose = _ref1.onClose,
      setToast = _ref1.setToast,
      openHistory = _ref1.openHistory;
    var wf = useWinFrame("nonamed.item.entry", 860, open);
    var _useState25 = useState(false),
      _useState26 = _slicedToArray(_useState25, 2),
      pcfg = _useState26[0],
      setPcfg = _useState26[1];
    var psnap = useRef(null);
    useEffect(function () {
      if (pcfg) psnap.current = {
        fldOrder: fldOrder ? _toConsumableArray(fldOrder) : null,
        fldSpan: _objectSpread({}, fldSpan),
        fldMeta: _objectSpread({}, fldMeta)
      };
    }, [pcfg]);
    var _useState27 = useState(function () {
        try {
          var v = JSON.parse(localStorage.getItem("nonamed.item.entryViews.v1"));
          return Array.isArray(v) ? v : [];
        } catch (e) {
          return [];
        }
      }),
      _useState28 = _slicedToArray(_useState27, 2),
      pViews = _useState28[0],
      setPViews = _useState28[1];
    var _useState29 = useState(function () {
        try {
          return localStorage.getItem("nonamed.item.entryView") || null;
        } catch (e) {
          return null;
        }
      }),
      _useState30 = _slicedToArray(_useState29, 2),
      pActive = _useState30[0],
      setPActive = _useState30[1];
    useEffect(function () {
      try {
        localStorage.setItem("nonamed.item.entryViews.v1", JSON.stringify(pViews));
        if (pActive) localStorage.setItem("nonamed.item.entryView", pActive);
      } catch (e) {}
    }, [pViews, pActive]);
    var _useState31 = useState(false),
      _useState32 = _slicedToArray(_useState31, 2),
      pSaveOpen = _useState32[0],
      setPSaveOpen = _useState32[1];
    var _useState33 = useState(null),
      _useState34 = _slicedToArray(_useState33, 2),
      pOwCode = _useState34[0],
      setPOwCode = _useState34[1];
    var _useState35 = useState(null),
      _useState36 = _slicedToArray(_useState35, 2),
      pRenameCode = _useState36[0],
      setPRenameCode = _useState36[1];
    var _useState37 = useState(null),
      _useState38 = _slicedToArray(_useState37, 2),
      pDelCode = _useState38[0],
      setPDelCode = _useState38[1];
    var _useState39 = useState(false),
      _useState40 = _slicedToArray(_useState39, 2),
      pDonePrompt = _useState40[0],
      setPDonePrompt = _useState40[1];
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
    var _useState41 = useState(function () {
        try {
          var v = JSON.parse(localStorage.getItem("nonamed.item.fldOrder.v1"));
          return Array.isArray(v) ? v : null;
        } catch (e) {
          return null;
        }
      }),
      _useState42 = _slicedToArray(_useState41, 2),
      fldOrder = _useState42[0],
      setFldOrder = _useState42[1];
    useEffect(function () {
      try {
        localStorage.setItem("nonamed.item.fldOrder.v1", JSON.stringify(fldOrder));
      } catch (e) {}
    }, [fldOrder]);
    var _useState43 = useState(function () {
        try {
          var v = JSON.parse(localStorage.getItem("nonamed.item.fldMeta.v1"));
          return v && _typeof(v) === "object" ? _objectSpread(_objectSpread(_objectSpread({}, CODE_FLD_DEFAULT), v), {}, {
            code: _objectSpread(_objectSpread({}, CODE_FLD_DEFAULT.code), v.code || {})
          }) : _objectSpread({}, CODE_FLD_DEFAULT);
        } catch (e) {
          return _objectSpread({}, CODE_FLD_DEFAULT);
        }
      }),
      _useState44 = _slicedToArray(_useState43, 2),
      fldMeta = _useState44[0],
      setFldMeta = _useState44[1];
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
    var _useState45 = useState(function () {
        try {
          var v = JSON.parse(localStorage.getItem("nonamed.item.fldSpan.v1"));
          return v && _typeof(v) === "object" ? v : {};
        } catch (e) {
          return {};
        }
      }),
      _useState46 = _slicedToArray(_useState45, 2),
      fldSpan = _useState46[0],
      setFldSpan = _useState46[1];
    useEffect(function () {
      try {
        localStorage.setItem("nonamed.item.fldSpan.v1", JSON.stringify(fldSpan));
      } catch (e) {}
    }, [fldSpan]);
    var _useState47 = useState(null),
      _useState48 = _slicedToArray(_useState47, 2),
      fldCfgFor = _useState48[0],
      setFldCfgFor = _useState48[1];
    var _useState49 = useState(null),
      _useState50 = _slicedToArray(_useState49, 2),
      fldMenu = _useState50[0],
      setFldMenu = _useState50[1];
    var _useState51 = useState(false),
      _useState52 = _slicedToArray(_useState51, 2),
      addSlotOpen = _useState52[0],
      setAddSlotOpen = _useState52[1];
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
    var RzBtn = function RzBtn(_ref10) {
      var k = _ref10.k;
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
    var CfgBtn = function CfgBtn(_ref11) {
      var k = _ref11.k,
        label = _ref11.label;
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
    var hiddenKeys = [].concat(_toConsumableArray(ITEM_FIELDS), _toConsumableArray(ITEM_EXTRA_SLOTS)).map(function (x) {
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
      name: "",
      spec: "",
      category: "",
      unit: "개",
      cost: "",
      price: "",
      tax: "과세",
      status: "사용중",
      barcode: "",
      partner: "",
      stock: 0,
      safety: 0,
      expiry: "",
      storage: "",
      note: ""
    };
    var _useState53 = useState(blank),
      _useState54 = _slicedToArray(_useState53, 2),
      form = _useState54[0],
      setForm = _useState54[1];
    var _useState55 = useState({}),
      _useState56 = _slicedToArray(_useState55, 2),
      errors = _useState56[0],
      setErrors = _useState56[1];
    var _useState57 = useState(true),
      _useState58 = _slicedToArray(_useState57, 2),
      autoCode = _useState58[0],
      setAutoCode = _useState58[1];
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
      setToast === null || setToast === void 0 || setToast("\u300C".concat(form.name, "\u300D \uD488\uBAA9\uC744 ").concat(isEdit ? "수정" : "등록", "\uD588\uC2B5\uB2C8\uB2E4"));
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
    }, isEdit ? "재고 정보 수정" : "재고 조정 등록")), React.createElement("div", {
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
          return _callSpread(list.push, list, _toConsumableArray(c.querySelectorAll("input:not([disabled])")));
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
      if (x) return React.createElement("div", _objectSpread(_objectSpread({
        className: "fld" + (pcfg ? " is-drag" : ""),
        key: k,
        style: _objectSpread(_objectSpread({}, style), spanStyle(k))
      }, drag), cellCfg(k, labelOf(k, x.label))), React.createElement(RzBtn, {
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
      return React.createElement("div", _objectSpread(_objectSpread({
        className: "fld" + (pcfg ? " is-drag" : ""),
        key: k,
        style: _objectSpread(_objectSpread({}, style), spanStyle(k))
      }, drag), cellCfg(k, labelOf(k, d.label))), React.createElement(RzBtn, {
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
      entryMode: true,
      types: ["text", "money"],
      nextCode: "상단 항목 추가",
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
  function BulkPriceModal(_ref12) {
    var open = _ref12.open,
      count = _ref12.count,
      onApply = _ref12.onApply,
      onClose = _ref12.onClose;
    var _useState59 = useState("percent"),
      _useState60 = _slicedToArray(_useState59, 2),
      mode = _useState60[0],
      setMode = _useState60[1];
    var _useState61 = useState("price"),
      _useState62 = _slicedToArray(_useState61, 2),
      target = _useState62[0],
      setTarget = _useState62[1];
    var _useState63 = useState(""),
      _useState64 = _slicedToArray(_useState63, 2),
      value = _useState64[0],
      setValue = _useState64[1];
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
    }, "\uC120\uD0DD\uD55C ", React.createElement("b", null, count, "\uAC1C"), " \uD488\uBAA9")), React.createElement("button", {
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
      autoFocus: true
    }), React.createElement("span", {
      className: "fld-suffix"
    }, mode === "percent" ? "%" : "원"))))), React.createElement("footer", {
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
  function HistoryModal(_ref13) {
    var open = _ref13.open,
      item = _ref13.item,
      onClose = _ref13.onClose;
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
  function StockMoveView(_ref14) {
    var items = _ref14.items,
      moves = _ref14.moves,
      onOpen = _ref14.onOpen,
      cols = _ref14.cols,
      cfg = _ref14.cfg,
      head = _ref14.head,
      extra = _ref14.extra;
    var rows = items.map(function (it) {
      return {
        it: it,
        s: stockMoveSummary(it, moves)
      };
    });
    var pg = useNmPage(rows, items.length);
    var tot = rows.reduce(function (a, r) {
      return {
        open: a.open + r.s.open,
        inQ: a.inQ + r.s.inQ,
        outQ: a.outQ + r.s.outQ,
        adj: a.adj + r.s.adj,
        end: a.end + r.s.end
      };
    }, {
      open: 0,
      inQ: 0,
      outQ: 0,
      adj: 0,
      end: 0
    });
    var sgn = function sgn(n) {
      return n === 0 ? "—" : (n > 0 ? "+" : "−") + formatMoney(Math.abs(n));
    };
    var cell = function cell(c, it, s) {
      var low = it.safety !== "" && s.end <= Number(it.safety);
      switch (c.key) {
        case "code":
          return React.createElement("span", {
            className: "tc-val"
          }, it.code);
        case "name":
          return React.createElement("span", {
            className: "ln-text"
          }, it.name);
        case "spec":
          return React.createElement("span", {
            className: "tc-val"
          }, it.spec || "");
        case "unit":
          return React.createElement("span", {
            className: "tc-val"
          }, it.unit || "");
        case "open":
          return React.createElement("span", {
            className: "tc-val"
          }, formatMoney(s.open));
        case "inQ":
          return React.createElement("span", {
            className: "tc-val sv-in"
          }, s.inQ ? formatMoney(s.inQ) : "");
        case "outQ":
          return React.createElement("span", {
            className: "tc-val sv-out"
          }, s.outQ ? formatMoney(s.outQ) : "");
        case "adj":
          return React.createElement("span", {
            className: "tc-val " + (s.adj < 0 ? "sv-out" : s.adj > 0 ? "sv-in" : "")
          }, sgn(s.adj));
        case "end":
          return React.createElement("span", {
            className: "tc-val stock-num " + (low ? "is-low" : "")
          }, formatMoney(s.end));
        default:
          return React.createElement("span", {
            className: "tc-val"
          }, c.isCustom ? calcFlatCol(c.def, _objectSpread(_objectSpread({}, it), s), MOVE_COLS) || "" : "");
      }
    };
    var foot = function foot(c) {
      return {
        code: "합계",
        name: rows.length + "품목",
        open: formatMoney(tot.open),
        inQ: React.createElement("span", {
          className: "sv-in"
        }, formatMoney(tot.inQ)),
        outQ: React.createElement("span", {
          className: "sv-out"
        }, formatMoney(tot.outQ)),
        adj: sgn(tot.adj),
        end: formatMoney(tot.end)
      }[c.key] || "";
    };
    var cls = function cls(c) {
      return "tc ck-".concat(c.kind, " ").concat(cfg && c.hidden ? "is-colhidden" : "");
    };
    return React.createElement(React.Fragment, null, React.createElement(NmPager, {
      page: pg.page,
      count: pg.count,
      onPage: pg.setPage,
      pos: "is-top"
    }), React.createElement("div", {
      className: "table-card sv-card nm-tbl",
      style: {
        "--cols-template": cols.map(function (c) {
          return colW(c, cfg);
        }).join(" ")
      }
    }, extra, React.createElement("div", {
      className: "t-row t-head"
    }, head), rows.length === 0 ? React.createElement("div", {
      className: "t-empty"
    }, "\uC870\uAC74\uC5D0 \uB9DE\uB294 \uD488\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null, pg.paged.map(function (_ref15) {
      var it = _ref15.it,
        s = _ref15.s;
      return React.createElement("div", {
        key: it.id,
        role: "button",
        tabIndex: 0,
        className: "t-row",
        onClick: function onClick() {
          return onOpen(it);
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === "Enter") {
            e.preventDefault();
            onOpen(it);
          }
        }
      }, cols.map(function (c) {
        return React.createElement("div", {
          key: c.key,
          className: cls(c)
        }, cell(c, it, s));
      }));
    }), rows.length ? React.createElement("div", {
      className: "t-row sv-foot"
    }, cols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: cls(c)
      }, React.createElement("span", {
        className: "tc-val"
      }, foot(c)));
    })) : null), React.createElement(NmPager, {
      page: pg.page,
      count: pg.count,
      onPage: pg.setPage,
      pos: "is-bot"
    }));
  }
  function StockAdjustView(_ref16) {
    var docs = _ref16.docs,
      items = _ref16.items,
      range = _ref16.range,
      onDelete = _ref16.onDelete,
      onEdit = _ref16.onEdit,
      onNew = _ref16.onNew,
      cols = _ref16.cols,
      cfg = _ref16.cfg,
      head = _ref16.head,
      extra = _ref16.extra;
    var inRange = function inRange(dt) {
      return (!range.from || dt >= range.from) && (!range.to || dt <= range.to);
    };
    var rows = nmResolveAdj(docs).filter(function (d) {
      return inRange(d.date);
    }).slice().sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1;
    });
    var pg = useNmPage(rows, (range.from || "") + "~" + (range.to || ""));
    var tot = rows.reduce(function (a, d) {
      return {
        plus: a.plus + (d.qty > 0 ? d.qty : 0),
        minus: a.minus + (d.qty < 0 ? -d.qty : 0)
      };
    }, {
      plus: 0,
      minus: 0
    });
    var cell = function cell(c, d, it) {
      switch (c.key) {
        case "id":
          return React.createElement("span", {
            className: "tc-val"
          }, d.id);
        case "date":
          return React.createElement("span", {
            className: "tc-val is-mono"
          }, d.date);
        case "code":
          return React.createElement("span", {
            className: "tc-val"
          }, d.code || "");
        case "item":
          return React.createElement("span", {
            className: "tc-val"
          }, it ? it.name : d.doc && d.doc.item || "");
        case "unit":
          return React.createElement("span", {
            className: "tc-val"
          }, it ? it.unit : "");
        case "qty":
          return React.createElement("span", {
            className: "tc-val " + (d.qty > 0 ? "sv-in" : d.qty < 0 ? "sv-out" : "")
          }, d.qty > 0 ? "+" : d.qty < 0 ? "−" : "", formatMoney(Math.abs(d.qty)));
        case "after":
          return React.createElement("span", {
            className: "tc-val"
          }, d.after != null ? formatMoney(d.after) : "");
        case "reason":
          return React.createElement("span", {
            className: "tc-val"
          }, d.reason);
        case "memo":
          return React.createElement("span", {
            className: "tc-val"
          }, d.memo || "");
        case "by":
          return React.createElement("span", {
            className: "tc-val"
          }, d.by || "");
        default:
          return React.createElement("span", {
            className: "tc-val"
          }, c.isCustom ? calcFlatCol(c.def, _objectSpread(_objectSpread({}, d), {}, {
            code: it ? it.code : "",
            unit: it ? it.unit : ""
          }), ADJ_COLS) || "" : "");
      }
    };
    var foot = function foot(c) {
      return {
        id: "합계",
        item: rows.length + "건",
        qty: React.createElement(React.Fragment, null, React.createElement("span", {
          className: "sv-in"
        }, "+", formatMoney(tot.plus)), " / ", React.createElement("span", {
          className: "sv-out"
        }, "\u2212", formatMoney(tot.minus)))
      }[c.key] || "";
    };
    var cls = function cls(c) {
      return "tc ck-".concat(c.kind, " ").concat(cfg && c.hidden ? "is-colhidden" : "");
    };
    return React.createElement(React.Fragment, null, React.createElement(NmPager, {
      page: pg.page,
      count: pg.count,
      onPage: pg.setPage,
      pos: "is-top"
    }), React.createElement("div", {
      className: "table-card sv-card",
      style: {
        "--cols-template": cols.map(function (c) {
          return colW(c, cfg);
        }).join(" ") + " 56px"
      }
    }, extra, React.createElement("div", {
      className: "t-row t-head"
    }, head, React.createElement("div", {
      className: "tc"
    })), rows.length === 0 ? React.createElement("div", {
      className: "t-empty"
    }, "\uAE30\uAC04 \uB0B4 \uC870\uC815 \uC804\uD45C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4 ", React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-sm",
      onClick: onNew
    }, "\uC7AC\uACE0 \uC870\uC815")) : null, pg.paged.map(function (d) {
      var it = items.find(function (x) {
        return String(x.code || x.id) === String(d.code);
      });
      return React.createElement("div", {
        key: d.id,
        className: "t-row",
        style: {
          cursor: d.doc && Array.isArray(d.doc.lines) && !cfg ? "pointer" : undefined
        },
        onClick: function onClick() {
          if (!cfg && onEdit) onEdit(d.docId);
        }
      }, cols.map(function (c) {
        return React.createElement("div", {
          key: c.key,
          className: cls(c)
        }, cell(c, d, it));
      }), React.createElement("div", {
        className: "tc"
      }, React.createElement("button", {
        type: "button",
        className: "iconbtn iconbtn-sm",
        title: "\uC804\uD45C \uC0AD\uC81C",
        disabled: cfg,
        onClick: function onClick(e) {
          e.stopPropagation();
          onDelete(d);
        }
      }, I.trash)));
    }), rows.length ? React.createElement("div", {
      className: "t-row sv-foot"
    }, cols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: cls(c)
      }, React.createElement("span", {
        className: "tc-val"
      }, foot(c)));
    }), React.createElement("div", {
      className: "tc"
    })) : null), React.createElement(NmPager, {
      page: pg.page,
      count: pg.count,
      onPage: pg.setPage,
      pos: "is-bot"
    }));
  }
  function StockLedgerView(_ref17) {
    var items = _ref17.items,
      moves = _ref17.moves,
      selId = _ref17.selId,
      onSelect = _ref17.onSelect,
      range = _ref17.range,
      cols = _ref17.cols,
      cfg = _ref17.cfg,
      head = _ref17.head,
      extra = _ref17.extra;
    var cls = function cls(c) {
      return "tc ck-".concat(c.kind, " ").concat(cfg && c.hidden ? "is-colhidden" : "");
    };
    var cell = function cell(c, m) {
      switch (c.key) {
        case "date":
          return React.createElement("span", {
            className: "tc-val"
          }, /^\d{4}-/.test(m.date || "") ? React.createElement(React.Fragment, null, React.createElement("span", {
            className: "sv-yr"
          }, m.date.slice(0, 5)), m.date.slice(5)) : m.date);
        case "type":
          return React.createElement("span", {
            className: "sv-type is-" + m.type
          }, m.type);
        case "ref":
          return React.createElement("span", {
            className: "tc-val"
          }, m.ref);
        case "partner":
          return React.createElement("span", {
            className: "tc-val"
          }, m.partner || "");
        case "inQ":
          return React.createElement("span", {
            className: "tc-val sv-in"
          }, m.type === "입고" ? formatMoney(m.qty) : m.type === "조정" && m.qty > 0 ? formatMoney(m.qty) : "");
        case "outQ":
          return React.createElement("span", {
            className: "tc-val sv-out"
          }, m.type === "출고" ? formatMoney(m.qty) : m.type === "조정" && m.qty < 0 ? formatMoney(-m.qty) : "");
        case "bal":
          return React.createElement("span", {
            className: "tc-val"
          }, formatMoney(m.bal));
        case "by":
          return React.createElement("span", {
            className: "tc-val"
          }, m.by);
        default:
          return React.createElement("span", {
            className: "tc-val"
          }, c.isCustom ? calcFlatCol(c.def, m, LEDGER_COLS) || "" : "");
      }
    };
    var it = items.find(function (x) {
      return x.id === selId;
    }) || items[0] || null;
    var list = it ? moves.filter(function (m) {
      return m.itemId === it.id;
    }) : [];
    var s = it ? stockMoveSummary(it, moves) : null;
    var bal = s ? s.open : 0;
    var rows = list.map(function (m) {
      bal += m.type === "입고" ? m.qty : m.type === "출고" ? -m.qty : m.qty;
      return _objectSpread(_objectSpread({}, m), {}, {
        bal: bal
      });
    });
    var pg = useNmPage(rows, it ? it.id : "");
    return React.createElement("div", {
      className: "sl-wrap"
    }, React.createElement("aside", {
      className: "sl-side"
    }, React.createElement("div", {
      className: "sl-side-h"
    }, React.createElement("span", null, "\uD488\uBAA9"), React.createElement("span", null, items.length)), React.createElement("div", {
      className: "sl-list"
    }, items.map(function (x) {
      var sm = stockMoveSummary(x, moves);
      return React.createElement("button", {
        key: x.id,
        type: "button",
        className: "sl-item " + (it && it.id === x.id ? "is-on" : ""),
        onClick: function onClick() {
          return onSelect(x.id);
        }
      }, React.createElement("span", {
        className: "sl-code"
      }, x.code), React.createElement("span", {
        className: "sl-name"
      }, x.name, React.createElement("em", null, x.spec)), React.createElement("span", {
        className: "sl-bal"
      }, formatMoney(sm.end), React.createElement("i", null, x.unit)));
    }), !items.length ? React.createElement("div", {
      className: "t-empty"
    }, "\uC870\uAC74\uC5D0 \uB9DE\uB294 \uD488\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null)), React.createElement("section", {
      className: "sl-main"
    }, it ? React.createElement(React.Fragment, null, React.createElement("header", {
      className: "sl-head"
    }, React.createElement("div", null, React.createElement("div", {
      className: "sl-title"
    }, it.name, " ", React.createElement("span", {
      className: "sl-spec"
    }, it.spec, " \xB7 ", it.unit)), React.createElement("div", {
      className: "sl-sub"
    }, React.createElement("span", {
      className: "is-mono"
    }, it.code), " \xB7 ", it.category, " \xB7 ", it.storage || "보관 미지정")), React.createElement("div", {
      className: "sl-kpis"
    }, React.createElement("div", {
      className: "sl-kpi"
    }, React.createElement("span", null, "\uAE30\uCD08"), React.createElement("b", null, formatMoney(s.open))), React.createElement("div", {
      className: "sl-kpi"
    }, React.createElement("span", null, "\uC785\uACE0"), React.createElement("b", {
      className: "sv-in"
    }, formatMoney(s.inQ))), React.createElement("div", {
      className: "sl-kpi"
    }, React.createElement("span", null, "\uCD9C\uACE0"), React.createElement("b", {
      className: "sv-out"
    }, formatMoney(s.outQ))), React.createElement("div", {
      className: "sl-kpi"
    }, React.createElement("span", null, "\uAE30\uB9D0"), React.createElement("b", null, formatMoney(s.end))))), React.createElement(NmPager, {
      page: pg.page,
      count: pg.count,
      onPage: pg.setPage,
      pos: "is-top"
    }), React.createElement("div", {
      className: "table-card sv-card nm-tbl",
      style: {
        "--cols-template": cols.map(function (c) {
          return colW(c, cfg);
        }).join(" ")
      }
    }, extra, React.createElement("div", {
      className: "t-row t-head"
    }, head), React.createElement("div", {
      className: "t-row sl-open"
    }, cols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: cls(c)
      }, c.key === "date" ? React.createElement("span", {
        className: "tc-val"
      }, range.from ? React.createElement(React.Fragment, null, React.createElement("span", {
        className: "sv-yr"
      }, range.from.slice(0, 5)), range.from.slice(5)) : "") : c.key === "type" ? React.createElement("span", {
        className: "sv-type is-open"
      }, "\uAE30\uCD08") : c.key === "ref" ? React.createElement("span", {
        className: "tc-val"
      }, "\uC804\uAE30 \uC774\uC6D4 \uC7AC\uACE0") : c.key === "bal" ? React.createElement("span", {
        className: "tc-val"
      }, formatMoney(s.open)) : null);
    })), pg.paged.map(function (m) {
      return React.createElement("div", {
        key: m.id,
        className: "t-row"
      }, cols.map(function (c) {
        return React.createElement("div", {
          key: c.key,
          className: cls(c)
        }, cell(c, m));
      }));
    }), React.createElement("div", {
      className: "t-row sv-foot"
    }, cols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: cls(c)
      }, React.createElement("span", {
        className: "tc-val"
      }, c.key === "date" ? "합계" : c.key === "ref" ? rows.length + "건" : c.key === "inQ" ? React.createElement("span", {
        className: "sv-in"
      }, formatMoney(s.inQ + Math.max(0, s.adj))) : c.key === "outQ" ? React.createElement("span", {
        className: "sv-out"
      }, formatMoney(s.outQ + Math.max(0, -s.adj))) : c.key === "bal" ? formatMoney(s.end) : ""));
    }))), React.createElement(NmPager, {
      page: pg.page,
      count: pg.count,
      onPage: pg.setPage,
      pos: "is-bot"
    })) : React.createElement("div", {
      className: "t-empty"
    }, "\uC88C\uCE21\uC5D0\uC11C \uD488\uBAA9\uC744 \uC120\uD0DD\uD558\uC138\uC694.")));
  }
  function App() {
    var _ref18 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
      _ref18$embedded = _ref18.embedded,
      embedded = _ref18$embedded === void 0 ? false : _ref18$embedded,
      viewProp = _ref18.view,
      onView = _ref18.onView;
    var _useTweaks = useTweaks(TWEAK_DEFAULTS),
      _useTweaks2 = _slicedToArray(_useTweaks, 2),
      t = _useTweaks2[0],
      setTweak = _useTweaks2[1];
    var _useState65 = useState("현황"),
      _useState66 = _slicedToArray(_useState65, 2),
      viewLocal = _useState66[0],
      setViewLocal = _useState66[1];
    var view = embedded ? viewProp : viewLocal;
    var setView = embedded ? onView : setViewLocal;
    var _useState67 = useState("이번 달"),
      _useState68 = _slicedToArray(_useState67, 2),
      period = _useState68[0],
      setPeriod = _useState68[1];
    var _useState69 = useState(function () {
        return stockPeriodRange("이번 달", {});
      }),
      _useState70 = _slicedToArray(_useState69, 2),
      customRange = _useState70[0],
      setCustomRange = _useState70[1];
    var _useState71 = useState(function () {
        return stockPeriodRange("이번 달", {});
      }),
      _useState72 = _slicedToArray(_useState71, 2),
      draftRange = _useState72[0],
      setDraftRange = _useState72[1];
    var range = useMemo(function () {
      return stockPeriodRange(period, customRange);
    }, [period, customRange]);
    var prevViewRef = useRef(null);
    useEffect(function () {
      var pv = prevViewRef.current;
      prevViewRef.current = view;
      if (view === "조정" && pv !== "조정") {
        var a = stockPeriodRange("지난 달"),
          b = stockPeriodRange("이번 달");
        var r = {
          from: a.from,
          to: b.to
        };
        setPeriod("기본");
        setCustomRange(r);
        setDraftRange(r);
      } else if (pv === "조정" && view !== "조정") {
        var _r = stockPeriodRange("이번 달");
        setPeriod("이번 달");
        setCustomRange(_r);
        setDraftRange(_r);
      }
    }, [view]);
    useEffect(function () {
      var fn = function fn(e) {
        if (e.key === "F8" && !document.querySelector(".modal-root, .pick-root")) {
          e.preventDefault();
          if (view === "현황") setAsOf(draftAsOf);else {
            setPeriod("기본");
            setCustomRange(draftRange);
          }
        }
      };
      window.addEventListener("keydown", fn);
      return function () {
        return window.removeEventListener("keydown", fn);
      };
    }, [view, draftRange, draftAsOf]);
    var _useState73 = useState(null),
      _useState74 = _slicedToArray(_useState73, 2),
      ledgerId = _useState74[0],
      setLedgerId = _useState74[1];
    var _useState75 = useState(STOCK_TODAY),
      _useState76 = _slicedToArray(_useState75, 2),
      asOf = _useState76[0],
      setAsOf = _useState76[1];
    var _useState77 = useState(false),
      _useState78 = _slicedToArray(_useState77, 2),
      pdOpen = _useState78[0],
      setPdOpen = _useState78[1];
    var _useState79 = useState(STOCK_TODAY),
      _useState80 = _slicedToArray(_useState79, 2),
      draftAsOf = _useState80[0],
      setDraftAsOf = _useState80[1];
    var ccStatus = useColConfig({
      allColumns: ALL_COLUMNS,
      defaultVisible: DEFAULT_VISIBLE_COLS,
      prefix: "nonamed.stock.v1"
    });
    var ccMove = useColConfig({
      allColumns: MOVE_COLS,
      defaultVisible: MOVE_COLS.map(function (c) {
        return c.key;
      }),
      prefix: "nonamed.stock.move.v1"
    });
    var ccLedger = useColConfig({
      allColumns: LEDGER_COLS,
      defaultVisible: LEDGER_COLS.map(function (c) {
        return c.key;
      }),
      prefix: "nonamed.stock.ledger.v1"
    });
    var ccAdj = useColConfig({
      allColumns: ADJ_COLS,
      defaultVisible: ADJ_COLS.map(function (c) {
        return c.key;
      }),
      prefix: "nonamed.stock.adj.v1"
    });
    var cc = {
      현황: ccStatus,
      변동표: ccMove,
      수불부: ccLedger,
      조정: ccAdj
    }[view] || ccStatus;
    var curBaseCols = {
      현황: ALL_COLUMNS,
      변동표: MOVE_COLS,
      수불부: LEDGER_COLS,
      조정: ADJ_COLS
    }[view] || ALL_COLUMNS;
    var visibleColumns = cc.visibleCols;
    var displayCols = cc.cfg ? cc.allCols : cc.visibleCols;
    var dragKey = useRef(null);
    var _useState81 = useState(null),
      _useState82 = _slicedToArray(_useState81, 2),
      colPop = _useState82[0],
      setColPop = _useState82[1];
    var _useState83 = useState(false),
      _useState84 = _slicedToArray(_useState83, 2),
      addColOpen = _useState84[0],
      setAddColOpen = _useState84[1];
    var _useState85 = useState(null),
      _useState86 = _slicedToArray(_useState85, 2),
      editCol = _useState86[0],
      setEditCol = _useState86[1];
    var _useState87 = useState(false),
      _useState88 = _slicedToArray(_useState87, 2),
      saveOpen = _useState88[0],
      setSaveOpen = _useState88[1];
    var _useState89 = useState(false),
      _useState90 = _slicedToArray(_useState89, 2),
      viewPickOpen = _useState90[0],
      setViewPickOpen = _useState90[1];
    var _useState91 = useState(null),
      _useState92 = _slicedToArray(_useState91, 2),
      renameCode = _useState92[0],
      setRenameCode = _useState92[1];
    var _useState93 = useState(null),
      _useState94 = _slicedToArray(_useState93, 2),
      owCode = _useState94[0],
      setOwCode = _useState94[1];
    var _useState95 = useState(null),
      _useState96 = _slicedToArray(_useState95, 2),
      delCode = _useState96[0],
      setDelCode = _useState96[1];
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
    var renderHead = function renderHead(cols) {
      return cols.map(function (c) {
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
      });
    };
    var renderExtra = function renderExtra() {
      return React.createElement(React.Fragment, null, cc.cfg ? React.createElement("div", {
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
      }() : null);
    };
    var _usePersistedList = usePersistedList(NM_LIST_KEY.품목, INITIAL_ITEMS),
      _usePersistedList2 = _slicedToArray(_usePersistedList, 2),
      itemsRaw = _usePersistedList2[0],
      setItems = _usePersistedList2[1];
    var shared0 = useSharedDocs();
    var _useState97 = useState(readAdjDocs),
      _useState98 = _slicedToArray(_useState97, 2),
      adjDocs = _useState98[0],
      setAdjDocs = _useState98[1];
    useEffect(function () {
      var fn = function fn() {
        return setAdjDocs(readAdjDocs());
      };
      window.addEventListener("nonamed:docs", fn);
      window.addEventListener("storage", fn);
      return function () {
        window.removeEventListener("nonamed:docs", fn);
        window.removeEventListener("storage", fn);
      };
    }, []);
    var shared = useMemo(function () {
      return _objectSpread(_objectSpread({}, shared0), {}, {
        조정: adjDocs
      });
    }, [shared0, adjDocs]);
    var _useState99 = useState(0),
      _useState100 = _slicedToArray(_useState99, 2),
      linkVer = _useState100[0],
      setLinkVer = _useState100[1];
    useEffect(function () {
      var h = function h(e) {
        if (e && e.detail && e.detail.key === NM_ITEM_LINK_KEY) setLinkVer(function (v) {
          return v + 1;
        });
      };
      window.addEventListener("nonamed:list", h);
      return function () {
        return window.removeEventListener("nonamed:list", h);
      };
    }, []);
    var sampleMode = function () {
      try {
        return localStorage.getItem(NM_LIST_KEY.품목) == null;
      } catch (e) {
        return true;
      }
    }();
    var items = useMemo(function () {
      var all = docsToMoves(itemsRaw, shared, {
        from: "",
        to: ""
      });
      if (!all && sampleMode) return itemsRaw;
      var cur = {};
      (all || []).forEach(function (m) {
        cur[m.itemId] = (cur[m.itemId] || 0) + (m.type === "입고" ? m.qty : m.type === "출고" ? -m.qty : m.qty);
      });
      var idOf = {};
      itemsRaw.forEach(function (it) {
        idOf[String(it.code || it.id)] = it.id;
      });
      var lk = nmApplyLinks(cur, function (code) {
        return idOf[String(code)];
      });
      return itemsRaw.map(function (it) {
        return _objectSpread(_objectSpread({}, it), {}, {
          stock: lk.stock[it.id] || 0,
          _mergedInto: lk.merged[it.id] || undefined
        });
      });
    }, [itemsRaw, shared, sampleMode, linkVer]);
    var _useState101 = useState(false),
      _useState102 = _slicedToArray(_useState101, 2),
      adjOpen = _useState102[0],
      setAdjOpen = _useState102[1];
    var _useState103 = useState(null),
      _useState104 = _slicedToArray(_useState103, 2),
      adjEdit = _useState104[0],
      setAdjEdit = _useState104[1];
    var handleAdjust = function handleAdjust(d) {
      if (d.id) {
        var _next = adjDocs.map(function (x) {
          return x.id === d.id ? _objectSpread(_objectSpread({}, d), {}, {
            updatedAt: new Date().toISOString()
          }) : x;
        });
        setAdjDocs(_next);
        writeAdjDocs(_next);
        setAdjOpen(false);
        setAdjEdit(null);
        showToast("\uC870\uC815 \uC804\uD45C ".concat(d.id, " \uC218\uC815"));
        return;
      }
      var id = "ADJ-" + String(adjDocs.reduce(function (m, x) {
        return Math.max(m, Number(String(x.id || "").replace(/\D/g, "")) || 0);
      }, 0) + 1).padStart(4, "0");
      var doc = _objectSpread(_objectSpread({
        id: id
      }, d), {}, {
        created: new Date().toISOString()
      });
      var next = [].concat(_toConsumableArray(adjDocs), [doc]);
      setAdjDocs(next);
      writeAdjDocs(next);
      setAdjOpen(false);
      setAdjEdit(null);
      showToast("\uC870\uC815 \uC804\uD45C ".concat(id, " \uC800\uC7A5"));
    };
    var _useState105 = useState(false),
      _useState106 = _slicedToArray(_useState105, 2),
      adjImportOpen = _useState106[0],
      setAdjImportOpen = _useState106[1];
    var setAdjDocsSaved = function setAdjDocsSaved(fnOrList) {
      var next = typeof fnOrList === "function" ? fnOrList(readAdjDocs()) : fnOrList;
      setAdjDocs(next);
      writeAdjDocs(next);
    };
    var adjImportAdapter = useMemo(function () {
      return !adjImportOpen ? null : function () {
        var byCode = {};
        itemsRaw.forEach(function (it) {
          byCode[String(it.code || it.id).trim().toLowerCase()] = it;
        });
        var find = function find(c) {
          return byCode[String(c || "").trim().toLowerCase()];
        };
        return {
          id: "stockadj",
          title: "재고 조정 엑셀 일괄 등록",
          noun: "조정",
          match: [],
          noCode: true,
          fields: [{
            key: "date",
            label: "일자",
            type: "date",
            required: true,
            example: STOCK_TODAY,
            aliases: ["조정일", "날짜", "일자"]
          }, {
            key: "item",
            label: "품목코드",
            required: true,
            example: itemsRaw[0] && (itemsRaw[0].code || itemsRaw[0].id) || "",
            aliases: ["코드", "품목 코드"]
          }, {
            key: "iname",
            label: "품목명",
            example: itemsRaw[0] && itemsRaw[0].name || ""
          }, {
            key: "qty",
            label: "수량",
            type: "num",
            required: true,
            example: 10,
            aliases: ["실제수량", "재고수량", "조정수량"]
          }, {
            key: "memo",
            label: "적요",
            aliases: ["메모", "비고"]
          }],
          rules: [["품목코드", "품목에 없는 코드는 오류"], ["수량", "그 일자 기준 실제 재고 수량"], ["전표", "같은 일자 줄은 전표 하나로 묶음"]],
          validate: function validate(v) {
            return !v.item ? null : find(v.item) ? null : {
              item: "없는 품목코드"
            };
          },
          makeCode: function makeCode() {
            return "";
          },
          toRecords: function toRecords(rows, list) {
            var n = (list || []).reduce(function (m, x) {
              return Math.max(m, Number(String(x.id || "").replace(/\D/g, "")) || 0);
            }, 0);
            var byDate = {};
            rows.forEach(function (r) {
              (byDate[r.date] = byDate[r.date] || []).push(r);
            });
            var now = new Date().toISOString();
            return Object.keys(byDate).sort().map(function (date) {
              return {
                id: "ADJ-" + String(++n).padStart(4, "0"),
                date: date,
                mgr: "",
                created: now,
                src: "엑셀",
                lines: byDate[date].map(function (r) {
                  var it = find(r.item) || {};
                  return {
                    code: String(it.code || it.id || r.item),
                    name: it.name || r.iname || "",
                    spec: it.spec || "",
                    unit: it.unit || "",
                    qty: Number(r.qty) || 0,
                    memo: r.memo || ""
                  };
                })
              };
            });
          }
        };
      }();
    }, [adjImportOpen, itemsRaw]);
    var openAdjEdit = function openAdjEdit(docId) {
      var d = adjDocs.find(function (x) {
        return x.id === docId;
      });
      if (!d) return;
      if (!Array.isArray(d.lines)) return;
      setAdjEdit(d);
      setAdjOpen(true);
    };
    var handleAdjustDelete = function () {
      var _handleAdjustDelete = _asyncToGenerator(_regenerator().m(function _callee(d0) {
        var d, next;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              d = d0 && d0.docId ? adjDocs.find(function (x) {
                return x.id === d0.docId;
              }) || d0 : d0;
              _context.n = 1;
              return nmConfirm({
                title: "조정 전표 삭제",
                message: "\uC870\uC815 \uC804\uD45C ".concat(d.id, " \uB97C \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?"),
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
              next = adjDocs.filter(function (x) {
                return x.id !== d.id;
              });
              setAdjDocs(next);
              writeAdjDocs(next);
              setAdjOpen(false);
              setAdjEdit(null);
              showToast("\uC870\uC815 \uC804\uD45C ".concat(d.id, " \uC0AD\uC81C"));
            case 3:
              return _context.a(2);
          }
        }, _callee);
      }));
      function handleAdjustDelete(_x) {
        return _handleAdjustDelete.apply(this, arguments);
      }
      return handleAdjustDelete;
    }();
    var linked = !!(shared.매입 || shared.매출);
    var linkConv = useMemo(function () {
      var idOf = {};
      itemsRaw.forEach(function (it) {
        idOf[String(it.code || it.id)] = it.id;
      });
      var m = {};
      readItemLinks().forEach(function (L) {
        if (!L || L.mode !== "환산") return;
        var b = idOf[String(L.baseCode)];
        if (!b) return;
        (L.kids || []).forEach(function (k) {
          var id = idOf[String(k.code)];
          var f = (Number(k.bq) || 0) / (Number(k.kq) || 1);
          if (id && f > 0) m[id] = {
            b: b,
            f: f
          };
        });
      });
      return m;
    }, [itemsRaw, linkVer]);
    var convMoves = function convMoves(list) {
      return (list || []).map(function (mv) {
        var c = linkConv[mv.itemId];
        if (!c) return mv;
        var it = itemsRaw.find(function (x) {
          return x.id === mv.itemId;
        });
        return _objectSpread(_objectSpread({}, mv), {}, {
          itemId: c.b,
          qty: Math.round(mv.qty * c.f * 100) / 100,
          ref: mv.ref + " · " + (it ? it.unit || "" : "") + " " + mv.qty
        });
      });
    };
    var moves = useMemo(function () {
      return convMoves(docsToMoves(items, shared, range) || buildStockMoves(items, range));
    }, [items, range, shared, linkConv]);
    var afterMoves = useMemo(function () {
      var r = {
        from: asOf,
        to: ""
      };
      return convMoves(docsToMoves(items, shared, r) || buildStockMoves(items, r)).filter(function (m) {
        return m.date > asOf;
      });
    }, [items, shared, asOf, linkConv]);
    var stockAsOf = function stockAsOf(it) {
      var s = Number(it.stock) || 0;
      afterMoves.forEach(function (m) {
        if (m.itemId !== it.id) return;
        if (m.type === "입고") s -= m.qty;else if (m.type === "출고") s += m.qty;else s -= m.qty;
      });
      return s;
    };
    var _useState107 = useState(""),
      _useState108 = _slicedToArray(_useState107, 2),
      query = _useState108[0],
      setQuery = _useState108[1];
    var qIn = useNmQueryInput(query, setQuery);
    var _useState109 = useState("전체"),
      _useState110 = _slicedToArray(_useState109, 2),
      statusFilter = _useState110[0],
      setStatusFilter = _useState110[1];
    var _useState111 = useState(false),
      _useState112 = _slicedToArray(_useState111, 2),
      searchOpen = _useState112[0],
      setSearchOpen = _useState112[1];
    var _useState113 = useState({
        code: "",
        name: "",
        spec: "",
        unit: "",
        tax: "전체"
      }),
      _useState114 = _slicedToArray(_useState113, 2),
      cond = _useState114[0],
      setCond = _useState114[1];
    var _useState115 = useState({
        code: "",
        name: "",
        spec: "",
        unit: "",
        tax: "전체"
      }),
      _useState116 = _slicedToArray(_useState115, 2),
      dcond = _useState116[0],
      setDcond = _useState116[1];
    useEffect(function () {
      if (searchOpen) setDcond(cond);
    }, [searchOpen]);
    var _useState117 = useState(function () {
        return new Set();
      }),
      _useState118 = _slicedToArray(_useState117, 2),
      checked = _useState118[0],
      setChecked = _useState118[1];
    var _useState119 = useState(false),
      _useState120 = _slicedToArray(_useState119, 2),
      modalOpen = _useState120[0],
      setModalOpen = _useState120[1];
    var _useState121 = useState(null),
      _useState122 = _slicedToArray(_useState121, 2),
      editing = _useState122[0],
      setEditing = _useState122[1];
    var _useState123 = useState(false),
      _useState124 = _slicedToArray(_useState123, 2),
      bulkOpen = _useState124[0],
      setBulkOpen = _useState124[1];
    var _useState125 = useState(null),
      _useState126 = _slicedToArray(_useState125, 2),
      histItem = _useState126[0],
      setHistItem = _useState126[1];
    var _useState127 = useState(null),
      _useState128 = _slicedToArray(_useState127, 2),
      toast = _useState128[0],
      setToast = _useState128[1];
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
      var base = asOf === STOCK_TODAY ? items : items.map(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          stock: stockAsOf(p)
        });
      });
      return base.filter(function (p) {
        if (statusFilter !== "전체" && (nmItemStopped(p) ? "사용중지" : "사용중") !== statusFilter) return false;
        if (p._mergedInto) return false;
        if (cond.tax !== "전체" && p.tax !== cond.tax) return false;
        if (!has(cond.code, p.code) || !has(cond.name, p.name) || !has(cond.spec, p.spec) || !has(cond.unit, p.unit)) return false;
        if (!query.trim()) return true;
        return nmSearchRow(p, cc.visibleCols, query, function (r, c) {
          var _r$c$key;
          return c.isCustom ? calcFlatCol(c.def, r, ALL_COLUMNS) : (_r$c$key = r[c.key]) !== null && _r$c$key !== void 0 ? _r$c$key : c.key === "code" ? r.id : "";
        });
      });
    }, [items, query, statusFilter, cond, asOf, afterMoves, cc.visibleCols]);
    var pg = useNmPage(filtered, JSON.stringify([query, cond, view]));
    var toggle = function toggle(id) {
      setChecked(function (prev) {
        var next = new Set(prev);
        if (next.has(id)) next.delete(id);else next.add(id);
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
      setAdjEdit(null);
      setAdjOpen(true);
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
    var _useState129 = useState(false),
      _useState130 = _slicedToArray(_useState129, 2),
      listResetAsk = _useState130[0],
      setListResetAsk = _useState130[1];
    var _useState131 = useState(false),
      _useState132 = _slicedToArray(_useState131, 2),
      listDonePrompt = _useState132[0],
      setListDonePrompt = _useState132[1];
    var _useState133 = useState({}),
      _useState134 = _slicedToArray(_useState133, 2),
      tmpW = _useState134[0],
      setTmpW = _useState134[1];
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
        showToast("바뀐 내용이 없습니다", "info");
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
      nmExcel("\uC7AC\uACE0\uBAA9\uB85D_".concat(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)), headers, matrix);
      showToast("".concat(filtered.length, "\uAC74\uC744 \uB0B4\uB824\uBC1B\uC558\uC2B5\uB2C8\uB2E4"));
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
        updated: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
      });
      setEditing(null);
      setEditing(copy);
      setTimeout(function () {
        return setEditing(_objectSpread(_objectSpread({}, copy), {}, {
          id: undefined
        }));
      }, 0);
      setModalOpen(true);
      showToast("\u300C".concat(p.name, "\u300D\uC744(\uB97C) \uBCF5\uC0AC\uD574 \uC0C8 \uD488\uBAA9\uC73C\uB85C \uB4F1\uB85D\uD569\uB2C8\uB2E4"));
    };
    var today = function today() {
      return new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    };
    var handleSave = function handleSave(form, isEdit) {
      if (isEdit) {
        setItems(function (prev) {
          return prev.map(function (it) {
            return it.id === editing.id ? _objectSpread(_objectSpread(_objectSpread({}, it), form), {}, {
              updated: today()
            }) : it;
          });
        });
      } else {
        var nextId = "I-" + Date.now().toString(36).toUpperCase();
        var code = String(form.code || "").trim() || nmNextCode("nonamed.item.fldMeta.v1", items.map(function (x) {
          return x.code || "";
        }));
        setItems(function (prev) {
          return [_objectSpread(_objectSpread({
            id: nextId
          }, form), {}, {
            code: code,
            updated: today()
          })].concat(_toConsumableArray(prev));
        });
      }
    };
    var handleDelete = function () {
      var _handleDelete = _asyncToGenerator(_regenerator().m(function _callee2(p) {
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return nmConfirm({
                title: "품목 삭제",
                message: "\u300C".concat(p.name, "\u300D \uD488\uBAA9\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?"),
                confirmLabel: "삭제",
                danger: true
              });
            case 1:
              if (_context2.v) {
                _context2.n = 2;
                break;
              }
              return _context2.a(2);
            case 2:
              setItems(function (prev) {
                return prev.filter(function (x) {
                  return x.id !== p.id;
                });
              });
              setModalOpen(false);
              showToast("\u300C".concat(p.name, "\u300D \uD488\uBAA9\uC744 \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4"));
            case 3:
              return _context2.a(2);
          }
        }, _callee2);
      }));
      function handleDelete(_x2) {
        return _handleDelete.apply(this, arguments);
      }
      return handleDelete;
    }();
    var handleBulkDelete = function () {
      var _handleBulkDelete = _asyncToGenerator(_regenerator().m(function _callee3() {
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              if (!(checked.size === 0)) {
                _context3.n = 1;
                break;
              }
              return _context3.a(2);
            case 1:
              _context3.n = 2;
              return nmConfirm({
                title: "선택 삭제",
                message: "\uC120\uD0DD\uD55C ".concat(checked.size, "\uAC1C \uD488\uBAA9\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),
                confirmLabel: "삭제",
                danger: true
              });
            case 2:
              if (_context3.v) {
                _context3.n = 3;
                break;
              }
              return _context3.a(2);
            case 3:
              setItems(function (prev) {
                return prev.filter(function (p) {
                  return !checked.has(p.id);
                });
              });
              showToast("".concat(checked.size, "\uAC1C \uD488\uBAA9\uC744 \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4"));
              setChecked(new Set());
            case 4:
              return _context3.a(2);
          }
        }, _callee3);
      }));
      function handleBulkDelete() {
        return _handleBulkDelete.apply(this, arguments);
      }
      return handleBulkDelete;
    }();
    var handleBulkPrice = function handleBulkPrice(_ref19) {
      var mode = _ref19.mode,
        target = _ref19.target,
        value = _ref19.value;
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
      showToast("".concat(checked.size, "\uAC1C \uD488\uBAA9\uC758 ").concat(target === "price" ? "판매단가" : "매입단가", "\uAC00 ").concat(mode === "percent" ? value + "%" : (value > 0 ? "+" : "") + formatMoney(Math.abs(value)) + "원", " \uC870\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4"));
      setBulkOpen(false);
    };
    return React.createElement("div", {
      className: "layout" + (embedded ? " is-embedded" : "")
    }, embedded ? null : React.createElement(Sidebar, {
      active: "stock"
    }), React.createElement("div", {
      className: "main"
    }, embedded ? null : React.createElement(TopBar, null), React.createElement("div", {
      className: "content ".concat(cc.cfg ? "is-cfg-mode" : "")
    }, React.createElement("header", {
      className: "page-head"
    }, React.createElement("div", {
      className: "page-head-l"
    }, React.createElement("h1", {
      className: "page-title"
    }, embedded ? "품목" : "재고"), cc.views.length > 0 ? function () {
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
    }, I.download, " excel"), view === "조정" ? React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      disabled: cc.cfg,
      onClick: function onClick() {
        if (!cc.cfg) setAdjImportOpen(true);
      }
    }, I.upload, " \uC5D1\uC140 \uC77C\uAD04 \uB4F1\uB85D") : null)), React.createElement("div", {
      className: "view-row"
    }, React.createElement("div", {
      className: "view-tabs"
    }, embedded ? React.createElement("button", {
      type: "button",
      className: "view-tab ".concat(cc.cfg ? "is-disabled" : ""),
      disabled: cc.cfg,
      onClick: function onClick() {
        if (!cc.cfg) setView("품목");
      }
    }, "\uD488\uBAA9") : null, STOCK_VIEW_TABS.map(function (v) {
      return React.createElement("button", {
        key: v,
        type: "button",
        className: "view-tab ".concat(view === v ? "is-on" : "", " ").concat(cc.cfg ? "is-disabled" : ""),
        disabled: cc.cfg,
        onClick: function onClick() {
          if (!cc.cfg) setView(v);
        }
      }, v);
    })), view === "조정" ? React.createElement("button", {
      type: "button",
      className: "btn-primary title-add adj-btn",
      disabled: cc.cfg,
      onClick: openNew
    }, I.plus, " \uC2E0\uADDC ", React.createElement("kbd", {
      className: "btn-kbd"
    }, "F2")) : null, view === "조정" && adjDocs.length ? React.createElement("span", {
      className: "sv-src is-on",
      title: "\uC800\uC7A5\uB41C \uC870\uC815 \uC804\uD45C"
    }, "\uC870\uC815 \uC804\uD45C ", adjDocs.length, "\uAC74") : null, view !== "현황" && view !== "조정" ? React.createElement("span", {
      className: "sv-src " + (linked ? "is-on" : ""),
      title: linked ? "매입·매출 화면에서 입력한 전표를 집계합니다" : "매입·매출 화면을 한 번 열면 실제 전표로 연결됩니다"
    }, linked ? "매입·매출 전표 연동" : "예시 이력") : null), React.createElement("div", {
      className: "toolbar tb-one"
    }, view === "현황" ? React.createElement("div", {
      className: "pd-wrap"
    }, React.createElement("button", {
      type: "button",
      className: "pd-btn" + (pdOpen ? " is-on" : ""),
      onClick: function onClick() {
        return setPdOpen(function (o) {
          return !o;
        });
      }
    }, React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      width: "15",
      height: "15",
      "aria-hidden": "true"
    }, React.createElement("rect", {
      x: "3.5",
      y: "5",
      width: "17",
      height: "15",
      rx: "2.5",
      stroke: "currentColor",
      strokeWidth: "1.6"
    }), React.createElement("path", {
      d: "M3.5 10h17M8 3v4M16 3v4",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })), React.createElement("span", {
      className: "pd-name"
    }, "\uAE30\uC900\uC77C"), React.createElement("span", {
      className: "pd-range"
    }, function () {
      var f2 = function f2(v) {
        return v ? v.slice(5).replace("-", "/") : "…";
      };
      return f2(asOf);
    }()), React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      width: "13",
      height: "13",
      "aria-hidden": "true"
    }, React.createElement("path", {
      d: "M6 9l6 6 6-6",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))), pdOpen ? React.createElement(React.Fragment, null, React.createElement("div", {
      className: "cfg-scrim",
      onClick: function onClick() {
        return setPdOpen(false);
      }
    }), React.createElement("div", {
      className: "pd-pop"
    }, React.createElement("div", {
      className: "sp-range"
    }, React.createElement(NmDate, {
      className: "fld-input is-mono sp-date",
      value: draftAsOf,
      onChange: function onChange(e) {
        return setDraftAsOf(clampDateStr(e.target.value));
      }
    }), React.createElement("button", {
      type: "button",
      className: "btn-primary sp-apply",
      onClick: function onClick() {
        setAsOf(draftAsOf);
        setPdOpen(false);
      }
    }, "\uC870\uD68C ", React.createElement("kbd", {
      className: "btn-kbd"
    }, "F8"))))) : null) : React.createElement("div", {
      className: "pd-wrap"
    }, React.createElement("button", {
      type: "button",
      className: "pd-btn" + (pdOpen ? " is-on" : ""),
      onClick: function onClick() {
        return setPdOpen(function (o) {
          return !o;
        });
      }
    }, React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      width: "15",
      height: "15",
      "aria-hidden": "true"
    }, React.createElement("rect", {
      x: "3.5",
      y: "5",
      width: "17",
      height: "15",
      rx: "2.5",
      stroke: "currentColor",
      strokeWidth: "1.6"
    }), React.createElement("path", {
      d: "M3.5 10h17M8 3v4M16 3v4",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })), React.createElement("span", {
      className: "pd-name"
    }, period === "기본" ? "기간" : period), React.createElement("span", {
      className: "pd-range"
    }, function () {
      var f2 = function f2(v) {
        return v ? v.slice(5).replace("-", "/") : "…";
      };
      return f2(range.from) + " ~ " + f2(range.to);
    }()), React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      width: "13",
      height: "13",
      "aria-hidden": "true"
    }, React.createElement("path", {
      d: "M6 9l6 6 6-6",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))), pdOpen ? React.createElement(React.Fragment, null, React.createElement("div", {
      className: "cfg-scrim",
      onClick: function onClick() {
        return setPdOpen(false);
      }
    }), React.createElement("div", {
      className: "pd-pop"
    }, React.createElement("div", {
      className: "seg"
    }, STOCK_PERIODS.map(function (p) {
      return React.createElement("button", {
        key: p,
        type: "button",
        className: "seg-item ".concat(period === p ? "is-on" : ""),
        onClick: function onClick() {
          setPeriod(p);
          if (p !== "기본") {
            var r = stockPeriodRange(p);
            setDraftRange(r);
            setCustomRange(r);
          }
        }
      }, p);
    })), React.createElement("div", {
      className: "sp-range"
    }, React.createElement(NmDate, {
      className: "fld-input is-mono sp-date",
      value: draftRange.from,
      onChange: function onChange(e) {
        return setDraftRange(function (r) {
          return _objectSpread(_objectSpread({}, r), {}, {
            from: clampDateStr(e.target.value)
          });
        });
      }
    }), React.createElement("span", {
      className: "sp-tilde"
    }, "~"), React.createElement(NmDate, {
      className: "fld-input is-mono sp-date",
      value: draftRange.to,
      onChange: function onChange(e) {
        return setDraftRange(function (r) {
          return _objectSpread(_objectSpread({}, r), {}, {
            to: clampDateStr(e.target.value)
          });
        });
      }
    }), React.createElement("button", {
      type: "button",
      className: "btn-primary sp-apply",
      onClick: function onClick() {
        setPeriod("기본");
        setCustomRange(draftRange);
        setPdOpen(false);
      }
    }, "\uC870\uD68C ", React.createElement("kbd", {
      className: "btn-kbd"
    }, "F8"))))) : null), React.createElement("div", {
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
    }, view === "현황" && checked.size > 0 ? React.createElement("span", {
      className: "tb-sel"
    }, checked.size, "\uAC1C \uC120\uD0DD\uB428") : null), React.createElement("button", {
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
      items: [{
        key: "code",
        label: "품목코드",
        value: cond.code
      }, {
        key: "name",
        label: "품목명",
        value: cond.name
      }, {
        key: "spec",
        label: "규격",
        value: cond.spec
      }, {
        key: "unit",
        label: "단위",
        value: cond.unit
      }, {
        key: "tax",
        label: "면세여부",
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
    })), view === "현황" ? React.createElement(NmPager, {
      page: pg.page,
      count: pg.count,
      onPage: pg.setPage,
      pos: "is-top"
    }) : null, view === "조정" ? React.createElement(StockAdjustView, {
      docs: adjDocs,
      items: itemsRaw,
      onEdit: openAdjEdit,
      range: range,
      onDelete: handleAdjustDelete,
      onNew: openNew,
      cols: displayCols,
      cfg: cc.cfg,
      head: renderHead(displayCols),
      extra: renderExtra()
    }) : null, view === "변동표" ? React.createElement(StockMoveView, {
      items: filtered,
      moves: moves,
      onOpen: openEdit,
      cols: displayCols,
      cfg: cc.cfg,
      head: renderHead(displayCols),
      extra: renderExtra()
    }) : null, view === "수불부" ? React.createElement(StockLedgerView, {
      items: filtered,
      moves: moves,
      selId: ledgerId,
      onSelect: setLedgerId,
      range: range,
      cols: displayCols,
      cfg: cc.cfg,
      head: renderHead(displayCols),
      extra: renderExtra()
    }) : null, view === "현황" ? React.createElement("div", {
      className: "table-card",
      style: {
        "--cols-template": "84px " + displayCols.map(function (c) {
          return cc.cfg && c.hidden ? "110px" : tmpW[c.key] ? tmpW[c.key] + "px" : String(c.width).replace(/minmax\(\s*([\d.]+px)\s*,[^)]*\)/, "$1");
        }).join(" ") + " 88px",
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
    }, "\uC870\uAC74\uC5D0 \uB9DE\uB294 \uC7AC\uACE0\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4", React.createElement("button", {
      type: "button",
      className: "btn-link",
      onClick: function onClick() {
        setQuery("");
        setStatusFilter("전체");
      }
    }, "\uD544\uD130 \uCD08\uAE30\uD654")) : null, pg.paged.map(function (p) {
      var on = checked.has(p.id);
      var lowStock = p.stock !== "" && p.safety !== "" && Number(p.stock) <= Number(p.safety);
      return React.createElement("div", {
        key: p.id,
        role: "button",
        tabIndex: 0,
        className: "t-row ".concat(on ? "is-checked" : ""),
        onClick: function onClick() {
          return openEdit(p0);
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === "Enter") {
            e.preventDefault();
            openEdit(p0);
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
        }, calcFlatCol(c.def, p, ALL_COLUMNS) || "") : c.kind === "name" ? React.createElement("span", {
          className: "ln-text"
        }, p.name) : c.kind === "chip" && c.key === "status" ? React.createElement("span", {
          className: "status-chip s-".concat(nmItemStopped(p) ? "단종" : "판매중")
        }, nmItemStopped(p) ? "사용중지" : "사용중") : c.kind === "price" ? React.createElement("span", {
          className: "tc-val"
        }, formatMoney(p[c.key])) : c.kind === "stock" ? React.createElement("span", {
          className: "tc-val stock-num ".concat(lowStock && c.key === "stock" ? "is-low" : "")
        }, formatMoney(p[c.key])) : c.kind === "num" ? React.createElement("span", {
          className: "tc-val"
        }, formatMoney(p[c.key])) : React.createElement("span", {
          className: "tc-val"
        }, (p[c.key] === "—" ? "" : p[c.key]) || ""));
      }), React.createElement("div", {
        className: "tc tc-act",
        onClick: function onClick(e) {
          return e.stopPropagation();
        }
      }));
    })) : null, view === "현황" ? React.createElement(NmPager, {
      page: pg.page,
      count: pg.count,
      onPage: pg.setPage,
      pos: "is-bot"
    }) : null)), adjImportOpen && window.ImportWizard ? React.createElement(window.ImportWizard, {
      open: true,
      adapter: adjImportAdapter,
      list: adjDocs,
      setList: setAdjDocsSaved,
      onClose: function onClose() {
        return setAdjImportOpen(false);
      }
    }) : null, React.createElement(AdjEntryModal, {
      open: adjOpen,
      initial: adjEdit,
      items: itemsRaw,
      onSave: handleAdjust,
      onDelete: handleAdjustDelete,
      onClose: function onClose() {
        setAdjOpen(false);
        setAdjEdit(null);
      }
    }), React.createElement(ItemModal, {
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
      scope: "재고 " + view,
      baseKeys: curBaseCols.map(function (c) {
        return c.label;
      }),
      srcGroups: {
        "조회 기술키": ["순번", "인쇄"],
        "입력 기술키": curBaseCols.map(function (c) {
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
      prefix: "stock",
      sub: "\uD488\uBAA9\uCF54\uB4DC\xB7\uD488\uBAA9\uBA85\xB7\uADDC\uACA9\xB7\uB2E8\uC704\xB7\uBA74\uC138\uC5EC\uBD80\uB85C \uAC80\uC0C9\uD569\uB2C8\uB2E4.",
      fields: [{
        key: "code",
        label: "품목코드",
        node: React.createElement("label", {
          className: "fld"
        }, React.createElement("span", {
          className: "fld-label"
        }, "\uD488\uBAA9\uCF54\uB4DC"), React.createElement("input", {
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
          placeholder: "\uD488\uBAA9\uCF54\uB4DC"
        }))
      }, {
        key: "name",
        label: "품목명",
        node: React.createElement("label", {
          className: "fld"
        }, React.createElement("span", {
          className: "fld-label"
        }, "\uD488\uBAA9\uBA85"), React.createElement("input", {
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
          placeholder: "\uD488\uBAA9\uBA85"
        }))
      }, {
        key: "spec",
        label: "규격",
        node: React.createElement("label", {
          className: "fld"
        }, React.createElement("span", {
          className: "fld-label"
        }, "\uADDC\uACA9"), React.createElement("input", {
          type: "text",
          className: "fld-input",
          value: dcond.spec,
          onChange: function onChange(e) {
            return setDcond(function (c) {
              return _objectSpread(_objectSpread({}, c), {}, {
                spec: e.target.value
              });
            });
          },
          placeholder: "\uADDC\uACA9"
        }))
      }, {
        key: "unit",
        label: "단위",
        node: React.createElement("label", {
          className: "fld"
        }, React.createElement("span", {
          className: "fld-label"
        }, "\uB2E8\uC704"), React.createElement("input", {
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
          placeholder: "\uB2E8\uC704"
        }))
      }, {
        key: "tax",
        label: "면세여부",
        node: React.createElement("div", {
          className: "fld"
        }, React.createElement("span", {
          className: "fld-label"
        }, "\uBA74\uC138\uC5EC\uBD80"), React.createElement("div", {
          className: "seg seg-sm"
        }, ["전체", "과세", "면세"].map(function (k) {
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
    }, toast) : null, embedded ? null : React.createElement(TweaksPanel, {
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
  var css = "\n.layout{ display: grid; grid-template-columns: 88px 1fr; min-height: 100vh; background: var(--bg); }\n\n/* Sidebar */\n.sidebar{\n  position: sticky; top: 0; align-self: start; height: 100vh;\n  background: var(--card); border-right: 1px solid var(--line);\n  display: flex; flex-direction: column; align-items: center;\n  padding: 22px 0 24px; gap: 14px;\n}\n.sb-logo{ width:44px; height:44px; display:grid; place-items:center; text-decoration:none; }\n.sb-nav{ flex:1; margin-top:22px; display:flex; flex-direction:column; gap:6px; width:100%; padding:0 14px; }\n.sb-item{\n  appearance:none; cursor:pointer; background:transparent; border:0;\n  display:flex; flex-direction:column; align-items:center; gap:4px;\n  width:100%; padding:11px 6px; border-radius:14px;\n  color: var(--ink-3);\n  transition: background .15s, color .15s;\n  position:relative;\n}\n.sb-item:hover{ background: var(--card-2); color: var(--ink); }\n.sb-item.is-active{ background: var(--ink); color: var(--card); }\n.sb-item.is-active::before{\n  content:\"\"; position:absolute; left:-14px; top:50%; transform:translateY(-50%);\n  width:4px; height:22px; border-radius:0 4px 4px 0; background: var(--accent);\n}\n.sb-icon{ width:24px; height:24px; display:grid; place-items:center; }\n.sb-icon svg{ width:22px; height:22px; }\n.sb-label{ font-size:11px; font-weight:500; }\n.sb-plus{\n  appearance:none; cursor:pointer; border:0;\n  width:48px; height:48px; border-radius:50%;\n  background: var(--accent); color:#fff;\n  display:grid; place-items:center;\n  box-shadow: 0 0 0 6px color-mix(in oklab, var(--accent) 14%, transparent),\n              0 12px 26px -10px color-mix(in oklab, var(--accent) 50%, transparent);\n}\n.sb-plus svg{ width:22px; height:22px; }\n\n/* Top bar */\n.main{ display:flex; flex-direction:column; min-width:0; }\n.topbar{\n  position:sticky; top:0; z-index:5;\n  background: rgba(248,248,248,.85);\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--line-soft);\n  padding: 18px clamp(20px, 3vw, 40px);\n  display:flex; align-items:center; gap:18px;\n}\n.bread{ display:flex; align-items:center; gap:8px; font-size:13.5px; color: var(--ink-3); }\n.bd-item{ text-decoration:none; color: var(--ink-2); }\n.bd-item:hover{ color: var(--ink); }\n.bd-item.is-current{ color: var(--ink); font-weight:600; }\n.bd-sep{ color: var(--ink-3); }\n.topbar-right{ margin-left:auto; }\n.user-pill{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:10px;\n  background: var(--card); border:1px solid var(--line);\n  border-radius:999px; padding: 5px 14px 5px 5px; height:44px;\n}\n.user-av{ width:34px; height:34px; border-radius:50%; background: var(--ink); color:#fff;\n         display:grid; place-items:center; font-weight:700; font-size:13px; }\n.user-name{ font-size:14px; font-weight:500; }\n.user-chev{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.user-chev svg{ width:16px; height:16px; }\n\n/* Content */\n.content{\n  padding: 24px clamp(20px, 3vw, 40px) 60px;\n  max-width: 1640px; width:100%;\n  display:flex; flex-direction:column; gap:16px;\n}\n.page-head{ display:flex; align-items:flex-end; justify-content:space-between; gap:18px; flex-wrap:wrap; }\n.page-head-l{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }\n.title-add{ height:38px; }\n.active-view{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px 0 12px; border-radius:999px; background:var(--accent-soft); color:var(--accent-ink); border:1px solid color-mix(in oklab, var(--accent) 30%, transparent); cursor:pointer; }\n.active-view:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--accent-soft)); }\n.active-view.is-none{ background:var(--card); color:var(--ink-3); border-style:dashed; }\n.active-view-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; }\n.active-view-name{ font:600 13px Inter,\"Noto Sans KR\",sans-serif; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.active-view-caret{ display:grid; place-items:center; color:currentColor; opacity:.7; }\n.active-view-caret svg{ width:14px; height:14px; }\n.active-view-wrap{ position:relative; display:inline-block; }\n.active-view-menu{ left:0; right:auto; }\n.active-view-menu .vpm-pick{ width:100%; }\n.page-title{\n  font-family:\"Noto Sans KR\",Inter,\"Noto Sans KR\",sans-serif;\n  font-weight:700; font-size:30px; letter-spacing:-.02em; margin:0;\n}\n.page-sub{ font-size:13.5px; color: var(--ink-3); margin-top:4px; }\n.page-sub b{ color: var(--ink); font-weight:600; }\n.page-actions{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }\n\n/* Buttons */\n.btn-primary{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:8px;\n  background: var(--ink); color: var(--card);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 16px; height: 40px;\n  border-radius: 10px;\n  transition: background .15s, transform .12s;\n}\n.btn-primary:hover{ background: #2A2A2A; transform: translateY(-1px); }\n.btn-primary:disabled{ opacity:.5; cursor: default; transform: none; }\n.btn-primary svg{ width:16px; height:16px; }\n\n.btn-ghost{\n  appearance:none; cursor:pointer;\n  background: var(--card); color: var(--ink-2);\n  border: 1px solid var(--line);\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 14px; height: 40px;\n  border-radius: 10px;\n  display:inline-flex; align-items:center; gap:7px;\n  transition: background .15s, color .15s, border-color .15s;\n}\n.btn-ghost:hover{ background: var(--card-2); color: var(--ink); border-color: rgba(17,17,17,.22); }\n.btn-ghost svg{ width:16px; height:16px; }\n.btn-sm{ height: 32px; padding: 0 10px; font-size: 12.5px; }\n.btn-danger{ color: var(--bad); }\n.btn-danger:hover{\n  background: color-mix(in oklab, var(--bad) 10%, var(--card));\n  color: var(--bad);\n  border-color: color-mix(in oklab, var(--bad) 30%, var(--line));\n}\n.btn-link{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  color: var(--ink); text-decoration: underline; text-underline-offset: 3px;\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif;\n  margin-left: 8px;\n}\n\n/* Period bar */\n.tb-one{ flex-wrap:wrap; }\n.tb-one .list-search{ flex:1; min-width:200px; }\n.tb-one .period-search{ margin-left:0; }\n.tb-break{ flex-basis:100%; height:0; margin:-5px 0; }\n.tb-one .sc-chips{ font-size:12px; }\n.pd-wrap{ position:relative; }\n.pd-btn{ appearance:none; cursor:pointer; display:inline-flex; align-items:center; gap:8px; height:36px; padding:0 12px; border:1px solid var(--line); border-radius:10px; background:var(--card); color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.pd-btn:hover, .pd-btn.is-on{ border-color:var(--ink-3); }\n.pd-name{ font-weight:600; }\n.pd-range{ color:var(--ink-2); font-variant-numeric:tabular-nums; }\n.pd-pop{ position:absolute; top:42px; left:0; z-index:41; width:max-content; background:var(--card); border:1px solid var(--line); border-radius:14px; box-shadow:0 18px 44px -16px rgba(0,0,0,.28); padding:12px; display:flex; flex-direction:column; gap:10px; align-items:flex-start; }\n.pd-pop .sp-range{ flex-wrap:nowrap; }\n.pd-pop .sp-apply{ white-space:nowrap; }\n@media (max-width:760px){ .pd-pop{ width:auto; max-width:calc(100vw - 48px); } .pd-pop .sp-range{ flex-wrap:wrap; } .pd-pop .seg{ max-width:100%; overflow-x:auto; } .pd-pop .seg-item{ white-space:nowrap; flex:none; } .pd-pop .sp-date{ width:140px; } }\n.period-bar{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:10px 14px; }\n.period-search{ margin-left:auto; display:inline-flex; align-items:center; gap:6px; height:32px; padding:0 14px; border-radius:9px; border:0; background:var(--accent); color:#fff; font:600 13px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; }\n.period-search:hover{ background:var(--accent-ink); }\n.period-search svg{ width:15px; height:15px; }\n.modal-newitem{ width:min(560px,100%); }\n.ni-body{ padding:20px 26px 8px; }\n.ni-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px 16px; }\n\n/* Toolbar */\n.toolbar{\n  display:flex; align-items:center; gap:12px; flex-wrap: wrap;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 14px; padding: 10px 14px;\n}\n.list-search{\n  flex: 1; min-width: 260px;\n  display:flex; align-items:center; gap:10px;\n  background: var(--bg-2); border: 1px solid transparent;\n  border-radius: 10px; padding: 0 14px; height: 42px;\n}\n.list-search:focus-within{ background: #fff; border-color: var(--ink); }\n.ls-icon{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.ls-icon svg{ width:18px; height:18px; }\n.list-search input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  height:100%; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.list-search input::placeholder{ color: rgba(17,17,17,.32); font-weight:400; }\n.tb-meta{\n  margin-left: auto;\n  display:flex; align-items:center; gap:8px;\n  font-size: 12.5px; color: var(--ink-3); flex-wrap: wrap;\n}\n.tb-meta b{ color: var(--ink); font-weight: 600; }\n.tb-sel{ color: var(--ink); font-weight: 500; padding-left: 10px; border-left: 1px solid var(--line); }\n\n/* Table */\n.view-row{ display:flex; align-items:center; gap:12px; flex-wrap:wrap; }\n.view-row .title-add{ margin-left:0; }\n.view-row .sv-src{ margin-left:0; }\n.adj-body{ padding:6px 24px 18px; display:flex; flex-direction:column; gap:14px; overflow-y:auto; flex:1 1 auto; min-height:0; }\n.adj-row{ display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:12px; }\n.adj-seg .seg-item{ flex:1; }\n.adj-pick{ display:flex; flex-direction:column; gap:6px; }\n.adj-list{ display:flex; flex-direction:column; border:1px solid var(--line); border-radius:10px; overflow:hidden; background:var(--card); }\n.adj-opt{ display:grid; grid-template-columns:96px 1fr auto auto; gap:12px; align-items:center; text-align:left; padding:9px 12px; border:0; border-bottom:1px solid var(--line-soft); background:transparent; cursor:pointer; font:500 13.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.adj-opt:last-child{ border-bottom:0; } .adj-opt:hover{ background:var(--card-2); }\n.adj-code{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:12px; color:var(--ink-3); }\n.adj-spec{ font-size:12px; color:var(--ink-3); } .adj-stock{ font-size:12px; color:var(--ink-2); font-variant-numeric:tabular-nums; white-space:nowrap; }\n.adj-empty{ padding:14px; font-size:13px; color:var(--ink-3); text-align:center; }\n.adj-picked{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:10px 12px; border:1px solid var(--line); border-radius:10px; background:var(--card-2); font-size:14px; }\n.adj-picked .btn-sm{ margin-left:auto; }\n.adj-preview{ padding:10px 14px; border-radius:10px; background:var(--card-2); font-size:14px; color:var(--ink-2); font-variant-numeric:tabular-nums; }\n.adj-preview b{ color:var(--ink); font-size:16px; }\n.view-tabs{ display:inline-flex; gap:4px; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:4px; align-self:flex-start; }\n.view-tab{ appearance:none; cursor:pointer; border:0; background:transparent; font:600 14px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); padding:9px 22px; border-radius:9px; transition:background .12s,color .12s; white-space:nowrap; }\n.view-tab:hover{ color:var(--ink); }\n.view-tab.is-on{ background:var(--ink); color:var(--card); }\n.view-tab.is-disabled{ opacity:.4; cursor:not-allowed; }\n.sp-bar{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:8px 10px; }\n.sp-bar .seg{ flex:none; }\n.sp-bar .seg-item{ white-space:nowrap; }\n.sp-range{ display:flex; align-items:center; gap:6px; }\n.sp-date{ width:140px; padding:7px 10px; }\n.sp-tilde{ color:var(--ink-3); font-size:13px; }\n.sp-apply{ padding:7px 12px; font-size:12.5px; display:inline-flex; align-items:center; gap:6px; }\n.sp-meta{ margin-left:auto; display:flex; align-items:center; gap:12px; font-size:12px; color:var(--ink-3); font-variant-numeric:tabular-nums; }\n.sp-label{ font-size:12.5px; font-weight:600; color:var(--ink-2); white-space:nowrap; }\n.sp-only{ display:inline-flex; align-items:center; gap:6px; color:var(--ink-2); cursor:pointer; padding-right:12px; border-right:1px solid var(--line); }\n.sp-only input{ accent-color:var(--accent); }\n.sp-meta b{ color:var(--ink); }\n.sv-ym-wrap{ display:flex; align-items:center; gap:12px; }\n.sv-src{ padding:4px 10px; border-radius:999px; font-size:11.5px; font-weight:600; background:var(--bg-2); color:var(--ink-3); }\n.sv-src.is-on{ background:color-mix(in oklab, var(--good) 16%, transparent); color:var(--good); }\n.sv-ym{ display:inline-flex; align-items:center; gap:8px; font-size:12.5px; color:var(--ink-3); }\n.sv-ym .fld-input{ width:150px; padding:7px 10px; }\n.sv-in{ color:var(--good); font-weight:600; }\n.sv-out{ color:var(--bad); font-weight:600; }\n.sv-card .t-row:not(.t-head):not(.sv-foot){ cursor:default; }\n.sv-card{ position:relative; }\n.sv-card .tc.is-colhidden{ opacity:.45; }\n.sv-card .t-row.sv-foot{ background:var(--card-2); font-weight:600; cursor:default; border-top:2px solid var(--line); }\n.sv-card .t-row.sv-foot:hover{ background:var(--card-2); }\n.sv-type{ display:inline-block; padding:2px 8px; border-radius:6px; font-size:11.5px; font-weight:600; background:var(--bg-2); color:var(--ink-2); white-space:nowrap; }\n.sv-type.is-\uC785\uACE0{ background:color-mix(in oklab, var(--good) 16%, transparent); color:var(--good); }\n.sv-type.is-\uCD9C\uACE0{ background:color-mix(in oklab, var(--bad) 14%, transparent); color:var(--bad); }\n.sv-type.is-\uC870\uC815{ background:color-mix(in oklab, var(--warn) 22%, transparent); color:oklch(0.5 0.12 75); }\n.sv-type.is-open{ background:var(--accent-soft); color:var(--accent-ink); }\n.sl-open{ background:color-mix(in oklab, var(--card-2) 60%, var(--card)); }\n.sl-wrap{ display:grid; grid-template-columns:260px minmax(0,1fr); gap:14px; align-items:start; }\n@media (max-width:1100px){ .sl-wrap{ grid-template-columns:minmax(0,1fr); } .sl-side{ position:static; } .sl-list{ max-height:220px; } }\n.sl-side{ background:var(--card); border:1px solid var(--line); border-radius:14px; overflow:hidden; position:sticky; top:12px; }\n.sl-side-h{ display:flex; justify-content:space-between; align-items:center; padding:12px 14px; font:600 12px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); background:var(--card-2); border-bottom:1px solid var(--line); white-space:nowrap; }\n.sl-side-h span{ color:var(--ink-2); }\n.sl-list{ max-height:calc(100vh - 300px); overflow-y:auto; display:flex; flex-direction:column; }\n.sl-item{ appearance:none; border:0; background:transparent; cursor:pointer; text-align:left; display:grid; grid-template-columns:auto 1fr auto; gap:10px; align-items:center; padding:10px 14px; border-bottom:1px solid var(--line-soft); }\n.sl-item:hover{ background:var(--card-2); }\n.sl-item.is-on{ background:var(--accent-soft); box-shadow:inset 3px 0 0 var(--accent); }\n.sl-code{ font:500 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.sl-name{ font-size:13px; font-weight:600; color:var(--ink); min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.sl-name em{ font-style:normal; font-weight:400; color:var(--ink-3); margin-left:6px; font-size:11.5px; }\n.sl-bal{ font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.sl-bal i{ font-style:normal; font-size:10.5px; color:var(--ink-3); margin-left:3px; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.sl-main{ display:flex; flex-direction:column; gap:12px; min-width:0; }\n.sl-main .table-card{ width:100%; overflow-x:auto; }\n@media (max-width: 760px){\n  .table-card.nm-tbl{ width:100% !important; min-width:0 !important; max-width:100% !important; overflow-x:auto !important; -webkit-overflow-scrolling:touch; border:1px solid #EAEAEA; border-radius:10px; background:#fff; }\n  .table-card.nm-tbl .t-row{ min-width:max-content; min-height:40px !important; height:auto; }\n  .table-card.nm-tbl .t-row{ padding:0 !important; }\n  .table-card.nm-tbl .t-row > *{ padding:9px 10px !important; min-height:0 !important; white-space:nowrap; }\n  .table-card.nm-tbl .t-row > * .tc-val{ white-space:nowrap; }\n  .table-card.nm-tbl .sv-yr{ display:none; }\n  .table-card.nm-tbl .t-row > *{ font-size:12.5px; padding-left:8px; padding-right:8px; }\n  .table-card.nm-tbl .t-row > :first-child{ position:sticky; left:0; z-index:1; background:#fff; }\n  .table-card.nm-tbl .t-row.t-head > :first-child{ background:#FAFAFA; }\n  .table-card.nm-tbl .t-row.t-head{ padding-right:40px !important; }\n}\n.sl-main .table-card .t-row{ min-width:max-content; }\n.sv-foot .tc-val{ white-space:nowrap; }\n.sl-head{ display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px 18px; }\n.sl-title{ font:700 18px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.sl-spec{ font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); margin-left:6px; }\n.sl-sub{ font-size:12px; color:var(--ink-3); margin-top:3px; }\n.sl-kpis{ display:flex; gap:6px; }\n.sl-kpi{ display:flex; flex-direction:column; gap:2px; min-width:82px; padding:8px 12px; border-radius:10px; background:var(--card-2); }\n.sl-kpi span{ font-size:10.5px; color:var(--ink-3); letter-spacing:0; }\n.sl-kpi b{ font:600 15px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.table-card{\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 14px; overflow-x: auto; overflow-y: hidden;\n}\n.t-row{\n  cursor:pointer; text-align:left;\n  display: grid;\n  grid-template-columns: var(--cols-template);\n  align-items: center; gap: 12px;\n  padding: 7px 16px;\n  border-bottom: 1px solid var(--line-soft);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  transition: background .12s; outline: 0;\n}\n.t-row:last-child{ border-bottom: 0; }\n.t-row:hover{ background: var(--card-2); }\n.t-row:focus-visible{ background: var(--card-2); box-shadow: inset 3px 0 0 var(--accent); }\n.t-row.is-checked{ background: color-mix(in oklab, var(--accent-soft) 28%, var(--card)); }\n.t-row.t-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size:10.5px; letter-spacing:0; text-transform:uppercase;\n  color: var(--ink-3); cursor: default;\n  padding: 11px 18px;\n}\n.t-row.t-head:hover{ background: var(--card-2); }\n\n.tc-check{ display:flex; align-items:center; justify-content:center; gap:5px; overflow:hidden; }\n.tc-check .cbx{ flex:none; }\n.tc{ min-width: 0; overflow: hidden; white-space: normal; overflow-wrap: anywhere; word-break: break-word; }\n.t-row.t-head .tc{ white-space: nowrap; position: relative; }\n.table-card{ width: max-content; min-width: 100%; flex: none; max-width: none; overflow: visible; }\n.content{ overflow: visible; }\n.table-card .t-row{ align-items: stretch; }\n.table-card .t-row > *{ align-self: stretch; display: flex; align-items: center; padding-top: 6px; padding-bottom: 6px; }\n.table-card .t-row > *:not(:last-child){ border-right: 1px solid var(--line-soft); }\n.t-row.row-new{ box-shadow: inset 3px 0 0 var(--accent); background: color-mix(in oklab, var(--accent-soft) 14%, var(--card)); }\n.new-flag{ display:inline-block; white-space: nowrap; font: 700 9.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing: .2px; color: var(--accent-ink); background: var(--accent-soft); border: 1px solid color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius: 5px; padding: 1px 4px; }\n.cbx.cbx-new{ border-color: var(--accent); box-shadow: 0 0 0 2px color-mix(in oklab, var(--accent-soft) 60%, transparent); }\n.btn-ghost:disabled, .btn-primary:disabled, .period-search:disabled{ opacity:.45; cursor:not-allowed; }\n.tc-val{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; display:inline-block; max-width:100%; }\n\n/* column kind styles */\n.ck-name .ln-text{ font-weight: 600; color: var(--ink); }\n.ck-text{ color: var(--ink-2); }\n.ck-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 13px; color: var(--ink-2); font-variant-numeric: tabular-nums; }\n.ck-muted{ color: var(--ink-3); font-size: 13px; }\n.ck-price{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  color: var(--ink); font-weight: 500;\n}\n.ck-price.t-head{ font-weight: inherit; }\n.t-head.ck-price, .t-row.t-head .ck-price{ text-align: right; }\n.price-won{ color: var(--ink-3); font-size: 11px; margin-left: 3px; font-weight: 400; }\n.ck-stock, .ck-num{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  color: var(--ink-2);\n}\n.stock-num.is-low{ color: var(--bad); font-weight: 600; }\n.adj-entry{ display:flex; flex-direction:column; }\n.ae-body{ padding:18px 24px; display:flex; flex-direction:column; gap:10px; }\n.ae-head{ display:grid; grid-template-columns:200px 240px; gap:12px; }\n.ae-tools{ display:flex; gap:6px; }\n@media (max-width: 760px){\n  .adj-entry .ae-body{ padding:14px 16px; overflow-y:auto; }\n  .ae-head{ grid-template-columns:1fr 1fr; gap:10px; }\n  .ae-head .fld{ min-width:0; }\n  .ae-head .nmd{ width:100%; }\n}\n\n.ck-chip .status-chip{ display: inline-grid; }\n\n.cbx{\n  appearance:none; cursor:pointer;\n  width: 20px; height: 20px; border-radius: 6px;\n  border: 1.5px solid rgba(17,17,17,.28);\n  background: var(--card);\n  display:grid; place-items:center; color: var(--card);\n  transition: background .15s, border-color .15s;\n}\n.cbx.is-on{ background: var(--ink); border-color: var(--ink); }\n.cbx svg{ width:12px; height:12px; }\n\n.status-chip{\n  display: inline-grid; place-items:center;\n  padding: 3px 9px; border-radius: 999px;\n  font-size: 10.5px; letter-spacing:0; font-weight: 600;\n}\n.status-chip.s-\uD310\uB9E4\uC911{ background: color-mix(in oklab, var(--good) 18%, transparent); color: oklch(0.42 0.12 150); }\n.status-chip.s-\uB2E8\uC885  { background: rgba(17,17,17,.08); color: var(--ink-2); }\n.status-chip.s-\uD488\uC808  { background: color-mix(in oklab, var(--bad) 15%, transparent); color: var(--bad); }\n\n.tc-act{ display:flex; align-items:center; justify-content:flex-end; gap: 2px; }\n\n.iconbtn{\n  appearance:none; cursor:pointer; border:0;\n  width: 32px; height: 32px; border-radius: 8px;\n  background: transparent; color: var(--ink-3);\n  display:grid; place-items:center;\n  transition: background .15s, color .15s;\n}\n.iconbtn:hover{ background: var(--bg-2); color: var(--ink); }\n.iconbtn:disabled{ opacity: .35; cursor: default; }\n.iconbtn:disabled:hover{ background: transparent; color: var(--ink-3); }\n.iconbtn svg{ width: 18px; height: 18px; }\n.iconbtn-sm{ width: 26px; height: 26px; border-radius: 6px; }\n.iconbtn-sm svg{ width: 16px; height: 16px; }\n\n.t-empty{\n  padding: 60px 24px; text-align: center;\n  color: var(--ink-3); font-size: 14px;\n}\n\n/* Modal */\n.modal-root{\n  position: fixed; inset: 0; z-index: 50;\n  display: grid; place-items: center;\n  padding: clamp(16px, 4vw, 40px);\n}\n.modal-scrim{\n  position: absolute; inset: 0;\n  background: rgba(17,17,17,.42);\n  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);\n  animation: scrimIn .18s ease-out;\n}\n@keyframes scrimIn{ from { opacity: 0; } }\n.modal{\n  position: relative;\n  width: min(960px, 100%);\n  max-height: calc(100vh - 80px);\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 18px;\n  box-shadow: 0 40px 80px -20px rgba(17,17,17,.28);\n  display: flex; flex-direction: column;\n  overflow: hidden;\n  animation: modalIn .22s cubic-bezier(.2,.7,.3,1);\n}\n.modal-sm{ width: min(540px, 100%); }\n@keyframes modalIn{ from { opacity: 0; transform: translateY(10px) scale(.985); } }\n\n.modal-head{\n  display:flex; align-items:flex-start; justify-content:space-between; gap:12px;\n  padding: 22px 26px 18px;\n  border-bottom: 1px solid var(--line-soft);\n}\n.modal-title{\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700;\n  font-size: 22px; letter-spacing:-.015em; margin: 0;\n}\n.modal-sub{ font-size: 12.5px; color: var(--ink-3); margin-top: 4px; }\n.modal-sub b{ color: var(--ink); font-weight: 600; }\n.req{ color: var(--accent); font-weight: 700; margin-left: 2px; }\n.modal-head-actions{ display:flex; align-items:center; gap: 6px; flex-shrink: 0; }\n.modal-close{\n  appearance:none; cursor:pointer; border:0;\n  width: 36px; height: 36px; border-radius: 10px;\n  background: transparent; color: var(--ink-2);\n  display: grid; place-items: center;\n  transition: background .15s, color .15s;\n}\n.modal-close:hover{ background: var(--bg-2); color: var(--ink); }\n.modal-close svg{ width: 20px; height: 20px; }\n\n.modal-body{\n  padding: 20px 26px 8px;\n  display: grid; gap: 22px;\n  overflow-y: auto; flex: 1;\n}\n.modal-body.cols-2{ grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.modal-body.cols-1{ grid-template-columns: 1fr; }\n.fset-wide{ grid-column: 1 / -1; }\n\n.fset{ display:flex; flex-direction:column; gap:10px; }\n.fset-h{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size: 11px; letter-spacing:0; text-transform: uppercase;\n  color: var(--ink-3); margin: 0 0 2px;\n}\n.fset-grid{\n  display:grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 16px;\n}\n.fset-grid .fld{ position:relative; }\n.fset-grid .fld.is-drag{ cursor:pointer; }\n.fset-grid .fld.is-drag:hover > .fld-label{ color:var(--accent-ink); }\n.fld-rz{ position:absolute; top:0; right:-9px; width:12px; height:100%; cursor:col-resize; z-index:5; }\n.fld-rz::after{ content:\"\"; position:absolute; top:4px; bottom:4px; left:5px; width:2px; border-radius:2px; background:color-mix(in oklab, var(--accent) 55%, transparent); opacity:.55; }\n.fld-rz:hover::after{ opacity:1; }\n.fld-menu-wrap{ position:static; }\n.fld-menu{ position:absolute; top:100%; left:0; z-index:60; background:var(--card); border:1px solid var(--line); border-radius:10px; box-shadow:0 12px 26px rgba(15,23,42,.14); padding:4px; display:flex; flex-direction:column; min-width:130px; }\n.fld-menu-h{ display:flex; align-items:center; gap:6px; padding:6px 10px 4px; font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.fld-menu-dot{ width:5px; height:5px; border-radius:50%; background:var(--accent); }\n.fld-menu button{ appearance:none; background:transparent; border:0; text-align:left; padding:7px 10px; border-radius:7px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; white-space:nowrap; }\n.fld-menu button:hover{ background:color-mix(in oklab, var(--accent) 12%, transparent); }\n.fld-menu button.is-danger{ color:var(--bad); }\n.xf-slots{ margin-top:12px; }\n.xf-row{ display:flex; align-items:center; gap:6px; flex-wrap:wrap; }\n.xf-row-h{ font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.xf-slot{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12px Inter,\"Noto Sans KR\",sans-serif; border-radius:999px; padding:3px 10px; }\n.xf-slot:hover{ border-color:var(--accent); color:var(--accent-ink); }\n.xf-tag{ margin-left:6px; font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); border:1px solid var(--line); border-radius:999px; padding:1px 6px; }\n.modal-body.cols-1 .fset-grid .fld{ grid-column: span 12 !important; }\n.fset-err{ font-size: 12px; color: var(--bad); }\n\n.fld{ display:flex; flex-direction:column; gap:6px; min-width:0; }\n.fld-label{\n  font-size: 12.5px; color: var(--ink-2); font-weight: 500;\n  display: inline-flex; align-items: baseline; gap: 6px;\n}\n.fld-hint{ color: var(--ink-3); font-weight: 400; font-size: 11.5px; }\n\n.fld-wrap{ position: relative; display: flex; align-items: stretch; }\n.fld-wrap.has-suffix .fld-input{ padding-right: 36px; }\n.fld-suffix{\n  position: absolute; right: 14px; top: 50%; transform: translateY(-50%);\n  color: var(--ink-3); font-size: 12.5px; pointer-events: none;\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n}\n.fld-select select{ appearance: none; padding-right: 36px; cursor: pointer; }\n.fld-chev{\n  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);\n  width: 18px; height: 18px; color: var(--ink-3); pointer-events: none;\n  display: grid; place-items: center;\n}\n.fld-chev svg{ width: 16px; height: 16px; }\n\n.fld-input, .fld-area{\n  appearance:none; outline:0; width:100%;\n  background: var(--bg-2); border: 1px solid transparent;\n  border-radius: 10px; padding: 0 14px; height: 42px;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  color: var(--ink);\n  transition: border-color .15s, background .15s, box-shadow .15s;\n}\n.fld-area{ padding: 12px 14px; height: auto; resize: vertical; line-height:1.5; }\n.fld-input::placeholder, .fld-area::placeholder{ color: rgba(17,17,17,.3); font-weight: 400; }\n.fld-input:focus, .fld-area:focus{\n  background:#fff; border-color: var(--ink);\n  box-shadow: 0 0 0 3px rgba(17,17,17,.06);\n}\n.fld-input:disabled{ background: rgba(17,17,17,.04); color: var(--ink-2); cursor: not-allowed; }\n.fld-input.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; letter-spacing: .01em; }\n.fld-input.is-right{ text-align: right; padding-right: 36px; }\n\n.margin-display{\n  height: 42px; padding: 0 14px;\n  background: var(--bg-2); border-radius: 10px;\n  display: flex; align-items: center;\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  color: var(--ink); font-size: 13.5px; font-weight: 500;\n}\n.margin-display.is-warn{ color: var(--bad); }\n\n.seg{\n  display:inline-flex; gap: 2px;\n  background: var(--bg-2); border-radius: 10px; padding: 3px;\n}\n.seg-sm{ padding: 2px; }\n.seg-item{\n  appearance:none; cursor:pointer; border:0;\n  background: transparent; color: var(--ink-2);\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 7px 14px; border-radius: 7px;\n  transition: background .12s, color .12s;\n}\n.seg-sm .seg-item{ font-size: 12px; padding: 5px 10px; }\n.seg-item:hover{ color: var(--ink); }\n.seg-item.is-on{ background: var(--card); color: var(--ink); box-shadow: 0 1px 0 rgba(17,17,17,.04); }\n\n.modal-foot{\n  padding: 16px 26px;\n  border-top: 1px solid var(--line-soft);\n  background: var(--card-2);\n  display:flex; align-items:center; gap:16px; flex-wrap: wrap;\n}\n.ff-left{ display:flex; align-items:center; gap:10px; }\n.ff-k{ font-size: 12px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform: uppercase; }\n.ff-v{ color: var(--ink); font-weight: 500; font-size: 13px; }\n.ff-right{ margin-left:auto; display:flex; align-items:center; gap:8px; }\n\n/* Column settings */\n.col-list{\n  padding: 8px 26px;\n  overflow-y: auto; flex: 1;\n  display: flex; flex-direction: column;\n}\n.col-row{\n  display: grid;\n  grid-template-columns: 22px 1fr auto auto;\n  align-items: center; gap: 12px;\n  padding: 12px 4px;\n  border-bottom: 1px dashed var(--line-soft);\n  color: var(--ink-2);\n}\n.col-row:last-child{ border-bottom: 0; }\n.col-handle{\n  width: 22px; height: 22px; color: var(--ink-3);\n  display: grid; place-items: center; opacity: .6;\n}\n.col-handle svg{ width: 18px; height: 18px; }\n.col-name{\n  font-size: 14.5px; color: var(--ink);\n  display: inline-flex; align-items: center; gap: 8px;\n}\n.col-row:not(.is-on) .col-name{ color: var(--ink-3); }\n.col-lock{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size: 10px; letter-spacing:0;\n  background: rgba(17,17,17,.06); color: var(--ink-3);\n  padding: 2px 7px; border-radius: 999px; text-transform: uppercase;\n}\n.col-order{ display:flex; gap: 2px; }\n\n.switch{\n  appearance:none; cursor:pointer; border:0;\n  width: 38px; height: 22px; border-radius: 999px;\n  background: rgba(17,17,17,.18);\n  position: relative; transition: background .15s; padding: 0;\n}\n.switch:hover{ background: rgba(17,17,17,.28); }\n.switch.is-on{ background: var(--ink); }\n.switch:disabled{ opacity: .4; cursor: default; }\n.switch-knob{\n  position: absolute; top: 2px; left: 2px;\n  width: 18px; height: 18px; border-radius: 50%;\n  background: var(--card);\n  box-shadow: 0 1px 2px rgba(17,17,17,.18);\n  transition: transform .18s cubic-bezier(.2,.7,.3,1);\n}\n.switch.is-on .switch-knob{ transform: translateX(16px); }\n\n/* Bulk price */\n.bulk-hint{\n  font-size: 12.5px; color: var(--ink-3);\n  padding: 8px 12px; background: var(--bg-2);\n  border-radius: 8px; line-height: 1.4;\n}\n\n/* History */\n.hist-list{\n  padding: 14px 26px 16px;\n  overflow-y: auto; flex: 1;\n  display: flex; flex-direction: column;\n}\n.hist-row{\n  display: grid;\n  grid-template-columns: 80px 24px 1fr;\n  gap: 12px; padding: 4px 0;\n}\n.hist-date{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size: 11.5px; color: var(--ink-3);\n  padding-top: 10px;\n}\n.hist-rail{ position: relative; align-self: stretch; display: flex; justify-content: center; }\n.hist-dot{\n  width: 10px; height: 10px; border-radius: 50%;\n  background: var(--accent); margin-top: 14px;\n  box-shadow: 0 0 0 3px var(--card); z-index: 1;\n}\n.hist-line{\n  position: absolute; left: 50%; top: 26px; bottom: -8px;\n  transform: translateX(-50%);\n  width: 1px; background: var(--line);\n}\n.hist-body{ padding: 8px 0 14px; }\n.hist-action{ font-size: 14px; font-weight: 600; color: var(--ink); }\n.hist-detail{ font-size: 13px; color: var(--ink-2); margin-top: 2px; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.hist-who{ font-size: 11.5px; color: var(--ink-3); margin-top: 4px; }\n\n/* Toast */\n.page-toast{\n  position:fixed; left:50%; bottom: 36px; transform: translateX(-50%);\n  z-index: 60;\n  background: var(--ink); color: var(--card);\n  padding: 12px 22px; border-radius: 999px;\n  font-size: 14px;\n  box-shadow: 0 24px 60px -20px rgba(17,17,17,.4);\n  animation: toastIn .2s ease-out;\n}\n@keyframes toastIn{ from { opacity:0; transform: translate(-50%, 8px); } }\n\n/* responsive */\n@media (max-width: 1280px){\n  .content{ max-width: none; }\n}\n@media (max-width: 880px){\n  .modal-body.cols-2{ grid-template-columns: 1fr; }\n  .fset-grid .fld{ grid-column: span 12 !important; }\n  .layout{ grid-template-columns: 72px 1fr; }\n}\n";
  (function injectCss() {
    if (document.getElementById('stock-css')) return;
    var s = document.createElement('style');
    s.id = 'stock-css';
    s.textContent = css + '.layout.is-embedded{display:block;min-height:0}.layout.is-embedded .main{margin:0;min-height:0}';
    document.head.appendChild(s);
  })();
  window.StockApp = App;
  if (!window.__STOCK_NO_MOUNT) ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App, null));
})();