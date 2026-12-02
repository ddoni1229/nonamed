"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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
function DbFilter(_ref3) {
  var label = _ref3.label,
    value = _ref3.value,
    options = _ref3.options,
    _onChange = _ref3.onChange;
  return React.createElement("label", {
    className: "db-chip" + (value ? " is-on" : "")
  }, React.createElement("select", {
    value: value,
    onChange: function onChange(e) {
      return _onChange(e.target.value);
    },
    "aria-label": label
  }, React.createElement("option", {
    value: ""
  }, label), options.map(function (o) {
    return React.createElement("option", {
      key: o,
      value: o
    }, o);
  })), ic(IC.chev, 10, 1.6));
}
function DbChart(_ref4) {
  var buckets = _ref4.buckets,
    title = _ref4.title,
    sub = _ref4.sub;
  var n = buckets.length;
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    hov = _useState6[0],
    setHov = _useState6[1];
  var h = hov == null || hov >= n ? n - 1 : hov;
  var MAX = niceMax(Math.max.apply(Math, [0].concat(_toConsumableArray(buckets.map(function (b) {
    return Math.max(b.sale, b.buy);
  })))));
  var HH = 240,
    W = 400;
  var x = function x(i) {
    return n > 1 ? i / (n - 1) * W : W / 2;
  };
  var y = function y(v) {
    return HH - v / MAX * HH;
  };
  var path = function path(k) {
    return buckets.map(function (b, i) {
      return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(b[k]).toFixed(1);
    }).join(" ");
  };
  var saleLine = path("sale"),
    buyLine = path("buy");
  var saleArea = n > 1 ? saleLine + " L" + W + " " + HH + " L0 " + HH + " Z" : "";
  var ticks = [0, MAX / 2, MAX];
  var pct = (n > 1 ? h / (n - 1) * 100 : 50).toFixed(2) + "%";
  var f = buckets[h] || {
    label: "-",
    sale: 0,
    buy: 0
  };
  var step = n > 16 ? Math.ceil(n / 8) : 1;
  return React.createElement("section", {
    className: "db-tray db-chart",
    "aria-label": title
  }, React.createElement("div", {
    className: "db-th"
  }, React.createElement("h2", null, title, " ", React.createElement("span", null, sub)), React.createElement("div", {
    className: "db-legend"
  }, React.createElement("span", null, React.createElement("i", {
    className: "is-sale"
  }), "\uB9E4\uCD9C"), React.createElement("span", null, React.createElement("i", {
    className: "is-buy"
  }), "\uB9E4\uC785"))), React.createElement("div", {
    className: "db-card db-chart-in"
  }, React.createElement("div", {
    className: "db-focus"
  }, React.createElement("div", null, React.createElement("span", null, f.label, " \uB9E4\uCD9C"), React.createElement("b", {
    className: "num"
  }, won(f.sale), React.createElement("em", null, "\uC6D0"))), React.createElement("div", null, React.createElement("span", null, f.label, " \uB9E4\uC785"), React.createElement("b", {
    className: "num"
  }, won(f.buy), React.createElement("em", null, "\uC6D0"))), React.createElement("div", null, React.createElement("span", null, "\uCC28\uC774"), React.createElement("b", {
    className: "num"
  }, won(f.sale - f.buy), React.createElement("em", null, "\uC6D0")))), React.createElement("div", {
    className: "db-plot"
  }, React.createElement("div", {
    className: "db-yax num",
    "aria-hidden": "true"
  }, ticks.map(function (t, i) {
    return React.createElement("span", {
      key: i,
      style: {
        top: y(t) - 7 + "px"
      }
    }, t ? H["short"](t) : "0");
  })), React.createElement("div", {
    className: "db-area"
  }, React.createElement("div", {
    className: "db-canvas"
  }, ticks.map(function (t, i) {
    return React.createElement("div", {
      key: i,
      className: "db-grid" + (t ? "" : " is-base"),
      style: {
        top: y(t) + "px"
      }
    });
  }), React.createElement("svg", {
    viewBox: "0 0 " + W + " " + HH,
    preserveAspectRatio: "none",
    role: "img",
    "aria-label": title + " — 매출과 매입 추이"
  }, saleArea ? React.createElement("path", {
    d: saleArea,
    fill: "#111",
    fillOpacity: "0.05"
  }) : null, React.createElement("path", {
    d: buyLine,
    fill: "none",
    stroke: "#8A8A8A",
    strokeWidth: "2",
    strokeDasharray: "4 4",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: saleLine,
    fill: "none",
    stroke: "#111",
    strokeWidth: "2",
    strokeLinejoin: "round",
    vectorEffect: "non-scaling-stroke"
  })), React.createElement("div", {
    className: "db-cross",
    style: {
      left: pct
    }
  }), React.createElement("div", {
    className: "db-dot is-buy",
    style: {
      left: pct,
      top: y(f.buy) - 5 + "px"
    }
  }), React.createElement("div", {
    className: "db-dot is-sale",
    style: {
      left: pct,
      top: y(f.sale) - 5 + "px"
    }
  }), React.createElement("div", {
    className: "db-hit",
    onMouseLeave: function onMouseLeave() {
      return setHov(null);
    }
  }, buckets.map(function (b, i) {
    return React.createElement("div", {
      key: i,
      onMouseEnter: function onMouseEnter() {
        return setHov(i);
      }
    });
  }))), React.createElement("div", {
    className: "db-xax"
  }, buckets.map(function (b, i) {
    return React.createElement("span", {
      key: i,
      className: i === h ? "is-on" : ""
    }, i % step === 0 || i === n - 1 ? b["short"] : "");
  }))))));
}
function DbCalendar(_ref5) {
  var anchor = _ref5.anchor,
    docs = _ref5.docs;
  var _useState7 = useState(function () {
      return [anchor.getFullYear(), anchor.getMonth()];
    }),
    _useState8 = _slicedToArray(_useState7, 2),
    ym = _useState8[0],
    setYm = _useState8[1];
  var _useState9 = useState(function () {
      return dKey(anchor);
    }),
    _useState0 = _slicedToArray(_useState9, 2),
    sel = _useState0[0],
    setSel = _useState0[1];
  useEffect(function () {
    setYm([anchor.getFullYear(), anchor.getMonth()]);
    setSel(dKey(anchor));
  }, [dKey(anchor)]);
  var _ym = _slicedToArray(ym, 2),
    y = _ym[0],
    m = _ym[1];
  var first = new Date(y, m, 1),
    days = new Date(y, m + 1, 0).getDate(),
    lead = first.getDay();
  var byDay = useMemo(function () {
    var o = {};
    docs.forEach(function (d) {
      var k = String(d.date).slice(0, 10);
      (o[k] = o[k] || []).push(d);
    });
    return o;
  }, [docs]);
  var today = dKey(new Date());
  var cells = [];
  for (var i = 0; i < lead; i++) cells.push(null);
  for (var d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  var move = function move(n) {
    return setYm(function (_ref6) {
      var _ref7 = _slicedToArray(_ref6, 2),
        yy = _ref7[0],
        mm = _ref7[1];
      var t = new Date(yy, mm + n, 1);
      return [t.getFullYear(), t.getMonth()];
    });
  };
  var list = (byDay[sel] || []).slice().sort(function (a, b) {
    return a.id < b.id ? 1 : -1;
  });
  var sd = dParse(sel);
  return React.createElement("section", {
    className: "db-tray db-cal",
    "aria-label": "\uAC70\uB798 \uB2EC\uB825"
  }, React.createElement("div", {
    className: "db-th is-tight"
  }, React.createElement("h2", null, y, "\uB144 ", m + 1, "\uC6D4 ", React.createElement("span", null, "\uAC70\uB798 \uB2EC\uB825")), React.createElement("div", {
    className: "db-cal-nav"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return move(-1);
    },
    "aria-label": "\uC774\uC804 \uB2EC"
  }, ic(IC.left, 12, 1.5)), React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return move(1);
    },
    "aria-label": "\uB2E4\uC74C \uB2EC"
  }, ic(IC.right, 12, 1.5)))), React.createElement("div", {
    className: "db-card db-cal-in"
  }, React.createElement("div", {
    className: "db-cal-w",
    "aria-hidden": "true"
  }, WEEK.map(function (w, i) {
    return React.createElement("span", {
      key: w,
      className: i === 0 ? "is-sun" : ""
    }, w);
  })), React.createElement("div", {
    className: "db-cal-g"
  }, cells.map(function (d, i) {
    if (!d) return React.createElement("span", {
      key: i,
      className: "db-cal-x"
    });
    var k = y + "-" + dPad(m + 1) + "-" + dPad(d),
      has = !!byDay[k];
    return React.createElement("button", {
      key: i,
      type: "button",
      className: "db-cal-d" + (k === sel ? " is-sel" : ""),
      onClick: function onClick() {
        return setSel(k);
      },
      "aria-pressed": k === sel,
      "aria-label": m + 1 + "월 " + d + "일" + (has ? ", 거래 " + byDay[k].length + "건" : "")
    }, React.createElement("span", {
      className: "db-cal-n" + (k === today ? " is-today" : i % 7 === 0 ? " is-sun" : "")
    }, d), React.createElement("span", {
      className: "db-cal-dot" + (has ? " is-on" : "")
    }));
  }))), React.createElement("div", {
    className: "db-cal-h"
  }, React.createElement("b", null, sd.getMonth() + 1, "\uC6D4 ", sd.getDate(), "\uC77C (", WEEK[sd.getDay()], ")", sel === today ? " · 오늘" : ""), React.createElement("span", null, list.length ? "거래 " + list.length + "건" : "")), list.length ? list.slice(0, 2).map(function (d) {
    return React.createElement("a", {
      key: d.id,
      className: "db-card db-ev",
      href: docHref(d)
    }, React.createElement("span", {
      className: "db-tag is-" + d.kind
    }, d.kind), React.createElement("span", {
      className: "db-ev-t"
    }, d.partner), React.createElement("span", {
      className: "num db-ev-a"
    }, won(d.total != null ? d.total : d.amount)));
  }) : React.createElement("div", {
    className: "db-card db-empty"
  }, "\uAC70\uB798\uAC00 \uC5C6\uC5B4\uC694"), list.length > 2 ? React.createElement("div", {
    className: "db-more"
  }, "\uC678 ", list.length - 2, "\uAC74") : null);
}
function App() {
  var _useState1 = useState(function () {
      try {
        var s = JSON.parse(localStorage.getItem("nonamed.session.v1"));
        return !!(s && s.needsProfile);
      } catch (e) {
        return false;
      }
    }),
    _useState10 = _slicedToArray(_useState1, 2),
    profileOpen = _useState10[0],
    setProfileOpen = _useState10[1];
  var _useState11 = useState(""),
    _useState12 = _slicedToArray(_useState11, 2),
    q = _useState12[0],
    setQ = _useState12[1];
  var _useState13 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.dash.period.v1"));
        return DB_PERIODS.includes(v) ? v : "이번달";
      } catch (e) {
        return "이번달";
      }
    }),
    _useState14 = _slicedToArray(_useState13, 2),
    period = _useState14[0],
    setPeriod = _useState14[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.dash.period.v1", JSON.stringify(period));
    } catch (e) {}
  }, [period]);
  var _useState15 = useState({
      partner: "",
      mgr: "",
      tax: ""
    }),
    _useState16 = _slicedToArray(_useState15, 2),
    fl = _useState16[0],
    setFl = _useState16[1];
  var setF = function setF(k) {
    return function (v) {
      return setFl(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, v));
      });
    };
  };
  var activeCount = Object.values(fl).filter(Boolean).length;
  var base = useMemo(function () {
    return H.filterAll(q);
  }, [q]);
  var all = useMemo(function () {
    var keepLines = function keepLines(d) {
      if (!fl.tax) return d;
      var lines = d.lines.filter(function (l) {
        return l.tax === fl.tax;
      });
      if (!lines.length) return null;
      var supply = lines.reduce(function (a, l) {
          return a + l.qty * l.price;
        }, 0),
        vat = lines.reduce(function (a, l) {
          return a + (l.tax === "과세" ? Math.round(l.qty * l.price * 0.1) : 0);
        }, 0);
      return _objectSpread(_objectSpread({}, d), {}, {
        lines: lines,
        supply: supply,
        vat: vat,
        total: supply + vat
      });
    };
    var pass = function pass(d) {
      return (!fl.partner || d.partner === fl.partner) && (!fl.mgr || d.mgr === fl.mgr);
    };
    var sales = base.sales.filter(pass).map(keepLines).filter(Boolean).map(function (d) {
      return _objectSpread(_objectSpread({}, d), {}, {
        kind: "매출"
      });
    });
    var purch = base.purch.filter(pass).map(keepLines).filter(Boolean).map(function (d) {
      return _objectSpread(_objectSpread({}, d), {}, {
        kind: "매입"
      });
    });
    var cash = fl.mgr || fl.tax ? [] : base.cash.filter(function (c) {
      return !fl.partner || c.partner === fl.partner;
    }).map(function (c) {
      return _objectSpread(_objectSpread({}, c), {}, {
        kind: c.kind
      });
    });
    return {
      sales: sales,
      purch: purch,
      cash: cash
    };
  }, [base, fl]);
  var anchor = useMemo(function () {
    var ds = H.SALES.concat(H.PURCH).map(function (d) {
      return d.date;
    }).sort();
    return ds.length ? dParse(ds[ds.length - 1]) : new Date();
  }, []);
  var _periodRange = periodRange(period, anchor),
    _periodRange2 = _slicedToArray(_periodRange, 4),
    s0 = _periodRange2[0],
    e0 = _periodRange2[1],
    ps = _periodRange2[2],
    pe = _periodRange2[3];
  var sum = function sum(arr, s, e) {
    return arr.filter(function (d) {
      return inRange(d.date, s, e);
    }).reduce(function (a, d) {
      return a + d.total;
    }, 0);
  };
  var saleCur = sum(all.sales, s0, e0),
    salePrev = sum(all.sales, ps, pe);
  var buyCur = sum(all.purch, s0, e0),
    buyPrev = sum(all.purch, ps, pe);
  var bal = useMemo(function () {
    var ar = {},
      ap = {},
      lastIn = {};
    all.sales.forEach(function (d) {
      ar[d.partner] = (ar[d.partner] || 0) + d.total;
    });
    all.purch.forEach(function (d) {
      ap[d.partner] = (ap[d.partner] || 0) + d.total;
    });
    (fl.mgr || fl.tax ? [] : base.cash.filter(function (c) {
      return !fl.partner || c.partner === fl.partner;
    })).forEach(function (c) {
      if (c.kind === "입금") {
        ar[c.partner] = (ar[c.partner] || 0) - c.amount;
        if (!lastIn[c.partner] || lastIn[c.partner] < c.date) lastIn[c.partner] = c.date;
      } else ap[c.partner] = (ap[c.partner] || 0) - c.amount;
    });
    var pos = function pos(o) {
      return Object.entries(o).filter(function (_ref8) {
        var _ref9 = _slicedToArray(_ref8, 2),
          v = _ref9[1];
        return v > 0;
      }).sort(function (a, b) {
        return b[1] - a[1];
      });
    };
    return {
      ar: pos(ar),
      ap: pos(ap),
      lastIn: lastIn
    };
  }, [all, base, fl]);
  var arSum = bal.ar.reduce(function (a, _ref0) {
      var _ref1 = _slicedToArray(_ref0, 2),
        v = _ref1[1];
      return a + v;
    }, 0),
    apSum = bal.ap.reduce(function (a, _ref10) {
      var _ref11 = _slicedToArray(_ref10, 2),
        v = _ref11[1];
      return a + v;
    }, 0);
  var kpis = [{
    label: "매출",
    value: won(saleCur),
    sub: chg(saleCur, salePrev)
  }, {
    label: "매입",
    value: won(buyCur),
    sub: chg(buyCur, buyPrev)
  }, {
    label: "미수금",
    value: won(arSum),
    sub: bal.ar.length ? "거래처 " + bal.ar.length + "곳" : "받을 돈 없음"
  }, {
    label: "미지급금",
    value: won(apSum),
    sub: bal.ap.length ? "거래처 " + bal.ap.length + "곳" : "줄 돈 없음"
  }];
  var chart = useMemo(function () {
    var mk = function mk(label, _short, s, e) {
      return {
        label: label,
        "short": _short,
        sale: sum(all.sales, s, e),
        buy: sum(all.purch, s, e)
      };
    };
    if (period === "올해") {
      var y = anchor.getFullYear();
      return {
        title: "월별 매출 · 매입",
        sub: y + "년 · 단위 원",
        buckets: Array.from({
          length: 12
        }, function (_, i) {
          return mk(i + 1 + "월", i + 1 + "월", new Date(y, i, 1), new Date(y, i + 1, 0));
        })
      };
    }
    if (period === "이번달") {
      var _y = anchor.getFullYear(),
        m = anchor.getMonth(),
        n = new Date(_y, m + 1, 0).getDate();
      return {
        title: "일별 매출 · 매입",
        sub: m + 1 + "월 · 단위 원",
        buckets: Array.from({
          length: n
        }, function (_, i) {
          var d = new Date(_y, m, i + 1);
          return mk(m + 1 + "/" + (i + 1), String(i + 1), d, d);
        })
      };
    }
    var end = period === "이번주" ? e0 : anchor;
    return {
      title: "일별 매출 · 매입",
      sub: "최근 7일 · 단위 원",
      buckets: Array.from({
        length: 7
      }, function (_, i) {
        var d = dAdd(end, i - 6);
        return mk(d.getMonth() + 1 + "/" + d.getDate(), d.getMonth() + 1 + "/" + d.getDate() + " " + WEEK[d.getDay()], d, d);
      })
    };
  }, [all, period, anchor]);
  var calDocs = useMemo(function () {
    return all.sales.concat(all.purch, all.cash.map(function (c) {
      return _objectSpread(_objectSpread({}, c), {}, {
        total: c.amount
      });
    }));
  }, [all]);
  var recent = useMemo(function () {
    return all.sales.concat(all.purch).sort(function (a, b) {
      return a.date === b.date ? a.id < b.id ? 1 : -1 : a.date < b.date ? 1 : -1;
    }).slice(0, 8);
  }, [all]);
  var lowStock = useMemo(function () {
    return base.items.filter(function (i) {
      return i.stock < i.safety;
    }).sort(function (a, b) {
      return a.stock / a.safety - b.stock / b.safety;
    }).slice(0, 4);
  }, [base]);
  var partners = useMemo(function () {
    return _toConsumableArray(new Set(H.SALES.concat(H.PURCH).map(function (d) {
      return d.partner;
    }))).sort();
  }, []);
  var mgrs = useMemo(function () {
    return _toConsumableArray(new Set(H.SALES.concat(H.PURCH).map(function (d) {
      return d.mgr;
    }).filter(Boolean))).sort();
  }, []);
  var fmtMD = function fmtMD(s) {
    var d = dParse(s);
    return dPad(d.getMonth() + 1) + "." + dPad(d.getDate());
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
  }), React.createElement("div", {
    className: "db-tray db-filters",
    role: "group",
    "aria-label": "\uD544\uD130"
  }, React.createElement(DbFilter, {
    label: "\uAC70\uB798\uCC98",
    value: fl.partner,
    options: partners,
    onChange: setF("partner")
  }), React.createElement(DbFilter, {
    label: "\uB2F4\uB2F9\uC790",
    value: fl.mgr,
    options: mgrs,
    onChange: setF("mgr")
  }), React.createElement(DbFilter, {
    label: "\uACFC\uC138\uAD6C\uBD84",
    value: fl.tax,
    options: ["과세", "면세"],
    onChange: setF("tax")
  }), base.q ? React.createElement("span", {
    className: "db-chip is-on is-static"
  }, base.kind, " \xB7 ", base.q, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setQ("");
    },
    "aria-label": "\uAC80\uC0C9 \uD574\uC81C"
  }, "\u2715")) : null, React.createElement("div", {
    className: "db-grow"
  }), React.createElement("span", {
    className: "db-count",
    "aria-label": "적용된 필터 " + (activeCount + (base.q ? 1 : 0)) + "개"
  }, React.createElement("b", {
    className: "num"
  }, activeCount + (base.q ? 1 : 0))), React.createElement("button", {
    type: "button",
    className: "db-chip db-reset",
    onClick: function onClick() {
      setFl({
        partner: "",
        mgr: "",
        tax: ""
      });
      setQ("");
    }
  }, "\uD544\uD130 \uCD08\uAE30\uD654 ", ic(IC.reset, 15, 1.3))), React.createElement("main", {
    className: "db-content"
  }, React.createElement("div", {
    className: "db-head"
  }, React.createElement("div", {
    className: "db-title"
  }, React.createElement("h1", null, "\uB300\uC2DC\uBCF4\uB4DC"), React.createElement("span", null, "\uAE30\uC900\uC77C ", anchor.getFullYear(), ".", dPad(anchor.getMonth() + 1), ".", dPad(anchor.getDate()), " (", WEEK[anchor.getDay()], ")")), React.createElement("div", {
    className: "db-seg",
    role: "group",
    "aria-label": "\uAE30\uAC04"
  }, DB_PERIODS.map(function (p) {
    return React.createElement("button", {
      key: p,
      type: "button",
      className: p === period ? "is-on" : "",
      "aria-pressed": p === period,
      onClick: function onClick() {
        return setPeriod(p);
      }
    }, p);
  }))), React.createElement("section", {
    className: "db-tray db-kpis",
    "aria-label": "\uC694\uC57D"
  }, kpis.map(function (k) {
    return React.createElement("div", {
      key: k.label,
      className: "db-card db-kpi"
    }, React.createElement("span", null, k.label), React.createElement("b", {
      className: "num"
    }, k.value), React.createElement("em", null, k.sub));
  })), React.createElement("div", {
    className: "db-row2"
  }, React.createElement(DbChart, {
    buckets: chart.buckets,
    title: chart.title,
    sub: chart.sub
  }), React.createElement(DbCalendar, {
    anchor: anchor,
    docs: calDocs
  })), React.createElement("div", {
    className: "db-row2"
  }, React.createElement("section", {
    className: "db-tray",
    "aria-label": "\uCD5C\uADFC \uAC70\uB798"
  }, React.createElement("div", {
    className: "db-th"
  }, React.createElement("h2", null, "\uCD5C\uADFC \uAC70\uB798"), React.createElement("a", {
    href: "\uB9E4\uCD9C\uAD00\uB9AC.html"
  }, "\uC804\uCCB4 \uBCF4\uAE30 \u203A")), React.createElement("div", {
    className: "db-card db-tbl-wrap"
  }, recent.length ? React.createElement("table", {
    className: "db-tbl"
  }, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", null, "\uC804\uD45C\uBC88\uD638"), React.createElement("th", null, "\uC77C\uC790"), React.createElement("th", null, "\uAD6C\uBD84"), React.createElement("th", null, "\uAC70\uB798\uCC98"), React.createElement("th", null, "\uD488\uBAA9"), React.createElement("th", {
    className: "is-r"
  }, "\uD569\uACC4\uAE08\uC561"))), React.createElement("tbody", null, recent.map(function (d) {
    return React.createElement("tr", {
      key: d.id
    }, React.createElement("td", {
      className: "num"
    }, React.createElement("a", {
      href: docHref(d)
    }, d.id)), React.createElement("td", {
      className: "num"
    }, fmtMD(d.date)), React.createElement("td", null, React.createElement("span", {
      className: "db-tag is-" + d.kind
    }, d.kind)), React.createElement("td", {
      className: "is-b"
    }, d.partner), React.createElement("td", {
      className: "is-m"
    }, docSummary(d)), React.createElement("td", {
      className: "num is-r is-b"
    }, won(d.total)));
  }))) : React.createElement("div", {
    className: "db-empty"
  }, "\uD574\uB2F9 \uC870\uAC74\uC758 \uAC70\uB798\uAC00 \uC5C6\uC5B4\uC694"))), React.createElement("div", {
    className: "db-col"
  }, React.createElement("section", {
    className: "db-tray",
    "aria-label": "\uBBF8\uC218\uAE08 \uC0C1\uC704"
  }, React.createElement("div", {
    className: "db-th"
  }, React.createElement("h2", null, "\uBBF8\uC218\uAE08 \uC0C1\uC704"), React.createElement("a", {
    href: "\uB9E4\uCD9C\uAD00\uB9AC.html?tab=\uBBF8\uC218\uAE08"
  }, "\uBBF8\uC218\uAE08 \u203A")), bal.ar.length ? bal.ar.slice(0, 3).map(function (_ref12) {
    var _ref13 = _slicedToArray(_ref12, 2),
      name = _ref13[0],
      v = _ref13[1];
    return React.createElement("div", {
      key: name,
      className: "db-card db-li"
    }, React.createElement("div", null, React.createElement("b", null, name), React.createElement("span", null, bal.lastIn[name] ? "최종 입금 " + fmtMD(bal.lastIn[name]) : "입금 기록 없음")), React.createElement("b", {
      className: "num"
    }, won(v)));
  }) : React.createElement("div", {
    className: "db-card db-empty"
  }, "\uBC1B\uC744 \uB3C8\uC774 \uC5C6\uC5B4\uC694")), React.createElement("section", {
    className: "db-tray",
    "aria-label": "\uC7AC\uACE0 \uBD80\uC871"
  }, React.createElement("div", {
    className: "db-th"
  }, React.createElement("h2", null, "\uC7AC\uACE0 \uBD80\uC871"), React.createElement("a", {
    href: "\uD488\uBAA9\uB9AC\uC2A4\uD2B8.html?tab=\uD604\uD669"
  }, "\uC7AC\uACE0 \uD604\uD669 \u203A")), lowStock.length ? lowStock.map(function (it) {
    return React.createElement("div", {
      key: it.code,
      className: "db-card db-li"
    }, React.createElement("div", null, React.createElement("b", null, it.name, it.spec ? " " + it.spec : ""), React.createElement("span", null, it.code, " \xB7 \uC548\uC804\uC7AC\uACE0 ", it.safety)), React.createElement("span", {
      className: "num db-badge"
    }, it.stock));
  }) : React.createElement("div", {
    className: "db-card db-empty"
  }, "\uBD80\uC871\uD55C \uD488\uBAA9\uC774 \uC5C6\uC5B4\uC694")))))), profileOpen ? React.createElement(ProfileSetupModal, {
    onClose: function onClose() {
      return setProfileOpen(false);
    }
  }) : null);
}
(function () {
  var s = document.createElement("style");
  s.textContent = "\n.db-root{ --bg:#F8F8F8; background:#F8F8F8; color:#111; font-family:Inter,\"Noto Sans KR\",system-ui,sans-serif; font-size:14px; letter-spacing:-.01em; display:grid; min-height:100vh; }\n.db-root .num{ font-feature-settings:\"tnum\" 1; }\n.db-main{ min-width:0; display:flex; flex-direction:column; }\n.db-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }\n.db-grow{ flex:1; }\n.db-root button, .db-root select, .db-root input{ font-family:inherit; }\n.db-root a{ color:#111; text-decoration:none; }\n.db-root :focus-visible{ outline:2px solid #111; outline-offset:2px; }\n\n.db-top{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; padding:16px 24px; }\n.db-search{ position:relative; flex:1 1 260px; max-width:560px; display:flex; align-items:center; gap:10px; background:#EEEEEE; border-radius:10px; padding:0 12px 0 16px; height:42px; color:#555; }\n.db-search input{ flex:1; min-width:0; border:0; background:transparent; font-size:14px; color:#111; outline:none; }\n.db-search input::placeholder{ color:#6B6B6B; }\n.db-search kbd{ font:500 11px Inter,sans-serif; color:#555; border:1px solid #CFCFCF; border-radius:5px; padding:2px 6px; }\n.db-clear{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; color:#555; cursor:pointer; }\n.db-clear:hover{ background:#E2E2E2; }\n.db-btn{ height:42px; padding:0 20px; border:1px solid #111; border-radius:8px; background:#fff; color:#111 !important; font-size:14px; font-weight:500; display:inline-flex; align-items:center; white-space:nowrap; }\n.db-btn.is-main{ background:#111; color:#fff !important; }\n.db-btn:hover{ background:#F2F2F2; }.db-btn.is-main:hover{ background:#2A2A2A; }\n.db-user{ appearance:none; height:42px; display:inline-flex; align-items:center; gap:8px; padding:0 10px 0 5px; border:0; border-radius:10px; background:transparent; color:#111; cursor:pointer; font-size:13px; }\n.db-user:hover{ background:#EEEEEE; }\n.db-user .user-av{ width:32px; height:32px; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; font-size:13px; font-weight:600; }\n.db-user .user-name{ display:flex; flex-direction:column; align-items:flex-start; line-height:1.25; font-weight:600; }\n.db-user .ac-co{ font-size:11px; font-weight:400; color:#6B6B6B; }\n.db-user .ac-co.is-role{ display:none; }\n@media (max-width:900px){ .db-user .user-name{ display:none; } }\n\n.db-tray{ background:#EEEEEE; border-radius:12px; padding:6px; display:flex; flex-direction:column; gap:6px; min-width:0; }\n.db-card{ background:#fff; border-radius:8px; }\n.db-filters{ margin:0 24px; flex-direction:row; flex-wrap:wrap; align-items:center; }\n.db-chip{ position:relative; height:44px; display:inline-flex; align-items:center; gap:8px; padding:0 18px 0 22px; border:0; border-radius:8px; background:#fff; color:#111; font-size:14px; cursor:pointer; white-space:nowrap; }\n.db-chip select{ appearance:none; -webkit-appearance:none; border:0; background:transparent; font-size:14px; color:#111; cursor:pointer; padding:0 2px 0 0; max-width:180px; outline:none; }\n.db-chip select:focus-visible{ outline:none; }\n.db-chip:focus-within{ box-shadow:inset 0 0 0 2px #111; }\n.db-chip.is-on{ box-shadow:inset 0 0 0 1.5px #111; font-weight:600; }\n.db-chip.is-on select{ font-weight:600; }\n.db-chip.is-static{ cursor:default; padding-right:8px; }\n.db-chip.is-static button{ width:28px; height:28px; border:0; border-radius:6px; background:transparent; cursor:pointer; color:#555; }\n.db-reset{ padding:0 18px 0 22px; }\n.db-reset:hover{ background:#FAFAFA; }\n.db-count{ height:44px; min-width:48px; background:#fff; border-radius:8px; display:grid; place-items:center; }\n.db-count b{ background:#F4A27A; color:#111; font-size:12px; font-weight:600; border-radius:5px; padding:2px 7px; }\n\n.db-content{ padding:28px 24px 56px; display:flex; flex-direction:column; gap:16px; }\n.db-head{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding:0 8px 4px; }\n.db-title{ display:flex; align-items:baseline; gap:12px; flex-wrap:wrap; }\n.db-title h1{ margin:0; font-size:20px; font-weight:600; letter-spacing:-.02em; }\n.db-title span{ font-size:13px; color:#6B6B6B; }\n.db-seg{ display:flex; background:#EEEEEE; border-radius:10px; padding:4px; gap:4px; }\n.db-seg button{ height:34px; padding:0 16px; border:0; border-radius:7px; background:transparent; font-size:13px; color:#111; cursor:pointer; }\n.db-seg button.is-on{ background:#fff; font-weight:600; }\n\n.db-kpis{ display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); }\n.db-kpi{ padding:18px 20px; display:flex; flex-direction:column; gap:8px; }\n.db-kpi span{ font-size:13px; color:#6B6B6B; }\n.db-kpi b{ font-size:24px; font-weight:600; letter-spacing:-.03em; }\n.db-kpi em{ font-style:normal; font-size:12px; color:#6B6B6B; }\n\n.db-row2{ display:grid; grid-template-columns:minmax(0,2fr) minmax(0,1fr); gap:16px; align-items:start; }\n@media (max-width:1100px){ .db-row2{ grid-template-columns:minmax(0,1fr); } }\n.db-col{ display:flex; flex-direction:column; gap:16px; min-width:0; }\n.db-th{ display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; padding:8px 12px 4px; }\n.db-th.is-tight{ padding:4px 4px 0 12px; }\n.db-th h2{ margin:0; font-size:14px; font-weight:600; }\n.db-th h2 span{ font-weight:400; color:#6B6B6B; font-size:12px; margin-left:6px; }\n.db-th a{ font-size:13px; color:#444 !important; }\n.db-th a:hover{ color:#111 !important; text-decoration:underline; }\n.db-legend{ display:flex; gap:16px; font-size:12px; color:#6B6B6B; }\n.db-legend span{ display:flex; align-items:center; gap:6px; }\n.db-legend i{ display:inline-block; width:14px; }\n.db-legend i.is-sale{ height:2px; background:#111; }\n.db-legend i.is-buy{ border-top:2px dashed #8A8A8A; }\n\n.db-chart{ align-self:stretch; }\n.db-chart-in{ padding:20px 24px 16px; flex:1; display:flex; flex-direction:column; gap:18px; }\n.db-focus{ display:flex; gap:32px; flex-wrap:wrap; }\n.db-focus div{ display:flex; flex-direction:column; gap:4px; }\n.db-focus span{ font-size:12px; color:#6B6B6B; }\n.db-focus b{ font-size:18px; font-weight:600; }\n.db-focus em{ font-style:normal; font-size:12px; color:#6B6B6B; font-weight:400; margin-left:2px; }\n.db-plot{ display:flex; gap:12px; }\n.db-yax{ position:relative; width:44px; height:240px; font-size:11px; color:#6B6B6B; flex:none; }\n.db-yax span{ position:absolute; right:0; line-height:14px; }\n.db-area{ flex:1; min-width:0; display:flex; flex-direction:column; gap:10px; }\n.db-canvas{ position:relative; height:240px; }\n.db-canvas svg{ position:absolute; inset:0; width:100%; height:240px; overflow:visible; }\n.db-grid{ position:absolute; left:0; right:0; border-top:1px dashed #EDEDED; }\n.db-grid.is-base{ border-top:1px solid #DADADA; }\n.db-cross{ position:absolute; top:0; bottom:0; border-left:1px solid #DADADA; pointer-events:none; }\n.db-dot{ position:absolute; width:10px; height:10px; margin-left:-5px; border-radius:50%; box-shadow:0 0 0 2px #fff; pointer-events:none; }\n.db-dot.is-sale{ background:#111; }.db-dot.is-buy{ background:#8A8A8A; }\n.db-hit{ position:absolute; inset:0; display:flex; }\n.db-hit div{ flex:1; height:100%; }\n.db-xax{ display:flex; justify-content:space-between; }\n.db-xax span{ flex:1; text-align:center; font-size:11px; color:#6B6B6B; white-space:nowrap; }\n.db-xax span:first-child{ text-align:left; }.db-xax span:last-child{ text-align:right; }\n.db-xax span.is-on{ color:#111; font-weight:600; }\n\n.db-cal-nav{ display:flex; gap:4px; }\n.db-cal-nav button{ width:36px; height:36px; border:0; border-radius:8px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#111; }\n.db-cal-nav button:hover{ background:#E2E2E2; }\n.db-cal-in{ padding:12px 12px 8px; }\n.db-cal-w{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); text-align:center; font-size:11px; color:#6B6B6B; padding-bottom:6px; }\n.db-cal-w .is-sun{ color:#B4501F; }\n.db-cal-g{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:2px; }\n.db-cal-d{ height:44px; border:0; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; font-size:13px; background:transparent; cursor:pointer; color:#111; padding:0; }\n.db-cal-d:hover{ background:#F4F4F4; }\n.db-cal-d.is-sel{ background:#EEEEEE; font-weight:600; }\n.db-cal-n{ width:26px; height:26px; line-height:26px; border-radius:50%; }\n.db-cal-n.is-sun{ color:#B4501F; }\n.db-cal-n.is-today{ background:#111; color:#fff; font-weight:600; }\n.db-cal-dot{ width:4px; height:4px; border-radius:50%; }\n.db-cal-dot.is-on{ background:#F28A55; }\n.db-cal-h{ display:flex; justify-content:space-between; align-items:center; padding:6px 12px 0; }\n.db-cal-h b{ font-size:13px; }.db-cal-h span{ font-size:12px; color:#6B6B6B; }\n.db-ev{ padding:11px 14px; display:flex; align-items:center; gap:12px; }\n.db-ev:hover{ background:#FAFAFA; }\n.db-ev-t{ flex:1; min-width:0; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.db-ev-a{ font-weight:600; }\n.db-more{ font-size:12px; color:#6B6B6B; padding:0 12px 4px; }\n\n.db-tag{ display:inline-block; font-size:12px; padding:2px 8px; border-radius:5px; border:1px solid #D6D6D6; background:#fff; white-space:nowrap; }\n.db-tag.is-\uB9E4\uC785{ background:#EEEEEE; border-color:#EEEEEE; }\n.db-tag.is-\uC785\uAE08{ background:#E8F1EA; border-color:#E8F1EA; }\n.db-tag.is-\uCD9C\uAE08{ background:#F9E3D6; border-color:#F9E3D6; }\n\n.db-tbl-wrap{ padding:4px 8px; overflow-x:auto; }\n.db-tbl{ width:100%; border-collapse:collapse; min-width:600px; }\n.db-tbl th{ text-align:left; padding:12px 10px; font-size:12px; font-weight:500; color:#6B6B6B; border-bottom:1px solid #ECECEC; white-space:nowrap; }\n.db-tbl td{ padding:13px 10px; border-bottom:1px solid #F3F3F3; color:#444; white-space:nowrap; }\n.db-tbl tr:last-child td{ border-bottom:0; }\n.db-tbl td a{ color:#444 !important; }\n.db-tbl td a:hover{ color:#111 !important; text-decoration:underline; }\n.db-tbl .is-r{ text-align:right; }\n.db-tbl .is-b{ color:#111; font-weight:500; }\n.db-tbl .is-m{ max-width:220px; overflow:hidden; text-overflow:ellipsis; }\n\n.db-li{ padding:12px 16px; display:flex; justify-content:space-between; align-items:center; gap:12px; }\n.db-li > div{ display:flex; flex-direction:column; gap:2px; min-width:0; }\n.db-li > div b{ font-weight:500; }\n.db-li > div span{ font-size:12px; color:#6B6B6B; }\n.db-li > b{ font-weight:600; }\n.db-badge{ background:#F4A27A; color:#111; font-size:12px; font-weight:600; border-radius:5px; padding:2px 8px; }\n.db-empty{ padding:16px; font-size:13px; color:#6B6B6B; text-align:center; }\n\n@media (max-width:760px){\n  .db-kpis{ grid-template-columns:repeat(2,minmax(0,1fr)); }\n  .db-kpi{ padding:14px; }\n  .db-kpi b{ font-size:19px; }\n  .db-root{ padding-bottom:90px; }\n  .db-top{ padding:12px 16px; }\n  .db-filters{ margin:0 16px; }\n  .db-content{ padding:20px 16px 40px; }\n  .db-chip{ padding:0 14px; }\n  .db-focus{ gap:20px; }\n}\n\n/* \uBA54\uB274 \uC124\uC815 \uD31D\uC5C5 (\uC774 \uD654\uBA74\uC5D0\uB294 \uACF5\uD1B5 \uD31D\uC5C5 \uC2A4\uD0C0\uC77C\uC774 \uC5C6\uC5B4 \uB530\uB85C \uB460) */\n.modal-root{ position:fixed; inset:0; z-index:50; display:grid; place-items:center; padding:clamp(16px,4vw,40px); }\n.modal-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.42); }\n.modal{ position:relative; width:min(960px,100%); max-height:calc(100vh - 80px); background:#fff; border:1px solid rgba(0,0,0,.1); border-radius:16px; box-shadow:0 40px 80px -20px rgba(0,0,0,.28); display:flex; flex-direction:column; overflow:hidden; font-family:Inter,\"Noto Sans KR\",sans-serif; color:#111; }\n.modal-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:22px 24px 16px; border-bottom:1px solid #F0F0F0; }\n.modal-title{ font-weight:700; font-size:20px; letter-spacing:-.015em; margin:0; }\n.modal-close{ border:0; width:36px; height:36px; border-radius:10px; background:transparent; cursor:pointer; color:#444; }\n.modal-close:hover{ background:#EEEEEE; }\n.modal-foot{ padding:14px 24px; border-top:1px solid #F0F0F0; background:#FAFAFA; display:flex; align-items:center; gap:16px; flex-wrap:wrap; }\n.btn-primary,.btn-ghost{ appearance:none; cursor:pointer; height:40px; padding:0 16px; border-radius:10px; display:inline-flex; align-items:center; gap:8px; font:500 13.5px \"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.btn-primary{ border:0; background:#111; color:#fff; }\n.btn-ghost{ border:1px solid rgba(0,0,0,.14); background:#fff; color:#333; }\n.btn-ghost:hover{ background:#F4F4F4; }\n.btn-kbd{ font:600 10px \"JetBrains Mono\",monospace; opacity:.7; }\n\n.psm-root{ position:fixed; inset:0; z-index:120; display:grid; place-items:center; padding:20px; }\n.psm-scrim{ position:absolute; inset:0; background:rgba(31,30,28,.4); backdrop-filter:blur(2px); }\n.psm{ position:relative; width:min(520px,100%); background:var(--card); color:var(--ink); border-radius:20px; padding:26px 28px 22px; box-shadow:0 30px 80px -20px rgba(31,30,28,.45); display:flex; flex-direction:column; gap:14px; }\n.psm h2{ margin:0; font-size:20px; letter-spacing:-.01em; }\n.psm p{ margin:0; font-size:13px; color:var(--ink-2); text-wrap:pretty; }\n.psm-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }\n.psm-fld{ display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:var(--ink-2); }\n.psm-fld input{ height:42px; padding:0 13px; border:1px solid var(--line); border-radius:11px; background:#fff; font:500 14px \"Noto Sans KR\",sans-serif; color:var(--ink); outline:none; }\n.psm-fld input:focus{ border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent); }\n.psm-fld input.is-mono{ font-family:\"JetBrains Mono\",monospace; }\n.psm-err{ font-size:12px; color:#B5462F; }\n.psm-foot{ display:flex; justify-content:flex-end; gap:8px; margin-top:4px; }\n.psm-btn{ appearance:none; height:40px; padding:0 18px; border-radius:11px; border:1px solid var(--line); background:#fff; color:var(--ink); font:600 13.5px \"Noto Sans KR\",sans-serif; cursor:pointer; display:inline-flex; align-items:center; gap:8px; }\n.psm-btn.is-pri{ background:var(--ink); border-color:var(--ink); color:var(--card); }\n.psm-btn kbd{ font:600 10px \"JetBrains Mono\",monospace; opacity:.7; }\n@media (max-width:560px){ .psm-grid{ grid-template-columns:1fr; } }";
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(App, null));