"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  "density": "여유",
  "showTodos": true,
  "showChart": true,
  "showActivity": true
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
  arrow: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M5 12h14M13 6l6 6-6 6",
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
  alert: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M12 8v5M12 16v.5",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  })),
  phone: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M5 4l4 1 1 5-2 1c.7 2.8 3 5.1 5.8 5.8l1-2 5 1 1 4c-9.4 1.2-16-5.4-15.8-14.8z",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinejoin: "round"
  })),
  pkg: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("rect", {
    x: "4",
    y: "8",
    width: "16",
    height: "12",
    rx: "1.5",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M4 12h16M9 4h6l2 4H7l2-4z",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinejoin: "round"
  })),
  doc: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 3h9l4 4v14H6V3z",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M15 3v4h4",
    stroke: "currentColor",
    strokeWidth: "1.6"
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
  clock: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M12 7v5l3 2",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }))
};
var KPIS = [{
  k: "오늘 주문",
  v: "12",
  unit: "건",
  delta: "+3 vs 어제",
  trend: "up"
}, {
  k: "오늘 매출",
  v: "3,840,000",
  unit: "원",
  delta: "+14% vs 어제",
  trend: "up"
}, {
  k: "받을 돈",
  v: "860,000",
  unit: "원",
  delta: "미수금 2건",
  trend: "warn"
}, {
  k: "발행 대기",
  v: "4",
  unit: "건",
  delta: "세금계산서",
  trend: "flat"
}];
var MENU_CARDS = [{
  key: "partners",
  title: "거래처관리",
  desc: "납품처와 매입처를 등록·관리합니다.",
  stat: "등록 128곳",
  statSub: "이번 주 +3"
}, {
  key: "items",
  title: "품목관리",
  desc: "판매 품목, 가격, 단위, 재고를 관리합니다.",
  stat: "품목 2,415개",
  statSub: "품절 임박 6"
}, {
  key: "orders",
  title: "주문접수",
  desc: "전화·문자로 받은 주문을 빠르게 입력합니다.",
  stat: "오늘 12건",
  statSub: "확인 필요 2",
  hot: true
}, {
  key: "sales",
  title: "매출관리",
  desc: "일자별 매출과 거래 내역을 보여드립니다.",
  stat: "오늘 384만원",
  statSub: "전일 대비 +14%"
}, {
  key: "collect",
  title: "수금관리",
  desc: "받으실 돈과 입금 내역을 확인하세요.",
  stat: "미수금 2건",
  statSub: "합계 86만원"
}, {
  key: "tax",
  title: "세금계산서",
  desc: "세금계산서를 발행하고 조회합니다.",
  stat: "발행 대기 4건",
  statSub: "이번 달 21건"
}];
var TODOS = [{
  id: 1,
  icon: "alert",
  tone: "new",
  text: "확인 필요한 새 주문",
  sub: "한양식자재 · 송파유통",
  count: 2,
  action: "확인하기",
  href: "매출관리.html"
}, {
  id: 2,
  icon: "phone",
  tone: "warn",
  text: "미수금 독촉 안내",
  sub: "7일 이상 미입금 거래처",
  count: 1,
  action: "연락하기",
  href: "#collect"
}, {
  id: 3,
  icon: "doc",
  tone: "info",
  text: "세금계산서 발행 대기",
  sub: "이번 주 마감 4건",
  count: 4,
  action: "발행하기",
  href: "#tax"
}, {
  id: 4,
  icon: "pkg",
  tone: "warn",
  text: "재고 임박 품목",
  sub: "오늘 입고 예정 없음",
  count: 6,
  action: "품목 보기",
  href: "품목리스트.html"
}];
var SALES_BARS = [{
  d: "월",
  v: 2.4,
  label: "2,410,000"
}, {
  d: "화",
  v: 3.1,
  label: "3,120,000"
}, {
  d: "수",
  v: 2.8,
  label: "2,840,000"
}, {
  d: "목",
  v: 4.2,
  label: "4,210,000"
}, {
  d: "금",
  v: 3.6,
  label: "3,650,000"
}, {
  d: "토",
  v: 1.8,
  label: "1,840,000"
}, {
  d: "일",
  v: 3.84,
  label: "3,840,000",
  today: true
}];
var ACTIVITY = [{
  t: "14:32",
  icon: "orders",
  tone: "accent",
  text: "한양식자재 주문 접수",
  meta: "384,000원 · 김치 외 3건"
}, {
  t: "13:18",
  icon: "orders",
  tone: "accent",
  text: "송파유통 주문 접수",
  meta: "128,000원 · 라면 외 2건"
}, {
  t: "12:55",
  icon: "collect",
  tone: "ink",
  text: "마포정육점 입금 확인",
  meta: "248,500원 · 7일 미수금 해소"
}, {
  t: "11:20",
  icon: "tax",
  tone: "ink",
  text: "종로식자재마트 세금계산서 발행",
  meta: "1,284,000원 · 5월 21장째"
}, {
  t: "09:30",
  icon: "items",
  tone: "ink",
  text: "품목 단가 수정 · 백김치",
  meta: "4,800 → 5,200원"
}];
function TopSearch(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var q = value,
    setQ = onChange;
  var ref = useRef(null);
  useEffect(function () {
    var fn = function fn(e) {
      var _ref$current;
      if (e.key !== "/") return;
      var a = document.activeElement;
      if (a && /input|textarea|select/i.test(a.tagName)) return;
      e.preventDefault();
      (_ref$current = ref.current) === null || _ref$current === void 0 || _ref$current.focus();
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, []);
  return React.createElement("header", {
    className: "topbar"
  }, React.createElement("form", {
    className: "search",
    role: "search",
    onSubmit: function onSubmit(e) {
      return e.preventDefault();
    }
  }, React.createElement("span", {
    className: "search-icon"
  }, I.search), React.createElement("input", {
    ref: ref,
    className: "search-input",
    type: "text",
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    placeholder: "\uAC70\uB798\uCC98 \uB610\uB294 \uD488\uBAA9\uC744 \uC785\uB825\uD558\uBA74 \uC804\uCCB4 \uD654\uBA74\uC5D0 \uC801\uC6A9\uB429\uB2C8\uB2E4",
    autoComplete: "off",
    spellCheck: false
  }), React.createElement("span", {
    className: "search-kbd"
  }, React.createElement("kbd", null, "/"))), React.createElement("div", {
    className: "topbar-right"
  }, window.AccountMenu ? React.createElement(window.AccountMenu, {
    chevron: React.createElement("span", {
      className: "user-chev"
    }, I.chevron)
  }) : null));
}
var H = window.HANA;
var WIDGETS = [{
  key: "kpi",
  label: "매출 요약"
}, {
  key: "compare",
  label: "매출·매입 비교"
}, {
  key: "stats",
  label: "거래처/품목 요약"
}, {
  key: "recent",
  label: "최근 전표"
}, {
  key: "status",
  label: "전표 상태"
}];
var WIDGET_OPTS = {
  kpi: {
    src: {
      label: "기준",
      type: "select",
      options: ["매출", "매입"],
      def: "매출"
    },
    chart: {
      label: "차트 형태",
      type: "select",
      options: ["막대", "선"],
      def: "막대"
    }
  },
  compare: {
    metric: {
      label: "값",
      type: "select",
      options: ["합계액", "공급가액"],
      def: "합계액"
    },
    prev: {
      label: "매입선",
      type: "select",
      options: ["표시", "숨김"],
      def: "표시"
    }
  },
  stats: {
    basis: {
      label: "기준",
      type: "select",
      options: ["거래처별", "품목별"],
      def: "거래처별"
    },
    sort: {
      label: "정렬",
      type: "select",
      options: ["매출순", "이름순"],
      def: "매출순"
    },
    rows: {
      label: "행 수",
      type: "select",
      options: ["4", "6", "8"],
      def: "6"
    }
  },
  recent: {
    kind: {
      label: "구분",
      type: "select",
      options: ["전체", "매출", "매입", "입출금"],
      def: "전체"
    },
    rows: {
      label: "행 수",
      type: "select",
      options: ["4", "6", "8"],
      def: "6"
    }
  },
  status: {
    shape: {
      label: "차트 형태",
      type: "select",
      options: ["도넛", "막대"],
      def: "도넛"
    },
    src: {
      label: "대상",
      type: "select",
      options: ["매출", "매입", "전체"],
      def: "전체"
    }
  }
};
var C1 = "var(--accent)";
var C2 = "color-mix(in oklab, var(--ink) 45%, #fff)";
function Spark(_ref2) {
  var data = _ref2.data,
    _ref2$color = _ref2.color,
    color = _ref2$color === void 0 ? C1 : _ref2$color;
  if (!data.length) return null;
  var max = Math.max.apply(Math, _toConsumableArray(data)),
    min = Math.min.apply(Math, _toConsumableArray(data));
  var pts = data.map(function (v, i) {
    return i / Math.max(1, data.length - 1) * 100 + "," + (28 - (v - min) / (max - min || 1) * 24);
  }).join(" ");
  return React.createElement("svg", {
    viewBox: "0 0 100 30",
    preserveAspectRatio: "none",
    className: "spark"
  }, React.createElement("polyline", {
    points: pts,
    fill: "none",
    stroke: color,
    strokeWidth: "1.6",
    vectorEffect: "non-scaling-stroke",
    strokeLinejoin: "round"
  }));
}
function Empty(_ref3) {
  var _ref3$msg = _ref3.msg,
    msg = _ref3$msg === void 0 ? "해당 조건의 자료가 없습니다." : _ref3$msg;
  return React.createElement("div", {
    className: "dw-empty"
  }, msg);
}
function OptPopover(_ref4) {
  var wkey = _ref4.wkey,
    opt = _ref4.opt,
    setOpt = _ref4.setOpt,
    onClose = _ref4.onClose;
  var defs = WIDGET_OPTS[wkey] || {};
  return React.createElement("div", {
    className: "dw-pop",
    onMouseDown: function onMouseDown(e) {
      return e.stopPropagation();
    }
  }, React.createElement("div", {
    className: "dw-pop-head"
  }, "\uC870\uAC74 \uC124\uC815"), Object.entries(defs).map(function (_ref5) {
    var _ref6 = _slicedToArray(_ref5, 2),
      k = _ref6[0],
      d = _ref6[1];
    return React.createElement("label", {
      key: k,
      className: "dw-pop-row"
    }, React.createElement("span", null, d.label), React.createElement("select", {
      value: opt[k] != null ? opt[k] : d.def,
      onChange: function onChange(e) {
        return setOpt(wkey, k, e.target.value);
      }
    }, d.options.map(function (o) {
      return React.createElement("option", {
        key: o,
        value: o
      }, o);
    })));
  }), React.createElement("div", {
    className: "dw-pop-foot"
  }, React.createElement("button", {
    type: "button",
    onClick: onClose
  }, "\uB2EB\uAE30")));
}
function Card(_ref7) {
  var wkey = _ref7.wkey,
    title = _ref7.title,
    right = _ref7.right,
    cfg = _ref7.cfg,
    onRemove = _ref7.onRemove,
    _ref7$span = _ref7.span,
    span = _ref7$span === void 0 ? 3 : _ref7$span,
    onResize = _ref7.onResize,
    drag = _ref7.drag,
    _ref7$opt = _ref7.opt,
    opt = _ref7$opt === void 0 ? {} : _ref7$opt,
    setOpt = _ref7.setOpt,
    children = _ref7.children;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    openOpt = _useState2[0],
    setOpenOpt = _useState2[1];
  return React.createElement("section", _extends({
    className: "dw " + (cfg ? "is-cfg" : ""),
    style: {
      gridColumn: "span " + span
    }
  }, cfg ? drag(wkey) : {}), React.createElement("header", {
    className: "dw-head"
  }, React.createElement("h2", {
    className: "dw-title"
  }, title), React.createElement("div", {
    className: "dw-right"
  }, right, React.createElement("button", {
    type: "button",
    className: "dw-cog " + (openOpt ? "is-on" : ""),
    title: "\uC124\uC815",
    onClick: function onClick() {
      return setOpenOpt(function (v) {
        return !v;
      });
    }
  }, "\u2699"), cfg ? React.createElement("button", {
    type: "button",
    className: "dw-rm",
    title: "\uC228\uAE30\uAE30",
    onClick: function onClick() {
      return onRemove(wkey);
    }
  }, "\xD7") : null, openOpt ? React.createElement(OptPopover, {
    wkey: wkey,
    opt: opt,
    setOpt: setOpt,
    onClose: function onClose() {
      return setOpenOpt(false);
    }
  }) : null)), children, cfg ? React.createElement("span", {
    className: "dw-rz",
    title: "\uB4DC\uB798\uADF8\uD574\uC11C \uB108\uBE44 \uC870\uC808",
    onMouseDown: function onMouseDown(e) {
      return onResize(e, wkey);
    }
  }) : null);
}
function KpiCard(p) {
  var ds = p.ds,
    _p$opt = p.opt,
    opt = _p$opt === void 0 ? {} : _p$opt;
  var src = opt.src || "매출";
  var docs = src === "매입" ? ds.purch : ds.sales;
  var series = H.byDate(docs);
  var total = H.sum(docs, function (d) {
    return d.total;
  });
  var days = series.length || 1;
  var week = H.sum(series.slice(-7), function (d) {
    return d.v;
  });
  var max = Math.max.apply(Math, [1].concat(_toConsumableArray(series.map(function (d) {
    return d.v;
  }))));
  var isLine = (opt.chart || "막대") === "선";
  return React.createElement(Card, _extends({}, p, {
    wkey: "kpi",
    title: src + " 요약"
  }), React.createElement("div", {
    className: "kpi-row"
  }, React.createElement("div", {
    className: "kpi2"
  }, React.createElement("div", {
    className: "kpi2-k"
  }, "\uAE30\uAC04 \uD569\uACC4"), React.createElement("div", {
    className: "kpi2-v"
  }, H["short"](total)), React.createElement("div", {
    className: "kpi2-d"
  }, docs.length, "\uAC74")), React.createElement("div", {
    className: "kpi2"
  }, React.createElement("div", {
    className: "kpi2-k"
  }, "\uCD5C\uADFC 7\uC77C"), React.createElement("div", {
    className: "kpi2-v"
  }, H["short"](week)), React.createElement("div", {
    className: "kpi2-d"
  }, series.slice(-7).length, "\uC77C")), React.createElement("div", {
    className: "kpi2"
  }, React.createElement("div", {
    className: "kpi2-k"
  }, "\uC77C \uD3C9\uADE0"), React.createElement("div", {
    className: "kpi2-v"
  }, H["short"](total / days)), React.createElement("div", {
    className: "kpi2-d"
  }, days, "\uC77C \uAE30\uC900"))), series.length ? isLine ? React.createElement("div", {
    className: "bars"
  }, React.createElement(Spark, {
    data: series.map(function (d) {
      return d.v;
    })
  })) : React.createElement("div", {
    className: "bars"
  }, series.map(function (d, i) {
    return React.createElement("span", {
      key: i,
      className: "bar",
      title: d.date + " · " + H.won(d.v) + "원",
      style: {
        height: d.v / max * 100 + "%"
      }
    });
  })) : React.createElement(Empty, null), series.length ? React.createElement("div", {
    className: "dw-axis"
  }, React.createElement("span", null, series[0].date), React.createElement("span", null, series[series.length - 1].date)) : null);
}
function CompareCard(p) {
  var ds = p.ds,
    _p$opt2 = p.opt,
    opt = _p$opt2 === void 0 ? {} : _p$opt2;
  var metric = opt.metric || "합계액";
  var val = function val(d) {
    return metric === "공급가액" ? d.supply : d.total;
  };
  var dates = _toConsumableArray(new Set([].concat(_toConsumableArray(ds.sales), _toConsumableArray(ds.purch)).map(function (d) {
    return d.date;
  }))).sort();
  var at = function at(docs, dt) {
    return H.sum(docs.filter(function (d) {
      return d.date === dt;
    }), val);
  };
  var sa = dates.map(function (dt) {
      return at(ds.sales, dt);
    }),
    pa = dates.map(function (dt) {
      return at(ds.purch, dt);
    });
  var max = Math.max.apply(Math, [1].concat(_toConsumableArray(sa), _toConsumableArray(pa)));
  var pts = function pts(arr) {
    return arr.map(function (v, i) {
      return i / Math.max(1, arr.length - 1) * 100 + "," + (60 - v / max * 52);
    }).join(" ");
  };
  var tS = H.sum(ds.sales, val),
    tP = H.sum(ds.purch, val);
  var margin = tS - tP,
    rate = tS ? margin / tS * 100 : 0;
  var showPrev = (opt.prev || "표시") === "표시";
  return React.createElement(Card, _extends({}, p, {
    wkey: "compare",
    title: "\uB9E4\uCD9C\xB7\uB9E4\uC785 \uBE44\uAD50"
  }), React.createElement("div", {
    className: "kpi-row"
  }, React.createElement("div", {
    className: "kpi2"
  }, React.createElement("div", {
    className: "kpi2-k"
  }, "\uB9E4\uCD9C"), React.createElement("div", {
    className: "kpi2-v"
  }, H["short"](tS)), React.createElement("div", {
    className: "kpi2-d"
  }, ds.sales.length, "\uAC74")), React.createElement("div", {
    className: "kpi2"
  }, React.createElement("div", {
    className: "kpi2-k"
  }, "\uB9E4\uC785"), React.createElement("div", {
    className: "kpi2-v"
  }, H["short"](tP)), React.createElement("div", {
    className: "kpi2-d"
  }, ds.purch.length, "\uAC74")), React.createElement("div", {
    className: "kpi2"
  }, React.createElement("div", {
    className: "kpi2-k"
  }, "\uC774\uC775"), React.createElement("div", {
    className: "kpi2-v"
  }, H["short"](margin)), React.createElement("div", {
    className: "kpi2-d " + (margin >= 0 ? "up" : "down")
  }, margin >= 0 ? "▲" : "▼", " ", rate.toFixed(1), "%"))), dates.length ? React.createElement("svg", {
    viewBox: "0 0 100 64",
    preserveAspectRatio: "none",
    className: "line-chart"
  }, [0, 1, 2, 3].map(function (i) {
    return React.createElement("line", {
      key: i,
      x1: "0",
      x2: "100",
      y1: 8 + i * 16,
      y2: 8 + i * 16,
      stroke: "var(--line)",
      strokeWidth: ".5",
      vectorEffect: "non-scaling-stroke"
    });
  }), showPrev ? React.createElement("polyline", {
    points: pts(pa),
    fill: "none",
    stroke: C2,
    strokeWidth: "1.4",
    strokeDasharray: "3 3",
    vectorEffect: "non-scaling-stroke"
  }) : null, React.createElement("polyline", {
    points: pts(sa),
    fill: "none",
    stroke: C1,
    strokeWidth: "1.8",
    vectorEffect: "non-scaling-stroke",
    strokeLinejoin: "round"
  })) : React.createElement(Empty, null), dates.length ? React.createElement("div", {
    className: "dw-axis"
  }, React.createElement("span", null, dates[0]), React.createElement("span", null, dates[dates.length - 1])) : null, React.createElement("div", {
    className: "donut-legend"
  }, React.createElement("span", {
    className: "dl"
  }, React.createElement("i", {
    style: {
      background: C1
    }
  }), "\uB9E4\uCD9C"), React.createElement("span", {
    className: "dl"
  }, React.createElement("i", {
    style: {
      background: C2
    }
  }), "\uB9E4\uC785")));
}
function StatsCard(p) {
  var ds = p.ds,
    _p$opt3 = p.opt,
    opt = _p$opt3 === void 0 ? {} : _p$opt3;
  var basis = opt.basis || "거래처별";
  var rows;
  if (basis === "거래처별") {
    var names = _toConsumableArray(new Set([].concat(_toConsumableArray(ds.sales), _toConsumableArray(ds.purch), _toConsumableArray(ds.cash)).map(function (d) {
      return d.partner;
    })));
    rows = names.map(function (n) {
      var sale = H.sum(ds.sales.filter(function (d) {
        return d.partner === n;
      }), function (d) {
        return d.total;
      });
      var buy = H.sum(ds.purch.filter(function (d) {
        return d.partner === n;
      }), function (d) {
        return d.total;
      });
      var paid = H.sum(ds.cash.filter(function (c) {
        return c.partner === n && c.kind === "입금";
      }), function (c) {
        return c.amount;
      });
      return {
        k: n,
        a: sale,
        b: buy,
        c: sale - paid,
        spark: H.byDate(ds.sales.filter(function (d) {
          return d.partner === n;
        })).map(function (x) {
          return x.v;
        })
      };
    });
  } else {
    var m = new Map();
    ds.sales.forEach(function (d) {
      return d.lines.forEach(function (l) {
        var r = m.get(l.name) || {
          k: l.name,
          a: 0,
          b: 0,
          c: 0,
          spark: []
        };
        r.a += l.qty * l.price;
        r.b += l.qty;
        m.set(l.name, r);
      });
    });
    ds.purch.forEach(function (d) {
      return d.lines.forEach(function (l) {
        var r = m.get(l.name);
        if (r) r.c += l.qty * l.price;
      });
    });
    rows = _toConsumableArray(m.values()).map(function (r) {
      var it = H.ITEMS.find(function (i) {
        return i.name === r.k || r.k.includes(i.name);
      });
      return _objectSpread(_objectSpread({}, r), {}, {
        stock: it ? it.stock : null,
        spark: []
      });
    });
  }
  rows = (opt.sort || "매출순") === "이름순" ? rows.sort(function (x, y) {
    return x.k.localeCompare(y.k);
  }) : rows.sort(function (x, y) {
    return y.a - x.a;
  });
  rows = rows.slice(0, Number(opt.rows || 6));
  var heads = basis === "거래처별" ? ["거래처", "매출", "매입", "미수", "추이"] : ["품목", "매출액", "수량", "매입액", "재고"];
  return React.createElement(Card, _extends({}, p, {
    wkey: "stats",
    title: basis === "거래처별" ? "거래처 요약" : "품목 요약"
  }), rows.length ? React.createElement("div", {
    className: "stat-tbl"
  }, React.createElement("div", {
    className: "st-row st-head"
  }, React.createElement("span", null, heads[0]), React.createElement("span", null, heads[1]), React.createElement("span", null, heads[2]), React.createElement("span", null, heads[3]), React.createElement("span", null, heads[4])), rows.map(function (r) {
    return React.createElement("div", {
      key: r.k,
      className: "st-row"
    }, React.createElement("span", {
      className: "st-name"
    }, r.k), React.createElement("span", {
      className: "mono"
    }, H.won(r.a)), React.createElement("span", {
      className: "mono muted"
    }, basis === "거래처별" ? H.won(r.b) : r.b), React.createElement("span", {
      className: "mono " + (basis === "거래처별" && r.c > 0 ? "down" : "")
    }, H.won(r.c)), React.createElement("span", {
      className: "st-spark"
    }, basis === "거래처별" ? React.createElement(Spark, {
      data: r.spark.length ? r.spark : [0, 0]
    }) : React.createElement("b", {
      className: "mono"
    }, r.stock == null ? "-" : r.stock)));
  })) : React.createElement(Empty, null));
}
function RecentCard(p) {
  var ds = p.ds,
    _p$opt4 = p.opt,
    opt = _p$opt4 === void 0 ? {} : _p$opt4;
  var kind = opt.kind || "전체";
  var list = [];
  if (kind === "전체" || kind === "매출") list = list.concat(ds.sales.map(function (d) {
    return {
      id: d.id,
      date: d.date,
      k: "매출",
      name: d.partner,
      amt: d.total,
      st: d.status
    };
  }));
  if (kind === "전체" || kind === "매입") list = list.concat(ds.purch.map(function (d) {
    return {
      id: d.id,
      date: d.date,
      k: "매입",
      name: d.partner,
      amt: d.total,
      st: d.status
    };
  }));
  if (kind === "전체" || kind === "입출금") list = list.concat(ds.cash.map(function (c) {
    return {
      id: c.id,
      date: c.date,
      k: c.kind,
      name: c.partner,
      amt: c.amount,
      st: c.source
    };
  }));
  list.sort(function (a, b) {
    return a.date < b.date ? 1 : -1;
  });
  list = list.slice(0, Number(opt.rows || 6));
  var href = {
    매출: "매출관리.html",
    매입: "매입관리.html",
    입금: "입출금관리.html",
    출금: "입출금관리.html"
  };
  return React.createElement(Card, _extends({}, p, {
    wkey: "recent",
    title: "\uCD5C\uADFC \uC804\uD45C",
    right: React.createElement("a", {
      className: "dw-link",
      href: "\uB9E4\uCD9C\uAD00\uB9AC.html"
    }, "\uC804\uCCB4 \uBCF4\uAE30")
  }), list.length ? React.createElement("div", {
    className: "stat-tbl"
  }, React.createElement("div", {
    className: "st-row st-row-5 st-head"
  }, React.createElement("span", null, "\uC77C\uC790"), React.createElement("span", null, "\uAD6C\uBD84"), React.createElement("span", null, "\uAC70\uB798\uCC98"), React.createElement("span", null, "\uAE08\uC561"), React.createElement("span", null, "\uC0C1\uD0DC")), list.map(function (r, i) {
    return React.createElement("a", {
      key: i,
      className: "st-row st-row-5 st-link",
      href: href[r.k] || "#"
    }, React.createElement("span", {
      className: "mono"
    }, r.date.slice(5)), React.createElement("span", {
      className: "tag t-" + r.k
    }, r.k), React.createElement("span", {
      className: "st-name"
    }, r.name), React.createElement("span", {
      className: "mono"
    }, H.won(r.amt)), React.createElement("span", {
      className: "pill"
    }, r.st));
  })) : React.createElement(Empty, null));
}
function StatusCard(p) {
  var ds = p.ds,
    _p$opt5 = p.opt,
    opt = _p$opt5 === void 0 ? {} : _p$opt5;
  var src = opt.src || "전체";
  var docs = src === "매출" ? ds.sales : src === "매입" ? ds.purch : [].concat(_toConsumableArray(ds.sales), _toConsumableArray(ds.purch));
  var seg = [{
    k: "완료",
    v: docs.filter(function (d) {
      return d.status === "완료";
    }).length,
    c: C1
  }, {
    k: "주문",
    v: docs.filter(function (d) {
      return d.status === "주문";
    }).length,
    c: "color-mix(in oklab, var(--accent) 45%, #fff)"
  }, {
    k: "입금",
    v: ds.cash.filter(function (c) {
      return c.kind === "입금";
    }).length,
    c: "color-mix(in oklab, var(--ink) 22%, #fff)"
  }, {
    k: "출금",
    v: ds.cash.filter(function (c) {
      return c.kind === "출금";
    }).length,
    c: C2
  }].filter(function (x) {
    return x.v > 0;
  });
  var total = seg.reduce(function (s2, d) {
    return s2 + d.v;
  }, 0);
  var R = 34,
    CIRC = 2 * Math.PI * R;
  var acc = 0;
  return React.createElement(Card, _extends({}, p, {
    wkey: "status",
    title: "\uC804\uD45C \uC0C1\uD0DC"
  }), total ? React.createElement("div", {
    className: "donut-wrap"
  }, (opt.shape || "도넛") === "막대" ? React.createElement("div", {
    className: "sbars"
  }, seg.map(function (d) {
    return React.createElement("div", {
      key: d.k,
      className: "sbar-row"
    }, React.createElement("span", {
      className: "sbar-k"
    }, d.k), React.createElement("span", {
      className: "sbar-track"
    }, React.createElement("i", {
      style: {
        width: d.v / total * 100 + "%",
        background: d.c
      }
    })), React.createElement("span", {
      className: "mono sbar-v"
    }, d.v));
  })) : React.createElement("svg", {
    viewBox: "0 0 100 100",
    className: "donut"
  }, seg.map(function (d, i) {
    var len = d.v / total * CIRC;
    var el = React.createElement("circle", {
      key: i,
      cx: "50",
      cy: "50",
      r: R,
      fill: "none",
      stroke: d.c,
      strokeWidth: "14",
      strokeDasharray: len + " " + (CIRC - len),
      strokeDashoffset: -acc,
      transform: "rotate(-90 50 50)"
    });
    acc += len;
    return el;
  }), React.createElement("text", {
    x: "50",
    y: "53",
    textAnchor: "middle",
    fontSize: "13",
    fontFamily: "JetBrains Mono, monospace",
    fill: "var(--ink)"
  }, total)), React.createElement("div", {
    className: "donut-legend"
  }, seg.map(function (d) {
    return React.createElement("span", {
      key: d.k,
      className: "dl"
    }, React.createElement("i", {
      style: {
        background: d.c
      }
    }), d.k, " ", React.createElement("b", null, d.v));
  }))) : React.createElement(Empty, null));
}
function ProfileSetupModal(_ref8) {
  var onClose = _ref8.onClose;
  var s = {};
  try {
    s = JSON.parse(localStorage.getItem("nonamed.session.v1")) || {};
  } catch (e) {}
  var _useState3 = useState({
      company: "",
      ceo: s.ceo || "",
      biz: "",
      phone: ""
    }),
    _useState4 = _slicedToArray(_useState3, 2),
    f = _useState4[0],
    setF = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    err = _useState6[0],
    setErr = _useState6[1];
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
function App() {
  var _useTweaks = useTweaks(TWEAK_DEFAULTS),
    _useTweaks2 = _slicedToArray(_useTweaks, 2),
    t = _useTweaks2[0],
    setTweak = _useTweaks2[1];
  var _useState7 = useState(function () {
      try {
        var s = JSON.parse(localStorage.getItem("nonamed.session.v1"));
        return !!(s && s.needsProfile);
      } catch (e) {
        return false;
      }
    }),
    _useState8 = _slicedToArray(_useState7, 2),
    profileOpen = _useState8[0],
    setProfileOpen = _useState8[1];
  var _useState9 = useState(0),
    _useState0 = _slicedToArray(_useState9, 2),
    bump = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    cfg = _useState10[0],
    setCfg = _useState10[1];
  var _useState11 = useState(""),
    _useState12 = _slicedToArray(_useState11, 2),
    q = _useState12[0],
    setQ = _useState12[1];
  var ds = useMemo(function () {
    return H.filterAll(q);
  }, [q]);
  var _useState13 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.dash.hidden.v1"));
        return Array.isArray(v) ? v : [];
      } catch (e) {
        return [];
      }
    }),
    _useState14 = _slicedToArray(_useState13, 2),
    hidden = _useState14[0],
    setHidden = _useState14[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.dash.hidden.v1", JSON.stringify(hidden));
    } catch (e) {}
  }, [hidden]);
  var _useState15 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.dash.order.v1"));
        return Array.isArray(v) ? v : null;
      } catch (e) {
        return null;
      }
    }),
    _useState16 = _slicedToArray(_useState15, 2),
    order = _useState16[0],
    setOrder = _useState16[1];
  var _useState17 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.dash.spans.v1"));
        return v && _typeof(v) === "object" ? v : {};
      } catch (e) {
        return {};
      }
    }),
    _useState18 = _slicedToArray(_useState17, 2),
    spans = _useState18[0],
    setSpans = _useState18[1];
  var _useState19 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.dash.opts.v1"));
        return v && _typeof(v) === "object" ? v : {};
      } catch (e) {
        return {};
      }
    }),
    _useState20 = _slicedToArray(_useState19, 2),
    opts = _useState20[0],
    setOpts = _useState20[1];
  var setOpt = function setOpt(w, k, val) {
    return setOpts(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, w, _objectSpread(_objectSpread({}, p[w] || {}), {}, _defineProperty({}, k, val))));
    });
  };
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.dash.order.v1", JSON.stringify(order));
      localStorage.setItem("nonamed.dash.spans.v1", JSON.stringify(spans));
      localStorage.setItem("nonamed.dash.opts.v1", JSON.stringify(opts));
    } catch (e) {}
  }, [order, spans, opts]);
  var gridRef = useRef(null);
  var DEF_SPAN = {
    kpi: 3,
    compare: 3,
    stats: 2,
    recent: 2,
    status: 2
  };
  var spanOf = function spanOf(k) {
    return spans[k] || DEF_SPAN[k] || 3;
  };
  var onResize = function onResize(e, k) {
    e.preventDefault();
    e.stopPropagation();
    var g = gridRef.current;
    if (!g) return;
    var colW = (g.clientWidth + 16) / 6,
      x0 = e.clientX,
      s0 = spanOf(k);
    var mv = function mv(ev) {
      var n = Math.max(1, Math.min(6, Math.round(s0 + (ev.clientX - x0) / colW)));
      setSpans(function (p) {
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
  var dref = useRef(null);
  var keys = function () {
    var base = WIDGETS.map(function (w) {
      return w.key;
    });
    if (!order) return base;
    var kept = order.filter(function (k) {
      return base.includes(k);
    });
    base.forEach(function (k) {
      if (!kept.includes(k)) kept.push(k);
    });
    return kept;
  }();
  var move = function move(from, to) {
    if (from === to) return;
    var arr = keys.slice();
    var fi = arr.indexOf(from),
      ti = arr.indexOf(to);
    if (fi < 0 || ti < 0) return;
    arr.splice(ti, 0, arr.splice(fi, 1)[0]);
    setOrder(arr);
  };
  var drag = function drag(key) {
    return {
      draggable: true,
      onDragStart: function onDragStart(e) {
        dref.current = key;
        e.dataTransfer.effectAllowed = "move";
      },
      onDragOver: function onDragOver(e) {
        e.preventDefault();
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        if (dref.current) move(dref.current, key);
        dref.current = null;
      },
      onDragEnd: function onDragEnd() {
        dref.current = null;
      }
    };
  };
  var on = function on(k) {
    return !hidden.includes(k);
  };
  var remove = function remove(k) {
    return setHidden(function (p) {
      return p.includes(k) ? p : [].concat(_toConsumableArray(p), [k]);
    });
  };
  var restore = function restore(k) {
    return setHidden(function (p) {
      return p.filter(function (x) {
        return x !== k;
      });
    });
  };
  return React.createElement("div", {
    className: "layout",
    "data-density": t.density
  }, React.createElement(Sidebar, {
    active: "home"
  }), React.createElement("div", {
    className: "main"
  }, React.createElement(TopSearch, {
    value: q,
    onChange: setQ
  }), React.createElement("div", {
    className: "content " + (cfg ? "is-cfg-mode" : "")
  }, React.createElement("div", {
    className: "dash-bar"
  }, React.createElement("h1", {
    className: "dash-h1"
  }, "\uB300\uC2DC\uBCF4\uB4DC"), React.createElement("div", {
    className: "dash-bar-r"
  }, ds.q ? React.createElement("span", {
    className: "dash-filter"
  }, ds.kind, " \xB7 ", ds.q, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setQ("");
    }
  }, "\xD7")) : null, React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm " + (cfg ? "is-on-cfg" : ""),
    onClick: function onClick() {
      return setCfg(function (v) {
        return !v;
      });
    }
  }, cfg ? "설정 완료" : "화면 설정"))), cfg && hidden.length ? React.createElement("div", {
    className: "dash-hidden"
  }, React.createElement("span", {
    className: "dh-k"
  }, "\uC228\uAE34 \uD56D\uBAA9"), hidden.map(function (k) {
    return React.createElement("button", {
      key: k,
      type: "button",
      className: "dh-chip",
      onClick: function onClick() {
        return restore(k);
      }
    }, "+ ", (WIDGETS.find(function (w) {
      return w.key === k;
    }) || {}).label);
  })) : null, React.createElement("div", {
    className: "dash-grid",
    ref: gridRef
  }, keys.filter(on).map(function (k) {
    var Comp = {
      kpi: KpiCard,
      compare: CompareCard,
      stats: StatsCard,
      recent: RecentCard,
      status: StatusCard
    }[k];
    return React.createElement(Comp, {
      key: k,
      ds: ds,
      cfg: cfg,
      onRemove: remove,
      span: spanOf(k),
      onResize: onResize,
      drag: drag,
      opt: opts[k] || {},
      setOpt: setOpt
    });
  })))));
}
var css = "\n.layout{\n  display: grid;\n  grid-template-columns: 88px 1fr;\n  min-height: 100vh;\n  background: var(--bg);\n}\n.layout[data-density=\"\uCD18\uCD18\"] { --pad-block: 24px; --gap-block: 18px; }\n.layout[data-density=\"\uC5EC\uC720\"] { --pad-block: 32px; --gap-block: 28px; }\n\n/* \u2500\u2500 Sidebar (parity with \uC8FC\uBB38\uAD00\uB9AC) \u2500\u2500 */\n.sidebar{\n  position: sticky; top: 0;\n  align-self: start;\n  height: 100vh;\n  background: var(--card);\n  border-right: 1px solid var(--line);\n  display: flex; flex-direction: column; align-items: center;\n  padding: 22px 0 24px;\n  gap: 14px;\n}\n.sb-logo{\n  width: 44px; height: 44px;\n  display: grid; place-items: center;\n  text-decoration: none;\n}\n.sb-nav{\n  flex: 1;\n  margin-top: 22px;\n  display: flex; flex-direction: column; align-items: stretch;\n  gap: 6px;\n  width: 100%; padding: 0 14px;\n}\n.sb-item{\n  appearance: none; cursor: pointer; background: transparent; border: 0;\n  display: flex; flex-direction: column; align-items: center;\n  gap: 4px;\n  width: 100%; padding: 11px 6px;\n  border-radius: 14px;\n  color: var(--ink-3);\n  transition: background .15s, color .15s;\n  position: relative;\n}\n.sb-item:hover{ background: var(--card-2); color: var(--ink); }\n.sb-item.is-active{ background: var(--ink); color: var(--card); }\n.sb-item.is-active::before{\n  content:\"\"; position:absolute; left:-14px; top:50%; transform:translateY(-50%);\n  width:4px; height:22px; border-radius:0 4px 4px 0; background: var(--accent);\n}\n.sb-icon{ width: 24px; height: 24px; display: grid; place-items: center; }\n.sb-icon svg{ width: 22px; height: 22px; display: block; }\n.sb-label{ font-size: 11px; font-weight: 500; }\n.sb-plus{\n  appearance: none; cursor: pointer; border: 0;\n  width: 48px; height: 48px; border-radius: 50%;\n  background: var(--accent); color:#fff;\n  display: grid; place-items: center;\n  margin-top: 8px;\n  box-shadow:\n    0 0 0 6px color-mix(in oklab, var(--accent) 18%, transparent),\n    0 12px 26px -10px color-mix(in oklab, var(--accent) 60%, transparent);\n  transition: transform .15s, box-shadow .2s;\n}\n.sb-plus svg{ width: 22px; height: 22px; }\n.sb-plus:hover{ transform: translateY(-1px) scale(1.03); }\n\n/* \u2500\u2500 Top bar \u2500\u2500 */\n.main{ display: flex; flex-direction: column; min-width: 0; }\n.topbar{\n  position: sticky; top: 0; z-index: 5;\n  background: rgba(246,245,242,.85);\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--line-soft);\n  padding: 20px clamp(20px, 3vw, 40px);\n  display: flex; align-items: center; gap: 18px;\n}\n.search{\n  position: relative; flex: 1; max-width: 720px;\n  display: flex; align-items: center; gap: 12px;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 999px; padding: 6px 6px 6px 18px; height: 48px;\n  transition: border-color .2s, box-shadow .2s;\n}\n.search:focus-within{ border-color: var(--ink); box-shadow: 0 0 0 4px rgba(31,30,28,.06); }\n.search-icon{ flex: none; width: 22px; height: 22px; color: var(--ink-3); display: grid; place-items: center; }\n.search-icon svg{ width: 20px; height: 20px; }\n.search-input{\n  flex: 1; appearance: none; border: 0; outline: 0; background: transparent;\n  height: 100%; font: 500 15px \"Noto Sans KR\", sans-serif; color: var(--ink);\n}\n.search-input::placeholder{ color: rgba(31,30,28,.34); font-weight: 400; }\n.search-kbd kbd{\n  display: inline-grid; place-items: center;\n  min-width: 24px; height: 24px; padding: 0 8px;\n  border: 1px solid var(--line); border-bottom-width: 2px; border-radius: 7px;\n  background: var(--bg-2);\n  font-family: \"JetBrains Mono\", monospace; font-size: 11.5px; color: var(--ink-2);\n  margin-right: 6px;\n}\n.topbar-right{ margin-left: auto; }\n.user-pill{\n  appearance: none; cursor: pointer; border: 0;\n  display: inline-flex; align-items: center; gap: 10px;\n  background: var(--card); border: 1px solid var(--line);\n  border-radius: 999px; padding: 5px 14px 5px 5px; height: 44px;\n}\n.user-pill:hover{ background: var(--card-2); }\n.user-av{\n  width: 34px; height: 34px; border-radius: 50%;\n  background: var(--ink); color:#fff;\n  display: grid; place-items: center;\n  font-weight: 700; font-size: 13px;\n}\n.user-name{ font-size: 14px; font-weight: 500; color: var(--ink); }\n.user-chev{ width: 18px; height: 18px; color: var(--ink-3); display: grid; place-items: center; }\n.user-chev svg{ width: 16px; height: 16px; }\n\n/* \u2500\u2500 Content \u2500\u2500 */\n.content{\n  padding: var(--pad-block) clamp(20px, 3vw, 40px) 80px;\n  display: flex; flex-direction: column; gap: var(--gap-block);\n  max-width: 1480px; width: 100%;\n}\n\n/* \u2500\u2500 Block head (shared) \u2500\u2500 */\n.block-head{\n  display: flex; align-items: baseline; justify-content: space-between;\n  gap: 14px; margin-bottom: 14px;\n}\n.block-title{\n  font-family:\"Noto Sans KR\",\"Noto Sans KR\",serif;\n  font-weight: 700; font-size: 22px; letter-spacing: -.015em;\n  margin: 0;\n}\n.block-sub{ font-size: 13.5px; color: var(--ink-3); }\n.block-link{\n  font-size: 13px; color: var(--ink-2); text-decoration: none;\n  display: inline-flex; align-items: center; gap: 4px;\n}\n.block-link svg{ width: 14px; height: 14px; }\n.block-link:hover{ color: var(--ink); }\n\n/* \u2500\u2500 Greeting + KPIs \u2500\u2500 */\n.greet{\n  display: grid;\n  grid-template-columns: minmax(260px, 1fr) 2.4fr;\n  gap: 26px;\n  align-items: stretch;\n}\n.greet-text{\n  display: flex; flex-direction: column; justify-content: center;\n  padding: 4px 0;\n}\n.greet-meta{\n  display: flex; align-items: center; gap: 10px;\n  font-family:\"JetBrains Mono\", monospace; font-size: 12px;\n  color: var(--ink-3); letter-spacing: .04em;\n  margin-bottom: 12px;\n}\n.g-sep{ width: 3px; height: 3px; border-radius: 50%; background: var(--ink-3); opacity: .5; }\n.g-time{ color: var(--ink); }\n.greet-h1{\n  font-family:\"Noto Sans KR\", serif;\n  font-weight: 700; font-size: clamp(28px, 3vw, 36px);\n  line-height: 1.18; letter-spacing: -.02em;\n  margin: 0; color: var(--ink);\n}\n.greet-h1 b{ color: var(--accent-ink); font-weight: 700; }\n\n.kpis{\n  display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;\n}\n.kpi{\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 16px;\n  padding: 18px 20px;\n  display: flex; flex-direction: column; gap: 6px;\n  position: relative; overflow: hidden;\n}\n.kpi::before{\n  content:\"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 4px;\n  background: var(--ink-3); opacity: .4;\n}\n.kpi.t-up::before  { background: var(--good); opacity: .8; }\n.kpi.t-warn::before{ background: var(--warn); opacity: .8; }\n.kpi.t-flat::before{ background: var(--ink-3); opacity: .5; }\n\n.kpi-k{\n  font-family:\"JetBrains Mono\", monospace; font-size: 11px;\n  letter-spacing: .12em; text-transform: uppercase; color: var(--ink-3);\n}\n.kpi-v{ display: flex; align-items: baseline; gap: 6px; }\n.kpi-n{\n  font-family:\"Noto Sans KR\", serif; font-weight: 700;\n  font-size: 30px; letter-spacing: -.015em; color: var(--ink);\n  font-variant-numeric: tabular-nums;\n}\n.kpi-u{ font-size: 14px; color: var(--ink-2); font-weight: 500; }\n.kpi-d{\n  font-size: 12.5px; color: var(--ink-2);\n  display: inline-flex; align-items: center; gap: 6px;\n}\n.kpi-dot{\n  width: 6px; height: 6px; border-radius: 50%;\n  background: var(--ink-3);\n}\n.kpi.t-up .kpi-dot  { background: var(--good); }\n.kpi.t-warn .kpi-dot{ background: var(--warn); }\n\n/* \u2500\u2500 Row-2 (Menus + Todos) \u2500\u2500 */\n.row-2{\n  display: grid;\n  grid-template-columns: 2.1fr 1fr;\n  gap: var(--gap-block);\n  align-items: stretch;\n}\n\n/* Menu grid */\n.menus-grid{\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 14px;\n}\n.menu-card{\n  appearance: none; cursor: pointer; border: 0;\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  padding: 22px 22px 18px;\n  text-align: left;\n  display: flex; flex-direction: column; gap: 14px;\n  min-height: 188px;\n  position: relative; overflow: hidden;\n  transition: border-color .15s, transform .2s, box-shadow .25s;\n}\n.menu-card:hover{\n  border-color: rgba(31,30,28,.32);\n  transform: translateY(-3px);\n  box-shadow: 0 24px 40px -22px rgba(31,30,28,.22);\n}\n.menu-card.is-hot{\n  background: linear-gradient(160deg, var(--accent-soft) 0%, var(--card) 60%);\n  border-color: color-mix(in oklab, var(--accent) 30%, transparent);\n}\n.mc-icon{\n  width: 48px; height: 48px;\n  border-radius: 14px;\n  background: var(--bg-2);\n  color: var(--ink);\n  display: grid; place-items: center;\n}\n.mc-icon svg{ width: 26px; height: 26px; }\n.menu-card.is-hot .mc-icon{\n  background: var(--accent);\n  color: #fff;\n}\n.mc-text{ display: flex; flex-direction: column; gap: 4px; }\n.mc-title{\n  font-family:\"Noto Sans KR\",\"Noto Sans KR\",serif;\n  font-weight: 700; font-size: 22px;\n  color: var(--ink); letter-spacing: -.015em; line-height: 1.1;\n}\n.mc-desc{ font-size: 13.5px; color: var(--ink-2); line-height: 1.4; }\n.mc-foot{\n  margin-top: auto;\n  display: flex; flex-direction: column; gap: 1px;\n  padding-top: 8px;\n  border-top: 1px dashed var(--line);\n}\n.mc-stat{\n  font-family:\"JetBrains Mono\", monospace;\n  font-size: 13px; color: var(--ink); font-weight: 500;\n  font-variant-numeric: tabular-nums;\n}\n.mc-sub{ font-size: 11.5px; color: var(--ink-3); }\n.mc-arrow{\n  position: absolute; right: 18px; top: 22px;\n  width: 30px; height: 30px; border-radius: 50%;\n  background: rgba(31,30,28,.06); color: var(--ink-2);\n  display: grid; place-items: center;\n  transition: background .15s, color .15s, transform .2s;\n}\n.mc-arrow svg{ width: 16px; height: 16px; }\n.menu-card:hover .mc-arrow{\n  background: var(--ink); color: var(--card);\n  transform: translateX(2px);\n}\n.mc-hot-dot{\n  position: absolute; left: 0; top: 24px;\n  width: 10px; height: 10px; border-radius: 50%;\n  background: var(--accent);\n  transform: translateX(-50%);\n  box-shadow: 0 0 0 4px color-mix(in oklab, var(--accent) 30%, transparent);\n}\n\n/* \u2500\u2500 Todos \u2500\u2500 */\n.todos{\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  padding: 22px 20px 14px;\n  display: flex; flex-direction: column;\n  align-self: start;\n}\n.todos .block-head{ margin-bottom: 12px; }\n.todos-total{\n  font-family:\"JetBrains Mono\", monospace;\n  background: var(--ink); color: var(--card);\n  padding: 4px 10px; border-radius: 999px;\n  font-size: 12px; letter-spacing: .04em;\n}\n.todo-list{ list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }\n.todo{\n  display: grid;\n  grid-template-columns: 36px 1fr auto auto;\n  align-items: center; gap: 12px;\n  padding: 12px 6px;\n  border-bottom: 1px dashed var(--line-soft);\n}\n.todo:last-child{ border-bottom: 0; }\n.todo-icon{\n  width: 36px; height: 36px; border-radius: 10px;\n  display: grid; place-items: center;\n  background: var(--bg-2); color: var(--ink-2);\n}\n.todo-icon svg{ width: 20px; height: 20px; }\n.todo.t-new .todo-icon { background: color-mix(in oklab, var(--accent) 22%, var(--bg-2)); color: var(--accent-ink); }\n.todo.t-warn .todo-icon{ background: #F6EBC4; color: #7A5C18; }\n.todo.t-info .todo-icon{ background: #DCE5F3; color: #2F4B7C; }\n.todo-body{ display: flex; flex-direction: column; gap: 2px; min-width: 0; }\n.todo-text{ font-size: 15px; font-weight: 600; color: var(--ink); letter-spacing: -.005em; }\n.todo-sub{ font-size: 12px; color: var(--ink-3); }\n.todo-count{\n  font-family:\"Noto Sans KR\", serif;\n  font-weight: 700; font-size: 22px;\n  color: var(--ink);\n  letter-spacing: -.01em;\n  font-variant-numeric: tabular-nums;\n  padding: 0 4px;\n}\n.todo-action{\n  appearance: none; text-decoration: none;\n  background: var(--ink); color: var(--card);\n  font: 500 12.5px \"Noto Sans KR\", sans-serif;\n  padding: 7px 12px; border-radius: 999px;\n  display: inline-flex; align-items: center; gap: 4px;\n  white-space: nowrap;\n  transition: background .15s, transform .12s;\n}\n.todo-action svg{ width: 14px; height: 14px; }\n.todo-action:hover{ background: var(--accent); transform: translateX(1px); }\n\n/* \u2500\u2500 Bottom row \u2500\u2500 */\n.row-bottom{\n  display: grid;\n  grid-template-columns: 1.6fr 1fr;\n  gap: var(--gap-block);\n  align-items: stretch;\n}\n\n/* Trend chart */\n.trend{\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  padding: 22px 24px;\n  display: flex; flex-direction: column; gap: 10px;\n}\n.trend-meta{ display: flex; align-items: baseline; gap: 10px; font-size: 13px; }\n.tm-k{\n  font-family:\"JetBrains Mono\", monospace; font-size: 11px; letter-spacing: .12em;\n  text-transform: uppercase; color: var(--ink-3);\n}\n.tm-v{ font-family:\"JetBrains Mono\", monospace; font-weight: 500; color: var(--ink); font-size: 14px; }\n.tm-delta{ color: var(--good); font-weight: 600; font-size: 13px; }\n.trend-chart{ width: 100%; height: 180px; }\n.trend-svg{ width: 100%; height: 100%; display: block; }\n.trend-legend{\n  display: grid; grid-template-columns: repeat(7, 1fr);\n  gap: 6px;\n  padding-top: 14px;\n  border-top: 1px dashed var(--line);\n}\n.tl-item{ display: flex; flex-direction: column; gap: 2px; align-items: center; padding: 6px 0; }\n.tl-d{ font-size: 11px; color: var(--ink-3); font-family:\"JetBrains Mono\", monospace; }\n.tl-v{ font-size: 11.5px; color: var(--ink); font-family:\"JetBrains Mono\", monospace; font-variant-numeric: tabular-nums; }\n.tl-item.is-today{\n  background: color-mix(in oklab, var(--accent-soft) 60%, transparent);\n  border-radius: 8px;\n}\n.tl-item.is-today .tl-d{ color: var(--accent-ink); font-weight: 600; }\n.tl-item.is-today .tl-v{ color: var(--accent-ink); font-weight: 600; }\n\n/* Activity */\n.activity{\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 18px;\n  padding: 22px 22px 14px;\n}\n.act-list{ list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }\n.act{\n  display: grid;\n  grid-template-columns: 48px 24px 36px 1fr;\n  align-items: flex-start; gap: 10px;\n  padding: 10px 0;\n  position: relative;\n}\n.act-time{\n  font-family:\"JetBrains Mono\", monospace; font-size: 12px;\n  color: var(--ink-3); padding-top: 8px;\n}\n.act-rail{ position: relative; align-self: stretch; display: flex; justify-content: center; }\n.act-dot{\n  width: 10px; height: 10px; border-radius: 50%;\n  background: var(--ink-3); margin-top: 12px;\n  box-shadow: 0 0 0 3px var(--card);\n  z-index: 1;\n}\n.act.t-accent .act-dot{ background: var(--accent); }\n.act-line{\n  position: absolute; left: 50%; top: 22px; bottom: -10px;\n  transform: translateX(-50%);\n  width: 1px; background: var(--line);\n}\n.act-icon{\n  width: 36px; height: 36px; border-radius: 10px;\n  background: var(--bg-2); color: var(--ink-2);\n  display: grid; place-items: center;\n  flex: none;\n}\n.act-icon svg{ width: 20px; height: 20px; }\n.act.t-accent .act-icon{ background: var(--accent-soft); color: var(--accent-ink); }\n.act-body{ display: flex; flex-direction: column; gap: 2px; min-width: 0; padding-top: 5px; }\n.act-text{ font-size: 14.5px; font-weight: 500; color: var(--ink); }\n.act-meta{ font-size: 12.5px; color: var(--ink-3); }\n\n/* \u2500\u2500 Responsive \u2500\u2500 */\n@media (max-width: 1280px){\n  .greet{ grid-template-columns: 1fr; gap: 18px; }\n  .kpis{ grid-template-columns: repeat(4, 1fr); }\n  .row-2{ grid-template-columns: 1.6fr 1fr; }\n}\n@media (max-width: 1080px){\n  .row-2{ grid-template-columns: 1fr; }\n  .menus-grid{ grid-template-columns: repeat(2, 1fr); }\n  .kpis{ grid-template-columns: repeat(2, 1fr); }\n  .row-bottom{ grid-template-columns: 1fr; }\n}\n@media (max-width: 720px){\n  .layout{ grid-template-columns: 72px 1fr; }\n  .menus-grid{ grid-template-columns: 1fr; }\n  .kpis{ grid-template-columns: 1fr; }\n}\n\n/* \u2500\u2500 Dashboard widgets \u2500\u2500 */\n.dash-bar{ display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }\n.dash-bar-r{ display:flex; align-items:center; gap:10px; }\n.dash-filter{ display:inline-flex; align-items:center; gap:6px; background:var(--accent-soft); color:var(--accent-ink); font:600 12px \"Noto Sans KR\",sans-serif; border-radius:999px; padding:4px 6px 4px 12px; }\n.dash-filter button{ appearance:none; border:0; background:transparent; color:inherit; cursor:pointer; font-size:14px; line-height:1; padding:0 4px; }\n.dw-empty{ padding:22px 0; text-align:center; font:500 12.5px \"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.st-row-5{ grid-template-columns:56px 48px 1fr 96px 58px; }\n.st-name{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.st-link{ text-decoration:none; color:inherit; }\n.st-link:hover{ background:var(--bg-2); }\n.tag{ justify-self:start; font:600 10.5px \"Noto Sans KR\",sans-serif; padding:2px 7px; border-radius:5px; background:var(--bg-2); color:var(--ink-2); }\n.tag.t-\uB9E4\uCD9C{ background:color-mix(in oklab, var(--accent) 18%, transparent); color:var(--accent-ink); }\n.tag.t-\uC785\uAE08{ background:color-mix(in oklab, var(--good) 18%, transparent); color:#2e7d5b; }\n.dash-h1{ margin:0; font:600 20px \"Noto Sans KR\",sans-serif; color:var(--ink); }\n.dash-hidden{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:14px; }\n.dh-k{ font:600 12px \"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.dh-chip{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12px \"Noto Sans KR\",sans-serif; border-radius:999px; padding:4px 12px; }\n.dh-chip:hover{ border-color:var(--accent); color:var(--accent-ink); }\n.dash-grid{ display:grid; grid-template-columns:repeat(6,1fr); gap:16px; align-content:start; }\n.dw{ background:var(--card); border:1px solid var(--line); border-radius:14px; padding:16px 18px 14px; display:flex; flex-direction:column; gap:12px; min-width:0; }\n.dw{ position:relative; }\n.dw.is-cfg{ cursor:grab; outline:1px dashed color-mix(in oklab, var(--accent) 45%, transparent); outline-offset:2px; }\n.dw.is-cfg:active{ cursor:grabbing; }\n.dw-rz{ position:absolute; top:0; right:-8px; width:14px; height:100%; cursor:col-resize; z-index:5; }\n.dw-rz::after{ content:\"\"; position:absolute; top:12px; bottom:12px; left:6px; width:3px; border-radius:3px; background:color-mix(in oklab, var(--accent) 60%, transparent); }\n.dw-head{ display:flex; align-items:center; justify-content:space-between; gap:8px; }\n.dw-title{ margin:0; font:600 13.5px \"Noto Sans KR\",sans-serif; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; flex:1 1 auto; }\n.dw-right{ display:flex; align-items:center; gap:8px; flex:none; }\n.dw-link{ font:500 12px \"Noto Sans KR\",sans-serif; color:var(--accent-ink); text-decoration:none; }\n.dw-right{ position:relative; }\n.dw-cog{ appearance:none; border:0; background:transparent; color:var(--ink-3); font-size:13px; line-height:1; cursor:pointer; padding:3px 5px; border-radius:6px; }\n.dw-cog:hover, .dw-cog.is-on{ background:var(--bg-2); color:var(--ink); }\n.dw-pop{ position:absolute; top:26px; right:0; z-index:30; width:210px; background:var(--card); border:1px solid var(--line); border-radius:10px; box-shadow:0 10px 28px rgba(31,30,28,.14); padding:10px; display:flex; flex-direction:column; gap:8px; }\n.dw-pop-head{ font:600 12px \"Noto Sans KR\",sans-serif; color:var(--ink); }\n.dw-pop-row{ display:flex; align-items:center; justify-content:space-between; gap:8px; font:500 12px \"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.dw-pop-row select{ font:500 12px \"Noto Sans KR\",sans-serif; padding:3px 6px; border:1px solid var(--line); border-radius:6px; background:var(--card); color:var(--ink); }\n.dw-pop-foot{ display:flex; justify-content:flex-end; }\n.dw-pop-foot button{ appearance:none; border:1px solid var(--line); background:var(--card); border-radius:6px; padding:4px 10px; font:500 12px \"Noto Sans KR\",sans-serif; cursor:pointer; color:var(--ink-2); }\n.sbars{ display:flex; flex-direction:column; gap:10px; width:100%; padding:6px 0; }\n.sbar-row{ display:grid; grid-template-columns:48px 1fr 36px; align-items:center; gap:10px; font:500 12px \"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.sbar-track{ height:10px; border-radius:999px; background:var(--bg-2); overflow:hidden; }\n.sbar-track i{ display:block; height:100%; border-radius:999px; }\n.sbar-v{ text-align:right; }\n.dw-rm{ appearance:none; border:0; background:transparent; color:var(--ink-3); font-size:16px; line-height:1; cursor:pointer; padding:2px 4px; border-radius:6px; }\n.dw-rm:hover{ background:color-mix(in oklab, var(--bad) 12%, transparent); color:var(--bad); }\n.kpi-row{ display:flex; gap:22px; flex-wrap:wrap; }\n.kpi2{ display:flex; flex-direction:column; gap:2px; }\n.kpi2-k{ font:500 11.5px \"Noto Sans KR\",sans-serif; color:var(--ink-3); white-space:nowrap; }\n.kpi2-v{ font:600 22px \"JetBrains Mono\",monospace; color:var(--ink); letter-spacing:-.02em; }\n.kpi2-d{ font:500 11.5px \"JetBrains Mono\",monospace; white-space:nowrap; }\n.kpi2-d.up, .up{ color:#2e7d5b; }\n.kpi2-d.down, .down{ color:var(--bad); }\n.bars{ display:flex; align-items:flex-end; gap:4px; height:110px; }\n.bar{ flex:1; background:color-mix(in oklab, var(--accent) 65%, #fff); border-radius:3px 3px 0 0; }\n.line-chart{ width:100%; height:120px; }\n.dw-axis{ display:flex; justify-content:space-between; font:500 10.5px \"JetBrains Mono\",monospace; color:var(--ink-3); }\n.stat-tbl{ display:flex; flex-direction:column; }\n.st-row{ display:grid; grid-template-columns:60px 1fr 1fr 80px 84px; align-items:center; gap:8px; padding:8px 0; border-bottom:1px solid var(--line); font:500 12.5px \"Noto Sans KR\",sans-serif; color:var(--ink); }\n.st-row-4{ grid-template-columns:70px 1fr 100px 62px; }\n.st-row:last-child{ border-bottom:0; }\n.st-head{ font:600 11.5px \"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.mono{ font-family:\"JetBrains Mono\",monospace; }\n.muted{ color:var(--ink-3); }\n.spark{ width:100%; height:26px; }\n.pill{ justify-self:start; font:600 11px \"Noto Sans KR\",sans-serif; padding:2px 9px; border-radius:999px; background:var(--bg-2); color:var(--ink-2); }\n.pill.p-\uC644\uB8CC{ background:color-mix(in oklab, var(--accent) 16%, transparent); color:var(--accent-ink); }\n.pill.p-\uBBF8\uC218{ background:color-mix(in oklab, var(--bad) 14%, transparent); color:var(--bad); }\n.donut-wrap{ display:flex; flex-direction:column; align-items:center; gap:12px; }\n.donut{ width:170px; height:170px; }\n.donut-legend{ display:flex; flex-wrap:wrap; gap:8px 14px; justify-content:center; }\n.dl{ display:inline-flex; align-items:center; gap:6px; white-space:nowrap; font:500 12px \"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.dl i{ width:9px; height:9px; border-radius:2px; display:inline-block; }\n@media (max-width:1180px){ .dash-grid{ grid-template-columns:repeat(2,1fr); } .dw{ grid-column:span 1 !important; } }\n@media (max-width:820px){ .dash-grid{ grid-template-columns:1fr; } }\n";
(function injectCss() {
  if (document.getElementById('dash-css')) return;
  var s = document.createElement('style');
  s.id = 'dash-css';
  s.textContent = css + "\n.psm-root{ position:fixed; inset:0; z-index:120; display:grid; place-items:center; padding:20px; }\n.psm-scrim{ position:absolute; inset:0; background:rgba(31,30,28,.4); backdrop-filter:blur(2px); }\n.psm{ position:relative; width:min(520px,100%); background:var(--card); color:var(--ink); border-radius:20px; padding:26px 28px 22px; box-shadow:0 30px 80px -20px rgba(31,30,28,.45); display:flex; flex-direction:column; gap:14px; }\n.psm h2{ margin:0; font-size:20px; letter-spacing:-.01em; }\n.psm p{ margin:0; font-size:13px; color:var(--ink-2); text-wrap:pretty; }\n.psm-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }\n.psm-fld{ display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:var(--ink-2); }\n.psm-fld input{ height:42px; padding:0 13px; border:1px solid var(--line); border-radius:11px; background:#fff; font:500 14px \"Noto Sans KR\",sans-serif; color:var(--ink); outline:none; }\n.psm-fld input:focus{ border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent); }\n.psm-fld input.is-mono{ font-family:\"JetBrains Mono\",monospace; }\n.psm-err{ font-size:12px; color:#B5462F; }\n.psm-foot{ display:flex; justify-content:flex-end; gap:8px; margin-top:4px; }\n.psm-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid var(--line); background:#fff; color:var(--ink); font:600 13.5px \"Noto Sans KR\",sans-serif; cursor:pointer; display:inline-flex; align-items:center; gap:8px; }\n.psm-btn.is-pri{ background:var(--ink); border-color:var(--ink); color:var(--card); }\n.psm-btn kbd{ font:600 10px \"JetBrains Mono\",monospace; opacity:.7; }\n@media (max-width:560px){ .psm-grid{ grid-template-columns:1fr; } }";
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App, null));