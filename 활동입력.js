"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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
var AE_TYPES = ["통화", "방문", "미팅", "메모", "이메일"];
var AE_RESULTS = ["진행중", "완료", "재연락", "보류"];
var AE_MGRS = ["박지영", "최영민", "이수진", "강마포", "문호철"];
var AE_TODAY = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
var AE_I = {
  close: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round"
  })),
  back: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M15 6l-6 6 6 6",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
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
  }))
};
var ACT_FIELD_DEFS = [{
  key: "code",
  label: "활동번호",
  locked: true
}, {
  key: "date",
  label: "일자",
  locked: true
}, {
  key: "time",
  label: "시간"
}, {
  key: "type",
  label: "유형",
  locked: true
}, {
  key: "partner",
  label: "거래처",
  locked: true,
  wide: true
}, {
  key: "contact",
  label: "담당자(상대)"
}, {
  key: "mgr",
  label: "담당"
}, {
  key: "title",
  label: "제목",
  locked: true,
  wide: true
}, {
  key: "result",
  label: "결과",
  locked: true
}, {
  key: "nextDate",
  label: "다음 일자"
}, {
  key: "next",
  label: "다음 액션",
  wide: true
}, {
  key: "memo",
  label: "메모",
  wide: true
}];
var ACT_PANEL_DEFS = [{
  key: "p_contact",
  label: "담당자(상대)"
}, {
  key: "p_mgr",
  label: "우리 담당"
}, {
  key: "p_last",
  label: "최근 활동"
}, {
  key: "p_count",
  label: "활동 횟수(3개월)"
}, {
  key: "p_open",
  label: "미완료 액션"
}, {
  key: "p_types",
  label: "유형 분포"
}];
var ACT_PANEL_DEFAULT = ["p_contact", "p_mgr", "p_last", "p_count", "p_open"];
var ACT_EXTRA_SLOTS = [].concat(_toConsumableArray(Array.from({
  length: 10
}, function (_, i) {
  return i + 1;
}).map(function (n) {
  return {
    key: "xt" + n,
    label: "문자형" + n,
    type: "text"
  };
})), _toConsumableArray(Array.from({
  length: 10
}, function (_, i) {
  return i + 1;
}).map(function (n) {
  return {
    key: "xn" + n,
    label: "숫자형" + n,
    type: "num"
  };
})), _toConsumableArray(Array.from({
  length: 10
}, function (_, i) {
  return i + 1;
}).map(function (n) {
  return {
    key: "xs" + n,
    label: "그룹형" + n,
    type: "lookup"
  };
})), _toConsumableArray(Array.from({
  length: 10
}, function (_, i) {
  return i + 1;
}).map(function (n) {
  return {
    key: "xd" + n,
    label: "일자형" + n,
    type: "date"
  };
})));
function useActEntryCfg() {
  var K = "nonamed.activity.entry.v1.";
  var ls = function ls(k, d) {
    try {
      var v = JSON.parse(localStorage.getItem(K + k));
      return v == null ? d : v;
    } catch (e) {
      return d;
    }
  };
  var _React$useState = React.useState(function () {
      return ls("order", ACT_FIELD_DEFS.map(function (f) {
        return f.key;
      }));
    }),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    order = _React$useState2[0],
    setOrder = _React$useState2[1];
  var _React$useState3 = React.useState(function () {
      return ls("hidden", []);
    }),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    hidden = _React$useState4[0],
    setHidden = _React$useState4[1];
  var _React$useState5 = React.useState(function () {
      return ls("labels", {});
    }),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    labels = _React$useState6[0],
    setLabels = _React$useState6[1];
  var _React$useState7 = React.useState(function () {
      return ls("meta", {});
    }),
    _React$useState8 = _slicedToArray(_React$useState7, 2),
    meta = _React$useState8[0],
    setMeta = _React$useState8[1];
  var _React$useState9 = React.useState(function () {
      return ls("panel", ACT_PANEL_DEFAULT);
    }),
    _React$useState0 = _slicedToArray(_React$useState9, 2),
    panelKeys = _React$useState0[0],
    setPanelKeys = _React$useState0[1];
  var _React$useState1 = React.useState(function () {
      return ls("views", []);
    }),
    _React$useState10 = _slicedToArray(_React$useState1, 2),
    views = _React$useState10[0],
    setViews = _React$useState10[1];
  var _React$useState11 = React.useState(function () {
      return ls("activeView", null);
    }),
    _React$useState12 = _slicedToArray(_React$useState11, 2),
    activeView = _React$useState12[0],
    setActiveView = _React$useState12[1];
  var _React$useState13 = React.useState(false),
    _React$useState14 = _slicedToArray(_React$useState13, 2),
    cfg = _React$useState14[0],
    setCfg = _React$useState14[1];
  React.useEffect(function () {
    try {
      ["order", "hidden", "labels", "meta", "panel", "views", "activeView"].forEach(function (k, i) {
        return localStorage.setItem(K + k, JSON.stringify([order, hidden, labels, meta, panelKeys, views, activeView][i]));
      });
    } catch (e) {}
  }, [order, hidden, labels, meta, panelKeys, views, activeView]);
  var slotDefs = ACT_EXTRA_SLOTS.filter(function (s) {
    return meta[s.key] && meta[s.key].on;
  }).map(function (s) {
    return _objectSpread(_objectSpread({}, s), {}, {
      wide: false
    });
  });
  var allDefs = [].concat(_toConsumableArray(ACT_FIELD_DEFS), _toConsumableArray(slotDefs));
  var ord = order.includes("code") ? order : ["code"].concat(_toConsumableArray(order));
  var fields = ord.map(function (k) {
    return allDefs.find(function (f) {
      return f.key === k;
    });
  }).filter(Boolean).concat(allDefs.filter(function (f) {
    return !ord.includes(f.key);
  })).map(function (f) {
    return _objectSpread(_objectSpread({}, f), {}, {
      label: labels[f.key] || f.label,
      hidden: hidden.includes(f.key),
      meta: meta[f.key] || {}
    });
  });
  var toggle = function toggle(k) {
    var f = ACT_FIELD_DEFS.find(function (x) {
      return x.key === k;
    });
    if (f && f.locked) return;
    setHidden(function (h) {
      return h.includes(k) ? h.filter(function (x) {
        return x !== k;
      }) : [].concat(_toConsumableArray(h), [k]);
    });
  };
  var move = function move(from, to) {
    if (!from || !to || from === to) return;
    setOrder(function (o) {
      var a = fields.map(function (f) {
        return f.key;
      });
      var i = a.indexOf(from),
        j = a.indexOf(to);
      a.splice(i, 1);
      a.splice(j, 0, from);
      return a;
    });
  };
  var rename = function rename(k, v) {
    return setLabels(function (l) {
      return _objectSpread(_objectSpread({}, l), {}, _defineProperty({}, k, v));
    });
  };
  var setFieldMeta = function setFieldMeta(k, m) {
    return setMeta(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, _objectSpread(_objectSpread({}, p[k] || {}), m)));
    });
  };
  var addSlots = function addSlots(labelsArr) {
    return setMeta(function (p) {
      var n = _objectSpread({}, p);
      labelsArr.forEach(function (lb) {
        var s = ACT_EXTRA_SLOTS.find(function (x) {
          return x.label === lb;
        });
        if (s) n[s.key] = _objectSpread(_objectSpread({}, n[s.key] || {}), {}, {
          on: true
        });
      });
      return n;
    });
  };
  var removeSlot = function removeSlot(k) {
    setMeta(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, _objectSpread(_objectSpread({}, p[k] || {}), {}, {
        on: false
      })));
    });
    setHidden(function (h) {
      return h.filter(function (x) {
        return x !== k;
      });
    });
  };
  var snapshot = function snapshot() {
    return {
      order: _toConsumableArray(order),
      hidden: _toConsumableArray(hidden),
      labels: _objectSpread({}, labels),
      meta: JSON.parse(JSON.stringify(meta)),
      panelKeys: _toConsumableArray(panelKeys)
    };
  };
  var restore = function restore(s) {
    if (!s) return;
    setOrder(s.order);
    setHidden(s.hidden);
    setLabels(s.labels || {});
    setMeta(s.meta || {});
    setPanelKeys(s.panelKeys || ACT_PANEL_DEFAULT);
  };
  var reset = function reset() {
    setOrder(ACT_FIELD_DEFS.map(function (f) {
      return f.key;
    }));
    setHidden([]);
    setLabels({});
    setMeta({});
    setPanelKeys(ACT_PANEL_DEFAULT);
    setActiveView(null);
  };
  var applyView = function applyView(code) {
    var v = views.find(function (x) {
      return x.code === code;
    });
    if (!v) return;
    restore(v.config);
    setActiveView(code);
    showToast(code + " \"" + v.name + "\" 양식을 적용했습니다", "info");
  };
  var saveView = function saveView(name) {
    var code = nextViewCode(views);
    setViews(function (vs) {
      return [].concat(_toConsumableArray(vs), [{
        code: code,
        name: name,
        config: snapshot()
      }]);
    });
    setActiveView(code);
    showToast(code + " \"" + name + "\" 양식을 저장했습니다");
  };
  var overwriteView = function overwriteView(code) {
    setViews(function (vs) {
      return vs.map(function (v) {
        return v.code === code ? _objectSpread(_objectSpread({}, v), {}, {
          config: snapshot()
        }) : v;
      });
    });
    setActiveView(code);
    showToast("현재 양식에 적용했습니다");
  };
  var renameView = function renameView(code, name) {
    return setViews(function (vs) {
      return vs.map(function (v) {
        return v.code === code ? _objectSpread(_objectSpread({}, v), {}, {
          name: name
        }) : v;
      });
    });
  };
  var deleteView = function deleteView(code) {
    setViews(function (vs) {
      return vs.filter(function (v) {
        return v.code !== code;
      });
    });
    setActiveView(function (a) {
      return a === code ? null : a;
    });
  };
  return {
    fields: fields,
    meta: meta,
    setFieldMeta: setFieldMeta,
    addSlots: addSlots,
    removeSlot: removeSlot,
    cfg: cfg,
    setCfg: setCfg,
    toggle: toggle,
    move: move,
    rename: rename,
    reset: reset,
    snapshot: snapshot,
    restore: restore,
    panelKeys: panelKeys,
    setPanelKeys: setPanelKeys,
    views: views,
    activeView: activeView,
    applyView: applyView,
    saveView: saveView,
    overwriteView: overwriteView,
    renameView: renameView,
    deleteView: deleteView
  };
}
function ActEntryScreen(_ref) {
  var initial = _ref.initial,
    partners = _ref.partners,
    contacts = _ref.contacts,
    activities = _ref.activities,
    onSave = _ref.onSave,
    onDelete = _ref.onDelete,
    onClose = _ref.onClose;
  var isEdit = !!(initial && initial.id);
  var wf = useWinFrame("nonamed.activity.entry", 1100, true);
  var ec = useActEntryCfg();
  var me = function () {
    try {
      var ss = JSON.parse(localStorage.getItem("nonamed.session.v1")) || {};
      return ss.ceo || ss.name || "";
    } catch (e) {
      return "";
    }
  }();
  var blank = {
    date: AE_TODAY,
    time: "10:00",
    type: "통화",
    partner: "",
    contact: "",
    title: "",
    result: "진행중",
    next: "",
    nextDate: "",
    mgr: me,
    memo: ""
  };
  var actNo = isEdit ? initial.id : "AC-" + String((activities || []).reduce(function (m, a) {
    var k = parseInt(String(a.id).replace(/\D/g, ""), 10);
    return isNaN(k) ? m : Math.max(m, k);
  }, 0) + 1).padStart(3, "0");
  var _React$useState15 = React.useState(function () {
      var d = {};
      Object.keys(ec.meta || {}).forEach(function (k) {
        if (ec.meta[k].dflt) d[k] = ec.meta[k].dflt;
      });
      return _objectSpread(_objectSpread(_objectSpread({}, blank), initial ? {} : d), initial || {});
    }),
    _React$useState16 = _slicedToArray(_React$useState15, 2),
    f = _React$useState16[0],
    setF = _React$useState16[1];
  var set = function set(k, v) {
    return setF(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, v));
    });
  };
  var _React$useState17 = React.useState(null),
    _React$useState18 = _slicedToArray(_React$useState17, 2),
    fldCfgFor = _React$useState18[0],
    setFldCfgFor = _React$useState18[1];
  var _React$useState19 = React.useState(false),
    _React$useState20 = _slicedToArray(_React$useState19, 2),
    addSlotOpen = _React$useState20[0],
    setAddSlotOpen = _React$useState20[1];
  var _React$useState21 = React.useState(null),
    _React$useState22 = _slicedToArray(_React$useState21, 2),
    fldMenu = _React$useState22[0],
    setFldMenu = _React$useState22[1];
  React.useEffect(function () {
    if (!fldMenu) return;
    var fn = function fn() {
      return setFldMenu(null);
    };
    window.addEventListener("mousedown", fn);
    return function () {
      return window.removeEventListener("mousedown", fn);
    };
  }, [fldMenu]);
  var lk = useCcLookup({
    fldMeta: ec.meta,
    setValue: function setValue(k, v) {
      return set(k, v);
    },
    setToast: function setToast(m) {
      return showToast(m);
    },
    builtin: {
      "거래처": partners.map(function (p) {
        return p;
      }),
      "활동유형": AE_TYPES,
      "담당자": AE_MGRS
    }
  });
  var applyRule = function applyRule(k, xtype, v) {
    var m = ec.meta[k] || {};
    var fmt = m.fmt || (xtype === "num" ? "num" : "free");
    var out = v;
    if (fmt === "num") out = out.replace(/[^\d.-]/g, "");else if (fmt === "alnum") out = out.replace(/[^A-Za-z0-9\-]/g, "");else if (fmt === "ko") out = out.replace(/[^\u3131-\u318E\uAC00-\uD7A3\s]/g, "");
    if (m.maxLen) out = out.slice(0, m.maxLen);
    return out;
  };
  var _React$useState23 = React.useState(false),
    _React$useState24 = _slicedToArray(_React$useState23, 2),
    panelCfg = _React$useState24[0],
    setPanelCfg = _React$useState24[1];
  var _React$useState25 = React.useState(false),
    _React$useState26 = _slicedToArray(_React$useState25, 2),
    saveOpen = _React$useState26[0],
    setSaveOpen = _React$useState26[1];
  var _React$useState27 = React.useState(null),
    _React$useState28 = _slicedToArray(_React$useState27, 2),
    renameCode = _React$useState28[0],
    setRenameCode = _React$useState28[1];
  var _React$useState29 = React.useState(null),
    _React$useState30 = _slicedToArray(_React$useState29, 2),
    owCode = _React$useState30[0],
    setOwCode = _React$useState30[1];
  var _React$useState31 = React.useState(null),
    _React$useState32 = _slicedToArray(_React$useState31, 2),
    delCode = _React$useState32[0],
    setDelCode = _React$useState32[1];
  var _React$useState33 = React.useState(false),
    _React$useState34 = _slicedToArray(_React$useState33, 2),
    donePrompt = _React$useState34[0],
    setDonePrompt = _React$useState34[1];
  var _React$useState35 = React.useState(false),
    _React$useState36 = _slicedToArray(_React$useState35, 2),
    lookupOpen = _React$useState36[0],
    setLookupOpen = _React$useState36[1];
  var _React$useState37 = React.useState(null),
    _React$useState38 = _slicedToArray(_React$useState37, 2),
    newPartner = _React$useState38[0],
    setNewPartner = _React$useState38[1];
  var _React$useState39 = React.useState(null),
    _React$useState40 = _slicedToArray(_React$useState39, 2),
    confirm = _React$useState40[0],
    setConfirm = _React$useState40[1];
  var _React$useState41 = React.useState(""),
    _React$useState42 = _slicedToArray(_React$useState41, 2),
    err = _React$useState42[0],
    setErr = _React$useState42[1];
  var dragKey = React.useRef(null);
  var cfgSnap = React.useRef(null);
  var dirty = React.useRef(false);
  var mark = function mark(k, v) {
    dirty.current = true;
    set(k, v);
  };
  var firstRef = React.useRef(null);
  React.useEffect(function () {
    setTimeout(function () {
      return firstRef.current && firstRef.current.focus();
    }, 40);
  }, []);
  var pActs = (activities || []).filter(function (a) {
    return nmPK(a) === (nmPartnerCode(f.partner) || initial && initial.partner === f.partner && initial.partnerCode || nmPK({
      partner: f.partner
    }));
  });
  var since = new Date(AE_TODAY);
  since.setMonth(since.getMonth() - 3);
  var panelValue = function panelValue(k) {
    switch (k) {
      case "p_contact":
        return (contacts || {})[f.partner] || f.contact || "—";
      case "p_mgr":
        {
          var m = {};
          pActs.forEach(function (a) {
            m[a.mgr] = (m[a.mgr] || 0) + 1;
          });
          var top = Object.entries(m).sort(function (a, b) {
            return b[1] - a[1];
          })[0];
          return top ? top[0] : f.mgr || "—";
        }
      case "p_last":
        {
          var l = pActs.slice().sort(function (a, b) {
            return (b.date + b.time).localeCompare(a.date + a.time);
          })[0];
          return l ? "".concat(l.date, " \xB7 ").concat(l.type, " \xB7 ").concat(l.title) : "—";
        }
      case "p_count":
        return pActs.filter(function (a) {
          return new Date(a.date) >= since;
        }).length + "건";
      case "p_open":
        {
          var n = pActs.filter(function (a) {
            return a.next && a.result !== "완료";
          }).length;
          return n ? n + "건" : "없음";
        }
      case "p_types":
        {
          var _m = {};
          pActs.forEach(function (a) {
            _m[a.type] = (_m[a.type] || 0) + 1;
          });
          return Object.entries(_m).map(function (_ref2) {
            var _ref3 = _slicedToArray(_ref2, 2),
              k2 = _ref3[0],
              v = _ref3[1];
            return k2 + " " + v;
          }).join(" · ") || "—";
        }
      default:
        return "—";
    }
  };
  var submit = function submit() {
    if (!f.partner.trim()) {
      setErr("거래처를 입력해 주세요.");
      return;
    }
    if (!f.title.trim()) {
      setErr("제목을 입력해 주세요.");
      return;
    }
    var miss = ec.fields.find(function (fd) {
      return !fd.hidden && fd.meta.required && !String(f[fd.key] || "").trim();
    });
    if (miss) {
      setErr("".concat(miss.label, "\uC740(\uB294) \uD544\uC218 \uD56D\uBAA9\uC785\uB2C8\uB2E4."));
      return;
    }
    setErr("");
    onSave(nmWithPCode(_objectSpread(_objectSpread({}, f), {}, {
      partner: f.partner.trim(),
      partnerCode: nmPartnerCode(f.partner.trim()) || initial && initial.partnerCode || "",
      title: f.title.trim()
    })), isEdit);
  };
  var tryClose = function tryClose() {
    if (ec.cfg) {
      finishCfg();
      return;
    }
    if (dirty.current && !(window.nmDiscardRecent && window.nmDiscardRecent())) setConfirm({
      title: "입력 취소",
      message: "저장하지 않고 닫으시겠습니까? 입력한 내용이 사라집니다",
      confirmLabel: "닫기",
      danger: true,
      onConfirm: onClose
    });else onClose();
  };
  var enterCfg = function enterCfg() {
    cfgSnap.current = ec.snapshot();
    ec.setCfg(true);
  };
  var finishCfg = function finishCfg() {
    if (cfgSnap.current && JSON.stringify(ec.snapshot()) === JSON.stringify(cfgSnap.current)) {
      ec.setCfg(false);
      showToast("바뀐 내용이 없습니다", "info");
    } else setDonePrompt(true);
  };
  var cancelCfg = function cancelCfg() {
    setDonePrompt(false);
    ec.restore(cfgSnap.current);
    ec.setCfg(false);
  };
  React.useEffect(function () {
    var fn = function fn(e) {
      if (saveOpen || renameCode || owCode || delCode || confirm || lookupOpen || donePrompt) return;
      if (e.key === "F8") {
        e.preventDefault();
        if (!ec.cfg) submit();
      } else if (e.key === "F10") {
        e.preventDefault();
        if (ec.cfg) finishCfg();else enterCfg();
      } else if (e.key === "F4") {
        e.preventDefault();
        setLookupOpen(true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        tryClose();
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  });
  var visible = ec.fields.filter(function (x) {
    return ec.cfg || !x.hidden;
  });
  var openFldCfg = function openFldCfg(fd) {
    var sl = ACT_EXTRA_SLOTS.find(function (s) {
      return s.key === fd.key;
    });
    var m = fd.meta;
    setFldCfgFor({
      key: fd.key,
      label: fd.label,
      dflt: m.dflt || "",
      type: sl ? sl.type === "num" ? "money" : sl.type === "lookup" ? "lookup" : sl.type === "date" ? "date" : "text" : "dflt",
      slot: sl ? sl.label : null,
      srcCat: m.srcCat,
      source: m.source,
      fmt: m.fmt,
      maxLen: m.maxLen,
      autoPat: m.autoPat,
      required: !!m.required || !!fd.locked
    });
  };
  var fieldHead = function fieldHead(fd) {
    return ec.cfg ? React.createElement("div", {
      className: "aef-head ".concat(fd.hidden ? "is-off" : "")
    }, React.createElement("span", {
      className: "aef-grip",
      title: "\uB4DC\uB798\uADF8\uD558\uC5EC \uC21C\uC11C \uBCC0\uACBD"
    }, "\u28FF"), React.createElement("input", {
      className: "aef-rename",
      value: fd.label,
      readOnly: !!fd.locked,
      title: fd.locked ? "시스템 항목은 이름을 바꿀 수 없습니다" : undefined,
      onChange: function onChange(e) {
        if (!fd.locked) ec.rename(fd.key, e.target.value);
      },
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      }
    }), React.createElement("span", {
      className: "fld-menu-wrap",
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      }
    }, React.createElement("button", {
      type: "button",
      className: "aef-eye",
      title: "\uD56D\uBAA9 \uC124\uC815",
      "aria-label": "\uD56D\uBAA9 \uC124\uC815",
      onClick: function onClick() {
        return setFldMenu(function (m) {
          return m && m.key === fd.key ? null : {
            key: fd.key
          };
        });
      }
    }, window.NmDots ? React.createElement(window.NmDots, {
      size: 14
    }) : "⋯"), fldMenu && fldMenu.key === fd.key ? React.createElement("div", {
      className: "fld-menu",
      onClick: function onClick(e) {
        return e.stopPropagation();
      }
    }, React.createElement("div", {
      className: "fld-menu-h"
    }, React.createElement("span", {
      className: "fld-menu-dot"
    }), fd.label), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        setFldMenu(null);
        openFldCfg(fd);
      }
    }, "\uC124\uC815 (\uAE30\uBCF8\uAC12\xB7\uD544\uC218\xB7\uC790\uC720/\uC790\uB3D9\uBD80\uC5EC)"), React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        setFldMenu(null);
        setAddSlotOpen(true);
      }
    }, "\uD56D\uBAA9 \uCD94\uAC00"), fd.locked ? null : React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        setFldMenu(null);
        ec.toggle(fd.key);
      }
    }, fd.hidden ? "표시" : "숨김"), ACT_EXTRA_SLOTS.some(function (s) {
      return s.key === fd.key;
    }) ? React.createElement("button", {
      type: "button",
      className: "is-danger",
      onClick: function onClick() {
        setFldMenu(null);
        ec.removeSlot(fd.key);
      }
    }, "\uC0AD\uC81C") : null) : null), fd.locked ? React.createElement("span", {
      className: "aef-lock"
    }, "\uC2DC\uC2A4\uD15C") : React.createElement("button", {
      type: "button",
      className: "aef-eye ".concat(fd.hidden ? "" : "is-on"),
      onMouseDown: function onMouseDown(e) {
        return e.stopPropagation();
      },
      onClick: function onClick() {
        return ec.toggle(fd.key);
      }
    }, fd.hidden ? "숨김" : "표시")) : React.createElement("span", {
      className: "fld-label"
    }, fd.label, fd.locked && fd.key !== "code" || fd.meta.required ? React.createElement("span", {
      className: "req"
    }, " *") : null);
  };
  var control = function control(fd) {
    var sl = ACT_EXTRA_SLOTS.find(function (s) {
      return s.key === fd.key;
    });
    if (sl) {
      var k = fd.key;
      if (sl.type === "lookup") return React.createElement(lk.LookupField, {
        k: k,
        label: fd.label,
        value: f[k] || "",
        onChange: function onChange(v) {
          return mark(k, v);
        }
      });
      if (sl.type === "date") return React.createElement(NmDate, {
        className: "fld-input is-mono",
        value: f[k] || "",
        max: "9999-12-31",
        onChange: function onChange(e) {
          return mark(k, e.target.value);
        }
      });
      return React.createElement("input", {
        className: "fld-input ".concat(sl.type === "num" || fd.meta.fmt === "num" ? "is-mono" : ""),
        inputMode: sl.type === "num" ? "numeric" : undefined,
        maxLength: fd.meta.maxLen || undefined,
        value: f[k] || "",
        onChange: function onChange(e) {
          return mark(k, applyRule(k, sl.type, e.target.value));
        }
      });
    }
    switch (fd.key) {
      case "code":
        return React.createElement("input", {
          className: "fld-input is-mono aef-ro",
          value: actNo,
          readOnly: true,
          tabIndex: -1
        });
      case "date":
        return React.createElement(NmDate, {
          ref: firstRef,
          className: "fld-input is-mono",
          value: f.date,
          max: "9999-12-31",
          onChange: function onChange(e) {
            return mark("date", e.target.value);
          }
        });
      case "time":
        return React.createElement(NmTime, {
          className: "fld-input is-mono",
          value: f.time,
          onChange: function onChange(e) {
            return mark("time", e.target.value);
          }
        });
      case "type":
        return React.createElement("div", {
          className: "seg aef-seg"
        }, AE_TYPES.map(function (t) {
          return React.createElement("button", {
            key: t,
            type: "button",
            className: "seg-item ".concat(f.type === t ? "is-on" : ""),
            onClick: function onClick() {
              return mark("type", t);
            }
          }, t);
        }));
      case "partner":
        return React.createElement("div", {
          className: "srch-input aef-srch"
        }, React.createElement("input", {
          type: "text",
          className: "fld-input",
          value: f.partner,
          onChange: function onChange(e) {
            return mark("partner", e.target.value);
          },
          onKeyDown: function onKeyDown(e) {
            if (e.key === "Enter") {
              e.preventDefault();
              var t = f.partner.trim();
              if (partners.includes(t)) return;
              var bc = t && typeof nmPName === "function" ? nmPName(t, "") : "";
              if (bc && partners.includes(bc)) {
                mark("partner", bc);
                if (!f.contact && contacts && contacts[bc]) set("contact", contacts[bc]);
                return;
              }
              setLookupOpen(true);
            }
          },
          onDoubleClick: function onDoubleClick() {
            return setLookupOpen(true);
          }
        }), React.createElement("button", {
          type: "button",
          className: "srch-btn",
          tabIndex: -1,
          title: "\uAC70\uB798\uCC98 \uAC80\uC0C9 (F4)",
          onClick: function onClick() {
            return setLookupOpen(true);
          }
        }, AE_I.search));
      case "contact":
        return React.createElement("input", {
          className: "fld-input",
          value: f.contact,
          onChange: function onChange(e) {
            return mark("contact", e.target.value);
          }
        });
      case "mgr":
        return React.createElement("input", {
          className: "fld-input",
          value: f.mgr,
          onChange: function onChange(e) {
            return mark("mgr", e.target.value);
          }
        });
      case "title":
        return React.createElement("input", {
          className: "fld-input",
          value: f.title,
          onChange: function onChange(e) {
            return mark("title", e.target.value);
          }
        });
      case "result":
        return React.createElement("div", {
          className: "seg aef-seg"
        }, AE_RESULTS.map(function (t) {
          return React.createElement("button", {
            key: t,
            type: "button",
            className: "seg-item ".concat(f.result === t ? "is-on" : ""),
            onClick: function onClick() {
              return mark("result", t);
            }
          }, t);
        }));
      case "nextDate":
        return React.createElement(NmDate, {
          className: "fld-input is-mono",
          value: f.nextDate,
          max: "9999-12-31",
          onChange: function onChange(e) {
            return mark("nextDate", e.target.value);
          }
        });
      case "next":
        return React.createElement("input", {
          className: "fld-input",
          value: f.next,
          onChange: function onChange(e) {
            return mark("next", e.target.value);
          }
        });
      case "memo":
        return React.createElement("textarea", {
          className: "fld-input aef-memo",
          rows: 5,
          value: f.memo,
          onChange: function onChange(e) {
            return mark("memo", e.target.value);
          }
        });
      default:
        return null;
    }
  };
  var av = ec.views.find(function (v) {
    return v.code === ec.activeView;
  });
  return React.createElement("div", {
    className: "modal-root aef-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: tryClose
  }), React.createElement("div", {
    className: "modal aef-modal content aef ".concat(ec.cfg ? "is-cfg-mode" : ""),
    style: wf.winStyle
  }, React.createElement(wf.WinResize, null), React.createElement("header", {
    className: "modal-head modal-head-drag",
    onMouseDown: wf.onWinDragDown
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, isEdit ? "활동 수정" : "활동 입력"), isEdit ? React.createElement("div", {
    className: "modal-sub keep"
  }, React.createElement("b", null, initial.id), " \xB7 ", initial.date, " ", initial.time) : null), React.createElement("div", {
    className: "modal-head-actions"
  }, React.createElement(wf.WinTools, null), React.createElement(ViewPresetMenu, {
    views: ec.views,
    activeCode: ec.activeView,
    enabled: ec.cfg,
    onApply: ec.applyView,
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
  }), React.createElement("button", {
    type: "button",
    className: "btn-ghost ".concat(ec.cfg ? "is-on-cfg" : ""),
    onClick: function onClick() {
      if (ec.cfg) finishCfg();else enterCfg();
    }
  }, React.createElement(CfgLabel, {
    on: ec.cfg
  })), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: tryClose
  }, AE_I.close))), React.createElement("div", {
    className: "aef-grid"
  }, React.createElement("main", {
    className: "aef-main"
  }, ec.cfg ? React.createElement("div", {
    className: "cfg-hint"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-sm",
    onClick: function onClick() {
      return setAddSlotOpen(true);
    }
  }, "+ \uD56D\uBAA9 \uCD94\uAC00"), " ", React.createElement("button", {
    type: "button",
    className: "cfg-reset",
    onClick: ec.reset
  }, "\u21BA \uAE30\uBCF8\uAC12")) : null, React.createElement("section", {
    className: "table-card aef-card"
  }, React.createElement("div", {
    className: "aef-fields ".concat(ec.cfg ? "is-cfg" : "")
  }, visible.map(function (fd) {
    return React.createElement("div", {
      key: fd.key,
      className: "fld ".concat(fd.wide ? "aef-wide" : "", " ").concat(fd.hidden ? "is-off" : ""),
      draggable: ec.cfg,
      onDragStart: function onDragStart() {
        dragKey.current = fd.key;
      },
      onDragOver: function onDragOver(e) {
        if (ec.cfg) e.preventDefault();
      },
      onDrop: function onDrop(e) {
        if (!ec.cfg) return;
        e.preventDefault();
        ec.move(dragKey.current, fd.key);
        dragKey.current = null;
      }
    }, fieldHead(fd), control(fd));
  })), err ? React.createElement("div", {
    className: "fset-err",
    style: {
      margin: "0 18px 16px"
    }
  }, err) : null), isEdit && pActs.length > 1 ? React.createElement("section", {
    className: "table-card aef-card aef-hist"
  }, React.createElement("div", {
    className: "aef-card-h"
  }, React.createElement("b", null, "\uC774 \uAC70\uB798\uCC98\uC758 \uB2E4\uB978 \uD65C\uB3D9"), React.createElement("span", null, pActs.length - 1, "\uAC74")), pActs.filter(function (a) {
    return a.id !== initial.id;
  }).slice().sort(function (a, b) {
    return (b.date + b.time).localeCompare(a.date + a.time);
  }).slice(0, 6).map(function (a) {
    return React.createElement("div", {
      key: a.id,
      className: "aef-hist-row"
    }, React.createElement("span", {
      className: "is-mono"
    }, a.date, " ", a.time), React.createElement("span", {
      className: "act-chip t-" + a.type
    }, a.type), React.createElement("span", {
      className: "aef-hist-t"
    }, a.title), React.createElement("span", {
      className: "act-chip r-" + a.result
    }, a.result));
  })) : null)), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: tryClose
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    disabled: ec.cfg,
    onClick: submit
  }, isEdit ? "수정저장" : "저장", " ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8")), isEdit ? React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-danger",
    disabled: ec.cfg,
    onClick: function onClick() {
      return setConfirm({
        title: "활동 삭제",
        message: "".concat(initial.id, " \u300C").concat(initial.title, "\u300D \uD65C\uB3D9\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?"),
        confirmLabel: "삭제",
        danger: true,
        onConfirm: function onConfirm() {
          return onDelete(initial);
        }
      });
    }
  }, "\uC0AD\uC81C") : null))), React.createElement(lk.UI, null), fldCfgFor ? React.createElement(AddColModal, {
    onManageList: function onManageList(cat) {
      return lk.setLookupFor({
        key: null,
        label: cat,
        cat: cat,
        q: ""
      });
    },
    onPickValue: function onPickValue(cat, cb) {
      return lk.setLookupFor({
        key: null,
        label: cat,
        cat: cat,
        q: "",
        onPick: cb
      });
    },
    initial: fldCfgFor,
    types: ["dflt"],
    noFmt: false,
    onAdd: function onAdd(c) {
      ec.setFieldMeta(fldCfgFor.key, {
        dflt: c.dflt || "",
        srcCat: c.srcCat,
        source: c.source,
        fmt: c.fmt,
        maxLen: c.maxLen,
        autoPat: c.autoPat,
        required: c.required
      });
      if (c.label) ec.rename(fldCfgFor.key, c.label);
      setFldCfgFor(null);
    },
    onClose: function onClose() {
      return setFldCfgFor(null);
    }
  }) : null, React.createElement(ColPickModal, {
    open: addSlotOpen,
    scope: "\uD65C\uB3D9",
    baseKeys: ACT_FIELD_DEFS.map(function (d) {
      return d.label;
    }),
    activeSlots: ACT_EXTRA_SLOTS.map(function (s) {
      return {
        key: s.label,
        label: s.label,
        type: s.type === "num" ? "money" : s.type === "lookup" ? "lookup" : s.type === "date" ? "date" : "text"
      };
    }),
    existing: ec.fields.filter(function (fd) {
      return !fd.hidden;
    }).map(function (fd) {
      return {
        label: (ACT_FIELD_DEFS.concat(ACT_EXTRA_SLOTS).find(function (d) {
          return d.key === fd.key;
        }) || fd).label
      };
    }),
    onApply: function onApply(cols) {
      var lbs = cols.map(function (c) {
        return c.label;
      });
      ec.addSlots(lbs);
      lbs.forEach(function (lb) {
        var b = ACT_FIELD_DEFS.find(function (d) {
          return d.label === lb;
        });
        if (b && ec.fields.find(function (x) {
          return x.key === b.key && x.hidden;
        })) ec.toggle(b.key);
      });
    },
    onClose: function onClose() {
      return setAddSlotOpen(false);
    }
  }), lookupOpen ? React.createElement(ActPartnerLookup, {
    partners: partners,
    contacts: contacts,
    q: f.partner,
    onPick: function onPick(p) {
      mark("partner", p);
      if (!f.contact && contacts && contacts[p]) set("contact", contacts[p]);
      setLookupOpen(false);
    },
    onNew: window.PartnerEntryModal ? function (q) {
      setLookupOpen(false);
      setNewPartner({
        name: q || ""
      });
    } : null,
    onClose: function onClose() {
      return setLookupOpen(false);
    }
  }) : null, newPartner ? React.createElement(window.PartnerEntryModal, {
    initialName: newPartner.name,
    onSaved: function onSaved(p) {
      mark("partner", p.name);
      setNewPartner(null);
    },
    onClose: function onClose() {
      return setNewPartner(null);
    }
  }) : null, React.createElement(SaveViewModal, {
    open: saveOpen,
    code: nextViewCode(ec.views),
    title: "\uC591\uC2DD \uC800\uC7A5",
    fieldLabel: "\uC591\uC2DD \uC774\uB984",
    onSave: function onSave(n) {
      ec.saveView(n);
      setSaveOpen(false);
      ec.setCfg(false);
    },
    onClose: function onClose() {
      return setSaveOpen(false);
    }
  }), React.createElement(SaveViewModal, {
    open: !!renameCode,
    title: "\uC591\uC2DD \uC774\uB984 \uBCC0\uACBD",
    saveLabel: "\uBCC0\uACBD",
    initialName: (ec.views.find(function (v) {
      return v.code === renameCode;
    }) || {}).name || "",
    onSave: function onSave(n) {
      ec.renameView(renameCode, n);
      setRenameCode(null);
    },
    onClose: function onClose() {
      return setRenameCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!owCode,
    title: "\uC591\uC2DD \uB36E\uC5B4\uC4F0\uAE30",
    message: function () {
      var v = ec.views.find(function (x) {
        return x.code === owCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uC591\uC2DD\uC744 \uC9C0\uAE08 \uAD6C\uC131\uC73C\uB85C \uB36E\uC5B4\uC4F0\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    confirmLabel: "\uB36E\uC5B4\uC4F0\uAE30",
    onConfirm: function onConfirm() {
      ec.overwriteView(owCode);
      setOwCode(null);
    },
    onClose: function onClose() {
      return setOwCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: !!delCode,
    title: "\uC591\uC2DD \uC0AD\uC81C",
    danger: true,
    confirmLabel: "\uC0AD\uC81C",
    message: function () {
      var v = ec.views.find(function (x) {
        return x.code === delCode;
      });
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uC591\uC2DD\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    onConfirm: function onConfirm() {
      ec.deleteView(delCode);
      setDelCode(null);
    },
    onClose: function onClose() {
      return setDelCode(null);
    }
  }), React.createElement(ConfirmModal, {
    open: donePrompt,
    title: "\uD654\uBA74 \uC124\uC815 \uC800\uC7A5",
    message: av ? "\uD604\uC7AC \uC801\uC6A9\uB41C \uC591\uC2DD: ".concat(av.code, " \"").concat(av.name, "\". \uBCC0\uACBD\uD55C \uD654\uBA74 \uC124\uC815\uC744 \uC5B4\uB5BB\uAC8C \uC800\uC7A5\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "현재 적용된 저장 양식이 없습니다. 변경한 화면 설정을 새 양식으로 저장하시겠습니까?",
    extraLabel: av ? "현재 양식에 적용" : undefined,
    onExtra: function onExtra() {
      setDonePrompt(false);
      ec.setCfg(false);
      ec.overwriteView(av.code);
    },
    confirmLabel: "\uC2E0\uADDC \uC800\uC7A5",
    onConfirm: function onConfirm() {
      setDonePrompt(false);
      setSaveOpen(true);
    },
    onClose: cancelCfg
  }), confirm ? React.createElement(ConfirmModal, {
    open: true,
    title: confirm.title,
    message: confirm.message,
    confirmLabel: confirm.confirmLabel,
    danger: confirm.danger,
    onConfirm: function onConfirm() {
      var fn = confirm.onConfirm;
      setConfirm(null);
      fn();
    },
    onClose: function onClose() {
      return setConfirm(null);
    }
  }) : null);
}
function ActPartnerLookup(_ref4) {
  var partners = _ref4.partners,
    contacts = _ref4.contacts,
    q0 = _ref4.q,
    onPick = _ref4.onPick,
    onNew = _ref4.onNew,
    onClose = _ref4.onClose;
  var _React$useState43 = React.useState(q0 || ""),
    _React$useState44 = _slicedToArray(_React$useState43, 2),
    q = _React$useState44[0],
    setQ = _React$useState44[1];
  var _React$useState45 = React.useState(q0 || ""),
    _React$useState46 = _slicedToArray(_React$useState45, 2),
    aq = _React$useState46[0],
    setAq = _React$useState46[1];
  var _React$useState47 = React.useState(0),
    _React$useState48 = _slicedToArray(_React$useState47, 2),
    hi = _React$useState48[0],
    setHi = _React$useState48[1];
  var ref = React.useRef(null);
  var list = partners.filter(function (p) {
    return !aq.trim() || p.includes(aq.trim()) || ((contacts || {})[p] || "").includes(aq.trim());
  });
  var bodyRef = React.useRef(null);
  var pg = useNmPage(list, aq);
  var pl = pg.paged;
  React.useEffect(function () {
    setHi(0);
  }, [pg.page]);
  React.useEffect(function () {
    setTimeout(function () {
      return ref.current && ref.current.focus();
    }, 30);
  }, []);
  React.useEffect(function () {
    setHi(0);
  }, [aq]);
  React.useEffect(function () {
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
    className: "pick-box"
  }, React.createElement("header", {
    className: "pick-head"
  }, React.createElement("h3", null, "\uAC70\uB798\uCC98 \uAC80\uC0C9"), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, "\u2715")), React.createElement("div", {
    className: "pick-search"
  }, React.createElement("span", {
    className: "pick-ico"
  }, AE_I.search), React.createElement("input", {
    ref: ref,
    value: q,
    placeholder: "\uAC70\uB798\uCC98\uBA85 \xB7 \uB2F4\uB2F9\uC790 \uAC80\uC0C9",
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
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (q !== aq) {
          setAq(q);
          return;
        }
        if (pl[hi]) onPick(pl[hi]);else if (q.trim()) onPick(q.trim());
      }
    }
  })), React.createElement("div", {
    className: "pick-table"
  }, React.createElement("div", {
    className: "pick-trow pick-thead",
    style: {
      gridTemplateColumns: "minmax(140px,1fr) 160px"
    }
  }, React.createElement("div", {
    className: "pk-cell"
  }, "\uAC70\uB798\uCC98\uBA85"), React.createElement("div", {
    className: "pk-cell"
  }, "\uB2F4\uB2F9\uC790")), React.createElement("div", {
    className: "pick-tbody",
    ref: bodyRef
  }, list.length === 0 ? React.createElement("div", {
    className: "pick-empty"
  }, "\u300C", q, "\u300D\uC640 \uC77C\uCE58\uD558\uB294 \uAC70\uB798\uCC98\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. Enter \uB97C \uB204\uB974\uBA74 \uC785\uB825\uD55C \uC774\uB984\uC73C\uB85C \uB4F1\uB85D\uD569\uB2C8\uB2E4.") : null, pl.map(function (p, i) {
    return React.createElement("button", {
      key: p,
      type: "button",
      className: "pick-trow pick-opt ".concat(i === hi ? "is-hi" : ""),
      style: {
        gridTemplateColumns: "minmax(140px,1fr) 160px"
      },
      onMouseEnter: function onMouseEnter() {
        return setHi(i);
      },
      onClick: function onClick() {
        return onPick(p);
      }
    }, React.createElement("div", {
      className: "pk-cell is-strong"
    }, p), React.createElement("div", {
      className: "pk-cell"
    }, (contacts || {})[p] || "—"));
  }))), React.createElement("footer", {
    className: "pick-foot"
  }, React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: pg.setPage,
    pos: "is-pick"
  }), React.createElement("span", {
    className: "pick-foot-cnt"
  }, list.length, "\uAC74 \xB7 \u2191\u2193 \uC774\uB3D9 \xB7 Enter \uC120\uD0DD"), onNew ? React.createElement("button", {
    type: "button",
    className: "pick-new",
    onClick: function onClick() {
      return onNew(q);
    }
  }, "+ \uC2E0\uADDC ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F2")) : null)));
}
var AE_CSS = "\n.aef-root{ z-index:60; }\n.modal-root .modal.aef-modal{ width:min(960px,100%); max-height:calc(100vh - 48px); overflow-x:hidden; overflow-y:auto; padding:0; display:flex; flex-direction:column; gap:0; position:relative; }\n.aef-modal .aef-grid{ padding:18px 26px 22px; }\n.aef-modal .modal-head-actions{ display:flex; align-items:center; gap:8px; flex:none; }\n.aef-modal .modal-foot{ margin-top:auto; }\n.aef-modal .entry-resize{ right:0; }\n.aef-modal .modal-head-drag{ cursor:move; }\n.aef-modal .page-head{ align-items:center; }\n.aef-modal .page-sub{ white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:520px; }\n.aef .page-head-l{ align-items:center; }\n.aef .page-head-l .iconbtn{ width:38px; height:38px; }\n.aef-grid{ display:grid; grid-template-columns:minmax(0,1fr); gap:16px; align-items:start; }\n.aef-main{ display:flex; flex-direction:column; gap:14px; min-width:0; }\n.aef-card{ padding:0; overflow:visible; }\n.aef-fields{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:14px 18px; padding:18px; }\n.aef-wide{ grid-column:1 / -1; }\n.aef-fields .fld{ position:relative; min-width:0; }\n.aef-fields.is-cfg .fld{ cursor:grab; border:1px dashed color-mix(in oklab, var(--accent) 35%, var(--line)); border-radius:10px; padding:8px 10px; }\n.aef-fields.is-cfg .fld.is-off{ opacity:.45; }\n.aef-fields.is-cfg .fld:active{ cursor:grabbing; }\n.aef-seg{ display:flex; }\n.aef-seg .seg-item{ flex:1; padding:6px 6px; white-space:nowrap; }\n.aef-memo{ resize:vertical; min-height:110px; font-family:inherit; line-height:1.5; }\n.aef-srch{ display:flex; align-items:center; gap:6px; }\n.aef-srch .fld-input{ flex:1; }\n.aef-srch .srch-btn{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-2); width:38px; height:38px; border-radius:10px; display:grid; place-items:center; flex:none; }\n.aef-srch .srch-btn svg{ width:16px; height:16px; }\n.aef-srch .srch-btn:hover{ background:var(--card-2); color:var(--ink); }\n.aef-head{ display:flex; align-items:center; gap:6px; margin-bottom:6px; }\n.aef-grip{ color:var(--ink-3); font-size:13px; }\n.aef-rename{ flex:1; min-width:0; appearance:none; border:1px solid var(--line); background:#fff; border-radius:7px; padding:3px 8px; font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.aef-rename:focus{ outline:none; border-color:var(--accent); }\n.aef-ro{ color:#6B6B6B; cursor:default; }\n.aef-lock{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:2px 7px; }\n.aef-eye{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-3); font:600 11px Inter,\"Noto Sans KR\",sans-serif; border-radius:999px; padding:2px 8px; }\n.aef-eye.is-on{ background:var(--ink); color:var(--card); border-color:transparent; }\n.aef-side{ width:auto; position:sticky; top:0; }\n.aef-side .rs-col-body{ display:flex; flex-direction:column; padding:6px 0 10px; }\n.aef-side .rs-info-row{ display:flex; justify-content:space-between; gap:10px; padding:8px 16px; border-bottom:1px solid var(--line-soft); font-size:13px; }\n.aef-side .rs-info-k{ color:var(--ink-3); flex:none; }\n.aef-side .rs-info-v{ color:var(--ink); text-align:right; min-width:0; overflow:hidden; text-overflow:ellipsis; }\n.aef-open .rs-info-v{ text-align:left; flex:1; }\n.aef-side .rs-sec-h{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); padding:12px 16px 4px; }\n.aef-pcfg{ display:flex; flex-direction:column; gap:6px; padding:12px 14px; }\n.aef-pchk{ appearance:none; cursor:pointer; display:flex; align-items:center; gap:10px; border:1px solid var(--line); background:var(--card); border-radius:9px; padding:8px 10px; font:500 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); text-align:left; }\n.aef-pchk .sc-chk{ width:18px; height:18px; border:1.5px solid var(--line); border-radius:5px; display:grid; place-items:center; font-size:11px; color:#fff; flex:none; }\n.aef-pchk.is-on{ color:var(--ink); border-color:color-mix(in oklab, var(--accent) 40%, var(--line)); }\n.aef-pchk.is-on .sc-chk{ background:var(--accent); border-color:var(--accent); }\n.aef-card-h{ display:flex; justify-content:space-between; align-items:baseline; padding:14px 18px 8px; font-size:14px; }\n.aef-card-h span{ font-size:12px; color:var(--ink-3); }\n.aef-hist-row{ display:grid; grid-template-columns:150px auto minmax(0,1fr) auto; gap:10px; align-items:center; padding:8px 18px; border-top:1px solid var(--line-soft); font-size:13px; }\n.aef-hist-row .is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:12px; color:var(--ink-3); }\n.aef-hist-t{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n@media (max-width: 1000px){ .aef-grid{ grid-template-columns:minmax(0,1fr); } .aef-side{ position:static; } .aef-fields{ grid-template-columns:repeat(2, minmax(0,1fr)); } }\n";
(function () {
  var st = document.createElement("style");
  st.id = "act-entry-css";
  st.textContent = AE_CSS;
  document.head.appendChild(st);
})();
Object.assign(window, {
  ActEntryScreen: ActEntryScreen,
  ActPartnerLookup: ActPartnerLookup,
  ACT_FIELD_DEFS: ACT_FIELD_DEFS,
  ACT_PANEL_DEFS: ACT_PANEL_DEFS,
  AE_TYPES: AE_TYPES,
  AE_RESULTS: AE_RESULTS,
  AE_MGRS: AE_MGRS
});