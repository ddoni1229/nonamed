"use strict";

function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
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
var ACT_TODAY = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
var ACT_TYPES = ["통화", "방문", "미팅", "메모", "이메일"];
var ACT_RESULTS = ["진행중", "완료", "재연락", "보류"];
var ACT_MGRS = ["박지영", "최영민", "이수진", "강마포", "문호철"];
var ACT_PARTNERS = ["한양식자재", "송파유통", "동대문푸드", "마포정육점", "성수냉동", "종로식자재마트", "강서물산", "광진수산"];
var ACT_CONTACTS = {
  "한양식자재": "이한양 대표",
  "송파유통": "김송파 구매팀장",
  "동대문푸드": "정대문 대표",
  "마포정육점": "강마포 대표",
  "성수냉동": "오성수 영업팀장",
  "종로식자재마트": "한종로 경리팀장",
  "강서물산": "문강서 대표",
  "광진수산": "권광진 대표"
};
var ACT_COLUMNS = [{
  key: "id",
  label: "활동번호",
  width: "104px",
  kind: "mono"
}, {
  key: "date",
  label: "일자",
  width: "104px",
  kind: "mono"
}, {
  key: "time",
  label: "시간",
  width: "72px",
  kind: "mono"
}, {
  key: "type",
  label: "유형",
  width: "84px",
  kind: "chip"
}, {
  key: "partner",
  label: "거래처",
  width: "minmax(140px,1.3fr)",
  kind: "name",
  locked: true
}, {
  key: "contact",
  label: "담당자(상대)",
  width: "130px",
  kind: "text"
}, {
  key: "title",
  label: "제목",
  width: "minmax(180px,2fr)",
  kind: "text"
}, {
  key: "result",
  label: "결과",
  width: "84px",
  kind: "chip"
}, {
  key: "next",
  label: "다음 액션",
  width: "minmax(140px,1.4fr)",
  kind: "muted"
}, {
  key: "nextDate",
  label: "다음 일자",
  width: "104px",
  kind: "mono"
}, {
  key: "mgr",
  label: "담당",
  width: "80px",
  kind: "text"
}, {
  key: "memo",
  label: "메모",
  width: "minmax(160px,1.5fr)",
  kind: "muted"
}];
var ACT_DEFAULT_COLS = ["date", "time", "type", "partner", "contact", "title", "result", "nextDate", "mgr"];
var ACT_BASE_KEYS = ACT_COLUMNS.map(function (c) {
  return c.label;
});
var ACT_SRC_GROUPS = {
  "조회 기술키": ["순번", "인쇄"],
  "입력 기술키": ACT_BASE_KEYS
};
var ACT_SEED = function () {
  var titles = ["5월 납품 단가 협의", "신규 품목 소개 (냉동 닭가슴살)", "미수금 정리 요청", "월말 정산 일정 확인", "배송 지연 클레임 대응", "6월 프로모션 제안", "거래명세서 재발행 요청", "정기 방문 인사"];
  var nexts = ["견적서 발송", "샘플 전달", "입금 확인 후 연락", "재방문", "계약서 초안 공유", "", "담당자 회신 대기", ""];
  var out = [];
  for (var i = 0; i < 26; i++) {
    var d = new Date(ACT_TODAY);
    d.setDate(d.getDate() - i * 2 % 40);
    var partner = ACT_PARTNERS[i % ACT_PARTNERS.length];
    var type = ACT_TYPES[i * 3 % ACT_TYPES.length];
    var result = ACT_RESULTS[i * 5 % ACT_RESULTS.length];
    var nd = new Date(d);
    nd.setDate(nd.getDate() + 3 + i % 5);
    out.push({
      id: "AC-" + String(1001 + i).slice(1),
      date: d.toISOString().slice(0, 10),
      time: String(9 + i % 8).padStart(2, "0") + ":" + (i % 2 ? "30" : "00"),
      type: type,
      partner: partner,
      contact: ACT_CONTACTS[partner],
      title: titles[i % titles.length],
      result: result,
      next: nexts[i % nexts.length],
      nextDate: nexts[i % nexts.length] ? nd.toISOString().slice(0, 10) : "",
      mgr: ACT_MGRS[i % ACT_MGRS.length],
      memo: i % 3 === 0 ? "다음 주 재확인 필요" : ""
    });
  }
  return out.sort(function (a, b) {
    return (b.date + b.time).localeCompare(a.date + a.time);
  });
}();
ACT_SEED.length = 0;
var AI = {
  plus: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M12 5v14M5 12h14",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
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
  close: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 6l12 12M18 6l-12 12",
    stroke: "currentColor",
    strokeWidth: "1.8",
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
function TopBar() {
  return React.createElement(CommonTopBar, {
    crumb: "\uD65C\uB3D9"
  });
}
function ActivityModal(_ref) {
  var open = _ref.open,
    initial = _ref.initial,
    onSave = _ref.onSave,
    onDelete = _ref.onDelete,
    onClose = _ref.onClose;
  var blank = {
    date: ACT_TODAY,
    time: "10:00",
    type: "통화",
    partner: "",
    contact: "",
    title: "",
    result: "진행중",
    next: "",
    nextDate: "",
    mgr: ACT_MGRS[0],
    memo: ""
  };
  var _useState = useState(blank),
    _useState2 = _slicedToArray(_useState, 2),
    f = _useState2[0],
    setF = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    err = _useState4[0],
    setErr = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    delAsk = _useState6[0],
    setDelAsk = _useState6[1];
  var wf = useWinFrame("nonamed.activity.entry", 760, open);
  var firstRef = useRef(null);
  useEffect(function () {
    if (open) {
      setF(initial ? _objectSpread(_objectSpread({}, blank), initial) : blank);
      setErr("");
      setDelAsk(false);
      setTimeout(function () {
        return firstRef.current && firstRef.current.focus();
      }, 30);
    }
  }, [open, initial]);
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") {
        if (delAsk) {
          setDelAsk(false);
          return;
        }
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
  var set = function set(k) {
    return function (e) {
      return setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, e && e.target ? e.target.value : e));
      });
    };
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
    onSave(nmWithPCode(_objectSpread(_objectSpread({}, f), {}, {
      partner: f.partner.trim(),
      partnerCode: nmPartnerCode(f.partner.trim()) || initial && initial.partnerCode || "",
      title: f.title.trim()
    })), !!initial);
  };
  var isEdit = !!initial;
  var partnerList = ACT_PARTNERS.filter(function (p) {
    return !f.partner || p.includes(f.partner);
  });
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true"
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal act-modal",
    style: wf.winStyle,
    onSubmit: function onSubmit(e) {
      e.preventDefault();
      submit();
    }
  }, React.createElement(wf.WinResize, null), React.createElement("header", {
    className: "modal-head modal-head-drag",
    onMouseDown: wf.onWinDragDown
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, isEdit ? "활동 수정" : "활동 등록", isEdit ? React.createElement("span", {
    className: "modal-code"
  }, initial.id) : null)), React.createElement("div", {
    className: "modal-head-actions"
  }, React.createElement(wf.WinTools, null), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose,
    "aria-label": "\uB2EB\uAE30"
  }, AI.close))), React.createElement("div", {
    className: "modal-body act-body"
  }, React.createElement("div", {
    className: "act-grid"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC77C\uC790 ", React.createElement("span", {
    className: "req"
  }, "*")), React.createElement(NmDate, {
    ref: firstRef,
    className: "fld-input is-mono",
    value: f.date,
    onChange: set("date")
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC2DC\uAC04"), React.createElement(NmTime, {
    className: "fld-input is-mono",
    value: f.time,
    onChange: set("time")
  })), React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC720\uD615"), React.createElement("div", {
    className: "seg act-seg"
  }, ACT_TYPES.map(function (t) {
    return React.createElement("button", {
      key: t,
      type: "button",
      className: "seg-item ".concat(f.type === t ? "is-on" : ""),
      onClick: function onClick() {
        return setF(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            type: t
          });
        });
      }
    }, t);
  }))), React.createElement("label", {
    className: "fld act-span2"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAC70\uB798\uCC98 ", React.createElement("span", {
    className: "req"
  }, "*")), React.createElement("input", {
    className: "fld-input",
    list: "act-partners",
    value: f.partner,
    onChange: function onChange(e) {
      var v = e.target.value;
      setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          partner: v,
          contact: p.contact || ACT_CONTACTS[v] || ""
        });
      });
    },
    placeholder: "\uAC70\uB798\uCC98\uBA85 \uC785\uB825 \uB610\uB294 \uC120\uD0DD"
  }), React.createElement("datalist", {
    id: "act-partners"
  }, partnerList.map(function (p) {
    return React.createElement("option", {
      key: p,
      value: p
    });
  }))), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uB2F4\uB2F9\uC790(\uC0C1\uB300)"), React.createElement("input", {
    className: "fld-input",
    value: f.contact,
    onChange: set("contact")
  })), React.createElement("label", {
    className: "fld act-span3"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC81C\uBAA9 ", React.createElement("span", {
    className: "req"
  }, "*")), React.createElement("input", {
    className: "fld-input",
    value: f.title,
    onChange: set("title")
  })), React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uACB0\uACFC"), React.createElement("div", {
    className: "seg act-seg"
  }, ACT_RESULTS.map(function (t) {
    return React.createElement("button", {
      key: t,
      type: "button",
      className: "seg-item ".concat(f.result === t ? "is-on" : ""),
      onClick: function onClick() {
        return setF(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            result: t
          });
        });
      }
    }, t);
  }))), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uB2F4\uB2F9"), React.createElement("select", {
    className: "fld-input",
    value: f.mgr,
    onChange: set("mgr")
  }, ACT_MGRS.map(function (m) {
    return React.createElement("option", {
      key: m
    }, m);
  }))), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uB2E4\uC74C \uC77C\uC790"), React.createElement(NmDate, {
    className: "fld-input is-mono",
    value: f.nextDate,
    onChange: set("nextDate")
  })), React.createElement("label", {
    className: "fld act-span3"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uB2E4\uC74C \uC561\uC158"), React.createElement("input", {
    className: "fld-input",
    value: f.next,
    onChange: set("next")
  })), React.createElement("label", {
    className: "fld act-span3"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBA54\uBAA8"), React.createElement("textarea", {
    className: "fld-input act-memo",
    rows: 4,
    value: f.memo,
    onChange: set("memo")
  }))), err ? React.createElement("div", {
    className: "fset-err"
  }, err) : null), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }, isEdit ? React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-danger",
    onClick: function onClick() {
      return setDelAsk(true);
    }
  }, AI.trash, " \uC0AD\uC81C") : null), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onClose
  }, "\uB2EB\uAE30 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "ESC")), React.createElement("button", {
    type: "submit",
    className: "btn-primary"
  }, "\uC800\uC7A5 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))))), React.createElement(ConfirmModal, {
    open: delAsk,
    title: "\uD65C\uB3D9 \uC0AD\uC81C",
    danger: true,
    confirmLabel: "\uC0AD\uC81C",
    message: initial ? "".concat(initial.id, " \u300C").concat(initial.title, "\u300D \uD65C\uB3D9\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "",
    onConfirm: function onConfirm() {
      setDelAsk(false);
      onDelete(initial);
    },
    onClose: function onClose() {
      return setDelAsk(false);
    }
  }));
}
function ActivityTimeline(_ref2) {
  var sel = _ref2.partner,
    acts = _ref2.acts,
    onOpen = _ref2.onOpen,
    onClose = _ref2.onClose;
  var pk = _typeof(sel) === "object" && sel ? sel.key : nmPK({
    partner: sel
  });
  var partner = nmPName(pk, _typeof(sel) === "object" && sel ? sel.name : sel);
  var list = acts.filter(function (a) {
    return nmPK(a) === pk;
  });
  return React.createElement("aside", {
    className: "act-side"
  }, React.createElement("div", {
    className: "act-side-h"
  }, React.createElement("div", null, React.createElement("b", null, partner), React.createElement("span", {
    className: "act-side-sub"
  }, ACT_CONTACTS[partner] || "", " \xB7 ", list.length, "\uAC74")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose,
    "aria-label": "\uB2EB\uAE30"
  }, AI.close)), React.createElement("div", {
    className: "act-tl"
  }, list.map(function (a) {
    return React.createElement("button", {
      key: a.id,
      type: "button",
      className: "act-tl-item",
      onClick: function onClick() {
        return onOpen(a);
      }
    }, React.createElement("span", {
      className: "act-dot t-" + a.type
    }), React.createElement("span", {
      className: "act-tl-date"
    }, a.date, " ", a.time), React.createElement("span", {
      className: "act-tl-title"
    }, React.createElement("span", {
      className: "act-chip t-" + a.type
    }, a.type), a.title), a.next ? React.createElement("span", {
      className: "act-tl-next"
    }, "\u2192 ", a.next, a.nextDate ? " (".concat(a.nextDate, ")") : "") : null);
  }), !list.length ? React.createElement("div", {
    className: "t-empty"
  }, "\uAE30\uB85D\uB41C \uD65C\uB3D9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null));
}
function App() {
  var _ref3 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    _ref3$embedded = _ref3.embedded,
    embedded = _ref3$embedded === void 0 ? false : _ref3$embedded,
    onView = _ref3.onView;
  var cc = useColConfig({
    allColumns: ACT_COLUMNS,
    defaultVisible: ACT_DEFAULT_COLS,
    prefix: "nonamed.activity.v1"
  });
  var displayCols = cc.cfg ? cc.allCols : cc.visibleCols;
  var dragKey = useRef(null);
  var _useState7 = useState(null),
    _useState8 = _slicedToArray(_useState7, 2),
    colPop = _useState8[0],
    setColPop = _useState8[1];
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    addColOpen = _useState0[0],
    setAddColOpen = _useState0[1];
  var _useState1 = useState(null),
    _useState10 = _slicedToArray(_useState1, 2),
    editCol = _useState10[0],
    setEditCol = _useState10[1];
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    saveOpen = _useState12[0],
    setSaveOpen = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    viewPickOpen = _useState14[0],
    setViewPickOpen = _useState14[1];
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    renameCode = _useState16[0],
    setRenameCode = _useState16[1];
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    owCode = _useState18[0],
    setOwCode = _useState18[1];
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    delCode = _useState20[0],
    setDelCode = _useState20[1];
  var _useState21 = useState({}),
    _useState22 = _slicedToArray(_useState21, 2),
    tmpW = _useState22[0],
    setTmpW = _useState22[1];
  var _useState23 = useState(false),
    _useState24 = _slicedToArray(_useState23, 2),
    listResetAsk = _useState24[0],
    setListResetAsk = _useState24[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    listDonePrompt = _useState26[0],
    setListDonePrompt = _useState26[1];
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
    var _up = function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", _up);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", _up);
  };
  var _useState27 = useState(function () {
      try {
        var v = JSON.parse(localStorage.getItem("nonamed.activity.docs.v1"));
        if (!Array.isArray(v)) return [];
        if (!localStorage.getItem("nonamed.activity.seedPurged.v1")) {
          v = v.filter(function (a) {
            return !(ACT_PARTNERS.includes(a.partner) && /^AC-0\d\d$/.test(a.id) && !a.userMade);
          });
          localStorage.setItem("nonamed.activity.seedPurged.v1", "1");
        }
        return v;
      } catch (e) {
        return [];
      }
    }),
    _useState28 = _slicedToArray(_useState27, 2),
    acts = _useState28[0],
    setActs = _useState28[1];
  useEffect(function () {
    try {
      localStorage.setItem("nonamed.activity.docs.v1", JSON.stringify(acts));
    } catch (e) {}
  }, [acts]);
  var _useState29 = useState(""),
    _useState30 = _slicedToArray(_useState29, 2),
    query = _useState30[0],
    setQuery = _useState30[1];
  var qIn = useNmQueryInput(query, setQuery);
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    searchOpen = _useState32[0],
    setSearchOpen = _useState32[1];
  var _useState33 = useState({}),
    _useState34 = _slicedToArray(_useState33, 2),
    cond = _useState34[0],
    setCond = _useState34[1];
  var _useState35 = useState({}),
    _useState36 = _slicedToArray(_useState35, 2),
    dcond = _useState36[0],
    setDcond = _useState36[1];
  useEffect(function () {
    if (searchOpen) setDcond(cond);
  }, [searchOpen]);
  var _useState37 = useState(function () {
      return new Set();
    }),
    _useState38 = _slicedToArray(_useState37, 2),
    checked = _useState38[0],
    setChecked = _useState38[1];
  var _useState39 = useState(false),
    _useState40 = _slicedToArray(_useState39, 2),
    modalOpen = _useState40[0],
    setModalOpen = _useState40[1];
  var _useState41 = useState(null),
    _useState42 = _slicedToArray(_useState41, 2),
    editing = _useState42[0],
    setEditing = _useState42[1];
  var _useState43 = useState(null),
    _useState44 = _slicedToArray(_useState43, 2),
    sidePartner = _useState44[0],
    setSidePartner = _useState44[1];
  var _useState45 = useState("이번 달"),
    _useState46 = _slicedToArray(_useState45, 2),
    period = _useState46[0],
    setPeriod = _useState46[1];
  var PERIODS = ["기본", "금일", "이번주", "이번 달", "최근 3개월"];
  var _useState47 = useState(function () {
      return {
        from: ACT_TODAY.slice(0, 8) + "01",
        to: ACT_TODAY
      };
    }),
    _useState48 = _slicedToArray(_useState47, 2),
    range = _useState48[0],
    setRange = _useState48[1];
  var _useState49 = useState(false),
    _useState50 = _slicedToArray(_useState49, 2),
    pdOpen = _useState50[0],
    setPdOpen = _useState50[1];
  var _useState51 = useState(function () {
      return {
        from: ACT_TODAY.slice(0, 8) + "01",
        to: ACT_TODAY
      };
    }),
    _useState52 = _slicedToArray(_useState51, 2),
    draft = _useState52[0],
    setDraft = _useState52[1];
  var pickPeriod = function pickPeriod(p) {
    setPeriod(p);
    if (p === "기본") return;
    var t = new Date(ACT_TODAY);
    var from = ACT_TODAY,
      to = ACT_TODAY;
    if (p === "이번주") {
      var d = new Date(t);
      var dow = (d.getDay() + 6) % 7;
      d.setDate(d.getDate() - dow);
      from = d.toISOString().slice(0, 10);
      var e = new Date(d);
      e.setDate(e.getDate() + 6);
      to = e.toISOString().slice(0, 10);
    } else if (p === "이번 달") {
      from = ACT_TODAY.slice(0, 8) + "01";
      to = ACT_TODAY;
    } else if (p === "최근 3개월") {
      var _d = new Date(t);
      _d.setMonth(_d.getMonth() - 3);
      from = _d.toISOString().slice(0, 10);
    }
    setRange({
      from: from,
      to: to
    });
    setDraft({
      from: from,
      to: to
    });
  };
  var searchFields = [{
    key: "partner",
    label: "거래처"
  }, {
    key: "type",
    label: "유형"
  }, {
    key: "result",
    label: "결과"
  }, {
    key: "mgr",
    label: "담당"
  }, {
    key: "title",
    label: "제목"
  }, {
    key: "contact",
    label: "담당자(상대)"
  }];
  var filtered = useMemo(function () {
    var has = function has(v, s) {
      return !String(v || "").trim() || (s || "").toLowerCase().includes(String(v).trim().toLowerCase());
    };
    return acts.filter(function (a) {
      if (range.from && a.date < range.from) return false;
      if (range.to && a.date > range.to) return false;
      for (var _i = 0, _searchFields = searchFields; _i < _searchFields.length; _i++) {
        var f = _searchFields[_i];
        if (cond[f.key] && !has(cond[f.key], a[f.key])) return false;
      }
      if (!query.trim()) return true;
      return nmSearchRow(a, cc.visibleCols, query, function (r, c) {
        return c.isCustom ? calcFlatCol(c.def, r, ACT_COLUMNS) : r[c.key];
      });
    });
  }, [acts, query, cond, range, cc.visibleCols]);
  var pg = useNmPage(filtered, JSON.stringify([query, cond, range, period]));
  var dueSoon = useMemo(function () {
    return acts.filter(function (a) {
      return a.nextDate && a.result !== "완료" && a.nextDate >= ACT_TODAY;
    }).sort(function (a, b) {
      return a.nextDate.localeCompare(b.nextDate);
    }).slice(0, 5);
  }, [acts]);
  var toggle = function toggle(id) {
    return setChecked(function (prev) {
      var n = new Set(prev);
      if (n.has(id)) n.delete(id);else n.add(id);
      return n;
    });
  };
  var allChecked = filtered.length > 0 && checked.size === filtered.length;
  var toggleAll = function toggleAll() {
    return setChecked(allChecked ? new Set() : new Set(filtered.map(function (a) {
      return a.id;
    })));
  };
  var openNew = function openNew() {
    if (cc.cfg) return;
    setEditing(null);
    setModalOpen(true);
  };
  var openEdit = function openEdit(a) {
    if (cc.cfg) return;
    setEditing(a);
    setModalOpen(true);
  };
  var cfgRef = useRef(false);
  cfgRef.current = cc.cfg;
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "F2" && !modalOpen && !cfgRef.current && !document.querySelector(".modal-root")) {
        e.preventDefault();
        openNew();
      }
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  }, [modalOpen]);
  useHotkeys({
    F9: function F9() {
      if (!cc.cfg) setSearchOpen(true);
    },
    F10: function F10() {
      if (cc.cfg) finishListCfg();else enterListCfg();
    },
    F8: function F8() {
      setPeriod("기본");
      setRange(draft);
    }
  });
  var handleSave = function handleSave(form, isEdit) {
    if (isEdit) {
      setActs(function (prev) {
        return prev.map(function (a) {
          return a.id === editing.id ? stampSaved(_objectSpread(_objectSpread({}, a), form)) : a;
        });
      });
      showToast("".concat(editing.id, " \uD65C\uB3D9\uC744 \uC218\uC815\uD588\uC2B5\uB2C8\uB2E4"));
    } else {
      var n = acts.reduce(function (m, a) {
        var k = parseInt(String(a.id).replace(/\D/g, ""), 10);
        return isNaN(k) ? m : Math.max(m, k);
      }, 0) + 1;
      var id = "AC-" + String(n).padStart(3, "0");
      setActs(function (prev) {
        return [stampSaved(_objectSpread(_objectSpread({
          id: id
        }, form), {}, {
          userMade: true
        }))].concat(_toConsumableArray(prev));
      });
      showToast("\uD65C\uB3D9 ".concat(id, " \uB97C \uB4F1\uB85D\uD588\uC2B5\uB2C8\uB2E4"));
    }
    setModalOpen(false);
  };
  var handleDelete = function handleDelete(a) {
    setActs(function (prev) {
      return prev.filter(function (x) {
        return x.id !== a.id;
      });
    });
    setModalOpen(false);
    showToast("".concat(a.id, " \uD65C\uB3D9\uC744 \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4"));
  };
  var allPartners = useMemo(function () {
    var tbl = readPartnerList().filter(function (p) {
      return !p.stopped;
    }).map(function (p) {
      return p.name;
    });
    return _toConsumableArray(new Set(localStorage.getItem(NM_LIST_KEY.거래처) != null ? tbl : ACT_PARTNERS)).filter(Boolean);
  }, [acts]);
  var handleBulkDelete = function () {
    var _handleBulkDelete = _asyncToGenerator(_regenerator().m(function _callee() {
      var _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _t = !checked.size;
            if (_t) {
              _context.n = 2;
              break;
            }
            _context.n = 1;
            return nmConfirm({
              title: "선택 삭제",
              message: "\uC120\uD0DD\uD55C ".concat(checked.size, "\uAC74\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4"),
              confirmLabel: "삭제",
              danger: true
            });
          case 1:
            _t = !_context.v;
          case 2:
            if (!_t) {
              _context.n = 3;
              break;
            }
            return _context.a(2);
          case 3:
            setActs(function (prev) {
              return prev.filter(function (a) {
                return !checked.has(a.id);
              });
            });
            setChecked(new Set());
            showToast("선택한 활동을 삭제했습니다");
          case 4:
            return _context.a(2);
        }
      }, _callee);
    }));
    function handleBulkDelete() {
      return _handleBulkDelete.apply(this, arguments);
    }
    return handleBulkDelete;
  }();
  var exportExcel = function exportExcel() {
    var cols = cc.visibleCols;
    nmExcel("\uD65C\uB3D9\uBAA9\uB85D_".concat(ACT_TODAY), cols.map(function (c) {
      return c.label;
    }), filtered.map(function (a) {
      return cols.map(function (c) {
        return c.isCustom ? calcFlatCol(c.def, a, ACT_COLUMNS) : a[c.key];
      });
    }));
    showToast("\uD65C\uB3D9 ".concat(filtered.length, "\uAC74\uC744 \uB0B4\uB824\uBC1B\uC558\uC2B5\uB2C8\uB2E4"));
  };
  var cell = function cell(c, a, idx) {
    if (c.isCustom && (c.def.source === "순번" || c.def.slot === "순번")) return React.createElement("span", {
      className: "tc-val is-mono"
    }, idx + 1);
    if (c.isCustom) return React.createElement("span", {
      className: "tc-val"
    }, calcFlatCol(c.def, a, ACT_COLUMNS) || "");
    var v = a[c.key];
    if (c.key === "type") return React.createElement("span", {
      className: "act-chip t-" + v
    }, v);
    if (c.key === "result") return React.createElement("span", {
      className: "act-chip r-" + v
    }, v);
    if (c.key === "partner") return React.createElement("button", {
      type: "button",
      className: "act-partner-link",
      onClick: function onClick(e) {
        e.stopPropagation();
        setSidePartner({
          key: nmPK(a),
          name: v
        });
      }
    }, v);
    if (c.kind === "mono") return React.createElement("span", {
      className: "tc-val is-mono"
    }, v || "");
    return React.createElement("span", {
      className: "tc-val " + (c.kind === "muted" ? "is-muted" : "")
    }, v || "");
  };
  return React.createElement("div", {
    className: "layout" + (embedded ? " is-embedded" : "")
  }, embedded ? null : React.createElement(Sidebar, {
    active: "activity"
  }), React.createElement("div", {
    className: "main"
  }, embedded ? null : React.createElement(TopBar, null), modalOpen ? React.createElement(ActEntryScreen, {
    key: editing ? editing.id : "new",
    initial: editing,
    partners: allPartners,
    contacts: ACT_CONTACTS,
    activities: acts,
    onSave: handleSave,
    onDelete: handleDelete,
    onClose: function onClose() {
      return setModalOpen(false);
    }
  }) : null, React.createElement("div", {
    className: "content ".concat(cc.cfg ? "is-cfg-mode" : "")
  }, React.createElement("header", {
    className: "page-head"
  }, React.createElement("div", {
    className: "page-head-l"
  }, React.createElement("h1", {
    className: "page-title"
  }, embedded ? "거래처" : "활동"), React.createElement("button", {
    type: "button",
    className: "btn-primary title-add",
    disabled: cc.cfg,
    onClick: openNew
  }, AI.plus, " \uC2E0\uADDC ", React.createElement("kbd", {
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
    }, av ? React.createElement(React.Fragment, null, React.createElement("span", {
      className: "active-view-code"
    }, av.code), React.createElement("span", {
      className: "active-view-name"
    }, av.name)) : React.createElement("span", {
      className: "active-view-name"
    }, "\uD654\uBA74 \uC120\uD0DD"), React.createElement("span", {
      className: "active-view-caret"
    }, AI.chevron)), viewPickOpen ? React.createElement(React.Fragment, null, React.createElement("div", {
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
    onClick: exportExcel
  }, AI.download, " excel"))), embedded ? React.createElement("div", {
    className: "view-row"
  }, React.createElement("div", {
    className: "view-tabs"
  }, ["거래처", "계좌", "사원", "활동"].map(function (v) {
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "view-tab ".concat(v === "활동" ? "is-on" : "", " ").concat(cc.cfg ? "is-disabled" : ""),
      disabled: cc.cfg,
      onClick: function onClick() {
        if (!cc.cfg && onView) onView(v);
      }
    }, v);
  }))) : null, dueSoon.length ? React.createElement("div", {
    className: "act-due"
  }, React.createElement("span", {
    className: "act-due-h"
  }, "\uB2E4\uC74C \uC561\uC158"), dueSoon.map(function (a) {
    return React.createElement("button", {
      key: a.id,
      type: "button",
      className: "act-due-item " + (a.nextDate === ACT_TODAY ? "is-today" : ""),
      onClick: function onClick() {
        return openEdit(a);
      }
    }, React.createElement("span", {
      className: "is-mono"
    }, a.nextDate.slice(5)), React.createElement("b", null, a.partner), a.next);
  })) : null, React.createElement("div", {
    className: "toolbar tb-one"
  }, React.createElement("div", {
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
  }, PERIODS.map(function (p) {
    return React.createElement("button", {
      key: p,
      type: "button",
      className: "seg-item ".concat(period === p ? "is-on" : ""),
      onClick: function onClick() {
        return pickPeriod(p);
      }
    }, p);
  })), React.createElement("div", {
    className: "sp-range"
  }, React.createElement(NmDate, {
    className: "fld-input is-mono sp-date",
    value: draft.from,
    onChange: function onChange(e) {
      return setDraft(function (r) {
        return _objectSpread(_objectSpread({}, r), {}, {
          from: e.target.value
        });
      });
    }
  }), React.createElement("span", {
    className: "sp-tilde"
  }, "~"), React.createElement(NmDate, {
    className: "fld-input is-mono sp-date",
    value: draft.to,
    onChange: function onChange(e) {
      return setDraft(function (r) {
        return _objectSpread(_objectSpread({}, r), {}, {
          to: e.target.value
        });
      });
    }
  }), React.createElement("button", {
    type: "button",
    className: "btn-primary sp-apply",
    onClick: function onClick() {
      setPeriod("기본");
      setRange(draft);
      setPdOpen(false);
    }
  }, "\uC870\uD68C ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))))) : null), React.createElement("div", {
    className: "list-search"
  }, React.createElement("span", {
    className: "ls-icon"
  }, AI.search), React.createElement("input", {
    type: "text",
    value: qIn.value,
    onChange: qIn.onChange,
    onKeyDown: qIn.onKeyDown,
    placeholder: nmSearchHint(cc.visibleCols)
  })), React.createElement("div", {
    className: "tb-meta"
  }, checked.size > 0 ? React.createElement(React.Fragment, null, React.createElement("span", {
    className: "tb-sel"
  }, checked.size, "\uAC1C \uC120\uD0DD\uB428"), React.createElement("button", {
    type: "button",
    className: "btn-ghost btn-danger btn-sm",
    onClick: handleBulkDelete
  }, AI.trash, " \uC120\uD0DD \uC0AD\uC81C")) : null), React.createElement("button", {
    type: "button",
    className: "period-search",
    disabled: cc.cfg,
    onClick: function onClick() {
      if (!cc.cfg) setSearchOpen(true);
    }
  }, AI.search, " \uC870\uAC74 \uAC80\uC0C9"), React.createElement("div", {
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
  })), React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: pg.setPage,
    pos: "is-top"
  }), React.createElement("div", {
    className: "act-split " + (sidePartner ? "has-side" : "")
  }, React.createElement("div", {
    className: "table-card",
    style: {
      "--cols-template": "84px " + displayCols.map(function (c) {
        return cc.cfg && c.hidden ? "110px" : tmpW[c.key] ? tmpW[c.key] + "px" : String(c.width).replace(/minmax\(\s*([\d.]+px)\s*,[^)]*\)/, "$1");
      }).join(" "),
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
  }, allChecked ? AI.check : null)), displayCols.map(function (c) {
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
  })), filtered.length === 0 ? React.createElement("div", {
    className: "t-empty"
  }, "\uC870\uAC74\uC5D0 \uB9DE\uB294 \uD65C\uB3D9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4 ", React.createElement("button", {
    type: "button",
    className: "btn-link",
    onClick: function onClick() {
      setQuery("");
      setCond({});
      pickPeriod("최근 3개월");
    }
  }, "\uD544\uD130 \uCD08\uAE30\uD654")) : null, pg.paged.map(function (a, idx0) {
    var idx = pg.offset + idx0;
    var on = checked.has(a.id);
    return React.createElement("div", {
      key: a.id,
      role: "button",
      tabIndex: 0,
      className: "t-row ".concat(on ? "is-checked" : "", " ").concat(isRecent(a) ? "row-new" : ""),
      onClick: function onClick() {
        return openEdit(a);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          openEdit(a);
        }
      }
    }, React.createElement("div", {
      className: "tc-check",
      onClick: function onClick(e) {
        e.stopPropagation();
        toggle(a.id);
      }
    }, React.createElement("button", {
      type: "button",
      className: "cbx ".concat(on ? "is-on" : "", " ").concat(isRecent(a) ? "cbx-new" : ""),
      "aria-label": "\uC120\uD0DD"
    }, on ? AI.check : null), isRecent(a) ? React.createElement("span", {
      className: "new-flag",
      title: "\uC624\uB298 \uC785\uB825\xB7\uC218\uC815\uD55C \uAC74"
    }, "\uCD5C\uADFC\uC791\uC131") : null), displayCols.map(function (c) {
      return React.createElement("div", {
        key: c.key,
        className: "tc tc-".concat(c.key, " ck-").concat(c.kind, " ").concat(cc.cfg && c.hidden ? "is-colhidden" : "")
      }, cell(c, a, idx));
    }));
  }))), sidePartner ? React.createElement(ActivityTimeline, {
    partner: sidePartner,
    acts: acts,
    onOpen: openEdit,
    onClose: function onClose() {
      return setSidePartner(null);
    }
  }) : null), React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: pg.setPage,
    pos: "is-bot"
  }))), listDonePrompt ? function () {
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
    scope: "\uD65C\uB3D9",
    baseKeys: ACT_BASE_KEYS,
    srcGroups: ACT_SRC_GROUPS,
    activeSlots: [],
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
  }), React.createElement(FlatAddColModal, {
    open: !!editCol,
    initial: editCol,
    baseColumns: ACT_COLUMNS,
    onAdd: function onAdd(c) {
      if (editCol._base) cc.renameCol(editCol.key, c.label);else cc.updateCustom(editCol.key, c);
      setEditCol(null);
    },
    onClose: function onClose() {
      return setEditCol(null);
    }
  }), React.createElement(SearchCondModal, {
    open: searchOpen,
    prefix: "activity",
    sub: "\uAC70\uB798\uCC98\xB7\uC720\uD615\xB7\uACB0\uACFC\xB7\uB2F4\uB2F9\xB7\uC81C\uBAA9\uC73C\uB85C \uAC80\uC0C9\uD569\uB2C8\uB2E4.",
    fields: searchFields.map(function (f) {
      return {
        key: f.key,
        label: f.label,
        node: React.createElement("label", {
          className: "fld",
          key: f.key
        }, React.createElement("span", {
          className: "fld-label"
        }, f.label), f.key === "type" || f.key === "result" ? React.createElement("select", {
          className: "fld-input",
          value: dcond[f.key] || "",
          onChange: function onChange(e) {
            return setDcond(function (c) {
              return _objectSpread(_objectSpread({}, c), {}, _defineProperty({}, f.key, e.target.value));
            });
          }
        }, React.createElement("option", {
          value: ""
        }, "\uC804\uCCB4"), (f.key === "type" ? ACT_TYPES : ACT_RESULTS).map(function (o) {
          return React.createElement("option", {
            key: o
          }, o);
        })) : React.createElement("input", {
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
      return v ? "".concat(v.code, " \"").concat(v.name, "\" \uD654\uBA74\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?") : "";
    }(),
    onConfirm: function onConfirm() {
      cc.deleteView(delCode);
      setDelCode(null);
    },
    onClose: function onClose() {
      return setDelCode(null);
    }
  }));
}
var ACT_CSS = "\n.act-sp{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:10px 14px; }\n.tb-one{ flex-wrap:wrap; }\n.tb-one .list-search{ flex:1; min-width:200px; }\n.tb-one .period-search{ margin-left:0; }\n.tb-break{ flex-basis:100%; height:0; margin:-5px 0; }\n.tb-one .sc-chips{ font-size:12px; }\n.pd-wrap{ position:relative; }\n.pd-btn{ appearance:none; cursor:pointer; display:inline-flex; align-items:center; gap:8px; height:36px; padding:0 12px; border:1px solid var(--line); border-radius:10px; background:var(--card); color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; white-space:nowrap; }\n.pd-btn:hover, .pd-btn.is-on{ border-color:var(--ink-3); }\n.pd-name{ font-weight:600; }\n.pd-range{ color:var(--ink-2); font-variant-numeric:tabular-nums; }\n.pd-pop{ position:absolute; top:42px; left:0; z-index:41; width:max-content; background:var(--card); border:1px solid var(--line); border-radius:14px; box-shadow:0 18px 44px -16px rgba(0,0,0,.28); padding:12px; display:flex; flex-direction:column; gap:10px; align-items:flex-start; }\n.pd-pop .sp-range{ flex-wrap:nowrap; }\n.pd-pop .sp-apply{ white-space:nowrap; }\n@media (max-width:760px){ .pd-pop{ width:auto; max-width:calc(100vw - 48px); } .pd-pop .sp-range{ flex-wrap:wrap; } .pd-pop .seg{ max-width:100%; overflow-x:auto; } .pd-pop .seg-item{ white-space:nowrap; flex:none; } .pd-pop .sp-date{ width:140px; } }\n.sp-range{ display:flex; align-items:center; gap:8px; } .sp-date{ width:150px; padding:7px 10px; } .sp-tilde{ color:var(--ink-3); } .sp-apply{ height:34px; padding:0 14px; }\n.sp-meta{ margin-left:auto; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); } .sp-meta b{ color:var(--ink); }\n.seg{ display:inline-flex; gap:2px; background:var(--bg-2); border-radius:10px; padding:3px; }\n.seg-item{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-2); font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:6px 12px; border-radius:8px; }\n.seg-item.is-on{ background:var(--card); color:var(--ink); box-shadow:0 1px 2px rgba(17,17,17,.08); }\n.act-due{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; padding:8px 12px; border:1px dashed var(--line); border-radius:12px; background:color-mix(in oklab, var(--accent-soft) 45%, transparent); }\n.act-due-h{ font:700 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); margin-right:4px; }\n.act-due-item{ display:inline-flex; align-items:center; gap:6px; border:1px solid var(--line); background:var(--card); border-radius:999px; padding:4px 10px 4px 8px; font:500 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); cursor:pointer; white-space:nowrap; }\n.act-due-item > *{ white-space:nowrap; }\n.act-sp .seg-item{ white-space:nowrap; }\n.act-due-item b{ color:var(--ink); font-weight:600; } .act-due-item .is-mono{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; color:var(--ink-3); }\n.act-due-item.is-today{ border-color:var(--accent); } .act-due-item:hover{ background:var(--card-2); }\n.act-chip{ display:inline-flex; align-items:center; padding:2px 8px; border-radius:999px; font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; background:var(--bg-2); color:var(--ink-2); white-space:nowrap; }\n.act-chip.t-\uD1B5\uD654{ background:color-mix(in oklab, oklch(0.7 0.12 230) 20%, transparent); color:oklch(0.42 0.12 230); }\n.act-chip.t-\uBC29\uBB38{ background:color-mix(in oklab, var(--good) 20%, transparent); color:oklch(0.4 0.12 150); }\n.act-chip.t-\uBBF8\uD305{ background:color-mix(in oklab, oklch(0.7 0.14 300) 20%, transparent); color:oklch(0.42 0.14 300); }\n.act-chip.t-\uBA54\uBAA8{ background:var(--bg-2); color:var(--ink-2); }\n.act-chip.t-\uC774\uBA54\uC77C{ background:color-mix(in oklab, var(--warn) 24%, transparent); color:oklch(0.45 0.12 75); }\n.act-chip.r-\uC644\uB8CC{ background:color-mix(in oklab, var(--good) 18%, transparent); color:oklch(0.4 0.12 150); }\n.act-chip.r-\uC9C4\uD589\uC911{ background:color-mix(in oklab, var(--accent) 18%, transparent); color:var(--accent-ink); }\n.act-chip.r-\uC7AC\uC5F0\uB77D{ background:color-mix(in oklab, var(--warn) 24%, transparent); color:oklch(0.45 0.12 75); }\n.act-chip.r-\uBCF4\uB958{ background:var(--bg-2); color:var(--ink-3); }\n.act-partner-link{ appearance:none; border:0; background:transparent; padding:0; font:600 13.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; text-decoration:underline dotted transparent; text-underline-offset:3px; }\n.act-partner-link:hover{ text-decoration-color:var(--accent); color:var(--accent-ink); }\n.act-split{ display:grid; grid-template-columns:minmax(0,1fr); gap:14px; align-items:start; }\n.act-split.has-side{ grid-template-columns:minmax(0,1fr) 340px; }\n.act-split .table-card{ min-width:0; width:auto; max-width:100%; overflow:auto; }\n.act-side{ position:sticky; top:84px; background:var(--card); border:1px solid var(--line); border-radius:14px; display:flex; flex-direction:column; max-height:calc(100vh - 120px); }\n.act-side-h{ display:flex; align-items:flex-start; justify-content:space-between; gap:10px; padding:14px 14px 10px; border-bottom:1px solid var(--line-soft); }\n.act-side-h b{ font:700 15px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); display:block; } .act-side-sub{ font:400 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.act-tl{ overflow:auto; padding:10px 14px 14px; display:flex; flex-direction:column; gap:2px; }\n.act-tl-item{ position:relative; display:flex; flex-direction:column; align-items:flex-start; gap:4px; text-align:left; padding:10px 10px 10px 26px; border:0; background:transparent; border-radius:10px; cursor:pointer; }\n.act-tl-item:hover{ background:var(--card-2); }\n.act-tl-item::before{ content:\"\"; position:absolute; left:11px; top:0; bottom:0; width:2px; background:var(--line-soft); }\n.act-dot{ position:absolute; left:7px; top:14px; width:10px; height:10px; border-radius:50%; background:var(--ink-3); border:2px solid var(--card); box-shadow:0 0 0 1px var(--line); }\n.act-dot.t-\uD1B5\uD654{ background:oklch(0.6 0.12 230); } .act-dot.t-\uBC29\uBB38{ background:var(--good); } .act-dot.t-\uBBF8\uD305{ background:oklch(0.6 0.14 300); } .act-dot.t-\uC774\uBA54\uC77C{ background:var(--warn); }\n.act-tl-date{ font:500 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.act-tl-title{ display:flex; align-items:center; gap:6px; font:600 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.act-tl-next{ font:400 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); }\n.act-modal{ display:flex; flex-direction:column; max-height:calc(100vh - 60px); }\n.act-body{ overflow:auto; flex:1 1 auto; min-height:0; }\n.act-grid{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:14px 16px; }\n.act-span2{ grid-column:span 2; } .act-span3{ grid-column:1 / -1; }\n.act-seg .seg-item{ flex:1; padding:6px 8px; }\n.act-memo{ resize:vertical; min-height:88px; font-family:inherit; line-height:1.5; }\n.modal-code{ margin-left:10px; font:500 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.modal-head-drag{ cursor:move; user-select:none; }\n.tc-val.is-muted{ color:var(--ink-3); }\n@media (max-width: 900px){ .act-split.has-side{ grid-template-columns:minmax(0,1fr); } .act-side{ position:static; max-height:none; } .act-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } .act-span2{ grid-column:1 / -1; } }\n";
(function () {
  var st = document.createElement("style");
  st.id = "activity-css";
  st.textContent = ACT_CSS + '.layout.is-embedded{display:block;min-height:0}.layout.is-embedded .main{margin:0;min-height:0}.view-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.view-tabs{display:inline-flex;gap:4px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:4px;align-self:flex-start}.view-tab{appearance:none;cursor:pointer;border:0;background:transparent;font:600 14px Inter,"Noto Sans KR",sans-serif;color:var(--ink-2);padding:9px 22px;border-radius:9px}.view-tab:hover{color:var(--ink)}.view-tab.is-on{background:var(--ink);color:var(--card)}.view-tab.is-disabled{opacity:.4;cursor:not-allowed}';
  document.head.appendChild(st);
})();
window.ActivityApp = App;
if (!window.__ACT_NO_MOUNT) ReactDOM.createRoot(document.getElementById("app")).render(React.createElement(App, null));