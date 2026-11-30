"use strict";

function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var NAV = {
  home: "dashboard.html",
  partners: "거래처등록.html",
  items: "품목리스트.html",
  sales: "매출관리.html",
  purchase: "매입관리.html",
  collect: "입출금관리.html",
  tax: "세금관리.html"
};
function SketchLogo(_ref) {
  var _ref$size = _ref.size,
    size = _ref$size === void 0 ? 32 : _ref$size;
  return React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 40 40",
    "aria-hidden": "true",
    style: {
      display: "block",
      overflow: "visible"
    }
  }, React.createElement("g", {
    fill: "none",
    stroke: "var(--ink)",
    strokeLinecap: "round"
  }, React.createElement("path", {
    d: "M5.3 19.4Q5.5 12.4 10.6 8.5T22.3 4.9Q29.4 5.9 33.1 11T35.6 23Q34.1 30 28.6 33.3T16.6 33.7Q9.7 31.1 7 25.4T5.3 19.4",
    strokeWidth: "1",
    opacity: ".95",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M4.7 19.7Q5.2 12 10.9 8T22.7 4.7Q29.6 5.9 33.4 11.1T35.5 23.2Q33.7 29.9 28.3 33.5T16.4 33.4Q9.5 30.6 7 24.9T4.7 19.7",
    strokeWidth: ".7",
    opacity: ".82",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M5.9 20.2Q5.7 13.1 10.4 9T22 5.4Q29.2 6.4 33 11.7T35.4 23.6Q34.3 30 28.9 33.1T16.9 33.7Q10.1 31.4 7.4 25.7T5.9 20.2",
    strokeWidth: ".85",
    opacity: ".88",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M4.5 19.1Q5.6 12.8 10.8 8.6T22.5 4.6Q29.7 5.6 33.4 10.8T35.7 22.9Q34.4 30 28.5 33.7T16.2 33.9Q9.2 31.2 6.6 25.3T4.5 19.1",
    strokeWidth: ".55",
    opacity: ".7",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M6.1 19.5Q5.4 12.4 10.6 8.3T22.4 4.7Q29.4 5.6 33.3 11T35.7 23.4Q34.5 30.2 29 33.6T17.1 33.5Q10 30.9 7.2 25.3T6.1 19.5",
    strokeWidth: "1.05",
    opacity: ".93",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M5.6 19.6Q5.3 12.7 10.5 8.6T22.4 5Q29.5 6.1 33.2 11.4T35.5 23.5Q34.1 30.1 28.5 33.5T16.5 33.7Q9.6 31 7 25.4T5.6 19.6",
    strokeWidth: ".5",
    opacity: ".68",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M5.1 19.7Q5.6 12.6 10.7 8.5T22.4 4.8Q29.4 5.8 33.2 11T35.6 23.3Q34.4 30 28.7 33.4T16.6 33.5Q9.7 31 7 25.5T5.1 19.7",
    strokeWidth: ".75",
    opacity: ".85",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M5.8 20Q5.6 13.1 10.8 9T22.6 5.2Q29.5 6.3 33.3 11.5T35.5 23.4Q34 30 28.7 33.4T16.7 33.6Q9.8 31 7.1 25.5T5.8 20",
    strokeWidth: ".4",
    opacity: ".55",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M4.9 19.3Q5.5 12.5 10.6 8.4T22.3 4.7Q29.5 5.7 33.4 11T35.7 23.2Q34.4 30 28.7 33.4T16.5 33.6Q9.5 31 6.8 25.5T4.9 19.3",
    strokeWidth: ".95",
    opacity: ".9",
    vectorEffect: "non-scaling-stroke"
  }), React.createElement("path", {
    d: "M5.5 19.8Q5.4 12.8 10.7 8.7T22.5 5Q29.5 5.9 33.3 11.2T35.6 23.4Q34.3 30 28.7 33.4T16.5 33.6Q9.6 31 7 25.5T5.5 19.8",
    strokeWidth: ".65",
    opacity: ".78",
    vectorEffect: "non-scaling-stroke"
  })));
}
var SHELL_I = {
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
  activity: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M4 12h3l2.5-6 4 12 2.5-6h4",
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
    d: "M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }))
};
var SIDE_MENUS = [{
  key: "home",
  label: "대시보드"
}, {
  key: "partners",
  label: "거래처"
}, {
  key: "items",
  label: "품목"
}, {
  key: "sales",
  label: "매출"
}, {
  key: "purchase",
  label: "매입"
}, {
  key: "collect",
  label: "입출금"
}, {
  key: "tax",
  label: "세금"
}];
var SUB_MENUS = {
  partners: ["거래처", "활동"],
  items: ["품목", "현황", "변동표", "수불부", "조정"],
  purchase: ["조회", "상세", "기간요약", "미수금"],
  sales: ["조회", "상세", "기간요약", "미수금"]
};
function navTab(key, tab) {
  window.__nmActiveTab = {
    key: key,
    tab: tab
  };
  window.dispatchEvent(new CustomEvent("nonamed:tab:state", {
    detail: {
      key: key,
      tab: tab
    }
  }));
}
function useNavTab(key, tab, setTab) {
  React.useEffect(function () {
    navTab(key, tab);
  }, [key, tab]);
  React.useEffect(function () {
    var fn = function fn(e) {
      if (e.detail && e.detail.key === key && e.detail.tab && e.detail.tab !== tab) setTab(e.detail.tab);
    };
    window.addEventListener("nonamed:tab", fn);
    return function () {
      return window.removeEventListener("nonamed:tab", fn);
    };
  }, [key, tab, setTab]);
}
var NAV_CFG_KEY = "nonamed.nav.cfg.v1";
function readNavCfg() {
  try {
    var v = JSON.parse(localStorage.getItem(NAV_CFG_KEY));
    return v && _typeof(v) === "object" ? {
      order: v.order || null,
      labels: v.labels || {},
      hidden: v.hidden || [],
      expand: v.expand || []
    } : {
      order: null,
      labels: {},
      hidden: [],
      expand: []
    };
  } catch (e) {
    return {
      order: null,
      labels: {},
      hidden: [],
      expand: []
    };
  }
}
function writeNavCfg(cfg) {
  try {
    localStorage.setItem(NAV_CFG_KEY, JSON.stringify(cfg));
  } catch (e) {}
  window.dispatchEvent(new CustomEvent("nonamed:nav"));
}
function applyNavCfg(cfg) {
  var by = new Map(SIDE_MENUS.map(function (m) {
    return [m.key, m];
  }));
  var ordered = (cfg.order || []).filter(function (k) {
    return by.has(k);
  }).map(function (k) {
    return by.get(k);
  }).concat(SIDE_MENUS.filter(function (m) {
    return !(cfg.order || []).includes(m.key);
  }));
  return ordered.map(function (m) {
    return _objectSpread(_objectSpread({}, m), {}, {
      label: cfg.labels[m.key] || m.label,
      hidden: cfg.hidden.includes(m.key),
      expand: (cfg.expand || []).includes(m.key) && !!SUB_MENUS[m.key]
    });
  });
}
function NavEditModal(_ref2) {
  var onClose = _ref2.onClose;
  var _React$useState = React.useState(readNavCfg),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    cfg = _React$useState2[0],
    setCfg = _React$useState2[1];
  var _React$useState3 = React.useState(null),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    drag = _React$useState4[0],
    setDrag = _React$useState4[1];
  var _React$useState5 = React.useState(null),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    over = _React$useState6[0],
    setOver = _React$useState6[1];
  var list = applyNavCfg(cfg);
  React.useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        onClose();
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
  var move = function move(from, to) {
    if (from === to || from == null) return;
    var ids = list.map(function (x) {
      return x.key;
    });
    var _ids$splice = ids.splice(from, 1),
      _ids$splice2 = _slicedToArray(_ids$splice, 1),
      m = _ids$splice2[0];
    ids.splice(to, 0, m);
    setCfg(function (c) {
      return _objectSpread(_objectSpread({}, c), {}, {
        order: ids
      });
    });
  };
  var toggle = function toggle(k) {
    return setCfg(function (c) {
      return _objectSpread(_objectSpread({}, c), {}, {
        hidden: c.hidden.includes(k) ? c.hidden.filter(function (x) {
          return x !== k;
        }) : [].concat(_toConsumableArray(c.hidden), [k])
      });
    });
  };
  var toggleExpand = function toggleExpand(k) {
    return setCfg(function (c) {
      var ex = c.expand || [];
      return _objectSpread(_objectSpread({}, c), {}, {
        expand: ex.includes(k) ? ex.filter(function (x) {
          return x !== k;
        }) : [].concat(_toConsumableArray(ex), [k])
      });
    });
  };
  var rename = function rename(k, v) {
    return setCfg(function (c) {
      return _objectSpread(_objectSpread({}, c), {}, {
        labels: _objectSpread(_objectSpread({}, c.labels), {}, _defineProperty({}, k, v))
      });
    });
  };
  var save = function save() {
    var labels = {};
    Object.entries(cfg.labels).forEach(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 2),
        k = _ref4[0],
        v = _ref4[1];
      var t = String(v || "").trim();
      var base = SIDE_MENUS.find(function (m) {
        return m.key === k;
      });
      if (t && base && t !== base.label) labels[k] = t;
    });
    writeNavCfg(_objectSpread(_objectSpread({}, cfg), {}, {
      labels: labels
    }));
    onClose();
    if (window.showToast) showToast("메뉴 설정을 저장했어요");
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 150
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal nav-edit"
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uBA54\uB274 \uC124\uC815"), React.createElement("div", {
    className: "modal-sub"
  }, "\uB4DC\uB798\uADF8 \uB610\uB294 \uD654\uC0B4\uD45C\uB85C \uC21C\uC11C\uB97C \uBC14\uAFB8\uACE0, \uC774\uB984\uC744 \uC9C1\uC811 \uACE0\uCE60 \uC218 \uC788\uC5B4\uC694. \uCCB4\uD06C\uB97C \uB044\uBA74 \uBA54\uB274\uC5D0\uC11C \uC228\uACA8\uC9D1\uB2C8\uB2E4. \u300C\uD558\uC704\u300D\uB97C \uCF1C\uBA74 \uADF8 \uBA54\uB274\uC758 \uD0ED\uC774 \uC0AC\uC774\uB4DC\uBC14\uC5D0 \uD3BC\uCCD0\uC9D1\uB2C8\uB2E4.")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose,
    "aria-label": "\uB2EB\uAE30"
  }, "\u2715")), React.createElement("div", {
    className: "nav-edit-body"
  }, list.map(function (m, i) {
    return React.createElement("div", {
      key: m.key,
      className: "nav-edit-row" + (m.hidden ? " is-off" : "") + (over === i ? " is-over" : ""),
      draggable: true,
      onDragStart: function onDragStart() {
        return setDrag(i);
      },
      onDragOver: function onDragOver(e) {
        e.preventDefault();
        setOver(i);
      },
      onDragLeave: function onDragLeave() {
        return setOver(null);
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        move(drag, i);
        setDrag(null);
        setOver(null);
      },
      onDragEnd: function onDragEnd() {
        setDrag(null);
        setOver(null);
      }
    }, React.createElement("span", {
      className: "nav-edit-grip",
      title: "\uB4DC\uB798\uADF8\uD574\uC11C \uC21C\uC11C \uBCC0\uACBD"
    }, "\u283F"), React.createElement("button", {
      type: "button",
      className: "nav-edit-chk" + (m.hidden ? "" : " is-on"),
      onClick: function onClick() {
        return toggle(m.key);
      },
      title: m.hidden ? "메뉴에 표시" : "메뉴에서 숨김"
    }, m.hidden ? "" : "✓"), React.createElement("span", {
      className: "nav-edit-ico"
    }, SHELL_I[m.key]), React.createElement("input", {
      className: "nav-edit-name",
      value: cfg.labels[m.key] != null ? cfg.labels[m.key] : m.label,
      placeholder: SIDE_MENUS.find(function (x) {
        return x.key === m.key;
      }).label,
      onChange: function onChange(e) {
        return rename(m.key, e.target.value);
      }
    }), React.createElement("span", {
      className: "nav-edit-orig"
    }, SIDE_MENUS.find(function (x) {
      return x.key === m.key;
    }).label), SUB_MENUS[m.key] ? React.createElement("button", {
      type: "button",
      className: "nav-edit-sub" + (m.expand ? " is-on" : ""),
      title: m.expand ? "하위 메뉴 접기" : "하위 메뉴 펼침 (" + SUB_MENUS[m.key].join("·") + ")",
      onClick: function onClick() {
        return toggleExpand(m.key);
      }
    }, "\uD558\uC704 ", m.expand ? "▾" : "▸") : React.createElement("span", null), React.createElement("div", {
      className: "nav-edit-arrows"
    }, React.createElement("button", {
      type: "button",
      disabled: i === 0,
      onClick: function onClick() {
        return move(i, i - 1);
      },
      title: "\uC704\uB85C"
    }, "\u2191"), React.createElement("button", {
      type: "button",
      disabled: i === list.length - 1,
      onClick: function onClick() {
        return move(i, i + 1);
      },
      title: "\uC544\uB798\uB85C"
    }, "\u2193")));
  })), React.createElement("footer", {
    className: "modal-foot nav-edit-foot"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      return setCfg({
        order: null,
        labels: {},
        hidden: [],
        expand: []
      });
    }
  }, "\uAE30\uBCF8\uAC12\uC73C\uB85C"), React.createElement("div", {
    className: "nav-edit-foot-r"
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
function Sidebar(_ref5) {
  var active = _ref5.active;
  var _React$useState7 = React.useState(readNavCfg),
    _React$useState8 = _slicedToArray(_React$useState7, 2),
    cfg = _React$useState8[0],
    setCfg = _React$useState8[1];
  var _React$useState9 = React.useState(false),
    _React$useState0 = _slicedToArray(_React$useState9, 2),
    editOpen = _React$useState0[0],
    setEditOpen = _React$useState0[1];
  var _React$useState1 = React.useState(function () {
      return window.__nmActiveTab && window.__nmActiveTab.key === active ? window.__nmActiveTab.tab : null;
    }),
    _React$useState10 = _slicedToArray(_React$useState1, 2),
    curTab = _React$useState10[0],
    setCurTab = _React$useState10[1];
  React.useEffect(function () {
    var fn = function fn() {
      return setCfg(readNavCfg());
    };
    window.addEventListener("nonamed:nav", fn);
    window.addEventListener("storage", fn);
    return function () {
      window.removeEventListener("nonamed:nav", fn);
      window.removeEventListener("storage", fn);
    };
  }, []);
  React.useEffect(function () {
    var fn = function fn(e) {
      if (e.detail && e.detail.key === active) setCurTab(e.detail.tab);
    };
    window.addEventListener("nonamed:tab:state", fn);
    return function () {
      return window.removeEventListener("nonamed:tab:state", fn);
    };
  }, [active]);
  var _React$useState11 = React.useState(0),
    _React$useState12 = _slicedToArray(_React$useState11, 2),
    permTick = _React$useState12[1];
  React.useEffect(function () {
    var fn = function fn() {
      return permTick(function (n) {
        return n + 1;
      });
    };
    window.addEventListener("nonamed:account", fn);
    return function () {
      return window.removeEventListener("nonamed:account", fn);
    };
  }, []);
  var menus = applyNavCfg(cfg).filter(function (m) {
    return (!m.hidden || m.key === active) && !(window.acLevel && m.key !== "home" && window.acLevel(m.key) === "숨김");
  });
  var go = function go(key, tab) {
    if (key === active && tab) {
      window.dispatchEvent(new CustomEvent("nonamed:tab", {
        detail: {
          key: key,
          tab: tab
        }
      }));
      return;
    }
    var url = NAV[key];
    if (url && !url.startsWith("#")) window.location.href = tab ? url + "?tab=" + encodeURIComponent(tab) : url;
  };
  return React.createElement("aside", {
    className: "sidebar"
  }, React.createElement("a", {
    className: "sb-logo",
    href: "dashboard.html",
    title: "nonamed",
    style: {
      textDecoration: "none",
      color: "var(--ink)",
      font: '700 20px/1 "Inter", sans-serif',
      letterSpacing: "-.02em"
    }
  }, "n."), React.createElement("nav", {
    className: "sb-nav"
  }, menus.map(function (m) {
    return React.createElement(React.Fragment, {
      key: m.key
    }, React.createElement("button", {
      className: "sb-item ".concat(active === m.key ? "is-active" : "", " ").concat(m.expand ? "has-sub" : ""),
      type: "button",
      onClick: function onClick() {
        return go(m.key);
      },
      title: m.label
    }, React.createElement("span", {
      className: "sb-icon"
    }, SHELL_I[m.key]), React.createElement("span", {
      className: "sb-label"
    }, m.label)), m.expand ? React.createElement("div", {
      className: "sb-sub"
    }, SUB_MENUS[m.key].map(function (t, i) {
      return React.createElement("button", {
        key: t,
        type: "button",
        className: "sb-sub-item ".concat(active === m.key && (curTab ? curTab === t : i === 0) ? "is-active" : ""),
        onClick: function onClick() {
          return go(m.key, t);
        },
        title: t
      }, t);
    })) : null);
  })), React.createElement("button", {
    className: "sb-cfg",
    type: "button",
    title: "\uBA54\uB274 \uC704\uCE58\xB7\uC774\uB984 \uC124\uC815",
    onClick: function onClick() {
      return setEditOpen(true);
    }
  }, SHELL_I.cog, React.createElement("span", {
    className: "sb-cfg-label"
  }, "\uBA54\uB274 \uC124\uC815")), React.createElement("button", {
    className: "sb-plus",
    type: "button",
    title: "\uC0C8\uB85C \uB9CC\uB4E4\uAE30"
  }, SHELL_I.plus), editOpen ? ReactDOM.createPortal(React.createElement(NavEditModal, {
    onClose: function onClose() {
      return setEditOpen(false);
    }
  }), document.body) : null);
}
function formatBiz(v) {
  var d = (v || "").replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 6) return d.slice(0, 3) + "-" + d.slice(3);
  return d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5);
}
function formatPhone(v) {
  var d = (v || "").replace(/\D/g, "").slice(0, 11);
  if (d.startsWith("02")) {
    if (d.length < 3) return d;
    if (d.length < 6) return d.slice(0, 2) + "-" + d.slice(2);
    if (d.length < 10) return d.slice(0, 2) + "-" + d.slice(2, 5) + "-" + d.slice(5);
    return d.slice(0, 2) + "-" + d.slice(2, 6) + "-" + d.slice(6);
  }
  if (d.length < 4) return d;
  if (d.length < 8) return d.slice(0, 3) + "-" + d.slice(3);
  if (d.length < 11) return d.slice(0, 3) + "-" + d.slice(3, 6) + "-" + d.slice(6);
  return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7);
}
Object.assign(window, {
  NAV: NAV,
  SketchLogo: SketchLogo,
  SHELL_I: SHELL_I,
  SIDE_MENUS: SIDE_MENUS,
  SUB_MENUS: SUB_MENUS,
  navTab: navTab,
  useNavTab: useNavTab,
  Sidebar: Sidebar,
  NavEditModal: NavEditModal,
  readNavCfg: readNavCfg,
  writeNavCfg: writeNavCfg,
  applyNavCfg: applyNavCfg,
  formatBiz: formatBiz,
  formatPhone: formatPhone
});
(function () {
  var css = '.btn-primary,.btn-ghost,.sb-label,.title-add,.period-search{white-space:nowrap;}' + '.btn-primary,.btn-ghost{flex:none;}' + '.sb-cfg{appearance:none;border:0;background:transparent;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 6px;margin:0 14px 8px;border-radius:12px;color:var(--ink-3,#6B6862);font:500 10.5px "Noto Sans KR",sans-serif;}' + '.sb-cfg:hover{background:var(--card-2,#FAF9F7);color:var(--ink,#1F1E1C);}.sb-cfg svg{width:18px;height:18px;}' + '.modal.nav-edit{width:min(560px,94vw);max-width:560px;}' + '.nav-edit-body{padding:12px 20px;display:flex;flex-direction:column;gap:6px;max-height:60vh;overflow:auto;}' + '.nav-edit-row{display:grid;grid-template-columns:18px 22px 22px minmax(0,1fr) auto auto auto;align-items:center;gap:10px;padding:8px 10px;border:1px solid var(--line,rgba(31,30,28,.12));border-radius:12px;background:var(--card,#FFFFFF);cursor:grab;}' + '.nav-edit-sub{appearance:none;border:1px solid var(--line,rgba(31,30,28,.14));background:#fff;border-radius:7px;padding:4px 8px;font:600 11px "Noto Sans KR",sans-serif;color:var(--ink-2,#4A4843);cursor:pointer;white-space:nowrap;}' + '.nav-edit-sub.is-on{background:var(--accent,#1F1E1C);border-color:var(--accent,#1F1E1C);color:#fff;}' + '.sb-sub{display:flex;flex-direction:column;gap:2px;margin:-2px 10px 6px;padding:4px 0 4px 8px;border-left:1.5px solid var(--line,rgba(31,30,28,.12));}' + '.sb-sub-item{appearance:none;border:0;background:transparent;text-align:left;cursor:pointer;padding:6px 10px;border-radius:8px;font:500 12px "Noto Sans KR",sans-serif;color:var(--ink-3,#6B6862);white-space:nowrap;}' + '.sb-sub-item:hover{background:var(--card-2,#FAF9F7);color:var(--ink,#1F1E1C);}.sb-sub-item.is-active{background:var(--ink,#1F1E1C);color:var(--card,#FFFFFF);}' + '.nav-edit-row.is-over{border-color:var(--accent,#1F1E1C);box-shadow:0 0 0 2px color-mix(in oklab,var(--accent,#1F1E1C) 25%,transparent);}' + '.nav-edit-row.is-off{opacity:.5;}.nav-edit-row.is-off .nav-edit-name{text-decoration:line-through;}' + '.nav-edit-grip{color:var(--ink-3,#6B6862);font-size:14px;line-height:1;}' + '.nav-edit-chk{width:20px;height:20px;border-radius:6px;border:1.5px solid var(--line,rgba(31,30,28,.25));background:#fff;color:#fff;font-size:12px;line-height:1;cursor:pointer;padding:0;}' + '.nav-edit-chk.is-on{background:var(--accent,#1F1E1C);border-color:var(--accent,#1F1E1C);}' + '.nav-edit-ico{display:grid;place-items:center;color:var(--ink-2,#4A4843);}.nav-edit-ico svg{width:20px;height:20px;}' + '.nav-edit-name{min-width:0;padding:6px 10px;border:1px solid var(--line,rgba(31,30,28,.14));border-radius:8px;background:#fff;font:500 13.5px "Noto Sans KR",sans-serif;color:var(--ink,#1F1E1C);}' + '.nav-edit-name:focus{outline:none;border-color:var(--accent,#1F1E1C);}' + '.nav-edit-orig{font:400 11.5px "Noto Sans KR",sans-serif;color:var(--ink-3,#6B6862);white-space:nowrap;}' + '.nav-edit-arrows{display:flex;gap:4px;}.nav-edit-arrows button{width:26px;height:26px;border-radius:7px;border:1px solid var(--line,rgba(31,30,28,.14));background:#fff;cursor:pointer;color:var(--ink-2,#4A4843);}' + '.nav-edit-arrows button:disabled{opacity:.35;cursor:default;}' + '.nav-edit-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 20px 18px;border-top:1px solid var(--line-soft,rgba(31,30,28,.06));}.nav-edit-foot-r{display:flex;gap:8px;}' + '.modal-sub{margin-top:4px;font:400 12.5px "Noto Sans KR",sans-serif;color:var(--ink-3,#6B6862);}' + '.modal-head .modal-sub:not(.keep),.modal-head .page-sub:not(.keep),.modal-foot .entry-sub:not(.keep){display:none!important;}' + '.modal input::placeholder,.modal textarea::placeholder,.aef input::placeholder,.aef textarea::placeholder,.entry-body input::placeholder,.entry-body textarea::placeholder{color:transparent!important;}' + '.modal .list-search input::placeholder,.modal .pick-search input::placeholder,.modal .cc-lookup input::placeholder,.modal .srch-q input::placeholder,.modal .adj-pick input::placeholder,.pick-head input::placeholder,.pick-q input::placeholder,.searchcond input::placeholder,.sc-body input::placeholder{color:var(--ink-3,#6B6862)!important;}';
  var el = document.createElement("style");
  el.id = "shell-common-style";
  el.textContent = css;
  if (!document.getElementById("shell-common-style")) document.head.appendChild(el);
})();