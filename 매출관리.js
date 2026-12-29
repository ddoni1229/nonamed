"use strict";

var _I;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u && null != _n.return) { var r = _n.return(); if (Object(r) !== r) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useMemo = _React.useMemo,
  useRef = _React.useRef;
var TWEAK_DEFAULTS = {
  "density": "여유"
};
var I = (_I = {
  copy: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("rect", {
    x: "9",
    y: "9",
    width: "11",
    height: "11",
    rx: "2",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M5 15V5a1 1 0 011-1h9",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })),
  trash: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M4 7h16M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M6 7l1 13a1 1 0 001 1h8a1 1 0 001-1l1-13",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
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
  }))
}, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_I, "sales", React.createElement("svg", {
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
}))), "collect", React.createElement("svg", {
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
}))), "tax", React.createElement("svg", {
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
}))), "stock", React.createElement("svg", {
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
}))), "search", React.createElement("svg", {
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
}))), "chevron", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M6 9l6 6 6-6",
  stroke: "currentColor",
  strokeWidth: "1.6",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}))), "download", React.createElement("svg", {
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
}))), "check", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M5 12l4.5 4.5L19 7",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}))), "close", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M6 6l12 12M18 6l-12 12",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round"
}))), "cog", React.createElement("svg", {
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
}))), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_I, "up", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M6 15l6-6 6 6",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}))), "down", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M6 9l6 6 6-6",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}))), "drag", React.createElement("svg", {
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
}))), "reset", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M3 12a9 9 0 1015 4M3 4v6h6",
  stroke: "currentColor",
  strokeWidth: "1.6",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}))), "trend", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M3 17l5-5 4 3 6-7M14 8h6v6",
  stroke: "currentColor",
  strokeWidth: "1.6",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}))), "receipt", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21V3z",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinejoin: "round"
}), React.createElement("path", {
  d: "M9 8h6M9 12h6M9 16h4",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round"
}))), "print", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M7 8V3h10v5M7 18H5a1 1 0 01-1-1v-6a1 1 0 011-1h14a1 1 0 011 1v6a1 1 0 01-1 1h-2M7 14h10v7H7v-7z",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinejoin: "round"
}))), "send", React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none"
}, React.createElement("path", {
  d: "M4 11l16-7-7 16-2-7-7-2z",
  stroke: "currentColor",
  strokeWidth: "1.6",
  strokeLinejoin: "round"
}))));
function mk(id, date, partner, mgr, status, lines, pcode) {
  var supply = lines.reduce(function (s, l) {
    return s + l.qty * l.price;
  }, 0);
  var vat = lines.reduce(function (s, l) {
    return s + nmLineVat(l);
  }, 0);
  return {
    id: id,
    date: date,
    partner: partner,
    partnerCode: pcode || nmPartnerCode(partner) || "",
    mgr: mgr,
    status: status,
    lines: lines.map(nmWithICode),
    supply: supply,
    vat: vat,
    total: supply + vat
  };
}
function seedStr(str) {
  var h = 0;
  var _iterator = _createForOfIteratorHelper(String(str)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var ch = _step.value;
      h = h * 31 + ch.charCodeAt(0) >>> 0;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return h;
}
function openingFor(partner) {
  return 0;
}
var BAL_KIND = "매출";
function buildPayments(list) {
  return [];
}
function partnerLedger(key, list, payments) {
  var sales = list.filter(function (s) {
    return !s.deleted && s.status !== "주문" && nmPK(s) === key;
  });
  var pays = (payments || []).filter(function (p) {
    return nmPK(p) === key;
  });
  var adjs = readBalAdj(BAL_KIND).filter(function (a) {
    return String(a.partnerCode) === String(key);
  });
  var adjIn = adjs.reduce(function (t, a) {
      return t + (a.amount > 0 ? a.amount : 0);
    }, 0),
    adjOut = adjs.reduce(function (t, a) {
      return t + (a.amount < 0 ? -a.amount : 0);
    }, 0);
  var prev = openingFor(key);
  var partner = nmPName(key, sales[0] ? sales[0].partner : pays[0] ? pays[0].partner : adjs[0] ? adjs[0].partner : "");
  var sale = sales.reduce(function (a, s) {
    return a + s.total;
  }, 0);
  var paid = pays.reduce(function (a, p) {
    return a + p.amount;
  }, 0);
  var rawEntries = [].concat(_toConsumableArray(sales.map(function (s) {
    return {
      date: s.date,
      kind: "매출",
      ref: s.id,
      summary: s.lines && s.lines.length ? s.lines[0].name + (s.lines[0].spec ? " " + s.lines[0].spec : "") + (s.lines.length > 1 ? " 외 " + (s.lines.length - 1) + "건" : "") : "-",
      amount: s.total,
      memo: ""
    };
  })), _toConsumableArray(pays.map(function (p) {
    return {
      date: p.date,
      kind: "수금",
      ref: "",
      summary: "수금 (입금)",
      amount: p.amount,
      memo: p.memo || ""
    };
  })), _toConsumableArray(adjs.map(function (a) {
    return {
      date: a.date,
      kind: a.amount < 0 ? "수금" : "조정",
      ref: "",
      summary: "잔액 조정",
      amount: Math.abs(a.amount),
      memo: a.memo || "",
      adjId: a.id
    };
  }))).sort(function (a, b) {
    return a.date < b.date ? -1 : a.date > b.date ? 1 : a.kind === "매출" ? -1 : 1;
  });
  var run = prev;
  rawEntries.forEach(function (e) {
    run += e.kind === "수금" ? -e.amount : e.amount;
    e.bal = run;
  });
  return {
    key: key,
    partner: partner,
    prev: prev,
    sale: sale,
    paid: paid,
    adj: adjIn - adjOut,
    adjIn: adjIn,
    adjOut: adjOut,
    bal: prev + sale - paid + adjIn - adjOut,
    sales: sales.length,
    entries: rawEntries
  };
}
var SALES = [mk("S-26-0142", "2026-05-31", "한양식자재", "박지영", "완료", [{
  name: "양배추",
  spec: "1kg",
  qty: 20,
  price: 1800,
  tax: "면세"
}, {
  name: "백김치",
  spec: "500g",
  qty: 10,
  price: 5200,
  tax: "면세"
}, {
  name: "대파",
  spec: "500g",
  qty: 15,
  price: 3000,
  tax: "면세"
}]), mk("S-26-0141", "2026-05-31", "송파유통", "최영민", "주문", [{
  name: "신라면",
  spec: "5입",
  qty: 8,
  price: 4500,
  tax: "과세"
}, {
  name: "콜라",
  spec: "500ml",
  qty: 24,
  price: 1200,
  tax: "과세"
}]), mk("S-26-0140", "2026-05-30", "동대문푸드", "이수진", "완료", [{
  name: "식용유",
  spec: "1.8L",
  qty: 12,
  price: 6900,
  tax: "과세"
}, {
  name: "고추장",
  spec: "3kg",
  qty: 6,
  price: 14500,
  tax: "과세"
}, {
  name: "참기름",
  spec: "320ml",
  qty: 5,
  price: 9200,
  tax: "과세"
}]), mk("S-26-0139", "2026-05-30", "마포정육점", "강마포", "완료", [{
  name: "한우 등심",
  spec: "500g",
  qty: 4,
  price: 62000,
  tax: "면세"
}, {
  name: "삼겹살",
  spec: "1kg",
  qty: 8,
  price: 18900,
  tax: "면세"
}]), mk("S-26-0138", "2026-05-29", "성수냉동", "문호철", "완료", [{
  name: "닭가슴살",
  spec: "1kg",
  qty: 10,
  price: 10500,
  tax: "면세"
}, {
  name: "새우",
  spec: "500g",
  qty: 6,
  price: 24000,
  tax: "면세"
}]), mk("S-26-0137", "2026-05-29", "종로식자재마트", "한종로", "주문", [{
  name: "백미",
  spec: "20kg",
  qty: 12,
  price: 62000,
  tax: "면세"
}]), mk("S-26-0136", "2026-05-28", "광진수산", "권광진", "완료", [{
  name: "고등어",
  spec: "마리",
  qty: 20,
  price: 5500,
  tax: "면세"
}, {
  name: "새우",
  spec: "500g",
  qty: 8,
  price: 24000,
  tax: "면세"
}]), mk("S-26-0135", "2026-05-28", "강서물산", "문강서", "완료", [{
  name: "양배추",
  spec: "1kg",
  qty: 30,
  price: 1800,
  tax: "면세"
}, {
  name: "대파",
  spec: "500g",
  qty: 20,
  price: 3000,
  tax: "면세"
}]), mk("S-26-0134", "2026-05-27", "한양식자재", "박지영", "완료", [{
  name: "백김치",
  spec: "500g",
  qty: 18,
  price: 5200,
  tax: "면세"
}]), mk("S-26-0133", "2026-05-26", "송파유통", "최영민", "완료", [{
  name: "신라면",
  spec: "5입",
  qty: 14,
  price: 4500,
  tax: "과세"
}, {
  name: "콜라",
  spec: "500ml",
  qty: 48,
  price: 1200,
  tax: "과세"
}, {
  name: "보리음료",
  spec: "500ml",
  qty: 24,
  price: 1400,
  tax: "과세"
}]), mk("S-26-0132", "2026-05-25", "마포정육점", "강마포", "주문", [{
  name: "삼겹살",
  spec: "1kg",
  qty: 12,
  price: 18900,
  tax: "면세"
}]), mk("S-26-0131", "2026-05-24", "동대문푸드", "이수진", "완료", [{
  name: "고추장",
  spec: "3kg",
  qty: 10,
  price: 14500,
  tax: "과세"
}, {
  name: "식용유",
  spec: "1.8L",
  qty: 8,
  price: 6900,
  tax: "과세"
}])];
SALES.length = 0;
var STATUS_OPTIONS = ["주문", "완료"];
var PARTNER_MASTER = [{
  name: "한양식자재",
  code: "C-001",
  ceo: "이한양",
  phone: "02-555-1241",
  region: "강남구"
}, {
  name: "송파유통",
  code: "C-002",
  ceo: "김송파",
  phone: "02-411-3320",
  region: "송파구"
}, {
  name: "동대문푸드",
  code: "C-003",
  ceo: "정대문",
  phone: "02-967-2002",
  region: "동대문구"
}, {
  name: "마포정육점",
  code: "C-004",
  ceo: "강마포",
  phone: "02-322-7700",
  region: "마포구"
}, {
  name: "성수냉동",
  code: "C-005",
  ceo: "오성수",
  phone: "02-488-1820",
  region: "성동구"
}, {
  name: "종로식자재마트",
  code: "C-006",
  ceo: "한종로",
  phone: "02-733-5050",
  region: "종로구"
}, {
  name: "강서물산",
  code: "C-007",
  ceo: "문강서",
  phone: "02-655-4100",
  region: "강서구"
}, {
  name: "광진수산",
  code: "C-008",
  ceo: "권광진",
  phone: "02-454-9912",
  region: "광진구"
}, {
  name: "노원청과",
  code: "C-009",
  ceo: "신노원",
  phone: "02-933-1100",
  region: "노원구"
}, {
  name: "강북상회",
  code: "C-010",
  ceo: "배강북",
  phone: "02-987-2200",
  region: "강북구"
}];
var MGR_MASTER = [{
  name: "박지영",
  code: "E-01",
  dept: "영업1팀",
  phone: "010-2241-1001"
}, {
  name: "최영민",
  code: "E-02",
  dept: "영업1팀",
  phone: "010-2241-1002"
}, {
  name: "이수진",
  code: "E-03",
  dept: "영업2팀",
  phone: "010-2241-1003"
}, {
  name: "강마포",
  code: "E-04",
  dept: "영업2팀",
  phone: "010-2241-1004"
}, {
  name: "문호철",
  code: "E-05",
  dept: "물류팀",
  phone: "010-2241-1005"
}, {
  name: "한종로",
  code: "E-06",
  dept: "영업3팀",
  phone: "010-2241-1006"
}, {
  name: "권광진",
  code: "E-07",
  dept: "영업3팀",
  phone: "010-2241-1007"
}, {
  name: "정다은",
  code: "E-08",
  dept: "관리팀",
  phone: "010-2241-1008"
}];
var ITEM_MASTER = [{
  code: "VG-001",
  name: "양배추",
  spec: "1kg",
  unit: "개",
  price: 1800,
  tax: "면세",
  stock: 48,
  safety: 20
}, {
  code: "VG-002",
  name: "백김치",
  spec: "500g",
  unit: "개",
  price: 5200,
  tax: "면세",
  stock: 32,
  safety: 15
}, {
  code: "VG-003",
  name: "대파",
  spec: "500g",
  unit: "단",
  price: 3000,
  tax: "면세",
  stock: 60,
  safety: 20
}, {
  code: "NL-001",
  name: "신라면",
  spec: "5입",
  unit: "박스",
  price: 4500,
  tax: "과세",
  stock: 120,
  safety: 40
}, {
  code: "MT-001",
  name: "한우 등심",
  spec: "500g",
  unit: "kg",
  price: 62000,
  tax: "면세",
  stock: 18,
  safety: 10
}, {
  code: "MT-002",
  name: "삼겹살",
  spec: "1kg",
  unit: "kg",
  price: 18900,
  tax: "면세",
  stock: 26,
  safety: 12
}, {
  code: "SF-001",
  name: "새우 (대)",
  spec: "500g",
  unit: "kg",
  price: 24000,
  tax: "면세",
  stock: 22,
  safety: 10
}, {
  code: "SF-002",
  name: "고등어",
  spec: "마리",
  unit: "마리",
  price: 5500,
  tax: "면세",
  stock: 40,
  safety: 15
}, {
  code: "OI-001",
  name: "식용유",
  spec: "1.8L",
  unit: "병",
  price: 6900,
  tax: "과세",
  stock: 75,
  safety: 30
}, {
  code: "RC-001",
  name: "백미",
  spec: "20kg",
  unit: "포",
  price: 62000,
  tax: "면세",
  stock: 35,
  safety: 12
}, {
  code: "SP-001",
  name: "고추장",
  spec: "3kg",
  unit: "통",
  price: 14500,
  tax: "과세",
  stock: 28,
  safety: 10
}, {
  code: "SP-002",
  name: "참기름",
  spec: "320ml",
  unit: "병",
  price: 9200,
  tax: "과세",
  stock: 54,
  safety: 20
}, {
  code: "DR-001",
  name: "콜라",
  spec: "500ml",
  unit: "캔",
  price: 1200,
  tax: "과세",
  stock: 200,
  safety: 60
}, {
  code: "FR-001",
  name: "닭가슴살",
  spec: "1kg",
  unit: "kg",
  price: 10500,
  tax: "면세",
  stock: 44,
  safety: 20
}];
(function syncMasters() {
  var read = function read(k) {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return Array.isArray(v) ? v : null;
    } catch (e) {
      return null;
    }
  };
  var apply = function apply() {
    var real = typeof nmRealCo === "function" && nmRealCo();
    var ps = read(NM_LIST_KEY.거래처) || (real ? [] : null);
    if (ps) _callSpread(PARTNER_MASTER.splice, PARTNER_MASTER, [0, PARTNER_MASTER.length].concat(_toConsumableArray(ps.filter(function (p) {
      return !p.stopped;
    }).map(function (p) {
      return {
        name: p.name,
        code: p.code || p.id,
        ceo: p.ceo || "",
        phone: p.phone || p.mobile || "",
        region: p.addr || "",
        biz: p.biz || ""
      };
    }))));
    var ems = (typeof nmEmployees === "function" ? nmEmployees() : null) || (real ? [] : null);
    if (ems) _callSpread(MGR_MASTER.splice, MGR_MASTER, [0, MGR_MASTER.length].concat(_toConsumableArray(ems.map(function (e) {
      return {
        name: e.name,
        code: e.code,
        dept: e.dept || "",
        phone: e.phone || ""
      };
    }))));
    var its = read(NM_LIST_KEY.품목) || (real ? [] : null);
    var sm = its ? nmStockMap() : {};
    if (its) _callSpread(ITEM_MASTER.splice, ITEM_MASTER, [0, ITEM_MASTER.length].concat(_toConsumableArray(its.filter(function (x) {
      return !nmItemStopped(x);
    }).map(function (x) {
      return {
        code: x.code || x.id,
        name: x.name,
        spec: x.spec || "",
        unit: x.unit || "",
        price: Number(x.price) || 0,
        cost: Number(x.cost) || 0,
        tax: x.tax || "과세",
        stock: sm[String(x.code || x.id)] || 0,
        safety: Number(x.safety) || 0
      };
    }))));
  };
  apply();
  window.addEventListener("nonamed:list", apply);
  window.addEventListener("nonamed:docs", apply);
  window.addEventListener("storage", apply);
  window.addEventListener("focus", apply);
})();
var NM_UNITS = ["개", "박스", "box", "bx", "상자", "봉", "봉지", "팩", "kg", "키로", "킬로", "g", "그램", "l", "리터", "ml", "병", "캔", "포", "단", "마리", "입", "ea", "m", "미터", "cm", "mm", "롤", "본", "대", "식", "세트", "set", "타", "권", "매", "장", "족", "켤레", "평", "루베", "㎥", "톤", "통", "판", "말", "짝", "망", "자루", "묶음", "줄", "알", "인분", "구", "조"];
function nmUnitAlt() {
  var set = new Set(NM_UNITS.map(function (u) {
    return u.toLowerCase();
  }));
  try {
    ITEM_MASTER.forEach(function (x) {
      var u = String(x.unit || "").trim().toLowerCase();
      if (u && u.length <= 6 && !/\d/.test(u)) set.add(u);
    });
  } catch (e) {}
  return _toConsumableArray(set).sort(function (a, b) {
    return b.length - a.length;
  }).map(function (u) {
    return u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }).join("|");
}
function nmTrimAsk(s) {
  return String(s || "").replace(/\s*(이요|요|주세요|보내\s*주세요|넣어\s*주세요|부탁(?:드립니다|드려요|해요|합니다)?|입니다|이요)\s*[.!~^]*\s*$/, "").trim();
}
var NM_COUNT_UNITS = "박스|상자|개|봉|봉지|팩|단|포|병|캔|통|판|망|자루|묶음|세트|box|bx|ea|kg|키로";
function nmKoNum(s) {
  var N = {
    한: 1,
    두: 2,
    세: 3,
    네: 4,
    다섯: 5,
    여섯: 6,
    일곱: 7,
    여덟: 8,
    아홉: 9,
    열: 10,
    반: 0.5
  };
  var t = String(s || "").replace(new RegExp("(^|\\s)(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열|반)\\s*(" + NM_COUNT_UNITS + ")(?=\\s|$|[,.!~])", "gi"), function (a, sp, k, u) {
    return sp + N[k] + u;
  });
  t = t.replace(/(^|\s)(하나|둘|셋|넷)(?=\s*$|\s*[,.!~])/g, function (a, sp, k) {
    return sp + {
      하나: 1,
      둘: 2,
      셋: 3,
      넷: 4
    }[k];
  });
  return t;
}
function nmSplitItems(line, UA) {
  var out = [];
  String(line || "").split(/\s*[,，;]\s*|\s+및\s+|\s+그리고\s+/).filter(function (x) {
    return x.trim();
  }).forEach(function (part) {
    var G = new RegExp("([가-힣A-Za-z][^\\d,]*?)\\s*(?:x|×|\\*)?\\s*(\\d+(?:\\.\\d+)?)\\s*(" + UA + ")?(?=\\s|$)", "gi");
    var ms = _toConsumableArray(part.matchAll(G));
    var covered = ms.reduce(function (n, m) {
      return n + m[0].replace(/\s/g, "").length;
    }, 0);
    if (ms.length >= 2 && covered >= part.replace(/\s/g, "").length * 0.85) ms.forEach(function (m) {
      return out.push(m[0].trim());
    });else out.push(part.trim());
  });
  return out.map(function (seg) {
    var q = seg.match(new RegExp("^(\\d+(?:\\.\\d+)?)\\s*(" + NM_COUNT_UNITS + ")\\s+(.*[가-힣A-Za-z].*?)$", "i"));
    return q && !/\d\s*\S{0,4}$/.test(q[3]) ? q[3] + " " + q[1] + q[2] : seg;
  });
}
function parsePastedOrder(text) {
  var rawLines = text.split(/\r?\n/).map(function (s) {
    return s.trim();
  }).filter(Boolean);
  var UA = nmUnitAlt();
  if (rawLines.length === 0) return null;
  var partner = "";
  var lines = [];
  rawLines.forEach(function (raw, idx) {
    if (idx === 0) {
      var hit = PARTNER_MASTER.find(function (p) {
        return raw.replace(/\s/g, "").includes(p.name.replace(/\s/g, "")) || p.name.replace(/\s/g, "").includes(raw.replace(/\s/g, ""));
      });
      if (hit && !/\d/.test(raw)) {
        partner = hit.name;
        return;
      }
    }
    if (/^\[[^\]]*\]$/.test(raw) || /^\d{2,4}[\/.\-]\d{1,2}[\/.\-]\d{1,2}/.test(raw) || /^\d{1,2}:\d{2}/.test(raw) || /^0\d{1,2}[\s\-]?\d{3,4}[\s\-]?\d{4}/.test(raw) || !/[가-힣A-Za-z]/.test(raw)) return;
    if (/^(거래처|주문|매장|업체|상호)\s*[:：]/.test(raw)) {
      var _raw$split$;
      var v = (_raw$split$ = raw.split(/[:：]/)[1]) === null || _raw$split$ === void 0 ? void 0 : _raw$split$.trim();
      if (v) partner = v;
      return;
    }
    var line = nmTrimAsk(raw);
    if (!partner) {
      var hp = PARTNER_MASTER.filter(function (p) {
        return p.name && line.replace(/\s/g, "").startsWith(p.name.replace(/\s/g, ""));
      }).sort(function (a, b) {
        return b.name.length - a.name.length;
      })[0];
      if (hp) {
        var k = 0,
          cut = 0;
        var pn = hp.name.replace(/\s/g, "");
        while (cut < line.length && k < pn.length) {
          if (!/\s/.test(line[cut])) k++;
          cut++;
        }
        var rest = line.slice(cut).trim();
        if (rest) {
          partner = hp.name;
          line = rest;
        }
      }
    }
    nmSplitItems(nmKoNum(line), UA).forEach(function (seg) {
      return pushItem(seg);
    });
  });
  function pushItem(line) {
    var name = line,
      qty = 1;
    var m = line.match(new RegExp("^(.*?)[\\s\\t]*(?:x|×|\\*)?\\s*(\\d+(?:\\.\\d+)?)\\s*(" + UA + ")?\\.?$", "i"));
    var hasQty = false;
    if (m && m[1].trim()) {
      name = m[1].trim();
      qty = parseFloat(m[2]) || 1;
      hasQty = true;
    }
    name = name.replace(/[-·•:：]\s*$/, "").trim();
    if (!name) return;
    var spec = "";
    var sm = name.match(new RegExp("\\s*(\\d+(?:\\.\\d+)?\\s?(?:" + UA + "))\\s*$", "i"));
    if (sm) {
      spec = sm[1].replace(/\s/g, "");
      name = name.slice(0, sm.index).trim();
    }
    var key = name.replace(/\s/g, "").toLowerCase();
    var specKey = spec.replace(/\s/g, "").toLowerCase();
    var it = null;
    if (specKey) {
      it = ITEM_MASTER.find(function (x) {
        return x.name.replace(/\s/g, "").toLowerCase() === key && (x.spec || "").replace(/\s/g, "").toLowerCase() === specKey;
      });
    }
    if (!it) it = ITEM_MASTER.find(function (x) {
      return x.name.replace(/\s/g, "").toLowerCase() === key;
    });
    lines.push(it ? {
      code: it.code,
      name: it.name,
      spec: it.spec,
      qty: String(qty),
      price: it.price,
      tax: it.tax,
      memo: "",
      raw: name,
      hasQty: hasQty
    } : {
      code: "",
      name: name,
      spec: spec,
      qty: String(qty),
      price: "",
      tax: "과세",
      memo: "",
      raw: name,
      hasQty: hasQty
    });
  }
  if (lines.length === 0 && !partner) return null;
  return {
    partner: partner,
    lines: lines
  };
}
var ALL_COLUMNS = [{
  key: "status",
  label: "상태",
  width: "90px",
  kind: "chip"
}, {
  key: "date",
  label: "일자",
  width: "110px",
  kind: "mono"
}, {
  key: "id",
  label: "전표번호",
  width: "130px",
  kind: "mono"
}, {
  key: "partner",
  label: "거래처",
  width: "minmax(140px, 1.4fr)",
  kind: "name",
  locked: true
}, {
  key: "summary",
  label: "품목 요약",
  width: "minmax(160px, 1.6fr)",
  kind: "summary"
}, {
  key: "supply",
  label: "공급가액",
  width: "120px",
  kind: "price"
}, {
  key: "vat",
  label: "부가세",
  width: "100px",
  kind: "price"
}, {
  key: "total",
  label: "합계 금액",
  width: "130px",
  kind: "total"
}, {
  key: "mgr",
  label: "담당자",
  width: "90px",
  kind: "text"
}, {
  key: "print",
  label: "인쇄",
  width: "72px",
  kind: "print"
}, {
  key: "srcText",
  label: "원문",
  width: "minmax(160px, 1.6fr)",
  kind: "text"
}];
var DEFAULT_VISIBLE_COLS = ["status", "date", "partner", "summary", "total", "mgr", "print", "srcText"];
var nmSrcBody = function nmSrcBody(t) {
  return String(t || "").replace(/^\[[^\]\n]*\]\n/, "").replace(/\s*\n\s*/g, " / ").trim();
};
var COL_STORAGE_KEY = "nonamed.sales.columns.v5";
var _fmt = function fmt(n) {
  return Number(n || 0).toLocaleString("ko-KR");
};
var nameSpec = function nameSpec(l) {
  return [l.name, l.spec].filter(Boolean).join(" ");
};
var summaryText = function summaryText(lines) {
  return lines.length === 1 ? nameSpec(lines[0]) : "".concat(nameSpec(lines[0]), " \uC678 ").concat(lines.length - 1, "\uAC74");
};
function statementBody(sale, copyLabel) {
  var rows = sale.lines.map(function (l, i) {
    return "\n    <tr>\n      <td class=\"c mu\">".concat(i + 1, "</td>\n      <td class=\"nm\">").concat(l.name, "</td>\n      <td class=\"sub\">").concat(l.spec || "", "</td>\n      <td class=\"r\">").concat(_fmt(l.qty), "</td>\n      <td class=\"r\">").concat(_fmt(l.price), "</td>\n      <td class=\"r\">").concat(_fmt(l.qty * l.price), "</td>\n      <td class=\"r\">").concat(_fmt(nmLineVat(l)), "</td>\n    </tr>");
  }).join("");
  var minRows = 8;
  var blanks = Array.from({
    length: Math.max(0, minRows - sale.lines.length)
  }, function (_, k) {
    return "<tr class=\"empty\"><td class=\"c mu\">".concat(sale.lines.length + k + 1, "</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>");
  }).join("");
  var koWon = function koWon(n) {
    return "金 " + _fmt(n) + " 원정";
  };
  var label = copyLabel || "공급받는자 보관용";
  var kv = function kv(k, v, cls) {
    return "<div class=\"kv\"><span class=\"k\">".concat(k, "</span><span class=\"v").concat(cls ? " " + cls : "", "\">").concat(v, "</span></div>");
  };
  return "\n    <section class=\"stmt\">\n      <div class=\"sh\">\n        <div class=\"sh-l\">\n          <div class=\"sh-title\">\uAC70\uB798\uBA85\uC138\uC11C</div>\n          <div class=\"sh-sub\">(".concat(label, ")</div>\n        </div>\n        <div class=\"sh-meta\">\n          ").concat(sale.id ? "<span>\uC804\uD45C\uBC88\uD638 <b>".concat(sale.id, "</b></span>") : "", "\n          <span>\uAC70\uB798\uC77C\uC790 <b>").concat(sale.date, "</b></span>\n        </div>\n      </div>\n\n      <div class=\"party\">\n        <div class=\"pcard\">\n          <div class=\"pt\">\uACF5\uAE09\uBC1B\uB294\uC790</div>\n          ").concat(kv("상호", sale.partner, "strong"), "\n          ").concat(kv("등록번호", "___-__-_____"), "\n          ").concat(kv("성명", sale.mgr + ' <span class="seal">(인)</span>'), "\n          ").concat(kv("주소", ""), "\n        </div>\n        <div class=\"pcard\">\n          <div class=\"pt\">\uACF5\uAE09\uC790</div>\n          ").concat(kv("등록번호", "000-00-00000"), "\n          ").concat(kv("상호", "nonamed", "strong"), "\n          ").concat(kv("성명", '대표 <span class="seal">(인)</span>'), "\n          ").concat(kv("주소", "서울특별시 중구"), "\n          ").concat(kv("전화", "1588-0000"), "\n        </div>\n      </div>\n\n      <div class=\"amt-line\">\n        <span class=\"al-k\">\uD569\uACC4\uAE08\uC561 <span>(\uACF5\uAE09\uAC00\uC561 + \uC138\uC561)</span></span>\n        <span class=\"al-w\">").concat(koWon(sale.total), "</span>\n        <b>\u20A9").concat(_fmt(sale.total), "</b>\n      </div>\n\n      <table class=\"items\">\n        <thead><tr>\n          <th style=\"width:6%\" class=\"c\">No</th><th>\uD488\uBAA9</th><th style=\"width:14%\">\uADDC\uACA9</th>\n          <th style=\"width:9%\" class=\"r\">\uC218\uB7C9</th><th style=\"width:12%\" class=\"r\">\uB2E8\uAC00</th>\n          <th style=\"width:15%\" class=\"r\">\uACF5\uAE09\uAC00\uC561</th><th style=\"width:12%\" class=\"r\">\uC138\uC561</th>\n        </tr></thead>\n        <tbody>").concat(rows).concat(blanks, "</tbody>\n        <tfoot>\n          <tr>\n            <td></td><td class=\"ftl\">\uD569\uACC4</td><td></td><td></td><td></td>\n            <td class=\"r\">").concat(_fmt(sale.supply), "</td>\n            <td class=\"r\">").concat(_fmt(sale.vat), "</td>\n          </tr>\n        </tfoot>\n      </table>\n\n      <div class=\"foot\">\n        <div class=\"foot-note\">\uC704 \uAE08\uC561\uC744 \uC815\uD788 \uC601\uC218(\uCCAD\uAD6C)\uD568.</div>\n        <div class=\"foot-sign\">\uC778\uC218\uC790 <span class=\"sign-line\"></span> (\uC778)</div>\n      </div>\n    </section>");
}
var STMT_CSS = "\n  *{ box-sizing:border-box; }\n  body{ font-family:Inter,\"Noto Sans KR\",Pretendard,\"Apple SD Gothic Neo\",\"Malgun Gothic\",\"\uB9D1\uC740 \uACE0\uB515\",sans-serif; color:#111111; margin:0; -webkit-print-color-adjust:exact; print-color-adjust:exact; }\n  .page{ display:flex; flex-direction:column; }\n  .pb{ page-break-after:always; }\n  .stmt{ display:flex; flex-direction:column; gap:8px; background:#fff; }\n  .sh{ display:flex; align-items:center; justify-content:space-between; }\n  .sh-l{ display:flex; align-items:center; gap:10px; }\n  .sh-title{ font-size:22px; font-weight:700; letter-spacing:-0.44px; }\n  .sh-sub{ font-size:13px; font-weight:500; color:#6B6B6B; padding-left:10px; border-left:1px solid #D4D4D4; line-height:16px; }\n  .sh-meta{ display:flex; gap:16px; font-size:12px; color:#6B6B6B; }\n  .sh-meta b{ color:#111111; font-weight:600; font-variant-numeric:tabular-nums; }\n  .party{ display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:10px; }\n  .pcard{ border:1px solid #D4D4D4; border-radius:10px; padding:8px 12px; display:flex; flex-direction:column; gap:1px; font-size:12px; line-height:16px; }\n  .pt{ font-weight:700; margin-bottom:3px; }\n  .kv{ display:flex; gap:10px; }\n  .kv .k{ width:56px; flex-shrink:0; color:#6B6B6B; }\n  .kv .v.strong{ font-weight:700; }\n  .seal{ color:#9A9A9A; font-size:11px; }\n  .amt-line{ display:flex; align-items:center; justify-content:space-between; background:#F3F3F3; border-radius:10px; padding:5px 14px; }\n  .al-k{ font-size:12px; color:#444444; } .al-k span{ color:#6B6B6B; }\n  .al-w{ font-size:13px; }\n  .amt-line b{ font-size:18px; font-weight:700; font-variant-numeric:tabular-nums; }\n  table.items{ width:100%; border-collapse:separate; border-spacing:0; border:1px solid #D4D4D4; border-radius:10px; overflow:hidden; font-size:12px; }\n  table.items th, table.items td{ height:20px; padding:0 8px; border-bottom:1px solid #E2E2E2; text-align:left; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n  table.items th{ height:22px; background:#F3F3F3; color:#444444; font-weight:600; border-bottom:1px solid #111111; }\n  table.items .c{ text-align:center; } table.items .r{ text-align:right; font-variant-numeric:tabular-nums; }\n  table.items .mu{ color:#6B6B6B; } table.items .sub{ color:#444444; }\n  table.items tbody tr:last-child td{ border-bottom:0; }\n  table.items tfoot td{ height:23px; font-weight:700; border-bottom:0; border-top:1px solid #111111; background:#FAFAFA; }\n  .foot{ display:flex; align-items:center; justify-content:space-between; font-size:12px; color:#6B6B6B; }\n  .sign-line{ display:inline-block; width:120px; border-bottom:1px solid #111111; margin:0 4px; vertical-align:-2px; }\n  .cut{ display:flex; align-items:center; gap:10px; font-size:11px; color:#6B6B6B; margin:8px 0; }\n  .cut::before, .cut::after{ content:\"\"; flex:1; border-top:1px dashed #9A9A9A; }\n";
function buildStatementHTML(sales) {
  var format = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "single";
  var pages;
  if (format === "duplex") {
    pages = sales.map(function (s, i) {
      return "\n      <div class=\"page".concat(i < sales.length - 1 ? " pb" : "", "\">\n        ").concat(statementBody(s, "공급받는자 보관용"), "\n        <div class=\"cut\">\uC808\uCDE8\uC120</div>\n        ").concat(statementBody(s, "공급자 보관용"), "\n      </div>");
    }).join("");
  } else {
    pages = sales.map(function (s, i) {
      return "<div class=\"page".concat(i < sales.length - 1 ? " pb" : "", "\">").concat(statementBody(s), "</div>");
    }).join("");
  }
  return "<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"/>\n  <title>\uAC70\uB798\uBA85\uC138\uC11C</title>\n  <style>@page{ size:A4; margin:14mm; } body{ padding:14px; } ".concat(STMT_CSS, "</style>\n  </head><body>").concat(pages, "</body></html>");
}
function printDoc(sales) {
  var format = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "single";
  if (!sales || sales.length === 0) return;
  var w = window.open("", "_blank", "width=860,height=1000");
  if (!w) {
    nmAlert("팝업이 차단되었습니다. 브라우저에서 팝업을 허용한 뒤 다시 시도해 주세요.", {
      title: "팝업 차단"
    });
    return;
  }
  w.document.write(buildStatementHTML(sales, format));
  w.document.close();
  w.focus();
  setTimeout(function () {
    w.print();
  }, 350);
}
function printStatement(sale, format) {
  printDoc([sale], format);
}
function DefaultRangeModal(_ref) {
  var open = _ref.open,
    onSave = _ref.onSave,
    onClose = _ref.onClose;
  var _useState = useState(3),
    _useState2 = _slicedToArray(_useState, 2),
    back = _useState2[0],
    setBack = _useState2[1];
  var _useState3 = useState(0),
    _useState4 = _slicedToArray(_useState3, 2),
    fwd = _useState4[0],
    setFwd = _useState4[1];
  useEffect(function () {
    if (!open) return;
    try {
      var v = JSON.parse(localStorage.getItem("nonamed.sales.defaultRange.v1"));
      if (v) {
        var _v$back, _v$fwd;
        setBack((_v$back = v.back) !== null && _v$back !== void 0 ? _v$back : 3);
        setFwd((_v$fwd = v.fwd) !== null && _v$fwd !== void 0 ? _v$fwd : 0);
      }
    } catch (e) {}
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn);
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  var num = function num(v) {
    return Math.max(0, parseInt(v, 10) || 0);
  };
  return React.createElement("div", {
    className: "modal-root"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-newitem",
    style: {
      maxWidth: 440
    }
  }, React.createElement("div", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uAE30\uBCF8 \uAC80\uC0C9 \uAE30\uAC04 \uC124\uC815")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "ni-body"
  }, React.createElement("div", {
    className: "defrange-row"
  }, React.createElement("span", null, "\uCD5C\uADFC \uC55E"), React.createElement("input", {
    type: "number",
    min: "0",
    className: "dr-num",
    value: back,
    onChange: function onChange(e) {
      return setBack(num(e.target.value));
    }
  }), React.createElement("span", null, "\uAC1C\uC6D4"), React.createElement("span", {
    className: "defrange-sep"
  }, "~ \uB4A4"), React.createElement("input", {
    type: "number",
    min: "0",
    className: "dr-num",
    value: fwd,
    onChange: function onChange(e) {
      return setFwd(num(e.target.value));
    }
  }), React.createElement("span", null, "\uAC1C\uC6D4")), React.createElement("div", {
    className: "defrange-preview"
  }, monthsAgo(TODAY, back), " ~ ", monthsAfter(TODAY, fwd))), React.createElement("footer", {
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
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      return onSave({
        back: back,
        fwd: fwd
      });
    }
  }, "\uC800\uC7A5 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))))));
}
function SendModal(_ref2) {
  var open = _ref2.open,
    count = _ref2.count,
    partners = _ref2.partners,
    onRun = _ref2.onRun,
    onClose = _ref2.onClose;
  var _useState5 = useState("each"),
    _useState6 = _slicedToArray(_useState5, 2),
    mode = _useState6[0],
    setMode = _useState6[1];
  var _useState7 = useState(""),
    _useState8 = _slicedToArray(_useState7, 2),
    partner = _useState8[0],
    setPartner = _useState8[1];
  useEffect(function () {
    if (!open) return;
    setMode("each");
    setPartner(partners[0] || "");
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn);
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  return React.createElement("div", {
    className: "modal-root"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-newitem",
    style: {
      maxWidth: 460
    }
  }, React.createElement("div", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uB9E4\uCD9C \uC804\uD45C\uB85C \uBCF4\uB0B4\uAE30"), React.createElement("div", {
    className: "modal-sub"
  }, "\uC120\uD0DD\uD55C ", count, "\uAC74\uC744 \uB9E4\uCD9C \uC804\uD45C\uB85C \uC804\uC1A1\uD569\uB2C8\uB2E4.")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "ni-body"
  }, React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBCF4\uB0B4\uAE30 \uBC29\uC2DD"), React.createElement("div", {
    className: "field-chips"
  }, React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(mode === "each" ? "is-on" : ""),
    onClick: function onClick() {
      return setMode("each");
    }
  }, "\uAC74\uBCC4\uB85C \uBCF4\uB0B4\uAE30"), React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(mode === "merge" ? "is-on" : ""),
    onClick: function onClick() {
      return setMode("merge");
    }
  }, "1\uAC1C \uC804\uD45C\uB85C \uD569\uCE58\uAE30"))), mode === "merge" ? React.createElement("div", {
    className: "fld",
    style: {
      marginTop: 14
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAC70\uB798\uCC98 \uC120\uD0DD"), React.createElement("select", {
    className: "dr-input",
    value: partner,
    onChange: function onChange(e) {
      return setPartner(e.target.value);
    },
    style: {
      width: "100%"
    }
  }, partners.map(function (p) {
    return React.createElement("option", {
      key: p,
      value: p
    }, p);
  }))) : null), React.createElement("footer", {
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
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      return onRun({
        mode: mode,
        partner: partner
      });
    }
  }, I.send, " \uBCF4\uB0B4\uAE30 \uC800\uC7A5")))));
}
function CopyModal(_ref3) {
  var open = _ref3.open,
    count = _ref3.count,
    onRun = _ref3.onRun,
    onClose = _ref3.onClose;
  var _useState9 = useState("each"),
    _useState0 = _slicedToArray(_useState9, 2),
    mode = _useState0[0],
    setMode = _useState0[1];
  var _useState1 = useState(TODAY),
    _useState10 = _slicedToArray(_useState1, 2),
    date = _useState10[0],
    setDate = _useState10[1];
  useEffect(function () {
    if (!open) return;
    setMode("each");
    setDate(TODAY);
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn);
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  return React.createElement("div", {
    className: "modal-root"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-newitem",
    style: {
      maxWidth: 460
    }
  }, React.createElement("div", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uC804\uD45C \uBCF5\uC0AC"), React.createElement("div", {
    className: "modal-sub"
  }, "\uC120\uD0DD\uD55C ", count, "\uAC74\uC744 \uBCF5\uC0AC\uD569\uB2C8\uB2E4.")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "ni-body"
  }, React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBCF5\uC0AC \uBC29\uC2DD"), React.createElement("div", {
    className: "field-chips"
  }, React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(mode === "each" ? "is-on" : ""),
    onClick: function onClick() {
      return setMode("each");
    }
  }, "\uAC74\uBCC4\uB85C \uBCF5\uC0AC"), React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(mode === "merge" ? "is-on" : ""),
    onClick: function onClick() {
      return setMode("merge");
    }
  }, "\uAC70\uB798\uCC98\uBCC4 1\uAC74\uC73C\uB85C \uD569\uCE58\uAE30"))), React.createElement("div", {
    className: "fld",
    style: {
      marginTop: 14
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBCF5\uC0AC \uC804\uD45C \uC77C\uC790"), React.createElement(NmDate, {
    className: "dr-input",
    value: date,
    onChange: function onChange(e) {
      return setDate(e.target.value);
    },
    style: {
      width: "100%"
    }
  }))), React.createElement("footer", {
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
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      return onRun({
        mode: mode,
        date: date
      });
    }
  }, I.copy, " \uBCF5\uC0AC \uC800\uC7A5")))));
}
function PrintPreviewModal(_ref4) {
  var open = _ref4.open,
    sales = _ref4.sales,
    onClose = _ref4.onClose;
  var _useState11 = useState("single"),
    _useState12 = _slicedToArray(_useState11, 2),
    format = _useState12[0],
    setFormat = _useState12[1];
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn);
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open || !sales || sales.length === 0) return null;
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 70
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal print-modal"
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uAC70\uB798\uBA85\uC138\uC11C \uC778\uC1C4"), React.createElement("div", {
    className: "modal-sub"
  }, sales.length, "\uAC74")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "print-bar"
  }, React.createElement("div", {
    className: "seg"
  }, React.createElement("button", {
    type: "button",
    className: "seg-item ".concat(format === "single" ? "is-on" : ""),
    onClick: function onClick() {
      return setFormat("single");
    }
  }, "1\uC7A5 \uC591\uC2DD"), React.createElement("button", {
    type: "button",
    className: "seg-item ".concat(format === "duplex" ? "is-on" : ""),
    onClick: function onClick() {
      return setFormat("duplex");
    }
  }, "2\uC7A5 (\uBCF4\uAD00\uC6A9)"))), React.createElement("div", {
    className: "print-preview"
  }, React.createElement("iframe", {
    title: "\uBBF8\uB9AC\uBCF4\uAE30",
    className: "print-frame",
    srcDoc: buildStatementHTML(sales.slice(0, 1), format)
  }), sales.length > 1 ? React.createElement("div", {
    className: "print-more"
  }, "\uC678 ", sales.length - 1, "\uAC74 \uB354 \u2014 \uC778\uC1C4 \uC2DC \uBAA8\uB450 \uD3EC\uD568\uB429\uB2C8\uB2E4") : null), React.createElement("footer", {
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
    onClick: function onClick() {
      printDoc(sales, format);
      onClose();
    }
  }, I.print, " \uC778\uC1C4")))));
}
function printList(rows, total) {
  if (!rows || rows.length === 0) {
    nmAlert("인쇄할 내역이 없습니다.", {
      title: "인쇄"
    });
    return;
  }
  var tr = rows.map(function (s, i) {
    return "<tr><td class=\"c\">".concat(i + 1, "</td><td>").concat(s.date, "</td><td>").concat(s.partner, "</td><td>").concat(s.lines[0].name).concat(s.lines.length > 1 ? " \uC678 ".concat(s.lines.length - 1, "\uAC74") : "", "</td><td>").concat(s.status, "</td><td class=\"r\">").concat(_fmt(s.total), "</td></tr>");
  }).join("");
  var html = "<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"/><title>\uB9E4\uCD9C \uBAA9\uB85D</title>\n  <style>@page{size:A4;margin:14mm;}body{font-family:\"Malgun Gothic\",\"\uB9D1\uC740 \uACE0\uB515\",sans-serif;color:#111111;margin:0;}\n  h1{font-size:18px;margin:0 0 4px;}.meta{font-size:12px;color:#666;margin-bottom:10px;}\n  table{width:100%;border-collapse:collapse;font-size:12px;}th,td{border:1px solid #999;padding:6px 8px;}\n  th{background:#F8F8F8;}td.c{text-align:center;}td.r{text-align:right;font-variant-numeric:tabular-nums;}\n  tfoot td{font-weight:700;background:#FAFAFA;}</style></head><body>\n  <h1>\uB9E4\uCD9C \uBAA9\uB85D</h1><div class=\"meta\">\uCD1D ".concat(rows.length, "\uAC74</div>\n  <table><thead><tr><th style=\"width:36px\">No</th><th style=\"width:90px\">\uC77C\uC790</th><th>\uAC70\uB798\uCC98</th><th>\uD488\uBAA9</th><th style=\"width:60px\">\uC0C1\uD0DC</th><th style=\"width:110px\">\uD569\uACC4\uAE08\uC561</th></tr></thead>\n  <tbody>").concat(tr, "</tbody>\n  <tfoot><tr><td colspan=\"5\" class=\"r\">\uD569\uACC4</td><td class=\"r\">").concat(_fmt(total), "\uC6D0</td></tr></tfoot></table>\n  </body></html>");
  var w = window.open("", "_blank", "width=900,height=800");
  if (!w) {
    nmAlert("팝업이 차단되었습니다. 브라우저에서 팝업을 허용한 뒤 다시 시도해 주세요.", {
      title: "팝업 차단"
    });
    return;
  }
  w.document.write(html);
  w.document.close();
  w.focus();
  setTimeout(function () {
    return w.print();
  }, 300);
}
var TODAY = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
var PERIOD_OPTIONS = ["기본", "금일", "전일", "다음일", "이번주", "다음주"];
function monthsAgo(base, m) {
  var d = new Date(base);
  d.setMonth(d.getMonth() - m);
  return d.toISOString().slice(0, 10);
}
function monthsAfter(base, m) {
  var d = new Date(base);
  d.setMonth(d.getMonth() + m);
  return d.toISOString().slice(0, 10);
}
function shiftDate(base, days) {
  var d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
function weekRange(base, offsetWeeks) {
  var d = new Date(base);
  var dow = (d.getDay() + 6) % 7;
  var mon = new Date(d);
  mon.setDate(d.getDate() - dow + offsetWeeks * 7);
  var sun = new Date(mon);
  sun.setDate(mon.getDate() + 6);
  return [mon.toISOString().slice(0, 10), sun.toISOString().slice(0, 10)];
}
function inPeriod(dateStr, period, range) {
  if (period === "기본") {
    if (range && range.from && dateStr < range.from) return false;
    if (range && range.to && dateStr > range.to) return false;
    return true;
  }
  if (period === "금일") return dateStr === TODAY;
  if (period === "전일") return dateStr === shiftDate(TODAY, -1);
  if (period === "다음일") return dateStr === shiftDate(TODAY, 1);
  if (period === "이번주") {
    var _weekRange = weekRange(TODAY, 0),
      _weekRange2 = _slicedToArray(_weekRange, 2),
      a = _weekRange2[0],
      b = _weekRange2[1];
    return dateStr >= a && dateStr <= b;
  }
  if (period === "다음주") {
    var _weekRange3 = weekRange(TODAY, 1),
      _weekRange4 = _slicedToArray(_weekRange3, 2),
      _a = _weekRange4[0],
      _b = _weekRange4[1];
    return dateStr >= _a && dateStr <= _b;
  }
  return true;
}
function periodRange(period) {
  if (period === "금일") return [TODAY, TODAY];
  if (period === "전일") return [shiftDate(TODAY, -1), shiftDate(TODAY, -1)];
  if (period === "다음일") return [shiftDate(TODAY, 1), shiftDate(TODAY, 1)];
  if (period === "이번주") return weekRange(TODAY, 0);
  if (period === "다음주") return weekRange(TODAY, 1);
  return null;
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
          var _iterator2 = _createForOfIteratorHelper(ALL_COLUMNS),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var c = _step2.value;
              if (!seen.has(c.key)) cleaned.push({
                key: c.key,
                visible: false
              });
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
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
  var _useState13 = useState(initial),
    _useState14 = _slicedToArray(_useState13, 2),
    settings = _useState14[0],
    setSettings = _useState14[1];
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
  var replace = function replace(arr) {
    if (Array.isArray(arr)) setSettings(arr.map(function (s) {
      return _objectSpread({}, s);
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
      var _ref5 = [next[to], next[idx]];
      next[idx] = _ref5[0];
      next[to] = _ref5[1];
      return next;
    });
  };
  var moveTo = function moveTo(key, targetKey) {
    return setSettings(function (prev) {
      var from = prev.findIndex(function (s) {
        return s.key === key;
      });
      var to = prev.findIndex(function (s) {
        return s.key === targetKey;
      });
      if (from < 0 || to < 0 || from === to) return prev;
      var next = _toConsumableArray(prev);
      var _next$splice = next.splice(from, 1),
        _next$splice2 = _slicedToArray(_next$splice, 1),
        m = _next$splice2[0];
      next.splice(to, 0, m);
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
    moveTo: moveTo,
    reset: reset,
    replace: replace
  };
}
function ColumnSettingsModal(_ref6) {
  var open = _ref6.open,
    settings = _ref6.settings,
    toggle = _ref6.toggle,
    move = _ref6.move,
    reset = _ref6.reset,
    onClose = _ref6.onClose;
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
      className: "col-row ".concat(isOn ? "is-on" : "")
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
function NewItemModal(_ref7) {
  var initialName = _ref7.initialName,
    onSave = _ref7.onSave,
    onClose = _ref7.onClose;
  if (window.ItemEntryModal) return React.createElement(window.ItemEntryModal, {
    initialName: initialName,
    onSaved: function onSaved(it) {
      if (!ITEM_MASTER.some(function (x) {
        return x.code === it.code;
      })) ITEM_MASTER.push(it);
      onSave(it);
    },
    onClose: onClose
  });
  return React.createElement(NewItemModalLegacy, {
    initialName: initialName,
    onSave: onSave,
    onClose: onClose
  });
}
function NewItemModalLegacy(_ref8) {
  var initialName = _ref8.initialName,
    onSave = _ref8.onSave,
    onClose = _ref8.onClose;
  var NI_UNITS = ["개", "박스", "kg", "g", "L", "병", "캔", "포"];
  var NI_STATUS = ["사용중", "사용중지"];
  var NI_PARTNERS = ["한양식자재", "송파유통", "동대문푸드", "마포정육점", "성수냉동", "종로식자재마트", "강서물산", "광진수산"];
  var autoCode = function () {
    var last = ITEM_MASTER[ITEM_MASTER.length - 1];
    var m = (last && last.code ? last.code : "S-000").match(/^(.*?)(\d+)$/);
    if (!m) return "S-001";
    return m[1] + String(Number(m[2]) + 1).padStart(m[2].length, "0");
  }();
  var _useState15 = useState({
      code: autoCode,
      name: initialName || "",
      spec: "",
      unit: "개",
      category: "",
      status: "사용중",
      cost: "",
      price: "",
      tax: "과세",
      stock: "",
      safety: "",
      partner: "",
      barcode: "",
      expiry: "",
      storage: "",
      note: ""
    }),
    _useState16 = _slicedToArray(_useState15, 2),
    f = _useState16[0],
    setFd = _useState16[1];
  var _useState17 = useState(""),
    _useState18 = _slicedToArray(_useState17, 2),
    err = _useState18[0],
    setErr = _useState18[1];
  var nameRef = useRef(null);
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", fn, true);
    setTimeout(function () {
      var _nameRef$current;
      return (_nameRef$current = nameRef.current) === null || _nameRef$current === void 0 ? void 0 : _nameRef$current.focus();
    }, 40);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [onClose]);
  var set = function set(k, v) {
    return setFd(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, v));
    });
  };
  var margin = function () {
    if (f.cost === "" || f.price === "") return {
      text: "매입·판매단가 입력 시 자동 계산",
      warn: false
    };
    var c = Number(f.cost),
      p = Number(f.price),
      m = p - c;
    var r = p ? Math.round(m / p * 1000) / 10 : 0;
    return {
      text: _fmt(m) + "원 (" + r + "%)",
      warn: m < 0
    };
  }();
  var moneyFld = function moneyFld(k) {
    return React.createElement("div", {
      className: "fld-wrap has-suffix"
    }, React.createElement("input", {
      className: "fld-input is-mono is-right",
      value: f[k] === "" ? "" : _fmt(f[k]),
      onChange: function onChange(e) {
        return set(k, e.target.value.replace(/[^\d]/g, ""));
      },
      inputMode: "numeric",
      placeholder: "0"
    }), React.createElement("span", {
      className: "fld-suffix"
    }, "\uC6D0"));
  };
  var numFld = function numFld(k) {
    return React.createElement("div", {
      className: "fld-wrap has-suffix"
    }, React.createElement("input", {
      className: "fld-input is-mono is-right",
      value: f[k],
      onChange: function onChange(e) {
        return set(k, e.target.value.replace(/[^\d]/g, ""));
      },
      inputMode: "numeric",
      placeholder: "0"
    }), React.createElement("span", {
      className: "fld-suffix"
    }, f.unit));
  };
  var submit = function submit(e) {
    e.preventDefault();
    if (!f.name.trim()) {
      setErr("품목명을 입력해 주세요.");
      return;
    }
    if (f.price === "") {
      setErr("판매단가를 입력해 주세요.");
      return;
    }
    var code = f.code.trim() || autoCode;
    var item = {
      code: code,
      name: f.name.trim(),
      spec: f.spec.trim(),
      unit: f.unit,
      price: Number(f.price),
      tax: f.tax
    };
    if (!ITEM_MASTER.some(function (x) {
      return x.code === code;
    })) ITEM_MASTER.push(item);
    try {
      var k = NM_LIST_KEY.품목;
      var list = JSON.parse(localStorage.getItem(k)) || [];
      if (!list.some(function (x) {
        return (x.code || x.id) === code;
      })) {
        list.push({
          id: code,
          code: code,
          name: item.name,
          spec: item.spec,
          unit: item.unit,
          cost: 0,
          price: item.price,
          tax: item.tax,
          stock: 0,
          safety: 0,
          status: "판매중",
          updated: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
        });
        localStorage.setItem(k, JSON.stringify(list));
        window.dispatchEvent(new CustomEvent("nonamed:list", {
          detail: {
            key: k
          }
        }));
      }
    } catch (e) {}
    onSave(item);
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 60
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal modal-newitem ni-wide",
    onSubmit: submit
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uC0C8 \uD488\uBAA9 \uB4F1\uB85D")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "ni-full"
  }, React.createElement("section", {
    className: "fset"
  }, React.createElement("h3", {
    className: "fset-h"
  }, "\uAE30\uBCF8 \uC815\uBCF4"), React.createElement("div", {
    className: "fset-grid"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD488\uBAA9\uCF54\uB4DC"), React.createElement("input", {
    className: "fld-input is-mono",
    value: f.code,
    onChange: function onChange(e) {
      return set("code", e.target.value);
    },
    placeholder: "\uC790\uB3D9 \uC0DD\uC131\uB428"
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD488\uBAA9\uBA85 ", React.createElement("span", {
    className: "req"
  }, "*")), React.createElement("input", {
    ref: nameRef,
    className: "fld-input",
    value: f.name,
    onChange: function onChange(e) {
      return set("name", e.target.value);
    }
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uADDC\uACA9 / \uC0AC\uC774\uC988"), React.createElement("input", {
    className: "fld-input",
    value: f.spec,
    onChange: function onChange(e) {
      return set("spec", e.target.value);
    }
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uB2E8\uC704"), React.createElement("select", {
    className: "fld-input",
    value: f.unit,
    onChange: function onChange(e) {
      return set("unit", e.target.value);
    }
  }, NI_UNITS.map(function (u) {
    return React.createElement("option", {
      key: u,
      value: u
    }, u);
  }))), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uB300\uBD84\uB958 \xB7 \uC18C\uBD84\uB958"), React.createElement("input", {
    className: "fld-input",
    value: f.category,
    onChange: function onChange(e) {
      return set("category", e.target.value);
    }
  })), React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD310\uB9E4\uC0C1\uD0DC"), React.createElement("div", {
    className: "seg seg-sm"
  }, NI_STATUS.map(function (o) {
    return React.createElement("button", {
      key: o,
      type: "button",
      className: "seg-item ".concat(f.status === o ? "is-on" : ""),
      onClick: function onClick() {
        return set("status", o);
      }
    }, o);
  }))))), React.createElement("section", {
    className: "fset"
  }, React.createElement("h3", {
    className: "fset-h"
  }, "\uAC00\uACA9 / \uC138\uAE08"), React.createElement("div", {
    className: "fset-grid"
  }, React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uB9E4\uC785\uB2E8\uAC00"), moneyFld("cost")), React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD310\uB9E4\uB2E8\uAC00 ", React.createElement("span", {
    className: "req"
  }, "*")), moneyFld("price")), React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC138 \uAD6C\uBD84"), React.createElement("div", {
    className: "seg seg-sm"
  }, ["과세", "면세"].map(function (o) {
    return React.createElement("button", {
      key: o,
      type: "button",
      className: "seg-item ".concat(f.tax === o ? "is-on" : ""),
      onClick: function onClick() {
        return set("tax", o);
      }
    }, o);
  }))), React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uB9C8\uC9C4"), React.createElement("div", {
    className: "margin-display ".concat(margin.warn ? "is-warn" : "")
  }, margin.text)))), React.createElement("section", {
    className: "fset"
  }, React.createElement("h3", {
    className: "fset-h"
  }, "\uC7AC\uACE0"), React.createElement("div", {
    className: "fset-grid"
  }, React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC7AC\uACE0 \uC218\uB7C9"), numFld("stock")), React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC548\uC804 \uC7AC\uACE0"), numFld("safety")))), React.createElement("section", {
    className: "fset"
  }, React.createElement("h3", {
    className: "fset-h"
  }, "\uAC70\uB798\uCC98 / \uC2DD\uBCC4"), React.createElement("div", {
    className: "fset-grid"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC8FC\uAC70\uB798\uCC98"), React.createElement("select", {
    className: "fld-input",
    value: f.partner,
    onChange: function onChange(e) {
      return set("partner", e.target.value);
    }
  }, React.createElement("option", {
    value: ""
  }, "\uAC70\uB798\uCC98 \uC120\uD0DD"), NI_PARTNERS.map(function (p) {
    return React.createElement("option", {
      key: p,
      value: p
    }, p);
  }))), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBC14\uCF54\uB4DC"), React.createElement("input", {
    className: "fld-input is-mono",
    value: f.barcode,
    onChange: function onChange(e) {
      return set("barcode", e.target.value.replace(/[^\d]/g, ""));
    },
    inputMode: "numeric"
  })))), React.createElement("section", {
    className: "fset fset-wide"
  }, React.createElement("h3", {
    className: "fset-h"
  }, "\uC720\uD1B5\uAE30\uD55C / \uBCF4\uAD00"), React.createElement("div", {
    className: "fset-grid"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC720\uD1B5\uAE30\uD55C"), React.createElement("input", {
    className: "fld-input",
    value: f.expiry,
    onChange: function onChange(e) {
      return set("expiry", e.target.value);
    }
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBCF4\uAD00 \uBC29\uBC95"), React.createElement("input", {
    className: "fld-input",
    value: f.storage,
    onChange: function onChange(e) {
      return set("storage", e.target.value);
    }
  })))), React.createElement("section", {
    className: "fset fset-wide"
  }, React.createElement("h3", {
    className: "fset-h"
  }, "\uBE44\uACE0 / \uBA54\uBAA8"), React.createElement("textarea", {
    className: "fld-area",
    value: f.note,
    onChange: function onChange(e) {
      return set("note", e.target.value);
    },
    rows: 3
  })), err ? React.createElement("div", {
    className: "fset-err fset-wide"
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
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "submit",
    className: "btn-primary"
  }, "\uC800\uC7A5 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))))));
}
function MappingModal(_ref9) {
  var open = _ref9.open,
    mappings = _ref9.mappings,
    onRemove = _ref9.onRemove,
    onClose = _ref9.onClose,
    senderKey = _ref9.senderKey;
  var _useState19 = useState("품목"),
    _useState20 = _slicedToArray(_useState19, 2),
    tab = _useState20[0],
    setTab = _useState20[1];
  var _useState21 = useState([]),
    _useState22 = _slicedToArray(_useState21, 2),
    senders = _useState22[0],
    setSenders = _useState22[1];
  useEffect(function () {
    if (!open) return;
    setTab("품목");
    if (senderKey) {
      try {
        setSenders(JSON.parse(localStorage.getItem(senderKey)) || []);
      } catch (e) {
        setSenders([]);
      }
    }
  }, [open]);
  var delSender = function delSender(i) {
    var n = senders.filter(function (_, j) {
      return j !== i;
    });
    setSenders(n);
    try {
      localStorage.setItem(senderKey, JSON.stringify(n));
    } catch (e) {}
  };
  var fmtPh = function fmtPh(d) {
    return d && d.length === 11 ? d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7) : d || "";
  };
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn);
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  var _useState23 = useState(""),
    _useState24 = _slicedToArray(_useState23, 2),
    q = _useState24[0],
    setQ = _useState24[1];
  useEffect(function () {
    if (open) setQ("");
  }, [open]);
  if (!open) return null;
  var filtered = mappings.filter(function (m) {
    return !q.trim() || [m.partner, m.rawName, m.itemName, m.code].some(function (s) {
      return (s || "").toLowerCase().includes(q.trim().toLowerCase());
    });
  });
  var groups = {};
  filtered.forEach(function (m) {
    var g = m.partner || "공통 (전체 거래처)";
    (groups[g] = groups[g] || []).push(m);
  });
  var groupNames = Object.keys(groups);
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-map"
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, tab === "품목" ? "거래처별 자주 쓰는 품목" : "보낸 사람 → 거래처"), React.createElement("div", {
    className: "modal-sub"
  }, "\uCD1D ", tab === "품목" ? mappings.length : senders.length, "\uAC74")), senderKey ? React.createElement("div", {
    className: "seg seg-sm",
    style: {
      marginLeft: "auto",
      marginRight: 8
    }
  }, ["품목", "보낸 사람"].map(function (k) {
    return React.createElement("button", {
      key: k,
      type: "button",
      className: "seg-item" + (tab === k ? " is-on" : ""),
      onClick: function onClick() {
        setTab(k);
        setQ("");
      }
    }, k);
  })) : null, React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "map-search"
  }, React.createElement("span", {
    className: "ls-icon"
  }, I.search), React.createElement("input", {
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    placeholder: tab === "품목" ? "거래처, 입력어, 품목 검색" : "보낸 사람, 번호, 거래처 검색"
  })), tab === "보낸 사람" ? React.createElement("div", {
    className: "map-body"
  }, React.createElement("div", {
    className: "table-card nm-maplist",
    style: {
      "--cols-template": "minmax(120px,1.2fr) minmax(120px,1fr) 18px minmax(160px,1.5fr) 30px"
    }
  }, React.createElement("div", {
    className: "t-scroll"
  }, React.createElement("div", {
    className: "t-row t-head"
  }, React.createElement("div", {
    className: "tc"
  }, "\uBCF4\uB0B8 \uC0AC\uB78C"), React.createElement("div", {
    className: "tc"
  }, "\uBC88\uD638"), React.createElement("div", {
    className: "tc nm-map-eq"
  }), React.createElement("div", {
    className: "tc"
  }, "\uAC70\uB798\uCC98"), React.createElement("div", {
    className: "tc"
  })), function () {
    var t = q.trim().toLowerCase();
    var rows = senders.map(function (x, i) {
      return _objectSpread(_objectSpread({}, x), {}, {
        i: i
      });
    }).filter(function (x) {
      return !t || [x.name, x.phone, x.partner, x.code].some(function (v) {
        return String(v || "").toLowerCase().includes(t);
      });
    });
    return rows.length === 0 ? React.createElement("div", {
      className: "t-row nm-map-empty"
    }, React.createElement("div", {
      className: "tc"
    }, senders.length === 0 ? "아직 기억한 보낸 사람이 없습니다" : "검색 결과가 없습니다")) : rows.map(function (x) {
      return React.createElement("div", {
        key: x.i,
        className: "t-row"
      }, React.createElement("div", {
        className: "tc"
      }, React.createElement("span", {
        className: "ln-text"
      }, x.name || "—")), React.createElement("div", {
        className: "tc"
      }, React.createElement("span", {
        className: "tc-val"
      }, fmtPh(x.phone))), React.createElement("div", {
        className: "tc nm-map-eq"
      }, "="), React.createElement("div", {
        className: "tc"
      }, React.createElement("span", {
        className: "ln-text"
      }, React.createElement("span", {
        className: "nm-map-code"
      }, x.code), typeof nmPName === "function" ? nmPName(x.code, x.partner) : x.partner)), React.createElement("div", {
        className: "tc"
      }, React.createElement("button", {
        type: "button",
        className: "map-del",
        title: "\uC0AD\uC81C",
        onClick: function onClick() {
          return delSender(x.i);
        }
      }, I.close)));
    });
  }()))) : React.createElement("div", {
    className: "map-body"
  }, React.createElement("div", {
    className: "table-card nm-maplist",
    style: {
      "--cols-template": "minmax(110px,1fr) minmax(120px,1.2fr) 90px 64px 18px minmax(160px,1.5fr) 30px"
    }
  }, React.createElement("div", {
    className: "t-scroll"
  }, React.createElement("div", {
    className: "t-row t-head"
  }, React.createElement("div", {
    className: "tc"
  }, "\uAC70\uB798\uCC98"), React.createElement("div", {
    className: "tc"
  }, "\uD488\uBAA9\uBA85"), React.createElement("div", {
    className: "tc"
  }, "\uADDC\uACA9"), React.createElement("div", {
    className: "tc"
  }, "\uB2E8\uC704"), React.createElement("div", {
    className: "tc nm-map-eq"
  }), React.createElement("div", {
    className: "tc"
  }, "\uC5F0\uACB0 \uD488\uBAA9"), React.createElement("div", {
    className: "tc"
  })), filtered.length === 0 ? React.createElement("div", {
    className: "t-row nm-map-empty"
  }, React.createElement("div", {
    className: "tc"
  }, mappings.length === 0 ? "아직 연결된 품목이 없습니다" : "검색 결과가 없습니다")) : filtered.slice().sort(function (a, b) {
    return String(a.partner || "").localeCompare(String(b.partner || ""), "ko") || String(a.rawName || "").localeCompare(String(b.rawName || ""), "ko");
  }).map(function (m) {
    return React.createElement("div", {
      key: m.key,
      className: "t-row"
    }, React.createElement("div", {
      className: "tc"
    }, React.createElement("span", {
      className: "ln-text"
    }, m.partner || "공통")), React.createElement("div", {
      className: "tc"
    }, React.createElement("span", {
      className: "ln-text"
    }, m.rawName)), React.createElement("div", {
      className: "tc"
    }, React.createElement("span", {
      className: "tc-val"
    }, m.rawSpec || m.spec || "")), React.createElement("div", {
      className: "tc"
    }, React.createElement("span", {
      className: "tc-val"
    }, m.rawUnit || m.unit || "")), React.createElement("div", {
      className: "tc nm-map-eq"
    }, "="), React.createElement("div", {
      className: "tc"
    }, React.createElement("span", {
      className: "ln-text"
    }, m.code ? React.createElement("span", {
      className: "nm-map-code"
    }, m.code) : null, m.itemName)), React.createElement("div", {
      className: "tc"
    }, React.createElement("button", {
      type: "button",
      className: "map-del",
      title: "\uC5F0\uACB0 \uC0AD\uC81C",
      onClick: function onClick() {
        return onRemove(m.key);
      }
    }, I.close)));
  })))), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: onClose
  }, "\uB2EB\uAE30")))));
}
function SaleDetailModal(_ref0) {
  var open = _ref0.open,
    sale = _ref0.sale,
    onClose = _ref0.onClose,
    onChangeStatus = _ref0.onChangeStatus,
    onPrint = _ref0.onPrint;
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
  if (!open || !sale) return null;
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-detail"
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uB9E4\uCD9C \uC804\uD45C \uC0C1\uC138"), React.createElement("div", {
    className: "modal-sub keep"
  }, sale.id, " \xB7 ", sale.date)), React.createElement("div", {
    className: "modal-head-actions"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return printStatement(sale);
    }
  }, I.print, " \uAC70\uB798\uBA85\uC138\uC11C \uC778\uC1C4"), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close))), React.createElement("div", {
    className: "detail-body"
  }, React.createElement("div", {
    className: "detail-meta"
  }, React.createElement("div", {
    className: "dm-item"
  }, React.createElement("span", {
    className: "dm-k"
  }, "\uAC70\uB798\uCC98"), React.createElement("span", {
    className: "dm-v dm-strong"
  }, sale.partner)), React.createElement("div", {
    className: "dm-item"
  }, React.createElement("span", {
    className: "dm-k"
  }, "\uB2F4\uB2F9\uC790"), React.createElement("span", {
    className: "dm-v"
  }, sale.mgr)), React.createElement("div", {
    className: "dm-item"
  }, React.createElement("span", {
    className: "dm-k"
  }, "\uC0C1\uD0DC"), React.createElement("div", {
    className: "dm-status"
  }, STATUS_OPTIONS.map(function (o) {
    return React.createElement("button", {
      key: o,
      type: "button",
      className: "status-pick s-".concat(o, " ").concat(sale.status === o ? "is-on" : ""),
      onClick: function onClick() {
        return onChangeStatus && onChangeStatus(sale.id, o);
      }
    }, o);
  }), React.createElement("button", {
    type: "button",
    className: "status-pick status-custom",
    onClick: _asyncToGenerator(_regenerator().m(function _callee() {
      var v;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return nmPrompt({
              title: "상태 직접 입력",
              message: "이 전표의 상태를 입력하세요.",
              value: sale.status || "",
              confirmLabel: "변경"
            });
          case 1:
            v = _context.v;
            if (v && v.trim()) onChangeStatus && onChangeStatus(sale.id, v.trim());
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }))
  }, "+ \uC9C1\uC811\uC785\uB825")))), React.createElement("div", {
    className: "detail-lines"
  }, React.createElement("div", {
    className: "dl-row dl-head"
  }, React.createElement("div", {
    className: "dl-name"
  }, "\uD488\uBAA9"), React.createElement("div", {
    className: "dl-spec"
  }, "\uADDC\uACA9"), React.createElement("div", {
    className: "dl-qty"
  }, "\uC218\uB7C9"), React.createElement("div", {
    className: "dl-price"
  }, "\uB2E8\uAC00"), React.createElement("div", {
    className: "dl-tax"
  }, "\uBD80\uAC00\uC138"), React.createElement("div", {
    className: "dl-amt"
  }, "\uAE08\uC561")), sale.lines.map(function (l, i) {
    return React.createElement("div", {
      key: i,
      className: "dl-row"
    }, React.createElement("div", {
      className: "dl-name"
    }, l.name), React.createElement("div", {
      className: "dl-spec"
    }, l.spec), React.createElement("div", {
      className: "dl-qty"
    }, _fmt(l.qty)), React.createElement("div", {
      className: "dl-price"
    }, _fmt(l.price)), React.createElement("div", {
      className: "dl-tax"
    }, _fmt(nmLineVat(l))), React.createElement("div", {
      className: "dl-amt"
    }, _fmt(l.qty * l.price)));
  })), React.createElement("div", {
    className: "detail-total"
  }, React.createElement("div", {
    className: "dt-row"
  }, React.createElement("span", {
    className: "dt-k"
  }, "\uACF5\uAE09\uAC00\uC561"), React.createElement("span", {
    className: "dt-v"
  }, _fmt(sale.supply), "\uC6D0")), React.createElement("div", {
    className: "dt-row"
  }, React.createElement("span", {
    className: "dt-k"
  }, "\uBD80\uAC00\uC138"), React.createElement("span", {
    className: "dt-v"
  }, _fmt(sale.vat), "\uC6D0")), React.createElement("div", {
    className: "dt-row dt-grand"
  }, React.createElement("span", {
    className: "dt-k"
  }, "\uD569\uACC4 \uAE08\uC561"), React.createElement("span", {
    className: "dt-v"
  }, _fmt(sale.total), "\uC6D0")))), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }, React.createElement("span", {
    className: "ff-k"
  }, "\uBA85\uC138\uC11C \uC591\uC2DD")), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      return onPrint && onPrint(sale);
    }
  }, I.print, " \uAC70\uB798\uBA85\uC138\uC11C \uC778\uC1C4"), React.createElement("button", {
    type: "button",
    className: "btn-primary"
  }, "\uC138\uAE08\uACC4\uC0B0\uC11C \uBC1C\uD589")))));
}
function TopBar() {
  return React.createElement(CommonTopBar, {
    crumb: "\uB9E4\uCD9C"
  });
}
function KpiCards(_ref10) {
  var rows = _ref10.rows,
    allSales = _ref10.allSales;
  var todayRows = allSales.filter(function (s) {
    return s.date === TODAY && s.status === "완료";
  });
  var todayTotal = todayRows.reduce(function (s, r) {
    return s + r.total;
  }, 0);
  var doneRows = rows.filter(function (r) {
    return r.status === "완료";
  });
  var doneTotal = doneRows.reduce(function (s, r) {
    return s + r.total;
  }, 0);
  var orderRows = rows.filter(function (r) {
    return r.status === "주문";
  });
  var orderTotal = orderRows.reduce(function (s, r) {
    return s + r.total;
  }, 0);
  var kpis = [{
    k: "오늘 확정 매출",
    v: _fmt(todayTotal),
    unit: "원",
    sub: "\uC644\uB8CC ".concat(todayRows.length, "\uAC74"),
    trend: "up"
  }, {
    k: "거래 건수",
    v: _fmt(rows.length),
    unit: "건",
    sub: "선택 기간 전체",
    trend: "flat"
  }, {
    k: "확정 매출(완료)",
    v: _fmt(doneTotal),
    unit: "원",
    sub: "\uC644\uB8CC ".concat(doneRows.length, "\uAC74"),
    trend: "up"
  }, {
    k: "주문 대기",
    v: _fmt(orderTotal),
    unit: "원",
    sub: "\uC8FC\uBB38 ".concat(orderRows.length, "\uAC74 \xB7 \uBBF8\uD655\uC815"),
    trend: "warn"
  }];
  return React.createElement("div", {
    className: "kpis"
  }, kpis.map(function (k) {
    return React.createElement("div", {
      key: k.k,
      className: "kpi t-".concat(k.trend)
    }, React.createElement("div", {
      className: "kpi-k"
    }, k.k), React.createElement("div", {
      className: "kpi-v"
    }, React.createElement("span", {
      className: "kpi-n"
    }, k.v), React.createElement("span", {
      className: "kpi-u"
    }, k.unit)), React.createElement("div", {
      className: "kpi-d"
    }, React.createElement("span", {
      className: "kpi-dot"
    }), k.sub));
  }));
}
function evalListFormula(expr, s) {
  try {
    var qty = (s.lines || []).reduce(function (a, l) {
      return a + (Number(l.qty) || 0);
    }, 0);
    var str = String(expr || "").replace(/공급가액/g, "(" + (s.supply || 0) + ")").replace(/부가세/g, "(" + (s.vat || 0) + ")").replace(/합계/g, "(" + (s.total || 0) + ")").replace(/금액/g, "(" + (s.total || 0) + ")").replace(/수량/g, "(" + qty + ")").replace(/건수/g, "(" + (s.lines ? s.lines.length : 0) + ")");
    if (!/^[0-9+\-*/().\s]+$/.test(str)) return null;
    var out = Function('"use strict";return (' + str + ')')();
    return typeof out === "number" && isFinite(out) ? Math.round(out) : null;
  } catch (e) {
    return null;
  }
}
function calcListCustom(col, s) {
  if (!col) return "";
  if (col.type === "formula") {
    var v = evalListFormula(col.formula, s);
    return v == null ? "" : _fmt(v);
  }
  if (col.type === "source") {
    if (col.srcCat === "거래처") {
      var p = PARTNER_MASTER.find(function (x) {
        return x.name === s.partner;
      });
      if (!p) return "";
      var map = {
        "거래처명": p.name,
        "대표자": p.ceo,
        "사업자번호": p.code,
        "전화번호": p.phone,
        "주소": p.region
      };
      return map[col.source] || "";
    }
    if (col.srcCat === "품목") {
      var l = s.lines && s.lines[0] || {};
      var _map = {
        "품목명": l.name || "",
        "규격": l.spec || "",
        "매입가": l.price != null ? _fmt(l.price) : "",
        "품목코드": "",
        "단위": "",
        "판매가": "",
        "재고": ""
      };
      return _map[col.source] || "";
    }
    return "";
  }
  return "";
}
function calcUnifiedCustom(col, vars, ctx) {
  if (!col) return "";
  if (col.type === "text") return col.text || "";
  if (col.type === "formula") {
    try {
      var str = String(col.formula || "");
      Object.keys(vars || {}).sort(function (a, b) {
        return b.length - a.length;
      }).forEach(function (k) {
        str = str.split(k).join("(" + (Number(vars[k]) || 0) + ")");
      });
      if (!/^[0-9+\-*/().\s]+$/.test(str)) return "";
      var out = Function('"use strict";return (' + str + ')')();
      return typeof out === "number" && isFinite(out) ? _fmt(Math.round(out)) : "";
    } catch (e) {
      return "";
    }
  }
  if (col.type === "source") {
    var c2 = ctx || {};
    if (col.srcCat === "거래처") {
      var p = c2.partnerCode && PARTNER_MASTER.find(function (x) {
        return String(x.code) === String(c2.partnerCode);
      }) || PARTNER_MASTER.find(function (x) {
        return x.name === (c2.partner || "");
      });
      if (!p) return "";
      var map = {
        "거래처명": p.name,
        "대표자": p.ceo,
        "사업자번호": p.code,
        "전화번호": p.phone,
        "주소": p.region
      };
      return map[col.source] || "";
    }
    if (col.srcCat === "품목" || col.srcCat === "재고") {
      var it = ITEM_MASTER.find(function (x) {
        return c2.itemCode && x.code === c2.itemCode || c2.itemName && x.name === c2.itemName;
      }) || {};
      var _map2 = {
        "품목명": c2.itemName || it.name || "",
        "규격": c2.itemSpec || it.spec || "",
        "품목코드": it.code || "",
        "단위": it.unit || "",
        "매입가": it.price != null ? _fmt(it.price) : "",
        "판매가": it.sell != null ? _fmt(it.sell) : it.price != null ? _fmt(it.price) : "",
        "재고": it.stock != null ? _fmt(it.stock) : "",
        "현재고": it.stock != null ? _fmt(it.stock) : ""
      };
      return _map2[col.source] || "";
    }
    return "";
  }
  return "";
}
function PeriodView(_ref11) {
  var rows = _ref11.rows,
    _ref11$allColumns = _ref11.allColumns,
    allColumns = _ref11$allColumns === void 0 ? [] : _ref11$allColumns,
    visibleColumns = _ref11.visibleColumns,
    onOpen = _ref11.onOpen,
    onChangeStatus = _ref11.onChangeStatus,
    checked = _ref11.checked,
    toggle = _ref11.toggle,
    toggleAll = _ref11.toggleAll,
    allChecked = _ref11.allChecked,
    onMoveColumn = _ref11.onMoveColumn,
    onPrint = _ref11.onPrint,
    cfg = _ref11.cfg,
    onHideCol = _ref11.onHideCol,
    onShowCol = _ref11.onShowCol,
    onRename = _ref11.onRename,
    onRemoveCol = _ref11.onRemoveCol,
    onOpenAddCol = _ref11.onOpenAddCol,
    onOpenEditCol = _ref11.onOpenEditCol,
    onResetCols = _ref11.onResetCols,
    calcCustom = _ref11.calcCustom,
    _ref11$widths = _ref11.widths,
    widths = _ref11$widths === void 0 ? {} : _ref11$widths,
    setWidths = _ref11.setWidths;
  var hdrFL = useMemo(function () {
    try {
      return JSON.parse(localStorage.getItem("nonamed.sales.hdrFields.v1")) || [];
    } catch (e) {
      return [];
    }
  }, [rows]);
  var grandTotal = rows.reduce(function (s, r) {
    return s + r.total;
  }, 0);
  var dragSel = useRef(null);
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    colPop = _useState26[0],
    setColPop = _useState26[1];
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    colPopX = _useState28[0],
    setColPopX = _useState28[1];
  var _useState29 = useState(null),
    _useState30 = _slicedToArray(_useState29, 2),
    colPopY = _useState30[0],
    setColPopY = _useState30[1];
  useEffect(function () {
    if (!cfg) setColPop(null);
  }, [cfg]);
  useEffect(function () {
    var up = function up() {
      dragSel.current = null;
    };
    window.addEventListener("mouseup", up);
    return function () {
      return window.removeEventListener("mouseup", up);
    };
  }, []);
  var colW = function colW(c) {
    return widths[c.key] ? widths[c.key] + "px" : c.width || "110px";
  };
  var parseMinPx = function parseMinPx(c) {
    if (widths[c.key]) return widths[c.key];
    var w = c.width || "110px";
    var m = /(\d+(?:\.\d+)?)px/.exec(w);
    return m ? parseFloat(m[1]) : 110;
  };
  var displayCols = visibleColumns;
  var hiddenList = allColumns.filter(function (c) {
    return c.hidden && !c.locked;
  });
  var openColPop = function openColPop(e, key) {
    if (colPop === key) {
      setColPop(null);
      return;
    }
    var cell = e.currentTarget;
    var card = cell.closest(".table-card");
    var cr = card ? card.getBoundingClientRect() : {
      left: 0,
      top: 0
    };
    var b = cell.getBoundingClientRect();
    setColPopX(b.left - cr.left + b.width / 2);
    setColPopY(b.bottom - cr.top + 4);
    setColPop(key);
  };
  var tmpl = "44px 48px " + displayCols.map(colW).join(" ") + " 28px";
  var rowMinPx = function () {
    var tracks = displayCols.length + 3;
    var gaps = Math.max(0, tracks - 1) * 12;
    var sum = displayCols.reduce(function (a, c) {
      return a + parseMinPx(c);
    }, 0);
    return 44 + 48 + 28 + sum + gaps;
  }();
  var dragKey = useRef(null);
  var resz = useRef(null);
  useEffect(function () {
    var move = function move(e) {
      if (!resz.current) return;
      var _resz$current = resz.current,
        key = _resz$current.key,
        startX = _resz$current.startX,
        startW = _resz$current.startW;
      var w = Math.max(48, startW + (e.clientX - startX));
      setWidths(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, w));
      });
    };
    var up = function up() {
      resz.current = null;
      document.body.style.cursor = "";
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, []);
  var startResize = function startResize(e, c) {
    e.preventDefault();
    e.stopPropagation();
    var cell = e.currentTarget.parentElement;
    resz.current = {
      key: c.key,
      startX: e.clientX,
      startW: cell.getBoundingClientRect().width
    };
    document.body.style.cursor = "col-resize";
  };
  var pg = useNmPage(rows, rows.length);
  return React.createElement(React.Fragment, null, React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: pg.setPage,
    pos: "is-top"
  }), React.createElement("div", {
    className: "table-card",
    style: {
      "--cols-template": tmpl,
      "--row-min": rowMinPx + "px",
      position: "relative"
    }
  }, cfg ? React.createElement("div", {
    className: "cfg-hint"
  }, React.createElement("button", {
    type: "button",
    className: "cfg-reset",
    onClick: onResetCols
  }, I.reset, " \uAE30\uBCF8\uAC12")) : null, cfg && colPop ? function () {
    var popCol = allColumns.find(function (c) {
      return c.key === colPop;
    }) || {};
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "colpop-scrim",
      onClick: function onClick() {
        return setColPop(null);
      }
    }), React.createElement("div", {
      className: "colpop",
      style: {
        left: colPopX,
        top: colPopY,
        transform: "translateX(-50%)"
      }
    }, React.createElement("div", {
      className: "colpop-head"
    }, React.createElement("span", {
      className: "colpop-sw"
    }), popCol.label, popCol.isCustom ? React.createElement("button", {
      type: "button",
      className: "colpop-set",
      onClick: function onClick() {
        onOpenEditCol && onOpenEditCol(popCol.def);
        setColPop(null);
      }
    }, "\uC124\uC815 \uBCC0\uACBD") : null), React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        onOpenAddCol && onOpenAddCol();
        setColPop(null);
      }
    }, "\uC0C8 \uC5F4 \uCD94\uAC00"), React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        if (onOpenEditCol) onOpenEditCol(popCol.isCustom ? popCol.def || popCol : {
          key: colPop,
          label: popCol.label,
          _base: true
        });
        setColPop(null);
      }
    }, "\uC124\uC815"), !popCol.locked ? React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        if (popCol.hidden) {
          onShowCol && onShowCol(colPop);
        } else {
          onHideCol && onHideCol(colPop);
        }
        setColPop(null);
      }
    }, popCol.hidden ? "표시하기" : "숨기기") : null, popCol.isCustom ? React.createElement("button", {
      type: "button",
      className: "colpop-item colpop-danger",
      onClick: function onClick() {
        onRemoveCol && onRemoveCol(colPop);
        setColPop(null);
      }
    }, "\uC5F4 \uC0AD\uC81C") : null));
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
  }, allChecked ? I.check : null)), React.createElement("div", {
    className: "tc ck-mono",
    style: {
      textAlign: "center"
    }
  }, "No"), displayCols.map(function (c) {
    return React.createElement("div", {
      key: c.key,
      className: "tc tc-".concat(c.key, " ck-").concat(c.kind, " th-drag ").concat(cfg ? "is-cfg" : "", " ").concat(cfg && c.hidden ? "is-colhidden" : ""),
      draggable: cfg && !!onMoveColumn,
      onClick: cfg ? function (e) {
        return openColPop(e, c.key);
      } : undefined,
      onDragStart: function onDragStart() {
        dragKey.current = c.key;
      },
      onDragOver: function onDragOver(e) {
        if (cfg) e.preventDefault();
      },
      onDrop: function onDrop(e) {
        if (!cfg) return;
        e.preventDefault();
        if (dragKey.current && onMoveColumn) onMoveColumn(dragKey.current, c.key);
        dragKey.current = null;
      },
      title: cfg ? "눌러서 추가·이름수정·숨김 · 드래그로 위치 변경 · 우측 경계 드래그로 너비 조절" : ""
    }, c.label, cfg ? React.createElement("span", {
      className: "th-resize",
      onMouseDown: function onMouseDown(e) {
        return startResize(e, c);
      },
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      draggable: false
    }) : null);
  }), React.createElement("div", {
    className: "tc tc-go"
  })), rows.length === 0 ? React.createElement("div", {
    className: "t-empty"
  }, "\uD574\uB2F9 \uC870\uAC74\uC5D0 \uB9E4\uCD9C \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null, pg.paged.map(function (s, ri0) {
    var ri = pg.offset + ri0;
    var on = checked.has(s.id);
    return React.createElement("div", {
      key: s.id,
      role: "button",
      tabIndex: 0,
      className: "t-row ".concat(on ? "is-checked" : "", " ").concat(isRecent(s) ? "row-new" : ""),
      onClick: function onClick() {
        return onOpen(s);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          onOpen(s);
        }
      }
    }, React.createElement("div", {
      className: "tc-check",
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      onMouseDown: function onMouseDown(e) {
        e.preventDefault();
        dragSel.current = {
          val: !on
        };
        if (checked.has(s.id) !== !on) toggle(s.id);
      },
      onMouseEnter: function onMouseEnter() {
        if (dragSel.current && checked.has(s.id) !== dragSel.current.val) toggle(s.id);
      }
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(on ? "is-on" : "", " ").concat(isRecent(s) ? "cbx-new" : ""),
      "aria-label": "\uC120\uD0DD",
      onClick: function onClick(e) {
        if (e.detail === 0) toggle(s.id);
      }
    }, on ? I.check : null)), React.createElement("div", {
      className: "tc ck-mono",
      style: {
        textAlign: "center",
        color: "var(--ink-3)"
      }
    }, isRecent(s) ? React.createElement("span", {
      className: "new-flag",
      title: "\uC624\uB298 \uC791\uC131\xB7\uC218\uC815\uD55C \uC804\uD45C"
    }, "\uCD5C\uADFC\uC791\uC131") : ri + 1), displayCols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: "tc tc-".concat(c.key, " ck-").concat(c.kind, " ").concat(cfg && c.hidden ? "is-colhidden" : "")
      }, c.isCustom ? React.createElement("span", {
        className: "tc-val"
      }, calcCustom ? calcCustom(c.def, s) : "") : c.key === "summary" ? React.createElement("span", {
        className: "summary-cell"
      }, React.createElement("span", {
        className: "sc-lead"
      }, s.lines[0].name), s.lines.length > 1 ? React.createElement("span", {
        className: "sc-more"
      }, "\uC678 ", s.lines.length - 1, "\uAC74") : null) : c.key === "partner" ? React.createElement("span", {
        className: "ln-text"
      }, s.partner) : c.key === "srcText" ? s.srcText ? React.createElement("span", {
        className: "ln-text nm-src-cell",
        title: s.srcText
      }, s.src ? React.createElement("em", null, s.src) : null, nmSrcBody(s.srcText)) : React.createElement("span", {
        className: "tc-dim"
      }, "\u2014") : c.key === "status" && s.chk ? function () {
        var ms = nmVoucherMissing(s, hdrFL);
        return ms.length ? React.createElement("span", {
          className: "nm-miss-tag",
          title: (s.src ? s.src + "로 들어온 주문\n" : "") + ms.map(function (m) {
            return m.label;
          }).join("\n")
        }, "\uB204\uB77D ", ms.length) : React.createElement("span", {
          className: "nm-chk-tag",
          title: s.src ? s.src + "로 들어온 주문" : undefined
        }, "\uD655\uC778\uD544\uC694");
      }() : c.key === "status" ? React.createElement(React.Fragment, null, React.createElement("select", {
        className: "status-sel s-".concat(s.status),
        value: s.status,
        onClick: function onClick(e) {
          return e.stopPropagation();
        },
        onChange: function onChange(e) {
          e.stopPropagation();
          onChangeStatus && onChangeStatus(s.id, e.target.value);
        },
        title: "\uC0C1\uD0DC \uBCC0\uACBD"
      }, STATUS_OPTIONS.map(function (o) {
        return React.createElement("option", {
          key: o,
          value: o
        }, o);
      }))) : c.kind === "price" ? React.createElement("span", {
        className: "tc-val"
      }, _fmt(s[c.key])) : c.kind === "total" ? React.createElement("span", {
        className: "tc-val total-val"
      }, _fmt(s.total)) : c.kind === "print" ? React.createElement("button", {
        type: "button",
        className: "row-print",
        onClick: function onClick(e) {
          e.stopPropagation();
          onPrint && onPrint(s);
        },
        title: "\uAC70\uB798\uBA85\uC138\uC11C \uC778\uC1C4"
      }, I.print) : React.createElement("span", {
        className: "tc-val"
      }, s[c.key]));
    }), React.createElement("div", {
      className: "tc tc-go"
    }, React.createElement("span", {
      className: "go-chev"
    }, I.chevron)));
  }), rows.length > 0 ? React.createElement("div", {
    className: "t-row t-foot",
    style: {
      gridTemplateColumns: tmpl
    }
  }, React.createElement("div", {
    className: "tc"
  }), React.createElement("div", {
    className: "tc"
  }), displayCols.map(function (c, i) {
    return React.createElement("div", {
      key: c.key,
      className: "tc ck-".concat(c.kind, " ").concat(cfg && c.hidden ? "is-colhidden" : "")
    }, i === 0 ? React.createElement("span", {
      className: "foot-label"
    }, "\uD569\uACC4 (", rows.length, "\uAC74)") : c.key === "supply" ? React.createElement("span", {
      className: "tc-val"
    }, _fmt(rows.reduce(function (a, r) {
      return a + r.supply;
    }, 0))) : c.key === "vat" ? React.createElement("span", {
      className: "tc-val"
    }, _fmt(rows.reduce(function (a, r) {
      return a + r.vat;
    }, 0))) : c.key === "total" ? React.createElement("span", {
      className: "tc-val total-val"
    }, _fmt(grandTotal)) : null);
  }), React.createElement("div", {
    className: "tc"
  })) : null)), React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: pg.setPage,
    pos: "is-bot"
  }));
}
function periodLabel(period, range) {
  if (period === "기본") {
    if (range && (range.from || range.to)) return "".concat(range.from || "처음", " ~ ").concat(range.to || "끝");
    return "기본 기간";
  }
  return period;
}
function buildSummary(rows) {
  var byPartner = {};
  rows.forEach(function (s) {
    var gk = nmPK(s);
    var g = byPartner[gk] || (byPartner[gk] = {
      key: gk,
      partner: nmPName(gk, s.partner),
      count: 0,
      supply: 0,
      vat: 0,
      total: 0,
      items: {}
    });
    g.count += 1;
    g.supply += s.supply;
    g.vat += s.vat;
    g.total += s.total;
    s.lines.forEach(function (l) {
      var it = g.items[l.name] || (g.items[l.name] = {
        name: l.name,
        spec: l.spec,
        qty: 0,
        amount: 0
      });
      it.qty += l.qty;
      it.amount += l.qty * l.price;
    });
  });
  return Object.values(byPartner).map(function (g) {
    return _objectSpread(_objectSpread({}, g), {}, {
      items: Object.values(g.items).sort(function (a, b) {
        return b.amount - a.amount;
      })
    });
  }).sort(function (a, b) {
    return b.total - a.total;
  });
}
function printSummary(groups, label, grand, items) {
  var cards = groups.map(function (g) {
    return "\n    <div class=\"card\">\n      <div class=\"card-h\"><span class=\"cp\">".concat(g.partner, "</span><span class=\"ct\">").concat(g.count, "\uAC74</span></div>\n      <table>\n        <thead><tr><th>\uD488\uBAA9</th><th class=\"r\">\uC218\uB7C9</th></tr></thead>\n        <tbody>\n          ").concat(g.items.map(function (it) {
      return "<tr><td>".concat(it.name).concat(it.spec ? " <span class=\"sp\">".concat(it.spec, "</span>") : "", "</td><td class=\"r\">").concat(_fmt(it.qty), "</td></tr>");
    }).join(""), "\n        </tbody>\n      </table>\n    </div>");
  }).join("");
  var html = "<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"/>\n  <title>\uAE30\uAC04 \uB9E4\uCD9C \uC694\uC57D</title>\n  <style>\n    @page { size: A4 landscape; margin: 10mm; }\n    *{ box-sizing:border-box; }\n    html,body{ margin:0; }\n    body{ font-family:\"Malgun Gothic\",\"\uB9D1\uC740 \uACE0\uB515\",sans-serif; color:#111111; }\n    .sheet{ transform-origin: top left; }\n    h1{ font-size:18px; margin:0; }\n    .meta{ font-size:11px; color:#666; margin-bottom:8px; display:flex; justify-content:space-between; align-items:baseline; }\n    .grid{ display:grid; grid-template-columns: repeat(4, 1fr); gap:7px; align-items:start; }\n    .card{ border:1px solid #999; border-radius:5px; padding:7px 8px; break-inside:avoid; }\n    .card-h{ display:flex; justify-content:space-between; align-items:baseline; border-bottom:1.2px solid #111111; padding-bottom:3px; margin-bottom:4px; }\n    .cp{ font-weight:700; font-size:12px; }\n    .ct{ font-weight:600; font-size:10px; color:#666; }\n    table{ width:100%; border-collapse:collapse; font-size:10px; }\n    td{ padding:1.5px 3px; border-bottom:1px solid #eee; text-align:left; }\n    th{ padding:1.5px 3px; color:#888; font-weight:600; font-size:9px; text-align:left; border-bottom:1px solid #ccc; }\n    td.r,th.r{ text-align:right; font-variant-numeric:tabular-nums; }\n    .sp{ color:#999; font-size:9px; }\n    .sec{ font-weight:700; font-size:13px; margin:12px 0 5px; }\n    .secm{ font-weight:400; font-size:10px; color:#888; margin-left:6px; }\n    .itab{ width:100%; border-collapse:collapse; font-size:10px; }\n    .itab th{ background:#F8F8F8; border:1px solid #bbb; padding:3px 5px; font-size:9px; }\n    .itab td{ border:1px solid #ccc; padding:2.5px 5px; }\n    .itab td.r,.itab th.r{ text-align:right; font-variant-numeric:tabular-nums; }\n  </style></head><body>\n    <div class=\"sheet\" id=\"sheet\">\n      <div class=\"meta\"><h1>\uAE30\uAC04 \uB9E4\uCD9C \uC694\uC57D</h1><span>\uAE30\uAC04: ".concat(label, " \xB7 \uAC70\uB798\uCC98 ").concat(groups.length, "\uACF3</span></div>\n      <div class=\"grid\">").concat(cards, "</div>\n      ").concat(items && items.length ? "\n      <div class=\"sec\">\uD488\uBAA9\uBCC4 \uC9D1\uACC4 <span class=\"secm\">\uD488\uBAA9 ".concat(items.length, "\uC885</span></div>\n      <table class=\"itab\">\n        <thead><tr><th style=\"width:32px\">No</th><th>\uD488\uBAA9</th><th style=\"width:70px\">\uADDC\uACA9</th><th class=\"r\" style=\"width:60px\">\uC218\uB7C9</th><th class=\"r\" style=\"width:70px\">\uAC70\uB798\uCC98\uC218</th></tr></thead>\n        <tbody>\n          ").concat(items.map(function (it, i) {
    return "<tr><td class=\"r\">".concat(i + 1, "</td><td>").concat(it.name, "</td><td>").concat(it.spec || "-", "</td><td class=\"r\">").concat(_fmt(it.qty), "</td><td class=\"r\">").concat(_fmt(it.partners), "</td></tr>");
  }).join(""), "\n        </tbody>\n      </table>") : "", "\n    </div>\n    <script>\n      // \uC790\uB3D9 \uB9DE\uCDA4: A4 \uAC00\uB85C 1\uD398\uC774\uC9C0(\uC57D 277\xD7190mm)\uC5D0 \uB4E4\uC5B4\uAC00\uB3C4\uB85D \uCD95\uC18C\n      (function(){\n        var sheet = document.getElementById('sheet');\n        var pageW = 277 * 3.78, pageH = 190 * 3.78; // mm\u2192px(96dpi)\n        function fit(){\n          sheet.style.transform = 'scale(1)';\n          var w = sheet.scrollWidth, h = sheet.scrollHeight;\n          var s = Math.min(1, pageW / w, pageH / h);\n          sheet.style.transform = 'scale(' + s + ')';\n        }\n        fit();\n        setTimeout(function(){ fit(); window.print(); }, 250);\n      })();\n    </script>\n  </body></html>");
  var w = window.open("", "_blank", "width=1100,height=800");
  if (!w) {
    nmAlert("팝업이 차단되었습니다. 브라우저에서 팝업을 허용한 뒤 다시 시도해 주세요.", {
      title: "팝업 차단"
    });
    return;
  }
  w.document.write(html);
  w.document.close();
  w.focus();
}
function buildItemSummary(rows) {
  var map = {};
  rows.forEach(function (s) {
    s.lines.forEach(function (l) {
      var key = l.name + "|" + (l.spec || "");
      var it = map[key] || (map[key] = {
        name: l.name,
        spec: l.spec || "",
        qty: 0,
        partners: new Set(),
        count: 0
      });
      it.qty += l.qty;
      it.count += 1;
      it.partners.add(s.partner);
    });
  });
  return Object.values(map).map(function (it) {
    return {
      name: it.name,
      spec: it.spec,
      qty: it.qty,
      partners: it.partners.size,
      count: it.count
    };
  }).sort(function (a, b) {
    return b.qty - a.qty;
  });
}
function printItemSummary(items, label) {
  var totalQty = items.reduce(function (s, it) {
    return s + it.qty;
  }, 0);
  var rowsHtml = items.map(function (it, i) {
    return "\n    <tr>\n      <td class=\"c\">".concat(i + 1, "</td>\n      <td>").concat(it.name, "</td>\n      <td class=\"c\">").concat(it.spec || "-", "</td>\n      <td class=\"r\">").concat(_fmt(it.qty), "</td>\n      <td class=\"r\">").concat(_fmt(it.count), "</td>\n      <td class=\"r\">").concat(_fmt(it.partners), "</td>\n    </tr>");
  }).join("");
  var html = "<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"/>\n  <title>\uD488\uBAA9\uBCC4 \uC9D1\uACC4</title>\n  <style>\n    @page { size: A4; margin: 14mm; }\n    *{ box-sizing:border-box; }\n    body{ font-family:\"Malgun Gothic\",\"\uB9D1\uC740 \uACE0\uB515\",sans-serif; color:#111111; margin:0; }\n    .meta{ display:flex; justify-content:space-between; align-items:baseline; margin-bottom:12px; }\n    h1{ font-size:20px; margin:0; }\n    table{ width:100%; border-collapse:collapse; font-size:12px; }\n    th,td{ padding:7px 8px; border:1px solid #999; }\n    th{ background:#F8F8F8; }\n    td.c{ text-align:center; } td.r{ text-align:right; font-variant-numeric:tabular-nums; }\n    tfoot td{ font-weight:700; background:#FAFAFA; }\n  </style></head><body>\n    <div class=\"meta\"><h1>\uD488\uBAA9\uBCC4 \uC9D1\uACC4</h1><span>\uAE30\uAC04: ".concat(label, " \xB7 \uD488\uBAA9 ").concat(items.length, "\uC885 \xB7 \uCD1D \uC218\uB7C9 ").concat(_fmt(totalQty), "</span></div>\n    <table>\n      <thead><tr><th style=\"width:36px\">No</th><th>\uD488\uBAA9</th><th style=\"width:90px\">\uADDC\uACA9</th><th style=\"width:90px\">\uC218\uB7C9</th><th style=\"width:80px\">\uAC74\uC218</th><th style=\"width:90px\">\uAC70\uB798\uCC98\uC218</th></tr></thead>\n      <tbody>").concat(rowsHtml, "</tbody>\n      <tfoot><tr><td colspan=\"3\" class=\"r\">\uD569\uACC4</td><td class=\"r\">").concat(_fmt(totalQty), "</td><td class=\"r\">").concat(_fmt(items.reduce(function (s, it) {
    return s + it.count;
  }, 0)), "</td><td></td></tr></tfoot>\n    </table>\n  </body></html>");
  var w = window.open("", "_blank", "width=820,height=1000");
  if (!w) {
    nmAlert("팝업이 차단되었습니다. 브라우저에서 팝업을 허용한 뒤 다시 시도해 주세요.", {
      title: "팝업 차단"
    });
    return;
  }
  w.document.write(html);
  w.document.close();
  w.focus();
  setTimeout(function () {
    return w.print();
  }, 300);
}
function A4Layout(_ref12) {
  var groups = _ref12.groups,
    items = _ref12.items;
  var _useState31 = useState("portrait"),
    _useState32 = _slicedToArray(_useState31, 2),
    orient = _useState32[0],
    setOrient = _useState32[1];
  var W = orient === "portrait" ? 794 : 1123;
  var H = orient === "portrait" ? 1123 : 794;
  var COLW = 250,
    GAP = 12,
    PAD = 16;
  var initial = function initial() {
    var perRow = Math.max(1, Math.floor((W - PAD * 2 + GAP) / (COLW + GAP)));
    var pos = {};
    groups.forEach(function (g, i) {
      pos[g.partner] = {
        x: PAD + i % perRow * (COLW + GAP),
        y: PAD + Math.floor(i / perRow) * 200
      };
    });
    var rows = Math.ceil(groups.length / perRow);
    pos["__items__"] = {
      x: PAD,
      y: PAD + rows * 200
    };
    return pos;
  };
  var _useState33 = useState(initial),
    _useState34 = _slicedToArray(_useState33, 2),
    pos = _useState34[0],
    setPos = _useState34[1];
  var drag = useRef(null);
  var frameRef = useRef(null);
  var onDown = function onDown(e, key) {
    var p = pos[key] || {
      x: 0,
      y: 0
    };
    drag.current = {
      key: key,
      sx: e.clientX,
      sy: e.clientY,
      ox: p.x,
      oy: p.y
    };
    e.preventDefault();
  };
  useEffect(function () {
    var move = function move(e) {
      if (!drag.current) return;
      var sc = frameRef.current ? frameRef.current._scale || 1 : 1;
      var _drag$current = drag.current,
        key = _drag$current.key,
        sx = _drag$current.sx,
        sy = _drag$current.sy,
        ox = _drag$current.ox,
        oy = _drag$current.oy;
      setPos(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, key, {
          x: Math.max(0, ox + (e.clientX - sx) / sc),
          y: Math.max(0, oy + (e.clientY - sy) / sc)
        }));
      });
    };
    var up = function up() {
      drag.current = null;
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, []);
  var _useState35 = useState(1),
    _useState36 = _slicedToArray(_useState35, 2),
    scale = _useState36[0],
    setScale = _useState36[1];
  useEffect(function () {
    var fit = function fit() {
      var _frameRef$current;
      var avail = (((_frameRef$current = frameRef.current) === null || _frameRef$current === void 0 || (_frameRef$current = _frameRef$current.parentElement) === null || _frameRef$current === void 0 ? void 0 : _frameRef$current.clientWidth) || W) - 4;
      var s = Math.min(1, avail / W);
      setScale(s);
      if (frameRef.current) frameRef.current._scale = s;
    };
    fit();
    window.addEventListener("resize", fit);
    return function () {
      return window.removeEventListener("resize", fit);
    };
  }, [W]);
  var printLayout = function printLayout() {
    var cards = groups.map(function (g) {
      var p = pos[g.partner] || {
        x: 0,
        y: 0
      };
      var rows = g.items.map(function (it) {
        return "<tr><td>".concat(it.name).concat(it.spec ? " <span class=\"sp\">".concat(it.spec, "</span>") : "", "</td><td class=\"r\">").concat(_fmt(it.qty), "</td></tr>");
      }).join("");
      return "<div class=\"card\" style=\"left:".concat(p.x, "px;top:").concat(p.y, "px;width:").concat(COLW, "px\">\n        <div class=\"ch\"><b>").concat(g.partner, "</b><span>").concat(g.count, "\uAC74</span></div>\n        <table>").concat(rows, "</table></div>");
    }).join("");
    var ip = pos["__items__"] || {
      x: PAD,
      y: 0
    };
    var itemsCard = items && items.length ? "<div class=\"card icard\" style=\"left:".concat(ip.x, "px;top:").concat(ip.y, "px;width:").concat(COLW, "px\">\n        <div class=\"ch\"><b>\uD488\uBAA9\uBCC4 \uC9D1\uACC4</b><span>").concat(items.length, "\uC885</span></div>\n        <table>").concat(items.map(function (it) {
      return "<tr><td>".concat(it.name).concat(it.spec ? " <span class=\"sp\">".concat(it.spec, "</span>") : "", "</td><td class=\"r\">").concat(_fmt(it.qty), "</td></tr>");
    }).join(""), "</table></div>") : "";
    var html = "<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"/><title>\uBC30\uCE58 \uC778\uC1C4</title>\n    <style>\n      @page{ size:A4 ".concat(orient === "landscape" ? "landscape" : "portrait", "; margin:0; }\n      *{ box-sizing:border-box; }\n      body{ margin:0; font-family:\"Malgun Gothic\",\"\uB9D1\uC740 \uACE0\uB515\",sans-serif; color:#111111; }\n      .page{ position:relative; width:").concat(W, "px; height:").concat(H, "px; }\n      .card{ position:absolute; border:1px solid #999; border-radius:5px; padding:6px 8px; }\n      .icard{ border-color:#111111; }\n      .ch{ display:flex; justify-content:space-between; border-bottom:1.2px solid #111111; padding-bottom:3px; margin-bottom:3px; font-size:12px; }\n      .ch span{ color:#777; font-size:10px; }\n      table{ width:100%; border-collapse:collapse; font-size:10px; }\n      td{ padding:1.5px 3px; border-bottom:1px solid #eee; }\n      td.r{ text-align:right; width:40px; }\n      .sp{ color:#999; font-size:9px; }\n    </style></head><body><div class=\"page\">").concat(cards).concat(itemsCard, "</div>\n    <script>setTimeout(function(){window.print();},250);</script></body></html>");
    var w = window.open("", "_blank", "width=900,height=1100");
    if (!w) {
      nmAlert("팝업이 차단되었습니다. 브라우저에서 팝업을 허용한 뒤 다시 시도해 주세요.", {
        title: "팝업 차단"
      });
      return;
    }
    w.document.write(html);
    w.document.close();
    w.focus();
  };
  return React.createElement("div", {
    className: "a4wrap"
  }, React.createElement("div", {
    className: "a4bar"
  }, React.createElement("div", {
    className: "a4orient"
  }, React.createElement("button", {
    type: "button",
    className: "a4o-btn ".concat(orient === "portrait" ? "is-on" : ""),
    onClick: function onClick() {
      return setOrient("portrait");
    }
  }, "\uC138\uB85C"), React.createElement("button", {
    type: "button",
    className: "a4o-btn ".concat(orient === "landscape" ? "is-on" : ""),
    onClick: function onClick() {
      return setOrient("landscape");
    }
  }, "\uAC00\uB85C")), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: printLayout
  }, I.print, " \uC774 \uBC30\uCE58\uB85C \uC778\uC1C4")), React.createElement("div", {
    className: "a4scroll"
  }, React.createElement("div", {
    className: "a4frame",
    ref: frameRef,
    style: {
      width: W * scale,
      height: H * scale
    }
  }, React.createElement("div", {
    className: "a4page",
    style: {
      width: W,
      height: H,
      transform: "scale(".concat(scale, ")")
    }
  }, groups.map(function (g) {
    var p = pos[g.partner] || {
      x: 0,
      y: 0
    };
    return React.createElement("div", {
      key: g.partner,
      className: "a4card",
      style: {
        left: p.x,
        top: p.y,
        width: COLW
      },
      onMouseDown: function onMouseDown(e) {
        return onDown(e, g.partner);
      }
    }, React.createElement("div", {
      className: "a4card-h"
    }, React.createElement("span", {
      className: "a4card-p"
    }, g.partner), React.createElement("span", {
      className: "a4card-c"
    }, g.count, "\uAC74")), React.createElement("div", {
      className: "a4card-items"
    }, g.items.map(function (it) {
      return React.createElement("div", {
        key: it.name,
        className: "a4card-item"
      }, React.createElement("span", null, it.name, it.spec ? React.createElement("span", {
        className: "ki-spec"
      }, it.spec) : null), React.createElement("span", null, _fmt(it.qty)));
    })));
  }), items && items.length ? function () {
    var ip = pos["__items__"] || {
      x: 16,
      y: 0
    };
    return React.createElement("div", {
      className: "a4card a4card-items-sum",
      style: {
        left: ip.x,
        top: ip.y,
        width: COLW
      },
      onMouseDown: function onMouseDown(e) {
        return onDown(e, "__items__");
      }
    }, React.createElement("div", {
      className: "a4card-h"
    }, React.createElement("span", {
      className: "a4card-p"
    }, "\uD488\uBAA9\uBCC4 \uC9D1\uACC4"), React.createElement("span", {
      className: "a4card-c"
    }, items.length, "\uC885")), React.createElement("div", {
      className: "a4card-items"
    }, items.map(function (it) {
      return React.createElement("div", {
        key: it.name + it.spec,
        className: "a4card-item"
      }, React.createElement("span", null, it.name, it.spec ? React.createElement("span", {
        className: "ki-spec"
      }, it.spec) : null), React.createElement("span", null, _fmt(it.qty)));
    })));
  }() : null))));
}
function SummaryView(_ref13) {
  var rows = _ref13.rows,
    period = _ref13.period,
    range = _ref13.range,
    cfg = _ref13.cfg;
  var _useState37 = useState(false),
    _useState38 = _slicedToArray(_useState37, 2),
    layout = _useState38[0],
    setLayout = _useState38[1];
  var groups = useMemo(function () {
    return buildSummary(rows);
  }, [rows]);
  var items = useMemo(function () {
    return buildItemSummary(rows);
  }, [rows]);
  var grand = groups.reduce(function (s, g) {
    return s + g.total;
  }, 0);
  var totalQty = items.reduce(function (s, it) {
    return s + it.qty;
  }, 0);
  var label = periodLabel(period, range);
  var _useState39 = useState(function () {
      return new Set();
    }),
    _useState40 = _slicedToArray(_useState39, 2),
    checked = _useState40[0],
    setChecked = _useState40[1];
  var toggle = function toggle(p) {
    return setChecked(function (prev) {
      var n = new Set(prev);
      n.has(p) ? n.delete(p) : n.add(p);
      return n;
    });
  };
  var _useState41 = useState(function () {
      return new Set();
    }),
    _useState42 = _slicedToArray(_useState41, 2),
    ichecked = _useState42[0],
    setIchecked = _useState42[1];
  var itoggle = function itoggle(k) {
    return setIchecked(function (prev) {
      var n = new Set(prev);
      n.has(k) ? n.delete(k) : n.add(k);
      return n;
    });
  };
  var IBASE = [{
    key: "name",
    label: "품목명",
    width: "minmax(120px,1fr)",
    locked: true
  }, {
    key: "spec",
    label: "규격",
    width: "90px"
  }, {
    key: "qty",
    label: "수량",
    width: "60px"
  }, {
    key: "partners",
    label: "거래처수",
    width: "70px"
  }];
  var icc = useColConfig({
    allColumns: IBASE,
    defaultVisible: IBASE.map(function (c) {
      return c.key;
    }),
    prefix: "nonamed.sales.sumitems"
  });
  useEffect(function () {
    icc.setCfg(!!cfg);
  }, [cfg]);
  var _useState43 = useState(null),
    _useState44 = _slicedToArray(_useState43, 2),
    icolPop = _useState44[0],
    setIcolPop = _useState44[1];
  var _useState45 = useState(false),
    _useState46 = _slicedToArray(_useState45, 2),
    iaddOpen = _useState46[0],
    setIaddOpen = _useState46[1];
  var _useState47 = useState(null),
    _useState48 = _slicedToArray(_useState47, 2),
    ieditCol = _useState48[0],
    setIeditCol = _useState48[1];
  var idrag = useRef(null);
  var irz = useRef(null);
  useEffect(function () {
    var move = function move(e) {
      if (!irz.current) return;
      var _irz$current = irz.current,
        key = _irz$current.key,
        x = _irz$current.x,
        w = _irz$current.w;
      icc.setWidth(key, Math.max(50, w + (e.clientX - x)));
    };
    var up = function up() {
      irz.current = null;
      document.body.style.cursor = "";
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, []);
  useEffect(function () {
    if (!cfg) {
      setIcolPop(null);
      setIaddOpen(false);
      setIeditCol(null);
    }
  }, [cfg]);
  var iCols = cfg ? icc.allCols : icc.visibleCols;
  return React.createElement("div", {
    className: "summary"
  }, React.createElement("div", {
    className: "summary-bar"
  }, React.createElement("div", {
    className: "sm-info"
  }, React.createElement("span", {
    className: "sm-period"
  }, label)), React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost ".concat(layout ? "is-on-tab" : ""),
    onClick: function onClick() {
      return setLayout(function (v) {
        return !v;
      });
    }
  }, layout ? "목록 보기" : "A4 배치"), !layout ? React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      return printSummary(groups, label, grand, items);
    }
  }, I.print, " 1\uD398\uC774\uC9C0\uB85C \uC778\uC1C4") : null)), groups.length === 0 ? React.createElement("div", {
    className: "t-empty",
    style: {
      background: "var(--card)",
      border: "1px solid var(--line)",
      borderRadius: 14
    }
  }, "\uD574\uB2F9 \uAE30\uAC04\uC5D0 \uB9E4\uCD9C \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : layout ? React.createElement(A4Layout, {
    groups: groups,
    items: items
  }) : React.createElement(React.Fragment, null, React.createElement("div", {
    className: "kanban"
  }, groups.map(function (g) {
    return React.createElement("div", {
      key: g.partner,
      className: "kan-card ".concat(checked.has(g.partner) ? "is-checked" : "")
    }, React.createElement("div", {
      className: "kan-h"
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(checked.has(g.partner) ? "is-on" : ""),
      "aria-label": "\uC120\uD0DD",
      onClick: function onClick() {
        return toggle(g.partner);
      }
    }, checked.has(g.partner) ? I.check : null), React.createElement("span", {
      className: "kan-partner"
    }, g.partner), React.createElement("span", {
      className: "kan-cnt"
    }, g.count, "\uAC74")), React.createElement("div", {
      className: "kan-items"
    }, g.items.map(function (it) {
      return React.createElement("div", {
        key: it.name,
        className: "kan-item"
      }, React.createElement("span", {
        className: "ki-name"
      }, it.name, it.spec ? React.createElement("span", {
        className: "ki-spec"
      }, it.spec) : null), React.createElement("span", {
        className: "ki-qty"
      }, _fmt(it.qty)));
    })));
  })), React.createElement("div", {
    className: "sm-sec-h"
  }, "\uD488\uBAA9\uBCC4 \uC9D1\uACC4 ", React.createElement("span", {
    className: "sm-sec-meta"
  }, "\uD488\uBAA9 ", items.length, "\uC885 \xB7 \uCD1D \uC218\uB7C9 ", _fmt(totalQty))), function () {
    var allItemsOn = items.length > 0 && items.every(function (it) {
      return ichecked.has(it.name + it.spec);
    });
    var toggleAllItems = function toggleAllItems() {
      return setIchecked(allItemsOn ? new Set() : new Set(items.map(function (it) {
        return it.name + it.spec;
      })));
    };
    var itmpl = "36px 40px " + iCols.map(function (c) {
      return c.width;
    }).join(" ");
    return React.createElement("div", {
      className: "table-card sm-itab",
      style: {
        "--cols-template": itmpl,
        position: "relative",
        maxWidth: icc.custom.length ? "none" : undefined
      }
    }, React.createElement("div", {
      className: "t-row t-head"
    }, React.createElement("div", {
      className: "tc-check"
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(allItemsOn ? "is-on" : ""),
      "aria-label": "\uC804\uCCB4 \uC120\uD0DD",
      onClick: toggleAllItems
    }, allItemsOn ? I.check : null)), React.createElement("div", {
      className: "tc ck-mono"
    }, "No"), iCols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: "tc th-drag ".concat(cfg && c.hidden ? "is-colhidden" : ""),
        style: c.key === "qty" || c.key === "partners" ? {
          justifyContent: "flex-end",
          display: "flex"
        } : undefined,
        draggable: !!cfg,
        onClick: cfg ? function (e) {
          var b = e.currentTarget.getBoundingClientRect();
          var card = e.currentTarget.closest(".table-card").getBoundingClientRect();
          setIcolPop({
            key: c.key,
            x: b.left - card.left + b.width / 2,
            y: b.bottom - card.top + 4
          });
        } : undefined,
        onDragStart: function onDragStart() {
          idrag.current = c.key;
        },
        onDragOver: function onDragOver(e) {
          if (cfg) e.preventDefault();
        },
        onDrop: function onDrop(e) {
          if (!cfg) return;
          e.preventDefault();
          if (idrag.current) icc.moveCol(idrag.current, c.key);
          idrag.current = null;
        },
        title: cfg ? "눌러서 추가·이름수정·숨김 · 드래그로 위치 변경 · 우측 경계 드래그로 너비 조절" : ""
      }, c.label, cfg ? React.createElement("span", {
        className: "th-resize",
        onMouseDown: function onMouseDown(e) {
          e.preventDefault();
          e.stopPropagation();
          var cell = e.currentTarget.parentElement;
          irz.current = {
            key: c.key,
            x: e.clientX,
            w: cell.getBoundingClientRect().width
          };
          document.body.style.cursor = "col-resize";
        },
        onClick: function onClick(e) {
          return e.stopPropagation();
        },
        draggable: false
      }) : null);
    })), items.map(function (it, i) {
      var ion = ichecked.has(it.name + it.spec);
      return React.createElement("div", {
        key: it.name + it.spec,
        className: "t-row ".concat(ion ? "is-checked" : ""),
        style: {
          cursor: "default"
        }
      }, React.createElement("div", {
        className: "tc-check",
        onClick: function onClick(e) {
          return e.stopPropagation();
        }
      }, React.createElement("button", {
        type: "button",
        className: "cbx ".concat(ion ? "is-on" : ""),
        "aria-label": "\uC120\uD0DD",
        onClick: function onClick() {
          return itoggle(it.name + it.spec);
        }
      }, ion ? I.check : null)), React.createElement("div", {
        className: "tc ck-mono"
      }, i + 1), iCols.map(function (c) {
        return React.createElement("div", {
          key: c.key,
          className: "tc ".concat(cfg && c.hidden ? "is-colhidden" : "", " ").concat(c.key === "spec" ? "ck-muted" : c.key === "qty" || c.key === "partners" ? "ck-mono" : ""),
          style: c.key === "qty" ? {
            textAlign: "right",
            fontWeight: 600,
            color: "var(--ink)"
          } : c.key === "partners" ? {
            textAlign: "right"
          } : undefined
        }, c.isCustom ? React.createElement("span", {
          className: "tc-val"
        }, calcUnifiedCustom(c.def, {
          수량: it.qty
        }, {
          itemName: it.name,
          itemSpec: it.spec
        }) || calcFlatCol(c.def, it, IBASE) || "") : c.key === "name" ? React.createElement("span", {
          className: "ln-text"
        }, it.name) : c.key === "spec" ? it.spec || "" : c.key === "qty" ? _fmt(it.qty) : _fmt(it.partners));
      }));
    }), React.createElement("div", {
      className: "t-row t-foot",
      style: {
        gridTemplateColumns: itmpl
      }
    }, React.createElement("div", {
      className: "tc"
    }), React.createElement("div", {
      className: "tc"
    }), iCols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: "tc ".concat(cfg && c.hidden ? "is-colhidden" : ""),
        style: c.key === "qty" ? {
          textAlign: "right"
        } : undefined
      }, c.key === "name" ? React.createElement("span", {
        className: "foot-label"
      }, "\uD569\uACC4 (", items.length, "\uC885)") : c.key === "qty" ? _fmt(totalQty) : null);
    })), cfg && icolPop ? function () {
      var pc = icc.allCols.find(function (c) {
        return c.key === icolPop.key;
      });
      return React.createElement(ColCfgPopover, {
        col: pc,
        x: icolPop.x,
        y: icolPop.y,
        onAddNew: function onAddNew() {
          return setIaddOpen(true);
        },
        onRename: icc.renameCol,
        onToggle: icc.toggleCol,
        onRemove: icc.removeCol,
        onEdit: function onEdit(d) {
          return setIeditCol(d);
        },
        onClose: function onClose() {
          return setIcolPop(null);
        }
      });
    }() : null);
  }(), iaddOpen ? React.createElement(AddColModal, {
    nextCode: "열추가 " + String.fromCharCode(65 + icc.custom.length),
    existing: icc.custom,
    onAdd: function onAdd(c) {
      icc.addCustom(c);
      setIaddOpen(false);
    },
    onClose: function onClose() {
      return setIaddOpen(false);
    }
  }) : null, ieditCol ? React.createElement(AddColModal, {
    initial: ieditCol,
    existing: icc.custom,
    onAdd: function onAdd(c) {
      if (ieditCol._base) icc.renameCol(ieditCol.key, c.label);else icc.updateCustom(ieditCol.key, c);
      setIeditCol(null);
    },
    onClose: function onClose() {
      return setIeditCol(null);
    }
  }) : null));
}
function MonthlyView(_ref14) {
  var rows = _ref14.rows;
  var months = useMemo(function () {
    var map = {};
    for (var m = 1; m <= 12; m++) map[m] = {
      month: m,
      count: 0,
      supply: 0,
      vat: 0,
      total: 0,
      overdue: 0
    };
    rows.forEach(function (s) {
      var m = Number(s.date.slice(5, 7));
      map[m].count += 1;
      map[m].supply += s.supply;
      map[m].vat += s.vat;
      map[m].total += s.total;
      if (s.status === "미수금") map[m].overdue += s.total;
    });
    return Object.values(map);
  }, [rows]);
  var maxTotal = _callSpread(Math.max, Math, _toConsumableArray(months.map(function (m) {
    return m.total;
  })).concat([1]));
  var yearTotal = months.reduce(function (a, m) {
    return a + m.total;
  }, 0);
  var tmpl = "70px minmax(160px, 1fr) 80px 130px 110px 140px 120px";
  return React.createElement("div", {
    className: "table-card",
    style: {
      "--cols-template": tmpl
    }
  }, React.createElement("div", {
    className: "t-row t-head"
  }, React.createElement("div", {
    className: "tc ck-mono"
  }, "\uC6D4"), React.createElement("div", {
    className: "tc"
  }, "\uB9E4\uCD9C \uCD94\uC774"), React.createElement("div", {
    className: "tc ck-mono",
    style: {
      textAlign: "right"
    }
  }, "\uAC74\uC218"), React.createElement("div", {
    className: "tc ck-price"
  }, "\uACF5\uAE09\uAC00\uC561"), React.createElement("div", {
    className: "tc ck-price"
  }, "\uBD80\uAC00\uC138"), React.createElement("div", {
    className: "tc ck-total"
  }, "\uD569\uACC4 \uAE08\uC561"), React.createElement("div", {
    className: "tc ck-price"
  }, "\uBBF8\uC218\uAE08")), months.map(function (m) {
    return React.createElement("div", {
      key: m.month,
      className: "t-row ".concat(m.count === 0 ? "is-muted" : ""),
      style: {
        cursor: "default"
      }
    }, React.createElement("div", {
      className: "tc ck-mono"
    }, React.createElement("b", null, m.month, "\uC6D4")), React.createElement("div", {
      className: "tc"
    }, React.createElement("span", {
      className: "m-bar-wrap"
    }, React.createElement("span", {
      className: "m-bar",
      style: {
        width: (m.total / maxTotal * 100).toFixed(1) + "%"
      }
    }))), React.createElement("div", {
      className: "tc ck-mono",
      style: {
        textAlign: "right"
      }
    }, m.count ? _fmt(m.count) : "—"), React.createElement("div", {
      className: "tc ck-price"
    }, React.createElement("span", {
      className: "tc-val"
    }, m.count ? _fmt(m.supply) : "")), React.createElement("div", {
      className: "tc ck-price"
    }, React.createElement("span", {
      className: "tc-val"
    }, m.count ? _fmt(m.vat) : "")), React.createElement("div", {
      className: "tc ck-total"
    }, React.createElement("span", {
      className: "tc-val total-val"
    }, m.count ? _fmt(m.total) : "")), React.createElement("div", {
      className: "tc ck-price"
    }, React.createElement("span", {
      className: "tc-val",
      style: {
        color: m.overdue ? "var(--warn)" : "var(--ink-3)"
      }
    }, m.overdue ? _fmt(m.overdue) : "")));
  }), React.createElement("div", {
    className: "t-row t-foot",
    style: {
      gridTemplateColumns: tmpl
    }
  }, React.createElement("div", {
    className: "tc"
  }, React.createElement("span", {
    className: "foot-label"
  }, "\uC5F0 \uD569\uACC4")), React.createElement("div", {
    className: "tc"
  }), React.createElement("div", {
    className: "tc ck-mono",
    style: {
      textAlign: "right"
    }
  }, _fmt(rows.length)), React.createElement("div", {
    className: "tc ck-price"
  }, React.createElement("span", {
    className: "tc-val"
  }, _fmt(months.reduce(function (a, m) {
    return a + m.supply;
  }, 0)))), React.createElement("div", {
    className: "tc ck-price"
  }, React.createElement("span", {
    className: "tc-val"
  }, _fmt(months.reduce(function (a, m) {
    return a + m.vat;
  }, 0)))), React.createElement("div", {
    className: "tc ck-total"
  }, React.createElement("span", {
    className: "tc-val total-val"
  }, _fmt(yearTotal))), React.createElement("div", {
    className: "tc ck-price"
  }, React.createElement("span", {
    className: "tc-val"
  }, _fmt(months.reduce(function (a, m) {
    return a + m.overdue;
  }, 0))))));
}
function nmDetailLineOk(s, l, item, q) {
  var has = function has(x, k) {
    return String(x || "").toLowerCase().includes(k);
  };
  var it = String(item || "").trim().toLowerCase(),
    qq = String(q || "").trim().toLowerCase();
  if (it && !(has(l.name, it) || has(l.code, it))) return false;
  if (qq && !(has(l.name, qq) || has(l.code, qq) || has(l.spec, qq) || has(s.partner, qq) || has(s.partnerCode, qq) || has(s.id, qq) || has(s.mgr, qq))) return false;
  return true;
}
function DetailView(_ref15) {
  var rows = _ref15.rows,
    onOpen = _ref15.onOpen,
    kw = _ref15.kw,
    q = _ref15.q,
    onEditPrice = _ref15.onEditPrice,
    onSelCount = _ref15.onSelCount,
    cfg = _ref15.cfg;
  var lineRows = useMemo(function () {
    var out = [];
    rows.forEach(function (s) {
      return s.lines.forEach(function (l, i) {
        if (!nmDetailLineOk(s, l, kw, q)) return;
        out.push({
          key: s.id + "-" + i,
          sale: s,
          li: i,
          date: s.date,
          id: s.id,
          partner: s.partner,
          name: l.name,
          spec: l.spec,
          qty: l.qty,
          price: l.price,
          tax: l.tax,
          vat: l.vat,
          amount: l.qty * l.price
        });
      });
    });
    return out;
  }, [rows, kw, q]);
  var RCOLS = [{
    key: "date",
    label: "일자",
    w: "100px",
    cls: "ck-mono"
  }, {
    key: "id",
    label: "전표번호",
    w: "130px",
    cls: "ck-mono"
  }, {
    key: "partner",
    label: "거래처",
    w: "minmax(110px,1.2fr)",
    cls: ""
  }, {
    key: "name",
    label: "품목",
    w: "minmax(120px,1.4fr)",
    cls: ""
  }, {
    key: "spec",
    label: "규격",
    w: "80px",
    cls: "ck-muted"
  }, {
    key: "qty",
    label: "수량",
    w: "64px",
    cls: "ck-mono r"
  }, {
    key: "price",
    label: "단가",
    w: "100px",
    cls: "ck-price"
  }, {
    key: "tax",
    label: "부가세",
    w: "90px",
    cls: "ck-price"
  }, {
    key: "amount",
    label: "공급가액",
    w: "110px",
    cls: "ck-price"
  }];
  var _useState49 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.detailWidths.v1")) || {};
      } catch (e) {
        return {};
      }
    }),
    _useState50 = _slicedToArray(_useState49, 2),
    widths = _useState50[0],
    setWidths = _useState50[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.detailWidths.v1", JSON.stringify(widths));
    } catch (e) {}
  }, [widths]);
  var rz = useRef(null);
  useEffect(function () {
    var move = function move(e) {
      if (!rz.current) return;
      var _rz$current = rz.current,
        key = _rz$current.key,
        x = _rz$current.x,
        w = _rz$current.w;
      setWidths(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, key, Math.max(48, w + (e.clientX - x))));
      });
    };
    var up = function up() {
      rz.current = null;
      document.body.style.cursor = "";
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, []);
  var cw = function cw(c) {
    return widths[c.key] ? widths[c.key] + "px" : c.w;
  };
  var totalAmt = lineRows.reduce(function (a, r) {
    return a + r.amount;
  }, 0);
  var _useState51 = useState(function () {
      return new Set();
    }),
    _useState52 = _slicedToArray(_useState51, 2),
    checked = _useState52[0],
    setChecked = _useState52[1];
  var toggle = function toggle(k) {
    return setChecked(function (prev) {
      var n = new Set(prev);
      n.has(k) ? n.delete(k) : n.add(k);
      return n;
    });
  };
  var allChecked = lineRows.length > 0 && checked.size === lineRows.length;
  var toggleAll = function toggleAll() {
    return setChecked(allChecked ? new Set() : new Set(lineRows.map(function (r) {
      return r.key;
    })));
  };
  useEffect(function () {
    if (onSelCount) onSelCount(checked.size);
  }, [checked, onSelCount]);
  var _useState53 = useState(false),
    _useState54 = _slicedToArray(_useState53, 2),
    editMode = _useState54[0],
    setEditMode = _useState54[1];
  var _useState55 = useState(false),
    _useState56 = _slicedToArray(_useState55, 2),
    editDonePrompt = _useState56[0],
    setEditDonePrompt = _useState56[1];
  var _useState57 = useState(""),
    _useState58 = _slicedToArray(_useState57, 2),
    batchVal = _useState58[0],
    setBatchVal = _useState58[1];
  useEffect(function () {
    if (checked.size === 0) setEditMode(false);
  }, [checked]);
  var _useState59 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.detailCustom.v1")) || [];
      } catch (e) {
        return [];
      }
    }),
    _useState60 = _slicedToArray(_useState59, 2),
    customCols = _useState60[0],
    setCustomCols = _useState60[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.detailCustom.v1", JSON.stringify(customCols));
    } catch (e) {}
  }, [customCols]);
  var _useState61 = useState(null),
    _useState62 = _slicedToArray(_useState61, 2),
    colPop = _useState62[0],
    setColPop = _useState62[1];
  var _useState63 = useState(false),
    _useState64 = _slicedToArray(_useState63, 2),
    addColOpen = _useState64[0],
    setAddColOpen = _useState64[1];
  var _useState65 = useState(null),
    _useState66 = _slicedToArray(_useState65, 2),
    editCol = _useState66[0],
    setEditCol = _useState66[1];
  var DETAIL_BASE_FIELDS = [{
    key: "qty",
    label: "수량",
    kind: "num"
  }, {
    key: "price",
    label: "단가",
    kind: "money"
  }, {
    key: "supply",
    label: "공급가액",
    kind: "money"
  }, {
    key: "vat",
    label: "부가세",
    kind: "money"
  }, {
    key: "amount",
    label: "금액",
    kind: "money"
  }, {
    key: "buyPrice",
    label: "품목매입가",
    kind: "money"
  }, {
    key: "sellPrice",
    label: "품목판매가",
    kind: "money"
  }, {
    key: "stock",
    label: "재고",
    kind: "num"
  }];
  var enrichRow = function enrichRow(r) {
    var it = ITEM_MASTER.find(function (x) {
      return r.sale.lines[r.li] && r.sale.lines[r.li].code && x.code === r.sale.lines[r.li].code || x.name === r.name;
    }) || {};
    var supply = (r.qty || 0) * (r.price || 0);
    var vat = nmLineVat(r);
    return _objectSpread(_objectSpread({}, r), {}, {
      supply: supply,
      vat: vat,
      buyPrice: it.price || 0,
      sellPrice: it.sell != null ? it.sell : it.price || 0,
      stock: it.stock || 0
    });
  };
  var addCustom = function addCustom(col) {
    return setCustomCols(function (prev) {
      return [].concat(_toConsumableArray(prev), [_objectSpread(_objectSpread({}, col), {}, {
        code: "열추가 " + String.fromCharCode(65 + prev.length),
        key: "dx" + Date.now().toString(36)
      })]);
    });
  };
  var updateCustom = function updateCustom(key, patch) {
    return setCustomCols(function (prev) {
      return prev.map(function (c) {
        return c.key === key ? _objectSpread(_objectSpread({}, c), patch) : c;
      });
    });
  };
  var removeCustom = function removeCustom(key) {
    return setCustomCols(function (prev) {
      return prev.filter(function (c) {
        return c.key !== key;
      });
    });
  };
  var openColPop = function openColPop(e, key) {
    var cell = e.currentTarget;
    var card = cell.closest(".table-card");
    var cr = card ? card.getBoundingClientRect() : {
      left: 0,
      top: 0
    };
    var b = cell.getBoundingClientRect();
    setColPop({
      key: key,
      x: b.left - cr.left + b.width / 2,
      y: b.bottom - cr.top + 4
    });
  };
  var custColDefs = customCols.map(function (c) {
    return {
      key: c.key,
      label: c.label,
      w: "110px",
      cls: "ck-mono",
      isCustom: true,
      def: c
    };
  });
  var baseAll = [].concat(_toConsumableArray(RCOLS), _toConsumableArray(custColDefs));
  var baseKeys = baseAll.map(function (c) {
    return c.key;
  });
  var _useState67 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.detailOrder.v1")) || null;
      } catch (e) {
        return null;
      }
    }),
    _useState68 = _slicedToArray(_useState67, 2),
    colOrder = _useState68[0],
    setColOrder = _useState68[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.detailOrder.v1", JSON.stringify(colOrder));
    } catch (e) {}
  }, [colOrder]);
  var _useState69 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.detailHidden.v1")) || [];
      } catch (e) {
        return [];
      }
    }),
    _useState70 = _slicedToArray(_useState69, 2),
    hiddenCols = _useState70[0],
    setHiddenCols = _useState70[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.detailHidden.v1", JSON.stringify(hiddenCols));
    } catch (e) {}
  }, [hiddenCols]);
  var metaByKey = useMemo(function () {
    var m = {};
    baseAll.forEach(function (c) {
      return m[c.key] = c;
    });
    return m;
  }, [customCols]);
  var orderedKeys = useMemo(function () {
    var ks = (colOrder || []).filter(function (k) {
      return baseKeys.includes(k);
    });
    baseKeys.forEach(function (k) {
      if (!ks.includes(k)) ks.push(k);
    });
    return ks;
  }, [colOrder, customCols]);
  var hiddenSet = useMemo(function () {
    return new Set(hiddenCols);
  }, [hiddenCols]);
  var orderedCols = orderedKeys.map(function (k) {
    return metaByKey[k];
  }).filter(Boolean);
  var displayCols = cfg ? orderedCols : orderedCols.filter(function (c) {
    return !hiddenSet.has(c.key);
  });
  var dragKey = useRef(null);
  var moveCol = function moveCol(from, to) {
    if (from === to) return;
    var ks = orderedKeys.slice();
    var fi = ks.indexOf(from),
      ti = ks.indexOf(to);
    if (fi < 0 || ti < 0) return;
    ks.splice(ti, 0, ks.splice(fi, 1)[0]);
    setColOrder(ks);
  };
  var toggleHide = function toggleHide(k) {
    return setHiddenCols(function (prev) {
      return prev.includes(k) ? prev.filter(function (x) {
        return x !== k;
      }) : [].concat(_toConsumableArray(prev), [k]);
    });
  };
  var tmpl = "44px " + displayCols.map(cw).join(" ") + " 28px";
  var cellFor = function cellFor(c, r, on) {
    if (c.isCustom) {
      var er = enrichRow(r);
      var v = calcUnifiedCustom(c.def, {
        수량: er.qty,
        단가: er.price,
        금액: er.amount,
        공급가액: er.supply,
        부가세: er.vat
      }, {
        partner: r.partner,
        itemName: r.name,
        itemCode: r.code,
        itemSpec: r.spec
      }) || calcFlatCol(c.def, er, DETAIL_BASE_FIELDS);
      return React.createElement("span", {
        className: "tc-val"
      }, v || "");
    }
    switch (c.key) {
      case "date":
        return r.date;
      case "id":
        return r.id;
      case "partner":
        return React.createElement(React.Fragment, null, React.createElement("span", {
          className: "tc-val"
        }, r.partner), on && editMode ? React.createElement("span", {
          className: "edit-badge"
        }, "\uBCC0\uACBD") : null);
      case "name":
        return React.createElement("span", {
          className: "ln-text"
        }, r.name);
      case "spec":
        return React.createElement("span", {
          className: "tc-val"
        }, r.spec);
      case "qty":
        return _fmt(r.qty);
      case "price":
        return on && editMode ? React.createElement("input", {
          key: r.price,
          className: "detail-price-inp",
          type: "text",
          inputMode: "numeric",
          defaultValue: r.price,
          onClick: function onClick(e) {
            return e.stopPropagation();
          },
          onKeyDown: function onKeyDown(e) {
            e.stopPropagation();
            if (e.key === "Enter") e.currentTarget.blur();
          },
          onBlur: function onBlur(e) {
            var v = parseInt(String(e.target.value).replace(/[^\d]/g, ""), 10);
            if (onEditPrice && isFinite(v)) onEditPrice(r.sale.id, r.li, v);
          }
        }) : React.createElement("span", {
          className: "tc-val"
        }, _fmt(r.price));
      case "tax":
        return React.createElement("span", {
          className: "tc-val"
        }, _fmt(nmLineVat(r)));
      case "amount":
        return React.createElement("span", {
          className: "tc-val total-val"
        }, _fmt(r.amount));
      default:
        return "";
    }
  };
  var footFor = function footFor(c) {
    if (c.key === "qty") return React.createElement("span", {
      className: "tc-val"
    }, _fmt(lineRows.reduce(function (a, r) {
      return a + (Number(r.qty) || 0);
    }, 0)));
    if (c.key === "vat") return React.createElement("span", {
      className: "tc-val"
    }, _fmt(lineRows.reduce(function (a, r) {
      return a + nmLineVat(r);
    }, 0)));
    if (c.key === "supply") return React.createElement("span", {
      className: "tc-val"
    }, _fmt(lineRows.reduce(function (a, r) {
      return a + (r.qty || 0) * (r.price || 0);
    }, 0)));
    if (c.key === "amount") return React.createElement("span", {
      className: "tc-val total-val"
    }, _fmt(totalAmt));
    return null;
  };
  var pg = useNmPage(lineRows, lineRows.length);
  return React.createElement(React.Fragment, null, React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: pg.setPage,
    pos: "is-top"
  }), React.createElement("div", {
    className: "table-card",
    style: {
      "--cols-template": tmpl
    }
  }, checked.size > 0 ? React.createElement("div", {
    className: "detail-actionbar"
  }, React.createElement("span", {
    className: "detail-selcnt"
  }, checked.size, "\uAC74 \uC120\uD0DD"), React.createElement("button", {
    type: "button",
    className: "btn-sm ".concat(editMode ? "btn-primary" : "btn-ghost"),
    onClick: function onClick() {
      if (editMode) setEditDonePrompt(true);else setEditMode(true);
    }
  }, editMode ? "단가 변경 완료" : "단가 변경"), editMode ? React.createElement(React.Fragment, null, React.createElement("span", {
    className: "dab-div"
  }), React.createElement("select", {
    className: "dab-src",
    value: "",
    onChange: function onChange(e) {
      var src = e.target.value;
      if (!src) return;
      lineRows.forEach(function (r) {
        if (!checked.has(r.key)) return;
        var it = ITEM_MASTER.find(function (x) {
          return r.sale.lines[r.li] && r.sale.lines[r.li].code && x.code === r.sale.lines[r.li].code || x.name === r.name;
        });
        if (!it) return;
        var v = src === "buy" ? it.price : src === "sell" ? it.sell != null ? it.sell : it.price : null;
        if (v != null && onEditPrice) onEditPrice(r.sale.id, r.li, v);
      });
      e.target.value = "";
    }
  }, React.createElement("option", {
    value: ""
  }, "\uB2E8\uAC00 \uBD88\uB7EC\uC624\uAE30"), React.createElement("option", {
    value: "buy"
  }, "\uD488\uBAA9 \uB9E4\uC785\uB2E8\uAC00"), React.createElement("option", {
    value: "sell"
  }, "\uD488\uBAA9 \uD310\uB9E4\uB2E8\uAC00")), React.createElement("span", {
    className: "dab-div"
  }), React.createElement("input", {
    className: "dab-batch",
    type: "text",
    inputMode: "numeric",
    placeholder: "\uC77C\uAD04 \uAE08\uC561",
    value: batchVal,
    onChange: function onChange(e) {
      return setBatchVal(e.target.value.replace(/[^\d]/g, ""));
    }
  }), React.createElement("button", {
    type: "button",
    className: "btn-sm btn-primary",
    onClick: function onClick() {
      var v = parseInt(batchVal, 10);
      if (!isFinite(v)) return;
      lineRows.forEach(function (r) {
        if (checked.has(r.key) && onEditPrice) onEditPrice(r.sale.id, r.li, v);
      });
    }
  }, "\uC801\uC6A9"), React.createElement("button", {
    type: "button",
    className: "btn-sm btn-primary",
    onClick: function onClick() {
      return setEditDonePrompt(true);
    }
  }, "\uC800\uC7A5 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))) : null) : null, React.createElement(ConfirmModal, {
    open: editDonePrompt,
    title: "\uB2E8\uAC00 \uBCC0\uACBD \uC800\uC7A5",
    message: "\uBC14\uAFBC \uB2E8\uAC00\uB97C \uC800\uC7A5\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC800\uC7A5\uD558\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
    confirmLabel: "\uC800\uC7A5",
    onConfirm: function onConfirm() {
      setEditDonePrompt(false);
      setEditMode(false);
      showToast("단가 변경을 저장했습니다");
    },
    onClose: function onClose() {
      return setEditDonePrompt(false);
    }
  }), React.createElement("div", {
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
      className: "tc th-drag ".concat(c.cls && c.cls.includes("r") ? "" : c.cls || "", " ").concat(cfg ? "is-cfg" : "", " ").concat(cfg && hiddenSet.has(c.key) ? "is-colhidden" : ""),
      draggable: cfg,
      onClick: cfg ? function (e) {
        return openColPop(e, c.key);
      } : undefined,
      onDragStart: function onDragStart() {
        dragKey.current = c.key;
      },
      onDragOver: function onDragOver(e) {
        if (cfg) e.preventDefault();
      },
      onDrop: function onDrop(e) {
        if (!cfg) return;
        e.preventDefault();
        moveCol(dragKey.current, c.key);
        dragKey.current = null;
      },
      style: c.cls && c.cls.includes("r") ? {
        justifyContent: "flex-end",
        display: "flex"
      } : c.cls && c.cls.includes("c") ? {
        textAlign: "center"
      } : null
    }, c.label, React.createElement("span", {
      className: "th-resize",
      onMouseDown: function onMouseDown(e) {
        e.preventDefault();
        e.stopPropagation();
        var cell = e.currentTarget.parentElement;
        rz.current = {
          key: c.key,
          x: e.clientX,
          w: cell.getBoundingClientRect().width
        };
        document.body.style.cursor = "col-resize";
      },
      draggable: false
    }));
  }), React.createElement("div", {
    className: "tc tc-go"
  })), cfg && colPop ? function () {
    var cc = customCols.find(function (c) {
      return c.key === colPop.key;
    });
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "colpop-scrim",
      onClick: function onClick() {
        return setColPop(null);
      }
    }), React.createElement("div", {
      className: "colpop",
      style: {
        left: colPop.x,
        top: colPop.y,
        transform: "translateX(-50%)"
      }
    }, React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        window.__ccAnchorKey = colPop.key;
        setAddColOpen(true);
        setColPop(null);
      }
    }, "\uC0C8 \uC5F4 \uCD94\uAC00"), cc ? React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        setEditCol(cc);
        setColPop(null);
      }
    }, "\uC124\uC815") : null, React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        toggleHide(colPop.key);
        setColPop(null);
      }
    }, hiddenSet.has(colPop.key) ? "표시하기" : "숨기기"), cc ? React.createElement("button", {
      type: "button",
      className: "colpop-item colpop-danger",
      onClick: function onClick() {
        removeCustom(cc.key);
        setColPop(null);
      }
    }, "\uC5F4 \uC0AD\uC81C") : null));
  }() : null, lineRows.length === 0 ? React.createElement("div", {
    className: "t-empty"
  }, "\uD574\uB2F9 \uC870\uAC74\uC5D0 \uC0C1\uC138 \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null, pg.paged.map(function (r) {
    var on = checked.has(r.key);
    return React.createElement("div", {
      key: r.key,
      role: "button",
      tabIndex: 0,
      className: "t-row ".concat(on && editMode ? "is-editing" : ""),
      onClick: function onClick() {
        if (!(on && editMode)) onOpen(r.sale);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter" && !(on && editMode)) {
          e.preventDefault();
          onOpen(r.sale);
        }
      }
    }, React.createElement("div", {
      className: "tc-check"
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(on ? "is-on" : ""),
      "aria-label": "\uC120\uD0DD",
      onClick: function onClick(e) {
        e.stopPropagation();
        toggle(r.key);
      }
    }, on ? I.check : null)), displayCols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: "tc ".concat(c.cls || ""),
        style: c.cls && c.cls.includes("r") ? {
          textAlign: "right"
        } : c.cls && c.cls.includes("c") ? {
          textAlign: "center"
        } : null
      }, cellFor(c, r, on));
    }), React.createElement("div", {
      className: "tc tc-go"
    }, React.createElement("span", {
      className: "go-chev"
    }, I.chevron)));
  }), lineRows.length > 0 ? React.createElement("div", {
    className: "t-row t-foot",
    style: {
      gridTemplateColumns: tmpl
    }
  }, React.createElement("div", {
    className: "tc-check"
  }), displayCols.map(function (c, i) {
    return React.createElement("div", {
      key: c.key,
      className: "tc ".concat(c.cls || ""),
      style: c.cls && c.cls.includes("r") ? {
        textAlign: "right"
      } : null
    }, i === 0 ? React.createElement("span", {
      className: "foot-label"
    }, "\uD569\uACC4 (", lineRows.length, "\uC904)") : footFor(c));
  }), React.createElement("div", {
    className: "tc"
  })) : null, addColOpen ? React.createElement(AddColModal, {
    nextCode: "열추가 " + String.fromCharCode(65 + customCols.length),
    existing: customCols,
    onAdd: function onAdd(c) {
      addCustom(c);
      setAddColOpen(false);
    },
    onClose: function onClose() {
      return setAddColOpen(false);
    }
  }) : null, editCol ? React.createElement(AddColModal, {
    initial: editCol,
    existing: customCols,
    onAdd: function onAdd(c) {
      updateCustom(editCol.key, c);
      setEditCol(null);
    },
    onClose: function onClose() {
      return setEditCol(null);
    }
  }) : null), React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: pg.setPage,
    pos: "is-bot"
  }));
}
function blankLine() {
  return {
    code: "",
    name: "",
    spec: "",
    unit: "",
    qty: "",
    price: "",
    priceF: "",
    tax: "과세",
    memo: "",
    raw: ""
  };
}
var ENTRY_ROWS = 7;
function makeRows(n) {
  return Array.from({
    length: n
  }, blankLine);
}
function evalFormula(expr, vars) {
  try {
    var s = String(expr).slice(1);
    s = s.replace(/수량/g, "(" + (Number(vars.qty) || 0) + ")").replace(/단가/g, "(" + (Number(vars.price) || 0) + ")").replace(/매입가/g, "(" + (Number(vars.cost) || 0) + ")").replace(/금액/g, "(" + (Number(vars.qty) || 0) * (Number(vars.price) || 0) + ")");
    if (!/^[0-9+\-*/().\s]+$/.test(s)) return null;
    var out = Function('"use strict";return (' + s + ')')();
    return typeof out === "number" && isFinite(out) ? Math.round(out) : null;
  } catch (e) {
    return null;
  }
}
function PickerOverlay(_ref16) {
  var title = _ref16.title,
    items = _ref16.items,
    fields = _ref16.fields,
    columns = _ref16.columns,
    initialQuery = _ref16.initialQuery,
    onPick = _ref16.onPick,
    onPickMany = _ref16.onPickMany,
    onNew = _ref16.onNew,
    onClose = _ref16.onClose;
  var _useState71 = useState(initialQuery || ""),
    _useState72 = _slicedToArray(_useState71, 2),
    q = _useState72[0],
    setQ = _useState72[1];
  var _useState73 = useState(initialQuery || ""),
    _useState74 = _slicedToArray(_useState73, 2),
    aq = _useState74[0],
    setAq = _useState74[1];
  var _useState75 = useState(0),
    _useState76 = _slicedToArray(_useState75, 2),
    hi = _useState76[0],
    setHi = _useState76[1];
  var inputRef = useRef(null);
  useEffect(function () {
    setTimeout(function () {
      var _inputRef$current;
      return (_inputRef$current = inputRef.current) === null || _inputRef$current === void 0 ? void 0 : _inputRef$current.focus();
    }, 30);
  }, []);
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
  var list = useMemo(function () {
    var s = aq.trim().toLowerCase();
    if (!s) return items;
    return items.filter(function (it) {
      return fields.some(function (f) {
        return String(it[f] || "").toLowerCase().includes(s);
      });
    });
  }, [aq, items, fields]);
  var bodyRef = React.useRef(null);
  var pg = useNmPage(list, aq);
  var _useState77 = useState(function () {
      return new Map();
    }),
    _useState78 = _slicedToArray(_useState77, 2),
    sel = _useState78[0],
    setSel = _useState78[1];
  var kOf = function kOf(it) {
    return it._key || it.code || it.name;
  };
  var toggleSel = function toggleSel(it) {
    return setSel(function (m) {
      var n = new Map(m);
      var k = kOf(it);
      if (n.has(k)) n.delete(k);else n.set(k, it);
      return n;
    });
  };
  var pageAllOn = !!onPickMany && pg.paged.length > 0 && pg.paged.every(function (it) {
    return sel.has(kOf(it));
  });
  var togglePage = function togglePage() {
    return setSel(function (m) {
      var n = new Map(m);
      if (pageAllOn) pg.paged.forEach(function (it) {
        return n.delete(kOf(it));
      });else pg.paged.forEach(function (it) {
        return n.set(kOf(it), it);
      });
      return n;
    });
  };
  var applySel = function applySel() {
    if (sel.size && onPickMany) onPickMany(Array.from(sel.values()));
  };
  var pl = pg.paged;
  useEffect(function () {
    setHi(0);
  }, [pg.page]);
  useEffect(function () {
    setHi(0);
  }, [aq]);
  var pick = function pick(it) {
    if (it) onPick(it);
  };
  var tmpl = (onPickMany ? "28px " : "") + columns.map(function (c) {
    return c.width || "1fr";
  }).join(" ");
  React.useEffect(function () {
    var el = bodyRef.current && bodyRef.current.querySelector(".pick-opt.is-hi");
    if (el) el.scrollIntoView({
      block: "nearest"
    });
  }, [hi, pg.page]);
  return React.createElement("div", {
    className: "pick-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "pick-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "pick-box pick-box-lg"
  }, React.createElement("header", {
    className: "pick-head"
  }, React.createElement("h3", null, title), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "pick-search"
  }, React.createElement("span", {
    className: "pick-ico"
  }, I.search), React.createElement("input", {
    ref: inputRef,
    value: q,
    onChange: function onChange(e) {
      setQ(e.target.value);
      if (!e.target.value) setAq("");
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHi(function (h) {
          return Math.min(h + 1, pl.length - 1);
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHi(function (h) {
          return Math.max(h - 1, 0);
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
        if (onPickMany && sel.size) applySel();else pick(pl[hi]);
      } else if (e.key === " " && onPickMany && pl[hi] && (e.ctrlKey || !q)) {
        e.preventDefault();
        toggleSel(pl[hi]);
      } else if (e.key === "F2") {
        e.preventDefault();
        onNew && onNew();
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    },
    placeholder: "\uAC80\uC0C9"
  })), React.createElement("div", {
    className: "pick-table"
  }, React.createElement("div", {
    className: "pick-trow pick-thead",
    style: {
      gridTemplateColumns: tmpl
    }
  }, onPickMany ? React.createElement("div", {
    className: "pk-cell pk-chk"
  }, React.createElement("button", {
    type: "button",
    className: "cbx ".concat(pageAllOn ? "is-on" : ""),
    "aria-label": "\uC774 \uD398\uC774\uC9C0 \uC804\uCCB4 \uC120\uD0DD",
    onClick: togglePage
  }, pageAllOn ? I.check : null)) : null, columns.map(function (c) {
    return React.createElement("div", {
      key: c.key,
      className: "pk-cell ".concat(c.align === "right" ? "is-right" : "")
    }, c.label);
  })), React.createElement("div", {
    className: "pick-tbody",
    ref: bodyRef
  }, list.length === 0 ? React.createElement("div", {
    className: "pick-empty"
  }, "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4") : null, pl.map(function (it, i) {
    return React.createElement("button", {
      key: it._key || it.code || it.name,
      type: "button",
      className: "pick-trow pick-opt ".concat(i === hi ? "is-hi" : "", " ").concat(onPickMany && sel.has(kOf(it)) ? "is-sel" : ""),
      style: {
        gridTemplateColumns: tmpl
      },
      onMouseEnter: function onMouseEnter() {
        return setHi(i);
      },
      onClick: function onClick() {
        return pick(it);
      }
    }, onPickMany ? React.createElement("div", {
      className: "pk-cell pk-chk",
      onClick: function onClick(e) {
        e.stopPropagation();
        toggleSel(it);
      }
    }, React.createElement("span", {
      className: "cbx ".concat(sel.has(kOf(it)) ? "is-on" : "")
    }, sel.has(kOf(it)) ? I.check : null)) : null, columns.map(function (c) {
      var _it$c$key;
      return React.createElement("div", {
        key: c.key,
        className: "pk-cell ".concat(c.align === "right" ? "is-right" : "", " ").concat(c.strong ? "is-strong" : "", " ").concat(c.mono ? "is-mono" : "")
      }, c.fmt ? c.fmt(it[c.key]) : (_it$c$key = it[c.key]) !== null && _it$c$key !== void 0 ? _it$c$key : "—");
    }));
  }))), React.createElement("footer", {
    className: "pick-foot"
  }, onNew ? React.createElement("button", {
    type: "button",
    className: "pick-new pick-new-l",
    onClick: onNew
  }, "+ \uC2E0\uADDC ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F2")) : null, React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: function onPage(n) {
      pg.setPage(n);
      setTimeout(function () {
        var el = document.querySelector(".pick-tbody");
        if (el) el.scrollTop = 0;
      }, 0);
    },
    pos: "is-pick"
  }), React.createElement("span", {
    className: "pick-foot-cnt"
  }, list.length, "\uAC74", onPickMany && sel.size ? React.createElement("b", {
    className: "pick-selcnt"
  }, " \xB7 ", sel.size, "\uAC1C \uC120\uD0DD") : null, " \xB7 \u2191\u2193 \uC774\uB3D9 \xB7 Enter ", onPickMany && sel.size ? "적용" : "선택", onNew ? " · F2 신규" : ""), onPickMany ? React.createElement("button", {
    type: "button",
    className: "pick-apply",
    disabled: !sel.size,
    onClick: applySel
  }, "\uC801\uC6A9", sel.size ? " " + sel.size : "") : null)));
}
function AddColModal(_ref17) {
  var nextCode = _ref17.nextCode,
    initial = _ref17.initial,
    _ref17$existing = _ref17.existing,
    existing = _ref17$existing === void 0 ? [] : _ref17$existing,
    onAdd = _ref17.onAdd,
    onClose = _ref17.onClose;
  var _useState79 = useState(initial ? initial.label || "" : ""),
    _useState80 = _slicedToArray(_useState79, 2),
    label = _useState80[0],
    setLabel = _useState80[1];
  var _useState81 = useState(initial ? initial.type || "source" : "source"),
    _useState82 = _slicedToArray(_useState81, 2),
    type = _useState82[0],
    setType = _useState82[1];
  var _useState83 = useState(initial ? initial.formula || "" : ""),
    _useState84 = _slicedToArray(_useState83, 2),
    formula = _useState84[0],
    setFormula = _useState84[1];
  var _useState85 = useState(initial ? initial.source || "품목코드" : "품목코드"),
    _useState86 = _slicedToArray(_useState85, 2),
    source = _useState86[0],
    setSource = _useState86[1];
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [onClose]);
  var submit = function submit(e) {
    e.preventDefault();
    if (!label.trim()) return;
    onAdd({
      label: label.trim(),
      type: type,
      formula: formula.trim(),
      source: source,
      srcCat: srcCat
    });
  };
  var TYPES = [["source", "정보불러오기"], ["formula", "계산식"], ["date", "일자"], ["text", "문자"], ["money", "금액"]];
  var SOURCE_FIELDS = {
    "품목": ["품목코드", "품목명", "규격", "단위", "매입가", "판매가", "재고"],
    "거래처": ["거래처명", "대표자", "사업자번호", "전화번호", "주소"],
    "재고": ["현재고", "안전재고", "입고예정", "창고위치", "최근입고일"]
  };
  var FIELDS = ["품목", "거래처", "재고"];
  var _useState87 = useState(initial && initial.srcCat ? initial.srcCat : "품목"),
    _useState88 = _slicedToArray(_useState87, 2),
    srcCat = _useState88[0],
    setSrcCat = _useState88[1];
  var pickField = function pickField(f) {
    setType("source");
    setSrcCat(f);
    var first = SOURCE_FIELDS[f][0];
    setSource(first);
    if (!label.trim()) setLabel(first);
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 80
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal modal-newitem modal-addcol",
    onSubmit: submit
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("div", {
    className: "addcol-code-badge"
  }, initial ? initial.code || "열 설정" : nextCode || "열 추가"), React.createElement("input", {
    className: "modal-title-input",
    value: label,
    onChange: function onChange(e) {
      return setLabel(e.target.value);
    },
    placeholder: "\uC5F4 \uC774\uB984"
  })), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "addcol-cols"
  }, React.createElement("div", {
    className: "ni-body"
  }, React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC720\uD615"), React.createElement("div", {
    className: "seg seg-sm",
    style: {
      alignSelf: "flex-start",
      flexWrap: "wrap"
    }
  }, TYPES.map(function (_ref18) {
    var _ref19 = _slicedToArray(_ref18, 2),
      v = _ref19[0],
      ko = _ref19[1];
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "seg-item ".concat(type === v ? "is-on" : ""),
      onClick: function onClick() {
        return setType(v);
      }
    }, ko);
  }))), React.createElement("div", {
    className: "addcol-divider"
  }, React.createElement("span", null, "\uB610\uB294 \uAE30\uC874 \uC815\uBCF4\uC5D0\uC11C \uAC00\uC838\uC624\uAE30")), React.createElement("div", {
    className: "fld",
    style: {
      marginTop: 4
    }
  }, React.createElement("div", {
    className: "field-chips"
  }, FIELDS.map(function (f) {
    return React.createElement("button", {
      key: f,
      type: "button",
      className: "field-chip ".concat(type === "source" && srcCat === f ? "is-on" : ""),
      onClick: function onClick() {
        return pickField(f);
      }
    }, f);
  }))), type === "formula" ? React.createElement("label", {
    className: "fld",
    style: {
      marginTop: 12
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uACC4\uC0B0\uC2DD"), React.createElement("input", {
    className: "fld-input is-mono",
    value: formula,
    onChange: function onChange(e) {
      return setFormula(e.target.value);
    }
  })) : type === "source" ? React.createElement("label", {
    className: "fld",
    style: {
      marginTop: 12
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, srcCat, " \uD56D\uBAA9 \uC120\uD0DD"), React.createElement("div", {
    className: "fld-wrap fld-select"
  }, React.createElement("select", {
    className: "fld-input",
    value: source,
    onChange: function onChange(e) {
      setSource(e.target.value);
      if (!label.trim()) setLabel(e.target.value);
    }
  }, (SOURCE_FIELDS[srcCat] || []).map(function (o) {
    return React.createElement("option", {
      key: o
    }, o);
  }))), React.createElement("span", {
    className: "fld-hint",
    style: {
      marginTop: 4
    }
  }, srcCat, " \uD14C\uC774\uBE14\uC758 \uAC12\uC744 \uC790\uB3D9\uC73C\uB85C \uBD88\uB7EC\uC635\uB2C8\uB2E4.")) : null), React.createElement("aside", {
    className: "addcol-existing"
  }, React.createElement("div", {
    className: "ae-h"
  }, "\uCD94\uAC00\uB41C \uC5F4", existing.length ? " · " + existing.length + "개" : ""), existing.length === 0 ? React.createElement("div", {
    className: "ae-empty"
  }, "\uC544\uC9C1 \uCD94\uAC00\uD55C \uC5F4\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.") : React.createElement("div", {
    className: "ae-list"
  }, existing.map(function (c) {
    return React.createElement("div", {
      key: c.key || c.code,
      className: "ae-item ".concat(initial && c.key === initial.key ? "is-cur" : "")
    }, React.createElement("span", {
      className: "ae-code"
    }, c.code || "열"), React.createElement("span", {
      className: "ae-name"
    }, c.label), React.createElement("span", {
      className: "ae-type"
    }, {
      source: "정보",
      formula: "계산식",
      date: "일자",
      text: "문자",
      money: "금액"
    }[c.type] || c.type));
  })))), React.createElement("footer", {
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
    className: "btn-primary"
  }, "\uC800\uC7A5 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))))));
}
function SalesEntryModal(_ref20) {
  var open = _ref20.open,
    initial = _ref20.initial,
    onSave = _ref20.onSave,
    onDelete = _ref20.onDelete,
    onMap = _ref20.onMap,
    resolvePartnerItems = _ref20.resolvePartnerItems,
    records = _ref20.records,
    _ref20$customCols = _ref20.customCols,
    customCols = _ref20$customCols === void 0 ? [] : _ref20$customCols,
    onAddCol = _ref20.onAddCol,
    onRemoveCol = _ref20.onRemoveCol,
    onReorderCol = _ref20.onReorderCol,
    onRenameCol = _ref20.onRenameCol,
    onUpdateCol = _ref20.onUpdateCol,
    onRevertEntryCols = _ref20.onRevertEntryCols,
    onClose = _ref20.onClose;
  var _useState89 = useState(false),
    _useState90 = _slicedToArray(_useState89, 2),
    delPrompt = _useState90[0],
    setDelPrompt = _useState90[1];
  var _useState91 = useState(false),
    _useState92 = _slicedToArray(_useState91, 2),
    colModal = _useState92[0],
    setColModal = _useState92[1];
  var _useState93 = useState(null),
    _useState94 = _slicedToArray(_useState93, 2),
    editCol = _useState94[0],
    setEditCol = _useState94[1];
  var _useState95 = useState(false),
    _useState96 = _slicedToArray(_useState95, 2),
    cfgOpen = _useState96[0],
    setCfgOpen = _useState96[1];
  var _useState97 = useState(null),
    _useState98 = _slicedToArray(_useState97, 2),
    colPop = _useState98[0],
    setColPop = _useState98[1];
  var _useState99 = useState(null),
    _useState100 = _slicedToArray(_useState99, 2),
    colPopX = _useState100[0],
    setColPopX = _useState100[1];
  var dragCol = useRef(null);
  var draftSnap = useRef(null);
  var BASE_COLS = [{
    key: "name",
    w: "220px"
  }, {
    key: "spec",
    w: "80px"
  }, {
    key: "unit",
    w: "56px"
  }, {
    key: "qty",
    w: "64px"
  }, {
    key: "price",
    w: "100px"
  }, {
    key: "supply",
    w: "110px"
  }, {
    key: "vat",
    w: "100px"
  }, {
    key: "memo",
    w: "180px"
  }];
  var allCols = [].concat(_toConsumableArray(BASE_COLS), _toConsumableArray(customCols.map(function (c) {
    return {
      key: c.key,
      w: "96px"
    };
  })));
  var widthOf = function widthOf(k) {
    return colWidths[k] ? colWidths[k] + "px" : (allCols.find(function (c) {
      return c.key === k;
    }) || {}).w || "100px";
  };
  var _useState101 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.entryColWidths.v1")) || {};
      } catch (e) {
        return {};
      }
    }),
    _useState102 = _slicedToArray(_useState101, 2),
    colWidths = _useState102[0],
    setColWidths = _useState102[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.entryColWidths.v1", JSON.stringify(colWidths));
    } catch (e) {}
  }, [colWidths]);
  var wz = useRef(null);
  useEffect(function () {
    var move = function move(e) {
      if (!wz.current) return;
      var _wz$current = wz.current,
        key = _wz$current.key,
        x = _wz$current.x,
        w = _wz$current.w;
      setColWidths(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, key, Math.max(48, w + (e.clientX - x))));
      });
    };
    var up = function up() {
      wz.current = null;
      document.body.style.cursor = "";
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, []);
  var startColResize = function startColResize(e, key) {
    e.preventDefault();
    e.stopPropagation();
    var cell = e.currentTarget.parentElement;
    wz.current = {
      key: key,
      x: e.clientX,
      w: cell.getBoundingClientRect().width
    };
    document.body.style.cursor = "col-resize";
  };
  var _useState103 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.sales.entryColOrder.v1"));
        return Array.isArray(v) ? v : null;
      } catch (e) {
        return null;
      }
    }),
    _useState104 = _slicedToArray(_useState103, 2),
    colOrder = _useState104[0],
    setColOrder = _useState104[1];
  var orderedKeys = function () {
    var valid = allCols.map(function (c) {
      return c.key;
    });
    var base = (colOrder || []).filter(function (k) {
      return valid.includes(k);
    });
    var _iterator3 = _createForOfIteratorHelper(valid),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var k = _step3.value;
        if (!base.includes(k)) base.push(k);
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    return base;
  }();
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.entryColOrder.v1", JSON.stringify(orderedKeys));
    } catch (e) {}
  }, [colOrder, customCols.length]);
  var _useState105 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.sales.hdrFields.v1"));
        return Array.isArray(v) ? v : [];
      } catch (e) {
        return [];
      }
    }),
    _useState106 = _slicedToArray(_useState105, 2),
    hdrFields = _useState106[0],
    setHdrFields = _useState106[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.hdrFields.v1", JSON.stringify(hdrFields));
    } catch (e) {}
  }, [hdrFields]);
  var _useState107 = useState(false),
    _useState108 = _slicedToArray(_useState107, 2),
    hdrAddOpen = _useState108[0],
    setHdrAddOpen = _useState108[1];
  var addHdrField = function addHdrField() {
    return setHdrAddOpen(true);
  };
  var hdrLk = useCcLookup({
    fldMeta: Object.fromEntries(hdrFields.filter(function (f) {
      return f.type === "lookup";
    }).map(function (f) {
      return [f.key, {
        srcCat: f.srcCat || f.label
      }];
    })),
    setValue: function setValue(k, v) {
      return setForm(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          hdr: _objectSpread(_objectSpread({}, p.hdr || {}), {}, _defineProperty({}, k, v))
        });
      });
    }
  });
  var CcAddCol = window.CcAddColModal;
  var setHdrVal = function setHdrVal(k, v) {
    return setForm(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        hdr: _objectSpread(_objectSpread({}, p.hdr || {}), {}, _defineProperty({}, k, v))
      });
    });
  };
  var removeHdrField = function removeHdrField(key) {
    return setHdrFields(function (prev) {
      return prev.filter(function (f) {
        return f.key !== key;
      });
    });
  };
  var _useState109 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.sales.gridMeta.v1"));
        return v && _typeof(v) === "object" ? v : {};
      } catch (e) {
        return {};
      }
    }),
    _useState110 = _slicedToArray(_useState109, 2),
    gridMeta = _useState110[0],
    setGridMeta = _useState110[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.gridMeta.v1", JSON.stringify(gridMeta));
    } catch (e) {}
  }, [gridMeta]);
  var _useState111 = useState(null),
    _useState112 = _slicedToArray(_useState111, 2),
    gridMenu = _useState112[0],
    setGridMenu = _useState112[1];
  var _useState113 = useState(null),
    _useState114 = _slicedToArray(_useState113, 2),
    gridCfgFor = _useState114[0],
    setGridCfgFor = _useState114[1];
  var gLabel = function gLabel(k, d) {
    return gridMeta[k] && gridMeta[k].label || d;
  };
  var gHid = function gHid(k) {
    return !!(gridMeta[k] && gridMeta[k].hide);
  };
  useEffect(function () {
    if (!gridMenu) return;
    var fn = function fn() {
      return setGridMenu(null);
    };
    window.addEventListener("mousedown", fn);
    return function () {
      return window.removeEventListener("mousedown", fn);
    };
  }, [gridMenu]);
  var _useState115 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.sales.gridOrder.v1"));
        return Array.isArray(v) ? v : null;
      } catch (e) {
        return null;
      }
    }),
    _useState116 = _slicedToArray(_useState115, 2),
    gridOrder = _useState116[0],
    setGridOrder = _useState116[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.gridOrder.v1", JSON.stringify(gridOrder));
    } catch (e) {}
  }, [gridOrder]);
  var gridDrag = useRef(null);
  var gridKeys = function () {
    var base = ["date", "partner", "mgr"].concat(_toConsumableArray(hdrFields.map(function (f) {
      return f.key;
    })));
    if (!gridOrder) return base;
    var kept = gridOrder.filter(function (k) {
      return base.includes(k);
    });
    base.forEach(function (k) {
      if (!kept.includes(k)) kept.push(k);
    });
    return kept;
  }();
  var orderOf = function orderOf(key) {
    var i = gridKeys.indexOf(key);
    return i < 0 ? 50 : i;
  };
  var moveGrid = function moveGrid(from, to) {
    if (from === to) return;
    var a = gridKeys.slice();
    var fi = a.indexOf(from),
      ti = a.indexOf(to);
    if (fi < 0 || ti < 0) return;
    a.splice(ti, 0, a.splice(fi, 1)[0]);
    setGridOrder(a);
  };
  var fldDrag = function fldDrag(key) {
    return cfgOpen ? {
      draggable: true,
      onDragStart: function onDragStart() {
        gridDrag.current = key;
      },
      onDragOver: function onDragOver(e) {
        return e.preventDefault();
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        moveGrid(gridDrag.current, key);
        gridDrag.current = null;
      }
    } : {};
  };
  var gridCell = function gridCell(k, label) {
    return cfgOpen ? {
      "data-fk": k,
      onMouseDown: function onMouseDown(e) {
        e.stopPropagation();
        setGridMenu(function (m) {
          return m && m.key === k ? null : {
            key: k,
            label: label
          };
        });
      }
    } : {
      "data-fk": k
    };
  };
  var GridMenu = function GridMenu(_ref21) {
    var k = _ref21.k,
      label = _ref21.label;
    return cfgOpen && gridMenu && gridMenu.key === k ? React.createElement("div", {
      className: "fld-menu",
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      }
    }, React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        var hf = hdrFields.find(function (f) {
          return f.key === k;
        });
        setGridMenu(null);
        setGridCfgFor({
          key: k,
          initial: hf ? _objectSpread({}, hf) : {
            label: gLabel(k, label),
            dflt: (gridMeta[k] || {}).dflt || ""
          }
        });
      }
    }, "\uC124\uC815"), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        setGridMenu(null);
        addHdrField();
      }
    }, "\uD56D\uBAA9 \uCD94\uAC00"), MOBILE_FIXED.includes(k) ? null : React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        setGridMenu(null);
        toggleMobile(k);
      }
    }, mobileHidden.includes(k) ? "휴대폰에서 보이기" : "휴대폰에서 숨기기"), React.createElement("button", {
      type: "button",
      className: "is-danger",
      onClick: function onClick() {
        setGridMenu(null);
        if (hdrFields.find(function (f) {
          return f.key === k;
        })) removeHdrField(k);else setGridMeta(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, _objectSpread(_objectSpread({}, p[k] || {}), {}, {
            hide: true
          })));
        });
      }
    }, "\uC0AD\uC81C")) : null;
  };
  var _useState117 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.sales.mobileHidden.v1"));
        return Array.isArray(v) ? v : [];
      } catch (e) {
        return [];
      }
    }),
    _useState118 = _slicedToArray(_useState117, 2),
    mobileHidden = _useState118[0],
    setMobileHidden = _useState118[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.mobileHidden.v1", JSON.stringify(mobileHidden));
    } catch (e) {}
  }, [mobileHidden]);
  var toggleMobile = function toggleMobile(k) {
    return setMobileHidden(function (p) {
      return p.includes(k) ? p.filter(function (x) {
        return x !== k;
      }) : [].concat(_toConsumableArray(p), [k]);
    });
  };
  var MOBILE_FIXED = ["partner", "name", "qty", "price"];
  var _useState119 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.sales.entryHidden.v1"));
        return Array.isArray(v) ? v : [];
      } catch (e) {
        return [];
      }
    }),
    _useState120 = _slicedToArray(_useState119, 2),
    hiddenCols = _useState120[0],
    setHiddenCols = _useState120[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.entryHidden.v1", JSON.stringify(hiddenCols));
    } catch (e) {}
  }, [hiddenCols]);
  var isHid = function isHid(k) {
    return hiddenCols.includes(k);
  };
  var toggleHide = function toggleHide(k) {
    return setHiddenCols(function (prev) {
      return prev.includes(k) ? prev.filter(function (x) {
        return x !== k;
      }) : [].concat(_toConsumableArray(prev), [k]);
    });
  };
  var visibleKeys = orderedKeys.filter(function (k) {
    return !isHid(k);
  });
  var effKeys = cfgOpen ? orderedKeys : visibleKeys;
  var ord = function ord(k) {
    return effKeys.indexOf(k) + 1;
  };
  var cs = function cs(k) {
    return {
      order: ord(k),
      display: !cfgOpen && isHid(k) ? "none" : undefined,
      opacity: cfgOpen && isHid(k) ? 0.4 : undefined
    };
  };
  var _useState121 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.baseLabels.v1")) || {};
      } catch (e) {
        return {};
      }
    }),
    _useState122 = _slicedToArray(_useState121, 2),
    baseLabels = _useState122[0],
    setBaseLabels = _useState122[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.baseLabels.v1", JSON.stringify(baseLabels));
    } catch (e) {}
  }, [baseLabels]);
  var COL_LABELS = {
    code: "품목코드",
    name: "품목명",
    spec: "규격",
    unit: "단위",
    qty: "수량",
    price: "단가",
    supply: "공급가액",
    vat: "부가세",
    memo: "메모"
  };
  var labelOf = function labelOf(k) {
    return baseLabels[k] || COL_LABELS[k] || (customCols.find(function (c) {
      return c.key === k;
    }) || {}).label || k;
  };
  var renameAny = function () {
    var _renameAny = _asyncToGenerator(_regenerator().m(function _callee2(k) {
      var nv;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return nmPrompt({
              title: "열 이름 수정",
              message: "새 이름을 입력하세요.",
              value: labelOf(k),
              confirmLabel: "변경"
            });
          case 1:
            nv = _context2.v;
            if (!(!nv || !nv.trim())) {
              _context2.n = 2;
              break;
            }
            return _context2.a(2);
          case 2:
            if (customCols.find(function (c) {
              return c.key === k;
            })) {
              if (onRenameCol) onRenameCol(k, nv.trim());
            } else setBaseLabels(function (p) {
              return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, nv.trim()));
            });
          case 3:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    function renameAny(_x) {
      return _renameAny.apply(this, arguments);
    }
    return renameAny;
  }();
  var _useState123 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.entryViews.v1")) || [];
      } catch (e) {
        return [];
      }
    }),
    _useState124 = _slicedToArray(_useState123, 2),
    entryViews = _useState124[0],
    setEntryViews = _useState124[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.entryViews.v1", JSON.stringify(entryViews));
    } catch (e) {}
  }, [entryViews]);
  var _useState125 = useState(null),
    _useState126 = _slicedToArray(_useState125, 2),
    activeEntryView = _useState126[0],
    setActiveEntryView = _useState126[1];
  var _useState127 = useState(false),
    _useState128 = _slicedToArray(_useState127, 2),
    entrySaveOpen = _useState128[0],
    setEntrySaveOpen = _useState128[1];
  var _useState129 = useState(false),
    _useState130 = _slicedToArray(_useState129, 2),
    entryDonePrompt = _useState130[0],
    setEntryDonePrompt = _useState130[1];
  var _useState131 = useState(null),
    _useState132 = _slicedToArray(_useState131, 2),
    entryRenameCode = _useState132[0],
    setEntryRenameCode = _useState132[1];
  var _useState133 = useState(null),
    _useState134 = _slicedToArray(_useState133, 2),
    entryOverwriteCode = _useState134[0],
    setEntryOverwriteCode = _useState134[1];
  var _useState135 = useState(null),
    _useState136 = _slicedToArray(_useState135, 2),
    entryDeleteCode = _useState136[0],
    setEntryDeleteCode = _useState136[1];
  var captureEntryConfig = function captureEntryConfig() {
    return {
      colOrder: colOrder ? _toConsumableArray(colOrder) : null,
      hiddenCols: _toConsumableArray(hiddenCols),
      baseLabels: _objectSpread({}, baseLabels),
      colWidths: _objectSpread({}, colWidths),
      hdrFields: hdrFields.map(function (f) {
        return _objectSpread({}, f);
      }),
      gridOrder: gridOrder ? _toConsumableArray(gridOrder) : null,
      enterSeq: _toConsumableArray(enterSeq),
      enterSkip: _toConsumableArray(enterSkip),
      customCols: customCols.map(function (c) {
        return _objectSpread({}, c);
      })
    };
  };
  var saveNewEntryView = function saveNewEntryView() {
    return setEntrySaveOpen(true);
  };
  var confirmSaveNewEntry = function confirmSaveNewEntry(name) {
    var code = nextViewCode(entryViews);
    setEntryViews(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        code: code,
        name: name,
        config: captureEntryConfig()
      }]);
    });
    setActiveEntryView(code);
    setEntrySaveOpen(false);
    showToast(code + " \"" + name + "\" \uD654\uBA74\uC744 \uC800\uC7A5\uD588\uC5B4\uC694");
  };
  var applyEntryView = function applyEntryView(code) {
    var v = entryViews.find(function (x) {
      return x.code === code;
    });
    if (!v) return;
    var c = v.config || {};
    setColOrder(c.colOrder || null);
    setHiddenCols(c.hiddenCols || []);
    setBaseLabels(c.baseLabels || {});
    setColWidths(c.colWidths || {});
    setHdrFields(c.hdrFields || []);
    if (c.gridOrder !== undefined) setGridOrder(c.gridOrder);
    if (c.enterSeq) setEnterSeq(c.enterSeq);
    setEnterSkip(c.enterSkip || []);
    if (onRevertEntryCols) onRevertEntryCols(c.customCols || []);
    setActiveEntryView(code);
    showToast(code + " \"" + v.name + "\" \uD654\uBA74\uC744 \uC801\uC6A9\uD588\uC5B4\uC694", "info");
  };
  var overwriteEntryView = function overwriteEntryView(code) {
    return setEntryOverwriteCode(code);
  };
  var confirmOverwriteEntry = function confirmOverwriteEntry() {
    var code = entryOverwriteCode;
    var v = entryViews.find(function (x) {
      return x.code === code;
    });
    setEntryViews(function (prev) {
      return prev.map(function (x) {
        return x.code === code ? _objectSpread(_objectSpread({}, x), {}, {
          config: captureEntryConfig()
        }) : x;
      });
    });
    setActiveEntryView(code);
    setEntryOverwriteCode(null);
    showToast(code + (v ? " \"" + v.name + "\"" : "") + " \uD654\uBA74\uC744 \uD604\uC7AC \uC0C1\uD0DC\uB85C \uAC31\uC2E0\uD588\uC5B4\uC694");
  };
  var renameEntryView = function renameEntryView(code) {
    return setEntryRenameCode(code);
  };
  var confirmRenameEntry = function confirmRenameEntry(name) {
    setEntryViews(function (prev) {
      return prev.map(function (v) {
        return v.code === entryRenameCode ? _objectSpread(_objectSpread({}, v), {}, {
          name: name
        }) : v;
      });
    });
    setEntryRenameCode(null);
    showToast("\uD654\uBA74 \uC774\uB984\uC744 \uBCC0\uACBD\uD588\uC5B4\uC694", "info");
  };
  var deleteEntryView = function deleteEntryView(code) {
    return setEntryDeleteCode(code);
  };
  var confirmDeleteEntry = function confirmDeleteEntry() {
    var code = entryDeleteCode;
    var v = entryViews.find(function (x) {
      return x.code === code;
    });
    setEntryViews(function (prev) {
      return prev.filter(function (x) {
        return x.code !== code;
      });
    });
    setActiveEntryView(function (a) {
      return a === code ? null : a;
    });
    setEntryDeleteCode(null);
    showToast(code + (v ? " \"" + v.name + "\"" : "") + " \uD654\uBA74\uC744 \uC0AD\uC81C\uD588\uC5B4\uC694", "info");
  };
  var reorderCol = function reorderCol(fromK, toK) {
    if (fromK === toK) return;
    var next = orderedKeys.slice();
    var fi = next.indexOf(fromK),
      ti = next.indexOf(toK);
    if (fi < 0 || ti < 0) return;
    next.splice(ti, 0, next.splice(fi, 1)[0]);
    setColOrder(next);
  };
  var colDrag = function colDrag(key) {
    return {
      draggable: cfgOpen,
      onClick: cfgOpen ? function (e) {
        e.stopPropagation();
        if (colPop === key) {
          setColPop(null);
          return;
        }
        var cell = e.currentTarget;
        var wrap = cell.closest(".eltab");
        var left = cell.getBoundingClientRect().left - (wrap ? wrap.getBoundingClientRect().left : 0);
        setColPopX(left + cell.getBoundingClientRect().width / 2);
        setColPop(key);
      } : undefined,
      onDragStart: function onDragStart() {
        dragCol.current = key;
      },
      onDragOver: function onDragOver(e) {
        e.preventDefault();
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        if (dragCol.current) reorderCol(dragCol.current, key);
        dragCol.current = null;
      },
      onDragEnd: function onDragEnd() {
        dragCol.current = null;
      }
    };
  };
  var widthFr = function widthFr(k) {
    var w = widthOf(k);
    var m = String(w).match(/(\d+(?:\.\d+)?)/);
    var n = m ? parseFloat(m[1]) : 100;
    return "minmax(" + Math.min(n, 52) + "px, " + n / 10 + "fr)";
  };
  var gridTmpl = "36px " + effKeys.map(widthFr).join(" ");
  var calcCustom = function calcCustom(col, l) {
    if (col.type === "formula") {
      var v = evalFormula("=" + (col.formula || ""), {
        qty: l.qty,
        price: l.price,
        cost: 0
      });
      return v == null ? "" : _fmt(v);
    }
    if (col.type === "source") {
      var it = ITEM_MASTER.find(function (x) {
        return l.code && x.code === l.code || l.name && x.name === l.name;
      });
      if (!it) return "";
      if (col.source === "매입가") {
        var r = recentOf(l);
        return r.length ? _fmt(r[0].price) : "";
      }
      if (col.source === "판매가") return _fmt(it.price);
      if (col.source === "규격") return it.spec || "";
      if (col.source === "단위") return l.unit || "";
      if (col.source === "품목코드") return l.code || it.code || "";
      if (col.source === "품목명") return l.name || it.name || "";
      if (col.source === "최근 거래처") {
        var _r = recentOf(l);
        return _r.length ? _r[0].partner : "";
      }
      return "";
    }
    return l.custom && l.custom[col.key] || col.dflt || "";
  };
  var _useState137 = useState({
      date: TODAY,
      partner: "",
      mgr: "",
      status: "완료",
      lines: makeRows(ENTRY_ROWS)
    }),
    _useState138 = _slicedToArray(_useState137, 2),
    form = _useState138[0],
    setForm = _useState138[1];
  var _useState139 = useState(""),
    _useState140 = _slicedToArray(_useState139, 2),
    err = _useState140[0],
    setErr = _useState140[1];
  var _useState141 = useState(""),
    _useState142 = _slicedToArray(_useState141, 2),
    errKey = _useState142[0],
    setErrKey = _useState142[1];
  var _useState143 = useState(false),
    _useState144 = _slicedToArray(_useState143, 2),
    savePrompt = _useState144[0],
    setSavePrompt = _useState144[1];
  var _useState145 = useState(null),
    _useState146 = _slicedToArray(_useState145, 2),
    picker = _useState146[0],
    setPicker = _useState146[1];
  var _useState147 = useState(null),
    _useState148 = _slicedToArray(_useState147, 2),
    activeRow = _useState148[0],
    setActiveRow = _useState148[1];
  var _useState149 = useState(null),
    _useState150 = _slicedToArray(_useState149, 2),
    nameFocusRow = _useState150[0],
    setNameFocusRow = _useState150[1];
  var _useState151 = useState("buy"),
    _useState152 = _slicedToArray(_useState151, 2),
    priceMode = _useState152[0],
    setPriceMode = _useState152[1];
  var _useState153 = useState(false),
    _useState154 = _slicedToArray(_useState153, 2),
    recHidden = _useState154[0],
    setRecHidden = _useState154[1];
  var _useState155 = useState(false),
    _useState156 = _slicedToArray(_useState155, 2),
    closeAsk = _useState156[0],
    setCloseAsk = _useState156[1];
  var PANEL_BASE = COL_STORAGE_KEY.replace(".columns.v5", "");
  var panelApi = usePanels(PANEL_BASE + ".panels.v2", PANEL_BASE + ".panelFields.v1");
  var _useState157 = useState(null),
    _useState158 = _slicedToArray(_useState157, 2),
    panelPickFor = _useState158[0],
    setPanelPickFor = _useState158[1];
  var _useState159 = useState(null),
    _useState160 = _slicedToArray(_useState159, 2),
    panelNameFor = _useState160[0],
    setPanelNameFor = _useState160[1];
  var renamePanelPrompt = function renamePanelPrompt(id, cur) {
    return setPanelNameFor({
      mode: "rename",
      id: id,
      name: cur || ""
    });
  };
  var _useState161 = useState(null),
    _useState162 = _slicedToArray(_useState161, 2),
    newItem = _useState162[0],
    setNewItem = _useState162[1];
  var _useState163 = useState(null),
    _useState164 = _slicedToArray(_useState163, 2),
    newPartner = _useState164[0],
    setNewPartner = _useState164[1];
  var _useState165 = useState(null),
    _useState166 = _slicedToArray(_useState165, 2),
    newMgr = _useState166[0],
    setNewMgr = _useState166[1];
  var WIN_BASE = COL_STORAGE_KEY.replace(".columns.v5", "");
  var WIDTH_KEY = WIN_BASE + ".entryW";
  var POS_KEY = WIN_BASE + ".entryPos";
  var LOCK_KEY = WIN_BASE + ".winLock";
  var readNum = function readNum(k) {
    try {
      var v = localStorage.getItem(k);
      return v == null ? null : Number(v);
    } catch (e) {
      return null;
    }
  };
  var readPos = function readPos() {
    try {
      return JSON.parse(localStorage.getItem(POS_KEY));
    } catch (e) {
      return null;
    }
  };
  var readLock = function readLock() {
    try {
      return localStorage.getItem(LOCK_KEY) === "1";
    } catch (e) {
      return false;
    }
  };
  var _useState167 = useState(false),
    _useState168 = _slicedToArray(_useState167, 2),
    winLocked = _useState168[0],
    setWinLocked = _useState168[1];
  var _useState169 = useState(function () {
      var v = readNum(WIDTH_KEY);
      return v == null ? 860 : v;
    }),
    _useState170 = _slicedToArray(_useState169, 2),
    width = _useState170[0],
    setWidth = _useState170[1];
  var _useState171 = useState(function () {
      return readPos() || {
        x: 0,
        y: 0
      };
    }),
    _useState172 = _slicedToArray(_useState171, 2),
    winPos = _useState172[0],
    setWinPos = _useState172[1];
  var resizing = useRef(null);
  var saveWin = function saveWin(w, p) {
    try {
      localStorage.setItem(WIDTH_KEY, String(w));
      localStorage.setItem(POS_KEY, JSON.stringify(p));
      localStorage.setItem(LOCK_KEY, "1");
    } catch (e) {}
  };
  var clearWin = function clearWin() {
    try {
      localStorage.removeItem(WIDTH_KEY);
      localStorage.removeItem(POS_KEY);
      localStorage.removeItem(LOCK_KEY);
    } catch (e) {}
  };
  var ENTER_KEY = WIN_BASE + ".enterSeq";
  var readEnter = function readEnter() {
    try {
      var v = JSON.parse(localStorage.getItem(ENTER_KEY));
      if (Array.isArray(v) && v.length) return v;
    } catch (e) {}
    return ["name", "spec", "qty", "price", "memo"];
  };
  var _useState173 = useState(readEnter),
    _useState174 = _slicedToArray(_useState173, 2),
    enterSeq = _useState174[0],
    setEnterSeq = _useState174[1];
  var SKIP_KEY = WIN_BASE + ".enterSkip";
  var _useState175 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem(SKIP_KEY));
        if (Array.isArray(v)) return v;
      } catch (e) {}
      return [];
    }),
    _useState176 = _slicedToArray(_useState175, 2),
    enterSkip = _useState176[0],
    setEnterSkip = _useState176[1];
  useEffect(function () {
    try {
      localStorage.setItem(SKIP_KEY, JSON.stringify(enterSkip));
    } catch (e) {}
  }, [enterSkip]);
  var enterDrag = useRef(null);
  useEffect(function () {
    try {
      localStorage.setItem(ENTER_KEY, JSON.stringify(enterSeq));
    } catch (e) {}
  }, [enterSeq]);
  var onWinDragDown = function onWinDragDown(e) {
    if (e.target.closest("button, input, select, textarea, .th-resize, .entry-resize, kbd, .vpm, .cfg-wrap, .win-tools")) return;
    var st = {
      sx: e.clientX,
      sy: e.clientY,
      ox: winPos.x,
      oy: winPos.y
    };
    var last = {
      x: st.ox,
      y: st.oy
    };
    var move = function move(ev) {
      last = {
        x: st.ox + ev.clientX - st.sx,
        y: st.oy + ev.clientY - st.sy
      };
      setWinPos(last);
    };
    var _up = function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", _up);
      if (winLocked) saveWin(width, last);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", _up);
  };
  var onWinBtnDown = function onWinBtnDown(e) {
    e.preventDefault();
    e.stopPropagation();
    var st = {
      sx: e.clientX,
      sy: e.clientY,
      ox: winPos.x,
      oy: winPos.y
    };
    var moved = false;
    var last = {
      x: st.ox,
      y: st.oy
    };
    var move = function move(ev) {
      if (Math.abs(ev.clientX - st.sx) + Math.abs(ev.clientY - st.sy) > 4) moved = true;
      last = {
        x: st.ox + ev.clientX - st.sx,
        y: st.oy + ev.clientY - st.sy
      };
      setWinPos(last);
    };
    var _up2 = function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", _up2);
      if (!moved) {
        setWinLocked(function (p) {
          var n = !p;
          if (n) saveWin(width, last);
          return n;
        });
      } else if (winLocked) saveWin(width, last);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", _up2);
  };
  var onResizeDown = function onResizeDown(e) {
    resizing.current = {
      sx: e.clientX,
      sw: width
    };
    e.preventDefault();
  };
  useEffect(function () {
    var mv = function mv(e) {
      if (!resizing.current) return;
      setWidth(Math.max(560, resizing.current.sw + (e.clientX - resizing.current.sx) * 2));
    };
    var up = function up() {
      if (resizing.current && winLocked) saveWin(width, winPos);
      resizing.current = null;
    };
    window.addEventListener("mousemove", mv);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", mv);
      window.removeEventListener("mouseup", up);
    };
  }, [winLocked, width, winPos]);
  var gridRef = useRef(null);
  var formRef = useRef(null);
  var partnerRef = useRef(null);
  var mgrRef = useRef(null);
  var dateRef = useRef(null);
  var yRef = useRef(null);
  var mRef = useRef(null);
  var hdrRefs = useRef({});
  var dragLine = useRef(null);
  var focusSel = function focusSel(ref) {
    var _ref$current;
    return (_ref$current = ref.current) === null || _ref$current === void 0 || (_ref$current = _ref$current.querySelector("input")) === null || _ref$current === void 0 ? void 0 : _ref$current.focus();
  };
  var focusField = function focusField(key) {
    var _yRef$current, _hdrRefs$current$next;
    var ks = gridKeys;
    var idx = ks.indexOf(key);
    var next = idx >= 0 && idx + 1 < ks.length ? ks[idx + 1] : null;
    if (!next) {
      setTimeout(function () {
        return focusCell(0, firstCol);
      }, 0);
      return;
    }
    if (next === "date") (_yRef$current = yRef.current) === null || _yRef$current === void 0 || _yRef$current.focus();else if (next === "partner") focusSel(partnerRef);else if (next === "mgr") focusSel(mgrRef);else (_hdrRefs$current$next = hdrRefs.current[next]) === null || _hdrRefs$current$next === void 0 || _hdrRefs$current$next.focus();
  };
  var isDirty = function isDirty() {
    if (form.editId) return false;
    if ((form.partner || "").trim() || (form.mgr || "").trim()) return true;
    if (form.hdr && Object.values(form.hdr).some(function (v) {
      return (v || "").toString().trim();
    })) return true;
    return (form.lines || []).some(function (l) {
      return (l.name || "").trim() || (l.code || "").trim() || (l.qty || "").toString().trim() || (l.price || "").toString().trim() || (l.memo || "").trim();
    });
  };
  var requestClose = function requestClose() {
    if (cfgOpen) {
      cfgCancel();
      return;
    }
    if (isDirty() && !(window.nmDiscardRecent && window.nmDiscardRecent())) setCloseAsk(true);else handleCancel();
  };
  var cfgSnap = function cfgSnap() {
    return {
      colWidths: _objectSpread({}, colWidths),
      colOrder: colOrder ? _toConsumableArray(colOrder) : null,
      hiddenCols: _toConsumableArray(hiddenCols),
      baseLabels: _objectSpread({}, baseLabels),
      hdrFields: hdrFields.map(function (f) {
        return _objectSpread({}, f);
      }),
      gridOrder: gridOrder ? _toConsumableArray(gridOrder) : null,
      gridMeta: JSON.parse(JSON.stringify(gridMeta || {})),
      enterSeq: _toConsumableArray(enterSeq),
      enterSkip: _toConsumableArray(enterSkip),
      customCols: customCols.map(function (c) {
        return _objectSpread({}, c);
      }),
      panels: JSON.parse(JSON.stringify(panelApi.panels || []))
    };
  };
  var cfgSnapRef = useRef(null);
  var _useState177 = useState(null),
    _useState178 = _slicedToArray(_useState177, 2),
    cfgGhost = _useState178[0],
    setCfgGhost = _useState178[1];
  var enterCfg = function enterCfg() {
    var el = formRef.current;
    if (el) {
      var r = el.getBoundingClientRect();
      setCfgGhost({
        html: el.outerHTML,
        l: r.left,
        t: r.top,
        w: r.width,
        h: r.height
      });
    }
    cfgSnapRef.current = cfgSnap();
    setCfgOpen(true);
    setColPop(null);
  };
  useEffect(function () {
    if (!cfgOpen) setCfgGhost(null);
  }, [cfgOpen]);
  var cfgCancel = function cfgCancel() {
    var s = cfgSnapRef.current;
    if (s) {
      setColWidths(s.colWidths);
      setColOrder(s.colOrder);
      setHiddenCols(s.hiddenCols);
      setBaseLabels(s.baseLabels);
      setHdrFields(s.hdrFields);
      setGridOrder(s.gridOrder);
      setGridMeta(s.gridMeta);
      setEnterSeq(s.enterSeq);
      setEnterSkip(s.enterSkip);
      if (onRevertEntryCols) onRevertEntryCols(s.customCols);
      panelApi.replacePanels(s.panels);
    }
    cfgSnapRef.current = null;
    setCfgOpen(false);
    setColPop(null);
  };
  var cfgSave = function cfgSave() {
    var av = entryViews.find(function (v) {
      return v.code === activeEntryView;
    });
    if (av) setEntryViews(function (prev) {
      return prev.map(function (x) {
        return x.code === av.code ? _objectSpread(_objectSpread({}, x), {}, {
          config: captureEntryConfig()
        }) : x;
      });
    });
    cfgSnapRef.current = null;
    setCfgOpen(false);
    setColPop(null);
    showToast(av ? "'" + av.name + "' 화면을 저장했습니다" : "화면 설정을 저장했습니다");
  };
  var handleCancel = function handleCancel() {
    var s = draftSnap.current;
    if (s) {
      setColWidths(s.colWidths);
      setColOrder(s.colOrder);
      setHiddenCols(s.hiddenCols);
      setBaseLabels(s.baseLabels);
      setHdrFields(s.hdrFields);
      if (s.gridOrder !== undefined) setGridOrder(s.gridOrder);
      if (s.enterSeq) setEnterSeq(s.enterSeq);
      if (s.enterSkip) setEnterSkip(s.enterSkip);
      if (onRevertEntryCols) onRevertEntryCols(s.customCols);
    }
    setCfgOpen(false);
    onClose();
  };
  useEffect(function () {
    if (open) {
      var base = {
        date: TODAY,
        partner: "",
        partnerCode: "",
        mgr: "",
        status: "완료",
        lines: makeRows(ENTRY_ROWS)
      };
      var hdrD = {};
      hdrFields.forEach(function (f) {
        if (f.dflt) hdrD[f.key] = f.dflt;
      });
      if (Object.keys(hdrD).length) base.hdr = hdrD;
      if (initial) {
        var lines = (initial.lines && initial.lines.length ? initial.lines : []).map(function (l) {
          return _objectSpread(_objectSpread({}, blankLine()), l);
        });
        while (lines.length < ENTRY_ROWS) lines.push(blankLine());
        Object.assign(base, initial, {
          lines: lines
        });
      }
      setForm(base);
      setErr("");
      setPicker(null);
      setWinLocked(false);
      var sw = readNum(WIDTH_KEY);
      setWidth(sw == null ? 860 : sw);
      setWinPos(readPos() || {
        x: 0,
        y: 0
      });
      draftSnap.current = {
        colWidths: _objectSpread({}, colWidths),
        colOrder: colOrder ? _toConsumableArray(colOrder) : null,
        hiddenCols: _toConsumableArray(hiddenCols),
        baseLabels: _objectSpread({}, baseLabels),
        hdrFields: hdrFields.map(function (f) {
          return _objectSpread({}, f);
        }),
        gridOrder: gridOrder ? _toConsumableArray(gridOrder) : null,
        enterSeq: _toConsumableArray(enterSeq),
        enterSkip: _toConsumableArray(enterSkip),
        customCols: customCols.map(function (c) {
          return _objectSpread({}, c);
        })
      };
      if (initial && initial.focusPartner) {
        setTimeout(function () {
          var _partnerRef$current;
          return (_partnerRef$current = partnerRef.current) === null || _partnerRef$current === void 0 || (_partnerRef$current = _partnerRef$current.querySelector("input")) === null || _partnerRef$current === void 0 ? void 0 : _partnerRef$current.focus();
        }, 60);
      } else {
        setTimeout(function () {
          var _dateRef$current;
          return (_dateRef$current = dateRef.current) === null || _dateRef$current === void 0 ? void 0 : _dateRef$current.focus();
        }, 40);
      }
    }
  }, [open]);
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (colModal || editCol || hdrAddOpen || panelPickFor || panelNameFor || picker || window.__nmMacroOpen || document.querySelector(".nmdlg-root")) return;
      if (e.key === "Escape") {
        requestClose();
        return;
      }
      if (e.key === "F8") {
        var _formRef$current;
        e.preventDefault();
        (_formRef$current = formRef.current) === null || _formRef$current === void 0 || _formRef$current.requestSubmit();
        return;
      }
      if (e.key === "F4") {
        e.preventDefault();
        setPicker({
          kind: "partner"
        });
        return;
      }
      if (e.key === "F3") {
        var _active$getAttribute, _form$lines$ri, _form$lines$ri2;
        e.preventDefault();
        var active = document.activeElement;
        var r = active === null || active === void 0 || (_active$getAttribute = active.getAttribute) === null || _active$getAttribute === void 0 ? void 0 : _active$getAttribute.call(active, "data-r");
        var ri = r != null ? Number(r) : 0;
        setPicker({
          kind: "item",
          row: ri,
          mapName: ((_form$lines$ri = form.lines[ri]) === null || _form$lines$ri === void 0 ? void 0 : _form$lines$ri.name) || ((_form$lines$ri2 = form.lines[ri]) === null || _form$lines$ri2 === void 0 ? void 0 : _form$lines$ri2.code)
        });
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === "Delete" || e.key === "Backspace")) {
        var _document$activeEleme, _document$activeEleme2;
        var _r2 = (_document$activeEleme = document.activeElement) === null || _document$activeEleme === void 0 || (_document$activeEleme2 = _document$activeEleme.getAttribute) === null || _document$activeEleme2 === void 0 ? void 0 : _document$activeEleme2.call(_document$activeEleme, "data-r");
        if (_r2 != null) {
          e.preventDefault();
          rmLine(Number(_r2));
        }
      }
    };
    window.addEventListener("keydown", fn);
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  var _useState179 = useState(function () {
      return new Set();
    }),
    _useState180 = _slicedToArray(_useState179, 2),
    rowSel = _useState180[0],
    setRowSel = _useState180[1];
  var rowDragPaint = useRef(null);
  useEffect(function () {
    var up = function up() {
      rowDragPaint.current = null;
    };
    window.addEventListener("mouseup", up);
    return function () {
      return window.removeEventListener("mouseup", up);
    };
  }, []);
  var mcKind = "매출";
  var macros = useNmMacros();
  var mcState = useRef({
    fills: {},
    items: new Set(),
    last: ""
  });
  var mcSavePass = useRef(false);
  var _useState181 = useState(false),
    _useState182 = _slicedToArray(_useState181, 2),
    mcOpen = _useState182[0],
    setMcOpen = _useState182[1];
  var _useState183 = useState(null),
    _useState184 = _slicedToArray(_useState183, 2),
    mcDone = _useState184[0],
    setMcDone = _useState184[1];
  useEffect(function () {
    window.__nmMacroOpen = mcOpen;
    return function () {
      window.__nmMacroOpen = false;
    };
  }, [mcOpen]);
  var mcStale = useRef(false);
  var _useState185 = useState(0),
    _useState186 = _slicedToArray(_useState185, 2),
    mcTick = _useState186[0],
    setMcTick = _useState186[1];
  var mcInitPending = useRef(false);
  useEffect(function () {
    mcState.current = {
      fills: {},
      items: new Set(),
      last: ""
    };
    setMcDone(null);
    mcStale.current = true;
    mcInitPending.current = true;
    setMcTick(function (t) {
      return t + 1;
    });
  }, [open, initial]);
  useEffect(function () {
    if (!mcDone) return;
    var t = setTimeout(function () {
      return setMcDone(null);
    }, 10000);
    return function () {
      return clearTimeout(t);
    };
  }, [mcDone]);
  var mcHeadT = [{
    key: "date",
    label: "거래일자"
  }, {
    key: "mgr",
    label: "담당자"
  }, {
    key: "status",
    label: "상태"
  }].concat(_toConsumableArray(hdrFields.map(function (h) {
    return {
      key: "hdr:" + h.key,
      label: h.label
    };
  })));
  var mcLineT = [{
    key: "qty",
    label: labelOf("qty")
  }, {
    key: "price",
    label: labelOf("price")
  }, {
    key: "supply",
    label: labelOf("supply")
  }, {
    key: "vat",
    label: labelOf("vat")
  }, {
    key: "spec",
    label: labelOf("spec")
  }, {
    key: "unit",
    label: labelOf("unit")
  }, {
    key: "memo",
    label: labelOf("memo")
  }].concat(_toConsumableArray(customCols.map(function (c) {
    return {
      key: c.key,
      label: c.label
    };
  })));
  var mcOpts = {
    blankLine: blankLine,
    itemOf: function itemOf(c) {
      return ITEM_MASTER.find(function (x) {
        return String(x.code) === String(c);
      });
    },
    headTargets: mcHeadT,
    lineTargets: mcLineT.map(function (t) {
      return {
        key: t.key,
        label: t.label
      };
    }),
    lineVat: function lineVat(l) {
      return nmLineVat(_objectSpread(_objectSpread({}, l), {}, {
        supply: (Number(l.qty) || 0) * (Number(l.price) || 0)
      }));
    },
    headDefault: function headDefault(t) {
      var h = /^hdr:/.test(t) ? hdrFields.find(function (x) {
        return x.key === t.slice(4);
      }) : null;
      return h && h.dflt || "";
    },
    lastRecord: function lastRecord() {
      if (Array.isArray(records) && records.length) return records.find(function (r) {
        return r && r.id !== form.editId;
      }) || null;
      try {
        var list = JSON.parse(localStorage.getItem(NM_LIST_KEY.매출)) || [];
        return list.find(function (r) {
          return r && r.id !== form.editId;
        }) || null;
      } catch (e) {
        return null;
      }
    }
  };
  var runMacros = function runMacros(ms, base) {
    var prev = base || form;
    var f = prev;
    ms.forEach(function (m) {
      f = nmMacroApply(m, f, _objectSpread(_objectSpread({}, mcOpts), {}, {
        state: mcState.current,
        rank: macros.findIndex(function (x) {
          return x.id === m.id;
        })
      }));
    });
    setForm(f);
    setMcDone({
      names: ms.map(function (m) {
        return nmMacroTitle(m);
      }),
      prev: form
    });
  };
  var runManual = function runManual(m) {
    var pc = nmMacroPCond(m);
    var want = pc.code,
      cur = String(form.partnerCode || "");
    if (!want && pc.codes && pc.codes.length && cur && !pc.codes.includes(cur)) {
      showToast("이 매크로의 거래처 조건에 맞지 않습니다", "info");
      return;
    }
    if (want && cur && want !== cur) {
      showToast("이 매크로는 '" + (pc.name || want) + "' 거래처용입니다", "info");
      return;
    }
    var base = form;
    if (want && !cur) {
      base = _objectSpread(_objectSpread({}, form), {}, {
        partner: pc.name || "",
        partnerCode: want
      });
      mcState.current.last = want;
    }
    if (!nmMacroMatch(m, base, true)) {
      showToast("조건(" + nmMacroConds(m).filter(function (c) {
        return c.field !== "partner";
      }).map(nmMacroCondText).join(", ") + ")에 맞지 않습니다", "info");
      return;
    }
    mcState.current.items.delete(m.id);
    runMacros([m], base);
  };
  useEffect(function () {
    if (mcStale.current) {
      mcStale.current = false;
      return;
    }
    if (!open) return;
    var f = form;
    var names = [];
    if (mcInitPending.current) {
      mcInitPending.current = false;
      if (!form.editId) nmMacroPick(macros.filter(function (m) {
        return nmMacroTrigger(m) === "init" && nmMacroLive(m, mcKind) && (!f.chk || m.collected) && nmMacroMatchAny(m, f);
      }), macros).forEach(function (m) {
        f = nmMacroApply(m, f, _objectSpread(_objectSpread({}, mcOpts), {}, {
          state: mcState.current,
          rank: macros.findIndex(function (x) {
            return x.id === m.id;
          })
        }));
      });
    }
    var initF = f;
    if (form.editId) {
      if (f !== form) setForm(f);
      return;
    }
    var pc = String(f.partnerCode || "");
    var ran = mcState.current.ran || (mcState.current.ran = new Set());
    if (pc && mcState.current.stopped === pc) {
      if (f !== form) setForm(f);
      return;
    }
    var cands = nmMacroPick(macros.filter(function (m) {
      return nmMacroTrigger(m) === "auto" && nmMacroLive(m, mcKind) && (!initF.chk || m.collected) && nmMacroMatchAny(m, initF);
    }), macros);
    cands.forEach(function (m) {
      var headOk = !!pc && !ran.has(m.id + "|" + pc) && nmMacroMatch(m, initF);
      var hasLine = nmMacroActs(m).some(function (a) {
        return a.type === "set" && /^line:/.test(a.target || "");
      });
      if (!headOk && !hasLine) return;
      var nf = nmMacroApply(m, f, _objectSpread(_objectSpread({}, mcOpts), {}, {
        state: mcState.current,
        rank: macros.findIndex(function (x) {
          return x.id === m.id;
        }),
        skipHead: !headOk,
        lineOnce: true
      }));
      if (headOk) {
        ran.add(m.id + "|" + pc);
        if (m.stop) mcState.current.stopped = pc;
        mcState.current.last = pc;
      }
      if (nmMacroSnap(nf) !== nmMacroSnap(f)) {
        f = nf;
        names.push(nmMacroTitle(m));
      }
    });
    if (!names.length) {
      if (f !== form) setForm(f);
      return;
    }
    setForm(f);
    setMcDone({
      names: names,
      prev: initF
    });
  }, [open, mcTick, form.partnerCode, form.date, form.mgr, form.status, JSON.stringify(form.hdr || {}), form.lines.map(function (l) {
    return l.code || "";
  }).join("|")]);
  var vMiss = form.chk ? nmVoucherMissing(form, hdrFields) : [];
  var vMissKey = JSON.stringify(vMiss);
  useEffect(function () {
    if (!open) return;
    var root = document.querySelector(".modal-entry");
    if (!root) return;
    root.querySelectorAll(".nm-miss").forEach(function (el) {
      return el.classList.remove("nm-miss");
    });
    vMiss.forEach(function (m) {
      if (m.k === "partner") {
        var el = root.querySelector('.fld[data-fk="partner"]');
        if (el) el.classList.add("nm-miss");
      } else if (m.k === "hdr") {
        var _el = root.querySelector('.fld[data-fk="' + m.key + '"]');
        if (_el) _el.classList.add("nm-miss");
      } else {
        var sel = m.c === "name" ? '.el-inp[data-r="' + m.r + '"][data-c="0"]' : m.c === "qty" ? 'input.el-qty[data-r="' + m.r + '"]' : 'input.el-price[data-r="' + m.r + '"]';
        var _el2 = root.querySelector(sel);
        if (_el2) _el2.classList.add("nm-miss");
      }
    });
  });
  var mcProps = nmMacroProps(macros, mcKind, form);
  var mcPropsKey = JSON.stringify(mcProps);
  useEffect(function () {
    if (!open) return;
    var root = document.querySelector(".modal-entry");
    if (!root) return;
    root.querySelectorAll(".fld[data-fk]").forEach(function (el) {
      var k = el.getAttribute("data-fk");
      var t = k === "date" || k === "mgr" ? k : "hdr:" + k;
      var p = mcProps[t] || {};
      el.classList.toggle("mc-hide", !!p.hide);
      el.classList.toggle("mc-lock", !!p.lock);
      el.classList.toggle("mc-req", !!p.req);
      el.querySelectorAll("input").forEach(function (i) {
        if (p.lock) i.setAttribute("readonly", "");else if (i.dataset.mcLock) i.removeAttribute("readonly");
        i.dataset.mcLock = p.lock ? "1" : "";
      });
    });
    var sel = {
      qty: "input.el-qty",
      price: "input.el-price",
      vat: "input.el-vat-inp",
      spec: "input.el-spec",
      unit: "input.el-unit",
      memo: "input.el-memo"
    };
    Object.keys(sel).forEach(function (k) {
      var p = mcProps["line:" + k] || {};
      root.querySelectorAll(sel[k]).forEach(function (i) {
        i.classList.toggle("mc-lock", !!p.lock);
        if (p.lock) i.setAttribute("readonly", "");else if (i.dataset.mcLock) i.removeAttribute("readonly");
        i.dataset.mcLock = p.lock ? "1" : "";
      });
    });
  });
  var mcBeforeSave = function mcBeforeSave(cur) {
    var ms = nmMacroPick(macros.filter(function (m) {
      return nmMacroTrigger(m) === "save" && nmMacroLive(m, mcKind) && (!cur.chk || m.collected) && nmMacroMatchAny(m, cur);
    }), macros);
    var f = cur;
    ms.forEach(function (m) {
      f = nmMacroApply(m, f, _objectSpread(_objectSpread({}, mcOpts), {}, {
        state: mcState.current,
        rank: macros.findIndex(function (x) {
          return x.id === m.id;
        }),
        force: true
      }));
    });
    var props = nmMacroProps(macros, mcKind, f);
    var lab = function lab(t) {
      return ([].concat(_toConsumableArray(mcHeadT), _toConsumableArray(mcLineT.map(function (x) {
        return {
          key: "line:" + x.key,
          label: x.label
        };
      }))).find(function (x) {
        return x.key === t;
      }) || {}).label || t;
    };
    var _loop = function _loop() {
        var t = _Object$keys[_i];
        if (!props[t].req) return 0;
        if (/^line:/.test(t)) {
          var k = t.slice(5);
          var bad = f.lines.find(function (l) {
            return l.code && String(k === "supply" ? (Number(l.qty) || 0) * (Number(l.price) || 0) : l[k] != null && l[k] !== "" ? l[k] : (l.custom || {})[k] || "").trim() === "";
          });
          if (bad) return {
            v: {
              f: f,
              err: "품목 줄의 '" + lab(t) + "'은(는) 필수입니다"
            }
          };
        } else {
          var v = t === "mgr" ? f.mgr : t === "date" ? f.date : t === "status" ? f.status : (f.hdr || {})[t.slice(4)];
          if (!String(v || "").trim() || v === "—") return {
            v: {
              f: f,
              err: "'" + lab(t) + "'은(는) 필수입니다"
            }
          };
        }
      },
      _ret;
    for (var _i = 0, _Object$keys = Object.keys(props); _i < _Object$keys.length; _i++) {
      _ret = _loop();
      if (_ret === 0) continue;
      if (_ret) return _ret.v;
    }
    return {
      f: f,
      err: ""
    };
  };
  if (!open) return null;
  var setF = function setF(k, v) {
    return setForm(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, v));
    });
  };
  var renderZone = function renderZone(zone) {
    var activeLine = activeRow != null ? form.lines[activeRow] : null;
    var curItem = activeLine ? ITEM_MASTER.find(function (x) {
      return activeLine.code && x.code === activeLine.code || activeLine.name && x.name === activeLine.name;
    }) : null;
    var curPartner = form.partnerCode && PARTNER_MASTER.find(function (p) {
      return String(p.code) === String(form.partnerCode);
    }) || PARTNER_MASTER.find(function (p) {
      return p.name === (form.partner || "").trim();
    }) || null;
    var panelCtx = {
      item: curItem,
      partner: curPartner,
      line: activeLine
    };
    var baseId = (panelApi.panels[0] || {}).id;
    return React.createElement(InfoPanelBody, {
      api: panelApi,
      ctx: panelCtx,
      cfg: cfgOpen,
      zone: zone,
      panels: panelApi.panels,
      baseId: baseId,
      subFor: function subFor(pn) {
        return pn.id === baseId ? activeLine && (activeLine.name || activeLine.code) ? [activeLine.name || activeLine.code, activeLine.spec, activeLine.unit].filter(Boolean).join(" · ") : "입력한 거래처·품목 정보" : null;
      },
      renderBaseExtra: function renderBaseExtra() {
        return activeLine && (activeLine.code || activeLine.name) ? function () {
          var r = recentOf(activeLine, priceMode);
          return React.createElement(React.Fragment, null, React.createElement("div", {
            className: "rs-sec-h"
          }, "\uB2E8\uAC00 \uC815\uBCF4"), React.createElement("div", {
            className: "rs-toggle",
            style: {
              margin: "0 14px 8px"
            }
          }, React.createElement("button", {
            type: "button",
            className: priceMode === "buy" ? "is-on" : "",
            onClick: function onClick() {
              return setPriceMode("buy");
            }
          }, "\uCD5C\uADFC \uB9E4\uC785\uB2E8\uAC00"), React.createElement("button", {
            type: "button",
            className: priceMode === "sell" ? "is-on" : "",
            onClick: function onClick() {
              return setPriceMode("sell");
            }
          }, "\uD310\uB9E4\uB2E8\uAC00")), r.length === 0 ? React.createElement("div", {
            className: "recside-empty"
          }, React.createElement("div", {
            className: "rs-emoji"
          }, "\uD83D\uDCCB"), React.createElement("div", null, priceMode === "buy" ? "최근 매입 내역이" : "등록된 판매단가가", " \uC5C6\uC2B5\uB2C8\uB2E4")) : React.createElement("div", {
            className: "rs-list"
          }, r.map(function (rr, k) {
            return React.createElement("button", {
              key: k,
              type: "button",
              className: "rs-row",
              onMouseDown: function onMouseDown(ev) {
                ev.preventDefault();
                setLine(activeRow, {
                  price: rr.price
                });
              },
              title: "\uC774 \uB2E8\uAC00\uB85C \uC801\uC6A9"
            }, React.createElement("span", {
              className: "rs-date"
            }, rr.date), React.createElement("span", {
              className: "rs-partner"
            }, rr.partner), React.createElement("span", {
              className: "rs-price"
            }, _fmt(rr.price)));
          })));
        }() : React.createElement("div", {
          className: "recside-empty"
        }, React.createElement("div", {
          className: "rs-emoji"
        }, "\uD83D\uDD0E"), React.createElement("div", null, "\uD488\uBAA9\uC744 \uC785\uB825\uD558\uAC70\uB098", React.createElement("br", null), "\uD589\uC744 \uC120\uD0DD\uD558\uBA74", React.createElement("br", null), "\uC815\uBCF4\uAC00 \uD45C\uC2DC\uB429\uB2C8\uB2E4."));
      },
      onAddField: function onAddField(pid) {
        return setPanelPickFor(pid);
      },
      onRenamePanel: renamePanelPrompt,
      onAddPanel: function onAddPanel() {
        return setPanelNameFor({
          mode: "new",
          id: null,
          name: panelApi.nextTitle()
        });
      }
    });
  };
  var normalizeDate = function normalizeDate() {
    return setForm(function (p) {
      var parts = (p.date || "").split("-");
      var y = parts[0] || "",
        m = parts[1] || "",
        d = parts[2] || "";
      var ny = y ? y.padStart(4, "0").slice(-4) : "2026";
      var nm = String(Math.min(12, Math.max(1, parseInt(m, 10) || 1))).padStart(2, "0");
      var nd = String(Math.min(31, Math.max(1, parseInt(d, 10) || 1))).padStart(2, "0");
      return _objectSpread(_objectSpread({}, p), {}, {
        date: [ny, nm, nd].join("-")
      });
    });
  };
  var setLine = function setLine(i, patch) {
    return setForm(function (p) {
      var lines = p.lines.map(function (l, j) {
        return j === i ? _objectSpread(_objectSpread({}, l), patch) : l;
      });
      var last = lines[lines.length - 1];
      if (last && (last.code || last.name || last.qty || last.price)) lines.push(blankLine());
      return _objectSpread(_objectSpread({}, p), {}, {
        lines: lines
      });
    });
  };
  var rmLine = function rmLine(i) {
    return setForm(function (p) {
      var lines = p.lines.filter(function (_, j) {
        return j !== i;
      });
      while (lines.length < ENTRY_ROWS) lines.push(blankLine());
      return _objectSpread(_objectSpread({}, p), {}, {
        lines: lines
      });
    });
  };
  var addBlankAtEnd = function addBlankAtEnd() {
    return setForm(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        lines: [].concat(_toConsumableArray(p.lines), [blankLine()])
      });
    });
  };
  var moveLine = function moveLine(from, to) {
    if (from == null || to == null || from === to) return;
    setForm(function (p) {
      var lines = _toConsumableArray(p.lines);
      var _lines$splice = lines.splice(from, 1),
        _lines$splice2 = _slicedToArray(_lines$splice, 1),
        m = _lines$splice2[0];
      lines.splice(to, 0, m);
      return _objectSpread(_objectSpread({}, p), {}, {
        lines: lines
      });
    });
  };
  var removeSelected = function removeSelected() {
    setForm(function (p) {
      var lines = p.lines.filter(function (_, j) {
        return !rowSel.has(j);
      });
      while (lines.length < ENTRY_ROWS) lines.push(blankLine());
      return _objectSpread(_objectSpread({}, p), {}, {
        lines: lines
      });
    });
    setRowSel(new Set());
  };
  var copySelected = function copySelected() {
    setForm(function (p) {
      var idx = _toConsumableArray(rowSel).sort(function (a, b) {
        return a - b;
      });
      if (idx.length === 0) return p;
      var dups = idx.map(function (j) {
        return _objectSpread({}, p.lines[j]);
      });
      var maxI = idx[idx.length - 1];
      var lines = [].concat(_toConsumableArray(p.lines.slice(0, maxI + 1)), _toConsumableArray(dups), _toConsumableArray(p.lines.slice(maxI + 1)));
      return _objectSpread(_objectSpread({}, p), {}, {
        lines: lines
      });
    });
    setRowSel(new Set());
  };
  var recentOf = function recentOf(line) {
    var mode = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "buy";
    var keys = new Set();
    if (line.code) keys.add((line.code + "").replace(/\s/g, "").toLowerCase());
    if (line.name) keys.add((line.name + "").replace(/\s/g, "").toLowerCase());
    if (keys.size === 0) return [];
    if (mode === "sell") {
      var it = ITEM_MASTER.find(function (x) {
        return keys.has((x.code + "").replace(/\s/g, "").toLowerCase()) || keys.has((x.name + "").replace(/\s/g, "").toLowerCase());
      });
      var sell = it ? it.price : null;
      if (sell == null) return [];
      if (!records) return [{
        price: sell,
        partner: "기준 판매가",
        date: "마스터"
      }];
      var rows = [];
      records.forEach(function (s) {
        return (s.lines || []).forEach(function (l) {
          var nk = (l.name || "").replace(/\s/g, "").toLowerCase();
          var ck = (l.code || "").replace(/\s/g, "").toLowerCase();
          if (nk && keys.has(nk) || ck && keys.has(ck)) rows.push({
            price: sell,
            partner: s.partner,
            date: s.date
          });
        });
      });
      rows.sort(function (a, b) {
        return b.date > a.date ? 1 : -1;
      });
      var seenP = new Set();
      var uq = [];
      for (var _i2 = 0, _rows = rows; _i2 < _rows.length; _i2++) {
        var r = _rows[_i2];
        var id = r.partner + r.date;
        if (!seenP.has(id)) {
          seenP.add(id);
          uq.push(r);
        }
        if (uq.length >= 6) break;
      }
      return uq.length ? uq : [{
        price: sell,
        partner: "기준 판매가",
        date: "마스터"
      }];
    }
    if (!records) return [];
    var out = [];
    records.forEach(function (s) {
      return (s.lines || []).forEach(function (l) {
        var nk = (l.name || "").replace(/\s/g, "").toLowerCase();
        var ck = (l.code || "").replace(/\s/g, "").toLowerCase();
        if (nk && keys.has(nk) || ck && keys.has(ck)) out.push({
          price: l.price,
          partner: s.partner,
          pk: nmPK(s),
          date: s.date
        });
      });
    });
    out.sort(function (a, b) {
      return b.date > a.date ? 1 : -1;
    });
    var p = form.partnerCode || nmPK({
      partner: form.partner.trim()
    });
    out.sort(function (a, b) {
      return (a.pk === p ? -1 : 0) - (b.pk === p ? -1 : 0);
    });
    var seen = new Set();
    var uniq = [];
    for (var _i3 = 0, _out = out; _i3 < _out.length; _i3++) {
      var _r3 = _out[_i3];
      if (!seen.has(_r3.price)) {
        seen.add(_r3.price);
        uniq.push(_r3);
      }
      if (uniq.length >= 6) break;
    }
    return uniq;
  };
  var itemMatches = function itemMatches(q) {
    var s = (q || "").trim().toLowerCase();
    if (!s) return [];
    return ITEM_MASTER.filter(function (it) {
      return it.code.toLowerCase().includes(s) || it.name.toLowerCase().includes(s);
    }).slice(0, 6);
  };
  var applyItem = function applyItem(i, it) {
    var cur = form.lines[i];
    if (cur && cur.code && String(cur.code) === String(it.code)) {
      if (cur.name !== it.name) setLine(i, {
        name: it.name
      });
      return;
    }
    setLine(i, {
      code: it.code,
      name: it.name,
      spec: it.spec,
      price: it.price,
      tax: it.tax,
      qty: "1"
    });
  };
  var applyItems = function applyItems(i, arr) {
    return setForm(function (p) {
      var lines = p.lines.slice();
      var r = i;
      arr.forEach(function (it, k) {
        if (k > 0) {
          while (r < lines.length && (lines[r].code || lines[r].name)) r++;
        }
        while (r >= lines.length) lines.push(blankLine());
        lines[r] = _objectSpread(_objectSpread({}, lines[r]), {}, {
          code: it.code,
          name: it.name,
          spec: it.spec,
          price: it.price,
          tax: it.tax,
          qty: "1"
        });
        r++;
      });
      var last = lines[lines.length - 1];
      if (last && (last.code || last.name || last.qty || last.price)) lines.push(blankLine());
      return _objectSpread(_objectSpread({}, p), {}, {
        lines: lines
      });
    });
  };
  var recommendFor = function recommendFor(name) {
    var key = (name || "").replace(/\s/g, "").toLowerCase();
    if (!key) return [];
    var score = function score(x) {
      var xn = x.name.replace(/\s/g, "").toLowerCase();
      if (xn === key) return 100;
      if (xn.includes(key) || key.includes(xn)) return 80;
      var c = 0;
      var _iterator4 = _createForOfIteratorHelper(new Set(key)),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var ch = _step4.value;
          if (xn.includes(ch)) c++;
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      return c / Math.max(key.length, 1) * 50;
    };
    return ITEM_MASTER.map(function (x) {
      return {
        it: x,
        s: score(x)
      };
    }).filter(function (r) {
      return r.s >= 25;
    }).sort(function (a, b) {
      return b.s - a.s;
    }).slice(0, 3).map(function (r) {
      return r.it;
    });
  };
  var valid = form.lines.filter(function (l) {
    return l.code.trim() && l.name.trim() && l.qty;
  });
  var hasUnmapped = form.lines.some(function (l) {
    return (l.name || "").trim() && l.qty && !(l.code || "").trim();
  });
  var effStatus = hasUnmapped ? "주문" : form.status;
  var effVat = function effVat(l) {
    return nmLineVat(l);
  };
  var supply = valid.reduce(function (s, l) {
    return s + Number(l.qty) * Number(l.price);
  }, 0);
  var vat = valid.reduce(function (s, l) {
    return s + effVat(l);
  }, 0);
  var navCustom = customCols.filter(function (c) {
    return c.type === "text" || c.type === "date" || c.type === "money";
  });
  var NAV_FIELDS = ["name", "spec", "unit", "qty", "price", "supply", "vat", "memo"].concat(_toConsumableArray(navCustom.map(function (c) {
    return c.key;
  }))).map(function (key, i) {
    var editC = {
      name: 0,
      spec: 1,
      qty: 2,
      price: 3,
      memo: 4
    };
    navCustom.forEach(function (col, k) {
      editC[col.key] = 5 + k;
    });
    return {
      key: key,
      c: editC[key] != null ? editC[key] : null,
      label: labelOf(key),
      editable: editC[key] != null
    };
  });
  var custDataC = Object.fromEntries(navCustom.map(function (col, k) {
    return [col.key, 5 + k];
  }));
  var navByKey = Object.fromEntries(NAV_FIELDS.map(function (f) {
    return [f.key, f];
  }));
  var fullSeq = [].concat(_toConsumableArray(enterSeq.filter(function (k) {
    return navByKey[k];
  })), _toConsumableArray(NAV_FIELDS.map(function (f) {
    return f.key;
  }).filter(function (k) {
    return !enterSeq.includes(k);
  })));
  var allSeqCols = fullSeq.map(function (k) {
    return navByKey[k] && navByKey[k].editable ? navByKey[k].c : null;
  }).filter(function (c) {
    return c != null;
  });
  var skipCols = fullSeq.filter(function (k) {
    return enterSkip.includes(k) && navByKey[k] && navByKey[k].editable;
  }).map(function (k) {
    return navByKey[k].c;
  });
  var seqCols0 = allSeqCols.filter(function (c) {
    return !skipCols.includes(c);
  });
  var seqCols = seqCols0.length ? seqCols0 : allSeqCols;
  var nextCol = function nextCol(c) {
    var i = allSeqCols.indexOf(c);
    for (var j = i + 1; j < allSeqCols.length; j++) if (seqCols.includes(allSeqCols[j])) return allSeqCols[j];
    return null;
  };
  var prevCol = function prevCol(c) {
    var i = allSeqCols.indexOf(c);
    for (var j = i - 1; j >= 0; j--) if (seqCols.includes(allSeqCols[j])) return allSeqCols[j];
    return null;
  };
  var lastCol = seqCols.length ? seqCols[seqCols.length - 1] : 0;
  var firstCol = seqCols.length ? seqCols[0] : 0;
  var focusCell = function focusCell(r, c) {
    var _gridRef$current;
    var el = (_gridRef$current = gridRef.current) === null || _gridRef$current === void 0 ? void 0 : _gridRef$current.querySelector("[data-r=\"".concat(r, "\"][data-c=\"").concat(c, "\"]"));
    if (el) {
      var _el$select;
      el.focus();
      (_el$select = el.select) === null || _el$select === void 0 || _el$select.call(el);
    }
  };
  var onCellKey = function onCellKey(e, r, c) {
    var rows = form.lines.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusCell(Math.min(r + 1, rows - 1), c);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusCell(Math.max(r - 1, 0), c);
    } else if (e.key === "Enter") {
      e.preventDefault();
      var nx = nextCol(c);
      if (nx != null) {
        focusCell(r, nx);
      } else {
        if (r + 1 >= rows) addBlankAtEnd();
        setTimeout(function () {
          return focusCell(r + 1, firstCol);
        }, 0);
      }
    } else if (e.key === "ArrowRight" && e.target.selectionStart === e.target.value.length) {
      e.preventDefault();
      var _nx = nextCol(c);
      if (_nx != null) focusCell(r, _nx);else focusCell(Math.min(r + 1, rows - 1), firstCol);
    } else if (e.key === "ArrowLeft" && e.target.selectionStart === 0) {
      e.preventDefault();
      var pv = prevCol(c);
      if (pv != null) focusCell(r, pv);else if (r > 0) focusCell(r - 1, lastCol);
    }
  };
  var moveEnter = function moveEnter(fromK, toK) {
    return setEnterSeq(function () {
      var a = fullSeq.slice();
      var fi = a.indexOf(fromK),
        ti = a.indexOf(toK);
      if (fi < 0 || ti < 0) return fullSeq;
      a.splice(ti, 0, a.splice(fi, 1)[0]);
      return a;
    });
  };
  var submit = function submit(e) {
    e.preventDefault();
    var mcSecond = mcSavePass.current;
    mcSavePass.current = false;
    var mcR = mcSecond ? {
      f: form,
      err: ""
    } : mcBeforeSave(form);
    if (mcR.err) {
      setErr(mcR.err);
      return;
    }
    if (!mcSecond && nmMacroSnap(mcR.f) !== nmMacroSnap(form)) {
      setForm(mcR.f);
      mcSavePass.current = true;
      setTimeout(function () {
        return formRef.current && formRef.current.requestSubmit && formRef.current.requestSubmit();
      }, 0);
      return;
    }
    if (form.chk && vMiss.length) {
      setErr("빠진 값을 채워 주세요: " + vMiss.slice(0, 3).map(function (m) {
        return m.label;
      }).join(", ") + (vMiss.length > 3 ? " 외 " + (vMiss.length - 3) + "곳" : ""));
      setTimeout(function () {
        var el = document.querySelector(".modal-entry .nm-miss");
        if (!el) return;
        el.scrollIntoView({
          block: "center",
          behavior: "smooth"
        });
        var i = el.tagName === "INPUT" ? el : el.querySelector("input");
        if (i) i.focus();
        el.classList.add("mc-shake");
        setTimeout(function () {
          return el.classList.remove("mc-shake");
        }, 500);
      }, 0);
      return;
    }
    if (!form.partner.trim()) {
      setErr("거래처를 입력해 주세요.");
      setErrKey("partner");
      var el = partnerRef.current && partnerRef.current.querySelector("input");
      el && el.focus();
      return;
    }
    var missingCode = form.lines.some(function (l) {
      return l.name.trim() && (!l.code || !l.code.trim());
    });
    if (missingCode) {
      setErr("품목코드는 필수입니다. 추천 또는 직접매핑으로 품목을 연결해 주세요.");
      setErrKey("code");
      return;
    }
    if (valid.length === 0) {
      setErr("품목을 1개 이상 입력해 주세요.");
      setErrKey("lines");
      var _el3 = document.querySelector('.el-inp[data-r="0"][data-c="0"]');
      _el3 && _el3.focus();
      return;
    }
    setErrKey("");
    if (form.editId && !form.chk) {
      setSavePrompt(true);
      return;
    }
    doSave();
  };
  var doSave = function doSave() {
    var hasUnmapped = valid.some(function (l) {
      return !l.code || !l.code.trim();
    });
    var partnerName = form.partner.trim();
    if (onMap && partnerName) {
      valid.forEach(function (l) {
        var raw = (l.raw || "").trim();
        if (raw && l.code && l.code.trim() && raw.replace(/\s/g, "") !== l.name.replace(/\s/g, "")) {
          onMap(partnerName, raw, {
            code: l.code,
            name: l.name,
            spec: l.spec,
            unit: l.unit,
            price: Number(l.price) || 0,
            tax: l.tax
          });
        }
      });
    }
    onSave({
      editId: form.editId,
      date: form.date,
      partner: form.partner.trim(),
      partnerCode: form.partnerCode || nmPartnerCode(form.partner.trim()) || "",
      mgr: form.mgr.trim() || "—",
      status: form.chk ? "완료" : hasUnmapped ? "주문" : form.status,
      lines: valid.map(function (l) {
        return _objectSpread(_objectSpread({
          code: l.code,
          name: l.name.trim(),
          spec: l.spec.trim(),
          qty: Number(l.qty),
          price: Number(l.price),
          tax: l.tax || "과세"
        }, l.vat != null && l.vat !== "" ? {
          vat: Number(l.vat) || 0
        } : {}), {}, {
          memo: (l.memo || "").trim()
        });
      }),
      hdr: form.hdr || {}
    });
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "modal-scrim"
  }), React.createElement(ConfirmModal, {
    open: savePrompt,
    title: "\uC218\uC815\uC0AC\uD56D \uC800\uC7A5",
    message: "\uC218\uC815\uD55C \uB0B4\uC6A9\uC744 \uC800\uC7A5\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC800\uC7A5\uD558\uBA74 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
    confirmLabel: "\uC800\uC7A5",
    onConfirm: function onConfirm() {
      setSavePrompt(false);
      doSave();
    },
    onClose: function onClose() {
      return setSavePrompt(false);
    }
  }), React.createElement("form", {
    className: "modal modal-entry" + (cfgOpen ? " is-cfgwin" : ""),
    onSubmit: function onSubmit(e) {
      if (cfgOpen) {
        e.preventDefault();
        return;
      }
      submit(e);
    },
    ref: formRef,
    style: {
      width: width,
      transform: cfgOpen ? "translate(".concat(winPos.x + 36, "px, ").concat(winPos.y + 30, "px)") : winPos.x || winPos.y ? "translate(".concat(winPos.x, "px, ").concat(winPos.y, "px)") : undefined
    }
  }, React.createElement("span", {
    className: "entry-resize",
    onMouseDown: onResizeDown,
    title: "\uB108\uBE44 \uC870\uC808"
  }), React.createElement("header", {
    className: "modal-head modal-head-drag",
    onMouseDown: onWinDragDown
  }, React.createElement("div", null, cfgOpen ? React.createElement("h2", {
    className: "modal-title"
  }, "\uC785\uB825\uD654\uBA74 \uC124\uC815 ", React.createElement("span", {
    className: "nm-cfgwin-view"
  }, function () {
    var av = entryViews.find(function (v) {
      return v.code === activeEntryView;
    });
    return av ? av.name : "기본 화면";
  }())) : React.createElement("h2", {
    className: "modal-title"
  }, form.editId ? "매출 수정" : "매출 입력")), React.createElement("div", {
    className: "modal-head-actions"
  }, cfgOpen ? React.createElement("button", {
    type: "button",
    className: "mc-btn",
    title: "\uB9E4\uD06C\uB85C \u2014 \uC870\uAC74\uC5D0 \uB9DE\uC73C\uBA74 \uD488\uBAA9\xB7\uCE78\uC744 \uC790\uB3D9\uC73C\uB85C \uCC44\uC6C0",
    onClick: function onClick() {
      return setMcOpen(true);
    }
  }, "\u26A1 \uB9E4\uD06C\uB85C", macros.filter(function (m) {
    return nmMacroFor(m, mcKind);
  }).length ? React.createElement("span", {
    className: "mc-n"
  }, macros.filter(function (m) {
    return nmMacroFor(m, mcKind);
  }).length) : null) : null, React.createElement("div", {
    className: "win-tools"
  }, React.createElement("button", {
    type: "button",
    className: "win-tool ".concat(winLocked ? "is-on" : ""),
    title: "\uB4DC\uB798\uADF8\uB85C \uCC3D \uC774\uB3D9 / \uBAA8\uC11C\uB9AC\uB85C \uD06C\uAE30 \uC870\uC808 \xB7 \uD074\uB9AD\uD558\uBA74 \uD604\uC7AC \uC704\uCE58\xB7\uD06C\uAE30 \uACE0\uC815(\uC800\uC7A5)",
    onMouseDown: onWinBtnDown
  }, "\u26F6")), cfgOpen ? null : React.createElement(ViewPresetMenu, {
    views: entryViews,
    activeCode: activeEntryView,
    enabled: false,
    onApply: applyEntryView,
    onSaveNew: saveNewEntryView,
    onOverwrite: overwriteEntryView,
    onRename: renameEntryView,
    onDelete: deleteEntryView
  }), cfgOpen ? null : React.createElement("div", {
    className: "cfg-wrap"
  }, React.createElement("button", {
    type: "button",
    className: "pin-btn",
    onClick: enterCfg,
    title: "\uD654\uBA74 \uC124\uC815"
  }, React.createElement(CfgLabel, {
    on: false
  }))), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: requestClose
  }, I.close))), mcDone ? React.createElement("div", {
    className: "mc-done"
  }, "\u26A1 \uB9E4\uD06C\uB85C '", mcDone.names.join("', '"), "' \uC2E4\uD589", React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setForm(mcDone.prev);
      mcState.current = {
        fills: {},
        items: new Set(),
        last: String(mcDone.prev.partnerCode || ""),
        ran: mcState.current.ran,
        stopped: mcState.current.stopped
      };
      setMcDone(null);
    }
  }, "\uB418\uB3CC\uB9AC\uAE30")) : null, mcOpen ? React.createElement(NmMacroModal, {
    kind: mcKind,
    targets: hdrFields.map(function (f) {
      return {
        key: f.key,
        label: f.label
      };
    }),
    lineTargets: mcLineT,
    Picker: PickerOverlay,
    pickers: {
      partner: {
        title: "거래처 검색",
        items: PARTNER_MASTER.map(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            _key: p.code
          });
        }),
        fields: ["name", "code", "ceo", "region"],
        columns: [{
          key: "code",
          label: "코드",
          width: "90px",
          mono: true
        }, {
          key: "name",
          label: "거래처명",
          width: "minmax(120px,1.4fr)",
          strong: true
        }, {
          key: "ceo",
          label: "대표자",
          width: "90px"
        }, {
          key: "phone",
          label: "전화번호",
          width: "130px",
          mono: true
        }, {
          key: "region",
          label: "지역",
          width: "90px"
        }]
      },
      employee: {
        title: "담당자 검색",
        items: MGR_MASTER.map(function (m) {
          return _objectSpread(_objectSpread({}, m), {}, {
            _key: m.code
          });
        }),
        fields: ["name", "code", "dept"],
        columns: [{
          key: "code",
          label: "사번",
          width: "80px",
          mono: true
        }, {
          key: "name",
          label: "담당자",
          width: "minmax(100px,1fr)",
          strong: true
        }, {
          key: "dept",
          label: "부서",
          width: "100px"
        }, {
          key: "phone",
          label: "연락처",
          width: "140px",
          mono: true
        }]
      },
      item: {
        title: "품목 검색",
        items: ITEM_MASTER.map(function (it) {
          return _objectSpread(_objectSpread({}, it), {}, {
            _key: it.code
          });
        }),
        fields: ["code", "name", "spec"],
        columns: [{
          key: "code",
          label: "품목코드",
          width: "100px",
          mono: true
        }, {
          key: "name",
          label: "품목명",
          width: "minmax(120px,1.4fr)",
          strong: true
        }, {
          key: "spec",
          label: "규격",
          width: "80px"
        }, {
          key: "unit",
          label: "단위",
          width: "60px"
        }, {
          key: "price",
          label: "단가",
          width: "100px",
          align: "right",
          mono: true,
          fmt: function fmt(v) {
            return _fmt(v);
          }
        }]
      }
    },
    onRun: function onRun(m) {
      setMcOpen(false);
      runManual(m);
    },
    onClose: function onClose() {
      return setMcOpen(false);
    }
  }) : null, React.createElement("div", {
    className: "entry-body"
  }, form.chk ? React.createElement("div", {
    className: "nm-src"
  }, React.createElement("div", {
    className: "nm-src-h"
  }, React.createElement("span", {
    className: "nm-chk-tag"
  }, "\uD655\uC778\uD544\uC694"), form.src ? React.createElement("span", {
    className: "nm-src-from"
  }, form.src, "\uB85C \uB4E4\uC5B4\uC628 \uC8FC\uBB38") : null, vMiss.length ? React.createElement("span", {
    className: "nm-miss-tag",
    title: vMiss.map(function (m) {
      return m.label;
    }).join("\n")
  }, "\uB204\uB77D ", vMiss.length) : null), form.srcText || form.srcImg ? React.createElement("div", {
    className: "nm-src-body"
  }, form.srcImg ? React.createElement("a", {
    href: form.srcImg,
    target: "_blank",
    rel: "noreferrer",
    className: "nm-src-img"
  }, React.createElement("img", {
    src: form.srcImg,
    alt: "\uBC1B\uC740 \uC0AC\uC9C4"
  })) : null, form.srcText ? React.createElement("pre", {
    className: "nm-src-text"
  }, form.srcText) : null) : null) : null, React.createElement("div", {
    className: "entry-grid ".concat(cfgOpen ? "is-cfg" : "")
  }, React.createElement("div", _objectSpread(_objectSpread({
    className: "fld",
    style: {
      order: orderOf("date"),
      display: gHid("date") ? "none" : undefined
    }
  }, fldDrag("date")), gridCell("date", gLabel("date", "거래일자"))), React.createElement("span", {
    className: "fld-label"
  }, gLabel("date", "거래일자")), React.createElement(GridMenu, {
    k: "date",
    label: "\uAC70\uB798\uC77C\uC790"
  }), function () {
    var dp = form.date.split("-");
    var dy = dp[0] || "",
      dm = dp[1] || "",
      dd = dp[2] || "";
    return React.createElement("div", {
      className: "date3"
    }, React.createElement("input", {
      ref: yRef,
      className: "date-txt date-txt-y is-mono",
      value: dy,
      inputMode: "numeric",
      maxLength: 4,
      placeholder: "YYYY",
      onChange: function onChange(e) {
        var _mRef$current;
        var v = e.target.value.replace(/\D/g, "").slice(0, 4);
        setF("date", [v, dm, dd].join("-"));
        if (v.length === 4) (_mRef$current = mRef.current) === null || _mRef$current === void 0 || _mRef$current.focus();
      },
      onBlur: normalizeDate,
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          var _mRef$current2;
          e.preventDefault();
          (_mRef$current2 = mRef.current) === null || _mRef$current2 === void 0 || _mRef$current2.focus();
        }
      }
    }), React.createElement("span", {
      className: "date-slash"
    }, "/"), React.createElement("input", {
      ref: mRef,
      className: "date-txt is-mono",
      value: dm,
      inputMode: "numeric",
      maxLength: 2,
      placeholder: "MM",
      onChange: function onChange(e) {
        var _dateRef$current2;
        var v = e.target.value.replace(/\D/g, "").slice(0, 2);
        setF("date", [dy, v, dd].join("-"));
        if (v.length === 2) (_dateRef$current2 = dateRef.current) === null || _dateRef$current2 === void 0 || _dateRef$current2.focus();
      },
      onBlur: normalizeDate,
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          var _dateRef$current3;
          e.preventDefault();
          (_dateRef$current3 = dateRef.current) === null || _dateRef$current3 === void 0 || _dateRef$current3.focus();
        }
      }
    }), React.createElement("span", {
      className: "date-slash"
    }, "/"), React.createElement("input", {
      ref: dateRef,
      className: "date-txt date-day is-mono",
      value: dd,
      inputMode: "numeric",
      maxLength: 2,
      placeholder: "DD",
      onChange: function onChange(e) {
        var v = e.target.value.replace(/\D/g, "").slice(0, 2);
        setF("date", [dy, dm, v].join("-"));
      },
      onBlur: normalizeDate,
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          normalizeDate();
          focusField("date");
        }
      }
    }), React.createElement("button", {
      type: "button",
      className: "date-cal",
      title: "\uB2EC\uB825",
      tabIndex: -1,
      onClick: function onClick(e) {
        var inp = e.currentTarget.nextSibling;
        inp.showPicker ? inp.showPicker() : inp.focus();
      }
    }, React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none"
    }, React.createElement("rect", {
      x: "3.5",
      y: "5",
      width: "17",
      height: "16",
      rx: "2",
      stroke: "currentColor",
      strokeWidth: "1.6"
    }), React.createElement("path", {
      d: "M3.5 9.5h17M8 3v4M16 3v4",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round"
    }))), React.createElement("input", {
      type: "date",
      className: "date-native",
      value: /^\d{4}-\d{2}-\d{2}$/.test(form.date) ? form.date : "",
      onChange: function onChange(e) {
        return e.target.value && setF("date", e.target.value);
      },
      tabIndex: -1,
      "aria-hidden": "true"
    }));
  }()), React.createElement("div", _objectSpread(_objectSpread({
    className: "fld" + (errKey === "partner" && !form.partner.trim() ? " is-bad" : ""),
    ref: partnerRef,
    style: {
      order: orderOf("partner"),
      display: gHid("partner") ? "none" : undefined
    }
  }, fldDrag("partner")), gridCell("partner", gLabel("partner", "거래처"))), React.createElement("span", {
    className: "fld-label"
  }, gLabel("partner", "거래처"), " ", React.createElement("span", {
    className: "req"
  }, "*")), React.createElement(GridMenu, {
    k: "partner",
    label: "\uAC70\uB798\uCC98"
  }), React.createElement("div", {
    className: "srch-input"
  }, function () {
    var code = form.partnerCode || (PARTNER_MASTER.find(function (p) {
      return p.name === form.partner.trim();
    }) || {}).code;
    return code ? React.createElement("span", {
      className: "srch-code",
      title: "\uAC70\uB798\uCC98 \uCF54\uB4DC"
    }, code) : null;
  }(), React.createElement("input", {
    type: "text",
    value: form.partner,
    onDoubleClick: function onDoubleClick() {
      return setPicker({
        kind: "partner",
        q: form.partner
      });
    },
    onChange: function onChange(e) {
      var v = e.target.value;
      setForm(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          partner: v,
          partnerCode: v.trim() ? p.partnerCode : ""
        });
      });
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key !== "Enter") return;
      e.preventDefault();
      var name = form.partner.trim();
      if (!name) {
        focusField("partner");
        return;
      }
      {
        var pc = PARTNER_MASTER.find(function (p) {
          return p.name !== name && String(p.code || "") === name;
        });
        if (pc) {
          setForm(function (p) {
            return _objectSpread(_objectSpread({}, p), {}, {
              partner: pc.name,
              partnerCode: String(pc.code || "")
            });
          });
          if (resolvePartnerItems) setForm(function (p) {
            return _objectSpread(_objectSpread({}, p), {}, {
              lines: resolvePartnerItems(pc.name, p.lines)
            });
          });
          focusField("partner");
          return;
        }
      }
      if (PARTNER_MASTER.filter(function (p) {
        return p.name === name;
      }).length > 1) setPicker({
        kind: "partner",
        q: name
      });else if (PARTNER_MASTER.some(function (p) {
        return p.name === name;
      })) {
        {
          var pm = PARTNER_MASTER.find(function (p) {
            return p.name === name;
          });
          setForm(function (p) {
            return _objectSpread(_objectSpread({}, p), {}, {
              partnerCode: String(pm.code || "")
            });
          });
        }
        if (resolvePartnerItems) setForm(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            lines: resolvePartnerItems(name, p.lines)
          });
        });
        focusField("partner");
      } else if (form.partnerCode) focusField("partner");else setPicker({
        kind: "partner",
        q: form.partner
      });
    },
    placeholder: "\uAC70\uB798\uCC98"
  }), React.createElement("button", {
    type: "button",
    className: "srch-btn",
    tabIndex: -1,
    onClick: function onClick() {
      return setPicker({
        kind: "partner",
        q: form.partner
      });
    }
  }, I.search))), React.createElement("div", _objectSpread(_objectSpread({
    className: "fld",
    ref: mgrRef,
    style: {
      order: orderOf("mgr"),
      display: gHid("mgr") ? "none" : undefined
    }
  }, fldDrag("mgr")), gridCell("mgr", gLabel("mgr", "담당자"))), React.createElement("span", {
    className: "fld-label"
  }, gLabel("mgr", "담당자")), React.createElement(GridMenu, {
    k: "mgr",
    label: "\uB2F4\uB2F9\uC790"
  }), React.createElement("div", {
    className: "srch-input"
  }, React.createElement("input", {
    type: "text",
    value: form.mgr,
    onDoubleClick: function onDoubleClick() {
      return setPicker({
        kind: "mgr",
        q: form.mgr
      });
    },
    onChange: function onChange(e) {
      return setF("mgr", e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key !== "Enter") return;
      e.preventDefault();
      if (!form.mgr.trim() || MGR_MASTER.some(function (m) {
        return m.name === form.mgr.trim();
      })) focusField("mgr");else setPicker({
        kind: "mgr",
        q: form.mgr
      });
    },
    placeholder: "\uB2F4\uB2F9\uC790"
  }), React.createElement("button", {
    type: "button",
    className: "srch-btn",
    tabIndex: -1,
    onClick: function onClick() {
      return setPicker({
        kind: "mgr",
        q: form.mgr
      });
    }
  }, I.search))), hdrFields.map(function (f) {
    return React.createElement("div", _objectSpread(_objectSpread({
      className: "fld",
      key: f.key,
      style: {
        order: orderOf(f.key)
      }
    }, fldDrag(f.key)), gridCell(f.key, f.label)), React.createElement("span", {
      className: "fld-label"
    }, f.label), React.createElement(GridMenu, {
      k: f.key,
      label: f.label
    }), f.type === "date" ? React.createElement(NmDate, {
      className: "fld-input",
      value: form.hdr && form.hdr[f.key] || "",
      onChange: function onChange(e) {
        return setHdrVal(f.key, e.target.value);
      }
    }) : f.type === "lookup" ? React.createElement("div", {
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter" && !e.defaultPrevented) {
          e.preventDefault();
          focusField(f.key);
        }
      }
    }, React.createElement(hdrLk.LookupField, {
      k: f.key,
      label: f.srcCat || f.label,
      value: form.hdr && form.hdr[f.key] || "",
      onChange: function onChange(v) {
        return setHdrVal(f.key, v);
      }
    })) : React.createElement("input", {
      type: "text",
      className: "fld-input" + (f.type === "money" ? " is-mono is-right" : ""),
      inputMode: f.type === "money" ? "decimal" : undefined,
      ref: function ref(el) {
        hdrRefs.current[f.key] = el;
      },
      value: f.type === "money" ? form.hdr && form.hdr[f.key] ? _fmt(form.hdr[f.key]) : "" : form.hdr && form.hdr[f.key] || "",
      onChange: function onChange(e) {
        return setHdrVal(f.key, f.type === "money" ? e.target.value.replace(/[^\d.-]/g, "") : e.target.value);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          focusField(f.key);
        }
      },
      placeholder: f.type === "money" ? "0" : f.label
    }));
  }), cfgOpen && ["date", "partner", "mgr"].some(gHid) ? React.createElement("div", {
    className: "gm-hid",
    style: {
      order: 1000
    }
  }, React.createElement("span", {
    className: "gm-hid-lbl"
  }, "\uC0AD\uC81C\uB428"), ["date", "partner", "mgr"].filter(gHid).map(function (k) {
    return React.createElement("button", {
      key: k,
      type: "button",
      className: "gm-chip",
      onClick: function onClick() {
        return setGridMeta(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, _objectSpread(_objectSpread({}, p[k] || {}), {}, {
            hide: false
          })));
        });
      }
    }, "+ ", gLabel(k, k === "date" ? "거래일자" : k === "partner" ? "거래처" : "담당자"));
  })) : null), !recHidden ? React.createElement("div", {
    className: "entry-zones-top"
  }, renderZone("top")) : null, React.createElement("div", {
    className: "entry-main"
  }, React.createElement("div", {
    className: "eltab",
    ref: gridRef,
    onFocusCapture: function onFocusCapture(e) {
      if (e.target.tagName === "INPUT") e.target.select();
    }
  }, rowSel.size > 0 ? React.createElement("div", {
    className: "rowsel-bar"
  }, React.createElement("span", {
    className: "rowsel-cnt"
  }, rowSel.size, "\uD589 \uC120\uD0DD"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: copySelected
  }, I.copy, " \uBCF5\uC0AC"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm btn-danger",
    onClick: removeSelected
  }, I.trash, " \uC0AD\uC81C"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return setRowSel(new Set());
    }
  }, "\uC120\uD0DD \uD574\uC81C")) : null, cfgOpen && colPop ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "colpop-scrim",
    onClick: function onClick() {
      return setColPop(null);
    }
  }), React.createElement("div", {
    className: "colpop",
    style: colPopX != null ? {
      left: colPopX,
      transform: "translateX(-50%)"
    } : undefined
  }, React.createElement("div", {
    className: "colpop-head"
  }, React.createElement("span", {
    className: "colpop-sw"
  }), labelOf(colPop)), React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      setColModal(true);
      setColPop(null);
    }
  }, "\uC0C8 \uC5F4 \uCD94\uAC00"), React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      var cc = customCols.find(function (c) {
        return c.key === colPop;
      });
      setEditCol(cc || {
        key: colPop,
        label: labelOf(colPop),
        _base: true
      });
      setColPop(null);
    }
  }, "\uC124\uC815"), React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      toggleHide(colPop);
      setColPop(null);
    }
  }, isHid(colPop) ? "표시하기" : "숨기기"), MOBILE_FIXED.includes(colPop) ? null : React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      toggleMobile(colPop);
      setColPop(null);
    }
  }, mobileHidden.includes(colPop) ? "휴대폰에서 보이기" : "휴대폰에서 숨기기"), customCols.find(function (c) {
    return c.key === colPop;
  }) ? React.createElement("button", {
    type: "button",
    className: "colpop-item colpop-danger",
    onClick: function onClick() {
      onRemoveCol(colPop);
      setColPop(null);
    }
  }, "\uC5F4 \uC0AD\uC81C") : null)) : null, React.createElement("div", {
    className: "eltab-row eltab-head ".concat(cfgOpen ? "is-cfg" : ""),
    style: {
      gridTemplateColumns: gridTmpl
    }
  }, React.createElement("div", {
    className: "el-no",
    style: {
      cursor: "pointer"
    },
    title: "\uC804\uCCB4 \uC120\uD0DD/\uD574\uC81C",
    onClick: function onClick() {
      return setRowSel(function (prev) {
        return prev.size === form.lines.length ? new Set() : new Set(form.lines.map(function (_, i) {
          return i;
        }));
      });
    }
  }), React.createElement("div", _objectSpread({
    className: "el-name th-col",
    style: cs("name")
  }, colDrag("name")), labelOf("name"), cfgOpen ? React.createElement("span", {
    className: "th-resize",
    onMouseDown: function onMouseDown(e) {
      return startColResize(e, "name");
    },
    draggable: false
  }) : null), React.createElement("div", _objectSpread({
    className: "el-spec th-col",
    style: cs("spec")
  }, colDrag("spec")), labelOf("spec"), cfgOpen ? React.createElement("span", {
    className: "th-resize",
    onMouseDown: function onMouseDown(e) {
      return startColResize(e, "spec");
    },
    draggable: false
  }) : null), React.createElement("div", _objectSpread({
    className: "el-unit th-col",
    style: cs("unit")
  }, colDrag("unit")), labelOf("unit"), cfgOpen ? React.createElement("span", {
    className: "th-resize",
    onMouseDown: function onMouseDown(e) {
      return startColResize(e, "unit");
    },
    draggable: false
  }) : null), React.createElement("div", _objectSpread({
    className: "el-qty th-col",
    style: cs("qty")
  }, colDrag("qty")), labelOf("qty"), cfgOpen ? React.createElement("span", {
    className: "th-resize",
    onMouseDown: function onMouseDown(e) {
      return startColResize(e, "qty");
    },
    draggable: false
  }) : null), React.createElement("div", _objectSpread({
    className: "el-price th-col",
    style: cs("price")
  }, colDrag("price")), labelOf("price"), cfgOpen ? React.createElement("span", {
    className: "th-resize",
    onMouseDown: function onMouseDown(e) {
      return startColResize(e, "price");
    },
    draggable: false
  }) : null), React.createElement("div", _objectSpread({
    className: "el-supply th-col",
    style: cs("supply")
  }, colDrag("supply")), labelOf("supply"), cfgOpen ? React.createElement("span", {
    className: "th-resize",
    onMouseDown: function onMouseDown(e) {
      return startColResize(e, "supply");
    },
    draggable: false
  }) : null), React.createElement("div", _objectSpread({
    className: "el-vat th-col",
    style: cs("vat")
  }, colDrag("vat")), labelOf("vat"), cfgOpen ? React.createElement("span", {
    className: "th-resize",
    onMouseDown: function onMouseDown(e) {
      return startColResize(e, "vat");
    },
    draggable: false
  }) : null), React.createElement("div", _objectSpread({
    className: "el-memo th-col",
    style: cs("memo")
  }, colDrag("memo")), labelOf("memo"), cfgOpen ? React.createElement("span", {
    className: "th-resize",
    onMouseDown: function onMouseDown(e) {
      return startColResize(e, "memo");
    },
    draggable: false
  }) : null), customCols.map(function (col) {
    return React.createElement("div", _objectSpread({
      key: col.key,
      className: "el-cust-h th-col",
      title: "\uB4DC\uB798\uADF8\uD558\uC5EC \uC5F4 \uC774\uB3D9",
      style: cs(col.key)
    }, colDrag(col.key)), labelOf(col.key), cfgOpen ? React.createElement("span", {
      className: "th-resize",
      onMouseDown: function onMouseDown(e) {
        return startColResize(e, col.key);
      },
      draggable: false
    }) : null);
  })), form.lines.map(function (l, i) {
    var sup = (Number(l.qty) || 0) * (Number(l.price) || 0);
    var v = nmLineVat(l);
    var filled = l.code || l.name || l.qty || l.price;
    return React.createElement("div", {
      key: i,
      className: "eltab-row ".concat(rowSel.has(i) ? "row-sel" : "", " ").concat(!l.code && l.name && nameFocusRow !== i ? "row-reco" : ""),
      onFocusCapture: function onFocusCapture() {
        return setActiveRow(i);
      },
      style: {
        gridTemplateColumns: gridTmpl
      },
      onDragOver: function onDragOver(e) {
        if (dragLine.current != null) e.preventDefault();
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        moveLine(dragLine.current, i);
        dragLine.current = null;
      }
    }, React.createElement("div", {
      className: "el-no",
      draggable: true,
      onDragStart: function onDragStart() {
        dragLine.current = i;
      },
      onDragEnd: function onDragEnd() {
        dragLine.current = null;
      },
      onMouseDown: function onMouseDown(e) {
        if (e.target.closest(".el-rm")) return;
        var val = !rowSel.has(i);
        rowDragPaint.current = {
          val: val
        };
        setRowSel(function (prev) {
          var n = new Set(prev);
          if (val) n.add(i);else n.delete(i);
          return n;
        });
      },
      onMouseEnter: function onMouseEnter() {
        if (rowDragPaint.current) setRowSel(function (prev) {
          var n = new Set(prev);
          if (rowDragPaint.current.val) n.add(i);else n.delete(i);
          return n;
        });
      },
      title: "\uB4DC\uB798\uADF8\uD558\uC5EC \uD589 \uC774\uB3D9 \xB7 \uBC88\uD638\uB97C \uD6D1\uC73C\uBA74 \uC5EC\uB7EC \uD589 \uC120\uD0DD"
    }, React.createElement("span", {
      className: "el-numbox"
    }, i + 1)), React.createElement("div", {
      className: "el-name el-namewrap ".concat(l.name && l.name.trim() && !l.code ? "is-nocode" : "", " ").concat(errKey === "code" && l.name && l.name.trim() && !l.code || errKey === "lines" && i === 0 && !valid.length ? "is-bad" : ""),
      style: cs("name")
    }, l.code ? React.createElement("span", {
      className: "el-codechip",
      title: "\uD488\uBAA9\uCF54\uB4DC"
    }, l.code) : l.name && l.name.trim() ? React.createElement("span", {
      className: "el-codechip el-codechip-miss",
      title: "\uD488\uBAA9\uCF54\uB4DC \uD544\uC694"
    }, "\uCF54\uB4DC\uC5C6\uC74C") : null, React.createElement("input", {
      className: "el-inp",
      "data-r": i,
      "data-c": 0,
      value: l.name,
      onDoubleClick: function onDoubleClick() {
        return setPicker({
          kind: "item",
          row: i,
          q: l.name || l.code,
          mapName: l.name || l.code
        });
      },
      onFocus: function onFocus() {
        setActiveRow(i);
        setNameFocusRow(i);
      },
      onBlur: function onBlur() {
        return setNameFocusRow(function (r) {
          return r === i ? null : r;
        });
      },
      onChange: function onChange(e) {
        return setLine(i, {
          name: e.target.value
        });
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          var nm = (l.name || "").trim();
          var byName = nm ? ITEM_MASTER.filter(function (x) {
            return x.name === nm;
          }) : [];
          var exact = nm ? ITEM_MASTER.find(function (x) {
            return String(x.code || "") === nm;
          }) || (byName.length === 1 ? byName[0] : null) : null;
          if (exact) {
            e.preventDefault();
            applyItem(i, exact);
            setTimeout(function () {
              return focusCell(i, nextCol(0) != null ? nextCol(0) : 2);
            }, 0);
            return;
          }
          if (nm && !l.code) {
            e.preventDefault();
            setPicker({
              kind: "item",
              row: i,
              q: nm,
              mapName: nm
            });
            return;
          }
        }
        onCellKey(e, i, 0);
      },
      placeholder: "\uD488\uBAA9\uBA85"
    }), React.createElement("button", {
      type: "button",
      className: "el-codesearch",
      tabIndex: -1,
      title: "\uD488\uBAA9 \uAC80\uC0C9 (F3)",
      onClick: function onClick() {
        return setPicker({
          kind: "item",
          row: i,
          q: l.name || l.code,
          mapName: l.name || l.code
        });
      }
    }, I.search)), React.createElement("input", {
      className: "el-spec el-inp",
      style: cs("spec"),
      "data-r": i,
      "data-c": 1,
      value: l.spec,
      onChange: function onChange(e) {
        return setLine(i, {
          spec: e.target.value
        });
      },
      onKeyDown: function onKeyDown(e) {
        return onCellKey(e, i, 1);
      }
    }), React.createElement("input", {
      className: "el-unit el-inp",
      style: cs("unit"),
      value: l.unit,
      onChange: function onChange(e) {
        return setLine(i, {
          unit: e.target.value
        });
      },
      placeholder: ""
    }), React.createElement("div", {
      className: "el-qty-wrap",
      style: cs("qty")
    }, React.createElement("input", {
      className: "el-qty el-inp is-mono is-right",
      "data-r": i,
      "data-c": 2,
      value: l.qty,
      onChange: function onChange(e) {
        return setLine(i, {
          qty: e.target.value.replace(/[^\d]/g, "")
        });
      },
      onKeyDown: function onKeyDown(e) {
        return onCellKey(e, i, 2);
      },
      inputMode: "numeric"
    }), !l.code && l.name && nameFocusRow !== i ? React.createElement("div", {
      className: "el-recos el-recos-qty"
    }, React.createElement("span", {
      className: "el-reco-lbl"
    }, "\uCD94\uCC9C"), recommendFor(l.name).map(function (rec) {
      return React.createElement("button", {
        key: rec.code,
        type: "button",
        className: "el-reco",
        title: "".concat(rec.code, " \xB7 ").concat(_fmt(rec.price), "\uC6D0"),
        onMouseDown: function onMouseDown(ev) {
          ev.preventDefault();
          applyItem(i, rec);
        }
      }, rec.name, rec.spec ? React.createElement("span", {
        className: "el-reco-spec"
      }, rec.spec) : null, rec.unit ? React.createElement("span", {
        className: "el-reco-spec"
      }, rec.unit) : null);
    }), React.createElement("button", {
      type: "button",
      className: "el-reco el-reco-map",
      onMouseDown: function onMouseDown(ev) {
        ev.preventDefault();
        setPicker({
          kind: "item",
          row: i,
          q: l.name,
          mapName: l.name
        });
      }
    }, "\uC2E0\uADDC")) : null), React.createElement("div", {
      className: "el-price-wrap",
      style: cs("price")
    }, React.createElement("input", {
      className: "el-price el-inp is-mono is-right ".concat(l.priceF ? "is-formula" : ""),
      "data-r": i,
      "data-c": 3,
      value: l.priceF !== "" && l.priceF != null && l.priceF !== undefined ? l.priceF : l.price === "" ? "" : _fmt(l.price),
      onChange: function onChange(e) {
        var v = e.target.value;
        if (v.trim().startsWith("=")) {
          var computed = evalFormula(v, {
            qty: l.qty,
            price: l.price,
            cost: (recentOf(l)[0] || {}).price
          });
          setLine(i, {
            priceF: v,
            price: computed == null ? l.price : computed
          });
        } else {
          setLine(i, {
            priceF: "",
            price: v.replace(/[^\d]/g, "")
          });
        }
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter" && l.priceF) {
          setLine(i, {
            priceF: ""
          });
        }
        onCellKey(e, i, 3);
      },
      onFocus: function onFocus() {
        return setActiveRow(i);
      },
      title: l.priceF ? l.priceF + " = " + _fmt(l.price) + "원" : "= 로 시작하면 수식 (예: =수량*단가)",
      placeholder: function () {
        var r = recentOf(l);
        return r.length ? _fmt(r[0].price) : "";
      }()
    })), React.createElement("div", {
      className: "el-supply el-cell",
      style: cs("supply")
    }, sup ? _fmt(sup) : ""), React.createElement("div", {
      className: "el-vat-wrap",
      style: cs("vat")
    }, React.createElement("input", {
      className: "el-vat-inp el-inp is-mono is-right",
      "data-r": i,
      "data-c": 90,
      value: l.vat != null && l.vat !== "" ? _fmt(Number(l.vat) || 0) : sup ? _fmt(effVat(l)) : "",
      inputMode: "numeric",
      onFocus: function onFocus(e) {
        return e.target.select();
      },
      onChange: function onChange(e) {
        return setLine(i, {
          vat: e.target.value.replace(/[^\d]/g, "")
        });
      },
      onKeyDown: function onKeyDown(e) {
        return onCellKey(e, i, 90);
      }
    })), React.createElement("div", {
      className: "el-memo-wrap",
      style: cs("memo")
    }, React.createElement("input", {
      className: "el-memo el-inp",
      "data-r": i,
      "data-c": 4,
      value: l.memo,
      onChange: function onChange(e) {
        return setLine(i, {
          memo: e.target.value
        });
      },
      onKeyDown: function onKeyDown(e) {
        return onCellKey(e, i, 4);
      },
      placeholder: ""
    })), customCols.map(function (col) {
      return col.type === "formula" || col.type === "source" ? React.createElement("div", {
        key: col.key,
        className: "el-cell el-cust",
        style: cs(col.key)
      }, calcCustom(col, l)) : React.createElement("input", {
        key: col.key,
        className: "el-inp el-cust-inp ".concat(col.type === "money" ? "is-mono is-right" : ""),
        style: cs(col.key),
        "data-r": i,
        "data-c": custDataC[col.key],
        onKeyDown: function onKeyDown(e) {
          return onCellKey(e, i, custDataC[col.key]);
        },
        type: col.type === "date" ? "date" : "text",
        value: col.type === "money" ? l.custom && l.custom[col.key] != null && l.custom[col.key] !== "" ? _fmt(l.custom[col.key]) : col.dflt ? _fmt(col.dflt) : "" : l.custom && l.custom[col.key] || col.dflt || "",
        onChange: function onChange(e) {
          var raw = col.type === "money" ? e.target.value.replace(/[^\d]/g, "") : e.target.value;
          setLine(i, {
            custom: _objectSpread(_objectSpread({}, l.custom || {}), {}, _defineProperty({}, col.key, raw))
          });
        },
        placeholder: col.type === "money" ? "0" : col.label
      });
    }));
  }), React.createElement("button", {
    type: "button",
    className: "eltab-addzone",
    onClick: addBlankAtEnd,
    tabIndex: -1,
    "aria-label": "\uBE48 \uC904 \uCD94\uAC00"
  }), React.createElement("div", {
    className: "eltab-row eltab-foot",
    style: {
      gridTemplateColumns: gridTmpl
    }
  }, React.createElement("div", {
    className: "el-no"
  }), React.createElement("div", {
    className: "el-name",
    style: cs("name")
  }), React.createElement("div", {
    className: "el-spec",
    style: cs("spec")
  }), React.createElement("div", {
    className: "el-unit",
    style: cs("unit")
  }), React.createElement("div", {
    className: "el-qty is-right",
    style: cs("qty")
  }, valid.reduce(function (s, l) {
    return s + (Number(l.qty) || 0);
  }, 0) || 0), React.createElement("div", {
    className: "el-price",
    style: cs("price")
  }), React.createElement("div", {
    className: "el-supply is-right",
    style: cs("supply")
  }, _fmt(supply)), React.createElement("div", {
    className: "el-vat is-right",
    style: cs("vat")
  }, _fmt(vat)), React.createElement("div", {
    className: "el-memo",
    style: cs("memo")
  }), customCols.map(function (col) {
    return React.createElement("div", {
      key: col.key,
      style: cs(col.key)
    });
  }))), React.createElement("div", {
    className: "eltab-addcol",
    style: {
      display: "none"
    }
  }, React.createElement("button", {
    type: "button",
    className: "addcol-main",
    onClick: function onClick() {
      return setColModal(true);
    }
  }, I.plus, " \uC5F4 \uCD94\uAC00"), customCols.length > 0 ? React.createElement("div", {
    className: "addcol-tools"
  }, React.createElement("button", {
    type: "button",
    className: "addcol-link",
    onClick: function onClick() {
      try {
        localStorage.setItem("nonamed.sales.entryCols.v1", JSON.stringify(customCols));
      } catch (e) {}
      showToast("현재 열 구성을 저장했습니다. 다음에도 그대로 유지됩니다.");
    }
  }, "\uC124\uC815 \uC800\uC7A5"), React.createElement("span", {
    className: "addcol-sep"
  }), React.createElement("button", {
    type: "button",
    className: "addcol-link addcol-link-muted",
    onClick: _asyncToGenerator(_regenerator().m(function _callee3() {
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return nmAsk({
              title: "열 초기화",
              message: "추가한 열을 모두 초기화하시겠습니까?",
              confirmLabel: "초기화",
              danger: true
            });
          case 1:
            if (!_context3.v) {
              _context3.n = 2;
              break;
            }
            customCols.slice().forEach(function (c) {
              return onRemoveCol(c.key);
            });
          case 2:
            return _context3.a(2);
        }
      }, _callee3);
    }))
  }, "\uCD08\uAE30\uD654")) : null), !recHidden ? renderZone("right") : React.createElement("button", {
    type: "button",
    className: "recside-show",
    title: "\uD488\uBAA9 \uC815\uBCF4 \uC704\uC82F \uBCF4\uAE30",
    onClick: function onClick() {
      return setRecHidden(false);
    }
  }, "\u2039 \uC704\uC82F"), panelPickFor ? React.createElement(PanelFieldPicker, {
    open: !!panelPickFor,
    selected: (panelApi.panels.find(function (p) {
      return p.id === panelPickFor;
    }) || {}).fields || [],
    onToggle: function onToggle(k) {
      return panelApi.toggleField(panelPickFor, k);
    },
    onClose: function onClose() {
      return setPanelPickFor(null);
    }
  }) : null, React.createElement(PanelSettingsModal, {
    open: !!panelNameFor,
    initialName: panelNameFor && panelNameFor.name || "",
    initialFields: panelNameFor && (panelApi.panels.find(function (p) {
      return p.id === panelNameFor.id;
    }) || {}).fields || [],
    onSave: function onSave(n, fields) {
      if (panelNameFor.mode === "new") panelApi.addPanel(n, fields);else {
        panelApi.renamePanel(panelNameFor.id, n);
        panelApi.setPanelFields(panelNameFor.id, fields);
      }
      setPanelNameFor(null);
    },
    onClose: function onClose() {
      return setPanelNameFor(null);
    }
  })), !recHidden ? React.createElement("div", {
    className: "entry-zones-bottom"
  }, renderZone("bottom")) : null, cfgOpen ? React.createElement("div", {
    className: "enter-cfg enter-cfg-bottom"
  }, React.createElement("span", {
    className: "enter-cfg-lbl"
  }, "\uC0C1\uB2E8 \uD56D\uBAA9 \uC21C\uC11C"), React.createElement("div", {
    className: "enter-chips"
  }, gridKeys.map(function (k, idx) {
    var label = k === "date" ? "거래일자" : k === "partner" ? "거래처" : k === "mgr" ? "담당자" : (hdrFields.find(function (f) {
      return f.key === k;
    }) || {}).label || k;
    return React.createElement("span", {
      key: k,
      className: "enter-chip",
      draggable: true,
      onDragStart: function onDragStart() {
        gridDrag.current = k;
      },
      onDragOver: function onDragOver(e) {
        return e.preventDefault();
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        moveGrid(gridDrag.current, k);
        gridDrag.current = null;
      },
      title: "\uB4DC\uB798\uADF8\uD558\uC5EC \uC21C\uC11C \uBCC0\uACBD"
    }, React.createElement("span", {
      className: "enter-num"
    }, idx + 1), label);
  }))) : null, cfgOpen ? React.createElement("div", {
    className: "enter-cfg enter-cfg-bottom"
  }, React.createElement("span", {
    className: "enter-cfg-lbl"
  }, "\uD488\uBAA9 \uC5F4 \uC5D4\uD130 \uC21C\uC11C"), React.createElement("div", {
    className: "enter-chips"
  }, function () {
    var n = 0;
    return fullSeq.map(function (k) {
      var sk = enterSkip.includes(k) && k !== "name";
      if (!sk) n++;
      return React.createElement("span", {
        key: k,
        className: "enter-chip" + (sk ? " is-skip" : ""),
        draggable: true,
        onDragStart: function onDragStart() {
          enterDrag.current = k;
        },
        onDragOver: function onDragOver(e) {
          return e.preventDefault();
        },
        onDrop: function onDrop(e) {
          e.preventDefault();
          moveEnter(enterDrag.current, k);
          enterDrag.current = null;
        },
        onClick: function onClick() {
          if (k === "name") return;
          setEnterSkip(function (prev) {
            return prev.includes(k) ? prev.filter(function (x) {
              return x !== k;
            }) : [].concat(_toConsumableArray(prev), [k]);
          });
        },
        title: k === "name" ? "드래그하여 순서 변경" : "누르면 건너뛰기 켜기·끄기 · 드래그하여 순서 변경"
      }, React.createElement("span", {
        className: "enter-num"
      }, sk ? "–" : n), (navByKey[k] || {}).label || k);
    });
  }())) : null, err ? React.createElement("div", {
    className: "fset-err"
  }, err) : null), cfgOpen ? React.createElement("footer", {
    className: "modal-foot nm-cfgwin-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: cfgCancel
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      return setEntrySaveOpen(true);
    }
  }, "\uB2E4\uB978 \uC774\uB984\uC73C\uB85C \uC800\uC7A5"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: cfgSave
  }, function () {
    var av = entryViews.find(function (v) {
      return v.code === activeEntryView;
    });
    return av ? "'" + av.name + "' 저장" : "저장";
  }()))) : React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }, React.createElement("span", {
    className: "ff-k"
  }, "\uD569\uACC4"), React.createElement("span", {
    className: "ff-v entry-total"
  }, _fmt(supply + vat), "\uC6D0"), React.createElement("span", {
    className: "entry-sub"
  }, "(\uACF5\uAE09 ", _fmt(supply), " + \uBD80\uAC00\uC138 ", _fmt(vat), ")")), React.createElement("div", {
    className: "ff-right"
  }, form.chk ? null : React.createElement("div", {
    className: "seg seg-sm entry-status-seg",
    title: hasUnmapped ? "미등록(코드 없는) 품목이 있어 주문으로 저장됩니다" : "저장 상태"
  }, ["완료", "주문"].map(function (k) {
    return React.createElement("button", {
      key: k,
      type: "button",
      disabled: hasUnmapped && k === "완료",
      className: "seg-item ".concat(effStatus === k ? "is-on" : ""),
      onClick: function onClick() {
        return setForm(function (f) {
          return _objectSpread(_objectSpread({}, f), {}, {
            status: k
          });
        });
      }
    }, k);
  })), hasUnmapped && !form.chk ? React.createElement("span", {
    className: "entry-status-note"
  }, "\uBBF8\uB4F1\uB85D \uD488\uBAA9 \uC788\uC74C \u2192 \uC8FC\uBB38") : null, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: requestClose
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "submit",
    className: "btn-primary"
  }, form.chk ? "확인 완료" : form.editId ? "수정저장" : "저장", " ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8")), form.editId ? React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-danger",
    onClick: function onClick() {
      return setDelPrompt(true);
    }
  }, "\uC0AD\uC81C") : null))), cfgOpen ? React.createElement("div", {
    className: "nm-cfgwin-scrim"
  }) : null, cfgOpen && cfgGhost ? React.createElement("div", {
    className: "nm-cfg-ghost",
    "aria-hidden": "true",
    ref: function ref(el) {
      if (el) el.inert = true;
    },
    style: {
      left: cfgGhost.l,
      top: cfgGhost.t,
      width: cfgGhost.w,
      height: cfgGhost.h
    },
    dangerouslySetInnerHTML: {
      __html: cfgGhost.html
    }
  }) : null, delPrompt ? React.createElement(ConfirmModal, {
    open: true,
    title: "\uC804\uD45C \uC0AD\uC81C",
    tone: "danger",
    message: "".concat(form.editId, " \uC804\uD45C\uB97C \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uCD5C\uADFC \uC804\uD45C\uC5D0\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4"),
    confirmLabel: "\uC0AD\uC81C",
    onConfirm: function onConfirm() {
      setDelPrompt(false);
      onDelete && onDelete(form.editId);
    },
    onClose: function onClose() {
      return setDelPrompt(false);
    }
  }) : null, (picker === null || picker === void 0 ? void 0 : picker.kind) === "partner" ? React.createElement(PickerOverlay, {
    title: "\uAC70\uB798\uCC98 \uAC80\uC0C9",
    items: PARTNER_MASTER.map(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        _key: p.code
      });
    }),
    fields: ["name", "code", "ceo", "region"],
    columns: [{
      key: "code",
      label: "코드",
      width: "90px",
      mono: true
    }, {
      key: "name",
      label: "거래처명",
      width: "minmax(120px,1.4fr)",
      strong: true
    }, {
      key: "ceo",
      label: "대표자",
      width: "90px"
    }, {
      key: "phone",
      label: "전화번호",
      width: "130px",
      mono: true
    }, {
      key: "region",
      label: "지역",
      width: "90px"
    }],
    initialQuery: picker.q,
    onPick: function onPick(it) {
      setF("partner", it.name);
      if (resolvePartnerItems) {
        setForm(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            partner: it.name,
            partnerCode: String(it.code || ""),
            lines: resolvePartnerItems(it.name, p.lines)
          });
        });
      }
      setPicker(null);
      setTimeout(function () {
        return focusSel(mgrRef);
      }, 20);
    },
    onNew: function onNew() {
      if (window.PartnerEntryModal) {
        setNewPartner({
          name: picker.q || ""
        });
        setPicker(null);
      } else window.location.href = "거래처등록.html";
    },
    onClose: function onClose() {
      return setPicker(null);
    }
  }) : null, newPartner ? React.createElement(window.PartnerEntryModal, {
    initialName: newPartner.name,
    onSaved: function onSaved(p) {
      if (!PARTNER_MASTER.some(function (x) {
        return x.name === p.name;
      })) PARTNER_MASTER.push(p);
      setF("partner", p.name);
      setNewPartner(null);
      setTimeout(function () {
        return focusSel(mgrRef);
      }, 20);
    },
    onClose: function onClose() {
      return setNewPartner(null);
    }
  }) : null, (picker === null || picker === void 0 ? void 0 : picker.kind) === "mgr" ? React.createElement(PickerOverlay, {
    title: "\uB2F4\uB2F9\uC790 \uAC80\uC0C9",
    items: MGR_MASTER.map(function (m) {
      return _objectSpread(_objectSpread({}, m), {}, {
        _key: m.code
      });
    }),
    fields: ["name", "code", "dept"],
    columns: [{
      key: "code",
      label: "사번",
      width: "80px",
      mono: true
    }, {
      key: "name",
      label: "담당자",
      width: "minmax(100px,1fr)",
      strong: true
    }, {
      key: "dept",
      label: "부서",
      width: "100px"
    }, {
      key: "phone",
      label: "연락처",
      width: "140px",
      mono: true
    }],
    initialQuery: picker.q,
    onPick: function onPick(it) {
      setF("mgr", it.name);
      setPicker(null);
      setTimeout(function () {
        return focusCell(0, 0);
      }, 20);
    },
    onNew: function onNew() {
      if (window.PartnerEntryModal) {
        setNewMgr({
          name: picker.q || ""
        });
        setPicker(null);
      } else window.location.href = "거래처등록.html";
    },
    onClose: function onClose() {
      return setPicker(null);
    }
  }) : null, newMgr ? React.createElement(window.PartnerEntryModal, {
    mode: "\uC0AC\uC6D0",
    initialName: newMgr.name,
    onSaved: function onSaved(p) {
      if (!MGR_MASTER.some(function (x) {
        return String(x.code) === String(p.code);
      })) MGR_MASTER.push({
        name: p.name,
        code: p.code,
        dept: p.dept || "",
        phone: p.phone || ""
      });
      setF("mgr", p.name);
      setNewMgr(null);
      setTimeout(function () {
        return focusCell(0, 0);
      }, 20);
    },
    onClose: function onClose() {
      return setNewMgr(null);
    }
  }) : null, (picker === null || picker === void 0 ? void 0 : picker.kind) === "item" ? React.createElement(PickerOverlay, {
    title: "\uD488\uBAA9 \uAC80\uC0C9",
    items: ITEM_MASTER.map(function (it) {
      return _objectSpread(_objectSpread({}, it), {}, {
        _key: it.code
      });
    }),
    fields: ["code", "name", "spec"],
    columns: [{
      key: "code",
      label: "품목코드",
      width: "100px",
      mono: true
    }, {
      key: "name",
      label: "품목명",
      width: "minmax(120px,1.4fr)",
      strong: true
    }, {
      key: "spec",
      label: "규격",
      width: "80px"
    }, {
      key: "unit",
      label: "단위",
      width: "60px"
    }, {
      key: "price",
      label: "단가",
      width: "100px",
      align: "right",
      mono: true,
      fmt: function fmt(v) {
        return _fmt(v);
      }
    }],
    initialQuery: picker.q,
    onPick: function onPick(it) {
      applyItem(picker.row, it);
      if (picker.mapName && onMap) onMap(form.partner, picker.mapName, it);
      setPicker(null);
      setTimeout(function () {
        return focusCell(picker.row, 2);
      }, 0);
    },
    onPickMany: function onPickMany(arr) {
      applyItems(picker.row, arr);
      if (picker.mapName && onMap && arr[0]) onMap(form.partner, picker.mapName, arr[0]);
      setPicker(null);
      setTimeout(function () {
        return focusCell(picker.row, 2);
      }, 0);
    },
    onNew: function onNew() {
      setNewItem({
        row: picker.row,
        name: picker.q || ""
      });
      setPicker(null);
    },
    onClose: function onClose() {
      return setPicker(null);
    }
  }) : null, newItem ? React.createElement(NewItemModal, {
    initialName: newItem.name,
    onSave: function onSave(it) {
      applyItem(newItem.row, it);
      if (onMap) onMap(form.partner, it.name, it);
      var row = newItem.row;
      setNewItem(null);
      setTimeout(function () {
        return focusCell(row, 2);
      }, 0);
    },
    onClose: function onClose() {
      return setNewItem(null);
    }
  }) : null, hdrLk.UI(), colModal ? React.createElement(CcAddCol, {
    entryMode: true,
    types: ["text", "money"],
    nextCode: "품목 줄 열 추가",
    existing: customCols,
    onAdd: function onAdd(c) {
      onAddCol(c);
      setColModal(false);
    },
    onClose: function onClose() {
      return setColModal(false);
    }
  }) : null, editCol ? function () {
    var sysT = function sysT(k) {
      return k === "name" || k === "code" ? "code" : ["qty", "price", "supply", "vat"].includes(k) ? "money" : "text";
    };
    return React.createElement(CcAddCol, {
      entryMode: true,
      types: editCol._base ? [sysT(editCol.key)] : nmEntryTypes(["text", "money"], editCol),
      initial: editCol._base ? _objectSpread(_objectSpread({}, editCol), {}, {
        type: sysT(editCol.key)
      }) : editCol,
      existing: customCols,
      onAdd: function onAdd(c) {
        if (editCol._base) {
          setBaseLabels(function (p) {
            return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, editCol.key, c.label));
          });
        } else if (onUpdateCol) onUpdateCol(editCol.key, c);
        setEditCol(null);
      },
      onClose: function onClose() {
        return setEditCol(null);
      }
    });
  }() : null, gridCfgFor ? function () {
    var isX = !!hdrFields.find(function (f) {
      return f.key === gridCfgFor.key;
    });
    var sysT = gridCfgFor.key === "date" ? "date" : gridCfgFor.key === "partner" || gridCfgFor.key === "mgr" ? "code" : "text";
    return React.createElement(CcAddCol, {
      nextCode: "\uC0C1\uB2E8 \uD56D\uBAA9 \uC124\uC815",
      entryMode: true,
      types: isX ? nmEntryTypes(["text", "money", "date", "lookup"], gridCfgFor.initial) : [sysT],
      existing: hdrFields,
      initial: isX ? gridCfgFor.initial : _objectSpread(_objectSpread({}, gridCfgFor.initial || {}), {}, {
        type: sysT
      }),
      onAdd: function onAdd(c) {
        var k = gridCfgFor.key;
        if (hdrFields.find(function (f) {
          return f.key === k;
        })) setHdrFields(function (prev) {
          return prev.map(function (f) {
            return f.key === k ? _objectSpread(_objectSpread({}, f), c) : f;
          });
        });else setGridMeta(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, _objectSpread(_objectSpread({}, p[k] || {}), {}, {
            label: c.label,
            dflt: c.dflt
          })));
        });
        setGridCfgFor(null);
      },
      onClose: function onClose() {
        return setGridCfgFor(null);
      }
    });
  }() : null, hdrAddOpen ? React.createElement(CcAddCol, {
    entryMode: true,
    types: ["text", "money", "date", "lookup"],
    existing: hdrFields,
    nextCode: "상단 항목 추가",
    onAdd: function onAdd(c) {
      setHdrFields(function (prev) {
        return [].concat(_toConsumableArray(prev), [{
          key: "h" + Date.now().toString(36),
          label: c.label,
          type: c.type,
          srcCat: c.srcCat,
          slot: c.slot,
          dflt: c.dflt || undefined,
          required: c.required || undefined
        }]);
      });
      setHdrAddOpen(false);
    },
    onClose: function onClose() {
      return setHdrAddOpen(false);
    }
  }) : null, entryDonePrompt ? function () {
    var av = entryViews.find(function (v) {
      return v.code === activeEntryView;
    });
    return React.createElement("div", {
      className: "modal-root",
      role: "dialog",
      "aria-modal": "true",
      style: {
        zIndex: 96
      }
    }, React.createElement("div", {
      className: "modal-scrim",
      onClick: function onClick() {
        return setEntryDonePrompt(false);
      }
    }), React.createElement("div", {
      className: "modal modal-confirm"
    }, React.createElement("div", {
      className: "confirm-body"
    }, React.createElement("h2", {
      className: "confirm-title"
    }, "\uD654\uBA74 \uC124\uC815 \uC800\uC7A5"), React.createElement("p", {
      className: "confirm-msg"
    }, av ? "\uBCC0\uACBD\uD55C \uD654\uBA74 \uAD6C\uC131\uC744 ".concat(av.code, " \"").concat(av.name, "\"\uC5D0 \uC801\uC6A9\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC0C8 \uD654\uBA74\uC73C\uB85C \uC800\uC7A5\uD560 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4.") : "변경한 화면 구성을 저장된 화면으로 등록하시겠습니까?")), React.createElement("footer", {
      className: "modal-foot"
    }, React.createElement("div", {
      className: "ff-left"
    }), React.createElement("div", {
      className: "ff-right"
    }, React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        setEntryDonePrompt(false);
        setColPop(null);
        var s = draftSnap.current;
        if (s) {
          setColWidths(s.colWidths);
          setColOrder(s.colOrder);
          setHiddenCols(s.hiddenCols);
          setBaseLabels(s.baseLabels);
          setHdrFields(s.hdrFields);
          if (s.gridOrder !== undefined) setGridOrder(s.gridOrder);
          if (s.enterSeq) setEnterSeq(s.enterSeq);
          if (s.enterSkip) setEnterSkip(s.enterSkip);
          if (onRevertEntryCols) onRevertEntryCols(s.customCols);
        }
        setCfgOpen(false);
      }
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        setEntryDonePrompt(false);
        setCfgOpen(false);
        setColPop(null);
        if (av) {
          setEntryViews(function (prev) {
            return prev.map(function (x) {
              return x.code === av.code ? _objectSpread(_objectSpread({}, x), {}, {
                config: captureEntryConfig()
              }) : x;
            });
          });
          showToast("현재 양식에 적용했습니다");
        }
      }
    }, "\uD604\uC7AC \uC591\uC2DD\uC5D0 \uC801\uC6A9"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      onClick: function onClick() {
        setEntryDonePrompt(false);
        setEntrySaveOpen(true);
      }
    }, "\uC2E0\uADDC \uC800\uC7A5")))));
  }() : null, React.createElement(SaveViewModal, {
    open: entrySaveOpen,
    code: nextViewCode(entryViews),
    onSave: function onSave(n) {
      confirmSaveNewEntry(n);
      cfgSnapRef.current = null;
      setCfgOpen(false);
      setColPop(null);
    },
    onClose: function onClose() {
      return setEntrySaveOpen(false);
    }
  }), React.createElement(SaveViewModal, {
    open: !!entryRenameCode,
    title: "\uD654\uBA74 \uC774\uB984 \uBCC0\uACBD",
    saveLabel: "\uBCC0\uACBD",
    initialName: (entryViews.find(function (v) {
      return v.code === entryRenameCode;
    }) || {}).name || "",
    onSave: confirmRenameEntry,
    onClose: function onClose() {
      return setEntryRenameCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!entryOverwriteCode,
    title: "\uD654\uBA74 \uB36E\uC5B4\uC4F0\uAE30",
    message: function () {
      var v = entryViews.find(function (x) {
        return x.code === entryOverwriteCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC9C0\uAE08 \uD654\uBA74 \uAD6C\uC131\uC73C\uB85C \uB36E\uC5B4\uC4F0\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    confirmLabel: "\uB36E\uC5B4\uC4F0\uAE30",
    onConfirm: confirmOverwriteEntry,
    onClose: function onClose() {
      return setEntryOverwriteCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!entryDeleteCode,
    title: "\uD654\uBA74 \uC0AD\uC81C",
    danger: true,
    confirmLabel: "\uC0AD\uC81C",
    message: function () {
      var v = entryViews.find(function (x) {
        return x.code === entryDeleteCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC774 \uC791\uC5C5\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4") : "";
    }(),
    onConfirm: confirmDeleteEntry,
    onClose: function onClose() {
      return setEntryDeleteCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: closeAsk,
    title: "\uC785\uB825 \uCDE8\uC18C",
    danger: true,
    confirmLabel: "\uB2EB\uAE30",
    message: "\uC800\uC7A5\uD558\uC9C0 \uC54A\uACE0 \uB2EB\uC73C\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC785\uB825\uD55C \uB0B4\uC6A9\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4",
    onConfirm: function onConfirm() {
      setCloseAsk(false);
      handleCancel();
    },
    onClose: function onClose() {
      return setCloseAsk(false);
    }
  }));
}
var LEDGER_COLS = [{
  key: "date",
  label: "일자",
  width: "92px",
  kind: "date"
}, {
  key: "summary",
  label: "적요",
  width: "minmax(150px,1fr)",
  kind: "name"
}, {
  key: "inAmt",
  label: "매출액",
  width: "100px",
  kind: "money"
}, {
  key: "outAmt",
  label: "수금액",
  width: "100px",
  kind: "money"
}, {
  key: "bal",
  label: "잔액",
  width: "110px",
  kind: "money"
}, {
  key: "memo",
  label: "비고",
  width: "72px",
  kind: "text"
}];
function LedgerModal(_ref23) {
  var info = _ref23.info,
    rows = _ref23.rows,
    payments = _ref23.payments,
    onClose = _ref23.onClose,
    onOpen = _ref23.onOpen;
  var cc = useColConfig({
    allColumns: LEDGER_COLS,
    defaultVisible: LEDGER_COLS.map(function (c) {
      return c.key;
    }),
    prefix: "nonamed.sales.ledger"
  });
  var displayCols = cc.cfg ? cc.allCols : cc.visibleCols;
  var dragKey = useRef(null);
  var _useState187 = useState(null),
    _useState188 = _slicedToArray(_useState187, 2),
    colPop = _useState188[0],
    setColPop = _useState188[1];
  var _useState189 = useState(false),
    _useState190 = _slicedToArray(_useState189, 2),
    addColOpen = _useState190[0],
    setAddColOpen = _useState190[1];
  var _useState191 = useState(null),
    _useState192 = _slicedToArray(_useState191, 2),
    editCol = _useState192[0],
    setEditCol = _useState192[1];
  var _useState193 = useState(false),
    _useState194 = _slicedToArray(_useState193, 2),
    saveOpen = _useState194[0],
    setSaveOpen = _useState194[1];
  var _useState195 = useState(null),
    _useState196 = _slicedToArray(_useState195, 2),
    renameCode = _useState196[0],
    setRenameCode = _useState196[1];
  var _useState197 = useState(null),
    _useState198 = _slicedToArray(_useState197, 2),
    owCode = _useState198[0],
    setOwCode = _useState198[1];
  var _useState199 = useState(null),
    _useState200 = _slicedToArray(_useState199, 2),
    delCode = _useState200[0],
    setDelCode = _useState200[1];
  var _useState201 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.ledger.fields.v1")) || [];
      } catch (e) {
        return [];
      }
    }),
    _useState202 = _slicedToArray(_useState201, 2),
    extraFields = _useState202[0],
    setExtraFields = _useState202[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.ledger.fields.v1", JSON.stringify(extraFields));
    } catch (e) {}
  }, [extraFields]);
  var _useState203 = useState(false),
    _useState204 = _slicedToArray(_useState203, 2),
    fieldPickOpen = _useState204[0],
    setFieldPickOpen = _useState204[1];
  var LAYOUT_KEY = "nonamed.sales.ledger.layout.v1";
  var _useState205 = useState(false),
    _useState206 = _slicedToArray(_useState205, 2),
    layoutMode = _useState206[0],
    setLayoutMode = _useState206[1];
  var _useState207 = useState(false),
    _useState208 = _slicedToArray(_useState207, 2),
    ldDonePrompt = _useState208[0],
    setLdDonePrompt = _useState208[1];
  var _useState209 = useState(function () {
      try {
        var b = JSON.parse(localStorage.getItem(LAYOUT_KEY)) || null;
        if (b && b.seeded && (b.tables || []).some(function (t) {
          return t.id === "stx";
        }) && !(b.txtables || []).length) {
          b = _objectSpread(_objectSpread({}, b), {}, {
            tables: b.tables.filter(function (t) {
              return t.id !== "stx";
            }),
            txtables: [{
              id: "stx"
            }]
          });
        }
        return b;
      } catch (e) {
        return null;
      }
    }),
    _useState210 = _slicedToArray(_useState209, 2),
    blocks = _useState210[0],
    setBlocks = _useState210[1];
  useEffect(function () {
    try {
      if (blocks) localStorage.setItem(LAYOUT_KEY, JSON.stringify(blocks));else localStorage.removeItem(LAYOUT_KEY);
    } catch (e) {}
  }, [blocks]);
  var DEF_POS = {
    title: {
      x: 0,
      y: 16,
      w: 728
    },
    meta: {
      x: 0,
      y: 80,
      w: 728
    },
    party: {
      x: 0,
      y: 108,
      w: 728
    },
    items: {
      x: 0,
      y: 244,
      w: 728
    },
    note: {
      x: 0,
      y: 704,
      w: 728
    },
    issuer: {
      x: 0,
      y: 740,
      w: 728
    }
  };
  var layPos = function layPos(id, dp) {
    return blocks && blocks.pos && blocks.pos[id] || dp || {
      x: 0,
      y: 0,
      w: 300
    };
  };
  var ensureBlocks = function ensureBlocks(prev) {
    return prev && prev.pos ? prev : {
      pos: _objectSpread({}, DEF_POS),
      texts: prev && prev.texts || []
    };
  };
  var layDrag = useRef(null);
  var startBlockDrag = function startBlockDrag(e, id, dp) {
    if (e.target.closest(".lb-resize") || e.target.closest("textarea") || e.target.closest(".lb-hide")) return;
    e.preventDefault();
    var p = layPos(id, dp);
    layDrag.current = {
      id: id,
      sx: e.clientX,
      sy: e.clientY,
      ox: p.x,
      oy: p.y,
      ow: p.w,
      mode: "move",
      dp: dp
    };
  };
  var startBlockResize = function startBlockResize(e, id, dp) {
    e.preventDefault();
    e.stopPropagation();
    var p = layPos(id, dp);
    layDrag.current = {
      id: id,
      sx: e.clientX,
      ox: p.x,
      oy: p.y,
      ow: p.w,
      mode: "resize",
      dp: dp
    };
  };
  useEffect(function () {
    var mv = function mv(e) {
      var d = layDrag.current;
      if (!d) return;
      setBlocks(function (prev) {
        var base = ensureBlocks(prev);
        var p = base.pos && base.pos[d.id] || d.dp || {
          x: 0,
          y: 0,
          w: 300
        };
        var np = d.mode === "move" ? _objectSpread(_objectSpread({}, p), {}, {
          x: Math.max(0, d.ox + e.clientX - d.sx),
          y: Math.max(0, d.oy + e.clientY - d.sy)
        }) : _objectSpread(_objectSpread({}, p), {}, {
          w: Math.max(120, d.ow + e.clientX - d.sx)
        });
        return _objectSpread(_objectSpread({}, base), {}, {
          pos: _objectSpread(_objectSpread({}, base.pos), {}, _defineProperty({}, d.id, np))
        });
      });
    };
    var up = function up() {
      layDrag.current = null;
    };
    window.addEventListener("mousemove", mv);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", mv);
      window.removeEventListener("mouseup", up);
    };
  }, []);
  var addTextBox = function addTextBox() {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var id = "tx" + Date.now().toString(36);
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: _objectSpread(_objectSpread({}, base.pos), {}, _defineProperty({}, id, {
          x: 40,
          y: 320,
          w: 240
        })),
        texts: [].concat(_toConsumableArray(base.texts), [{
          id: id,
          text: "텍스트를 입력하세요"
        }])
      });
    });
  };
  var updateText = function updateText(id, v) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      return _objectSpread(_objectSpread({}, base), {}, {
        texts: base.texts.map(function (t) {
          return t.id === id ? _objectSpread(_objectSpread({}, t), {}, {
            text: v
          }) : t;
        })
      });
    });
  };
  var removeText = function removeText(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var pos = _objectSpread({}, base.pos);
      delete pos[id];
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: pos,
        texts: base.texts.filter(function (t) {
          return t.id !== id;
        })
      });
    });
  };
  var hideBlock = function hideBlock(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var p = base.pos && base.pos[id] || DEF_POS[id];
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: _objectSpread(_objectSpread({}, base.pos), {}, _defineProperty({}, id, _objectSpread(_objectSpread({}, p), {}, {
          hidden: !p.hidden
        })))
      });
    });
  };
  var _useState211 = useState(null),
    _useState212 = _slicedToArray(_useState211, 2),
    selId = _useState212[0],
    setSelId = _useState212[1];
  var _useState213 = useState(null),
    _useState214 = _slicedToArray(_useState213, 2),
    cellMenu = _useState214[0],
    setCellMenu = _useState214[1];
  var _useState215 = useState(null),
    _useState216 = _slicedToArray(_useState215, 2),
    cellSel = _useState216[0],
    setCellSel = _useState216[1];
  var cellSelecting = useRef(false);
  useEffect(function () {
    var up = function up() {
      cellSelecting.current = false;
    };
    window.addEventListener("mouseup", up);
    return function () {
      return window.removeEventListener("mouseup", up);
    };
  }, []);
  var inCellSel = function inCellSel(id, r, c) {
    if (!cellSel || cellSel.id !== id) return false;
    var r1 = Math.min(cellSel.r1, cellSel.r2),
      r2 = Math.max(cellSel.r1, cellSel.r2),
      c1 = Math.min(cellSel.c1, cellSel.c2),
      c2 = Math.max(cellSel.c1, cellSel.c2);
    return r >= r1 && r <= r2 && c >= c1 && c <= c2;
  };
  var _useState217 = useState(null),
    _useState218 = _slicedToArray(_useState217, 2),
    thMenu = _useState218[0],
    setThMenu = _useState218[1];
  var _useState219 = useState(false),
    _useState220 = _slicedToArray(_useState219, 2),
    thLink = _useState220[0],
    setThLink = _useState220[1];
  var fmtOf = function fmtOf(id) {
    return blocks && blocks.fmt && blocks.fmt[id] || {};
  };
  var setFmt = function setFmt(id, patch) {
    if (!id) return;
    setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var fmt = _objectSpread({}, base.fmt || {});
      fmt[id] = _objectSpread(_objectSpread({}, fmt[id] || {}), patch);
      return _objectSpread(_objectSpread({}, base), {}, {
        fmt: fmt
      });
    });
  };
  var blockStyle = function blockStyle(id) {
    var f = fmtOf(id);
    var deco = [f.underline ? "underline" : null, f.strike ? "line-through" : null].filter(Boolean).join(" ");
    return {
      fontFamily: f.font || undefined,
      fontSize: f.size ? f.size + "px" : undefined,
      fontWeight: f.bold ? 700 : undefined,
      fontStyle: f.italic ? "italic" : undefined,
      textDecoration: deco || undefined,
      color: f.color || undefined,
      textAlign: f.align || undefined,
      lineHeight: f.lh || undefined,
      background: f.hl || undefined,
      paddingLeft: f.indent ? f.indent * 16 : undefined
    };
  };
  var LAYS_KEY = LAYOUT_KEY.replace(".layout.v1", ".layouts.v1");
  var readLays = function readLays() {
    try {
      return JSON.parse(localStorage.getItem(LAYS_KEY)) || {};
    } catch (e) {
      return {};
    }
  };
  var saveViewFull = function saveViewFull(n) {
    var code = nextViewCode(cc.views);
    cc.saveView(n);
    try {
      var m = readLays();
      m[code] = blocks;
      localStorage.setItem(LAYS_KEY, JSON.stringify(m));
    } catch (e) {}
  };
  var applyViewFull = function applyViewFull(code) {
    cc.applyView(code);
    var m = readLays();
    if (Object.prototype.hasOwnProperty.call(m, code)) setBlocks(m[code]);
  };
  var overwriteViewFull = function overwriteViewFull(code) {
    cc.overwriteView(code);
    try {
      var m = readLays();
      m[code] = blocks;
      localStorage.setItem(LAYS_KEY, JSON.stringify(m));
    } catch (e) {}
  };
  var addTable = function addTable() {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var id = "tb" + Date.now().toString(36);
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: _objectSpread(_objectSpread({}, base.pos), {}, _defineProperty({}, id, {
          x: 60,
          y: 380,
          w: 340
        })),
        tables: [].concat(_toConsumableArray(base.tables || []), [{
          id: id,
          cells: [["", "", ""], ["", "", ""]]
        }])
      });
    });
  };
  var updateCell = function updateCell(id, r, c, v) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      return _objectSpread(_objectSpread({}, base), {}, {
        tables: (base.tables || []).map(function (t) {
          return t.id === id ? _objectSpread(_objectSpread({}, t), {}, {
            cells: t.cells.map(function (row, ri) {
              return ri === r ? row.map(function (cv, ci) {
                return ci === c ? v : cv;
              }) : row;
            })
          }) : t;
        })
      });
    });
  };
  var tableAddRow = function tableAddRow(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      return _objectSpread(_objectSpread({}, base), {}, {
        tables: (base.tables || []).map(function (t) {
          return t.id === id ? _objectSpread(_objectSpread({}, t), {}, {
            cells: [].concat(_toConsumableArray(t.cells), [t.cells[0].map(function () {
              return "";
            })])
          }) : t;
        })
      });
    });
  };
  var tableAddCol = function tableAddCol(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      return _objectSpread(_objectSpread({}, base), {}, {
        tables: (base.tables || []).map(function (t) {
          return t.id === id ? _objectSpread(_objectSpread({}, t), {}, {
            cells: t.cells.map(function (row) {
              return [].concat(_toConsumableArray(row), [""]);
            })
          }) : t;
        })
      });
    });
  };
  var removeTable = function removeTable(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var pos = _objectSpread({}, base.pos);
      delete pos[id];
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: pos,
        tables: (base.tables || []).filter(function (t) {
          return t.id !== id;
        })
      });
    });
  };
  var tbColResize = function tbColResize(e, id, ci, curW) {
    e.preventDefault();
    e.stopPropagation();
    var sx = e.clientX;
    var sw = curW;
    var move = function move(ev) {
      return setBlocks(function (prev) {
        var base = ensureBlocks(prev);
        return _objectSpread(_objectSpread({}, base), {}, {
          tables: (base.tables || []).map(function (t) {
            if (t.id !== id) return t;
            var colW = (t.colW || t.cells[0].map(function () {
              return 0;
            })).slice();
            while (colW.length < t.cells[0].length) colW.push(0);
            colW[ci] = Math.max(30, sw + ev.clientX - sx);
            return _objectSpread(_objectSpread({}, t), {}, {
              colW: colW
            });
          })
        });
      });
    };
    var _up3 = function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", _up3);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", _up3);
  };
  var imgInputRef = useRef(null);
  var addImage = function addImage(file) {
    var rd = new FileReader();
    rd.onload = function () {
      return setBlocks(function (prev) {
        var base = ensureBlocks(prev);
        var id = "im" + Date.now().toString(36);
        return _objectSpread(_objectSpread({}, base), {}, {
          pos: _objectSpread(_objectSpread({}, base.pos), {}, _defineProperty({}, id, {
            x: 80,
            y: 420,
            w: 200
          })),
          images: [].concat(_toConsumableArray(base.images || []), [{
            id: id,
            src: rd.result
          }])
        });
      });
    };
    rd.readAsDataURL(file);
  };
  var removeImage = function removeImage(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var pos = _objectSpread({}, base.pos);
      delete pos[id];
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: pos,
        images: (base.images || []).filter(function (t) {
          return t.id !== id;
        })
      });
    });
  };
  var addDataField = function addDataField(key) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var id = "df" + Date.now().toString(36);
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: _objectSpread(_objectSpread({}, base.pos), {}, _defineProperty({}, id, {
          x: 60,
          y: 340,
          w: 220
        })),
        datas: [].concat(_toConsumableArray(base.datas || []), [{
          id: id,
          key: key
        }])
      });
    });
  };
  var removeData = function removeData(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var pos = _objectSpread({}, base.pos);
      delete pos[id];
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: pos,
        datas: (base.datas || []).filter(function (t) {
          return t.id !== id;
        })
      });
    });
  };
  var addDataTable = function addDataTable() {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var id = "dt" + Date.now().toString(36);
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: _objectSpread(_objectSpread({}, base.pos), {}, _defineProperty({}, id, {
          x: 60,
          y: 340,
          w: 280
        })),
        dtables: [].concat(_toConsumableArray(base.dtables || []), [{
          id: id,
          keys: ["partner", "bal"]
        }])
      });
    });
  };
  var dtAddKey = function dtAddKey(id, k) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      return _objectSpread(_objectSpread({}, base), {}, {
        dtables: (base.dtables || []).map(function (t) {
          return t.id === id && !t.keys.includes(k) ? _objectSpread(_objectSpread({}, t), {}, {
            keys: [].concat(_toConsumableArray(t.keys), [k])
          }) : t;
        })
      });
    });
  };
  var dtRemoveKey = function dtRemoveKey(id, k) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      return _objectSpread(_objectSpread({}, base), {}, {
        dtables: (base.dtables || []).map(function (t) {
          return t.id === id ? _objectSpread(_objectSpread({}, t), {}, {
            keys: t.keys.filter(function (x) {
              return x !== k;
            })
          }) : t;
        })
      });
    });
  };
  var removeDataTable = function removeDataTable(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var pos = _objectSpread({}, base.pos);
      delete pos[id];
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: pos,
        dtables: (base.dtables || []).filter(function (t) {
          return t.id !== id;
        })
      });
    });
  };
  var addCheck = function addCheck() {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var id = "ck" + Date.now().toString(36);
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: _objectSpread(_objectSpread({}, base.pos), {}, _defineProperty({}, id, {
          x: 60,
          y: 420,
          w: 180
        })),
        checks: [].concat(_toConsumableArray(base.checks || []), [{
          id: id,
          label: "확인함",
          on: false
        }])
      });
    });
  };
  var updateCheck = function updateCheck(id, patch) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      return _objectSpread(_objectSpread({}, base), {}, {
        checks: (base.checks || []).map(function (t) {
          return t.id === id ? _objectSpread(_objectSpread({}, t), patch) : t;
        })
      });
    });
  };
  var removeCheck = function removeCheck(id) {
    return setBlocks(function (prev) {
      var base = ensureBlocks(prev);
      var pos = _objectSpread({}, base.pos);
      delete pos[id];
      return _objectSpread(_objectSpread({}, base), {}, {
        pos: pos,
        checks: (base.checks || []).filter(function (t) {
          return t.id !== id;
        })
      });
    });
  };
  useEffect(function () {
    if (!info) return;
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
  }, [info, onClose]);
  if (!info) return null;
  var pkey = info.key || nmPK(info);
  var partner = nmPName(pkey, info.partner);
  var mp = PARTNER_MASTER.find(function (p) {
    return String(p.code) === pkey;
  }) || PARTNER_MASTER.find(function (p) {
    return p.name === partner;
  });
  var list = rows.filter(function (s) {
    return !s.deleted && nmPK(s) === pkey;
  }).slice().sort(function (a, b) {
    return a.date < b.date ? -1 : 1;
  });
  var led = partnerLedger(pkey, rows, payments);
  var entries = led.entries;
  var run = led.bal;
  var buyTotal = led.sale;
  var period = list.length ? list[0].date + " ~ " + list[list.length - 1].date : TODAY;
  var LD_FIELDS = {
    partner: "거래처명",
    code: "거래처코드",
    ceo: "대표자",
    phone: "전화번호",
    region: "주소",
    period: "거래기간",
    today: "발행일",
    buyTotal: "매출 합계",
    paid: "수금액",
    prev: "전일잔액",
    bal: "잔액",
    count: "거래 건수",
    item1: "첫 품목",
    items: "품목 요약"
  };
  var dataFieldVal = function dataFieldVal(k) {
    return k === "partner" ? partner : k === "code" ? mp ? mp.code : "" : k === "ceo" ? mp ? mp.ceo : "" : k === "phone" ? mp ? mp.phone : "" : k === "region" ? mp ? mp.region : "" : k === "period" ? period : k === "today" ? TODAY : k === "buyTotal" ? _fmt(buyTotal) : k === "paid" ? _fmt(info.paid || 0) : k === "prev" ? _fmt(info.prev || 0) : k === "bal" ? _fmt(run) : k === "count" ? String(list.length) + "건" : k === "item1" ? list[0] && list[0].lines && list[0].lines[0] ? list[0].lines[0].name : "" : k === "items" ? entries.filter(function (e2) {
      return e2.kind !== "수금";
    }).map(function (e2) {
      return e2.summary;
    }).join(", ") : "";
  };
  var cellVal = function cellVal(c, e2) {
    if (c.isCustom) {
      if (c.def && c.def.type === "text" && c.def.text && c.def.text[0] === "@") return dataFieldVal(c.def.text.slice(1));
      return calcFlatCol(c.def, e2, LEDGER_COLS) || "";
    }
    switch (c.key) {
      case "date":
        return e2.date;
      case "summary":
        return e2.summary;
      case "inAmt":
        return e2.kind !== "수금" ? _fmt(e2.amount) : "";
      case "outAmt":
        return e2.kind === "수금" ? _fmt(e2.amount) : "";
      case "bal":
        return _fmt(e2.bal);
      case "memo":
        return e2.memo || "";
      default:
        return e2[c.key] != null ? String(e2[c.key]) : "";
    }
  };
  var carryVal = function carryVal(c, i) {
    return c.key === "date" ? "이월" : c.key === "summary" ? "전기이월" : c.key === "bal" ? _fmt(info.prev || 0) : "";
  };
  var footVal = function footVal(c, i) {
    return i === 0 ? "합  계" : c.key === "inAmt" ? _fmt(buyTotal + (led.adjIn || 0)) : c.key === "outAmt" ? _fmt((led.paid || 0) + (led.adjOut || 0)) : c.key === "bal" ? _fmt(run) : "";
  };
  var alignCls = function alignCls(c) {
    return c.kind === "money" ? "r" : c.kind === "date" ? "c" : c.key === "memo" ? "c sub" : "";
  };
  var seedBlocks = function seedBlocks() {
    var partyRows = [["상호", "@partner", "거래처코드", "@code"], ["대표자", "@ceo", "전화번호", "@phone"], ["주소", "@region", "거래기간", "@period"]];
    var ex = extraFields.map(function (k) {
      return panelFieldValue(k, {
        partner: mp
      });
    });
    for (var i = 0; i < ex.length; i += 2) partyRows.push([ex[i].label, ex[i].value || "", ex[i + 1] ? ex[i + 1].label : "", ex[i + 1] ? ex[i + 1].value || "" : ""]);
    var txBottom = 224 + (entries.length + 5) * 28;
    return {
      pos: {
        stitle: {
          x: 0,
          y: 16,
          w: 728
        },
        smeta: {
          x: 0,
          y: 62,
          w: 728
        },
        sparty: {
          x: 0,
          y: 96,
          w: 728
        },
        stx: {
          x: 0,
          y: 224,
          w: 728
        },
        snote: {
          x: 0,
          y: txBottom + 24,
          w: 728
        },
        sissuer: {
          x: 0,
          y: txBottom + 60,
          w: 728
        }
      },
      texts: [{
        id: "stitle",
        text: "거 래 처 원 장"
      }, {
        id: "smeta",
        text: "거래기간 : " + period + "    발행일 : " + TODAY
      }, {
        id: "snote",
        text: "위와 같이 거래 내역을 알려드립니다."
      }, {
        id: "sissuer",
        text: "nonamed · 서울특별시 중구 · 전화 1588-0000   (인)"
      }],
      tables: [{
        id: "sparty",
        cells: partyRows,
        colW: [90, 250, 90, 250]
      }],
      txtables: [{
        id: "stx"
      }],
      fmt: {
        stitle: {
          align: "center",
          bold: true,
          size: 24
        },
        smeta: {
          align: "center",
          size: 12,
          color: "#68738a"
        },
        snote: {
          size: 12
        },
        sissuer: {
          align: "center",
          size: 11,
          color: "#68738a"
        }
      },
      seeded: true
    };
  };
  var renderLdBlock = function renderLdBlock(id) {
    switch (id) {
      case "title":
        return React.createElement("div", null, React.createElement("div", {
          className: "ld-title"
        }, "\uAC70 \uB798 \uCC98 \uC6D0 \uC7A5"));
      case "meta":
        return React.createElement("div", {
          className: "ld-meta"
        }, React.createElement("span", null, "\uAC70\uB798\uAE30\uAC04 : ", period), React.createElement("span", null, "\uBC1C\uD589\uC77C : ", TODAY));
      case "party":
        return React.createElement("table", {
          className: "ld-party"
        }, React.createElement("tbody", null, React.createElement("tr", null, React.createElement("td", {
          className: "k"
        }, "\uC0C1\uD638"), React.createElement("td", null, React.createElement("b", null, partner)), React.createElement("td", {
          className: "k"
        }, "\uAC70\uB798\uCC98\uCF54\uB4DC"), React.createElement("td", null, mp ? mp.code : "")), React.createElement("tr", null, React.createElement("td", {
          className: "k"
        }, "\uB300\uD45C\uC790"), React.createElement("td", null, mp ? mp.ceo : ""), React.createElement("td", {
          className: "k"
        }, "\uC804\uD654\uBC88\uD638"), React.createElement("td", null, mp ? mp.phone : "")), React.createElement("tr", null, React.createElement("td", {
          className: "k"
        }, "\uC8FC\uC18C"), React.createElement("td", {
          colSpan: 3
        }, mp ? mp.region : "")), function () {
          var ex = extraFields.map(function (k) {
            return _objectSpread({
              key: k
            }, panelFieldValue(k, {
              partner: mp
            }));
          });
          var prs = [];
          for (var i = 0; i < ex.length; i += 2) prs.push(ex.slice(i, i + 2));
          return prs.map(function (pr, ri) {
            return React.createElement("tr", {
              key: "x" + ri
            }, pr.map(function (f) {
              return React.createElement(React.Fragment, {
                key: f.key
              }, React.createElement("td", {
                className: "k"
              }, f.label), React.createElement("td", null, f.value || "—"));
            }), pr.length === 1 ? React.createElement(React.Fragment, null, React.createElement("td", {
              className: "k"
            }), React.createElement("td", null)) : null);
          });
        }()));
      case "items":
        return React.createElement("table", {
          className: "ld-items"
        }, React.createElement("thead", null, React.createElement("tr", null, cc.visibleCols.map(function (c) {
          return React.createElement("th", {
            key: c.key,
            draggable: layoutMode,
            style: {
              width: parseInt(c.width) || undefined,
              cursor: layoutMode ? "grab" : undefined
            },
            onMouseDown: layoutMode ? function (e) {
              return e.stopPropagation();
            } : undefined,
            onDragStart: layoutMode ? function (e) {
              e.stopPropagation();
              dragKey.current = c.key;
            } : undefined,
            onDragOver: layoutMode ? function (e) {
              return e.preventDefault();
            } : undefined,
            onDrop: layoutMode ? function (e) {
              e.preventDefault();
              e.stopPropagation();
              if (dragKey.current && dragKey.current !== c.key) cc.moveCol(dragKey.current, c.key);
              dragKey.current = null;
            } : undefined,
            onContextMenu: layoutMode ? function (e) {
              e.preventDefault();
              e.stopPropagation();
              var card = e.currentTarget.closest(".ledgdoc");
              var cr = card.getBoundingClientRect();
              var b = e.currentTarget.getBoundingClientRect();
              setThLink(false);
              setThMenu({
                key: c.key,
                x: b.left - cr.left + b.width / 2,
                y: b.bottom - cr.top + 4
              });
            } : undefined
          }, c.label);
        }))), React.createElement("tbody", null, React.createElement("tr", {
          className: "ld-carry"
        }, cc.visibleCols.map(function (c) {
          return React.createElement("td", {
            key: c.key,
            className: alignCls(c)
          }, carryVal(c));
        })), entries.map(function (e2, ri) {
          return React.createElement("tr", {
            key: ri
          }, cc.visibleCols.map(function (c) {
            return React.createElement("td", {
              key: c.key,
              className: alignCls(c)
            }, cellVal(c, e2));
          }));
        })), React.createElement("tfoot", null, React.createElement("tr", null, cc.visibleCols.map(function (c, i) {
          return React.createElement("td", {
            key: c.key,
            className: i === 0 ? "c" : alignCls(c)
          }, footVal(c, i));
        }))));
      case "note":
        return React.createElement("div", {
          className: "ld-note"
        }, "\uC704\uC640 \uAC19\uC774 \uAC70\uB798 \uB0B4\uC5ED\uC744 \uC54C\uB824\uB4DC\uB9BD\uB2C8\uB2E4.");
      case "issuer":
        return React.createElement("div", {
          className: "ld-issuer"
        }, "nonamed \xA0\xB7\xA0 \uC11C\uC6B8\uD2B9\uBCC4\uC2DC \uC911\uAD6C \xA0\xB7\xA0 \uC804\uD654 1588-0000 \xA0\xA0(\uC778)");
      default:
        return null;
    }
  };
  var openColPop = function openColPop(e, col) {
    var cell = e.currentTarget;
    var card = cell.closest(".ledgdoc");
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
    var sw = parseInt(col.width) || 100;
    var move = function move(ev) {
      return cc.setWidth(col.key, Math.max(56, sw + ev.clientX - sx));
    };
    var _up4 = function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", _up4);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", _up4);
  };
  var printDoc = function printDoc() {
    var cols = cc.visibleCols;
    var thead = cols.map(function (c) {
      return "<th".concat(parseInt(c.width) ? " style=\"width:".concat(parseInt(c.width), "px\"") : "", ">").concat(c.label, "</th>");
    }).join("");
    var carry = cols.map(function (c) {
      return "<td class=\"".concat(alignCls(c), "\">").concat(carryVal(c), "</td>");
    }).join("");
    var body = entries.map(function (e2) {
      return "<tr>".concat(cols.map(function (c) {
        return "<td class=\"".concat(alignCls(c), "\">").concat(cellVal(c, e2), "</td>");
      }).join(""), "</tr>");
    }).join("");
    var foot = cols.map(function (c, i) {
      return "<td class=\"".concat(i === 0 ? "c" : alignCls(c), "\">").concat(footVal(c, i), "</td>");
    }).join("");
    var exRowsHtml = "";
    {
      var exArr = extraFields.map(function (k) {
        return panelFieldValue(k, {
          partner: mp
        });
      });
      for (var i = 0; i < exArr.length; i += 2) {
        var a2 = exArr[i],
          b2 = exArr[i + 1];
        exRowsHtml += '<tr><td class="k">' + a2.label + '</td><td>' + (a2.value || "") + '</td>' + (b2 ? '<td class="k">' + b2.label + '</td><td>' + (b2.value || "") + '</td>' : '<td class="k"></td><td></td>') + '</tr>';
      }
    }
    var html = "<!DOCTYPE html><html lang=\"ko\"><head><meta charset=\"utf-8\"><title>".concat(partner, " \uAC70\uB798\uCC98\uC6D0\uC7A5</title>\n<style>\nbody{ font-family:\"Noto Sans KR\",\"Malgun Gothic\",sans-serif; color:#1b2437; margin:32px; }\n.doc{ max-width:760px; margin:0 auto; }\n.tt{ text-align:center; font-size:26px; font-weight:800; letter-spacing:14px; padding:6px 0 2px; }\n.tt-u{ border-bottom:3px double #2c4a7c; margin-bottom:14px; }\n.meta{ display:flex; justify-content:space-between; font-size:12px; margin:8px 0; }\ntable{ width:100%; border-collapse:collapse; font-size:12.5px; }\n.party td{ border:1px solid #2c4a7c; padding:5px 8px; }\n.party .k{ background:#eef2f9; text-align:center; width:84px; font-weight:600; }\n.items{ margin-top:12px; }\n.items th{ border:1px solid #2c4a7c; background:#eef2f9; padding:6px 8px; font-weight:700; }\n.items td{ border:1px solid #2c4a7c; padding:6px 8px; }\n.c{ text-align:center; } .r{ text-align:right; font-variant-numeric:tabular-nums; } .sub{ color:#68738a; }\n.carry td{ background:#f7f9fc; font-weight:600; }\ntfoot td{ background:#eef2f9; font-weight:700; }\n.foot-note{ margin-top:18px; text-align:center; font-size:13px; }\n.issuer{ margin-top:14px; text-align:right; font-size:13px; }\n@media print{ body{ margin:12mm; } }\n</style></head><body><div class=\"doc\">\n<div class=\"tt\">\uAC70 \uB798 \uCC98 \uC6D0 \uC7A5</div><div class=\"tt-u\"></div>\n<div class=\"meta\"><span>\uAC70\uB798\uAE30\uAC04 : ").concat(period, "</span><span>\uBC1C\uD589\uC77C : ").concat(TODAY, "</span></div>\n<table class=\"party\">\n<tr><td class=\"k\">\uC0C1\uD638</td><td><b>").concat(partner, "</b></td><td class=\"k\">\uAC70\uB798\uCC98\uCF54\uB4DC</td><td>").concat(mp ? mp.code : "", "</td></tr>\n<tr><td class=\"k\">\uB300\uD45C\uC790</td><td>").concat(mp ? mp.ceo : "", "</td><td class=\"k\">\uC804\uD654\uBC88\uD638</td><td>").concat(mp ? mp.phone : "", "</td></tr>\n<tr><td class=\"k\">\uC8FC\uC18C</td><td colspan=\"3\">").concat(mp ? mp.region : "", "</td></tr>").concat(exRowsHtml, "\n</table>\n<table class=\"items\">\n<thead><tr>").concat(thead, "</tr></thead>\n<tbody><tr class=\"carry\">").concat(carry, "</tr>").concat(body, "</tbody>\n<tfoot><tr>").concat(foot, "</tr></tfoot>\n</table>\n<div class=\"foot-note\">\uC704\uC640 \uAC19\uC774 \uAC70\uB798 \uB0B4\uC5ED\uC744 \uC54C\uB824\uB4DC\uB9BD\uB2C8\uB2E4.</div>\n<div class=\"issuer\">nonamed &nbsp;\xB7&nbsp; \uC11C\uC6B8\uD2B9\uBCC4\uC2DC \uC911\uAD6C &nbsp;\xB7&nbsp; \uC804\uD654 1588-0000 &nbsp;&nbsp;(\uC778)</div>\n</div><script>window.onload = function(){ window.print(); };</script></body></html>");
    var outHtml = html;
    if (blocks) {
      var partyHtml = '<table class="party"><tr><td class="k">상호</td><td><b>' + partner + '</b></td><td class="k">거래처코드</td><td>' + (mp ? mp.code : "") + '</td></tr><tr><td class="k">대표자</td><td>' + (mp ? mp.ceo : "") + '</td><td class="k">전화번호</td><td>' + (mp ? mp.phone : "") + '</td></tr><tr><td class="k">주소</td><td colspan="3">' + (mp ? mp.region : "") + '</td></tr>' + exRowsHtml + '</table>';
      var itemsHtml = '<table class="items"><thead><tr>' + thead + '</tr></thead><tbody><tr class="carry">' + carry + '</tr>' + body + '</tbody><tfoot><tr>' + foot + '</tr></tfoot></table>';
      var inner = {
        title: '<div class="tt">거 래 처 원 장</div><div class="tt-u"></div>',
        meta: '<div class="meta"><span>거래기간 : ' + period + '</span><span>발행일 : ' + TODAY + '</span></div>',
        party: partyHtml,
        items: itemsHtml,
        note: '<div class="foot-note">위와 같이 거래 내역을 알려드립니다.</div>',
        issuer: '<div class="issuer">nonamed &nbsp;·&nbsp; 서울특별시 중구 &nbsp;·&nbsp; 전화 1588-0000 &nbsp;&nbsp;(인)</div>'
      };
      var wrapB = function wrapB(id, innerHtml, dp) {
        var p = layPos(id, dp);
        if (p.hidden || !innerHtml) return "";
        var f = blocks.fmt && blocks.fmt[id] || {};
        var st = "";
        if (f.font) st += "font-family:" + f.font + ";";
        if (f.size) st += "font-size:" + f.size + "px;";
        if (f.bold) st += "font-weight:700;";
        if (f.italic) st += "font-style:italic;";
        var deco = (f.underline ? "underline " : "") + (f.strike ? "line-through" : "");
        if (deco.trim()) st += "text-decoration:" + deco.trim() + ";";
        if (f.color) st += "color:" + f.color + ";";
        if (f.align) st += "text-align:" + f.align + ";";
        if (f.lh) st += "line-height:" + f.lh + ";";
        if (f.hl) st += "background:" + f.hl + ";";
        if (f.indent) st += "padding-left:" + f.indent * 16 + "px;";
        return '<div class="blk' + (f.size ? " has-size" : "") + '" style="position:absolute; left:' + p.x + 'px; top:' + p.y + 'px; width:' + p.w + 'px;' + st + '">' + innerHtml + '</div>';
      };
      var blocksHtml = ["title", "meta", "party", "items", "note", "issuer"].map(function (id) {
        return wrapB(id, inner[id], DEF_POS[id]);
      }).join("");
      blocksHtml += (blocks.texts || []).map(function (t) {
        return wrapB(t.id, '<div style="font-size:13px; white-space:pre-wrap;">' + (t.text || "") + '</div>');
      }).join("");
      blocksHtml += (blocks.tables || []).map(function (t) {
        return wrapB(t.id, '<table style="width:100%; border-collapse:collapse; table-layout:fixed;">' + (t.colW ? '<colgroup>' + t.cells[0].map(function (_, ci) {
          return '<col' + (t.colW[ci] ? ' style="width:' + t.colW[ci] + 'px"' : '') + '>';
        }).join("") + '</colgroup>' : '') + t.cells.map(function (row) {
          return '<tr>' + row.map(function (cv) {
            return '<td style="border:1px solid #2c4a7c; padding:4px 6px; font-size:12px;">' + ((cv && cv[0] === "@" ? dataFieldVal(cv.slice(1)) : cv) || "&nbsp;") + '</td>';
          }).join("") + '</tr>';
        }).join("") + '</table>');
      }).join("");
      blocksHtml += (blocks.images || []).map(function (im) {
        return wrapB(im.id, '<img src="' + im.src + '" style="width:100%; display:block;" />');
      }).join("");
      blocksHtml += (blocks.datas || []).map(function (d) {
        return wrapB(d.id, '<span style="color:#68738a; font-size:11px;">' + (LD_FIELDS[d.key] || d.key) + '</span> <b>' + dataFieldVal(d.key) + '</b>');
      }).join("");
      blocksHtml += (blocks.dtables || []).map(function (dt) {
        return wrapB(dt.id, '<table style="width:100%; border-collapse:collapse;">' + dt.keys.map(function (k) {
          return '<tr><td style="border:1px solid #2c4a7c; padding:4px 6px; font-size:11.5px; background:#eef2f9; width:40%;">' + (LD_FIELDS[k] || k) + '</td><td style="border:1px solid #2c4a7c; padding:4px 6px; font-size:12px;">' + dataFieldVal(k) + '</td></tr>';
        }).join("") + '</table>');
      }).join("");
      blocksHtml += (blocks.txtables || []).map(function (tt) {
        var buyLbl = ((LEDGER_COLS.find(function (c) {
          return c.key === "inAmt";
        }) || {}).label || "매출액").replace(/액$/, "");
        var td = function td(v, st) {
          return '<td style="border:1px solid #2c4a7c; padding:4px 6px; font-size:11.5px;' + (st || '') + '">' + (v || '') + '</td>';
        };
        var hd = ["일자", "품목명 (요약)", "수량", "단가", buyLbl, "수금액"].map(function (h) {
          return '<td style="border:1px solid #2c4a7c; padding:4px 6px; font-size:11px; background:#eef2f9; text-align:center; font-weight:600;">' + h + '</td>';
        }).join("");
        var rws = entries.map(function (e2) {
          var qty = e2.sale && e2.sale.lines ? _fmt(e2.sale.lines.reduce(function (a, l) {
            return a + (Number(l.qty) || 0);
          }, 0)) : "";
          var pr = e2.sale && e2.sale.lines && e2.sale.lines[0] ? _fmt(e2.sale.lines[0].price) : "";
          return '<tr>' + td(e2.date, 'text-align:center;') + td(e2.summary) + td(qty, 'text-align:right;') + td(pr, 'text-align:right;') + td(e2.kind !== "수금" ? _fmt(e2.amount) : "", 'text-align:right;') + td(e2.kind === "수금" ? _fmt(e2.amount) : "", 'text-align:right;') + '</tr>';
        }).join("");
        var carry = '<tr>' + td("", 'text-align:center;') + td("전기이월") + td("") + td("") + td("") + td(_fmt(info.prev || 0), 'text-align:right;') + '</tr>';
        var foot = '<tr>' + td("") + td('<b>합  계</b>') + td("") + td("") + td('<b>' + _fmt(buyTotal) + '</b>', 'text-align:right;') + td('<b>' + _fmt(info.paid || 0) + '</b>', 'text-align:right;') + '</tr>';
        return wrapB(tt.id, '<table style="width:100%; border-collapse:collapse;"><tr>' + hd + '</tr>' + carry + rws + foot + '</table>');
      }).join("");
      blocksHtml += (blocks.checks || []).map(function (ck) {
        return wrapB(ck.id, '<span style="font-size:13px;">' + (ck.on ? "☑" : "☐") + " " + (ck.label || "") + '</span>');
      }).join("");
      var hi = html.indexOf('<div class="doc">');
      if (hi >= 0) outHtml = html.slice(0, hi) + '<style>.blk.has-size table{font-size:inherit}.blk.has-size .tt{font-size:inherit;letter-spacing:8px}</style>' + '<div class="doc" style="position:relative; min-height:1080px;">' + blocksHtml + '</div>' + '<' + 'script>window.onload = function(){ window.print(); };<' + '/script></body></html>';
    }
    var w = window.open("", "_blank");
    if (w) {
      w.document.write(outHtml);
      w.document.close();
    }
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 90
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-newitem",
    style: {
      width: "min(840px, 96vw)",
      maxWidth: "none"
    }
  }, React.createElement("header", {
    className: "modal-head",
    style: {
      paddingBottom: 8
    }
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uAC70\uB798\uCC98 \uC6D0\uC7A5")), React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, layoutMode ? React.createElement(ViewPresetMenu, {
    views: cc.views,
    activeCode: cc.activeView,
    enabled: layoutMode,
    onApply: applyViewFull,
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
  }) : null, React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm ".concat(layoutMode ? "is-on-cfg" : ""),
    onClick: function onClick() {
      if (layoutMode) setLdDonePrompt(true);else {
        setLayoutMode(true);
        setBlocks(function (prev) {
          return prev && prev.pos ? prev : seedBlocks();
        });
        setSelId(null);
      }
    }
  }, React.createElement(CfgLabel, {
    on: layoutMode
  })), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: printDoc
  }, I.print, " \uC778\uC1C4"), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close))), React.createElement("div", {
    className: "ledger-body"
  }, layoutMode || blocks ? React.createElement("div", {
    className: "ld-a4wrap"
  }, layoutMode ? React.createElement("div", {
    className: "ld-a4bar"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: addTextBox
  }, "\uFF0B \uD14D\uC2A4\uD2B8 \uC0C1\uC790"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return setBlocks(seedBlocks());
    }
  }, "\uAE30\uBCF8 \uC591\uC2DD\uC73C\uB85C"), React.createElement("span", {
    className: "ld-a4hint"
  }, "\uBE14\uB85D\uC744 \uB4DC\uB798\uADF8\uD574 \uC790\uC720\uB86D\uAC8C \uBC30\uCE58 \xB7 \uC624\uB978\uCABD \uAC00\uC7A5\uC790\uB9AC\uB85C \uB108\uBE44 \uC870\uC808 \xB7 \uC778\uC1C4\uC5D0 \uADF8\uB300\uB85C \uBC18\uC601")) : null, layoutMode ? React.createElement("div", {
    className: "ld-ribbon"
  }, React.createElement("div", {
    className: "ld-rb-group"
  }, React.createElement("div", {
    className: "ld-rb-row"
  }, React.createElement("select", {
    className: "ld-rb-size",
    disabled: !selId,
    value: fmtOf(selId).font || "",
    onChange: function onChange(e) {
      return setFmt(selId, {
        font: e.target.value || undefined
      });
    }
  }, React.createElement("option", {
    value: ""
  }, "\uAE00\uAF34"), React.createElement("option", {
    value: "Inter,\"Noto Sans KR\",sans-serif"
  }, "\uAE30\uBCF8 \uACE0\uB515"), React.createElement("option", {
    value: "\"Malgun Gothic\", sans-serif"
  }, "\uB9D1\uC740 \uACE0\uB515"), React.createElement("option", {
    value: "Batang, \"Noto Serif KR\", serif"
  }, "\uBC14\uD0D5 (\uBA85\uC870)"), React.createElement("option", {
    value: "Gulim, sans-serif"
  }, "\uAD74\uB9BC"), React.createElement("option", {
    value: "Inter,\"Noto Sans KR\",sans-serif"
  }, "\uBAA8\uB178 (\uC22B\uC790)")), React.createElement("select", {
    className: "ld-rb-size",
    disabled: !selId,
    value: fmtOf(selId).size || "",
    onChange: function onChange(e) {
      return setFmt(selId, {
        size: e.target.value ? parseInt(e.target.value, 10) : undefined
      });
    }
  }, React.createElement("option", {
    value: ""
  }, "\uD06C\uAE30"), [10, 11, 12, 13, 14, 16, 18, 20, 24, 28, 32].map(function (n) {
    return React.createElement("option", {
      key: n,
      value: n
    }, n);
  })), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    disabled: !selId,
    title: "\uAE00\uC790 \uD06C\uAC8C",
    onClick: function onClick() {
      return setFmt(selId, {
        size: Math.min(48, (fmtOf(selId).size || 13) + 1)
      });
    }
  }, "\uAC00\u207A"), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    disabled: !selId,
    title: "\uAE00\uC790 \uC791\uAC8C",
    onClick: function onClick() {
      return setFmt(selId, {
        size: Math.max(8, (fmtOf(selId).size || 13) - 1)
      });
    }
  }, "\uAC00\u207B")), React.createElement("div", {
    className: "ld-rb-row"
  }, React.createElement("button", {
    type: "button",
    className: "ld-rb-btn ".concat(fmtOf(selId).bold ? "is-on" : ""),
    disabled: !selId,
    style: {
      fontWeight: 800
    },
    title: "\uAD75\uAC8C",
    onClick: function onClick() {
      return setFmt(selId, {
        bold: !fmtOf(selId).bold
      });
    }
  }, "\uAC00"), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn ".concat(fmtOf(selId).italic ? "is-on" : ""),
    disabled: !selId,
    style: {
      fontStyle: "italic"
    },
    title: "\uAE30\uC6B8\uC784",
    onClick: function onClick() {
      return setFmt(selId, {
        italic: !fmtOf(selId).italic
      });
    }
  }, "\uAC00"), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn ".concat(fmtOf(selId).underline ? "is-on" : ""),
    disabled: !selId,
    style: {
      textDecoration: "underline"
    },
    title: "\uBC11\uC904",
    onClick: function onClick() {
      return setFmt(selId, {
        underline: !fmtOf(selId).underline
      });
    }
  }, "\uAC00"), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn ".concat(fmtOf(selId).strike ? "is-on" : ""),
    disabled: !selId,
    style: {
      textDecoration: "line-through"
    },
    title: "\uCDE8\uC18C\uC120",
    onClick: function onClick() {
      return setFmt(selId, {
        strike: !fmtOf(selId).strike
      });
    }
  }, "\uAC00"), React.createElement("span", {
    className: "ld-rb-div"
  }), ["#1b2437", "#B03030", "#1F6E43", "#2C4A7C", "#B77300"].map(function (cl) {
    return React.createElement("button", {
      key: cl,
      type: "button",
      className: "ld-rb-sw ".concat(fmtOf(selId).color === cl ? "is-on" : ""),
      disabled: !selId,
      style: {
        background: cl
      },
      onClick: function onClick() {
        return setFmt(selId, {
          color: fmtOf(selId).color === cl ? undefined : cl
        });
      },
      title: "\uAE00\uC790\uC0C9"
    });
  }), React.createElement("span", {
    className: "ld-rb-div"
  }), ["#FFF3A6", "#D7F2D9", "#E3EBFA"].map(function (cl) {
    return React.createElement("button", {
      key: cl,
      type: "button",
      className: "ld-rb-sw ld-rb-hl ".concat(fmtOf(selId).hl === cl ? "is-on" : ""),
      disabled: !selId,
      style: {
        background: cl
      },
      onClick: function onClick() {
        return setFmt(selId, {
          hl: fmtOf(selId).hl === cl ? undefined : cl
        });
      },
      title: "\uD615\uAD11\uD39C(\uBC30\uACBD)"
    }, "\uAC00");
  })), React.createElement("div", {
    className: "ld-rb-lbl"
  }, "\uAE00\uAF34")), React.createElement("div", {
    className: "ld-rb-group"
  }, React.createElement("div", {
    className: "ld-rb-row"
  }, [["left", "왼쪽"], ["center", "가운데"], ["right", "오른쪽"], ["justify", "양쪽"]].map(function (_ref24) {
    var _ref25 = _slicedToArray(_ref24, 2),
      al = _ref25[0],
      lb = _ref25[1];
    return React.createElement("button", {
      key: al,
      type: "button",
      className: "ld-rb-btn ".concat(fmtOf(selId).align === al ? "is-on" : ""),
      disabled: !selId,
      onClick: function onClick() {
        return setFmt(selId, {
          align: fmtOf(selId).align === al ? undefined : al
        });
      }
    }, lb);
  })), React.createElement("div", {
    className: "ld-rb-row"
  }, React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    disabled: !selId,
    title: "\uB0B4\uC5B4\uC4F0\uAE30",
    onClick: function onClick() {
      return setFmt(selId, {
        indent: Math.max(0, (fmtOf(selId).indent || 0) - 1) || undefined
      });
    }
  }, "\u21E4"), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    disabled: !selId,
    title: "\uB4E4\uC5EC\uC4F0\uAE30",
    onClick: function onClick() {
      return setFmt(selId, {
        indent: Math.min(8, (fmtOf(selId).indent || 0) + 1)
      });
    }
  }, "\u21E5"), React.createElement("select", {
    className: "ld-rb-size",
    disabled: !selId,
    value: fmtOf(selId).lh || "",
    onChange: function onChange(e) {
      return setFmt(selId, {
        lh: e.target.value || undefined
      });
    },
    title: "\uC904 \uAC04\uACA9"
  }, React.createElement("option", {
    value: ""
  }, "\uC904\uAC04\uACA9"), ["1", "1.25", "1.5", "1.75", "2"].map(function (n) {
    return React.createElement("option", {
      key: n,
      value: n
    }, n);
  }))), React.createElement("div", {
    className: "ld-rb-lbl"
  }, "\uB2E8\uB77D")), React.createElement("div", {
    className: "ld-rb-group"
  }, React.createElement("div", {
    className: "ld-rb-row"
  }, React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    onClick: addTable
  }, "\u25A6 \uD45C"), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    onClick: function onClick() {
      return imgInputRef.current && imgInputRef.current.click();
    }
  }, "\uD83D\uDDBC \uADF8\uB9BC"), React.createElement("input", {
    ref: imgInputRef,
    type: "file",
    accept: "image/*",
    style: {
      display: "none"
    },
    onChange: function onChange(e) {
      var f = e.target.files && e.target.files[0];
      if (f) addImage(f);
      e.target.value = "";
    }
  }), React.createElement("select", {
    className: "ld-rb-size",
    title: "\uBCF8\uBB38\uC5D0 \uB370\uC774\uD130 \uD56D\uBAA9 \uCD94\uAC00",
    value: "",
    onChange: function onChange(e) {
      if (e.target.value) addDataField(e.target.value);
      e.target.value = "";
    }
  }, React.createElement("option", {
    value: ""
  }, "\uFF0B \uB370\uC774\uD130"), Object.keys(LD_FIELDS).map(function (k) {
    return React.createElement("option", {
      key: k,
      value: k
    }, LD_FIELDS[k]);
  })), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    title: "\uC120\uD0DD\uD55C \uB370\uC774\uD130 \uD56D\uBAA9\uB4E4\uC744 \uB3C5\uB9BD\uB41C \uD45C\uB85C \uCD94\uAC00",
    onClick: addDataTable
  }, "\u25A6 \uB370\uC774\uD130 \uD45C"), React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    title: "\uCCB4\uD06C\uBC15\uC2A4 \uCD94\uAC00",
    onClick: addCheck
  }, "\u2611 \uCCB4\uD06C\uBC15\uC2A4")), React.createElement("div", {
    className: "ld-rb-row"
  }, React.createElement("button", {
    type: "button",
    className: "ld-rb-btn",
    disabled: !selId,
    title: "\uC11C\uC2DD \uC9C0\uC6B0\uAE30",
    onClick: function onClick() {
      return setBlocks(function (prev) {
        var base = ensureBlocks(prev);
        var fmt = _objectSpread({}, base.fmt || {});
        delete fmt[selId];
        return _objectSpread(_objectSpread({}, base), {}, {
          fmt: fmt
        });
      });
    }
  }, "\uC11C\uC2DD \uC9C0\uC6B0\uAE30")), React.createElement("div", {
    className: "ld-rb-lbl"
  }, "\uC0BD\uC785 \xB7 \uC9C0\uC6B0\uAE30")), React.createElement("span", {
    className: "ld-a4hint"
  }, selId ? "선택된 블록에 서식이 적용됩니다" : "블록을 클릭해 선택하세요")) : null, React.createElement("div", {
    className: "ledgdoc ld-a4 ".concat(layoutMode ? "is-edit" : ""),
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) {
        setSelId(null);
        setCellSel(null);
      }
    }
  }, !(blocks && blocks.seeded) && ["title", "meta", "party", "items", "note", "issuer"].map(function (id) {
    var p = layPos(id, DEF_POS[id]);
    if (p.hidden) return null;
    return React.createElement("div", {
      key: id,
      className: "ld-block ".concat(layoutMode && selId === id ? "is-sel" : "", " ").concat(fmtOf(id).size ? "has-size" : ""),
      style: _objectSpread({
        left: p.x,
        top: p.y,
        width: p.w
      }, blockStyle(id)),
      onMouseDown: layoutMode ? function (e) {
        setSelId(id);
        startBlockDrag(e, id, DEF_POS[id]);
      } : undefined
    }, renderLdBlock(id), layoutMode ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "lb-resize",
      onMouseDown: function onMouseDown(e) {
        return startBlockResize(e, id, DEF_POS[id]);
      }
    }), React.createElement("button", {
      type: "button",
      className: "lb-hide",
      onClick: function onClick(e) {
        e.stopPropagation();
        hideBlock(id);
      }
    }, "\uC228\uAE40")) : null);
  }), (blocks && blocks.texts || []).map(function (t) {
    var p = layPos(t.id);
    if (p.hidden) return null;
    return React.createElement("div", {
      key: t.id,
      className: "ld-block ld-textbox ".concat(layoutMode && selId === t.id ? "is-sel" : "", " ").concat(fmtOf(t.id).size ? "has-size" : ""),
      style: _objectSpread({
        left: p.x,
        top: p.y,
        width: p.w
      }, blockStyle(t.id)),
      onMouseDown: layoutMode ? function (e) {
        setSelId(t.id);
        startBlockDrag(e, t.id);
      } : undefined
    }, layoutMode ? React.createElement("textarea", {
      value: t.text,
      onChange: function onChange(e) {
        return updateText(t.id, e.target.value);
      },
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      }
    }) : React.createElement("div", {
      className: "ld-textview"
    }, t.text), layoutMode ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "lb-resize",
      onMouseDown: function onMouseDown(e) {
        return startBlockResize(e, t.id);
      }
    }), React.createElement("button", {
      type: "button",
      className: "lb-hide",
      onClick: function onClick(e) {
        e.stopPropagation();
        removeText(t.id);
      }
    }, "\uC0AD\uC81C")) : null);
  }), (blocks && blocks.tables || []).map(function (t) {
    var p = layPos(t.id);
    if (p.hidden) return null;
    return React.createElement("div", {
      key: t.id,
      className: "ld-block ld-tbblock ".concat(layoutMode && selId === t.id ? "is-sel" : "", " ").concat(fmtOf(t.id).size ? "has-size" : ""),
      style: _objectSpread({
        left: p.x,
        top: p.y,
        width: p.w
      }, blockStyle(t.id)),
      onMouseDown: layoutMode ? function (e) {
        setSelId(t.id);
        startBlockDrag(e, t.id);
      } : undefined
    }, React.createElement("table", {
      className: "ld-instb"
    }, t.colW ? React.createElement("colgroup", null, t.cells[0].map(function (_, ci) {
      return React.createElement("col", {
        key: ci,
        style: t.colW[ci] ? {
          width: t.colW[ci]
        } : null
      });
    })) : null, React.createElement("tbody", null, t.cells.map(function (row, ri) {
      return React.createElement("tr", {
        key: ri
      }, row.map(function (cv, ci) {
        return React.createElement("td", {
          key: ci,
          className: inCellSel(t.id, ri, ci) ? "is-cellsel" : undefined,
          style: {
            position: "relative"
          },
          onMouseEnter: layoutMode ? function () {
            if (cellSelecting.current && cellSel && cellSel.id === t.id) setCellSel(function (p) {
              return p ? _objectSpread(_objectSpread({}, p), {}, {
                r2: ri,
                c2: ci
              }) : p;
            });
          } : undefined,
          onContextMenu: layoutMode ? function (e) {
            e.preventDefault();
            e.stopPropagation();
            var card = e.currentTarget.closest(".ledgdoc");
            var cr = card.getBoundingClientRect();
            setCellMenu({
              id: t.id,
              r: ri,
              c: ci,
              x: e.clientX - cr.left,
              y: e.clientY - cr.top
            });
          } : undefined
        }, layoutMode ? cv && cv[0] === "@" ? React.createElement("span", {
          className: "ld-cellbind",
          title: "\uB354\uBE14\uD074\uB9AD\uD558\uBA74 \uC9C1\uC811 \uC785\uB825\uC73C\uB85C \uC804\uD658",
          onDoubleClick: function onDoubleClick(e) {
            e.stopPropagation();
            updateCell(t.id, ri, ci, String(dataFieldVal(cv.slice(1)) || ""));
          },
          onMouseDown: function onMouseDown(e) {
            e.stopPropagation();
            cellSelecting.current = true;
            setCellSel({
              id: t.id,
              r1: ri,
              c1: ci,
              r2: ri,
              c2: ci
            });
          }
        }, dataFieldVal(cv.slice(1))) : React.createElement("input", {
          value: cv,
          onChange: function onChange(e) {
            return updateCell(t.id, ri, ci, e.target.value);
          },
          onMouseDown: function onMouseDown(e) {
            e.stopPropagation();
            cellSelecting.current = true;
            setCellSel({
              id: t.id,
              r1: ri,
              c1: ci,
              r2: ri,
              c2: ci
            });
          }
        }) : (cv && cv[0] === "@" ? dataFieldVal(cv.slice(1)) : cv) || "\xA0", layoutMode && ri === 0 ? React.createElement("span", {
          className: "ld-tbrz",
          onMouseDown: function onMouseDown(e) {
            return tbColResize(e, t.id, ci, t.colW && t.colW[ci] || e.currentTarget.parentElement.getBoundingClientRect().width);
          }
        }) : null);
      }));
    }))), layoutMode ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "lb-resize",
      onMouseDown: function onMouseDown(e) {
        return startBlockResize(e, t.id);
      }
    }), React.createElement("button", {
      type: "button",
      className: "lb-hide",
      onClick: function onClick(e) {
        e.stopPropagation();
        removeTable(t.id);
      }
    }, "\uC0AD\uC81C"), React.createElement("div", {
      className: "ld-tbtools"
    }, React.createElement("button", {
      type: "button",
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      },
      onClick: function onClick() {
        return tableAddRow(t.id);
      }
    }, "\uFF0B\uD589"), React.createElement("button", {
      type: "button",
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      },
      onClick: function onClick() {
        return tableAddCol(t.id);
      }
    }, "\uFF0B\uC5F4"))) : null);
  }), (blocks && blocks.images || []).map(function (im) {
    var p = layPos(im.id);
    if (p.hidden) return null;
    return React.createElement("div", {
      key: im.id,
      className: "ld-block ".concat(layoutMode && selId === im.id ? "is-sel" : ""),
      style: {
        left: p.x,
        top: p.y,
        width: p.w
      },
      onMouseDown: layoutMode ? function (e) {
        setSelId(im.id);
        startBlockDrag(e, im.id);
      } : undefined
    }, React.createElement("img", {
      src: im.src,
      alt: "",
      style: {
        width: "100%",
        display: "block"
      },
      draggable: false
    }), layoutMode ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "lb-resize",
      onMouseDown: function onMouseDown(e) {
        return startBlockResize(e, im.id);
      }
    }), React.createElement("button", {
      type: "button",
      className: "lb-hide",
      onClick: function onClick(e) {
        e.stopPropagation();
        removeImage(im.id);
      }
    }, "\uC0AD\uC81C")) : null);
  }), (blocks && blocks.datas || []).map(function (d) {
    var p = layPos(d.id);
    if (p.hidden) return null;
    return React.createElement("div", {
      key: d.id,
      className: "ld-block ld-datafld ".concat(layoutMode && selId === d.id ? "is-sel" : "", " ").concat(fmtOf(d.id).size ? "has-size" : ""),
      style: _objectSpread({
        left: p.x,
        top: p.y,
        width: p.w
      }, blockStyle(d.id)),
      onMouseDown: layoutMode ? function (e) {
        setSelId(d.id);
        startBlockDrag(e, d.id);
      } : undefined
    }, React.createElement("span", {
      className: "ld-df-k"
    }, LD_FIELDS[d.key] || d.key), " ", React.createElement("b", {
      className: "ld-df-v"
    }, dataFieldVal(d.key)), layoutMode ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "lb-resize",
      onMouseDown: function onMouseDown(e) {
        return startBlockResize(e, d.id);
      }
    }), React.createElement("button", {
      type: "button",
      className: "lb-hide",
      onClick: function onClick(e) {
        e.stopPropagation();
        removeData(d.id);
      }
    }, "\uC0AD\uC81C")) : null);
  }), (blocks && blocks.txtables || []).map(function (tt) {
    var p = layPos(tt.id);
    if (p.hidden) return null;
    var buyLbl = ((LEDGER_COLS.find(function (c) {
      return c.key === "inAmt";
    }) || {}).label || "매출액").replace(/액$/, "");
    var cols = [{
      k: "date",
      l: "일자",
      w: 80,
      c: "c"
    }, {
      k: "summary",
      l: "품목명 (요약)",
      w: 240
    }, {
      k: "qty",
      l: "수량",
      w: 60,
      c: "r"
    }, {
      k: "price",
      l: "단가",
      w: 90,
      c: "r"
    }, {
      k: "buy",
      l: buyLbl,
      w: 110,
      c: "r"
    }, {
      k: "pay",
      l: "수금액",
      w: 110,
      c: "r"
    }];
    var val = function val(k, e2) {
      return k === "date" ? e2.date : k === "summary" ? e2.summary : k === "qty" ? e2.sale && e2.sale.lines ? _fmt(e2.sale.lines.reduce(function (a, l) {
        return a + (Number(l.qty) || 0);
      }, 0)) : "" : k === "price" ? e2.sale && e2.sale.lines && e2.sale.lines[0] ? _fmt(e2.sale.lines[0].price) : "" : k === "buy" ? e2.kind !== "수금" ? _fmt(e2.amount) : "" : e2.kind === "수금" ? _fmt(e2.amount) : "";
    };
    return React.createElement("div", {
      key: tt.id,
      className: "ld-block ld-txtable ".concat(layoutMode && selId === tt.id ? "is-sel" : "", " ").concat(fmtOf(tt.id).size ? "has-size" : ""),
      style: _objectSpread({
        left: p.x,
        top: p.y,
        width: p.w
      }, blockStyle(tt.id)),
      onMouseDown: layoutMode ? function (e) {
        setSelId(tt.id);
        startBlockDrag(e, tt.id);
      } : undefined
    }, React.createElement("table", {
      className: "ld-instb"
    }, React.createElement("colgroup", null, cols.map(function (c) {
      return React.createElement("col", {
        key: c.k,
        style: {
          width: c.w
        }
      });
    })), React.createElement("tbody", null, React.createElement("tr", null, cols.map(function (c) {
      return React.createElement("td", {
        key: c.k,
        className: "ld-txh"
      }, c.l);
    })), React.createElement("tr", null, React.createElement("td", null), React.createElement("td", null, "\uC804\uAE30\uC774\uC6D4"), React.createElement("td", null), React.createElement("td", null), React.createElement("td", null), React.createElement("td", {
      className: "ld-tx-r"
    }, _fmt(info.prev || 0))), entries.map(function (e2, i) {
      return React.createElement("tr", {
        key: i
      }, cols.map(function (c) {
        return React.createElement("td", {
          key: c.k,
          className: c.c === "r" ? "ld-tx-r" : c.c === "c" ? "ld-tx-c" : undefined
        }, val(c.k, e2));
      }));
    }), React.createElement("tr", null, React.createElement("td", null), React.createElement("td", null, React.createElement("b", null, "\uD569  \uACC4")), React.createElement("td", null), React.createElement("td", null), React.createElement("td", {
      className: "ld-tx-r"
    }, React.createElement("b", null, _fmt(buyTotal))), React.createElement("td", {
      className: "ld-tx-r"
    }, React.createElement("b", null, _fmt(info.paid || 0)))))), layoutMode ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "lb-resize",
      onMouseDown: function onMouseDown(e) {
        return startBlockResize(e, tt.id);
      }
    }), React.createElement("button", {
      type: "button",
      className: "lb-hide",
      onClick: function onClick(e) {
        e.stopPropagation();
        setBlocks(function (prev) {
          var base = ensureBlocks(prev);
          var pos2 = _objectSpread({}, base.pos);
          delete pos2[tt.id];
          return _objectSpread(_objectSpread({}, base), {}, {
            pos: pos2,
            txtables: (base.txtables || []).filter(function (x) {
              return x.id !== tt.id;
            })
          });
        });
      }
    }, "\uC0AD\uC81C")) : null);
  }), (blocks && blocks.dtables || []).map(function (dt) {
    var p = layPos(dt.id);
    if (p.hidden) return null;
    return React.createElement("div", {
      key: dt.id,
      className: "ld-block ld-dtable ".concat(layoutMode && selId === dt.id ? "is-sel" : "", " ").concat(fmtOf(dt.id).size ? "has-size" : ""),
      style: _objectSpread({
        left: p.x,
        top: p.y,
        width: p.w
      }, blockStyle(dt.id)),
      onMouseDown: layoutMode ? function (e) {
        setSelId(dt.id);
        startBlockDrag(e, dt.id);
      } : undefined
    }, React.createElement("table", {
      className: "ld-instb"
    }, React.createElement("tbody", null, dt.keys.map(function (k) {
      return React.createElement("tr", {
        key: k
      }, React.createElement("td", {
        className: "ld-dt-k"
      }, LD_FIELDS[k] || k, layoutMode ? React.createElement("button", {
        type: "button",
        className: "ld-frm",
        onMouseDown: function onMouseDown(e) {
          return e.stopPropagation();
        },
        onClick: function onClick() {
          return dtRemoveKey(dt.id, k);
        }
      }, "\xD7") : null), React.createElement("td", {
        className: "ld-dt-v"
      }, dataFieldVal(k)));
    }))), layoutMode ? React.createElement(React.Fragment, null, React.createElement("select", {
      className: "ld-rb-size ld-dt-add",
      value: "",
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      },
      onChange: function onChange(e) {
        if (e.target.value) dtAddKey(dt.id, e.target.value);
        e.target.value = "";
      }
    }, React.createElement("option", {
      value: ""
    }, "\uFF0B \uD56D\uBAA9 \uCD94\uAC00"), Object.keys(LD_FIELDS).filter(function (k) {
      return !dt.keys.includes(k);
    }).map(function (k) {
      return React.createElement("option", {
        key: k,
        value: k
      }, LD_FIELDS[k]);
    })), React.createElement("span", {
      className: "lb-resize",
      onMouseDown: function onMouseDown(e) {
        return startBlockResize(e, dt.id);
      }
    }), React.createElement("button", {
      type: "button",
      className: "lb-hide",
      onClick: function onClick(e) {
        e.stopPropagation();
        removeDataTable(dt.id);
      }
    }, "\uC0AD\uC81C")) : null);
  }), (blocks && blocks.checks || []).map(function (ck) {
    var p = layPos(ck.id);
    if (p.hidden) return null;
    return React.createElement("div", {
      key: ck.id,
      className: "ld-block ld-checkbl ".concat(layoutMode && selId === ck.id ? "is-sel" : "", " ").concat(fmtOf(ck.id).size ? "has-size" : ""),
      style: _objectSpread({
        left: p.x,
        top: p.y,
        width: p.w
      }, blockStyle(ck.id)),
      onMouseDown: layoutMode ? function (e) {
        setSelId(ck.id);
        startBlockDrag(e, ck.id);
      } : undefined
    }, React.createElement("label", {
      className: "ld-ck-row",
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      }
    }, React.createElement("input", {
      type: "checkbox",
      checked: !!ck.on,
      onChange: function onChange(e) {
        return updateCheck(ck.id, {
          on: e.target.checked
        });
      }
    }), layoutMode ? React.createElement("input", {
      className: "ld-ck-lbl",
      value: ck.label,
      onChange: function onChange(e) {
        return updateCheck(ck.id, {
          label: e.target.value
        });
      }
    }) : React.createElement("span", null, ck.label)), layoutMode ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "lb-resize",
      onMouseDown: function onMouseDown(e) {
        return startBlockResize(e, ck.id);
      }
    }), React.createElement("button", {
      type: "button",
      className: "lb-hide",
      onClick: function onClick(e) {
        e.stopPropagation();
        removeCheck(ck.id);
      }
    }, "\uC0AD\uC81C")) : null);
  }), layoutMode && thMenu ? function () {
    var col = cc.allCols.find(function (c) {
      return c.key === thMenu.key;
    }) || {};
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "colpop-scrim",
      onClick: function onClick() {
        return setThMenu(null);
      }
    }), React.createElement("div", {
      className: "colpop ld-cellmenu",
      style: {
        left: thMenu.x,
        top: thMenu.y,
        transform: "translateX(-50%)"
      }
    }, React.createElement("div", {
      className: "colpop-head"
    }, React.createElement("span", {
      className: "colpop-sw"
    }), col.label), React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        window.__ccAnchorKey = thMenu.key;
        setAddColOpen(true);
        setThMenu(null);
      }
    }, "\uFF0B \uD56D\uBAA9 \uC0BD\uC785"), React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        return setThLink(function (v) {
          return !v;
        });
      }
    }, "\uD83D\uDD17 \uD56D\uBAA9 \uC5F0\uACB0 ", thLink ? "▾" : "▸"), thLink ? Object.keys(LD_FIELDS).map(function (k) {
      return React.createElement("button", {
        key: k,
        type: "button",
        className: "colpop-item ld-cm-sub",
        onClick: function onClick() {
          cc.addCustom({
            label: LD_FIELDS[k],
            type: "text",
            text: "@" + k
          });
          setThMenu(null);
        }
      }, LD_FIELDS[k]);
    }) : null, React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        setEditCol(col.isCustom ? col.def : {
          key: thMenu.key,
          label: col.label,
          _base: true
        });
        setThMenu(null);
      }
    }, "\uC124\uC815"), !col.locked ? React.createElement("button", {
      type: "button",
      className: "colpop-item",
      onClick: function onClick() {
        cc.toggleCol(thMenu.key);
        setThMenu(null);
      }
    }, col.hidden ? "표시하기" : "숨기기") : null, col.isCustom ? React.createElement("button", {
      type: "button",
      className: "colpop-item colpop-danger",
      onClick: function onClick() {
        cc.removeCol(thMenu.key);
        setThMenu(null);
      }
    }, "\uD56D\uBAA9 \uC0AD\uC81C") : null));
  }() : null, layoutMode && cellMenu ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "colpop-scrim",
    onClick: function onClick() {
      return setCellMenu(null);
    },
    onContextMenu: function onContextMenu(e) {
      e.preventDefault();
      setCellMenu(null);
    }
  }), React.createElement("div", {
    className: "colpop ld-cellmenu",
    style: {
      left: cellMenu.x,
      top: cellMenu.y
    }
  }, React.createElement("div", {
    className: "colpop-head"
  }, React.createElement("span", {
    className: "colpop-sw"
  }), "\uB370\uC774\uD130 \uC5F0\uACB0"), [["거래처", ["partner", "code", "ceo", "phone", "region"]], ["품목", ["item1", "items"]], ["매출", ["buyTotal", "count", "period"]], ["수금", ["paid", "prev", "bal"]]].map(function (_ref26) {
    var _ref27 = _slicedToArray(_ref26, 2),
      g = _ref27[0],
      keys = _ref27[1];
    return React.createElement(React.Fragment, {
      key: g
    }, React.createElement("div", {
      className: "ld-cm-g"
    }, g), keys.map(function (k) {
      return React.createElement("button", {
        key: k,
        type: "button",
        className: "colpop-item",
        onClick: function onClick() {
          updateCell(cellMenu.id, cellMenu.r, cellMenu.c, "@" + k);
          setCellMenu(null);
        }
      }, LD_FIELDS[k] || k, " ", React.createElement("span", {
        className: "ld-cm-v"
      }, String(dataFieldVal(k)).slice(0, 14)));
    }));
  }), React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      var cur = ((blocks.tables.find(function (x) {
        return x.id === cellMenu.id;
      }) || {}).cells || [[]])[cellMenu.r] && blocks.tables.find(function (x) {
        return x.id === cellMenu.id;
      }).cells[cellMenu.r][cellMenu.c];
      updateCell(cellMenu.id, cellMenu.r, cellMenu.c, cur && cur[0] === "@" ? String(dataFieldVal(cur.slice(1)) || "") : cur || "");
      setCellMenu(null);
    }
  }, "\uC9C1\uC811 \uC785\uB825 (\uD14D\uC2A4\uD2B8\xB7\uC22B\uC790)"), React.createElement("button", {
    type: "button",
    className: "colpop-item colpop-danger",
    onClick: function onClick() {
      updateCell(cellMenu.id, cellMenu.r, cellMenu.c, "");
      setCellMenu(null);
    }
  }, "\uC5F0\uACB0 \uD574\uC81C / \uBE44\uC6B0\uAE30"))) : null)) : React.createElement("div", {
    className: "ledgdoc ".concat(cc.cfg ? "is-cfg-mode" : ""),
    style: {
      position: "relative"
    }
  }, cc.cfg ? React.createElement("div", {
    className: "cfg-hint",
    style: {
      marginBottom: 10
    }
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
    className: "ld-title"
  }, "\uAC70 \uB798 \uCC98 \uC6D0 \uC7A5"), React.createElement("div", {
    className: "ld-meta"
  }, React.createElement("span", null, "\uAC70\uB798\uAE30\uAC04 : ", period), React.createElement("span", null, "\uBC1C\uD589\uC77C : ", TODAY)), React.createElement("table", {
    className: "ld-party"
  }, React.createElement("tbody", null, React.createElement("tr", null, React.createElement("td", {
    className: "k"
  }, "\uC0C1\uD638"), React.createElement("td", null, React.createElement("b", null, partner)), React.createElement("td", {
    className: "k"
  }, "\uAC70\uB798\uCC98\uCF54\uB4DC"), React.createElement("td", null, mp ? mp.code : "")), React.createElement("tr", null, React.createElement("td", {
    className: "k"
  }, "\uB300\uD45C\uC790"), React.createElement("td", null, mp ? mp.ceo : ""), React.createElement("td", {
    className: "k"
  }, "\uC804\uD654\uBC88\uD638"), React.createElement("td", null, mp ? mp.phone : "")), React.createElement("tr", null, React.createElement("td", {
    className: "k"
  }, "\uC8FC\uC18C"), React.createElement("td", {
    colSpan: 3
  }, mp ? mp.region : "")), function () {
    var ex = extraFields.map(function (k) {
      return _objectSpread({
        key: k
      }, panelFieldValue(k, {
        partner: mp
      }));
    });
    var prs = [];
    for (var i = 0; i < ex.length; i += 2) prs.push(ex.slice(i, i + 2));
    return prs.map(function (pr, ri) {
      return React.createElement("tr", {
        key: "x" + ri
      }, pr.map(function (f) {
        return React.createElement(React.Fragment, {
          key: f.key
        }, React.createElement("td", {
          className: "k"
        }, f.label, cc.cfg ? React.createElement("button", {
          type: "button",
          className: "ld-frm",
          title: "\uC81C\uAC70",
          onClick: function onClick() {
            return setExtraFields(function (p) {
              return p.filter(function (x) {
                return x !== f.key;
              });
            });
          }
        }, "\xD7") : null), React.createElement("td", null, f.value || "—"));
      }), pr.length === 1 ? React.createElement(React.Fragment, null, React.createElement("td", {
        className: "k"
      }), React.createElement("td", null)) : null);
    });
  }())), cc.cfg ? React.createElement("button", {
    type: "button",
    className: "rs-cfg-add",
    style: {
      margin: "8px 0 0",
      width: "100%"
    },
    onClick: function onClick() {
      return setFieldPickOpen(true);
    }
  }, "\uFF0B \uD56D\uBAA9 \uCD94\uAC00") : null, React.createElement("table", {
    className: "ld-items"
  }, React.createElement("thead", null, React.createElement("tr", null, displayCols.map(function (c) {
    return React.createElement("th", {
      key: c.key,
      style: parseInt(c.width) ? {
        width: parseInt(c.width),
        position: "relative"
      } : {
        position: "relative"
      },
      className: "".concat(cc.cfg ? "th-drag is-cfg" : "", " ").concat(cc.cfg && c.hidden ? "is-colhidden" : ""),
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
    }, c.label, cc.cfg ? React.createElement("span", {
      className: "th-resize",
      onMouseDown: function onMouseDown(e) {
        return startResize(e, c);
      },
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      draggable: false
    }) : null);
  }))), React.createElement("tbody", null, React.createElement("tr", {
    className: "ld-carry"
  }, displayCols.map(function (c) {
    return React.createElement("td", {
      key: c.key,
      className: "".concat(alignCls(c), " ").concat(cc.cfg && c.hidden ? "is-colhidden" : "")
    }, carryVal(c));
  })), entries.map(function (e2, ri) {
    return React.createElement("tr", {
      key: ri,
      className: e2.sale && !cc.cfg ? "ld-click" : "",
      onClick: function onClick() {
        if (e2.sale && !cc.cfg) {
          onClose();
          onOpen && onOpen(e2.sale);
        }
      },
      title: e2.sale && !cc.cfg ? "전표 열기" : undefined
    }, displayCols.map(function (c) {
      return React.createElement("td", {
        key: c.key,
        className: "".concat(alignCls(c), " ").concat(cc.cfg && c.hidden ? "is-colhidden" : "")
      }, cellVal(c, e2));
    }));
  })), React.createElement("tfoot", null, React.createElement("tr", null, displayCols.map(function (c, i) {
    return React.createElement("td", {
      key: c.key,
      className: "".concat(i === 0 ? "c" : alignCls(c), " ").concat(cc.cfg && c.hidden ? "is-colhidden" : "")
    }, footVal(c, i));
  })))), React.createElement("div", {
    className: "ld-note"
  }, "\uC704\uC640 \uAC19\uC774 \uAC70\uB798 \uB0B4\uC5ED\uC744 \uC54C\uB824\uB4DC\uB9BD\uB2C8\uB2E4."), React.createElement("div", {
    className: "ld-issuer"
  }, "nonamed \xA0\xB7\xA0 \uC11C\uC6B8\uD2B9\uBCC4\uC2DC \uC911\uAD6C \xA0\xB7\xA0 \uC804\uD654 1588-0000 \xA0\xA0(\uC778)"))), React.createElement(PanelFieldPicker, {
    open: fieldPickOpen,
    selected: extraFields,
    onToggle: function onToggle(k) {
      return setExtraFields(function (p) {
        return p.includes(k) ? p.filter(function (x) {
          return x !== k;
        }) : [].concat(_toConsumableArray(p), [k]);
      });
    },
    onClose: function onClose() {
      return setFieldPickOpen(false);
    }
  }), React.createElement(FlatAddColModal, {
    open: addColOpen,
    baseColumns: LEDGER_COLS,
    onAdd: function onAdd(c) {
      cc.addCustom(c);
      setAddColOpen(false);
    },
    onClose: function onClose() {
      return setAddColOpen(false);
    }
  }), React.createElement(FlatAddColModal, {
    open: !!editCol,
    initial: editCol,
    baseColumns: LEDGER_COLS,
    onAdd: function onAdd(c) {
      if (editCol._base) cc.renameCol(editCol.key, c.label);else cc.updateCustom(editCol.key, c);
      setEditCol(null);
    },
    onClose: function onClose() {
      return setEditCol(null);
    }
  }), React.createElement(SaveViewModal, {
    open: saveOpen,
    code: nextViewCode(cc.views),
    onSave: function onSave(n) {
      saveViewFull(n);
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
      overwriteViewFull(owCode);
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
  }), React.createElement(ConfirmModal, {
    open: ldDonePrompt,
    title: "\uD654\uBA74 \uC124\uC815 \uC800\uC7A5",
    extraLabel: "\uD604\uC7AC \uC591\uC2DD\uC5D0 \uC801\uC6A9",
    onExtra: function onExtra() {
      setLdDonePrompt(false);
      setLayoutMode(false);
      var av = cc.views.find(function (v) {
        return v.code === cc.activeView;
      });
      if (av) cc.overwriteView(av.code);
    },
    message: "\uBC14\uAFBC \uD654\uBA74 \uAD6C\uC131\uC744 \uC800\uC7A5\uB41C \uD654\uBA74\uC73C\uB85C \uB4F1\uB85D\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uB4F1\uB85D\uD558\uC9C0 \uC54A\uC544\uB3C4 \uBC14\uAFBC \uB0B4\uC6A9\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4",
    confirmLabel: "\uC800\uC7A5\uD558\uACE0 \uC801\uC6A9",
    onConfirm: function onConfirm() {
      setLdDonePrompt(false);
      setLayoutMode(false);
      setSaveOpen(true);
    },
    onClose: function onClose() {
      setLdDonePrompt(false);
      setLayoutMode(false);
    }
  })));
}
function PaymentModal(_ref28) {
  var open = _ref28.open,
    partners = _ref28.partners,
    initialPartner = _ref28.initialPartner,
    onSave = _ref28.onSave,
    onClose = _ref28.onClose;
  var _useState221 = useState({
      partner: "",
      date: TODAY,
      amount: "",
      memo: ""
    }),
    _useState222 = _slicedToArray(_useState221, 2),
    f = _useState222[0],
    setF = _useState222[1];
  var _useState223 = useState(""),
    _useState224 = _slicedToArray(_useState223, 2),
    err = _useState224[0],
    setErr = _useState224[1];
  useEffect(function () {
    if (open) {
      setF({
        partner: initialPartner || partners[0] || "",
        date: TODAY,
        amount: "",
        memo: ""
      });
      setErr("");
    }
  }, [open, initialPartner]);
  useEffect(function () {
    if (!open) return;
    var h = function h(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", h, true);
    return function () {
      return window.removeEventListener("keydown", h, true);
    };
  }, [open, onClose]);
  if (!open) return null;
  var submit = function submit(e) {
    e.preventDefault();
    if (!f.partner) {
      setErr("거래처를 선택해 주세요.");
      return;
    }
    var amt = Number(String(f.amount).replace(/[^\d]/g, ""));
    if (!amt) {
      setErr("금액을 입력해 주세요.");
      return;
    }
    onSave({
      date: f.date,
      partner: f.partner,
      partnerCode: nmPartnerCode(f.partner),
      amount: amt,
      memo: f.memo.trim() || "입금"
    });
  };
  return React.createElement("div", {
    className: "modal-root"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal",
    style: {
      width: "min(420px, 94vw)"
    },
    onSubmit: submit
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uC218\uAE08 \uC785\uB825")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    style: {
      padding: "18px 26px",
      display: "grid",
      gap: 12
    }
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAC70\uB798\uCC98"), React.createElement("select", {
    className: "fld-input",
    value: f.partner,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          partner: e.target.value
        });
      });
    }
  }, partners.map(function (p) {
    return React.createElement("option", {
      key: p,
      value: p
    }, p);
  }))), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC785\uAE08\uC77C\uC790"), React.createElement(NmDate, {
    className: "fld-input",
    value: f.date,
    max: "9999-12-31",
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          date: e.target.value
        });
      });
    }
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAE08\uC561"), React.createElement("input", {
    className: "fld-input",
    inputMode: "numeric",
    placeholder: "0",
    value: f.amount ? _fmt(Number(String(f.amount).replace(/[^\d]/g, "")) || 0) : "",
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          amount: e.target.value.replace(/[^\d]/g, "")
        });
      });
    },
    autoFocus: true
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBA54\uBAA8"), React.createElement("input", {
    className: "fld-input",
    value: f.memo,
    placeholder: "\uC785\uAE08",
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          memo: e.target.value
        });
      });
    }
  })), err ? React.createElement("div", {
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
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "submit",
    className: "btn-primary"
  }, "\uC800\uC7A5 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))))));
}
function BalAdjModal(_ref29) {
  var open = _ref29.open,
    kind = _ref29.kind,
    byPartner = _ref29.byPartner,
    initialKey = _ref29.initialKey,
    onClose = _ref29.onClose,
    onSaved = _ref29.onSaved;
  var opts = useMemo(function () {
    if (!open) return [];
    var m = new Map();
    readPartnerList().forEach(function (p) {
      var k = String(p.code || p.id);
      m.set(k, p.name);
    });
    (byPartner || []).forEach(function (g) {
      if (!m.has(g.key)) m.set(g.key, g.partner);
    });
    return _toConsumableArray(m.entries()).filter(function (_ref30) {
      var _ref31 = _slicedToArray(_ref30, 1),
        k = _ref31[0];
      return k && k[0] !== "~";
    }).map(function (_ref32) {
      var _ref33 = _slicedToArray(_ref32, 2),
        k = _ref33[0],
        name = _ref33[1];
      return {
        k: k,
        name: name
      };
    });
  }, [open, byPartner]);
  var _useState225 = useState({
      key: "",
      date: TODAY,
      to: "",
      memo: ""
    }),
    _useState226 = _slicedToArray(_useState225, 2),
    f = _useState226[0],
    setF = _useState226[1];
  var _useState227 = useState(""),
    _useState228 = _slicedToArray(_useState227, 2),
    err = _useState228[0],
    setErr = _useState228[1];
  useEffect(function () {
    if (open) {
      setF({
        key: initialKey || (opts[0] ? opts[0].k : ""),
        date: TODAY,
        to: "",
        memo: ""
      });
      setErr("");
    }
  }, [open, initialKey]);
  useEffect(function () {
    if (!open) return;
    var h = function h(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", h, true);
    return function () {
      return window.removeEventListener("keydown", h, true);
    };
  }, [open, onClose]);
  if (!open) return null;
  var g = (byPartner || []).find(function (x) {
    return x.key === f.key;
  });
  var cur = g ? g.bal : 0;
  var raw = String(f.to).replace(/[^\d-]/g, "");
  var to = raw === "" || raw === "-" ? null : Number(raw);
  var diff = to == null ? 0 : to - cur;
  var submit = function submit(e) {
    e.preventDefault();
    if (!f.key) {
      setErr("거래처를 선택해 주세요.");
      return;
    }
    if (to == null) {
      setErr("조정 후 잔액을 입력해 주세요.");
      return;
    }
    if (!diff) {
      setErr("지금 잔액과 같습니다.");
      return;
    }
    var name = (opts.find(function (o) {
      return o.k === f.key;
    }) || {}).name || "";
    writeBalAdj(kind, [].concat(_toConsumableArray(readBalAdj(kind)), [{
      id: "ADJ-" + Date.now().toString(36).toUpperCase(),
      date: f.date,
      partnerCode: f.key,
      partner: name,
      amount: diff,
      memo: f.memo.trim(),
      at: new Date().toISOString()
    }]));
    showToast("".concat(name, " \uC794\uC561 ").concat(_fmt(cur), " \u2192 ").concat(_fmt(to), "\uC6D0"));
    onSaved && onSaved();
  };
  return React.createElement("div", {
    className: "modal-root"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal",
    style: {
      width: "min(420px, 94vw)"
    },
    onSubmit: submit
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uC794\uC561 \uC870\uC815")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    style: {
      padding: "18px 26px",
      display: "grid",
      gap: 12
    }
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAC70\uB798\uCC98"), React.createElement("select", {
    className: "fld-input",
    value: f.key,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          key: e.target.value
        });
      });
    }
  }, opts.map(function (o) {
    return React.createElement("option", {
      key: o.k,
      value: o.k
    }, o.k, " \xB7 ", o.name);
  }))), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC870\uC815\uC77C\uC790"), React.createElement(NmDate, {
    className: "fld-input",
    value: f.date,
    max: "9999-12-31",
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          date: e.target.value
        });
      });
    }
  })), React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC9C0\uAE08 \uC794\uC561"), React.createElement("div", {
    className: "fld-input is-mono",
    style: {
      display: "flex",
      alignItems: "center",
      background: "#F6F6F6"
    }
  }, _fmt(cur))), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC870\uC815 \uD6C4 \uC794\uC561"), React.createElement("input", {
    className: "fld-input is-mono",
    inputMode: "numeric",
    autoFocus: true,
    value: to == null ? raw === "-" ? "-" : "" : (to < 0 ? "-" : "") + _fmt(Math.abs(to)),
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          to: e.target.value
        });
      });
    }
  })), to != null ? React.createElement("div", {
    className: "fld-hint",
    style: {
      fontVariantNumeric: "tabular-nums"
    }
  }, "\uCC28\uC774 ", diff > 0 ? "+" : "", _fmt(diff), "\uC6D0") : null, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBA54\uBAA8"), React.createElement("input", {
    className: "fld-input",
    value: f.memo,
    onChange: function onChange(e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          memo: e.target.value
        });
      });
    }
  })), err ? React.createElement("div", {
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
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "submit",
    className: "btn-primary"
  }, "\uC800\uC7A5")))));
}
function PaymentListModal(_ref34) {
  var open = _ref34.open,
    payments = _ref34.payments,
    kindLabel = _ref34.kindLabel,
    onRemove = _ref34.onRemove,
    onClose = _ref34.onClose;
  useEffect(function () {
    if (!open) return;
    var h = function h(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", h, true);
    return function () {
      return window.removeEventListener("keydown", h, true);
    };
  }, [open, onClose]);
  if (!open) return null;
  var list = payments.slice().sort(function (a, b) {
    return a.date < b.date ? 1 : -1;
  });
  var total = list.reduce(function (a, p) {
    return a + p.amount;
  }, 0);
  return React.createElement("div", {
    className: "modal-root"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal",
    style: {
      width: "min(560px, 94vw)"
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, kindLabel, " \uB0B4\uC5ED"), React.createElement("div", {
    className: "modal-sub"
  }, "\uCD1D ", list.length, "\uAC74 \xB7 ", _fmt(total), "\uC6D0")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    style: {
      padding: "14px 26px 6px",
      maxHeight: "52vh",
      overflowY: "auto"
    }
  }, list.length === 0 ? React.createElement("div", {
    className: "t-empty",
    style: {
      padding: 20
    }
  }, kindLabel, " \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : React.createElement("table", {
    className: "paylist-tb"
  }, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uC77C\uC790"), React.createElement("th", null, "\uAC70\uB798\uCC98"), React.createElement("th", {
    style: {
      textAlign: "right"
    }
  }, "\uAE08\uC561"), React.createElement("th", null, "\uBA54\uBAA8"), React.createElement("th", null, "\uAD6C\uBD84"), React.createElement("th", null))), React.createElement("tbody", null, list.map(function (p, i) {
    return React.createElement("tr", {
      key: i
    }, React.createElement("td", {
      className: "is-mono"
    }, p.date), React.createElement("td", null, p.partner), React.createElement("td", {
      className: "is-mono",
      style: {
        textAlign: "right"
      }
    }, _fmt(p.amount)), React.createElement("td", null, p.memo || ""), React.createElement("td", null, React.createElement("span", {
      className: "paylist-src " + (p.manual ? "is-manual" : "")
    }, p.manual ? "직접 입력" : "자동")), React.createElement("td", null, p.manual ? React.createElement("button", {
      type: "button",
      className: "btn-ghost btn-sm btn-danger",
      onClick: function onClick() {
        return onRemove(p);
      }
    }, "\uC0AD\uC81C") : null));
  })))), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: onClose
  }, "\uB2EB\uAE30")))));
}
function ReceivableView(_ref35) {
  var rows = _ref35.rows,
    onOpen = _ref35.onOpen,
    cfg = _ref35.cfg,
    payments = _ref35.payments,
    onAddPayment = _ref35.onAddPayment,
    onRemovePayment = _ref35.onRemovePayment,
    q = _ref35.q;
  var _useState229 = useState(false),
    _useState230 = _slicedToArray(_useState229, 2),
    payOpen = _useState230[0],
    setPayOpen = _useState230[1];
  var _useState231 = useState(false),
    _useState232 = _slicedToArray(_useState231, 2),
    payListOpen = _useState232[0],
    setPayListOpen = _useState232[1];
  var _useState233 = useState(null),
    _useState234 = _slicedToArray(_useState233, 2),
    ledgerPartner = _useState234[0],
    setLedgerPartner = _useState234[1];
  var _useState235 = useState({}),
    _useState236 = _slicedToArray(_useState235, 2),
    rsel = _useState236[0],
    setRsel = _useState236[1];
  var _useState237 = useState(false),
    _useState238 = _slicedToArray(_useState237, 2),
    adjOpen = _useState238[0],
    setAdjOpen = _useState238[1];
  var _useState239 = useState(false),
    _useState240 = _slicedToArray(_useState239, 2),
    adjListOpen = _useState240[0],
    setAdjListOpen = _useState240[1];
  var _useState241 = useState(0),
    _useState242 = _slicedToArray(_useState241, 2),
    adjVer = _useState242[0],
    setAdjVer = _useState242[1];
  useEffect(function () {
    var h = function h(e) {
      if (e && e.detail && e.detail.key === NM_BALADJ_KEY[BAL_KIND]) setAdjVer(function (v) {
        return v + 1;
      });
    };
    window.addEventListener("nonamed:list", h);
    return function () {
      return window.removeEventListener("nonamed:list", h);
    };
  }, []);
  var RCOLS = [{
    key: "partner",
    label: "거래처명",
    w: "minmax(140px,1.6fr)"
  }, {
    key: "prev",
    label: "전일잔액",
    w: "120px"
  }, {
    key: "sale",
    label: "매출액",
    w: "120px"
  }, {
    key: "paid",
    label: "수금액",
    w: "120px"
  }, {
    key: "adj",
    label: "조정액",
    w: "110px"
  }, {
    key: "bal",
    label: "잔액",
    w: "130px"
  }];
  var RBASE = RCOLS.map(function (c) {
    return {
      key: c.key,
      label: c.label,
      width: c.w,
      locked: c.key === "partner"
    };
  });
  var cc = useColConfig({
    allColumns: RBASE,
    defaultVisible: RBASE.map(function (c) {
      return c.key;
    }).filter(function (k) {
      return k !== "adj";
    }),
    prefix: "nonamed.sales.recv"
  });
  useEffect(function () {
    cc.setCfg(!!cfg);
  }, [cfg]);
  var _useState243 = useState(null),
    _useState244 = _slicedToArray(_useState243, 2),
    colPop = _useState244[0],
    setColPop = _useState244[1];
  var _useState245 = useState(false),
    _useState246 = _slicedToArray(_useState245, 2),
    addColOpen = _useState246[0],
    setAddColOpen = _useState246[1];
  var _useState247 = useState(null),
    _useState248 = _slicedToArray(_useState247, 2),
    editCol = _useState248[0],
    setEditCol = _useState248[1];
  var rdrag = useRef(null);
  useEffect(function () {
    if (!cfg) {
      setColPop(null);
      setAddColOpen(false);
      setEditCol(null);
    }
  }, [cfg]);
  var rz = useRef(null);
  useEffect(function () {
    var move = function move(e) {
      if (!rz.current) return;
      var _rz$current2 = rz.current,
        key = _rz$current2.key,
        x = _rz$current2.x,
        w = _rz$current2.w;
      cc.setWidth(key, Math.max(70, w + (e.clientX - x)));
    };
    var up = function up() {
      rz.current = null;
      document.body.style.cursor = "";
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, []);
  var displayCols = cfg ? cc.allCols : cc.visibleCols;
  var byPartner = useMemo(function () {
    var names = _toConsumableArray(new Set([].concat(_toConsumableArray(rows.filter(function (s) {
      return !s.deleted && s.status !== "주문";
    }).map(function (s) {
      return nmPK(s);
    })), _toConsumableArray(readBalAdj(BAL_KIND).map(function (a) {
      return String(a.partnerCode);
    }))))).filter(Boolean);
    var k = String(q || "").trim().toLowerCase();
    return names.map(function (p) {
      return partnerLedger(p, rows, payments);
    }).filter(function (g) {
      return !k || [g.name, g.partner, g.code, g.key, nmPName(g.code || g.key)].some(function (v) {
        return String(v || "").toLowerCase().includes(k);
      });
    }).sort(function (a, b) {
      return b.bal - a.bal;
    });
  }, [rows, payments, adjVer, q]);
  var sum = byPartner.reduce(function (a, g) {
    return {
      prev: a.prev + g.prev,
      sale: a.sale + g.sale,
      paid: a.paid + g.paid,
      adj: a.adj + g.adj,
      bal: a.bal + g.bal
    };
  }, {
    prev: 0,
    sale: 0,
    paid: 0,
    adj: 0,
    bal: 0
  });
  var tmpl = "40px " + displayCols.map(function (c) {
    return c.width;
  }).join(" ");
  var allOn = byPartner.length > 0 && byPartner.every(function (g) {
    return rsel[g.key];
  });
  return React.createElement("div", {
    className: "recv"
  }, React.createElement("div", {
    className: "summary-bar"
  }, React.createElement("div", {
    className: "sm-info"
  }, React.createElement("span", {
    className: "sm-period"
  }, "\uBBF8\uC218\uAE08 \uD604\uD669"))), byPartner.length === 0 ? React.createElement("div", {
    className: "t-empty",
    style: {
      background: "var(--card)",
      border: "1px solid var(--line)",
      borderRadius: 14
    }
  }, "\uBBF8\uC218\uAE08\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : React.createElement("div", {
    className: "table-card",
    style: {
      "--cols-template": tmpl,
      position: "relative"
    }
  }, React.createElement("div", {
    className: "t-row t-head"
  }, React.createElement("div", {
    className: "tc-check"
  }, React.createElement("button", {
    type: "button",
    className: "cbx ".concat(allOn ? "is-on" : ""),
    "aria-label": "\uC804\uCCB4 \uC120\uD0DD",
    onClick: function onClick() {
      var m = {};
      if (!allOn) byPartner.forEach(function (g) {
        return m[g.key] = true;
      });
      setRsel(m);
    }
  }, allOn ? I.check : null)), displayCols.map(function (c, i) {
    return React.createElement("div", {
      key: c.key,
      className: "tc th-drag ".concat(c.key === "bal" ? "ck-total" : i > 0 ? "ck-price" : "", " ").concat(cfg && c.hidden ? "is-colhidden" : ""),
      draggable: !!cfg,
      onClick: cfg ? function (e) {
        var b = e.currentTarget.getBoundingClientRect();
        var card = e.currentTarget.closest(".table-card").getBoundingClientRect();
        setColPop({
          key: c.key,
          x: b.left - card.left + b.width / 2,
          y: b.bottom - card.top + 4
        });
      } : undefined,
      onDragStart: function onDragStart() {
        rdrag.current = c.key;
      },
      onDragOver: function onDragOver(e) {
        if (cfg) e.preventDefault();
      },
      onDrop: function onDrop(e) {
        if (!cfg) return;
        e.preventDefault();
        if (rdrag.current) cc.moveCol(rdrag.current, c.key);
        rdrag.current = null;
      },
      title: cfg ? "눌러서 추가·이름수정·숨김 · 드래그로 위치 변경 · 우측 경계 드래그로 너비 조절" : ""
    }, c.label, React.createElement("span", {
      className: "th-resize",
      onMouseDown: function onMouseDown(e) {
        e.preventDefault();
        e.stopPropagation();
        var cell = e.currentTarget.parentElement;
        rz.current = {
          key: c.key,
          x: e.clientX,
          w: cell.getBoundingClientRect().width
        };
        document.body.style.cursor = "col-resize";
      },
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      draggable: false
    }));
  })), byPartner.map(function (g) {
    return React.createElement("div", {
      key: g.key,
      className: "t-row recv-row ".concat(rsel[g.key] ? "is-checked" : ""),
      style: {
        cursor: "pointer"
      },
      onClick: function onClick() {
        return setLedgerPartner(g);
      },
      title: "\uC6D0\uC7A5 \uBCF4\uAE30"
    }, React.createElement("div", {
      className: "tc-check",
      onClick: function onClick(e) {
        return e.stopPropagation();
      }
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(rsel[g.key] ? "is-on" : ""),
      "aria-label": "\uC120\uD0DD",
      onClick: function onClick() {
        return setRsel(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, g.key, !p[g.key]));
        });
      }
    }, rsel[g.key] ? I.check : null)), displayCols.map(function (c, i) {
      return React.createElement("div", {
        key: c.key,
        className: "tc ".concat(c.key === "bal" ? "ck-total" : i > 0 ? "ck-price" : "", " ").concat(cfg && c.hidden ? "is-colhidden" : "")
      }, c.key === "partner" ? React.createElement("span", {
        className: "ln-text ln-link"
      }, g.partner) : c.isCustom ? React.createElement("span", {
        className: "tc-val"
      }, calcUnifiedCustom(c.def, _defineProperty(_defineProperty(_defineProperty(_defineProperty({
        전일잔액: g.prev,
        매출액: g.sale
      }, "\uB9E4\uCD9C\uC561", g.sale), "\uC218\uAE08\uC561", g.paid), "\uC794\uC561", g.bal), "\uAE08\uC561", g.bal), {
        partner: g.partner
      }) || calcFlatCol(c.def, g, RBASE) || "") : c.key === "paid" ? React.createElement("span", {
        className: "tc-val",
        style: {
          color: "oklch(0.42 0.12 150)"
        }
      }, _fmt(g.paid)) : c.key === "bal" ? React.createElement("span", {
        className: "tc-val total-val"
      }, _fmt(g.bal)) : c.key === "adj" ? React.createElement("span", {
        className: "tc-val"
      }, g.adj ? (g.adj > 0 ? "+" : "") + _fmt(g.adj) : "") : React.createElement("span", {
        className: "tc-val"
      }, _fmt(g[c.key])));
    }));
  }), React.createElement("div", {
    className: "t-row t-foot",
    style: {
      gridTemplateColumns: tmpl
    }
  }, React.createElement("div", {
    className: "tc-check"
  }), displayCols.map(function (c, i) {
    return React.createElement("div", {
      key: c.key,
      className: "tc ".concat(c.key === "bal" ? "ck-total" : i > 0 ? "ck-price" : "", " ").concat(cfg && c.hidden ? "is-colhidden" : "")
    }, c.key === "partner" ? React.createElement("span", {
      className: "foot-label"
    }, "\uD569\uACC4 (", byPartner.length, "\uACF3)") : c.isCustom ? null : React.createElement("span", {
      className: "tc-val ".concat(c.key === "bal" ? "total-val" : "")
    }, _fmt(sum[c.key] != null ? sum[c.key] : 0)));
  })), cfg && colPop ? function () {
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
      onEdit: function onEdit(d) {
        return setEditCol(d);
      },
      onClose: function onClose() {
        return setColPop(null);
      }
    });
  }() : null), addColOpen ? React.createElement(AddColModal, {
    nextCode: "열추가 " + String.fromCharCode(65 + cc.custom.length),
    existing: cc.custom,
    onAdd: function onAdd(c) {
      cc.addCustom(c);
      setAddColOpen(false);
    },
    onClose: function onClose() {
      return setAddColOpen(false);
    }
  }) : null, editCol ? React.createElement(AddColModal, {
    initial: editCol,
    existing: cc.custom,
    onAdd: function onAdd(c) {
      if (editCol._base) cc.renameCol(editCol.key, c.label);else cc.updateCustom(editCol.key, c);
      setEditCol(null);
    },
    onClose: function onClose() {
      return setEditCol(null);
    }
  }) : null, React.createElement(LedgerModal, {
    info: ledgerPartner,
    rows: rows,
    payments: payments,
    onClose: function onClose() {
      return setLedgerPartner(null);
    },
    onOpen: onOpen
  }), React.createElement(PaymentModal, {
    open: payOpen,
    partners: byPartner.map(function (g) {
      return g.partner;
    }),
    initialPartner: (byPartner.find(function (g) {
      return rsel[g.key];
    }) || {}).partner || "",
    onSave: function onSave(p) {
      onAddPayment(p);
      setPayOpen(false);
      showToast("".concat(p.partner, " \uC9C0\uAE09 ").concat(_fmt(p.amount), "\uC6D0\uC774 \uBC18\uC601\uB418\uC5C8\uC2B5\uB2C8\uB2E4"));
    },
    onClose: function onClose() {
      return setPayOpen(false);
    }
  }), React.createElement(PaymentListModal, {
    open: payListOpen,
    payments: payments,
    kindLabel: "\uC218\uAE08",
    onRemove: function onRemove(p) {
      return onRemovePayment && onRemovePayment(p);
    },
    onClose: function onClose() {
      return setPayListOpen(false);
    }
  }), React.createElement(BalAdjModal, {
    open: adjOpen,
    kind: BAL_KIND,
    byPartner: byPartner,
    initialKey: (byPartner.find(function (g) {
      return rsel[g.key];
    }) || {}).key || "",
    onClose: function onClose() {
      return setAdjOpen(false);
    },
    onSaved: function onSaved() {
      setAdjOpen(false);
      setAdjVer(function (v) {
        return v + 1;
      });
    }
  }), React.createElement(PaymentListModal, {
    open: adjListOpen,
    payments: readBalAdj(BAL_KIND).map(function (a) {
      return _objectSpread(_objectSpread({}, a), {}, {
        partner: nmPName(String(a.partnerCode), a.partner),
        manual: true
      });
    }),
    kindLabel: "\uC794\uC561 \uC870\uC815",
    onRemove: function onRemove(a) {
      writeBalAdj(BAL_KIND, readBalAdj(BAL_KIND).filter(function (x) {
        return x.id !== a.id;
      }));
      setAdjVer(function (v) {
        return v + 1;
      });
      showToast("조정 1건 삭제");
    },
    onClose: function onClose() {
      return setAdjListOpen(false);
    }
  }));
}
var VIEW_TABS = ["조회", "상세", "기간요약", "미수금"];
function showToast(msg, kind) {
  var host = document.getElementById("nm-toast-host");
  if (!host) {
    host = document.createElement("div");
    host.id = "nm-toast-host";
    host.className = "toast-host";
    document.body.appendChild(host);
  }
  var el = document.createElement("div");
  el.className = "toast " + (kind === "info" ? "toast-info" : "toast-ok");
  el.innerHTML = '<span class="toast-ic">' + (kind === "info" ? "ℹ" : "✓") + '</span><span>' + msg + '</span>';
  host.appendChild(el);
  requestAnimationFrame(function () {
    return el.classList.add("is-in");
  });
  setTimeout(function () {
    el.classList.remove("is-in");
    setTimeout(function () {
      return el.remove();
    }, 260);
  }, 2200);
}
function ConfirmModal(_ref36) {
  var open = _ref36.open,
    _ref36$title = _ref36.title,
    title = _ref36$title === void 0 ? "확인" : _ref36$title,
    message = _ref36.message,
    _ref36$confirmLabel = _ref36.confirmLabel,
    confirmLabel = _ref36$confirmLabel === void 0 ? "확인" : _ref36$confirmLabel,
    danger = _ref36.danger,
    onConfirm = _ref36.onConfirm,
    onClose = _ref36.onClose;
  var isSave = /^저장/.test(String(confirmLabel || ""));
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        e.preventDefault();
        onClose();
      } else if (e.key === "F8" && isSave) {
        e.stopImmediatePropagation();
        e.preventDefault();
        onConfirm && onConfirm();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [open, onClose, onConfirm, isSave]);
  if (!open) return null;
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 95
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-confirm"
  }, React.createElement("div", {
    className: "confirm-body"
  }, React.createElement("h2", {
    className: "confirm-title"
  }, title), React.createElement("p", {
    className: "confirm-msg"
  }, message)), React.createElement("footer", {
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
    type: "button",
    className: "btn-primary ".concat(danger ? "btn-danger" : ""),
    onClick: onConfirm
  }, confirmLabel, isSave ? React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8") : null)))));
}
function nextViewCode(views) {
  var n = 0;
  (views || []).forEach(function (v) {
    var m = /^V-(\d+)$/.exec(v.code || "");
    if (m) n = Math.max(n, parseInt(m[1], 10));
  });
  return "V-" + String(n + 1).padStart(2, "0");
}
function ViewPresetMenu(_ref37) {
  var _ref37$views = _ref37.views,
    views = _ref37$views === void 0 ? [] : _ref37$views,
    activeCode = _ref37.activeCode,
    _ref37$enabled = _ref37.enabled,
    enabled = _ref37$enabled === void 0 ? true : _ref37$enabled,
    onApply = _ref37.onApply,
    onSaveNew = _ref37.onSaveNew,
    onOverwrite = _ref37.onOverwrite,
    onRename = _ref37.onRename,
    onDelete = _ref37.onDelete;
  var _useState249 = useState(false),
    _useState250 = _slicedToArray(_useState249, 2),
    open = _useState250[0],
    setOpen = _useState250[1];
  useEffect(function () {
    if (!enabled) setOpen(false);
  }, [enabled]);
  var active = views.find(function (v) {
    return v.code === activeCode;
  });
  if (!enabled) return null;
  return React.createElement("div", {
    className: "vpm"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost vpm-btn ".concat(active ? "is-on" : "", " ").concat(!enabled ? "is-disabled" : ""),
    disabled: !enabled,
    onClick: function onClick() {
      if (enabled) setOpen(function (o) {
        return !o;
      });
    },
    title: enabled ? "저장된 화면" : "화면 설정을 켜면 사용할 수 있습니다"
  }, React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    width: "16",
    height: "16"
  }, React.createElement("path", {
    d: "M4 7l8-3 8 3-8 3-8-3z",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  }), React.createElement("path", {
    d: "M4 12l8 3 8-3M4 17l8 3 8-3",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  })), active ? React.createElement(React.Fragment, null, React.createElement("span", {
    className: "vpm-code"
  }, active.code), React.createElement("span", {
    className: "vpm-name"
  }, active.name)) : "저장된 화면", React.createElement("span", {
    className: "vpm-caret"
  }, I.chevron)), open ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "vpm-scrim",
    onClick: function onClick() {
      return setOpen(false);
    }
  }), React.createElement("div", {
    className: "vpm-menu"
  }, React.createElement("div", {
    className: "vpm-menu-h"
  }, "\uC800\uC7A5\uB41C \uD654\uBA74"), React.createElement("div", {
    className: "vpm-list"
  }, views.length === 0 ? React.createElement("div", {
    className: "vpm-empty"
  }, "\uC544\uC9C1 \uC800\uC7A5\uB41C \uD654\uBA74\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.") : views.map(function (v) {
    return React.createElement("div", {
      key: v.code,
      className: "vpm-item ".concat(v.code === activeCode ? "is-on" : "")
    }, React.createElement("button", {
      type: "button",
      className: "vpm-pick",
      onClick: function onClick() {
        onApply(v.code);
        setOpen(false);
      }
    }, React.createElement("span", {
      className: "vpm-code"
    }, v.code), React.createElement("span", {
      className: "vpm-name"
    }, v.name), v.code === activeCode ? React.createElement("span", {
      className: "vpm-dot"
    }) : null), React.createElement("button", {
      type: "button",
      className: "vpm-mini",
      title: "\uD604\uC7AC \uD654\uBA74\uC73C\uB85C \uB36E\uC5B4\uC4F0\uAE30",
      onClick: function onClick() {
        return onOverwrite(v.code);
      }
    }, "\uB36E\uC5B4\uC4F0\uAE30"), React.createElement("button", {
      type: "button",
      className: "vpm-mini",
      title: "\uC774\uB984 \uBCC0\uACBD",
      onClick: function onClick() {
        return onRename(v.code);
      }
    }, "\uC774\uB984"), React.createElement("button", {
      type: "button",
      className: "vpm-mini vpm-del",
      title: "\uC0AD\uC81C",
      onClick: function onClick() {
        return onDelete(v.code);
      }
    }, "\uC0AD\uC81C"));
  })), React.createElement("button", {
    type: "button",
    className: "vpm-new",
    onClick: function onClick() {
      onSaveNew();
      setOpen(false);
    }
  }, "\uFF0B \uD604\uC7AC \uD654\uBA74 \uC800\uC7A5"))) : null);
}
function SaveViewModal(_ref38) {
  var open = _ref38.open,
    _ref38$title = _ref38.title,
    title = _ref38$title === void 0 ? "화면 저장" : _ref38$title,
    code = _ref38.code,
    _ref38$initialName = _ref38.initialName,
    initialName = _ref38$initialName === void 0 ? "" : _ref38$initialName,
    _ref38$saveLabel = _ref38.saveLabel,
    saveLabel = _ref38$saveLabel === void 0 ? "저장" : _ref38$saveLabel,
    onSave = _ref38.onSave,
    onClose = _ref38.onClose;
  var _useState251 = useState(initialName),
    _useState252 = _slicedToArray(_useState251, 2),
    name = _useState252[0],
    setName = _useState252[1];
  var inputRef = useRef(null);
  useEffect(function () {
    if (open) {
      setName(initialName);
      setTimeout(function () {
        var _inputRef$current2;
        return (_inputRef$current2 = inputRef.current) === null || _inputRef$current2 === void 0 ? void 0 : _inputRef$current2.focus();
      }, 40);
    }
  }, [open]);
  useEffect(function () {
    if (!open) return;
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
  }, [open, onClose]);
  if (!open) return null;
  var submit = function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onSave(name.trim());
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 90
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal modal-newitem",
    style: {
      maxWidth: 420
    },
    onSubmit: submit
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, title), code ? React.createElement("div", {
    className: "modal-sub keep"
  }, "\uCF54\uB4DC ", React.createElement("b", null, code)) : null), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    className: "ni-body"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD654\uBA74 \uC774\uB984 ", React.createElement("span", {
    className: "req"
  }, "*")), React.createElement("input", {
    ref: inputRef,
    className: "fld-input",
    value: name,
    onChange: function onChange(e) {
      return setName(e.target.value);
    }
  }))), React.createElement("footer", {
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
    className: "btn-primary"
  }, saveLabel)))));
}
function App() {
  var narrow = useNarrowScreen();
  var _useTweaks = useTweaks(TWEAK_DEFAULTS),
    _useTweaks2 = _slicedToArray(_useTweaks, 2),
    t = _useTweaks2[0],
    setTweak = _useTweaks2[1];
  var colSettings = useColumnSettings();
  var _useState253 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.listCols.v1")) || [];
      } catch (e) {
        return [];
      }
    }),
    _useState254 = _slicedToArray(_useState253, 2),
    listCols = _useState254[0],
    setListCols = _useState254[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.listCols.v1", JSON.stringify(listCols));
    } catch (e) {}
  }, [listCols]);
  var _useState255 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.listLabels.v1")) || {};
      } catch (e) {
        return {};
      }
    }),
    _useState256 = _slicedToArray(_useState255, 2),
    listLabels = _useState256[0],
    setListLabels = _useState256[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.listLabels.v1", JSON.stringify(listLabels));
    } catch (e) {}
  }, [listLabels]);
  var _useState257 = useState(false),
    _useState258 = _slicedToArray(_useState257, 2),
    listAddColOpen = _useState258[0],
    setListAddColOpen = _useState258[1];
  var _useState259 = useState(null),
    _useState260 = _slicedToArray(_useState259, 2),
    listEditCol = _useState260[0],
    setListEditCol = _useState260[1];
  var addListCol = function addListCol(col) {
    return setListCols(function (prev) {
      var code = "열추가 " + String.fromCharCode(65 + prev.length);
      return [].concat(_toConsumableArray(prev), [_objectSpread(_objectSpread({}, col), {}, {
        code: code,
        key: "lx" + Date.now().toString(36),
        hidden: false,
        width: "110px"
      })]);
    });
  };
  var removeListCol = function removeListCol(key) {
    return setListCols(function (prev) {
      return prev.filter(function (c) {
        return c.key !== key;
      });
    });
  };
  var updateListCol = function updateListCol(key, patch) {
    return setListCols(function (prev) {
      return prev.map(function (c) {
        return c.key === key ? _objectSpread(_objectSpread({}, c), patch) : c;
      });
    });
  };
  var toggleColAny = function toggleColAny(key) {
    if (listCols.find(function (c) {
      return c.key === key;
    })) setListCols(function (prev) {
      return prev.map(function (c) {
        return c.key === key ? _objectSpread(_objectSpread({}, c), {}, {
          hidden: !c.hidden
        }) : c;
      });
    });else colSettings.toggle(key);
  };
  var renameColAny = function renameColAny(key, label) {
    return setListLabels(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, label));
    });
  };
  var resetListCols = function resetListCols() {
    colSettings.reset();
    setListCols([]);
    setListLabels({});
  };
  var _useState261 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.colWidths.v1")) || {};
      } catch (e) {
        return {};
      }
    }),
    _useState262 = _slicedToArray(_useState261, 2),
    listWidths = _useState262[0],
    setListWidths = _useState262[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.colWidths.v1", JSON.stringify(listWidths));
    } catch (e) {}
  }, [listWidths]);
  var _useState263 = useState(function () {
      var v = new URLSearchParams(window.location.search).get("tab");
      return VIEW_TABS.includes(v) ? v : "조회";
    }),
    _useState264 = _slicedToArray(_useState263, 2),
    view = _useState264[0],
    setView = _useState264[1];
  useNavTab("sales", view, setView);
  var VIEW_PRESET_KEYS = {
    "조회": "list",
    "상세": "detail",
    "기간요약": "summary",
    "미수금": "recv"
  };
  var vkey = VIEW_PRESET_KEYS[view] || "list";
  var _useState265 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.listViewsByView.v1")) || {};
      } catch (e) {
        return {};
      }
    }),
    _useState266 = _slicedToArray(_useState265, 2),
    listViewsMap = _useState266[0],
    setListViewsMap = _useState266[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.listViewsByView.v1", JSON.stringify(listViewsMap));
    } catch (e) {}
  }, [listViewsMap]);
  var listViews = listViewsMap[vkey] || [];
  var setListViews = function setListViews(updater) {
    return setListViewsMap(function (m) {
      return _objectSpread(_objectSpread({}, m), {}, _defineProperty({}, vkey, typeof updater === "function" ? updater(m[vkey] || []) : updater));
    });
  };
  var _useState267 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.activeViewByView.v1")) || {};
      } catch (e) {
        return {};
      }
    }),
    _useState268 = _slicedToArray(_useState267, 2),
    activeMap = _useState268[0],
    setActiveMap = _useState268[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.activeViewByView.v1", JSON.stringify(activeMap));
    } catch (e) {}
  }, [activeMap]);
  var activeListView = activeMap[vkey] || null;
  var setActiveListView = function setActiveListView(updater) {
    return setActiveMap(function (m) {
      return _objectSpread(_objectSpread({}, m), {}, _defineProperty({}, vkey, typeof updater === "function" ? updater(m[vkey] || null) : updater));
    });
  };
  var _useState269 = useState(false),
    _useState270 = _slicedToArray(_useState269, 2),
    listSaveOpen = _useState270[0],
    setListSaveOpen = _useState270[1];
  var _useState271 = useState(false),
    _useState272 = _slicedToArray(_useState271, 2),
    viewPickOpen = _useState272[0],
    setViewPickOpen = _useState272[1];
  var _useState273 = useState(null),
    _useState274 = _slicedToArray(_useState273, 2),
    listRenameCode = _useState274[0],
    setListRenameCode = _useState274[1];
  var _useState275 = useState(null),
    _useState276 = _slicedToArray(_useState275, 2),
    listOverwriteCode = _useState276[0],
    setListOverwriteCode = _useState276[1];
  var _useState277 = useState(null),
    _useState278 = _slicedToArray(_useState277, 2),
    listDeleteCode = _useState278[0],
    setListDeleteCode = _useState278[1];
  var captureListConfig = function captureListConfig() {
    return {
      settings: colSettings.settings.map(function (s) {
        return _objectSpread({}, s);
      }),
      listCols: listCols.map(function (c) {
        return _objectSpread({}, c);
      }),
      listLabels: _objectSpread({}, listLabels),
      widths: _objectSpread({}, listWidths)
    };
  };
  var saveNewListView = function saveNewListView() {
    return setListSaveOpen(true);
  };
  var confirmSaveNewList = function confirmSaveNewList(name) {
    var code = nextViewCode(listViews);
    setListViews(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        code: code,
        name: name,
        config: captureListConfig()
      }]);
    });
    setActiveListView(code);
    setListSaveOpen(false);
    showToast(code + " \"" + name + "\" \uD654\uBA74\uC744 \uC800\uC7A5\uD588\uC5B4\uC694");
  };
  var applyListView = function applyListView(code) {
    var v = listViews.find(function (x) {
      return x.code === code;
    });
    if (!v) return;
    var c = v.config || {};
    colSettings.replace(c.settings || []);
    setListCols(c.listCols || []);
    setListLabels(c.listLabels || {});
    setListWidths(c.widths || {});
    setActiveListView(code);
    showToast(code + " \"" + v.name + "\" 화면을 적용했습니다", "info");
  };
  var overwriteListView = function overwriteListView(code) {
    return setListOverwriteCode(code);
  };
  var confirmOverwriteList = function confirmOverwriteList() {
    var code = listOverwriteCode;
    var v = listViews.find(function (x) {
      return x.code === code;
    });
    setListViews(function (prev) {
      return prev.map(function (x) {
        return x.code === code ? _objectSpread(_objectSpread({}, x), {}, {
          config: captureListConfig()
        }) : x;
      });
    });
    setActiveListView(code);
    setListOverwriteCode(null);
    showToast(code + (v ? " \"" + v.name + "\"" : "") + " \uD654\uBA74\uC744 \uD604\uC7AC \uC0C1\uD0DC\uB85C \uAC31\uC2E0\uD588\uC5B4\uC694");
  };
  var renameListView = function renameListView(code) {
    return setListRenameCode(code);
  };
  var confirmRenameList = function confirmRenameList(name) {
    setListViews(function (prev) {
      return prev.map(function (v) {
        return v.code === listRenameCode ? _objectSpread(_objectSpread({}, v), {}, {
          name: name
        }) : v;
      });
    });
    setListRenameCode(null);
    showToast("\uD654\uBA74 \uC774\uB984\uC744 \uBCC0\uACBD\uD588\uC5B4\uC694", "info");
  };
  var deleteListView = function deleteListView(code) {
    return setListDeleteCode(code);
  };
  var confirmDeleteList = function confirmDeleteList() {
    var code = listDeleteCode;
    var v = listViews.find(function (x) {
      return x.code === code;
    });
    setListViews(function (prev) {
      return prev.filter(function (x) {
        return x.code !== code;
      });
    });
    setActiveListView(function (a) {
      return a === code ? null : a;
    });
    setListDeleteCode(null);
    showToast(code + (v ? " \"" + v.name + "\"" : "") + " \uD654\uBA74\uC744 \uC0AD\uC81C\uD588\uC5B4\uC694", "info");
  };
  var defColMap = useMemo(function () {
    return new Map(ALL_COLUMNS.map(function (c) {
      return [c.key, c];
    }));
  }, []);
  var allListCols = useMemo(function () {
    var base = colSettings.settings.map(function (s) {
      var d = defColMap.get(s.key);
      if (!d) return null;
      return _objectSpread(_objectSpread({}, d), {}, {
        hidden: !s.visible && !d.locked,
        label: listLabels[s.key] || d.label,
        isCustom: false
      });
    }).filter(Boolean);
    var custom = listCols.map(function (c) {
      return {
        key: c.key,
        kind: "custom",
        label: listLabels[c.key] || c.label,
        width: c.width || "110px",
        hidden: !!c.hidden,
        isCustom: true,
        def: c
      };
    });
    return [].concat(_toConsumableArray(base), _toConsumableArray(custom));
  }, [colSettings.settings, listCols, listLabels, defColMap]);
  var visibleColumns = useMemo(function () {
    return allListCols.filter(function (c) {
      return !c.hidden;
    });
  }, [allListCols]);
  var _usePersistedList = usePersistedList(NM_LIST_KEY.매출, SALES),
    _usePersistedList2 = _slicedToArray(_usePersistedList, 2),
    salesList = _usePersistedList2[0],
    setSalesList = _usePersistedList2[1];
  var salesRef = useRef(salesList);
  salesRef.current = salesList;
  useDocPublish("매출", salesList);
  var _useState279 = useState([]),
    _useState280 = _slicedToArray(_useState279, 2),
    manualPays = _useState280[0],
    setManualPays = _useState280[1];
  var cashPays = useCashPayments("매출");
  var payments = useMemo(function () {
    return [].concat(_toConsumableArray(cashPays), _toConsumableArray(manualPays));
  }, [cashPays, manualPays]);
  var _useState281 = useState(function () {
      return new URLSearchParams(window.location.search).get("q") || "";
    }),
    _useState282 = _slicedToArray(_useState281, 2),
    query = _useState282[0],
    setQuery = _useState282[1];
  var qIn = useNmQueryInput(query, setQuery);
  var _useState283 = useState("기본"),
    _useState284 = _slicedToArray(_useState283, 2),
    period = _useState284[0],
    setPeriod = _useState284[1];
  var _useState285 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.sales.defaultRange.v1"));
        if (v && v.back != null) return _objectSpread(_objectSpread({}, v), {}, {
          from: monthsAgo(TODAY, v.back),
          to: monthsAfter(TODAY, v.fwd || 0)
        });
        if (v && (v.from || v.to)) return v;
      } catch (e) {}
      return {
        from: monthsAgo(TODAY, 3),
        to: TODAY
      };
    }),
    _useState286 = _slicedToArray(_useState285, 2),
    range = _useState286[0],
    setRange = _useState286[1];
  var _useState287 = useState(function () {
      if (new URLSearchParams(window.location.search).get("q")) return {
        from: "",
        to: ""
      };
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.sales.defaultRange.v1"));
        if (v && v.back != null) return _objectSpread(_objectSpread({}, v), {}, {
          from: monthsAgo(TODAY, v.back),
          to: monthsAfter(TODAY, v.fwd || 0)
        });
        if (v && (v.from || v.to)) return v;
      } catch (e) {}
      return {
        from: monthsAgo(TODAY, 3),
        to: TODAY
      };
    }),
    _useState288 = _slicedToArray(_useState287, 2),
    appliedRange = _useState288[0],
    setAppliedRange = _useState288[1];
  var _useState289 = useState("전체"),
    _useState290 = _slicedToArray(_useState289, 2),
    statusFilter = _useState290[0],
    setStatusFilter = _useState290[1];
  var _useState291 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("sales.statusLabels") || "{}");
      } catch (_unused) {
        return {};
      }
    }),
    _useState292 = _slicedToArray(_useState291, 2),
    statusLabels = _useState292[0],
    setStatusLabels = _useState292[1];
  var _useState293 = useState(null),
    _useState294 = _slicedToArray(_useState293, 2),
    segEdit = _useState294[0],
    setSegEdit = _useState294[1];
  var stLabel = function stLabel(k) {
    return statusLabels[k] || k;
  };
  var saveStLabel = function saveStLabel(k, v) {
    setStatusLabels(function (prev) {
      var next = _objectSpread({}, prev);
      var t = (v || "").trim();
      if (t && t !== k) next[k] = t;else delete next[k];
      localStorage.setItem("sales.statusLabels", JSON.stringify(next));
      return next;
    });
    setSegEdit(null);
  };
  var _useState295 = useState(false),
    _useState296 = _slicedToArray(_useState295, 2),
    listCfg = _useState296[0],
    setListCfg = _useState296[1];
  var _useState297 = useState(false),
    _useState298 = _slicedToArray(_useState297, 2),
    listDonePrompt = _useState298[0],
    setListDonePrompt = _useState298[1];
  var listCfgSnap = useRef(null);
  var captureListCfgSnap = function captureListCfgSnap() {
    return {
      settings: colSettings.settings.map(function (s) {
        return _objectSpread({}, s);
      }),
      listCols: listCols.map(function (c) {
        return _objectSpread({}, c);
      }),
      listLabels: _objectSpread({}, listLabels),
      widths: _objectSpread({}, listWidths)
    };
  };
  var _useState299 = useState(false),
    _useState300 = _slicedToArray(_useState299, 2),
    cfgMenu = _useState300[0],
    setCfgMenu = _useState300[1];
  var listCfgNew = useRef(false);
  var enterListCfg = function enterListCfg() {
    listCfgSnap.current = captureListCfgSnap();
    setListCfg(true);
  };
  var applyListCfg = function applyListCfg() {
    setListDonePrompt(false);
    setListCfg(false);
    setListSaveOpen(true);
  };
  var finishListCfg = function finishListCfg() {
    if (listCfgNew.current) {
      listCfgNew.current = false;
      setListCfg(false);
      setListSaveOpen(true);
      return;
    }
    if (listCfgSnap.current && JSON.stringify(captureListCfgSnap()) === JSON.stringify(listCfgSnap.current)) {
      setListCfg(false);
      showToast("바뀐 내용이 없습니다", "info");
    } else setListDonePrompt(true);
  };
  var cancelListCfg = function cancelListCfg() {
    listCfgNew.current = false;
    setListDonePrompt(false);
    var s = listCfgSnap.current;
    if (s) {
      colSettings.replace(s.settings);
      setListCols(s.listCols.map(function (c) {
        return _objectSpread({}, c);
      }));
      setListLabels(_objectSpread({}, s.listLabels));
      setListWidths(_objectSpread({}, s.widths));
    }
    setListCfg(false);
  };
  var _useState301 = useState(false),
    _useState302 = _slicedToArray(_useState301, 2),
    searchOpen = _useState302[0],
    setSearchOpen = _useState302[1];
  var _useState303 = useState(null),
    _useState304 = _slicedToArray(_useState303, 2),
    detail = _useState304[0],
    setDetail = _useState304[1];
  var _useState305 = useState(function () {
      return new Set();
    }),
    _useState306 = _slicedToArray(_useState305, 2),
    checked = _useState306[0],
    setChecked = _useState306[1];
  var _useState307 = useState(0),
    _useState308 = _slicedToArray(_useState307, 2),
    detailSel = _useState308[0],
    setDetailSel = _useState308[1];
  useEffect(function () {
    setChecked(new Set());
    setDetailSel(0);
  }, [view]);
  var _useState309 = useState(function () {
      return new URLSearchParams(window.location.search).get("new") === "1";
    }),
    _useState310 = _slicedToArray(_useState309, 2),
    entryOpen = _useState310[0],
    setEntryOpen = _useState310[1];
  var _useState311 = useState(null),
    _useState312 = _slicedToArray(_useState311, 2),
    printSales = _useState312[0],
    setPrintSales = _useState312[1];
  var _useState313 = useState(false),
    _useState314 = _slicedToArray(_useState313, 2),
    copyOpen = _useState314[0],
    setCopyOpen = _useState314[1];
  var _useState315 = useState(false),
    _useState316 = _slicedToArray(_useState315, 2),
    sendOpen = _useState316[0],
    setSendOpen = _useState316[1];
  var _useState317 = useState(false),
    _useState318 = _slicedToArray(_useState317, 2),
    defCfgOpen = _useState318[0],
    setDefCfgOpen = _useState318[1];
  var _useState319 = useState(null),
    _useState320 = _slicedToArray(_useState319, 2),
    entryInitial = _useState320[0],
    setEntryInitial = _useState320[1];
  var _useState321 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.entryCols.v1")) || [];
      } catch (e) {
        return [];
      }
    }),
    _useState322 = _slicedToArray(_useState321, 2),
    entryCols = _useState322[0],
    setEntryCols = _useState322[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.entryCols.v1", JSON.stringify(entryCols));
    } catch (e) {}
  }, [entryCols]);
  var addEntryCol = function addEntryCol(col) {
    return setEntryCols(function (prev) {
      var code = "하단 " + String.fromCharCode(65 + prev.length);
      return [].concat(_toConsumableArray(prev), [_objectSpread(_objectSpread({}, col), {}, {
        code: code,
        key: "x" + Date.now().toString(36)
      })]);
    });
  };
  var removeEntryCol = function removeEntryCol(key) {
    return setEntryCols(function (prev) {
      return prev.filter(function (c) {
        return c.key !== key;
      });
    });
  };
  var reorderEntryCol = function reorderEntryCol(fromKey, toKey) {
    return setEntryCols(function (prev) {
      var from = prev.findIndex(function (c) {
        return c.key === fromKey;
      });
      var to = prev.findIndex(function (c) {
        return c.key === toKey;
      });
      if (from < 0 || to < 0 || from === to) return prev;
      var next = _toConsumableArray(prev);
      var _next$splice3 = next.splice(from, 1),
        _next$splice4 = _slicedToArray(_next$splice3, 1),
        m = _next$splice4[0];
      next.splice(to, 0, m);
      return next;
    });
  };
  var renameEntryCol = function renameEntryCol(key, label) {
    return setEntryCols(function (prev) {
      return prev.map(function (c) {
        return c.key === key ? _objectSpread(_objectSpread({}, c), {}, {
          label: label
        }) : c;
      });
    });
  };
  var updateEntryCol = function updateEntryCol(key, patch) {
    return setEntryCols(function (prev) {
      return prev.map(function (c) {
        return c.key === key ? _objectSpread(_objectSpread({}, c), patch) : c;
      });
    });
  };
  useEffect(function () {
    var fix = function fix() {
      return document.querySelectorAll("input:not([autocomplete])").forEach(function (el) {
        return el.setAttribute("autocomplete", "off");
      });
    };
    fix();
    var mo = new MutationObserver(fix);
    mo.observe(document.body, {
      childList: true,
      subtree: true
    });
    return function () {
      return mo.disconnect();
    };
  }, []);
  var _useState323 = useState(false),
    _useState324 = _slicedToArray(_useState323, 2),
    mapOpen = _useState324[0],
    setMapOpen = _useState324[1];
  var _useState325 = useState(false),
    _useState326 = _slicedToArray(_useState325, 2),
    pdOpen = _useState326[0],
    setPdOpen = _useState326[1];
  var _useState327 = useState("기본"),
    _useState328 = _slicedToArray(_useState327, 2),
    pdDraft = _useState328[0],
    setPdDraft = _useState328[1];
  var _useState329 = useState(false),
    _useState330 = _slicedToArray(_useState329, 2),
    importOpen = _useState330[0],
    setImportOpen = _useState330[1];
  var importAdapter = useMemo(function () {
    return !importOpen ? null : function () {
      var rd = function rd(k) {
        try {
          return JSON.parse(localStorage.getItem(k)) || [];
        } catch (e) {
          return [];
        }
      };
      var key = function key(c) {
        return String(c == null ? "" : c).trim().toLowerCase();
      };
      var P = {};
      rd(NM_LIST_KEY.거래처).forEach(function (p) {
        P[key(p.code || p.id)] = p;
      });
      var IT = {};
      rd(NM_LIST_KEY.품목).forEach(function (it) {
        IT[key(it.code || it.id)] = it;
      });
      var fp = function fp(c) {
          return P[key(c)];
        },
        fi = function fi(c) {
          return IT[key(c)];
        };
      var p0 = Object.values(P)[0] || {},
        i0 = Object.values(IT)[0] || {};
      return {
        id: "sales",
        title: "매출 엑셀 일괄 등록",
        noun: "매출",
        match: [],
        noCode: true,
        fields: [{
          key: "date",
          label: "일자",
          type: "date",
          required: true,
          example: TODAY,
          aliases: ["거래일자", "날짜", "매출일", "매출일자"]
        }, {
          key: "grp",
          label: "전표묶음",
          example: "1",
          aliases: ["전표번호", "전표", "묶음", "전표No"]
        }, {
          key: "pcode",
          label: "거래처코드",
          required: true,
          example: p0.code || p0.id || "",
          aliases: ["거래처코드", "매입처코드", "거래처 코드", "업체코드"]
        }, {
          key: "pname",
          label: "거래처명",
          example: p0.name || "",
          aliases: ["거래처", "거래처명", "매입처", "매입처명", "상호"]
        }, {
          key: "icode",
          label: "품목코드",
          required: true,
          example: i0.code || i0.id || "",
          aliases: ["품목 코드", "품번", "상품코드"]
        }, {
          key: "iname",
          label: "품명",
          example: i0.name || "",
          aliases: ["품목명", "품목", "상품명"]
        }, {
          key: "qty",
          label: "수량",
          type: "num",
          required: true,
          example: 10
        }, {
          key: "price",
          label: "단가",
          type: "num",
          example: "",
          aliases: ["판매단가", "출고단가", "매출단가", "단가"]
        }, {
          key: "vat",
          label: "부가세",
          type: "num",
          aliases: ["세액", "VAT"]
        }, {
          key: "status",
          label: "상태",
          type: "select",
          options: ["완료", "주문"],
          dflt: "완료"
        }, {
          key: "mgr",
          label: "담당자",
          aliases: ["담당", "사원"]
        }, {
          key: "memo",
          label: "적요",
          aliases: ["메모", "비고"]
        }],
        rules: [["거래처코드·품목코드", "등록된 코드만 — 없는 코드는 오류"], ["전표", "같은 일자·거래처·전표묶음 줄은 전표 하나로 묶음"], ["단가", "비우면 품목에 등록된 단가"], ["부가세", "비우면 공급가액 × 세율(면세 0)"], ["상태", "비우면 완료"]],
        validate: function validate(v) {
          var e = {};
          if (v.pcode && !fp(v.pcode)) e.pcode = "없는 거래처코드";
          if (v.icode && !fi(v.icode)) e.icode = "없는 품목코드";
          return Object.keys(e).length ? e : null;
        },
        makeCode: function makeCode() {
          return "";
        },
        toRecords: function toRecords(rows, list) {
          var groups = [],
            byK = {};
          rows.forEach(function (r) {
            var p = fp(r.pcode) || {};
            var k = r.date + "|" + key(p.code || p.id || r.pcode) + "|" + key(r.grp);
            if (!byK[k]) {
              byK[k] = {
                date: r.date,
                p: p,
                status: r.status || "완료",
                mgr: r.mgr || "",
                lines: []
              };
              groups.push(byK[k]);
            }
            byK[k].lines.push(r);
          });
          var recs = groups.map(function (g) {
            var lines = g.lines.map(function (r) {
              var it = fi(r.icode) || {};
              var ln = {
                code: String(it.code || it.id || r.icode),
                name: r.iname || it.name || "",
                spec: it.spec || "",
                unit: it.unit || "",
                qty: Number(r.qty) || 0,
                price: r.price !== undefined && r.price !== "" ? Number(r.price) || 0 : Number(it.price) || 0,
                tax: it.tax || "과세",
                memo: r.memo || ""
              };
              if (r.vat !== undefined && r.vat !== "") ln.vat = Number(r.vat) || 0;
              return ln;
            });
            return stampSaved(_objectSpread(_objectSpread({}, mk("", g.date, g.p.name || "", g.mgr, g.status, lines, String(g.p.code || g.p.id || ""))), {}, {
              src: "엑셀"
            }));
          });
          return nmVnoFill("매출", recs, list);
        }
      };
    }();
  }, [importOpen]);
  var SENDER_MAP_KEY = "nonamed.sales.senderMap.v1";
  var senderOf = function senderOf(rec) {
    var m = /^\[([^\]]*)\]/.exec(String(rec && rec.srcText || "").replace(/[\u2066-\u2069\u200e\u200f]/g, ""));
    if (!m) return null;
    var name = "",
      phone = "";
    m[1].split(" · ").forEach(function (x) {
      var t = x.trim();
      var d = t.replace(/\D/g, "");
      if (d.length >= 8 && d.length >= t.replace(/[\s\-()+]/g, "").length - 1) phone = d;else if (t) name = t;
    });
    return name || phone ? {
      name: name,
      phone: phone
    } : null;
  };
  var rememberSender = function rememberSender(rec, code, pname) {
    var who = senderOf(rec);
    if (!who || !code) return;
    var list = [];
    try {
      list = JSON.parse(localStorage.getItem(SENDER_MAP_KEY)) || [];
    } catch (e) {}
    var same = function same(x) {
      return who.phone && x.phone === who.phone || !who.phone && !x.phone && who.name && x.name === who.name;
    };
    list = [{
      phone: who.phone,
      name: who.name,
      code: String(code),
      partner: pname || ""
    }].concat(_toConsumableArray(list.filter(function (x) {
      return !same(x);
    }))).slice(0, 500);
    try {
      localStorage.setItem(SENDER_MAP_KEY, JSON.stringify(list));
    } catch (e) {}
  };
  var _useState331 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("nonamed.sales.itemMap.v1")) || [];
      } catch (e) {
        return [];
      }
    }),
    _useState332 = _slicedToArray(_useState331, 2),
    mappings = _useState332[0],
    setMappings = _useState332[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.sales.itemMap.v1", JSON.stringify(mappings));
    } catch (e) {}
  }, [mappings]);
  var addMapping = function addMapping(partner, name, it) {
    var pc = partner ? nmPartnerCode(partner) || partner : "*";
    var key = pc + "|" + name.replace(/\s/g, "");
    setMappings(function (prev) {
      var rest = prev.filter(function (m) {
        return m.key !== key;
      });
      return [{
        key: key,
        partner: partner || "",
        partnerCode: pc === "*" ? "" : pc,
        rawName: name,
        code: it.code,
        itemName: it.name,
        spec: it.spec,
        unit: it.unit || "",
        price: it.price,
        tax: it.tax
      }].concat(_toConsumableArray(rest));
    });
  };
  var applyMappings = function applyMappings(partner, lines) {
    return lines.map(function (l) {
      if (l.code) return l;
      var k1 = (partner ? nmPartnerCode(partner) || partner : "*") + "|" + l.name.replace(/\s/g, "");
      var k0 = (partner || "*") + "|" + l.name.replace(/\s/g, "");
      var k2 = "*|" + l.name.replace(/\s/g, "");
      var hit = mappings.find(function (m) {
        return m.key === k1;
      }) || mappings.find(function (m) {
        return m.key === k0;
      }) || mappings.find(function (m) {
        return m.key === k2;
      });
      return hit ? _objectSpread(_objectSpread({}, l), {}, {
        code: hit.code,
        name: hit.itemName,
        spec: hit.spec,
        price: hit.price,
        tax: hit.tax
      }) : l;
    });
  };
  var onSearchPaste = function onSearchPaste(e) {
    var _ref39, _ref40;
    var items = (_ref39 = e.clipboardData || window.clipboardData) === null || _ref39 === void 0 ? void 0 : _ref39.items;
    if (items) {
      var _iterator5 = _createForOfIteratorHelper(items),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var it = _step5.value;
          if (it.type && it.type.startsWith("image/")) {
            e.preventDefault();
            ocrImage(it.getAsFile());
            return;
          }
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    }
    var text = ((_ref40 = e.clipboardData || window.clipboardData) === null || _ref40 === void 0 ? void 0 : _ref40.getData("text")) || "";
    var parsed = parsePastedOrder(text);
    if (parsed && parsed.lines.length > 0) {
      e.preventDefault();
      var lines = applyMappings(parsed.partner, parsed.lines);
      collectNew(parsed.partner || "", lines, "문자", text);
      setQuery("");
    }
  };
  var _useState333 = useState(false),
    _useState334 = _slicedToArray(_useState333, 2),
    ocrBusy = _useState334[0],
    setOcrBusy = _useState334[1];
  var ocrImage = function () {
    var _ocrImage = _asyncToGenerator(_regenerator().m(function _callee4(file) {
      var _window$claude;
      var dataUrl, _String$split, _String$split2, meta, b64, media, out, text, parsed, lines, thumb, _t;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            if (!(!file || ocrBusy)) {
              _context4.n = 1;
              break;
            }
            return _context4.a(2);
          case 1:
            if ((_window$claude = window.claude) !== null && _window$claude !== void 0 && _window$claude.complete) {
              _context4.n = 2;
              break;
            }
            showToast("이미지 인식을 쓸 수 없습니다");
            return _context4.a(2);
          case 2:
            setOcrBusy(true);
            showToast("이미지에서 주문 내용을 읽는 중…");
            _context4.p = 3;
            _context4.n = 4;
            return new Promise(function (res, rej) {
              var r = new FileReader();
              r.onload = function () {
                return res(r.result);
              };
              r.onerror = rej;
              r.readAsDataURL(file);
            });
          case 4:
            dataUrl = _context4.v;
            _String$split = String(dataUrl).split(","), _String$split2 = _slicedToArray(_String$split, 2), meta = _String$split2[0], b64 = _String$split2[1];
            media = (meta.match(/data:(.*?);/) || [])[1] || "image/png";
            _context4.n = 5;
            return window.claude.complete({
              max_tokens: 1000,
              messages: [{
                role: "user",
                content: [{
                  type: "image",
                  source: {
                    type: "base64",
                    media_type: media,
                    data: b64
                  }
                }, {
                  type: "text",
                  text: "이 이미지는 식자재 주문 내용(문자 캐처, 수기 메모, 전표 등)입니다. 내용을 그대로 읽어서 다음 형식의 텍스트만 출력하세요(설명 금지): 첫 줄에 거래처명(있으면), 이후 한 줄에 하나씩 '품목명 수량'. 수량이 없으면 품목명만. 읽을 수 없으면 NONE만 출력."
                }]
              }]
            });
          case 5:
            out = _context4.v;
            text = (out || "").trim();
            parsed = text && text !== "NONE" ? parsePastedOrder(text) : null;
            if (!(parsed && parsed.lines.length > 0)) {
              _context4.n = 7;
              break;
            }
            lines = applyMappings(parsed.partner, parsed.lines);
            _context4.n = 6;
            return shrinkImg(dataUrl);
          case 6:
            thumb = _context4.v;
            collectNew(parsed.partner || "", lines, "사진", text, thumb);
            setQuery("");
            _context4.n = 8;
            break;
          case 7:
            showToast("이미지에서 주문 내용을 찾지 못했습니다");
          case 8:
            _context4.n = 10;
            break;
          case 9:
            _context4.p = 9;
            _t = _context4.v;
            showToast("이미지 인식에 실패했습니다");
          case 10:
            setOcrBusy(false);
          case 11:
            return _context4.a(2);
        }
      }, _callee4, null, [[3, 9]]);
    }));
    function ocrImage(_x2) {
      return _ocrImage.apply(this, arguments);
    }
    return ocrImage;
  }();
  var resolvePartnerItems = function resolvePartnerItems(partner, lines) {
    return applyMappings(partner, lines);
  };
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "F2" && !entryOpen) {
        e.preventDefault();
        setEntryInitial(null);
        setEntryOpen(true);
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [entryOpen]);
  useEffect(function () {
    if (!searchOpen) return;
    var fn = function fn(e) {
      if (e.key === "F8") {
        e.preventDefault();
        setAppliedRange(range);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [searchOpen, range]);
  useHotkeys({
    F9: function F9() {
      return setSearchOpen(true);
    },
    F10: function F10() {
      if (listCfg) finishListCfg();else enterListCfg();
    }
  });
  var _useState335 = useState({
      partner: "",
      item: "",
      mgr: ""
    }),
    _useState336 = _slicedToArray(_useState335, 2),
    cond = _useState336[0],
    setCond = _useState336[1];
  var _useState337 = useState({
      partner: "",
      item: "",
      mgr: ""
    }),
    _useState338 = _slicedToArray(_useState337, 2),
    dcond = _useState338[0],
    setDcond = _useState338[1];
  var _useState339 = useState("전체"),
    _useState340 = _slicedToArray(_useState339, 2),
    dstatus = _useState340[0],
    setDstatus = _useState340[1];
  var _useState341 = useState({
      from: "",
      to: ""
    }),
    _useState342 = _slicedToArray(_useState341, 2),
    drange = _useState342[0],
    setDrange = _useState342[1];
  useEffect(function () {
    if (searchOpen) {
      setDcond(cond);
      setDstatus(statusFilter);
      setDrange(range);
    }
  }, [searchOpen]);
  var filtered = useMemo(function () {
    return salesList.filter(function (s) {
      if (s.deleted) return false;
      if (statusFilter !== "확인필요" && !inPeriod(s.date, period, appliedRange)) return false;
      if (statusFilter === "확인필요" ? !s.chk : statusFilter !== "전체" && s.status !== statusFilter) return false;
      if (cond.partner && !((s.partner || "") + " " + nmPName(nmPK(s), "") + " " + (s.partnerCode || "")).toLowerCase().includes(cond.partner.toLowerCase())) return false;
      if (cond.mgr && !(s.mgr || "").toLowerCase().includes(cond.mgr.toLowerCase())) return false;
      if (cond.item && !s.lines.some(function (l) {
        return (l.name || "").toLowerCase().includes(cond.item.toLowerCase());
      })) return false;
      if (!query.trim()) return true;
      var q = query.trim().toLowerCase();
      return [s.id, s.partner, s.mgr, summaryText(s.lines)].some(function (x) {
        return (x || "").toLowerCase().includes(q);
      });
    });
  }, [salesList, view, period, appliedRange, statusFilter, query, cond]);
  var grandTotal = filtered.reduce(function (s, r) {
    return s + r.total;
  }, 0);
  var showFilters = true;
  var downloadCSV = function downloadCSV(name, headers, matrix) {
    return nmExcel(name, headers, matrix);
  };
  var exportExcel = function exportExcel() {
    var stamp = TODAY.replace(/-/g, "");
    if (view === "상세") {
      var m = [];
      filtered.forEach(function (s) {
        return s.lines.forEach(function (l) {
          if (!nmDetailLineOk(s, l, cond.item, query)) return;
          m.push([s.date, s.id, s.partner, l.name, l.spec, l.qty, l.price, l.tax, (l.qty || 0) * (l.price || 0)]);
        });
      });
      downloadCSV("\uB9E4\uCD9C_\uC0C1\uC138_".concat(stamp), ["일자", "전표번호", "거래처", "품목", "규격", "수량", "단가", "세", "금액"], m);
    } else if (view === "미수금") {
      var src = salesList.filter(function (s) {
        return inPeriod(s.date, period, appliedRange);
      });
      var names = _toConsumableArray(new Set([].concat(_toConsumableArray(src.filter(function (s) {
        return !s.deleted;
      }).map(function (s) {
        return nmPK(s);
      })), _toConsumableArray(readBalAdj(BAL_KIND).map(function (a) {
        return String(a.partnerCode);
      }))))).filter(Boolean);
      var _m = names.map(function (p) {
        return partnerLedger(p, src, payments);
      }).sort(function (a, b) {
        return b.bal - a.bal;
      }).map(function (g) {
        return [g.key && g.key[0] !== "~" ? g.key : "", g.partner, g.prev, g.sale, g.paid, g.adj, g.bal];
      });
      downloadCSV("\uB9E4\uCD9C_\uBBF8\uC218\uAE08_".concat(stamp), ["거래처코드", "거래처명", "전일잔액", "매출액", "수금액", "조정액", "잔액"], _m);
    } else {
      var _m2 = filtered.map(function (s) {
        return [s.date, s.id, s.partner, summaryText(s.lines), s.supply, s.vat, s.total, s.mgr, s.status, s.srcText ? nmSrcBody(s.srcText) : ""];
      });
      downloadCSV("\uB9E4\uCD9C_\uC870\uD68C_".concat(stamp), ["일자", "전표번호", "거래처", "요약", "공급가액", "부가세", "합계", "담당자", "상태", "원문"], _m2);
    }
  };
  var toggle = function toggle(id) {
    return setChecked(function (prev) {
      var next = new Set(prev);
      if (next.has(id)) next.delete(id);else next.add(id);
      return next;
    });
  };
  var toggleAll = function toggleAll() {
    if (checked.size === filtered.length) setChecked(new Set());else setChecked(new Set(filtered.map(function (s) {
      return s.id;
    })));
  };
  var allChecked = filtered.length > 0 && checked.size === filtered.length;
  var printChecked = function printChecked() {
    var sel = salesList.filter(function (s) {
      return checked.has(s.id);
    });
    if (sel.length === 0) return;
    setPrintSales(sel);
  };
  var deleteChecked = function () {
    var _deleteChecked = _asyncToGenerator(_regenerator().m(function _callee5() {
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            if (!(checked.size === 0)) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2);
          case 1:
            _context5.n = 2;
            return nmConfirm({
              title: "선택 삭제",
              message: "\uC120\uD0DD\uD55C ".concat(checked.size, "\uAC74\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC7A0\uC2DC \uB3D9\uC548 \uB418\uB3CC\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4"),
              confirmLabel: "삭제",
              danger: true
            });
          case 2:
            if (_context5.v) {
              _context5.n = 3;
              break;
            }
            return _context5.a(2);
          case 3:
            setSalesList(function (prev) {
              return prev.map(function (s) {
                return checked.has(s.id) ? _objectSpread(_objectSpread({}, s), {}, {
                  deleted: true
                }) : s;
              });
            });
            setChecked(new Set());
          case 4:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    function deleteChecked() {
      return _deleteChecked.apply(this, arguments);
    }
    return deleteChecked;
  }();
  var _useState343 = useState(null),
    _useState344 = _slicedToArray(_useState343, 2),
    restoreSale = _useState344[0],
    setRestoreSale = _useState344[1];
  var undoDelete = function undoDelete() {
    if (!restoreSale) return;
    setSalesList(function (prev) {
      return prev.map(function (s) {
        return s.id === restoreSale.id ? _objectSpread(_objectSpread({}, s), {}, {
          deleted: false
        }) : s;
      });
    });
    showToast("".concat(restoreSale.id, " \uC0AD\uC81C\uB97C \uCDE8\uC18C\uD588\uC2B5\uB2C8\uB2E4"));
    setRestoreSale(null);
  };
  var copyChecked = function copyChecked() {
    if (checked.size === 0) return;
    setCopyOpen(true);
  };
  var runCopy = function runCopy(_ref41) {
    var mode = _ref41.mode,
      date = _ref41.date;
    var sel = salesList.filter(function (s) {
      return checked.has(s.id);
    });
    if (sel.length === 0) {
      setCopyOpen(false);
      return;
    }
    var nextId = function nextId() {
      return "";
    };
    var copies = [];
    if (mode === "merge") {
      var byP = {};
      sel.forEach(function (s) {
        var _byP$k$lines;
        var k = nmPK(s);
        _callSpread((_byP$k$lines = (byP[k] = byP[k] || {
          partner: s.partner,
          partnerCode: s.partnerCode,
          mgr: s.mgr,
          lines: []
        }).lines).push, _byP$k$lines, _toConsumableArray(s.lines.map(function (l) {
          return _objectSpread({}, l);
        })));
      });
      copies = Object.values(byP).map(function (g) {
        return mk(nextId(), date, g.partner, g.mgr, "주문", g.lines, g.partnerCode);
      });
    } else {
      copies = sel.map(function (s) {
        return mk(nextId(), date, s.partner, s.mgr, s.status, s.lines.map(function (l) {
          return _objectSpread({}, l);
        }), s.partnerCode);
      });
    }
    setChecked(new Set());
    setCopyOpen(false);
    nmVnoFill("매출", copies, salesList).then(function (cs) {
      return setSalesList(function (prev) {
        return [].concat(_toConsumableArray(cs), _toConsumableArray(prev));
      });
    });
  };
  var runSend = function runSend(_ref42) {
    var mode = _ref42.mode,
      partner = _ref42.partner;
    var sel = salesList.filter(function (s) {
      return checked.has(s.id);
    });
    if (sel.length === 0) {
      setSendOpen(false);
      return;
    }
    var payload;
    if (mode === "merge") {
      var lines = [];
      sel.forEach(function (s) {
        return _callSpread(lines.push, lines, _toConsumableArray(s.lines.map(function (l) {
          return _objectSpread({}, l);
        })));
      });
      payload = [{
        date: sel[0].date,
        partner: partner || sel[0].partner,
        partnerCode: partner ? nmPartnerCode(partner) : sel[0].partnerCode,
        mgr: sel[0].mgr,
        lines: lines
      }];
    } else {
      payload = sel.map(function (s) {
        return {
          date: s.date,
          partner: s.partner,
          partnerCode: s.partnerCode,
          mgr: s.mgr,
          lines: s.lines.map(function (l) {
            return _objectSpread({}, l);
          })
        };
      });
    }
    try {
      var prev = JSON.parse(localStorage.getItem("nonamed.sales.inbox.v1")) || [];
      localStorage.setItem("nonamed.sales.inbox.v1", JSON.stringify([].concat(_toConsumableArray(payload), _toConsumableArray(prev))));
    } catch (e) {}
    setChecked(new Set());
    setSendOpen(false);
    showToast("".concat(payload.length, "\uAC74\uC744 \uB9E4\uCD9C \uC804\uD45C\uB85C \uBCF4\uB0C8\uC2B5\uB2C8\uB2E4. \uB9E4\uCD9C \uD654\uBA74\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694."));
  };
  var handleEntrySave = function handleEntrySave(data) {
    if (data.editId) {
      var s0 = salesList.find(function (x) {
        return x.id === data.editId;
      });
      if (s0 && s0.srcText && data.partnerCode) rememberSender(s0, data.partnerCode, data.partner);
      setSalesList(function (prev) {
        return prev.map(function (s) {
          return s.id === data.editId ? stampSaved(_objectSpread(_objectSpread({}, mk(data.editId, data.date, data.partner, data.mgr, data.status, data.lines, data.partnerCode)), {}, {
            hdr: data.hdr || {}
          }, s.src ? {
            src: s.src,
            srcText: s.srcText,
            srcImg: s.srcImg
          } : {})) : s;
        });
      });
      setEntryOpen(false);
      return;
    }
    setEntryOpen(false);
    nmVnoTake("매출", data.date, 1, salesList).then(function (_ref43) {
      var _ref44 = _slicedToArray(_ref43, 1),
        id = _ref44[0];
      return setSalesList(function (prev) {
        return [stampSaved(_objectSpread(_objectSpread({}, mk(id, data.date, data.partner, data.mgr, data.status, data.lines, data.partnerCode)), {}, {
          hdr: data.hdr || {}
        }))].concat(_toConsumableArray(prev));
      });
    });
  };
  var collectNew = function () {
    var _collectNew = _asyncToGenerator(_regenerator().m(function _callee6(partner, lines, src, srcText, srcImg) {
      var _yield$nmVnoTake, _yield$nmVnoTake2, id, pc, ls, rec;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return nmVnoTake("매출", TODAY, 1, salesList);
          case 1:
            _yield$nmVnoTake = _context6.v;
            _yield$nmVnoTake2 = _slicedToArray(_yield$nmVnoTake, 1);
            id = _yield$nmVnoTake2[0];
            pc = partner ? nmPartnerCode(partner) || "" : "";
            ls = lines.filter(function (l) {
              return (l.name || "").trim() || l.code;
            }).map(function (l) {
              return {
                code: l.code || "",
                name: (l.name || "").trim(),
                spec: l.spec || "",
                qty: l.qty === "" || l.qty == null ? "" : Number(l.qty),
                price: l.price === "" || l.price == null ? "" : Number(l.price),
                tax: l.tax || "과세",
                memo: l.memo || "",
                raw: l.raw
              };
            });
            rec = stampSaved(_objectSpread(_objectSpread(_objectSpread({}, mk(id, TODAY, partner || "", "", "주문", ls, pc)), {}, {
              chk: "need",
              src: src
            }, srcText ? {
              srcText: srcText
            } : {}), srcImg ? {
              srcImg: srcImg
            } : {}));
            setSalesList(function (prev) {
              return [rec].concat(_toConsumableArray(prev));
            });
            showToast("확인필요 전표로 등록했습니다");
            openSaleEdit(rec);
          case 2:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    function collectNew(_x3, _x4, _x5, _x6, _x7) {
      return _collectNew.apply(this, arguments);
    }
    return collectNew;
  }();
  var INBOX_HOLD_KEY = "nonamed.sales.inboxHold.v1";
  var entryEditRef = useRef(null);
  entryEditRef.current = entryOpen && entryInitial ? entryInitial.editId || null : null;
  var addInbox = function addInbox(rows) {
    var plist = readPartnerList();
    var bidi = /[\u2066-\u2069\u200e\u200f]/g;
    var dig = function dig(x) {
      return String(x || "").replace(/\D/g, "");
    };
    var byPhone = function byPhone(ph) {
      var d = dig(ph);
      if (d.length < 8) return null;
      return plist.find(function (p) {
        return [p.phone, p.mobile, p.tel].some(function (v) {
          var e = dig(v);
          return e.length >= 8 && e.slice(-8) === d.slice(-8);
        });
      }) || null;
    };
    var dayOf = function dayOf(t) {
      var d = new Date(t || Date.now());
      var k = new Date(d.getTime() + 9 * 3600000);
      return k.toISOString().slice(0, 10);
    };
    var tOf = function tOf(r) {
      var t = Date.parse(r.received_at || "");
      return isNaN(t) ? Date.now() : t;
    };
    var hm = function hm(t) {
      return new Date(t + 9 * 3600000).toISOString().slice(11, 16);
    };
    var keyOf = function keyOf(r) {
      var d = dig(r.sender);
      if (d.length >= 8) return (r.source || "") + "|" + d.slice(-8);
      var nm = String(r.sender_name || "").replace(bidi, "").trim();
      return nm ? (r.source || "") + "|n:" + nm : "";
    };
    var made0 = rows.map(function (r) {
      var parsed = parsePastedOrder(r.body || "") || {
        partner: "",
        lines: []
      };
      var nmOf = function nmOf(n) {
        var t = String(n || "").replace(bidi, "").split(" · ").pop().trim();
        return t ? plist.find(function (p) {
          return String(p.name || "").trim() === t;
        }) || null : null;
      };
      var bySender = function bySender() {
        var sm = [];
        try {
          sm = JSON.parse(localStorage.getItem(SENDER_MAP_KEY)) || [];
        } catch (e) {}
        var d = dig(r.sender),
          nm = String(r.sender_name || "").replace(bidi, "").trim();
        var hit = sm.find(function (x) {
          return d.length >= 8 && x.phone === d;
        }) || sm.find(function (x) {
          return !x.phone && nm && x.name === nm;
        });
        return hit ? plist.find(function (p) {
          return String(p.code) === String(hit.code);
        }) || null : null;
      };
      var ph = !parsed.partner ? byPhone(r.sender) || bySender() || nmOf(r.sender_name) : null;
      var partner = parsed.partner || (ph ? ph.name : "");
      var pc = ph ? String(ph.code || ph.id || "") : partner ? nmPartnerCode(partner) || "" : "";
      var lines = applyMappings(partner, parsed.lines || []).filter(function (l) {
        return (l.name || "").trim() || l.code;
      }).map(function (l) {
        return {
          code: l.code || "",
          name: (l.name || "").trim(),
          spec: l.spec || "",
          qty: l.qty === "" || l.qty == null ? "" : Number(l.qty),
          price: l.price === "" || l.price == null ? "" : Number(l.price),
          tax: l.tax || "과세",
          memo: l.memo || "",
          raw: l.raw
        };
      });
      var t = tOf(r);
      return {
        date: dayOf(t),
        t: t,
        key: keyOf(r),
        partner: partner,
        pc: pc,
        lines: lines,
        q: (parsed.lines || []).some(function (l) {
          return l.hasQty;
        }),
        src: r.source === "kakao" ? "카톡" : r.source === "photo" ? "사진" : "문자",
        hdr: r.sender_name || r.sender ? "[" + [String(r.sender_name || "").replace(bidi, ""), r.sender].filter(Boolean).join(" ") + "]\n" : "",
        text: hm(t) + " " + String(r.body || "").trim(),
        body: r.body || "",
        inboxId: r.id
      };
    }).sort(function (a, b) {
      return a.t - b.t;
    });
    var junk = /인증번호|인증 번호|입금|출금|잔액|승인|결제|광고|수신거부|무료거부|캐치콜|통화중|부재중|전화하셨|전화 하셨|콜키퍼|음성\s*메시지|음성사서함|발신번호/;
    var softJunk = /\[(web|웹|국외|국제)\s*발신\]|택배|배송|명세서|청구|안내|알림/i;
    var orderish = new RegExp("\\d+(?:\\.\\d+)?\\s*(" + nmUnitAlt() + ")", "i");
    var chgRe = /취소|변경|바꿔|바꾸|수정|추가로|더\s*보내|빼\s*주|빼고|말고|잘못/;
    var okOf = function okOf(m) {
      var b = m.body;
      var hasItem = m.lines.some(function (l) {
        return l.code;
      });
      if (softJunk.test(b) && !hasItem) return false;
      return m.pc ? hasItem || m.q || orderish.test(b) : hasItem || m.q && orderish.test(b);
    };
    var W = 5 * 60000,
      now = Date.now();
    var hold = [];
    try {
      hold = (JSON.parse(localStorage.getItem(INBOX_HOLD_KEY)) || []).filter(function (h) {
        return now - (h.s || h.t) < 30 * 60000;
      });
    } catch (e) {}
    var cur = salesRef.current || [],
      openId = entryEditRef.current;
    var groups = [],
      upd = {};
    made0.forEach(function (m) {
      if (junk.test(m.body)) return;
      var ok = okOf(m),
        chg = chgRe.test(m.body);
      var g = m.key ? groups.slice().reverse().find(function (x) {
        return x.key === m.key && m.t - x.t <= W;
      }) : null;
      if (!g && m.key) {
        var v = cur.find(function (x) {
          return !x.deleted && x.chk && x.srcKey === m.key && x.id !== openId && Math.abs(m.t - (x.srcAt || 0)) <= W;
        });
        if (v) g = upd[v.id] || (upd[v.id] = {
          id: v.id,
          key: m.key,
          t: v.srcAt || m.t,
          texts: [],
          lines: [],
          pc: "",
          partner: "",
          chg: false
        });
      }
      if (g) {
        var _g$lines;
        g.texts.push(m.text);
        if (ok) _callSpread((_g$lines = g.lines).push, _g$lines, _toConsumableArray(m.lines));
        g.t = Math.max(g.t, m.t);
        if (chg) g.chg = true;
        if (!g.pc && m.pc) {
          g.pc = m.pc;
          g.partner = m.partner;
        }
        if (g.id) g.n = (g.n || 0) + 1;
        return;
      }
      if (!ok) {
        if (m.key && !softJunk.test(m.body)) hold.push({
          key: m.key,
          t: m.t,
          s: now,
          text: m.text
        });
        return;
      }
      var pre = hold.filter(function (h) {
        return h.key === m.key && m.t - h.t <= W && m.t >= h.t;
      });
      hold = hold.filter(function (h) {
        return pre.indexOf(h) < 0;
      });
      groups.push(_objectSpread(_objectSpread({}, m), {}, {
        texts: [].concat(_toConsumableArray(pre.map(function (h) {
          return h.text;
        })), [m.text]),
        lines: _toConsumableArray(m.lines),
        chg: chg
      }));
    });
    try {
      localStorage.setItem(INBOX_HOLD_KEY, JSON.stringify(hold.slice(-50)));
    } catch (e) {}
    var merged = Object.keys(upd).length ? Object.values(upd).reduce(function (a, u) {
      return a + (u.n || 0);
    }, 0) : 0;
    if (!groups.length && !merged) return;
    var chgHint = "수정·취소 문자일 수 있음 — 기존 전표를 고쳐야 할 수도";
    var hintOf = function hintOf(m) {
      var h = [];
      if (m.pc) {
        var d = cur.find(function (x) {
          return !x.deleted && String(x.partnerCode || "") === m.pc && x.date === m.date;
        });
        if (d) h.push("같은 날 " + (m.partner || "같은 거래처") + " 전표 " + d.id + " 있음 — 중복인지 확인");
      }
      if (m.chg) h.push(chgHint);
      return h.join("\n");
    };
    if (merged) setSalesList(function (prev) {
      return prev.map(function (x) {
        var u = upd[x.id];
        if (!u) return x;
        var real = (x.lines || []).filter(function (l) {
          return (l.name || "").trim() || l.code;
        });
        var lines = [].concat(_toConsumableArray(real), _toConsumableArray(u.lines));
        var hint = u.chg && !String(x.hint || "").includes(chgHint) ? [x.hint, chgHint].filter(Boolean).join("\n") : x.hint;
        return stampSaved(_objectSpread(_objectSpread({}, x), {}, {
          lines: lines.length ? lines : x.lines,
          srcText: String(x.srcText || "") + "\n" + u.texts.join("\n"),
          srcAt: u.t,
          partner: x.partner || u.partner,
          partnerCode: x.partnerCode || u.pc,
          hint: hint || undefined
        }));
      });
    });
    var recs = groups.map(function (m) {
      return stampSaved(_objectSpread(_objectSpread({}, mk("", m.date, m.partner, "", "주문", m.lines.length ? m.lines : [{
        code: "",
        name: "",
        spec: "",
        qty: "",
        price: "",
        tax: "과세"
      }], m.pc)), {}, {
        chk: "need",
        src: m.src,
        srcText: m.hdr + m.texts.join("\n"),
        srcKey: m.key || undefined,
        srcAt: m.t,
        inboxId: m.inboxId,
        hint: hintOf(m) || undefined
      }));
    });
    if (recs.length) nmVnoFill("매출", recs, cur).then(function (rs) {
      return setSalesList(function (prev) {
        return [].concat(_toConsumableArray(rs.reverse()), _toConsumableArray(prev));
      });
    });
    showToast([groups.length ? "받은 주문 " + groups.length + "건을 확인필요로 가져왔습니다" : "", merged ? "같은 사람 문자 " + merged + "건을 앞 전표에 합쳤습니다" : ""].filter(Boolean).join(" · "));
  };
  useEffect(function () {
    var A = window.nmAuth;
    if (!A || !A.on || !A.sb) return;
    var ses = null;
    try {
      ses = JSON.parse(localStorage.getItem("nonamed.session.v1"));
    } catch (e) {}
    var cid = ses && ses.companyId;
    if (!cid || cid === "tpl") return;
    var dead = false,
      busy = false;
    var pull = function () {
      var _pull = _asyncToGenerator(_regenerator().m(function _callee7() {
        var r, _t2;
        return _regenerator().w(function (_context7) {
          while (1) switch (_context7.p = _context7.n) {
            case 0:
              if (!(busy || dead)) {
                _context7.n = 1;
                break;
              }
              return _context7.a(2);
            case 1:
              busy = true;
              _context7.p = 2;
              _context7.n = 3;
              return A.sb.rpc("nm_inbox_take", {
                p_cid: cid,
                p_kind: "sales"
              });
            case 3:
              r = _context7.v;
              if (!dead && !r.error && r.data && r.data.length) addInbox(r.data);
              _context7.n = 5;
              break;
            case 4:
              _context7.p = 4;
              _t2 = _context7.v;
            case 5:
              busy = false;
            case 6:
              return _context7.a(2);
          }
        }, _callee7, null, [[2, 4]]);
      }));
      function pull() {
        return _pull.apply(this, arguments);
      }
      return pull;
    }();
    var fromNoti = /[?&]inbox=1/.test(location.search);
    var fromWho = new URLSearchParams(location.search).get("from") || "";
    if (fromNoti) {
      try {
        history.replaceState(null, "", location.pathname);
      } catch (e) {}
    }
    pull().then(function () {
      if (!fromNoti || dead) return;
      setTimeout(function () {
        var all = (salesRef.current || []).filter(function (x) {
          return x.chk && /문자|카톡|sms|kakao/i.test(String(x.src || ""));
        });
        var mine = fromWho ? all.filter(function (x) {
          return String(x.srcKey || "").split("|").slice(1).join("|") === fromWho;
        }) : [];
        var cand = (mine.length ? mine : all).sort(function (a, b) {
          var n = function n(x) {
            return Number((/(\d+)$/.exec(String(x.id || "")) || [0, 0])[1]);
          };
          return String(b.date).localeCompare(String(a.date)) || n(b) - n(a);
        });
        setStatusFilter("확인필요");
        if (cand[0]) openSaleEdit(cand[0]);
      }, 400);
    });
    var t = setInterval(pull, 60000);
    var onVis = function onVis() {
      if (document.visibilityState === "visible") pull();
    };
    document.addEventListener("visibilitychange", onVis);
    return function () {
      dead = true;
      clearInterval(t);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  var chgStatus = function chgStatus(id, status) {
    var s0 = salesList.find(function (s) {
      return s.id === id;
    });
    if (s0 && s0.chk) {
      var hf = [];
      try {
        hf = JSON.parse(localStorage.getItem("nonamed.sales.hdrFields.v1")) || [];
      } catch (e) {}
      if (status === "완료" && nmVoucherMissing(s0, hf).length) {
        showToast("빠진 값이 있어 전표를 엽니다");
        openSaleEdit(s0);
        return;
      }
      setSalesList(function (prev) {
        return prev.map(function (s) {
          if (s.id !== id) return s;
          var n = _objectSpread(_objectSpread({}, s), {}, {
            status: status
          });
          if (status === "완료") delete n.chk;
          return n;
        });
      });
      return;
    }
    setSalesList(function (prev) {
      return prev.map(function (s) {
        return s.id === id ? _objectSpread(_objectSpread({}, s), {}, {
          status: status
        }) : s;
      });
    });
  };
  var shrinkImg = function shrinkImg(dataUrl) {
    return new Promise(function (res) {
      try {
        var im = new Image();
        im.onload = function () {
          var k = Math.min(1, 900 / Math.max(im.width, im.height));
          var c = document.createElement("canvas");
          c.width = Math.round(im.width * k);
          c.height = Math.round(im.height * k);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          res(c.toDataURL("image/jpeg", 0.6));
        };
        im.onerror = function () {
          return res("");
        };
        im.src = dataUrl;
      } catch (e) {
        res("");
      }
    });
  };
  var openSaleEdit = function openSaleEdit(sale) {
    setEntryInitial(_objectSpread(_objectSpread({
      editId: sale.id,
      date: sale.date,
      partner: sale.partner,
      partnerCode: nmPK(sale)[0] === "~" ? "" : nmPK(sale),
      mgr: sale.mgr === "—" ? "" : sale.mgr,
      status: sale.status,
      hdr: _objectSpread({}, sale.hdr || {}),
      lines: sale.lines.map(function (l) {
        return {
          code: l.code || "",
          name: l.name,
          spec: l.spec,
          qty: l.qty === "" || l.qty == null ? "" : String(l.qty),
          price: l.price,
          tax: l.tax,
          memo: l.memo || "",
          raw: l.raw
        };
      })
    }, sale.chk ? {
      chk: sale.chk
    } : {}), sale.src ? {
      src: sale.src,
      srcText: sale.srcText,
      srcImg: sale.srcImg,
      hint: sale.chk ? sale.hint : undefined
    } : {}));
    setEntryOpen(true);
  };
  return React.createElement("div", {
    className: "layout",
    "data-density": t.density
  }, React.createElement(Sidebar, {
    active: "sales"
  }), React.createElement("div", {
    className: "main"
  }, React.createElement(TopBar, null), React.createElement("div", {
    className: "content ".concat(listCfg ? "is-cfg-mode" : "")
  }, React.createElement("header", {
    className: "page-head"
  }, React.createElement("div", {
    className: "page-head-l"
  }, React.createElement("div", {
    className: "view-row"
  }, React.createElement("div", {
    className: "view-tabs"
  }, VIEW_TABS.map(function (v) {
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "view-tab ".concat(view === v ? "is-on" : "", " ").concat(listCfg ? "is-disabled" : ""),
      disabled: listCfg,
      onClick: function onClick() {
        if (!listCfg) setView(v);
      }
    }, v === "기간요약" ? "패널" : v);
  })), React.createElement("div", {
    className: "hist-strip"
  }, React.createElement("span", {
    className: "hist-label"
  }, "\uCD5C\uADFC \uC804\uD45C"), React.createElement("div", {
    className: "hist-items"
  }, salesList.slice(0, 6).map(function (s) {
    return React.createElement("button", {
      key: s.id,
      type: "button",
      className: "hist-chip ".concat(s.deleted ? "is-del" : ""),
      onClick: function onClick() {
        return s.deleted ? setRestoreSale(s) : openSaleEdit(s);
      },
      title: s.deleted ? "삭제된 전표 — 클릭하면 삭제 취소 버튼이 뜨앑니다" : "".concat(s.partner, " \xB7 ").concat(_fmt(s.total), "\uC6D0")
    }, React.createElement("span", {
      className: "hc-date"
    }, s.date.slice(5)), React.createElement("span", {
      className: "hc-partner"
    }, s.partner), React.createElement("span", {
      className: "hc-amt"
    }, _fmt(s.total)), s.deleted ? React.createElement("span", {
      className: "hc-del"
    }, "\uC0AD\uC81C\uB428") : null);
  }))), restoreSale ? React.createElement("div", {
    className: "undo-bar"
  }, React.createElement("span", {
    className: "undo-txt"
  }, "\uC0AD\uC81C\uB41C \uC804\uD45C ", React.createElement("b", null, restoreSale.id), " \xB7 ", restoreSale.partner, " \xB7 ", _fmt(restoreSale.total), "\uC6D0"), React.createElement("button", {
    type: "button",
    className: "btn-sm btn-primary",
    onClick: undoDelete
  }, "\uC0AD\uC81C \uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-sm btn-ghost",
    onClick: function onClick() {
      return setRestoreSale(null);
    }
  }, "\uB2EB\uAE30")) : null), React.createElement("button", {
    type: "button",
    className: "btn-primary title-add",
    onClick: function onClick() {
      setEntryInitial(null);
      setEntryOpen(true);
    }
  }, I.plus, " \uC2E0\uADDC ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F2"))), React.createElement("div", {
    className: "page-actions"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      return setMapOpen(true);
    }
  }, I.items, " \uD488\uBAA9 \uB9E4\uD551"), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: exportExcel
  }, I.download, " excel"), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      return setImportOpen(true);
    }
  }, React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    width: "16",
    height: "16"
  }, React.createElement("path", {
    d: "M12 16V4m0 0l-4 4m4-4l4 4M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), " \uC5D1\uC140 \uC77C\uAD04 \uB4F1\uB85D"), true ? React.createElement("div", {
    className: "nm-cfgm-wrap"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost ".concat(listCfg ? "is-on-cfg" : ""),
    onClick: function onClick() {
      if (listCfg) finishListCfg();else setCfgMenu(function (o) {
        return !o;
      });
    }
  }, React.createElement(CfgLabel, {
    on: listCfg
  })), cfgMenu && !listCfg ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "vpm-scrim",
    onClick: function onClick() {
      return setCfgMenu(false);
    }
  }), React.createElement("div", {
    className: "vpm-menu nm-cfgm"
  }, React.createElement("button", {
    type: "button",
    className: "nm-cfgm-row" + (!activeListView ? " is-on" : ""),
    onClick: function onClick() {
      resetListCols();
      setActiveListView(null);
      setCfgMenu(false);
    }
  }, React.createElement("span", {
    className: "nm-cfgm-ck"
  }, !activeListView ? "✓" : ""), "\uAE30\uBCF8 \uD654\uBA74"), React.createElement("button", {
    type: "button",
    className: "nm-cfgm-row nm-cfgm-new",
    onClick: function onClick() {
      setCfgMenu(false);
      listCfgNew.current = true;
      enterListCfg();
    }
  }, React.createElement("span", {
    className: "nm-cfgm-ck"
  }, "\uFF0B"), "\uC2E0\uADDC"), listViews.map(function (v) {
    return React.createElement("button", {
      key: v.code,
      type: "button",
      className: "nm-cfgm-row" + (v.code === activeListView ? " is-on" : ""),
      onClick: function onClick() {
        applyListView(v.code);
        setCfgMenu(false);
      }
    }, React.createElement("span", {
      className: "nm-cfgm-ck"
    }, v.code === activeListView ? "✓" : ""), v.name);
  }), React.createElement("div", {
    className: "nm-cfgm-div"
  }), React.createElement("button", {
    type: "button",
    className: "nm-cfgm-row",
    onClick: function onClick() {
      setCfgMenu(false);
      listCfgNew.current = false;
      enterListCfg();
    }
  }, React.createElement("span", {
    className: "nm-cfgm-ck"
  }), "\uD654\uBA74 \uC124\uC815"))) : null) : null)), showFilters ? React.createElement("div", {
    className: "period-bar"
  }, React.createElement("div", {
    className: "pd-wrap"
  }, React.createElement("button", {
    type: "button",
    className: "pd-btn" + (pdOpen ? " is-on" : ""),
    onClick: function onClick() {
      if (!pdOpen) {
        setPdDraft(period);
        setRange(appliedRange);
      }
      setPdOpen(function (o) {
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
    var pr = period === "기본" ? [appliedRange.from, appliedRange.to] : periodRange(period) || ["", ""];
    var f2 = function f2(v) {
      return v ? v.slice(5).replace("-", "/") : "…";
    };
    return pr[0] || pr[1] ? f2(pr[0]) + " ~ " + f2(pr[1]) : "전체 기간";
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
    className: "seg seg-sm period-seg"
  }, PERIOD_OPTIONS.map(function (p) {
    return React.createElement("button", {
      key: p,
      type: "button",
      className: "seg-item ".concat(pdDraft === p ? "is-on" : ""),
      onClick: function onClick() {
        return setPdDraft(p);
      }
    }, p);
  })), pdDraft === "기본" ? function () {
    var drDirty = pdDraft !== period || range.from !== appliedRange.from || range.to !== appliedRange.to;
    var drOk = function drOk(v) {
      return !v || /^\d{4}-\d{2}-\d{2}$/.test(v);
    };
    var drBad = !drOk(range.from) || !drOk(range.to) || range.from && range.to && range.to < range.from;
    var drFix = function drFix(v) {
      var m = /^(\d{5,})(-\d{2}-\d{2})$/.exec(v);
      return m ? m[1].slice(0, 4) + m[2] : v;
    };
    return React.createElement("div", {
      className: "daterange"
    }, React.createElement(NmDate, {
      className: "dr-input" + (drDirty ? " is-dirty" : "") + (drBad ? " is-bad" : ""),
      value: range.from,
      max: range.to || "9999-12-31",
      onChange: function onChange(e) {
        return setRange(function (r) {
          return _objectSpread(_objectSpread({}, r), {}, {
            from: drFix(e.target.value)
          });
        });
      }
    }), React.createElement("span", {
      className: "dr-sep"
    }, "~"), React.createElement(NmDate, {
      className: "dr-input" + (drDirty ? " is-dirty" : "") + (drBad ? " is-bad" : ""),
      value: range.to,
      min: range.from || undefined,
      max: "9999-12-31",
      onChange: function onChange(e) {
        return setRange(function (r) {
          return _objectSpread(_objectSpread({}, r), {}, {
            to: drFix(e.target.value)
          });
        });
      }
    }), range.from || range.to ? React.createElement("button", {
      type: "button",
      className: "dr-clear",
      onClick: function onClick() {
        return setRange({
          from: "",
          to: ""
        });
      },
      title: "\uAE30\uAC04 \uC9C0\uC815 \uD574\uC81C"
    }, I.close) : null, React.createElement("button", {
      type: "button",
      className: "dr-apply" + (drDirty ? " is-dirty" : "") + (drBad ? " is-disabled" : ""),
      onClick: function onClick() {
        if (drBad) {
          showToast("끝 일자가 시작 일자보다 빠르거나 형식(YYYY-MM-DD)이 맞지 않습니다", "info");
          return;
        }
        setAppliedRange(range);
        setPeriod("기본");
        setPdOpen(false);
      }
    }, I.search, " \uAC80\uC0C9"), React.createElement("button", {
      type: "button",
      className: "dr-savedef",
      title: "\uAE30\uBCF8 \uAC80\uC0C9 \uAE30\uAC04 \uC124\uC815",
      onClick: function onClick() {
        return setDefCfgOpen(true);
      }
    }, "\uAE30\uBCF8\uAC12 \uC124\uC815"));
  }() : function () {
    var pr = periodRange(pdDraft);
    return pr ? React.createElement("div", {
      className: "daterange dr-readonly"
    }, React.createElement("span", {
      className: "dr-val"
    }, pr[0]), React.createElement("span", {
      className: "dr-sep"
    }, "~"), React.createElement("span", {
      className: "dr-val"
    }, pr[1]), React.createElement("button", {
      type: "button",
      className: "dr-apply" + (pdDraft !== period ? " is-dirty" : ""),
      onClick: function onClick() {
        setPeriod(pdDraft);
        setPdOpen(false);
      }
    }, I.search, " \uAC80\uC0C9")) : null;
  }())) : null), React.createElement("div", {
    className: "list-search pb-search"
  }, React.createElement("span", {
    className: "ls-icon"
  }, I.search), React.createElement("input", {
    type: "text",
    value: qIn.value,
    onChange: qIn.onChange,
    onKeyDown: qIn.onKeyDown,
    onPaste: onSearchPaste,
    onDragOver: function onDragOver(e) {
      var _e$dataTransfer;
      if ((_e$dataTransfer = e.dataTransfer) !== null && _e$dataTransfer !== void 0 && (_e$dataTransfer = _e$dataTransfer.types) !== null && _e$dataTransfer !== void 0 && _e$dataTransfer.includes("Files")) e.preventDefault();
    },
    onDrop: function onDrop(e) {
      var _e$dataTransfer2;
      var f = (_e$dataTransfer2 = e.dataTransfer) === null || _e$dataTransfer2 === void 0 || (_e$dataTransfer2 = _e$dataTransfer2.files) === null || _e$dataTransfer2 === void 0 ? void 0 : _e$dataTransfer2[0];
      if (f && f.type.startsWith("image/")) {
        e.preventDefault();
        ocrImage(f);
      }
    },
    placeholder: ocrBusy ? "이미지 인식 중…" : "전표번호, 거래처, 품목, 담당자 검색"
  })), React.createElement("div", {
    className: "seg seg-sm period-status"
  }, ["전체"].concat(STATUS_OPTIONS, ["확인필요"]).map(function (k) {
    return segEdit === k && listCfg ? React.createElement("input", {
      key: k,
      className: "seg-item seg-edit",
      autoFocus: true,
      defaultValue: stLabel(k),
      size: 6,
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          saveStLabel(k, e.target.value);
        } else if (e.key === "Escape") {
          e.stopPropagation();
          setSegEdit(null);
        }
      },
      onBlur: function onBlur(e) {
        return saveStLabel(k, e.target.value);
      }
    }) : React.createElement("button", {
      key: k,
      type: "button",
      className: "seg-item ".concat(statusFilter === k ? "is-on" : "", " ").concat(listCfg ? "seg-renamable" : ""),
      title: listCfg ? "클릭하여 이름 변경" : undefined,
      onClick: function onClick() {
        if (listCfg) setSegEdit(k);else setStatusFilter(k);
      }
    }, stLabel(k));
  })), React.createElement("button", {
    type: "button",
    className: "period-search",
    onClick: function onClick() {
      return setSearchOpen(true);
    }
  }, I.search, " \uC870\uAC74 \uAC80\uC0C9"), React.createElement("div", {
    className: "period-break"
  }), React.createElement(SearchCondChips, {
    items: [{
      key: "partner",
      label: "거래처",
      value: cond.partner
    }, {
      key: "mgr",
      label: "담당자",
      value: cond.mgr
    }, {
      key: "item",
      label: "품목",
      value: cond.item
    }],
    onClear: function onClear() {
      var z = {
        partner: "",
        item: "",
        mgr: ""
      };
      setCond(z);
      setDcond(z);
      setRange({
        from: "",
        to: ""
      });
      setDrange({
        from: "",
        to: ""
      });
      setAppliedRange({
        from: "",
        to: ""
      });
      setStatusFilter("전체");
      setDstatus("전체");
    }
  })) : null, showFilters && (checked.size > 0 || view === "상세" && detailSel > 0) ? React.createElement("div", {
    className: "toolbar"
  }, React.createElement("div", {
    className: "tb-meta"
  }, view === "상세" && detailSel > 0 ? React.createElement("span", {
    className: "tb-selcnt"
  }, "\uB2E8\uAC00 \uBCC0\uACBD \uC911 \xB7 ", detailSel, "\uAC74") : checked.size > 0 ? React.createElement(React.Fragment, null, React.createElement("span", {
    className: "tb-selcnt"
  }, checked.size, "\uAC74 \uC120\uD0DD"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: copyChecked
  }, I.copy, " \uBCF5\uC0AC"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return setSendOpen(true);
    }
  }, I.send, " \uBCF4\uB0B4\uAE30"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm btn-danger",
    onClick: deleteChecked
  }, I.trash, " \uC120\uD0DD \uC0AD\uC81C"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: printChecked
  }, I.print, " \uAC70\uB798\uBA85\uC138\uC11C \uC778\uC1C4 (", checked.size, ")")) : null)) : null, view === "조회" ? React.createElement(PeriodView, {
    rows: filtered,
    allColumns: allListCols,
    visibleColumns: visibleColumns,
    onOpen: openSaleEdit,
    onMoveColumn: colSettings.moveTo,
    cfg: listCfg,
    onHideCol: toggleColAny,
    onShowCol: toggleColAny,
    onResetCols: resetListCols,
    onRename: renameColAny,
    onRemoveCol: removeListCol,
    onOpenAddCol: function onOpenAddCol() {
      return setListAddColOpen(true);
    },
    onOpenEditCol: function onOpenEditCol(col) {
      return setListEditCol(col);
    },
    calcCustom: calcListCustom,
    widths: listWidths,
    setWidths: setListWidths,
    onPrint: function onPrint(s) {
      return setPrintSales([s]);
    },
    onChangeStatus: function onChangeStatus(id, status) {
      var sale = salesList.find(function (s) {
        return s.id === id;
      });
      if (sale && sale.chk) {
        chgStatus(id, status);
        return;
      }
      if (status === "완료" && sale && sale.lines.some(function (l) {
        return !l.code || !String(l.code).trim();
      })) {
        nmAlert("품목코드가 매핑되지 않은 항목이 있어 '완료'로 변경할 수 없습니다.\n모든 품목을 매핑한 뒤 다시 시도해 주세요.");
        return;
      }
      setSalesList(function (prev) {
        return prev.map(function (s) {
          return s.id === id ? _objectSpread(_objectSpread({}, s), {}, {
            status: status
          }) : s;
        });
      });
    },
    checked: checked,
    toggle: toggle,
    toggleAll: toggleAll,
    allChecked: allChecked
  }) : view === "상세" ? React.createElement(DetailView, {
    rows: filtered,
    onOpen: openSaleEdit,
    cfg: listCfg,
    kw: cond.item,
    q: query,
    onSelCount: setDetailSel,
    onEditPrice: function onEditPrice(sid, li, price) {
      return setSalesList(function (prev) {
        return prev.map(function (s) {
          if (s.id !== sid) return s;
          var lines = s.lines.map(function (l, i) {
            return i === li ? _objectSpread(_objectSpread({}, l), {}, {
              price: price,
              vat: undefined
            }) : l;
          });
          var supply = lines.reduce(function (a, l) {
            return a + (l.qty || 0) * (l.price || 0);
          }, 0);
          var vat = lines.reduce(function (a, l) {
            return a + nmLineVat(l);
          }, 0);
          return _objectSpread(_objectSpread({}, s), {}, {
            lines: lines,
            supply: supply,
            vat: vat,
            total: supply + vat
          });
        });
      });
    }
  }) : view === "기간요약" ? React.createElement(SummaryView, {
    rows: filtered,
    period: period,
    range: range,
    cfg: listCfg
  }) : view === "미수금" ? React.createElement(ReceivableView, {
    q: query,
    rows: salesList.filter(function (s) {
      return inPeriod(s.date, period, appliedRange);
    }),
    payments: payments,
    onAddPayment: function onAddPayment(p) {
      return setManualPays(function (prev) {
        return [].concat(_toConsumableArray(prev), [_objectSpread(_objectSpread({}, p), {}, {
          manual: true
        })]);
      });
    },
    onRemovePayment: function onRemovePayment(p) {
      return setManualPays(function (prev) {
        return prev.filter(function (x) {
          return x !== p;
        });
      });
    },
    onOpen: openSaleEdit,
    cfg: listCfg
  }) : null)), React.createElement(SaleDetailModal, {
    open: !!detail,
    sale: detail ? salesList.find(function (s) {
      return s.id === detail.id;
    }) || detail : null,
    onClose: function onClose() {
      return setDetail(null);
    },
    onPrint: function onPrint(s) {
      return setPrintSales([s]);
    },
    onChangeStatus: function onChangeStatus(id, status) {
      return chgStatus(id, status);
    }
  }), React.createElement(PrintPreviewModal, {
    open: !!printSales,
    sales: printSales,
    onClose: function onClose() {
      return setPrintSales(null);
    }
  }), React.createElement(CopyModal, {
    open: copyOpen,
    count: checked.size,
    onRun: runCopy,
    onClose: function onClose() {
      return setCopyOpen(false);
    }
  }), React.createElement(SendModal, {
    open: sendOpen,
    count: checked.size,
    partners: _toConsumableArray(new Set(salesList.filter(function (s) {
      return checked.has(s.id);
    }).map(function (s) {
      return s.partner;
    }))),
    onRun: runSend,
    onClose: function onClose() {
      return setSendOpen(false);
    }
  }), React.createElement(DefaultRangeModal, {
    open: defCfgOpen,
    onSave: function onSave(_ref45) {
      var back = _ref45.back,
        fwd = _ref45.fwd;
      var r = {
        from: monthsAgo(TODAY, back),
        to: monthsAfter(TODAY, fwd),
        back: back,
        fwd: fwd
      };
      try {
        localStorage.setItem("nonamed.sales.defaultRange.v1", JSON.stringify(r));
      } catch (e) {}
      setRange(r);
      setAppliedRange(r);
      setPeriod("기본");
      setDefCfgOpen(false);
    },
    onClose: function onClose() {
      return setDefCfgOpen(false);
    }
  }), entryOpen && narrow ? React.createElement(MobileEntry, {
    ns: "sales",
    kind: "\uB9E4\uCD9C",
    onMap: addMapping,
    partners: PARTNER_MASTER,
    items: ITEM_MASTER,
    mgrs: MGR_MASTER,
    records: salesList,
    customCols: entryCols,
    calcCustom: calcUnifiedCustom,
    NewItem: NewItemModal,
    initial: entryInitial,
    onSave: handleEntrySave,
    onClose: function onClose() {
      setEntryOpen(false);
      setEntryInitial(null);
    }
  }) : null, React.createElement(SalesEntryModal, {
    open: entryOpen && !narrow,
    initial: entryInitial,
    onSave: handleEntrySave,
    onDelete: function onDelete(id) {
      setSalesList(function (prev) {
        return prev.map(function (s) {
          return s.id === id ? _objectSpread(_objectSpread({}, s), {}, {
            deleted: true
          }) : s;
        });
      });
      setEntryOpen(false);
      showToast("".concat(id, " \uC804\uD45C\uB97C \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4 \xB7 \uCD5C\uADFC \uC804\uD45C\uC5D0\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4"));
    },
    onMap: addMapping,
    resolvePartnerItems: resolvePartnerItems,
    records: salesList,
    customCols: entryCols,
    onAddCol: addEntryCol,
    onRemoveCol: removeEntryCol,
    onReorderCol: reorderEntryCol,
    onRenameCol: renameEntryCol,
    onUpdateCol: updateEntryCol,
    onRevertEntryCols: function onRevertEntryCols(cols) {
      return setEntryCols(cols);
    },
    onClose: function onClose() {
      setEntryOpen(false);
      setEntryInitial(null);
    }
  }), importOpen && window.ImportWizard ? React.createElement(window.ImportWizard, {
    open: true,
    adapter: importAdapter,
    list: salesList,
    setList: setSalesList,
    onClose: function onClose() {
      return setImportOpen(false);
    }
  }) : null, React.createElement(MappingModal, {
    open: mapOpen,
    mappings: mappings,
    senderKey: SENDER_MAP_KEY,
    onRemove: function onRemove(key) {
      return setMappings(function (prev) {
        return prev.filter(function (m) {
          return m.key !== key;
        });
      });
    },
    onClose: function onClose() {
      return setMapOpen(false);
    }
  }), listAddColOpen ? React.createElement(AddColModal, {
    nextCode: "열추가 " + String.fromCharCode(65 + listCols.length),
    existing: listCols,
    onAdd: function onAdd(c) {
      addListCol(c);
      setListAddColOpen(false);
    },
    onClose: function onClose() {
      return setListAddColOpen(false);
    }
  }) : null, listEditCol ? React.createElement(AddColModal, {
    initial: listEditCol,
    existing: listCols,
    onAdd: function onAdd(c) {
      if (listEditCol._base) renameColAny(listEditCol.key, c.label);else updateListCol(listEditCol.key, c);
      setListEditCol(null);
    },
    onClose: function onClose() {
      return setListEditCol(null);
    }
  }) : null, React.createElement(SaveViewModal, {
    open: listSaveOpen,
    code: nextViewCode(listViews),
    onSave: confirmSaveNewList,
    onClose: function onClose() {
      return setListSaveOpen(false);
    }
  }), React.createElement(SaveViewModal, {
    open: !!listRenameCode,
    title: "\uD654\uBA74 \uC774\uB984 \uBCC0\uACBD",
    saveLabel: "\uBCC0\uACBD",
    initialName: (listViews.find(function (v) {
      return v.code === listRenameCode;
    }) || {}).name || "",
    onSave: confirmRenameList,
    onClose: function onClose() {
      return setListRenameCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!listOverwriteCode,
    title: "\uD654\uBA74 \uB36E\uC5B4\uC4F0\uAE30",
    message: function () {
      var v = listViews.find(function (x) {
        return x.code === listOverwriteCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC9C0\uAE08 \uD654\uBA74 \uAD6C\uC131\uC73C\uB85C \uB36E\uC5B4\uC4F0\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    confirmLabel: "\uB36E\uC5B4\uC4F0\uAE30",
    onConfirm: confirmOverwriteList,
    onClose: function onClose() {
      return setListOverwriteCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!listDeleteCode,
    title: "\uD654\uBA74 \uC0AD\uC81C",
    danger: true,
    confirmLabel: "\uC0AD\uC81C",
    message: function () {
      var v = listViews.find(function (x) {
        return x.code === listDeleteCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uC774 \uC791\uC5C5\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4") : "";
    }(),
    onConfirm: confirmDeleteList,
    onClose: function onClose() {
      return setListDeleteCode(null);
    }
  }), listDonePrompt ? function () {
    var av = listViews.find(function (v) {
      return v.code === activeListView;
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
      className: "modal modal-confirm"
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
        setListCfg(false);
        if (av) overwriteListView(av.code);
      }
    }, "\uD604\uC7AC \uC591\uC2DD\uC5D0 \uC801\uC6A9"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      onClick: applyListCfg
    }, "\uC2E0\uADDC \uC800\uC7A5")))));
  }() : null, React.createElement(SearchCondModal, {
    open: searchOpen,
    prefix: "maeip",
    sub: "\uC77C\uC790\xB7\uAC70\uB798\uCC98\xB7\uD488\uBAA9\xB7\uB2F4\uB2F9\uC790\uB85C \uAC80\uC0C9\uD569\uB2C8\uB2E4.",
    fields: [{
      key: "from",
      label: "시작일",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uC2DC\uC791\uC77C"), React.createElement(NmDate, {
        className: "fld-input is-mono",
        value: drange.from,
        onChange: function onChange(e) {
          return setDrange(function (r) {
            return _objectSpread(_objectSpread({}, r), {}, {
              from: e.target.value
            });
          });
        }
      }))
    }, {
      key: "to",
      label: "종료일",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uC885\uB8CC\uC77C"), React.createElement(NmDate, {
        className: "fld-input is-mono",
        value: drange.to,
        onChange: function onChange(e) {
          return setDrange(function (r) {
            return _objectSpread(_objectSpread({}, r), {}, {
              to: e.target.value
            });
          });
        }
      }))
    }, {
      key: "partner",
      label: "거래처",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uAC70\uB798\uCC98"), React.createElement("input", {
        type: "text",
        className: "fld-input",
        value: dcond.partner,
        onChange: function onChange(e) {
          return setDcond(function (c) {
            return _objectSpread(_objectSpread({}, c), {}, {
              partner: e.target.value
            });
          });
        },
        placeholder: "\uAC70\uB798\uCC98\uBA85"
      }))
    }, {
      key: "mgr",
      label: "담당자",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uB2F4\uB2F9\uC790"), React.createElement("input", {
        type: "text",
        className: "fld-input",
        value: dcond.mgr,
        onChange: function onChange(e) {
          return setDcond(function (c) {
            return _objectSpread(_objectSpread({}, c), {}, {
              mgr: e.target.value
            });
          });
        },
        placeholder: "\uB2F4\uB2F9\uC790\uBA85"
      }))
    }, {
      key: "item",
      label: "품목",
      node: React.createElement("label", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uD488\uBAA9"), React.createElement("input", {
        type: "text",
        className: "fld-input",
        value: dcond.item,
        onChange: function onChange(e) {
          return setDcond(function (c) {
            return _objectSpread(_objectSpread({}, c), {}, {
              item: e.target.value
            });
          });
        },
        placeholder: "\uD488\uBAA9\uBA85"
      }))
    }, {
      key: "status",
      label: "상태",
      node: React.createElement("div", {
        className: "fld"
      }, React.createElement("span", {
        className: "fld-label"
      }, "\uC0C1\uD0DC"), React.createElement("div", {
        className: "seg seg-sm"
      }, ["전체", "주문", "완료"].map(function (k) {
        return React.createElement("button", {
          key: k,
          type: "button",
          className: "seg-item ".concat(dstatus === k ? "is-on" : ""),
          onClick: function onClick() {
            return setDstatus(k);
          }
        }, stLabel(k));
      })))
    }],
    onReset: function onReset() {
      var z = {
        partner: "",
        item: "",
        mgr: ""
      };
      setDcond(z);
      setCond(z);
      setDrange({
        from: "",
        to: ""
      });
      setRange({
        from: "",
        to: ""
      });
      setAppliedRange({
        from: "",
        to: ""
      });
      setDstatus("전체");
      setStatusFilter("전체");
      setQuery("");
    },
    onSearch: function onSearch() {
      setCond(dcond);
      setStatusFilter(dstatus);
      setRange(drange);
      setAppliedRange(drange);
      if (drange.from || drange.to) setPeriod("기본");
      setSearchOpen(false);
    },
    onClose: function onClose() {
      return setSearchOpen(false);
    }
  }), React.createElement(TweaksPanel, {
    title: "Tweaks"
  }, React.createElement(TweakSection, {
    label: "\uD14C\uC774\uBE14"
  }), React.createElement(TweakRadio, {
    label: "\uD589 \uAC04\uACA9",
    value: t.density,
    options: ["촘촘", "여유"],
    onChange: function onChange(v) {
      return setTweak("density", v);
    }
  })));
}
var css = "\n.layout{ display: grid; grid-template-columns: 88px 1fr; min-height: 100vh; background: var(--bg); }\n.layout[data-density=\"\uCD18\uCD18\"]{ --row-pad: 8px 14px; }\n.layout[data-density=\"\uC5EC\uC720\"]{ --row-pad: 11px 16px; }\n\n/* Sidebar */\n.sidebar{\n  position: sticky; top: 0; align-self: start; height: 100vh;\n  background: var(--card); border-right: 1px solid var(--line);\n  display: flex; flex-direction: column; align-items: center;\n  padding: 22px 0 24px; gap: 14px;\n}\n.sb-logo{ width:44px; height:44px; display:grid; place-items:center; text-decoration:none; }\n.sb-nav{ flex:1; margin-top:22px; display:flex; flex-direction:column; gap:6px; width:100%; padding:0 14px; }\n.sb-item{\n  appearance:none; cursor:pointer; background:transparent; border:0;\n  display:flex; flex-direction:column; align-items:center; gap:4px;\n  width:100%; padding:11px 6px; border-radius:14px;\n  color: var(--ink-3); transition: background .15s, color .15s; position:relative;\n}\n.sb-item:hover{ background: var(--card-2); color: var(--ink); }\n.sb-item.is-active{ background: var(--ink); color: var(--card); }\n.sb-item.is-active::before{\n  content:\"\"; position:absolute; left:-14px; top:50%; transform:translateY(-50%);\n  width:4px; height:22px; border-radius:0 4px 4px 0; background: var(--accent);\n}\n.sb-icon{ width:24px; height:24px; display:grid; place-items:center; }\n.sb-icon svg{ width:22px; height:22px; }\n.sb-label{ font-size:11px; font-weight:500; }\n\n/* Top bar */\n.main{ display:flex; flex-direction:column; min-width:0; }\n.topbar{\n  position:sticky; top:0; z-index:5;\n  background: rgba(248,248,248,.85);\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--line-soft);\n  padding: 18px clamp(20px, 3vw, 40px);\n  display:flex; align-items:center; gap:18px;\n}\n.bread{ display:flex; align-items:center; gap:8px; font-size:13.5px; color: var(--ink-3); }\n.bd-item{ text-decoration:none; color: var(--ink-2); }\n.bd-item:hover{ color: var(--ink); }\n.bd-item.is-current{ color: var(--ink); font-weight:600; }\n.bd-sep{ color: var(--ink-3); }\n.topbar-right{ margin-left:auto; }\n.user-pill{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:10px;\n  background: var(--card); border:1px solid var(--line);\n  border-radius:999px; padding: 5px 14px 5px 5px; height:44px;\n}\n.user-av{ width:34px; height:34px; border-radius:50%; background: var(--ink); color:#fff;\n         display:grid; place-items:center; font-weight:700; font-size:13px; }\n.user-name{ font-size:14px; font-weight:500; }\n.user-chev{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.user-chev svg{ width:16px; height:16px; }\n\n/* Content */\n.content{\n  padding: 24px clamp(20px, 3vw, 40px) 60px;\n  max-width: 1640px; width:100%;\n  display:flex; flex-direction:column; gap:16px;\n}\n.main{ transition: background .25s; }\n.is-cfg-mode .seg-item.seg-renamable{ outline: 1.5px dashed color-mix(in oklab, var(--accent) 55%, transparent); outline-offset: -2px; cursor: text; }\ninput.seg-item.seg-edit{ border: 1.5px solid var(--accent); background: var(--card); font: inherit; width: 72px; }\n.main:has(> .content.is-cfg-mode){  background: color-mix(in oklab, var(--accent) 9%, var(--bg));\n  box-shadow: inset 0 0 0 3px color-mix(in oklab, var(--accent) 32%, transparent);\n}\n.page-head{ display:flex; align-items:flex-end; justify-content:space-between; gap:18px; flex-wrap:wrap; }\n.page-head-l{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }\n.title-add{ height: 38px; }\n.page-sub-full{ flex-basis: 100%; }\n.active-view{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px 0 12px; border-radius:999px; background:var(--accent-soft); color:var(--accent-ink); border:1px solid color-mix(in oklab, var(--accent) 30%, transparent); cursor:pointer; appearance:none; }\n.active-view:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--accent-soft)); }\n.active-view.is-none{ background:var(--card); color:var(--ink-3); border-style:dashed; }\n.active-view-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; }\n.active-view-name{ font:600 13px Inter,\"Noto Sans KR\",sans-serif; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.active-view-caret{ display:grid; place-items:center; color:currentColor; opacity:.7; }\n.active-view-caret svg{ width:14px; height:14px; }\n.active-view-wrap{ position:relative; display:inline-block; }\n.active-view-menu{ left:0; right:auto; }\n.active-view-menu .vpm-pick{ width:100%; }\n.active-view-clear{ width:100%; margin-top:4px; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:7px; border-radius:8px; }\n.active-view-clear:hover{ background:var(--card-2); color:var(--ink); }\n.page-title{ font-family:\"Noto Sans KR\",Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:30px; letter-spacing:-.02em; margin:0; }\n.page-sub{ font-size:13.5px; color: var(--ink-3); margin-top:4px; }\n.page-sub b{ color: var(--ink); font-weight:600; }\n.page-actions{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }\n.nm-cfgm-wrap{ position:relative; display:inline-block; }\n.nm-cfgm{ right:0; left:auto; min-width:180px; padding:4px; }\n.nm-cfgm-row{ appearance:none; display:flex; align-items:center; gap:6px; width:100%; border:0; background:transparent; border-radius:7px; padding:7px 10px 7px 6px; font:500 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); cursor:pointer; text-align:left; }\n.nm-cfgm-row:hover{ background:var(--card-2); color:var(--ink); }\n.nm-cfgm-row.is-on{ background:var(--accent-soft); color:var(--accent-ink); font-weight:600; }\n.nm-cfgm-ck{ width:16px; flex:none; text-align:center; font-size:12px; }\n.nm-cfgm-new{ color:var(--ink-3); }\n.nm-cfgm-div{ height:1px; background:var(--line); margin:4px 2px; }\n@media (max-width:760px){ .nm-cfgm{ max-width:calc(100vw - 32px); } }\n\n/* Buttons */\n.btn-primary{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:8px;\n  background: var(--ink); color: var(--card);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 16px; height: 40px; border-radius: 10px;\n  transition: background .15s, transform .12s;\n}\n.btn-primary:hover{ background: #2A2A2A; transform: translateY(-1px); }\n.btn-primary svg{ width:16px; height:16px; }\n.btn-ghost{\n  appearance:none; cursor:pointer;\n  background: var(--card); color: var(--ink-2);\n  border: 1px solid var(--line);\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 14px; height: 40px; border-radius: 10px;\n  display:inline-flex; align-items:center; gap:7px;\n  transition: background .15s, color .15s, border-color .15s;\n}\n.btn-ghost:hover{ background: var(--card-2); color: var(--ink); border-color: rgba(17,17,17,.22); }\n.btn-ghost svg{ width:16px; height:16px; }\n.btn-sm{ height: 32px; padding: 0 10px; font-size: 12.5px; }\n.detail-actionbar{ display:flex; align-items:center; gap:10px; padding:9px 12px; margin-bottom:8px; background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border:1px solid color-mix(in oklab, var(--accent) 25%, transparent); border-radius:10px; }\n.detail-selcnt{ font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); }\n.dab-div{ width:1px; height:20px; background:var(--line); }\n.dab-src{ appearance:none; cursor:pointer; height:32px; padding:0 26px 0 10px; border:1px solid var(--line); border-radius:8px; background:var(--card); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.dab-batch{ width:110px; height:32px; box-sizing:border-box; text-align:right; font:600 13px Inter,\"Noto Sans KR\",sans-serif; border:1px solid var(--line); border-radius:8px; padding:0 8px; outline:none; }\n.dab-batch:focus{ border-color:var(--accent); }\n.btn-link{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  color: var(--ink); text-decoration: underline; text-underline-offset: 3px;\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif; margin-left: 8px;\n}\n\n/* KPI */\n.kpis{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }\n.kpi{\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 16px; padding: 18px 20px;\n  display: flex; flex-direction: column; gap: 6px;\n  position: relative; overflow: hidden;\n}\n.kpi::before{ content:\"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--ink-3); opacity: .4; }\n.kpi.t-up::before{ background: var(--good); opacity: .8; }\n.kpi.t-warn::before{ background: var(--warn); opacity: .8; }\n.kpi.t-flat::before{ background: var(--ink-3); opacity: .5; }\n.kpi-k{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11px; letter-spacing:0; text-transform: uppercase; color: var(--ink-3); }\n.kpi-v{ display: flex; align-items: baseline; gap: 5px; }\n.kpi-n{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 700; font-size: 27px; letter-spacing: -.015em; color: var(--ink); font-variant-numeric: tabular-nums; }\n.kpi-u{ font-size: 13px; color: var(--ink-2); font-weight: 500; }\n.kpi-d{ font-size: 12.5px; color: var(--ink-2); display: inline-flex; align-items: center; gap: 6px; }\n.kpi-dot{ width: 6px; height: 6px; border-radius: 50%; background: var(--ink-3); }\n.kpi.t-up .kpi-dot{ background: var(--good); }\n.kpi.t-warn .kpi-dot{ background: var(--warn); }\n\n/* Primary view tabs */\n.view-row{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }\n.hist-strip{ display:flex; align-items:center; gap:10px; min-width:0; flex:1; }\n.hist-label{ font-size:11px; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; flex:none; }\n.hist-items{ display:flex; gap:6px; overflow-x:auto; padding-bottom:2px; }\n.hist-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); border-radius:10px; padding:5px 11px; display:flex; align-items:center; gap:8px; white-space:nowrap; flex:none; transition:border-color .12s, background .12s; }\n.hist-chip:hover{ border-color:rgba(17,17,17,.3); background:var(--card-2); }\n.hist-chip.is-del{ opacity:.55; border-style:dashed; }\n.hist-chip.is-del .hc-partner{ text-decoration:line-through; }\n.hc-del{ font-size:10px; font-weight:700; color:#B4232A; background:#FBEAEA; border-radius:5px; padding:1px 5px; }\n.undo-bar{ position:fixed; left:50%; bottom:18px; transform:translateX(-50%); z-index:60; display:flex; align-items:center; gap:10px; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:9px 14px; box-shadow:0 8px 28px rgba(20,20,19,.18); }\n.undo-txt{ font-size:12.5px; color:var(--ink); }\n.paylist-tb{ width:100%; border-collapse:collapse; font-size:12.5px; }\n.paylist-tb th{ text-align:left; font-size:11px; color:var(--ink-3); font-weight:600; padding:6px 8px; border-bottom:1px solid var(--line); }\n.paylist-tb td{ padding:7px 8px; border-bottom:1px solid var(--line-soft); color:var(--ink); }\n.paylist-src{ font-size:10.5px; color:var(--ink-3); background:var(--bg-2); border-radius:5px; padding:2px 6px; }\n.paylist-src.is-manual{ color:var(--accent-ink); background:color-mix(in oklab, var(--accent) 14%, transparent); }\n.hc-date{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; color:var(--ink-3); }\n.hc-partner{ font-size:12.5px; font-weight:600; color:var(--ink); }\n.hc-amt{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11.5px; color:var(--accent-ink); }\n.view-tabs{\n  display:inline-flex; gap: 4px;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 12px; padding: 4px;\n  align-self: flex-start;\n}\n.view-tab{\n  appearance:none; cursor:pointer; border:0; background: transparent;\n  font: 600 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink-2);\n  padding: 9px 22px; border-radius: 9px; transition: background .12s, color .12s;\n}\n.view-tab:hover{ color: var(--ink); }\n.view-tab.is-on{ background: var(--ink); color: var(--card); }\n.view-tab.is-disabled{ opacity:.4; cursor:not-allowed; }\n\n/* Period bar */\n.period-search{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:var(--accent); color:#fff; font:600 13px Inter,\"Noto Sans KR\",sans-serif; padding:8px 16px; border-radius:10px; display:inline-flex; align-items:center; gap:6px; }\n.period-search:hover{ background:var(--accent-ink); }\n.period-search svg{ width:15px; height:15px; }\n.period-bar{\n  display:flex; align-items:center; gap:14px; flex-wrap: wrap;\n  background: var(--card); border: 1px solid var(--line);  border-radius: 14px; padding: 10px 14px;\n}\n.period-seg{ flex-wrap: wrap; }\n.period-status{ margin-left:0; }\n.period-bar .pb-search{ flex:1; min-width:200px; height:36px; }\n.period-break{ flex-basis:100%; height:0; margin:-7px 0; }\n.period-bar .sc-chips{ font-size:12px; }\n.period-bar .sc-chips{ min-width:0; }\n.period-bar .period-search{ margin-left:0; }\n.pd-wrap{ position:relative; }\n.pd-btn{ appearance:none; cursor:pointer; display:inline-flex; align-items:center; gap:8px; height:36px; padding:0 12px; border:1px solid var(--line); border-radius:10px; background:var(--card); color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.pd-btn:hover, .pd-btn.is-on{ border-color:var(--ink-3); }\n.pd-name{ font-weight:600; }\n.pd-range{ color:var(--ink-2); font-variant-numeric:tabular-nums; }\n.pd-pop{ position:absolute; top:42px; left:0; z-index:41; background:var(--card); border:1px solid var(--line); border-radius:14px; box-shadow:0 18px 44px -16px rgba(0,0,0,.28); padding:12px; display:flex; flex-direction:column; gap:10px; align-items:flex-start; }\n.pd-pop{ width:max-content; }\n.pd-pop .daterange{ flex-wrap:nowrap; }\n.pd-pop .dr-apply, .pd-pop .dr-savedef{ white-space:nowrap; }\n.pd-search{ appearance:none; cursor:pointer; border:0; background:var(--accent); color:#fff; font:600 13px Inter,\"Noto Sans KR\",sans-serif; height:36px; padding:0 14px; border-radius:10px; display:inline-flex; align-items:center; gap:6px; }\n.pd-search svg{ width:15px; height:15px; }\n\n/* \uAE30\uAC04\uC694\uC57D \u2014 \uCE78\uBC18 */\n.summary{ display:flex; flex-direction:column; gap: 10px; }\n.summary .t-row{ padding: 3.5px 11px; gap: 8px; font-size: 12px; min-height: 0; }\n.summary .table-card{ border-radius: 10px; }\n.summary .t-head{ padding: 4px 11px; }\n.summary .t-row .tc{ line-height: 1.25; }\n.sm-itab{ max-width: 520px; }\n.summary-bar{\n  display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap: wrap;\n  background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 9px 14px;\n  min-height: 56px; box-sizing: border-box;\n}\n.sm-info{ display:flex; align-items:baseline; gap: 14px; flex-wrap: wrap; }\n.sm-period{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 18px; color: var(--ink); }\n.recv{ display:flex; flex-direction:column; gap: 14px; }\n.recv-sales{ display:flex; flex-wrap:wrap; gap:4px; }\n.recv-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background: var(--bg-2); color: var(--ink-2); font: 500 11px Inter,\"Noto Sans KR\",sans-serif; padding: 2px 8px; border-radius: 999px; }\n.recv-chip:hover{ background: var(--accent); color:#fff; border-color: transparent; }\n.sm-meta{ font-size: 13.5px; color: var(--ink-2); }\n.sm-meta b{ color: var(--ink); }\n.sm-sec-h{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 17px; color: var(--ink); margin-top: 8px; display:flex; align-items:baseline; gap: 10px; }\n.sm-sec-meta{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 400; font-size: 12.5px; color: var(--ink-3); }\n.sm-line{ font-size: 13.5px; color: var(--ink-2); padding: 0 2px; }\n.sm-line b{ color: var(--ink); }\n.sum-subtab{ margin-left: 4px; }\n.kanban{\n  display:grid; grid-template-columns: repeat(auto-fill, minmax(205px, 1fr)); gap: 8px;\n}\n.kan-card{\n  background: var(--card); border: 1px solid var(--line); border-radius: 10px;\n  padding: 9px 11px 7px; display:flex; flex-direction:column; gap: 2px;\n}\n.kan-item{ display:grid; grid-template-columns: 1fr 40px; align-items:center; gap: 6px; padding: 3.5px 0; border-bottom: 1px solid var(--line-soft); font-size: 12px; }\n.sm-sec-h{ margin-top: 4px; }\n\n/* A4 \uBC30\uCE58 (\uB4DC\uB798\uADF8) */\n.a4wrap{ display:flex; flex-direction:column; gap: 10px; }\n.a4bar{ display:flex; align-items:center; justify-content:space-between; gap:12px; }\n.a4orient{ display:inline-flex; gap:2px; background: var(--bg-2); border-radius: 9px; padding: 3px; }\n.a4o-btn{ appearance:none; cursor:pointer; border:0; background:transparent; color: var(--ink-2); font: 500 13px Inter,\"Noto Sans KR\",sans-serif; padding: 6px 14px; border-radius: 7px; }\n.a4o-btn.is-on{ background: var(--ink); color: var(--card); }\n.a4hint{ font-size: 13px; color: var(--ink-3); }\n.a4scroll{ overflow:auto; }\n.a4frame{ position: relative; margin: 0 auto; }\n.a4page{ position: absolute; top:0; left:0; transform-origin: top left; background:#fff; box-shadow: 0 10px 30px -12px rgba(17,17,17,.25); border: 1px solid var(--line); }\n.a4card{ position:absolute; background: var(--card); border:1px solid rgba(17,17,17,.35); border-radius:6px; padding: 8px 10px; cursor: grab; user-select: none; box-shadow: 0 2px 6px -2px rgba(17,17,17,.18); }\n.a4card:active{ cursor: grabbing; box-shadow: 0 12px 24px -8px rgba(17,17,17,.3); }\n.a4card-h{ display:flex; justify-content:space-between; align-items:baseline; border-bottom:1.2px solid var(--ink); padding-bottom:4px; margin-bottom:4px; }\n.a4card-p{ font-weight:700; font-size: 13px; color: var(--ink); }\n.a4card-c{ font-size: 11px; color: var(--ink-3); }\n.a4card-item{ display:flex; justify-content:space-between; gap: 8px; font-size: 11.5px; padding: 2px 0; border-bottom: 1px solid var(--line-soft); }\n.a4card-items-sum{ border-color: rgba(17,17,17,.45); }\n.is-on-tab{ background: var(--ink); color: var(--card); border-color: var(--ink); }\n.kan-h{ display:flex; align-items:center; justify-content:flex-start; gap: 8px; }\n.kan-h .kan-cnt{ margin-left:auto; }\n.kan-partner{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 17px; color: var(--ink); }\n.kan-cnt{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11.5px; color: var(--ink-3); }\n.kan-total{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 600; color: var(--accent-ink); font-size: 14px; }\n.kan-sub{ font-size: 11.5px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding-bottom: 8px; border-bottom: 1px dashed var(--line); margin-bottom: 4px; }\n.kan-items{ display:flex; flex-direction:column; }\n.kan-item{ display:grid; grid-template-columns: 1fr 44px; align-items:center; gap: 8px; padding: 5px 0; border-bottom: 1px solid var(--line-soft); font-size: 12.5px; }\n.kan-item:last-child{ border-bottom: 0; }\n.ki-name{ color: var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ki-spec{ color: var(--ink-3); font-size: 11.5px; margin-left: 6px; }\n.ki-qty{ text-align: right; font-family:Inter,\"Noto Sans KR\",sans-serif; color: var(--ink-2); }\n.ki-amt{ text-align: right; font-family:Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); font-variant-numeric: tabular-nums; }\n.daterange{ display:flex; align-items:center; gap:8px; }\n.dr-input{\n  appearance:none; outline:0;\n  background: var(--bg-2); border: 1px solid transparent;\n  border-radius: 9px; padding: 0 12px; height: 38px;\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  transition: border-color .15s, background .15s;\n  min-width: 148px; width: 148px; flex: none;\n}\n.dr-input:focus{ background:#fff; border-color: var(--ink); }\n.dr-sep{ color: var(--ink-3); }\n.dr-readonly{ background:var(--bg-2); border:1px solid var(--line); border-radius:9px; padding:6px 12px; }\n.dr-input.is-bad{ border-color: #C4442A !important; background: #FBEAE5 !important; }\n.dr-apply.is-disabled{ opacity: .45; cursor: not-allowed; }\n.dr-input.is-dirty{ border-color: var(--accent); background: var(--accent-soft); }\n.dr-apply.is-dirty{ background: var(--accent); color: #fff; border-color: transparent; }\n.dr-apply{ appearance:none; cursor:pointer; border:0; background:var(--accent); color:#fff; font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:7px 14px; border-radius:9px; display:inline-flex; align-items:center; gap:5px; }\n.dr-apply:hover{ background:var(--accent-ink); }\n.dr-savedef{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-2); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:7px 12px; border-radius:9px; }\n.dr-savedef:hover{ background:var(--card-2); color:var(--ink); }\n.defrange-row{ display:flex; align-items:center; gap:8px; font-size:14px; color:var(--ink); }\n.dr-num{ width:56px; text-align:center; appearance:none; outline:0; background:var(--bg-2); border:1px solid transparent; border-radius:9px; height:38px; font:600 14px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.dr-num:focus{ background:#fff; border-color:var(--ink); }\n.defrange-sep{ color:var(--ink-3); margin:0 4px; }\n.defrange-preview{ margin-top:14px; font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:13px; color:var(--accent-ink); background:var(--accent-soft); border-radius:9px; padding:9px 12px; text-align:center; }\n.dr-apply svg{ width:14px; height:14px; }\n.dr-val{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:13px; color:var(--ink); }\n.detail-price-inp{ width:100%; box-sizing:border-box; text-align:right; font:600 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:#fff; border:1px solid var(--accent); border-radius:7px; padding:5px 8px; outline:none; }\n.t-row.is-editing{ background:color-mix(in oklab, var(--accent-soft) 45%, var(--card)); }\n.edit-badge{ margin-left:7px; font:700 10.5px Inter,\"Noto Sans KR\",sans-serif; color:#fff; background:var(--accent); border-radius:999px; padding:2px 8px; }\n.dr-clear{\n  appearance:none; cursor:pointer; border:0;\n  width: 32px; height: 32px; border-radius: 8px;\n  background: transparent; color: var(--ink-3);\n  display:grid; place-items:center; transition: background .15s, color .15s;\n}\n.dr-clear:hover{ background: var(--bg-2); color: var(--ink); }\n.dr-clear svg{ width: 16px; height: 16px; }\n\n/* Monthly bar */\n.t-row.is-muted{ opacity: .5; }\n.m-bar-wrap{ display:block; width: 100%; height: 10px; background: var(--bg-2); border-radius: 999px; overflow: hidden; }\n.m-bar{ display:block; height: 100%; background: var(--accent); border-radius: 999px; transition: width .3s; }\n\n/* Toolbar */\n.toolbar{\n  display:flex; align-items:center; gap:12px; flex-wrap: wrap;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 14px; padding: 10px 14px;\n}\n.list-search{\n  flex: 1; min-width: 240px;\n  display:flex; align-items:center; gap:10px;\n  background: var(--bg-2); border: 1px solid transparent;\n  border-radius: 10px; padding: 0 14px; height: 42px;\n}\n.list-search:focus-within{ background: #fff; border-color: var(--ink); }\n.ls-icon{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.ls-icon svg{ width:18px; height:18px; }\n.list-search input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  height:100%; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.list-search input::placeholder{ color: rgba(17,17,17,.32); font-weight:400; }\n.tb-meta{ margin-left: auto; display:flex; align-items:center; gap:8px; font-size: 13px; color: var(--ink-2); }\n.tb-meta b{ color: var(--ink); font-weight: 600; }\n.tb-total{ font-family:Inter,\"Noto Sans KR\",sans-serif; color: var(--accent-ink); }\n.tb-order{ color: var(--ink-3); }\n.tb-selcnt{ font-size: 12.5px; color: var(--ink-2); font-weight: 600; }\n.btn-ghost.btn-danger{ color: var(--bad); }\n.btn-ghost.btn-danger:hover{ background: color-mix(in oklab, var(--bad) 12%, var(--card)); border-color: var(--bad); }\n.row-print{ appearance:none; cursor:pointer; border:1px solid var(--line); background: var(--card); color: var(--ink-2); width: 30px; height: 28px; border-radius: 8px; display:grid; place-items:center; }\n.row-print:hover{ background: var(--accent); color:#fff; border-color: transparent; }\n.row-print svg{ width: 16px; height: 16px; }\n.print-modal{ width: min(680px, 100%); max-height: calc(100vh - 80px); }\n.print-bar{ display:flex; align-items:center; gap:14px; padding: 14px 26px 0; flex-wrap:wrap; }\n.print-hint{ font-size: 12.5px; color: var(--ink-3); }\n.print-preview{ padding: 16px 26px; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:8px; }\n.print-frame{ width: 100%; height: 460px; border: 1px solid var(--line); border-radius: 12px; background: #fff; }\n.print-more{ font-size: 12px; color: var(--ink-3); text-align:center; }\n\n/* segmented */\n.seg{ display:inline-flex; gap: 2px; background: var(--bg-2); border-radius: 10px; padding: 3px; }\n.seg-sm{ padding: 2px; }\n.seg-item{\n  appearance:none; cursor:pointer; border:0;\n  background: transparent; color: var(--ink-2);\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 7px 14px; border-radius: 7px;\n  transition: background .12s, color .12s;\n}\n.seg-sm .seg-item{ font-size: 12px; padding: 6px 12px; }\n.seg-item:hover{ color: var(--ink); }\n.seg-item.is-on{ background: var(--card); color: var(--ink); box-shadow: 0 1px 0 rgba(17,17,17,.04); }\n\n/* Table */\n.table-card{\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 14px; overflow: hidden;\n  max-width: 100%;   /* \uC5F4\uC744 \uB113\uD600\uB3C4 \uD398\uC774\uC9C0\uB294 \uADF8\uB300\uB85C, \uD45C \uC548\uC5D0\uC11C \uC606\uC73C\uB85C \uBC00\uC5B4 \uBCF4\uAE30 */\n}\n.t-scroll{ overflow-x: auto; overflow-y: visible; }\n.t-scroll .t-row{ min-width: max(100%, var(--row-min, 0px)); }\n.t-row{\n  cursor:pointer; text-align:left;\n  display: grid; grid-template-columns: var(--cols-template);\n  align-items: center; gap: 12px;\n  padding: var(--row-pad);\n  border-bottom: 1px solid var(--line-soft);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  transition: background .12s; outline: 0;\n}\n.t-row:hover{ background: var(--card-2); }\n.t-row:focus-visible{ background: var(--card-2); box-shadow: inset 3px 0 0 var(--accent); }\n.t-row.t-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size:10.5px; letter-spacing:0; text-transform:uppercase;\n  color: var(--ink-3); cursor: default; padding: 11px 18px;\n}\n.t-row.t-head:hover{ background: var(--card-2); }\n.th-drag{ cursor: grab; user-select: none; position: relative; }\n.th-drag:active{ cursor: grabbing; }\n.th-drag:hover{ background: color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border-radius: 6px; }\n.th-resize{\n  position: absolute; right: -6px; top: 0; bottom: 0; width: 12px;\n  cursor: col-resize; z-index: 3;\n}\n.th-resize::after{\n  content: \"\"; position: absolute; right: 5px; top: 4px; bottom: 4px; width: 2px;\n  background: transparent; border-radius: 2px;\n}\n.th-resize:hover::after{ background: var(--accent); }\n.t-row.t-foot{\n  cursor: default; background: var(--card-2);\n  border-top: 1.5px solid var(--line); border-bottom: 0;\n  font-weight: 600;\n}\n.t-row.t-foot:hover{ background: var(--card-2); }\n.foot-label{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11px; letter-spacing:0; color: var(--ink-2); text-transform: uppercase; }\n\n.tc{ min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.table-card .t-row > *{ align-self: stretch; display: flex; align-items: center; }\n.table-card .t-row > *:not(:last-child){ border-right: 1px solid var(--line-soft); }\n.table-card .t-row .tc > *{ min-width: 0; }\n.table-card .t-row .tc[style*=\"text-align: right\"]{ justify-content: flex-end; }\n.table-card .t-row .tc[style*=\"text-align: center\"]{ justify-content: center; }\n.tc-val{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ck-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 13px; color: var(--ink-2); font-variant-numeric: tabular-nums; }\n.ck-name .ln-text{ font-weight: 600; color: var(--ink); }\n.recv-row:hover{ background: var(--card-2); }\n.ck-check{ display:flex; align-items:center; justify-content:center; }\n.recv-ck{ width:15px; height:15px; accent-color: var(--accent); cursor:pointer; }\n.ln-link{ color: var(--accent-ink); text-decoration: underline; text-underline-offset: 2px; text-decoration-thickness: 1px; }\n.recv-row:hover .ln-link{ text-decoration-thickness: 2px; }\n.ledger-body{ padding: 0 20px 20px; max-height: 70vh; overflow-y: auto; }\n.ledgdoc{ background:#fff; border:1px solid var(--line); border-radius:10px; padding:26px 28px; color:#1b2437; }\n.ledgdoc .ld-title{ text-align:center; font-size:24px; font-weight:800; letter-spacing:13px; padding:4px 0 8px; border-bottom:3px double #2c4a7c; margin-bottom:12px; }\n.ledgdoc .ld-meta{ display:flex; justify-content:space-between; font-size:12px; color:#3a4560; margin:8px 0; }\n.ledgdoc table{ width:100%; border-collapse:collapse; font-size:12.5px; }\n.ledgdoc .ld-party td{ border:1px solid #2c4a7c; padding:5px 8px; }\n.ledgdoc .ld-party .k{ background:#eef2f9; text-align:center; width:84px; font-weight:600; }\n.ledgdoc .ld-items{ margin-top:12px; }\n.ledgdoc .ld-items th{ border:1px solid #2c4a7c; background:#eef2f9; padding:6px 8px; font-weight:700; }\n.ledgdoc .ld-items td{ border:1px solid #2c4a7c; padding:6px 8px; }\n.ledgdoc .c{ text-align:center; } .ledgdoc .r{ text-align:right; font-variant-numeric:tabular-nums; } .ledgdoc .sub{ color:#68738a; font-size:11.5px; }\n.ledgdoc .ld-carry td{ background:#f7f9fc; font-weight:600; }\n.ledgdoc tfoot td{ background:#eef2f9; font-weight:700; }\n.ledgdoc .ld-click{ cursor:pointer; } .ledgdoc .ld-click:hover td{ background:#f4f7fc; }\n.ledgdoc .ld-note{ margin-top:16px; text-align:center; font-size:13px; }\n.ledgdoc .ld-issuer{ margin-top:12px; text-align:right; font-size:12.5px; }\n.ledgdoc .ld-frm{ appearance:none; cursor:pointer; border:0; background:transparent; color:#b03030; font-weight:700; margin-left:5px; padding:0 2px; }\n.ledgdoc .ld-frm:hover{ color:#fff; background:#b03030; border-radius:4px; }\n.ld-a4wrap{ display:flex; flex-direction:column; }\n.ld-a4bar{ display:flex; align-items:center; gap:8px; margin-bottom:10px; flex-wrap:wrap; }\n.ld-a4hint{ font-size:11.5px; color:var(--ink-3); }\n.ledgdoc.ld-a4{ position:relative; width:760px; min-height:1075px; margin:0 auto; padding:0; overflow:hidden; }\n.ld-a4 .ld-block{ position:absolute; background:#fff; }\n.ld-a4.is-edit .ld-block{ cursor:grab; outline:1.5px dashed color-mix(in oklab, var(--accent) 55%, transparent); outline-offset:4px; }\n.ld-a4.is-edit .ld-block:active{ cursor:grabbing; }\n.lb-resize{ position:absolute; right:-8px; top:0; bottom:0; width:14px; cursor:col-resize; }\n.lb-hide{ position:absolute; top:-24px; right:0; appearance:none; border:1px solid var(--line); background:var(--card); color:var(--ink-2); font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; border-radius:6px; padding:2px 8px; cursor:pointer; z-index:2; }\n.lb-hide:hover{ background:var(--bad); color:#fff; border-color:var(--bad); }\n.ld-textbox textarea{ width:100%; min-height:60px; border:1px dashed var(--line); border-radius:6px; font:400 13px Inter,\"Noto Sans KR\",sans-serif; padding:6px 8px; background:#fff; color:#1b2437; resize:vertical; }\n.ld-textview{ font-size:13px; white-space:pre-wrap; color:#1b2437; }\n.ld-ribbon{ display:flex; align-items:stretch; gap:0; margin-bottom:10px; background:var(--card); border:1px solid var(--line); border-radius:10px; padding:4px 6px; flex-wrap:wrap; }\n.ld-rb-group{ display:flex; flex-direction:column; align-items:center; gap:2px; padding:4px 12px; border-right:1px solid var(--line-soft); }\n.ld-rb-group:last-of-type{ border-right:0; }\n.ld-rb-row{ display:flex; align-items:center; gap:4px; }\n.ld-rb-lbl{ font-size:10px; color:var(--ink-3); }\n.ld-rb-btn{ appearance:none; cursor:pointer; border:1px solid transparent; background:transparent; color:var(--ink); font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:4px 8px; border-radius:6px; }\n.ld-rb-btn:hover{ background:var(--card-2); }\n.ld-rb-btn.is-on{ background:var(--accent-soft); border-color:color-mix(in oklab, var(--accent) 45%, var(--line)); color:var(--accent-ink); }\n.ld-rb-btn:disabled{ opacity:.4; cursor:not-allowed; }\n.ld-rb-size{ appearance:auto; border:1px solid var(--line); border-radius:6px; background:var(--card); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:3px 6px; }\n.ld-rb-sw{ appearance:none; cursor:pointer; width:18px; height:18px; border-radius:5px; border:2px solid transparent; }\n.ld-rb-sw.is-on{ border-color:var(--ink); }\n.ld-rb-sw:disabled{ opacity:.4; cursor:not-allowed; }\n.ld-rb-div{ width:1px; align-self:stretch; background:var(--line-soft); margin:0 4px; }\n.ld-rb-hl{ width:auto; padding:0 5px; font:700 11px Inter,\"Noto Sans KR\",sans-serif; color:#1b2437; border:1px solid var(--line); display:grid; place-items:center; height:18px; border-radius:5px; }\n.ld-datafld{ font-size:13px; background:#fff; }\n.ld-df-k{ color:#68738a; font-size:11px; margin-right:4px; }\n.ld-df-v{ color:#1b2437; }\n.ld-dtable .ld-instb td{ padding:4px 6px; }\n.ld-dt-k{ background:#eef2f9; font-size:11.5px; width:40%; }\n.ld-dt-v{ font-size:12px; }\n.ld-txh{ background:#eef2f9; font-weight:600; text-align:center; font-size:11.5px; }\n.ld-tx-r{ text-align:right; }\n.ld-tx-c{ text-align:center; }\n.ld-dt-add{ margin-top:4px; }\n.ld-cellmenu{ position:absolute; z-index:30; max-height:320px; overflow-y:auto; }\n.ld-cm-g{ padding:6px 10px 2px; font:600 10px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; color:var(--ink-3); text-transform:uppercase; }\n.ld-cm-v{ float:right; color:var(--ink-3); font-size:10.5px; margin-left:8px; }\n.ld-cellbind{ display:inline-block; background:#E3EBFA; border:1px dashed #2c4a7c; border-radius:5px; padding:2px 6px; font-size:12px; color:#1b2437; }\n.ld-instb td.is-cellsel{ background:#DCE8FB; }\n.ld-instb td.is-cellsel input{ background:transparent; }\n.ld-cm-sub{ padding-left:26px; font-size:12px; }\n.ld-ck-row{ display:flex; align-items:center; gap:7px; font-size:13px; color:#1b2437; cursor:pointer; }\n.ld-ck-row input[type=\"checkbox\"]{ width:15px; height:15px; accent-color:#2C4A7C; }\n.ld-ck-lbl{ border:1px dashed var(--line); border-radius:5px; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:2px 6px; background:#fff; color:#1b2437; min-width:60px; }\n.ld-a4 .ld-block.is-sel{ outline:2px solid var(--accent); outline-offset:4px; }\n.ld-a4 .ld-block.has-size .ld-title{ font-size:inherit; letter-spacing:8px; }\n.ld-a4 .ld-block.has-size table{ font-size:inherit; }\n.ld-instb{ width:100%; border-collapse:collapse; }\n.ld-instb td{ border:1px solid #2c4a7c; padding:2px; }\n.ld-instb td input{ width:100%; border:0; outline:0; background:transparent; font:400 12px Inter,\"Noto Sans KR\",sans-serif; padding:3px 5px; color:#1b2437; }\n.ld-a4:not(.is-edit) .ld-instb td{ padding:4px 6px; font-size:12px; }\n.ld-tbtools{ position:absolute; top:-24px; left:0; display:flex; gap:4px; }\n.ld-tbtools button{ appearance:none; border:1px solid var(--line); background:var(--card); font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; border-radius:6px; padding:2px 7px; cursor:pointer; }\n.ld-tbtools button:hover{ background:var(--accent-soft); }\n.ld-instb{ table-layout:fixed; }\n.ld-tbrz{ position:absolute; right:-4px; top:0; bottom:0; width:8px; cursor:col-resize; z-index:2; }\n.ld-tbrz:hover{ background:color-mix(in oklab, var(--accent) 35%, transparent); }\n.ck-text{ color: var(--ink-2); }\n.ck-price, .ck-total{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  text-align: right; font-variant-numeric: tabular-nums;\n  color: var(--ink); font-weight: 500;\n}\n.ck-total .total-val, .total-val{ color: var(--accent-ink); font-weight: 600; }\n.won{ color: var(--ink-3); font-size: 11px; margin-left: 2px; font-weight: 400; }\n\n.summary-cell{ display:flex; align-items:center; gap:8px; min-width:0; }\n.sc-lead{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color: var(--ink); }\n.sc-more{\n  flex:none; font-size: 11px; color: var(--ink-3);\n  background: var(--bg-2); padding: 2px 8px; border-radius: 999px;\n}\n\n.status-chip{\n  display: inline-grid; place-items:center;\n  padding: 3px 10px; border-radius: 999px;\n  font-size: 10.5px; letter-spacing:0; font-weight: 600;\n}\n.status-chip-btn{ appearance:none; cursor:pointer; border:0; font: inherit; font-weight: 600; }\n.status-chip-btn:hover{ filter: brightness(.94); }\n.status-sel{\n  appearance:none; cursor:pointer; border:0;\n  padding: 3px 22px 3px 10px; border-radius: 999px;\n  font-size: 11px; font-weight: 600; letter-spacing: .02em;\n  background-repeat: no-repeat; background-position: right 7px center;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M6 9l6 6 6-6' stroke='%238B8273' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E\");\n}\n.status-sel.s-\uC8FC\uBB38  { background-color: color-mix(in oklab, var(--accent) 16%, transparent); color: var(--accent-ink); }\n.status-sel.s-\uC644\uB8CC  { background-color: color-mix(in oklab, var(--good) 18%, transparent); color: oklch(0.42 0.12 150); }\n.status-chip.s-\uC8FC\uBB38  { background: color-mix(in oklab, var(--accent) 16%, transparent); color: var(--accent-ink); }\n.status-chip.s-\uC644\uB8CC  { background: color-mix(in oklab, var(--good) 18%, transparent); color: oklch(0.42 0.12 150); }\n.status-chip.s-\uBBF8\uC218\uAE08{ background: color-mix(in oklab, var(--warn) 22%, transparent); color: oklch(0.45 0.13 70); }\n\n.dm-status{ display:flex; flex-wrap:wrap; gap:6px; }\n.status-pick{\n  appearance:none; cursor:pointer; border:1px solid var(--line);\n  background: var(--card); color: var(--ink-2);\n  font: 500 12px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 5px 11px; border-radius: 999px;\n  transition: background .12s, color .12s, border-color .12s;\n}\n.status-pick:hover{ background: var(--card-2); color: var(--ink); }\n.status-pick.is-on{ background: var(--ink); color: var(--card); border-color: var(--ink); }\n.status-custom{ color: var(--accent-ink); border-style: dashed; }\n\n.th-drag.is-cfg{ background: color-mix(in oklab, var(--accent-soft) 45%, var(--card-2)); position: relative; }\n.th-hide{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:16px; height:16px; margin-left:4px; display:inline-grid; place-items:center; vertical-align:middle; }\n.th-hide:hover{ color:var(--bad); }\n.is-colhidden{ opacity:.4; }\n.vpm{ position:relative; display:inline-block; }\n.vpm-btn{ max-width:260px; }\n.vpm-btn .vpm-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 7px; }\n.vpm-btn .vpm-name{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:120px; }\n.vpm-btn.is-disabled{ opacity:.45; cursor:not-allowed; }\n.vpm-btn.is-on{ border-color: color-mix(in oklab, var(--accent) 40%, var(--line)); }\n.vpm-caret{ display:grid; place-items:center; margin-left:2px; color:var(--ink-3); }\n.vpm-caret svg{ width:15px; height:15px; }\n.vpm-scrim{ position:fixed; inset:0; z-index:59; }\n.vpm-menu{ position:absolute; top:calc(100% + 6px); right:0; z-index:60; width:300px; background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.3); padding:6px; }\n.vpm-menu-h{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); padding:6px 8px 4px; }\n.vpm-list{ display:flex; flex-direction:column; gap:1px; max-height:280px; overflow-y:auto; }\n.vpm-empty{ font-size:12.5px; color:var(--ink-3); text-align:center; padding:16px 8px; line-height:1.6; }\n.vpm-item{ display:flex; align-items:center; gap:2px; border-radius:8px; padding:2px; }\n.vpm-item.is-on{ background:var(--accent-soft); }\n.vpm-item:hover{ background:var(--card-2); }\n.vpm-pick{ flex:1; min-width:0; appearance:none; cursor:pointer; border:0; background:transparent; display:flex; align-items:center; gap:8px; padding:6px 6px; text-align:left; }\n.vpm-pick .vpm-code{ flex:none; font:600 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 7px; }\n.vpm-item.is-on .vpm-pick .vpm-code{ background:var(--card); }\n.vpm-pick .vpm-name{ flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; color:var(--ink); }\n.vpm-dot{ width:6px; height:6px; border-radius:50%; background:var(--accent); flex:none; }\n.vpm-mini{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 11px Inter,\"Noto Sans KR\",sans-serif; padding:4px 6px; border-radius:6px; flex:none; }\n.vpm-mini:hover{ background:var(--bg-2); color:var(--ink); }\n.vpm-mini.vpm-del{ width:24px; display:grid; place-items:center; }\n.vpm-mini.vpm-del:hover{ background:var(--bad); color:#fff; }\n.vpm-mini.vpm-del svg{ width:12px; height:12px; }\n.vpm-new{ width:100%; margin-top:4px; appearance:none; cursor:pointer; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:transparent; color:var(--accent-ink); font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:8px; border-radius:9px; }\n.vpm-new:hover{ background:var(--accent-soft); }\n.toast-host{ position:fixed; left:50%; bottom:100px; transform:translateX(-50%); z-index:200; display:flex; flex-direction:column; gap:8px; align-items:center; pointer-events:none; }\n.toast{ display:flex; align-items:center; gap:9px; background:var(--ink); color:#fff; font:500 13.5px Inter,\"Noto Sans KR\",sans-serif; padding:11px 18px; border-radius:999px; box-shadow:0 12px 32px -8px rgba(17,17,17,.45); opacity:0; transform:translateY(12px); transition:opacity .24s, transform .24s; max-width:80vw; }\n.toast.is-in{ opacity:1; transform:translateY(0); }\n.toast-ic{ display:grid; place-items:center; width:19px; height:19px; border-radius:50%; font-size:12px; flex:none; }\n.toast-ok .toast-ic{ background:var(--ok, #1F8A5B); color:#fff; }\n.toast-info .toast-ic{ background:var(--accent); color:#fff; }\n.modal-confirm{ width:min(440px,94vw); max-width:none; }\n.confirm-body{ padding:26px 26px 8px; }\n.confirm-title{ margin:0 0 8px; font:700 17px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.confirm-msg{ margin:0; font-size:13.5px; line-height:1.65; color:var(--ink-2); word-break:keep-all; }\n.btn-primary.btn-danger{ background:var(--bad); border-color:var(--bad); }\n.btn-primary.btn-danger:hover{ filter:brightness(.94); }\n.modal-addcol{ width: min(680px, 96vw); max-width:none; }\n.addcol-cols{ display:flex; align-items:stretch; }\n.addcol-cols .ni-body{ flex:1; min-width:0; }\n.addcol-existing{ width:220px; flex:none; border-left:1px solid var(--line-soft); background:var(--card-2); padding:16px 14px; display:flex; flex-direction:column; gap:8px; overflow-y:auto; }\n.ae-h{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n.ae-empty{ font-size:12.5px; color:var(--ink-3); padding:8px 0; }\n.ae-list{ display:flex; flex-direction:column; gap:6px; }\n.ae-item{ display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:7px; padding:7px 9px; background:var(--card); border:1px solid var(--line); border-radius:9px; }\n.ae-item.is-cur{ border-color:var(--accent); background:var(--accent-soft); }\n.ae-code{ font:600 10px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 6px; white-space:nowrap; }\n.ae-item.is-cur .ae-code{ background:var(--card); }\n.ae-name{ font-size:12.5px; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ae-type{ font-size:10.5px; color:var(--ink-3); white-space:nowrap; }\n@media (max-width: 600px){ .addcol-cols{ flex-direction:column; } .addcol-existing{ width:auto; border-left:0; border-top:1px solid var(--line-soft); max-height:160px; } }\n.th-hide svg{ width:12px; height:12px; }\n.btn-ghost.is-on-cfg{ background: var(--ink); color: var(--card); border-color: transparent; }\n.tc-check{ display:flex; align-items:center; justify-content:center; user-select:none; }\n.cbx{\n  appearance:none; cursor:pointer;\n  width: 20px; height: 20px; border-radius: 6px;\n  border: 1.5px solid rgba(17,17,17,.28); background: var(--card);\n  display:grid; place-items:center; color: var(--card);\n  transition: background .15s, border-color .15s;\n}\n.cbx.is-on{ background: var(--ink); border-color: var(--ink); }\n.cbx.cbx-new{ border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 2px color-mix(in oklab, var(--accent) 30%, transparent); }\n.cbx.cbx-new.is-on{ background: var(--accent); border-color: var(--accent); }\n.t-row.row-new{ box-shadow: inset 3px 0 0 var(--accent); background: color-mix(in oklab, var(--accent-soft) 14%, var(--card)); }\n.tc-check{ position: relative; }\n.new-flag{ display:inline-block; white-space: nowrap; font: 700 9.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing: .2px; color: var(--accent-ink); background: var(--accent-soft); border: 1px solid color-mix(in oklab, var(--accent) 35%, transparent); padding: 1.5px 5px; border-radius: 999px; }\n.cbx svg{ width:12px; height:12px; }\n.t-row.is-checked{ background: color-mix(in oklab, var(--accent-soft) 28%, var(--card)); }\n\n.tc-go{ display:flex; align-items:center; justify-content:center; color: var(--ink-3); }\n.go-chev{ display:grid; place-items:center; transform: rotate(-90deg); opacity: 0; transition: opacity .15s; }\n.go-chev svg{ width:16px; height:16px; }\n.t-row:hover .go-chev{ opacity: 1; }\n\n.t-empty{ padding: 50px 24px; text-align: center; color: var(--ink-3); font-size: 14px; }\n\n/* Modal base */\n.modal-root{ position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: clamp(16px, 4vw, 40px); }\n.modal-scrim{\n  position: absolute; inset: 0;\n  background: rgba(17,17,17,.42);\n  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);\n  animation: scrimIn .18s ease-out;\n}\n@keyframes scrimIn{ from { opacity: 0; } }\n.modal{\n  position: relative; width: min(960px, 100%);\n  max-height: calc(100vh - 80px);\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 18px; box-shadow: 0 40px 80px -20px rgba(17,17,17,.28);\n  display: flex; flex-direction: column; overflow: hidden;\n  animation: modalIn .22s cubic-bezier(.2,.7,.3,1);\n}\n.modal-sm{ width: min(520px, 100%); }\n.modal-detail{ width: min(680px, 100%); }\n@keyframes modalIn{ from { opacity: 0; transform: translateY(10px) scale(.985); } }\n.modal-head{\n  display:flex; align-items:flex-start; justify-content:space-between; gap:12px;\n  padding: 22px 26px 18px; border-bottom: 1px solid var(--line-soft);\n}\n.modal-title{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 22px; letter-spacing:-.015em; margin: 0; }\n.addcol-code-badge{ display:inline-block; font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; font-weight:600; color:var(--accent-ink); background:var(--accent-soft); padding:3px 10px; border-radius:999px; margin-bottom:8px; }\n.modal-title-input{ display:block; width:100%; appearance:none; border:0; border-bottom:1.5px solid var(--line); background:transparent; outline:none; font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:20px; letter-spacing:-.015em; color:var(--ink); padding:2px 0 5px; }\n.modal-title-input:focus{ border-bottom-color:var(--accent); }\n.modal-title-input::placeholder{ color:var(--ink-3); font-weight:400; }\n.modal-sub{ font-size: 12.5px; color: var(--ink-3); margin-top: 4px; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.modal-head-actions{ display:flex; align-items:center; gap: 6px; }\n.cfg-wrap{ position:relative; }\n.cfg-hint{ padding:8px 12px; margin-bottom:6px; background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border:1px solid color-mix(in oklab, var(--accent) 25%, transparent); border-radius:9px; font-size:12px; color:var(--accent-ink); display:flex; align-items:center; flex-wrap:wrap; gap:6px; }\n.cfg-hint-txt{ flex:1; min-width:200px; }\n.cfg-hidden{ display:inline-flex; align-items:center; flex-wrap:wrap; gap:5px; }\n.cfg-hidden-lb{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n.cfg-hidden-chip{ appearance:none; cursor:pointer; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:var(--card); color:var(--accent-ink); font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; padding:3px 9px; border-radius:999px; }\n.cfg-hidden-chip:hover{ background:var(--accent-soft); }\n.cfg-reset{ appearance:none; cursor:pointer; margin-left:auto; border:1px solid var(--accent); background:var(--card); color:var(--accent-ink); font:600 11px Inter,\"Noto Sans KR\",sans-serif; padding:3px 10px; border-radius:999px; }\n.cfg-reset:hover{ background:var(--accent); color:#fff; }\n.enter-cfg{ display:flex; align-items:center; flex-wrap:wrap; gap:8px; padding:8px 12px; margin-bottom:8px; background:var(--card-2); border:1px solid var(--line-soft); border-radius:10px; }\n.enter-cfg-lbl{ font:600 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.enter-chips{ display:flex; flex-wrap:wrap; gap:6px; }\n.enter-chip{ display:inline-flex; align-items:center; gap:6px; cursor:grab; user-select:none; background:var(--card); border:1px solid color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius:999px; padding:4px 11px 4px 5px; font:600 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.enter-chip.is-skip{ opacity:.45; text-decoration:line-through; border-style:dashed; }\n.enter-chip:active{ cursor:grabbing; }\n.enter-chip .enter-num{ display:grid; place-items:center; width:17px; height:17px; border-radius:50%; background:var(--accent); color:#fff; font:700 10.5px Inter,\"Noto Sans KR\",sans-serif; }\n.enter-cfg-hint{ font-size:11px; color:var(--ink-3); }\n.cfg-reset svg{ width:12px; height:12px; vertical-align:-1px; }\n.cfg-addchips{ display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap; margin-left:10px; }\n.cfg-addchips-lbl{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n.cfg-addchip{ appearance:none; cursor:pointer; border:1px solid var(--accent); background:var(--card); color:var(--accent-ink); font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; padding:3px 10px; border-radius:999px; display:inline-flex; align-items:center; gap:4px; transition:background .12s, color .12s; }\n.cfg-addchip:hover{ background:var(--accent); color:#fff; }\n.cfg-addchip-plus{ font-weight:700; }\n.eltab-head.is-cfg .th-col{ cursor:pointer; position:relative; }\n.eltab-head.is-cfg .th-col:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--card-2)); outline:1px dashed var(--accent); }\n.colpop-scrim{ position:fixed; inset:0; z-index:45; }\n.colpop{ position:absolute; top:42px; left:50%; transform:translateX(-50%); z-index:46; max-width:calc(100% - 12px); background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.28); padding:6px; min-width:180px; display:flex; flex-direction:column; gap:2px; }\n.colpop-head{ font-size:11px; letter-spacing:0; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding:6px 10px 4px; display:flex; align-items:center; gap:6px; }\n.colpop-sw{ width:12px; height:12px; border-radius:3px; background:var(--accent); border:1px solid var(--accent-ink); flex:none; }\n.colpop-set{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:var(--accent-soft); color:var(--accent-ink); font-weight:600; font-size:11px; padding:3px 10px; border-radius:999px; }\n.colpop-set:hover{ background:var(--accent); color:#fff; }\n.colpop-item{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:9px 12px; border-radius:8px; display:flex; align-items:center; gap:8px; }\n.colpop-item svg{ width:15px; height:15px; }\n.colpop-item:hover{ background:var(--card-2); }\n.colpop-danger{ color:var(--bad); }\n.colpop-sub{ font-size:10.5px; letter-spacing:0; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding:7px 12px 2px; }\n.colpop-plus{ color:var(--accent); font-weight:700; margin-right:7px; }\n.colpop-reset-item{ color:var(--ink-2); border-top:1px solid var(--line-soft); margin-top:2px; }\n.colpop-reset-item svg{ width:13px; height:13px; margin-right:2px; }\n.colpop-danger:hover{ background:color-mix(in oklab, var(--bad) 10%, var(--card)); }\n.cfg-scrim{ position:fixed; inset:0; z-index:40; }\n.cfg-menu{ position:absolute; top:calc(100% + 6px); right:0; z-index:41; background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.28); padding:6px; min-width:200px; display:flex; flex-direction:column; gap:2px; }\n.cfg-item{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:9px 12px; border-radius:8px; display:flex; align-items:center; gap:8px; }\n.cfg-item svg{ width:15px; height:15px; }\n.cfg-item:hover{ background:var(--card-2); }\n.cfg-item:disabled{ opacity:.4; cursor:default; }\n.cfg-item:disabled:hover{ background:transparent; }\n.cfg-danger{ color:var(--bad); }\n.cfg-danger:hover{ background:color-mix(in oklab, var(--bad) 10%, var(--card)); }\n.cfg-divider{ height:1px; background:var(--line); margin:4px 2px; }\n.cfg-title{ font-size:10.5px; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding:6px 10px 4px; }\n.cfg-collist{ display:flex; flex-direction:column; gap:1px; max-height:260px; overflow-y:auto; }\n.cfg-col{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:7px 10px; border-radius:8px; display:flex; align-items:center; gap:9px; }\n.cfg-col:hover{ background:var(--card-2); }\n.cfg-check{ width:18px; height:18px; border-radius:5px; border:1.5px solid var(--line); display:grid; place-items:center; color:#fff; flex:none; }\n.cfg-check.is-on{ background:var(--accent); border-color:transparent; }\n.cfg-check svg{ width:12px; height:12px; }\n.cfg-col:not(.is-on) .cfg-col-label{ color:var(--ink-3); }\n.cfg-col-label{ flex:1; }\n.cfg-col-del{ width:18px; height:18px; border-radius:4px; display:grid; place-items:center; color:var(--ink-3); }\n.cfg-col-del:hover{ background:var(--bad); color:#fff; }\n.cfg-col-del svg{ width:12px; height:12px; }\n.pin-btn-inline{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink-2); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:9px 12px; border-radius:8px; }\n.pin-btn-inline:hover{ background:var(--card-2); color:var(--ink); }\n.pin-btn-inline.is-on{ color:var(--accent-ink); font-weight:600; }\n.modal-close{\n  appearance:none; cursor:pointer; border:0;\n  width: 36px; height: 36px; border-radius: 10px;\n  background: transparent; color: var(--ink-2);\n  display: grid; place-items: center; transition: background .15s, color .15s;\n}\n.modal-close:hover{ background: var(--bg-2); color: var(--ink); }\n.modal-close svg{ width: 20px; height: 20px; }\n.modal-foot{\n  padding: 16px 26px; border-top: 1px solid var(--line-soft);\n  background: var(--card-2);\n  display:flex; align-items:center; gap:16px; flex-wrap: wrap;\n}\n.ff-left{ display:flex; align-items:center; gap:10px; }\n.ff-k{ font-size: 12px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform: uppercase; }\n.ff-v{ color: var(--ink); font-weight: 500; font-size: 13px; }\n.ff-right{ margin-left:auto; display:flex; align-items:center; gap:8px; }\n\n/* Detail modal */\n.detail-body{ padding: 20px 26px 8px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 18px; }\n.detail-meta{\n  display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;\n  background: var(--bg-2); border-radius: 12px; padding: 16px 18px;\n}\n.dm-item{ display:flex; flex-direction:column; gap: 4px; }\n.dm-k{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing:0; text-transform: uppercase; color: var(--ink-3); }\n.dm-v{ font-size: 14px; color: var(--ink-2); }\n.dm-strong{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 700; font-size: 17px; color: var(--ink); }\n\n.detail-lines{ display:flex; flex-direction:column; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }\n.dl-row{\n  display: grid;\n  grid-template-columns: minmax(100px,1.4fr) 80px 64px 100px 40px 110px;\n  align-items: center; gap: 10px;\n  padding: 11px 16px;\n  border-bottom: 1px solid var(--line-soft);\n  font-size: 13.5px;\n}\n.dl-row:last-child{ border-bottom: 0; }\n.dl-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10px;\n  letter-spacing:0; text-transform: uppercase; color: var(--ink-3);\n}\n.dl-name{ font-weight: 600; color: var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.dl-spec{ color: var(--ink-3); font-size: 12.5px; }\n.dl-qty, .dl-price, .dl-amt{ text-align: right; font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; color: var(--ink-2); }\n.dl-amt{ color: var(--ink); font-weight: 500; }\n.dl-tax{ text-align:center; }\n.tax-mini{\n  display:inline-grid; place-items:center; width: 20px; height: 20px;\n  border-radius: 6px; font-size: 11px; font-weight: 600;\n}\n.tax-mini.t-tax{ background: color-mix(in oklab, var(--accent) 16%, transparent); color: var(--accent-ink); }\n.tax-mini.t-free{ background: rgba(17,17,17,.08); color: var(--ink-2); }\n\n.detail-total{\n  display:flex; flex-direction:column; gap: 8px;\n  padding: 16px 18px; background: var(--bg-2); border-radius: 12px;\n  align-self: flex-end; width: min(320px, 100%);\n}\n.dt-row{ display:flex; align-items:center; justify-content:space-between; font-size: 13.5px; color: var(--ink-2); }\n.dt-v{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; color: var(--ink); }\n.dt-grand{ border-top: 1px dashed var(--line); padding-top: 10px; margin-top: 2px; }\n.dt-grand .dt-k{ font-weight: 700; color: var(--ink); font-size: 15px; }\n.dt-grand .dt-v{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 700; font-size: 19px; color: var(--accent-ink); }\n\n/* Column settings */\n.col-list{ padding: 8px 26px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; }\n.col-row{\n  display: grid; grid-template-columns: 22px 1fr auto auto;\n  align-items: center; gap: 12px; padding: 12px 4px;\n  border-bottom: 1px dashed var(--line-soft); color: var(--ink-2);\n}\n.col-row:last-child{ border-bottom: 0; }\n.col-handle{ width: 22px; height: 22px; color: var(--ink-3); display: grid; place-items: center; opacity: .6; }\n.col-handle svg{ width: 18px; height: 18px; }\n.col-name{ font-size: 14.5px; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }\n.col-row:not(.is-on) .col-name{ color: var(--ink-3); }\n.col-lock{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10px; letter-spacing:0; background: rgba(17,17,17,.06); color: var(--ink-3); padding: 2px 7px; border-radius: 999px; text-transform: uppercase; }\n.col-order{ display:flex; gap: 2px; }\n.iconbtn{\n  appearance:none; cursor:pointer; border:0;\n  width: 32px; height: 32px; border-radius: 8px;\n  background: transparent; color: var(--ink-3);\n  display:grid; place-items:center; transition: background .15s, color .15s;\n}\n.iconbtn:hover{ background: var(--bg-2); color: var(--ink); }\n.iconbtn:disabled{ opacity: .35; cursor: default; }\n.iconbtn:disabled:hover{ background: transparent; color: var(--ink-3); }\n.iconbtn-sm{ width: 26px; height: 26px; border-radius: 6px; }\n.iconbtn-sm svg{ width: 16px; height: 16px; }\n.switch{\n  appearance:none; cursor:pointer; border:0;\n  width: 38px; height: 22px; border-radius: 999px;\n  background: rgba(17,17,17,.18); position: relative; transition: background .15s; padding: 0;\n}\n.switch:hover{ background: rgba(17,17,17,.28); }\n.switch.is-on{ background: var(--ink); }\n.switch:disabled{ opacity: .4; cursor: default; }\n.switch-knob{\n  position: absolute; top: 2px; left: 2px;\n  width: 18px; height: 18px; border-radius: 50%;\n  background: var(--card); box-shadow: 0 1px 2px rgba(17,17,17,.18);\n  transition: transform .18s cubic-bezier(.2,.7,.3,1);\n}\n.switch.is-on .switch-knob{ transform: translateX(16px); }\n\n/* Entry modal (simple) */\n.modal-entry{ width: min(860px, 100%); position: relative; }\n.entry-resize{\n  position: absolute; top: 0; right: -7px; width: 16px; height: 100%;\n  cursor: ew-resize; z-index: 30; display:flex; align-items:center; justify-content:center;\n}\n.entry-resize::after{\n  content:\"\"; width:4px; height:54px; border-radius:999px;\n  background: var(--line); transition: background .15s;\n}\n.entry-resize:hover::after{ background: var(--accent); }\n.pin-btn{\n  appearance:none; cursor:pointer; border:1px solid var(--line);\n  background: var(--card); color: var(--ink-2);\n  font: 500 12.5px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 6px 11px; border-radius: 8px;\n  display:inline-flex; align-items:center; gap:6px;\n}\n.pin-btn:hover{ background: var(--card-2); color: var(--ink); }\n.pin-btn.is-on{ background: var(--accent); color: #fff; border-color: transparent; }\n.pin-btn svg{ width:16px; height:16px; }\n.entry-body{ padding: 20px 26px 8px; overflow-y: auto; flex: 1; display:flex; flex-direction:column; gap: 18px; }\n.entry-grid{ display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px 16px; }\n.hdr-rm{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:16px; height:16px; border-radius:4px; display:inline-grid; place-items:center; margin-left:6px; vertical-align:middle; }\n.hdr-rm:hover{ background:var(--bad); color:#fff; }\n.entry-grid.is-cfg .fld{ cursor:grab; border:1px dashed color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius:10px; padding:6px 8px; margin:-6px -8px; }\n.entry-grid.is-cfg .fld:active{ cursor:grabbing; }\n.entry-grid .fld{ position:relative; }\n\n.hdr-rm svg{ width:11px; height:11px; }\n.hdr-add{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; border-radius:9px; display:inline-flex; align-items:center; gap:5px; align-self:end; height:40px; padding:0 14px; }\n.hdr-add svg{ width:14px; height:14px; }\n.hdr-add:hover{ border-color:var(--accent); color:var(--accent-ink); background:color-mix(in oklab, var(--accent-soft) 30%, transparent); }\n.fld{ display:flex; flex-direction:column; gap:6px; min-width:0; }\n.fld-label{ font-size: 12.5px; color: var(--ink-2); font-weight: 500; }\n.req{ color: var(--accent); font-weight: 700; }\n.fld-input{\n  appearance:none; outline:0; width:100%;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 10px;\n  padding: 0 12px; height: 40px;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  transition: border-color .15s, background .15s;\n}\n.fld-input:focus{ background:#fff; border-color: var(--ink); }\n.fld-input::placeholder{ color: rgba(17,17,17,.3); font-weight: 400; }\n.fld-input.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.fld-input.is-right{ text-align: right; }\n\n/* line item grid table */\n.eltab{\n  border: 1px solid var(--line); border-radius: 12px; overflow: visible; position: relative;\n}\n.eltab-row{\n  display:grid;\n  grid-template-columns: 44px 130px minmax(120px,1.4fr) 80px 56px 64px 100px 110px 100px minmax(150px,1.2fr);\n  align-items: stretch;\n  min-width: 0;\n  border-bottom: 1px solid var(--line-soft);\n  position: relative;\n}\n.eltab-row:last-child{ border-bottom: 0; }\n.eltab-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11px;\n  letter-spacing: .03em; color: var(--ink-3);\n}\n.eltab-head > div:not(.el-cust-h){ padding: 9px 8px; display:flex; align-items:center; border-right: 1px solid var(--line-soft); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }\n.eltab-head > div:last-child{ border-right: 0; }\n.eltab-head .el-no{ justify-content: center; }\n.eltab-head .el-qty, .eltab-head .el-price, .eltab-head .el-supply, .eltab-head .el-vat{ justify-content: flex-end; }\n.el-no{\n  display:flex; align-items:center; justify-content:center; gap: 2px;\n  background: var(--card-2); color: var(--ink-3);\n  position: relative; border-right: 1px solid var(--line-soft);\n}\n.el-numbox{\n  display:grid; place-items:center;\n  min-width: 22px; height: 22px; padding: 0 5px;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 6px;\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11.5px; color: var(--ink-2);\n}\n.el-rm{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  position:absolute; right: 1px; top: 50%; transform: translateY(-50%);\n  width: 16px; height: 16px; border-radius: 5px;\n  display:none; place-items:center; color: var(--ink-3);\n}\n.eltab-row:hover .el-rm{ display:grid; }\n.el-rm:hover{ background: var(--bg-2); color: var(--bad); }\n.el-rm svg{ width: 12px; height: 12px; }\n.el-inp{\n  appearance:none; outline:0; border:0; background: transparent;\n  padding: 0 10px; height: 42px; width: 100%;\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  border-right: 1px solid var(--line-soft);\n}\n.el-inp:focus{ background: color-mix(in oklab, var(--accent-soft) 30%, #fff); box-shadow: inset 0 0 0 1.5px var(--accent); }\n.el-inp.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; }\n.el-inp.is-right{ text-align: right; }\n.el-inp::placeholder{ color: rgba(17,17,17,.26); font-weight: 400; }\n.el-memo.el-inp{ border-right: 0; }\n.el-memo-wrap{ position: relative; display:flex; align-items:center; }\n.el-memo-wrap .el-memo{ border-right: 0; }\n.el-memo-wrap .el-recos{ left: auto; right: 4px; }\n.el-codewrap{ position: relative; }\n.fld.is-bad .srch-input{ box-shadow: 0 0 0 1.5px #D9363E !important; border-radius: 8px; }\n.el-namewrap.is-bad{ box-shadow: inset 0 0 0 1.5px #D9363E; border-radius: 4px; }\n.el-codewrap .el-inp{ width: 100%; padding-right: 30px; }\n.el-codewrap .el-recos{ left: 4px; right: auto; top: auto; bottom: -2px; transform: translateY(100%); }\n.el-qty-wrap{ position: relative; display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.el-qty-wrap .el-inp{ border-right: 0; }\n.el-recos-qty{ left: 4px; right: auto; top: auto; bottom: -2px; transform: translateY(100%); }\n.el-price-wrap{ position: relative; display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.el-price-wrap .el-inp{ border-right: 0; }\n.el-cust-h{ position:relative; display:flex; align-items:center; justify-content:space-between; gap:4px; padding:0 8px 0 10px; border-left:1px solid var(--line-soft); cursor:grab; }\n.th-col{ cursor:grab; }\n.th-col:active{ cursor:grabbing; }\n.th-col:hover{ background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); }\n.el-cust-h:active{ cursor:grabbing; }\n.el-cust-h:hover{ background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); }\n.el-cust-rm{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:16px; height:16px; border-radius:4px; display:grid; place-items:center; flex:none; }\n.el-cust-rm:hover{ background:var(--bad); color:#fff; }\n.el-cust-rm svg{ width:11px; height:11px; }\n.el-cust-inp{ border-left:1px solid var(--line-soft); border-right:0; }\n.el-cell.el-cust{ color:var(--accent-ink); font-family:Inter,\"Noto Sans KR\",sans-serif; justify-content:flex-end; border-left:1px solid var(--line-soft); border-right:0; background:color-mix(in oklab, var(--accent-soft) 18%, transparent); }\n.eltab-foot .el-cust, .eltab-foot > div:nth-child(n+11){ border-left:1px solid var(--line-soft); }\n.eltab-addcol{ margin-top:10px; display:flex; gap:12px; align-items:center; }\n.addcol-main{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:7px 14px; border-radius:9px; display:inline-flex; align-items:center; gap:5px; transition:all .12s; }\n.addcol-main svg{ width:14px; height:14px; }\n.addcol-main:hover{ border-color:var(--accent); color:var(--accent-ink); background:color-mix(in oklab, var(--accent-soft) 30%, transparent); }\n.addcol-tools{ display:flex; align-items:center; gap:10px; }\n.addcol-link{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:0; transition:color .12s; }\n.addcol-link:hover{ color:var(--accent-ink); }\n.addcol-link-muted:hover{ color:var(--bad); }\n.addcol-sep{ width:1px; height:11px; background:var(--line); }\n.field-chips{ display:flex; flex-wrap:wrap; gap:8px; }\n.field-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:8px 14px; border-radius:999px; transition:all .12s; }\n.field-chip:hover{ border-color:var(--accent); background:var(--accent-soft); }\n.field-chip.is-on{ background:var(--accent); color:#fff; border-color:transparent; }\n.addcol-divider{ display:flex; align-items:center; gap:12px; margin:18px 0 6px; color:var(--ink-3); font-size:12px; }\n.addcol-divider::before, .addcol-divider::after{ content:\"\"; flex:1; height:1px; background:var(--line); }\n.el-no[draggable]{ cursor:grab; }\n.el-no[draggable]:active{ cursor:grabbing; }\n.el-no[draggable]:hover .el-numbox{ background:var(--accent); color:#fff; border-color:transparent; }\n.el-inp.is-formula{ color: var(--accent-ink); font-style: italic; }\n.el-recent{ position:absolute; left:4px; bottom:-2px; transform:translateY(100%); z-index:16; display:flex; align-items:center; gap:3px; background:var(--card); border:1px solid var(--line); border-radius:8px; padding:3px 5px; box-shadow:0 8px 20px -10px rgba(17,17,17,.25); }\n.er-lbl{ font-size:9.5px; color:var(--accent-ink); font-weight:700; font-family:Inter,\"Noto Sans KR\",sans-serif; padding:0 2px; }\n.er-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--bg-2); color:var(--ink); font:500 11px Inter,\"Noto Sans KR\",sans-serif; padding:2px 7px; border-radius:999px; white-space:nowrap; }\n.er-chip:hover{ background:var(--accent); color:#fff; border-color:transparent; }\n.entry-main{ display:flex; gap:14px; align-items:stretch; }\n.entry-main .eltab{ flex:1; min-width:0; }\n.recside{ flex:none; width:286px; border:1px solid var(--line); border-radius:12px; background:var(--card); display:flex; flex-direction:column; overflow:hidden; align-self:stretch; }\n.recside-empty{ flex:1; position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; padding:24px 18px; text-align:center; color:var(--ink-3); font-size:13px; line-height:1.6; }\n.rs-emoji{ font-size:28px; opacity:.7; }\n.rs-head{ padding:13px 16px 10px; border-bottom:1px solid var(--line-soft); background:var(--card-2); }\n.rs-head-top{ display:flex; align-items:flex-start; justify-content:space-between; gap:8px; }\n.rs-hide{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:24px; height:24px; border-radius:6px; display:grid; place-items:center; flex:none; }\n.rs-hide:hover{ background:var(--bg-2); color:var(--ink); }\n.rs-hide svg{ width:15px; height:15px; }\n.rs-hide-abs{ position:absolute; top:10px; right:10px; }\n.rs-toggle{ display:flex; gap:3px; margin-top:9px; background:var(--bg-2); border-radius:8px; padding:3px; }\n.rs-toggle button{ flex:1; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-2); font:500 11.5px Inter,\"Noto Sans KR\",sans-serif; padding:5px 4px; border-radius:6px; }\n.rs-toggle button.is-on{ background:var(--card); color:var(--ink); box-shadow:0 1px 0 rgba(17,17,17,.04); font-weight:600; }\n.recside-show{ flex:none; align-self:stretch; appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-2); writing-mode:vertical-rl; padding:10px 6px; border-radius:10px; font:500 12px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; }\n.recside-show:hover{ background:var(--card-2); color:var(--ink); }\n.rs-title{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:16px; color:var(--ink); }\n.rs-sub{ font-size:11px; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; margin-top:2px; }\n.rs-stats{ display:grid; grid-template-columns:repeat(3,1fr); border-bottom:1px solid var(--line-soft); }\n.rs-stat{ display:flex; flex-direction:column; align-items:center; gap:3px; padding:11px 6px; border-right:1px solid var(--line-soft); }\n.rs-stat:last-child{ border-right:0; }\n.rs-stat span{ font-size:10.5px; color:var(--ink-3); }\n.rs-stat b{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:14px; color:var(--ink); font-variant-numeric:tabular-nums; }\n.rs-stat:first-child b{ color:var(--accent-ink); }\n.rs-list{ flex:1; display:flex; flex-direction:column; overflow-y:auto; padding:6px; gap:4px; }\n.rs-row{ appearance:none; cursor:pointer; border:1px solid transparent; background:var(--card-2); border-radius:9px; padding:9px 11px; display:grid; grid-template-columns:1fr auto; grid-template-rows:auto auto; gap:2px 8px; text-align:left; transition:border-color .12s, background .12s; }\n.rs-row:hover{ border-color:var(--accent); background:color-mix(in oklab,var(--accent-soft) 40%,var(--card)); }\n.rs-date{ grid-row:1; font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; color:var(--ink-3); }\n.rs-partner{ grid-row:2; font-size:13px; font-weight:600; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.rs-price{ grid-column:2; grid-row:1 / 3; align-self:center; font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:15px; color:var(--accent-ink); font-variant-numeric:tabular-nums; }\n.rs-won{ font-size:10px; color:var(--ink-3); font-weight:400; margin-left:2px; }\n.rs-foot{ padding:8px 14px; border-top:1px solid var(--line-soft); font-size:11px; color:var(--ink-3); text-align:center; background:var(--card-2); }\n@media (max-width: 860px){ .entry-main{ flex-direction:column; } .recside{ width:auto; } }\n.el-namewrap{ position: relative; display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.el-codechip{ flex:none; margin-left:6px; padding:1px 6px; border-radius:6px; background: var(--accent-soft); color: var(--accent-ink); font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.el-namewrap .el-inp{ border-right: 0; padding-right: 26px; }\n.el-namewrap.is-nocode{ background: color-mix(in oklab, var(--bad, #d64545) 12%, transparent); box-shadow: inset 0 0 0 1.5px color-mix(in oklab, var(--bad, #d64545) 55%, transparent); border-radius: 6px; }\n.el-codechip-miss{ background: color-mix(in oklab, var(--bad, #d64545) 16%, transparent) !important; color: var(--bad, #d64545) !important; }\n.el-recos{\n  position: absolute; right: 4px; top: 50%; transform: translateY(-50%);\n  z-index: 15; display:flex; align-items:center; gap: 4px;\n  background: var(--card); border: 1px solid var(--line); border-radius: 8px;\n  padding: 4px 6px; box-shadow: 0 10px 24px -12px rgba(17,17,17,.25);\n}\n.entry-status-seg{ margin-right: 4px; }\n.entry-status-seg .seg-item:disabled{ opacity:.4; cursor:not-allowed; }\n.entry-status-note{ font-size:11px; color:#B4232A; font-weight:600; align-self:center; }\n.el-reco-lbl{ font-size: 10px; color: var(--accent-ink); font-weight: 700; font-family:Inter,\"Noto Sans KR\",sans-serif; padding: 0 2px; }\n.el-reco{\n  appearance:none; cursor:pointer; border:1px solid var(--line);\n  background: var(--bg-2); color: var(--ink);\n  font: 500 12px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 4px 9px; border-radius: 999px; white-space: nowrap;\n}\n.el-reco:hover{ background: var(--accent); color:#fff; border-color: transparent; }\n.el-codesearch{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  position:absolute; right: 4px; top: 50%; transform: translateY(-50%);\n  width: 24px; height: 24px; border-radius: 6px;\n  display:grid; place-items:center; color: var(--ink-3);\n}\n.el-codesearch:hover{ background: var(--bg-2); color: var(--ink); }\n.el-codesearch svg{ width: 15px; height: 15px; }\n.el-pop{\n  position: absolute; top: 100%; left: 0; z-index: 20;\n  min-width: 360px;\n  background: var(--card); border: 1px solid var(--line); border-radius: 10px;\n  box-shadow: 0 20px 40px -16px rgba(17,17,17,.25);\n  padding: 4px; margin-top: 2px;\n  max-height: 240px; overflow-y: auto;\n}\n.el-pop-opt{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  width: 100%; display:grid; grid-template-columns: 80px 1fr 60px 80px;\n  gap: 8px; align-items: center; text-align: left;\n  padding: 8px 10px; border-radius: 7px;\n  font-size: 13px; color: var(--ink-2);\n}\n.el-pop-opt:hover{ background: var(--card-2); }\n.ep-code{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12px; color: var(--ink-3); }\n.ep-name{ font-weight: 600; color: var(--ink); }\n.ep-spec{ font-size: 12px; color: var(--ink-3); }\n.ep-price{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12px; text-align: right; color: var(--accent-ink); }\n.el-cell{\n  display:flex; align-items:center; justify-content: flex-end; padding: 0 10px;\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--accent-ink);\n  font-variant-numeric: tabular-nums; border-right: 1px solid var(--line-soft);\n}\n.el-vat{ cursor: pointer; color: var(--ink-2); }\n.el-vat-wrap{ display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.el-vat-inp{ width:100%; text-align:right; }\n.el-vat:hover{ background: var(--bg-2); }\n.vat-free{ font-size: 11px; color: var(--ink-3); background: rgba(17,17,17,.06); padding: 2px 7px; border-radius: 999px; }\n.eltab-addzone{\n  appearance:none; cursor:pointer; border:0;\n  width: 100%; padding: 11px 10px; text-align: center;\n  background: var(--bg-2); color: var(--ink-3);\n  font: 500 12.5px Inter,\"Noto Sans KR\",sans-serif;\n  border-bottom: 1px solid var(--line-soft);\n  border-top: 1px dashed var(--line);\n}\n.eltab-addzone:hover{ background: color-mix(in oklab, var(--accent-soft) 40%, var(--bg-2)); color: var(--accent-ink); }\n.rowsel-bar{ display:flex; align-items:center; gap:8px; padding:8px 12px; background:var(--accent-soft); border-bottom:1px solid var(--line); }\n.rowsel-cnt{ font-size:12.5px; font-weight:600; color:var(--accent-ink); margin-right:4px; }\n.eltab-row.row-sel{ background: color-mix(in oklab, var(--accent-soft) 55%, transparent); }\n.eltab-row.row-reco{ background: rgba(17,17,17,.05); }\n.eltab-row.row-reco .el-unit,\n.eltab-row.row-reco .el-price-wrap,\n.eltab-row.row-reco .el-supply,\n.eltab-row.row-reco .el-vat-wrap,\n.eltab-row.row-reco .el-memo-wrap,\n.eltab-row.row-reco .el-cell.el-cust,\n.eltab-row.row-reco .el-cust-inp{ filter: blur(2.5px); opacity:.5; pointer-events:none; user-select:none; }\n.eltab-foot{ background: var(--card-2); }\n.eltab-foot > div{ display:flex; align-items:center; padding: 11px 10px; font: 700 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); border-right: 1px solid var(--line-soft); }\n.eltab-foot > div:last-child{ border-right: 0; }\n.eltab-foot .is-right{ justify-content: flex-end; }\n.eltab-foot .el-memo{ color: var(--accent-ink); }\n/* \uC5F4 \uC138\uB85C \uAD6C\uBD84\uC120 \uD1B5\uC77C \u2014 \uD5E4\uB354\xB7\uBCF8\uBB38\xB7\uD569\uACC4 \uB3D9\uC77C \uC815\uB82C */\n.eltab-row > *{ border-left: 0 !important; border-right: 1px solid var(--line-soft) !important; }\n.eltab-row > *:last-child{ border-right: 0 !important; }\n.eltab-row > * .el-inp, .eltab-row > * .el-recos{ border-right: 0 !important; }\n\n/* search field (\uAC70\uB798\uCC98/\uB2F4\uB2F9\uC790) */\n.srch{ position: relative; }\n.srch-input{\n  display:flex; align-items:center;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 10px;\n  height: 40px; overflow: hidden;\n}\n.srch-input:focus-within{ background:#fff; border-color: var(--ink); }\n.srch-input input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  height:100%; padding: 0 12px; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.srch-input input::placeholder{ color: rgba(17,17,17,.3); font-weight: 400; }\n.srch-code{ flex:none; margin: 0 4px 0 10px; padding:2px 8px; border-radius:999px; background: var(--accent-soft); color: var(--accent-ink); font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n/* \uC218\uC9D1\uB41C(\uCE74\uD1A1\xB7\uBB38\uC790\xB7\uC0AC\uC9C4) \uC804\uD45C \u2014 \uD655\uC778\uD544\uC694 \xB7 \uB204\uB77D \uD45C\uC2DC, \uC6D0\uBB38 */\n.nm-chk-tags{ display:inline-flex; gap:4px; margin-left:6px; vertical-align:middle; }\n.nm-chk-tag{ display:inline-flex; align-items:center; height:20px; padding:0 7px; border-radius:6px; background:#FFF4DB; color:#8A5A00; font:600 11px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.nm-miss-tag{ display:inline-flex; align-items:center; height:20px; padding:0 7px; border-radius:6px; background:#FDECEC; color:#B42318; font:600 11px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; cursor:help; }\n.modal-entry .nm-miss, .modal-entry .fld.nm-miss .fld-input, .modal-entry .fld.nm-miss .srch-input{ box-shadow:0 0 0 2px rgba(220,60,50,.55) !important; border-radius:6px; }\n.nm-src{ margin:0 0 14px; border:1px solid #F1E2B8; background:#FFFBF0; border-radius:12px; padding:10px 12px; }\n.nm-src-h{ display:flex; align-items:center; gap:8px; font-size:12.5px; color:var(--ink-2); }\n.nm-src-h .nm-chk-tag, .nm-src-h .nm-miss-tag{ margin:0; }\n.nm-src-body{ display:flex; gap:12px; margin-top:8px; align-items:flex-start; }\n.nm-src-text{ flex:1; min-width:0; margin:0; max-height:140px; overflow:auto; white-space:pre-wrap; font:13px/1.55 Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); background:#fff; border:1px solid var(--line); border-radius:8px; padding:8px 10px; }\n.nm-src-img img{ display:block; max-width:180px; max-height:140px; border-radius:8px; border:1px solid var(--line); object-fit:cover; }\n.nm-src-cell{ color:var(--ink-2); font-size:13px; }\n.nm-src-cell em{ font-style:normal; font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; color:#8A5A00; background:#FFF4DB; border-radius:5px; padding:1px 5px; margin-right:6px; }\n/* \uD654\uBA74 \uC124\uC815 = \uBCC4\uB3C4 \uCC3D */\n.nm-cfg-ghost{ position:fixed; z-index:0; pointer-events:none; user-select:none; }\n.nm-cfg-ghost > .modal-entry{ transform:none !important; width:100% !important; height:100%; max-height:none; margin:0; }\n.nm-cfgwin-scrim{ position:fixed; inset:0; background:rgba(17,17,17,.22); z-index:1; pointer-events:none; }\n.modal-entry.is-cfgwin{ box-shadow:0 0 0 2px #111, 0 28px 70px rgba(0,0,0,.35); position:relative; z-index:2; }\n.modal-entry.is-cfgwin > .modal-head{ background:#111; color:#fff; border-radius:inherit; border-bottom-left-radius:0; border-bottom-right-radius:0; }\n.modal-entry.is-cfgwin > .modal-head .modal-title{ color:#fff; display:flex; align-items:center; gap:10px; }\n.modal-entry.is-cfgwin > .modal-head .modal-close, .modal-entry.is-cfgwin > .modal-head .win-tool{ color:#fff; }\n.nm-cfgwin-view{ font:600 12px Inter,\"Noto Sans KR\",sans-serif; background:rgba(255,255,255,.16); color:#fff; border-radius:7px; padding:3px 9px; }\n.nm-cfgwin-foot{ background:var(--bg-2); }\n.enter-cfg-bottom{ margin-top:12px; }\n.modal-entry.is-cfgwin > .modal-head .win-tool{ background:transparent; border-color:rgba(255,255,255,.35); }\n/* \uC0C1\uB2E8 \uADF8\uB8F9\uD615 \uCE78 \u2014 \uAC70\uB798\uCC98\xB7\uB2F4\uB2F9\uC790 \uCE78\uACFC \uAC19\uC740 \uB3CB\uBCF4\uAE30 \uBAA8\uC591 */\n.modal-entry .fld .cc-lookup-btn{ border:0; background:transparent; right:10px; color:var(--ink-3); }\n.modal-entry .fld .cc-lookup .fld-input{ padding-right:40px; }\n.modal-entry .fld .cc-lookup-btn svg{ width:18px !important; height:18px !important; }\n.srch-btn{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  width: 38px; height: 100%; display:grid; place-items:center; color: var(--ink-3); flex:none;\n}\n.srch-btn:hover{ color: var(--ink); }\n.srch-btn svg{ width: 18px; height: 18px; }\n.srch-pop{\n  position: absolute; top: 100%; left: 0; right: 0; z-index: 20;\n  background: var(--card); border: 1px solid var(--line); border-radius: 10px;\n  box-shadow: 0 20px 40px -16px rgba(17,17,17,.25);\n  padding: 4px; margin-top: 4px; max-height: 220px; overflow-y: auto;\n}\n.srch-opt{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  width: 100%; text-align: left; padding: 9px 12px; border-radius: 7px;\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink-2);\n}\n.srch-opt:hover, .srch-opt.is-hi{ background: var(--card-2); color: var(--ink); }\n\n/* picker overlay (\uAC70\uB798\uCC98/\uD488\uBAA9 \uAC80\uC0C9 \uD31D\uC5C5) */\n.pick-root{ position: fixed; inset: 0; z-index: 70; display: grid; place-items: center; padding: 24px; }\n.pick-scrim{ position: absolute; inset: 0; background: rgba(17,17,17,.5); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); }\n.pick-box{\n  position: relative; width: min(540px, 100%); max-height: 70vh;\n  background: var(--card); border: 1px solid var(--line); border-radius: 16px;\n  box-shadow: 0 40px 80px -20px rgba(17,17,17,.4);\n  display: flex; flex-direction: column; overflow: hidden;\n  animation: modalIn .2s cubic-bezier(.2,.7,.3,1);\n}\n.pick-head{ display:flex; align-items:center; justify-content:space-between; padding: 16px 20px 12px; border-bottom: 1px solid var(--line-soft); }\n.pick-head h3{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 18px; margin: 0; }\n.pick-search{ display:flex; align-items:center; gap: 10px; padding: 12px 20px; border-bottom: 1px solid var(--line-soft); }\n.pick-ico{ width: 20px; height: 20px; color: var(--ink-3); display:grid; place-items:center; }\n.pick-ico svg{ width: 20px; height: 20px; }\n.pick-search input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  font: 500 15px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.pick-list{ overflow-y: auto; flex:1; padding: 6px; }\n.pick-empty{ padding: 30px; text-align: center; color: var(--ink-3); font-size: 13.5px; }\n.pick-opt{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  width: 100%; display:grid; grid-template-columns: 90px 1fr auto auto; gap: 10px;\n  align-items: center; text-align: left; padding: 11px 12px; border-radius: 9px;\n  font-size: 14px; color: var(--ink-2);\n}\n.pick-opt:hover, .pick-opt.is-hi{ background: var(--card-2); }\n.pick-opt .po-code{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12px; color: var(--ink-3); }\n.pick-opt .po-name{ font-weight: 600; color: var(--ink); }\n.pick-opt .po-spec{ font-size: 12.5px; color: var(--ink-3); }\n.pick-opt .po-price{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12.5px; color: var(--accent-ink); }\n.pick-foot{ padding: 10px 20px; border-top: 1px solid var(--line-soft); background: var(--card-2); font-size: 11.5px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.entry-total{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 700; font-size: 17px; color: var(--accent-ink); }\n.date3{ display:flex; align-items:center; gap: 6px; }\n.date-slash{ color: var(--ink-3); }\n.date-sel{\n  appearance:none; outline:0; cursor:pointer;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 9px;\n  height: 40px; padding: 0 24px 0 12px;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M6 9l6 6 6-6' stroke='%238B8273' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E\");\n  background-repeat: no-repeat; background-position: right 7px center;\n}\n.date-sel:focus{ background-color:#fff; border-color: var(--ink); }\n.date-day{ background-color:#F3F3F3; border-color: color-mix(in oklab, var(--accent) 40%, transparent); }\n.date-txt{\n  appearance:none; outline:0;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 9px;\n  height: 40px; width: 52px; padding: 0 8px; text-align:center;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  transition: border-color .15s, background .15s;\n}\n.date-txt-y{ width: 68px; }\n.date-txt::placeholder{ color: rgba(17,17,17,.3); }\n.date-txt:focus{ background-color:#fff; border-color: var(--ink); }\ninput.date-day{ background-color:#F3F3F3; border-color: color-mix(in oklab, var(--accent) 40%, transparent); }\n.date-cal{\n  appearance:none; cursor:pointer; border: 1px solid var(--line); background: var(--card);\n  width: 40px; height: 40px; border-radius: 9px; display:grid; place-items:center; color: var(--ink-2); flex:none;\n}\n.date-cal:hover{ background: var(--card-2); color: var(--ink); }\n.date-cal svg{ width: 18px; height: 18px; }\n.date-native{ width: 0; height: 0; padding: 0; border: 0; opacity: 0; position: absolute; pointer-events: none; }\n\n/* picker table */\n.pick-box-lg{ width: min(680px, 100%); }\n.pick-table{ display:flex; flex-direction:column; overflow:hidden; flex:1; min-height: 0; }\n.pick-trow{ display:grid; align-items:center; gap: 10px; padding: 9px 16px; }\n.pick-thead{ background: var(--card-2); border-bottom: 1px solid var(--line); font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing:0; color: var(--ink-3); }\n.pick-tbody{ overflow-y: auto; flex:1; }\n.pick-opt{ appearance:none; cursor:pointer; border:0; background:transparent; width:100%; text-align:left; border-bottom: 1px solid var(--line-soft); font-size: 13.5px; color: var(--ink-2); }\n.pick-opt:hover, .pick-opt.is-hi{ background: var(--card-2); }\n.pk-cell{ min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pk-cell.is-right{ text-align: right; justify-self: end; }\n.pk-cell.is-strong{ font-weight: 600; color: var(--ink); }\n.pk-cell.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12.5px; }\n.pick-foot{ display:flex; align-items:center; justify-content:space-between; gap: 12px; }\n.pick-foot-cnt{ font-size: 11.5px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.pick-new{\n  appearance:none; cursor:pointer; border:0;\n  background: var(--accent); color:#fff; font: 600 13px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 8px 16px; border-radius: 9px;\n}\n.pick-new:hover{ background: color-mix(in oklab, var(--accent) 88%, black); }\n.pick-foot .pick-new-l{ flex:none; }\n.pick-foot .pick-foot-cnt{ margin-right:auto; }\n.pick-apply{ appearance:none; cursor:pointer; flex:none; border:0; background: var(--accent); color:#fff; font: 600 13px Inter,\"Noto Sans KR\",sans-serif; padding: 8px 18px; border-radius: 9px; }\n.pick-apply:disabled{ opacity:.35; cursor:default; }\n.pick-new.pick-new-l{ background: var(--card); color: var(--ink); border:1px solid var(--line); }\n.pick-new.pick-new-l:hover{ background: var(--bg-2); }\n.pk-chk{ display:flex; align-items:center; justify-content:center; cursor:pointer; }\n.pick-opt.is-sel{ background: color-mix(in oklab, var(--accent) 7%, transparent); }\n.pick-selcnt{ color: var(--ink); font-weight:600; }\n.modal-newitem{ width: min(560px, 100%); }\n.ni-body{ padding: 20px 26px 8px; }\n.ni-wide{ width: min(780px, 96vw); max-width: none; }\n.ni-full{ padding: 18px 26px 6px; max-height: 62vh; overflow-y: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; }\n.ni-full .fset{ border: 1px solid var(--line-soft); border-radius: 12px; padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 12px; min-width: 0; }\n.ni-full .fset-wide{ grid-column: 1 / -1; }\n.fset-h{ font: 600 11px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform: uppercase; color: var(--ink-3); margin: 0; }\n.fset-grid{ display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 14px; }\n.fld-area{ appearance: none; outline: 0; width: 100%; background: var(--bg-2); border: 1px solid transparent; border-radius: 10px; padding: 10px 12px; font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); resize: vertical; }\n.fld-area:focus{ background: #fff; border-color: var(--ink); }\n.margin-display{ display: flex; align-items: center; min-height: 38px; padding: 0 12px; border-radius: 10px; background: var(--bg-2); font: 500 13px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink-2); }\n.margin-display.is-warn{ color: var(--bad); background: #FBEAE5; }\n\n.ni-grid{ display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px 16px; }\n.entry-sub{ font-size: 12px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.el-reco-map{ background: color-mix(in oklab, var(--accent) 14%, var(--card)); border-color: color-mix(in oklab, var(--accent) 40%, transparent); color: var(--accent-ink); font-weight: 600; }\n.el-reco-spec{ margin-left:5px; font-size:10.5px; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.el-reco-map:hover{ background: var(--accent); color: #fff; border-color: transparent; }\n\n/* \uAC70\uB798\uCC98\uBCC4 \uC790\uC8FC \uC4F0\uB294 \uD488\uBAA9 \uB9E4\uD551 \uBAA8\uB2EC */\n.modal-map{ width: min(900px, 100%); }\n.nm-maplist{ border-radius:10px; }\n.nm-maplist .t-row{ cursor:default; }\n.nm-map-eq{ color:var(--ink-3); text-align:center; font-weight:600; }\n.nm-map-code{ font:500 11.5px \"JetBrains Mono\",monospace; color:var(--ink-2); background:var(--bg-2); border-radius:5px; padding:1px 6px; margin-right:6px; }\n.nm-map-empty .tc{ grid-column:1 / -1; text-align:center; color:var(--ink-3); padding:18px 0; font-size:13px; }\n.map-search{\n  margin: 0 26px; display:flex; align-items:center; gap:10px;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 10px;\n  padding: 0 14px; height: 42px; flex: none;\n}\n.map-search:focus-within{ background:#fff; border-color: var(--ink); }\n.map-search input{ flex:1; appearance:none; border:0; outline:0; background:transparent; height:100%; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); }\n.map-search .ls-icon{ width:18px; height:18px; color: var(--ink-3); }\n.map-body{ padding: 16px 26px 8px; overflow-y: auto; flex: 1; display:flex; flex-direction:column; gap: 18px; }\n.map-empty{ padding: 50px 20px; text-align:center; color: var(--ink-2); font-size: 14px; line-height: 1.7; }\n.map-empty-sub{ font-size: 12.5px; color: var(--ink-3); }\n.map-empty b{ color: var(--accent-ink); }\n.map-group-h{ display:flex; align-items:center; gap: 8px; margin-bottom: 8px; }\n.mg-partner{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 15px; color: var(--ink); }\n.mg-cnt{ font-size: 11px; color: var(--ink-3); background: var(--bg-2); padding: 2px 8px; border-radius: 999px; }\n.map-list{ display:flex; flex-direction:column; gap: 4px; }\n.map-table{ display:flex; flex-direction:column; }\n.map-trow{ display:grid; grid-template-columns: minmax(90px,1fr) minmax(110px,1.2fr) minmax(110px,1.2fr) 80px 60px 30px; align-items:center; gap:10px; padding: 8px 10px; border-bottom: 1px solid var(--line-soft); font-size: 13px; }\n.map-thead{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing:0; color: var(--ink-3); background: var(--card-2); border-radius: 8px; position: sticky; top: 0; }\n.map-group-row{ display:flex; align-items:center; gap: 8px; padding: 12px 10px 4px; }\n.mt-partner{ color: var(--ink-2); }\n.mt-raw{ font-weight: 600; color: var(--ink); }\n.mt-name{ color: var(--ink); }\n.mt-spec, .mt-unit{ color: var(--ink-3); font-size: 12.5px; }\n.map-del{ appearance:none; cursor:pointer; border:0; background:transparent; color: var(--ink-3); width: 26px; height: 26px; border-radius: 6px; display:grid; place-items:center; flex:none; }\n.map-del:hover{ background: var(--bg-2); color: var(--bad); }\n.map-del svg{ width: 15px; height: 15px; }\n.fset-err{ font-size: 12.5px; color: var(--bad); }\n.btn-kbd{\n  display:inline-grid; place-items:center; min-width: 22px; height: 18px; padding: 0 5px;\n  margin-left: 7px; border-radius: 5px;\n  background: rgba(255,255,255,.22); border: 1px solid rgba(255,255,255,.28);\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing: .02em;\n}\n.modal-sub b{ color: var(--ink); font-weight: 600; }\n\n/* responsive */\n@media (max-width: 1200px){ .kpis{ grid-template-columns: repeat(2, 1fr); } }\n@media (max-width: 880px){\n  .layout{ grid-template-columns: 72px 1fr; }\n  .kpis{ grid-template-columns: 1fr; }\n  .detail-meta{ grid-template-columns: 1fr; }\n  .entry-grid{ grid-template-columns: 1fr; }\n}\n";
(function injectCss() {
  if (document.getElementById('sales-css')) return;
  var s = document.createElement('style');
  s.id = 'sales-css';
  s.textContent = css;
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App, null));