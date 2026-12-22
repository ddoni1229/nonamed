"use strict";

var _excluded = ["isNew"];
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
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
var TWEAK_DEFAULTS = {
  "density": "여유"
};
var I = {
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
  trend: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M3 17l5-5 4 3 6-7M14 8h6v6",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  receipt: React.createElement("svg", {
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
  })),
  print: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M7 8V3h10v5M7 18H5a1 1 0 01-1-1v-6a1 1 0 011-1h14a1 1 0 011 1v6a1 1 0 01-1 1h-2M7 14h10v7H7v-7z",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  })),
  send: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M4 11l16-7-7 16-2-7-7-2z",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinejoin: "round"
  }))
};
var TODAY = new Date().toISOString().slice(0, 10);
var CASH_DFLT_RANGE = function () {
  var back = 3;
  try {
    var v = JSON.parse(localStorage.getItem("nonamed.cash.defaultRange.v1"));
    if (v && v.back != null) back = v.back;
  } catch (e) {}
  var d = new Date(TODAY);
  d.setMonth(d.getMonth() - back);
  return {
    from: d.toISOString().slice(0, 10),
    to: TODAY
  };
}();
var PERIOD_OPTIONS = ["기본", "금일", "전일", "다음일", "이번주", "다음주"];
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
var fmt = function fmt(n) {
  return Number(n || 0).toLocaleString("ko-KR");
};
var FILTER_TABS = ["전체", "입금", "출금"];
var pcolor = function pcolor(n) {
  return ["#C9A678", "#A88471", "#7B6D85", "#3D4A66", "#5B7C5A", "#B58860"][(n || " ").charCodeAt(0) % 6];
};
var CASH_SEED = [{
  id: "C-26-0011",
  date: "2026-06-04",
  kind: "입금",
  partner: "한양식자재",
  amount: 1200000,
  memo: "5월분 수금",
  source: "문자"
}, {
  id: "C-26-0010",
  date: "2026-06-03",
  kind: "출금",
  partner: "송파유통",
  amount: 640000,
  memo: "매입대금 지급",
  source: "직접"
}, {
  id: "C-26-0009",
  date: "2026-06-02",
  kind: "입금",
  partner: "동대문푸드",
  amount: 355000,
  memo: "입금",
  source: "문자"
}, {
  id: "C-26-0008",
  date: "2026-06-01",
  kind: "출금",
  partner: "마포정육점",
  amount: 980000,
  memo: "정산 지급",
  source: "직접"
}, {
  id: "C-26-0007",
  date: "2026-05-31",
  kind: "입금",
  partner: "종로식자재마트",
  amount: 1284000,
  memo: "주문 결제",
  source: "문자"
}, {
  id: "C-26-0006",
  date: "2026-05-30",
  kind: "출금",
  partner: "성수냉동",
  amount: 96000,
  memo: "운송비 포함",
  source: "직접"
}];
CASH_SEED.length = 0;
var CASH_LS = "hana.cash.records.v1";
var ACCOUNT_MASTER = [{
  code: "101",
  name: "현금"
}, {
  code: "103",
  name: "보통예금"
}, {
  code: "108",
  name: "외상매출금"
}, {
  code: "110",
  name: "받을어음"
}, {
  code: "146",
  name: "상품"
}, {
  code: "251",
  name: "외상매입금"
}, {
  code: "253",
  name: "미지급금"
}, {
  code: "401",
  name: "상품매출"
}, {
  code: "811",
  name: "복리후생비"
}, {
  code: "812",
  name: "여비교통비"
}, {
  code: "813",
  name: "접대비"
}, {
  code: "821",
  name: "보험료"
}, {
  code: "831",
  name: "수수료비용"
}, {
  code: "901",
  name: "이자수익"
}];
var CASH_ENTRY_COLS = [{
  key: "gubun",
  label: "구분",
  width: "56px"
}, {
  key: "acode",
  label: "계정코드",
  width: "minmax(100px,0.6fr)"
}, {
  key: "acct",
  label: "계정명",
  width: "minmax(110px,1fr)"
}, {
  key: "pcode",
  label: "거래처코드",
  width: "minmax(100px,0.6fr)"
}, {
  key: "partner",
  label: "거래처명",
  width: "minmax(130px,1.2fr)"
}, {
  key: "debit",
  label: "차변",
  width: "minmax(88px,0.8fr)"
}, {
  key: "credit",
  label: "대변",
  width: "minmax(88px,0.8fr)"
}, {
  key: "memo",
  label: "적요",
  width: "minmax(100px,1fr)"
}, {
  key: "account",
  label: "계정과목",
  width: "minmax(110px,1fr)"
}, {
  key: "jrpartner",
  label: "차대변 거래처",
  width: "minmax(110px,0.9fr)"
}];
var CASH_ENTRY_DEFAULT = ["gubun", "acode", "acct", "pcode", "partner", "debit", "credit", "memo"];
var PARTNER_MASTER = [{
  code: "P-001",
  name: "한양식자재",
  ceo: "이한양",
  phone: "02-555-1241",
  region: "강남구",
  bank: "국민은행 445601-01-2234"
}, {
  code: "P-002",
  name: "송파유통",
  ceo: "김송파",
  phone: "02-411-3320",
  region: "송파구",
  bank: "농협 301-0221-8845-11"
}, {
  code: "P-003",
  name: "동대문푸드",
  ceo: "정대문",
  phone: "02-967-2002",
  region: "동대문구",
  bank: "신한은행 110-442-556677"
}, {
  code: "P-004",
  name: "마포정육점",
  ceo: "강마포",
  phone: "02-322-7700",
  region: "마포구",
  bank: "기업은행 034-556677-01-019"
}, {
  code: "P-005",
  name: "성수냉동",
  ceo: "오성수",
  phone: "02-488-1820",
  region: "성동구",
  bank: "국민은행 812101-04-1123"
}, {
  code: "P-006",
  name: "종로식자재마트",
  ceo: "한종로",
  phone: "02-733-5050",
  region: "종로구",
  bank: "우리은행 1002-334-556677"
}, {
  code: "P-007",
  name: "강서물산",
  ceo: "문강서",
  phone: "02-655-4100",
  region: "강서구",
  bank: "하나은행 278-910042-33307"
}, {
  code: "P-008",
  name: "광진수산",
  ceo: "권광진",
  phone: "02-454-9912",
  region: "광진구",
  bank: "농협 351-1102-4456-83"
}];
(function syncCashPartners() {
  var apply = function apply() {
    if (localStorage.getItem(NM_LIST_KEY.거래처) == null) return;
    _callSpread(PARTNER_MASTER.splice, PARTNER_MASTER, [0, PARTNER_MASTER.length].concat(_toConsumableArray(partnerPickerItems())));
  };
  apply();
  window.addEventListener("nonamed:list", apply);
  window.addEventListener("storage", apply);
  window.addEventListener("focus", apply);
})();
function PickerOverlay(_ref) {
  var title = _ref.title,
    items = _ref.items,
    fields = _ref.fields,
    columns = _ref.columns,
    initialQuery = _ref.initialQuery,
    onPick = _ref.onPick,
    onNew = _ref.onNew,
    onClose = _ref.onClose;
  var _useState = useState(initialQuery || ""),
    _useState2 = _slicedToArray(_useState, 2),
    q = _useState2[0],
    setQ = _useState2[1];
  var _useState3 = useState(initialQuery || ""),
    _useState4 = _slicedToArray(_useState3, 2),
    aq = _useState4[0],
    setAq = _useState4[1];
  var _useState5 = useState(0),
    _useState6 = _slicedToArray(_useState5, 2),
    hi = _useState6[0],
    setHi = _useState6[1];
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
  var pl = pg.paged;
  useEffect(function () {
    setHi(0);
  }, [pg.page]);
  useEffect(function () {
    setHi(0);
  }, [aq]);
  var tmpl = columns.map(function (c) {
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
        if (pl[hi]) onPick(pl[hi]);
      } else if (e.key === "F2") {
        e.preventDefault();
        onNew && onNew();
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
  }, columns.map(function (c) {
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
      key: it.code || it.name,
      type: "button",
      className: "pick-trow pick-opt ".concat(i === hi ? "is-hi" : ""),
      style: {
        gridTemplateColumns: tmpl
      },
      onMouseEnter: function onMouseEnter() {
        return setHi(i);
      },
      onClick: function onClick() {
        return onPick(it);
      }
    }, columns.map(function (c) {
      var _it$c$key;
      return React.createElement("div", {
        key: c.key,
        className: "pk-cell ".concat(c.align === "right" ? "is-right" : "", " ").concat(c.strong ? "is-strong" : "", " ").concat(c.mono ? "is-mono" : "")
      }, (_it$c$key = it[c.key]) !== null && _it$c$key !== void 0 ? _it$c$key : "—");
    }));
  }))), React.createElement("footer", {
    className: "pick-foot"
  }, React.createElement(NmPager, {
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
  }, list.length, "\uAC74 \xB7 \u2191\u2193 \uC774\uB3D9 \xB7 Enter \uC120\uD0DD", onNew ? " · F2 신규" : ""), onNew ? React.createElement("button", {
    type: "button",
    className: "pick-new",
    onClick: onNew
  }, "+ \uC2E0\uADDC ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F2")) : null)));
}
function loadCash() {
  try {
    var saved = JSON.parse(localStorage.getItem(CASH_LS)) || [];
    var seen = new Set();
    return [].concat(_toConsumableArray(saved), _toConsumableArray(CASH_SEED)).filter(function (r) {
      if (!r.id || seen.has(r.id)) return false;
      seen.add(r.id);
      return true;
    });
  } catch (e) {
    return CASH_SEED;
  }
}
function persistCash(records) {
  try {
    localStorage.setItem(CASH_LS, JSON.stringify(records.filter(function (r) {
      return r.manual;
    }).map(function (_ref2) {
      var isNew = _ref2.isNew,
        r = _objectWithoutProperties(_ref2, _excluded);
      return r;
    })));
    window.dispatchEvent(new CustomEvent("nonamed:cash"));
  } catch (e) {}
}
function cashJournal(r) {
  var ls = r.lines && r.lines.length ? r.lines : [r];
  var out = [];
  ls.forEach(function (l) {
    var bank = l.acct || r.acct || "보통예금";
    var acc = l.account || (l.kind === "입금" ? "외상매출금" : "외상매입금");
    var nm = acc + (l.partner ? " (".concat(l.partner, ")") : "");
    var g = l.gubun || (l.kind === "입금" ? "입금" : "지급");
    if (g === "입금") out.push({
      side: "차변",
      name: bank,
      amt: l.amount
    }, {
      side: "대변",
      name: nm,
      amt: l.amount
    });else if (g === "지급") out.push({
      side: "차변",
      name: nm,
      amt: l.amount
    }, {
      side: "대변",
      name: bank,
      amt: l.amount
    });else if (g === "차변") out.push({
      side: "차변",
      name: nm,
      amt: l.amount
    });else out.push({
      side: "대변",
      name: nm,
      amt: l.amount
    });
  });
  return out;
}
function nextCashId(records) {
  var n = records.reduce(function (m, r) {
    var x = Number((r.id || "").split("-")[2]);
    return x > m ? x : m;
  }, 0);
  return "C-26-" + String(n + 1).padStart(4, "0");
}
var CASH_RULES_KEY = "nonamed.cash.rules.v1";
function cashRules() {
  try {
    var v = JSON.parse(localStorage.getItem(CASH_RULES_KEY));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
function cashRuleFor(text, gubun, rules) {
  var t = String(text || "").toLowerCase();
  if (!t) return null;
  return (rules || cashRules()).find(function (r) {
    return r && !r.off && r.text && r.account && t.includes(String(r.text).toLowerCase()) && (!r.gubun || r.gubun === gubun);
  }) || null;
}
function cashRuleTitle(r) {
  return r.name || (r.text || "…") + " → " + (r.account || "…");
}
function cashRuleLine(r) {
  return "적요에 '" + (r.text || "") + "' 포함" + (r.gubun ? " · " + r.gubun : "") + " 이면 계정과목=" + (r.account || "");
}
function CashRulesModal(_ref3) {
  var rules = _ref3.rules,
    onSave = _ref3.onSave,
    onClose = _ref3.onClose;
  var _useState7 = useState(function () {
      return (rules || []).map(function (r) {
        return _objectSpread({}, r);
      });
    }),
    _useState8 = _slicedToArray(_useState7, 2),
    list = _useState8[0],
    setList = _useState8[1];
  var _useState9 = useState(null),
    _useState0 = _slicedToArray(_useState9, 2),
    selId = _useState0[0],
    setSelId = _useState0[1];
  var _useState1 = useState(null),
    _useState10 = _slicedToArray(_useState1, 2),
    draft = _useState10[0],
    setDraft = _useState10[1];
  var commit = function commit(ls) {
    setList(ls);
    onSave(ls);
  };
  var select = function select(r) {
    setSelId(r.id);
    setDraft(_objectSpread({}, r));
  };
  var startNew = function startNew() {
    var r = {
      id: "r" + Date.now().toString(36),
      text: "",
      gubun: "",
      account: "",
      accountCode: ""
    };
    setSelId(r.id);
    setDraft(r);
  };
  var upd = function upd(p) {
    return setDraft(function (d) {
      return _objectSpread(_objectSpread({}, d), p);
    });
  };
  var save = function save() {
    if (!draft) return;
    var r = _objectSpread(_objectSpread({}, draft), {}, {
      text: String(draft.text || "").trim()
    });
    if (!r.text || !r.account) {
      showToast("적요 글자와 계정과목을 넣어 주세요");
      return;
    }
    var ls = list.some(function (x) {
      return x.id === r.id;
    }) ? list.map(function (x) {
      return x.id === r.id ? r : x;
    }) : [].concat(_toConsumableArray(list), [r]);
    commit(ls);
    setDraft(r);
    showToast("분류 규칙을 저장했습니다");
  };
  var del = function del(id) {
    var ls = list.filter(function (x) {
      return x.id !== id;
    });
    commit(ls);
    if (selId === id) {
      setSelId(null);
      setDraft(null);
    }
  };
  var toggle = function toggle(id) {
    return commit(list.map(function (x) {
      return x.id === id ? _objectSpread(_objectSpread({}, x), {}, {
        off: !x.off
      }) : x;
    }));
  };
  useEffect(function () {
    if (!list.length) startNew();else select(list[0]);
  }, []);
  useEffect(function () {
    var f = function f(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", f, true);
    return function () {
      return window.removeEventListener("keydown", f, true);
    };
  }, []);
  return ReactDOM.createPortal(React.createElement("div", {
    className: "mc-root",
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) onClose();
    }
  }, React.createElement("div", {
    className: "mc",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "\uBD84\uB958 \uADDC\uCE59"
  }, React.createElement("header", {
    className: "mc-head"
  }, React.createElement("h3", null, "\uBD84\uB958 \uADDC\uCE59"), React.createElement("button", {
    type: "button",
    className: "mc-new",
    onClick: startNew
  }, "+ \uC0C8 \uADDC\uCE59"), React.createElement("button", {
    type: "button",
    className: "mc-x",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }, "\u2715")), React.createElement("div", {
    className: "mc-body"
  }, React.createElement("div", {
    className: "mc-list"
  }, list.length ? list.map(function (r, ri) {
    return React.createElement("div", {
      key: r.id,
      className: "mc-item" + (selId === r.id ? " is-on" : "") + (r.off ? " is-off" : ""),
      onClick: function onClick() {
        return select(r);
      }
    }, React.createElement("b", null, React.createElement("span", {
      className: "mc-rank"
    }, ri + 1), cashRuleTitle(r), r.off ? React.createElement("span", {
      className: "mc-offtag"
    }, "\uC911\uB2E8") : null), React.createElement("span", {
      className: "mc-line"
    }, cashRuleLine(r)), React.createElement("span", {
      className: "mc-ops"
    }, React.createElement("button", {
      type: "button",
      className: "mc-op",
      onClick: function onClick(e) {
        e.stopPropagation();
        toggle(r.id);
      }
    }, r.off ? "다시 사용" : "중단"), React.createElement("button", {
      type: "button",
      className: "mc-op mc-op-del",
      onClick: function onClick(e) {
        e.stopPropagation();
        del(r.id);
      }
    }, "\uC0AD\uC81C")));
  }) : React.createElement("div", {
    className: "mc-empty"
  }, "\uC544\uC9C1 \uADDC\uCE59\uC774 \uC5C6\uC2B5\uB2C8\uB2E4")), React.createElement("div", {
    className: "mc-edit"
  }, !draft ? React.createElement("div", {
    className: "mc-empty mc-empty-lg"
  }) : React.createElement(React.Fragment, null, React.createElement("div", {
    className: "mc-f"
  }, React.createElement("span", null, "\uC870\uAC74"), React.createElement("div", {
    className: "mc-conds"
  }, React.createElement("div", {
    className: "mc-cond"
  }, React.createElement("span", {
    className: "mc-chip"
  }, "\uC801\uC694\xB7\uBB38\uC790"), React.createElement("select", {
    className: "mc-subsel",
    value: "has",
    onChange: function onChange() {}
  }, React.createElement("option", {
    value: "has"
  }, "\uD3EC\uD568")), React.createElement("input", {
    className: "mc-val",
    style: {
      flex: 1,
      minWidth: 0,
      height: 38,
      border: "1px solid var(--line)",
      borderRadius: 8,
      padding: "0 12px",
      font: "inherit",
      background: "#fff"
    },
    value: draft.text || "",
    autoFocus: true,
    onChange: function onChange(e) {
      return upd({
        text: e.target.value
      });
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") save();
    }
  })), React.createElement("div", {
    className: "mc-cond"
  }, React.createElement("span", {
    className: "mc-chip"
  }, "\uAD6C\uBD84"), React.createElement("select", {
    className: "mc-subsel",
    value: draft.gubun || "",
    onChange: function onChange(e) {
      return upd({
        gubun: e.target.value
      });
    }
  }, React.createElement("option", {
    value: ""
  }, "\uC785\uAE08\xB7\uC9C0\uAE09"), React.createElement("option", {
    value: "\uC785\uAE08"
  }, "\uC785\uAE08"), React.createElement("option", {
    value: "\uC9C0\uAE09"
  }, "\uC9C0\uAE09"))))), React.createElement("div", {
    className: "mc-f"
  }, React.createElement("span", null, "\uD560 \uC77C"), React.createElement("div", {
    className: "mc-acts"
  }, React.createElement("div", {
    className: "mc-act"
  }, React.createElement("div", {
    className: "mc-act-h"
  }, React.createElement("em", {
    className: "is-fill"
  }, "\uCE78 \uBC14\uAFB8\uAE30")), React.createElement("div", {
    className: "mc-fill"
  }, React.createElement("select", {
    value: "account",
    onChange: function onChange() {}
  }, React.createElement("option", {
    value: "account"
  }, "\uACC4\uC815\uACFC\uBAA9")), React.createElement("span", {
    className: "mc-arrow"
  }, "\u2190"), React.createElement("select", {
    value: draft.account || "",
    onChange: function onChange(e) {
      var a = ACCOUNT_MASTER.find(function (x) {
        return x.name === e.target.value;
      });
      upd({
        account: e.target.value,
        accountCode: a ? String(a.code) : ""
      });
    }
  }, React.createElement("option", {
    value: ""
  }, "\uACC4\uC815\uACFC\uBAA9 \uC120\uD0DD"), ACCOUNT_MASTER.map(function (a) {
    return React.createElement("option", {
      key: a.code,
      value: a.name
    }, a.code, " ", a.name);
  }))))))))), React.createElement("footer", {
    className: "mc-foot"
  }, draft && list.some(function (x) {
    return x.id === draft.id;
  }) ? React.createElement("button", {
    type: "button",
    className: "mc-delbtn",
    onClick: function onClick() {
      return del(draft.id);
    }
  }, "\uC0AD\uC81C") : null, React.createElement("span", {
    className: "mc-err"
  }), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onClose
  }, "\uB2EB\uAE30"), draft ? React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: save
  }, "\uC800\uC7A5") : null))), document.body);
}
function parseSms(text) {
  var out = [];
  text.split(/\n+/).forEach(function (line) {
    var t = line.trim();
    if (!t) return;
    var kind = /입금/.test(t) ? "입금" : /출금|이체/.test(t) ? "출금" : null;
    var am = t.match(/([\d,]{3,})원?/);
    if (!kind || !am) return;
    var amount = Number(am[1].replace(/,/g, ""));
    if (!amount) return;
    var dm = t.match(/(\d{2})[./-](\d{2})/);
    var date = dm ? "2026-" + dm[1] + "-" + dm[2] : TODAY;
    var words = t.replace(/[\d,./:원*\[\]()-]/g, " ").split(/\s+/).filter(function (w) {
      return w.length >= 2 && !/입금|출금|이체|잔액|은행|체크|국민|신한|우리|하나|농협|카카오|토스|님/.test(w);
    });
    var rule = cashRuleFor(t, kind === "입금" ? "입금" : "지급");
    if (rule) out.push({
      date: date,
      kind: kind,
      partner: "",
      account: rule.account,
      accountCode: rule.accountCode || "",
      amount: amount,
      memo: rule.text,
      source: "문자",
      srcText: t
    });else out.push({
      date: date,
      kind: kind,
      partner: words[words.length - 1] || "미확인",
      amount: amount,
      memo: "문자 자동등록",
      source: "문자",
      srcText: t
    });
  });
  return out;
}
function TopBar() {
  return React.createElement(CommonTopBar, {
    crumb: "\uC785\uCD9C\uAE08"
  });
}
function CashModal(_ref4) {
  var open = _ref4.open,
    onSave = _ref4.onSave,
    onClose = _ref4.onClose,
    initial = _ref4.initial;
  var ACCTS = ["국민 1234", "농협 5678", "기업 9012", "현금"];
  var ACCT_SAMPLE = [{
    code: "A01",
    name: "국민 1234",
    bank: "국민은행"
  }, {
    code: "A02",
    name: "농협 5678",
    bank: "농협"
  }, {
    code: "A03",
    name: "기업 9012",
    bank: "기업은행"
  }, {
    code: "A04",
    name: "현금",
    bank: "-"
  }];
  var ACCT_REG = nmBankAccounts();
  var ACCT_MASTER = ACCT_REG ? ACCT_REG.map(function (a) {
    return {
      code: a.code,
      name: a.name,
      bank: a.acctType || a.bank || "",
      _q: Object.keys(a).filter(function (k) {
        return k !== "id";
      }).map(function (k) {
        return a[k];
      }).filter(function (v) {
        return v != null && _typeof(v) !== "object";
      }).join(" ")
    };
  }) : ACCT_SAMPLE;
  var emptyLine = function emptyLine() {
    return {
      kind: "입금",
      gubun: "",
      acct: "",
      account: "",
      partner: "",
      amount: "",
      memo: ""
    };
  };
  var ecRef = useRef([]);
  var lineActive = function lineActive(l) {
    return !!(String(l.gubun || "").trim() || String(l.partner || "").trim() || String(l.amount || "").trim());
  };
  var dv = function dv(c, l, k) {
    var v = l[k];
    if (v != null && v !== "") return v;
    var d = c && c.def && (c.def.dflt || c.def.text);
    return d && lineActive(l) ? d : "";
  };
  var esnap = useRef(null);
  var requestClose = function requestClose() {
    if (ecfg) {
      if (esnap.current) ec.restore(esnap.current);
      setEcfg(false);
    }
    onClose();
  };
  var _useState11 = useState(TODAY),
    _useState12 = _slicedToArray(_useState11, 2),
    date = _useState12[0],
    setDate = _useState12[1];
  var _useState13 = useState([emptyLine()]),
    _useState14 = _slicedToArray(_useState13, 2),
    lines = _useState14[0],
    setLines = _useState14[1];
  var _useState15 = useState(""),
    _useState16 = _slicedToArray(_useState15, 2),
    err = _useState16[0],
    setErr = _useState16[1];
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    acctPop = _useState18[0],
    setAcctPop = _useState18[1];
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    gbPop = _useState20[0],
    setGbPop = _useState20[1];
  var GUBUNS = ["입금", "지급", "차변", "대변"];
  var gbList = function gbList(v) {
    return !v || GUBUNS.includes(v) ? GUBUNS : GUBUNS.filter(function (g) {
      return g.includes(v);
    });
  };
  var setGubun = function setGubun(i, g) {
    setLines(function (ls) {
      return ls.map(function (x, j) {
        return j === i ? _objectSpread(_objectSpread({}, x), {}, {
          gubun: g,
          kind: g === "입금" || g === "차변" ? "입금" : g === "지급" || g === "대변" ? "출금" : x.kind
        }) : x;
      });
    });
    var cur = lines[i] || {};
    if ((g === "입금" || g === "지급") && !String(cur.acct || "").trim()) openAcctPick(i);
  };
  var openAcctPick = function openAcctPick(i) {
    if (!ACCT_MASTER.length) {
      showToast("등록된 계좌가 없습니다 · 거래처 › 계좌에서 먼저 등록해 주세요");
      return;
    }
    setTimeout(function () {
      return setPicker({
        row: i,
        q: "",
        kind: "acct"
      });
    }, 60);
  };
  var _useState21 = useState(null),
    _useState22 = _slicedToArray(_useState21, 2),
    picker = _useState22[0],
    setPicker = _useState22[1];
  var _useState23 = useState(null),
    _useState24 = _slicedToArray(_useState23, 2),
    codeEdit = _useState24[0],
    setCodeEdit = _useState24[1];
  var _usePersistedList = usePersistedList(CASH_RULES_KEY, []),
    _usePersistedList2 = _slicedToArray(_usePersistedList, 2),
    rules = _usePersistedList2[0],
    setRules = _usePersistedList2[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    rulesOpen = _useState26[0],
    setRulesOpen = _useState26[1];
  useEffect(function () {
    if (!open) return;
    var changed = false;
    var next = lines.map(function (l) {
      var auto = !!l.accAuto,
        hasAcc = String(l.account || "").trim();
      if (!(l.gubun === "입금" || l.gubun === "지급") || String(l.partner || "").trim()) {
        if (auto) {
          changed = true;
          return _objectSpread(_objectSpread({}, l), {}, {
            account: "",
            accountCode: "",
            accAuto: false
          });
        }
        return l;
      }
      if (hasAcc && !auto) return l;
      var r = cashRuleFor(l.memo, l.gubun, rules);
      if (r) {
        if (auto && l.account === r.account) return l;
        changed = true;
        return _objectSpread(_objectSpread({}, l), {}, {
          account: r.account,
          accountCode: r.accountCode || "",
          accAuto: true
        });
      }
      if (auto) {
        changed = true;
        return _objectSpread(_objectSpread({}, l), {}, {
          account: "",
          accountCode: "",
          accAuto: false
        });
      }
      return l;
    });
    if (changed) setLines(next);
  }, [lines, rules, open]);
  var gridRef = useRef(null);
  useEffect(function () {
    var g = gridRef.current;
    if (!g) return;
    var cols = window.__cashEntryCols || [];
    g.querySelectorAll(".vch-row").forEach(function (r) {
      return Array.from(r.children).forEach(function (c, j) {
        var col = cols[j - 1];
        if (j > 0 && col) c.setAttribute("data-l", col.label);
      });
    });
  });
  var ec = useColConfig({
    allColumns: CASH_ENTRY_COLS,
    defaultVisible: CASH_ENTRY_DEFAULT,
    prefix: "nonamed.cash.entry"
  });
  var _useState27 = useState(false),
    _useState28 = _slicedToArray(_useState27, 2),
    ecfg = _useState28[0],
    setEcfg = _useState28[1];
  useEffect(function () {
    ec.setCfg(!!ecfg);
  }, [ecfg]);
  var _useState29 = useState(null),
    _useState30 = _slicedToArray(_useState29, 2),
    ecolPop = _useState30[0],
    setEcolPop = _useState30[1];
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    eAddColOpen = _useState32[0],
    setEAddColOpen = _useState32[1];
  var _useState33 = useState(null),
    _useState34 = _slicedToArray(_useState33, 2),
    eEditCol = _useState34[0],
    setEEditCol = _useState34[1];
  var _useState35 = useState(false),
    _useState36 = _slicedToArray(_useState35, 2),
    eSaveOpen = _useState36[0],
    setESaveOpen = _useState36[1];
  var _useState37 = useState(null),
    _useState38 = _slicedToArray(_useState37, 2),
    eOwCode = _useState38[0],
    setEOwCode = _useState38[1];
  var _useState39 = useState(false),
    _useState40 = _slicedToArray(_useState39, 2),
    eDonePrompt = _useState40[0],
    setEDonePrompt = _useState40[1];
  var wf = useWinFrame("nonamed.cash.entry", 1280, open);
  var edrag = useRef(null);
  var erz = useRef(null);
  var topRef = useRef(null);
  var gridDrag = useRef(null);
  var _useState41 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.cash.entryHdr.v1"));
        return Array.isArray(v) ? v : [];
      } catch (e) {
        return [];
      }
    }),
    _useState42 = _slicedToArray(_useState41, 2),
    hdrFields = _useState42[0],
    setHdrFields = _useState42[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.cash.entryHdr.v1", JSON.stringify(hdrFields));
    } catch (e) {}
  }, [hdrFields]);
  var _useState43 = useState(false),
    _useState44 = _slicedToArray(_useState43, 2),
    hdrAddOpen = _useState44[0],
    setHdrAddOpen = _useState44[1];
  var _useState45 = useState(null),
    _useState46 = _slicedToArray(_useState45, 2),
    hdrEdit = _useState46[0],
    setHdrEdit = _useState46[1];
  var _useState47 = useState(null),
    _useState48 = _slicedToArray(_useState47, 2),
    hdrPop = _useState48[0],
    setHdrPop = _useState48[1];
  var _useState49 = useState(function () {
      return new Set();
    }),
    _useState50 = _slicedToArray(_useState49, 2),
    invalid = _useState50[0],
    setInvalid = _useState50[1];
  var _useState51 = useState(function () {
      try {
        return localStorage.getItem("nonamed.cash.dateLabel") || "거래일자";
      } catch (e) {
        return "거래일자";
      }
    }),
    _useState52 = _slicedToArray(_useState51, 2),
    dateLabel = _useState52[0],
    setDateLabel = _useState52[1];
  var _useState53 = useState(function () {
      try {
        return localStorage.getItem("nonamed.cash.dateDflt") || "";
      } catch (e) {
        return "";
      }
    }),
    _useState54 = _slicedToArray(_useState53, 2),
    dateDflt = _useState54[0],
    setDateDflt = _useState54[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.cash.dateLabel", dateLabel);
      localStorage.setItem("nonamed.cash.dateDflt", dateDflt);
    } catch (e) {}
  }, [dateLabel, dateDflt]);
  var _useState55 = useState({}),
    _useState56 = _slicedToArray(_useState55, 2),
    hdrVals = _useState56[0],
    setHdrVals = _useState56[1];
  var hdrLk = useCcLookup({
    fldMeta: Object.fromEntries(hdrFields.filter(function (f) {
      return f.type === "lookup";
    }).map(function (f) {
      return [f.key, {
        srcCat: f.srcCat || f.label
      }];
    })),
    setValue: function setValue(k, v) {
      return setHdrVals(function (o) {
        return _objectSpread(_objectSpread({}, o), {}, _defineProperty({}, k, v));
      });
    }
  });
  var _useState57 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.cash.gridOrder.v1"));
        return Array.isArray(v) ? v : null;
      } catch (e) {
        return null;
      }
    }),
    _useState58 = _slicedToArray(_useState57, 2),
    gridOrder = _useState58[0],
    setGridOrder = _useState58[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.cash.gridOrder.v1", JSON.stringify(gridOrder));
    } catch (e) {}
  }, [gridOrder]);
  var panelApi = usePanels("nonamed.cash.entry.panels.v2", null);
  useEffect(function () {
    if (panelApi.panels[0] && panelApi.panels[0].title === "품목 정보") panelApi.renamePanel(panelApi.panels[0].id, "거래처 정보");
  }, []);
  var _useState59 = useState(null),
    _useState60 = _slicedToArray(_useState59, 2),
    panelPickFor = _useState60[0],
    setPanelPickFor = _useState60[1];
  var _useState61 = useState(null),
    _useState62 = _slicedToArray(_useState61, 2),
    panelNameFor = _useState62[0],
    setPanelNameFor = _useState62[1];
  var _useState63 = useState(null),
    _useState64 = _slicedToArray(_useState63, 2),
    activeRow = _useState64[0],
    setActiveRow = _useState64[1];
  var _useState65 = useState(function () {
      return new Set();
    }),
    _useState66 = _slicedToArray(_useState65, 2),
    rowSel = _useState66[0],
    setRowSel = _useState66[1];
  var rowPaint = useRef(null);
  var dragLn = useRef(null);
  useEffect(function () {
    var up = function up() {
      rowPaint.current = null;
    };
    window.addEventListener("mouseup", up);
    return function () {
      return window.removeEventListener("mouseup", up);
    };
  }, []);
  useEffect(function () {
    if (open) setRowSel(new Set());
  }, [open]);
  var lnFill = function lnFill(ls) {
    var n = _toConsumableArray(ls);
    while (n.length < 5) n.push(emptyLine());
    return n;
  };
  var removeSel = function removeSel() {
    setLines(function (ls) {
      return lnFill(ls.filter(function (_, j) {
        return !rowSel.has(j);
      }));
    });
    setRowSel(new Set());
    setInvalid(new Set());
  };
  var moveSel = function moveSel(dir) {
    var idx = _toConsumableArray(rowSel).sort(function (a, b) {
      return a - b;
    });
    if (!idx.length) return;
    if (dir < 0 && idx[0] === 0) return;
    if (dir > 0 && idx[idx.length - 1] >= lines.length - 1) return;
    setLines(function (ls) {
      var n = _toConsumableArray(ls);
      var order = dir < 0 ? idx : _toConsumableArray(idx).reverse();
      order.forEach(function (i) {
        var t = n[i + dir];
        n[i + dir] = n[i];
        n[i] = t;
      });
      return n;
    });
    setRowSel(new Set(idx.map(function (i) {
      return i + dir;
    })));
    setInvalid(new Set());
  };
  var moveLn = function moveLn(from, to) {
    if (from == null || to == null || from === to) return;
    setLines(function (ls) {
      var n = _toConsumableArray(ls);
      var _n$splice = n.splice(from, 1),
        _n$splice2 = _slicedToArray(_n$splice, 1),
        m = _n$splice2[0];
      n.splice(to, 0, m);
      return n;
    });
    setRowSel(new Set());
    setInvalid(new Set());
  };
  useEffect(function () {
    if (!ecfg) {
      setEcolPop(null);
      setEAddColOpen(false);
      setEEditCol(null);
    }
  }, [ecfg]);
  useEffect(function () {
    var move = function move(e) {
      if (!erz.current) return;
      var _erz$current = erz.current,
        key = _erz$current.key,
        x = _erz$current.x,
        w = _erz$current.w;
      ec.setWidth(key, Math.max(60, w + (e.clientX - x)));
    };
    var up = function up() {
      erz.current = null;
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
    if (open) {
      setDate(initial ? initial.date : /^\d{4}-\d{2}-\d{2}$/.test(dateDflt) ? dateDflt : TODAY);
      var initLines = initial ? initial.lines && initial.lines.length ? initial.lines.map(function (l) {
        return {
          kind: l.kind || "입금",
          gubun: l.gubun || "",
          acct: l.acct || "",
          account: l.account || "",
          partner: l.partner || "",
          amount: String(l.amount || ""),
          memo: l.memo || ""
        };
      }) : [{
        kind: initial.kind,
        gubun: initial.gubun || (initial.kind === "입금" ? "입금" : "지급"),
        acct: initial.acct || "",
        account: initial.account || "",
        partner: initial.partner || "",
        amount: String(initial.amount || ""),
        memo: initial.memo || ""
      }] : null;
      setLines(initLines ? [].concat(_toConsumableArray(initLines), _toConsumableArray(Array.from({
        length: Math.max(5 - initLines.length, 1)
      }, emptyLine))) : Array.from({
        length: 5
      }, emptyLine));
      setErr("");
      setInvalid(new Set());
      setAcctPop(null);
      setPicker(null);
      setHdrVals({});
      setTimeout(function () {
        var _topRef$current, _topRef$current2;
        var base = ["date"].concat(_toConsumableArray(hdrFields.map(function (f) {
          return f.key;
        })));
        var ks = gridOrder ? [].concat(_toConsumableArray(gridOrder.filter(function (k) {
          return base.includes(k);
        })), _toConsumableArray(base.filter(function (k) {
          return !gridOrder.includes(k);
        }))) : base;
        var first = ((_topRef$current = topRef.current) === null || _topRef$current === void 0 ? void 0 : _topRef$current.querySelector("[data-hdr=\"".concat(ks[0], "\"]"))) || ((_topRef$current2 = topRef.current) === null || _topRef$current2 === void 0 ? void 0 : _topRef$current2.querySelector("[data-hdr]"));
        if (first) {
          first.focus();
          if (first.select) first.select();
        }
      }, 60);
    }
  }, [open]);
  useEffect(function () {
    if (!open) return;
    var h = function h(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (acctPop || gbPop) {
          setAcctPop(null);
          setGbPop(null);
        } else if (eAddColOpen || eEditCol || eSaveOpen || eOwCode || eDonePrompt || hdrAddOpen) {
          setEAddColOpen(false);
          setEEditCol(null);
          setESaveOpen(false);
          setEOwCode(null);
          setEDonePrompt(false);
          setHdrAddOpen(false);
        } else if (ecolPop) {
          setEcolPop(null);
        } else if (ecfg) {
          if (esnap.current) ec.restore(esnap.current);
          setEcfg(false);
        } else if (!picker) requestClose();
      } else if (e.key === "F8") {
        e.preventDefault();
        submit();
      }
    };
    window.addEventListener("keydown", h, true);
    return function () {
      return window.removeEventListener("keydown", h, true);
    };
  }, [open, onClose, lines, date, acctPop, picker, ecfg, ecolPop, eAddColOpen, eEditCol, eSaveOpen, eOwCode, eDonePrompt, hdrAddOpen]);
  useEffect(function () {
    if (!open || !lines.length) return;
    var last = lines[lines.length - 1];
    if (last.partner.trim() || last.memo.trim() || Number(String(last.amount).replace(/[^\d]/g, "")) || last.acct || last.account || last.gubun) setLines(function (ls) {
      return [].concat(_toConsumableArray(ls), [emptyLine()]);
    });
  }, [open, lines]);
  if (!open) return null;
  var upd = function upd(i, k, v) {
    setInvalid(function (s) {
      if (!s.has("".concat(i, "-").concat(k))) return s;
      var n = new Set(s);
      n.delete("".concat(i, "-").concat(k));
      return n;
    });
    setLines(function (ls) {
      return ls.map(function (l, j) {
        return j === i ? _objectSpread(_objectSpread({}, l), {}, _defineProperty({}, k, v)) : l;
      });
    });
  };
  var addLine = function addLine() {
    return setLines(function (ls) {
      return [].concat(_toConsumableArray(ls), [emptyLine()]);
    });
  };
  var delLine = function delLine(i) {
    return setLines(function (ls) {
      return ls.length > 1 ? ls.filter(function (_, j) {
        return j !== i;
      }) : ls;
    });
  };
  var isCashRow = function isCashRow(l) {
    return l.gubun === "입금" || l.gubun === "지급";
  };
  var needAcc = lines.some(function (l) {
    return isCashRow(l) && lineActive(l) && !String(l.partner || "").trim();
  });
  var displayCols = function () {
    var base = ecfg ? ec.allCols : ec.visibleCols;
    if (ecfg || !needAcc || base.some(function (c) {
      return c.key === "account";
    })) return base;
    var col = CASH_ENTRY_COLS.find(function (c) {
        return c.key === "account";
      }),
      at = base.findIndex(function (c) {
        return c.key === "partner";
      });
    var out = base.slice();
    out.splice(at >= 0 ? at + 1 : out.length, 0, _objectSpread(_objectSpread({}, col), {}, {
      auto: true
    }));
    return out;
  }();
  ecRef.current = ec.allCols;
  var tmpl = "34px " + displayCols.map(function (c) {
    return typeof c.width === "number" ? c.width + "px" : c.isCustom ? "minmax(40px,0.8fr)" : c.width;
  }).join(" ");
  var editKeys = displayCols.map(function (c) {
    return c.key;
  });
  var focusCell = function focusCell(row, col) {
    var _gridRef$current;
    var el = (_gridRef$current = gridRef.current) === null || _gridRef$current === void 0 ? void 0 : _gridRef$current.querySelector("[data-cell=\"".concat(row, "-").concat(col, "\"]"));
    if (el) {
      el.focus();
      if (el.select) el.select();
    }
  };
  var focusNext = function focusNext(row, key) {
    var idx = editKeys.indexOf(key);
    while (idx > -1 && idx < editKeys.length - 1) {
      var _gridRef$current2;
      idx += 1;
      var el = (_gridRef$current2 = gridRef.current) === null || _gridRef$current2 === void 0 ? void 0 : _gridRef$current2.querySelector("[data-cell=\"".concat(row, "-").concat(editKeys[idx], "\"]"));
      if (el && !el.disabled) {
        el.focus();
        if (el.select) el.select();
        return;
      }
    }
    if (row === lines.length - 1) {
      setLines(function (ls) {
        return [].concat(_toConsumableArray(ls), [emptyLine()]);
      });
      setTimeout(function () {
        return focusCell(row + 1, editKeys[0]);
      }, 30);
    } else focusCell(row + 1, editKeys[0]);
  };
  var focusPrev = function focusPrev(row, key) {
    var idx = editKeys.indexOf(key);
    while (idx > 0) {
      idx--;
      var k = editKeys[idx];
      if (k === "acct" && (lines[row] || {}).gubun && ["차변", "대변"].includes(lines[row].gubun)) continue;
      focusCell(row, k);
      return;
    }
    if (row > 0) focusCell(row - 1, editKeys[editKeys.length - 1]);
  };
  var onCellKey = function onCellKey(e, row, key) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusCell(Math.min(row + 1, lines.length - 1), key);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      focusCell(Math.max(row - 1, 0), key);
      return;
    }
    if (e.key === "ArrowRight" && e.target.selectionStart === e.target.value.length) {
      e.preventDefault();
      focusNext(row, key);
      return;
    }
    if (e.key === "ArrowLeft" && e.target.selectionStart === 0) {
      e.preventDefault();
      focusPrev(row, key);
      return;
    }
    if (e.key !== "Enter") return;
    e.preventDefault();
    focusNext(row, key);
  };
  var baseGridKeys = ["date"].concat(_toConsumableArray(hdrFields.map(function (f) {
    return f.key;
  })));
  var gridKeys = gridOrder ? [].concat(_toConsumableArray(gridOrder.filter(function (k) {
    return baseGridKeys.includes(k);
  })), _toConsumableArray(baseGridKeys.filter(function (k) {
    return !gridOrder.includes(k);
  }))) : baseGridKeys;
  var orderOf = function orderOf(k) {
    var i = gridKeys.indexOf(k);
    return i < 0 ? 50 : i;
  };
  var moveGrid = function moveGrid(from, to) {
    if (!from || from === to) return;
    var a = gridKeys.slice();
    var fi = a.indexOf(from),
      ti = a.indexOf(to);
    if (fi < 0 || ti < 0) return;
    a.splice(ti, 0, a.splice(fi, 1)[0]);
    setGridOrder(a);
  };
  var fldDrag = function fldDrag(key) {
    return ecfg ? {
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
  var focusField = function focusField(key) {
    var i = gridKeys.indexOf(key);
    var next = gridKeys[i + 1];
    if (next) {
      var _topRef$current3;
      var el = (_topRef$current3 = topRef.current) === null || _topRef$current3 === void 0 ? void 0 : _topRef$current3.querySelector("[data-hdr=\"".concat(next, "\"]"));
      if (el) {
        el.focus();
        if (el.select) el.select();
        return;
      }
    }
    focusCell(0, editKeys[0]);
  };
  var numOf = function numOf(v) {
    return Number(String(v).replace(/[^\d]/g, "")) || 0;
  };
  var activeLine = activeRow != null ? lines[activeRow] : null;
  var panelCtx = {
    item: null,
    partner: activeLine ? activeLine.partnerCode && PARTNER_MASTER.find(function (p) {
      return String(p.code) === String(activeLine.partnerCode);
    }) || PARTNER_MASTER.find(function (p) {
      return p.name === (activeLine.partner || "").trim();
    }) || null : null,
    line: activeLine
  };
  var sumIn = lines.filter(function (l) {
    return l.kind === "입금";
  }).reduce(function (s, l) {
    return s + numOf(l.amount);
  }, 0);
  var sumOut = lines.filter(function (l) {
    return l.kind === "출금";
  }).reduce(function (s, l) {
    return s + numOf(l.amount);
  }, 0);
  var submit = function submit() {
    var valid = lines.filter(function (l) {
      return (l.partner.trim() || isCashRow(l) && String(l.account || "").trim()) && numOf(l.amount) > 0;
    });
    var bad = lines.reduce(function (acc, l, i) {
      if (!lineActive(l)) return acc;
      if (!(l.gubun === "차변" || l.gubun === "대변") && !String(l.acct || "").trim()) acc.push("".concat(i, "-acct"));
      if (!l.partner.trim()) {
        if (isCashRow(l)) {
          if (!String(l.account || "").trim()) acc.push("".concat(i, "-partner"), "".concat(i, "-account"));
        } else acc.push("".concat(i, "-partner"));
      }
      if (!(numOf(l.amount) > 0)) acc.push("".concat(i, "-amt"));
      return acc;
    }, []);
    if (bad.length) {
      setInvalid(new Set(bad));
      setErr(bad.some(function (k) {
        return /-acct$/.test(k);
      }) ? ACCT_MASTER.length ? "입금·지급은 계좌를 입력해 주세요" : "등록된 계좌가 없습니다. 거래처 › 계좌에서 먼저 등록해 주세요" : bad.some(function (k) {
        return /-account$/.test(k);
      }) ? "거래처나 계정과목 중 하나를 입력해 주세요" : "필수 항목(거래처·금액)을 입력해 주세요");
      return;
    }
    setInvalid(new Set());
    if (!valid.length) {
      setErr("거래처와 금액을 입력해 주세요.");
      return;
    }
    var vl = valid.map(function (l) {
      var o = _objectSpread(_objectSpread({}, l), {}, {
        kind: l.kind,
        gubun: l.gubun || (l.kind === "입금" ? "입금" : "지급"),
        partner: l.partner.trim(),
        amount: numOf(l.amount),
        memo: l.memo.trim(),
        acct: l.acct,
        account: l.account
      });
      (ecRef.current || []).forEach(function (c) {
        var d = c.def && (c.def.dflt || c.def.text) || c.dflt;
        if (d && (o[c.key] == null || o[c.key] === "")) o[c.key] = d;
      });
      o = nmWithPCode(nmWithPCode(o), "jrpartner", "jrpartnerCode");
      if (!o.accountCode) {
        var am = ACCOUNT_MASTER.find(function (a) {
          return a.name === String(o.account || "").trim();
        });
        if (am) o.accountCode = am.code;
      }
      if (!o.acctCode) {
        var src = o.gubun === "차변" || o.gubun === "대변" ? ACCOUNT_MASTER : ACCT_MASTER;
        var _am = src.find(function (a) {
          return a.name === String(o.acct || "").trim();
        });
        if (_am) o.acctCode = String(_am.code || "");
      }
      return o;
    });
    var gset = new Set(vl.map(function (l) {
      return l.gubun === "차변" || l.gubun === "대변" ? "대체" : l.gubun === "입금" ? "입금" : "출금";
    }));
    var kind = gset.size === 1 ? _toConsumableArray(gset)[0] : "대체";
    var inAmt = vl.filter(function (l) {
      return l.gubun === "입금";
    }).reduce(function (s, l) {
      return s + l.amount;
    }, 0);
    var outAmt = vl.filter(function (l) {
      return l.gubun === "지급";
    }).reduce(function (s, l) {
      return s + l.amount;
    }, 0);
    var drAmt = vl.filter(function (l) {
      return l.gubun !== "대변";
    }).reduce(function (s, l) {
      return s + l.amount;
    }, 0);
    var amount = kind === "입금" ? inAmt : kind === "출금" ? outAmt : drAmt;
    onSave([_objectSpread(_objectSpread({}, vl[0]), {}, {
      date: date,
      kind: kind,
      amount: amount,
      inAmt: inAmt,
      outAmt: outAmt,
      partner: vl[0].partner + (vl.length > 1 ? " \uC678 ".concat(vl.length - 1) : ""),
      memo: vl[0].memo,
      acct: vl[0].acct,
      account: vl[0].account,
      source: "직접",
      lines: vl
    })]);
  };
  return React.createElement("div", {
    className: "modal-root"
  }, React.createElement("div", {
    className: "modal-scrim"
  }), React.createElement("div", {
    className: "modal",
    style: wf.winStyle
  }, React.createElement(wf.WinResize, null), React.createElement("header", {
    className: "modal-head modal-head-drag",
    onMouseDown: wf.onWinDragDown
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uC785\xB7\uCD9C\uAE08 \uC785\uB825")), React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, React.createElement(wf.WinTools, null), ecfg ? React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return setRulesOpen(true);
    }
  }, "\u26A1 \uBD84\uB958 \uADDC\uCE59", rules.length ? " " + rules.length : "") : null, React.createElement(ViewPresetMenu, {
    views: ec.views,
    activeCode: ec.activeView,
    enabled: true,
    onApply: ec.applyView,
    onSaveNew: function onSaveNew() {
      return setESaveOpen(true);
    },
    onOverwrite: function onOverwrite(c) {
      return setEOwCode(c);
    },
    onRename: ec.renameView,
    onDelete: ec.deleteView
  }), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm ".concat(ecfg ? "is-on-cfg" : ""),
    onClick: function onClick() {
      if (ecfg) setEDonePrompt(true);else if (lines.some(lineActive)) setErr("전표에 입력된 값이 있어 화면 설정을 열 수 없습니다. 저장 후 신규 입력화면에서 가능합니다.");else {
        esnap.current = ec.snapshot();
        setEcfg(true);
      }
    }
  }, React.createElement(CfgLabel, {
    on: ecfg
  })), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: requestClose
  }, I.close))), React.createElement("div", {
    ref: topRef,
    style: {
      padding: "16px 26px 0",
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, React.createElement("div", {
    className: "entry-grid ".concat(ecfg ? "is-cfg" : "")
  }, React.createElement("div", _objectSpread({
    className: "fld",
    style: {
      order: orderOf("date")
    }
  }, fldDrag("date")), React.createElement("span", {
    className: "fld-label ".concat(ecfg ? "is-cfg-click" : ""),
    onClick: function onClick(e) {
      if (!ecfg) return;
      var r = e.currentTarget.getBoundingClientRect();
      setHdrPop({
        field: {
          key: "__date",
          label: dateLabel,
          dflt: dateDflt,
          locked: true
        },
        x: r.right + 8,
        y: r.top
      });
    }
  }, dateLabel), React.createElement(NmDate, {
    "data-hdr": "date",
    className: "fld-input",
    style: {
      width: 180
    },
    value: date,
    max: "9999-12-31",
    onChange: function onChange(e) {
      return setDate(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        focusField("date");
      }
    }
  })), hdrFields.map(function (f) {
    return React.createElement("div", _objectSpread({
      className: "fld",
      key: f.key,
      style: {
        order: orderOf(f.key)
      }
    }, fldDrag(f.key)), React.createElement("span", {
      className: "fld-label ".concat(ecfg ? "is-cfg-click" : ""),
      onClick: function onClick(e) {
        if (!ecfg) return;
        var r = e.currentTarget.getBoundingClientRect();
        setHdrPop({
          field: f,
          x: r.right + 8,
          y: r.top
        });
      }
    }, f.label), function () {
      var v = hdrVals[f.key] != null && hdrVals[f.key] !== "" ? hdrVals[f.key] : f.dflt || "";
      var setV = function setV(x) {
        return setHdrVals(function (o) {
          return _objectSpread(_objectSpread({}, o), {}, _defineProperty({}, f.key, x));
        });
      };
      return f.type === "date" ? React.createElement(NmDate, {
        className: "fld-input",
        value: v,
        onChange: function onChange(e) {
          return setV(e.target.value);
        }
      }) : f.type === "lookup" ? React.createElement(hdrLk.LookupField, {
        k: f.key,
        label: f.srcCat || f.label,
        value: v,
        onChange: function onChange(x) {
          return setV(x);
        }
      }) : f.type === "money" ? React.createElement("input", {
        type: "text",
        "data-hdr": f.key,
        className: "fld-input",
        inputMode: "decimal",
        style: {
          textAlign: "right"
        },
        value: v ? fmt(v) : "",
        onChange: function onChange(e) {
          return setV(e.target.value.replace(/[^\d.-]/g, ""));
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === "Enter") {
            e.preventDefault();
            focusField(f.key);
          }
        }
      }) : React.createElement("input", {
        type: "text",
        "data-hdr": f.key,
        className: "fld-input",
        value: hdrVals[f.key] != null && hdrVals[f.key] !== "" ? hdrVals[f.key] : f.dflt || "",
        onChange: function onChange(e) {
          return setHdrVals(function (v) {
            return _objectSpread(_objectSpread({}, v), {}, _defineProperty({}, f.key, e.target.value));
          });
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === "Enter") {
            e.preventDefault();
            focusField(f.key);
          }
        }
      });
    }());
  }), ecfg ? React.createElement("button", {
    type: "button",
    className: "hdr-add",
    style: {
      order: 99,
      alignSelf: "end",
      height: 40
    },
    onClick: function onClick() {
      return setHdrAddOpen(true);
    }
  }, I.plus, " \uC0C1\uB2E8 \uD56D\uBAA9 \uCD94\uAC00") : null), ecfg ? React.createElement("div", {
    className: "enter-cfg"
  }, React.createElement("span", {
    className: "enter-cfg-lbl"
  }, "\u23CE \uC0C1\uB2E8 \uD56D\uBAA9 \uC21C\uC11C"), React.createElement("div", {
    className: "enter-chips"
  }, gridKeys.map(function (k, idx) {
    var label = k === "date" ? dateLabel : (hdrFields.find(function (f) {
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
  }))) : null, ecfg ? React.createElement("div", {
    className: "enter-cfg"
  }, React.createElement("span", {
    className: "enter-cfg-lbl"
  }, "\u23CE \uC5F4 \uC5D4\uD130 \uC21C\uC11C"), React.createElement("div", {
    className: "enter-chips"
  }, displayCols.map(function (c, idx) {
    return React.createElement("span", {
      key: c.key,
      className: "enter-chip",
      draggable: true,
      onDragStart: function onDragStart() {
        edrag.current = c.key;
      },
      onDragOver: function onDragOver(e) {
        return e.preventDefault();
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        if (edrag.current) ec.moveCol(edrag.current, c.key);
        edrag.current = null;
      },
      title: "\uB4DC\uB798\uADF8\uD558\uC5EC \uC21C\uC11C \uBCC0\uACBD"
    }, React.createElement("span", {
      className: "enter-num"
    }, idx + 1), c.label);
  }))) : null), React.createElement("div", {
    style: {
      padding: "14px 26px 4px"
    }
  }, React.createElement("div", {
    className: "entry-main"
  }, React.createElement("div", {
    ref: gridRef,
    style: {
      flex: 1,
      minWidth: 0
    }
  }, React.createElement("div", {
    className: "vch-wrap",
    style: {
      position: "relative"
    }
  }, rowSel.size > 0 ? React.createElement("div", {
    className: "rowsel-bar"
  }, React.createElement("span", {
    className: "rowsel-cnt"
  }, rowSel.size, "\uD589 \uC120\uD0DD"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    disabled: Math.min.apply(Math, _toConsumableArray(rowSel)) === 0,
    onClick: function onClick() {
      return moveSel(-1);
    }
  }, "\u25B2 \uC704\uB85C"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    disabled: Math.max.apply(Math, _toConsumableArray(rowSel)) >= lines.length - 1,
    onClick: function onClick() {
      return moveSel(1);
    }
  }, "\u25BC \uC544\uB798\uB85C"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm btn-danger",
    onClick: removeSel
  }, I.trash, " \uC0AD\uC81C"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return setRowSel(new Set());
    }
  }, "\uC120\uD0DD \uD574\uC81C")) : null, React.createElement("div", {
    className: "vch",
    onDoubleClick: function onDoubleClick(e) {
      var cell = e.target.closest(".vc");
      var b = cell && cell.querySelector(".srch-btn");
      if (b && !b.disabled) b.click();
    }
  }, React.createElement("div", {
    className: "vch-grid vch-head",
    style: {
      gridTemplateColumns: tmpl
    }
  }, React.createElement("div", {
    className: "vc c"
  }, "No"), (window.__cashEntryCols = displayCols, null), displayCols.map(function (c) {
    return React.createElement("div", {
      key: c.key,
      className: "vc th-drag ".concat(c.key === "debit" || c.key === "credit" ? "r" : "", " ").concat(ecfg && c.hidden ? "is-colhidden" : ""),
      draggable: !!ecfg,
      onClick: ecfg ? function (e) {
        var b = e.currentTarget.getBoundingClientRect();
        var wrap = e.currentTarget.closest(".vch-wrap").getBoundingClientRect();
        setEcolPop({
          key: c.key,
          x: b.left - wrap.left + b.width / 2,
          y: b.bottom - wrap.top + 4
        });
      } : undefined,
      onDragStart: function onDragStart() {
        edrag.current = c.key;
      },
      onDragOver: function onDragOver(e) {
        if (ecfg) e.preventDefault();
      },
      onDrop: function onDrop(e) {
        if (!ecfg) return;
        e.preventDefault();
        if (edrag.current) ec.moveCol(edrag.current, c.key);
        edrag.current = null;
      },
      title: ecfg ? "눌러서 추가·이름수정·숨김 · 드래그로 위치 변경 · 우측 경계 드래그로 너비 조절" : undefined
    }, c.label, ecfg ? React.createElement("span", {
      className: "th-resize",
      onMouseDown: function onMouseDown(e) {
        e.preventDefault();
        e.stopPropagation();
        var cell = e.currentTarget.parentElement;
        erz.current = {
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
  })), lines.map(function (l, i) {
    return React.createElement("div", {
      key: i,
      className: "vch-grid vch-row" + (rowSel.has(i) ? " row-sel" : ""),
      style: {
        gridTemplateColumns: tmpl
      },
      onFocusCapture: function onFocusCapture() {
        return setActiveRow(i);
      },
      onDragOver: function onDragOver(e) {
        if (dragLn.current != null) e.preventDefault();
      },
      onDrop: function onDrop(e) {
        if (dragLn.current == null) return;
        e.preventDefault();
        moveLn(dragLn.current, i);
        dragLn.current = null;
      }
    }, React.createElement("div", {
      className: "vc c vc-no",
      draggable: true,
      onDragStart: function onDragStart() {
        dragLn.current = i;
        rowPaint.current = null;
      },
      onDragEnd: function onDragEnd() {
        dragLn.current = null;
      },
      onMouseDown: function onMouseDown() {
        var val = !rowSel.has(i);
        rowPaint.current = {
          val: val
        };
        setRowSel(function (prev) {
          var n = new Set(prev);
          if (val) n.add(i);else n.delete(i);
          return n;
        });
      },
      onMouseEnter: function onMouseEnter() {
        var rp = rowPaint.current;
        if (rp) setRowSel(function (prev) {
          var n = new Set(prev);
          if (rp.val) n.add(i);else n.delete(i);
          return n;
        });
      }
    }, i + 1), displayCols.map(function (c) {
      var hidCls = ecfg && c.hidden ? " is-colhidden" : "";
      if (c.key === "gubun") return React.createElement("div", {
        key: "gubun",
        className: "vc vc-in" + hidCls,
        style: {
          position: "relative"
        }
      }, React.createElement("input", {
        "data-cell": "".concat(i, "-gubun"),
        value: l.gubun,
        placeholder: "",
        onFocus: function onFocus() {
          return setGbPop({
            row: i,
            hi: Math.max(0, GUBUNS.indexOf(l.gubun))
          });
        },
        onBlur: function onBlur() {
          var v = String(l.gubun || "").trim();
          if (v && !GUBUNS.includes(v)) upd(i, "gubun", "");
          setTimeout(function () {
            return setGbPop(function (p) {
              return p && p.row === i ? null : p;
            });
          }, 120);
        },
        onChange: function onChange(e) {
          var v = e.target.value;
          upd(i, "gubun", v);
          setGbPop({
            row: i,
            hi: Math.max(0, gbList(v).indexOf(v))
          });
        },
        onKeyDown: function onKeyDown(e) {
          var list = gbList(l.gubun);
          if (gbPop && gbPop.row === i && list.length) {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setGbPop(function (p) {
                return _objectSpread(_objectSpread({}, p), {}, {
                  hi: Math.min(p.hi + 1, list.length - 1)
                });
              });
              return;
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setGbPop(function (p) {
                return _objectSpread(_objectSpread({}, p), {}, {
                  hi: Math.max(p.hi - 1, 0)
                });
              });
              return;
            }
            if (e.key === "Enter") {
              e.preventDefault();
              setGubun(i, list[gbPop.hi] || list[0]);
              setGbPop(null);
              setTimeout(function () {
                return focusNext(i, "gubun");
              }, 30);
              return;
            }
          }
          if (e.key === "Enter" && l.gubun && !GUBUNS.includes(l.gubun)) {
            e.preventDefault();
            setGubun(i, "");
            return;
          }
          if (e.key === "Enter") {
            e.preventDefault();
            focusNext(i, "gubun");
            if ((l.gubun === "입금" || l.gubun === "지급") && !String(l.acct || "").trim()) openAcctPick(i);
          }
        }
      }), gbPop && gbPop.row === i ? function () {
        var list = gbList(l.gubun);
        return list.length ? React.createElement("div", {
          className: "vc-pop"
        }, list.map(function (g, k) {
          return React.createElement("button", {
            key: g,
            type: "button",
            className: "vc-pop-item ".concat(k === gbPop.hi ? "is-hi" : "", " ").concat(g === l.gubun ? "is-cur" : ""),
            onMouseDown: function onMouseDown(e) {
              e.preventDefault();
              setGubun(i, g);
              setGbPop(null);
              setTimeout(function () {
                return focusNext(i, "gubun");
              }, 30);
            }
          }, g);
        })) : null;
      }() : null);
      if (c.key === "acode") {
        var isJournal = l.gubun === "차변" || l.gubun === "대변";
        var src = isJournal ? ACCOUNT_MASTER : ACCT_MASTER;
        var shown = l.acctCode != null && l.acctCode !== "" ? l.acctCode : (src.find(function (a) {
          return a.name === String(l.acct || "").trim();
        }) || {}).code || "";
        return React.createElement("div", {
          key: "acode",
          className: "vc vc-in" + hidCls + (invalid.has("".concat(i, "-acct")) ? " vc-bad" : ""),
          style: {
            position: "relative"
          }
        }, React.createElement("input", {
          "data-cell": "".concat(i, "-acode"),
          className: "mono",
          value: codeEdit && codeEdit.k === "".concat(i, "-acode") ? codeEdit.v : shown,
          onFocus: function onFocus() {
            return setCodeEdit({
              k: "".concat(i, "-acode"),
              v: shown
            });
          },
          onBlur: function onBlur() {
            return setCodeEdit(null);
          },
          onChange: function onChange(e) {
            return setCodeEdit({
              k: "".concat(i, "-acode"),
              v: e.target.value
            });
          },
          onKeyDown: function onKeyDown(e) {
            if (e.key === "Enter") {
              var t = String(codeEdit && codeEdit.v || "").trim();
              if (t && t !== shown) {
                var hit = src.find(function (a) {
                  return String(a.code || "") === t;
                });
                e.preventDefault();
                if (hit) {
                  upd(i, "acct", hit.name);
                  upd(i, "acctCode", String(hit.code || ""));
                  setCodeEdit(null);
                  setTimeout(function () {
                    return focusNext(i, "acode");
                  }, 0);
                } else setPicker({
                  row: i,
                  q: t,
                  kind: isJournal ? "jracct" : "acct"
                });
                return;
              }
              if (!t && !shown && l.gubun) {
                e.preventDefault();
                setPicker({
                  row: i,
                  q: "",
                  kind: isJournal ? "jracct" : "acct"
                });
                return;
              }
            }
            onCellKey(e, i, "acode");
          }
        }), React.createElement("button", {
          type: "button",
          className: "srch-btn",
          tabIndex: -1,
          onClick: function onClick() {
            return setPicker({
              row: i,
              q: "",
              kind: isJournal ? "jracct" : "acct"
            });
          }
        }, I.search));
      }
      if (c.key === "pcode") {
        var _shown = l.partnerCode || (PARTNER_MASTER.find(function (p) {
          return p.name === String(l.partner || "").trim();
        }) || {}).code || "";
        return React.createElement("div", {
          key: "pcode",
          className: "vc vc-in" + hidCls + (invalid.has("".concat(i, "-partner")) ? " vc-bad" : ""),
          style: {
            position: "relative"
          }
        }, React.createElement("input", {
          "data-cell": "".concat(i, "-pcode"),
          className: "mono",
          value: codeEdit && codeEdit.k === "".concat(i, "-pcode") ? codeEdit.v : _shown,
          onFocus: function onFocus() {
            return setCodeEdit({
              k: "".concat(i, "-pcode"),
              v: _shown
            });
          },
          onBlur: function onBlur() {
            return setCodeEdit(null);
          },
          onChange: function onChange(e) {
            return setCodeEdit({
              k: "".concat(i, "-pcode"),
              v: e.target.value
            });
          },
          onKeyDown: function onKeyDown(e) {
            if (e.key === "Enter") {
              var t = String(codeEdit && codeEdit.v || "").trim();
              if (t && t !== _shown) {
                var hit = PARTNER_MASTER.find(function (p) {
                  return String(p.code || "") === t;
                });
                e.preventDefault();
                if (hit) {
                  upd(i, "partner", hit.name);
                  upd(i, "partnerCode", String(hit.code || ""));
                  setCodeEdit(null);
                  setTimeout(function () {
                    return focusNext(i, "pcode");
                  }, 0);
                } else setPicker({
                  row: i,
                  q: t,
                  kind: "partner"
                });
                return;
              }
            }
            onCellKey(e, i, "pcode");
          }
        }), React.createElement("button", {
          type: "button",
          className: "srch-btn",
          tabIndex: -1,
          onClick: function onClick() {
            return setPicker({
              row: i,
              q: "",
              kind: "partner"
            });
          }
        }, I.search));
      }
      if (c.key === "acct") {
        var _isJournal = l.gubun === "차변" || l.gubun === "대변";
        return React.createElement("div", {
          key: "acct",
          className: "vc vc-in" + hidCls + (invalid.has("".concat(i, "-acct")) ? " vc-bad" : ""),
          style: {
            position: "relative"
          }
        }, React.createElement("input", {
          "data-cell": "".concat(i, "-acct"),
          value: dv(c, l, "acct"),
          placeholder: _isJournal ? l.gubun + "계정" : "",
          onChange: function onChange(e) {
            upd(i, "acct", e.target.value);
            upd(i, "acctCode", "");
          },
          onKeyDown: function onKeyDown(e) {
            if (e.key === "Enter") {
              var t = l.acct.trim();
              var _src = _isJournal ? ACCOUNT_MASTER : ACCT_MASTER;
              var exact = _src.find(function (a) {
                return a.name === t;
              });
              if (!exact && t) {
                e.preventDefault();
                setPicker({
                  row: i,
                  q: t,
                  kind: _isJournal ? "jracct" : "acct"
                });
                return;
              }
              if (!t && l.gubun) {
                e.preventDefault();
                setPicker({
                  row: i,
                  q: "",
                  kind: _isJournal ? "jracct" : "acct"
                });
                return;
              }
              if (exact) upd(i, "acctCode", String(exact.code || ""));
            }
            onCellKey(e, i, "acct");
          }
        }), React.createElement("button", {
          type: "button",
          className: "srch-btn",
          tabIndex: -1,
          onClick: function onClick() {
            return setPicker({
              row: i,
              q: l.acct,
              kind: _isJournal ? "jracct" : "acct"
            });
          }
        }, I.search));
      }
      if (c.key === "account" && isCashRow(l) && String(l.partner || "").trim() && !String(l.account || "").trim()) return React.createElement("div", {
        key: "account",
        className: "vc vc-in vc-blocked" + hidCls,
        title: "\uAC70\uB798\uCC98\uAC00 \uC788\uB294 \uC785\uAE08\xB7\uC9C0\uAE09\uC740 \uC678\uC0C1\uAC12 \uBC1B\uAE30\xB7\uC8FC\uAE30\uB85C \uBD05\uB2C8\uB2E4"
      }, React.createElement("input", {
        "data-cell": "".concat(i, "-account"),
        value: "",
        placeholder: l.gubun === "입금" ? "외상매출금" : "외상매입금",
        disabled: true
      }));
      if (c.key === "account") return React.createElement("div", {
        key: "account",
        className: "vc vc-in" + hidCls + (invalid.has("".concat(i, "-account")) ? " vc-bad" : "")
      }, React.createElement("input", {
        "data-cell": "".concat(i, "-account"),
        value: dv(c, l, "account"),
        onChange: function onChange(e) {
          upd(i, "account", e.target.value);
          upd(i, "accAuto", false);
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === "Enter") {
            var t = l.account.trim();
            var exact = ACCOUNT_MASTER.find(function (a) {
              return a.name === t;
            });
            if (!exact && t) {
              e.preventDefault();
              setPicker({
                row: i,
                q: t,
                kind: "account"
              });
              return;
            }
          }
          onCellKey(e, i, "account");
        }
      }), React.createElement("button", {
        type: "button",
        className: "srch-btn",
        tabIndex: -1,
        onClick: function onClick() {
          return setPicker({
            row: i,
            q: l.account,
            kind: "account"
          });
        }
      }, I.search));
      if (c.key === "partner") return React.createElement("div", {
        key: "partner",
        className: "vc vc-in" + hidCls + (invalid.has("".concat(i, "-partner")) ? " vc-bad" : ""),
        style: {
          display: "flex",
          alignItems: "center"
        }
      }, displayCols.some(function (dc) {
        return dc.key === "pcode";
      }) ? null : function () {
        var code = l.partnerCode || (PARTNER_MASTER.find(function (p) {
          return p.name === l.partner.trim();
        }) || {}).code;
        return code ? React.createElement("span", {
          className: "srch-code",
          title: "\uAC70\uB798\uCC98 \uCF54\uB4DC"
        }, code) : null;
      }(), React.createElement("input", {
        "data-cell": "".concat(i, "-partner"),
        value: dv(c, l, "partner"),
        onChange: function onChange(e) {
          upd(i, "partner", e.target.value);
          if (!e.target.value.trim()) upd(i, "partnerCode", "");
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === "Enter") {
            var t = l.partner.trim();
            var exact = PARTNER_MASTER.find(function (p) {
              return p.name === t;
            });
            {
              var pc = !exact && t ? PARTNER_MASTER.find(function (p) {
                return String(p.code || "") === t;
              }) : null;
              if (pc) {
                upd(i, "partner", pc.name);
                upd(i, "partnerCode", String(pc.code || ""));
                onCellKey(e, i, "partner");
                return;
              }
            }
            if (!exact && t && !l.partnerCode) {
              e.preventDefault();
              setPicker({
                row: i,
                q: t,
                kind: "partner"
              });
              return;
            }
            if (exact && !l.partnerCode) upd(i, "partnerCode", String(exact.code || ""));
          }
          onCellKey(e, i, "partner");
        }
      }), React.createElement("button", {
        type: "button",
        className: "srch-btn",
        tabIndex: -1,
        onClick: function onClick() {
          return setPicker({
            row: i,
            q: l.partner,
            kind: "partner"
          });
        }
      }, I.search));
      if (c.key === "jrpartner") {
        var _isJournal2 = l.gubun === "차변" || l.gubun === "대변";
        return React.createElement("div", {
          key: "jrpartner",
          className: "vc vc-in" + hidCls + (_isJournal2 ? "" : " vc-blocked"),
          style: {
            display: "flex",
            alignItems: "center"
          }
        }, function () {
          var code = l.jrpartnerCode || (PARTNER_MASTER.find(function (p) {
            return p.name === (l.jrpartner || "").trim();
          }) || {}).code;
          return code ? React.createElement("span", {
            className: "srch-code",
            title: "\uAC70\uB798\uCC98 \uCF54\uB4DC"
          }, code) : null;
        }(), React.createElement("input", {
          "data-cell": "".concat(i, "-jrpartner"),
          value: _isJournal2 ? dv(c, l, "jrpartner") : "",
          disabled: !_isJournal2,
          placeholder: _isJournal2 ? l.gubun + " 거래처" : "",
          onChange: function onChange(e) {
            upd(i, "jrpartner", e.target.value);
            if (!e.target.value.trim()) upd(i, "jrpartnerCode", "");
          },
          onKeyDown: function onKeyDown(e) {
            if (e.key === "Enter") {
              var t = (l.jrpartner || "").trim();
              var exact = PARTNER_MASTER.find(function (p) {
                return p.name === t;
              });
              if (!exact && t && !l.jrpartnerCode) {
                e.preventDefault();
                setPicker({
                  row: i,
                  q: t,
                  kind: "jrpartner"
                });
                return;
              }
              if (exact && !l.jrpartnerCode) upd(i, "jrpartnerCode", String(exact.code || ""));
            }
            onCellKey(e, i, "jrpartner");
          }
        }), React.createElement("button", {
          type: "button",
          className: "srch-btn",
          tabIndex: -1,
          disabled: !_isJournal2,
          onClick: function onClick() {
            return setPicker({
              row: i,
              q: l.jrpartner || "",
              kind: "jrpartner"
            });
          }
        }, I.search));
      }
      if (c.key === "memo") return React.createElement("div", {
        key: "memo",
        className: "vc vc-in" + hidCls
      }, React.createElement("input", {
        "data-cell": "".concat(i, "-memo"),
        value: dv(c, l, "memo"),
        onChange: function onChange(e) {
          return upd(i, "memo", e.target.value);
        },
        onKeyDown: function onKeyDown(e) {
          return onCellKey(e, i, "memo");
        }
      }));
      if (c.key === "debit") return React.createElement("div", {
        key: "debit",
        className: "vc vc-in" + hidCls + (invalid.has("".concat(i, "-amt")) && !(l.gubun === "지급" || l.gubun === "대변") ? " vc-bad" : "") + (l.gubun === "지급" || l.gubun === "대변" ? " vc-blocked" : "")
      }, React.createElement("input", {
        "data-cell": "".concat(i, "-debit"),
        disabled: l.gubun === "지급" || l.gubun === "대변",
        inputMode: "numeric",
        className: "r",
        placeholder: "",
        value: l.kind === "입금" && numOf(l.amount) ? numOf(l.amount).toLocaleString("ko-KR") : "",
        onChange: function onChange(e) {
          var v = e.target.value.replace(/[^\d]/g, "");
          setInvalid(function (s) {
            if (!s.has("".concat(i, "-amt"))) return s;
            var n = new Set(s);
            n.delete("".concat(i, "-amt"));
            return n;
          });
          setLines(function (ls) {
            return ls.map(function (x, j) {
              return j === i ? _objectSpread(_objectSpread({}, x), {}, {
                kind: "입금",
                gubun: x.gubun === "입금" || x.gubun === "차변" ? x.gubun : "입금",
                amount: v
              }) : x;
            });
          });
        },
        onKeyDown: function onKeyDown(e) {
          return onCellKey(e, i, "debit");
        }
      }));
      if (c.key === "credit") return React.createElement("div", {
        key: "credit",
        className: "vc vc-in" + hidCls + (invalid.has("".concat(i, "-amt")) && !(l.gubun === "입금" || l.gubun === "차변") ? " vc-bad" : "") + (l.gubun === "입금" || l.gubun === "차변" ? " vc-blocked" : "")
      }, React.createElement("input", {
        "data-cell": "".concat(i, "-credit"),
        disabled: l.gubun === "입금" || l.gubun === "차변",
        inputMode: "numeric",
        className: "r",
        placeholder: "",
        value: l.kind === "출금" && numOf(l.amount) ? numOf(l.amount).toLocaleString("ko-KR") : "",
        onChange: function onChange(e) {
          var v = e.target.value.replace(/[^\d]/g, "");
          setInvalid(function (s) {
            if (!s.has("".concat(i, "-amt"))) return s;
            var n = new Set(s);
            n.delete("".concat(i, "-amt"));
            return n;
          });
          setLines(function (ls) {
            return ls.map(function (x, j) {
              return j === i ? _objectSpread(_objectSpread({}, x), {}, {
                kind: "출금",
                gubun: x.gubun === "지급" || x.gubun === "대변" ? x.gubun : "지급",
                amount: v
              }) : x;
            });
          });
        },
        onKeyDown: function onKeyDown(e) {
          return onCellKey(e, i, "credit");
        }
      }));
      return React.createElement("div", {
        key: c.key,
        className: "vc vc-in" + hidCls
      }, React.createElement("input", {
        "data-cell": "".concat(i, "-").concat(c.key),
        value: l[c.key] != null && l[c.key] !== "" ? l[c.key] : lineActive(l) ? c.def && (c.def.dflt || c.def.text) || "" : "",
        onChange: function onChange(e) {
          return upd(i, c.key, e.target.value);
        },
        onKeyDown: function onKeyDown(e) {
          return onCellKey(e, i, c.key);
        }
      }));
    }));
  }), React.createElement("div", {
    className: "vch-grid vch-foot",
    style: {
      gridTemplateColumns: tmpl
    }
  }, React.createElement("div", {
    className: "vc c",
    style: {
      whiteSpace: "nowrap"
    }
  }, "\uD569\uACC4"), displayCols.map(function (c) {
    return React.createElement("div", {
      key: c.key,
      className: "vc ".concat(c.key === "debit" || c.key === "credit" ? "r" : "", " ").concat(ecfg && c.hidden ? "is-colhidden" : "")
    }, c.key === "debit" && sumIn ? React.createElement("b", null, fmt(sumIn)) : c.key === "credit" && sumOut ? React.createElement("b", null, fmt(sumOut)) : null);
  }))), ecfg && ecolPop ? function () {
    var pc = ec.allCols.find(function (c) {
      return c.key === ecolPop.key;
    });
    return React.createElement(ColCfgPopover, {
      col: pc,
      x: ecolPop.x,
      y: ecolPop.y,
      onAddNew: function onAddNew() {
        return setEAddColOpen(true);
      },
      onRename: ec.renameCol,
      onToggle: ec.toggleCol,
      onRemove: ec.removeCol,
      onEdit: function onEdit(d) {
        return setEEditCol(d);
      },
      onClose: function onClose() {
        return setEcolPop(null);
      }
    });
  }() : null)), React.createElement(InfoPanelBody, {
    api: panelApi,
    ctx: panelCtx,
    cfg: ecfg,
    panels: panelApi.panels,
    baseId: (panelApi.panels[0] || {}).id,
    subFor: function subFor(pn) {
      return activeLine && activeLine.partner ? activeLine.partner : null;
    },
    onAddField: function onAddField(pid) {
      return setPanelPickFor(pid);
    },
    onRenamePanel: function onRenamePanel(id, name) {
      return setPanelNameFor({
        id: id,
        name: name
      });
    },
    onAddPanel: function onAddPanel() {
      return panelApi.addPanel();
    }
  })), err ? React.createElement(ConfirmModal, {
    open: true,
    title: "\uC785\uB825 \uD655\uC778",
    message: err,
    confirmLabel: "\uD655\uC778",
    onConfirm: function onConfirm() {
      return setErr("");
    },
    onClose: function onClose() {
      return setErr("");
    }
  }) : null), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: requestClose
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: submit
  }, initial ? "수정저장" : "저장", " ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8")))), rulesOpen ? React.createElement(CashRulesModal, {
    rules: rules,
    onClose: function onClose() {
      return setRulesOpen(false);
    },
    onSave: function onSave(v) {
      return setRules(v);
    }
  }) : null, picker ? picker.kind === "acct" ? React.createElement(PickerOverlay, {
    title: "\uACC4\uC88C \uAC80\uC0C9",
    items: ACCT_MASTER,
    fields: ["name", "code", "bank", "_q"],
    columns: [{
      key: "code",
      label: "코드",
      width: "90px",
      mono: true
    }, {
      key: "name",
      label: "계좌명",
      strong: true
    }, {
      key: "bank",
      label: "은행",
      width: "110px"
    }],
    initialQuery: picker.q,
    onPick: function onPick(it) {
      upd(picker.row, "acct", it.name);
      upd(picker.row, "acctCode", String(it.code || ""));
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusNext(r, "acct");
      }, 30);
    },
    onClose: function onClose() {
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusCell(r, "acct");
      }, 30);
    }
  }) : picker.kind === "jracct" ? React.createElement(PickerOverlay, {
    title: "\uACC4\uC815\uACFC\uBAA9 \uCF54\uB4DC\uB3C4\uC6C0",
    items: ACCOUNT_MASTER,
    fields: ["name", "code"],
    columns: [{
      key: "code",
      label: "코드",
      width: "90px",
      mono: true
    }, {
      key: "name",
      label: "계정과목명",
      strong: true
    }],
    initialQuery: picker.q,
    onPick: function onPick(it) {
      upd(picker.row, "acct", it.name);
      upd(picker.row, "acctCode", String(it.code || ""));
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusNext(r, "acct");
      }, 30);
    },
    onClose: function onClose() {
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusCell(r, "acct");
      }, 30);
    }
  }) : picker.kind === "jrpartner" ? React.createElement(PickerOverlay, {
    title: "\uAC70\uB798\uCC98 \uAC80\uC0C9",
    items: PARTNER_MASTER,
    fields: ["name", "code", "ceo", "region", "bank"],
    columns: [{
      key: "code",
      label: "코드",
      width: "80px",
      mono: true
    }, {
      key: "name",
      label: "거래처명",
      strong: true
    }, {
      key: "ceo",
      label: "대표",
      width: "80px"
    }, {
      key: "region",
      label: "지역",
      width: "90px"
    }, {
      key: "bank",
      label: "은행계좌",
      width: "minmax(150px,1.2fr)",
      mono: true
    }],
    initialQuery: picker.q,
    onPick: function onPick(it) {
      upd(picker.row, "jrpartner", it.name);
      upd(picker.row, "jrpartnerCode", String(it.code || ""));
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusNext(r, "jrpartner");
      }, 30);
    },
    onClose: function onClose() {
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusCell(r, "jrpartner");
      }, 30);
    }
  }) : picker.kind === "account" ? React.createElement(PickerOverlay, {
    title: "\uACC4\uC815\uACFC\uBAA9 \uAC80\uC0C9",
    items: ACCOUNT_MASTER,
    fields: ["name", "code"],
    columns: [{
      key: "code",
      label: "코드",
      width: "90px",
      mono: true
    }, {
      key: "name",
      label: "계정과목명",
      strong: true
    }],
    initialQuery: picker.q,
    onPick: function onPick(it) {
      upd(picker.row, "account", it.name);
      upd(picker.row, "accountCode", String(it.code || ""));
      upd(picker.row, "accAuto", false);
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusNext(r, "account");
      }, 30);
    },
    onClose: function onClose() {
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusCell(r, "account");
      }, 30);
    }
  }) : React.createElement(PickerOverlay, {
    title: "\uAC70\uB798\uCC98 \uAC80\uC0C9",
    items: PARTNER_MASTER,
    fields: ["name", "code", "ceo", "region", "bank"],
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
    }, {
      key: "bank",
      label: "은행계좌",
      width: "minmax(150px,1.2fr)",
      mono: true
    }],
    initialQuery: picker.q,
    onPick: function onPick(it) {
      upd(picker.row, "partner", it.name);
      upd(picker.row, "partnerCode", String(it.code || ""));
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusNext(r, "partner");
      }, 30);
    },
    onNew: function onNew() {
      window.location.href = "거래처등록.html";
    },
    onClose: function onClose() {
      var r = picker.row;
      setPicker(null);
      setTimeout(function () {
        return focusCell(r, "partner");
      }, 30);
    }
  }) : null, React.createElement(FlatAddColModal, {
    open: eAddColOpen,
    baseColumns: CASH_ENTRY_COLS,
    onAdd: function onAdd(c) {
      ec.addCustom(c);
      setEAddColOpen(false);
    },
    onClose: function onClose() {
      return setEAddColOpen(false);
    }
  }), hdrLk.UI(), hdrAddOpen ? React.createElement(AddColModal, {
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
          dflt: c.dflt || undefined
        }]);
      });
      setHdrAddOpen(false);
    },
    onClose: function onClose() {
      return setHdrAddOpen(false);
    }
  }) : null, hdrPop ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "colpop-scrim",
    onClick: function onClick() {
      return setHdrPop(null);
    }
  }), React.createElement("div", {
    className: "colpop",
    style: {
      left: hdrPop.x,
      top: hdrPop.y
    }
  }, React.createElement("div", {
    className: "colpop-head"
  }, React.createElement("span", {
    className: "colpop-sw"
  }), hdrPop.field.label), React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      setHdrPop(null);
      setHdrAddOpen(true);
    }
  }, "\uC0C8 \uD56D\uBAA9 \uCD94\uAC00"), React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      setHdrEdit(_objectSpread({}, hdrPop.field));
      setHdrPop(null);
    }
  }, "\uC124\uC815"), !hdrPop.field.locked ? React.createElement("button", {
    type: "button",
    className: "colpop-item colpop-danger",
    onClick: function onClick() {
      setHdrFields(function (prev) {
        return prev.filter(function (x) {
          return x.key !== hdrPop.field.key;
        });
      });
      setHdrPop(null);
    }
  }, "\uD56D\uBAA9 \uC0AD\uC81C") : null)) : null, hdrEdit ? React.createElement(AddColModal, {
    entryMode: true,
    types: hdrEdit.key === "__date" ? ["date"] : nmEntryTypes(["text", "money", "date", "lookup"], hdrEdit),
    existing: hdrFields,
    nextCode: "\uC0C1\uB2E8 \uD56D\uBAA9 \uC124\uC815",
    initial: hdrEdit.key === "__date" ? _objectSpread(_objectSpread({}, hdrEdit), {}, {
      type: "date"
    }) : _objectSpread(_objectSpread({}, hdrEdit), {}, {
      type: hdrEdit.type || "text"
    }),
    onAdd: function onAdd(c) {
      if (hdrEdit.key === "__date") {
        setDateLabel(c.label || "거래일자");
        setDateDflt(c.dflt || "");
      } else setHdrFields(function (prev) {
        return prev.map(function (x) {
          return x.key === hdrEdit.key ? _objectSpread(_objectSpread({}, x), {}, {
            label: c.label,
            dflt: c.dflt || "",
            type: c.type,
            srcCat: c.srcCat
          }) : x;
        });
      });
      setHdrEdit(null);
    },
    onClose: function onClose() {
      return setHdrEdit(null);
    }
  }) : null, panelPickFor ? React.createElement(PanelFieldPicker, {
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
      panelApi.renamePanel(panelNameFor.id, n);
      panelApi.setPanelFields(panelNameFor.id, fields);
      setPanelNameFor(null);
    },
    onClose: function onClose() {
      return setPanelNameFor(null);
    }
  }), React.createElement(FlatAddColModal, {
    open: !!eEditCol,
    initial: eEditCol,
    baseColumns: CASH_ENTRY_COLS,
    onAdd: function onAdd(c) {
      if (eEditCol._base) {
        ec.renameCol(eEditCol.key, c.label);
        ec.setColDefault(eEditCol.key, c.dflt);
      } else ec.updateCustom(eEditCol.key, c);
      setEEditCol(null);
    },
    onClose: function onClose() {
      return setEEditCol(null);
    }
  }), React.createElement(SaveViewModal, {
    open: eSaveOpen,
    code: nextViewCode(ec.views),
    onSave: function onSave(name) {
      ec.saveView(name);
      setESaveOpen(false);
      setEDonePrompt(false);
      setEcfg(false);
    },
    onClose: function onClose() {
      return setESaveOpen(false);
    }
  }), React.createElement(ConfirmModal, {
    open: !!eOwCode,
    title: "\uD654\uBA74 \uB36E\uC5B4\uC4F0\uAE30",
    message: function () {
      var v = ec.views.find(function (x) {
        return x.code === eOwCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC9C0\uAE08 \uD654\uBA74 \uAD6C\uC131\uC73C\uB85C \uB36E\uC5B4\uC4F0\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    confirmLabel: "\uB36E\uC5B4\uC4F0\uAE30",
    onConfirm: function onConfirm() {
      ec.overwriteView(eOwCode);
      setEOwCode(null);
    },
    onClose: function onClose() {
      return setEOwCode(null);
    }
  }), eDonePrompt ? function () {
    var av = ec.views.find(function (v) {
      return v.code === ec.activeView;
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
        return setEDonePrompt(false);
      }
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
      onClick: function onClick() {
        setEDonePrompt(false);
        ec.cancelCfg();
        setEcfg(false);
      }
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        setEDonePrompt(false);
        setEcfg(false);
        if (av) ec.overwriteView(av.code);
      }
    }, "\uD604\uC7AC \uC591\uC2DD\uC5D0 \uC801\uC6A9"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      onClick: function onClick() {
        setEDonePrompt(false);
        setESaveOpen(true);
      }
    }, "\uC2E0\uADDC \uC800\uC7A5")))));
  }() : null));
}
function SmsModal(_ref5) {
  var open = _ref5.open,
    initial = _ref5.initial,
    onSave = _ref5.onSave,
    onClose = _ref5.onClose;
  var _useState67 = useState(""),
    _useState68 = _slicedToArray(_useState67, 2),
    text = _useState68[0],
    setText = _useState68[1];
  var _useState69 = useState(null),
    _useState70 = _slicedToArray(_useState69, 2),
    preview = _useState70[0],
    setPreview = _useState70[1];
  useEffect(function () {
    if (open) {
      var t = initial || "";
      setText(t);
      setPreview(t ? parseSms(t) : null);
    }
  }, [open]);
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
  }, "\uC785\uCD9C\uAE08 \uBB38\uC790 \uBD99\uC5EC\uB123\uAE30")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, I.close)), React.createElement("div", {
    style: {
      padding: "16px 26px",
      display: "grid",
      gap: 12
    }
  }, React.createElement("textarea", {
    className: "fld-input",
    style: {
      minHeight: 120,
      resize: "vertical",
      font: "inherit"
    },
    value: text,
    onChange: function onChange(e) {
      setText(e.target.value);
      setPreview(null);
    }
  }), preview ? preview.length === 0 ? React.createElement("div", {
    style: {
      color: "var(--bad)",
      fontSize: 12.5
    }
  }, "\uC778\uC2DD\uB41C \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : React.createElement("table", {
    className: "paylist-tb"
  }, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uC77C\uC790"), React.createElement("th", null, "\uAD6C\uBD84"), React.createElement("th", null, "\uAC70\uB798\uCC98"), React.createElement("th", {
    style: {
      textAlign: "right"
    }
  }, "\uAE08\uC561"))), React.createElement("tbody", null, preview.map(function (p, i) {
    return React.createElement("tr", {
      key: i
    }, React.createElement("td", null, p.date), React.createElement("td", null, p.kind), React.createElement("td", null, p.partner), React.createElement("td", {
      style: {
        textAlign: "right"
      }
    }, fmt(p.amount)));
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
  }, "\uCDE8\uC18C"), preview && preview.length ? React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      return onSave(preview);
    }
  }, preview.length, "\uAC74 \uB4F1\uB85D") : React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      return setPreview(parseSms(text));
    }
  }, "\uBBF8\uB9AC\uBCF4\uAE30")))));
}
var CASH_COLUMNS = [{
  key: "id",
  label: "전표번호",
  width: "170px"
}, {
  key: "date",
  label: "일자",
  width: "104px"
}, {
  key: "kind",
  label: "구분",
  width: "76px"
}, {
  key: "partner",
  label: "거래처",
  width: "minmax(120px,1.3fr)"
}, {
  key: "amount",
  label: "금액",
  width: "120px"
}, {
  key: "memo",
  label: "메모",
  width: "minmax(110px,1fr)"
}, {
  key: "journal",
  label: "분개",
  width: "80px"
}, {
  key: "source",
  label: "출처",
  width: "92px"
}, {
  key: "srcText",
  label: "원문",
  width: "minmax(160px,1.6fr)"
}];
var cashMinPx = function cashMinPx(w) {
  var m = /minmax\((\d+)px/.exec(String(w));
  if (m) return Number(m[1]);
  var p = /^(\d+(?:\.\d+)?)px$/.exec(String(w).trim());
  return p ? Number(p[1]) : 110;
};
function CashTable(_ref6) {
  var rows = _ref6.rows,
    cfg = _ref6.cfg,
    onDelete = _ref6.onDelete,
    onOpen = _ref6.onOpen,
    cc = _ref6.cc,
    checked = _ref6.checked,
    setChecked = _ref6.setChecked;
  var RBASE = CASH_COLUMNS.map(function (c) {
    return {
      key: c.key,
      label: c.label,
      width: c.width,
      locked: c.key === "id"
    };
  });
  var _useState71 = useState(null),
    _useState72 = _slicedToArray(_useState71, 2),
    colPop = _useState72[0],
    setColPop = _useState72[1];
  var _useState73 = useState(false),
    _useState74 = _slicedToArray(_useState73, 2),
    addColOpen = _useState74[0],
    setAddColOpen = _useState74[1];
  var _useState75 = useState(null),
    _useState76 = _slicedToArray(_useState75, 2),
    editCol = _useState76[0],
    setEditCol = _useState76[1];
  var _useState77 = useState(function () {
      return new Set();
    }),
    _useState78 = _slicedToArray(_useState77, 2),
    expanded = _useState78[0],
    setExpanded = _useState78[1];
  var toggleJournal = function toggleJournal(id) {
    return setExpanded(function (prev) {
      var n = new Set(prev);
      if (n.has(id)) n.delete(id);else n.add(id);
      return n;
    });
  };
  var journalOf = cashJournal;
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
      var _rz$current = rz.current,
        key = _rz$current.key,
        x = _rz$current.x,
        w = _rz$current.w;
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
  var tmpl = "40px " + displayCols.map(function (c) {
    return c.width;
  }).join(" ") + " 46px";
  var rowMinPx = 40 + 46 + displayCols.reduce(function (a, c) {
    return a + cashMinPx(c.width);
  }, 0) + (displayCols.length + 1) * 12;
  var allOn = rows.length > 0 && checked.size === rows.length;
  var pg = useNmPage(rows, rows.length);
  var inSum = rows.filter(function (r) {
    return r.kind === "입금";
  }).reduce(function (s, r) {
    return s + r.amount;
  }, 0);
  var outSum = rows.filter(function (r) {
    return r.kind === "출금";
  }).reduce(function (s, r) {
    return s + r.amount;
  }, 0);
  var cellVal = function cellVal(c, r) {
    if (c.isCustom) return React.createElement("span", {
      className: "tc-val"
    }, (r[c.key] != null && r[c.key] !== "" ? r[c.key] : calcFlatCol(c.def, r, RBASE)) || "");
    switch (c.key) {
      case "id":
        return React.createElement("span", {
          className: "ln-text is-mono"
        }, r.id, isRecent(r) ? React.createElement("span", {
          className: "new-flag",
          style: {
            marginLeft: 6
          },
          title: "\uC624\uB298 \uC791\uC131\xB7\uC218\uC815\uD55C \uC804\uD45C"
        }, "\uCD5C\uADFC\uC791\uC131") : null);
      case "date":
        return React.createElement("span", {
          className: "tc-val is-mono"
        }, r.date);
      case "kind":
        return React.createElement("span", {
          className: "status-chip ".concat(r.kind === "입금" ? "s-완료" : r.kind === "출금" ? "s-미수금" : "s-대체")
        }, r.kind);
      case "partner":
        return React.createElement("span", {
          className: "ln-text"
        }, r.partner);
      case "amount":
        return React.createElement("span", {
          className: "tc-val is-mono",
          style: {
            color: r.kind === "출금" ? "var(--bad)" : r.kind === "대체" ? "var(--ink)" : "oklch(0.42 0.12 150)",
            fontWeight: 600
          }
        }, r.kind === "출금" ? "−" : r.kind === "대체" ? "" : "+", fmt(r.amount));
      case "memo":
        return React.createElement("span", {
          className: "tc-val"
        }, r.memo || "");
      case "srcText":
        return r.srcText ? React.createElement("span", {
          className: "tc-val",
          title: r.srcText,
          style: {
            color: "var(--ink-2)"
          }
        }, String(r.srcText).replace(/\s*\n\s*/g, " / ")) : React.createElement("span", {
          className: "tc-val"
        });
      case "journal":
        return React.createElement("button", {
          type: "button",
          className: "jr-btn ".concat(expanded.has(r.id) ? "is-open" : ""),
          title: expanded.has(r.id) ? "분개 닫기" : "분개 보기",
          onClick: function onClick() {
            return toggleJournal(r.id);
          }
        }, expanded.has(r.id) ? "닫기 ▴" : "보기 ▾");
      case "source":
        return React.createElement("span", {
          className: "status-chip ".concat(r.source === "문자" ? "s-주문" : ""),
          style: r.source === "문자" ? undefined : {
            background: "var(--bg-2)",
            color: "var(--ink-3)"
          }
        }, r.source === "문자" ? "문자" : "직접 입력");
      default:
        return React.createElement("span", {
          className: "tc-val"
        }, (r[c.key] === "—" ? "" : r[c.key]) || "");
    }
  };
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
  }, React.createElement("div", {
    className: "t-scroll"
  }, React.createElement("div", {
    className: "t-row t-head"
  }, React.createElement("div", {
    className: "tc-check"
  }, React.createElement("button", {
    type: "button",
    className: "cbx ".concat(allOn ? "is-on" : ""),
    "aria-label": "\uC804\uCCB4 \uC120\uD0DD",
    onClick: function onClick() {
      if (allOn) setChecked(new Set());else setChecked(new Set(rows.map(function (r) {
        return r.id;
      })));
    }
  }, allOn ? I.check : null)), displayCols.map(function (c, i) {
    return React.createElement("div", {
      key: c.key,
      className: "tc th-drag ".concat(c.key === "amount" ? "ck-price" : "", " ").concat(cfg && c.hidden ? "is-colhidden" : ""),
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
  }), React.createElement("div", {
    className: "tc"
  })), rows.length === 0 ? React.createElement("div", {
    className: "t-empty"
  }, "\uD45C\uC2DC\uD560 \uC785\uCD9C\uAE08 \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : pg.paged.map(function (r, ri) {
    return React.createElement(React.Fragment, {
      key: r.id + "-" + ri
    }, React.createElement("div", {
      className: "t-row t-click ".concat(checked.has(r.id) ? "is-checked" : "", " ").concat(isRecent(r) ? "row-new" : ""),
      onClick: function onClick(e) {
        if (e.target.closest("button")) return;
        if (onOpen) onOpen(r);
      },
      title: "\uB204\uB974\uBA74 \uC785\uB825\uD654\uBA74\uC5D0\uC11C \uC218\uC815"
    }, React.createElement("div", {
      className: "tc-check"
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(checked.has(r.id) ? "is-on" : "", " ").concat(isRecent(r) ? "cbx-new" : ""),
      "aria-label": "\uC120\uD0DD",
      onClick: function onClick() {
        return setChecked(function (prev) {
          var n = new Set(prev);
          if (n.has(r.id)) n.delete(r.id);else n.add(r.id);
          return n;
        });
      }
    }, checked.has(r.id) ? I.check : null)), displayCols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: "tc ".concat(c.key === "amount" ? "ck-price" : "", " ").concat(cfg && c.hidden ? "is-colhidden" : "")
      }, cellVal(c, r));
    }), React.createElement("div", {
      className: "tc"
    }, r.manual ? React.createElement("button", {
      type: "button",
      className: "row-print",
      title: "\uC0AD\uC81C",
      onClick: function onClick() {
        return onDelete(r);
      }
    }, I.trash) : null)), expanded.has(r.id) ? React.createElement("div", {
      className: "jr-panel"
    }, React.createElement("div", {
      className: "jr-title"
    }, "\uBD84\uAC1C\uB0B4\uC5ED \xB7 ", r.id), React.createElement("div", {
      className: "jr-grid jr-head"
    }, React.createElement("div", null, "\uAD6C\uBD84"), React.createElement("div", null, "\uACC4\uC815\uACFC\uBAA9 / \uACC4\uC88C"), React.createElement("div", {
      className: "r"
    }, "\uCC28\uBCC0"), React.createElement("div", {
      className: "r"
    }, "\uB300\uBCC0")), journalOf(r).map(function (j, k) {
      return React.createElement("div", {
        key: k,
        className: "jr-grid"
      }, React.createElement("div", null, React.createElement("span", {
        className: "jr-side ".concat(j.side === "차변" ? "is-dr" : "is-cr")
      }, j.side)), React.createElement("div", null, j.name), React.createElement("div", {
        className: "r is-mono"
      }, j.side === "차변" ? fmt(j.amt) : ""), React.createElement("div", {
        className: "r is-mono"
      }, j.side === "대변" ? fmt(j.amt) : ""));
    })) : null);
  }), React.createElement("div", {
    className: "t-row t-foot"
  }, React.createElement("div", {
    className: "tc-check"
  }), displayCols.map(function (c, i) {
    return React.createElement("div", {
      key: c.key,
      className: "tc ".concat(c.key === "amount" ? "ck-price" : "", " ").concat(cfg && c.hidden ? "is-colhidden" : "")
    }, i === 0 ? React.createElement("span", {
      className: "foot-label"
    }, "\uD569\uACC4 (", rows.length, "\uAC74)") : c.key === "amount" ? React.createElement("span", {
      className: "tc-val is-mono total-val"
    }, "\uFF0B", fmt(inSum), " / \u2212", fmt(outSum)) : null);
  }), React.createElement("div", {
    className: "tc"
  }))), cfg && colPop ? function () {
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
  }() : null, React.createElement(FlatAddColModal, {
    open: addColOpen,
    baseColumns: RBASE,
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
    baseColumns: RBASE,
    onAdd: function onAdd(c) {
      if (editCol._base) {
        cc.renameCol(editCol.key, c.label);
        cc.setColDefault(editCol.key, c.dflt);
      } else cc.updateCustom(editCol.key, c);
      setEditCol(null);
    },
    onClose: function onClose() {
      return setEditCol(null);
    }
  })), React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: pg.setPage,
    pos: "is-bot"
  }));
}
function CashDetail(_ref7) {
  var rows = _ref7.rows,
    onOpen = _ref7.onOpen;
  var asc = rows.slice().sort(function (a, b) {
    return a.date > b.date ? 1 : a.date < b.date ? -1 : 0;
  });
  var bal = 0;
  var _useState79 = useState(function () {
      return new Set();
    }),
    _useState80 = _slicedToArray(_useState79, 2),
    collapsed = _useState80[0],
    setCollapsed = _useState80[1];
  var toggle = function toggle(id) {
    return setCollapsed(function (prev) {
      var n = new Set(prev);
      if (n.has(id)) n.delete(id);else n.add(id);
      return n;
    });
  };
  var journalOf = cashJournal;
  var tmpl = "110px 110px 64px minmax(140px,1fr) minmax(120px,0.9fr) minmax(120px,1fr) 120px 120px 130px";
  var rowMin = 110 + 110 + 64 + 140 + 120 + 120 + 120 + 120 + 130 + 9 * 12;
  return React.createElement("div", {
    className: "table-card",
    style: {
      "--cols-template": tmpl,
      "--row-min": rowMin + "px"
    }
  }, React.createElement("div", {
    className: "t-scroll"
  }, React.createElement("div", {
    className: "t-row t-head"
  }, React.createElement("div", {
    className: "tc"
  }, "\uC77C\uC790"), React.createElement("div", {
    className: "tc"
  }, "\uC804\uD45C\uBC88\uD638"), React.createElement("div", {
    className: "tc"
  }, "\uAD6C\uBD84"), React.createElement("div", {
    className: "tc"
  }, "\uACC4\uC815\uACFC\uBAA9 / \uACC4\uC88C"), React.createElement("div", {
    className: "tc"
  }, "\uAC70\uB798\uCC98"), React.createElement("div", {
    className: "tc"
  }, "\uC801\uC694"), React.createElement("div", {
    className: "tc ck-price"
  }, "\uCC28\uBCC0"), React.createElement("div", {
    className: "tc ck-price"
  }, "\uB300\uBCC0"), React.createElement("div", {
    className: "tc ck-price",
    title: "\uC785\uAE08 \u2212 \uCD9C\uAE08 \uB204\uC801"
  }, "\uC785\uCD9C\uAE08 \uC794\uC561")), asc.length === 0 ? React.createElement("div", {
    className: "t-empty"
  }, "\uD45C\uC2DC\uD560 \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : asc.map(function (r) {
    var inA = r.inAmt != null ? r.inAmt : r.kind === "입금" ? r.amount : 0;
    var outA = r.outAmt != null ? r.outAmt : r.kind === "출금" ? r.amount : 0;
    bal += inA - outA;
    var js = journalOf(r);
    return React.createElement(React.Fragment, {
      key: r.id
    }, js.map(function (j, k) {
      return React.createElement("div", {
        key: k,
        className: "t-row t-click",
        onClick: function onClick() {
          return onOpen && onOpen(r);
        },
        title: "\uB204\uB974\uBA74 \uC785\uB825\uD654\uBA74\uC5D0\uC11C \uC218\uC815"
      }, React.createElement("div", {
        className: "tc"
      }, k === 0 ? React.createElement("span", {
        className: "tc-val is-mono"
      }, r.date) : null), React.createElement("div", {
        className: "tc"
      }, k === 0 ? React.createElement("span", {
        className: "tc-val is-mono"
      }, r.id) : null), React.createElement("div", {
        className: "tc"
      }, React.createElement("span", {
        className: "jr-side ".concat(j.side === "차변" ? "is-dr" : "is-cr")
      }, j.side)), React.createElement("div", {
        className: "tc"
      }, React.createElement("span", {
        className: "ln-text"
      }, j.name)), React.createElement("div", {
        className: "tc"
      }, k === 0 ? React.createElement("span", {
        className: "tc-val"
      }, r.partner) : null), React.createElement("div", {
        className: "tc"
      }, k === 0 ? React.createElement("span", {
        className: "tc-val"
      }, r.memo || "") : null), React.createElement("div", {
        className: "tc ck-price"
      }, React.createElement("span", {
        className: "tc-val is-mono",
        style: {
          color: "oklch(0.42 0.12 150)"
        }
      }, j.side === "차변" ? fmt(j.amt) : "")), React.createElement("div", {
        className: "tc ck-price"
      }, React.createElement("span", {
        className: "tc-val is-mono",
        style: {
          color: "var(--bad)"
        }
      }, j.side === "대변" ? fmt(j.amt) : "")), React.createElement("div", {
        className: "tc ck-price"
      }, k === 0 ? React.createElement("span", {
        className: "tc-val is-mono",
        style: {
          fontWeight: 600,
          color: bal < 0 ? "var(--bad)" : "var(--ink)"
        }
      }, fmt(bal)) : null));
    }));
  }), React.createElement("div", {
    className: "t-row t-foot"
  }, React.createElement("div", {
    className: "tc"
  }, React.createElement("span", {
    className: "foot-label"
  }, "\uD569\uACC4 (", asc.length, "\uAC74)")), React.createElement("div", {
    className: "tc"
  }), React.createElement("div", {
    className: "tc"
  }), React.createElement("div", {
    className: "tc"
  }), React.createElement("div", {
    className: "tc"
  }), React.createElement("div", {
    className: "tc"
  }), React.createElement("div", {
    className: "tc ck-price"
  }, React.createElement("span", {
    className: "tc-val is-mono total-val"
  }, fmt(asc.reduce(function (s, r) {
    return s + journalOf(r).filter(function (j) {
      return j.side === "차변";
    }).reduce(function (a, j) {
      return a + j.amt;
    }, 0);
  }, 0)))), React.createElement("div", {
    className: "tc ck-price"
  }, React.createElement("span", {
    className: "tc-val is-mono total-val"
  }, fmt(asc.reduce(function (s, r) {
    return s + journalOf(r).filter(function (j) {
      return j.side === "대변";
    }).reduce(function (a, j) {
      return a + j.amt;
    }, 0);
  }, 0)))), React.createElement("div", {
    className: "tc ck-price"
  }, React.createElement("span", {
    className: "tc-val is-mono total-val"
  }, fmt(bal))))));
}
function CashPanel(_ref8) {
  var rows = _ref8.rows;
  var byDate = {};
  rows.forEach(function (r) {
    (byDate[r.date] = byDate[r.date] || []).push(r);
  });
  var dates = Object.keys(byDate).sort(function (a, b) {
    return a < b ? 1 : -1;
  });
  return React.createElement("div", {
    className: "kanban"
  }, dates.length === 0 ? React.createElement("div", {
    className: "t-empty",
    style: {
      gridColumn: "1/-1"
    }
  }, "\uD45C\uC2DC\uD560 \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : dates.map(function (d) {
    var list = byDate[d];
    var inS = list.filter(function (r) {
      return r.kind === "입금";
    }).reduce(function (s, r) {
      return s + r.amount;
    }, 0);
    var outS = list.filter(function (r) {
      return r.kind === "출금";
    }).reduce(function (s, r) {
      return s + r.amount;
    }, 0);
    return React.createElement("div", {
      key: d,
      className: "kan-card"
    }, React.createElement("div", {
      className: "kan-h"
    }, React.createElement("span", {
      className: "kan-partner",
      style: {
        fontSize: 15
      }
    }, d), React.createElement("span", {
      className: "kan-cnt"
    }, list.length, "\uAC74")), list.map(function (r) {
      return React.createElement("div", {
        key: r.id,
        className: "kan-item",
        style: {
          gridTemplateColumns: "1fr auto"
        }
      }, React.createElement("span", {
        className: "ln-text",
        style: {
          fontSize: 12
        }
      }, r.partner), React.createElement("span", {
        className: "tc-val is-mono",
        style: {
          fontSize: 12,
          color: r.kind === "출금" ? "var(--bad)" : "oklch(0.42 0.12 150)"
        }
      }, r.kind === "출금" ? "−" : "+", fmt(r.amount)));
    }), React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: 5,
        fontSize: 12
      }
    }, React.createElement("span", {
      style: {
        color: "var(--ink-3)"
      }
    }, "\uC785\uAE08 ", React.createElement("b", {
      style: {
        color: "oklch(0.42 0.12 150)"
      }
    }, fmt(inS))), React.createElement("span", {
      style: {
        color: "var(--ink-3)"
      }
    }, "\uCD9C\uAE08 ", React.createElement("b", {
      style: {
        color: "var(--bad)"
      }
    }, fmt(outS)))));
  }));
}
function App() {
  var _useState81 = useState(loadCash),
    _useState82 = _slicedToArray(_useState81, 2),
    records = _useState82[0],
    setRecords = _useState82[1];
  var _useState83 = useState("전체"),
    _useState84 = _slicedToArray(_useState83, 2),
    filter = _useState84[0],
    setFilter = _useState84[1];
  var _useState85 = useState(""),
    _useState86 = _slicedToArray(_useState85, 2),
    q = _useState86[0],
    setQ = _useState86[1];
  var qIn = useNmQueryInput(q, setQ);
  var _useState87 = useState(CASH_DFLT_RANGE),
    _useState88 = _slicedToArray(_useState87, 2),
    range = _useState88[0],
    setRange = _useState88[1];
  var _useState89 = useState(false),
    _useState90 = _slicedToArray(_useState89, 2),
    addOpen = _useState90[0],
    setAddOpen = _useState90[1];
  var _useState91 = useState(null),
    _useState92 = _slicedToArray(_useState91, 2),
    editRec = _useState92[0],
    setEditRec = _useState92[1];
  var _useState93 = useState(false),
    _useState94 = _slicedToArray(_useState93, 2),
    smsOpen = _useState94[0],
    setSmsOpen = _useState94[1];
  var _useState95 = useState(false),
    _useState96 = _slicedToArray(_useState95, 2),
    importOpen = _useState96[0],
    setImportOpen = _useState96[1];
  var setRecordsSaved = function setRecordsSaved(fn) {
    return setRecords(function (prev) {
      var next = typeof fn === "function" ? fn(prev) : fn;
      persistCash(next);
      return next;
    });
  };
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
      var A = {};
      rd(NM_LIST_KEY.계좌).forEach(function (a) {
        A[key(a.code || a.id)] = a;
      });
      var AC = {};
      ACCOUNT_MASTER.forEach(function (a) {
        AC[key(a.code)] = a;
        AC[key(a.name)] = a;
      });
      var fp = function fp(c) {
          return P[key(c)];
        },
        fa = function fa(c) {
          return A[key(c)];
        },
        fac = function fac(c) {
          return AC[key(c)];
        };
      var p0 = Object.values(P)[0] || {},
        a0 = Object.values(A)[0] || {};
      return {
        id: "cash",
        title: "입출금 엑셀 일괄 등록",
        noun: "입출금",
        match: [],
        noCode: true,
        fields: [{
          key: "date",
          label: "일자",
          type: "date",
          required: true,
          example: TODAY,
          aliases: ["거래일자", "날짜", "입금일", "지급일"]
        }, {
          key: "grp",
          label: "전표묶음",
          example: "",
          aliases: ["전표번호", "전표", "묶음"]
        }, {
          key: "gubun",
          label: "구분",
          type: "select",
          options: ["입금", "지급", "차변", "대변"],
          synonyms: {
            "출금": "지급",
            "수금": "입금"
          },
          required: true,
          example: "입금"
        }, {
          key: "acode",
          label: "계좌코드",
          example: a0.code || a0.id || "",
          aliases: ["계좌", "계좌 코드", "통장코드"]
        }, {
          key: "pcode",
          label: "거래처코드",
          required: true,
          example: p0.code || p0.id || "",
          aliases: ["거래처 코드", "업체코드"]
        }, {
          key: "pname",
          label: "거래처명",
          example: p0.name || "",
          aliases: ["거래처", "상호"]
        }, {
          key: "account",
          label: "계정과목",
          aliases: ["계정", "계정과목코드"]
        }, {
          key: "amount",
          label: "금액",
          type: "num",
          required: true,
          example: 100000,
          aliases: ["입금액", "출금액", "지급액"]
        }, {
          key: "memo",
          label: "적요",
          aliases: ["메모", "비고", "내용"]
        }],
        rules: [["거래처코드·계좌코드", "등록된 코드만 — 없는 코드는 오류"], ["계좌", "입금·지급은 계좌코드 필수"], ["구분", "입금 / 지급 / 차변 / 대변 (출금 → 지급)"], ["전표", "전표묶음이 같은 같은 일자 줄은 전표 하나, 비우면 한 줄 = 전표 하나"]],
        validate: function validate(v) {
          var e = {};
          if (v.pcode && !fp(v.pcode)) e.pcode = "없는 거래처코드";
          if ((v.gubun === "입금" || v.gubun === "지급") && !v.acode) e.acode = "입금·지급은 필수";else if (v.acode && !fa(v.acode)) e.acode = "없는 계좌코드";
          if (v.account && !fac(v.account)) e.account = "없는 계정과목";
          if (v.amount !== undefined && !(Number(v.amount) > 0)) e.amount = "0보다 커야 함";
          return Object.keys(e).length ? e : null;
        },
        makeCode: function makeCode() {
          return "";
        },
        toRecords: function toRecords(rows, list) {
          var cur = list || [];
          var groups = [],
            byK = {};
          rows.forEach(function (r, i) {
            var k = r.grp ? r.date + "|" + key(r.grp) : "row" + i;
            if (!byK[k]) {
              byK[k] = {
                date: r.date,
                rows: []
              };
              groups.push(byK[k]);
            }
            byK[k].rows.push(r);
          });
          var out = [];
          groups.forEach(function (g) {
            var vl = g.rows.map(function (r) {
              var p = fp(r.pcode) || {},
                a = fa(r.acode) || {},
                ac = r.account ? fac(r.account) : null;
              var kind = r.gubun === "입금" || r.gubun === "차변" ? "입금" : "출금";
              var o = {
                kind: kind,
                gubun: r.gubun,
                acct: a.name || "",
                account: ac ? ac.name : "",
                partner: p.name || r.pname || "",
                partnerCode: String(p.code || p.id || r.pcode),
                amount: Number(r.amount) || 0,
                memo: r.memo || ""
              };
              if (ac) o.accountCode = ac.code;
              return o;
            });
            var gset = new Set(vl.map(function (l) {
              return l.gubun === "차변" || l.gubun === "대변" ? "대체" : l.gubun === "입금" ? "입금" : "출금";
            }));
            var kind = gset.size === 1 ? _toConsumableArray(gset)[0] : "대체";
            var inAmt = vl.filter(function (l) {
              return l.gubun === "입금";
            }).reduce(function (s, l) {
              return s + l.amount;
            }, 0);
            var outAmt = vl.filter(function (l) {
              return l.gubun === "지급";
            }).reduce(function (s, l) {
              return s + l.amount;
            }, 0);
            var drAmt = vl.filter(function (l) {
              return l.gubun !== "대변";
            }).reduce(function (s, l) {
              return s + l.amount;
            }, 0);
            var amount = kind === "입금" ? inAmt : kind === "출금" ? outAmt : drAmt;
            var rec = stampSaved(_objectSpread(_objectSpread({}, vl[0]), {}, {
              date: g.date,
              kind: kind,
              amount: amount,
              inAmt: inAmt,
              outAmt: outAmt,
              partner: vl[0].partner + (vl.length > 1 ? " \uC678 ".concat(vl.length - 1) : ""),
              source: "엑셀",
              lines: vl,
              id: nextCashId([].concat(_toConsumableArray(out), _toConsumableArray(cur))),
              manual: true
            }));
            out.push(rec);
          });
          return out;
        }
      };
    }();
  }, [importOpen]);
  var _useState97 = useState(""),
    _useState98 = _slicedToArray(_useState97, 2),
    smsInitial = _useState98[0],
    setSmsInitial = _useState98[1];
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "F2" && !addOpen && !smsOpen) {
        e.preventDefault();
        setAddOpen(true);
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [addOpen, smsOpen]);
  var _useState99 = useState(false),
    _useState100 = _slicedToArray(_useState99, 2),
    cfg = _useState100[0],
    setCfg = _useState100[1];
  var _useState101 = useState(false),
    _useState102 = _slicedToArray(_useState101, 2),
    saveOpen = _useState102[0],
    setSaveOpen = _useState102[1];
  var _useState103 = useState(false),
    _useState104 = _slicedToArray(_useState103, 2),
    donePrompt = _useState104[0],
    setDonePrompt = _useState104[1];
  var _useState105 = useState(null),
    _useState106 = _slicedToArray(_useState105, 2),
    owCode = _useState106[0],
    setOwCode = _useState106[1];
  var _useState107 = useState(false),
    _useState108 = _slicedToArray(_useState107, 2),
    viewPickOpen = _useState108[0],
    setViewPickOpen = _useState108[1];
  var _useState109 = useState("조회"),
    _useState110 = _slicedToArray(_useState109, 2),
    view = _useState110[0],
    setView = _useState110[1];
  var _useState111 = useState("기본"),
    _useState112 = _slicedToArray(_useState111, 2),
    period = _useState112[0],
    setPeriod = _useState112[1];
  var _useState113 = useState(false),
    _useState114 = _slicedToArray(_useState113, 2),
    pdOpen = _useState114[0],
    setPdOpen = _useState114[1];
  var _useState115 = useState("기본"),
    _useState116 = _slicedToArray(_useState115, 2),
    pdDraft = _useState116[0],
    setPdDraft = _useState116[1];
  var _useState117 = useState(function () {
      return new URLSearchParams(window.location.search).get("q") ? {
        from: "",
        to: ""
      } : CASH_DFLT_RANGE;
    }),
    _useState118 = _slicedToArray(_useState117, 2),
    appliedRange = _useState118[0],
    setAppliedRange = _useState118[1];
  var _useState119 = useState(function () {
      return new Set();
    }),
    _useState120 = _slicedToArray(_useState119, 2),
    checked = _useState120[0],
    setChecked = _useState120[1];
  var CASH_RBASE = CASH_COLUMNS.map(function (c) {
    return {
      key: c.key,
      label: c.label,
      width: c.width,
      locked: c.key === "id"
    };
  });
  var cc = useColConfig({
    allColumns: CASH_RBASE,
    defaultVisible: CASH_RBASE.map(function (c) {
      return c.key;
    }),
    prefix: "nonamed.cash"
  });
  useEffect(function () {
    cc.setCfg(!!cfg);
  }, [cfg]);
  useHotkeys({
    F10: function F10() {
      if (cfg) setDonePrompt(true);else setCfg(true);
    }
  });
  var copyChecked = function copyChecked() {
    var rows = records.filter(function (r) {
      return checked.has(r.id);
    });
    var txt = rows.map(function (r) {
      return [r.id, r.date, r.kind, r.partner, r.amount, r.memo || ""].join("\t");
    }).join("\n");
    try {
      navigator.clipboard.writeText(txt);
    } catch (e) {}
    showToast(rows.length + "건을 복사했습니다");
  };
  var deleteChecked = function deleteChecked() {
    setRecords(function (prev) {
      var next = prev.filter(function (r) {
        return !checked.has(r.id);
      });
      persistCash(next);
      return next;
    });
    showToast(checked.size + "건을 삭제했습니다");
    setChecked(new Set());
  };
  var addRecords = function addRecords(items) {
    setRecords(function (prev) {
      var cur = prev;
      items.forEach(function (it) {
        var rec = stampSaved(_objectSpread(_objectSpread({}, it), {}, {
          id: nextCashId(cur),
          manual: true
        }));
        cur = [rec].concat(_toConsumableArray(cur));
      });
      persistCash(cur);
      return cur;
    });
  };
  var updateRecord = function updateRecord(orig, items) {
    setRecords(function (prev) {
      var first = stampSaved(_objectSpread(_objectSpread(_objectSpread({}, orig), items[0]), {}, {
        id: orig.id,
        manual: true
      }));
      var cur = prev.map(function (r) {
        return r.id === orig.id ? first : r;
      });
      items.slice(1).forEach(function (it) {
        var rec = _objectSpread(_objectSpread({}, it), {}, {
          id: nextCashId(cur),
          manual: true
        });
        cur = [rec].concat(_toConsumableArray(cur));
      });
      persistCash(cur);
      return cur;
    });
  };
  var removeRecord = function removeRecord(r) {
    setRecords(function (prev) {
      var next = prev.filter(function (x) {
        return x !== r;
      });
      persistCash(next);
      return next;
    });
    showToast(r.id + " 내역을 삭제했습니다");
  };
  var drFix = function drFix(v) {
    var m = /^(\d{5,})(-\d{2}-\d{2})$/.exec(v);
    return m ? m[1].slice(0, 4) + m[2] : v;
  };
  var filtered = records.filter(function (r) {
    if (filter !== "전체" && r.kind !== filter) return false;
    if (!inPeriod(r.date, period, appliedRange)) return false;
    if (!q.trim()) return true;
    var s = q.trim().toLowerCase();
    return [r.partner, r.memo, r.id].some(function (v) {
      return (v || "").toLowerCase().includes(s);
    });
  }).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : -1;
  });
  var exportExcel = function exportExcel() {
    var base = CASH_COLUMNS.map(function (c) {
      return {
        key: c.key,
        label: c.label
      };
    });
    var cols = cc.visibleCols.filter(function (c) {
      return c.key !== "journal";
    });
    var matrix = filtered.map(function (r) {
      return cols.map(function (c) {
        if (c.isCustom) return (r[c.key] != null && r[c.key] !== "" ? r[c.key] : calcFlatCol(c.def, r, base)) || "";
        if (c.key === "amount") return r.kind === "출금" ? -r.amount : r.amount;
        if (c.key === "source") return r.source === "문자" ? "문자" : "직접 입력";
        var v = r[c.key];
        return v == null || v === "—" ? "" : String(v);
      });
    });
    nmExcel("\uC785\uCD9C\uAE08_".concat(TODAY), cols.map(function (c) {
      return c.label;
    }), matrix);
    showToast("".concat(filtered.length, "\uAC74\uC744 \uB0B4\uB824\uBC1B\uC558\uC2B5\uB2C8\uB2E4"));
  };
  var counts = {
    전체: records.length,
    입금: records.filter(function (r) {
      return r.kind === "입금";
    }).length,
    출금: records.filter(function (r) {
      return r.kind === "출금";
    }).length
  };
  return React.createElement("div", {
    className: "layout",
    "data-density": "\uC5EC\uC720"
  }, React.createElement(Sidebar, {
    active: "collect"
  }), React.createElement("div", {
    className: "main"
  }, React.createElement(TopBar, null), React.createElement("div", {
    className: "content ".concat(cfg ? "is-cfg-mode" : "")
  }, React.createElement("header", {
    className: "page-head"
  }, React.createElement("div", {
    className: "page-head-l"
  }, React.createElement("div", {
    className: "view-row"
  }, React.createElement("div", {
    className: "view-tabs"
  }, ["조회", "상세", "패널"].map(function (v) {
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "view-tab ".concat(view === v ? "is-on" : "", " ").concat(cfg ? "is-disabled" : ""),
      disabled: cfg,
      onClick: function onClick() {
        if (!cfg) setView(v);
      }
    }, v);
  })), React.createElement("div", {
    className: "hist-strip"
  }, React.createElement("span", {
    className: "hist-label"
  }, "\uCD5C\uADFC \uC804\uD45C"), React.createElement("div", {
    className: "hist-items"
  }, records.slice(0, 6).map(function (r) {
    return React.createElement("button", {
      key: r.id,
      type: "button",
      className: "hist-chip",
      onClick: function onClick() {
        return setEditRec(r);
      },
      title: "".concat(r.partner || r.account, " \xB7 ").concat(fmt(r.amount), "\uC6D0")
    }, React.createElement("span", {
      className: "hc-date"
    }, r.date.slice(5)), React.createElement("span", {
      className: "hc-partner"
    }, r.partner || r.account || r.kind), React.createElement("span", {
      className: "hc-amt"
    }, fmt(r.amount)));
  })))), React.createElement("button", {
    type: "button",
    className: "btn-primary title-add",
    onClick: function onClick() {
      return setAddOpen(true);
    }
  }, "\uC2E0\uADDC ", React.createElement("kbd", {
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
    }, I.chevron || "▾")), viewPickOpen ? React.createElement(React.Fragment, null, React.createElement("div", {
      className: "cfg-scrim",
      onClick: function onClick() {
        return setViewPickOpen(false);
      }
    }), React.createElement("div", {
      className: "cfg-menu active-view-menu"
    }, React.createElement("div", {
      className: "vpm-menu-h"
    }, "\uC800\uC7A5\uB41C \uD654\uBA74"), React.createElement("div", {
      className: "vpm-list"
    }, cc.views.map(function (v) {
      return React.createElement("div", {
        key: v.code,
        className: "vpm-item ".concat(v.code === cc.activeView ? "is-on" : "")
      }, React.createElement("button", {
        type: "button",
        className: "vpm-pick",
        onClick: function onClick() {
          cc.applyView(v.code);
          setViewPickOpen(false);
        }
      }, React.createElement("span", {
        className: "vpm-code"
      }, v.code), React.createElement("span", {
        className: "vpm-name"
      }, v.name)));
    })))) : null);
  }() : null), React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, view === "조회" ? React.createElement(React.Fragment, null, cfg ? React.createElement(ViewPresetMenu, {
    views: cc.views,
    activeCode: cc.activeView,
    enabled: cfg,
    onApply: cc.applyView,
    onSaveNew: function onSaveNew() {
      return setSaveOpen(true);
    },
    onOverwrite: function onOverwrite(c) {
      return setOwCode(c);
    },
    onRename: cc.renameView,
    onDelete: cc.deleteView
  }) : null) : null, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    disabled: cfg,
    onClick: function onClick() {
      if (!cfg) exportExcel();
    }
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
  })), " \uC5D1\uC140 \uC77C\uAD04 \uB4F1\uB85D"), React.createElement("button", {
    type: "button",
    className: "btn-ghost ".concat(cfg ? "is-on-cfg" : ""),
    onClick: function onClick() {
      if (cfg) setDonePrompt(true);else setCfg(true);
    }
  }, React.createElement(CfgLabel, {
    on: cfg
  })))), React.createElement("div", {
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
          showToast("끝 일자가 시작 일자보다 빠르거나 형식이 맞지 않습니다", "info");
          return;
        }
        setAppliedRange(range);
        setPeriod("기본");
        setPdOpen(false);
      }
    }, I.search, " \uAC80\uC0C9"), React.createElement("button", {
      type: "button",
      className: "dr-savedef",
      onClick: function onClick() {
        var f = range.from ? new Date(range.from) : null;
        var t = new Date(TODAY);
        var back = f ? Math.max(0, Math.round((t - f) / (1000 * 60 * 60 * 24 * 30.4))) : 3;
        try {
          localStorage.setItem("nonamed.cash.defaultRange.v1", JSON.stringify({
            back: back
          }));
        } catch (e) {}
        showToast("\uAE30\uBCF8 \uAE30\uAC04\uC744 \uCD5C\uADFC ".concat(back, "\uAC1C\uC6D4\uB85C \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4"));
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
    placeholder: "\uAC70\uB798\uCC98\xB7\uBA54\uBAA8\xB7\uC804\uD45C\uBC88\uD638 \uAC80\uC0C9",
    value: qIn.value,
    onChange: qIn.onChange,
    onKeyDown: qIn.onKeyDown,
    onPaste: function onPaste(e) {
      var _ref9;
      var text = ((_ref9 = e.clipboardData || window.clipboardData) === null || _ref9 === void 0 ? void 0 : _ref9.getData("text")) || "";
      var parsed = parseSms(text);
      if (parsed.length > 0) {
        e.preventDefault();
        setSmsInitial(text);
        setSmsOpen(true);
        setQ("");
      }
    }
  })), React.createElement("div", {
    className: "seg seg-sm period-status"
  }, FILTER_TABS.map(function (k) {
    return React.createElement("button", {
      key: k,
      type: "button",
      className: "seg-item ".concat(filter === k ? "is-on" : ""),
      onClick: function onClick() {
        return setFilter(k);
      }
    }, k, " ", React.createElement("span", {
      style: {
        opacity: .55,
        fontSize: 11
      }
    }, counts[k] || 0));
  }))), checked.size > 0 ? React.createElement("div", {
    className: "toolbar"
  }, React.createElement("div", {
    className: "tb-meta"
  }, React.createElement("span", {
    className: "tb-selcnt"
  }, checked.size, "\uAC74 \uC120\uD0DD"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: copyChecked
  }, "\uBCF5\uC0AC"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm btn-danger",
    onClick: deleteChecked
  }, "\uC120\uD0DD \uC0AD\uC81C"))) : null, view === "조회" ? React.createElement(CashTable, {
    rows: filtered,
    cfg: cfg,
    onDelete: removeRecord,
    onOpen: function onOpen(r) {
      return setEditRec(r);
    },
    cc: cc,
    checked: checked,
    setChecked: setChecked
  }) : view === "상세" ? React.createElement(CashDetail, {
    rows: filtered,
    onOpen: function onOpen(r) {
      return setEditRec(r);
    }
  }) : React.createElement(CashPanel, {
    rows: filtered
  }))), React.createElement(SaveViewModal, {
    open: saveOpen,
    code: nextViewCode(cc.views),
    onSave: function onSave(name) {
      cc.saveView(name);
      setSaveOpen(false);
      setDonePrompt(false);
      setCfg(false);
    },
    onClose: function onClose() {
      return setSaveOpen(false);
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
  }), donePrompt ? function () {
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
      onClick: function onClick() {
        return setDonePrompt(false);
      }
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
      onClick: function onClick() {
        setDonePrompt(false);
        cc.cancelCfg();
        setCfg(false);
      }
    }, "\uCDE8\uC18C"), React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        setDonePrompt(false);
        setCfg(false);
        if (av) cc.overwriteView(av.code);
      }
    }, "\uD604\uC7AC \uC591\uC2DD\uC5D0 \uC801\uC6A9"), React.createElement("button", {
      type: "button",
      className: "btn-primary",
      onClick: function onClick() {
        setDonePrompt(false);
        setSaveOpen(true);
      }
    }, "\uC2E0\uADDC \uC800\uC7A5")))));
  }() : null, React.createElement(CashModal, {
    open: addOpen || !!editRec,
    initial: editRec,
    onSave: function onSave(items) {
      if (editRec) {
        updateRecord(editRec, items);
        setEditRec(null);
        showToast(editRec.id + " 전표를 수정했습니다");
      } else {
        addRecords(items);
        setAddOpen(false);
        showToast(items.length + "건을 등록했습니다");
      }
    },
    onClose: function onClose() {
      setAddOpen(false);
      setEditRec(null);
    }
  }), importOpen && window.ImportWizard ? React.createElement(window.ImportWizard, {
    open: true,
    adapter: importAdapter,
    list: records,
    setList: setRecordsSaved,
    onClose: function onClose() {
      return setImportOpen(false);
    }
  }) : null, React.createElement(SmsModal, {
    open: smsOpen,
    initial: smsInitial,
    onSave: function onSave(items) {
      addRecords(items);
      setSmsOpen(false);
      setSmsInitial("");
      showToast(items.length + "건이 문자에서 등록되었습니다");
    },
    onClose: function onClose() {
      setSmsOpen(false);
      setSmsInitial("");
    }
  }));
}
var css = "\n.paylist-tb{ width:100%; border-collapse:collapse; font-size:12.5px; }\n.paylist-tb th{ text-align:left; font-size:11px; color:var(--ink-3); font-weight:600; padding:6px 8px; border-bottom:1px solid var(--line); }\n.paylist-tb td{ padding:7px 8px; border-bottom:1px solid var(--line-soft); }\n.status-chip.s-\uC785\uAE08{ background: color-mix(in oklab, var(--good) 18%, transparent); color: oklch(0.42 0.12 150); }\n.status-chip.s-\uCD9C\uAE08{ background: color-mix(in oklab, var(--bad) 14%, transparent); color: var(--bad); }\n\n.layout{ display: grid; grid-template-columns: 88px 1fr; min-height: 100vh; background: var(--bg); }\n.layout[data-density=\"\uCD18\uCD18\"]{ --row-pad: 8px 14px; }\n.layout[data-density=\"\uC5EC\uC720\"]{ --row-pad: 11px 16px; }\n\n/* Sidebar */\n.sidebar{\n  position: sticky; top: 0; align-self: start; height: 100vh;\n  background: var(--card); border-right: 1px solid var(--line);\n  display: flex; flex-direction: column; align-items: center;\n  padding: 22px 0 24px; gap: 14px;\n}\n.sb-logo{ width:44px; height:44px; display:grid; place-items:center; text-decoration:none; }\n.sb-nav{ flex:1; margin-top:22px; display:flex; flex-direction:column; gap:6px; width:100%; padding:0 14px; }\n.sb-item{\n  appearance:none; cursor:pointer; background:transparent; border:0;\n  display:flex; flex-direction:column; align-items:center; gap:4px;\n  width:100%; padding:11px 6px; border-radius:14px;\n  color: var(--ink-3); transition: background .15s, color .15s; position:relative;\n}\n.sb-item:hover{ background: var(--card-2); color: var(--ink); }\n.sb-item.is-active{ background: var(--ink); color: var(--card); }\n.sb-item.is-active::before{\n  content:\"\"; position:absolute; left:-14px; top:50%; transform:translateY(-50%);\n  width:4px; height:22px; border-radius:0 4px 4px 0; background: var(--accent);\n}\n.sb-icon{ width:24px; height:24px; display:grid; place-items:center; }\n.sb-icon svg{ width:22px; height:22px; }\n.sb-label{ font-size:11px; font-weight:500; }\n\n/* Top bar */\n.main{ display:flex; flex-direction:column; min-width:0; }\n.topbar{\n  position:sticky; top:0; z-index:5;\n  background: rgba(248,248,248,.85);\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--line-soft);\n  padding: 18px clamp(20px, 3vw, 40px);\n  display:flex; align-items:center; gap:18px;\n}\n.bread{ display:flex; align-items:center; gap:8px; font-size:13.5px; color: var(--ink-3); }\n.bd-item{ text-decoration:none; color: var(--ink-2); }\n.bd-item:hover{ color: var(--ink); }\n.bd-item.is-current{ color: var(--ink); font-weight:600; }\n.bd-sep{ color: var(--ink-3); }\n.topbar-right{ margin-left:auto; }\n.user-pill{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:10px;\n  background: var(--card); border:1px solid var(--line);\n  border-radius:999px; padding: 5px 14px 5px 5px; height:44px;\n}\n.user-av{ width:34px; height:34px; border-radius:50%; background: var(--ink); color:#fff;\n         display:grid; place-items:center; font-weight:700; font-size:13px; }\n.user-name{ font-size:14px; font-weight:500; }\n.user-chev{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.user-chev svg{ width:16px; height:16px; }\n\n/* Content */\n.content{\n  padding: 24px clamp(20px, 3vw, 40px) 60px;\n  max-width: 1640px; width:100%;\n  display:flex; flex-direction:column; gap:16px;\n}\n.main{ transition: background .25s; }\n.is-cfg-mode .seg-item.seg-renamable{ outline: 1.5px dashed color-mix(in oklab, var(--accent) 55%, transparent); outline-offset: -2px; cursor: text; }\ninput.seg-item.seg-edit{ border: 1.5px solid var(--accent); background: var(--card); font: inherit; width: 72px; }\n.main:has(> .content.is-cfg-mode){  background: color-mix(in oklab, var(--accent) 9%, var(--bg));\n  box-shadow: inset 0 0 0 3px color-mix(in oklab, var(--accent) 32%, transparent);\n}\n.page-head{ display:flex; align-items:flex-end; justify-content:space-between; gap:18px; flex-wrap:wrap; }\n.page-head-l{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }\n.title-add{ height: 38px; }\n.page-sub-full{ flex-basis: 100%; }\n.active-view{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px 0 12px; border-radius:999px; background:var(--accent-soft); color:var(--accent-ink); border:1px solid color-mix(in oklab, var(--accent) 30%, transparent); cursor:pointer; appearance:none; }\n.active-view:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--accent-soft)); }\n.active-view.is-none{ background:var(--card); color:var(--ink-3); border-style:dashed; }\n.active-view-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; }\n.active-view-name{ font:600 13px Inter,\"Noto Sans KR\",sans-serif; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.active-view-caret{ display:grid; place-items:center; color:currentColor; opacity:.7; }\n.active-view-caret svg{ width:14px; height:14px; }\n.active-view-wrap{ position:relative; display:inline-block; }\n.active-view-menu{ left:0; right:auto; }\n.active-view-menu .vpm-pick{ width:100%; }\n.active-view-clear{ width:100%; margin-top:4px; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:7px; border-radius:8px; }\n.active-view-clear:hover{ background:var(--card-2); color:var(--ink); }\n.page-title{ font-family:\"Noto Sans KR\",Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:30px; letter-spacing:-.02em; margin:0; }\n.page-sub{ font-size:13.5px; color: var(--ink-3); margin-top:4px; }\n.page-sub b{ color: var(--ink); font-weight:600; }\n.page-actions{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }\n\n/* Buttons */\n.btn-primary{\n  appearance:none; cursor:pointer; border:0;\n  display:inline-flex; align-items:center; gap:8px;\n  background: var(--ink); color: var(--card);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 16px; height: 40px; border-radius: 10px;\n  transition: background .15s, transform .12s;\n}\n.btn-primary:hover{ background: #2A2A2A; transform: translateY(-1px); }\n.btn-primary svg{ width:16px; height:16px; }\n.btn-ghost{\n  appearance:none; cursor:pointer;\n  background: var(--card); color: var(--ink-2);\n  border: 1px solid var(--line);\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 0 14px; height: 40px; border-radius: 10px;\n  display:inline-flex; align-items:center; gap:7px;\n  transition: background .15s, color .15s, border-color .15s;\n}\n.btn-ghost:hover{ background: var(--card-2); color: var(--ink); border-color: rgba(17,17,17,.22); }\n.btn-ghost svg{ width:16px; height:16px; }\n.btn-sm{ height: 32px; padding: 0 10px; font-size: 12.5px; }\n.detail-actionbar{ display:flex; align-items:center; gap:10px; padding:9px 12px; margin-bottom:8px; background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border:1px solid color-mix(in oklab, var(--accent) 25%, transparent); border-radius:10px; }\n.detail-selcnt{ font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); }\n.dab-div{ width:1px; height:20px; background:var(--line); }\n.dab-src{ appearance:none; cursor:pointer; height:32px; padding:0 26px 0 10px; border:1px solid var(--line); border-radius:8px; background:var(--card); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.dab-batch{ width:110px; height:32px; box-sizing:border-box; text-align:right; font:600 13px Inter,\"Noto Sans KR\",sans-serif; border:1px solid var(--line); border-radius:8px; padding:0 8px; outline:none; }\n.dab-batch:focus{ border-color:var(--accent); }\n.btn-link{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  color: var(--ink); text-decoration: underline; text-underline-offset: 3px;\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif; margin-left: 8px;\n}\n\n/* KPI */\n.kpis{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }\n.kpi{\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 16px; padding: 18px 20px;\n  display: flex; flex-direction: column; gap: 6px;\n  position: relative; overflow: hidden;\n}\n.kpi::before{ content:\"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--ink-3); opacity: .4; }\n.kpi.t-up::before{ background: var(--good); opacity: .8; }\n.kpi.t-warn::before{ background: var(--warn); opacity: .8; }\n.kpi.t-flat::before{ background: var(--ink-3); opacity: .5; }\n.kpi-k{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11px; letter-spacing:0; text-transform: uppercase; color: var(--ink-3); }\n.kpi-v{ display: flex; align-items: baseline; gap: 5px; }\n.kpi-n{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 700; font-size: 27px; letter-spacing: -.015em; color: var(--ink); font-variant-numeric: tabular-nums; }\n.kpi-u{ font-size: 13px; color: var(--ink-2); font-weight: 500; }\n.kpi-d{ font-size: 12.5px; color: var(--ink-2); display: inline-flex; align-items: center; gap: 6px; }\n.kpi-dot{ width: 6px; height: 6px; border-radius: 50%; background: var(--ink-3); }\n.kpi.t-up .kpi-dot{ background: var(--good); }\n.kpi.t-warn .kpi-dot{ background: var(--warn); }\n\n/* Primary view tabs */\n.view-row{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; }\n.hist-strip{ display:flex; align-items:center; gap:10px; min-width:0; flex:1; }\n.hist-label{ font-size:11px; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; flex:none; }\n.hist-items{ display:flex; gap:6px; overflow-x:auto; padding-bottom:2px; }\n.hist-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); border-radius:10px; padding:5px 11px; display:flex; align-items:center; gap:8px; white-space:nowrap; flex:none; transition:border-color .12s, background .12s; }\n.hist-chip:hover{ border-color:rgba(17,17,17,.3); background:var(--card-2); }\n.hist-chip.is-del{ opacity:.55; border-style:dashed; }\n.hist-chip.is-del .hc-partner{ text-decoration:line-through; }\n.hc-del{ font-size:10px; font-weight:700; color:#B4232A; background:#FBEAEA; border-radius:5px; padding:1px 5px; }\n.undo-bar{ position:fixed; left:50%; bottom:18px; transform:translateX(-50%); z-index:60; display:flex; align-items:center; gap:10px; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:9px 14px; box-shadow:0 8px 28px rgba(20,20,19,.18); }\n.undo-txt{ font-size:12.5px; color:var(--ink); }\n.paylist-tb{ width:100%; border-collapse:collapse; font-size:12.5px; }\n.paylist-tb th{ text-align:left; font-size:11px; color:var(--ink-3); font-weight:600; padding:6px 8px; border-bottom:1px solid var(--line); }\n.paylist-tb td{ padding:7px 8px; border-bottom:1px solid var(--line-soft); color:var(--ink); }\n.paylist-src{ font-size:10.5px; color:var(--ink-3); background:var(--bg-2); border-radius:5px; padding:2px 6px; }\n.paylist-src.is-manual{ color:var(--accent-ink); background:color-mix(in oklab, var(--accent) 14%, transparent); }\n.hc-date{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; color:var(--ink-3); }\n.hc-partner{ font-size:12.5px; font-weight:600; color:var(--ink); }\n.hc-amt{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11.5px; color:var(--accent-ink); }\n.view-tabs{\n  display:inline-flex; gap: 4px;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 12px; padding: 4px;\n  align-self: flex-start;\n}\n.view-tab{\n  appearance:none; cursor:pointer; border:0; background: transparent;\n  font: 600 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink-2);\n  padding: 9px 22px; border-radius: 9px; transition: background .12s, color .12s;\n}\n.view-tab:hover{ color: var(--ink); }\n.view-tab.is-on{ background: var(--ink); color: var(--card); }\n.view-tab.is-disabled{ opacity:.4; cursor:not-allowed; }\n\n/* Period bar */\n.period-search{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:var(--accent); color:#fff; font:600 13px Inter,\"Noto Sans KR\",sans-serif; padding:8px 16px; border-radius:10px; display:inline-flex; align-items:center; gap:6px; }\n.period-search:hover{ background:var(--accent-ink); }\n.period-search svg{ width:15px; height:15px; }\n.period-status{ margin-left:0; }\n.period-bar .pb-search{ flex:1; min-width:200px; height:36px; }\n.pd-wrap{ position:relative; }\n.pd-btn{ appearance:none; cursor:pointer; display:inline-flex; align-items:center; gap:8px; height:36px; padding:0 12px; border:1px solid var(--line); border-radius:10px; background:var(--card); color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.pd-btn:hover, .pd-btn.is-on{ border-color:var(--ink-3); }\n.pd-name{ font-weight:600; }\n.pd-range{ color:var(--ink-2); font-variant-numeric:tabular-nums; }\n.pd-pop{ position:absolute; top:42px; left:0; z-index:41; width:max-content; background:var(--card); border:1px solid var(--line); border-radius:14px; box-shadow:0 18px 44px -16px rgba(0,0,0,.28); padding:12px; display:flex; flex-direction:column; gap:10px; align-items:flex-start; }\n.pd-pop .daterange{ flex-wrap:nowrap; }\n.pd-pop .dr-apply, .pd-pop .dr-savedef{ white-space:nowrap; }\n.period-bar{\n  display:flex; align-items:center; gap:14px; flex-wrap: wrap;\n  background: var(--card); border: 1px solid var(--line);  border-radius: 14px; padding: 10px 14px;\n}\n.period-seg{ flex-wrap: wrap; }\n\n/* \uAE30\uAC04\uC694\uC57D \u2014 \uCE78\uBC18 */\n.summary{ display:flex; flex-direction:column; gap: 10px; }\n.summary .t-row{ padding: 3.5px 11px; gap: 8px; font-size: 12px; min-height: 0; }\n.summary .table-card{ border-radius: 10px; }\n.summary .t-head{ padding: 4px 11px; }\n.summary .t-row .tc{ line-height: 1.25; }\n.sm-itab{ max-width: 520px; }\n.summary-bar{\n  display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap: wrap;\n  background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 9px 14px;\n  min-height: 56px; box-sizing: border-box;\n}\n.sm-info{ display:flex; align-items:baseline; gap: 14px; flex-wrap: wrap; }\n.sm-period{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 18px; color: var(--ink); }\n.recv{ display:flex; flex-direction:column; gap: 14px; }\n.recv-sales{ display:flex; flex-wrap:wrap; gap:4px; }\n.recv-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background: var(--bg-2); color: var(--ink-2); font: 500 11px Inter,\"Noto Sans KR\",sans-serif; padding: 2px 8px; border-radius: 999px; }\n.recv-chip:hover{ background: var(--accent); color:#fff; border-color: transparent; }\n.sm-meta{ font-size: 13.5px; color: var(--ink-2); }\n.sm-meta b{ color: var(--ink); }\n.sm-sec-h{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 17px; color: var(--ink); margin-top: 8px; display:flex; align-items:baseline; gap: 10px; }\n.sm-sec-meta{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 400; font-size: 12.5px; color: var(--ink-3); }\n.sm-line{ font-size: 13.5px; color: var(--ink-2); padding: 0 2px; }\n.sm-line b{ color: var(--ink); }\n.sum-subtab{ margin-left: 4px; }\n.kanban{\n  display:grid; grid-template-columns: repeat(auto-fill, minmax(205px, 1fr)); gap: 8px;\n}\n.kan-card{\n  background: var(--card); border: 1px solid var(--line); border-radius: 10px;\n  padding: 9px 11px 7px; display:flex; flex-direction:column; gap: 2px;\n}\n.kan-item{ display:grid; grid-template-columns: 1fr 40px; align-items:center; gap: 6px; padding: 3.5px 0; border-bottom: 1px solid var(--line-soft); font-size: 12px; }\n.sm-sec-h{ margin-top: 4px; }\n\n/* A4 \uBC30\uCE58 (\uB4DC\uB798\uADF8) */\n.a4wrap{ display:flex; flex-direction:column; gap: 10px; }\n.a4bar{ display:flex; align-items:center; justify-content:space-between; gap:12px; }\n.a4orient{ display:inline-flex; gap:2px; background: var(--bg-2); border-radius: 9px; padding: 3px; }\n.a4o-btn{ appearance:none; cursor:pointer; border:0; background:transparent; color: var(--ink-2); font: 500 13px Inter,\"Noto Sans KR\",sans-serif; padding: 6px 14px; border-radius: 7px; }\n.a4o-btn.is-on{ background: var(--ink); color: var(--card); }\n.a4hint{ font-size: 13px; color: var(--ink-3); }\n.a4scroll{ overflow:auto; }\n.a4frame{ position: relative; margin: 0 auto; }\n.a4page{ position: absolute; top:0; left:0; transform-origin: top left; background:#fff; box-shadow: 0 10px 30px -12px rgba(17,17,17,.25); border: 1px solid var(--line); }\n.a4card{ position:absolute; background: var(--card); border:1px solid rgba(17,17,17,.35); border-radius:6px; padding: 8px 10px; cursor: grab; user-select: none; box-shadow: 0 2px 6px -2px rgba(17,17,17,.18); }\n.a4card:active{ cursor: grabbing; box-shadow: 0 12px 24px -8px rgba(17,17,17,.3); }\n.a4card-h{ display:flex; justify-content:space-between; align-items:baseline; border-bottom:1.2px solid var(--ink); padding-bottom:4px; margin-bottom:4px; }\n.a4card-p{ font-weight:700; font-size: 13px; color: var(--ink); }\n.a4card-c{ font-size: 11px; color: var(--ink-3); }\n.a4card-item{ display:flex; justify-content:space-between; gap: 8px; font-size: 11.5px; padding: 2px 0; border-bottom: 1px solid var(--line-soft); }\n.a4card-items-sum{ border-color: rgba(17,17,17,.45); }\n.is-on-tab{ background: var(--ink); color: var(--card); border-color: var(--ink); }\n.kan-h{ display:flex; align-items:center; justify-content:flex-start; gap: 8px; }\n.kan-h .kan-cnt{ margin-left:auto; }\n.kan-partner{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 17px; color: var(--ink); }\n.kan-cnt{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11.5px; color: var(--ink-3); white-space:nowrap; }\n.kan-total{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 600; color: var(--accent-ink); font-size: 14px; }\n.kan-sub{ font-size: 11.5px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding-bottom: 8px; border-bottom: 1px dashed var(--line); margin-bottom: 4px; }\n.kan-items{ display:flex; flex-direction:column; }\n.kan-item{ display:grid; grid-template-columns: 1fr 44px; align-items:center; gap: 8px; padding: 5px 0; border-bottom: 1px solid var(--line-soft); font-size: 12.5px; }\n.kan-item:last-child{ border-bottom: 0; }\n.ki-name{ color: var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ki-spec{ color: var(--ink-3); font-size: 11.5px; margin-left: 6px; }\n.ki-qty{ text-align: right; font-family:Inter,\"Noto Sans KR\",sans-serif; color: var(--ink-2); }\n.ki-amt{ text-align: right; font-family:Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); font-variant-numeric: tabular-nums; }\n.daterange{ display:flex; align-items:center; gap:8px; }\n.dr-input{\n  appearance:none; outline:0;\n  background: var(--bg-2); border: 1px solid transparent;\n  border-radius: 9px; padding: 0 12px; height: 38px;\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  transition: border-color .15s, background .15s;\n  min-width: 148px; width: 148px; flex: none;\n}\n.dr-input:focus{ background:#fff; border-color: var(--ink); }\n.dr-sep{ color: var(--ink-3); }\n.dr-readonly{ background:var(--bg-2); border:1px solid var(--line); border-radius:9px; padding:6px 12px; }\n.dr-input.is-bad{ border-color: #C4442A !important; background: #FBEAE5 !important; }\n.dr-apply.is-disabled{ opacity: .45; cursor: not-allowed; }\n.dr-input.is-dirty{ border-color: var(--accent); background: var(--accent-soft); }\n.dr-apply.is-dirty{ background: var(--accent); color: #fff; border-color: transparent; }\n.dr-apply{ appearance:none; cursor:pointer; border:0; background:var(--accent); color:#fff; font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:7px 14px; border-radius:9px; display:inline-flex; align-items:center; gap:5px; white-space:nowrap; flex:none; }\n.dr-apply:hover{ background:var(--accent-ink); }\n.dr-savedef{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-2); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:7px 12px; border-radius:9px; }\n.dr-savedef:hover{ background:var(--card-2); color:var(--ink); }\n.defrange-row{ display:flex; align-items:center; gap:8px; font-size:14px; color:var(--ink); }\n.dr-num{ width:56px; text-align:center; appearance:none; outline:0; background:var(--bg-2); border:1px solid transparent; border-radius:9px; height:38px; font:600 14px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.dr-num:focus{ background:#fff; border-color:var(--ink); }\n.defrange-sep{ color:var(--ink-3); margin:0 4px; }\n.defrange-preview{ margin-top:14px; font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:13px; color:var(--accent-ink); background:var(--accent-soft); border-radius:9px; padding:9px 12px; text-align:center; }\n.dr-apply svg{ width:14px; height:14px; }\n.dr-val{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:13px; color:var(--ink); }\n.detail-price-inp{ width:100%; box-sizing:border-box; text-align:right; font:600 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:#fff; border:1px solid var(--accent); border-radius:7px; padding:5px 8px; outline:none; }\n.t-row.is-editing{ background:color-mix(in oklab, var(--accent-soft) 45%, var(--card)); }\n.edit-badge{ margin-left:7px; font:700 10.5px Inter,\"Noto Sans KR\",sans-serif; color:#fff; background:var(--accent); border-radius:999px; padding:2px 8px; }\n.dr-clear{\n  appearance:none; cursor:pointer; border:0;\n  width: 32px; height: 32px; border-radius: 8px;\n  background: transparent; color: var(--ink-3);\n  display:grid; place-items:center; transition: background .15s, color .15s;\n}\n.dr-clear:hover{ background: var(--bg-2); color: var(--ink); }\n.dr-clear svg{ width: 16px; height: 16px; }\n\n/* Monthly bar */\n.t-row.is-muted{ opacity: .5; }\n.m-bar-wrap{ display:block; width: 100%; height: 10px; background: var(--bg-2); border-radius: 999px; overflow: hidden; }\n.m-bar{ display:block; height: 100%; background: var(--accent); border-radius: 999px; transition: width .3s; }\n\n/* Toolbar */\n.toolbar{\n  display:flex; align-items:center; gap:12px; flex-wrap: wrap;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 14px; padding: 10px 14px;\n}\n.list-search{\n  flex: 1; min-width: 240px;\n  display:flex; align-items:center; gap:10px;\n  background: var(--bg-2); border: 1px solid transparent;\n  border-radius: 10px; padding: 0 14px; height: 42px;\n}\n.list-search:focus-within{ background: #fff; border-color: var(--ink); }\n.ls-icon{ width:18px; height:18px; color: var(--ink-3); display:grid; place-items:center; }\n.ls-icon svg{ width:18px; height:18px; }\n.list-search input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  height:100%; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.list-search input::placeholder{ color: rgba(17,17,17,.32); font-weight:400; }\n.tb-meta{ margin-left: auto; display:flex; align-items:center; gap:8px; font-size: 13px; color: var(--ink-2); }\n.tb-meta b{ color: var(--ink); font-weight: 600; }\n.tb-total{ font-family:Inter,\"Noto Sans KR\",sans-serif; color: var(--accent-ink); }\n.tb-order{ color: var(--ink-3); }\n.tb-selcnt{ font-size: 12.5px; color: var(--ink-2); font-weight: 600; }\n.btn-ghost.btn-danger{ color: var(--bad); }\n.btn-ghost.btn-danger:hover{ background: color-mix(in oklab, var(--bad) 12%, var(--card)); border-color: var(--bad); }\n.row-print{ appearance:none; cursor:pointer; border:1px solid var(--line); background: var(--card); color: var(--ink-2); width: 30px; height: 28px; border-radius: 8px; display:grid; place-items:center; }\n.row-print:hover{ background: var(--accent); color:#fff; border-color: transparent; }\n.row-print svg{ width: 16px; height: 16px; }\n.print-modal{ width: min(680px, 100%); max-height: calc(100vh - 80px); }\n.print-bar{ display:flex; align-items:center; gap:14px; padding: 14px 26px 0; flex-wrap:wrap; }\n.print-hint{ font-size: 12.5px; color: var(--ink-3); }\n.print-preview{ padding: 16px 26px; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:8px; }\n.print-frame{ width: 100%; height: 460px; border: 1px solid var(--line); border-radius: 12px; background: #fff; }\n.print-more{ font-size: 12px; color: var(--ink-3); text-align:center; }\n\n/* segmented */\n.seg{ display:inline-flex; gap: 2px; background: var(--bg-2); border-radius: 10px; padding: 3px; }\n.seg-sm{ padding: 2px; }\n.seg-item{\n  appearance:none; cursor:pointer; border:0;\n  background: transparent; color: var(--ink-2);\n  font: 500 13px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 7px 14px; border-radius: 7px;\n  transition: background .12s, color .12s;\n}\n.seg-sm .seg-item{ font-size: 12px; padding: 6px 12px; }\n.cm-grid{ display:grid; grid-template-columns: 110px 1.3fr 130px 1fr 30px; gap: 8px; align-items:center; margin-bottom: 6px; }\n.vch{ border: 1px solid var(--line); border-radius: 10px; }\n.vch-grid:first-child .vc:first-child{ border-top-left-radius: 10px; }\n.vch-grid:first-child .vc:last-child{ border-top-right-radius: 10px; }\n.vch-grid:last-child .vc:first-child{ border-bottom-left-radius: 10px; }\n.vch-grid:last-child .vc:last-child{ border-bottom-right-radius: 10px; }\n.vch-head .vc, .vch-foot .vc{ overflow: hidden; }\n.vch-grid{ display:grid; grid-template-columns: 34px 52px 106px 106px minmax(110px,1fr) minmax(110px,1.2fr) 100px 100px 30px; align-items: stretch; }\n@media (max-width:760px){\n  .vch{ border:0 !important; overflow:visible !important; }\n  .vch-head, .vch-foot{ display:none !important; }\n  .vch-grid.vch-row{ display:grid !important; grid-template-columns:1fr 1fr !important; gap:8px 10px; padding:10px 12px; border:1px solid var(--line) !important; border-radius:12px; margin:0 0 10px; background:#fff; min-width:0 !important; width:auto !important; }\n  .vch-row > .vc{ border:0 !important; min-height:0; padding:0 !important; flex-wrap:wrap; align-items:center; position:relative; background:transparent; }\n  .vch-row > .vc[data-l]::before{ content:attr(data-l); flex-basis:100%; font-size:11px; color:#8A8A8A; margin:0 0 3px; }\n  .vch-row > .vc input{ flex:1; min-width:0; height:40px; background:#F3F3F3; border-radius:8px; font-size:16px !important; padding:0 10px !important; }\n  .vch-row > .vc-no{ display:none !important; }\n  .vch-row > .vc[data-l=\"\uAC70\uB798\uCC98\"], .vch-row > .vc[data-l=\"\uC801\uC694\"]{ grid-column:1/-1; }\n}\n.vch-grid + .vch-grid{ border-top: 1px solid var(--line-soft); }\n.vc{ padding: 0 8px; display:flex; align-items:center; min-height: 36px; border-right: 1px solid var(--line-soft); font-size: 13px; }\n.vc:last-child{ border-right: 0; }\n.vc.c{ justify-content:center; text-align:center; }\n.vc.r{ justify-content:flex-end; text-align:right; font-variant-numeric: tabular-nums; }\n.vch-head .vc{ background: var(--card-2); font: 600 11.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; color: var(--ink-2); min-height: 32px; white-space:nowrap; }\n.vch-foot .vc{ background: var(--card-2); font-weight: 600; border-top: 1.5px solid var(--line); min-height: 34px; white-space:nowrap; }\n.vch .srch-btn{ display:none !important; }\n.vch-row .vc-no{ cursor:pointer; user-select:none; }\n.vch-row .vc-no:hover{ color: var(--ink); background: var(--bg-2); }\n.vch-row.row-sel > .vc{ background: var(--accent-soft, #EEF2FF); }\n.vch-row.row-sel > .vc-no{ color: var(--accent-ink, #111); font-weight:700; }\n.rowsel-bar{ position:absolute; left:0; right:0; top:0; z-index:6; height:38px; display:flex; align-items:center; gap:8px; padding:0 12px; background:var(--accent-soft, #F2F2F2); border-radius:8px; box-shadow:0 0 0 1px var(--line); }\n.rowsel-cnt{ font-size:12.5px; font-weight:600; color:var(--accent-ink, #111); margin-right:4px; }\n.vc-no{ color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12px; }\n.vc-kind{ font-weight: 600; font-size: 12.5px; color: var(--ink-3); white-space:nowrap; }\n.vc-kind.is-in{ color: var(--good); }\n.vc-kind.is-out{ color: var(--bad); }\n.vc-in{ padding: 0; }\n.vc-in input{ appearance:none; border:0; outline:0; background:transparent; width:100%; height:100%; min-height:36px; padding: 0 8px; font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); }\n.vc-in input.r{ text-align:right; font-variant-numeric: tabular-nums; }\n.vc-in input:focus{ background: #fff; box-shadow: inset 0 0 0 1.5px var(--accent); }\n.vc-in input::placeholder{ color: rgba(17,17,17,.28); font-weight: 400; }\n.vc-in.vc-blocked{ background: repeating-linear-gradient(45deg, var(--bg-2), var(--bg-2) 4px, transparent 4px, transparent 9px); }\n.dr-savedef{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-2); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:7px 12px; border-radius:9px; }\n.dr-dflt{ appearance:none; height:32px; padding:0 12px; border:1px solid var(--line); border-radius:8px; background:var(--card); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); cursor:pointer; margin-left:6px; } .dr-dflt:hover{ background:var(--card-2); }\n.vc-in.vc-bad{ box-shadow: inset 0 0 0 2px var(--bad); background: color-mix(in oklab, var(--bad) 8%, #fff); }\n.vc-in input:disabled{ cursor: not-allowed; background: transparent; }\n.vc-sel{ appearance:none; border:0; outline:0; background:transparent; width:100%; height:100%; min-height:36px; padding: 0 8px; font: 500 12.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); cursor:pointer; }\n.vc-sel:focus{ background:#fff; box-shadow: inset 0 0 0 1.5px var(--accent); }\n.jr-btn{ appearance:none; border:1px solid var(--line); background:#fff; border-radius:6px; width:100%; height:28px; display:flex; align-items:center; justify-content:center; font:500 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); cursor:pointer; }\n.jr-btn:hover{ border-color:var(--accent); color:var(--accent); }\n.jr-btn.is-open{ border-color:var(--accent); color:var(--accent); background:var(--card-2); }\n.jr-panel{ background:#fff; border-top:1px solid var(--line-soft); border-bottom:1px solid var(--line-soft); padding:12px 16px 14px; min-width:var(--row-min); box-sizing:border-box; }\n.jr-title{ font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); margin-bottom:8px; display:flex; align-items:center; gap:8px; }\n.jr-title::after{ content:\"\"; flex:1; height:1px; background:var(--line-soft); }\n.jr-grid{ display:grid; grid-template-columns:80px minmax(200px,1fr) minmax(120px,18%) minmax(120px,18%); gap:0; align-items:stretch; font-size:13.5px; color:var(--ink); background:#fff; border:1px solid var(--line); border-top:0; }\n.jr-grid > div{ padding:8px 14px; border-right:1px solid var(--line-soft); display:flex; align-items:center; }\n.jr-grid > div:last-child{ border-right:0; }\n.jr-grid .r{ justify-content:flex-end; }\n.jr-grid:first-of-type{ border-top:1px solid var(--line-soft); border-top-left-radius:8px; border-top-right-radius:8px; }\n.jr-grid:last-of-type{ border-bottom-left-radius:8px; border-bottom-right-radius:8px; }\n.jr-grid.jr-head{ background:var(--bg-2); font-weight:700; color:var(--ink-2); font-size:12px; border-top:1px solid var(--line); }\n.jr-grid .r{ text-align:right; font-variant-numeric:tabular-nums; font-weight:600; }\n.jr-side{ display:inline-block; padding:2px 9px; border-radius:5px; font:700 11.5px Inter,\"Noto Sans KR\",sans-serif; }\n.jr-side.is-dr{ background:oklch(0.55 0.13 150); color:#fff; }\n.jr-side.is-cr{ background:oklch(0.55 0.16 25); color:#fff; }\n.status-chip.s-\uB300\uCCB4{ background:oklch(0.93 0.03 250); color:oklch(0.42 0.1 250); }\n.srch-code{ flex:none; margin: 0 0 0 8px; padding:2px 8px; border-radius:999px; background: var(--accent-soft); color: var(--accent-ink); font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.vc-pop{ position:absolute; top:calc(100% + 2px); left:0; min-width: 200px; z-index: 5; background: var(--card); border: 1px solid var(--line); border-radius: 10px; box-shadow: 0 14px 34px -10px rgba(17,17,17,.28); padding: 4px; display:flex; flex-direction:column; }\n.vc-pop-item{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; font: 500 12.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); padding: 7px 10px; border-radius: 7px; white-space:nowrap; }\n.vc-pop-item:hover, .vc-pop-item.is-hi{ background: var(--accent-soft); color: var(--accent-ink); }\n.vc-pop-item.is-cur{ font-weight: 700; } .vc-pop-item.is-cur::after{ content:\" \u2713\"; color: var(--accent); }\n/* picker overlay (\uAC70\uB798\uCC98 \uAC80\uC0C9 \uD31D\uC5C5) */\n.pick-root{ position: fixed; inset: 0; z-index: 90; display: grid; place-items: center; padding: 24px; }\n.pick-scrim{ position: absolute; inset: 0; background: rgba(17,17,17,.5); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); }\n.pick-box{ position: relative; width: min(540px, 100%); max-height: 70vh; background: var(--card); border: 1px solid var(--line); border-radius: 16px; box-shadow: 0 40px 80px -20px rgba(17,17,17,.4); display: flex; flex-direction: column; overflow: hidden; }\n.pick-box-lg{ width: min(680px, 100%); }\n.pick-head{ display:flex; align-items:center; justify-content:space-between; padding: 16px 20px 12px; border-bottom: 1px solid var(--line-soft); }\n.pick-head h3{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 18px; margin: 0; }\n.pick-search{ display:flex; align-items:center; gap: 10px; padding: 12px 20px; border-bottom: 1px solid var(--line-soft); }\n.pick-ico{ width: 20px; height: 20px; color: var(--ink-3); display:grid; place-items:center; }\n.pick-ico svg{ width: 20px; height: 20px; }\n.pick-search input{ flex:1; appearance:none; border:0; outline:0; background:transparent; font: 500 15px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); }\n.pick-table{ display:flex; flex-direction:column; overflow:hidden; flex:1; min-height: 0; }\n.pick-trow{ display:grid; align-items:center; gap: 10px; padding: 9px 16px; }\n.pick-thead{ background: var(--card-2); border-bottom: 1px solid var(--line); font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing:0; color: var(--ink-3); }\n.pick-tbody{ overflow-y: auto; flex:1; }\n.pick-empty{ padding: 30px; text-align: center; color: var(--ink-3); font-size: 13.5px; }\n.pick-opt{ appearance:none; cursor:pointer; border:0; background:transparent; width:100%; text-align:left; border-bottom: 1px solid var(--line-soft); font-size: 13.5px; color: var(--ink-2); }\n.pick-opt:hover, .pick-opt.is-hi{ background: var(--card-2); }\n.pk-cell{ min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pk-cell.is-right{ text-align: right; justify-self: end; }\n.pk-cell.is-strong{ font-weight: 600; color: var(--ink); }\n.pk-cell.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12.5px; }\n.pick-foot{ padding: 10px 20px; border-top: 1px solid var(--line-soft); background: var(--card-2); display:flex; align-items:center; justify-content:space-between; gap: 12px; }\n.pick-foot-cnt{ font-size: 11.5px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.pick-new{ appearance:none; cursor:pointer; border:0; background: var(--accent); color:#fff; font: 600 13px Inter,\"Noto Sans KR\",sans-serif; padding: 8px 16px; border-radius: 9px; white-space:nowrap; }\n.pick-new:hover{ background: color-mix(in oklab, var(--accent) 88%, black); }\n.cm-head{ font-size: 11.5px; letter-spacing:0; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding: 0 2px 2px; margin-bottom: 4px; border-bottom: 1px solid var(--line-soft); }\n.cm-row .fld-input{ height: 36px; font-size: 13.5px; }\n.cm-del{ appearance:none; cursor:pointer; border:0; background:transparent; color: var(--ink-3); width: 28px; height: 28px; border-radius: 8px; display:grid; place-items:center; }\n.cm-del svg{ width: 14px; height: 14px; }\n.cm-del:hover{ background: color-mix(in oklab, var(--bad) 10%, var(--card)); color: var(--bad); }\n.cm-add{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color: var(--ink-2); font: 600 12.5px Inter,\"Noto Sans KR\",sans-serif; border-radius: 10px; padding: 8px 14px; display:inline-flex; align-items:center; gap:6px; margin-top: 4px; white-space:nowrap; }\n.cm-add svg{ width: 14px; height: 14px; }\n.cm-add:hover{ border-color: var(--accent); color: var(--accent-ink); background: var(--accent-soft); }\n.seg-item:hover{ color: var(--ink); }\n.seg-item.is-on{ background: var(--card); color: var(--ink); box-shadow: 0 1px 0 rgba(17,17,17,.04); }\n\n/* Table */\n.table-card{\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 14px; overflow: hidden;\n}\n.t-scroll{ overflow-x: auto; overflow-y: visible; }\n.t-scroll .t-row{ min-width: var(--row-min, 0); }\n.t-row{\n  cursor:pointer; text-align:left;\n  display: grid; grid-template-columns: var(--cols-template);\n  align-items: center; gap: 12px;\n  padding: var(--row-pad);\n  border-bottom: 1px solid var(--line-soft);\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif;\n  transition: background .12s; outline: 0;\n}\n.t-row:hover{ background: var(--card-2); }\n.t-row.t-click{ cursor: pointer; }\n.t-row:focus-visible{ background: var(--card-2); box-shadow: inset 3px 0 0 var(--accent); }\n.t-row.t-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  font-size:10.5px; letter-spacing:0; text-transform:uppercase;\n  color: var(--ink-3); cursor: default; padding: 11px 18px;\n}\n.t-row.t-head:hover{ background: var(--card-2); }\n.th-drag{ cursor: grab; user-select: none; position: relative; }\n.th-drag:active{ cursor: grabbing; }\n.th-drag:hover{ background: color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border-radius: 6px; }\n.th-resize{\n  position: absolute; right: -6px; top: 0; bottom: 0; width: 12px;\n  cursor: col-resize; z-index: 3;\n}\n.th-resize::after{\n  content: \"\"; position: absolute; right: 5px; top: 4px; bottom: 4px; width: 2px;\n  background: transparent; border-radius: 2px;\n}\n.th-resize:hover::after{ background: var(--accent); }\n.t-row.t-foot{\n  cursor: default; background: var(--card-2);\n  border-top: 1.5px solid var(--line); border-bottom: 0;\n  font-weight: 600;\n}\n.t-row.t-foot:hover{ background: var(--card-2); }\n.foot-label{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11px; letter-spacing:0; color: var(--ink-2); text-transform: uppercase; }\n\n.tc{ min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.table-card .t-row > *{ align-self: stretch; display: flex; align-items: center; }\n.table-card .t-row > *:not(:last-child){ border-right: 1px solid var(--line-soft); }\n.table-card .t-row .tc > *{ min-width: 0; }\n.table-card .t-row .tc[style*=\"text-align: right\"]{ justify-content: flex-end; }\n.table-card .t-row .tc[style*=\"text-align: center\"]{ justify-content: center; }\n.tc-val{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ck-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 13px; color: var(--ink-2); font-variant-numeric: tabular-nums; }\n.ck-name .ln-text{ font-weight: 600; color: var(--ink); }\n.recv-row:hover{ background: var(--card-2); }\n.ck-check{ display:flex; align-items:center; justify-content:center; }\n.recv-ck{ width:15px; height:15px; accent-color: var(--accent); cursor:pointer; }\n.ln-link{ color: var(--accent-ink); text-decoration: underline; text-underline-offset: 2px; text-decoration-thickness: 1px; }\n.recv-row:hover .ln-link{ text-decoration-thickness: 2px; }\n.ledger-body{ padding: 0 20px 20px; max-height: 70vh; overflow-y: auto; }\n.ledgdoc{ background:#fff; border:1px solid var(--line); border-radius:10px; padding:26px 28px; color:#1b2437; }\n.ledgdoc .ld-title{ text-align:center; font-size:24px; font-weight:800; letter-spacing:13px; padding:4px 0 8px; border-bottom:3px double #2c4a7c; margin-bottom:12px; }\n.ledgdoc .ld-meta{ display:flex; justify-content:space-between; font-size:12px; color:#3a4560; margin:8px 0; }\n.ledgdoc table{ width:100%; border-collapse:collapse; font-size:12.5px; }\n.ledgdoc .ld-party td{ border:1px solid #2c4a7c; padding:5px 8px; }\n.ledgdoc .ld-party .k{ background:#eef2f9; text-align:center; width:84px; font-weight:600; }\n.ledgdoc .ld-items{ margin-top:12px; }\n.ledgdoc .ld-items th{ border:1px solid #2c4a7c; background:#eef2f9; padding:6px 8px; font-weight:700; }\n.ledgdoc .ld-items td{ border:1px solid #2c4a7c; padding:6px 8px; }\n.ledgdoc .c{ text-align:center; } .ledgdoc .r{ text-align:right; font-variant-numeric:tabular-nums; } .ledgdoc .sub{ color:#68738a; font-size:11.5px; }\n.ledgdoc .ld-carry td{ background:#f7f9fc; font-weight:600; }\n.ledgdoc tfoot td{ background:#eef2f9; font-weight:700; }\n.ledgdoc .ld-click{ cursor:pointer; } .ledgdoc .ld-click:hover td{ background:#f4f7fc; }\n.ledgdoc .ld-note{ margin-top:16px; text-align:center; font-size:13px; }\n.ledgdoc .ld-issuer{ margin-top:12px; text-align:right; font-size:12.5px; }\n.ledgdoc .ld-frm{ appearance:none; cursor:pointer; border:0; background:transparent; color:#b03030; font-weight:700; margin-left:5px; padding:0 2px; }\n.ledgdoc .ld-frm:hover{ color:#fff; background:#b03030; border-radius:4px; }\n.ld-a4wrap{ display:flex; flex-direction:column; }\n.ld-a4bar{ display:flex; align-items:center; gap:8px; margin-bottom:10px; flex-wrap:wrap; }\n.ld-a4hint{ font-size:11.5px; color:var(--ink-3); }\n.ledgdoc.ld-a4{ position:relative; width:760px; min-height:1075px; margin:0 auto; padding:0; overflow:hidden; }\n.ld-a4 .ld-block{ position:absolute; background:#fff; }\n.ld-a4.is-edit .ld-block{ cursor:grab; outline:1.5px dashed color-mix(in oklab, var(--accent) 55%, transparent); outline-offset:4px; }\n.ld-a4.is-edit .ld-block:active{ cursor:grabbing; }\n.lb-resize{ position:absolute; right:-8px; top:0; bottom:0; width:14px; cursor:col-resize; }\n.lb-hide{ position:absolute; top:-24px; right:0; appearance:none; border:1px solid var(--line); background:var(--card); color:var(--ink-2); font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; border-radius:6px; padding:2px 8px; cursor:pointer; z-index:2; }\n.lb-hide:hover{ background:var(--bad); color:#fff; border-color:var(--bad); }\n.ld-textbox textarea{ width:100%; min-height:60px; border:1px dashed var(--line); border-radius:6px; font:400 13px Inter,\"Noto Sans KR\",sans-serif; padding:6px 8px; background:#fff; color:#1b2437; resize:vertical; }\n.ld-textview{ font-size:13px; white-space:pre-wrap; color:#1b2437; }\n.ld-ribbon{ display:flex; align-items:stretch; gap:0; margin-bottom:10px; background:var(--card); border:1px solid var(--line); border-radius:10px; padding:4px 6px; flex-wrap:wrap; }\n.ld-rb-group{ display:flex; flex-direction:column; align-items:center; gap:2px; padding:4px 12px; border-right:1px solid var(--line-soft); }\n.ld-rb-group:last-of-type{ border-right:0; }\n.ld-rb-row{ display:flex; align-items:center; gap:4px; }\n.ld-rb-lbl{ font-size:10px; color:var(--ink-3); }\n.ld-rb-btn{ appearance:none; cursor:pointer; border:1px solid transparent; background:transparent; color:var(--ink); font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:4px 8px; border-radius:6px; }\n.ld-rb-btn:hover{ background:var(--card-2); }\n.ld-rb-btn.is-on{ background:var(--accent-soft); border-color:color-mix(in oklab, var(--accent) 45%, var(--line)); color:var(--accent-ink); }\n.ld-rb-btn:disabled{ opacity:.4; cursor:not-allowed; }\n.ld-rb-size{ appearance:auto; border:1px solid var(--line); border-radius:6px; background:var(--card); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:3px 6px; }\n.ld-rb-sw{ appearance:none; cursor:pointer; width:18px; height:18px; border-radius:5px; border:2px solid transparent; }\n.ld-rb-sw.is-on{ border-color:var(--ink); }\n.ld-rb-sw:disabled{ opacity:.4; cursor:not-allowed; }\n.ld-rb-div{ width:1px; align-self:stretch; background:var(--line-soft); margin:0 4px; }\n.ld-rb-hl{ width:auto; padding:0 5px; font:700 11px Inter,\"Noto Sans KR\",sans-serif; color:#1b2437; border:1px solid var(--line); display:grid; place-items:center; height:18px; border-radius:5px; }\n.ld-datafld{ font-size:13px; background:#fff; }\n.ld-df-k{ color:#68738a; font-size:11px; margin-right:4px; }\n.ld-df-v{ color:#1b2437; }\n.ld-dtable .ld-instb td{ padding:4px 6px; }\n.ld-dt-k{ background:#eef2f9; font-size:11.5px; width:40%; }\n.ld-dt-v{ font-size:12px; }\n.ld-txh{ background:#eef2f9; font-weight:600; text-align:center; font-size:11.5px; }\n.ld-tx-r{ text-align:right; }\n.ld-tx-c{ text-align:center; }\n.ld-dt-add{ margin-top:4px; }\n.ld-cellmenu{ position:absolute; z-index:30; max-height:320px; overflow-y:auto; }\n.ld-cm-g{ padding:6px 10px 2px; font:600 10px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; color:var(--ink-3); text-transform:uppercase; }\n.ld-cm-v{ float:right; color:var(--ink-3); font-size:10.5px; margin-left:8px; }\n.ld-cellbind{ display:inline-block; background:#E3EBFA; border:1px dashed #2c4a7c; border-radius:5px; padding:2px 6px; font-size:12px; color:#1b2437; }\n.ld-instb td.is-cellsel{ background:#DCE8FB; }\n.ld-instb td.is-cellsel input{ background:transparent; }\n.ld-cm-sub{ padding-left:26px; font-size:12px; }\n.ld-ck-row{ display:flex; align-items:center; gap:7px; font-size:13px; color:#1b2437; cursor:pointer; }\n.ld-ck-row input[type=\"checkbox\"]{ width:15px; height:15px; accent-color:#2C4A7C; }\n.ld-ck-lbl{ border:1px dashed var(--line); border-radius:5px; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:2px 6px; background:#fff; color:#1b2437; min-width:60px; }\n.ld-a4 .ld-block.is-sel{ outline:2px solid var(--accent); outline-offset:4px; }\n.ld-a4 .ld-block.has-size .ld-title{ font-size:inherit; letter-spacing:8px; }\n.ld-a4 .ld-block.has-size table{ font-size:inherit; }\n.ld-instb{ width:100%; border-collapse:collapse; }\n.ld-instb td{ border:1px solid #2c4a7c; padding:2px; }\n.ld-instb td input{ width:100%; border:0; outline:0; background:transparent; font:400 12px Inter,\"Noto Sans KR\",sans-serif; padding:3px 5px; color:#1b2437; }\n.ld-a4:not(.is-edit) .ld-instb td{ padding:4px 6px; font-size:12px; }\n.ld-tbtools{ position:absolute; top:-24px; left:0; display:flex; gap:4px; }\n.ld-tbtools button{ appearance:none; border:1px solid var(--line); background:var(--card); font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; border-radius:6px; padding:2px 7px; cursor:pointer; }\n.ld-tbtools button:hover{ background:var(--accent-soft); }\n.ld-instb{ table-layout:fixed; }\n.ld-tbrz{ position:absolute; right:-4px; top:0; bottom:0; width:8px; cursor:col-resize; z-index:2; }\n.ld-tbrz:hover{ background:color-mix(in oklab, var(--accent) 35%, transparent); }\n.ck-text{ color: var(--ink-2); }\n.ck-price, .ck-total{\n  font-family:Inter,\"Noto Sans KR\",sans-serif;\n  text-align: right; font-variant-numeric: tabular-nums;\n  color: var(--ink); font-weight: 500;\n}\n.ck-total .total-val, .total-val{ color: var(--accent-ink); font-weight: 600; }\n.won{ color: var(--ink-3); font-size: 11px; margin-left: 2px; font-weight: 400; }\n\n.summary-cell{ display:flex; align-items:center; gap:8px; min-width:0; }\n.sc-lead{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color: var(--ink); }\n.sc-more{\n  flex:none; font-size: 11px; color: var(--ink-3);\n  background: var(--bg-2); padding: 2px 8px; border-radius: 999px;\n}\n\n.status-chip{\n  display: inline-grid; place-items:center;\n  padding: 3px 10px; border-radius: 999px;\n  font-size: 10.5px; letter-spacing:0; font-weight: 600;\n}\n.status-chip-btn{ appearance:none; cursor:pointer; border:0; font: inherit; font-weight: 600; }\n.status-chip-btn:hover{ filter: brightness(.94); }\n.status-sel{\n  appearance:none; cursor:pointer; border:0;\n  padding: 3px 22px 3px 10px; border-radius: 999px;\n  font-size: 11px; font-weight: 600; letter-spacing: .02em;\n  background-repeat: no-repeat; background-position: right 7px center;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M6 9l6 6 6-6' stroke='%238B8273' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E\");\n}\n.status-sel.s-\uC8FC\uBB38  { background-color: color-mix(in oklab, var(--accent) 16%, transparent); color: var(--accent-ink); }\n.status-sel.s-\uC644\uB8CC  { background-color: color-mix(in oklab, var(--good) 18%, transparent); color: oklch(0.42 0.12 150); }\n.status-chip.s-\uC8FC\uBB38  { background: color-mix(in oklab, var(--accent) 16%, transparent); color: var(--accent-ink); }\n.status-chip.s-\uC644\uB8CC  { background: color-mix(in oklab, var(--good) 18%, transparent); color: oklch(0.42 0.12 150); }\n.status-chip.s-\uBBF8\uC218\uAE08{ background: color-mix(in oklab, var(--warn) 22%, transparent); color: oklch(0.45 0.13 70); }\n\n.dm-status{ display:flex; flex-wrap:wrap; gap:6px; }\n.status-pick{\n  appearance:none; cursor:pointer; border:1px solid var(--line);\n  background: var(--card); color: var(--ink-2);\n  font: 500 12px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 5px 11px; border-radius: 999px;\n  transition: background .12s, color .12s, border-color .12s;\n}\n.status-pick:hover{ background: var(--card-2); color: var(--ink); }\n.status-pick.is-on{ background: var(--ink); color: var(--card); border-color: var(--ink); }\n.status-custom{ color: var(--accent-ink); border-style: dashed; }\n\n.th-drag.is-cfg{ background: color-mix(in oklab, var(--accent-soft) 45%, var(--card-2)); position: relative; }\n.th-hide{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:16px; height:16px; margin-left:4px; display:inline-grid; place-items:center; vertical-align:middle; }\n.th-hide:hover{ color:var(--bad); }\n.is-colhidden{ opacity:.4; }\n.vpm{ position:relative; display:inline-block; }\n.vpm-btn{ max-width:260px; }\n.vpm-btn .vpm-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 7px; }\n.vpm-btn .vpm-name{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:120px; }\n.vpm-btn.is-disabled{ opacity:.45; cursor:not-allowed; }\n.vpm-btn.is-on{ border-color: color-mix(in oklab, var(--accent) 40%, var(--line)); }\n.vpm-caret{ display:grid; place-items:center; margin-left:2px; color:var(--ink-3); }\n.vpm-caret svg{ width:15px; height:15px; }\n.vpm-scrim{ position:fixed; inset:0; z-index:59; }\n.vpm-menu{ position:absolute; top:calc(100% + 6px); right:0; z-index:60; width:300px; background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.3); padding:6px; }\n.vpm-menu-h{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); padding:6px 8px 4px; }\n.vpm-list{ display:flex; flex-direction:column; gap:1px; max-height:280px; overflow-y:auto; }\n.vpm-empty{ font-size:12.5px; color:var(--ink-3); text-align:center; padding:16px 8px; line-height:1.6; }\n.vpm-item{ display:flex; align-items:center; gap:2px; border-radius:8px; padding:2px; }\n.vpm-item.is-on{ background:var(--accent-soft); }\n.vpm-item:hover{ background:var(--card-2); }\n.vpm-pick{ flex:1; min-width:0; appearance:none; cursor:pointer; border:0; background:transparent; display:flex; align-items:center; gap:8px; padding:6px 6px; text-align:left; }\n.vpm-pick .vpm-code{ flex:none; font:600 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 7px; }\n.vpm-item.is-on .vpm-pick .vpm-code{ background:var(--card); }\n.vpm-pick .vpm-name{ flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; color:var(--ink); }\n.vpm-dot{ width:6px; height:6px; border-radius:50%; background:var(--accent); flex:none; }\n.vpm-mini{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 11px Inter,\"Noto Sans KR\",sans-serif; padding:4px 6px; border-radius:6px; flex:none; }\n.vpm-mini:hover{ background:var(--bg-2); color:var(--ink); }\n.vpm-mini.vpm-del{ width:24px; display:grid; place-items:center; }\n.vpm-mini.vpm-del:hover{ background:var(--bad); color:#fff; }\n.vpm-mini.vpm-del svg{ width:12px; height:12px; }\n.vpm-new{ width:100%; margin-top:4px; appearance:none; cursor:pointer; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:transparent; color:var(--accent-ink); font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:8px; border-radius:9px; }\n.vpm-new:hover{ background:var(--accent-soft); }\n.toast-host{ position:fixed; left:50%; bottom:100px; transform:translateX(-50%); z-index:200; display:flex; flex-direction:column; gap:8px; align-items:center; pointer-events:none; }\n.toast{ display:flex; align-items:center; gap:9px; background:var(--ink); color:#fff; font:500 13.5px Inter,\"Noto Sans KR\",sans-serif; padding:11px 18px; border-radius:999px; box-shadow:0 12px 32px -8px rgba(17,17,17,.45); opacity:0; transform:translateY(12px); transition:opacity .24s, transform .24s; max-width:80vw; }\n.toast.is-in{ opacity:1; transform:translateY(0); }\n.toast-ic{ display:grid; place-items:center; width:19px; height:19px; border-radius:50%; font-size:12px; flex:none; }\n.toast-ok .toast-ic{ background:var(--ok, #1F8A5B); color:#fff; }\n.toast-info .toast-ic{ background:var(--accent); color:#fff; }\n.modal-confirm{ width:min(440px,94vw); max-width:none; }\n.confirm-body{ padding:26px 26px 8px; }\n.confirm-title{ margin:0 0 8px; font:700 17px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.confirm-msg{ margin:0; font-size:13.5px; line-height:1.65; color:var(--ink-2); word-break:keep-all; }\n.btn-primary.btn-danger{ background:var(--bad); border-color:var(--bad); }\n.btn-primary.btn-danger:hover{ filter:brightness(.94); }\n.modal-addcol{ width: min(680px, 96vw); max-width:none; }\n.addcol-cols{ display:flex; align-items:stretch; }\n.addcol-cols .ni-body{ flex:1; min-width:0; }\n.addcol-existing{ width:220px; flex:none; border-left:1px solid var(--line-soft); background:var(--card-2); padding:16px 14px; display:flex; flex-direction:column; gap:8px; overflow-y:auto; }\n.ae-h{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n.ae-empty{ font-size:12.5px; color:var(--ink-3); padding:8px 0; }\n.ae-list{ display:flex; flex-direction:column; gap:6px; }\n.ae-item{ display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:7px; padding:7px 9px; background:var(--card); border:1px solid var(--line); border-radius:9px; }\n.ae-item.is-cur{ border-color:var(--accent); background:var(--accent-soft); }\n.ae-code{ font:600 10px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 6px; white-space:nowrap; }\n.ae-item.is-cur .ae-code{ background:var(--card); }\n.ae-name{ font-size:12.5px; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ae-type{ font-size:10.5px; color:var(--ink-3); white-space:nowrap; }\n@media (max-width: 600px){ .addcol-cols{ flex-direction:column; } .addcol-existing{ width:auto; border-left:0; border-top:1px solid var(--line-soft); max-height:160px; } }\n.th-hide svg{ width:12px; height:12px; }\n.btn-ghost.is-on-cfg{ background: var(--ink); color: var(--card); border-color: transparent; }\n.tc-check{ display:flex; align-items:center; justify-content:center; user-select:none; }\n.cbx{\n  appearance:none; cursor:pointer;\n  width: 20px; height: 20px; border-radius: 6px;\n  border: 1.5px solid rgba(17,17,17,.28); background: var(--card);\n  display:grid; place-items:center; color: var(--card);\n  transition: background .15s, border-color .15s;\n}\n.cbx.is-on{ background: var(--ink); border-color: var(--ink); }\n.cbx.cbx-new{ border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 2px color-mix(in oklab, var(--accent) 30%, transparent); }\n.cbx.cbx-new.is-on{ background: var(--accent); border-color: var(--accent); }\n.t-row.row-new{ box-shadow: inset 3px 0 0 var(--accent); background: color-mix(in oklab, var(--accent-soft) 14%, var(--card)); }\n.tc-check{ position: relative; }\n.new-flag{ display:inline-block; white-space: nowrap; font: 700 9.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing: .2px; color: var(--accent-ink); background: var(--accent-soft); border: 1px solid color-mix(in oklab, var(--accent) 35%, transparent); padding: 1.5px 5px; border-radius: 999px; }\n.cbx svg{ width:12px; height:12px; }\n.t-row.is-checked{ background: color-mix(in oklab, var(--accent-soft) 28%, var(--card)); }\n\n.tc-go{ display:flex; align-items:center; justify-content:center; color: var(--ink-3); }\n.go-chev{ display:grid; place-items:center; transform: rotate(-90deg); opacity: 0; transition: opacity .15s; }\n.go-chev svg{ width:16px; height:16px; }\n.t-row:hover .go-chev{ opacity: 1; }\n\n.t-empty{ padding: 50px 24px; text-align: center; color: var(--ink-3); font-size: 14px; }\n\n/* Modal base */\n.modal-root{ position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: clamp(16px, 4vw, 40px); }\n.modal-scrim{\n  position: absolute; inset: 0;\n  background: rgba(17,17,17,.42);\n  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);\n  animation: scrimIn .18s ease-out;\n}\n@keyframes scrimIn{ from { opacity: 0; } }\n.modal{\n  position: relative; width: min(960px, 100%);\n  max-height: calc(100vh - 80px);\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 18px; box-shadow: 0 40px 80px -20px rgba(17,17,17,.28);\n  display: flex; flex-direction: column; overflow: hidden;\n  animation: modalIn .22s cubic-bezier(.2,.7,.3,1);\n}\n.modal-sm{ width: min(520px, 100%); }\n.modal-detail{ width: min(680px, 100%); }\n@keyframes modalIn{ from { opacity: 0; transform: translateY(10px) scale(.985); } }\n.modal-head{\n  display:flex; align-items:flex-start; justify-content:space-between; gap:12px;\n  padding: 22px 26px 18px; border-bottom: 1px solid var(--line-soft);\n}\n.modal-title{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 22px; letter-spacing:-.015em; margin: 0; }\n.addcol-code-badge{ display:inline-block; font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; font-weight:600; color:var(--accent-ink); background:var(--accent-soft); padding:3px 10px; border-radius:999px; margin-bottom:8px; }\n.modal-title-input{ display:block; width:100%; appearance:none; border:0; border-bottom:1.5px solid var(--line); background:transparent; outline:none; font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:20px; letter-spacing:-.015em; color:var(--ink); padding:2px 0 5px; }\n.modal-title-input:focus{ border-bottom-color:var(--accent); }\n.modal-title-input::placeholder{ color:var(--ink-3); font-weight:400; }\n.modal-sub{ font-size: 12.5px; color: var(--ink-3); margin-top: 4px; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.modal-head-actions{ display:flex; align-items:center; gap: 6px; }\n.cfg-wrap{ position:relative; }\n.cfg-hint{ padding:8px 12px; margin-bottom:6px; background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border:1px solid color-mix(in oklab, var(--accent) 25%, transparent); border-radius:9px; font-size:12px; color:var(--accent-ink); display:flex; align-items:center; flex-wrap:wrap; gap:6px; }\n.cfg-hint-txt{ flex:1; min-width:200px; }\n.cfg-hidden{ display:inline-flex; align-items:center; flex-wrap:wrap; gap:5px; }\n.cfg-hidden-lb{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n.cfg-hidden-chip{ appearance:none; cursor:pointer; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:var(--card); color:var(--accent-ink); font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; padding:3px 9px; border-radius:999px; }\n.cfg-hidden-chip:hover{ background:var(--accent-soft); }\n.cfg-reset{ appearance:none; cursor:pointer; margin-left:auto; border:1px solid var(--accent); background:var(--card); color:var(--accent-ink); font:600 11px Inter,\"Noto Sans KR\",sans-serif; padding:3px 10px; border-radius:999px; }\n.cfg-reset:hover{ background:var(--accent); color:#fff; }\n.enter-cfg{ display:flex; align-items:center; flex-wrap:wrap; gap:8px; padding:8px 12px; margin-bottom:8px; background:var(--card-2); border:1px solid var(--line-soft); border-radius:10px; }\n.enter-cfg-lbl{ font:600 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.enter-chips{ display:flex; flex-wrap:wrap; gap:6px; }\n.enter-chip{ display:inline-flex; align-items:center; gap:6px; cursor:grab; user-select:none; background:var(--card); border:1px solid color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius:999px; padding:4px 11px 4px 5px; font:600 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.enter-chip:active{ cursor:grabbing; }\n.enter-chip .enter-num{ display:grid; place-items:center; width:17px; height:17px; border-radius:50%; background:var(--accent); color:#fff; font:700 10.5px Inter,\"Noto Sans KR\",sans-serif; }\n.enter-cfg-hint{ font-size:11px; color:var(--ink-3); }\n.cfg-reset svg{ width:12px; height:12px; vertical-align:-1px; }\n.cfg-addchips{ display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap; margin-left:10px; }\n.cfg-addchips-lbl{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n.cfg-addchip{ appearance:none; cursor:pointer; border:1px solid var(--accent); background:var(--card); color:var(--accent-ink); font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; padding:3px 10px; border-radius:999px; display:inline-flex; align-items:center; gap:4px; transition:background .12s, color .12s; }\n.cfg-addchip:hover{ background:var(--accent); color:#fff; }\n.cfg-addchip-plus{ font-weight:700; }\n.eltab-head.is-cfg .th-col{ cursor:pointer; position:relative; }\n.eltab-head.is-cfg .th-col:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--card-2)); outline:1px dashed var(--accent); }\n.colpop-scrim{ position:fixed; inset:0; z-index:45; }\n.colpop{ position:absolute; top:42px; left:50%; transform:translateX(-50%); z-index:46; max-width:calc(100% - 12px); background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.28); padding:6px; min-width:180px; display:flex; flex-direction:column; gap:2px; }\n.colpop-head{ font-size:11px; letter-spacing:0; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding:6px 10px 4px; display:flex; align-items:center; gap:6px; }\n.colpop-sw{ width:12px; height:12px; border-radius:3px; background:var(--accent); border:1px solid var(--accent-ink); flex:none; }\n.colpop-set{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:var(--accent-soft); color:var(--accent-ink); font-weight:600; font-size:11px; padding:3px 10px; border-radius:999px; }\n.colpop-set:hover{ background:var(--accent); color:#fff; }\n.colpop-item{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:9px 12px; border-radius:8px; display:flex; align-items:center; gap:8px; }\n.colpop-item svg{ width:15px; height:15px; }\n.colpop-item:hover{ background:var(--card-2); }\n.colpop-danger{ color:var(--bad); }\n.colpop-sub{ font-size:10.5px; letter-spacing:0; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding:7px 12px 2px; }\n.colpop-plus{ color:var(--accent); font-weight:700; margin-right:7px; }\n.colpop-reset-item{ color:var(--ink-2); border-top:1px solid var(--line-soft); margin-top:2px; }\n.colpop-reset-item svg{ width:13px; height:13px; margin-right:2px; }\n.colpop-danger:hover{ background:color-mix(in oklab, var(--bad) 10%, var(--card)); }\n.cfg-scrim{ position:fixed; inset:0; z-index:40; }\n.cfg-menu{ position:absolute; top:calc(100% + 6px); right:0; z-index:41; background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.28); padding:6px; min-width:200px; display:flex; flex-direction:column; gap:2px; }\n.cfg-item{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:9px 12px; border-radius:8px; display:flex; align-items:center; gap:8px; }\n.cfg-item svg{ width:15px; height:15px; }\n.cfg-item:hover{ background:var(--card-2); }\n.cfg-item:disabled{ opacity:.4; cursor:default; }\n.cfg-item:disabled:hover{ background:transparent; }\n.cfg-danger{ color:var(--bad); }\n.cfg-danger:hover{ background:color-mix(in oklab, var(--bad) 10%, var(--card)); }\n.cfg-divider{ height:1px; background:var(--line); margin:4px 2px; }\n.cfg-title{ font-size:10.5px; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding:6px 10px 4px; }\n.cfg-collist{ display:flex; flex-direction:column; gap:1px; max-height:260px; overflow-y:auto; }\n.cfg-col{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:7px 10px; border-radius:8px; display:flex; align-items:center; gap:9px; }\n.cfg-col:hover{ background:var(--card-2); }\n.cfg-check{ width:18px; height:18px; border-radius:5px; border:1.5px solid var(--line); display:grid; place-items:center; color:#fff; flex:none; }\n.cfg-check.is-on{ background:var(--accent); border-color:transparent; }\n.cfg-check svg{ width:12px; height:12px; }\n.cfg-col:not(.is-on) .cfg-col-label{ color:var(--ink-3); }\n.cfg-col-label{ flex:1; }\n.cfg-col-del{ width:18px; height:18px; border-radius:4px; display:grid; place-items:center; color:var(--ink-3); }\n.cfg-col-del:hover{ background:var(--bad); color:#fff; }\n.cfg-col-del svg{ width:12px; height:12px; }\n.pin-btn-inline{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink-2); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:9px 12px; border-radius:8px; }\n.pin-btn-inline:hover{ background:var(--card-2); color:var(--ink); }\n.pin-btn-inline.is-on{ color:var(--accent-ink); font-weight:600; }\n.modal-close{\n  appearance:none; cursor:pointer; border:0;\n  width: 36px; height: 36px; border-radius: 10px;\n  background: transparent; color: var(--ink-2);\n  display: grid; place-items: center; transition: background .15s, color .15s;\n}\n.modal-close:hover{ background: var(--bg-2); color: var(--ink); }\n.modal-close svg{ width: 20px; height: 20px; }\n.modal-foot{\n  padding: 16px 26px; border-top: 1px solid var(--line-soft);\n  background: var(--card-2);\n  display:flex; align-items:center; gap:16px; flex-wrap: wrap;\n}\n.ff-left{ display:flex; align-items:center; gap:10px; }\n.ff-k{ font-size: 12px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform: uppercase; }\n.ff-v{ color: var(--ink); font-weight: 500; font-size: 13px; }\n.ff-right{ margin-left:auto; display:flex; align-items:center; gap:8px; }\n\n/* Detail modal */\n.detail-body{ padding: 20px 26px 8px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 18px; }\n.detail-meta{\n  display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;\n  background: var(--bg-2); border-radius: 12px; padding: 16px 18px;\n}\n.dm-item{ display:flex; flex-direction:column; gap: 4px; }\n.dm-k{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing:0; text-transform: uppercase; color: var(--ink-3); }\n.dm-v{ font-size: 14px; color: var(--ink-2); }\n.dm-strong{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 700; font-size: 17px; color: var(--ink); }\n\n.detail-lines{ display:flex; flex-direction:column; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }\n.dl-row{\n  display: grid;\n  grid-template-columns: minmax(100px,1.4fr) 80px 64px 100px 40px 110px;\n  align-items: center; gap: 10px;\n  padding: 11px 16px;\n  border-bottom: 1px solid var(--line-soft);\n  font-size: 13.5px;\n}\n.dl-row:last-child{ border-bottom: 0; }\n.dl-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10px;\n  letter-spacing:0; text-transform: uppercase; color: var(--ink-3);\n}\n.dl-name{ font-weight: 600; color: var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.dl-spec{ color: var(--ink-3); font-size: 12.5px; }\n.dl-qty, .dl-price, .dl-amt{ text-align: right; font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; color: var(--ink-2); }\n.dl-amt{ color: var(--ink); font-weight: 500; }\n.dl-tax{ text-align:center; }\n.tax-mini{\n  display:inline-grid; place-items:center; width: 20px; height: 20px;\n  border-radius: 6px; font-size: 11px; font-weight: 600;\n}\n.tax-mini.t-tax{ background: color-mix(in oklab, var(--accent) 16%, transparent); color: var(--accent-ink); }\n.tax-mini.t-free{ background: rgba(17,17,17,.08); color: var(--ink-2); }\n\n.detail-total{\n  display:flex; flex-direction:column; gap: 8px;\n  padding: 16px 18px; background: var(--bg-2); border-radius: 12px;\n  align-self: flex-end; width: min(320px, 100%);\n}\n.dt-row{ display:flex; align-items:center; justify-content:space-between; font-size: 13.5px; color: var(--ink-2); }\n.dt-v{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; color: var(--ink); }\n.dt-grand{ border-top: 1px dashed var(--line); padding-top: 10px; margin-top: 2px; }\n.dt-grand .dt-k{ font-weight: 700; color: var(--ink); font-size: 15px; }\n.dt-grand .dt-v{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 700; font-size: 19px; color: var(--accent-ink); }\n\n/* Column settings */\n.col-list{ padding: 8px 26px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; }\n.col-row{\n  display: grid; grid-template-columns: 22px 1fr auto auto;\n  align-items: center; gap: 12px; padding: 12px 4px;\n  border-bottom: 1px dashed var(--line-soft); color: var(--ink-2);\n}\n.col-row:last-child{ border-bottom: 0; }\n.col-handle{ width: 22px; height: 22px; color: var(--ink-3); display: grid; place-items: center; opacity: .6; }\n.col-handle svg{ width: 18px; height: 18px; }\n.col-name{ font-size: 14.5px; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }\n.col-row:not(.is-on) .col-name{ color: var(--ink-3); }\n.col-lock{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10px; letter-spacing:0; background: rgba(17,17,17,.06); color: var(--ink-3); padding: 2px 7px; border-radius: 999px; text-transform: uppercase; }\n.col-order{ display:flex; gap: 2px; }\n.iconbtn{\n  appearance:none; cursor:pointer; border:0;\n  width: 32px; height: 32px; border-radius: 8px;\n  background: transparent; color: var(--ink-3);\n  display:grid; place-items:center; transition: background .15s, color .15s;\n}\n.iconbtn:hover{ background: var(--bg-2); color: var(--ink); }\n.iconbtn:disabled{ opacity: .35; cursor: default; }\n.iconbtn:disabled:hover{ background: transparent; color: var(--ink-3); }\n.iconbtn-sm{ width: 26px; height: 26px; border-radius: 6px; }\n.iconbtn-sm svg{ width: 16px; height: 16px; }\n.switch{\n  appearance:none; cursor:pointer; border:0;\n  width: 38px; height: 22px; border-radius: 999px;\n  background: rgba(17,17,17,.18); position: relative; transition: background .15s; padding: 0;\n}\n.switch:hover{ background: rgba(17,17,17,.28); }\n.switch.is-on{ background: var(--ink); }\n.switch:disabled{ opacity: .4; cursor: default; }\n.switch-knob{\n  position: absolute; top: 2px; left: 2px;\n  width: 18px; height: 18px; border-radius: 50%;\n  background: var(--card); box-shadow: 0 1px 2px rgba(17,17,17,.18);\n  transition: transform .18s cubic-bezier(.2,.7,.3,1);\n}\n.switch.is-on .switch-knob{ transform: translateX(16px); }\n\n/* Entry modal (simple) */\n.modal-entry{ width: min(860px, 100%); position: relative; }\n.entry-resize{\n  position: absolute; top: 0; right: -7px; width: 16px; height: 100%;\n  cursor: ew-resize; z-index: 30; display:flex; align-items:center; justify-content:center;\n}\n.entry-resize::after{\n  content:\"\"; width:4px; height:54px; border-radius:999px;\n  background: var(--line); transition: background .15s;\n}\n.entry-resize:hover::after{ background: var(--accent); }\n.pin-btn{\n  appearance:none; cursor:pointer; border:1px solid var(--line);\n  background: var(--card); color: var(--ink-2);\n  font: 500 12.5px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 6px 11px; border-radius: 8px;\n  display:inline-flex; align-items:center; gap:6px;\n}\n.pin-btn:hover{ background: var(--card-2); color: var(--ink); }\n.pin-btn.is-on{ background: var(--accent); color: #fff; border-color: transparent; }\n.pin-btn svg{ width:16px; height:16px; }\n.entry-body{ padding: 20px 26px 8px; overflow-y: auto; flex: 1; display:flex; flex-direction:column; gap: 18px; }\n.entry-grid{ display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px 16px; }\n.hdr-rm{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:16px; height:16px; border-radius:4px; display:inline-grid; place-items:center; margin-left:6px; vertical-align:middle; }\n.hdr-rm:hover{ background:var(--bad); color:#fff; }\n.hdr-rm.hdr-cfg{ font-size:11px; }\n.hdr-rm.hdr-cfg:hover{ background:var(--accent); }\n.fld-label.is-cfg-click{ cursor:pointer; }\n.fld-label.is-cfg-click:hover{ color:var(--accent-ink); text-decoration:underline; }\n.entry-grid.is-cfg .fld{ cursor:grab; border:1px dashed color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius:10px; padding:6px 8px; margin:-6px -8px; }\n.entry-grid.is-cfg .fld:active{ cursor:grabbing; }\n.entry-grid.is-cfg .fld .fld-label::before{ content:\"\u2195 \"; color:var(--ink-3); }\n.hdr-rm svg{ width:11px; height:11px; }\n.hdr-add{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; border-radius:9px; display:inline-flex; align-items:center; gap:5px; align-self:end; height:40px; padding:0 14px; }\n.hdr-add svg{ width:14px; height:14px; }\n.hdr-add:hover{ border-color:var(--accent); color:var(--accent-ink); background:color-mix(in oklab, var(--accent-soft) 30%, transparent); }\n.fld{ display:flex; flex-direction:column; gap:6px; min-width:0; }\n.fld-label{ font-size: 12.5px; color: var(--ink-2); font-weight: 500; }\n.req{ color: var(--accent); font-weight: 700; }\n.fld-input{\n  appearance:none; outline:0; width:100%;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 10px;\n  padding: 0 12px; height: 40px;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  transition: border-color .15s, background .15s;\n}\n.fld-input:focus{ background:#fff; border-color: var(--ink); }\n.fld-input::placeholder{ color: rgba(17,17,17,.3); font-weight: 400; }\n.fld-input.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.fld-input.is-right{ text-align: right; }\n\n/* line item grid table */\n.eltab{\n  border: 1px solid var(--line); border-radius: 12px; overflow: visible; position: relative;\n}\n.eltab-row{\n  display:grid;\n  grid-template-columns: 44px 130px minmax(120px,1.4fr) 80px 56px 64px 100px 110px 100px minmax(150px,1.2fr);\n  align-items: stretch;\n  min-width: 0;\n  border-bottom: 1px solid var(--line-soft);\n  position: relative;\n}\n.eltab-row:last-child{ border-bottom: 0; }\n.eltab-head{\n  background: var(--card-2);\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11px;\n  letter-spacing: .03em; color: var(--ink-3);\n}\n.eltab-head > div:not(.el-cust-h){ padding: 9px 10px; display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.eltab-head > div:last-child{ border-right: 0; }\n.eltab-head .el-no{ justify-content: center; }\n.eltab-head .el-qty, .eltab-head .el-price, .eltab-head .el-supply, .eltab-head .el-vat{ justify-content: flex-end; }\n.el-no{\n  display:flex; align-items:center; justify-content:center; gap: 2px;\n  background: var(--card-2); color: var(--ink-3);\n  position: relative; border-right: 1px solid var(--line-soft);\n}\n.el-numbox{\n  display:grid; place-items:center;\n  min-width: 22px; height: 22px; padding: 0 5px;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 6px;\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 11.5px; color: var(--ink-2);\n}\n.el-rm{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  position:absolute; right: 1px; top: 50%; transform: translateY(-50%);\n  width: 16px; height: 16px; border-radius: 5px;\n  display:none; place-items:center; color: var(--ink-3);\n}\n.eltab-row:hover .el-rm{ display:grid; }\n.el-rm:hover{ background: var(--bg-2); color: var(--bad); }\n.el-rm svg{ width: 12px; height: 12px; }\n.el-inp{\n  appearance:none; outline:0; border:0; background: transparent;\n  padding: 0 10px; height: 42px; width: 100%;\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  border-right: 1px solid var(--line-soft);\n}\n.el-inp:focus{ background: color-mix(in oklab, var(--accent-soft) 30%, #fff); box-shadow: inset 0 0 0 1.5px var(--accent); }\n.el-inp.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric: tabular-nums; }\n.el-inp.is-right{ text-align: right; }\n.el-inp::placeholder{ color: rgba(17,17,17,.26); font-weight: 400; }\n.el-memo.el-inp{ border-right: 0; }\n.el-memo-wrap{ position: relative; display:flex; align-items:center; }\n.el-memo-wrap .el-memo{ border-right: 0; }\n.el-memo-wrap .el-recos{ left: auto; right: 4px; }\n.el-codewrap{ position: relative; }\n.el-codewrap .el-inp{ width: 100%; padding-right: 30px; }\n.el-codewrap .el-recos{ left: 4px; right: auto; top: auto; bottom: -2px; transform: translateY(100%); }\n.el-qty-wrap{ position: relative; display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.el-qty-wrap .el-inp{ border-right: 0; }\n.el-recos-qty{ left: 4px; right: auto; top: auto; bottom: -2px; transform: translateY(100%); }\n.el-price-wrap{ position: relative; display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.el-price-wrap .el-inp{ border-right: 0; }\n.el-cust-h{ position:relative; display:flex; align-items:center; justify-content:space-between; gap:4px; padding:0 8px 0 10px; border-left:1px solid var(--line-soft); cursor:grab; }\n.th-col{ cursor:grab; }\n.th-col:active{ cursor:grabbing; }\n.th-col:hover{ background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); }\n.el-cust-h:active{ cursor:grabbing; }\n.el-cust-h:hover{ background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); }\n.el-cust-rm{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:16px; height:16px; border-radius:4px; display:grid; place-items:center; flex:none; }\n.el-cust-rm:hover{ background:var(--bad); color:#fff; }\n.el-cust-rm svg{ width:11px; height:11px; }\n.el-cust-inp{ border-left:1px solid var(--line-soft); border-right:0; }\n.el-cell.el-cust{ color:var(--accent-ink); font-family:Inter,\"Noto Sans KR\",sans-serif; justify-content:flex-end; border-left:1px solid var(--line-soft); border-right:0; background:color-mix(in oklab, var(--accent-soft) 18%, transparent); }\n.eltab-foot .el-cust, .eltab-foot > div:nth-child(n+11){ border-left:1px solid var(--line-soft); }\n.eltab-addcol{ margin-top:10px; display:flex; gap:12px; align-items:center; }\n.addcol-main{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:7px 14px; border-radius:9px; display:inline-flex; align-items:center; gap:5px; transition:all .12s; }\n.addcol-main svg{ width:14px; height:14px; }\n.addcol-main:hover{ border-color:var(--accent); color:var(--accent-ink); background:color-mix(in oklab, var(--accent-soft) 30%, transparent); }\n.addcol-tools{ display:flex; align-items:center; gap:10px; }\n.addcol-link{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:0; transition:color .12s; }\n.addcol-link:hover{ color:var(--accent-ink); }\n.addcol-link-muted:hover{ color:var(--bad); }\n.addcol-sep{ width:1px; height:11px; background:var(--line); }\n.field-chips{ display:flex; flex-wrap:wrap; gap:8px; }\n.field-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:8px 14px; border-radius:999px; transition:all .12s; }\n.field-chip:hover{ border-color:var(--accent); background:var(--accent-soft); }\n.field-chip.is-on{ background:var(--accent); color:#fff; border-color:transparent; }\n.addcol-divider{ display:flex; align-items:center; gap:12px; margin:18px 0 6px; color:var(--ink-3); font-size:12px; }\n.addcol-divider::before, .addcol-divider::after{ content:\"\"; flex:1; height:1px; background:var(--line); }\n.el-no[draggable]{ cursor:grab; }\n.el-no[draggable]:active{ cursor:grabbing; }\n.el-no[draggable]:hover .el-numbox{ background:var(--accent); color:#fff; border-color:transparent; }\n.el-inp.is-formula{ color: var(--accent-ink); font-style: italic; }\n.el-recent{ position:absolute; left:4px; bottom:-2px; transform:translateY(100%); z-index:16; display:flex; align-items:center; gap:3px; background:var(--card); border:1px solid var(--line); border-radius:8px; padding:3px 5px; box-shadow:0 8px 20px -10px rgba(17,17,17,.25); }\n.er-lbl{ font-size:9.5px; color:var(--accent-ink); font-weight:700; font-family:Inter,\"Noto Sans KR\",sans-serif; padding:0 2px; }\n.er-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--bg-2); color:var(--ink); font:500 11px Inter,\"Noto Sans KR\",sans-serif; padding:2px 7px; border-radius:999px; white-space:nowrap; }\n.er-chip:hover{ background:var(--accent); color:#fff; border-color:transparent; }\n.entry-main{ display:flex; gap:14px; align-items:stretch; }\n.entry-main .eltab{ flex:1; min-width:0; }\n.recside{ flex:none; width:286px; border:1px solid var(--line); border-radius:12px; background:var(--card); display:flex; flex-direction:column; overflow:hidden; align-self:stretch; }\n.recside-empty{ flex:1; position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; padding:24px 18px; text-align:center; color:var(--ink-3); font-size:13px; line-height:1.6; }\n.rs-emoji{ font-size:28px; opacity:.7; }\n.rs-head{ padding:13px 16px 10px; border-bottom:1px solid var(--line-soft); background:var(--card-2); }\n.rs-head-top{ display:flex; align-items:flex-start; justify-content:space-between; gap:8px; }\n.rs-hide{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:24px; height:24px; border-radius:6px; display:grid; place-items:center; flex:none; }\n.rs-hide:hover{ background:var(--bg-2); color:var(--ink); }\n.rs-hide svg{ width:15px; height:15px; }\n.rs-hide-abs{ position:absolute; top:10px; right:10px; }\n.rs-toggle{ display:flex; gap:3px; margin-top:9px; background:var(--bg-2); border-radius:8px; padding:3px; }\n.rs-toggle button{ flex:1; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-2); font:500 11.5px Inter,\"Noto Sans KR\",sans-serif; padding:5px 4px; border-radius:6px; }\n.rs-toggle button.is-on{ background:var(--card); color:var(--ink); box-shadow:0 1px 0 rgba(17,17,17,.04); font-weight:600; }\n.recside-show{ flex:none; align-self:stretch; appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-2); writing-mode:vertical-rl; padding:10px 6px; border-radius:10px; font:500 12px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; }\n.recside-show:hover{ background:var(--card-2); color:var(--ink); }\n.rs-title{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:16px; color:var(--ink); }\n.rs-sub{ font-size:11px; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; margin-top:2px; }\n.rs-stats{ display:grid; grid-template-columns:repeat(3,1fr); border-bottom:1px solid var(--line-soft); }\n.rs-stat{ display:flex; flex-direction:column; align-items:center; gap:3px; padding:11px 6px; border-right:1px solid var(--line-soft); }\n.rs-stat:last-child{ border-right:0; }\n.rs-stat span{ font-size:10.5px; color:var(--ink-3); }\n.rs-stat b{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:14px; color:var(--ink); font-variant-numeric:tabular-nums; }\n.rs-stat:first-child b{ color:var(--accent-ink); }\n.rs-list{ flex:1; display:flex; flex-direction:column; overflow-y:auto; padding:6px; gap:4px; }\n.rs-row{ appearance:none; cursor:pointer; border:1px solid transparent; background:var(--card-2); border-radius:9px; padding:9px 11px; display:grid; grid-template-columns:1fr auto; grid-template-rows:auto auto; gap:2px 8px; text-align:left; transition:border-color .12s, background .12s; }\n.rs-row:hover{ border-color:var(--accent); background:color-mix(in oklab,var(--accent-soft) 40%,var(--card)); }\n.rs-date{ grid-row:1; font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; color:var(--ink-3); }\n.rs-partner{ grid-row:2; font-size:13px; font-weight:600; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.rs-price{ grid-column:2; grid-row:1 / 3; align-self:center; font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:15px; color:var(--accent-ink); font-variant-numeric:tabular-nums; }\n.rs-won{ font-size:10px; color:var(--ink-3); font-weight:400; margin-left:2px; }\n.rs-foot{ padding:8px 14px; border-top:1px solid var(--line-soft); font-size:11px; color:var(--ink-3); text-align:center; background:var(--card-2); }\n@media (max-width: 860px){ .entry-main{ flex-direction:column; } .recside{ width:auto; } }\n.el-namewrap{ position: relative; display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.el-codechip{ flex:none; margin-left:6px; padding:1px 6px; border-radius:6px; background: var(--accent-soft); color: var(--accent-ink); font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.el-namewrap .el-inp{ border-right: 0; padding-right: 26px; }\n.el-namewrap.is-nocode{ background: color-mix(in oklab, var(--bad, #d64545) 12%, transparent); box-shadow: inset 0 0 0 1.5px color-mix(in oklab, var(--bad, #d64545) 55%, transparent); border-radius: 6px; }\n.el-codechip-miss{ background: color-mix(in oklab, var(--bad, #d64545) 16%, transparent) !important; color: var(--bad, #d64545) !important; }\n.el-recos{\n  position: absolute; right: 4px; top: 50%; transform: translateY(-50%);\n  z-index: 15; display:flex; align-items:center; gap: 4px;\n  background: var(--card); border: 1px solid var(--line); border-radius: 8px;\n  padding: 4px 6px; box-shadow: 0 10px 24px -12px rgba(17,17,17,.25);\n}\n.entry-status-seg{ margin-right: 4px; }\n.entry-status-seg .seg-item:disabled{ opacity:.4; cursor:not-allowed; }\n.entry-status-note{ font-size:11px; color:#B4232A; font-weight:600; align-self:center; }\n.el-reco-lbl{ font-size: 10px; color: var(--accent-ink); font-weight: 700; font-family:Inter,\"Noto Sans KR\",sans-serif; padding: 0 2px; }\n.el-reco{\n  appearance:none; cursor:pointer; border:1px solid var(--line);\n  background: var(--bg-2); color: var(--ink);\n  font: 500 12px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 4px 9px; border-radius: 999px; white-space: nowrap;\n}\n.el-reco:hover{ background: var(--accent); color:#fff; border-color: transparent; }\n.el-codesearch{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  position:absolute; right: 4px; top: 50%; transform: translateY(-50%);\n  width: 24px; height: 24px; border-radius: 6px;\n  display:grid; place-items:center; color: var(--ink-3);\n}\n.el-codesearch:hover{ background: var(--bg-2); color: var(--ink); }\n.el-codesearch svg{ width: 15px; height: 15px; }\n.el-pop{\n  position: absolute; top: 100%; left: 0; z-index: 20;\n  min-width: 360px;\n  background: var(--card); border: 1px solid var(--line); border-radius: 10px;\n  box-shadow: 0 20px 40px -16px rgba(17,17,17,.25);\n  padding: 4px; margin-top: 2px;\n  max-height: 240px; overflow-y: auto;\n}\n.el-pop-opt{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  width: 100%; display:grid; grid-template-columns: 80px 1fr 60px 80px;\n  gap: 8px; align-items: center; text-align: left;\n  padding: 8px 10px; border-radius: 7px;\n  font-size: 13px; color: var(--ink-2);\n}\n.el-pop-opt:hover{ background: var(--card-2); }\n.ep-code{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12px; color: var(--ink-3); }\n.ep-name{ font-weight: 600; color: var(--ink); }\n.ep-spec{ font-size: 12px; color: var(--ink-3); }\n.ep-price{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12px; text-align: right; color: var(--accent-ink); }\n.el-cell{\n  display:flex; align-items:center; justify-content: flex-end; padding: 0 10px;\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--accent-ink);\n  font-variant-numeric: tabular-nums; border-right: 1px solid var(--line-soft);\n}\n.el-vat{ cursor: pointer; color: var(--ink-2); }\n.el-vat-wrap{ display:flex; align-items:center; border-right: 1px solid var(--line-soft); }\n.el-vat-inp{ width:100%; text-align:right; }\n.el-vat:hover{ background: var(--bg-2); }\n.vat-free{ font-size: 11px; color: var(--ink-3); background: rgba(17,17,17,.06); padding: 2px 7px; border-radius: 999px; }\n.eltab-addzone{\n  appearance:none; cursor:pointer; border:0;\n  width: 100%; padding: 11px 10px; text-align: center;\n  background: var(--bg-2); color: var(--ink-3);\n  font: 500 12.5px Inter,\"Noto Sans KR\",sans-serif;\n  border-bottom: 1px solid var(--line-soft);\n  border-top: 1px dashed var(--line);\n}\n.eltab-addzone:hover{ background: color-mix(in oklab, var(--accent-soft) 40%, var(--bg-2)); color: var(--accent-ink); }\n.rowsel-bar{ display:flex; align-items:center; gap:8px; padding:8px 12px; background:var(--accent-soft); border-bottom:1px solid var(--line); }\n.rowsel-cnt{ font-size:12.5px; font-weight:600; color:var(--accent-ink); margin-right:4px; }\n.eltab-row.row-sel{ background: color-mix(in oklab, var(--accent-soft) 55%, transparent); }\n.eltab-row.row-reco{ background: rgba(17,17,17,.05); }\n.eltab-row.row-reco .el-unit,\n.eltab-row.row-reco .el-price-wrap,\n.eltab-row.row-reco .el-supply,\n.eltab-row.row-reco .el-vat-wrap,\n.eltab-row.row-reco .el-memo-wrap,\n.eltab-row.row-reco .el-cell.el-cust,\n.eltab-row.row-reco .el-cust-inp{ filter: blur(2.5px); opacity:.5; pointer-events:none; user-select:none; }\n.eltab-foot{ background: var(--card-2); }\n.eltab-foot > div{ display:flex; align-items:center; padding: 11px 10px; font: 700 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); border-right: 1px solid var(--line-soft); }\n.eltab-foot > div:last-child{ border-right: 0; }\n.eltab-foot .is-right{ justify-content: flex-end; }\n.eltab-foot .el-memo{ color: var(--accent-ink); }\n/* \uC5F4 \uC138\uB85C \uAD6C\uBD84\uC120 \uD1B5\uC77C \u2014 \uD5E4\uB354\xB7\uBCF8\uBB38\xB7\uD569\uACC4 \uB3D9\uC77C \uC815\uB82C */\n.eltab-row > *{ border-left: 0 !important; border-right: 1px solid var(--line-soft) !important; }\n.eltab-row > *:last-child{ border-right: 0 !important; }\n.eltab-row > * .el-inp, .eltab-row > * .el-recos{ border-right: 0 !important; }\n\n/* search field (\uB9E4\uC785\uCC98/\uB2F4\uB2F9\uC790) */\n.srch{ position: relative; }\n.srch-input{\n  display:flex; align-items:center;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 10px;\n  height: 40px; overflow: hidden;\n}\n.srch-input:focus-within{ background:#fff; border-color: var(--ink); }\n.srch-input input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  height:100%; padding: 0 12px; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.srch-input input::placeholder{ color: rgba(17,17,17,.3); font-weight: 400; }\n.srch-code{ flex:none; margin: 0 4px 0 10px; padding:2px 8px; border-radius:999px; background: var(--accent-soft); color: var(--accent-ink); font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.srch-btn{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  width: 38px; height: 100%; display:grid; place-items:center; color: var(--ink-3); flex:none;\n}\n.srch-btn:hover{ color: var(--ink); }\n.srch-btn svg{ width: 18px; height: 18px; }\n.srch-pop{\n  position: absolute; top: 100%; left: 0; right: 0; z-index: 20;\n  background: var(--card); border: 1px solid var(--line); border-radius: 10px;\n  box-shadow: 0 20px 40px -16px rgba(17,17,17,.25);\n  padding: 4px; margin-top: 4px; max-height: 220px; overflow-y: auto;\n}\n.srch-opt{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  width: 100%; text-align: left; padding: 9px 12px; border-radius: 7px;\n  font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink-2);\n}\n.srch-opt:hover, .srch-opt.is-hi{ background: var(--card-2); color: var(--ink); }\n\n/* picker overlay (\uB9E4\uC785\uCC98/\uD488\uBAA9 \uAC80\uC0C9 \uD31D\uC5C5) */\n.pick-root{ position: fixed; inset: 0; z-index: 70; display: grid; place-items: center; padding: 24px; }\n.pick-scrim{ position: absolute; inset: 0; background: rgba(17,17,17,.5); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); }\n.pick-box{\n  position: relative; width: min(540px, 100%); max-height: 70vh;\n  background: var(--card); border: 1px solid var(--line); border-radius: 16px;\n  box-shadow: 0 40px 80px -20px rgba(17,17,17,.4);\n  display: flex; flex-direction: column; overflow: hidden;\n  animation: modalIn .2s cubic-bezier(.2,.7,.3,1);\n}\n.pick-head{ display:flex; align-items:center; justify-content:space-between; padding: 16px 20px 12px; border-bottom: 1px solid var(--line-soft); }\n.pick-head h3{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 18px; margin: 0; }\n.pick-search{ display:flex; align-items:center; gap: 10px; padding: 12px 20px; border-bottom: 1px solid var(--line-soft); }\n.pick-ico{ width: 20px; height: 20px; color: var(--ink-3); display:grid; place-items:center; }\n.pick-ico svg{ width: 20px; height: 20px; }\n.pick-search input{\n  flex:1; appearance:none; border:0; outline:0; background:transparent;\n  font: 500 15px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n}\n.pick-list{ overflow-y: auto; flex:1; padding: 6px; }\n.pick-empty{ padding: 30px; text-align: center; color: var(--ink-3); font-size: 13.5px; }\n.pick-opt{\n  appearance:none; cursor:pointer; border:0; background:transparent;\n  width: 100%; display:grid; grid-template-columns: 90px 1fr auto auto; gap: 10px;\n  align-items: center; text-align: left; padding: 11px 12px; border-radius: 9px;\n  font-size: 14px; color: var(--ink-2);\n}\n.pick-opt:hover, .pick-opt.is-hi{ background: var(--card-2); }\n.pick-opt .po-code{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12px; color: var(--ink-3); }\n.pick-opt .po-name{ font-weight: 600; color: var(--ink); }\n.pick-opt .po-spec{ font-size: 12.5px; color: var(--ink-3); }\n.pick-opt .po-price{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12.5px; color: var(--accent-ink); }\n.pick-foot{ padding: 10px 20px; border-top: 1px solid var(--line-soft); background: var(--card-2); font-size: 11.5px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.entry-total{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight: 700; font-size: 17px; color: var(--accent-ink); }\n.date3{ display:flex; align-items:center; gap: 6px; }\n.date-slash{ color: var(--ink-3); }\n.date-sel{\n  appearance:none; outline:0; cursor:pointer;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 9px;\n  height: 40px; padding: 0 24px 0 12px;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M6 9l6 6 6-6' stroke='%238B8273' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E\");\n  background-repeat: no-repeat; background-position: right 7px center;\n}\n.date-sel:focus{ background-color:#fff; border-color: var(--ink); }\n.date-day{ background-color:#F3F3F3; border-color: color-mix(in oklab, var(--accent) 40%, transparent); }\n.date-txt{\n  appearance:none; outline:0;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 9px;\n  height: 40px; width: 52px; padding: 0 8px; text-align:center;\n  font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink);\n  transition: border-color .15s, background .15s;\n}\n.date-txt-y{ width: 68px; }\n.date-txt::placeholder{ color: rgba(17,17,17,.3); }\n.date-txt:focus{ background-color:#fff; border-color: var(--ink); }\ninput.date-day{ background-color:#F3F3F3; border-color: color-mix(in oklab, var(--accent) 40%, transparent); }\n.date-cal{\n  appearance:none; cursor:pointer; border: 1px solid var(--line); background: var(--card);\n  width: 40px; height: 40px; border-radius: 9px; display:grid; place-items:center; color: var(--ink-2); flex:none;\n}\n.date-cal:hover{ background: var(--card-2); color: var(--ink); }\n.date-cal svg{ width: 18px; height: 18px; }\n.date-native{ width: 0; height: 0; padding: 0; border: 0; opacity: 0; position: absolute; pointer-events: none; }\n\n/* picker table */\n.pick-box-lg{ width: min(680px, 100%); }\n.pick-table{ display:flex; flex-direction:column; overflow:hidden; flex:1; min-height: 0; }\n.pick-trow{ display:grid; align-items:center; gap: 10px; padding: 9px 16px; }\n.pick-thead{ background: var(--card-2); border-bottom: 1px solid var(--line); font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing:0; color: var(--ink-3); }\n.pick-tbody{ overflow-y: auto; flex:1; }\n.pick-opt{ appearance:none; cursor:pointer; border:0; background:transparent; width:100%; text-align:left; border-bottom: 1px solid var(--line-soft); font-size: 13.5px; color: var(--ink-2); }\n.pick-opt:hover, .pick-opt.is-hi{ background: var(--card-2); }\n.pk-cell{ min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pk-cell.is-right{ text-align: right; justify-self: end; }\n.pk-cell.is-strong{ font-weight: 600; color: var(--ink); }\n.pk-cell.is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 12.5px; }\n.pick-foot{ display:flex; align-items:center; justify-content:space-between; gap: 12px; }\n.pick-foot-cnt{ font-size: 11.5px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.pick-new{\n  appearance:none; cursor:pointer; border:0;\n  background: var(--accent); color:#fff; font: 600 13px Inter,\"Noto Sans KR\",sans-serif;\n  padding: 8px 16px; border-radius: 9px;\n}\n.pick-new:hover{ background: color-mix(in oklab, var(--accent) 88%, black); }\n.modal-newitem{ width: min(560px, 100%); }\n.ni-body{ padding: 20px 26px 8px; }\n.ni-wide{ width: min(780px, 96vw); max-width: none; }\n.ni-full{ padding: 18px 26px 6px; max-height: 62vh; overflow-y: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; }\n.ni-full .fset{ border: 1px solid var(--line-soft); border-radius: 12px; padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 12px; min-width: 0; }\n.ni-full .fset-wide{ grid-column: 1 / -1; }\n.fset-h{ font: 600 11px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform: uppercase; color: var(--ink-3); margin: 0; }\n.fset-grid{ display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 14px; }\n.fld-area{ appearance: none; outline: 0; width: 100%; background: var(--bg-2); border: 1px solid transparent; border-radius: 10px; padding: 10px 12px; font: 500 13.5px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); resize: vertical; }\n.fld-area:focus{ background: #fff; border-color: var(--ink); }\n.margin-display{ display: flex; align-items: center; min-height: 38px; padding: 0 12px; border-radius: 10px; background: var(--bg-2); font: 500 13px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink-2); }\n.margin-display.is-warn{ color: var(--bad); background: #FBEAE5; }\n\n.ni-grid{ display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px 16px; }\n.entry-sub{ font-size: 12px; color: var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.el-reco-map{ background: color-mix(in oklab, var(--accent) 14%, var(--card)); border-color: color-mix(in oklab, var(--accent) 40%, transparent); color: var(--accent-ink); font-weight: 600; }\n.el-reco-spec{ margin-left:5px; font-size:10.5px; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.el-reco-map:hover{ background: var(--accent); color: #fff; border-color: transparent; }\n\n/* \uB9E4\uC785\uCC98\uBCC4 \uC790\uC8FC \uC4F0\uB294 \uD488\uBAA9 \uB9E4\uD551 \uBAA8\uB2EC */\n.modal-map{ width: min(720px, 100%); }\n.map-search{\n  margin: 0 26px; display:flex; align-items:center; gap:10px;\n  background: var(--bg-2); border: 1px solid transparent; border-radius: 10px;\n  padding: 0 14px; height: 42px; flex: none;\n}\n.map-search:focus-within{ background:#fff; border-color: var(--ink); }\n.map-search input{ flex:1; appearance:none; border:0; outline:0; background:transparent; height:100%; font: 500 14px Inter,\"Noto Sans KR\",sans-serif; color: var(--ink); }\n.map-search .ls-icon{ width:18px; height:18px; color: var(--ink-3); }\n.map-body{ padding: 16px 26px 8px; overflow-y: auto; flex: 1; display:flex; flex-direction:column; gap: 18px; }\n.map-empty{ padding: 50px 20px; text-align:center; color: var(--ink-2); font-size: 14px; line-height: 1.7; }\n.map-empty-sub{ font-size: 12.5px; color: var(--ink-3); }\n.map-empty b{ color: var(--accent-ink); }\n.map-group-h{ display:flex; align-items:center; gap: 8px; margin-bottom: 8px; }\n.mg-partner{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size: 15px; color: var(--ink); }\n.mg-cnt{ font-size: 11px; color: var(--ink-3); background: var(--bg-2); padding: 2px 8px; border-radius: 999px; }\n.map-list{ display:flex; flex-direction:column; gap: 4px; }\n.map-table{ display:flex; flex-direction:column; }\n.map-trow{ display:grid; grid-template-columns: minmax(90px,1fr) minmax(110px,1.2fr) minmax(110px,1.2fr) 80px 60px 30px; align-items:center; gap:10px; padding: 8px 10px; border-bottom: 1px solid var(--line-soft); font-size: 13px; }\n.map-thead{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing:0; color: var(--ink-3); background: var(--card-2); border-radius: 8px; position: sticky; top: 0; }\n.map-group-row{ display:flex; align-items:center; gap: 8px; padding: 12px 10px 4px; }\n.mt-partner{ color: var(--ink-2); }\n.mt-raw{ font-weight: 600; color: var(--ink); }\n.mt-name{ color: var(--ink); }\n.mt-spec, .mt-unit{ color: var(--ink-3); font-size: 12.5px; }\n.map-del{ appearance:none; cursor:pointer; border:0; background:transparent; color: var(--ink-3); width: 26px; height: 26px; border-radius: 6px; display:grid; place-items:center; flex:none; }\n.map-del:hover{ background: var(--bg-2); color: var(--bad); }\n.map-del svg{ width: 15px; height: 15px; }\n.fset-err{ font-size: 12.5px; color: var(--bad); }\n.btn-kbd{\n  display:inline-grid; place-items:center; min-width: 22px; height: 18px; padding: 0 5px;\n  margin-left: 7px; border-radius: 5px;\n  background: rgba(255,255,255,.22); border: 1px solid rgba(255,255,255,.28);\n  font-family:Inter,\"Noto Sans KR\",sans-serif; font-size: 10.5px; letter-spacing: .02em;\n}\n.modal-sub b{ color: var(--ink); font-weight: 600; }\n\n/* responsive */\n@media (max-width: 1200px){ .kpis{ grid-template-columns: repeat(2, 1fr); } }\n@media (max-width: 880px){\n  .layout{ grid-template-columns: 72px 1fr; }\n  .kpis{ grid-template-columns: 1fr; }\n  .detail-meta{ grid-template-columns: 1fr; }\n  .entry-grid{ grid-template-columns: 1fr; }\n}\n";
(function injectCss() {
  if (document.getElementById('sales-css')) return;
  var s = document.createElement('style');
  s.id = 'sales-css';
  s.textContent = css;
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App, null));