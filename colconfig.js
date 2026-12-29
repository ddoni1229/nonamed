"use strict";

function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _createForOfIteratorHelper(e, t) { var _n2 = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n2) { if (Array.isArray(e) || (_n2 = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n2 && (e = _n2); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n2 = _n2.call(e); }, n: function n() { u = !0; var r = _n2.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u && null != _n2.return) { var r = _n2.return(); if (Object(r) !== r) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSpread(a, e, l) { return a.apply(e, l); }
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
function nextAutoCode(pattern, used, len) {
  var pat = String(pattern || "").trim();
  if (!pat) {
    var _L = len || 5;
    var nums = (used || []).map(function (v) {
      return String(v);
    }).filter(function (v) {
      return /^\d+$/.test(v);
    }).map(Number);
    var n = nums.length ? Math.max.apply(Math, _toConsumableArray(nums)) + 1 : 1;
    return String(Math.min(n, Math.pow(10, _L) - 1)).padStart(_L, "0");
  }
  var m = pat.match(/^(.*?)(\d+)([^\d]*)$/);
  if (!m) return pat;
  var head = m[1],
    digits = m[2],
    tail = m[3],
    L = digits.length;
  var esc = function esc(x) {
    return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  };
  var re = new RegExp("^" + esc(head) + "(\\d{" + L + "})" + esc(tail) + "$");
  var maxN = null;
  (used || []).forEach(function (v) {
    var mm = re.exec(String(v || ""));
    if (mm) {
      var _n = Number(mm[1]);
      if (maxN == null || _n > maxN) maxN = _n;
    }
  });
  var next = maxN == null ? Math.max(1, Number(digits)) : maxN + 1;
  return head + String(Math.min(next, Math.pow(10, L) - 1)).padStart(L, "0") + tail;
}
window.nextAutoCode = nextAutoCode;
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef,
  useMemo = _React.useMemo;
var CC_I = {
  close: React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("path", {
    d: "M6 6l12 12M18 6l-12 12",
    stroke: "currentColor",
    strokeWidth: "1.8",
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
  }))
};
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
function ColFieldSettingsModal(_ref) {
  var open = _ref.open,
    initial = _ref.initial,
    onSave = _ref.onSave,
    onClose = _ref.onClose;
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    label = _useState2[0],
    setLabel = _useState2[1];
  var _useState3 = useState(true),
    _useState4 = _slicedToArray(_useState3, 2),
    inputable = _useState4[0],
    setInputable = _useState4[1];
  var _useState5 = useState(true),
    _useState6 = _slicedToArray(_useState5, 2),
    editable = _useState6[0],
    setEditable = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    required = _useState8[0],
    setRequired = _useState8[1];
  var inputRef = useRef(null);
  useEffect(function () {
    if (open && initial) {
      setLabel(initial.label || "");
      setInputable(initial.inputable !== false);
      setEditable(initial.editable !== false);
      setRequired(!!initial.required);
      setTimeout(function () {
        return inputRef.current && inputRef.current.focus();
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
    if (!label.trim()) return;
    onSave({
      label: label.trim(),
      inputable: inputable,
      editable: editable,
      required: required
    });
  };
  var cfsRow = function cfsRow(on, set, t, d) {
    return React.createElement("button", {
      type: "button",
      className: "cfs-row ".concat(on ? "is-on" : ""),
      onClick: function onClick() {
        return set(!on);
      }
    }, React.createElement("span", {
      className: "cfs-check"
    }, on ? CC_I.check : null), React.createElement("span", {
      className: "cfs-txt"
    }, React.createElement("b", null, t), React.createElement("span", null, d)));
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 93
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
  }, "\uC5F4 \uC124\uC815")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, CC_I.close)), React.createElement("div", {
    className: "ni-body"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC5F4 \uC774\uB984 ", React.createElement("span", {
    className: "req"
  }, "*")), React.createElement("input", {
    ref: inputRef,
    className: "fld-input",
    value: label,
    onChange: function onChange(e) {
      return setLabel(e.target.value);
    },
    placeholder: "\uC5F4 \uC774\uB984"
  })), React.createElement("div", {
    className: "cfs-rows"
  }, cfsRow(inputable, setInputable, "입력 가능", "이 열에 값을 입력할 수 있습니다"), cfsRow(editable, setEditable, "수정 가능", "채워진 값을 바꿀 수 있습니다"), cfsRow(required, setRequired, "필수", "비어 있으면 붉게 표시됩니다"))), React.createElement("footer", {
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
function useWinFrame(baseKey) {
  var defaultWidth = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 860;
  var open = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  var WK = baseKey + ".winW",
    PK = baseKey + ".winPos",
    LK = baseKey + ".winLock";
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
      return JSON.parse(localStorage.getItem(PK));
    } catch (e) {
      return null;
    }
  };
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    winLocked = _useState0[0],
    setWinLocked = _useState0[1];
  var _useState1 = useState(function () {
      var v = readNum(WK);
      return v == null ? defaultWidth : v;
    }),
    _useState10 = _slicedToArray(_useState1, 2),
    width = _useState10[0],
    setWidth = _useState10[1];
  var _useState11 = useState(function () {
      return readPos() || {
        x: 0,
        y: 0
      };
    }),
    _useState12 = _slicedToArray(_useState11, 2),
    winPos = _useState12[0],
    setWinPos = _useState12[1];
  var resizing = useRef(null);
  var saveWin = function saveWin(w, p) {
    try {
      localStorage.setItem(WK, String(w));
      localStorage.setItem(PK, JSON.stringify(p));
      localStorage.setItem(LK, "1");
    } catch (e) {}
  };
  useEffect(function () {
    if (!open) return;
    setWinLocked(false);
    var sw = readNum(WK);
    setWidth(sw == null ? defaultWidth : sw);
    setWinPos(readPos() || {
      x: 0,
      y: 0
    });
  }, [open]);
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
      setWidth(Math.max(480, resizing.current.sw + (e.clientX - resizing.current.sx) * 2));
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
  var isPhone = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
  var winStyle = isPhone ? {
    width: "100%",
    maxWidth: "100%"
  } : {
    width: "min(".concat(width, "px, 100%)"),
    maxWidth: "100%",
    transform: winPos.x || winPos.y ? "translate(".concat(winPos.x, "px, ").concat(winPos.y, "px)") : undefined
  };
  var resetWin = function resetWin() {
    try {
      localStorage.removeItem(WK);
      localStorage.removeItem(PK);
      localStorage.removeItem(LK);
    } catch (e) {}
    setWidth(defaultWidth);
    setWinPos({
      x: 0,
      y: 0
    });
    setWinLocked(false);
  };
  var WinResize = function WinResize() {
    return React.createElement("span", {
      className: "entry-resize",
      onMouseDown: onResizeDown,
      title: "\uB108\uBE44 \uC870\uC808"
    });
  };
  var WinTools = function WinTools() {
    return React.createElement("div", {
      className: "win-tools"
    }, React.createElement("button", {
      type: "button",
      className: "win-tool ".concat(winLocked ? "is-on" : ""),
      title: "\uB4DC\uB798\uADF8\uB85C \uCC3D \uC774\uB3D9 / \uBAA8\uC11C\uB9AC\uB85C \uD06C\uAE30 \uC870\uC808 \xB7 \uD074\uB9AD\uD558\uBA74 \uD604\uC7AC \uC704\uCE58\xB7\uD06C\uAE30 \uACE0\uC815(\uC800\uC7A5)",
      onMouseDown: onWinBtnDown
    }, "\u26F6"));
  };
  return {
    width: width,
    winPos: winPos,
    winLocked: winLocked,
    winStyle: winStyle,
    resetWin: resetWin,
    onWinDragDown: onWinDragDown,
    onWinBtnDown: onWinBtnDown,
    onResizeDown: onResizeDown,
    WinTools: WinTools,
    WinResize: WinResize
  };
}
function ConfirmModal(_ref2) {
  var open = _ref2.open,
    _ref2$title = _ref2.title,
    title = _ref2$title === void 0 ? "확인" : _ref2$title,
    message = _ref2.message,
    _ref2$confirmLabel = _ref2.confirmLabel,
    confirmLabel = _ref2$confirmLabel === void 0 ? "확인" : _ref2$confirmLabel,
    extraLabel = _ref2.extraLabel,
    onExtra = _ref2.onExtra,
    danger = _ref2.danger,
    onConfirm = _ref2.onConfirm,
    onClose = _ref2.onClose;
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
  }, "\uCDE8\uC18C"), extraLabel ? React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onExtra
  }, extraLabel) : null, React.createElement("button", {
    type: "button",
    className: "btn-primary ".concat(danger ? "btn-danger" : ""),
    onClick: onConfirm
  }, confirmLabel, /^저장/.test(String(confirmLabel || "")) ? React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8") : null)))));
}
var __nmConfirmRoot = null;
function nmConfirm() {
  var _ref3 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    _ref3$title = _ref3.title,
    title = _ref3$title === void 0 ? "확인" : _ref3$title,
    message = _ref3.message,
    _ref3$confirmLabel = _ref3.confirmLabel,
    confirmLabel = _ref3$confirmLabel === void 0 ? "확인" : _ref3$confirmLabel,
    _ref3$danger = _ref3.danger,
    danger = _ref3$danger === void 0 ? false : _ref3$danger,
    extraLabel = _ref3.extraLabel;
  return new Promise(function (resolve) {
    var host = document.getElementById("nm-confirm-host");
    if (!host) {
      host = document.createElement("div");
      host.id = "nm-confirm-host";
      document.body.appendChild(host);
    }
    if (!__nmConfirmRoot) __nmConfirmRoot = ReactDOM.createRoot(host);
    var done = function done(v) {
      __nmConfirmRoot.render(null);
      resolve(v);
    };
    __nmConfirmRoot.render(React.createElement(ConfirmModal, {
      open: true,
      title: title,
      message: message,
      confirmLabel: confirmLabel,
      danger: danger,
      extraLabel: extraLabel,
      onExtra: function onExtra() {
        return done("extra");
      },
      onConfirm: function onConfirm() {
        return done(true);
      },
      onClose: function onClose() {
        return done(false);
      }
    }));
  });
}
function nmUsedDocs() {
  var _ref4 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    partner = _ref4.partner,
    partnerCode = _ref4.partnerCode,
    item = _ref4.item,
    itemCode = _ref4.itemCode;
  var out = [];
  var pk = partner || partnerCode ? String(partnerCode || nmPartnerCode(partner) || "~" + nmNorm(partner)) : "";
  var ik = item || itemCode ? String(itemCode || nmItemCode(item) || "~" + nmNorm(item)) : "";
  ["매입", "매출"].forEach(function (kind) {
    return (readDocs(kind) || []).forEach(function (d) {
      if (d.deleted) return;
      if (pk && nmPK(d) !== pk) return;
      if (ik && !(d.lines || []).some(function (l) {
        return nmIK(l) === ik;
      })) return;
      out.push({
        kind: kind,
        id: d.id,
        date: d.date,
        partner: d.partner,
        status: d.status,
        summary: (d.lines || []).map(function (l) {
          return l.item || l.name;
        }).filter(Boolean).slice(0, 3).join(", ") + ((d.lines || []).length > 3 ? " \uC678 ".concat((d.lines || []).length - 3, "\uAC74") : "")
      });
    });
  });
  if (item) {
    try {
      (JSON.parse(localStorage.getItem("nonamed.docs.adjust.v1")) || []).forEach(function (d) {
        if (d.item === item) out.push({
          kind: "조정",
          id: d.id,
          date: d.date,
          partner: "",
          status: d.reason || "",
          summary: "".concat(d.item, " ").concat(d.qty > 0 ? "+" : "").concat(d.qty)
        });
      });
    } catch (e) {}
  }
  return out.sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });
}
function DocListModal(_ref5) {
  var title = _ref5.title,
    docs = _ref5.docs,
    onClose = _ref5.onClose;
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [onClose]);
  var openDoc = function openDoc(d) {
    var url = d.kind === "매입" ? "매입관리.html" : d.kind === "매출" ? "매출관리.html" : "품목리스트.html?tab=조정";
    window.open(url + (url.includes("?") ? "&" : "?") + "q=" + encodeURIComponent(d.id), "_blank");
  };
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 96
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal",
    style: {
      width: "min(720px, 94vw)",
      maxWidth: "none"
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, title), React.createElement("div", {
    className: "modal-sub keep"
  }, "\uCD1D ", docs.length, "\uAC74 \xB7 \uD56D\uBAA9\uC744 \uB204\uB974\uBA74 \uD574\uB2F9 \uD654\uBA74\uC774 \uC0C8 \uCC3D\uC73C\uB85C \uC5F4\uB9BD\uB2C8\uB2E4")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, CC_I.close)), React.createElement("div", {
    className: "nm-doclist"
  }, React.createElement("div", {
    className: "nm-doclist-h"
  }, React.createElement("span", null, "\uAD6C\uBD84"), React.createElement("span", null, "\uC804\uD45C\uBC88\uD638"), React.createElement("span", null, "\uC77C\uC790"), React.createElement("span", null, "\uAC70\uB798\uCC98"), React.createElement("span", null, "\uD488\uBAA9"), React.createElement("span", null, "\uC0C1\uD0DC")), docs.map(function (d) {
    return React.createElement("button", {
      key: d.kind + d.id,
      type: "button",
      className: "nm-doclist-row",
      onClick: function onClick() {
        return openDoc(d);
      },
      title: "\uD574\uB2F9 \uD654\uBA74\uC5D0\uC11C \uC5F4\uAE30"
    }, React.createElement("span", {
      className: "nm-doc-kind k-".concat(d.kind)
    }, d.kind), React.createElement("span", {
      className: "is-mono"
    }, d.id), React.createElement("span", {
      className: "is-mono"
    }, d.date), React.createElement("span", null, d.partner), React.createElement("span", {
      className: "nm-doc-sum"
    }, d.summary), React.createElement("span", null, d.status));
  })), React.createElement("footer", {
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
function nmDocList(_ref6) {
  var title = _ref6.title,
    docs = _ref6.docs;
  return new Promise(function (resolve) {
    var host = document.getElementById("nm-confirm-host");
    if (!host) {
      host = document.createElement("div");
      host.id = "nm-confirm-host";
      document.body.appendChild(host);
    }
    if (!__nmConfirmRoot) __nmConfirmRoot = ReactDOM.createRoot(host);
    var done = function done() {
      __nmConfirmRoot.render(null);
      resolve();
    };
    __nmConfirmRoot.render(React.createElement(DocListModal, {
      title: title,
      docs: docs,
      onClose: done
    }));
  });
}
function nextViewCode(views) {
  var n = 0;
  (views || []).forEach(function (v) {
    var m = /^V-(\d+)$/.exec(v.code || "");
    if (m) n = Math.max(n, parseInt(m[1], 10));
  });
  return "V-" + String(n + 1).padStart(2, "0");
}
function ViewPresetMenu(_ref7) {
  var _ref7$views = _ref7.views,
    views = _ref7$views === void 0 ? [] : _ref7$views,
    activeCode = _ref7.activeCode,
    _ref7$enabled = _ref7.enabled,
    enabled = _ref7$enabled === void 0 ? true : _ref7$enabled,
    onApply = _ref7.onApply,
    onSaveNew = _ref7.onSaveNew,
    onOverwrite = _ref7.onOverwrite,
    onRename = _ref7.onRename,
    onDelete = _ref7.onDelete;
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    open = _useState14[0],
    setOpen = _useState14[1];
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
  }, CC_I.chevron)), open ? React.createElement(React.Fragment, null, React.createElement("div", {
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
  }, "\uFF0B \uC2E0\uADDC"))) : null);
}
function SaveViewModal(_ref8) {
  var open = _ref8.open,
    _ref8$title = _ref8.title,
    title = _ref8$title === void 0 ? "화면 저장" : _ref8$title,
    code = _ref8.code,
    _ref8$initialName = _ref8.initialName,
    initialName = _ref8$initialName === void 0 ? "" : _ref8$initialName,
    _ref8$saveLabel = _ref8.saveLabel,
    saveLabel = _ref8$saveLabel === void 0 ? "저장" : _ref8$saveLabel,
    _ref8$fieldLabel = _ref8.fieldLabel,
    fieldLabel = _ref8$fieldLabel === void 0 ? "화면 이름" : _ref8$fieldLabel,
    _ref8$placeholder = _ref8.placeholder,
    placeholder = _ref8$placeholder === void 0 ? "예: 월말 정산용" : _ref8$placeholder,
    onSave = _ref8.onSave,
    onClose = _ref8.onClose;
  var _useState15 = useState(initialName),
    _useState16 = _slicedToArray(_useState15, 2),
    name = _useState16[0],
    setName = _useState16[1];
  var inputRef = useRef(null);
  useEffect(function () {
    if (open) {
      setName(initialName);
      setTimeout(function () {
        var _inputRef$current;
        return (_inputRef$current = inputRef.current) === null || _inputRef$current === void 0 ? void 0 : _inputRef$current.focus();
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
    if (e) e.preventDefault();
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
  }), React.createElement("div", {
    className: "modal modal-newitem",
    style: {
      maxWidth: 420
    }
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
  }, CC_I.close)), React.createElement("div", {
    className: "ni-body"
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, fieldLabel, " ", React.createElement("span", {
    className: "req"
  }, "*")), React.createElement("input", {
    ref: inputRef,
    className: "fld-input",
    value: name,
    onChange: function onChange(e) {
      return setName(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") submit(e);
    },
    placeholder: placeholder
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
    onClick: submit
  }, saveLabel)))));
}
function ColPickModal(_ref9) {
  var open = _ref9.open,
    scope = _ref9.scope,
    baseKeys = _ref9.baseKeys,
    srcGroups = _ref9.srcGroups,
    activeSlots = _ref9.activeSlots,
    existing = _ref9.existing,
    onApply = _ref9.onApply,
    onClose = _ref9.onClose;
  var _useState17 = useState(""),
    _useState18 = _slicedToArray(_useState17, 2),
    q = _useState18[0],
    setQ = _useState18[1];
  var _useState19 = useState([]),
    _useState20 = _slicedToArray(_useState19, 2),
    sel = _useState20[0],
    setSel = _useState20[1];
  useEffect(function () {
    if (open) {
      setQ("");
      setSel([]);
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
  var dragRef = useRef(null);
  useEffect(function () {
    var up = function up() {
      dragRef.current = null;
    };
    window.addEventListener("mouseup", up);
    return function () {
      return window.removeEventListener("mouseup", up);
    };
  }, []);
  if (!open) return null;
  var BASE_KEYS = baseKeys || [];
  var SLOT_ROWS = [].concat(_toConsumableArray(Array.from({
    length: 10
  }, function (_, i) {
    return {
      key: "문자형" + (i + 1),
      type: "text"
    };
  })), _toConsumableArray(Array.from({
    length: 10
  }, function (_, i) {
    return {
      key: "숫자형" + (i + 1),
      type: "money"
    };
  })), _toConsumableArray(Array.from({
    length: 10
  }, function (_, i) {
    return {
      key: "그룹형" + (i + 1),
      type: "lookup"
    };
  })), _toConsumableArray(Array.from({
    length: 10
  }, function (_, i) {
    return {
      key: "일자형" + (i + 1),
      type: "date"
    };
  })));
  var applied = new Set((existing || []).map(function (x) {
    return x && x.label;
  }).filter(Boolean));
  var groups = [].concat(_toConsumableArray(srcGroups && srcGroups["조회 기술키"] ? [{
    name: "조회 기술키",
    items: ccExpandLookup(srcGroups["조회 기술키"].map(function (n) {
      return {
        key: n,
        plain: true
      };
    }))
  }] : []), [{
    name: "입력 기술키" + (scope ? "(" + scope + ")" : ""),
    items: ccExpandLookup(BASE_KEYS.map(function (n) {
      return {
        key: n,
        plain: true
      };
    }))
  }, {
    name: "입력 추가키" + (scope ? "(" + scope + ")" : ""),
    items: ccExpandLookup(activeSlots && activeSlots.length ? activeSlots.map(function (s) {
      return {
        key: s.key,
        type: s.type,
        label2: s.label
      };
    }) : SLOT_ROWS)
  }]);
  var qq = q.trim();
  var toggle = function toggle(it) {
    return setSel(function (prev) {
      return prev.some(function (x) {
        return x.key === it.key;
      }) ? prev.filter(function (x) {
        return x.key !== it.key;
      }) : [].concat(_toConsumableArray(prev), [it]);
    });
  };
  var any = false;
  var body = groups.map(function (g, gi) {
    var items = g.items.filter(function (it) {
      return (!qq || it.key.includes(qq)) && !applied.has(it.key) && !applied.has(it.label2);
    });
    if (!items.length) return null;
    any = true;
    var allOn = items.every(function (it) {
      return sel.some(function (x) {
        return x.key === it.key;
      });
    });
    return React.createElement(React.Fragment, {
      key: g.name + gi
    }, React.createElement("div", {
      className: "slotpick-grp",
      style: {
        padding: "8px 12px"
      }
    }, g.name), React.createElement("button", {
      type: "button",
      className: "pickrow pickrow-all ".concat(allOn ? "is-on" : ""),
      onClick: function onClick() {
        return setSel(function (prev) {
          return allOn ? prev.filter(function (x) {
            return !items.some(function (it) {
              return it.key === x.key;
            });
          }) : [].concat(_toConsumableArray(prev), _toConsumableArray(items.filter(function (it) {
            return !prev.some(function (x) {
              return x.key === it.key;
            });
          })));
        });
      }
    }, React.createElement("span", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, React.createElement("input", {
      type: "checkbox",
      tabIndex: -1,
      readOnly: true,
      checked: allOn,
      style: {
        width: 15,
        height: 15,
        pointerEvents: "none"
      }
    }))), items.map(function (it) {
      var on = sel.some(function (x) {
        return x.key === it.key;
      });
      return React.createElement("button", {
        key: g.name + it.key,
        type: "button",
        className: "pickrow ".concat(on ? "is-on" : ""),
        onMouseDown: function onMouseDown() {
          dragRef.current = {
            val: !on
          };
          setSel(function (prev) {
            return on ? prev.filter(function (x) {
              return x.key !== it.key;
            }) : [].concat(_toConsumableArray(prev), [it]);
          });
        },
        onMouseEnter: function onMouseEnter() {
          var d = dragRef.current;
          if (!d) return;
          setSel(function (prev) {
            var has = prev.some(function (x) {
              return x.key === it.key;
            });
            if (d.val && !has) return [].concat(_toConsumableArray(prev), [it]);
            if (!d.val && has) return prev.filter(function (x) {
              return x.key !== it.key;
            });
            return prev;
          });
        }
      }, React.createElement("span", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 8
        }
      }, React.createElement("input", {
        type: "checkbox",
        tabIndex: -1,
        readOnly: true,
        checked: on,
        style: {
          width: 15,
          height: 15,
          pointerEvents: "none"
        }
      }), it.label2 && it.label2 !== it.key ? it.label2 + " · " + it.key : it.key), it.plain || it.asSource ? null : React.createElement("span", {
        className: "ae-type"
      }, it.type === "text" ? "문자" : it.type === "money" ? "숫자" : it.type === "date" ? "일자" : "그룹"));
    }));
  });
  return React.createElement("div", {
    className: "modal-root",
    style: {
      zIndex: 95
    },
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) onClose();
    }
  }, React.createElement("div", {
    className: "modal",
    style: {
      width: 520,
      maxWidth: "94vw"
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uD56D\uBAA9 \uAC80\uC0C9")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, CC_I.close)), React.createElement("div", {
    className: "modal-body",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, React.createElement("input", {
    className: "fld-input",
    autoFocus: true,
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    placeholder: "\uAC80\uC0C9"
  }), React.createElement("div", {
    style: {
      maxHeight: 320,
      overflowY: "auto",
      border: "1px solid var(--line-soft)",
      borderRadius: 10
    },
    onMouseDown: function onMouseDown(e) {
      return e.preventDefault();
    }
  }, body, !any ? React.createElement("div", {
    className: "fld-hint",
    style: {
      padding: 14
    }
  }, "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4") : null)), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }, React.createElement("span", {
    className: "fld-hint"
  }, sel.length, "\uAC1C \uC120\uD0DD")), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onClose
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    disabled: !sel.length,
    onClick: function onClick() {
      onApply(sel.map(function (it) {
        return it.plain || it.asSource ? {
          label: it.key,
          type: "source",
          source: it.key
        } : {
          label: it.key,
          type: it.type,
          slot: it.key
        };
      }));
      onClose();
    }
  }, "\uC801\uC6A9")))));
}
function nmVoucherMissing(v, hdrFields) {
  var out = [];
  if (!v) return out;
  if (!String(v.partnerCode || "").trim()) out.push({
    k: "partner",
    label: "거래처 코드"
  });
  (hdrFields || []).forEach(function (f) {
    if (f && f.required && !String((v.hdr || {})[f.key] || "").trim()) out.push({
      k: "hdr",
      key: f.key,
      label: f.label
    });
  });
  (v.lines || []).forEach(function (l, r) {
    if (!String(l.name || "").trim() && !l.code) return;
    if (!String(l.code || "").trim()) out.push({
      k: "line",
      r: r,
      c: "name",
      label: r + 1 + "번 줄 품목 코드"
    });
    if (String(l.qty == null ? "" : l.qty).trim() === "" || Number(l.qty) === 0) out.push({
      k: "line",
      r: r,
      c: "qty",
      label: r + 1 + "번 줄 수량"
    });
    if (l.price === "" || l.price == null) out.push({
      k: "line",
      r: r,
      c: "price",
      label: r + 1 + "번 줄 단가"
    });
  });
  return out;
}
var NM_ENTRY_SLOTS = {
  text: "문자형",
  money: "숫자형",
  date: "일자형",
  lookup: "그룹형"
};
function nmEntrySlotNext(existing, type) {
  var base = NM_ENTRY_SLOTS[type];
  if (!base) return "";
  var used = new Set((existing || []).map(function (c) {
    return c && (c.slot || c.label);
  }));
  for (var n = 1; n <= 10; n++) if (!used.has(base + n)) return base + n;
  return "";
}
function nmEntryTypes(kinds, initial) {
  var t = kinds.slice();
  if (initial && initial.type && !t.includes(initial.type)) t.push(initial.type);
  return t;
}
function AddColModal(_ref0) {
  var nextCode = _ref0.nextCode,
    initial = _ref0.initial,
    _ref0$existing = _ref0.existing,
    existing = _ref0$existing === void 0 ? [] : _ref0$existing,
    used = _ref0.used,
    types = _ref0.types,
    noFmt = _ref0.noFmt,
    srcGroups = _ref0.srcGroups,
    scope = _ref0.scope,
    baseKeys = _ref0.baseKeys,
    activeSlots = _ref0.activeSlots,
    entryMode = _ref0.entryMode,
    onManageList = _ref0.onManageList,
    onPickValue = _ref0.onPickValue,
    onAdd = _ref0.onAdd,
    onClose = _ref0.onClose;
  var _useState21 = useState(initial ? initial.label || "" : ""),
    _useState22 = _slicedToArray(_useState21, 2),
    label = _useState22[0],
    setLabel = _useState22[1];
  var _useState23 = useState(initial ? initial.type || types && types[0] || "source" : types && types[0] || "source"),
    _useState24 = _slicedToArray(_useState23, 2),
    type = _useState24[0],
    setType = _useState24[1];
  var _useState25 = useState(initial ? initial.formula || "" : ""),
    _useState26 = _slicedToArray(_useState25, 2),
    formula = _useState26[0],
    setFormula = _useState26[1];
  var _useState27 = useState(initial ? initial.source || "품목코드" : "품목코드"),
    _useState28 = _slicedToArray(_useState27, 2),
    source = _useState28[0],
    setSource = _useState28[1];
  var _useState29 = useState(initial ? initial.dflt || "" : ""),
    _useState30 = _slicedToArray(_useState29, 2),
    dflt = _useState30[0],
    setDflt = _useState30[1];
  var _useState31 = useState(initial ? !!initial.required : false),
    _useState32 = _slicedToArray(_useState31, 2),
    required = _useState32[0],
    setRequired = _useState32[1];
  useEffect(function () {
    return undefined;
  }, []);
  var submit = function submit(e) {
    e.preventDefault();
    if (!label.trim()) return;
    var pick = slot || label.trim();
    var listMode = !!srcGroups;
    var eff = listMode ? formula.trim() ? "formula" : type === "source" ? "source" : "dflt" : type;
    if (entryMode && type === "lookup" && !srcCat) {
      openCat();
      return;
    }
    if (entryMode) {
      onAdd({
        label: label.trim(),
        type: type,
        srcCat: type === "lookup" ? srcCat : undefined,
        dflt: dflt.trim(),
        slot: initial ? initial.slot || null : nmEntrySlotNext(existing, type) || null,
        required: required,
        formula: type === "formula" ? formula.trim() : undefined,
        source: type === "source" ? source : undefined
      });
      return;
    }
    onAdd({
      label: label.trim(),
      type: eff,
      formula: formula.trim(),
      source: listMode ? pick : source,
      srcCat: srcCat,
      dflt: dflt.trim(),
      fmt: fmt,
      maxLen: maxLen ? Number(maxLen) : null,
      autoPat: autoPat.trim(),
      slot: slot || null,
      required: required
    });
  };
  var _useState33 = useState(initial && initial.fmt ? initial.fmt : "free"),
    _useState34 = _slicedToArray(_useState33, 2),
    fmt = _useState34[0],
    setFmt = _useState34[1];
  var _useState35 = useState(initial && initial.maxLen ? String(initial.maxLen) : ""),
    _useState36 = _slicedToArray(_useState35, 2),
    maxLen = _useState36[0],
    setMaxLen = _useState36[1];
  var _useState37 = useState(initial && initial.autoPat ? initial.autoPat : "00001"),
    _useState38 = _slicedToArray(_useState37, 2),
    autoPat = _useState38[0],
    setAutoPat = _useState38[1];
  var FMTS = [["free", "자유"], ["auto", "자동부여"]];
  var TYPES = entryMode ? [["code", "코드"], ["text", "문자"], ["money", "숫자"], ["date", "일자"], ["lookup", "그룹"], ["source", "정보불러오기"], ["formula", "계산식"]].filter(function (t) {
    return !types || types.includes(t[0]);
  }) : [["source", "정보불러오기"], ["formula", "계산식"], ["date", "일자"], ["text", "문자"], ["money", "금액"], ["lookup", "검색형"], ["dflt", "고정값"]].filter(function (t) {
    return !types || types.includes(t[0]);
  });
  var autoLbl = React.useRef("");
  React.useEffect(function () {
    if (!entryMode || initial) return;
    var nm = nmEntrySlotNext(existing, type);
    if (!label.trim() || label === autoLbl.current) {
      setLabel(nm);
      autoLbl.current = nm;
    }
  }, [type]);
  var onlyDflt = !!(types && types.length === 1 && types[0] === "dflt");
  var SOURCE_FIELDS = srcGroups || {
    "품목": ["품목코드", "품목명", "규격", "단위", "매입가", "판매가", "재고"],
    "거래처": ["거래처명", "대표자", "사업자번호", "전화번호", "주소"],
    "재고": ["현재고", "안전재고", "입고예정", "창고위치", "최근입고일"]
  };
  var FIELDS = Object.keys(SOURCE_FIELDS);
  var LK_DEFAULTS = {
    "거래처": [],
    "품목": [],
    "재고": ["창고A", "창고B", "냉장1", "냉동1"]
  };
  var _useState39 = useState(initial && initial.srcCat ? initial.srcCat : srcGroups ? Object.keys(srcGroups)[0] : entryMode ? function () {
      try {
        return Object.keys(JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}"))[0] || "";
      } catch (e) {
        return "";
      }
    }() : "품목"),
    _useState40 = _slicedToArray(_useState39, 2),
    srcCat = _useState40[0],
    setSrcCat = _useState40[1];
  var _useState41 = useState(function () {
      try {
        return JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}");
      } catch (_unused) {
        return {};
      }
    }),
    _useState42 = _slicedToArray(_useState41, 2),
    customLists = _useState42[0],
    setCustomLists = _useState42[1];
  var _useState43 = useState(false),
    _useState44 = _slicedToArray(_useState43, 2),
    newListOpen = _useState44[0],
    setNewListOpen = _useState44[1];
  var _useState45 = useState(""),
    _useState46 = _slicedToArray(_useState45, 2),
    newListName = _useState46[0],
    setNewListName = _useState46[1];
  var _useState47 = useState(""),
    _useState48 = _slicedToArray(_useState47, 2),
    newListVals = _useState48[0],
    setNewListVals = _useState48[1];
  var _useState49 = useState(false),
    _useState50 = _slicedToArray(_useState49, 2),
    rowsOpen = _useState50[0],
    setRowsOpen = _useState50[1];
  var _useState51 = useState([]),
    _useState52 = _slicedToArray(_useState51, 2),
    rowsDraft = _useState52[0],
    setRowsDraft = _useState52[1];
  var saveCustomList = function saveCustomList() {
    var nm = newListName.trim();
    var vals = newListVals.split(/[\n,\/]/).map(function (v) {
      return v.trim();
    }).filter(Boolean);
    if (!nm || !vals.length) return;
    var next = _objectSpread(_objectSpread({}, customLists), {}, _defineProperty({}, nm, vals));
    setCustomLists(next);
    try {
      localStorage.setItem("cc.customLists.v1", JSON.stringify(next));
    } catch (_unused2) {}
    setSrcCat(nm);
    setType("lookup");
    if (!label.trim() || EXTRA_SLOTS.some(function (x) {
      return x.key === label.trim();
    }) || label.trim() === srcCat) setLabel(nm);
    setNewListOpen(false);
  };
  var _useState53 = useState(initial && initial.slot ? initial.slot : ""),
    _useState54 = _slicedToArray(_useState53, 2),
    slot = _useState54[0],
    setSlot = _useState54[1];
  var _useState55 = useState(""),
    _useState56 = _slicedToArray(_useState55, 2),
    slotQ = _useState56[0],
    setSlotQ = _useState56[1];
  var _useState57 = useState(false),
    _useState58 = _slicedToArray(_useState57, 2),
    slotPick = _useState58[0],
    setSlotPick = _useState58[1];
  var _useState59 = useState(""),
    _useState60 = _slicedToArray(_useState59, 2),
    pickQ = _useState60[0],
    setPickQ = _useState60[1];
  var _useState61 = useState(false),
    _useState62 = _slicedToArray(_useState61, 2),
    catPick = _useState62[0],
    setCatPick = _useState62[1];
  var _useState63 = useState(""),
    _useState64 = _slicedToArray(_useState63, 2),
    catQ = _useState64[0],
    setCatQ = _useState64[1];
  var _useState65 = useState(""),
    _useState66 = _slicedToArray(_useState65, 2),
    catSel = _useState66[0],
    setCatSel = _useState66[1];
  var _useState67 = useState(""),
    _useState68 = _slicedToArray(_useState67, 2),
    editListName = _useState68[0],
    setEditListName = _useState68[1];
  var _useState69 = useState([]),
    _useState70 = _slicedToArray(_useState69, 2),
    editRows = _useState70[0],
    setEditRows = _useState70[1];
  var _useState71 = useState([]),
    _useState72 = _slicedToArray(_useState71, 2),
    editChk = _useState72[0],
    setEditChk = _useState72[1];
  var openCat = function openCat() {
    setCatQ("");
    setCatSel(srcCat);
    setCatPick(true);
  };
  var _useState73 = useState(false),
    _useState74 = _slicedToArray(_useState73, 2),
    npOpen = _useState74[0],
    setNpOpen = _useState74[1];
  var _useState75 = useState(""),
    _useState76 = _slicedToArray(_useState75, 2),
    npName = _useState76[0],
    setNpName = _useState76[1];
  var _useState77 = useState([""]),
    _useState78 = _slicedToArray(_useState77, 2),
    npRows = _useState78[0],
    setNpRows = _useState78[1];
  var _useState79 = useState([]),
    _useState80 = _slicedToArray(_useState79, 2),
    npChk = _useState80[0],
    setNpChk = _useState80[1];
  var _useState81 = useState(""),
    _useState82 = _slicedToArray(_useState81, 2),
    npCode = _useState82[0],
    setNpCode = _useState82[1];
  var _useState83 = useState(""),
    _useState84 = _slicedToArray(_useState83, 2),
    itemQ = _useState84[0],
    setItemQ = _useState84[1];
  var nextListCode = function nextListCode() {
    return String(Object.keys(customLists).length + 1).padStart(5, "0");
  };
  var _useState85 = useState(false),
    _useState86 = _slicedToArray(_useState85, 2),
    raOpen = _useState86[0],
    setRaOpen = _useState86[1];
  var _useState87 = useState(""),
    _useState88 = _slicedToArray(_useState87, 2),
    raCode = _useState88[0],
    setRaCode = _useState88[1];
  var _useState89 = useState(""),
    _useState90 = _slicedToArray(_useState89, 2),
    raName = _useState90[0],
    setRaName = _useState90[1];
  var _useState91 = useState(-1),
    _useState92 = _slicedToArray(_useState91, 2),
    raIdx = _useState92[0],
    setRaIdx = _useState92[1];
  var nextItemCode = function nextItemCode() {
    var used = npRows.map(function (v) {
      return parseInt(String(v).trim().split(/\s+/)[0], 10);
    }).filter(function (n) {
      return !isNaN(n);
    });
    var n = used.length ? Math.max.apply(Math, _toConsumableArray(used)) + 1 : 1;
    return String(n).padStart(5, "0");
  };
  var _useState93 = useState(false),
    _useState94 = _slicedToArray(_useState93, 2),
    forceOpen = _useState94[0],
    setForceOpen = _useState94[1];
  var BASE_KEYS = baseKeys || ["거래처코드", "거래처명", "휴대전화", "전화", "팩스", "이메일", "대표", "사업자", "주소", "업태", "종목", "메모", "그룹1", "그룹2"];
  var slideOpen = true;
  var acEsc = function acEsc() {
    if (raOpen) {
      setRaOpen(false);
      return;
    }
    if (npOpen) {
      setNpOpen(false);
      return;
    }
    if (editListName) {
      setEditListName("");
      return;
    }
    if (catPick) {
      setCatPick(false);
      return;
    }
    if (slotPick) {
      setSlotPick(false);
      return;
    }
    if (rowsOpen) {
      setRowsOpen(false);
      return;
    }
    onClose();
  };
  var acEscRef = React.useRef(acEsc);
  acEscRef.current = acEsc;
  useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "F2") {
        if (raOpen) return;
        e.stopImmediatePropagation();
        e.preventDefault();
        if (npOpen) {
          setRaIdx(-1);
          setRaCode(nextItemCode());
          setRaName("");
          setRaOpen(true);
          return;
        }
        if (catPick) {
          if (editListName) {
            var _used = editRows.map(function (v) {
              return parseInt(String(v).trim().split(/\s+/)[0], 10);
            }).filter(function (n) {
              return !isNaN(n);
            });
            setRaIdx(-1);
            setRaCode(String((_used.length ? Math.max.apply(Math, _toConsumableArray(_used)) : 0) + 1).padStart(5, "0"));
            setRaName("");
            setRaOpen(true);
            return;
          }
          setNpName("");
          setNpCode(nextListCode());
          setNpRows([""]);
          setNpOpen(true);
          return;
        }
        return;
      }
      if (e.key === "Escape") {
        if (window.__ccExtLookup) return;
        e.stopImmediatePropagation();
        e.preventDefault();
        acEsc();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [onClose, slotPick, rowsOpen, catPick, editListName, npOpen, raOpen, editRows]);
  var EXTRA_SLOTS = React.useMemo(function () {
    var mk = function mk(pre, n, ty) {
      return Array.from({
        length: n
      }, function (_, i) {
        return {
          key: "".concat(pre).concat(i + 1),
          type: ty
        };
      });
    };
    return [].concat(_toConsumableArray(mk("문자형", 10, "text")), _toConsumableArray(mk("숫자형", 5, "money")), _toConsumableArray(mk("검색형", 5, "lookup")));
  }, []);
  var usedSlots = React.useMemo(function () {
    return new Set([].concat(_toConsumableArray(used || []), _toConsumableArray((existing || []).map(function (c) {
      return c && (c.slot || c.label) || null;
    }))).filter(Boolean));
  }, [used, existing]);
  var pickSlot = function pickSlot(s) {
    if (usedSlots.has(s.key) && (!initial || initial.slot !== s.key)) return;
    if (slot === s.key) {
      setSlot("");
      return;
    }
    setSlot(s.key);
    if (onlyDflt || !TYPES.some(function (t) {
      return t[0] === type;
    })) setType(s.type);
    if (!label.trim() || EXTRA_SLOTS.some(function (x) {
      return x.key === label.trim();
    })) setLabel(s.key);
  };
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
    },
    ref: function ref(el) {
      if (el) el.__nmEsc = function () {
        return acEscRef.current();
      };
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal modal-newitem modal-addcol",
    onSubmit: submit
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, React.createElement("div", {
    className: "addcol-code-badge"
  }, initial ? initial.code || "열 설정" : nextCode || "열 추가", slot || initial && initial.slot ? React.createElement("span", {
    className: "addcol-slot-tag"
  }, slot || initial.slot) : null), React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      flexWrap: "wrap"
    }
  }, React.createElement("input", {
    className: "modal-title-input",
    style: {
      flex: "1 1 200px",
      minWidth: 160
    },
    value: label,
    onChange: function onChange(e) {
      return setLabel(e.target.value);
    },
    placeholder: "\uC5F4 \uC774\uB984"
  }), React.createElement("div", {
    className: "fld",
    style: {
      flex: "0 0 220px",
      display: entryMode || initial && !initial.slot ? "none" : undefined
    }
  }, React.createElement("div", {
    className: "cc-lookup"
  }, React.createElement("input", {
    className: "fld-input",
    readOnly: true,
    disabled: !!initial,
    value: slot || initial && initial.slot || "",
    placeholder: "\uCD94\uAC00\uD0A4 \uC2AC\uB86F \uC120\uD0DD",
    onClick: function onClick() {
      if (initial) return;
      setPickQ("");
      setSlotPick(true);
    },
    style: {
      cursor: initial ? "not-allowed" : "pointer",
      opacity: initial ? .55 : 1
    }
  }), initial ? null : React.createElement("button", {
    type: "button",
    className: "cc-lookup-btn",
    tabIndex: -1,
    onClick: function onClick() {
      setPickQ("");
      setSlotPick(true);
    }
  }, CC_I.search))))), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, CC_I.close)), React.createElement("div", {
    className: "addcol-cols"
  }, React.createElement("div", {
    className: "ni-body"
  }, React.createElement("label", {
    className: "fld fld-row",
    style: {
      display: srcGroups ? "none" : "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      opacity: initial && (initial.key === "code" || initial.key === "name") ? .55 : 1
    }
  }, React.createElement("input", {
    type: "checkbox",
    checked: initial && (initial.key === "code" || initial.key === "name") ? true : required,
    disabled: initial && (initial.key === "code" || initial.key === "name"),
    onChange: function onChange(e) {
      return setRequired(e.target.checked);
    },
    style: {
      width: 16,
      height: 16
    }
  }), React.createElement("span", {
    className: "fld-label"
  }, "\uD544\uC218\uC785\uB825")), React.createElement("div", {
    className: "fld",
    style: {
      display: "none"
    }
  }), srcGroups && (slot || label) ? function () {
    var isNum = /^숫자형/.test(slot || label || "");
    var isLk = /^검색형/.test(slot || label || "");
    var kind = isNum ? "숫자" : isLk ? "검색" : "문자";
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "addcol-divider"
    }, React.createElement("span", null, slot || label, " \uC124\uC815")), React.createElement("label", {
      className: "fld",
      style: {
        marginTop: 12,
        display: type === "source" ? "none" : undefined
      }
    }, React.createElement("span", {
      className: "fld-label"
    }, "\uAE30\uBCF8\uAC12"), React.createElement("input", {
      className: "fld-input ".concat(isNum ? "is-mono" : ""),
      value: dflt,
      inputMode: isNum ? "numeric" : undefined,
      onChange: function onChange(e) {
        return setDflt(isNum ? e.target.value.replace(/[^\d.]/g, "") : e.target.value);
      },
      placeholder: isNum ? "0" : ""
    })), type === "source" ? React.createElement("span", {
      className: "fld-hint",
      style: {
        marginTop: 8
      }
    }, slot || label, " \uAC12\uC744 \uADF8\uB300\uB85C \uBD88\uB7EC\uC635\uB2C8\uB2E4.") : null, isNum ? React.createElement("label", {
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
    })) : null);
  }() : null, React.createElement("div", {
    className: "addcol-divider",
    style: {
      display: onlyDflt || srcGroups ? "none" : undefined
    }
  }, React.createElement("span", null, "\uC720\uD615 \uC120\uD0DD")), React.createElement("div", {
    className: "addcol-slide",
    style: {
      display: srcGroups ? "none" : undefined,
      maxHeight: slideOpen ? 1600 : 0,
      opacity: slideOpen ? 1 : 0,
      overflow: "hidden",
      transition: "max-height .3s ease, opacity .22s ease"
    }
  }, React.createElement("div", {
    className: "fld",
    style: {
      marginTop: 4,
      display: onlyDflt ? "none" : undefined
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC720\uD615"), React.createElement("div", {
    className: "seg seg-sm",
    style: {
      alignSelf: "flex-start",
      flexWrap: "wrap"
    }
  }, TYPES.map(function (_ref1) {
    var _ref10 = _slicedToArray(_ref1, 2),
      v = _ref10[0],
      ko = _ref10[1];
    return React.createElement("button", {
      key: v,
      type: "button",
      disabled: !!(entryMode && !initial && NM_ENTRY_SLOTS[v] && !nmEntrySlotNext(existing, v)),
      title: entryMode && !initial && NM_ENTRY_SLOTS[v] && !nmEntrySlotNext(existing, v) ? NM_ENTRY_SLOTS[v] + " 10개를 모두 사용했습니다" : undefined,
      className: "seg-item ".concat(type === v ? "is-on" : ""),
      onClick: function onClick() {
        return setType(v);
      }
    }, ko);
  }))), React.createElement("div", {
    className: "addcol-divider",
    style: {
      display: onlyDflt || type !== "source" ? "none" : undefined
    }
  }, React.createElement("span", null, "\uB610\uB294 \uAE30\uC874 \uC815\uBCF4\uC5D0\uC11C \uAC00\uC838\uC624\uAE30")), React.createElement("div", {
    className: "fld",
    style: {
      marginTop: 4,
      display: onlyDflt || type !== "source" ? "none" : undefined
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
  }, srcCat, " \uD14C\uC774\uBE14\uC758 \uAC12\uC744 \uC790\uB3D9\uC73C\uB85C \uBD88\uB7EC\uC635\uB2C8\uB2E4.")) : type === "lookup" ? React.createElement("div", {
    className: "fld",
    style: {
      marginTop: 12
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, entryMode ? "그룹 목록" : "검색 대상"), React.createElement("div", {
    className: "cc-lookup"
  }, React.createElement("input", {
    className: "fld-input",
    readOnly: true,
    value: newListOpen ? "새 항목리스트" : srcCat,
    onClick: openCat,
    style: {
      cursor: "pointer"
    }
  }), React.createElement("button", {
    type: "button",
    className: "cc-lookup-btn",
    tabIndex: -1,
    onClick: openCat
  }, CC_I.search)), newListOpen ? React.createElement("div", {
    className: "cc-newlist"
  }, React.createElement("label", {
    className: "fld",
    style: {
      marginTop: 10
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD56D\uBAA9\uBA85"), React.createElement("input", {
    className: "fld-input",
    value: newListName,
    onChange: function onChange(e) {
      return setNewListName(e.target.value);
    }
  })), React.createElement("div", {
    className: "fld",
    style: {
      marginTop: 10
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD56D\uBAA9 \uB9AC\uC2A4\uD2B8"), React.createElement("button", {
    type: "button",
    className: "fld-input cc-listbtn",
    onClick: function onClick() {
      setRowsDraft(newListVals.split(/[\n,\/]/).map(function (v) {
        return v.trim();
      }).filter(Boolean));
      setRowsOpen(true);
    },
    style: {
      textAlign: "left",
      cursor: "pointer"
    }
  }, newListVals.split(/[\n,\/]/).map(function (v) {
    return v.trim();
  }).filter(Boolean).join(" · ") || "리스트 항목 등록…")), React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10
    }
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      return setNewListOpen(false);
    }
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: saveCustomList
  }, "\uB9AC\uC2A4\uD2B8 \uC800\uC7A5"))) : React.createElement("span", {
    className: "fld-hint",
    style: {
      marginTop: 4
    }
  }, customLists[srcCat] ? customLists[srcCat].join(" · ") : null)) : null, type !== "formula" && !noFmt && !entryMode ? React.createElement("div", {
    className: "fld",
    style: {
      marginTop: 12
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC785\uB825 \uADDC\uCE59"), React.createElement("div", {
    className: "seg seg-sm",
    style: {
      alignSelf: "flex-start",
      flexWrap: "wrap"
    }
  }, FMTS.map(function (_ref11) {
    var _ref12 = _slicedToArray(_ref11, 2),
      v = _ref12[0],
      ko = _ref12[1];
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "seg-item ".concat(fmt === v ? "is-on" : ""),
      onClick: function onClick() {
        return setFmt(v);
      }
    }, ko);
  })), fmt === "auto" ? React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 8
    }
  }, React.createElement("input", {
    className: "fld-input is-mono",
    style: {
      width: 160
    },
    value: autoPat,
    onChange: function onChange(e) {
      return setAutoPat(e.target.value.toUpperCase());
    }
  })) : null, React.createElement("div", {
    style: {
      alignItems: "center",
      gap: 8,
      marginTop: 8,
      display: fmt === "auto" && autoPat ? "none" : "flex"
    }
  }, React.createElement("input", {
    className: "fld-input is-mono",
    style: {
      width: 90
    },
    inputMode: "numeric",
    value: maxLen,
    onChange: function onChange(e) {
      return setMaxLen(e.target.value.replace(/[^\d]/g, "").slice(0, 3));
    },
    placeholder: "\uC790\uB9BF\uC218"
  })), React.createElement("span", {
    className: "fld-hint",
    style: {
      marginTop: 6
    }
  }, fmt === "auto" && autoPat ? "".concat(autoPat, " \u2192 ").concat(nextAutoCode(autoPat, [autoPat]), " \u2192 ").concat(nextAutoCode(autoPat, [nextAutoCode(autoPat, [autoPat])])) : fmt === "auto" ? "".concat("0".repeat(Number(maxLen) || 5), " \u2192 ").concat("0".repeat((Number(maxLen) || 5) - 1), "1") : null)) : null, type === "lookup" ? null : type !== "formula" ? React.createElement("label", {
    className: "fld",
    style: {
      marginTop: 12
    }
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC720\uD615 / \uAE30\uBCF8\uAC12"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, React.createElement("span", {
    className: "ae-type",
    style: {
      minWidth: 54
    }
  }, type === "money" ? "숫자" : type === "date" ? "일자" : type === "lookup" ? "검색" : "문자"), React.createElement("input", {
    className: "fld-input ".concat(type === "money" ? "is-mono" : ""),
    type: type === "date" ? "date" : "text",
    value: dflt,
    onChange: function onChange(e) {
      return setDflt(type === "money" ? e.target.value.replace(/[^\d]/g, "") : e.target.value);
    },
    placeholder: type === "money" ? "0" : type === "date" ? "" : ""
  }))) : null)), React.createElement("aside", {
    className: "addcol-existing",
    style: {
      display: "none"
    }
  }, React.createElement("div", {
    className: "ae-h"
  }, "\uCD94\uAC00\uB41C \uC5F4", existing.length ? " · " + existing.length + "개" : ""), existing.length === 0 ? React.createElement("div", {
    className: "ae-empty"
  }, "\uC544\uC9C1 \uCD94\uAC00\uD55C \uC5F4\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.") : React.createElement("div", {
    className: "ae-list"
  }, function () {
    var grpOf = function grpOf(x) {
      var nm = String(x.slot || x.source || x.label || "");
      if (/^(문자형|숫자형|검색형)\d+$/.test(nm)) return "입력 추가키";
      if (srcGroups && (srcGroups["조회 기술키"] || []).includes(nm)) return "조회 기술키";
      if (BASE_KEYS.includes(nm)) return "입력 기술키";
      return "기타";
    };
    var order = ["조회 기술키", "입력 기술키", "입력 추가키", "기타"];
    var buckets = {};
    existing.forEach(function (x) {
      var g = grpOf(x);
      (buckets[g] = buckets[g] || []).push(x);
    });
    return order.filter(function (g) {
      return buckets[g] && buckets[g].length;
    }).map(function (g) {
      return React.createElement(React.Fragment, {
        key: g
      }, React.createElement("div", {
        className: "slotpick-grp",
        style: {
          marginTop: 4
        }
      }, g, " \xB7 ", buckets[g].length), buckets[g].map(function (c) {
        return React.createElement("div", {
          key: (c.key || c.code) + c.label,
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
          money: "금액",
          기술: "기술"
        }[c.type] || c.type, c.dflt ? " · 기본" : ""));
      }));
    });
  }()))), React.createElement("footer", {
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
  }, "F8"))))), raOpen ? React.createElement("div", {
    className: "modal-root",
    style: {
      zIndex: 99
    },
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) setRaOpen(false);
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
  }, raIdx >= 0 ? "항목 수정" : "항목 추가")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: function onClick() {
      return setRaOpen(false);
    }
  }, CC_I.close)), React.createElement("div", {
    className: "modal-body",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD56D\uBAA9\uCF54\uB4DC"), React.createElement("input", {
    className: "fld-input is-mono",
    autoFocus: true,
    value: raCode,
    onChange: function onChange(e) {
      return setRaCode(e.target.value);
    }
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uBA85\uCE6D"), React.createElement("input", {
    className: "fld-input",
    value: raName,
    onChange: function onChange(e) {
      return setRaName(e.target.value);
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
    onClick: function onClick() {
      return setRaOpen(false);
    }
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    disabled: !raName.trim() && !raCode.trim(),
    onClick: function onClick() {
      var v = [raCode.trim(), raName.trim()].filter(Boolean).join(" ");
      if (editListName) {
        if (raIdx >= 0) {
          setEditRows(function (p) {
            return p.map(function (x, i) {
              return i === raIdx ? v : x;
            });
          });
          setEditChk([]);
        } else setEditRows(function (p) {
          return [].concat(_toConsumableArray(p.filter(function (x) {
            return String(x).trim();
          })), [v]);
        });
      } else if (raIdx >= 0) {
        setNpRows(function (p) {
          return p.map(function (x, i) {
            return i === raIdx ? v : x;
          });
        });
        setNpChk([]);
      } else setNpRows(function (p) {
        var base = p.filter(function (x) {
          return x.trim();
        });
        return [].concat(_toConsumableArray(base), [v]);
      });
      setRaOpen(false);
    }
  }, raIdx >= 0 ? "수정" : "추가"))))) : null, npOpen ? React.createElement("div", {
    className: "modal-root",
    style: {
      zIndex: 98
    },
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) setNpOpen(false);
    }
  }, React.createElement("div", {
    className: "modal",
    style: {
      width: 440,
      maxWidth: "94vw"
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uAC80\uC0C9 \uB300\uC0C1 \uC2E0\uADDC")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: function onClick() {
      return setNpOpen(false);
    }
  }, CC_I.close)), React.createElement("div", {
    className: "modal-body",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAC80\uC0C9\uB300\uC0C1\uCF54\uB4DC"), React.createElement("input", {
    className: "fld-input is-mono",
    autoFocus: true,
    value: npCode,
    onChange: function onChange(e) {
      return setNpCode(e.target.value);
    }
  })), React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAC80\uC0C9\uB300\uC0C1\uBA85"), React.createElement("input", {
    className: "fld-input",
    value: npName,
    onChange: function onChange(e) {
      return setNpName(e.target.value);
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
    onClick: function onClick() {
      return setNpOpen(false);
    }
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    disabled: !npName.trim(),
    onClick: function onClick() {
      var nm = npName.trim();
      var next = _objectSpread(_objectSpread({}, customLists), {}, _defineProperty({}, nm, []));
      setCustomLists(next);
      try {
        localStorage.setItem("cc.customLists.v1", JSON.stringify(next));
      } catch (_unused3) {}
      setSrcCat(nm);
      setCatSel(nm);
      setType("lookup");
      setNpOpen(false);
    }
  }, "\uC800\uC7A5 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8")))))) : null, catPick ? React.createElement("div", {
    className: "modal-root",
    style: {
      zIndex: 96
    },
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) setCatPick(false);
    }
  }, React.createElement("div", {
    className: "modal",
    style: {
      width: 460,
      maxWidth: "94vw"
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, editListName ? editListName + " 검색" : "검색 대상 리스트"), React.createElement("div", {
    className: "modal-sub"
  }, editListName ? "항목을 선택하거나 신규 등록하세요." : "입력 시 띄울 코드도움 대상입니다.")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: function onClick() {
      return setCatPick(false);
    }
  }, CC_I.close)), React.createElement("div", {
    className: "modal-body",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, editListName ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "cc-lookup"
  }, React.createElement("input", {
    className: "fld-input",
    autoFocus: true,
    value: itemQ,
    onChange: function onChange(e) {
      return setItemQ(e.target.value);
    },
    placeholder: "\uAC80\uC0C9"
  }), React.createElement("button", {
    type: "button",
    className: "cc-lookup-btn",
    tabIndex: -1
  }, CC_I.search)), React.createElement("div", {
    style: {
      maxHeight: 300,
      overflowY: "auto",
      border: "1px solid var(--line-soft)",
      borderRadius: 10
    }
  }, React.createElement("div", {
    className: "slotpick-grp",
    style: {
      padding: "8px 12px"
    }
  }, editListName), editRows.filter(function (v) {
    return !itemQ.trim() || String(v).includes(itemQ.trim());
  }).length === 0 ? React.createElement("div", {
    className: "fld-hint",
    style: {
      padding: 14
    }
  }, "\uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null, editRows.map(function (v, i) {
    return {
      v: v,
      i: i
    };
  }).filter(function (_ref13) {
    var v = _ref13.v;
    return !itemQ.trim() || String(v).includes(itemQ.trim());
  }).map(function (_ref14) {
    var v = _ref14.v,
      i = _ref14.i;
    return React.createElement("button", {
      key: i,
      type: "button",
      className: "pickrow ".concat(editChk[0] === i ? "is-on" : ""),
      onClick: function onClick() {
        return setEditChk([i]);
      }
    }, React.createElement("span", null, String(v).trim().split(/\s+/).length > 1 ? String(v).trim().replace(/\s+/, " · ") : v));
  }))) : React.createElement(React.Fragment, null, React.createElement("div", {
    className: "cc-lookup"
  }, React.createElement("input", {
    className: "fld-input",
    autoFocus: true,
    value: catQ,
    onChange: function onChange(e) {
      return setCatQ(e.target.value);
    },
    placeholder: "\uAC80\uC0C9",
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var rows = [].concat(_toConsumableArray(FIELDS), _toConsumableArray(Object.keys(customLists))).filter(function (f) {
          return !catQ.trim() || f.includes(catQ.trim());
        });
        var pickd = rows.includes(catSel) ? catSel : rows[0];
        if (pickd) {
          setNewListOpen(false);
          setSrcCat(pickd);
          setCatPick(false);
        }
      }
    }
  }), React.createElement("button", {
    type: "button",
    className: "cc-lookup-btn",
    tabIndex: -1
  }, CC_I.search)), React.createElement("div", {
    style: {
      maxHeight: 300,
      overflowY: "auto",
      border: "1px solid var(--line-soft)",
      borderRadius: 10
    }
  }, [].concat(_toConsumableArray(FIELDS), _toConsumableArray(Object.keys(customLists))).filter(function (f) {
    return !catQ.trim() || f.includes(catQ.trim());
  }).map(function (f) {
    return React.createElement("button", {
      key: f,
      type: "button",
      className: "pickrow ".concat((catSel || srcCat) === f ? "is-on" : ""),
      onClick: function onClick() {
        return setCatSel(f);
      },
      onDoubleClick: function onDoubleClick() {
        setNewListOpen(false);
        setSrcCat(f);
        setCatPick(false);
      }
    }, React.createElement("span", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, React.createElement("input", {
      type: "checkbox",
      tabIndex: -1,
      readOnly: true,
      checked: (catSel || srcCat) === f,
      style: {
        width: 15,
        height: 15,
        pointerEvents: "none"
      }
    }), f), customLists[f] ? React.createElement("span", {
      className: "ae-type"
    }, customLists[f].length, "\uAC1C") : React.createElement("span", {
      className: "ae-type"
    }, "\uAE30\uC220key"));
  })))), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }, editListName ? "".concat(editRows.length, "\uAC74 \xB7 F2 \uC2E0\uADDC") : "".concat([].concat(_toConsumableArray(FIELDS), _toConsumableArray(Object.keys(customLists))).filter(function (f) {
    return !catQ.trim() || f.includes(catQ.trim());
  }).length, "\uAC74 \xB7 Enter \uC120\uD0DD \xB7 F2 \uC2E0\uADDC")), React.createElement("div", {
    className: "ff-right"
  }, editListName ? React.createElement(React.Fragment, null, editChk.length ? React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      setEditRows(function (p) {
        return p.filter(function (_, i) {
          return !editChk.includes(i);
        });
      });
      setEditChk([]);
    }
  }, "\uC0AD\uC81C") : null, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    disabled: editChk.length !== 1,
    onClick: function onClick() {
      var i = editChk[0];
      var parts = String(editRows[i] || "").trim().split(/\s+/);
      setRaIdx(i);
      setRaCode(parts.length > 1 ? parts[0] : "");
      setRaName(parts.length > 1 ? parts.slice(1).join(" ") : parts[0] || "");
      setRaOpen(true);
    }
  }, "\uC218\uC815"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      var used = editRows.map(function (v) {
        return parseInt(String(v).trim().split(/\s+/)[0], 10);
      }).filter(function (n) {
        return !isNaN(n);
      });
      setRaIdx(-1);
      setRaCode(String((used.length ? Math.max.apply(Math, _toConsumableArray(used)) : 0) + 1).padStart(5, "0"));
      setRaName("");
      setRaOpen(true);
    }
  }, "+ \uC2E0\uADDC \uB4F1\uB85D ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F2")), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      var vals = editRows.map(function (v) {
        return v.trim();
      }).filter(Boolean);
      var next = _objectSpread(_objectSpread({}, customLists), {}, _defineProperty({}, editListName, vals));
      setCustomLists(next);
      try {
        localStorage.setItem("cc.customLists.v1", JSON.stringify(next));
      } catch (_unused4) {}
      setEditListName("");
    }
  }, "\uC800\uC7A5 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8"))) : React.createElement(React.Fragment, null, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    disabled: !customLists[catSel || srcCat],
    onClick: function onClick() {
      var nm = catSel || srcCat;
      if (onManageList) {
        onManageList(nm);
        return;
      }
      setEditListName(nm);
      setEditRows(_toConsumableArray(customLists[nm] || []));
      setEditChk([]);
      setItemQ("");
    }
  }, "\uC218\uC815"), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      setNewListOpen(false);
      setSrcCat(catSel || srcCat);
      setCatPick(false);
    }
  }, "\uC801\uC6A9"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      setNpName("");
      setNpCode(nextListCode());
      setNpRows([""]);
      setNpOpen(true);
    }
  }, "+ \uC2E0\uADDC ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F2"))))))) : null, slotPick ? React.createElement("div", {
    className: "modal-root",
    style: {
      zIndex: 95
    },
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) setSlotPick(false);
    }
  }, React.createElement("div", {
    className: "modal",
    style: {
      width: 520,
      maxWidth: "94vw"
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uD56D\uBAA9 \uAC80\uC0C9")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: function onClick() {
      return setSlotPick(false);
    }
  }, CC_I.close)), React.createElement("div", {
    className: "modal-body",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, React.createElement("input", {
    className: "fld-input",
    autoFocus: true,
    value: pickQ,
    onChange: function onChange(e) {
      return setPickQ(e.target.value);
    },
    placeholder: "\uAC80\uC0C9"
  }), React.createElement("div", {
    style: {
      maxHeight: 320,
      overflowY: "auto",
      border: "1px solid var(--line-soft)",
      borderRadius: 10
    }
  }, function () {
    var q = pickQ.trim();
    var SLOT_ROWS = [Array.from({
      length: 10
    }, function (_, i) {
      return {
        key: "문자형" + (i + 1),
        type: "text"
      };
    }), Array.from({
      length: 5
    }, function (_, i) {
      return {
        key: "숫자형" + (i + 1),
        type: "money"
      };
    }), Array.from({
      length: 5
    }, function (_, i) {
      return {
        key: "검색형" + (i + 1),
        type: "lookup"
      };
    })];
    var groups = [].concat(_toConsumableArray(srcGroups ? [{
      name: "조회 기술키",
      items: ccExpandLookup((srcGroups["조회 기술키"] || []).map(function (n) {
        return {
          key: n,
          plain: true
        };
      }))
    }] : []), [{
      name: "입력 기술키" + (scope ? "(" + scope + ")" : ""),
      items: ccExpandLookup(BASE_KEYS.map(function (n) {
        return {
          key: n,
          plain: true
        };
      }))
    }, {
      name: "입력 추가키" + (scope ? "(" + scope + ")" : ""),
      items: ccExpandLookup(activeSlots ? activeSlots.map(function (s) {
        return {
          key: s.key,
          type: s.type,
          label2: s.label
        };
      }) : SLOT_ROWS.flat())
    }]);
    var any = false;
    var out = groups.map(function (g, gi) {
      var applied = new Set((existing || []).map(function (x) {
        return x && x.label;
      }).filter(Boolean));
      var items = g.items.filter(function (it) {
        return (!q || it.key.includes(q)) && !(it.plain && applied.has(it.key));
      });
      if (!items.length) return null;
      any = true;
      return React.createElement(React.Fragment, {
        key: g.name + gi
      }, React.createElement("div", {
        className: "slotpick-grp",
        style: {
          padding: "8px 12px"
        }
      }, g.name), items.map(function (it) {
        if (it.plain) return React.createElement("button", {
          key: g.name + it.key,
          type: "button",
          className: "pickrow",
          onClick: function onClick() {
            setLabel(it.key);
            setSlotPick(false);
            setForceOpen(true);
          }
        }, it.key);
        var taken = !it.view && usedSlots.has(it.key) && (!initial || initial.slot !== it.key);
        return React.createElement("button", {
          key: g.name + it.key,
          type: "button",
          className: "pickrow",
          disabled: taken,
          style: taken ? {
            opacity: .4,
            cursor: "not-allowed"
          } : undefined,
          onClick: function onClick() {
            if (it.view) {
              setLabel(it.key);
              setSlotPick(false);
              setForceOpen(true);
              return;
            }
            pickSlot(it);
            setSlotPick(false);
          }
        }, React.createElement("span", null, it.label2 && it.label2 !== it.key ? it.label2 + " · " + it.key : it.key), React.createElement("span", {
          className: "ae-type"
        }, it.type === "text" ? "문자" : it.type === "money" ? "숫자" : "검색", taken ? " · 사용중" : ""));
      }));
    });
    return React.createElement(React.Fragment, null, out, !any ? React.createElement("div", {
      className: "fld-hint",
      style: {
        padding: 14
      }
    }, "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4") : null);
  }())))) : null, rowsOpen ? React.createElement("div", {
    className: "modal-root",
    style: {
      zIndex: 90
    },
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) setRowsOpen(false);
    }
  }, React.createElement("div", {
    className: "modal",
    style: {
      width: 420,
      maxWidth: "92vw"
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uD56D\uBAA9 \uB9AC\uC2A4\uD2B8 \uB4F1\uB85D"), React.createElement("div", {
    className: "modal-sub"
  }, newListName.trim() || "새 리스트", "\uC5D0 \uB4E4\uC5B4\uAC08 \uAC12\uC744 \uCD94\uAC00\uD558\uC138\uC694."))), React.createElement("div", {
    className: "modal-body",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      maxHeight: 360,
      overflowY: "auto"
    }
  }, rowsDraft.length === 0 ? React.createElement("div", {
    className: "fld-hint"
  }, "\uB4F1\uB85D\uB41C \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null, rowsDraft.map(function (v, i) {
    return React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, React.createElement("span", {
      className: "fld-hint is-mono",
      style: {
        width: 22,
        textAlign: "right"
      }
    }, i + 1), React.createElement("input", {
      className: "fld-input",
      value: v,
      autoFocus: i === rowsDraft.length - 1,
      onChange: function onChange(e) {
        return setRowsDraft(function (p) {
          return p.map(function (x, j) {
            return j === i ? e.target.value : x;
          });
        });
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Enter") {
          e.preventDefault();
          setRowsDraft(function (p) {
            return [].concat(_toConsumableArray(p), [""]);
          });
        }
      }
    }), React.createElement("button", {
      type: "button",
      className: "btn-ghost",
      onClick: function onClick() {
        return setRowsDraft(function (p) {
          return p.filter(function (_, j) {
            return j !== i;
          });
        });
      }
    }, "\uC0AD\uC81C"));
  }), React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    style: {
      alignSelf: "flex-start",
      marginTop: 4
    },
    onClick: function onClick() {
      return setRowsDraft(function (p) {
        return [].concat(_toConsumableArray(p), [""]);
      });
    }
  }, "+ \uC2E0\uADDC")), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      return setRowsOpen(false);
    }
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      setNewListVals(rowsDraft.map(function (v) {
        return v.trim();
      }).filter(Boolean).join("\n"));
      setRowsOpen(false);
    }
  }, "\uD655\uC778"))))) : null);
}
function ccResolveSrc(src, row, baseColumns) {
  var s = String(src || "").trim();
  var part = null;
  var pm = /^(.*)\((코드|값)\)$/.exec(s);
  if (pm) {
    s = pm[1].trim();
    part = pm[2];
  }
  var v;
  var b = (baseColumns || []).find(function (c) {
    return c.label === s;
  });
  if (b) v = row[b.key];else {
    var m = /^(문자형|숫자형|검색형)(\d+)$/.exec(s);
    var g = /^그룹(\d+)$/.exec(s);
    if (m) v = row[(m[1] === "문자형" ? "xt" : m[1] === "숫자형" ? "xn" : "xs") + m[2]];else if (g && Number(g[1]) >= 3) v = row["xs" + (Number(g[1]) - 2)];else v = row[s];
  }
  if (v === undefined || v === null) v = "";
  if (part) {
    var sp = String(v).split(/\s*·\s*/);
    if (sp.length < 2) v = part === "값" ? String(v) : "";else v = part === "코드" ? sp[0] || "" : sp.slice(1).join(" · ");
  }
  return v;
}
function ccExpandLookup(items) {
  var out = [];
  (items || []).forEach(function (it) {
    out.push(it);
    var isLk = it.type === "lookup" || /^(그룹\d+|검색형\d+|그룹형\d+)$/.test(String(it.key || ""));
    if (!isLk) return;
    ["코드", "값"].forEach(function (p) {
      return out.push(_objectSpread(_objectSpread({}, it), {}, {
        key: it.key + "(" + p + ")",
        label2: it.label2 ? it.label2 + "(" + p + ")" : undefined,
        asSource: true
      }));
    });
  });
  return out;
}
function calcFlatCol(col, row, baseColumns) {
  if (!col) return "";
  if (col.type === "dflt") return col.dflt || "";
  if (col.slot && col.type !== "source" && col.type !== "formula" && col.type !== "text") return ccResolveSrc(col.slot, row, baseColumns);
  if (col.type === "source") return ccResolveSrc(col.source, row, baseColumns);
  if (col.type === "text") return col.text || col.dflt || "";
  if (col.type === "formula") {
    var expr = String(col.formula || "");
    (baseColumns || []).forEach(function (c) {
      var v = Number(row[c.key]);
      var num = isFinite(v) ? v : 0;
      if (c.label) expr = expr.split(c.label).join("(" + num + ")");
    });
    if (!/^[0-9+\-*/().\s]+$/.test(expr) || !expr.trim()) return col.dflt || "";
    try {
      var out = Function('"use strict";return (' + expr + ')')();
      return typeof out === "number" && isFinite(out) ? out.toLocaleString("ko-KR") : col.dflt || "";
    } catch (e) {
      return "";
    }
  }
  return "";
}
function useColConfig(_ref15) {
  var allColumns = _ref15.allColumns,
    defaultVisible = _ref15.defaultVisible,
    prefix = _ref15.prefix;
  var K = prefix + ".colcfg.";
  var ls = function ls(k, d) {
    try {
      var v = JSON.parse(localStorage.getItem(K + k));
      return v == null ? d : v;
    } catch (e) {
      return d;
    }
  };
  var save = function save(k, v) {
    try {
      localStorage.setItem(K + k, JSON.stringify(v));
    } catch (e) {}
  };
  var _useState95 = useState(function () {
      return ls("hidden", allColumns.filter(function (c) {
        return !defaultVisible.includes(c.key) && !c.locked;
      }).map(function (c) {
        return c.key;
      }));
    }),
    _useState96 = _slicedToArray(_useState95, 2),
    hidden = _useState96[0],
    setHidden = _useState96[1];
  var _useState97 = useState(function () {
      return ls("order", null);
    }),
    _useState98 = _slicedToArray(_useState97, 2),
    order = _useState98[0],
    setOrder = _useState98[1];
  var _useState99 = useState(function () {
      return ls("widths", {});
    }),
    _useState100 = _slicedToArray(_useState99, 2),
    widths = _useState100[0],
    setWidths = _useState100[1];
  var _useState101 = useState(function () {
      return ls("labels", {});
    }),
    _useState102 = _slicedToArray(_useState101, 2),
    labels = _useState102[0],
    setLabels = _useState102[1];
  var _useState103 = useState(function () {
      return ls("custom", []);
    }),
    _useState104 = _slicedToArray(_useState103, 2),
    custom = _useState104[0],
    setCustom = _useState104[1];
  var _useState105 = useState(function () {
      return ls("views", []);
    }),
    _useState106 = _slicedToArray(_useState105, 2),
    views = _useState106[0],
    setViews = _useState106[1];
  var _useState107 = useState(function () {
      return ls("dflts", {});
    }),
    _useState108 = _slicedToArray(_useState107, 2),
    dflts = _useState108[0],
    setDflts = _useState108[1];
  var _useState109 = useState(function () {
      return ls("activeView", null);
    }),
    _useState110 = _slicedToArray(_useState109, 2),
    activeView = _useState110[0],
    setActiveView = _useState110[1];
  useEffect(function () {
    save("activeView", activeView);
  }, [activeView]);
  var bootedRef = useRef(false);
  useEffect(function () {
    if (bootedRef.current) return;
    if (!views.length) return;
    bootedRef.current = true;
    var code = ls("activeView", null);
    if (code && views.some(function (v) {
      return v.code === code;
    })) applyView(code, true);
  }, [views]);
  var _useState111 = useState(false),
    _useState112 = _slicedToArray(_useState111, 2),
    cfg = _useState112[0],
    setCfg = _useState112[1];
  useEffect(function () {
    return save("hidden", hidden);
  }, [hidden]);
  useEffect(function () {
    return save("order", order);
  }, [order]);
  useEffect(function () {
    return save("widths", widths);
  }, [widths]);
  useEffect(function () {
    return save("labels", labels);
  }, [labels]);
  useEffect(function () {
    return save("custom", custom);
  }, [custom]);
  useEffect(function () {
    return save("views", views);
  }, [views]);
  useEffect(function () {
    return save("dflts", dflts);
  }, [dflts]);
  var baseMap = useMemo(function () {
    return new Map(allColumns.map(function (c) {
      return [c.key, c];
    }));
  }, [allColumns]);
  var hiddenSet = useMemo(function () {
    return new Set(hidden);
  }, [hidden]);
  var allCols = useMemo(function () {
    var customMap = new Map(custom.map(function (c) {
      return [c.key, c];
    }));
    var keys = order && order.length ? order.slice() : [].concat(_toConsumableArray(allColumns.map(function (c) {
      return c.key;
    })), _toConsumableArray(custom.map(function (c) {
      return c.key;
    })));
    [].concat(_toConsumableArray(allColumns.map(function (c) {
      return c.key;
    })), _toConsumableArray(custom.map(function (c) {
      return c.key;
    }))).forEach(function (k) {
      if (!keys.includes(k)) keys.push(k);
    });
    keys = keys.filter(function (k) {
      return baseMap.has(k) || customMap.has(k);
    });
    return keys.map(function (k) {
      var cust = customMap.get(k);
      if (cust) return {
        key: k,
        label: labels[k] || cust.label,
        width: widths[k] ? widths[k] + "px" : cust.width || "120px",
        kind: cust.kind || "custom",
        isCustom: true,
        def: cust,
        hidden: hiddenSet.has(k)
      };
      var b = baseMap.get(k);
      return _objectSpread(_objectSpread({}, b), {}, {
        label: labels[k] || b.label,
        width: widths[k] ? widths[k] + "px" : b.width,
        hidden: hiddenSet.has(k) && !b.locked,
        isCustom: false,
        dflt: dflts[k] || "",
        def: {
          key: k,
          label: labels[k] || b.label,
          dflt: dflts[k] || "",
          _base: true
        }
      });
    });
  }, [order, custom, labels, widths, hiddenSet, allColumns, baseMap, dflts]);
  var visibleCols = useMemo(function () {
    return allCols.filter(function (c) {
      return !c.hidden;
    });
  }, [allCols]);
  var ensureOrder = function ensureOrder() {
    return order && order.length ? order.slice() : allCols.map(function (c) {
      return c.key;
    });
  };
  var toggleCol = function toggleCol(key) {
    var b = baseMap.get(key);
    if (b && b.locked) return;
    setHidden(function (prev) {
      return prev.includes(key) ? prev.filter(function (k) {
        return k !== key;
      }) : [].concat(_toConsumableArray(prev), [key]);
    });
  };
  var renameCol = function renameCol(key, label) {
    return setLabels(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, label));
    });
  };
  var setColDefault = function setColDefault(key, v) {
    return setDflts(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, v || ""));
    });
  };
  var removeCol = function removeCol(key) {
    setCustom(function (prev) {
      return prev.filter(function (c) {
        return c.key !== key;
      });
    });
    setHidden(function (prev) {
      return prev.filter(function (k) {
        return k !== key;
      });
    });
    setOrder(function (prev) {
      return prev ? prev.filter(function (k) {
        return k !== key;
      }) : prev;
    });
  };
  var addCustom = function addCustom(col, afterKey) {
    var code = "열추가 " + String.fromCharCode(65 + custom.length);
    var key = "cx" + Date.now().toString(36);
    setCustom(function (prev) {
      return [].concat(_toConsumableArray(prev), [_objectSpread(_objectSpread({}, col), {}, {
        code: code,
        key: key
      })]);
    });
    var ks = ensureOrder();
    var anchor = afterKey || window.__ccAnchorKey;
    var at = anchor ? ks.indexOf(anchor) : -1;
    if (at >= 0) {
      ks.splice(at + 1, 0, key);
      setOrder(ks);
    }
    window.__ccAnchorKey = null;
  };
  var addCustomMany = function addCustomMany(cols, afterKey) {
    var anchor = afterKey || window.__ccAnchorKey;
    var made = cols.map(function (c, i) {
      return _objectSpread(_objectSpread({}, c), {}, {
        code: "열추가 " + String.fromCharCode(65 + custom.length + i),
        key: "cx" + Date.now().toString(36) + i
      });
    });
    setCustom(function (prev) {
      return [].concat(_toConsumableArray(prev), _toConsumableArray(made));
    });
    var ks = ensureOrder();
    var at = anchor ? ks.indexOf(anchor) : -1;
    if (at >= 0) {
      _callSpread(ks.splice, ks, [at + 1, 0].concat(_toConsumableArray(made.map(function (m) {
        return m.key;
      }))));
      setOrder(ks);
    }
    window.__ccAnchorKey = null;
  };
  var updateCustom = function updateCustom(key, patch) {
    return setCustom(function (prev) {
      return prev.map(function (c) {
        return c.key === key ? _objectSpread(_objectSpread({}, c), patch) : c;
      });
    });
  };
  var setWidth = function setWidth(key, w) {
    return setWidths(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, w));
    });
  };
  var moveCol = function moveCol(fromK, toK) {
    if (fromK === toK) return;
    var ks = ensureOrder();
    var fi = ks.indexOf(fromK),
      ti = ks.indexOf(toK);
    if (fi < 0 || ti < 0) return;
    ks.splice(ti, 0, ks.splice(fi, 1)[0]);
    setOrder(ks);
  };
  var resetCols = function resetCols() {
    setHidden(allColumns.filter(function (c) {
      return !defaultVisible.includes(c.key) && !c.locked;
    }).map(function (c) {
      return c.key;
    }));
    setOrder(null);
    setWidths({});
    setLabels({});
    setCustom([]);
    setActiveView(null);
  };
  var snapshot = function snapshot() {
    return {
      hidden: _toConsumableArray(hidden),
      order: order ? _toConsumableArray(order) : null,
      widths: _objectSpread({}, widths),
      labels: _objectSpread({}, labels),
      custom: custom.map(function (c) {
        return _objectSpread({}, c);
      }),
      dflts: _objectSpread({}, dflts)
    };
  };
  var restore = function restore(s) {
    if (!s) return;
    setHidden(s.hidden || []);
    setOrder(s.order || null);
    setWidths(s.widths || {});
    setLabels(s.labels || {});
    setCustom(s.custom || []);
    setDflts(s.dflts || {});
  };
  var applyView = function applyView(code, silent) {
    var v = views.find(function (x) {
      return x.code === code;
    });
    if (!v) return;
    var c = v.config || {};
    setHidden(c.hidden || []);
    setOrder(c.order || null);
    setWidths(c.widths || {});
    setLabels(c.labels || {});
    setCustom(c.custom || []);
    setDflts(c.dflts || {});
    setActiveView(code);
    if (!silent) showToast(code + ' "' + v.name + '" 화면을 적용했습니다', "info");
  };
  var saveView = function saveView(name) {
    var code = nextViewCode(views);
    setViews(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        code: code,
        name: name,
        config: snapshot()
      }]);
    });
    setActiveView(code);
    showToast(code + ' "' + name + '" 화면을 저장했습니다');
  };
  var overwriteView = function overwriteView(code) {
    var v = views.find(function (x) {
      return x.code === code;
    });
    setViews(function (prev) {
      return prev.map(function (x) {
        return x.code === code ? _objectSpread(_objectSpread({}, x), {}, {
          config: snapshot()
        }) : x;
      });
    });
    setActiveView(code);
    showToast(code + (v ? ' "' + v.name + '"' : "") + " 화면을 현재 상태로 갱신했습니다");
  };
  var renameView = function renameView(code, name) {
    setViews(function (prev) {
      return prev.map(function (v) {
        return v.code === code ? _objectSpread(_objectSpread({}, v), {}, {
          name: name
        }) : v;
      });
    });
    showToast("화면 이름을 변경했습니다", "info");
  };
  var deleteView = function deleteView(code) {
    var v = views.find(function (x) {
      return x.code === code;
    });
    setViews(function (prev) {
      return prev.filter(function (x) {
        return x.code !== code;
      });
    });
    setActiveView(function (a) {
      return a === code ? null : a;
    });
    showToast(code + (v ? ' "' + v.name + '"' : "") + " 화면을 삭제했습니다", "info");
  };
  var cfgSnap = useRef(null);
  useEffect(function () {
    if (cfg) cfgSnap.current = snapshot();
  }, [cfg]);
  var cancelCfg = function cancelCfg() {
    if (cfgSnap.current) restore(cfgSnap.current);
    setCfg(false);
  };
  return {
    cfg: cfg,
    setCfg: setCfg,
    cancelCfg: cancelCfg,
    allCols: allCols,
    visibleCols: visibleCols,
    custom: custom,
    views: views,
    activeView: activeView,
    toggleCol: toggleCol,
    renameCol: renameCol,
    removeCol: removeCol,
    addCustom: addCustom,
    addCustomMany: addCustomMany,
    updateCustom: updateCustom,
    setWidth: setWidth,
    moveCol: moveCol,
    resetCols: resetCols,
    setColDefault: setColDefault,
    applyView: applyView,
    saveView: saveView,
    overwriteView: overwriteView,
    renameView: renameView,
    deleteView: deleteView,
    snapshot: snapshot,
    restore: restore
  };
}
function ColCfgPopover(_ref16) {
  var col = _ref16.col,
    x = _ref16.x,
    y = _ref16.y,
    onAddNew = _ref16.onAddNew,
    onRename = _ref16.onRename,
    onToggle = _ref16.onToggle,
    onRemove = _ref16.onRemove,
    onEdit = _ref16.onEdit,
    onClose = _ref16.onClose;
  if (!col) return null;
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "colpop-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "colpop",
    style: {
      left: x,
      top: y,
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
      window.__ccAnchorKey = col.key;
      onAddNew();
      onClose();
    }
  }, "\uC0C8 \uC5F4 \uCD94\uAC00"), React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      onEdit(col.isCustom ? col.def : {
        key: col.key,
        label: col.label,
        _base: true
      });
      onClose();
    }
  }, "\uC124\uC815"), !col.locked ? React.createElement("button", {
    type: "button",
    className: "colpop-item",
    onClick: function onClick() {
      onToggle(col.key);
      onClose();
    }
  }, col.hidden ? "표시하기" : "숨기기") : null, col.isCustom ? React.createElement("button", {
    type: "button",
    className: "colpop-item colpop-danger",
    onClick: function onClick() {
      onRemove(col.key);
      onClose();
    }
  }, "\uC5F4 \uC0AD\uC81C") : null));
}
function FlatAddColModal(_ref17) {
  var open = _ref17.open,
    initial = _ref17.initial,
    _ref17$baseColumns = _ref17.baseColumns,
    baseColumns = _ref17$baseColumns === void 0 ? [] : _ref17$baseColumns,
    _ref17$srcGroups = _ref17.srcGroups,
    srcGroups = _ref17$srcGroups === void 0 ? [] : _ref17$srcGroups,
    onAdd = _ref17.onAdd,
    onClose = _ref17.onClose;
  var _useState113 = useState(initial ? initial.source || "" : ""),
    _useState114 = _slicedToArray(_useState113, 2),
    source = _useState114[0],
    setSource = _useState114[1];
  var _useState115 = useState(initial ? initial.label : ""),
    _useState116 = _slicedToArray(_useState115, 2),
    label = _useState116[0],
    setLabel = _useState116[1];
  var _useState117 = useState(initial ? initial.type : "formula"),
    _useState118 = _slicedToArray(_useState117, 2),
    type = _useState118[0],
    setType = _useState118[1];
  var _useState119 = useState(initial ? initial.formula || "" : ""),
    _useState120 = _slicedToArray(_useState119, 2),
    formula = _useState120[0],
    setFormula = _useState120[1];
  var _useState121 = useState(initial ? initial.text || "" : ""),
    _useState122 = _slicedToArray(_useState121, 2),
    text = _useState122[0],
    setText = _useState122[1];
  var _useState123 = useState(initial ? initial.dflt || "" : ""),
    _useState124 = _slicedToArray(_useState123, 2),
    dflt = _useState124[0],
    setDflt = _useState124[1];
  var _useState125 = useState(false),
    _useState126 = _slicedToArray(_useState125, 2),
    dfltOpen = _useState126[0],
    setDfltOpen = _useState126[1];
  var _useState127 = useState(false),
    _useState128 = _slicedToArray(_useState127, 2),
    dfltPick = _useState128[0],
    setDfltPick = _useState128[1];
  var _useState129 = useState(""),
    _useState130 = _slicedToArray(_useState129, 2),
    dfltQ = _useState130[0],
    setDfltQ = _useState130[1];
  var CC_ACCOUNTS = [{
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
    code: "120",
    name: "미수금"
  }, {
    code: "146",
    name: "상품"
  }, {
    code: "251",
    name: "외상매입금"
  }, {
    code: "252",
    name: "지급어음"
  }, {
    code: "253",
    name: "미지급금"
  }, {
    code: "255",
    name: "부가세예수금"
  }, {
    code: "135",
    name: "부가세대급금"
  }, {
    code: "401",
    name: "상품매출"
  }, {
    code: "451",
    name: "상품매입"
  }, {
    code: "801",
    name: "직원급여"
  }, {
    code: "831",
    name: "지급수수료"
  }, {
    code: "824",
    name: "운반보관료"
  }, {
    code: "930",
    name: "잡이익"
  }, {
    code: "980",
    name: "잡손실"
  }];
  var inputRef = useRef(null);
  var isDateField = !!(initial && (initial.key === "__date" || initial.key === "date" || initial.kind === "date"));
  var fRef = useRef(null);
  var insertToken = function insertToken(tok) {
    var _el$selectionStart, _el$selectionEnd;
    var el = fRef.current;
    if (!el) {
      setFormula(function (f) {
        return f + tok;
      });
      return;
    }
    var s = (_el$selectionStart = el.selectionStart) !== null && _el$selectionStart !== void 0 ? _el$selectionStart : formula.length,
      e = (_el$selectionEnd = el.selectionEnd) !== null && _el$selectionEnd !== void 0 ? _el$selectionEnd : formula.length;
    var next = formula.slice(0, s) + tok + formula.slice(e);
    setFormula(next);
    setTimeout(function () {
      el.focus();
      var p = s + tok.length;
      el.setSelectionRange(p, p);
    }, 0);
  };
  useEffect(function () {
    if (open) {
      setLabel(initial ? initial.label || "" : "");
      setType(initial ? initial.type || "formula" : "formula");
      setFormula(initial ? initial.formula || "" : "");
      setText(initial ? initial.text || "" : "");
      setDflt(initial ? initial.dflt || "" : "");
    }
  }, [open, initial]);
  useEffect(function () {
    if (open) setTimeout(function () {
      var _inputRef$current2;
      return (_inputRef$current2 = inputRef.current) === null || _inputRef$current2 === void 0 ? void 0 : _inputRef$current2.focus();
    }, 40);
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
    if (!label.trim()) return;
    onAdd({
      label: label.trim(),
      type: type,
      formula: formula,
      text: text,
      dflt: (dflt || "").trim(),
      source: source
    });
  };
  var numCols = baseColumns.filter(function (c) {
    return ["num", "money", "price", "stock"].includes(c.kind);
  });
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 92
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("form", {
    className: "modal modal-newitem",
    style: {
      maxWidth: 480
    },
    onSubmit: submit
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("div", {
    className: "addcol-code-badge"
  }, initial ? initial.code || "열 설정" : "새 열"), React.createElement("input", {
    ref: inputRef,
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
  }, CC_I.close)), React.createElement("div", {
    className: "ni-body"
  }, React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uC5F4 \uC720\uD615"), React.createElement("div", {
    className: "field-chips"
  }, React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(type === "formula" ? "is-on" : ""),
    onClick: function onClick() {
      return setType("formula");
    }
  }, "\uACC4\uC0B0\uC2DD"), srcGroups.length ? React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(type === "source" ? "is-on" : ""),
    onClick: function onClick() {
      return setType("source");
    }
  }, "\uD56D\uBAA9 \uBD88\uB7EC\uC624\uAE30") : null, React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(type === "text" ? "is-on" : ""),
    onClick: function onClick() {
      return setType("text");
    }
  }, "\uACE0\uC815 \uBB38\uAD6C"), React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(type === "dflt" ? "is-on" : ""),
    onClick: function onClick() {
      return setType("dflt");
    }
  }, "\uAE30\uBCF8\uAC12"))), type === "source" ? React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD56D\uBAA9 \uC120\uD0DD"), srcGroups.map(function (g) {
    return React.createElement("div", {
      key: g.title,
      style: {
        marginTop: 8
      }
    }, React.createElement("span", {
      className: "fld-hint",
      style: {
        display: "block",
        marginBottom: 4
      }
    }, g.title), React.createElement("div", {
      className: "field-chips"
    }, ccExpandLookup(g.items.map(function (it) {
      return typeof it === "string" ? {
        key: it
      } : {
        key: it.value,
        label2: it.alias
      };
    })).map(function (it) {
      var v = it.key;
      var al = it.label2;
      return React.createElement("button", {
        key: v,
        type: "button",
        className: "field-chip ".concat(source === v ? "is-on" : ""),
        onClick: function onClick() {
          setSource(v);
          if (!label.trim()) setLabel(al || v);
        }
      }, v, al && al !== v ? React.createElement("span", {
        className: "addcol-slot-tag"
      }, al) : null);
    })));
  })) : type === "formula" ? React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uACC4\uC0B0\uC2DD"), React.createElement("input", {
    ref: fRef,
    className: "fld-input is-mono",
    value: formula,
    onChange: function onChange(e) {
      return setFormula(e.target.value);
    }
  }), React.createElement("div", {
    className: "fx-tool"
  }, React.createElement("div", {
    className: "fx-row"
  }, numCols.map(function (c) {
    return React.createElement("button", {
      type: "button",
      key: c.key,
      className: "fx-chip",
      onClick: function onClick() {
        return insertToken(c.label);
      }
    }, c.label);
  })), React.createElement("div", {
    className: "fx-row"
  }, ["+", "-", "×", "÷", "(", ")"].map(function (op) {
    return React.createElement("button", {
      type: "button",
      key: op,
      className: "fx-op",
      onClick: function onClick() {
        return insertToken(op === "×" ? "*" : op === "÷" ? "/" : op);
      }
    }, op);
  }), React.createElement("button", {
    type: "button",
    className: "fx-op fx-clear",
    onClick: function onClick() {
      return setFormula("");
    }
  }, "\uC9C0\uC6B0\uAE30")))) : type === "dflt" ? isDateField ? React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAE30\uBCF8\uAC12 \xB7 \uC77C\uC790"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, React.createElement("button", {
    type: "button",
    className: "field-chip ".concat(!dflt ? "is-on" : ""),
    onClick: function onClick() {
      return setDflt("");
    }
  }, "\uC624\uB298"), React.createElement(NmDate, {
    className: "fld-input",
    value: /^\d{4}-\d{2}-\d{2}$/.test(dflt) ? dflt : "",
    max: "9999-12-31",
    onChange: function onChange(e) {
      return setDflt(e.target.value);
    },
    style: {
      width: 190
    }
  }))) : React.createElement("div", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uAE30\uBCF8\uAC12 \xB7 \uACC4\uC815\uACFC\uBAA9"), React.createElement("div", {
    className: "cc-lookup"
  }, React.createElement("input", {
    className: "fld-input",
    value: dflt,
    onChange: function onChange(e) {
      return setDflt(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "F2") {
        e.preventDefault();
        setDfltQ(dflt);
        setDfltPick(true);
      }
      if (e.key === "Enter") {
        e.preventDefault();
        var q = dflt.trim();
        var hit = CC_ACCOUNTS.find(function (a) {
          return a.name === q;
        });
        if (!hit && q) {
          setDfltQ(q);
          setDfltPick(true);
        }
      }
    },
    placeholder: "\uACC4\uC815\uACFC\uBAA9 \uAC80\uC0C9"
  }), React.createElement("button", {
    type: "button",
    className: "cc-lookup-btn",
    title: "\uACC4\uC815\uACFC\uBAA9 \uCF54\uB4DC\uB3C4\uC6C0 (F2)",
    onMouseDown: function onMouseDown(e) {
      e.preventDefault();
      setDfltQ(dflt);
      setDfltPick(true);
    }
  }, CC_I.search), dflt ? React.createElement("button", {
    type: "button",
    className: "cc-lookup-clear",
    title: "\uC9C0\uC6B0\uAE30",
    onClick: function onClick() {
      return setDflt("");
    }
  }, "\xD7") : null)) : React.createElement("label", {
    className: "fld"
  }, React.createElement("span", {
    className: "fld-label"
  }, "\uD45C\uC2DC\uD560 \uBB38\uAD6C"), React.createElement("input", {
    className: "fld-input",
    value: text,
    onChange: function onChange(e) {
      return setText(e.target.value);
    }
  }))), dfltPick ? function () {
    var q = (dfltQ || "").trim();
    var list = CC_ACCOUNTS.filter(function (a) {
      return !q || a.name.includes(q) || a.code.includes(q);
    });
    return React.createElement("div", {
      className: "cc-pick-root",
      onMouseDown: function onMouseDown(e) {
        if (e.target.classList.contains("cc-pick-root")) setDfltPick(false);
      }
    }, React.createElement("div", {
      className: "cc-pick"
    }, React.createElement("div", {
      className: "cc-pick-head"
    }, React.createElement("span", {
      className: "cc-pick-title"
    }, "\uACC4\uC815\uACFC\uBAA9 \uCF54\uB4DC\uB3C4\uC6C0"), React.createElement("button", {
      type: "button",
      className: "modal-close",
      onClick: function onClick() {
        return setDfltPick(false);
      }
    }, CC_I.close)), React.createElement("input", {
      className: "cc-acc-q",
      autoFocus: true,
      value: dfltQ,
      onChange: function onChange(e) {
        return setDfltQ(e.target.value);
      },
      placeholder: "\uCF54\uB4DC \uB610\uB294 \uACC4\uC815\uACFC\uBAA9\uBA85",
      onKeyDown: function onKeyDown(e) {
        if (e.key === "Escape") {
          e.stopPropagation();
          setDfltPick(false);
        }
        if (e.key === "Enter" && list[0]) {
          e.preventDefault();
          setDflt(list[0].name);
          if (!label.trim()) setLabel(list[0].name);
          setDfltPick(false);
        }
      }
    }), React.createElement("div", {
      className: "cc-pick-grid cc-pick-h"
    }, React.createElement("div", null, "\uCF54\uB4DC"), React.createElement("div", null, "\uACC4\uC815\uACFC\uBAA9\uBA85")), React.createElement("div", {
      className: "cc-pick-list"
    }, list.length ? list.map(function (a) {
      return React.createElement("button", {
        key: a.code,
        type: "button",
        className: "cc-pick-grid cc-pick-row",
        onClick: function onClick() {
          setDflt(a.name);
          if (!label.trim()) setLabel(a.name);
          setDfltPick(false);
        }
      }, React.createElement("div", {
        className: "cc-acc-code"
      }, a.code), React.createElement("div", null, a.name));
    }) : React.createElement("div", {
      className: "fx-hint",
      style: {
        padding: "14px"
      }
    }, "\uC77C\uCE58\uD558\uB294 \uACC4\uC815\uACFC\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"))));
  }() : null, React.createElement("footer", {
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
var PANEL_FIELD_DEFS = [{
  key: "i_code",
  cat: "품목",
  label: "품목코드",
  get: function get(c) {
    return c.item && c.item.code;
  }
}, {
  key: "i_name",
  cat: "품목",
  label: "품목명",
  get: function get(c) {
    return c.item && c.item.name;
  }
}, {
  key: "i_spec",
  cat: "품목",
  label: "규격",
  get: function get(c) {
    return c.item && c.item.spec;
  }
}, {
  key: "i_unit",
  cat: "품목",
  label: "단위",
  get: function get(c) {
    return c.item && c.item.unit;
  }
}, {
  key: "i_price",
  cat: "품목",
  label: "매입가",
  get: function get(c) {
    return c.item && c.item.price != null ? c.item.price.toLocaleString("ko-KR") : "";
  }
}, {
  key: "i_sell",
  cat: "품목",
  label: "판매가",
  get: function get(c) {
    return c.item && c.item.sell != null ? c.item.sell.toLocaleString("ko-KR") : "";
  }
}, {
  key: "i_stockq",
  cat: "품목",
  label: "재고",
  get: function get(c) {
    return c.item && c.item.stock != null ? c.item.stock.toLocaleString("ko-KR") : "";
  }
}, {
  key: "p_name",
  cat: "거래처",
  label: "거래처명",
  get: function get(c) {
    return c.partner && c.partner.name;
  }
}, {
  key: "p_ceo",
  cat: "거래처",
  label: "대표자",
  get: function get(c) {
    return c.partner && c.partner.ceo;
  }
}, {
  key: "p_biz",
  cat: "거래처",
  label: "사업자번호",
  get: function get(c) {
    return c.partner && c.partner.code;
  }
}, {
  key: "p_phone",
  cat: "거래처",
  label: "전화번호",
  get: function get(c) {
    return c.partner && c.partner.phone;
  }
}, {
  key: "p_addr",
  cat: "거래처",
  label: "주소",
  get: function get(c) {
    return c.partner && c.partner.region;
  }
}, {
  key: "s_stock",
  cat: "재고",
  label: "현재고",
  get: function get(c) {
    return c.item && c.item.stock != null ? c.item.stock.toLocaleString("ko-KR") : "";
  }
}, {
  key: "s_safety",
  cat: "재고",
  label: "안전재고",
  get: function get(c) {
    return c.item && c.item.safety != null ? c.item.safety.toLocaleString("ko-KR") : "";
  }
}, {
  key: "s_eta",
  cat: "재고",
  label: "입고예정",
  get: function get(c) {
    return c.item && c.item.eta;
  }
}, {
  key: "s_loc",
  cat: "재고",
  label: "창고위치",
  get: function get(c) {
    return c.item && c.item.loc;
  }
}, {
  key: "s_last",
  cat: "재고",
  label: "최근입고일",
  get: function get(c) {
    return c.item && c.item.lastIn;
  }
}];
function panelFieldValue(key, ctx) {
  var def = PANEL_FIELD_DEFS.find(function (d) {
    return d.key === key;
  });
  if (!def) return {
    label: key,
    value: ""
  };
  var v = def.get(ctx || {});
  return {
    label: def.label,
    value: v == null || v === "" ? "" : v
  };
}
function PanelFieldPicker(_ref18) {
  var open = _ref18.open,
    _ref18$selected = _ref18.selected,
    selected = _ref18$selected === void 0 ? [] : _ref18$selected,
    onToggle = _ref18.onToggle,
    onClose = _ref18.onClose;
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
  var cats = ["거래처", "품목", "재고"];
  var sel = new Set(selected);
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    style: {
      zIndex: 93
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: onClose
  }), React.createElement("div", {
    className: "modal modal-newitem",
    style: {
      maxWidth: 440
    }
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, "\uC704\uC82F \uD56D\uBAA9 \uCD94\uAC00")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, CC_I.close)), React.createElement("div", {
    className: "ni-body"
  }, cats.map(function (cat) {
    return React.createElement("div", {
      className: "pfp-group",
      key: cat
    }, React.createElement("div", {
      className: "pfp-cat"
    }, cat), React.createElement("div", {
      className: "pfp-chips"
    }, PANEL_FIELD_DEFS.filter(function (d) {
      return d.cat === cat;
    }).map(function (d) {
      return React.createElement("button", {
        type: "button",
        key: d.key,
        className: "field-chip ".concat(sel.has(d.key) ? "is-on" : ""),
        onClick: function onClick() {
          return onToggle(d.key);
        }
      }, d.label);
    })));
  })), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }), React.createElement("div", {
    className: "ff-right"
  }, React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: onClose
  }, "\uC644\uB8CC")))));
}
var PW_IDEAS = ["거래처 전화번호 주소", "거래처 전체", "품목 규격 단위 판매가", "품목 전체", "현재고 안전재고 입고예정", "재고 전체"];
function pwParse(text) {
  var t = " " + String(text || "") + " ";
  var out = [];
  [].concat(PANEL_FIELD_DEFS).sort(function (x, y) {
    return y.label.length - x.label.length;
  }).forEach(function (d) {
    if (t.includes(d.label)) {
      if (!out.includes(d.key)) out.push(d.key);
      t = t.split(d.label).join(" ");
    }
  });
  ["거래처", "품목", "재고"].forEach(function (cat) {
    if (t.includes(cat) && !out.some(function (k) {
      return (PANEL_FIELD_DEFS.find(function (d) {
        return d.key === k;
      }) || {}).cat === cat;
    })) PANEL_FIELD_DEFS.filter(function (d) {
      return d.cat === cat;
    }).forEach(function (d) {
      if (!out.includes(d.key)) out.push(d.key);
    });
  });
  return out;
}
function pwSampleCtx() {
  var rd = function rd(k) {
    try {
      var v = JSON.parse(localStorage.getItem(k) || "[]");
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  };
  var it = rd(NM_LIST_KEY.품목)[0] || null,
    pt = rd(NM_LIST_KEY.거래처)[0] || null;
  return {
    item: it ? {
      code: it.code,
      name: it.name,
      spec: it.spec,
      unit: it.unit,
      price: it.cost != null && it.cost !== "" ? Number(it.cost) : null,
      sell: it.price != null && it.price !== "" ? Number(it.price) : null
    } : null,
    partner: pt ? {
      name: pt.name,
      ceo: pt.ceo,
      code: pt.biz || pt.bizNo || "",
      phone: pt.phone,
      region: pt.addr || pt.region
    } : null
  };
}
function PanelSettingsModal(_ref19) {
  var open = _ref19.open,
    _ref19$initialName = _ref19.initialName,
    initialName = _ref19$initialName === void 0 ? "" : _ref19$initialName,
    _ref19$initialFields = _ref19.initialFields,
    initialFields = _ref19$initialFields === void 0 ? [] : _ref19$initialFields,
    ctx = _ref19.ctx,
    onSave = _ref19.onSave,
    onClose = _ref19.onClose;
  var _useState131 = useState(initialName),
    _useState132 = _slicedToArray(_useState131, 2),
    name = _useState132[0],
    setName = _useState132[1];
  var _useState133 = useState(initialFields),
    _useState134 = _slicedToArray(_useState133, 2),
    fields = _useState134[0],
    setFields = _useState134[1];
  var _useState135 = useState(""),
    _useState136 = _slicedToArray(_useState135, 2),
    ask = _useState136[0],
    setAsk = _useState136[1];
  var _useState137 = useState(null),
    _useState138 = _slicedToArray(_useState137, 2),
    pop = _useState138[0],
    setPop = _useState138[1];
  var _useState139 = useState(false),
    _useState140 = _slicedToArray(_useState139, 2),
    touched = _useState140[0],
    setTouched = _useState140[1];
  var askRef = useRef(null);
  useEffect(function () {
    if (open) {
      setName(initialName);
      setFields(initialFields);
      setAsk("");
      setPop(null);
      setTouched(!!initialName && !/^(위젯|패널)\s*[A-Z0-9]*$/.test(initialName));
      setTimeout(function () {
        return askRef.current && askRef.current.focus();
      }, 40);
    }
  }, [open]);
  var save = function save() {
    var n = name.trim() || "위젯";
    onSave(n, fields);
  };
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        e.preventDefault();
        if (document.querySelector(".nm-pw .wm-pop")) setPop(null);else onClose();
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
  var sample = useMemo(function () {
    return open ? ctx || pwSampleCtx() : null;
  }, [open]);
  if (!open) return null;
  var cats = ["거래처", "품목", "재고"];
  var toggle = function toggle(k) {
    return setFields(function (prev) {
      return prev.includes(k) ? prev.filter(function (x) {
        return x !== k;
      }) : [].concat(_toConsumableArray(prev), [k]);
    });
  };
  var catOf = function catOf(k) {
    return (PANEL_FIELD_DEFS.find(function (d) {
      return d.key === k;
    }) || {}).cat;
  };
  var make = function make(txt) {
    var t = String(txt != null ? txt : ask).trim();
    if (!t) return;
    var ks = pwParse(t);
    if (!ks.length) {
      showToast("항목을 찾지 못했습니다", "info");
      return;
    }
    setFields(ks);
    if (!touched) {
      var cs = cats.filter(function (c) {
        return ks.some(function (k) {
          return catOf(k) === c;
        });
      });
      setName(cs.length === 1 ? cs[0] + " 정보" : cs.join("·"));
    }
  };
  return ReactDOM.createPortal(React.createElement("div", {
    className: "modal-root wm-root nm-pw",
    role: "dialog",
    "aria-modal": "true",
    ref: function ref(el) {
      if (el) el.__nmEsc = function () {
        if (document.querySelector(".nm-pw .wm-pop")) setPop(null);else onClose();
      };
    }
  }, React.createElement("button", {
    type: "button",
    className: "wm-scrim",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }), React.createElement("div", {
    className: "wm"
  }, React.createElement("div", {
    className: "wm-head"
  }, React.createElement("h2", null, "\uC704\uC82F \uC124\uC815"), React.createElement("button", {
    type: "button",
    className: "wm-x",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }, CC_I.close)), React.createElement("div", {
    className: "wm-body"
  }, React.createElement("div", {
    className: "wm-ask"
  }, React.createElement("span", {
    className: "wm-lbl"
  }, "\uBB34\uC5C7\uC744 \uBCFC\uAE4C\uC694?"), React.createElement("textarea", {
    ref: askRef,
    rows: 4,
    value: ask,
    onChange: function onChange(e) {
      return setAsk(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
        e.preventDefault();
        make();
      }
    }
  }), React.createElement("button", {
    type: "button",
    className: "wm-go",
    disabled: !ask.trim(),
    onClick: function onClick() {
      return make();
    }
  }, "\uB9CC\uB4E4\uAE30"), React.createElement("div", {
    className: "wm-ideas"
  }, PW_IDEAS.map(function (t) {
    return React.createElement("button", {
      key: t,
      type: "button",
      onClick: function onClick() {
        setAsk(t);
        make(t);
      }
    }, t);
  }))), React.createElement("div", {
    className: "wm-pv"
  }, React.createElement("label", {
    className: "wm-name"
  }, React.createElement("span", null, "\uC774\uB984"), React.createElement("input", {
    value: name,
    onChange: function onChange(e) {
      setName(e.target.value);
      setTouched(true);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") save();
    }
  })), React.createElement("div", {
    className: "wm-chips"
  }, cats.map(function (c) {
    var n = fields.filter(function (k) {
      return catOf(k) === c;
    }).length;
    return React.createElement("div", {
      className: "wm-chip-w",
      key: c
    }, React.createElement("button", {
      type: "button",
      className: "wm-chip" + (pop === c ? " is-open" : ""),
      onClick: function onClick() {
        return setPop(function (p) {
          return p === c ? null : c;
        });
      }
    }, React.createElement("span", null, c), React.createElement("b", null, n ? n + "개" : "없음"), React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      width: "12",
      height: "12"
    }, React.createElement("path", {
      d: "M6 9l6 6 6-6",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))), pop === c ? React.createElement(React.Fragment, null, React.createElement("div", {
      className: "pw-scrim",
      onClick: function onClick() {
        return setPop(null);
      }
    }), React.createElement("div", {
      className: "wm-pop"
    }, PANEL_FIELD_DEFS.filter(function (d) {
      return d.cat === c;
    }).map(function (d) {
      return React.createElement("button", {
        key: d.key,
        type: "button",
        onClick: function onClick() {
          return toggle(d.key);
        }
      }, React.createElement("span", {
        className: "pw-ck" + (fields.includes(d.key) ? " is-on" : "")
      }, fields.includes(d.key) ? CC_I.check : null), d.label);
    }))) : null);
  })), fields.length ? React.createElement("div", {
    className: "pw-card"
  }, React.createElement("div", {
    className: "pw-card-h"
  }, name.trim() || "위젯"), fields.map(function (k) {
    var fv = panelFieldValue(k, sample);
    return React.createElement("div", {
      className: "pw-row",
      key: k
    }, React.createElement("span", {
      className: "pw-l"
    }, fv.label), React.createElement("span", {
      className: "pw-v"
    }, fv.value === "" ? "—" : fv.value), React.createElement("button", {
      type: "button",
      className: "pw-rm",
      "aria-label": "\uBE7C\uAE30",
      onClick: function onClick() {
        return toggle(k);
      }
    }, CC_I.close));
  })) : React.createElement("div", {
    className: "wm-blank"
  }, React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    width: "28",
    height: "28"
  }, React.createElement("path", {
    d: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3z",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  }))), React.createElement("div", {
    className: "wm-foot"
  }, React.createElement("span", {
    style: {
      flex: 1
    }
  }), React.createElement("button", {
    type: "button",
    className: "wm-btn",
    onClick: onClose
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "wm-btn is-main",
    onClick: save
  }, "\uC800\uC7A5")))))), document.body);
}
(function injectPwCss() {
  if (document.getElementById("nm-pw-css")) return;
  var s = document.createElement("style");
  s.id = "nm-pw-css";
  s.textContent = "\n.nm-pw.wm-root{ position:fixed; inset:0; z-index:95; display:grid; place-items:center; padding:24px; }\n.nm-pw .wm-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); cursor:default; }\n.nm-pw .wm{ position:relative; width:min(880px,100%); max-height:calc(100dvh - 48px); overflow:auto; background:#fff; border-radius:18px; box-shadow:0 30px 80px rgba(0,0,0,.25); display:flex; flex-direction:column; font-family:Inter,\"Noto Sans KR\",system-ui,sans-serif; color:#111; }\n.nm-pw .wm-head{ display:flex; align-items:center; justify-content:space-between; padding:18px 24px 14px; border-bottom:1px solid #F0F0F0; position:sticky; top:0; background:#fff; z-index:6; }\n.nm-pw .wm-head h2{ margin:0; font-size:20px; font-weight:700; }\n.nm-pw .wm-x{ width:36px; height:36px; border:0; border-radius:10px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#111; }\n.nm-pw .wm-x svg{ width:18px; height:18px; }\n.nm-pw .wm-x:hover{ background:#F3F3F3; }\n.nm-pw .wm-body{ display:grid; grid-template-columns:300px 1fr; min-height:440px; }\n.nm-pw .wm-ask{ padding:20px 24px; border-right:1px solid #F0F0F0; display:flex; flex-direction:column; gap:12px; }\n.nm-pw .wm-lbl{ font-size:13px; font-weight:600; color:#444; }\n.nm-pw .wm-ask textarea{ border:2px solid #111; border-radius:12px; padding:12px 14px; font:15px/1.5 Inter,\"Noto Sans KR\",sans-serif; resize:none; outline:none; color:#111; }\n.nm-pw .wm-go{ height:46px; border:0; border-radius:12px; background:#111; color:#fff; font-size:15px; font-weight:600; cursor:pointer; }\n.nm-pw .wm-go:disabled{ opacity:.35; cursor:default; }\n.nm-pw .wm-ideas{ display:flex; flex-wrap:wrap; gap:6px; }\n.nm-pw .wm-ideas button{ height:32px; padding:0 12px; border:1px solid #E2E2E2; border-radius:999px; background:#fff; font-size:13px; color:#111; cursor:pointer; }\n.nm-pw .wm-ideas button:hover{ border-color:#111; }\n.nm-pw .wm-pv{ padding:20px 24px; display:flex; flex-direction:column; gap:14px; background:#FBFBFB; min-width:0; }\n.nm-pw .wm-name{ display:flex; align-items:center; gap:10px; height:44px; border-radius:10px; background:#fff; border:1px solid #E2E2E2; padding:0 12px; color:#6B6B6B; }\n.nm-pw .wm-name span{ font-size:13px; flex:none; }\n.nm-pw .wm-name input{ flex:1; min-width:0; border:0; outline:none; background:transparent; font-size:15px; font-weight:600; color:#111; }\n.nm-pw .wm-name:focus-within{ border-color:#111; }\n.nm-pw .wm-chips{ display:flex; flex-wrap:wrap; gap:6px; }\n.nm-pw .wm-chip-w{ position:relative; }\n.nm-pw .wm-chip{ height:36px; padding:0 12px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:13px; color:#111; display:flex; align-items:center; gap:6px; cursor:pointer; }\n.nm-pw .wm-chip span{ color:#6B6B6B; } .nm-pw .wm-chip b{ font-weight:600; }\n.nm-pw .wm-chip.is-open, .nm-pw .wm-chip:hover{ border-color:#111; }\n.nm-pw .pw-scrim{ position:fixed; inset:0; z-index:4; }\n.nm-pw .wm-pop{ position:absolute; left:0; top:42px; z-index:5; min-width:170px; max-height:320px; overflow:auto; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }\n.nm-pw .wm-pop button{ height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; font-size:14px; text-align:left; cursor:pointer; color:#111; display:flex; align-items:center; gap:8px; white-space:nowrap; }\n.nm-pw .wm-pop button:hover{ background:#F6F6F6; }\n.nm-pw .pw-ck{ width:16px; height:16px; border-radius:5px; border:1.5px solid #CFCFCF; display:grid; place-items:center; flex:none; }\n.nm-pw .pw-ck.is-on{ background:#111; border-color:#111; color:#fff; }\n.nm-pw .pw-ck svg{ width:11px; height:11px; }\n.nm-pw .wm-blank{ flex:1; display:grid; place-items:center; color:#CFCFCF; border:2px dashed #E6E6E6; border-radius:14px; min-height:220px; }\n.nm-pw .pw-card{ flex:1; background:#fff; border:1px solid #E8E8E8; border-radius:14px; padding:14px 16px; display:flex; flex-direction:column; gap:2px; max-width:360px; }\n.nm-pw .pw-card-h{ font-size:14px; font-weight:700; margin-bottom:6px; }\n.nm-pw .pw-row{ display:flex; align-items:center; gap:10px; min-height:32px; border-top:1px solid #F3F3F3; font-size:13px; }\n.nm-pw .pw-l{ color:#6B6B6B; flex:none; min-width:76px; }\n.nm-pw .pw-v{ flex:1; min-width:0; text-align:right; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.nm-pw .pw-rm{ width:22px; height:22px; border:0; border-radius:6px; background:transparent; color:#9A9A9A; display:grid; place-items:center; cursor:pointer; flex:none; }\n.nm-pw .pw-rm:hover{ background:#F0F0F0; color:#111; }\n.nm-pw .pw-rm svg{ width:12px; height:12px; }\n.nm-pw .wm-foot{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }\n.nm-pw .wm-btn{ height:44px; padding:0 18px; border:1px solid #DADADA; border-radius:12px; background:#fff; font-size:14px; cursor:pointer; color:#111; }\n.nm-pw .wm-btn.is-main{ border:0; background:#111; color:#fff; font-weight:600; padding:0 20px; }\n@media (max-width:760px){\n  .nm-pw.wm-root{ padding:0; place-items:end stretch; }\n  .nm-pw .wm{ border-radius:18px 18px 0 0; max-height:92dvh; }\n  .nm-pw .wm-body{ grid-template-columns:1fr; min-height:0; }\n  .nm-pw .wm-ask{ border-right:0; border-bottom:1px solid #F0F0F0; }\n  .nm-pw .pw-card{ max-width:none; }\n}\n";
  document.head.appendChild(s);
})();
function usePanels(newKey, legacyKey) {
  var _useState141 = useState(function () {
      var init = null;
      try {
        var v = JSON.parse(localStorage.getItem(newKey));
        if (Array.isArray(v)) init = v;
      } catch (e) {}
      if (!init) {
        try {
          var old = JSON.parse(localStorage.getItem(legacyKey));
          if (Array.isArray(old) && old.length) init = [{
            id: "base",
            title: "품목 정보",
            fields: old
          }];
        } catch (e) {}
      }
      if (!init || !init.length) init = [{
        id: "base",
        title: "품목 정보",
        fields: []
      }];
      return init;
    }),
    _useState142 = _slicedToArray(_useState141, 2),
    panels = _useState142[0],
    setPanels = _useState142[1];
  useEffect(function () {
    try {
      localStorage.setItem(newKey, JSON.stringify(panels));
    } catch (e) {}
  }, [panels]);
  var nextTitle = function nextTitle() {
    return "위젯 " + String.fromCharCode(65 + Math.max(0, panels.length - 1));
  };
  var addPanel = function addPanel(title, fields) {
    return setPanels(function (p) {
      return [].concat(_toConsumableArray(p), [{
        id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        title: title || "위젯 " + String.fromCharCode(65 + p.length),
        fields: Array.isArray(fields) ? _toConsumableArray(fields) : [],
        zone: "right"
      }]);
    });
  };
  var removePanel = function removePanel(id) {
    return setPanels(function (p) {
      return p.filter(function (x) {
        return x.id !== id;
      });
    });
  };
  var renamePanel = function renamePanel(id, title) {
    return setPanels(function (p) {
      return p.map(function (x) {
        return x.id === id ? _objectSpread(_objectSpread({}, x), {}, {
          title: title
        }) : x;
      });
    });
  };
  var toggleField = function toggleField(id, key) {
    return setPanels(function (p) {
      return p.map(function (x) {
        return x.id === id ? _objectSpread(_objectSpread({}, x), {}, {
          fields: x.fields.includes(key) ? x.fields.filter(function (k) {
            return k !== key;
          }) : [].concat(_toConsumableArray(x.fields), [key])
        }) : x;
      });
    });
  };
  var movePanel = function movePanel(fromId, toId) {
    return setPanels(function (p) {
      if (fromId === toId) return p;
      var arr = p.slice();
      var fi = arr.findIndex(function (x) {
          return x.id === fromId;
        }),
        ti = arr.findIndex(function (x) {
          return x.id === toId;
        });
      if (fi < 0 || ti < 0) return p;
      var tz = arr[ti].zone || "right";
      var moved = _objectSpread(_objectSpread({}, arr[fi]), {}, {
        zone: tz
      });
      arr.splice(fi, 1);
      var ni = arr.findIndex(function (x) {
        return x.id === toId;
      });
      arr.splice(ni, 0, moved);
      return arr;
    });
  };
  var moveToZone = function moveToZone(id, zone) {
    return setPanels(function (p) {
      var fi = p.findIndex(function (x) {
        return x.id === id;
      });
      if (fi < 0) return p;
      var arr = p.slice();
      var moved = _objectSpread(_objectSpread({}, arr[fi]), {}, {
        zone: zone
      });
      arr.splice(fi, 1);
      arr.push(moved);
      return arr;
    });
  };
  var setPanelWidth = function setPanelWidth(id, w) {
    return setPanels(function (p) {
      return p.map(function (x) {
        return x.id === id ? _objectSpread(_objectSpread({}, x), {}, {
          width: w
        }) : x;
      });
    });
  };
  var setPanelHeight = function setPanelHeight(id, h) {
    return setPanels(function (p) {
      return p.map(function (x) {
        return x.id === id ? _objectSpread(_objectSpread({}, x), {}, {
          height: h
        }) : x;
      });
    });
  };
  var setPanelFields = function setPanelFields(id, fields) {
    return setPanels(function (p) {
      return p.map(function (x) {
        return x.id === id ? _objectSpread(_objectSpread({}, x), {}, {
          fields: _toConsumableArray(fields)
        }) : x;
      });
    });
  };
  var toggleHidden = function toggleHidden(id) {
    return setPanels(function (p) {
      return p.map(function (x) {
        return x.id === id ? _objectSpread(_objectSpread({}, x), {}, {
          hidden: !x.hidden
        }) : x;
      });
    });
  };
  var dragRef = useRef(null);
  var replacePanels = function replacePanels(arr) {
    return setPanels(Array.isArray(arr) ? arr.map(function (x) {
      return _objectSpread(_objectSpread({}, x), {}, {
        fields: _toConsumableArray(x.fields || [])
      });
    }) : function (p) {
      return p;
    });
  };
  return {
    panels: panels,
    addPanel: addPanel,
    removePanel: removePanel,
    renamePanel: renamePanel,
    toggleField: toggleField,
    setPanelFields: setPanelFields,
    toggleHidden: toggleHidden,
    movePanel: movePanel,
    moveToZone: moveToZone,
    setPanelWidth: setPanelWidth,
    setPanelHeight: setPanelHeight,
    replacePanels: replacePanels,
    dragRef: dragRef,
    nextTitle: nextTitle
  };
}
function usePanelResize(onSet, onSetH) {
  var st = useRef(null);
  useEffect(function () {
    var move = function move(e) {
      var c = st.current;
      if (!c) return;
      if (c.m !== "h") onSet(c.id, Math.max(140, Math.round(c.w + (e.clientX - c.x))));
      if (c.m !== "w" && onSetH) onSetH(c.id, Math.max(80, Math.round(c.h + (e.clientY - c.y))));
    };
    var up = function up() {
      if (!st.current) return;
      st.current = null;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return function () {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [onSet, onSetH]);
  return function (id, el, m) {
    return function (e) {
      e.preventDefault();
      e.stopPropagation();
      var aside = el.closest(".recside");
      var r = aside.getBoundingClientRect();
      st.current = {
        id: id,
        m: m || "w",
        x: e.clientX,
        y: e.clientY,
        w: r.width,
        h: r.height
      };
      document.body.style.userSelect = "none";
      document.body.style.cursor = m === "h" ? "row-resize" : m === "wh" ? "nwse-resize" : "col-resize";
    };
  };
}
function InfoPanelBody(_ref20) {
  var api = _ref20.api,
    ctx = _ref20.ctx,
    cfg = _ref20.cfg,
    onAddField = _ref20.onAddField,
    onRenamePanel = _ref20.onRenamePanel,
    onAddPanel = _ref20.onAddPanel,
    panels = _ref20.panels,
    baseId = _ref20.baseId,
    renderBaseExtra = _ref20.renderBaseExtra,
    subFor = _ref20.subFor,
    zone = _ref20.zone;
  var startRz = usePanelResize(api.setPanelWidth, api.setPanelHeight);
  var drag = api.dragRef;
  var _useState143 = useState(null),
    _useState144 = _slicedToArray(_useState143, 2),
    menuFor = _useState144[0],
    setMenuFor = _useState144[1];
  var openMenu = function openMenu(e, id) {
    var b = e.currentTarget.getBoundingClientRect();
    setMenuFor({
      id: id,
      x: Math.max(8, b.right - 150),
      y: b.bottom + 4
    });
  };
  var all = panels || api.panels;
  var list = zone ? all.filter(function (pn) {
    return (pn.zone || "right") === zone;
  }) : all;
  var zoneDrop = function zoneDrop(e) {
    e.preventDefault();
    if (drag.current && zone) api.moveToZone(drag.current, zone);
    drag.current = null;
  };
  var dragProps = function dragProps(id) {
    return {
      draggable: true,
      onDragStart: function onDragStart(e) {
        drag.current = id;
        try {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", id);
        } catch (er) {}
        setTimeout(function () {
          return document.body.classList.add("nm-wg-drag");
        }, 0);
      },
      onDragEnd: function onDragEnd() {
        setTimeout(function () {
          return document.body.classList.remove("nm-wg-drag");
        }, 0);
      },
      onDragOver: function onDragOver(e) {
        return e.preventDefault();
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        if (drag.current) api.movePanel(drag.current, id);
        drag.current = null;
      }
    };
  };
  if (cfg) {
    return React.createElement("div", {
      className: "pz pz-".concat(zone || "right"),
      onDragOver: function onDragOver(e) {
        return e.preventDefault();
      },
      onDrop: zoneDrop
    }, list.map(function (pn) {
      return React.createElement("aside", _objectSpread({
        className: "recside rs-col",
        key: pn.id,
        style: _objectSpread(_objectSpread({}, pn.width ? {
          width: pn.width + "px"
        } : {}), pn.height ? {
          height: pn.height + "px"
        } : {})
      }, dragProps(pn.id)), React.createElement("span", {
        className: "rs-col-rz",
        onMouseDown: function onMouseDown(e) {
          return startRz(pn.id, e.currentTarget, "w")(e);
        },
        title: "\uB108\uBE44 \uC870\uC808"
      }), React.createElement("span", {
        className: "rs-col-rzh",
        onMouseDown: function onMouseDown(e) {
          return startRz(pn.id, e.currentTarget, "h")(e);
        },
        title: "\uB192\uC774 \uC870\uC808"
      }), React.createElement("span", {
        className: "rs-col-rzc",
        onMouseDown: function onMouseDown(e) {
          return startRz(pn.id, e.currentTarget, "wh")(e);
        },
        title: "\uD06C\uAE30 \uC870\uC808"
      }), React.createElement("div", {
        className: "rs-col-h",
        title: "\uB4DC\uB798\uADF8\uB85C \uC704\uCE58 \uBCC0\uACBD"
      }, React.createElement("span", {
        className: "rs-panel-grip"
      }, "\u283F"), React.createElement("span", {
        className: "rs-panel-t"
      }, pn.title), React.createElement("button", {
        type: "button",
        className: "rs-wg-more",
        onMouseDown: function onMouseDown(e) {
          return e.stopPropagation();
        },
        onClick: function onClick(e) {
          return openMenu(e, pn.id);
        },
        title: "\uC704\uC82F \uBA54\uB274",
        "aria-label": "\uC704\uC82F \uBA54\uB274"
      }, "\u22EF")), menuFor && menuFor.id === pn.id ? React.createElement(React.Fragment, null, React.createElement("div", {
        className: "colpop-scrim",
        onClick: function onClick() {
          return setMenuFor(null);
        }
      }), React.createElement("div", {
        className: "colpop",
        style: {
          position: "fixed",
          left: menuFor.x,
          top: menuFor.y
        }
      }, React.createElement("button", {
        type: "button",
        className: "colpop-item",
        onClick: function onClick() {
          onRenamePanel(pn.id, pn.title);
          setMenuFor(null);
        }
      }, "\uC704\uC82F \uC124\uC815"), React.createElement("button", {
        type: "button",
        className: "colpop-item",
        onClick: function onClick() {
          onAddField(pn.id);
          setMenuFor(null);
        }
      }, "\uD56D\uBAA9 \uCD94\uAC00"), React.createElement("button", {
        type: "button",
        className: "colpop-item colpop-danger",
        onClick: function onClick() {
          api.removePanel(pn.id);
          setMenuFor(null);
        }
      }, "\uC704\uC82F \uC0AD\uC81C"))) : null, React.createElement("div", {
        className: "rs-col-body ".concat(pn.hidden ? "is-colhidden" : "")
      }, pn.fields.length === 0 ? null : pn.fields.map(function (k) {
        var f = panelFieldValue(k, ctx);
        return React.createElement("div", {
          className: "rs-info-row",
          key: k
        }, React.createElement("span", {
          className: "rs-info-k"
        }, f.label), React.createElement("span", {
          className: "rs-info-v"
        }, f.value || "—"), React.createElement("button", {
          type: "button",
          className: "rs-info-rm",
          title: "\uC81C\uAC70",
          onClick: function onClick() {
            return api.toggleField(pn.id, k);
          }
        }, CC_I.close));
      }), React.createElement("div", {
        style: {
          padding: "6px 10px 10px"
        }
      }, React.createElement("button", {
        type: "button",
        className: "rs-cfg-add",
        onClick: function onClick() {
          return onAddField(pn.id);
        }
      }, "\uFF0B \uD56D\uBAA9 \uCD94\uAC00"))));
    }), !zone || zone === "right" ? React.createElement("aside", {
      className: "recside rs-col rs-col-add"
    }, React.createElement("button", {
      type: "button",
      className: "rs-cfg-add rs-add-panel",
      onClick: function onClick() {
        return onAddPanel ? onAddPanel() : api.addPanel();
      }
    }, "\uFF0B \uC704\uC82F \uCD94\uAC00")) : React.createElement("div", {
      className: "pz-hint"
    }));
  }
  var isVisible = function isVisible(pn) {
    return pn.id === baseId || pn.fields.length > 0;
  };
  var visible = list.filter(isVisible);
  if (!visible.length) return null;
  return React.createElement("div", {
    className: "pz pz-".concat(zone || "right")
  }, visible.map(function (pn) {
    return React.createElement("aside", {
      className: "recside rs-col",
      key: pn.id,
      style: _objectSpread(_objectSpread({}, pn.width ? {
        width: pn.width + "px"
      } : {}), pn.height ? {
        height: pn.height + "px"
      } : {})
    }, React.createElement("div", {
      className: "rs-head"
    }, React.createElement("div", {
      className: "rs-head-top"
    }, React.createElement("div", {
      className: "rs-title rs-col-title"
    }, pn.title)), subFor ? React.createElement("div", {
      className: "rs-sub"
    }, subFor(pn)) : null), React.createElement("div", {
      className: "rs-col-body"
    }, pn.fields.map(function (k) {
      var f = panelFieldValue(k, ctx);
      return React.createElement("div", {
        className: "rs-info-row",
        key: k
      }, React.createElement("span", {
        className: "rs-info-k"
      }, f.label), React.createElement("span", {
        className: "rs-info-v"
      }, f.value || "—"));
    }), pn.id === baseId && renderBaseExtra ? renderBaseExtra() : null));
  }));
}
function SearchCondModal(_ref21) {
  var open = _ref21.open,
    _ref21$prefix = _ref21.prefix,
    prefix = _ref21$prefix === void 0 ? "common" : _ref21$prefix,
    _ref21$title = _ref21.title,
    title = _ref21$title === void 0 ? "조건 검색" : _ref21$title,
    sub = _ref21.sub,
    _ref21$fields = _ref21.fields,
    fields = _ref21$fields === void 0 ? [] : _ref21$fields,
    _ref21$zIndex = _ref21.zIndex,
    zIndex = _ref21$zIndex === void 0 ? 70 : _ref21$zIndex,
    onReset = _ref21.onReset,
    onSearch = _ref21.onSearch,
    onClose = _ref21.onClose;
  var K = "nm.searchcfg." + prefix;
  var _useState145 = useState([]),
    _useState146 = _slicedToArray(_useState145, 2),
    hidden = _useState146[0],
    setHidden = _useState146[1];
  var _useState147 = useState(false),
    _useState148 = _slicedToArray(_useState147, 2),
    cfg = _useState148[0],
    setCfg = _useState148[1];
  useEffect(function () {
    try {
      var v = JSON.parse(localStorage.getItem(K));
      setHidden(Array.isArray(v) ? v : []);
    } catch (e) {
      setHidden([]);
    }
  }, [K]);
  useEffect(function () {
    if (!open) setCfg(false);
  }, [open]);
  var save = function save(next) {
    setHidden(next);
    try {
      localStorage.setItem(K, JSON.stringify(next));
    } catch (e) {}
  };
  var toggle = function toggle(k) {
    return save(hidden.indexOf(k) >= 0 ? hidden.filter(function (x) {
      return x !== k;
    }) : hidden.concat([k]));
  };
  useEffect(function () {
    if (!open) return;
    var fn = function fn(e) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        e.preventDefault();
        if (cfg) setCfg(false);else onClose && onClose();
      } else if (e.key === "F10") {
        e.stopImmediatePropagation();
        e.preventDefault();
        setCfg(function (v) {
          return !v;
        });
      } else if (e.key === "F8" && !cfg) {
        e.stopImmediatePropagation();
        e.preventDefault();
        onSearch && onSearch();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  }, [open, cfg, onClose, onSearch]);
  if (!open) return null;
  var all = fields.filter(Boolean);
  var shown = cfg ? all : all.filter(function (f) {
    return hidden.indexOf(f.key) < 0;
  });
  return React.createElement("div", {
    className: "modal-root",
    role: "dialog",
    "aria-modal": "true",
    "data-search-modal": "",
    style: {
      zIndex: zIndex
    }
  }, React.createElement("div", {
    className: "modal-scrim",
    onClick: function onClick() {
      if (cfg) setCfg(false);else onClose && onClose();
    }
  }), React.createElement("div", {
    className: "modal modal-newitem"
  }, React.createElement("header", {
    className: "modal-head"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "modal-title"
  }, title, cfg ? " · 화면설정" : ""), React.createElement("div", {
    className: "modal-sub"
  }, cfg ? null : sub)), React.createElement("div", {
    className: "sc-head-act"
  }, React.createElement("button", {
    type: "button",
    className: "sc-cfg-btn" + (cfg ? " is-on" : ""),
    onClick: function onClick() {
      return setCfg(function (v) {
        return !v;
      });
    }
  }, "\uD654\uBA74\uC124\uC815 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F10")), React.createElement("button", {
    type: "button",
    className: "modal-close",
    onClick: onClose
  }, CC_I.close))), React.createElement("div", {
    className: "ni-body sc-body" + (cfg ? " is-cfg" : "")
  }, React.createElement("div", {
    className: "ni-grid"
  }, shown.map(function (f) {
    if (!cfg) return React.createElement(React.Fragment, {
      key: f.key
    }, f.node);
    var off = hidden.indexOf(f.key) >= 0;
    return React.createElement("div", {
      className: "sc-cfg-item" + (off ? " is-off" : ""),
      key: f.key,
      onClick: function onClick() {
        return toggle(f.key);
      },
      title: off ? "클릭하여 표시" : "클릭하여 숨김"
    }, React.createElement("span", {
      className: "sc-chk"
    }, off ? null : CC_I.check), React.createElement("div", {
      className: "sc-cfg-inner"
    }, f.node));
  })), !shown.length ? React.createElement("div", {
    className: "sc-empty"
  }, "\uD45C\uC2DC\uD560 \uAC80\uC0C9 \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.") : null), React.createElement("footer", {
    className: "modal-foot"
  }, React.createElement("div", {
    className: "ff-left"
  }, cfg ? React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: function onClick() {
      return save([]);
    }
  }, "\uBAA8\uB4E0 \uD56D\uBAA9 \uD45C\uC2DC") : React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onReset
  }, "\uCD08\uAE30\uD654")), React.createElement("div", {
    className: "ff-right"
  }, cfg ? React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: function onClick() {
      setCfg(false);
      showToast("검색 항목 설정을 적용했습니다");
    }
  }, "\uC124\uC815 \uC644\uB8CC") : React.createElement(React.Fragment, null, React.createElement("button", {
    type: "button",
    className: "btn-ghost",
    onClick: onClose
  }, "\uB2EB\uAE30"), React.createElement("button", {
    type: "button",
    className: "btn-primary",
    onClick: onSearch
  }, "\uAC80\uC0C9 ", React.createElement("kbd", {
    className: "btn-kbd"
  }, "F8")))))));
}
function SearchCondChips(_ref22) {
  var _ref22$items = _ref22.items,
    items = _ref22$items === void 0 ? [] : _ref22$items,
    onClear = _ref22.onClear;
  var list = items.filter(function (f) {
    return f && String(f.value == null ? "" : f.value).trim() !== "" && f.value !== "전체";
  });
  if (!list.length) return null;
  return React.createElement("div", {
    className: "sc-chips"
  }, React.createElement("span", {
    className: "sc-chips-k"
  }, "\uAC80\uC0C9\uC870\uAC74"), list.map(function (f) {
    return React.createElement("span", {
      className: "sc-chip",
      key: f.key
    }, React.createElement("b", null, f.label), String(f.value));
  }), onClear ? React.createElement("button", {
    type: "button",
    className: "sc-chip-clear",
    onClick: onClear
  }, "\uC870\uAC74 \uD574\uC81C") : null);
}
var CC_DOC_KEY = {
  매입: "nonamed.docs.purchase.v1",
  매출: "nonamed.docs.sales.v1"
};
function nmSlimDocs(docs) {
  return (docs || []).filter(function (d) {
    return d && !d.deleted;
  }).map(function (d) {
    return {
      id: d.id,
      date: d.date,
      partner: d.partner,
      partnerCode: nmPK(d),
      status: d.status,
      lines: (d.lines || []).map(function (l) {
        return {
          code: nmIK(l),
          item: l.item || l.name,
          spec: l.spec || "",
          qty: Number(l.qty) || 0
        };
      })
    };
  });
}
function publishDocs(kind, docs) {
  try {
    var slim = nmSlimDocs(docs);
    localStorage.setItem(CC_DOC_KEY[kind], JSON.stringify(slim));
    window.dispatchEvent(new CustomEvent("nonamed:docs", {
      detail: {
        kind: kind
      }
    }));
  } catch (e) {}
}
function readDocs(kind) {
  try {
    var l = JSON.parse(localStorage.getItem(kind === "매출" ? "nonamed.list.sales.v1" : "nonamed.list.purchase.v1"));
    if (Array.isArray(l)) return nmSlimDocs(l);
  } catch (e) {}
  try {
    var v = JSON.parse(localStorage.getItem(CC_DOC_KEY[kind]));
    return Array.isArray(v) ? v : null;
  } catch (e) {
    return null;
  }
}
function useDocPublish(kind, docs) {
  useEffect(function () {
    publishDocs(kind, docs);
  }, [kind, docs]);
}
function nmRealCo() {
  try {
    var s = JSON.parse(localStorage.getItem("nonamed.session.v1"));
    return !!(s && s.companyId && s.companyId !== "tpl");
  } catch (e) {
    return false;
  }
}
window.nmRealCo = nmRealCo;
function usePersistedList(key, initial0) {
  var initial = nmRealCo() ? [] : initial0;
  var read = function read() {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      return Array.isArray(v) ? v : null;
    } catch (e) {
      return null;
    }
  };
  var _useState149 = useState(function () {
      return read() || (typeof initial === "function" ? initial() : initial) || [];
    }),
    _useState150 = _slicedToArray(_useState149, 2),
    list = _useState150[0],
    setList = _useState150[1];
  var skip = useRef(false),
    keyRef = useRef(key);
  useEffect(function () {
    if (keyRef.current !== key) {
      keyRef.current = key;
      skip.current = true;
      setList(read() || (typeof initial === "function" ? initial() : initial) || []);
      return;
    }
    if (skip.current) {
      skip.current = false;
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify(list));
      window.dispatchEvent(new CustomEvent("nonamed:list", {
        detail: {
          key: key
        }
      }));
    } catch (e) {}
  }, [key, list]);
  useEffect(function () {
    var fn = function fn(e) {
      if (e && e.detail && e.detail.key && e.detail.key !== key) return;
      if (e && e.key && e.key !== key) return;
      var v = read();
      if (v && JSON.stringify(v) !== JSON.stringify(list)) {
        skip.current = true;
        setList(v);
      }
    };
    window.addEventListener("nonamed:list", fn);
    window.addEventListener("storage", fn);
    return function () {
      window.removeEventListener("nonamed:list", fn);
      window.removeEventListener("storage", fn);
    };
  }, [key, list]);
  return [list, setList];
}
window.__nmLastSaved = window.__nmLastSaved || {};
function stampSaved(row) {
  if (row && row.id != null) window.__nmLastSaved[String(row.id)] = Date.now();
  window.__nmLastSavedId = row && row.id != null ? String(row.id) : null;
  return row;
}
function isRecent(row) {
  return !!row && row.id != null && window.__nmLastSavedId === String(row.id);
}
var NM_LIST_KEY = {
  매입: "nonamed.list.purchase.v1",
  매출: "nonamed.list.sales.v1",
  거래처: "nonamed.list.partners.v1",
  품목: "nonamed.list.items.v1",
  세금: "nonamed.list.tax.v1",
  계좌: "nonamed.list.accounts.v1",
  사원: "nonamed.list.employees.v1"
};
function readPartnerList() {
  try {
    var v = JSON.parse(localStorage.getItem(NM_LIST_KEY.거래처));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
function readItemList() {
  try {
    var v = JSON.parse(localStorage.getItem(NM_LIST_KEY.품목));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
var NM_SEARCH_SKIP = ["print", "check", "no", "_chk", "go"];
function nmSearchText(row, cols, valOf) {
  return (cols || []).filter(function (c) {
    return c && !NM_SEARCH_SKIP.includes(c.key);
  }).map(function (c) {
    var v;
    try {
      v = valOf ? valOf(row, c) : row[c.key];
    } catch (e) {
      v = "";
    }
    if (v == null || _typeof(v) === "object") return "";
    if (typeof v === "number") return v + " " + v.toLocaleString("ko-KR");
    return String(v);
  }).join(" ").toLowerCase();
}
function nmSearchRow(row, cols, q, valOf) {
  var t = String(q || "").trim().toLowerCase();
  if (!t) return true;
  var txt = nmSearchText(row, cols, valOf);
  return t.split(/\s+/).every(function (w) {
    return txt.includes(w);
  });
}
function nmSearchHint(cols) {
  var ls = (cols || []).filter(function (c) {
    return c && !NM_SEARCH_SKIP.includes(c.key) && c.label;
  }).map(function (c) {
    return c.label;
  });
  return ls.length ? ls.slice(0, 4).join(", ") + (ls.length > 4 ? " 등" : "") + " 검색" : "검색";
}
var NM_SHEETJS = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
var __nmXlsxP = null;
function nmLoadXlsx() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (__nmXlsxP) return __nmXlsxP;
  __nmXlsxP = new Promise(function (res, rej) {
    var sc = document.createElement("script");
    sc.src = NM_SHEETJS;
    sc.onload = function () {
      return window.XLSX ? res(window.XLSX) : rej(new Error("xlsx"));
    };
    sc.onerror = function () {
      __nmXlsxP = null;
      rej(new Error("xlsx"));
    };
    document.head.appendChild(sc);
  });
  return __nmXlsxP;
}
var NM_TEXT_COL = /코드|번호|전화|휴대|팩스|사업자|우편|바코드|계좌|ID|id/;
function nmCellOut(v, head) {
  if (v == null || v === "—") return "";
  if (typeof v === "number") return isFinite(v) ? v : "";
  var t = String(v);
  if (NM_TEXT_COL.test(head || "")) return t;
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) return Number(t.replace(/,/g, ""));
  if (/^-?(0|[1-9]\d{0,14})(\.\d+)?$/.test(t)) return Number(t);
  return t;
}
function nmExcel(_x, _x2, _x3, _x4) {
  return _nmExcel.apply(this, arguments);
}
function _nmExcel() {
  _nmExcel = _asyncToGenerator(_regenerator().m(function _callee4(filename, headers, matrix, sheetName) {
    var base, rows, X, ws, wb, out, url, el, esc, blob, _url, a, _t2;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          base = String(filename || "목록").replace(/\.(csv|xlsx)$/i, "");
          rows = (matrix || []).map(function (r) {
            return r.map(function (v, i) {
              return nmCellOut(v, headers[i]);
            });
          });
          _context4.p = 1;
          _context4.n = 2;
          return nmLoadXlsx();
        case 2:
          X = _context4.v;
          ws = X.utils.aoa_to_sheet([headers].concat(_toConsumableArray(rows)));
          headers.forEach(function (h, i) {
            for (var r = 1; r <= rows.length; r++) {
              var ref = X.utils.encode_cell({
                r: r,
                c: i
              });
              var c = ws[ref];
              if (c && typeof c.v === "string") c.t = "s";else if (c && typeof c.v === "number" && !NM_TEXT_COL.test(h)) c.z = Number.isInteger(c.v) ? "#,##0" : "#,##0.##";
            }
          });
          ws["!cols"] = headers.map(function (h, i) {
            return {
              wch: Math.min(40, _callSpread(Math.max, Math, [6, String(h).length * 2 + 2].concat(_toConsumableArray(rows.slice(0, 200).map(function (r) {
                return String(r[i] == null ? "" : r[i]).length * 1.6 + 2;
              })))))
            };
          });
          wb = X.utils.book_new();
          X.utils.book_append_sheet(wb, ws, (sheetName || base).slice(0, 31).replace(/[\\/?*[\]:]/g, " "));
          out = X.write(wb, {
            type: "array",
            bookType: "xlsx"
          });
          url = URL.createObjectURL(new Blob([out], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          }));
          el = document.createElement("a");
          el.href = url;
          el.download = base + ".xlsx";
          document.body.appendChild(el);
          el.click();
          el.remove();
          setTimeout(function () {
            return URL.revokeObjectURL(url);
          }, 1500);
          _context4.n = 4;
          break;
        case 3:
          _context4.p = 3;
          _t2 = _context4.v;
          esc = function esc(v) {
            var t = v == null ? "" : String(v);
            return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
          };
          blob = new Blob(["﻿" + [headers].concat(_toConsumableArray(rows)).map(function (r) {
            return r.map(esc).join(",");
          }).join("\r\n")], {
            type: "text/csv;charset=utf-8;"
          });
          _url = URL.createObjectURL(blob);
          a = document.createElement("a");
          a.href = _url;
          a.download = base + ".csv";
          a.click();
          setTimeout(function () {
            return URL.revokeObjectURL(_url);
          }, 1000);
        case 4:
          return _context4.a(2);
      }
    }, _callee4, null, [[1, 3]]);
  }));
  return _nmExcel.apply(this, arguments);
}
function nmStockMap() {
  var items = [];
  try {
    items = JSON.parse(localStorage.getItem(NM_LIST_KEY.품목)) || [];
  } catch (e) {}
  var byId = {};
  (items || []).forEach(function (it) {
    byId[it.id] = String(it.code || it.id);
  });
  var m = {};
  var add = function add(k, q) {
    if (!k || !q) return;
    m[k] = (m[k] || 0) + q;
  };
  ["매입", "매출"].forEach(function (kind) {
    return (readDocs(kind) || []).forEach(function (d) {
      if (!d || d.deleted || d.status && d.status !== "완료") return;
      (d.lines || []).forEach(function (l) {
        return add(nmIK(l), (kind === "매입" ? 1 : -1) * (Number(l.qty) || 0));
      });
    });
  });
  nmResolveAdj().forEach(function (e) {
    return add(e.code, e.qty);
  });
  return nmApplyLinks(m).stock;
}
function nmAdjEvents(adjDocs, opt) {
  opt = opt || {};
  var items = [];
  try {
    items = JSON.parse(localStorage.getItem(NM_LIST_KEY.품목)) || [];
  } catch (e) {}
  var byId = {};
  (items || []).forEach(function (it) {
    byId[it.id] = String(it.code || it.id);
  });
  if (!adjDocs) {
    try {
      adjDocs = JSON.parse(localStorage.getItem("nonamed.docs.adjust.v1")) || [];
    } catch (e) {
      adjDocs = [];
    }
  }
  var ev = [];
  ["매입", "매출"].forEach(function (kind) {
    return (readDocs(kind) || []).forEach(function (d) {
      if (!d || d.deleted || d.status && d.status !== "완료") return;
      (d.lines || []).forEach(function (l) {
        var q = Number(l.qty) || 0;
        if (q) ev.push({
          date: String(d.date).slice(0, 10),
          ord: 0,
          id: d.id,
          code: nmIK(l),
          d: (kind === "매입" ? 1 : -1) * q
        });
      });
    });
  });
  (adjDocs || []).forEach(function (doc) {
    if (!doc || doc.id === opt.excludeDocId) return;
    var date = String(doc.date || "").slice(0, 10);
    if (Array.isArray(doc.lines)) doc.lines.forEach(function (l, i) {
      if (!l || !l.code || l.qty === "" || l.qty == null || isNaN(Number(l.qty))) return;
      ev.push({
        date: date,
        ord: 2,
        id: doc.id,
        i: i,
        doc: doc,
        line: l,
        code: String(l.code),
        set: Number(l.qty)
      });
    });else {
      var code = byId[doc.itemId] || nmItemCode(doc.item);
      if (code) ev.push({
        date: date,
        ord: 1,
        id: doc.id,
        doc: doc,
        code: code,
        d: Number(doc.qty) || 0
      });
    }
  });
  ev.sort(function (a, b) {
    return a.date < b.date ? -1 : a.date > b.date ? 1 : a.ord - b.ord || (a.id < b.id ? -1 : a.id > b.id ? 1 : (a.i || 0) - (b.i || 0));
  });
  return ev;
}
function nmResolveAdj(adjDocs) {
  var run = {},
    out = [];
  nmAdjEvents(adjDocs).forEach(function (e) {
    var cur = run[e.code] || 0;
    if (e.ord === 0) {
      run[e.code] = cur + e.d;
      return;
    }
    var q = e.ord === 2 ? e.set - cur : e.d;
    run[e.code] = cur + q;
    var multi = e.ord === 2 && (e.doc.lines || []).filter(function (l) {
      return l && l.code;
    }).length > 1;
    out.push({
      id: e.id + (multi ? "-" + (e.i + 1) : ""),
      docId: e.id,
      doc: e.doc,
      date: e.date,
      code: e.code,
      qty: Math.round(q * 100) / 100,
      after: run[e.code],
      target: e.ord === 2 ? e.set : null,
      memo: e.ord === 2 ? e.line.memo || "" : e.doc.memo || "",
      reason: e.ord === 2 ? "" : e.doc.reason || "",
      by: e.doc.mgr || e.doc.by || ""
    });
  });
  return out;
}
function nmStockAt(code, date, excludeDocId) {
  var run = {};
  var d0 = String(date || "").slice(0, 10);
  nmAdjEvents(null, {
    excludeDocId: excludeDocId
  }).forEach(function (e) {
    if (d0 && e.date > d0) return;
    var cur = run[e.code] || 0;
    run[e.code] = e.ord === 0 || e.ord === 1 ? cur + e.d : e.set;
  });
  return run[String(code)] || 0;
}
function nmStockOf(code) {
  return nmStockMap()[String(code)] || 0;
}
var NM_ITEM_LINK_KEY = "nonamed.item.links.v1";
function readItemLinks() {
  try {
    var v = JSON.parse(localStorage.getItem(NM_ITEM_LINK_KEY));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
function writeItemLinks(list) {
  try {
    localStorage.setItem(NM_ITEM_LINK_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("nonamed:list", {
      detail: {
        key: NM_ITEM_LINK_KEY
      }
    }));
  } catch (e) {}
}
function nmApplyLinks(m, keyOf) {
  var out = _objectSpread({}, m);
  var merged = {};
  readItemLinks().forEach(function (L) {
    if (!L || L.mode !== "환산" || !L.baseCode) return;
    var bk = keyOf ? keyOf(L.baseCode) : String(L.baseCode);
    if (bk == null) return;
    var kids = (L.kids || []).map(function (k) {
      return {
        k: keyOf ? keyOf(k.code) : String(k.code),
        f: (Number(k.bq) || 0) / (Number(k.kq) || 1)
      };
    }).filter(function (x) {
      return x.k != null && x.f > 0;
    });
    var pool = (m[bk] || 0) + kids.reduce(function (a, x) {
      return a + (m[x.k] || 0) * x.f;
    }, 0);
    out[bk] = pool;
    kids.forEach(function (x) {
      out[x.k] = Math.round(pool / x.f * 100) / 100;
      merged[x.k] = bk;
    });
  });
  return {
    stock: out,
    merged: merged
  };
}
var NM_BALADJ_KEY = {
  매입: "nonamed.baladj.purchase.v1",
  매출: "nonamed.baladj.sales.v1"
};
function readBalAdj(kind) {
  try {
    var v = JSON.parse(localStorage.getItem(NM_BALADJ_KEY[kind]));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
function writeBalAdj(kind, list) {
  try {
    localStorage.setItem(NM_BALADJ_KEY[kind], JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("nonamed:list", {
      detail: {
        key: NM_BALADJ_KEY[kind]
      }
    }));
  } catch (e) {}
}
var __nmIdx = {
  p: {},
  i: {}
};
function nmNorm(s) {
  return String(s == null ? "" : s).trim().toLowerCase();
}
function __nmIndex(kind) {
  var key = kind === "p" ? NM_LIST_KEY.거래처 : NM_LIST_KEY.품목;
  var raw = null;
  try {
    raw = localStorage.getItem(key);
  } catch (e) {}
  var c = __nmIdx[kind];
  if (c.raw !== raw || !c.byCode) {
    var list = [];
    try {
      list = JSON.parse(raw) || [];
    } catch (e) {}
    if (!Array.isArray(list)) list = [];
    var byCode = {},
      byName = {};
    list.forEach(function (x) {
      var code = String(x.code || x.id || "");
      if (!code) return;
      byCode[code] = x;
      var n = nmNorm(x.name);
      if (n && !(n in byName)) byName[n] = code;
    });
    c.raw = raw;
    c.byCode = byCode;
    c.byName = byName;
  }
  return c;
}
function nmPartnerCode(name) {
  return __nmIndex("p").byName[nmNorm(name)] || "";
}
function nmItemCode(name) {
  return __nmIndex("i").byName[nmNorm(name)] || "";
}
function nmPK(rec, nameKey, codeKey) {
  if (!rec) return "";
  var n = rec[nameKey || "partner"],
    c = rec[codeKey || "partnerCode"];
  return String(c || nmPartnerCode(n) || (nmNorm(n) ? "~" + nmNorm(n) : ""));
}
function nmPName(key, fallback) {
  if (!key) return fallback || "";
  if (key[0] === "~") return fallback || key.slice(1);
  var p = __nmIndex("p").byCode[key];
  return p ? p.name : fallback || key;
}
function nmPRec(key) {
  return key && key[0] !== "~" ? __nmIndex("p").byCode[key] || null : null;
}
function nmIK(line) {
  if (!line) return "";
  var n = line.item || line.name;
  return String(line.code || line.itemCode || nmItemCode(n) || (nmNorm(n) ? "~" + nmNorm(n) : ""));
}
function nmIName(key, fallback) {
  if (!key) return fallback || "";
  if (key[0] === "~") return fallback || key.slice(1);
  var p = __nmIndex("i").byCode[key];
  return p ? p.name : fallback || key;
}
function nmSameP(a, b) {
  var x = nmPK(a),
    y = nmPK(b);
  return !!x && x === y;
}
function nmWithPCode(rec, nameKey, codeKey) {
  if (!rec) return rec;
  var ck = codeKey || "partnerCode";
  if (rec[ck]) return rec;
  var c = nmPartnerCode(rec[nameKey || "partner"]);
  return c ? _objectSpread(_objectSpread({}, rec), {}, _defineProperty({}, ck, c)) : rec;
}
function nmWithICode(line) {
  if (!line || line.code) return line;
  var c = nmItemCode(line.item || line.name);
  return c ? _objectSpread(_objectSpread({}, line), {}, {
    code: c
  }) : line;
}
var NM_REF_STORES = [{
  key: "nonamed.list.purchase.v1",
  doc: true
}, {
  key: "nonamed.list.sales.v1",
  doc: true
}, {
  key: "hana.cash.records.v1",
  cash: true
}, {
  key: "nonamed.list.tax.v1",
  nameKey: "name"
}, {
  key: "nonamed.activity.docs.v1"
}];
function nmBackfillCodes() {
  if (!__nmIndex("p").raw && !__nmIndex("i").raw) return;
  NM_REF_STORES.forEach(function (st) {
    var arr;
    try {
      arr = JSON.parse(localStorage.getItem(st.key));
    } catch (e) {
      return;
    }
    if (!Array.isArray(arr)) return;
    var changed = false;
    var out = arr.map(function (r) {
      if (!r || _typeof(r) !== "object") return r;
      var x = r;
      if (st.cash) {
        if (Array.isArray(r.lines)) {
          var ls = r.lines.map(function (l) {
            var y = nmWithPCode(l);
            y = nmWithPCode(y, "jrpartner", "jrpartnerCode");
            return y;
          });
          if (ls.some(function (l, i) {
            return l !== r.lines[i];
          })) {
            x = _objectSpread(_objectSpread({}, r), {}, {
              lines: ls
            });
            changed = true;
          }
        }
        var _y = nmWithPCode(x);
        if (_y !== x) {
          x = _y;
          changed = true;
        }
        return x;
      }
      var y = nmWithPCode(x, st.nameKey || "partner");
      if (y !== x) {
        x = y;
        changed = true;
      }
      if (st.doc && Array.isArray(x.lines)) {
        var _ls = x.lines.map(nmWithICode);
        if (_ls.some(function (l, i) {
          return l !== x.lines[i];
        })) {
          x = _objectSpread(_objectSpread({}, x), {}, {
            lines: _ls
          });
          changed = true;
        }
      }
      return x;
    });
    if (changed) {
      try {
        localStorage.setItem(st.key, JSON.stringify(out));
        window.dispatchEvent(new CustomEvent("nonamed:list", {
          detail: {
            key: st.key
          }
        }));
      } catch (e) {}
    }
  });
}
(function nmWatchMasters() {
  var t = null;
  var run = function run(e) {
    var k = e && (e.detail && e.detail.key || e.key) || "";
    if (k && k !== NM_LIST_KEY.거래처 && k !== NM_LIST_KEY.품목) return;
    clearTimeout(t);
    t = setTimeout(function () {
      try {
        nmBackfillCodes();
      } catch (err) {}
    }, 60);
  };
  window.addEventListener("nonamed:list", run);
  window.addEventListener("storage", run);
})();
function nmCodeUsed(kind, code) {
  code = String(code || "");
  if (!code) return 0;
  var n = 0;
  var rd = function rd(k) {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  };
  if (kind === "partner") {
    ["nonamed.list.purchase.v1", "nonamed.list.sales.v1", "nonamed.activity.docs.v1"].forEach(function (k) {
      return rd(k).forEach(function (r) {
        if (r && !r.deleted && nmPK(r) === code) n++;
      });
    });
    rd("nonamed.list.tax.v1").forEach(function (r) {
      if (r && nmPK(r, "name") === code) n++;
    });
    rd("hana.cash.records.v1").forEach(function (r) {
      if ((r && r.lines || [r]).some(function (l) {
        return l && (nmPK(l) === code || nmPK(l, "jrpartner", "jrpartnerCode") === code);
      })) n++;
    });
  } else {
    ["nonamed.list.purchase.v1", "nonamed.list.sales.v1"].forEach(function (k) {
      return rd(k).forEach(function (r) {
        if (r && !r.deleted && (r.lines || []).some(function (l) {
          return nmIK(l) === code;
        })) n++;
      });
    });
  }
  return n;
}
try {
  nmBackfillCodes();
} catch (e) {}
window.nmBack = function () {
  try {
    var vis = function vis(el) {
      return el && el.offsetParent !== null;
    };
    var click = function click(sel) {
      var b = Array.from(document.querySelectorAll(sel)).filter(vis).pop();
      if (b) {
        b.click();
        return true;
      }
      return false;
    };
    if (document.querySelector(".me-sheet-root")) return click(".me-sheet-root .me-sh-head .me-ico") || true;
    if (document.querySelector(".me-root")) return click('.me-root .me-top [aria-label="이전"]') || click('.me-root .me-top [aria-label="닫기"]') || true;
    if (document.querySelector(".modal-root, .pick-root, .mc-root, .wm-root, .cfg-scrim, .nm-cfgm, [role=dialog]")) {
      document.dispatchEvent(new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true
      }));
      return true;
    }
  } catch (e) {}
  return false;
};
function partnerLookupOptions() {
  return readPartnerList().filter(function (p) {
    return !p.stopped;
  }).map(function (p) {
    return (p.code || p.id) + " · " + p.name;
  });
}
function nmItemStopped(it) {
  return !!(it && (it.stopped || it.status === "단종" || it.status === "사용중지"));
}
function itemLookupOptions() {
  return readItemList().filter(function (x) {
    return !nmItemStopped(x);
  }).map(function (x) {
    return (x.code || x.id) + " · " + x.name;
  });
}
function partnerPickerItems() {
  return readPartnerList().filter(function (p) {
    return !p.stopped;
  }).map(function (p) {
    return {
      name: p.name,
      code: p.code || p.id,
      ceo: p.ceo || "",
      phone: p.phone || p.mobile || "",
      region: p.addr || "",
      biz: p.biz || "",
      bank: p.bank || "",
      _key: p.code || p.id
    };
  });
}
var CASH_RECORDS_KEY = "hana.cash.records.v1";
function cashPaymentsFor(kind) {
  var recs = [];
  try {
    recs = JSON.parse(localStorage.getItem(CASH_RECORDS_KEY)) || [];
  } catch (e) {}
  var out = [];
  recs.forEach(function (r) {
    var lines = r.lines && r.lines.length ? r.lines : [r];
    lines.forEach(function (l) {
      var g = l.gubun || (l.kind === "입금" ? "입금" : "지급");
      var acc = l.account || (l.kind === "입금" ? "외상매출금" : "외상매입금");
      var partner = String(l.partner || "").trim();
      var amount = Number(String(l.amount).replace(/[^\d.-]/g, "")) || 0;
      if (!partner || !amount) return;
      var isRecv = (g === "입금" || g === "차변") && acc === "외상매출금";
      var isPay = (g === "지급" || g === "대변") && acc === "외상매입금";
      if (kind === "매출" && isRecv || kind === "매입" && isPay) out.push({
        id: r.id,
        date: r.date,
        partner: partner,
        partnerCode: l.partnerCode || nmPartnerCode(partner) || "",
        amount: amount,
        memo: l.memo || r.memo || (kind === "매출" ? "수금" : "지급"),
        source: "입출금",
        acct: l.acct || r.acct || ""
      });
    });
  });
  return out.sort(function (a, b) {
    return String(a.date).localeCompare(String(b.date));
  });
}
function useCashPayments(kind) {
  var _useState151 = useState(function () {
      return cashPaymentsFor(kind);
    }),
    _useState152 = _slicedToArray(_useState151, 2),
    v = _useState152[0],
    setV = _useState152[1];
  useEffect(function () {
    var fn = function fn() {
      return setV(cashPaymentsFor(kind));
    };
    window.addEventListener("storage", fn);
    window.addEventListener("focus", fn);
    window.addEventListener("nonamed:cash", fn);
    return function () {
      window.removeEventListener("storage", fn);
      window.removeEventListener("focus", fn);
      window.removeEventListener("nonamed:cash", fn);
    };
  }, [kind]);
  return v;
}
function useSharedDocs() {
  var load = function load() {
    return {
      매입: readDocs("매입"),
      매출: readDocs("매출")
    };
  };
  var _useState153 = useState(load),
    _useState154 = _slicedToArray(_useState153, 2),
    docs = _useState154[0],
    setDocs = _useState154[1];
  useEffect(function () {
    var fn = function fn() {
      return setDocs(load());
    };
    window.addEventListener("nonamed:docs", fn);
    window.addEventListener("storage", fn);
    window.addEventListener("focus", fn);
    return function () {
      window.removeEventListener("nonamed:docs", fn);
      window.removeEventListener("storage", fn);
      window.removeEventListener("focus", fn);
    };
  }, []);
  return docs;
}
function CommonTopBar(_ref23) {
  var crumb = _ref23.crumb;
  var pick = function pick(r, kind) {
    var code = encodeURIComponent(r.code || "");
    window.location.href = (kind === "품목" ? "품목리스트.html" : "거래처등록.html") + "?edit=" + code;
  };
  return window.NmTopBar ? React.createElement(window.NmTopBar, {
    sticky: true,
    onPick: pick
  }) : React.createElement("header", {
    className: "topbar ctb"
  }, React.createElement("div", {
    className: "ctb-left"
  }, window.AccountMenu ? React.createElement(window.AccountMenu, null) : null));
}
(function injectColcfgCss() {
  if (document.getElementById("colconfig-css")) return;
  var s = document.createElement("style");
  s.id = "colconfig-css";
  s.textContent = "\n/* \uCD5C\uADFC\uC791\uC131(\uB9C8\uC9C0\uB9C9 \uC800\uC7A5 1\uAC74) \uD589 \uC74C\uC601 \u2014 \uC804 \uD654\uBA74 \uACF5\uD1B5. \uAC01 \uD654\uBA74 CSS \uBCF4\uB2E4 \uB4A4\uC5D0 \uC801\uC6A9\uB418\uB3C4\uB85D !important */\n.t-row.row-new{ box-shadow: inset 3px 0 0 var(--accent) !important; background: color-mix(in oklab, var(--accent-soft) 38%, var(--card)) !important; }\n.t-row.row-new:hover{ background: color-mix(in oklab, var(--accent-soft) 48%, var(--card)) !important; }\n/* \u2500\u2500 \uACF5\uD1B5 \uBAA8\uB2EC \uAE30\uBCF8 \uC2A4\uD0C0\uC77C (\uD654\uBA74\uBCC4 css\uAC00 \uC5C6\uC744 \uB54C\uC758 \uAE30\uBCF8\uAC12) \u2500\u2500 */\n.pick-ico{ display:inline-flex; align-items:center; justify-content:center; width:18px; height:18px; flex:0 0 auto; color:var(--ink-3,#6B6B6B); }\n.pick-ico svg{ width:18px; height:18px; }\n.cc-lookup-btn svg{ width:16px; height:16px; }\n.sc-chips{ display:flex; align-items:center; flex-wrap:wrap; gap:6px; }\n.sc-chips-k{ font:500 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3,#6B6B6B); }\n.sc-chip{ display:inline-flex; align-items:center; gap:6px; padding:4px 9px; border-radius:999px; background:var(--accent-soft,#EEEEEE); color:var(--accent-ink,#111111); font:400 11.5px Inter,\"Noto Sans KR\",sans-serif; }\n.sc-chip b{ font-weight:600; opacity:.7; }\n.sc-chip-clear{ padding:4px 9px; border-radius:999px; border:1px solid var(--line,rgba(17,17,17,.14)); background:transparent; color:var(--ink-2,#444444); font:400 11.5px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; }\n.sc-chip-clear:hover{ background:var(--card-2,#FAFAFA); }\n.sc-head-act{ display:flex; align-items:center; gap:8px; }\n.sc-cfg-btn{ display:inline-flex; align-items:center; gap:6px; padding:7px 11px; border-radius:10px; border:1px solid var(--line,rgba(17,17,17,.12)); background:var(--card-2,#FAFAFA); color:var(--ink-2,#444444); font:500 12px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; white-space:nowrap; }\n.sc-cfg-btn:hover{ background:#fff; }\n.sc-cfg-btn.is-on{ background:var(--accent,#111111); border-color:transparent; color:#fff; }\n.sc-cfg-btn.is-on .btn-kbd{ background:rgba(255,255,255,.22); color:#fff; border-color:transparent; }\n.sc-body{ max-height:min(56vh,520px); overflow:auto; overscroll-behavior:contain; }\n.sc-body.is-cfg .ni-grid{ gap:10px; }\n.sc-cfg-item{ position:relative; padding:8px 10px 8px 34px; border:1px dashed var(--line,rgba(17,17,17,.16)); border-radius:12px; background:var(--card-2,#FAFAFA); cursor:pointer; }\n.sc-cfg-item:hover{ border-color:var(--accent,#111111); }\n.sc-cfg-item.is-off{ opacity:.45; }\n.sc-cfg-inner{ pointer-events:none; }\n.sc-chk{ position:absolute; left:10px; top:13px; width:16px; height:16px; border-radius:5px; border:1.5px solid var(--line,rgba(17,17,17,.2)); background:#fff; display:grid; place-items:center; color:#fff; }\n.sc-cfg-item:not(.is-off) .sc-chk{ background:var(--accent,#111111); border-color:var(--accent,#111111); }\n.sc-chk svg{ width:11px; height:11px; }\n.sc-empty{ padding:22px 4px 8px; text-align:center; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3,#6B6B6B); }\n.modal-root{ position:fixed; inset:0; z-index:80; display:grid; place-items:center; }\n.modal-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.35); backdrop-filter:blur(2px); }\n.modal{ position:relative; z-index:1; background:var(--card,#FFFFFF); border:1px solid var(--line,rgba(17,17,17,.12)); border-radius:18px; box-shadow:0 30px 80px -20px rgba(17,17,17,.25); max-height:90vh; display:flex; flex-direction:column; overflow:hidden; }\n.modal-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:14px; padding:20px 26px 14px; border-bottom:1px solid var(--line-soft,rgba(17,17,17,.06)); }\n.modal-title{ margin:0; font:700 18px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink,#111111); }\n.modal-sub{ margin-top:4px; font-size:12px; color:var(--ink-3,#6B6B6B); }\n.modal-close{ appearance:none; border:0; background:transparent; width:32px; height:32px; border-radius:8px; display:grid; place-items:center; color:var(--ink-3,#6B6B6B); cursor:pointer; font-size:16px; }\n.modal-close:hover{ background:var(--bg-2,#EEEEEE); color:var(--ink,#111111); }\n.modal-close svg{ width:20px; height:20px; }\n.modal-foot{ padding:14px 26px 18px; border-top:1px solid var(--line-soft,rgba(17,17,17,.06)); background:var(--card-2,#FAFAFA); display:flex; align-items:center; justify-content:space-between; gap:14px; }\n.ff-left{ display:flex; align-items:center; gap:8px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.modal .btn-ghost, .modal .btn-primary{ white-space:nowrap; }\n.ff-right{ display:flex; align-items:center; gap:8px; }\n.modal .btn-ghost{ appearance:none; cursor:pointer; border:1px solid var(--line,rgba(17,17,17,.12)); background:var(--card,#FFFFFF); color:var(--ink-2,#444444); font:600 13px Inter,\"Noto Sans KR\",sans-serif; border-radius:10px; padding:9px 16px; }\n.modal .btn-ghost:hover{ background:var(--bg-2,#EEEEEE); }\n.btn-kbd{ font:500 10px Inter,\"Noto Sans KR\",sans-serif; background:rgba(255,255,255,.22); border:1px solid rgba(255,255,255,.35); border-radius:5px; padding:1px 5px; margin-left:6px; }\n\n.ctb{ display:flex; align-items:center; justify-content:space-between; gap:16px; }\n.ctb-left{ display:flex; align-items:center; }\n.ctb-left .ac-menu{ left:0; right:auto; }\n.ctb-search{ display:flex; align-items:center; gap:8px; flex:1; max-width:340px; margin-left:auto; color:var(--ink-3,#8a8177); }\n.ctb-search input{ border:0; outline:0; background:transparent; font:400 13.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink,#33291f); width:100%; }\n.ctb-right{ display:flex; align-items:center; gap:4px; }\n.ctb-sep{ width:1px; height:20px; background:var(--line,#E2E2E2); margin:0 8px; }\n.ctb-ic{ position:relative; appearance:none; border:0; background:transparent; width:32px; height:32px; border-radius:8px; display:grid; place-items:center; color:var(--ink-2,#5c5245); cursor:pointer; }\n.ctb-ic:hover{ background:var(--card-2,#F3F3F3); }\n.ctb-ic.has-dot::after{ content:\"\"; position:absolute; top:5px; right:6px; width:6px; height:6px; border-radius:50%; background:#E0A100; }\n.ctb .user-pill{ display:flex; align-items:center; gap:8px; }\n\n.active-view{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px 0 12px; border-radius:999px; background:var(--accent-soft); color:var(--accent-ink); border:1px solid color-mix(in oklab, var(--accent) 30%, transparent); cursor:pointer; appearance:none; }\n\n.active-view:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--accent-soft)); }\n\n.active-view.is-none{ background:var(--card); color:var(--ink-3); border-style:dashed; }\n\n.active-view-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; }\n\n.active-view-name{ font:600 13px Inter,\"Noto Sans KR\",sans-serif; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n\n.active-view-caret{ display:grid; place-items:center; color:currentColor; opacity:.7; }\n\n.active-view-caret svg{ width:14px; height:14px; }\n\n.active-view-wrap{ position:relative; display:inline-block; }\n\n.active-view-menu{ left:0; right:auto; }\n\n.active-view-menu .vpm-pick{ width:100%; }\n\n.active-view-clear{ width:100%; margin-top:4px; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:7px; border-radius:8px; }\n\n.active-view-clear:hover{ background:var(--card-2); color:var(--ink); }\n\n.t-scroll{ overflow-x: auto; overflow-y: visible; }\n\n.t-scroll .t-row{ min-width: var(--row-min, 0); }\n\n.is-colhidden{ opacity:.4; }\n\n.vpm{ position:relative; display:inline-block; }\n\n.vpm-btn{ max-width:260px; }\n\n.vpm-btn .vpm-code{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 7px; }\n\n.vpm-btn .vpm-name{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:120px; }\n\n.vpm-btn.is-disabled{ opacity:.45; cursor:not-allowed; }\n\n.vpm-btn.is-on{ border-color: color-mix(in oklab, var(--accent) 40%, var(--line)); }\n\n.vpm-caret{ display:grid; place-items:center; margin-left:2px; color:var(--ink-3); }\n\n.vpm-caret svg{ width:15px; height:15px; }\n\n.vpm-scrim{ position:fixed; inset:0; z-index:59; }\n\n.vpm-menu{ position:absolute; top:calc(100% + 6px); right:0; z-index:60; width:300px; background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.3); padding:6px; }\n\n.vpm-menu-h{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); padding:6px 8px 4px; }\n\n.vpm-list{ display:flex; flex-direction:column; gap:1px; max-height:280px; overflow-y:auto; }\n\n.vpm-empty{ font-size:12.5px; color:var(--ink-3); text-align:center; padding:16px 8px; line-height:1.6; }\n\n.vpm-item{ display:flex; align-items:center; gap:2px; border-radius:8px; padding:2px; }\n\n.vpm-item.is-on{ background:var(--accent-soft); }\n\n.vpm-item:hover{ background:var(--card-2); }\n\n.vpm-pick{ flex:1; min-width:0; appearance:none; cursor:pointer; border:0; background:transparent; display:flex; align-items:center; gap:8px; padding:6px 6px; text-align:left; }\n\n.vpm-pick .vpm-code{ flex:none; font:600 11px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 7px; }\n\n.vpm-item.is-on .vpm-pick .vpm-code{ background:var(--card); }\n\n.vpm-pick .vpm-name{ flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; color:var(--ink); }\n\n.vpm-dot{ width:6px; height:6px; border-radius:50%; background:var(--accent); flex:none; }\n\n.vpm-mini{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 11px Inter,\"Noto Sans KR\",sans-serif; padding:4px 6px; border-radius:6px; flex:none; }\n\n.vpm-mini:hover{ background:var(--bg-2); color:var(--ink); }\n\n.vpm-mini.vpm-del{ width:24px; display:grid; place-items:center; }\n\n.vpm-mini.vpm-del:hover{ background:var(--bad); color:#fff; }\n\n.vpm-mini.vpm-del svg{ width:12px; height:12px; }\n\n.vpm-new{ width:100%; margin-top:4px; appearance:none; cursor:pointer; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:transparent; color:var(--accent-ink); font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:8px; border-radius:9px; }\n\n.vpm-new:hover{ background:var(--accent-soft); }\n\n.toast-host{ position:fixed; left:50%; bottom:100px; transform:translateX(-50%); z-index:200; display:flex; flex-direction:column; gap:8px; align-items:center; pointer-events:none; }\n@media (max-width:760px){ .toast-host{ bottom:calc(110px + env(safe-area-inset-bottom, 0px)) !important; } .toast{ white-space:nowrap; max-width:calc(100vw - 32px); } }\n\n.toast{ display:flex; align-items:center; gap:9px; background:var(--ink); color:#fff; font:500 13.5px Inter,\"Noto Sans KR\",sans-serif; padding:11px 18px; border-radius:999px; box-shadow:0 12px 32px -8px rgba(17,17,17,.45); opacity:0; transform:translateY(12px); transition:opacity .24s, transform .24s; max-width:80vw; }\n\n.toast.is-in{ opacity:1; transform:translateY(0); }\n\n.toast-ic{ display:grid; place-items:center; width:19px; height:19px; border-radius:50%; font-size:12px; flex:none; }\n\n.toast-ok .toast-ic{ background:var(--ok, #1F8A5B); color:#fff; }\n\n.toast-info .toast-ic{ background:var(--accent); color:#fff; }\n\n.modal-confirm{ width:min(440px,94vw); max-width:none; }\n\n.confirm-body{ padding:26px 26px 8px; }\n\n.confirm-title{ margin:0 0 8px; font:700 17px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n\n.confirm-msg{ margin:0; font-size:13.5px; line-height:1.65; color:var(--ink-2); word-break:keep-all; }\n\n.btn-primary.btn-danger{ background:var(--bad); border-color:var(--bad); color:#fff !important; }\n.user-co{ display:inline-block; margin-right:6px; padding:1px 7px; border-radius:6px; background:var(--card-2,#F3F3F3); color:var(--ink-2); font-size:11px; font-weight:600; max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; vertical-align:middle; }\n.nm-doclist{ padding:6px 22px 10px; max-height:56vh; overflow:auto; display:flex; flex-direction:column; gap:4px; }\n.nm-doclist-h,.nm-doclist-row{ display:grid; grid-template-columns:52px 110px 96px minmax(0,1fr) minmax(0,1.4fr) 64px; gap:10px; align-items:center; padding:8px 10px; font-size:12.5px; }\n.nm-doclist-h{ color:var(--ink-3); font-size:11px; letter-spacing:0; border-bottom:1px solid var(--line-soft,rgba(17,17,17,.08)); }\n.nm-doclist-row{ appearance:none; border:1px solid transparent; background:var(--card-2,#FAFAFA); border-radius:10px; cursor:pointer; text-align:left; color:var(--ink); font:inherit; }\n.nm-doclist-row:hover{ border-color:var(--accent); background:#fff; }\n.nm-doclist-row > span{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.nm-doc-kind{ font:700 11px Inter,\"Noto Sans KR\",sans-serif; padding:2px 8px; border-radius:999px; text-align:center; background:var(--ink); color:#fff; }\n.nm-doc-kind.k-\uB9E4\uCD9C{ background:var(--accent); } .nm-doc-kind.k-\uC870\uC815{ background:var(--ink-3); }\n.btn-primary.btn-danger *{ color:#fff; }\n\n.btn-primary.btn-danger:hover{ filter:brightness(.94); }\n\n.modal-addcol{ width: min(680px, 96vw); max-width:none; }\n\n.addcol-cols{ display:flex; align-items:stretch; }\n\n.addcol-cols .ni-body{ flex:1; min-width:0; }\n\n.addcol-existing{ width:220px; flex:none; border-left:1px solid var(--line-soft); background:var(--card-2); padding:16px 14px; display:flex; flex-direction:column; gap:8px; overflow-y:auto; }\n\n.ae-h{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n\n.ae-empty{ font-size:12.5px; color:var(--ink-3); padding:8px 0; }\n\n.ae-list{ display:flex; flex-direction:column; gap:6px; }\n\n.ae-item{ display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:7px; padding:7px 9px; background:var(--card); border:1px solid var(--line); border-radius:9px; }\n\n.ae-item.is-cur{ border-color:var(--accent); background:var(--accent-soft); }\n\n.ae-code{ font:600 10px Inter,\"Noto Sans KR\",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 6px; white-space:nowrap; }\n\n.ae-item.is-cur .ae-code{ background:var(--card); }\n\n.ae-name{ font-size:12.5px; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n\n.ae-type{ font-size:10.5px; color:var(--ink-3); white-space:nowrap; }\n\n@media (max-width: 600px){ .addcol-cols{ flex-direction:column; } .addcol-existing{ width:auto; border-left:0; border-top:1px solid var(--line-soft); max-height:160px; } }\n\n.addcol-code-badge{ display:inline-flex; align-items:center; flex-wrap:wrap; white-space:nowrap; font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:11px; font-weight:600; color:var(--accent-ink); background:var(--accent-soft); padding:3px 10px; border-radius:999px; margin-bottom:8px; }\n\n.addcol-slot-tag{ display:inline-block; white-space:nowrap; margin-left:8px; padding:2px 7px; border-radius:5px; background:rgba(0,0,0,.06); color:var(--ink-3); font-size:10.5px; }\n.modal-title-input{ display:block; width:100%; appearance:none; border:0; border-bottom:1.5px solid var(--line); background:transparent; outline:none; font-family:Inter,\"Noto Sans KR\",sans-serif; font-weight:700; font-size:20px; letter-spacing:-.015em; color:var(--ink); padding:2px 0 5px; }\n\n.modal-title-input:focus{ border-bottom-color:var(--accent); }\n\n.modal-title-input::placeholder{ color:var(--ink-3); font-weight:400; }\n\n.modal-sub{ font-size: 12.5px; color: var(--ink-3); margin-top: 4px; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n\n.cfg-hint{ padding:8px 12px; margin-bottom:6px; background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border:1px solid color-mix(in oklab, var(--accent) 25%, transparent); border-radius:9px; font-size:12px; color:var(--accent-ink); display:flex; align-items:center; flex-wrap:wrap; gap:6px; }\n\n.cfg-hint-txt{ flex:1; min-width:200px; }\n\n.cfg-hidden{ display:inline-flex; align-items:center; flex-wrap:wrap; gap:5px; }\n\n.cfg-hidden-lb{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n\n.cfg-hidden-chip{ appearance:none; cursor:pointer; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:var(--card); color:var(--accent-ink); font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; padding:3px 9px; border-radius:999px; }\n\n.cfg-hidden-chip:hover{ background:var(--accent-soft); }\n\n.cfg-reset{ appearance:none; cursor:pointer; margin-left:auto; border:1px solid var(--accent); background:var(--card); color:var(--accent-ink); font:600 11px Inter,\"Noto Sans KR\",sans-serif; padding:3px 10px; border-radius:999px; }\n\n.cfg-reset:hover{ background:var(--accent); color:#fff; }\n\n.cfg-reset svg{ width:12px; height:12px; vertical-align:-1px; }\n\n.cfg-addchips{ display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap; margin-left:10px; }\n\n.cfg-addchips-lbl{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n\n.colpop-scrim{ position:fixed; inset:0; z-index:45; }\n\n.colpop{ position:absolute; top:42px; left:50%; transform:translateX(-50%); z-index:46; max-width:calc(100% - 12px); background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.28); padding:6px; min-width:180px; display:flex; flex-direction:column; gap:2px; }\n\n.colpop-head{ font-size:11px; letter-spacing:0; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding:6px 10px 4px; display:flex; align-items:center; gap:6px; }\n\n.colpop-sw{ width:12px; height:12px; border-radius:3px; background:var(--accent); border:1px solid var(--accent-ink); flex:none; }\n\n.colpop-set{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:var(--accent-soft); color:var(--accent-ink); font-weight:600; font-size:11px; padding:3px 10px; border-radius:999px; }\n\n.colpop-set:hover{ background:var(--accent); color:#fff; }\n\n.colpop-item{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:9px 12px; border-radius:8px; display:flex; align-items:center; gap:8px; }\n\n.colpop-item svg{ width:15px; height:15px; }\n\n.colpop-item:hover{ background:var(--card-2); }\n\n.colpop-danger{ color:var(--bad); }\n\n.colpop-sub{ font-size:10.5px; letter-spacing:0; color:var(--ink-3); font-family:Inter,\"Noto Sans KR\",sans-serif; padding:7px 12px 2px; }\n\n.colpop-plus{ color:var(--accent); font-weight:700; margin-right:7px; }\n\n.colpop-reset-item{ color:var(--ink-2); border-top:1px solid var(--line-soft); margin-top:2px; }\n\n.colpop-reset-item svg{ width:13px; height:13px; margin-right:2px; }\n\n.colpop-danger:hover{ background:color-mix(in oklab, var(--bad) 10%, var(--card)); }\n\n.addcol-main{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; padding:7px 14px; border-radius:9px; display:inline-flex; align-items:center; gap:5px; transition:all .12s; }\n\n.addcol-main svg{ width:14px; height:14px; }\n\n.addcol-main:hover{ border-color:var(--accent); color:var(--accent-ink); background:color-mix(in oklab, var(--accent-soft) 30%, transparent); }\n\n.addcol-tools{ display:flex; align-items:center; gap:10px; }\n\n.addcol-link{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 12px Inter,\"Noto Sans KR\",sans-serif; padding:0; transition:color .12s; }\n\n.addcol-link:hover{ color:var(--accent-ink); }\n\n.addcol-link-muted:hover{ color:var(--bad); }\n\n.addcol-sep{ width:1px; height:11px; background:var(--line); }\n\n.field-chips{ display:flex; flex-wrap:wrap; gap:8px; }\n.slotpick{ position:absolute; top:calc(100% + 6px); left:0; right:0; z-index:60; background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 18px 44px rgba(0,0,0,.16); padding:12px; max-height:300px; overflow-y:auto; display:flex; flex-direction:column; gap:8px; }\n.slotpick-grp{ font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; color:var(--ink-3); text-transform:uppercase; margin-top:2px; }\n.pickrow{ appearance:none; width:100%; display:flex; align-items:center; justify-content:space-between; gap:10px; background:transparent; border:0; border-top:1px solid var(--line-soft); padding:10px 12px; font:500 13.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; text-align:left; }\n.pickrow.is-on{ background:var(--accent-soft); font-weight:600; }\n.pk-allchk{ appearance:none; cursor:pointer; display:inline-flex; align-items:center; gap:5px; border:1px solid var(--line); background:var(--card); color:var(--ink-2); font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; padding:3px 7px; border-radius:999px; text-transform:none; letter-spacing:0; }\n.pk-allchk:hover{ border-color:var(--accent); color:var(--accent-ink); }\n.pickrow:hover:not(:disabled){ background:var(--accent-soft); }\n\n.field-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink); font:500 13px Inter,\"Noto Sans KR\",sans-serif; padding:8px 14px; border-radius:999px; transition:all .12s; }\n\n.field-chip:hover{ border-color:var(--accent); background:var(--accent-soft); }\n.fx-tool{ margin-top:8px; display:flex; flex-direction:column; gap:6px; padding:8px; background:var(--card-2); border:1px solid var(--line-soft); border-radius:9px; }\n.fx-row{ display:flex; flex-wrap:wrap; gap:5px; }\n.fx-chip{ appearance:none; cursor:pointer; border:1px solid color-mix(in oklab, var(--accent) 35%, var(--line)); background:var(--card); color:var(--accent-ink); font:600 12px Inter,\"Noto Sans KR\",sans-serif; padding:5px 10px; border-radius:7px; }\n.fx-chip:hover{ background:var(--accent-soft); }\n.fx-op{ appearance:none; cursor:pointer; width:32px; height:30px; display:grid; place-items:center; border:1px solid var(--line); background:var(--card); color:var(--ink); font:700 14px Inter,\"Noto Sans KR\",sans-serif; border-radius:7px; }\n.fx-op:hover{ border-color:var(--accent); color:var(--accent-ink); }\n.fx-op.fx-clear{ width:auto; padding:0 10px; font:500 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.fx-hint{ font-size:11px; color:var(--ink-3); }\n.cc-lookup{ position:relative; display:flex; align-items:center; }\n.cc-lookup .fld-input{ padding-right:64px; }\n.cc-lookup-btn svg{ width:16px; height:16px; }\n.cc-lookup-btn{ position:absolute; right:6px; width:26px; height:26px; display:flex; align-items:center; justify-content:center; border:1px solid var(--line); background:#fff; border-radius:6px; color:var(--ink-3); cursor:pointer; }\n.cc-lookup-btn:hover{ border-color:var(--accent); color:var(--accent); }\n.cc-lookup-clear{ position:absolute; right:38px; width:20px; height:20px; display:flex; align-items:center; justify-content:center; border:0; background:transparent; color:var(--ink-3); font-size:15px; cursor:pointer; }\n.cc-lookup-clear:hover{ color:var(--bad); }\n.cc-lookup-scrim{ position:fixed; inset:0; z-index:110; }\n.cc-acc-pop{ position:absolute; top:100%; left:0; right:0; z-index:120; margin-top:4px; background:#fff; border:1px solid var(--line); border-radius:8px; box-shadow:0 8px 24px rgba(0,0,0,.14); padding:6px; display:flex; flex-direction:column; gap:4px; }\n.cc-acc-q{ border:1px solid var(--line); border-radius:6px; padding:6px 9px; font:400 13px Inter,\"Noto Sans KR\",sans-serif; outline:0; }\n.cc-acc-q:focus{ border-color:var(--accent); }\n.cc-acc-list{ max-height:190px; overflow-y:auto; display:flex; flex-direction:column; gap:1px; }\n.cc-acc-item{ appearance:none; border:0; background:transparent; text-align:left; padding:6px 9px; border-radius:6px; font:400 13px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; display:flex; align-items:center; gap:10px; }\n.cc-acc-item:hover{ background:var(--card-2); color:var(--accent-ink); }\n.cc-acc-code{ font:500 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); flex:none; width:34px; }\n.cc-pick-root{ position:fixed; inset:0; z-index:140; display:grid; place-items:center; background:rgba(17,17,17,.32); padding:24px; }\n/* \u2500\u2500 \uACF5\uD1B5 \uCF54\uB4DC\uB3C4\uC6C0 \uD31D\uC5C5 (useCcLookup UI) \u2014 \uD654\uBA74\uBCC4 .pick-* \uC815\uC758\uAC00 \uC5C6\uC744 \uB54C\uC758 \uAE30\uBCF8\uAC12 \u2500\u2500 */\n.cc-codechip{ flex:none; margin-left:6px; margin-right:34px; padding:1px 6px; border-radius:6px; background:var(--accent-soft,#EEEEEE); color:var(--accent-ink,#111111); font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:10.5px; font-weight:600; white-space:nowrap; }\n.cc-sug{ position:fixed; z-index:120; background:#fff; border:1px solid var(--line); border-radius:8px; box-shadow:0 8px 24px rgba(0,0,0,.12); max-height:220px; overflow-y:auto; display:flex; flex-direction:column; padding:4px; }\n.cc-sug-item{ text-align:left; padding:7px 10px; border:0; background:none; border-radius:6px; font-size:13px; color:var(--ink); cursor:pointer; }\n.cc-sug-item:hover{ background:var(--card-2); }\n.pick-root{ position:fixed; inset:0; z-index:130; display:grid; place-items:center; padding:24px; }\n.pick-scrim{ position:absolute; inset:0; background:rgba(20,22,26,.5); backdrop-filter:blur(3px); }\n.pick-box{ position:relative; width:min(560px,100%); max-height:70vh; background:#fff; border:1px solid var(--line); border-radius:16px; box-shadow:0 40px 80px -20px rgba(20,22,26,.4); display:flex; flex-direction:column; overflow:hidden; }\n.pick-head{ display:flex; align-items:center; justify-content:space-between; padding:16px 20px 12px; border-bottom:1px solid var(--line); }\n.pick-head h3{ font-size:17px; font-weight:700; margin:0; color:var(--ink); }\n.pick-search{ display:flex; align-items:center; gap:10px; padding:12px 20px; border-bottom:1px solid var(--line); }\n.pick-search input{ flex:1; border:0; outline:0; background:transparent; font-size:15px; color:var(--ink); }\n.pick-table{ display:flex; flex-direction:column; overflow:hidden; flex:1; min-height:0; }\n.pick-trow{ display:grid; align-items:center; gap:10px; padding:10px 18px; }\n.pick-thead{ background:var(--card-2); border-bottom:1px solid var(--line); font-size:11px; letter-spacing:0; color:var(--ink-3); }\n.pick-tbody{ overflow-y:auto; flex:1; }\n.pick-opt{ appearance:none; cursor:pointer; border:0; background:transparent; width:100%; text-align:left; border-bottom:1px solid var(--line); font-size:13.5px; color:var(--ink-2); }\n.pick-opt:hover{ background:var(--card-2); }\n.pick-empty{ padding:30px; text-align:center; color:var(--ink-3); font-size:13.5px; }\n.pk-cell{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.pk-cell.is-strong{ font-weight:600; color:var(--ink); }\n.pick-foot{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px 20px; border-top:1px solid var(--line); background:var(--card-2); }\n.pick-foot-cnt{ font-size:11.5px; color:var(--ink-3); }\n.pick-new{ appearance:none; cursor:pointer; border:0; background:var(--accent); color:#fff; font-size:13px; font-weight:600; padding:8px 16px; border-radius:9px; }\n.cc-pick{ width:min(460px,100%); max-height:70vh; background:var(--card); border:1px solid var(--line); border-radius:14px; box-shadow:0 30px 80px -20px rgba(17,17,17,.35); display:flex; flex-direction:column; gap:8px; padding:14px; }\n.cc-pick-head{ display:flex; align-items:center; justify-content:space-between; }\n.cc-pick-title{ font:700 15px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.cc-pick-grid{ display:grid; grid-template-columns:70px 1fr; gap:10px; align-items:center; }\n.cc-pick-h{ font:600 11px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); padding:4px 10px; border-bottom:1px solid var(--line-soft); }\n.cc-pick-list{ overflow-y:auto; display:flex; flex-direction:column; gap:1px; }\n.cc-pick-row{ appearance:none; border:0; background:transparent; text-align:left; padding:8px 10px; border-radius:7px; font:400 13.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; }\n.cc-pick-row:hover{ background:var(--accent-soft); color:var(--accent-ink); }\n\n.field-chip.is-on{ background:var(--accent); color:#fff; border-color:transparent; }\n\n.addcol-divider{ display:flex; align-items:center; gap:12px; margin:18px 0 6px; color:var(--ink-3); font-size:12px; }\n\n.addcol-divider::before, .addcol-divider::after{ content:\"\"; flex:1; height:1px; background:var(--line); }\n\n.modal-sub b{ color: var(--ink); font-weight: 600; }\n.table-card{ position: relative; }\n.content.is-cfg-mode{ background: color-mix(in oklab, var(--accent-soft) 22%, var(--bg, #F6F6F6)); transition: background .2s; }\n.main{ transition: background .25s; }\n.main:has(> .content.is-cfg-mode){ background: color-mix(in oklab, var(--accent) 9%, var(--bg)); box-shadow: inset 0 0 0 3px color-mix(in oklab, var(--accent) 32%, transparent); }\n.modal-entry:has(.entry-grid.is-cfg){ background: color-mix(in oklab, var(--accent) 7%, var(--card)); box-shadow: 0 0 0 3px color-mix(in oklab, var(--accent) 30%, transparent), 0 24px 60px rgba(15,23,42,.22); }\n.entry-grid .fld{ position:relative; }\n.fld-menu{ position:absolute; top:100%; left:0; z-index:60; background:var(--card); border:1px solid var(--line); border-radius:10px; box-shadow:0 12px 26px rgba(15,23,42,.14); padding:4px; display:flex; flex-direction:column; min-width:124px; }\n.fld-menu button{ appearance:none; background:transparent; border:0; text-align:left; padding:7px 10px; border-radius:7px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; white-space:nowrap; }\n.fld-menu button:hover{ background:color-mix(in oklab, var(--accent) 12%, transparent); }\n.fld-menu button.is-danger{ color:var(--bad); }\n.gm-hid{ grid-column:1 / -1; display:flex; align-items:center; gap:6px; flex-wrap:wrap; }\n.gm-hid-lbl{ font:600 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.gm-chip{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12px Inter,\"Noto Sans KR\",sans-serif; border-radius:999px; padding:3px 10px; }\n.gm-chip:hover{ border-color:var(--accent); color:var(--accent-ink); }\n.is-on-cfg{ border-color: color-mix(in oklab, var(--accent) 55%, var(--line)) !important; color: var(--accent-ink) !important; background: var(--accent-soft) !important; }\n.th-drag{ cursor: grab; user-select: none; position: relative; }\n.th-drag:active{ cursor: grabbing; }\n.th-drag:hover{ background: color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border-radius: 6px; }\n.th-drag.is-cfg{ background: color-mix(in oklab, var(--accent-soft) 45%, var(--card-2)); position: relative; }\n.th-resize{ position: absolute; right: -6px; top: 0; bottom: 0; width: 12px; cursor: col-resize; z-index: 3; }\n.th-resize::after{ content: \"\"; position: absolute; right: 5px; top: 4px; bottom: 4px; width: 2px; background: transparent; border-radius: 2px; }\n.th-resize:hover::after{ background: var(--accent); }\n.cfg-hint{ position: relative; z-index: 4; padding: 9px 13px; margin-bottom: 10px; display:flex; align-items:center; gap:10px; background: color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border: 1px solid color-mix(in oklab, var(--accent) 25%, transparent); border-radius: 10px; font-size: 12.5px; color: var(--ink-2); line-height: 1.5; }\n.cfg-reset{ appearance:none; cursor:pointer; margin-left:auto; white-space:nowrap; border:1px solid var(--accent); background:var(--card); color:var(--accent-ink); font:600 11px Inter,\"Noto Sans KR\",sans-serif; padding:4px 10px; border-radius:999px; }\n.cfg-reset:hover{ background:var(--accent); color:#fff; }\n.table-card.is-cfg-mode{ background: color-mix(in oklab, var(--accent-soft) 20%, var(--card)); transition: background .2s; }\n.pfp-group{ margin-bottom:14px; }\n.pfp-cat{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); margin-bottom:7px; }\n.pfp-chips{ display:flex; flex-wrap:wrap; gap:8px; }\n.rs-cfg-add{ appearance:none; cursor:pointer; width:100%; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:transparent; color:var(--accent-ink); font:600 12px Inter,\"Noto Sans KR\",sans-serif; padding:8px; border-radius:9px; }\n.rs-cfg-add:hover{ background:var(--accent-soft); }\n.rs-info{ display:flex; flex-direction:column; gap:1px; padding:8px 6px; }\n.rs-info-row{ display:flex; align-items:center; gap:8px; padding:7px 10px; border-radius:8px; }\n.rs-info-row:hover{ background:var(--card-2); }\n.rs-info-k{ flex:none; width:74px; font-size:11.5px; color:var(--ink-3); }\n.rs-info-v{ flex:1; min-width:0; font-size:13px; color:var(--ink); font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.rs-info-rm{ flex:none; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:20px; height:20px; display:grid; place-items:center; border-radius:5px; }\n.rs-info-rm:hover{ background:var(--bad); color:#fff; }\n.rs-info-rm svg{ width:11px; height:11px; }\n.rs-sec-h{ padding:9px 14px 4px; font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }\n.rs-panels{ display:flex; flex-direction:row; flex-wrap:nowrap; align-items:flex-start; gap:8px; padding:8px; overflow-x:auto; }\n.rs-col{ width:210px; flex:none; position:relative; }\n.rs-col-rz{ position:absolute; top:0; right:-3px; bottom:0; width:8px; cursor:col-resize; z-index:5; }\n.modal-entry .entry-main > .eltab{ min-width:360px; }\n.modal-entry .entry-main > .pz-right{ min-width:0; flex-shrink:1; }\n.modal-entry .entry-main > .pz-right > .rs-col{ flex-shrink:1; min-width:140px; }\n.rs-wg-more{ appearance:none; border:0; background:transparent; width:24px; height:22px; border-radius:6px; color:var(--ink-3); font:700 14px/1 Inter,sans-serif; cursor:pointer; flex:none; }\n.rs-wg-more:hover{ background:var(--bg-2); color:var(--ink); }\n.rs-col-rzh{ position:absolute; left:0; right:0; bottom:-3px; height:8px; cursor:row-resize; z-index:5; }\n.rs-col-rzc{ position:absolute; right:-4px; bottom:-4px; width:14px; height:14px; cursor:nwse-resize; z-index:6; }\n.rs-col-rzc::after{ content:\"\"; position:absolute; right:5px; bottom:5px; width:7px; height:7px; border-right:2px solid var(--ink-3); border-bottom:2px solid var(--ink-3); border-radius:0 0 2px 0; }\n.recside.rs-col[style*=\"height\"]{ display:flex; flex-direction:column; }\n.recside.rs-col[style*=\"height\"] > .rs-col-body{ flex:1; min-height:0; overflow:auto; }\n.rs-col-rz:hover{ background:color-mix(in oklab, var(--accent) 40%, transparent); }\n.rs-col-h{ display:flex; align-items:center; gap:6px; padding:9px 11px; background:var(--card-2); border-bottom:1px solid var(--line-soft); cursor:grab; }\n.rs-col-h:active{ cursor:grabbing; }\n.rs-col-body{ flex:1; overflow-y:auto; padding:4px 2px; }\n.rs-col-title{ font-size:14px !important; }\n.rs-col-add{ width:150px !important; border-style:dashed !important; border-color:color-mix(in oklab, var(--accent) 35%, var(--line)) !important; display:grid !important; place-items:center; background:transparent !important; }\n.rs-col-add .rs-add-panel{ width:auto; min-height:0; border:0 !important; background:transparent; color:var(--accent-ink); }\n.rs-stack{ display:flex; flex-direction:row; align-items:stretch; gap:12px; flex:none; overflow-x:auto; max-width:560px; }\n.pz{ display:flex; flex-direction:row; align-items:stretch; gap:12px; }\n.pz-right{ flex:none; }\n.pz-top, .pz-bottom{ flex-wrap:wrap; }\n.pz-top:empty, .pz-bottom:empty{ display:none; }\n.pz-hint{ min-width:150px; border:1px dashed color-mix(in oklab, var(--accent) 35%, var(--line)); border-radius:12px; display:grid; place-items:center; padding:14px; font-size:11.5px; color:var(--ink-3); text-align:center; }\n.entry-zones-top{ margin-bottom:12px; }\n.entry-zones-bottom{ margin-top:12px; }\nbody:not(.nm-wg-drag) .pz-hint{ display:none; }\n.pz-hint{ min-height:44px; }\n.rs-panel-grip{ color:var(--ink-3); font-size:13px; letter-spacing:-1px; }\n.rs-panel-t{ flex:1; min-width:0; font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.rs-panel-name{ appearance:none; border:0; background:transparent; cursor:pointer; display:flex; align-items:center; gap:4px; text-align:left; }\n.rs-panel-name:hover{ color:var(--accent-ink); }\n.rs-panel-caret{ display:grid; place-items:center; color:var(--ink-3); flex:none; }\n.rs-panel-caret svg{ width:13px; height:13px; }\n.rs-panel-mini{ flex:none; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 11px Inter,\"Noto Sans KR\",sans-serif; padding:3px 6px; border-radius:6px; }\n.rs-panel-mini:hover{ background:var(--bg-2); color:var(--ink); }\n.rs-panel-mini.rs-panel-del{ width:22px; display:grid; place-items:center; }\n.rs-panel-mini.rs-panel-del:hover{ background:var(--bad); color:#fff; }\n.rs-panel-mini.rs-panel-del svg{ width:11px; height:11px; }\n.rs-panel-empty{ padding:12px; font-size:12px; color:var(--ink-3); text-align:center; }\n.rs-add-panel{ flex:0 0 auto; border-style:dashed !important; border-color: color-mix(in oklab, var(--accent) 35%, var(--line)) !important; }\n.modal-head-drag{ cursor: move; user-select: none; }\n.modal{ position: relative; }\n.entry-resize{ position:absolute; top:0; right:-7px; width:16px; height:100%; cursor:ew-resize; z-index:30; display:flex; align-items:center; justify-content:center; }\n.entry-resize::after{ content:\"\"; width:4px; height:54px; border-radius:999px; background:var(--line); transition:background .15s; }\n.entry-resize:hover::after{ background:var(--accent); }\n.modal-head-drag button, .modal-head-drag input, .modal-head-drag kbd{ cursor: auto; }\n.win-tools{ display:flex; align-items:center; gap:4px; }\n.win-tool{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-2); width:30px; height:30px; border-radius:8px; display:grid; place-items:center; font-size:14px; line-height:1; }\n.win-tool:hover{ background:var(--card-2); color:var(--ink); border-color:color-mix(in oklab, var(--accent) 40%, var(--line)); }\n.win-tool:active{ background:var(--accent-soft); }\n.win-tool.is-on{ background:var(--accent); color:#fff; border-color:transparent; }\n.win-tool.is-on:hover{ background:var(--accent); color:#fff; }\n.enter-cfg{ display:flex; align-items:center; flex-wrap:wrap; gap:8px; padding:8px 12px; margin-bottom:8px; background:var(--card-2); border:1px solid var(--line-soft); border-radius:10px; }\n.enter-cfg-lbl{ font:600 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.enter-chips{ display:flex; flex-wrap:wrap; gap:6px; }\n.enter-chip{ display:inline-flex; align-items:center; gap:6px; cursor:grab; user-select:none; background:var(--card); border:1px solid color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius:999px; padding:4px 11px 4px 5px; font:600 12px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.enter-chip:active{ cursor:grabbing; }\n.enter-chip .enter-num{ display:grid; place-items:center; width:17px; height:17px; border-radius:50%; background:var(--accent); color:#fff; font:700 10.5px Inter,\"Noto Sans KR\",sans-serif; }\n.enter-cfg-hint{ font-size:11px; color:var(--ink-3); }\n.cfs-rows{ display:flex; flex-direction:column; gap:8px; margin-top:6px; }\n.cfs-row{ appearance:none; cursor:pointer; text-align:left; display:flex; align-items:center; gap:11px; padding:11px 13px; border:1px solid var(--line); border-radius:11px; background:var(--card); }\n.cfs-row:hover{ background:var(--card-2); }\n.cfs-row.is-on{ border-color:var(--accent); background:var(--accent-soft); }\n.cfs-check{ flex:none; width:20px; height:20px; border-radius:6px; border:1.5px solid var(--line); display:grid; place-items:center; color:#fff; background:var(--card); }\n.cfs-row.is-on .cfs-check{ background:var(--accent); border-color:var(--accent); }\n.cfs-check svg{ width:13px; height:13px; }\n.cfs-txt{ display:flex; flex-direction:column; gap:1px; }\n.cfs-txt b{ font-size:13.5px; font-weight:600; color:var(--ink); }\n.cfs-txt span{ font-size:11.5px; color:var(--ink-3); }\n.el-req-empty{ background: color-mix(in oklab, var(--bad, #d64545) 10%, transparent) !important; box-shadow: inset 0 0 0 1.5px color-mix(in oklab, var(--bad, #d64545) 50%, transparent) !important; }\n.el-locked{ background: color-mix(in oklab, var(--ink, #111111) 5%, transparent) !important; color: var(--ink-3) !important; cursor: not-allowed; }";
  document.head.appendChild(s);
})();
var HOTKEYS = [{
  k: "F2",
  label: "신규"
}, {
  k: "F3",
  label: "품목 코드도움"
}, {
  k: "F4",
  label: "거래처 코드도움"
}, {
  k: "F8",
  label: "저장"
}, {
  k: "F9",
  label: "조건 검색"
}, {
  k: "F10",
  label: "화면 설정"
}, {
  k: "ESC",
  label: "닫기"
}];
function useHotkeys(map) {
  useEffect(function () {
    var fn = function fn(e) {
      var h = map[e.key];
      if (!h) return;
      if (document.querySelector(".modal-root")) return;
      e.preventDefault();
      h();
    };
    window.addEventListener("keydown", fn);
    return function () {
      return window.removeEventListener("keydown", fn);
    };
  });
}
function HotkeyBar(_ref24) {
  var _ref24$extra = _ref24.extra,
    extra = _ref24$extra === void 0 ? [] : _ref24$extra;
  return React.createElement("div", {
    className: "hk-bar"
  }, [].concat(_toConsumableArray(HOTKEYS), _toConsumableArray(extra)).map(function (h) {
    return React.createElement("span", {
      key: h.k,
      className: "hk-item"
    }, React.createElement("kbd", {
      className: "hk-key"
    }, h.k), h.label);
  }));
}
var CC_HOTKEY_CSS = "\n.hk-bar{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; padding:8px 2px 0; }\n.hk-item{ display:inline-flex; align-items:center; gap:5px; font:400 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-3); }\n.hk-key{ font:600 10.5px Inter,\"Noto Sans KR\",sans-serif; background:var(--card-2); border:1px solid var(--line); border-bottom-width:2px; border-radius:4px; padding:1px 5px; color:var(--ink-2); }\n";
var CODE_FLD_DEFAULT = {
  code: {
    fmt: "auto",
    autoPat: "00001",
    maxLen: 5
  }
};
function nmNextCode(metaKey, used) {
  var m = {};
  try {
    m = (JSON.parse(localStorage.getItem(metaKey)) || {}).code || {};
  } catch (e) {}
  m = _objectSpread(_objectSpread({}, CODE_FLD_DEFAULT.code), m);
  return nextAutoCode(m.fmt === "auto" ? m.autoPat : "", (used || []).map(String), m.maxLen || 5);
}
var NM_VNO = {
  "매출": "a",
  "매입": "b",
  "입출금": "c",
  "세금": "d",
  "조정": "e",
  "활동": "f"
};
function nmVnoDay(date) {
  var d = String(date || "").replace(/\D/g, "").slice(0, 8);
  if (d.length === 8) return d;
  var t = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
  return t.toISOString().slice(0, 10).replace(/-/g, "");
}
function nmVnoMax(prefix, day, list) {
  var re = new RegExp("^" + prefix + "-" + day + "-(\\d+)$");
  return (list || []).reduce(function (m, x) {
    var r = re.exec(String(x && (x.id || x.code) || ""));
    return r ? Math.max(m, Number(r[1])) : m;
  }, 0);
}
function nmVnoTake(_x5, _x6, _x7, _x8) {
  return _nmVnoTake.apply(this, arguments);
}
function _nmVnoTake() {
  _nmVnoTake = _asyncToGenerator(_regenerator().m(function _callee5(kind, date, count, list) {
    var p, day, n, lm, start, A, ses, cid, r, _t3;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          p = NM_VNO[kind] || "z", day = nmVnoDay(date), n = Math.max(1, count || 1), lm = nmVnoMax(p, day, list);
          start = 0;
          _context5.p = 1;
          A = window.nmAuth;
          ses = null;
          try {
            ses = JSON.parse(localStorage.getItem("nonamed.session.v1"));
          } catch (e) {}
          cid = ses && ses.companyId && ses.companyId !== "tpl" ? ses.companyId : "";
          if (!(A && A.on && A.sb && cid)) {
            _context5.n = 3;
            break;
          }
          _context5.n = 2;
          return A.sb.rpc("nm_vno_take", {
            p_cid: cid,
            p_prefix: p,
            p_day: day,
            p_count: n,
            p_min: lm
          });
        case 2:
          r = _context5.v;
          if (r && !r.error && r.data) start = Number(r.data) || 0;
        case 3:
          _context5.n = 5;
          break;
        case 4:
          _context5.p = 4;
          _t3 = _context5.v;
        case 5:
          if (!start) start = lm + 1;
          return _context5.a(2, Array.from({
            length: n
          }, function (_, i) {
            return p + "-" + day + "-" + (start + i);
          }));
      }
    }, _callee5, null, [[1, 4]]);
  }));
  return _nmVnoTake.apply(this, arguments);
}
function nmVnoFill(_x9, _x0, _x1, _x10) {
  return _nmVnoFill.apply(this, arguments);
}
function _nmVnoFill() {
  _nmVnoFill = _asyncToGenerator(_regenerator().m(function _callee6(kind, recs, list, key) {
    var k, byDay, out, _loop4, _i, _Object$keys;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          k = key || "id", byDay = {};
          (recs || []).forEach(function (r, i) {
            var d = nmVnoDay(r.date);
            (byDay[d] = byDay[d] || []).push(i);
          });
          out = (recs || []).slice();
          _loop4 = _regenerator().m(function _loop4() {
            var d, ids;
            return _regenerator().w(function (_context6) {
              while (1) switch (_context6.n) {
                case 0:
                  d = _Object$keys[_i];
                  _context6.n = 1;
                  return nmVnoTake(kind, d, byDay[d].length, list);
                case 1:
                  ids = _context6.v;
                  byDay[d].forEach(function (i, j) {
                    out[i] = _objectSpread(_objectSpread({}, out[i]), {}, _defineProperty({}, k, ids[j]));
                  });
                case 2:
                  return _context6.a(2);
              }
            }, _loop4);
          });
          _i = 0, _Object$keys = Object.keys(byDay);
        case 1:
          if (!(_i < _Object$keys.length)) {
            _context7.n = 3;
            break;
          }
          return _context7.d(_regeneratorValues(_loop4()), 2);
        case 2:
          _i++;
          _context7.n = 1;
          break;
        case 3:
          return _context7.a(2, out);
      }
    }, _callee6);
  }));
  return _nmVnoFill.apply(this, arguments);
}
function nmMatchOpt(opts, t) {
  var n = String(t || "").trim().toLowerCase();
  if (!n) return null;
  return (opts || []).find(function (o) {
    var s = String(o);
    var i = s.indexOf(" · ");
    return s.toLowerCase() === n || i > 0 && (s.slice(0, i).toLowerCase() === n || s.slice(i + 3).toLowerCase() === n);
  }) || null;
}
function NmCodeInput(props) {
  var _React$useState = React.useState(null),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    q = _React$useState2[0],
    setQ = _React$useState2[1];
  var value = String(props.value || "");
  var m = value.match(/^(\S+)\s*·\s*(.+)$/);
  var shown = m ? m[2] : value;
  var opts = props.options || [];
  var commit = function commit(t) {
    var hit = nmMatchOpt(opts, t);
    if (hit) {
      if (hit !== value) props.onChange(hit);
      return true;
    }
    if (!String(t).trim()) {
      if (value) props.onChange("");
      return true;
    }
    if (!opts.length) {
      props.onChange(String(t).trim());
      return true;
    }
    return false;
  };
  return React.createElement(React.Fragment, null, React.createElement("input", {
    className: props.className,
    value: q != null ? q : shown,
    autoComplete: "off",
    enterKeyHint: "next",
    onDoubleClick: function onDoubleClick() {
      return props.onLookup && props.onLookup(String(q != null ? q : "").trim());
    },
    onFocus: function onFocus() {
      return setQ(shown);
    },
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    onBlur: function onBlur() {
      if (q == null) return;
      commit(q);
      setQ(null);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key !== "Enter" || q == null) return;
      var t = q.trim();
      if (commit(t)) {
        var hit = nmMatchOpt(opts, t);
        if (t) e.preventDefault();
        setQ(hit ? hit.indexOf(" · ") > 0 ? hit.slice(hit.indexOf(" · ") + 3) : hit : q);
        return;
      }
      e.preventDefault();
      setQ(null);
      props.onLookup && props.onLookup(t);
    }
  }), m ? React.createElement("span", {
    className: "cc-codechip"
  }, m[1]) : null);
}
window.NmCodeInput = NmCodeInput;
window.nmMatchOpt = nmMatchOpt;
function CcLookupFieldBase(_ref25) {
  var k = _ref25.k,
    label = _ref25.label,
    value = _ref25.value,
    onChange = _ref25.onChange,
    invalid = _ref25.invalid,
    ctx = _ref25.ctx;
  var _ctx$current = ctx.current,
    catOf = _ctx$current.catOf,
    lkAll = _ctx$current.lkAll,
    setLookupFor = _ctx$current.setLookupFor;
  var cat = catOf(k, label);
  return React.createElement("div", {
    className: "cc-lookup"
  }, React.createElement(NmCodeInput, {
    className: "fld-input ".concat(invalid ? "is-invalid" : ""),
    value: value,
    options: lkAll(k, label),
    onChange: onChange,
    onLookup: function onLookup(q) {
      return setLookupFor({
        key: k,
        label: label,
        cat: cat,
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
        label: label,
        cat: cat
      });
    }
  }, CC_I.search));
}
function useCcLookup(_ref26) {
  var fldMeta = _ref26.fldMeta,
    setValue = _ref26.setValue,
    setToast = _ref26.setToast,
    builtin = _ref26.builtin;
  var _React2 = React,
    useState = _React2.useState,
    useEffect = _React2.useEffect,
    useRef = _React2.useRef;
  var _useState155 = useState(null),
    _useState156 = _slicedToArray(_useState155, 2),
    lookupFor = _useState156[0],
    setLookupFor = _useState156[1];
  var _useState157 = useState(null),
    _useState158 = _slicedToArray(_useState157, 2),
    lkSug = _useState158[0],
    setLkSug = _useState158[1];
  var _useState159 = useState(null),
    _useState160 = _slicedToArray(_useState159, 2),
    newEntry = _useState160[0],
    setNewEntry = _useState160[1];
  var _useState161 = useState(false),
    _useState162 = _slicedToArray(_useState161, 2),
    editMode = _useState162[0],
    setEditMode = _useState162[1];
  var LK_BUILTIN = builtin || {};
  var readLists = function readLists() {
    try {
      var j = JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}");
      var p = partnerLookupOptions();
      var it = itemLookupOptions();
      if (p.length) j["거래처"] = p;
      if (it.length) {
        j["품목"] = it;
        j["재고"] = it;
      }
      return j;
    } catch (e) {
      return {};
    }
  };
  var catOf = function catOf(k, label) {
    return ((fldMeta || {})[k] || {}).srcCat || label || "";
  };
  var lkAll = function lkAll(k, label) {
    var cat = catOf(k, label);
    var lists = readLists();
    return lists[cat] || LK_BUILTIN[cat] || [];
  };
  var optionsFor = function optionsFor(k, val, label) {
    var q = String(val || "").trim().toLowerCase();
    if (!q) return [];
    return lkAll(k, label).filter(function (o) {
      return o.toLowerCase().includes(q) && o.toLowerCase() !== q;
    });
  };
  var sugPos = function sugPos(r, n) {
    if (!r) return {};
    var h = Math.min(n * 34 + 8, 220);
    var below = window.innerHeight - r.bottom;
    var top = below > h + 8 ? r.bottom + 4 : Math.max(8, r.top - h - 4);
    return {
      position: "fixed",
      left: r.left,
      top: top,
      width: Math.max(r.width, 220),
      zIndex: 200
    };
  };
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
  var lkCtx = useRef({});
  lkCtx.current = {
    catOf: catOf,
    optionsFor: optionsFor,
    lkAll: lkAll,
    sugPos: sugPos,
    lkSug: lkSug,
    setLkSug: setLkSug,
    setLookupFor: setLookupFor
  };
  var LookupField = React.useMemo(function () {
    return function (props) {
      return React.createElement(CcLookupFieldBase, _objectSpread(_objectSpread({}, props), {}, {
        ctx: lkCtx
      }));
    };
  }, []);
  var UI = function UI() {
    if (!lookupFor) return null;
    var lists = readLists();
    var all = lists[lookupFor.cat] || LK_BUILTIN[lookupFor.cat] || [];
    var q = (lookupFor.q || "").trim();
    var opts = q ? all.filter(function (o) {
      return o.toLowerCase().includes(q.toLowerCase());
    }) : all;
    var isCustom = !!(lookupFor.cat && !LK_BUILTIN[lookupFor.cat]);
    var nextCode = function nextCode() {
      var nums = all.map(function (o) {
        var mm = String(o).match(/(\d{3,})/);
        return mm ? parseInt(mm[1], 10) : 0;
      });
      return String((nums.length ? Math.max.apply(Math, _toConsumableArray(nums)) : 0) + 1).padStart(5, "0");
    };
    var addNew = function addNew() {
      return setNewEntry({
        code: nextCode(),
        name: q,
        orig: null
      });
    };
    var writeList = function writeList(arr) {
      try {
        localStorage.setItem("cc.customLists.v1", JSON.stringify(_objectSpread(_objectSpread({}, lists), {}, _defineProperty({}, lookupFor.cat, arr))));
      } catch (e) {}
    };
    var saveNewEntry = function saveNewEntry() {
      var code = (newEntry.code || "").trim(),
        nm = (newEntry.name || "").trim();
      if (!code || !nm) return;
      var val = code + " · " + nm;
      if (isCustom) {
        var cur = lists[lookupFor.cat] || [];
        writeList(newEntry.orig ? cur.map(function (o) {
          return o === newEntry.orig ? val : o;
        }) : [].concat(_toConsumableArray(cur), [val]));
      }
      if (lookupFor.key) {
        setValue(lookupFor.key, val);
        setLookupFor(null);
      }
      setNewEntry(null);
      setToast && setToast(newEntry.orig ? "「" + nm + "」로 수정했습니다." : "「" + nm + "」를 등록했습니다.");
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
    }, CC_I.close)), React.createElement("div", {
      className: "pick-search"
    }, React.createElement("span", {
      className: "pick-ico"
    }, CC_I.search), React.createElement("input", {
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
            setValue(lookupFor.key, opts[0]);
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
    }, q ? "「" + q + "」와 일치하는 항목이 없습니다" : "등록된 항목이 없습니다") : null, opts.map(function (o, i) {
      var mm = String(o).match(/^(\S+)\s*·\s*(.+)$/);
      return React.createElement("div", {
        key: o + i,
        className: "pick-trow pick-opt",
        style: {
          gridTemplateColumns: "110px 1fr auto",
          cursor: "pointer"
        },
        onClick: function onClick() {
          if ((editMode || !lookupFor.key) && isCustom) {
            setNewEntry({
              code: mm ? mm[1] : "",
              name: mm ? mm[2] : o,
              orig: o
            });
          } else if (lookupFor.key) {
            setValue(lookupFor.key, o);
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
    }, CC_I.close)), React.createElement("div", {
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
  };
  return {
    lookupFor: lookupFor,
    setLookupFor: setLookupFor,
    lkSug: lkSug,
    setLkSug: setLkSug,
    newEntry: newEntry,
    setNewEntry: setNewEntry,
    lkAll: lkAll,
    optionsFor: optionsFor,
    sugPos: sugPos,
    LookupField: LookupField,
    UI: UI
  };
}
Object.assign(window, {
  nmVoucherMissing: nmVoucherMissing,
  CcAddColModal: AddColModal,
  NM_ENTRY_SLOTS: NM_ENTRY_SLOTS,
  nmEntrySlotNext: nmEntrySlotNext,
  nmEntryTypes: nmEntryTypes,
  cashPaymentsFor: cashPaymentsFor,
  useCashPayments: useCashPayments,
  CASH_RECORDS_KEY: CASH_RECORDS_KEY,
  nmConfirm: nmConfirm,
  nmUsedDocs: nmUsedDocs,
  nmDocList: nmDocList,
  stampSaved: stampSaved,
  isRecent: isRecent,
  usePersistedList: usePersistedList,
  NM_LIST_KEY: NM_LIST_KEY,
  readPartnerList: readPartnerList,
  readItemList: readItemList,
  partnerLookupOptions: partnerLookupOptions,
  itemLookupOptions: itemLookupOptions,
  partnerPickerItems: partnerPickerItems,
  CC_DOC_KEY: CC_DOC_KEY,
  publishDocs: publishDocs,
  readDocs: readDocs,
  useDocPublish: useDocPublish,
  useSharedDocs: useSharedDocs,
  ccResolveSrc: ccResolveSrc,
  ccExpandLookup: ccExpandLookup,
  SearchCondModal: SearchCondModal,
  SearchCondChips: SearchCondChips,
  CODE_FLD_DEFAULT: CODE_FLD_DEFAULT,
  useCcLookup: useCcLookup,
  useWinFrame: useWinFrame,
  CommonTopBar: CommonTopBar,
  showToast: showToast,
  ConfirmModal: ConfirmModal,
  SaveViewModal: SaveViewModal,
  ColFieldSettingsModal: ColFieldSettingsModal,
  ViewPresetMenu: ViewPresetMenu,
  nextViewCode: nextViewCode,
  AddColModal: AddColModal,
  ColPickModal: ColPickModal,
  CC_I: CC_I,
  useColConfig: useColConfig,
  ColCfgPopover: ColCfgPopover,
  FlatAddColModal: FlatAddColModal,
  calcFlatCol: calcFlatCol,
  PANEL_FIELD_DEFS: PANEL_FIELD_DEFS,
  panelFieldValue: panelFieldValue,
  PanelFieldPicker: PanelFieldPicker,
  PanelSettingsModal: PanelSettingsModal,
  usePanels: usePanels,
  InfoPanelBody: InfoPanelBody,
  HOTKEYS: HOTKEYS,
  useHotkeys: useHotkeys,
  HotkeyBar: HotkeyBar,
  CC_HOTKEY_CSS: CC_HOTKEY_CSS
});
if (!window.__f2GlobalNew) {
  window.__f2GlobalNew = true;
  window.addEventListener("keydown", function (e) {
    if (e.key !== "F2" || e.defaultPrevented) return;
    var roots = Array.from(document.querySelectorAll(".modal-root, .pick-root"));
    var top = roots[roots.length - 1];
    if (top) {
      var btns = Array.from(top.querySelectorAll(".pick-new")).filter(function (b) {
        return !b.disabled && (!b.closest(".modal-root, .pick-root") || b.closest(".modal-root, .pick-root") === top);
      });
      var b = btns[btns.length - 1];
      if (b) {
        e.preventDefault();
        e.stopImmediatePropagation();
        b.click();
      }
      return;
    }
    if (document.querySelector(".is-cfg-mode")) return;
    var pb = Array.from(document.querySelectorAll(".page-head .btn-primary, .page-actions .btn-primary, .title-add")).find(function (b) {
      return /신규/.test(b.textContent || "") && !b.disabled && b.offsetParent !== null;
    });
    if (pb) {
      e.preventDefault();
      e.stopImmediatePropagation();
      pb.click();
    }
  }, true);
}
function nmTopModal() {
  var roots = Array.from(document.querySelectorAll(".modal-root, .pick-root"));
  return roots[roots.length - 1] || null;
}
function nmIsEntryRoot(r) {
  if (!r) return false;
  return Array.from(r.querySelectorAll("button")).some(function (b) {
    return b.closest(".modal-root, .pick-root") === r && /^\s*저장/.test(b.textContent || "");
  });
}
function nmDiscardRecent() {
  return Date.now() - (window.__nmDiscardOK || 0) < 1500;
}
window.nmDiscardRecent = nmDiscardRecent;
if (!window.__nmDirtyGuard) {
  window.__nmDirtyGuard = true;
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var r = t.closest(".modal-root, .pick-root");
    if (r && nmIsEntryRoot(r)) r.__nmDirty = true;
  }, true);
  var ask = function ask(r, go) {
    if (r.__nmAsking) return;
    r.__nmAsking = true;
    nmConfirm({
      title: "입력 취소",
      message: "저장하지 않고 닫으시겠습니까? 입력한 내용이 사라집니다",
      confirmLabel: "닫기",
      danger: true
    }).then(function (ok) {
      r.__nmAsking = false;
      if (ok === true) {
        r.__nmDirty = false;
        window.__nmDiscardOK = Date.now();
        go();
      }
    });
  };
  var closeBtnOf = function closeBtnOf(r) {
    var own = function own(el) {
      return el.closest(".modal-root, .pick-root") === r;
    };
    var btns = Array.from(r.querySelectorAll(".modal-foot button, .entry-foot button, button")).filter(function (b) {
      return own(b) && !b.disabled && /^\s*(취소|닫기)/.test(b.textContent || "");
    });
    return btns[0] || Array.from(r.querySelectorAll(".modal-close")).find(own) || null;
  };
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (document.getElementById("nm-confirm-host") && document.querySelector("#nm-confirm-host .modal-root, #nm-confirm-host .confirm-modal")) return;
    var r = nmTopModal();
    if (!r || !r.__nmDirty || !nmIsEntryRoot(r)) return;
    var b = closeBtnOf(r);
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    ask(r, function () {
      return b.click();
    });
  }, true);
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var r = t.closest(".modal-root, .pick-root");
    if (!r || !r.__nmDirty || !nmIsEntryRoot(r) || r !== nmTopModal()) return;
    var btn = t.closest("button");
    var isClose = btn && btn.closest(".modal-root, .pick-root") === r && (btn.classList.contains("modal-close") || /^\s*(취소|닫기)\s*$/.test(btn.textContent || "")) || t.classList.contains("modal-scrim");
    if (!isClose || nmDiscardRecent()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    ask(r, function () {
      (btn || t).click();
    });
  }, true);
}
if (!window.__escModalClose) {
  window.__escModalClose = true;
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    var roots = Array.from(document.querySelectorAll(".modal-root, .pick-root"));
    var top = roots[roots.length - 1];
    if (!top) return;
    var own = function own(el) {
      return el.closest(".modal-root, .pick-root") === top;
    };
    var btns = Array.from(top.querySelectorAll(".modal-foot button, .nav-edit-foot button, .confirm-modal button")).filter(function (b) {
      return own(b) && !b.disabled && /^(취소|닫기)/.test((b.textContent || "").trim());
    });
    var b = btns[0] || Array.from(top.querySelectorAll(".modal-close")).find(own);
    if (b) {
      e.preventDefault();
      b.click();
    }
  });
}
if (!window.__f8ModalSubmit) {
  window.__f8ModalSubmit = true;
  window.addEventListener("keydown", function (e) {
    if (e.key !== "F8" || e.defaultPrevented) return;
    var roots = Array.from(document.querySelectorAll(".modal-root, .pick-root")).filter(function (r) {
      return r.offsetParent !== null || getComputedStyle(r).position === "fixed";
    });
    var top = roots[roots.length - 1];
    if (!top) return;
    var forms = Array.from(top.querySelectorAll("form")).filter(function (f) {
      return !f.closest(".modal-root, .pick-root") || f.closest(".modal-root, .pick-root") === top;
    });
    var f = forms[forms.length - 1];
    if (f) {
      e.preventDefault();
      e.stopImmediatePropagation();
      f.requestSubmit();
      return;
    }
    var btns = Array.from(top.querySelectorAll(".modal-foot .btn-primary, .aef-foot .btn-primary, .nav-edit-foot .btn-primary")).filter(function (b) {
      return /저장|검색|확인|완료/.test(b.textContent || "") && !b.disabled && b.closest(".modal-root, .pick-root") === top;
    });
    var b = btns[btns.length - 1];
    if (b) {
      e.preventDefault();
      e.stopImmediatePropagation();
      b.click();
    }
  }, true);
}
function useNarrowScreen() {
  var px = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 760;
  var q = "(max-width:" + px + "px)";
  var _React$useState3 = React.useState(function () {
      return !!(window.matchMedia && window.matchMedia(q).matches);
    }),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    narrow = _React$useState4[0],
    setNarrow = _React$useState4[1];
  React.useEffect(function () {
    if (!window.matchMedia) return;
    var m = window.matchMedia(q),
      fn = function fn() {
        return setNarrow(m.matches);
      };
    m.addEventListener ? m.addEventListener("change", fn) : m.addListener(fn);
    return function () {
      m.removeEventListener ? m.removeEventListener("change", fn) : m.removeListener(fn);
    };
  }, [q]);
  return narrow;
}
var ME_BASE_LABELS = {
  name: "품목명",
  spec: "규격",
  unit: "단위",
  qty: "수량",
  price: "단가",
  supply: "공급가액",
  vat: "부가세",
  memo: "메모"
};
var meRead = function meRead(k, d) {
  try {
    var v = JSON.parse(localStorage.getItem(k));
    return v == null ? d : v;
  } catch (e) {
    return d;
  }
};
var meNum = function meNum(v) {
  return Number(String(v == null ? "" : v).replace(/[^0-9.-]/g, "")) || 0;
};
var meWon = function meWon(n) {
  return Math.round(n || 0).toLocaleString("ko-KR");
};
var meToday = function meToday() {
  var d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
var meMD = function meMD(s) {
  var p = String(s || "").slice(5, 10).split("-");
  return p.length === 2 ? Number(p[0]) + "." + Number(p[1]) : "";
};
var meIc = function meIc(d) {
  var w = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 16;
  return React.createElement("svg", {
    width: w,
    height: w,
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: d,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
};
var ME_I = {
  x: "M4 4l8 8M12 4l-8 8",
  back: "M10 3L5 8l5 5",
  search: "M7 12A5 5 0 107 2a5 5 0 000 10zM11 11l3.5 3.5",
  plus: "M8 3v10M3 8h10",
  minus: "M3 8h10",
  chev: "M6 3.5L10.5 8 6 12.5"
};
function meConfig(ns, customCols) {
  var P = "nonamed." + ns + ".";
  var mobileHidden = meRead(P + "mobileHidden.v1", []);
  var hiddenCols = meRead(P + "entryHidden.v1", []);
  var baseLabels = meRead(P + "baseLabels.v1", {});
  var colOrder = meRead(P + "entryColOrder.v1", null);
  var hdrFields = meRead(P + "hdrFields.v1", []);
  var gridMeta = meRead(P + "gridMeta.v1", {});
  var gridOrder = meRead(P + "gridOrder.v1", null);
  var custom = (customCols || []).filter(Boolean);
  var valid = Object.keys(ME_BASE_LABELS).concat(custom.map(function (c) {
    return c.key;
  }));
  var order = (Array.isArray(colOrder) ? colOrder : []).filter(function (k) {
    return valid.includes(k);
  });
  valid.forEach(function (k) {
    if (!order.includes(k)) order.push(k);
  });
  var always = ["name", "qty", "price"];
  var cols = order.filter(function (k) {
    return always.includes(k) || !hiddenCols.includes(k) && !mobileHidden.includes(k);
  }).map(function (k) {
    var cc = custom.find(function (c) {
      return c.key === k;
    });
    return {
      key: k,
      label: baseLabels[k] || ME_BASE_LABELS[k] || cc && cc.label || k,
      custom: cc || null,
      kind: k === "memo" ? "input" : k === "qty" || k === "price" || k === "name" ? "core" : k === "spec" || k === "unit" ? "info" : "calc"
    };
  });
  var gLabel = function gLabel(k, d) {
    return gridMeta[k] && gridMeta[k].label || d;
  };
  var base = ["date", "partner", "mgr"].concat(hdrFields.map(function (f) {
    return f.key;
  }));
  var gk = base;
  if (Array.isArray(gridOrder)) {
    gk = gridOrder.filter(function (k) {
      return base.includes(k);
    });
    base.forEach(function (k) {
      if (!gk.includes(k)) gk.push(k);
    });
  }
  var head = gk.filter(function (k) {
    return k === "partner" || !(gridMeta[k] && gridMeta[k].hide) && !mobileHidden.includes(k);
  }).map(function (k) {
    var hf = hdrFields.find(function (f) {
      return f.key === k;
    });
    return {
      key: k,
      label: hf ? hf.label : gLabel(k, k === "date" ? "거래일자" : k === "partner" ? "거래처" : "담당자"),
      custom: !!hf
    };
  });
  return {
    cols: cols,
    head: head,
    partnerLabel: gLabel("partner", "거래처")
  };
}
function meJamo(s) {
  var o = "";
  var _iterator = _createForOfIteratorHelper(String(s || "")),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var ch = _step.value;
      var c = ch.charCodeAt(0) - 0xAC00;
      if (c >= 0 && c < 11172) {
        o += String.fromCharCode(0x1100 + Math.floor(c / 588), 0x1161 + Math.floor(c % 588 / 28));
        if (c % 28) o += String.fromCharCode(0x11A7 + c % 28);
      } else o += ch;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return o;
}
function meLev(a, b) {
  var m = a.length,
    n = b.length;
  if (!m || !n) return Math.max(m, n);
  var p = Array.from({
    length: n + 1
  }, function (_, j) {
    return j;
  });
  for (var i = 1; i <= m; i++) {
    var c = [i];
    for (var j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[n];
}
function MobileEntry(_ref27) {
  var _ref27$ns = _ref27.ns,
    ns = _ref27$ns === void 0 ? "purchase" : _ref27$ns,
    _ref27$kind = _ref27.kind,
    kind = _ref27$kind === void 0 ? "매입" : _ref27$kind,
    _ref27$partners = _ref27.partners,
    partners = _ref27$partners === void 0 ? [] : _ref27$partners,
    _ref27$items = _ref27.items,
    items = _ref27$items === void 0 ? [] : _ref27$items,
    _ref27$mgrs = _ref27.mgrs,
    mgrs = _ref27$mgrs === void 0 ? [] : _ref27$mgrs,
    _ref27$records = _ref27.records,
    records = _ref27$records === void 0 ? [] : _ref27$records,
    _ref27$customCols = _ref27.customCols,
    customCols = _ref27$customCols === void 0 ? [] : _ref27$customCols,
    calcCustom = _ref27.calcCustom,
    initial = _ref27.initial,
    onSave = _ref27.onSave,
    onClose = _ref27.onClose,
    onMap = _ref27.onMap,
    NewItem = _ref27.NewItem;
  var cfg = React.useMemo(function () {
    return meConfig(ns, customCols);
  }, [ns, customCols]);
  var editing = !!(initial && initial.editId);
  var _React$useState5 = React.useState(editing ? 3 : 1),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    step = _React$useState6[0],
    setStep = _React$useState6[1];
  var _React$useState7 = React.useState(initial && initial.partner || ""),
    _React$useState8 = _slicedToArray(_React$useState7, 2),
    partner = _React$useState8[0],
    setPartner = _React$useState8[1];
  var _React$useState9 = React.useState(function () {
      return (initial && initial.lines || []).filter(function (l) {
        return l && String(l.name || "").trim();
      }).map(function (l) {
        var it = items.find(function (x) {
          return x.code === l.code;
        }) || {};
        return {
          code: l.code || "",
          name: l.name,
          spec: l.spec || it.spec || "",
          unit: l.unit || it.unit || "",
          tax: l.tax || it.tax || "과세",
          qty: meNum(l.qty),
          price: meNum(l.price),
          memo: l.memo || "",
          raw: l.raw || ""
        };
      });
    }),
    _React$useState0 = _slicedToArray(_React$useState9, 2),
    lines = _React$useState0[0],
    setLines = _React$useState0[1];
  var _React$useState1 = React.useState(function () {
      return {
        date: initial && initial.date || meToday(),
        mgr: initial && initial.mgr && initial.mgr !== "—" ? initial.mgr : "",
        status: initial && initial.status || "완료",
        hdr: _objectSpread({}, initial && initial.hdr || {})
      };
    }),
    _React$useState10 = _slicedToArray(_React$useState1, 2),
    head = _React$useState10[0],
    setHead = _React$useState10[1];
  var _React$useState11 = React.useState(""),
    _React$useState12 = _slicedToArray(_React$useState11, 2),
    q = _React$useState12[0],
    setQ = _React$useState12[1];
  var _React$useState13 = React.useState("freq"),
    _React$useState14 = _slicedToArray(_React$useState13, 2),
    tab = _React$useState14[0],
    setTab = _React$useState14[1];
  var _React$useState15 = React.useState(null),
    _React$useState16 = _slicedToArray(_React$useState15, 2),
    sheet = _React$useState16[0],
    setSheet = _React$useState16[1];
  var _React$useState17 = React.useState(""),
    _React$useState18 = _slicedToArray(_React$useState17, 2),
    err = _React$useState18[0],
    setErr = _React$useState18[1];
  React.useEffect(function () {
    var o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return function () {
      document.body.style.overflow = o;
    };
  }, []);
  React.useEffect(function () {
    setQ("");
    setErr("");
    var el = document.querySelector(".me-body");
    if (el) el.scrollTop = 0;
  }, [step]);
  var live = records.filter(function (r) {
    return r && !r.deleted;
  });
  var recent = React.useMemo(function () {
    var seen = {},
      out = [];
    live.slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    }).forEach(function (r) {
      if (!r.partner || seen[r.partner]) return;
      seen[r.partner] = 1;
      out.push({
        name: r.partner,
        date: r.date,
        total: r.total
      });
    });
    return out;
  }, [records]);
  var partnerList = React.useMemo(function () {
    var s = q.trim().toLowerCase();
    if (!s) {
      var names = recent.map(function (r) {
        return r.name;
      });
      return recent.slice(0, 12).concat(partners.filter(function (p) {
        return !names.includes(p.name);
      }).slice(0, Math.max(0, 12 - recent.length)).map(function (p) {
        return {
          name: p.name
        };
      }));
    }
    return partners.filter(function (p) {
      return [p.name, p.ceo, p.phone, p.code].join(" ").toLowerCase().includes(s);
    }).slice(0, 30).map(function (p) {
      var r = recent.find(function (x) {
        return x.name === p.name;
      });
      return r || {
        name: p.name
      };
    });
  }, [q, recent, partners]);
  var hist = React.useMemo(function () {
    var o = {};
    live.filter(function (r) {
      return r.partner === partner;
    }).sort(function (a, b) {
      return String(a.date).localeCompare(String(b.date));
    }).forEach(function (r) {
      return (r.lines || []).forEach(function (l) {
        var k = l.code || l.name;
        if (!k) return;
        var h = o[k] || (o[k] = {
          n: 0
        });
        h.n++;
        h.price = meNum(l.price);
        h.qty = meNum(l.qty);
        h.date = r.date;
      });
    });
    return o;
  }, [records, partner]);
  var itemList = React.useMemo(function () {
    var s = q.trim().toLowerCase();
    var all = items.filter(function (it) {
      return !s || [it.name, it.code, it.spec].join(" ").toLowerCase().includes(s);
    });
    if (tab === "freq" && !s) {
      var f = all.filter(function (it) {
        return hist[it.code] || hist[it.name];
      }).sort(function (a, b) {
        return (hist[b.code] || hist[b.name]).n - (hist[a.code] || hist[a.name]).n;
      });
      return f.length ? f : all.slice(0, 30);
    }
    return all.slice(0, 60);
  }, [q, tab, items, hist]);
  var qtyIn = function qtyIn(it) {
    return lines.filter(function (l) {
      return l.code && l.code === it.code || !l.code && l.name === it.name;
    }).reduce(function (a, l) {
      return a + l.qty;
    }, 0);
  };
  var lineSupply = function lineSupply(l) {
      return l.qty * l.price;
    },
    lineVat = function lineVat(l) {
      return nmLineVat(l);
    };
  var supply = lines.reduce(function (a, l) {
      return a + lineSupply(l);
    }, 0),
    vat = lines.reduce(function (a, l) {
      return a + lineVat(l);
    }, 0);
  var openItem = function openItem(it) {
    var i = lines.findIndex(function (l) {
      return l.code && l.code === it.code;
    });
    if (i >= 0) {
      setSheet({
        idx: i,
        line: _objectSpread({}, lines[i])
      });
      return;
    }
    var h = hist[it.code] || hist[it.name] || {};
    setSheet({
      idx: null,
      last: h,
      line: {
        code: it.code,
        name: it.name,
        spec: it.spec || "",
        unit: it.unit || "",
        tax: it.tax || "과세",
        qty: 1,
        price: h.price != null ? h.price : meNum(kind === "매출" ? it.sell != null ? it.sell : it.price : it.price),
        memo: ""
      }
    });
  };
  var putLine = function putLine() {
    var l = sheet.line;
    if (!(l.qty > 0)) {
      setErr("수량을 넣어 주세요.");
      return;
    }
    setLines(function (p) {
      return sheet.idx == null ? [].concat(_toConsumableArray(p), [l]) : p.map(function (x, i) {
        return i === sheet.idx ? l : x;
      });
    });
    setSheet(null);
    setErr("");
    if (sheet.idx == null && step === 2) setStep(3);
    if (sheet.mapFrom && l.code && onMap) {
      try {
        onMap(partner, sheet.mapFrom, items.find(function (x) {
          return x.code === l.code;
        }) || l);
      } catch (e) {}
    }
  };
  var dropLine = function dropLine() {
    setLines(function (p) {
      return p.filter(function (_, i) {
        return i !== sheet.idx;
      });
    });
    setSheet(null);
  };
  var recoFor = function recoFor(l) {
    var k = String(l.raw || l.name || "").replace(/\s/g, "").toLowerCase();
    if (!k) return [];
    var kn = String(l.name || "").replace(/\s/g, "").toLowerCase() || k;
    var ja = meJamo(kn);
    return items.map(function (it) {
      var n = String(it.name || "").replace(/\s/g, "").toLowerCase();
      if (!n) return null;
      if (k.includes(n) || n.includes(kn)) return {
        it: it,
        sc: 2 + n.length / 100
      };
      var jn = meJamo(n);
      var sc = 1 - meLev(ja, jn) / Math.max(ja.length, jn.length);
      return sc >= 0.6 ? {
        it: it,
        sc: sc
      } : null;
    }).filter(Boolean).sort(function (a, b) {
      return b.sc - a.sc;
    }).slice(0, 5).map(function (x) {
      return x.it;
    });
  };
  var _React$useState19 = React.useState(null),
    _React$useState20 = _slicedToArray(_React$useState19, 2),
    newIt = _React$useState20[0],
    setNewIt = _React$useState20[1];
  var pickFor = function pickFor(it) {
    return setSheet(function (s) {
      var h = hist[it.code] || hist[it.name] || {};
      return _objectSpread(_objectSpread({}, s), {}, {
        pick: false,
        pq: "",
        mapFrom: s.line.code ? s.mapFrom : s.line.raw || s.line.name,
        line: _objectSpread(_objectSpread({}, s.line), {}, {
          code: it.code,
          name: it.name,
          spec: it.spec || "",
          unit: it.unit || "",
          tax: it.tax || "과세",
          price: s.line.price || (h.price != null ? h.price : meNum(kind === "매출" ? it.sell != null ? it.sell : it.price : it.price))
        })
      });
    });
  };
  var calcOf = function calcOf(c, l) {
    if (c.key === "supply") return meWon(lineSupply(l));
    if (c.key === "vat") return l.tax === "과세" ? meWon(lineVat(l)) : "면세";
    if (c.custom && calcCustom) {
      try {
        return calcCustom(c.custom, {
          수량: l.qty,
          단가: l.price,
          금액: lineSupply(l),
          공급가액: lineSupply(l),
          부가세: lineVat(l)
        }, {
          partner: partner,
          itemName: l.name,
          itemCode: l.code,
          itemSpec: l.spec
        }) || "";
      } catch (e) {
        return "";
      }
    }
    return "";
  };
  var lineInfo = function lineInfo(l) {
    return cfg.cols.filter(function (c) {
      return c.kind === "info" && l[c.key];
    }).map(function (c) {
      return l[c.key];
    }).concat(cfg.cols.filter(function (c) {
      return c.kind === "calc";
    }).map(function (c) {
      var v = calcOf(c, l);
      return v ? c.label + " " + v : "";
    })).filter(Boolean).join(" · ");
  };
  var save = function save() {
    if (!partner.trim()) {
      setErr(cfg.partnerLabel + "를 골라 주세요.");
      setStep(1);
      return;
    }
    if (!lines.length) {
      setErr("품목을 1개 이상 담아 주세요.");
      setStep(2);
      return;
    }
    onSave({
      editId: initial && initial.editId,
      date: head.date,
      partner: partner.trim(),
      partnerCode: function () {
        if (initial && initial.partnerCode && partner.trim() === initial.partner) return initial.partnerCode;
        var pm = (partners || []).find(function (p) {
          return p.name === partner.trim();
        });
        return pm && pm.code ? String(pm.code) : nmPartnerCode(partner.trim());
      }(),
      mgr: head.mgr.trim() || "—",
      status: head.status,
      hdr: head.hdr,
      lines: lines.map(function (l) {
        return {
          code: l.code,
          name: l.name,
          spec: l.spec,
          qty: l.qty,
          price: l.price,
          tax: l.tax,
          memo: l.memo || ""
        };
      })
    });
  };
  var close = function () {
    var _close = _asyncToGenerator(_regenerator().m(function _callee() {
      var _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _t = (lines.length || partner) && !editing;
            if (!_t) {
              _context.n = 2;
              break;
            }
            _context.n = 1;
            return nmAsk({
              title: "입력 취소",
              message: "입력한 내용을 버리고 닫으시겠습니까?",
              confirmLabel: "닫기",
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
            onClose();
          case 4:
            return _context.a(2);
        }
      }, _callee);
    }));
    function close() {
      return _close.apply(this, arguments);
    }
    return close;
  }();
  var title = editing ? kind + " 수정" : kind + " 입력";
  var pcLike = step === 3 && editing;
  var partnerCode = function () {
    var n = partner.trim();
    if (!n) return "";
    if (initial && initial.partnerCode && n === initial.partner) return initial.partnerCode;
    var pm = (partners || []).find(function (p) {
      return p.name === n;
    });
    return pm && pm.code ? String(pm.code) : "";
  }();
  var showMemo = cfg.cols.some(function (c) {
    return c.key === "memo";
  });
  return ReactDOM.createPortal(React.createElement("div", {
    className: "me-root" + (step === 3 ? " is-pc" : " is-pick"),
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title
  }, React.createElement("header", {
    className: "me-top"
  }, pcLike ? React.createElement("b", {
    className: "me-title"
  }, title) : null, pcLike ? React.createElement("button", {
    type: "button",
    className: "me-ico",
    onClick: close,
    "aria-label": "\uB2EB\uAE30"
  }, meIc(ME_I.x, 16)) : React.createElement(React.Fragment, null, step > 1 ? React.createElement("button", {
    type: "button",
    className: "me-ico",
    onClick: function onClick() {
      return setStep(step - 1);
    },
    "aria-label": "\uC774\uC804"
  }, meIc(ME_I.back, 18)) : React.createElement("button", {
    type: "button",
    className: "me-ico",
    onClick: close,
    "aria-label": "\uB2EB\uAE30"
  }, meIc(ME_I.x, 18)), React.createElement("b", {
    className: "me-title"
  }, step === 1 ? cfg.partnerLabel + " 선택" : step === 2 ? "품목 선택" : title), step > 1 ? React.createElement("button", {
    type: "button",
    className: "me-ico",
    onClick: close,
    "aria-label": "\uB2EB\uAE30"
  }, meIc(ME_I.x, 16)) : null)), React.createElement("div", {
    className: "me-body"
  }, step === 1 ? React.createElement(React.Fragment, null, React.createElement("label", {
    className: "me-search"
  }, meIc(ME_I.search), React.createElement("input", {
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    placeholder: cfg.partnerLabel + " 이름 · 대표 · 전화번호",
    "aria-label": cfg.partnerLabel + " 검색"
  })), React.createElement("div", {
    className: "me-sub"
  }, React.createElement("b", null, q.trim() ? "검색 결과" : "최근 거래한 곳")), React.createElement("div", {
    className: "me-tray"
  }, partnerList.length ? partnerList.map(function (p) {
    return React.createElement("button", {
      key: p.name,
      type: "button",
      className: "me-card" + (p.name === partner ? " is-sel" : ""),
      onClick: function onClick() {
        setPartner(p.name);
        setStep(editing ? 3 : 2);
      }
    }, React.createElement("span", {
      className: "me-av"
    }, String(p.name).slice(0, 1)), React.createElement("span", {
      className: "me-c-main"
    }, React.createElement("b", null, p.name), p.date ? React.createElement("em", null, meMD(p.date), " \xB7 ", meWon(p.total), "\uC6D0") : React.createElement("em", null, "\uAC70\uB798 \uAE30\uB85D \uC5C6\uC74C")), meIc(ME_I.chev, 14));
  }) : React.createElement("div", {
    className: "me-empty"
  }, "\uCC3E\uB294 ", cfg.partnerLabel, "\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. PC\uC758 \uAC70\uB798\uCC98 \uD654\uBA74\uC5D0\uC11C \uBA3C\uC800 \uB4F1\uB85D\uD574 \uC8FC\uC138\uC694."))) : null, step === 2 ? React.createElement(React.Fragment, null, React.createElement("button", {
    type: "button",
    className: "me-chip",
    onClick: function onClick() {
      return setStep(1);
    }
  }, React.createElement("span", {
    className: "me-av is-sm"
  }, partner.slice(0, 1)), partner, React.createElement("em", null, "\uBC14\uAFB8\uAE30")), React.createElement("label", {
    className: "me-search"
  }, meIc(ME_I.search), React.createElement("input", {
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    placeholder: "\uD488\uBAA9\uBA85 \xB7 \uCF54\uB4DC \xB7 \uADDC\uACA9",
    "aria-label": "\uD488\uBAA9 \uAC80\uC0C9"
  })), React.createElement("div", {
    className: "me-seg",
    role: "group",
    "aria-label": "\uBAA9\uB85D"
  }, React.createElement("button", {
    type: "button",
    className: tab === "freq" ? "is-on" : "",
    "aria-pressed": tab === "freq",
    onClick: function onClick() {
      return setTab("freq");
    }
  }, "\uC774 ", cfg.partnerLabel, " \uC790\uC8FC"), React.createElement("button", {
    type: "button",
    className: tab === "all" ? "is-on" : "",
    "aria-pressed": tab === "all",
    onClick: function onClick() {
      return setTab("all");
    }
  }, "\uC804\uCCB4 \uD488\uBAA9")), React.createElement("div", {
    className: "me-tray"
  }, itemList.length ? itemList.map(function (it) {
    var n = qtyIn(it),
      h = hist[it.code] || hist[it.name];
    return React.createElement("button", {
      key: it.code || it.name,
      type: "button",
      className: "me-card" + (n ? " is-sel" : ""),
      onClick: function onClick() {
        return openItem(it);
      }
    }, React.createElement("span", {
      className: "me-c-main"
    }, React.createElement("b", null, it.name, it.spec ? " " + it.spec : ""), React.createElement("em", null, [it.unit, h ? "지난 단가 " + meWon(h.price) : null, it.tax].filter(Boolean).join(" · "))), n ? React.createElement("span", {
      className: "me-qty num"
    }, n) : React.createElement("span", {
      className: "me-add",
      "aria-label": "\uB2F4\uAE30"
    }, meIc(ME_I.plus, 14)));
  }) : React.createElement("div", {
    className: "me-empty"
  }, "\uCC3E\uB294 \uD488\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."))) : null, step === 3 ? React.createElement(React.Fragment, null, initial && initial.srcText ? React.createElement("div", {
    className: "me-src"
  }, React.createElement("div", {
    className: "me-src-h"
  }, initial.chk ? React.createElement("span", {
    className: "nm-chk-tag"
  }, "\uD655\uC778\uD544\uC694") : null, React.createElement("span", null, (initial.src || "원문") + (initial.chk ? "로 들어온 주문" : ""))), React.createElement("p", null, String(initial.srcText).replace(/[\u2066-\u2069]/g, "")), initial.hint ? React.createElement("p", {
    className: "me-hint"
  }, initial.hint) : null) : null, React.createElement("div", {
    className: "me-pf"
  }, cfg.head.map(function (h) {
    return h.key === "partner" ? React.createElement("div", {
      key: "partner",
      className: "me-f is-wide"
    }, React.createElement("span", null, h.label, " ", React.createElement("i", {
      className: "me-req"
    }, "*")), React.createElement("button", {
      type: "button",
      className: "me-box",
      onClick: function onClick() {
        return setStep(1);
      }
    }, partnerCode ? React.createElement("i", {
      className: "me-code"
    }, partnerCode) : null, React.createElement("b", null, partner || ""), meIc(ME_I.search, 15))) : h.key === "date" ? React.createElement("div", {
      key: "date",
      className: "me-f is-wide"
    }, React.createElement("span", null, h.label), React.createElement("div", {
      className: "me-box"
    }, React.createElement(NmDate, {
      value: head.date,
      onChange: function onChange(e) {
        return setHead(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            date: e.target.value
          });
        });
      }
    }))) : h.key === "mgr" ? React.createElement("label", {
      key: "mgr",
      className: "me-f"
    }, React.createElement("span", null, h.label), React.createElement("select", {
      className: "me-box",
      value: head.mgr,
      onChange: function onChange(e) {
        return setHead(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            mgr: e.target.value
          });
        });
      }
    }, React.createElement("option", {
      value: ""
    }), mgrs.map(function (m) {
      return React.createElement("option", {
        key: m.name,
        value: m.name
      }, m.name, m.dept ? " · " + m.dept : "");
    }))) : React.createElement("label", {
      key: h.key,
      className: "me-f"
    }, React.createElement("span", null, h.label), React.createElement("input", {
      className: "me-box",
      value: head.hdr[h.key] || "",
      onChange: function onChange(e) {
        var v = e.target.value;
        setHead(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            hdr: _objectSpread(_objectSpread({}, p.hdr), {}, _defineProperty({}, h.key, v))
          });
        });
      }
    }));
  }), React.createElement("div", {
    className: "me-f"
  }, React.createElement("span", null, "\uC0C1\uD0DC"), React.createElement("div", {
    className: "me-seg is-sm",
    role: "group",
    "aria-label": "\uC0C1\uD0DC"
  }, ["완료", "주문"].map(function (s) {
    return React.createElement("button", {
      key: s,
      type: "button",
      className: head.status === s ? "is-on" : "",
      "aria-pressed": head.status === s,
      onClick: function onClick() {
        return setHead(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            status: s
          });
        });
      }
    }, s);
  })))), React.createElement("div", {
    className: "me-tbl"
  }, React.createElement("table", null, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", {
    className: "is-no"
  }), cfg.cols.map(function (c) {
    return React.createElement("th", {
      key: c.key,
      className: "c-" + (c.custom ? "x" : c.key)
    }, c.label);
  }))), React.createElement("tbody", null, lines.map(function (l, i) {
    return React.createElement("tr", {
      key: i,
      onClick: function onClick() {
        return setSheet({
          idx: i,
          line: _objectSpread({}, l)
        });
      }
    }, React.createElement("td", {
      className: "is-no"
    }, React.createElement("span", null, i + 1)), cfg.cols.map(function (c) {
      return React.createElement("td", {
        key: c.key,
        className: "c-" + (c.custom ? "x" : c.key)
      }, c.key === "name" ? React.createElement("span", {
        className: "me-tn"
      }, l.code ? React.createElement("i", {
        className: "me-code"
      }, l.code) : React.createElement("i", {
        className: "me-nocode"
      }, "\uD488\uBAA9 \uACE0\uB974\uAE30"), React.createElement("b", null, l.name)) : c.key === "qty" ? l.qty === "" || l.qty == null ? "" : meWon(l.qty) : c.key === "price" ? l.price === "" || l.price == null ? "" : meWon(l.price) : c.key === "memo" ? l.memo || "" : c.kind === "info" ? l[c.key] || "" : calcOf(c, l));
    }));
  }), React.createElement("tr", {
    className: "is-add",
    onClick: function onClick() {
      return setStep(2);
    }
  }, React.createElement("td", {
    className: "is-no"
  }, React.createElement("span", null, lines.length + 1)), React.createElement("td", {
    colSpan: cfg.cols.length
  }, meIc(ME_I.plus, 12), " \uD488\uBAA9 \uB2F4\uAE30")))))) : null), React.createElement("footer", {
    className: "me-foot"
  }, err ? React.createElement("p", {
    className: "me-err",
    role: "alert"
  }, err) : null, step === 2 ? React.createElement("button", {
    type: "button",
    className: "me-next",
    onClick: function onClick() {
      if (!lines.length) {
        setErr("품목을 1개 이상 담아 주세요.");
        return;
      }
      setStep(3);
    }
  }, React.createElement("span", {
    className: "me-cnt num"
  }, lines.length), React.createElement("span", {
    className: "num me-next-t"
  }, meWon(supply + vat), "\uC6D0"), React.createElement("span", {
    className: "me-next-b"
  }, "\uB2E4\uC74C")) : step === 3 ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "me-total"
  }, React.createElement("span", null, "\uD569\uACC4"), React.createElement("b", {
    className: "num"
  }, meWon(supply + vat), "\uC6D0")), React.createElement("button", {
    type: "button",
    className: "me-cancel",
    onClick: close
  }, "\uCDE8\uC18C"), React.createElement("button", {
    type: "button",
    className: "me-save",
    onClick: save
  }, initial && initial.chk ? "확인 완료" : editing ? "수정저장" : "저장")) : null), newIt && NewItem ? ReactDOM.createPortal(React.createElement("div", {
    className: "me-newit"
  }, React.createElement(NewItem, {
    initialName: newIt.name,
    onSave: function onSave(it) {
      setNewIt(null);
      if (it && it.code) pickFor(it);
    },
    onClose: function onClose() {
      return setNewIt(null);
    }
  })), document.body) : null, sheet ? React.createElement("div", {
    className: "me-sheet-root"
  }, React.createElement("button", {
    type: "button",
    className: "me-scrim",
    "aria-label": "\uB2EB\uAE30",
    onClick: function onClick() {
      return setSheet(null);
    }
  }), React.createElement("section", {
    className: "me-sheet",
    role: "dialog",
    "aria-label": sheet.line.name + " 담기"
  }, React.createElement("span", {
    className: "me-grip",
    "aria-hidden": "true"
  }), React.createElement("div", {
    className: "me-sh-head"
  }, React.createElement("div", null, React.createElement("h2", null, sheet.line.name), React.createElement("span", null, [sheet.line.code || "코드 없음", sheet.line.spec, sheet.line.unit, sheet.line.tax].filter(Boolean).join(" · "), sheet.line.code && !sheet.pick ? React.createElement("button", {
    type: "button",
    className: "me-relink",
    onClick: function onClick() {
      return setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          pick: true,
          pq: ""
        });
      });
    }
  }, "\uBC14\uAFB8\uAE30") : null)), React.createElement("button", {
    type: "button",
    className: "me-ico is-soft",
    onClick: function onClick() {
      return setSheet(null);
    },
    "aria-label": "\uB2EB\uAE30"
  }, meIc(ME_I.x, 14))), initial && initial.srcText ? function () {
    var raw = String(sheet.line.raw || "").trim(),
      nm = String(sheet.line.name || "").trim();
    var rows = String(initial.srcText).replace(/[\u2066-\u2069]/g, "").split("\n").filter(function (t) {
      return t.trim();
    });
    return React.createElement("div", {
      className: "me-sh-src",
      "aria-label": "\uBC1B\uC740 \uBB38\uC790"
    }, rows.map(function (t, i) {
      return React.createElement("div", {
        key: i,
        className: raw && t.includes(raw) || !raw && nm && t.includes(nm) ? "is-hit" : ""
      }, t);
    }));
  }() : null, !sheet.line.code || sheet.pick ? React.createElement("div", {
    className: "me-pick"
  }, !sheet.pick ? React.createElement("div", {
    className: "me-pick-chips"
  }, recoFor(sheet.line).map(function (it) {
    return React.createElement("button", {
      key: it.code,
      type: "button",
      onClick: function onClick() {
        return pickFor(it);
      }
    }, React.createElement("b", null, it.name), it.spec ? React.createElement("em", null, it.spec) : null);
  }), React.createElement("button", {
    type: "button",
    className: "is-all",
    onClick: function onClick() {
      return setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          pick: true,
          pq: ""
        });
      });
    }
  }, meIc(ME_I.search, 13), " \uCC3E\uAE30"), NewItem ? React.createElement("button", {
    type: "button",
    className: "is-all",
    onClick: function onClick() {
      return setNewIt({
        name: sheet.line.name || ""
      });
    }
  }, meIc(ME_I.plus, 13), " \uC0C8 \uD488\uBAA9") : null) : React.createElement(React.Fragment, null, React.createElement("span", {
    className: "me-pick-h"
  }, sheet.line.code ? "품목 바꾸기" : "등록된 품목에서 찾기"), React.createElement("label", {
    className: "me-search is-sm"
  }, meIc(ME_I.search), React.createElement("input", {
    autoFocus: true,
    value: sheet.pq || "",
    onChange: function onChange(e) {
      var v = e.target.value;
      setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          pq: v
        });
      });
    },
    placeholder: "\uD488\uBAA9\uBA85 \xB7 \uCF54\uB4DC \xB7 \uADDC\uACA9",
    "aria-label": "\uD488\uBAA9 \uAC80\uC0C9"
  })), String(sheet.pq || "").trim() ? React.createElement("div", {
    className: "me-pick-list"
  }, items.filter(function (it) {
    var t = String(sheet.pq || "").trim().toLowerCase();
    return [it.name, it.code, it.spec].join(" ").toLowerCase().includes(t);
  }).slice(0, 40).map(function (it) {
    return React.createElement("button", {
      key: it.code,
      type: "button",
      onClick: function onClick() {
        return pickFor(it);
      }
    }, React.createElement("b", null, it.name, it.spec ? " " + it.spec : ""), React.createElement("em", null, [it.code, it.unit].filter(Boolean).join(" · ")));
  })) : null)) : null, React.createElement("div", {
    className: "me-fld"
  }, React.createElement("span", null, (cfg.cols.find(function (c) {
    return c.key === "qty";
  }) || {}).label || "수량"), React.createElement("div", {
    className: "me-stepper"
  }, React.createElement("button", {
    type: "button",
    "aria-label": "\uD558\uB098 \uBE7C\uAE30",
    onClick: function onClick() {
      return setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          line: _objectSpread(_objectSpread({}, s.line), {}, {
            qty: Math.max(0, s.line.qty - 1)
          })
        });
      });
    }
  }, meIc(ME_I.minus, 18)), React.createElement("label", null, React.createElement("input", {
    className: "num",
    inputMode: "decimal",
    value: sheet.line.qty === 0 ? "" : String(sheet.line.qty),
    onChange: function onChange(e) {
      var v = meNum(e.target.value);
      setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          line: _objectSpread(_objectSpread({}, s.line), {}, {
            qty: v
          })
        });
      });
    },
    "aria-label": "\uC218\uB7C9"
  }), React.createElement("em", null, sheet.line.unit)), React.createElement("button", {
    type: "button",
    className: "is-dark",
    "aria-label": "\uD558\uB098 \uB354\uD558\uAE30",
    onClick: function onClick() {
      return setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          line: _objectSpread(_objectSpread({}, s.line), {}, {
            qty: s.line.qty + 1
          })
        });
      });
    }
  }, meIc(ME_I.plus, 18))), React.createElement("div", {
    className: "me-quick"
  }, [1, 5, 10].map(function (n) {
    return React.createElement("button", {
      key: n,
      type: "button",
      className: "num",
      onClick: function onClick() {
        return setSheet(function (s) {
          return _objectSpread(_objectSpread({}, s), {}, {
            line: _objectSpread(_objectSpread({}, s.line), {}, {
              qty: s.line.qty + n
            })
          });
        });
      }
    }, "+", n);
  }), sheet.last && sheet.last.qty ? React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          line: _objectSpread(_objectSpread({}, s.line), {}, {
            qty: s.last.qty
          })
        });
      });
    }
  }, "\uC9C0\uB09C\uBC88 ", meWon(sheet.last.qty)) : null)), React.createElement("label", {
    className: "me-fld"
  }, React.createElement("span", null, (cfg.cols.find(function (c) {
    return c.key === "price";
  }) || {}).label || "단가", sheet.last && sheet.last.price != null ? React.createElement("em", {
    className: "num"
  }, "\uC9C0\uB09C \uAC70\uB798 ", meMD(sheet.last.date), " \xB7 ", meWon(sheet.last.price), "\uC6D0") : null), React.createElement("span", {
    className: "me-input"
  }, React.createElement("input", {
    className: "num",
    inputMode: "numeric",
    value: sheet.line.price ? meWon(sheet.line.price) : "",
    onChange: function onChange(e) {
      var v = meNum(e.target.value);
      setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          line: _objectSpread(_objectSpread({}, s.line), {}, {
            price: v
          })
        });
      });
    }
  }), React.createElement("em", null, "\uC6D0"))), showMemo ? React.createElement("label", {
    className: "me-fld"
  }, React.createElement("span", null, cfg.cols.find(function (c) {
    return c.key === "memo";
  }).label), React.createElement("span", {
    className: "me-input"
  }, React.createElement("input", {
    value: sheet.line.memo || "",
    onChange: function onChange(e) {
      var v = e.target.value;
      setSheet(function (s) {
        return _objectSpread(_objectSpread({}, s), {}, {
          line: _objectSpread(_objectSpread({}, s.line), {}, {
            memo: v
          })
        });
      });
    }
  }))) : null, lineInfo(sheet.line) ? React.createElement("p", {
    className: "me-info num"
  }, lineInfo(sheet.line)) : null, React.createElement("div", {
    className: "me-amt"
  }, React.createElement("span", null, "\uAE08\uC561", sheet.line.tax !== "과세" ? " (면세)" : " (부가세 " + meWon(lineVat(sheet.line)) + "원 별도)"), React.createElement("b", {
    className: "num"
  }, meWon(lineSupply(sheet.line)), "\uC6D0")), React.createElement("div", {
    className: "me-sh-btns"
  }, sheet.idx != null ? React.createElement("button", {
    type: "button",
    className: "me-del",
    onClick: dropLine
  }, "\uBE7C\uAE30") : null, React.createElement("button", {
    type: "button",
    className: "me-save",
    onClick: putLine
  }, sheet.idx != null ? "고치기" : "담기")))) : null), document.body);
}
(function injectMobileEntryCss() {
  if (document.getElementById("me-css")) return;
  var s = document.createElement("style");
  s.id = "me-css";
  s.textContent = "\n.me-root{ position:fixed; inset:0; z-index:90; background:#F8F8F8; color:#111; display:flex; flex-direction:column; font-family:Inter,\"Noto Sans KR\",system-ui,sans-serif; font-size:14px; letter-spacing:-.01em; }\n.me-root .num{ font-feature-settings:\"tnum\" 1; }\n.me-src{ margin:0 0 10px; padding:8px 10px; border-radius:12px; background:#FFFBF0; border:1px solid #F1E2B8; }\n.me-src-h{ display:flex; align-items:center; gap:6px; font-size:12px; color:#6B6B6B; }\n.me-src p{ margin:6px 0 0; padding:6px 10px; border-radius:8px; background:#fff; border:1px solid #F1E2B8; white-space:pre-wrap; font-size:13px; line-height:1.35; color:#111; }\n.me-src .nm-chk-tag{ display:inline-flex; align-items:center; height:20px; padding:0 7px; border-radius:6px; background:#FFF4DB; color:#8A5A00; font-size:11px; font-weight:600; }\n.me-row.is-btn{ appearance:none; width:100%; background:transparent; border-left:0; border-right:0; border-top:0; text-align:left; color:inherit; font:inherit; }\n.me-row.is-btn > b{ display:flex; align-items:center; gap:8px; font-weight:600; color:#111; min-width:0; }\n.me-code{ font-style:normal; font-size:11px; font-weight:600; color:#444; background:#F1F1F1; border-radius:6px; padding:2px 6px; flex:none; }\n.me-grid{ margin-top:10px; background:#fff; border:1px solid #ECECEC; border-radius:14px; overflow:hidden; display:flex; flex-direction:column; }\n.me-gr{ appearance:none; border:0; border-bottom:1px solid #F1F1F1; background:#fff; width:100%; display:grid; grid-template-columns:minmax(0,1fr) 52px 64px 72px; gap:6px; align-items:center; padding:10px 12px; text-align:right; font-size:14px; color:#111; }\n.me-gr > :first-child{ text-align:left; }\n.me-gr.is-head{ background:#FAFAFA; padding:8px 12px; font-size:12px; color:#6B6B6B; }\n.me-gr em{ font-style:normal; font-size:11px; color:#999; margin-left:1px; }\n.me-gr-n{ display:flex; flex-direction:column; align-items:flex-start; gap:3px; min-width:0; }\n.me-gr-n b{ font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:100%; }\n.me-src p.me-hint{ margin-top:10px; padding:8px 10px; border-radius:10px; background:#FFF4E5; color:#8A4B00; font-size:13px; font-weight:600; }\n.me-nocode{ font-style:normal; font-size:11px; font-weight:700; color:#fff; background:#E5484D; border-radius:6px; padding:2px 6px; margin-right:6px; vertical-align:2px; }\n.me-pick{ margin:4px 0 14px; padding:8px; border-radius:12px; background:#F4F4F4; display:flex; flex-direction:column; gap:8px; }\n.me-newit{ position:relative; z-index:3000; }\n.me-sh-src{ margin:0 0 10px; padding:6px 10px; border-radius:10px; background:#FFFBF0; border:1px solid #F1E2B8; max-height:92px; overflow:auto; font-size:13px; line-height:1.45; color:#6B6B6B; white-space:pre-wrap; }\n.me-sh-src .is-hit{ color:#111; font-weight:700; background:#FFEFC2; border-radius:4px; margin:0 -4px; padding:0 4px; }\n.me-pick-h{ font-size:13px; font-weight:700; }\n.me-pick-chips{ display:flex; flex-wrap:nowrap; gap:6px; overflow-x:auto; -webkit-overflow-scrolling:touch; scrollbar-width:none; }\n.me-pick-chips::-webkit-scrollbar{ display:none; }\n.me-pick-chips button{ flex:none; white-space:nowrap; height:34px; padding:0 11px; border-radius:10px; border:1px solid #DADADA; background:#fff; font:inherit; font-size:14px; color:#111; display:inline-flex; align-items:center; gap:6px; }\n.me-pick-chips button em{ font-style:normal; font-size:12px; color:#6B6B6B; }\n.me-pick-chips button.is-all{ border-style:dashed; color:#444; }\n.me-pick-list{ max-height:220px; overflow:auto; display:flex; flex-direction:column; gap:4px; }\n.me-pick-list button{ text-align:left; padding:9px 12px; border-radius:10px; border:0; background:#fff; font:inherit; display:flex; flex-direction:column; gap:2px; color:#111; }\n.me-pick-list button em{ font-style:normal; font-size:12px; color:#6B6B6B; }\n.me-search.is-sm{ height:42px; }\n.me-relink{ margin-left:8px; border:0; background:none; padding:0; font:inherit; font-size:12px; color:#111; text-decoration:underline; }\n.me-root button{ font-family:inherit; color:#111; cursor:pointer; }\n.me-root input,.me-root select{ font-family:inherit; color:#111; }\n.me-root :focus-visible{ outline:2px solid #111; outline-offset:2px; }\n.me-top{ display:flex; align-items:center; gap:4px; padding:calc(env(safe-area-inset-top,0px) + 8px) 8px 6px; }\n.me-title{ flex:1; font-size:16px; font-weight:600; padding-left:4px; }\n.me-ico{ width:44px; height:44px; flex:none; border:0; border-radius:10px; background:transparent; display:grid; place-items:center; }\n.me-ico.is-soft{ width:40px; height:40px; background:#F3F3F3; }\n.me-body{ flex:1; overflow-y:auto; -webkit-overflow-scrolling:touch; padding:18px 16px 20px; display:flex; flex-direction:column; gap:12px; }\n.me-body > *{ flex-shrink:0; }\n.me-h{ margin:4px 0 0; font-size:24px; font-weight:700; letter-spacing:-.03em; }\n.me-search{ display:flex; align-items:center; gap:10px; background:#EEEEEE; border-radius:12px; padding:0 16px; height:52px; color:#555; }\n.me-search input{ flex:1; min-width:0; border:0; background:transparent; font-size:16px; outline:none; }\n.me-sub{ display:flex; justify-content:space-between; font-size:13px; color:#444; padding-top:4px; }\n.me-tray{ background:#EEEEEE; border-radius:14px; padding:6px; display:flex; flex-direction:column; gap:6px; }\n.me-card{ appearance:none; border:0; background:#fff; border-radius:10px; min-height:64px; padding:10px 14px; display:flex; align-items:center; gap:12px; text-align:left; color:#999; width:100%; }\n.me-card.is-sel{ box-shadow:inset 0 0 0 1.5px #111; }\n.me-card.is-line{ align-items:flex-start; }\n.me-card > b{ color:#111; font-size:15px; white-space:nowrap; }\n.me-c-main{ flex:1; min-width:0; display:flex; flex-direction:column; gap:3px; }\n.me-c-main b{ font-size:15px; font-weight:600; color:#111; }\n.me-c-main em{ font-style:normal; font-size:12px; color:#6B6B6B; }\n.me-link{ font-style:normal; font-size:13px; color:#6B6B6B; }\n.me-av{ width:40px; height:40px; flex:none; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; font-size:14px; font-weight:600; }\n.me-av.is-sm{ width:26px; height:26px; font-size:12px; }\n.me-qty{ height:32px; min-width:32px; padding:0 10px; border-radius:16px; background:#111; color:#fff; font-size:13px; font-weight:600; display:grid; place-items:center; box-sizing:border-box; }\n.me-add{ width:36px; height:36px; flex:none; border-radius:50%; border:1px solid #D6D6D6; display:grid; place-items:center; color:#111; }\n.me-empty{ background:#fff; border-radius:10px; padding:18px 14px; font-size:13px; color:#6B6B6B; text-align:center; }\n.me-chip{ align-self:flex-start; display:flex; align-items:center; gap:8px; height:36px; padding:0 12px 0 5px; border-radius:999px; background:#fff; border:1px solid #E2E2E2; font-size:14px; font-weight:600; }\n.me-chip em{ font-style:normal; font-weight:400; font-size:12px; color:#6B6B6B; }\n.me-seg{ display:flex; background:#EEEEEE; border-radius:10px; padding:4px; gap:4px; }\n.me-seg button{ flex:1; height:36px; border:0; border-radius:7px; background:transparent; font-size:13px; }\n.me-seg button.is-on{ background:#fff; font-weight:600; }\n.me-seg.is-sm button{ flex:none; padding:0 18px; font-size:14px; }\n.me-more{ height:44px; border:0; border-radius:10px; background:transparent; display:flex; align-items:center; justify-content:center; gap:6px; font-size:14px; color:#444; }\n.me-form{ background:#fff; border-radius:14px; border:1px solid #ECECEC; display:flex; flex-direction:column; }\n.me-row{ min-height:54px; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:6px 10px 6px 16px; font-size:15px; border-bottom:1px solid #F1F1F1; }\n.me-row:last-child{ border-bottom:0; }\n.me-row > span{ color:#6B6B6B; flex:none; }\n.me-row input,.me-row select{ min-width:0; flex:1; text-align:right; border:0; background:transparent; font-size:15px; font-weight:600; outline:none; padding:8px 6px; }\n.me-row select{ appearance:none; -webkit-appearance:none; direction:rtl; }\n.me-row.is-col input{ text-align:right; }\n.me-sum{ display:flex; justify-content:space-between; font-size:14px; color:#555; padding:0 4px; }\n.me-foot{ padding:10px 16px calc(env(safe-area-inset-bottom,0px) + 16px); border-top:1px solid #ECECEC; background:#F8F8F8; display:flex; flex-direction:column; gap:8px; }\n.me-foot:empty{ display:none; }\n.me-err{ margin:0; font-size:13px; color:#C2410C; font-weight:500; }\n.me-total{ display:flex; justify-content:space-between; align-items:baseline; }\n.me-total span{ font-size:14px; font-weight:600; }.me-total b{ font-size:24px; font-weight:700; letter-spacing:-.02em; }\n.me-root.is-pick{ background:#fff; }\n.me-root.is-pick .me-top{ border-bottom:1px solid #EDEDED; padding-bottom:8px; }\n.me-root.is-pick .me-body{ padding-top:10px; gap:6px; }\n.me-root.is-pick .me-search{ background:#F3F3F3; height:34px; border-radius:9px; padding:0 10px; gap:8px; }\n.me-root.is-pick .me-search input{ font-size:14px; }\n.me-root.is-pick .me-search svg{ width:14px; height:14px; }\n.me-root.is-pick .me-body > .me-seg{ padding:2px; border-radius:8px; gap:2px; }\n.me-root.is-pick .me-body > .me-seg button{ height:24px; font-size:12.5px; border-radius:6px; }\n.me-root.is-pick .me-chip{ height:28px; font-size:13px; padding:0 10px 0 4px; gap:6px; }\n.me-root.is-pick .me-av.is-sm{ width:20px; height:20px; font-size:10px; }\n.me-root.is-pick .me-tray{ background:transparent; padding:0; gap:0; border-radius:0; margin:0 -16px; }\n.me-root.is-pick .me-card{ border-radius:0; min-height:54px; padding:8px 20px; border-bottom:1px solid #F1F1F1; }\n.me-root.is-pick .me-c-main{ gap:1px; }\n.me-root.is-pick .me-card.is-sel{ box-shadow:none; }\n.me-root.is-pick .me-c-main b{ font-size:16px; font-weight:500; }\n.me-root.is-pick .me-c-main em{ font-size:13px; color:#8A8A8A; }\n.me-root.is-pick .me-card > svg{ color:#BDBDBD; }\n.me-root.is-pick .me-av{ width:36px; height:36px; background:#F1F1F1; color:#444; }\n.me-root.is-pick .me-qty{ background:transparent; color:#111; font-size:17px; font-weight:700; padding:0; }\n.me-root.is-pick .me-add{ border:0; background:#F3F3F3; width:34px; height:34px; }\n.me-root.is-pick .me-sub{ padding:6px 4px 0; color:#6B6B6B; }\n.me-root.is-pick .me-sub b{ font-weight:500; }\n.me-root.is-pick .me-chip{ border:0; background:#F3F3F3; }\n.me-root.is-pc{ background:#fff; }\n.me-root.is-pc .me-foot{ flex-direction:row; align-items:center; gap:8px; background:#fff; }\n.me-root.is-pc .me-total{ flex:1; justify-content:flex-start; gap:8px; }\n.me-root.is-pc .me-total span{ font-size:13px; font-weight:400; color:#6B6B6B; }\n.me-root.is-pc .me-total b{ font-size:20px; }\n.me-root.is-pc .me-save{ height:44px; padding:0 18px; border-radius:10px; font-size:14px; }\n.me-cancel{ height:44px; padding:0 16px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:14px; font-weight:600; flex:none; }\n.me-pf{ display:grid; grid-template-columns:1fr 1fr; gap:12px 10px; }\n.me-f{ display:flex; flex-direction:column; gap:6px; min-width:0; }\n.me-f.is-wide{ grid-column:1 / -1; }\n.me-f > span{ font-size:13px; color:#444; }\n.me-req{ font-style:normal; color:#111; font-weight:700; }\n.me-box{ appearance:none; -webkit-appearance:none; box-sizing:border-box; width:100%; height:42px; border:0; border-radius:10px; background:#F1F1F1; padding:0 12px; display:flex; align-items:center; gap:10px; font-size:14px; color:#111; outline:none; text-align:left; }\n.me-box:focus,.me-box:focus-within{ box-shadow:inset 0 0 0 1.5px #111; }\n.me-box > b{ flex:1; min-width:0; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.me-box > svg{ color:#888; flex:none; }\n.me-box .nmd{ flex:1; }\n.me-f .me-seg{ height:42px; box-sizing:border-box; padding:3px; }\n.me-f .me-seg button{ flex:1; height:36px; padding:0; }\n.me-tbl{ margin-top:6px; border:1px solid #E6E6E6; border-radius:12px; overflow-x:auto; -webkit-overflow-scrolling:touch; }\n.me-tbl table{ border-collapse:collapse; min-width:100%; font-size:13px; }\n.me-tbl th{ height:34px; background:#FAFAFA; color:#6B6B6B; font-weight:500; font-size:12px; text-align:center; white-space:nowrap; padding:0 8px; border-bottom:1px solid #E6E6E6; border-right:1px solid #EFEFEF; }\n.me-tbl td{ height:44px; padding:0 8px; text-align:right; white-space:nowrap; border-bottom:1px solid #EFEFEF; border-right:1px solid #EFEFEF; font-feature-settings:\"tnum\" 1; }\n.me-tbl th:last-child,.me-tbl td:last-child{ border-right:0; }\n.me-tbl tr:last-child td{ border-bottom:0; }\n.me-tbl tbody tr{ cursor:pointer; }\n.me-tbl tbody tr:active td{ background:#F6F6F6; }\n.me-tbl .is-no{ width:30px; min-width:30px; padding:0 4px; text-align:center; }\n.me-tbl td.is-no span{ display:inline-grid; place-items:center; min-width:20px; height:20px; border:1px solid #DDD; border-radius:5px; font-size:11px; color:#555; }\n.me-tbl .c-name{ text-align:left; min-width:120px; }\n.me-tbl .c-spec,.me-tbl .c-unit,.me-tbl .c-memo{ text-align:left; }\n.me-tbl .c-memo{ min-width:80px; }\n.me-tn{ display:flex; align-items:center; gap:6px; }\n.me-tn b{ font-weight:500; }\n.me-tbl tr.is-add td{ color:#888; text-align:left; }\n.me-tbl tr.is-add td:last-child{ font-size:13px; }\n.me-save{ height:56px; border:0; border-radius:14px; background:#111; color:#fff !important; font-size:16px; font-weight:600; flex:none; }\n.me-sh-btns .me-save{ flex:1; }\n.me-next{ height:56px; border:0; border-radius:14px; background:#111; color:#fff !important; display:flex; align-items:center; padding:0 8px 0 18px; gap:10px; }\n.me-cnt{ background:#F4A27A; color:#111; font-size:13px; font-weight:700; border-radius:6px; padding:2px 8px; }\n.me-next-t{ flex:1; text-align:left; font-size:15px; font-weight:600; color:#fff; }\n.me-next-b{ height:40px; padding:0 16px; border-radius:10px; background:#fff; color:#111; font-size:15px; font-weight:600; display:grid; place-items:center; }\n.me-sheet-root{ position:absolute; inset:0; z-index:2; }\n.me-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); width:100%; }\n.me-sheet{ position:absolute; left:0; right:0; bottom:0; max-height:calc(100% - 40px); overflow-y:auto; background:#fff; border-radius:22px 22px 0 0; padding:10px 20px calc(env(safe-area-inset-bottom,0px) + 20px); display:flex; flex-direction:column; gap:16px; box-shadow:0 -12px 40px rgba(0,0,0,.18); animation:meUp .2s cubic-bezier(.2,.8,.3,1); }\n@keyframes meUp{ from{ transform:translateY(60px); } }\n.me-grip{ align-self:center; width:40px; height:5px; border-radius:3px; background:#D6D6D6; }\n.me-sh-head{ display:flex; justify-content:space-between; align-items:flex-start; gap:12px; }\n.me-sh-head h2{ margin:0 0 4px; font-size:20px; font-weight:700; letter-spacing:-.02em; }\n.me-sh-head span{ font-size:13px; color:#6B6B6B; }\n.me-fld{ display:flex; flex-direction:column; gap:8px; }\n.me-fld > span{ display:flex; justify-content:space-between; align-items:baseline; font-size:13px; font-weight:600; color:#444; }\n.me-fld > span em{ font-style:normal; font-weight:400; font-size:12px; color:#6B6B6B; }\n.me-stepper{ display:flex; align-items:center; gap:10px; }\n.me-stepper > button{ width:60px; height:60px; flex:none; border:0; border-radius:14px; background:#EEEEEE; display:grid; place-items:center; }\n.me-stepper > button.is-dark{ background:#111; color:#fff !important; }\n.me-stepper label{ flex:1; height:60px; border-radius:14px; border:2px solid #111; display:flex; align-items:center; justify-content:center; gap:6px; box-sizing:border-box; }\n.me-stepper input{ width:96px; border:0; outline:none; text-align:right; font-size:28px; font-weight:700; background:transparent; }\n.me-stepper em{ font-style:normal; font-size:16px; color:#6B6B6B; }\n.me-quick{ display:flex; gap:6px; }\n.me-quick button{ flex:1; height:40px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:14px; }\n.me-input{ height:52px; border-radius:12px; background:#EEEEEE; display:flex; align-items:center; padding:0 16px; gap:6px; }\n.me-input input{ flex:1; min-width:0; border:0; outline:none; background:transparent; font-size:18px; font-weight:600; }\n.me-input em{ font-style:normal; color:#6B6B6B; }\n.me-info{ margin:0; font-size:12px; color:#6B6B6B; }\n.me-amt{ display:flex; justify-content:space-between; align-items:center; padding:14px 16px; border-radius:12px; background:#F8F8F8; }\n.me-amt span{ font-size:13px; color:#6B6B6B; }.me-amt b{ font-size:20px; font-weight:700; }\n.me-sh-btns{ display:flex; gap:8px; }\n.me-del{ height:56px; padding:0 22px; border:1px solid #E2E2E2; border-radius:14px; background:#fff; font-size:15px; }\n";
  document.head.appendChild(s);
})();
Object.assign(window, {
  MobileEntry: MobileEntry,
  useNarrowScreen: useNarrowScreen
});
var NmDate = React.forwardRef(function NmDate(props, ref) {
  var value = props.value,
    onChange = props.onChange,
    onKeyDown = props.onKeyDown,
    className = props.className,
    style = props.style,
    min = props.min,
    max = props.max,
    disabled = props.disabled;
  var rest = {};
  Object.keys(props).forEach(function (k) {
    if (/^(data-|aria-)/.test(k) || k === "id" || k === "name" || k === "onFocus" || k === "autoFocus") rest[k] = props[k];
  });
  var split = function split(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    return m ? [m[1], m[2], m[3]] : ["", "", ""];
  };
  var _useState163 = useState(function () {
      return split(value);
    }),
    _useState164 = _slicedToArray(_useState163, 2),
    p = _useState164[0],
    setP = _useState164[1];
  var yR = useRef(null),
    mR = useRef(null),
    dR = useRef(null),
    nR = useRef(null);
  React.useImperativeHandle(ref, function () {
    return {
      focus: function focus() {
        var _yR$current;
        return (_yR$current = yR.current) === null || _yR$current === void 0 ? void 0 : _yR$current.focus();
      },
      get value() {
        return value;
      }
    };
  }, [value]);
  useEffect(function () {
    var s = split(value);
    if (s.join("-") !== p.join("-")) setP(s);
  }, [value]);
  var emit = function emit(v) {
    return onChange && onChange({
      target: {
        value: v
      },
      currentTarget: {
        value: v
      }
    });
  };
  var valid = function valid(y, m, d) {
    if (y.length !== 4 || !m || !d) return "";
    var mm = Math.min(12, Math.max(1, +m)),
      last = new Date(+y, mm, 0).getDate(),
      dd = Math.min(last, Math.max(1, +d));
    return "".concat(y, "-").concat(String(mm).padStart(2, "0"), "-").concat(String(dd).padStart(2, "0"));
  };
  var put = function put(i, raw, len, next) {
    var _next$current;
    var v = raw.replace(/\D/g, "").slice(0, len);
    var np = p.slice();
    np[i] = v;
    setP(np);
    if (np.every(function (x) {
      return !x;
    })) emit("");else if (np[0].length === 4 && np[1].length === 2 && np[2].length === 2) {
      var ok = valid.apply(void 0, _toConsumableArray(np));
      if (ok) emit(ok);
    }
    if (v.length === len && next) (_next$current = next.current) === null || _next$current === void 0 || _next$current.focus();
  };
  var fix = function fix() {
    if (p.every(function (x) {
      return !x;
    })) return;
    var y = p[0] ? p[0].padStart(4, "20").slice(-4) : String(new Date().getFullYear());
    var ok = valid(y, p[1] || "1", p[2] || "1");
    if (!ok) return;
    setP(split(ok));
    if (ok !== value) emit(ok);
  };
  var onBlurAll = function onBlurAll(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) fix();
  };
  var key = function key(prev, next, last) {
    return function (e) {
      if (e.key === "Backspace" && !e.currentTarget.value && prev) {
        var _prev$current;
        e.preventDefault();
        (_prev$current = prev.current) === null || _prev$current === void 0 || _prev$current.focus();
        return;
      }
      if (e.key === "Enter" && !last) {
        var _next$current2;
        e.preventDefault();
        (_next$current2 = next.current) === null || _next$current2 === void 0 || _next$current2.focus();
        return;
      }
      if (e.key === "Enter" && last) fix();
      if (last && onKeyDown) onKeyDown(e);
    };
  };
  return React.createElement("span", {
    className: "nmd " + (className || ""),
    style: style,
    onBlur: onBlurAll,
    "data-disabled": disabled ? "1" : undefined
  }, React.createElement("input", _objectSpread(_objectSpread({
    ref: yR,
    className: "nmd-y",
    value: p[0],
    inputMode: "numeric",
    maxLength: 4,
    disabled: disabled
  }, rest), {}, {
    onChange: function onChange(e) {
      return put(0, e.target.value, 4, mR);
    },
    onKeyDown: key(null, mR, false),
    "aria-label": "\uC5F0"
  })), React.createElement("i", null, "/"), React.createElement("input", {
    ref: mR,
    className: "nmd-m",
    value: p[1],
    inputMode: "numeric",
    maxLength: 2,
    disabled: disabled,
    onChange: function onChange(e) {
      return put(1, e.target.value, 2, dR);
    },
    onKeyDown: key(yR, dR, false),
    "aria-label": "\uC6D4"
  }), React.createElement("i", null, "/"), React.createElement("input", {
    ref: dR,
    className: "nmd-d",
    value: p[2],
    inputMode: "numeric",
    maxLength: 2,
    disabled: disabled,
    onChange: function onChange(e) {
      return put(2, e.target.value, 2, null);
    },
    onKeyDown: key(mR, null, true),
    "aria-label": "\uC77C"
  }), React.createElement("button", {
    type: "button",
    className: "nmd-cal",
    tabIndex: -1,
    title: "\uB2EC\uB825",
    disabled: disabled,
    onClick: function onClick() {
      var n = nR.current;
      if (!n) return;
      try {
        n.showPicker ? n.showPicker() : n.focus();
      } catch (e) {
        n.focus();
      }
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
    ref: nR,
    type: "date",
    className: "nmd-native",
    tabIndex: -1,
    "aria-hidden": "true",
    value: /^\d{4}-\d{2}-\d{2}$/.test(value || "") ? value : "",
    min: min,
    max: max || "9999-12-31",
    onChange: function onChange(e) {
      if (e.target.value) {
        setP(split(e.target.value));
        emit(e.target.value);
      }
    }
  }));
});
window.NmDate = NmDate;
(function injectNmDateCss() {
  if (document.getElementById("nmd-css")) return;
  var s = document.createElement("style");
  s.id = "nmd-css";
  s.textContent = "\n.nmd{ display:inline-flex !important; align-items:center; gap:1px; position:relative; box-sizing:border-box; white-space:nowrap; cursor:text; }\n.nmd > input:not(.nmd-native){ appearance:none; border:0 !important; outline:0; background:transparent !important; box-shadow:none !important; padding:0 !important; margin:0; height:auto !important; min-width:0;\n  font:inherit; font-family:Inter,\"Noto Sans KR\",sans-serif; font-variant-numeric:tabular-nums; color:inherit; text-align:center; }\n.nmd > input.nmd-y{ flex:none !important; width:4.4ch !important; } .nmd > input.nmd-m, .nmd > input.nmd-d{ flex:none !important; width:2.4ch !important; }\n.nmd > i{ font-style:normal; color:var(--ink-3, #999); padding:0 1px; }\n.nmd-cal{ appearance:none; border:0; background:transparent; padding:0 0 0 6px; margin-left:auto; color:var(--ink-3, #888); cursor:pointer; display:inline-grid; place-items:center; flex:none; }\n.nmd-cal:hover{ color:var(--ink, #111); }\n.nmd-cal svg{ width:16px; height:16px; }\n.nmd-native{ position:absolute; left:0; bottom:0; width:100%; height:0; padding:0; border:0; opacity:0; pointer-events:none; }\n.nmd:focus-within{ border-color: var(--ink, #111); }\n.nmd[data-disabled]{ opacity:.6; }\n";
  document.head.appendChild(s);
})();
function NmTime(props) {
  var value = props.value,
    onChange = props.onChange,
    className = props.className,
    style = props.style,
    disabled = props.disabled;
  var _useState165 = useState(value || ""),
    _useState166 = _slicedToArray(_useState165, 2),
    t = _useState166[0],
    setT = _useState166[1];
  useEffect(function () {
    setT(value || "");
  }, [value]);
  var emit = function emit(v) {
    return onChange && onChange({
      target: {
        value: v
      },
      currentTarget: {
        value: v
      }
    });
  };
  var norm = function norm(raw) {
    var d = String(raw || "").replace(/\D/g, "").slice(0, 4);
    if (!d) return "";
    var h = Math.min(23, +(d.length <= 2 ? d : d.slice(0, d.length - 2))),
      m = d.length <= 2 ? 0 : Math.min(59, +d.slice(-2));
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
  };
  var onCh = function onCh(e) {
    var d = e.target.value.replace(/\D/g, "").slice(0, 4);
    var v = d.length > 2 ? d.slice(0, 2) + ":" + d.slice(2) : d;
    setT(v);
    if (d.length === 4) emit(norm(d));else if (!d) emit("");
  };
  var fix = function fix() {
    var v = norm(t);
    setT(v);
    if (v !== (value || "")) emit(v);
  };
  return React.createElement("input", {
    className: className,
    style: style,
    disabled: disabled,
    value: t,
    inputMode: "numeric",
    maxLength: 5,
    onChange: onCh,
    onBlur: fix,
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") fix();
    }
  });
}
window.NmTime = NmTime;
function nmItemFind(items, q) {
  var t = String(q || "").trim().toLowerCase();
  if (!t) return items;
  var cd = function cd(x) {
    return String(x.code || x.id || "").toLowerCase();
  };
  var ex = items.filter(function (x) {
      return cd(x) === t;
    }),
    st = items.filter(function (x) {
      return cd(x) !== t && cd(x).startsWith(t);
    });
  var rest = items.filter(function (x) {
    return !ex.includes(x) && !st.includes(x) && [x.code, x.name, x.spec, x.unit, x.barcode].join(" ").toLowerCase().includes(t);
  });
  return [].concat(_toConsumableArray(ex), _toConsumableArray(st), _toConsumableArray(rest));
}
function NmItemCell(props) {
  var items = props.items || [],
    ex = (props.exclude || []).map(String);
  var _React$useState21 = React.useState(null),
    _React$useState22 = _slicedToArray(_React$useState21, 2),
    q = _React$useState22[0],
    setQ = _React$useState22[1];
  var _React$useState23 = React.useState(null),
    _React$useState24 = _slicedToArray(_React$useState23, 2),
    pop = _React$useState24[0],
    setPop = _React$useState24[1];
  var cur = items.find(function (x) {
    return String(x.code || x.id) === String(props.value || "");
  });
  var shown = cur ? String(cur.code || cur.id) : String(props.value || "");
  var pool = items.filter(function (x) {
    return !(typeof nmItemStopped === "function" && nmItemStopped(x)) && !ex.includes(String(x.code || x.id));
  });
  var exact = function exact(t) {
    var k = String(t || "").trim().toLowerCase();
    return k ? pool.find(function (x) {
      return String(x.code || x.id).toLowerCase() === k;
    }) : null;
  };
  var pick = function pick(x) {
    props.onChange(String(x.code || x.id));
    setQ(null);
  };
  return React.createElement("span", {
    className: "nm-lt-pick"
  }, React.createElement("input", {
    className: "nm-lt-in is-mono",
    autoFocus: props.autoFocus,
    value: q != null ? q : shown,
    autoComplete: "off",
    enterKeyHint: "next",
    onDoubleClick: function onDoubleClick() {
      if (!String(q != null ? q : shown).trim()) setPop({
        q: ""
      });
    },
    onFocus: function onFocus() {
      return setQ(shown);
    },
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    onBlur: function onBlur() {
      if (q == null) return;
      var t = q.trim();
      var hit = exact(t);
      if (hit) pick(hit);else {
        if (!t && props.value) props.onChange("");
        setQ(null);
      }
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key !== "Enter") return;
      e.preventDefault();
      var t = String(q != null ? q : shown).trim();
      var hit = exact(t);
      if (hit) {
        pick(hit);
        setQ(String(hit.code || hit.id));
      } else setPop({
        q: t
      });
    }
  }), pop ? React.createElement(NmItemSearchPop, {
    items: pool,
    q0: pop.q,
    onPick: function onPick(x) {
      setPop(null);
      pick(x);
    },
    onClose: function onClose() {
      return setPop(null);
    }
  }) : null);
}
function nmReadItemsForPick() {
  try {
    var v = JSON.parse(localStorage.getItem(NM_LIST_KEY.품목));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
function NmItemSearchPop(props) {
  var _React$useState25 = React.useState(props.q0 || ""),
    _React$useState26 = _slicedToArray(_React$useState25, 2),
    q = _React$useState26[0],
    setQ = _React$useState26[1];
  var _React$useState27 = React.useState(props.q0 || ""),
    _React$useState28 = _slicedToArray(_React$useState27, 2),
    aq = _React$useState28[0],
    setAq = _React$useState28[1];
  var _React$useState29 = React.useState(0),
    _React$useState30 = _slicedToArray(_React$useState29, 2),
    act = _React$useState30[0],
    setAct = _React$useState30[1];
  var _React$useState31 = React.useState(false),
    _React$useState32 = _slicedToArray(_React$useState31, 2),
    newOpen = _React$useState32[0],
    setNewOpen = _React$useState32[1];
  var src = (props.items || nmReadItemsForPick()).filter(function (x) {
    return !nmItemStopped(x);
  });
  var rowsAll = nmItemFind(src, aq);
  var pg = useNmPage(rowsAll, aq);
  var rows = pg.paged;
  React.useEffect(function () {
    setAct(0);
  }, [pg.page]);
  React.useEffect(function () {
    setAct(0);
  }, [aq]);
  var inRef = React.useRef(null),
    listRef = React.useRef(null);
  React.useEffect(function () {
    var t = setTimeout(function () {
      return inRef.current && inRef.current.focus();
    }, 30);
    return function () {
      return clearTimeout(t);
    };
  }, []);
  React.useEffect(function () {
    var el = listRef.current && listRef.current.children[act];
    el && el.scrollIntoView && el.scrollIntoView({
      block: "nearest"
    });
  }, [act]);
  var canNew = !!window.ItemEntryModal;
  React.useEffect(function () {
    var fn = function fn(e) {
      if (newOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        props.onClose();
      } else if (e.key === "F2") {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (canNew) setNewOpen(true);
      } else if (e.key === "F8") {
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener("keydown", fn, true);
    return function () {
      return window.removeEventListener("keydown", fn, true);
    };
  });
  var key = function key(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAct(function (a) {
        return Math.min(rows.length - 1, a + 1);
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setAct(function (a) {
        return Math.max(0, a - 1);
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
      if (rows[act]) props.onPick(rows[act]);
    }
  };
  return ReactDOM.createPortal(React.createElement("div", {
    className: "nmsp-root",
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) props.onClose();
    }
  }, React.createElement("div", {
    className: "nmsp",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "\uD488\uBAA9 \uAC80\uC0C9"
  }, React.createElement("header", {
    className: "nmsp-head"
  }, React.createElement("h3", null, "\uD488\uBAA9 \uAC80\uC0C9", React.createElement("em", null, rowsAll.length)), React.createElement("button", {
    type: "button",
    className: "nmsp-x",
    "aria-label": "\uB2EB\uAE30",
    onClick: props.onClose
  }, "\u2715")), React.createElement("label", {
    className: "nmsp-q"
  }, React.createElement("input", {
    ref: inRef,
    value: q,
    onChange: function onChange(e) {
      setQ(e.target.value);
      if (!e.target.value) setAq("");
    },
    onKeyDown: key,
    enterKeyHint: "search",
    autoComplete: "off",
    spellCheck: false
  })), React.createElement("div", {
    className: "nmsp-row nmsp-hd"
  }, React.createElement("span", null, "\uD488\uBAA9\uCF54\uB4DC"), React.createElement("span", null, "\uD488\uBAA9\uBA85"), React.createElement("span", {
    className: "nmsp-spec"
  }, "\uADDC\uACA9"), React.createElement("span", null, "\uB2E8\uC704")), React.createElement("div", {
    className: "nmsp-list",
    ref: listRef
  }, rows.length ? rows.map(function (x, i) {
    return React.createElement("button", {
      key: (x.id || x.code) + "-" + i,
      type: "button",
      className: "nmsp-row" + (i === act ? " is-act" : ""),
      onMouseEnter: function onMouseEnter() {
        return setAct(i);
      },
      onClick: function onClick() {
        return props.onPick(x);
      }
    }, React.createElement("span", {
      className: "is-mono"
    }, x.code || x.id), React.createElement("span", {
      className: "is-name"
    }, x.name), React.createElement("span", {
      className: "nmsp-spec"
    }, x.spec || ""), React.createElement("span", null, x.unit || ""));
  }) : React.createElement("div", {
    className: "nmsp-empty"
  }, "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4")), React.createElement("footer", {
    className: "nmsp-foot"
  }, React.createElement(NmPager, {
    page: pg.page,
    count: pg.count,
    onPage: function onPage(n) {
      pg.setPage(n);
      setTimeout(function () {
        var el = document.querySelector(".nmsp-list");
        if (el) el.scrollTop = 0;
      }, 0);
    },
    pos: "is-pick"
  }), React.createElement("span", null, rowsAll.length, "\uAC74 \xB7 \u2191\u2193 \uC774\uB3D9 \xB7 Enter \uC120\uD0DD", canNew ? " · F2 신규" : ""), canNew ? React.createElement("button", {
    type: "button",
    className: "nmsp-new",
    onClick: function onClick() {
      return setNewOpen(true);
    }
  }, "+ \uC2E0\uADDC ", React.createElement("kbd", null, "F2")) : null)), newOpen && canNew ? React.createElement(window.ItemEntryModal, {
    initialName: q.trim(),
    onSaved: function onSaved(it) {
      setNewOpen(false);
      props.onPick(it);
    },
    onClose: function onClose() {
      return setNewOpen(false);
    }
  }) : null), document.body);
}
window.NmItemSearchPop = NmItemSearchPop;
window.NmItemCell = NmItemCell;
window.nmItemFind = nmItemFind;
(function injectNmLtCss() {
  if (document.getElementById("nm-lt-css")) return;
  var s = document.createElement("style");
  s.id = "nm-lt-css";
  s.textContent = "\n.nm-lt{ border:1px solid #EAEAEA; border-radius:10px; overflow:visible; background:#fff; }\n.nm-lt-row{ display:grid; grid-template-columns:var(--lt-cols); align-items:center; border-top:1px solid #F0F0F0; min-height:40px; }\n.nm-lt-row:first-child{ border-top:0; }\n.nm-lt-hd{ background:#FAFAFA; font-size:12.5px; color:#6B6B6B; min-height:36px; border-radius:10px 10px 0 0; }\n.nm-lt-hd > span, .nm-lt-ft > span{ padding:0 10px; } .nm-lt-row .r{ text-align:right; }\n.nm-lt-ft{ background:#FAFAFA; font-weight:600; border-radius:0 0 10px 10px; }\n.nm-lt-no{ text-align:center; color:#9A9A9A; font-size:12.5px; }\n.nm-lt-c{ padding:0 4px; min-width:0; }\n.nm-lt-ro{ padding:0 10px; font-size:13.5px; color:#333; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.nm-lt-in{ width:100%; height:32px; border:1px solid transparent; border-radius:6px; background:transparent; padding:0 6px; font:13.5px Inter,\"Noto Sans KR\",sans-serif; color:#111; box-sizing:border-box; box-shadow:none; }\n.nm-lt-in:hover{ border-color:#E6E6E6; }\n.nm-lt-in:focus{ outline:0 !important; border-color:#111 !important; background:#fff; box-shadow:none !important; } .nm-lt-in.r{ text-align:right; }\n.nm-lt-pick{ position:relative; display:block; }\n.nm-lt-x{ appearance:none; border:0; background:none; color:#C4C4C4; width:28px; height:28px; display:grid; place-items:center; cursor:pointer; } .nm-lt-x svg{ width:13px; height:13px; } .nm-lt-x:hover{ color:#111; }\n.nmsp-root{ position:fixed; inset:0; z-index:300; background:rgba(17,17,17,.32); display:grid; place-items:start center; padding:10vh 16px 16px; }\n.nmsp{ width:720px; max-width:100%; max-height:76vh; background:#fff; border-radius:16px; box-shadow:0 24px 60px rgba(0,0,0,.22); display:flex; flex-direction:column; overflow:hidden; }\n.nmsp-head{ display:flex; align-items:center; justify-content:space-between; padding:14px 18px 12px 24px; border-bottom:1px solid #EEE; }\n.nmsp-head h3{ margin:0; font:700 19px \"Noto Sans KR\",Inter,sans-serif; color:#111; display:flex; align-items:center; gap:8px; }\n.nmsp-head em{ font:600 12px Inter,sans-serif; font-style:normal; color:#8A8A8A; background:#F2F2F2; border-radius:999px; padding:1px 7px; }\n.nmsp-x{ appearance:none; border:0; background:none; width:34px; height:34px; border-radius:8px; cursor:pointer; color:#333; font-size:16px; } .nmsp-x:hover{ background:#F3F3F3; }\n.nmsp-q{ display:flex; align-items:center; padding:12px 24px; border-bottom:1px solid #EEE; }\n.nmsp-q input{ flex:1; border:0 !important; outline:0 !important; box-shadow:none !important; padding:0 !important; height:auto !important; font:600 16px \"Noto Sans KR\",Inter,sans-serif; color:#111; background:none; min-width:0; }\n.nmsp-row{ display:grid; grid-template-columns:100px minmax(120px,1.4fr) 110px 70px; gap:12px; align-items:center; padding:0 24px; min-height:42px; font:13.5px \"Noto Sans KR\",Inter,sans-serif; color:#333; text-align:left; }\n.nmsp-hd{ background:#FAFAFA; color:#6B6B6B; font-size:12.5px; min-height:38px; border-bottom:1px solid #EEE; }\n.nmsp-list{ overflow-y:auto; min-height:90px; flex:1; }\n.nmsp-list .nmsp-row{ appearance:none; border:0; border-bottom:1px solid #F3F3F3; background:#fff; width:100%; cursor:pointer; }\n.nmsp-list .nmsp-row.is-act{ background:#F3F3F3; }\n.nmsp-row span{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.nmsp-row .is-name{ font-weight:600; color:#111; } .nmsp-row .is-mono{ font-family:Inter,monospace; font-variant-numeric:tabular-nums; }\n.nmsp-empty{ padding:36px 0; text-align:center; color:#6B6B6B; font-size:14px; }\n.nmsp-foot{ display:flex; align-items:center; justify-content:space-between; padding:12px 20px; border-top:1px solid #EEE; background:#FAFAFA; font-size:12.5px; color:#6B6B6B; }\n.nmsp-new{ appearance:none; border:0; background:#111; color:#fff; height:40px; padding:0 16px; border-radius:10px; font:700 14px \"Noto Sans KR\",Inter,sans-serif; display:inline-flex; align-items:center; gap:10px; cursor:pointer; }\n.nmsp-new kbd{ font:600 11px Inter,sans-serif; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.25); border-radius:5px; padding:1px 6px; }\n@media (max-width:760px){\n  .nmsp-root{ padding:0; place-items:end stretch; }\n  .nmsp{ width:100%; max-height:88vh; border-radius:16px 16px 0 0; }\n  .nmsp-row{ grid-template-columns:76px minmax(0,1fr) 56px; gap:10px; padding:0 16px; min-height:48px; }\n  .nmsp-spec{ display:none; }\n  .nmsp-q{ padding:12px 16px; } .nmsp-q input{ font-size:16px; }\n  .nmsp-foot > span{ display:none; } .nmsp-foot{ justify-content:flex-end; }\n}\n.nm-lt-add{ appearance:none; border:0; background:none; padding:6px 0; text-align:left; font:500 13px Inter,\"Noto Sans KR\",sans-serif; color:#111; cursor:pointer; align-self:flex-start; }\n@media (max-width:760px){\n  .nm-lt{ border:0; background:transparent; display:flex; flex-direction:column; gap:10px; }\n  .nm-lt-hd{ display:none !important; }\n  .nm-lt-row{ position:relative; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; padding:10px 34px 10px 10px; border:1px solid #EAEAEA !important; border-radius:10px; background:#fff; min-height:0; align-items:end; }\n  .nm-lt-row > .nm-lt-no{ display:none; }\n  .nm-lt-row > .nm-lt-x{ position:absolute; right:3px; top:4px; }\n  .nm-lt-c{ padding:0; min-width:0; }\n  .nm-lt-c.is-w{ grid-column:span 2; } .nm-lt-c.is-f{ grid-column:1/-1; }\n  .nm-lt-c[data-l]::before{ content:attr(data-l); display:block; font-size:11px; font-weight:400; color:#8A8A8A; margin:0 0 3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n  .nm-lt-ro{ display:block; padding:0; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; line-height:38px; }\n  .nm-lt-ro[data-l]::before{ line-height:1.3; }\n  .nm-lt-ro::after{ content:\"\\200b\"; }\n  .nm-lt-c.is-t{ font-weight:600; }\n  .nm-lt-in{ height:38px; background:#F3F3F3; font-size:16px; padding:0 8px; border-radius:8px; }\n  .nm-lt-ft{ display:flex !important; justify-content:flex-end; padding:10px 12px; border:0 !important; background:transparent; }\n  .nm-lt-ft > span:not(.nm-lt-sum){ display:none; }\n}";
  document.head.appendChild(s);
})();
function nmSharedCodes() {
  var rd = function rd(k) {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  };
  return [].concat(_toConsumableArray(rd(NM_LIST_KEY.거래처).map(function (p) {
    return String(p.code || p.id || "");
  })), _toConsumableArray(rd(NM_LIST_KEY.계좌).map(function (x) {
    return String(x.code || "");
  })), _toConsumableArray(rd(NM_LIST_KEY.사원).map(function (x) {
    return String(x.code || "");
  }))).filter(Boolean);
}
window.nmSharedCodes = nmSharedCodes;
function nmMasterNextCode(list) {
  var n = list.reduce(function (m, x) {
    var v = parseInt(String(x.code || "").replace(/\D/g, ""), 10);
    return isNaN(v) ? m : Math.max(m, v);
  }, 0) + 1;
  return String(n).padStart(5, "0");
}
function nmBankAccounts() {
  try {
    var v = JSON.parse(localStorage.getItem(NM_LIST_KEY.계좌));
    return Array.isArray(v) ? v.filter(function (x) {
      return !x.stopped;
    }) : null;
  } catch (e) {
    return null;
  }
}
function nmEmployees() {
  try {
    var v = JSON.parse(localStorage.getItem(NM_LIST_KEY.사원));
    return Array.isArray(v) ? v.filter(function (x) {
      return !x.stopped;
    }) : null;
  } catch (e) {
    return null;
  }
}
window.nmBankAccounts = nmBankAccounts;
window.nmEmployees = nmEmployees;
function useNmQueryInput(query, setQuery) {
  var _React$useState33 = React.useState(query || ""),
    _React$useState34 = _slicedToArray(_React$useState33, 2),
    draft = _React$useState34[0],
    setDraft = _React$useState34[1];
  React.useEffect(function () {
    setDraft(query || "");
  }, [query]);
  return {
    value: draft,
    onChange: function onChange(e) {
      var v = e.target.value;
      setDraft(v);
      if (!v) setQuery("");
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        setQuery(e.currentTarget.value);
      }
    }
  };
}
window.useNmQueryInput = useNmQueryInput;
var NM_MACRO_KEY = "nonamed.macros.v1";
var NM_MACRO_PFIELDS = [["phone", "전화번호"], ["mobile", "휴대전화"], ["ceo", "대표자"], ["addr", "주소"], ["addrDetail", "상세주소"], ["zip", "우편번호"], ["biz", "사업자번호"], ["fax", "팩스"], ["email", "이메일"], ["industry", "업태"], ["category", "종목"], ["note", "메모"], ["grp1", "그룹1"], ["grp2", "그룹2"], ["name", "거래처명"], ["code", "거래처코드"]];
function nmMacrosRead() {
  try {
    var v = JSON.parse(localStorage.getItem(NM_MACRO_KEY));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
function nmMacrosWrite(list) {
  try {
    localStorage.setItem(NM_MACRO_KEY, JSON.stringify(list));
  } catch (e) {}
  window.dispatchEvent(new CustomEvent("nm:macros"));
}
function useNmMacros() {
  var _React$useState35 = React.useState(nmMacrosRead),
    _React$useState36 = _slicedToArray(_React$useState35, 2),
    list = _React$useState36[0],
    setList = _React$useState36[1];
  React.useEffect(function () {
    var f = function f() {
      return setList(nmMacrosRead());
    };
    window.addEventListener("nm:macros", f);
    window.addEventListener("storage", f);
    return function () {
      window.removeEventListener("nm:macros", f);
      window.removeEventListener("storage", f);
    };
  }, []);
  return list;
}
function nmMacroLive(m, kind) {
  return !m.off && nmMacroFor(m, kind);
}
function nmMacroFor(m, kind) {
  if (kind === "입출금" || m.scope === "입출금") return m.scope === kind;
  return !m.scope || m.scope === "둘다" || m.scope === kind;
}
function nmMacroPartner(code) {
  var c = String(code || "");
  return c ? readPartnerList().find(function (p) {
    return String(p.code || p.id) === c;
  }) || null : null;
}
var NM_WD = ["일", "월", "화", "수", "목", "금", "토"];
function nmMacroConds(m) {
  if (Array.isArray(m.conds)) return m.conds;
  var c = m.cond || {};
  return c.partnerCode || c.ambiguous ? [{
    field: "partner",
    code: String(c.partnerCode || ""),
    name: c.partnerName || ""
  }] : [];
}
function nmMacroCodes(c) {
  var a = (c.codes || []).map(String).filter(Boolean);
  return a.length ? a : c.code ? [String(c.code)] : [];
}
function nmMacroNames(c) {
  var a = (c.names || []).filter(Boolean);
  return a.length ? a : c.name ? [c.name] : [];
}
function nmMacroPCond(m) {
  var c = nmMacroConds(m).find(function (x) {
    return x.field === "partner";
  });
  var cs = c ? nmMacroCodes(c) : [];
  return cs.length === 1 ? {
    code: cs[0],
    name: nmMacroNames(c)[0] || "",
    codes: cs
  } : {
    code: "",
    name: "",
    codes: cs
  };
}
function nmMacroCondOk(c, form) {
  var d = String(form.date || "");
  var dt = /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + "T00:00:00") : null;
  var cmp = function cmp(a, b, op) {
    a = String(a == null ? "" : a).trim();
    b = String(b == null ? "" : b).trim();
    if (!b) return op === "비어 있음" ? !a : true;
    if (op === "포함") return a.includes(b);
    if (op === "아님") return a !== b;
    return a === b;
  };
  switch (c.field) {
    case "partner":
      {
        var cs = nmMacroCodes(c);
        return !cs.length || cs.includes(String(form.partnerCode || ""));
      }
    case "weekday":
      return !(c.days || []).length || !!dt && c.days.includes(dt.getDay());
    case "monthday":
      {
        if (!dt) return false;
        if (c.day === "말일") {
          var nx = new Date(dt.getTime());
          nx.setDate(dt.getDate() + 1);
          return nx.getDate() === 1;
        }
        var n = Number(c.day) || 0;
        return !n || dt.getDate() === n;
      }
    case "date":
      return !c.value || d === c.value;
    case "mgr":
      return cmp(form.mgr, c.value, c.op);
    case "status":
      return !c.value || (form.status || "완료") === c.value;
    default:
      if (/^hdr:/.test(c.field)) return cmp((form.hdr || {})[c.field.slice(4)], c.value, c.op);
      if (/^pf:/.test(c.field)) {
        var p = nmMacroPartner(form.partnerCode);
        return cmp(p && p[c.field.slice(3)], c.value, c.op);
      }
      if (/^ef:/.test(c.field)) {
        var e = null;
        try {
          e = (typeof nmEmployees === "function" ? nmEmployees() : []).find(function (x) {
            return x.name === form.mgr;
          }) || null;
        } catch (x) {}
        return cmp(e && e[c.field.slice(3)], c.value, c.op);
      }
      if (/^itf:/.test(c.field)) return true;
      return true;
  }
}
function nmMacroCondText(c) {
  if (c.field === "partner" || c.field === "item") {
    var ns = nmMacroNames(c),
      cs = nmMacroCodes(c);
    var list = ns.length ? ns : cs;
    return (c.field === "item" ? "품목명" : "거래처명") + " = " + (list.length ? list.slice(0, 3).join("·") + (list.length > 3 ? " 외 " + (list.length - 3) : "") : "?");
  }
  if (c.field === "weekday") return "요일 = " + (c.days || []).slice().sort(function (a, b) {
    return (a + 6) % 7 - (b + 6) % 7;
  }).map(function (x) {
    return NM_WD[x];
  }).join("·");
  if (c.field === "monthday") return "매월 " + (c.day === "말일" ? "말일" : (c.day || "?") + "일");
  if (c.field === "date") return "거래일자 = " + (c.value || "?");
  if (c.field === "status") return "상태 = " + (c.value || "?");
  return (c.label || (c.field === "mgr" ? "담당자" : c.field)) + " " + (c.op || "=") + " " + (c.value || "");
}
function nmMacroMatchAny(m, form) {
  return nmMacroConds(m).every(function (c) {
    return c.field === "item" || /^(line|itf):/.test(c.field) || nmMacroCondOk(c, form);
  });
}
function nmMacroSnap(f) {
  return JSON.stringify([f.lines, f.hdr, f.mgr, f.date, f.status]);
}
function nmMacroMatch(m, form, skipPartner) {
  if (!skipPartner && !String(form && form.partnerCode || "")) return false;
  return nmMacroConds(m).every(function (c) {
    return skipPartner && c.field === "partner" || c.field === "item" || /^(line|itf):/.test(c.field) || nmMacroCondOk(c, form);
  });
}
function nmMacroToday() {
  var d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function nmMacroTrigger(m) {
  return m.trigger || (m.mode === "manual" ? "manual" : "auto");
}
function nmMacroActs(m) {
  return (m.acts || []).map(function (a) {
    return a.type !== "fill" ? a : {
      type: "set",
      target: a.target === "mgr" ? "mgr" : "hdr:" + a.target,
      targetLabel: a.targetLabel,
      how: a.src === "text" ? "text" : "info",
      value: a.value || "",
      src: a.src === "today" ? "today" : "partner:" + (a.key || "")
    };
  });
}
function nmMacroRound(v, step, mode) {
  var n = Number(String(v == null ? "" : v).replace(/,/g, ""));
  if (!isFinite(n) || String(v).trim() === "") return v;
  var st = Number(step) || 1;
  var k = n / st;
  var r = mode === "올림" ? Math.ceil(k - 1e-9) : mode === "반올림" ? Math.round(k) : Math.floor(k + 1e-9);
  var out = r * st;
  var dec = (String(step).split(".")[1] || "").length;
  return dec ? out.toFixed(dec) : String(Math.round(out));
}
function nmMacroNum(v) {
  var n = Number(String(v == null ? "" : v).replace(/,/g, ""));
  return isFinite(n) ? n : 0;
}
function nmMacroCalc(formula, vars) {
  var ok = true;
  var ex = String(formula || "").replace(/\{([^}]+)\}/g, function (_, k) {
    var key = k.trim();
    if (!(key in vars)) {
      ok = false;
      return "0";
    }
    return "(" + nmMacroNum(vars[key]) + ")";
  });
  if (!ok || !/^[\d\s+\-*/().%]+$/.test(ex)) return null;
  try {
    var v = Function("\"use strict\";return (" + ex.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)") + ")")();
    return isFinite(v) ? Math.round(v * 10000) / 10000 : null;
  } catch (e) {
    return null;
  }
}
function nmMacroCondLine(c, l) {
  if (c.field === "item") {
    var cs = nmMacroCodes(c);
    return !cs.length || cs.includes(String(l.code || ""));
  }
  if (/^itf:/.test(c.field)) {
    var it = l.code ? readItemList().find(function (x) {
      return String(x.code || x.id) === String(l.code);
    }) || {} : {};
    var a = String(it[c.field.slice(4)] == null ? "" : it[c.field.slice(4)]).trim(),
      b = String(c.value == null ? "" : c.value).trim();
    if (c.op === "비어 있음") return !a;
    if (!b) return true;
    if (c.op === "포함") return a.includes(b);
    if (c.op === "아님") return a !== b;
    return a === b;
  }
  if (/^line:/.test(c.field)) {
    var k = c.field.slice(5);
    var v = l[k] != null ? l[k] : (l.custom || {})[k];
    var _a = String(v == null ? "" : v).trim(),
      _b = String(c.value == null ? "" : c.value).trim();
    if (c.op === "비어 있음") return !_a;
    if (!_b) return true;
    if (c.op === "포함") return _a.includes(_b);
    if (c.op === "아님") return _a !== _b;
    return _a === _b;
  }
  return true;
}
function nmMacroLineKeyVal(l, k) {
  return l[k] != null && l[k] !== "" ? l[k] : (l.custom || {})[k] != null ? l.custom[k] : "";
}
function nmMacroApply(m, form, opt) {
  var st = opt.state || {
    fills: {},
    items: new Set()
  };
  if (!st.fillRank) st.fillRank = {};
  if (!st.lineDone) st.lineDone = new Set();
  var rank = opt.rank != null ? opt.rank : 999;
  var f = _objectSpread(_objectSpread({}, form), {}, {
    lines: (form.lines || []).slice(),
    hdr: _objectSpread({}, form.hdr || {})
  });
  var partner = nmMacroPartner(f.partnerCode);
  var merge = m.dup !== "new";
  var lineConds = nmMacroConds(m).filter(function (c) {
    return c.field === "item" || /^(line|itf):/.test(c.field);
  });
  var emp = function emp() {
    try {
      return (typeof nmEmployees === "function" ? nmEmployees() : []).find(function (e) {
        return e.name === f.mgr;
      }) || null;
    } catch (e) {
      return null;
    }
  };
  var info = function info(src, l) {
    if (!src) return "";
    if (src === "today") return nmMacroToday();
    var _src$split = src.split(":"),
      _src$split2 = _slicedToArray(_src$split, 2),
      kind = _src$split2[0],
      key = _src$split2[1];
    if (kind === "partner") return String(partner && partner[key] || "");
    if (kind === "item") {
      var it = l && l.code ? readItemList().find(function (x) {
        return String(x.code || x.id) === String(l.code);
      }) || {} : {};
      return String(it[key] != null ? it[key] : "");
    }
    if (kind === "employee") {
      var e = emp();
      return String(e && e[key] || "");
    }
    return "";
  };
  var last = function last() {
    return opt.lastRecord ? opt.lastRecord() : null;
  };
  var headGet = function headGet(t) {
    return t === "mgr" ? f.mgr || "" : t === "date" ? f.date || "" : t === "status" ? f.status || "" : f.hdr[t.slice(4)] || "";
  };
  var headSet = function headSet(t, v) {
    if (t === "mgr") f.mgr = v;else if (t === "date") f.date = v;else if (t === "status") f.status = v;else f.hdr[t.slice(4)] = v;
  };
  var headVars = function headVars() {
    var v = {};
    (opt.headTargets || []).forEach(function (t) {
      v[t.label] = headGet(t.key);
    });
    var sq = 0,
      ss = 0,
      sv = 0;
    f.lines.forEach(function (l) {
      if (!l.code) return;
      var q = nmMacroNum(l.qty),
        p = nmMacroNum(l.price),
        sup = q * p;
      sq += q;
      ss += sup;
      sv += opt.lineVat ? opt.lineVat(l) : 0;
    });
    v["수량합계"] = sq;
    v["공급가합계"] = ss;
    v["부가세합계"] = sv;
    v["합계"] = ss + sv;
    return v;
  };
  var lineVars = function lineVars(l) {
    var v = headVars();
    (opt.lineTargets || []).forEach(function (t) {
      v[t.label] = t.key === "supply" ? nmMacroNum(l.qty) * nmMacroNum(l.price) : t.key === "vat" ? opt.lineVat ? opt.lineVat(l) : nmMacroNum(l.vat) : nmMacroLineKeyVal(l, t.key);
    });
    return v;
  };
  var claim = function claim(key, cur) {
    if (opt.force) return true;
    if (st.fillRank[key] != null && st.fillRank[key] < rank && cur !== "" && cur != null) return false;
    return true;
  };
  var mark = function mark(key, v) {
    st.fills[key] = v;
    st.fillRank[key] = rank;
  };
  nmMacroActs(m).forEach(function (a) {
    if (a.type === "items") {
      if (opt.skipHead || st.items.has(m.id)) return;
      var its = (a.items || []).filter(function (x) {
        return x.code;
      });
      if (!its.length) return;
      st.items.add(m.id);
      var r = f.lines.findIndex(function (l) {
        return !(l.code || l.name);
      });
      if (r < 0) r = f.lines.length;
      its.forEach(function (x) {
        var it = opt.itemOf(x.code) || {};
        var q = Number(x.qty) || 1;
        if (merge) {
          var ex = f.lines.findIndex(function (l) {
            return String(l.code || "") === String(x.code);
          });
          if (ex >= 0) {
            var l = f.lines[ex];
            f.lines[ex] = _objectSpread(_objectSpread({}, l), {}, {
              qty: String((Number(l.qty) || 0) + q)
            });
            return;
          }
        }
        while (r < f.lines.length && (f.lines[r].code || f.lines[r].name)) r++;
        while (r >= f.lines.length) f.lines.push(opt.blankLine());
        f.lines[r] = _objectSpread(_objectSpread({}, f.lines[r]), {}, {
          code: String(x.code),
          name: it.name || x.name || "",
          spec: it.spec || "",
          unit: it.unit || f.lines[r].unit || "",
          price: x.price !== "" && x.price != null ? Number(x.price) || 0 : it.price != null ? it.price : "",
          tax: it.tax || "과세",
          qty: String(q)
        });
        r++;
      });
      var lastL = f.lines[f.lines.length - 1];
      if (lastL && (lastL.code || lastL.name || lastL.qty || lastL.price)) f.lines.push(opt.blankLine());
      return;
    }
    if (a.type !== "set" || !a.target) return;
    if (a.how === "attr" && a.attr && a.attr.kind === "prop") return;
    if (!/^line:/.test(a.target)) {
      if (opt.skipHead) return;
      var t = a.target,
        cur = headGet(t);
      if (a.how === "keep") {
        mark(t, cur);
        return;
      }
      if (!claim(t, cur)) return;
      var v;
      if (a.how === "default") v = t === "date" ? nmMacroToday() : t === "status" ? "완료" : opt.headDefault ? opt.headDefault(t) : "";else if (a.how === "text") v = String(a.value || "");else if (a.how === "info" || a.how === "attr" && a.attr && a.attr.kind === "value") v = info(a.how === "info" ? a.src : a.attr.src, null);else if (a.how === "calc") {
        var _r = nmMacroCalc(a.formula, headVars());
        if (_r == null) return;
        v = String(_r);
      } else if (a.how === "last") {
        var rec = last();
        if (!rec) return;
        v = t === "mgr" ? rec.mgr : t === "date" ? rec.date : t === "status" ? rec.status : (rec.hdr || {})[t.slice(4)];
        if (v == null) return;
        v = String(v === "—" ? "" : v);
      } else if (a.how === "attr" && a.attr && a.attr.kind === "round") v = nmMacroRound(cur, a.attr.step, a.attr.mode);else return;
      mark(t, v);
      headSet(t, v);
      return;
    }
    var k = a.target.slice(5);
    f.lines = f.lines.map(function (l, ri) {
      if (!(opt.lineOk ? opt.lineOk(l) : l.code)) return l;
      if (!lineConds.every(function (c) {
        return nmMacroCondLine(c, l);
      })) return l;
      var doneKey = m.id + "|" + a.target + "|" + ri + "|" + (opt.lineSig ? opt.lineSig(l) : l.code);
      if (opt.lineOnce && st.lineDone.has(doneKey)) return l;
      var fk = "L" + ri + ":" + k + ":" + (opt.lineSig ? opt.lineSig(l) : l.code);
      var cur = nmMacroLineKeyVal(l, k);
      if (a.how === "keep") {
        mark(fk, cur);
        st.lineDone.add(doneKey);
        return l;
      }
      if (!opt.force && st.fillRank[fk] != null && st.fillRank[fk] < rank) return l;
      var v;
      var it = opt.itemOf && opt.itemOf(l.code) || {};
      if (a.how === "default") v = k === "price" ? it.price != null ? it.price : "" : k === "vat" ? "" : k === "qty" ? "1" : k === "spec" ? it.spec || "" : k === "unit" ? it.unit || "" : k === "tax" ? it.tax || "과세" : "";else if (a.how === "text") v = String(a.value || "");else if (a.how === "info" || a.how === "attr" && a.attr && a.attr.kind === "value") v = info(a.how === "info" ? a.src : a.attr.src, l);else if (a.how === "calc") {
        var _r2 = nmMacroCalc(a.formula, lineVars(l));
        if (_r2 == null) return l;
        v = String(_r2);
      } else if (a.how === "last") {
        var _rec = last();
        if (!_rec) return l;
        var ll = (_rec.lines || []).find(function (x) {
          return String(x.code || "") === String(l.code);
        });
        if (!ll) return l;
        v = ll[k] != null ? ll[k] : (ll.custom || {})[k];
        if (v == null) return l;
        v = String(v);
      } else if (a.how === "attr" && a.attr && a.attr.kind === "round") {
        var base = k === "vat" && (cur === "" || cur == null) && opt.lineVat ? opt.lineVat(l) : k === "supply" ? nmMacroNum(l.qty) * nmMacroNum(l.price) : cur;
        v = nmMacroRound(base, a.attr.step, a.attr.mode);
      } else return l;
      st.lineDone.add(doneKey);
      mark(fk, v);
      if (k === "supply") {
        var q = nmMacroNum(l.qty) || 1;
        return _objectSpread(_objectSpread({}, l), {}, {
          price: String(Math.round(nmMacroNum(v) / q * 100) / 100)
        });
      }
      if (opt.lineDirect && opt.lineDirect.includes(k)) return _objectSpread(_objectSpread({}, l), {}, _defineProperty({}, k, v));
      if (["code", "name", "spec", "unit", "qty", "price", "tax", "memo", "vat"].includes(k)) return _objectSpread(_objectSpread({}, l), {}, _defineProperty({}, k, k === "qty" || k === "price" || k === "vat" ? String(v).replace(/,/g, "") : v));
      return _objectSpread(_objectSpread({}, l), {}, {
        custom: _objectSpread(_objectSpread({}, l.custom || {}), {}, _defineProperty({}, k, v))
      });
    });
  });
  return f;
}
function nmMacroProps(macros, kind, form) {
  var out = {};
  (macros || []).forEach(function (m) {
    if (!nmMacroFor(m, kind) || m.off) return;
    if (form && form.chk && !m.collected) return;
    if (!nmMacroConds(m).every(function (c) {
      return c.field === "item" || /^line:/.test(c.field) || nmMacroCondOk(c, form);
    })) return;
    nmMacroActs(m).forEach(function (a) {
      if (a.type !== "set" || a.how !== "attr" || !a.attr || a.attr.kind !== "prop") return;
      var o = out[a.target] || (out[a.target] = {});
      if (a.attr.req) o.req = true;
      if (a.attr.lock) o.lock = true;
      if (a.attr.hide) o.hide = true;
    });
  });
  return out;
}
function nmMacroPick(ms, all) {
  var order = (all || []).map(function (x) {
    return x.id;
  });
  var sorted = ms.slice().sort(function (a, b) {
    return order.indexOf(a.id) - order.indexOf(b.id);
  });
  var ex = sorted.find(function (m) {
    return m.stop;
  });
  return ex ? [ex] : sorted;
}
function nmMacroOverlap(a, b) {
  var sa = a.scope || "둘다",
    sb = b.scope || "둘다";
  if (sa !== "둘다" && sb !== "둘다" && sa !== sb) return false;
  var ca = nmMacroConds(a),
    cb = nmMacroConds(b);
  var _iterator2 = _createForOfIteratorHelper(ca),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var x = _step2.value;
      var _iterator3 = _createForOfIteratorHelper(cb),
        _step3;
      try {
        var _loop = function _loop() {
            var y = _step3.value;
            if (x.field !== y.field) return 0;
            if (x.field === "partner") {
              var _a2 = nmMacroCodes(x),
                _b2 = nmMacroCodes(y);
              if (_a2.length && _b2.length && !_a2.some(function (v) {
                return _b2.includes(v);
              })) return {
                v: false
              };
            }
            if (x.field === "weekday" && (x.days || []).length && (y.days || []).length && !(x.days || []).some(function (d) {
              return (y.days || []).includes(d);
            })) return {
              v: false
            };
            if (x.field === "monthday" && x.day && y.day && x.day !== y.day) return {
              v: false
            };
            if ((x.field === "date" || x.field === "status") && x.value && y.value && x.value !== y.value) return {
              v: false
            };
            if ((x.field === "mgr" || /^(hdr|pf):/.test(x.field)) && (x.op || "=") === "=" && (y.op || "=") === "=" && x.value && y.value && x.value !== y.value) return {
              v: false
            };
          },
          _ret;
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          _ret = _loop();
          if (_ret === 0) continue;
          if (_ret) return _ret.v;
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return true;
}
function nmMacroActText(a, labs, eq) {
  if (a.type === "items") {
    var its = (a.items || []).filter(function (x) {
      return x.code || x.name;
    });
    var t = its.slice(0, 2).map(function (x) {
      return (x.name || x.code) + " " + (x.qty || 1);
    }).join(", ") + (its.length > 2 ? " 외 " + (its.length - 2) : "");
    return eq ? "품목=" + t : "품목명(" + t + ")";
  }
  var TL = {
    mgr: "담당자",
    date: "거래일자",
    status: "상태",
    partner: "거래처명",
    "line:qty": "수량",
    "line:price": "단가",
    "line:supply": "공급가액",
    "line:vat": "부가세",
    "line:spec": "규격",
    "line:unit": "단위",
    "line:memo": "메모"
  };
  var lab = a.targetLabel || TL[a.target] || labs && labs[a.target] || String(a.target || "?").replace(/^(hdr|line):/, "");
  var srcText = function srcText(src) {
    if (!src) return "?";
    if (src === "today") return "오늘";
    var _src$split3 = src.split(":"),
      _src$split4 = _slicedToArray(_src$split3, 2),
      k = _src$split4[0],
      f = _src$split4[1];
    var fl = (nmMasterFields(k === "partner" ? "partner" : k === "item" ? "item" : "employee").find(function (x) {
      return x[0] === f;
    }) || [0, f])[1];
    return (k === "partner" ? "거래처 " : k === "item" ? "품목 " : "담당자 ") + fl;
  };
  var at = a.attr || {};
  var stepTxt = function stepTxt(st) {
    return {
      "0.001": "소수3",
      "0.01": "소수2",
      "0.1": "소수1",
      "1": "1원",
      "10": "10원",
      "100": "100원",
      "1000": "1,000원"
    }[String(st || "1")] || st;
  };
  var d = a.how === "default" ? "기본" : a.how === "keep" ? "유지" : a.how === "text" ? a.value || "?" : a.how === "info" ? srcText(a.src) : a.how === "calc" ? a.formula || "?" : a.how === "last" ? "최신전표" : a.how === "attr" ? (at.kind || "round") === "round" ? stepTxt(at.step) + " " + (at.mode || "절사") : at.kind === "prop" ? [at.req && "필수", at.lock && "잠금", at.hide && "숨김"].filter(Boolean).join("·") || "속성" : srcText(at.src) : "?";
  return eq ? lab + "=" + d : lab + "(" + d + ")";
}
function nmMacroCondShort(c) {
  var list = function list(a) {
    return a.slice(0, 3).join("·") + (a.length > 3 ? " 외 " + (a.length - 3) : "");
  };
  if (c.field === "partner" || c.field === "item") {
    var ns = nmMacroNames(c),
      cs = nmMacroCodes(c);
    return (c.field === "item" ? "품목" : "거래처") + "=" + (list(ns.length ? ns : cs) || "?");
  }
  if (c.field === "weekday") return "요일=" + (c.days || []).slice().sort(function (a, b) {
    return (a + 6) % 7 - (b + 6) % 7;
  }).map(function (x) {
    return NM_WD[x];
  }).join("·");
  if (c.field === "monthday") return "매월 " + (c.day === "말일" ? "말일" : (c.day || "?") + "일");
  if (c.field === "date") return "거래일자=" + (c.value || "?");
  if (c.field === "status") return "상태=" + (c.value || "?");
  var lab = String(c.label || (c.field === "mgr" ? "담당자" : c.field)).replace(/^품목 줄의 /, "");
  var op = c.op || "=";
  return op === "=" ? lab + "=" + (c.value || "") : op === "비어 있음" ? lab + " 비어 있음" : lab + " " + op + " " + (c.value || "");
}
function nmMacroTitle(m, labs) {
  var TL = {
    mgr: "담당자",
    date: "거래일자",
    status: "상태",
    "line:qty": "수량",
    "line:price": "단가",
    "line:supply": "공급가액",
    "line:vat": "부가세",
    "line:spec": "규격",
    "line:unit": "단위",
    "line:memo": "메모"
  };
  var names = [];
  nmMacroActs(m).forEach(function (a) {
    var n = a.type === "items" ? "품목" : a.targetLabel || TL[a.target] || labs && labs[a.target] || String(a.target || "").replace(/^(hdr|line):/, "");
    if (n && !names.includes(n)) names.push(n);
  });
  var tr = {
    init: "초기값",
    auto: "자동변경",
    save: "저장 시 변경",
    manual: "버튼 실행"
  }[nmMacroTrigger(m)];
  return (names.join("·") || "매크로") + " " + tr;
}
function nmMacroLine(m, labs) {
  var cs = nmMacroConds(m).map(nmMacroCondShort),
    as = nmMacroActs(m).map(function (a) {
      return nmMacroActText(a, labs, true);
    });
  return (cs.length ? cs.join(", ") + " 이면 " : "") + as.join(", ");
}
function nmMacroSummary(m) {
  var cs = nmMacroConds(m);
  var parts = nmMacroActs(m).map(nmMacroActText);
  return (cs.length ? cs.map(nmMacroCondText).join(", ") : "아무 거래처") + (parts.length ? " · " + parts.join(", ") : "");
}
function nmMacroParseLocal(text, ctx) {
  var t = String(text || "").replace(/\s+/g, " ").trim();
  var flat = t.replace(/\s/g, "");
  var notes = [];
  var ps = readPartnerList().filter(function (p) {
    return !p.stopped && p.name;
  });
  var its = (ctx.items || []).filter(function (x) {
    return x.name;
  });
  var conds = [];
  var pName = "";
  var pByCode = {},
    iByCode = {};
  ps.forEach(function (p) {
    pByCode[String(p.code || p.id)] = p;
  });
  its.forEach(function (x) {
    iByCode[String(x.code)] = x;
  });
  var codeToks = [];
  {
    var re = /[A-Za-z0-9][A-Za-z0-9_-]*/g;
    var mt;
    var _loop2 = function _loop2() {
      var tok = mt[0],
        after = t.slice(mt.index + tok.length),
        before = t.slice(Math.max(0, mt.index - 8), mt.index);
      var numeric = /^\d+$/.test(tok);
      if (numeric && /^\s*(개|박스|box|kg|g|ea|EA|봉|단|망|팩|병|캔|원|일|시|월|년|%|번|줄|장|포|통|판|롤|세트|묶음|BOX|Kg|KG)/.test(after)) return 1;
      var ctxP = /^\s*\)?\s*(거래처)?\s*(이면|면|일\s*때|일때|거래처)/.test(after) || /거래처\s*(코드)?\s*\(?\s*$/.test(before);
      var ctxCode = /코드\s*$/.test(before);
      var p = pByCode[tok],
        it = iByCode[tok];
      var nameNext = function nameNext(x) {
        return x && after.replace(/^[\s)]*/, "").replace(/\s/g, "").startsWith(String(x.name).replace(/\s/g, ""));
      };
      if (p && (ctxP || !it && (!numeric || tok.length >= 4 || /^0/.test(tok) || ctxCode || nameNext(p)))) codeToks.push({
        kind: "p",
        tok: tok,
        idx: mt.index,
        rec: p
      });else if (it && (!numeric || tok.length >= 4 || /^0/.test(tok) || ctxCode || nameNext(it))) codeToks.push({
        kind: "i",
        tok: tok,
        idx: mt.index,
        rec: it,
        after: after
      });
    };
    while (mt = re.exec(t)) {
      if (_loop2()) continue;
    }
  }
  var anyP = /(아무|모든|전체|어느)\s*거래처|거래처(명|를|을|가|이)?\s*(넣|입력|선택|고르|정하|정해|들어)/.test(t);
  var pTok = codeToks.find(function (c) {
    return c.kind === "p";
  });
  if (pTok) {
    conds.push({
      field: "partner",
      code: String(pTok.rec.code || pTok.rec.id),
      name: pTok.rec.name
    });
    pName = pTok.rec.name;
  } else if (!anyP) {
    var hit = ps.filter(function (p) {
      return flat.includes(String(p.name).replace(/\s/g, ""));
    }).sort(function (a, b) {
      return b.name.length - a.name.length;
    });
    if (hit.length) {
      var same = hit.filter(function (p) {
        return p.name === hit[0].name;
      });
      pName = hit[0].name;
      if (same.length === 1) conds.push({
        field: "partner",
        code: String(same[0].code || same[0].id),
        name: same[0].name
      });else {
        conds.push({
          field: "partner",
          code: "",
          name: hit[0].name,
          ambiguous: true
        });
        notes.push("'".concat(hit[0].name, "' \uAC70\uB798\uCC98\uAC00 ").concat(same.length, "\uACF3\uC785\uB2C8\uB2E4. \uCF54\uB4DC\uB97C \uACE8\uB77C \uC8FC\uC138\uC694."));
      }
    } else {
      var m = /거래처(?:가|는|이)?\s*['"]?([가-힣A-Za-z0-9()]+?)['"]?\s*(?:이면|면|일\s*때|일때)/.exec(t) || /([가-힣A-Za-z0-9()]{2,})\s*거래처(?:이면|면|일\s*때|일때)/.exec(t);
      var _nm = m ? m[1] : "";
      var cand = _nm ? ps.filter(function (p) {
        return p.name.includes(_nm);
      }) : [];
      if (_nm) {
        pName = _nm;
        if (cand.length === 1) conds.push({
          field: "partner",
          code: String(cand[0].code || cand[0].id),
          name: cand[0].name
        });else {
          conds.push({
            field: "partner",
            code: "",
            name: _nm,
            ambiguous: true
          });
          notes.push(cand.length ? "'".concat(_nm, "'(\uC73C)\uB85C \uCC3E\uC740 \uAC70\uB798\uCC98\uAC00 ").concat(cand.length, "\uACF3\uC785\uB2C8\uB2E4. \uACE8\uB77C \uC8FC\uC138\uC694.") : "'".concat(_nm, "' \uAC70\uB798\uCC98\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uACE8\uB77C \uC8FC\uC138\uC694."));
        }
      }
    }
  }
  var days = [];
  if (/평일/.test(t)) days.push(1, 2, 3, 4, 5);
  if (/주말/.test(t)) days.push(6, 0);
  var wdRe = /([월화수목금토일])(?:요일|욜)/g;
  var w;
  while (w = wdRe.exec(t)) days.push(NM_WD.indexOf(w[1]));
  var wdList = /([월화수목금토일])\s*[,·\/]\s*([월화수목금토일])(?:\s*[,·\/]\s*([월화수목금토일]))?(?:\s*[,·\/]\s*([월화수목금토일]))?/.exec(t);
  if (wdList) wdList.slice(1).filter(Boolean).forEach(function (x) {
    return days.push(NM_WD.indexOf(x));
  });
  var uniq = Array.from(new Set(days.filter(function (x) {
    return x >= 0;
  })));
  if (uniq.length) conds.push({
    field: "weekday",
    days: uniq
  });
  var md = /(?:매월|매달|달마다)\s*(\d{1,2})\s*일/.exec(t);
  if (md) conds.push({
    field: "monthday",
    day: String(Number(md[1]))
  });else if (/(매월|매달)?\s*말일/.test(t)) conds.push({
    field: "monthday",
    day: "말일"
  });
  var dd = /(\d{4})[-.\/년]\s*(\d{1,2})[-.\/월]\s*(\d{1,2})일?/.exec(t);
  if (dd) conds.push({
    field: "date",
    value: dd[1] + "-" + String(dd[2]).padStart(2, "0") + "-" + String(dd[3]).padStart(2, "0")
  });
  var mg = /담당자?(?:가|는|이)?\s*['"]?([가-힣A-Za-z0-9]+?)['"]?\s*(?:이면|면|일\s*때|일때)/.exec(t);
  if (mg) conds.push({
    field: "mgr",
    label: "담당자",
    op: "=",
    value: mg[1]
  });
  NM_MACRO_PFIELDS.filter(function (x) {
    return !/^(name|code)$/.test(x[0]);
  }).sort(function (a, b) {
    return b[1].length - a[1].length;
  }).forEach(function (_ref28) {
    var _ref29 = _slicedToArray(_ref28, 2),
      k = _ref29[0],
      l = _ref29[1];
    var r = new RegExp("거래처\\s*의?\\s*" + l.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*(?:이|가|은|는|에)?\\s*['\"]?([^\\s'\",]+?)['\"]?\\s*(?:이|가)?\\s*(?:이면|면|일\\s*때|일때|포함되면|들어가면|있으면)").exec(t);
    if (r && !conds.some(function (c) {
      return c.field === "pf:" + k;
    })) conds.push({
      field: "pf:" + k,
      label: "거래처의 " + l,
      op: /^(addr|addrDetail|note|category|industry)$/.test(k) ? "포함" : "=",
      value: r[1].replace(/(이|가|에)$/, "")
    });
  });
  if (/주문\s*(상태)?(이면|면|일\s*때)/.test(t)) conds.push({
    field: "status",
    value: "주문"
  });else if (/완료\s*(상태)?(이면|면|일\s*때)/.test(t)) conds.push({
    field: "status",
    value: "완료"
  });
  (ctx.targets || []).forEach(function (tg) {
    var lab = tg.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var r = new RegExp(lab + "\\s*(?:이|가|은|는)?\\s*['\"]?([^'\"\\s,]+?)['\"]?\\s*(?:이면|면|일\\s*때|일때)").exec(t);
    if (r) conds.push({
      field: "hdr:" + tg.key,
      label: tg.label,
      op: "=",
      value: r[1]
    });
  });
  var acts = [];
  var pFlat = pName.replace(/\s/g, "");
  var flatNoP = pFlat ? flat.split(pFlat).join("") : flat;
  var items = [];
  var codedNames = {};
  codeToks.filter(function (c) {
    return c.kind === "i";
  }).forEach(function (c) {
    var af = c.after.replace(/^\s*\)?\s*/, "");
    var nmF = String(c.rec.name).replace(/\s/g, "");
    var rest = af.replace(/\s/g, "").startsWith(nmF) ? af.replace(/\s/g, "").slice(nmF.length) : af.replace(/\s/g, "");
    var q = /^[x×*]?(\d+(?:\.\d+)?)/.exec(rest);
    var pr = /^[^,]{0,8}?(?:단가|에|@)(\d[\d,]*)원/.exec(rest);
    codedNames[nmF] = (codedNames[nmF] || 0) + 1;
    items.push({
      pos: t.slice(0, c.idx).replace(/\s/g, "").length * 1000,
      code: String(c.rec.code),
      name: c.rec.name,
      qty: q ? q[1] : "1",
      price: pr ? pr[1].replace(/,/g, "") : "",
      ambiguous: 0,
      byCode: true
    });
  });
  var byName = {};
  its.forEach(function (x) {
    var k = String(x.name).replace(/\s/g, "");
    (byName[k] = byName[k] || []).push(x);
  });
  var names = Object.keys(byName).filter(function (k) {
    return k.length >= 2 ? flatNoP.includes(k) : new RegExp("(^|[^가-힣])" + k + "($|[^가-힣])").test(t);
  }).sort(function (a, b) {
    return b.length - a.length;
  });
  var taken = [];
  names.forEach(function (k) {
    if (codedNames[k]) return;
    var i = flatNoP.indexOf(k);
    while (i >= 0 && taken.some(function (_ref30) {
      var _ref31 = _slicedToArray(_ref30, 2),
        a = _ref31[0],
        b = _ref31[1];
      return i < b && i + k.length > a;
    })) i = flatNoP.indexOf(k, i + 1);
    if (i < 0) return;
    taken.push([i, i + k.length]);
    var after = flatNoP.slice(i + k.length, i + k.length + 12);
    var q = /^[x×*]?(\d+(?:\.\d+)?)/.exec(after);
    var pr = /(?:단가|에|@)(\d[\d,]*)원/.exec(after);
    var list = byName[k];
    items.push({
      pos: Math.max(0, t.replace(/\s/g, "").indexOf(k)) * 1000 + 1,
      code: list.length === 1 ? String(list[0].code) : "",
      name: list[0].name,
      qty: q ? q[1] : "1",
      price: pr ? pr[1].replace(/,/g, "") : "",
      ambiguous: list.length > 1 ? list.length : 0
    });
    if (list.length > 1) notes.push("'".concat(list[0].name, "' \uD488\uBAA9\uC774 ").concat(list.length, "\uAC1C\uC785\uB2C8\uB2E4. \uCF54\uB4DC\uB97C \uACE8\uB77C \uC8FC\uC138\uC694."));
  });
  items.sort(function (a, b) {
    return a.pos - b.pos;
  });
  if (items.length) acts.push({
    type: "items",
    items: items.map(function (x) {
      var y = Object.assign({}, x);
      delete y.pos;
      delete y.byCode;
      return y;
    })
  });
  var targets = ctx.targets || [];
  var pf = [["전화번호", "phone"], ["전화", "phone"], ["휴대전화", "mobile"], ["휴대폰", "mobile"], ["핸드폰", "mobile"], ["대표자", "ceo"], ["대표", "ceo"], ["상세주소", "addrDetail"], ["주소", "addr"], ["우편번호", "zip"], ["사업자번호", "biz"], ["사업자", "biz"], ["팩스", "fax"], ["이메일", "email"], ["업태", "industry"], ["종목", "category"], ["거래처메모", "note"], ["그룹1", "grp1"], ["그룹2", "grp2"]];
  targets.slice().sort(function (a, b) {
    return b.label.length - a.label.length;
  }).forEach(function (tg) {
    var lab = tg.label.replace(/\s/g, "");
    var i = flat.indexOf(lab + "에");
    var j = i < 0 ? flat.indexOf(lab + "칸에") : i;
    if (j < 0) return;
    var rest = flat.slice(j + lab.length).replace(/^칸?에/, "");
    if (/^(오늘|오늘날짜|날짜)/.test(rest)) {
      acts.push({
        type: "fill",
        target: tg.key,
        targetLabel: tg.label,
        src: "today"
      });
      return;
    }
    var q = /^["'“‘]([^"'”’]+)["'”’]/.exec(rest);
    if (q) {
      var qs = new RegExp(tg.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*(?:칸)?\\s*에\\s*[\"'“‘]([^\"'”’]+)[\"'”’]").exec(t);
      acts.push({
        type: "fill",
        target: tg.key,
        targetLabel: tg.label,
        src: "text",
        value: qs ? qs[1] : q[1]
      });
      return;
    }
    var hitF = pf.find(function (_ref32) {
      var _ref33 = _slicedToArray(_ref32, 1),
        w = _ref33[0];
      return rest.replace(/^(거래처의?|거래처)/, "").startsWith(w);
    });
    if (hitF) {
      acts.push({
        type: "fill",
        target: tg.key,
        targetLabel: tg.label,
        src: "partner",
        key: hitF[1]
      });
      return;
    }
    var v = /^(.+?)(?:을|를)?(?:넣|입력|적|채우|불러)/.exec(rest);
    if (v) acts.push({
      type: "fill",
      target: tg.key,
      targetLabel: tg.label,
      src: "text",
      value: v[1]
    });
  });
  {
    var r = /담당자?\s*(?:는|은|를|을)\s*['"]?([가-힣A-Za-z0-9]+?)['"]?\s*(?:이다|입니다|다|로|으로|지정|넣|입력|$|[,.])/.exec(t);
    var nmv = r ? r[1].replace(/(으로|로|이다|이|가)$/, "") : "";
    if (nmv && !/^(최신|마지막|직전|필수|기본)/.test(nmv)) {
      var emps = (typeof nmEmployees === "function" ? nmEmployees() || [] : []).filter(function (e) {
        return e.name === nmv || String(e.code || "") === nmv;
      });
      acts.push({
        type: "set",
        target: "mgr",
        targetLabel: "담당자",
        how: "text",
        value: emps.length === 1 ? emps[0].name : nmv,
        code: emps.length === 1 ? String(emps[0].code || "") : ""
      });
      if (emps.length !== 1) notes.push(emps.length ? "'".concat(nmv, "' \uC0AC\uC6D0\uC774 ").concat(emps.length, "\uBA85\uC785\uB2C8\uB2E4. \uACE8\uB77C \uC8FC\uC138\uC694.") : "'".concat(nmv, "' \uC0AC\uC6D0\uC744 \uC0AC\uC6D0 \uBAA9\uB85D\uC5D0\uC11C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD655\uC778\uD574 \uC8FC\uC138\uC694."));
    }
  }
  var LT = [["단가", "line:price"], ["수량", "line:qty"], ["부가세", "line:vat"], ["공급가액", "line:supply"], ["공급가", "line:supply"], ["규격", "line:spec"], ["단위", "line:unit"], ["메모", "line:memo"]];
  var HT = [["담당자", "mgr"], ["거래일자", "date"], ["상태", "status"]].concat(_toConsumableArray((ctx.targets || []).map(function (tg) {
    return [tg.label, "hdr:" + tg.key];
  })));
  var esc = function esc(x) {
    return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  };
  [].concat(_toConsumableArray(HT), LT).sort(function (a, b) {
    return b[0].length - a[0].length;
  }).forEach(function (_ref34) {
    var _ref35 = _slicedToArray(_ref34, 2),
      lab = _ref35[0],
      key = _ref35[1];
    var L = "(?<!원\\s*)(?<![가-힣])" + esc(lab);
    if (acts.some(function (a) {
      return a.type === "fill" && ("hdr:" + a.target === key || a.target === key);
    })) return;
    var base = {
      type: "set",
      target: key,
      targetLabel: lab
    };
    if (new RegExp(L + "\\s*(?:은|는|을|를|칸은|칸을)?\\s*(?:최신|마지막|직전|지난)\\s*(?:전표|거래)").test(t)) {
      acts.push(_objectSpread(_objectSpread({}, base), {}, {
        how: "last"
      }));
      return;
    }
    var rd = new RegExp(L + "\\s*(?:은|는|을|를)?\\s*(?:(\\d[\\d,]*)\\s*원\\s*단위|소수\\s*(첫|둘|셋)째\\s*자리|정수)?\\s*(?:에서|로|으로)?\\s*(절사|반올림|올림|버림)").exec(t);
    if (rd) {
      var step = rd[1] ? rd[1].replace(/,/g, "") : rd[2] ? {
        첫: "0.1",
        둘: "0.01",
        셋: "0.001"
      }[rd[2]] : "1";
      acts.push(_objectSpread(_objectSpread({}, base), {}, {
        how: "attr",
        attr: {
          kind: "round",
          step: step,
          mode: rd[3] === "버림" ? "절사" : rd[3]
        }
      }));
      return;
    }
    var req = new RegExp(L + "\\s*(?:은|는|을|를|칸은|칸을)?\\s*(필수|꼭\\s*입력)").test(t),
      lock = new RegExp(L + "\\s*(?:은|는|을|를|칸은|칸을)?\\s*(잠금|잠가|잠그|못\\s*고치|수정\\s*못|고정)").test(t),
      hide = new RegExp(L + "\\s*(?:은|는|을|를|칸은|칸을)?\\s*(숨김|숨겨|안\\s*보이)").test(t);
    if (req || lock || hide) {
      acts.push(_objectSpread(_objectSpread({}, base), {}, {
        how: "attr",
        attr: {
          kind: "prop",
          req: req,
          lock: lock,
          hide: hide && !/^line:/.test(key)
        }
      }));
      return;
    }
    var df = new RegExp(L + "\\s*(?:은|는|을|를)?\\s*(?:기본\\s*설정|기본값|원래\\s*값)").test(t);
    if (df) {
      acts.push(_objectSpread(_objectSpread({}, base), {}, {
        how: "default"
      }));
      return;
    }
    var cf = new RegExp(L + "\\s*(?:은|는|을|를)?\\s*(?:=|:)?\\s*(\\{[^}]+\\}[^가-힣,]*)").exec(t);
    if (cf && /\{/.test(cf[1])) {
      acts.push(_objectSpread(_objectSpread({}, base), {}, {
        how: "calc",
        formula: cf[1].trim()
      }));
      return;
    }
  });
  if (!acts.length) notes.push("넣을 품목이나 칸을 찾지 못했습니다. 아래에서 직접 추가해 주세요.");
  var trigger = /저장\s*(할\s*때|하면|시|때)/.test(t) ? "save" : /(초기값|처음|새로\s*열|열\s*때|열면)/.test(t) ? "init" : "auto";
  var nm = (pName || (conds.length ? nmMacroCondText(conds[0]).replace(" = ", " ") : "아무 거래처")) + " · " + (items.length ? items[0].name + (items.length > 1 ? " 외 " + (items.length - 1) : "") : acts.length ? (acts[0].targetLabel || "") + " 채우기" : "매크로");
  return {
    macro: {
      id: "",
      name: nm.slice(0, 30),
      scope: ctx.kind || "둘다",
      trigger: trigger,
      conds: conds,
      acts: acts
    },
    notes: notes
  };
}
function nmMacroParse(_x11, _x12) {
  return _nmMacroParse.apply(this, arguments);
}
function _nmMacroParse() {
  _nmMacroParse = _asyncToGenerator(_regenerator().m(function _callee7(text, ctx) {
    var A, sess, r, sp, parts, _out, _t4;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          A = window.nmAuth;
          sess = null;
          try {
            sess = JSON.parse(localStorage.getItem("nonamed.session.v1"));
          } catch (e) {}
          if (!(A && A.sb && A.sb.functions && sess && sess.companyId && sess.companyId !== "tpl")) {
            _context8.n = 5;
            break;
          }
          _context8.p = 1;
          _context8.n = 2;
          return Promise.race([A.sb.functions.invoke("nm-macro-ai", {
            body: {
              text: String(text).slice(0, 300),
              company: sess.companyId,
              targets: (ctx.targets || []).map(function (x) {
                return x.label;
              }),
              pfields: NM_MACRO_PFIELDS.map(function (x) {
                return x[1];
              })
            }
          }), new Promise(function (_, rej) {
            return setTimeout(function () {
              return rej(new Error("timeout"));
            }, 20000);
          })]);
        case 2:
          r = _context8.v;
          sp = r && !r.error && r.data && r.data.spec;
          if (!sp) {
            _context8.n = 3;
            break;
          }
          parts = [];
          if (sp.partnerCode && !sp.anyPartner) parts.push(String(sp.partnerCode) + " 거래처면");else if (sp.partner && !sp.anyPartner) parts.push(sp.partner + " 이면");else parts.push("아무 거래처");
          (sp.when || []).forEach(function (w) {
            return parts.push(String(w));
          });
          (sp.items || []).forEach(function (x) {
            return parts.push((x.code ? String(x.code) + " " : "") + String(x.name || "") + " " + (Number(x.qty) || 1) + (x.price ? " 단가" + x.price + "원" : ""));
          });
          (sp.fills || []).forEach(function (x) {
            return parts.push(String(x.target || "") + "에 " + (x.src === "partner" ? "거래처" + String(x.field || "") : x.src === "today" ? "오늘" : "'" + String(x.value || "") + "'") + " 넣기");
          });
          _out = nmMacroParseLocal(parts.join(" , "), ctx);
          if (sp.reply) _out.notes.unshift(sp.reply);
          return _context8.a(2, _out);
        case 3:
          _context8.n = 5;
          break;
        case 4:
          _context8.p = 4;
          _t4 = _context8.v;
        case 5:
          return _context8.a(2, nmMacroParseLocal(text, ctx));
      }
    }, _callee7, null, [[1, 4]]);
  }));
  return _nmMacroParse.apply(this, arguments);
}
var NmMcSearchCtx = React.createContext(null);
function NmMcPick(_ref36) {
  var kind = _ref36.kind,
    value = _ref36.value,
    placeholder = _ref36.placeholder,
    onPick = _ref36.onPick,
    onPickMany = _ref36.onPickMany,
    bad = _ref36.bad;
  var search = React.useContext(NmMcSearchCtx);
  if (search) return React.createElement(NmMcSearchBox, {
    kind: kind,
    value: value,
    placeholder: placeholder,
    onPick: onPick,
    onPickMany: onPickMany,
    bad: bad,
    search: search
  });
  return React.createElement(NmMcPickList, {
    kind: kind,
    value: value,
    placeholder: placeholder,
    onPick: onPick,
    bad: bad
  });
}
function nmMcSrc(kind) {
  return kind === "employee" ? (typeof nmEmployees === "function" ? nmEmployees() || [] : []).map(function (e) {
    return {
      code: String(e.code || e.id || e.name),
      name: e.name
    };
  }) : kind === "partner" ? readPartnerList().filter(function (p) {
    return !p.stopped;
  }).map(function (p) {
    return {
      code: String(p.code || p.id),
      name: p.name
    };
  }) : readItemList().filter(function (x) {
    return !nmItemStopped(x);
  }).map(function (x) {
    return {
      code: String(x.code || x.id),
      name: x.name
    };
  });
}
function NmMcSearchBox(_ref37) {
  var kind = _ref37.kind,
    value = _ref37.value,
    placeholder = _ref37.placeholder,
    onPick = _ref37.onPick,
    onPickMany = _ref37.onPickMany,
    bad = _ref37.bad,
    search = _ref37.search;
  var _React$useState37 = React.useState(""),
    _React$useState38 = _slicedToArray(_React$useState37, 2),
    q = _React$useState38[0],
    setQ = _React$useState38[1];
  var _React$useState39 = React.useState(false),
    _React$useState40 = _slicedToArray(_React$useState39, 2),
    edit = _React$useState40[0],
    setEdit = _React$useState40[1];
  var has = value && (value.code || value.name);
  var go = function go() {
    var t = q.trim();
    var src = nmMcSrc(kind);
    var byCode = t ? src.filter(function (r) {
      return r.code === t;
    }) : [];
    var byName = t ? src.filter(function (r) {
      return r.name === t;
    }) : [];
    var one = byCode.length === 1 ? byCode[0] : !byCode.length && byName.length === 1 ? byName[0] : null;
    if (one) {
      onPick(one);
      setQ("");
      setEdit(false);
      return;
    }
    search(kind, function (rows) {
      if (!rows || !rows.length) return;
      if (rows.length > 1 && onPickMany) onPickMany(rows);else onPick(rows[0]);
      setQ("");
      setEdit(false);
    }, t);
  };
  return React.createElement("span", {
    className: "mc-pick mc-sbox" + (bad ? " is-bad" : "")
  }, has && !edit ? React.createElement("button", {
    type: "button",
    className: "mc-pick-val",
    onClick: function onClick() {
      setEdit(true);
      setQ("");
    }
  }, value.code ? React.createElement("em", null, value.code) : null, value.name) : React.createElement("input", {
    autoFocus: edit,
    value: q,
    placeholder: placeholder,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    onBlur: function onBlur() {
      if (!q) setEdit(false);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter" && !e.nativeEvent.isComposing) {
        e.preventDefault();
        e.stopPropagation();
        go();
      } else if (e.key === "Escape" && edit) {
        e.stopPropagation();
        setEdit(false);
      }
    }
  }), React.createElement("button", {
    type: "button",
    className: "mc-sbox-mag",
    title: "\uAC80\uC0C9",
    "aria-label": "\uAC80\uC0C9",
    onMouseDown: function onMouseDown(e) {
      return e.preventDefault();
    },
    onClick: go
  }, React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "15",
    height: "15",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), React.createElement("path", {
    d: "M20 20l-3.5-3.5"
  }))));
}
function NmMcPickList(_ref38) {
  var kind = _ref38.kind,
    value = _ref38.value,
    placeholder = _ref38.placeholder,
    onPick = _ref38.onPick,
    bad = _ref38.bad;
  var _React$useState41 = React.useState(""),
    _React$useState42 = _slicedToArray(_React$useState41, 2),
    q = _React$useState42[0],
    setQ = _React$useState42[1];
  var _React$useState43 = React.useState(false),
    _React$useState44 = _slicedToArray(_React$useState43, 2),
    open = _React$useState44[0],
    setOpen = _React$useState44[1];
  var _React$useState45 = React.useState(0),
    _React$useState46 = _slicedToArray(_React$useState45, 2),
    hi = _React$useState46[0],
    setHi = _React$useState46[1];
  var src = kind === "employee" ? (typeof nmEmployees === "function" ? nmEmployees() || [] : []).map(function (e) {
    return {
      code: String(e.code || e.id || e.name),
      name: e.name,
      sub: e.dept || ""
    };
  }) : kind === "partner" ? readPartnerList().filter(function (p) {
    return !p.stopped;
  }).map(function (p) {
    return {
      code: String(p.code || p.id),
      name: p.name,
      sub: p.ceo || p.phone || ""
    };
  }) : readItemList().filter(function (x) {
    return !nmItemStopped(x);
  }).map(function (x) {
    return {
      code: String(x.code || x.id),
      name: x.name,
      sub: [x.spec, x.unit].filter(Boolean).join(" · ")
    };
  });
  var s = q.trim().toLowerCase();
  var rows = open ? src.filter(function (r) {
    return !s || r.name.toLowerCase().includes(s) || r.code.toLowerCase().includes(s);
  }).slice(0, 80) : [];
  var pick = function pick(r) {
    onPick(r);
    setOpen(false);
    setQ("");
  };
  return React.createElement("span", {
    className: "mc-pick" + (bad ? " is-bad" : "")
  }, value && value.code && !open ? React.createElement("button", {
    type: "button",
    className: "mc-pick-val",
    onClick: function onClick() {
      setOpen(true);
      setQ(value.name || "");
    }
  }, React.createElement("em", null, value.code), value.name) : React.createElement("input", {
    autoFocus: open,
    value: q,
    placeholder: value && value.name ? value.name : placeholder,
    onFocus: function onFocus() {
      return setOpen(true);
    },
    onChange: function onChange(e) {
      setQ(e.target.value);
      setOpen(true);
      setHi(0);
    },
    onBlur: function onBlur() {
      return setTimeout(function () {
        return setOpen(false);
      }, 150);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHi(function (h) {
          return Math.min(rows.length - 1, h + 1);
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHi(function (h) {
          return Math.max(0, h - 1);
        });
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (rows[hi]) pick(rows[hi]);
      } else if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
      }
    }
  }), open && rows.length ? React.createElement("span", {
    className: "mc-pick-list"
  }, rows.map(function (r, i) {
    return React.createElement("button", {
      key: r.code + i,
      type: "button",
      className: i === hi ? "is-hi" : "",
      onMouseDown: function onMouseDown(e) {
        e.preventDefault();
        pick(r);
      },
      onMouseEnter: function onMouseEnter() {
        return setHi(i);
      }
    }, React.createElement("em", null, r.code), React.createElement("b", null, r.name), React.createElement("i", null, r.sub));
  })) : null);
}
function nmMacroNorm(m) {
  var d = JSON.parse(JSON.stringify(m));
  d.conds = nmMacroConds(d).map(function (c) {
    return Object.assign({}, c);
  });
  delete d.cond;
  d.acts = nmMacroActs(d);
  d.trigger = nmMacroTrigger(d);
  delete d.mode;
  return d;
}
var NM_MACRO_EFIELDS = [["dept", "부서"], ["phone", "전화번호"], ["mobile", "휴대전화"], ["email", "이메일"], ["code", "사원코드"], ["name", "사원명"]];
function nmMasterFields(kind) {
  var base = kind === "partner" ? NM_MACRO_PFIELDS : kind === "employee" ? NM_MACRO_EFIELDS : NM_MACRO_IFIELDS;
  var ns = kind === "partner" ? "nonamed.partner" : kind === "employee" ? "nonamed.employee" : "nonamed.item";
  var meta = {};
  try {
    meta = JSON.parse(localStorage.getItem(ns + ".fldMeta.v1")) || {};
  } catch (e) {}
  var extra = [];
  [["xt", "문자형"], ["xn", "숫자형"], ["xs", "그룹형"], ["xd", "일자형"]].forEach(function (_ref39) {
    var _ref40 = _slicedToArray(_ref39, 2),
      p = _ref40[0],
      l = _ref40[1];
    for (var n = 1; n <= 10; n++) {
      var m = meta[p + n];
      if (m) extra.push([l + n, m.label || l + n]);
    }
  });
  var seen = new Set(base.map(function (x) {
    return x[0];
  }));
  return [].concat(_toConsumableArray(base), _toConsumableArray(extra.filter(function (x) {
    return !seen.has(x[0]);
  })));
}
function nmMacroCondBase(field) {
  if (field === "partner" || /^pf:/.test(field)) return "partner";
  if (field === "weekday" || field === "monthday" || field === "date") return "date";
  if (field === "mgr" || /^ef:/.test(field)) return "mgr";
  if (field === "item" || /^itf:/.test(field)) return "item";
  return field;
}
function nmMacroCondBases(targets) {
  if (targets && targets.cash) return [["date", "거래일자"]].concat(_toConsumableArray(targets.map(function (t) {
    return [(t.line ? "line:" : "hdr:") + t.key, t.label];
  })));
  return [["partner", "거래처"], ["date", "거래일자"], ["mgr", "담당자"], ["status", "상태(완료·주문)"], ["item", "품목"], ["line:qty", "수량"], ["line:price", "단가"], ["line:memo", "메모"]].concat(_toConsumableArray((targets || []).map(function (t) {
    return [(t.line ? "line:" : "hdr:") + t.key, t.line ? "품목 줄의 " + t.label : t.label];
  })));
}
function nmMacroCondSubs(base) {
  if (base === "partner") return [["partner", "거래처"]].concat(_toConsumableArray(nmMasterFields("partner").filter(function (x) {
    return !/^(name|code)$/.test(x[0]);
  }).map(function (_ref41) {
    var _ref42 = _slicedToArray(_ref41, 2),
      k = _ref42[0],
      l = _ref42[1];
    return ["pf:" + k, "거래처의 " + l];
  })));
  if (base === "date") return [["weekday", "요일"], ["monthday", "매월 며칠"], ["date", "날짜"]];
  if (base === "mgr") return [["mgr", "담당자 이름"]].concat(_toConsumableArray(nmMasterFields("employee").filter(function (x) {
    return x[0] !== "name";
  }).map(function (_ref43) {
    var _ref44 = _slicedToArray(_ref43, 2),
      k = _ref44[0],
      l = _ref44[1];
    return ["ef:" + k, "담당자의 " + l];
  })));
  if (base === "item") return [["item", "품목"]].concat(_toConsumableArray(nmMasterFields("item").filter(function (x) {
    return !/^(name|code)$/.test(x[0]);
  }).map(function (_ref45) {
    var _ref46 = _slicedToArray(_ref45, 2),
      k = _ref46[0],
      l = _ref46[1];
    return ["itf:" + k, "품목의 " + l];
  })));
  return [];
}
function nmMacroCondFields(targets) {
  if (targets && targets.cash) return [["weekday", "거래일자 · 요일"], ["monthday", "거래일자 · 매월 며칠"], ["date", "거래일자 · 날짜"]].concat(_toConsumableArray(targets.map(function (t) {
    return [(t.line ? "line:" : "hdr:") + t.key, t.label];
  })));
  return [["partner", "거래처"], ["item", "품목 (품목 줄)"], ["line:qty", "품목 줄의 수량"], ["line:price", "품목 줄의 단가"], ["line:memo", "품목 줄의 메모"], ["weekday", "거래일자 · 요일"], ["monthday", "거래일자 · 매월 며칠"], ["date", "거래일자 · 날짜"], ["mgr", "담당자"], ["status", "상태(완료·주문)"]].concat(_toConsumableArray((targets || []).map(function (t) {
    return [(t.line ? "line:" : "hdr:") + t.key, t.line ? "품목 줄의 " + t.label : t.label];
  })), _toConsumableArray(nmMacroCondSubs("partner").slice(1)), _toConsumableArray(nmMacroCondSubs("mgr").slice(1)), _toConsumableArray(nmMacroCondSubs("item").slice(1)));
}
function nmMacroNewCondBase(base, targets) {
  return nmMacroNewCond(base === "date" ? "weekday" : base, targets);
}
function nmMacroNewCond(field, targets) {
  if (field === "partner" || field === "item") return {
    field: field,
    code: "",
    name: ""
  };
  if (field === "weekday") return {
    field: field,
    days: []
  };
  if (field === "monthday") return {
    field: field,
    day: "1"
  };
  if (field === "date") return {
    field: field,
    value: ""
  };
  if (field === "status") return {
    field: field,
    value: "주문"
  };
  var o = nmMacroCondFields(targets).find(function (x) {
    return x[0] === field;
  });
  return {
    field: field,
    label: o ? o[1] : field,
    op: "=",
    value: ""
  };
}
function NmMcCond(_ref47) {
  var c = _ref47.c,
    targets = _ref47.targets,
    _onChange = _ref47.onChange,
    onDel = _ref47.onDel,
    onPicker = _ref47.onPicker;
  var set = function set(p) {
    return _onChange(Object.assign({}, c, p));
  };
  var o = nmMacroCondFields(targets).find(function (x) {
    return x[0] === c.field;
  });
  var lab = c.field === "weekday" ? "요일" : c.field === "monthday" ? "매월" : c.field === "date" ? "거래일자" : c.field === "status" ? "상태" : o ? o[1] : c.label || c.field;
  var emps = c.field === "mgr" && typeof nmEmployees === "function" ? nmEmployees() || [] : [];
  return React.createElement("div", {
    className: "mc-cond"
  }, function () {
    var base = nmMacroCondBase(c.field);
    var bl = (nmMacroCondBases(targets).find(function (x) {
      return x[0] === base;
    }) || [0, lab])[1];
    var subs = nmMacroCondSubs(base);
    return React.createElement(React.Fragment, null, React.createElement("span", {
      className: "mc-chip"
    }, bl.replace(/ \(품목 줄\)$/, "")), subs.length ? React.createElement("select", {
      className: "mc-subsel",
      value: c.field,
      onChange: function onChange(e) {
        return _onChange(nmMacroNewCond(e.target.value, targets));
      }
    }, subs.map(function (o) {
      return React.createElement("option", {
        key: o[0],
        value: o[0]
      }, o[1]);
    })) : null);
  }(), c.field === "item" || c.field === "partner" ? function () {
    var cs = nmMacroCodes(c),
      ns = nmMacroNames(c);
    var put = function put(rows) {
      var codes = cs.slice(),
        names = cs.map(function (x, i) {
          return ns[i] || x;
        });
      rows.forEach(function (r) {
        var k = String(r.code);
        if (!codes.includes(k)) {
          codes.push(k);
          names.push(r.name || k);
        }
      });
      set({
        code: codes.length === 1 ? codes[0] : "",
        name: codes.length === 1 ? names[0] : "",
        codes: codes,
        names: names,
        ambiguous: undefined
      });
    };
    var drop = function drop(i) {
      var codes = cs.filter(function (_, j) {
          return j !== i;
        }),
        names = cs.map(function (x, j) {
          return ns[j] || x;
        }).filter(function (_, j) {
          return j !== i;
        });
      set({
        code: codes.length === 1 ? codes[0] : "",
        name: codes.length === 1 ? names[0] : "",
        codes: codes,
        names: names
      });
    };
    return React.createElement(React.Fragment, null, React.createElement("span", {
      className: "mc-eq"
    }, "="), React.createElement("span", {
      className: "mc-multi" + (cs.length ? "" : " is-bad")
    }, cs.map(function (code, i) {
      return React.createElement("span", {
        key: code,
        className: "mc-tag"
      }, React.createElement("em", null, code), ns[i] || "", React.createElement("button", {
        type: "button",
        "aria-label": "\uBE7C\uAE30",
        onClick: function onClick() {
          return drop(i);
        }
      }, "\u2715"));
    }), React.createElement(NmMcPick, {
      kind: c.field === "item" ? "item" : "partner",
      placeholder: cs.length ? "" : c.field === "item" ? "품목" : "거래처",
      value: null,
      onPick: function onPick(r) {
        return put([r]);
      },
      onPickMany: function onPickMany(rows) {
        return put(rows);
      }
    })));
  }() : c.field === "weekday" ? React.createElement("span", {
    className: "mc-days"
  }, [1, 2, 3, 4, 5, 6, 0].map(function (dn) {
    return React.createElement("button", {
      key: dn,
      type: "button",
      className: (c.days || []).includes(dn) ? "is-on" : "",
      onClick: function onClick() {
        return set({
          days: (c.days || []).includes(dn) ? c.days.filter(function (x) {
            return x !== dn;
          }) : [].concat(_toConsumableArray(c.days || []), [dn])
        });
      }
    }, NM_WD[dn]);
  }), React.createElement("button", {
    type: "button",
    className: "mc-days-q",
    onClick: function onClick() {
      return set({
        days: [1, 2, 3, 4, 5]
      });
    }
  }, "\uD3C9\uC77C"), React.createElement("button", {
    type: "button",
    className: "mc-days-q",
    onClick: function onClick() {
      return set({
        days: [6, 0]
      });
    }
  }, "\uC8FC\uB9D0")) : c.field === "monthday" ? React.createElement("select", {
    value: c.day || "1",
    onChange: function onChange(e) {
      return set({
        day: e.target.value
      });
    }
  }, Array.from({
    length: 31
  }, function (_, i) {
    return String(i + 1);
  }).map(function (n) {
    return React.createElement("option", {
      key: n,
      value: n
    }, n, "\uC77C");
  }), React.createElement("option", {
    value: "\uB9D0\uC77C"
  }, "\uB9D0\uC77C")) : c.field === "date" ? React.createElement(React.Fragment, null, React.createElement("span", {
    className: "mc-eq"
  }, "="), React.createElement(NmDate, {
    className: "mc-date",
    value: c.value || "",
    onChange: function onChange(e) {
      return set({
        value: e.target.value
      });
    }
  })) : c.field === "status" ? React.createElement("span", {
    className: "seg seg-sm mc-seg"
  }, ["완료", "주문"].map(function (v) {
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "seg-item" + (c.value === v ? " is-on" : ""),
      onClick: function onClick() {
        return set({
          value: v
        });
      }
    }, v);
  })) : function () {
    var tt = (targets || []).find(function (t) {
      return (t.line ? "line:" : "hdr:") + t.key === c.field;
    });
    return tt && tt.options;
  }() ? function () {
    var tt = (targets || []).find(function (t) {
      return (t.line ? "line:" : "hdr:") + t.key === c.field;
    });
    return React.createElement(React.Fragment, null, React.createElement("span", {
      className: "mc-eq"
    }, "="), React.createElement("span", {
      className: "seg seg-sm mc-seg"
    }, tt.options.map(function (v) {
      return React.createElement("button", {
        key: v,
        type: "button",
        className: "seg-item" + (c.value === v ? " is-on" : ""),
        onClick: function onClick() {
          return set({
            value: v,
            op: "="
          });
        }
      }, v);
    })));
  }() : React.createElement(React.Fragment, null, React.createElement("select", {
    className: "mc-op",
    value: c.op || "=",
    onChange: function onChange(e) {
      return set({
        op: e.target.value
      });
    }
  }, ["=", "포함", "아님", "비어 있음"].map(function (x) {
    return React.createElement("option", {
      key: x,
      value: x
    }, x);
  })), c.op === "비어 있음" ? null : React.createElement("input", {
    className: "mc-cval",
    value: c.value || "",
    placeholder: "",
    list: emps.length ? "mc-emps" : undefined,
    onChange: function onChange(e) {
      return set({
        value: e.target.value
      });
    }
  }), emps.length ? React.createElement("datalist", {
    id: "mc-emps"
  }, emps.map(function (e) {
    return React.createElement("option", {
      key: e.code || e.name,
      value: e.name
    });
  })) : null), React.createElement("button", {
    type: "button",
    className: "mc-del",
    "aria-label": "\uC870\uAC74 \uC0AD\uC81C",
    onClick: onDel
  }, "\u2715"));
}
var NM_MACRO_HOWS = [["default", "기본설정"], ["keep", "기존값 유지"], ["text", "직접 입력"], ["info", "정보 불러오기"], ["calc", "계산식"], ["last", "최신 전표 내용"], ["attr", "속성"]];
var NM_MACRO_IFIELDS = [["name", "품목명"], ["code", "품목코드"], ["spec", "규격"], ["unit", "단위"], ["price", "판매가"], ["cost", "매입가"], ["tax", "과세구분"], ["barcode", "바코드"], ["grp1", "그룹1"], ["grp2", "그룹2"], ["note", "메모"]];
function nmMacroTargetLists(targets, lineTargets, cash) {
  if (cash) return {
    cash: true,
    head: [{
      key: "date",
      label: "거래일자"
    }].concat(_toConsumableArray((targets || []).map(function (t) {
      return {
        key: "hdr:" + t.key,
        label: t.label
      };
    }))),
    line: (lineTargets || []).filter(function (t) {
      return t.act !== false;
    }).map(function (t) {
      return {
        key: "line:" + t.key,
        label: t.label,
        num: t.num,
        options: t.options
      };
    })
  };
  var head = [{
    key: "date",
    label: "거래일자"
  }, {
    key: "mgr",
    label: "담당자"
  }, {
    key: "status",
    label: "상태"
  }].concat(_toConsumableArray((targets || []).map(function (t) {
    return {
      key: "hdr:" + t.key,
      label: t.label
    };
  })));
  var line = (lineTargets || [{
    key: "qty",
    label: "수량"
  }, {
    key: "price",
    label: "단가"
  }, {
    key: "supply",
    label: "공급가액"
  }, {
    key: "vat",
    label: "부가세"
  }, {
    key: "spec",
    label: "규격"
  }, {
    key: "unit",
    label: "단위"
  }, {
    key: "memo",
    label: "메모"
  }]).map(function (t) {
    return {
      key: "line:" + t.key,
      label: t.label,
      num: t.num
    };
  });
  return {
    head: head,
    line: line
  };
}
function nmMacroHowsFor(target) {
  if (target === "mgr") return [["default", "기본설정"], ["keep", "기존값 유지"], ["text", "담당자 선택"], ["last", "최신 전표 내용"], ["attr", "속성"]];
  return NM_MACRO_HOWS;
}
function NmMcSrc(_ref48) {
  var value = _ref48.value,
    _onChange2 = _ref48.onChange,
    line = _ref48.line;
  var v = value || "";
  var tb = v === "today" ? "today" : v.split(":")[0] || "";
  var key = v.indexOf(":") > 0 ? v.slice(v.indexOf(":") + 1) : "";
  var tables = [["partner", "거래처"]].concat(_toConsumableArray(line ? [["item", "품목"]] : []), [["employee", "담당자"], ["today", "오늘 날짜"]]);
  return React.createElement(React.Fragment, null, React.createElement("select", {
    className: tb ? "" : "is-bad",
    value: tb,
    onChange: function onChange(e) {
      var t = e.target.value;
      _onChange2(t === "today" ? "today" : t ? t + ":" : "");
    }
  }, React.createElement("option", {
    value: ""
  }, "\uBD88\uB7EC\uC62C \uC815\uBCF4"), tables.map(function (_ref49) {
    var _ref50 = _slicedToArray(_ref49, 2),
      k = _ref50[0],
      l = _ref50[1];
    return React.createElement("option", {
      key: k,
      value: k
    }, l);
  })), tb && tb !== "today" ? React.createElement("select", {
    className: key ? "" : "is-bad",
    value: key,
    onChange: function onChange(e) {
      return _onChange2(tb + ":" + e.target.value);
    }
  }, React.createElement("option", {
    value: ""
  }, "\uBD88\uB7EC\uC62C \uB0B4\uC6A9"), nmMasterFields(tb).map(function (_ref51) {
    var _ref52 = _slicedToArray(_ref51, 2),
      k = _ref52[0],
      l = _ref52[1];
    return React.createElement("option", {
      key: k,
      value: k
    }, l);
  })) : null);
}
function nmMcSrcOk(v) {
  return v === "today" || /^[a-z]+:.+/.test(String(v || ""));
}
function NmMcTarget(_ref53) {
  var value = _ref53.value,
    tl = _ref53.tl,
    onPick = _ref53.onPick;
  return React.createElement("select", {
    value: value || "",
    onChange: function onChange(e) {
      return onPick(e.target.value);
    }
  }, React.createElement("option", {
    value: ""
  }, "\uBC14\uAFC0 \uCE78"), React.createElement("optgroup", {
    label: "\uC704\uCABD \uCE78"
  }, tl.head.map(function (o) {
    return React.createElement("option", {
      key: o.key,
      value: o.key
    }, o.label);
  })), tl.cash ? null : React.createElement("optgroup", {
    label: "\uD488\uBAA9"
  }, React.createElement("option", {
    value: "item"
  }, "\uD488\uBAA9")), React.createElement("optgroup", {
    label: tl.cash ? "줄 (입력한 줄마다)" : "품목 줄 (품목 있는 줄마다)"
  }, tl.line.map(function (o) {
    return React.createElement("option", {
      key: o.key,
      value: o.key
    }, o.label);
  })));
}
function nmMcRetarget(a, key, tl) {
  if (key === "item") return a.type === "items" ? a : {
    type: "items",
    items: [{
      code: "",
      name: "",
      qty: "1",
      price: ""
    }]
  };
  var o = [].concat(_toConsumableArray(tl.head), _toConsumableArray(tl.line)).find(function (x) {
    return x.key === key;
  });
  var base = a.type === "items" ? {
    type: "set",
    how: "info",
    src: ""
  } : Object.assign({}, a);
  base.target = key;
  base.targetLabel = o ? o.label : "";
  if (key === "mgr" && !nmMacroHowsFor("mgr").some(function (h) {
    return h[0] === base.how;
  })) base.how = "text";
  return base;
}
function NmMcSet(_ref54) {
  var a = _ref54.a,
    tl = _ref54.tl,
    onChange = _ref54.onChange;
  var set = function set(p) {
    return onChange(Object.assign({}, a, p));
  };
  var isLine = /^line:/.test(a.target || "");
  var all = [].concat(_toConsumableArray(tl.head), _toConsumableArray(tl.line));
  var tok = isLine ? [].concat(_toConsumableArray(tl.line), _toConsumableArray(tl.head)) : tl.head;
  var vars = [].concat(_toConsumableArray(tok.map(function (t) {
    return t.label;
  })), ["수량합계", "공급가합계", "부가세합계", "합계"]);
  var at = a.attr || {};
  var hint = {
    default: isLine ? "단가=품목 기본단가 · 부가세=공급가×세율 · 수량=1 · 규격·단위=품목 값" : "거래일자=오늘 · 상태=완료 · 그 밖의 칸=빈칸(칸 기본값이 있으면 그 값)",
    keep: "지금 들어 있는 값을 그대로 두고, 아래쪽 매크로가 이 칸을 바꾸지 못하게 합니다",
    last: isLine ? "마지막으로 작성한 전표에서 같은 품목 줄의 값" : "마지막으로 작성한 전표의 같은 칸 값"
  };
  return React.createElement("div", {
    className: "mc-set"
  }, React.createElement("div", {
    className: "mc-fill"
  }, React.createElement(NmMcTarget, {
    value: a.target,
    tl: tl,
    onPick: function onPick(k) {
      return onChange(nmMcRetarget(a, k, tl));
    }
  }), React.createElement("span", {
    className: "mc-arrow"
  }, "\u2190"), React.createElement("select", {
    value: a.how || "text",
    onChange: function onChange(e) {
      return set({
        how: e.target.value,
        attr: a.target === "mgr" && e.target.value === "attr" ? {
          kind: "prop"
        } : a.attr
      });
    }
  }, nmMacroHowsFor(a.target).map(function (_ref55) {
    var _ref56 = _slicedToArray(_ref55, 2),
      k = _ref56[0],
      l = _ref56[1];
    return React.createElement("option", {
      key: k,
      value: k
    }, l);
  })), a.how === "text" && a.target === "mgr" ? React.createElement(NmMcPick, {
    kind: "employee",
    bad: !a.value,
    placeholder: "\uB2F4\uB2F9\uC790",
    value: {
      code: a.code || "",
      name: a.value || ""
    },
    onPick: function onPick(r) {
      return set({
        value: r.name,
        code: r.code
      });
    }
  }) : null, a.how === "text" && a.target === "status" ? React.createElement("span", {
    className: "seg seg-sm mc-seg"
  }, ["완료", "주문"].map(function (v) {
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "seg-item" + (a.value === v ? " is-on" : ""),
      onClick: function onClick() {
        return set({
          value: v
        });
      }
    }, v);
  })) : null, a.how === "text" && a.target === "date" ? React.createElement(NmDate, {
    className: "mc-date",
    value: a.value || "",
    onChange: function onChange(e) {
      return set({
        value: e.target.value
      });
    }
  }) : null, a.how === "text" && !["mgr", "status", "date"].includes(a.target) ? (all.find(function (x) {
    return x.key === a.target;
  }) || {}).options ? React.createElement("select", {
    className: a.value ? "" : "is-bad",
    value: a.value || "",
    onChange: function onChange(e) {
      return set({
        value: e.target.value
      });
    }
  }, React.createElement("option", {
    value: ""
  }, "\uC120\uD0DD"), (all.find(function (x) {
    return x.key === a.target;
  }) || {}).options.map(function (v) {
    return React.createElement("option", {
      key: v,
      value: v
    }, v);
  })) : React.createElement("input", {
    value: a.value || "",
    placeholder: "",
    onChange: function onChange(e) {
      return set({
        value: e.target.value
      });
    }
  }) : null, a.how === "info" ? React.createElement(NmMcSrc, {
    value: a.src,
    line: isLine,
    onChange: function onChange(v) {
      return set({
        src: v
      });
    }
  }) : null, a.how === "calc" ? React.createElement("input", {
    className: "mc-formula",
    value: a.formula || "",
    placeholder: "",
    onChange: function onChange(e) {
      return set({
        formula: e.target.value
      });
    }
  }) : null, a.how === "attr" ? React.createElement("select", {
    value: at.kind || "round",
    onChange: function onChange(e) {
      return set({
        attr: Object.assign({}, at, {
          kind: e.target.value
        })
      });
    }
  }, a.target === "mgr" ? React.createElement("option", {
    value: "prop"
  }, "\uCE78 \uC18D\uC131(\uD544\uC218\xB7\uC7A0\uAE08\xB7\uC228\uAE40)") : React.createElement(React.Fragment, null, React.createElement("option", {
    value: "round"
  }, "\uC22B\uC790 \uB05D\uC804\xB7\uC790\uB9BF\uC218"), React.createElement("option", {
    value: "prop"
  }, "\uCE78 \uC18D\uC131(\uD544\uC218\xB7\uC7A0\uAE08\xB7\uC228\uAE40)"), React.createElement("option", {
    value: "value"
  }, "\uD488\uBAA9\xB7\uAC70\uB798\uCC98 \uC18D\uC131\uAC12"))) : null), a.how === "calc" ? React.createElement("div", {
    className: "mc-toks"
  }, vars.map(function (v) {
    return React.createElement("button", {
      key: v,
      type: "button",
      onClick: function onClick() {
        return set({
          formula: (a.formula || "") + "{" + v + "}"
        });
      }
    }, v);
  }), ["+", "-", "*", "/", "(", ")"].map(function (o) {
    return React.createElement("button", {
      key: o,
      type: "button",
      className: "is-op",
      onClick: function onClick() {
        return set({
          formula: (a.formula || "") + o
        });
      }
    }, o);
  }), a.formula && nmMacroCalc(a.formula, Object.fromEntries(vars.map(function (v) {
    return [v, 1];
  }))) == null ? React.createElement("em", {
    className: "mc-bad"
  }, "\uACC4\uC0B0\uC2DD\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694") : null) : null, a.how === "attr" && (at.kind || "round") === "round" ? React.createElement("div", {
    className: "mc-fill mc-sub2"
  }, React.createElement("select", {
    value: at.step || "1",
    onChange: function onChange(e) {
      return set({
        attr: Object.assign({}, at, {
          kind: "round",
          step: e.target.value
        })
      });
    }
  }, [["0.001", "소수 셋째 자리"], ["0.01", "소수 둘째 자리"], ["0.1", "소수 첫째 자리"], ["1", "1원 단위(정수)"], ["10", "10원 단위"], ["100", "100원 단위"], ["1000", "1,000원 단위"]].map(function (_ref57) {
    var _ref58 = _slicedToArray(_ref57, 2),
      v = _ref58[0],
      l = _ref58[1];
    return React.createElement("option", {
      key: v,
      value: v
    }, l);
  })), React.createElement("div", {
    className: "seg seg-sm mc-seg"
  }, ["절사", "반올림", "올림"].map(function (md) {
    return React.createElement("button", {
      key: md,
      type: "button",
      className: "seg-item" + ((at.mode || "절사") === md ? " is-on" : ""),
      onClick: function onClick() {
        return set({
          attr: Object.assign({}, at, {
            kind: "round",
            mode: md
          })
        });
      }
    }, md);
  }))) : null, a.how === "attr" && at.kind === "prop" ? React.createElement("div", {
    className: "mc-fill mc-sub2"
  }, React.createElement("label", {
    className: "mc-chk"
  }, React.createElement("input", {
    type: "checkbox",
    checked: !!at.req,
    onChange: function onChange(e) {
      return set({
        attr: Object.assign({}, at, {
          req: e.target.checked
        })
      });
    }
  }), " \uD544\uC218 \uC785\uB825"), React.createElement("label", {
    className: "mc-chk"
  }, React.createElement("input", {
    type: "checkbox",
    checked: !!at.lock,
    onChange: function onChange(e) {
      return set({
        attr: Object.assign({}, at, {
          lock: e.target.checked
        })
      });
    }
  }), " \uC218\uC815 \uC7A0\uAE08"), !isLine ? React.createElement("label", {
    className: "mc-chk"
  }, React.createElement("input", {
    type: "checkbox",
    checked: !!at.hide,
    onChange: function onChange(e) {
      return set({
        attr: Object.assign({}, at, {
          hide: e.target.checked
        })
      });
    }
  }), " \uC228\uAE40") : null) : null, a.how === "attr" && at.kind === "value" ? React.createElement("div", {
    className: "mc-fill mc-sub2"
  }, React.createElement(NmMcSrc, {
    value: at.src,
    line: isLine,
    onChange: function onChange(v) {
      return set({
        attr: Object.assign({}, at, {
          kind: "value",
          src: v
        })
      });
    }
  })) : null);
}
function NmMacroModal(_ref59) {
  var kind = _ref59.kind,
    targets = _ref59.targets,
    lineTargets = _ref59.lineTargets,
    onRun = _ref59.onRun,
    onClose = _ref59.onClose,
    Picker = _ref59.Picker,
    pickers = _ref59.pickers;
  var list = useNmMacros();
  var mine = list.filter(function (m) {
    return nmMacroFor(m, kind);
  });
  var _React$useState47 = React.useState(function () {
      return mine[0] && mine[0].id || null;
    }),
    _React$useState48 = _slicedToArray(_React$useState47, 2),
    selId = _React$useState48[0],
    setSelId = _React$useState48[1];
  var _React$useState49 = React.useState(function () {
      return mine[0] ? nmMacroNorm(mine[0]) : null;
    }),
    _React$useState50 = _slicedToArray(_React$useState49, 2),
    draft = _React$useState50[0],
    setDraft = _React$useState50[1];
  var _React$useState51 = React.useState(""),
    _React$useState52 = _slicedToArray(_React$useState51, 2),
    talk = _React$useState52[0],
    setTalk = _React$useState52[1];
  var _React$useState53 = React.useState(false),
    _React$useState54 = _slicedToArray(_React$useState53, 2),
    busy = _React$useState54[0],
    setBusy = _React$useState54[1];
  var _React$useState55 = React.useState([]),
    _React$useState56 = _slicedToArray(_React$useState55, 2),
    notes = _React$useState56[0],
    setNotes = _React$useState56[1];
  var _React$useState57 = React.useState(""),
    _React$useState58 = _slicedToArray(_React$useState57, 2),
    err = _React$useState58[0],
    setErr = _React$useState58[1];
  var _React$useState59 = React.useState(null),
    _React$useState60 = _slicedToArray(_React$useState59, 2),
    dragOver = _React$useState60[0],
    setDragOver = _React$useState60[1];
  var _React$useState61 = React.useState(null),
    _React$useState62 = _slicedToArray(_React$useState61, 2),
    pk = _React$useState62[0],
    setPk = _React$useState62[1];
  var pkRef = React.useRef(null);
  pkRef.current = pk;
  var openPick = function openPick(field, done, q) {
    return setPk({
      kind: field === "item" ? "item" : field === "employee" ? "employee" : "partner",
      done: done,
      q: q || ""
    });
  };
  var dragId = React.useRef(null);
  React.useEffect(function () {
    var fn = function fn(e) {
      if (e.key === "Escape") {
        if (pkRef.current || document.querySelector(".nmdlg-root")) return;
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
  var blank = function blank() {
    return {
      id: "",
      name: "새 매크로",
      scope: kind,
      trigger: "auto",
      conds: [],
      acts: []
    };
  };
  var select = function select(m) {
    setSelId(m.id);
    setDraft(nmMacroNorm(m));
    setNotes([]);
    setErr("");
  };
  var talkRef = React.useRef(null);
  var startNew = function startNew() {
    setSelId(null);
    setDraft(blank());
    setNotes([]);
    setErr("");
    setTalk("");
    setTimeout(function () {
      if (talkRef.current) talkRef.current.focus();
    }, 0);
  };
  var ask = function () {
    var _ask = _asyncToGenerator(_regenerator().m(function _callee2() {
      var t, items, out;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            t = talk.trim();
            if (!(!t || busy)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            setBusy(true);
            setErr("");
            items = readItemList().filter(function (x) {
              return !nmItemStopped(x);
            }).map(function (x) {
              return {
                code: String(x.code || x.id),
                name: x.name
              };
            });
            _context2.n = 2;
            return nmMacroParse(t, {
              kind: kind,
              targets: targets,
              items: items
            });
          case 2:
            out = _context2.v;
            setBusy(false);
            setSelId(null);
            setDraft(nmMacroNorm(out.macro));
            setNotes(out.notes || []);
          case 3:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    function ask() {
      return _ask.apply(this, arguments);
    }
    return ask;
  }();
  var upd = function upd(fn) {
    return setDraft(function (d) {
      var n = JSON.parse(JSON.stringify(d));
      fn(n);
      return n;
    });
  };
  var problems = function problems(d) {
    if (!d) return "";
    var _iterator4 = _createForOfIteratorHelper(d.conds || []),
      _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
        var c = _step4.value;
        if ((c.field === "partner" || c.field === "item") && !nmMacroCodes(c).length) return "조건의 " + (c.field === "item" ? "품목" : "거래처") + "를 골라 주세요";
        if (c.field === "weekday" && !(c.days || []).length) return "요일을 하나 이상 골라 주세요";
        if (c.field === "monthday" && !c.day) return "며칠인지 골라 주세요";
        if ((c.field === "date" || c.field === "status") && !c.value) return "조건 값을 넣어 주세요";
        if ((c.field === "mgr" || /^(hdr|pf):/.test(c.field)) && !c.value && c.op !== "비어 있음") return "'" + (c.label || "조건") + "' 값을 넣어 주세요";
      }
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
    var _iterator5 = _createForOfIteratorHelper(d.acts || []),
      _step5;
    try {
      var _loop3 = function _loop3() {
          var a = _step5.value;
          if (a.type === "items" && (a.items || []).some(function (x) {
            return !x.code;
          })) return {
            v: "코드가 없는 품목을 골라 주세요"
          };
          if (a.type === "items" && !(a.items || []).length) return {
            v: "넣을 품목을 골라 주세요"
          };
          if (a.type === "fill" && !a.target) return {
            v: "채울 칸을 골라 주세요"
          };
          if (a.type === "set" && !a.target) return {
            v: "바꿀 칸을 골라 주세요"
          };
          if (a.type === "set" && a.how === "text" && (a.target === "mgr" || a.target === "status") && !a.value) return {
            v: (a.target === "mgr" ? "담당자" : "상태") + "를 골라 주세요"
          };
          if (a.type === "set" && a.how === "info" && !nmMcSrcOk(a.src)) return {
            v: "불러올 정보를 골라 주세요"
          };
          if (a.type === "set" && a.how === "text" && !a.value && (tl.line.find(function (x) {
            return x.key === a.target;
          }) || {}).options) return {
            v: "넣을 값을 골라 주세요"
          };
          if (a.type === "set" && a.how === "calc" && nmMacroCalc(a.formula, new Proxy({}, {
            has: function has() {
              return true;
            },
            get: function get() {
              return 1;
            }
          })) == null) return {
            v: "계산식을 확인해 주세요"
          };
          if (a.type === "set" && a.how === "attr" && a.attr && a.attr.kind === "value" && !nmMcSrcOk(a.attr.src)) return {
            v: "불러올 속성값을 골라 주세요"
          };
          if (a.type === "fill" && a.src === "partner" && !a.key) return {
            v: "거래처 항목을 골라 주세요"
          };
        },
        _ret2;
      for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
        _ret2 = _loop3();
        if (_ret2) return _ret2.v;
      }
    } catch (err) {
      _iterator5.e(err);
    } finally {
      _iterator5.f();
    }
    if (!(d.acts || []).length) return "할 일을 하나 이상 넣어 주세요";
    return "";
  };
  var save = function save() {
    var p = problems(draft);
    if (p) {
      setTimeout(function () {
        var el = document.querySelector(".mc .is-bad, .mc .mc-bad");
        if (el) {
          el.scrollIntoView({
            block: "center",
            behavior: "smooth"
          });
          var i = el.querySelector("input");
          if (i) i.focus();
          el.classList.add("mc-shake");
          setTimeout(function () {
            return el.classList.remove("mc-shake");
          }, 500);
        }
      }, 0);
      return;
    }
    var d = _objectSpread(_objectSpread({}, draft), {}, {
      name: nmMacroTitle(draft, tlLabs)
    });
    delete d.cond;
    (d.conds || []).forEach(function (c) {
      delete c.ambiguous;
    });
    (d.acts || []).forEach(function (a) {
      return (a.items || []).forEach(function (x) {
        delete x.ambiguous;
      });
    });
    var next;
    if (d.id) next = nmMacrosRead().map(function (m) {
      return m.id === d.id ? d : m;
    });else {
      d.id = "MC-" + Date.now().toString(36);
      next = [].concat(_toConsumableArray(nmMacrosRead()), [d]);
    }
    nmMacrosWrite(next);
    setSelId(d.id);
    setDraft(nmMacroNorm(d));
    setErr("");
    var ov = next.filter(function (x) {
      return x.id !== d.id && nmMacroTrigger(x) !== "manual" && nmMacroTrigger(d) !== "manual" && nmMacroTrigger(x) === nmMacroTrigger(d) && nmMacroOverlap(d, x);
    });
    if (ov.length && !d.stop) {
      var pos = next.findIndex(function (x) {
        return x.id === d.id;
      });
      setNotes(ov.map(function (x) {
        var xi = next.findIndex(function (y) {
          return y.id === x.id;
        });
        if (x.stop) return "'".concat(x.name, "'(\uB2E8\uB3C5)\uC640 \uC870\uAC74\uC774 \uACB9\uCE69\uB2C8\uB2E4 \u2014 \uB458 \uB2E4 \uB9DE\uC73C\uBA74 '").concat(x.name, "'\uB9CC \uC2E4\uD589\uB429\uB2C8\uB2E4.");
        return "'".concat(x.name, "'\uC640 \uC870\uAC74\uC774 \uACB9\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4 \u2014 \uD568\uAED8 \uC2E4\uD589\uB418\uACE0, ").concat(xi < pos ? "'".concat(x.name, "'(").concat(xi + 1, "\uBC88)") : "\uC774 \uB9E4\uD06C\uB85C(".concat(pos + 1, "\uBC88)"), "\uAC00 \uBA3C\uC800\uC785\uB2C8\uB2E4. \uAC19\uC740 \uCE78\uC740 \uBA3C\uC800\uC778 \uCABD \uAC12, \uAC19\uC740 \uD488\uBAA9\uC740 ").concat(d.dup === "new" ? "새 줄" : "수량 합치기", ".");
      }));
      showToast("저장했습니다 · 겹치는 매크로가 있습니다", "info");
    } else {
      setNotes([]);
      showToast("매크로를 저장했습니다");
    }
  };
  var delOne = function () {
    var _delOne = _asyncToGenerator(_regenerator().m(function _callee3(m) {
      var ok;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return nmAsk({
              title: "매크로 삭제",
              message: "'".concat(nmMacroTitle(m, tlLabs), "' \uB9E4\uD06C\uB85C\uB97C \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?"),
              confirmLabel: "삭제",
              danger: true
            });
          case 1:
            ok = _context3.v;
            if (ok) {
              _context3.n = 2;
              break;
            }
            return _context3.a(2);
          case 2:
            nmMacrosWrite(nmMacrosRead().filter(function (x) {
              return x.id !== m.id;
            }));
            if (selId === m.id || draft && draft.id === m.id) {
              setSelId(null);
              setDraft(null);
            }
            showToast("매크로를 삭제했습니다");
          case 3:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    function delOne(_x13) {
      return _delOne.apply(this, arguments);
    }
    return delOne;
  }();
  var del = function del() {
    if (!draft || !draft.id) {
      setDraft(null);
      return;
    }
    delOne(draft);
  };
  var toggleOff = function toggleOff(m) {
    var off = !m.off;
    nmMacrosWrite(nmMacrosRead().map(function (x) {
      if (x.id !== m.id) return x;
      var n = _objectSpread({}, x);
      if (off) n.off = true;else delete n.off;
      return n;
    }));
    if (draft && draft.id === m.id) setDraft(function (d) {
      var n = _objectSpread({}, d);
      if (off) n.off = true;else delete n.off;
      return n;
    });
    showToast(off ? "매크로를 중단했습니다" : "매크로를 다시 사용합니다");
  };
  var cash = kind === "입출금";
  var tl = nmMacroTargetLists(targets, lineTargets, cash);
  var condT = cash ? Object.assign([].concat(_toConsumableArray(targets || []), _toConsumableArray((lineTargets || []).filter(function (t) {
    return t.cond !== false;
  }).map(function (t) {
    return {
      key: t.key,
      label: t.label,
      line: true,
      options: t.options
    };
  }))), {
    cash: true
  }) : [].concat(_toConsumableArray(targets || []), _toConsumableArray((lineTargets || []).filter(function (t) {
    return !["qty", "price", "supply", "vat", "spec", "unit", "memo"].includes(t.key);
  }).map(function (t) {
    return {
      key: t.key,
      label: t.label,
      line: true
    };
  })));
  var tlLabs = {};
  [].concat(_toConsumableArray(tl.head), _toConsumableArray(tl.line)).forEach(function (t) {
    tlLabs[t.key] = t.label;
  });
  var bad = problems(draft);
  return ReactDOM.createPortal(React.createElement("div", {
    className: "mc-root",
    onMouseDown: function onMouseDown(e) {
      if (e.target === e.currentTarget) onClose();
    }
  }, React.createElement(NmMcSearchCtx.Provider, {
    value: Picker && pickers ? openPick : null
  }, React.createElement("div", {
    className: "mc",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "\uB9E4\uD06C\uB85C"
  }, React.createElement("header", {
    className: "mc-head"
  }, React.createElement("h3", null, "\uB9E4\uD06C\uB85C"), React.createElement("button", {
    type: "button",
    className: "mc-new",
    onClick: startNew
  }, "+ \uC0C8 \uB9E4\uD06C\uB85C"), React.createElement("button", {
    type: "button",
    className: "mc-x",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }, "\u2715")), cash ? null : React.createElement("div", {
    className: "mc-talk"
  }, React.createElement("span", {
    className: "mc-talk-ic"
  }, "\u2726"), React.createElement("input", {
    ref: talkRef,
    value: talk,
    onChange: function onChange(e) {
      return setTalk(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        ask();
      }
    },
    placeholder: "\uB9D0\uB85C \uB9CC\uB4E4\uAE30",
    disabled: busy
  }), React.createElement("button", {
    type: "button",
    className: "mc-talk-go",
    onClick: ask,
    disabled: busy
  }, busy ? "만드는 중…" : "만들기")), React.createElement("div", {
    className: "mc-body"
  }, React.createElement("div", {
    className: "mc-list"
  }, mine.length ? mine.map(function (m, mi) {
    return React.createElement("div", {
      key: m.id,
      className: "mc-item" + (selId === m.id ? " is-on" : "") + (m.off ? " is-off" : "") + (dragOver === m.id ? " is-over" : ""),
      onClick: function onClick() {
        return select(m);
      },
      draggable: true,
      onDragStart: function onDragStart() {
        dragId.current = m.id;
      },
      onDragOver: function onDragOver(e) {
        e.preventDefault();
        setDragOver(m.id);
      },
      onDragLeave: function onDragLeave() {
        return setDragOver(null);
      },
      onDrop: function onDrop(e) {
        e.preventDefault();
        setDragOver(null);
        var from = dragId.current;
        dragId.current = null;
        if (!from || from === m.id) return;
        var all = nmMacrosRead();
        var fi = all.findIndex(function (x) {
          return x.id === from;
        });
        var ti = all.findIndex(function (x) {
          return x.id === m.id;
        });
        if (fi < 0 || ti < 0) return;
        var _all$splice = all.splice(fi, 1),
          _all$splice2 = _slicedToArray(_all$splice, 1),
          mv = _all$splice2[0];
        all.splice(ti, 0, mv);
        nmMacrosWrite(all);
      }
    }, React.createElement("b", null, React.createElement("span", {
      className: "mc-rank"
    }, mi + 1), nmMacroTitle(m, tlLabs), m.off ? React.createElement("span", {
      className: "mc-offtag"
    }, "\uC911\uB2E8") : null), React.createElement("span", {
      className: "mc-line"
    }, nmMacroLine(m, tlLabs)), React.createElement("span", {
      className: "mc-ops"
    }, nmMacroTrigger(m) === "manual" && !m.off ? React.createElement("button", {
      type: "button",
      className: "mc-run",
      onClick: function onClick(e) {
        e.stopPropagation();
        onRun(m);
      }
    }, "\uC2E4\uD589") : null, React.createElement("button", {
      type: "button",
      className: "mc-op",
      onClick: function onClick(e) {
        e.stopPropagation();
        toggleOff(m);
      }
    }, m.off ? "다시 사용" : "중단"), React.createElement("button", {
      type: "button",
      className: "mc-op mc-op-del",
      onClick: function onClick(e) {
        e.stopPropagation();
        delOne(m);
      }
    }, "\uC0AD\uC81C")));
  }) : React.createElement("div", {
    className: "mc-empty"
  }, "\uC544\uC9C1 \uB9E4\uD06C\uB85C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4")), React.createElement("div", {
    className: "mc-edit"
  }, !draft ? React.createElement("div", {
    className: "mc-empty mc-empty-lg"
  }) : React.createElement(React.Fragment, null, React.createElement("div", {
    className: "mc-f"
  }, React.createElement("span", null, "\uC870\uAC74"), React.createElement("div", {
    className: "mc-conds"
  }, (draft.conds || []).map(function (c, ci) {
    return React.createElement(NmMcCond, {
      key: ci,
      c: c,
      targets: condT,
      onPicker: Picker && pickers ? openPick : null,
      onChange: function onChange(nc) {
        return upd(function (d) {
          d.conds[ci] = nc;
        });
      },
      onDel: function onDel() {
        return upd(function (d) {
          d.conds.splice(ci, 1);
        });
      }
    });
  }), React.createElement("select", {
    className: "mc-addcond",
    value: "",
    onChange: function onChange(e) {
      var v = e.target.value;
      if (!v) return;
      upd(function (d) {
        d.conds = d.conds || [];
        d.conds.push(nmMacroNewCondBase(v, condT));
      });
    }
  }, React.createElement("option", {
    value: ""
  }, "+ \uC870\uAC74 \uCD94\uAC00"), nmMacroCondBases(condT).map(function (o) {
    return React.createElement("option", {
      key: o[0],
      value: o[0]
    }, o[1]);
  })))), React.createElement("div", {
    className: "mc-f"
  }, React.createElement("span", null, "\uD560 \uC77C"), React.createElement("div", {
    className: "mc-acts"
  }, (draft.acts || []).map(function (a, ai) {
    return React.createElement("div", {
      key: ai,
      className: "mc-act"
    }, React.createElement("div", {
      className: "mc-act-h"
    }, React.createElement("em", {
      className: "is-fill"
    }, "\uCE78 \uBC14\uAFB8\uAE30"), React.createElement("button", {
      type: "button",
      className: "mc-del",
      "aria-label": "\uD560 \uC77C \uC0AD\uC81C",
      onClick: function onClick() {
        return upd(function (d) {
          d.acts.splice(ai, 1);
        });
      }
    }, "\u2715")), a.type === "items" ? React.createElement(React.Fragment, null, React.createElement("div", {
      className: "mc-fill"
    }, React.createElement(NmMcTarget, {
      value: "item",
      tl: tl,
      onPick: function onPick(k) {
        return upd(function (d) {
          d.acts[ai] = nmMcRetarget(d.acts[ai], k, tl);
        });
      }
    }), React.createElement("span", {
      className: "mc-arrow"
    }, "\u2190"), React.createElement("select", {
      value: "info",
      onChange: function onChange() {}
    }, React.createElement("option", {
      value: "info"
    }, "\uC815\uBCF4 \uBD88\uB7EC\uC624\uAE30")), React.createElement("select", {
      value: "item",
      onChange: function onChange() {}
    }, React.createElement("option", {
      value: "item"
    }, "\uD488\uBAA9"))), React.createElement("div", {
      className: "mc-items"
    }, React.createElement("div", {
      className: "mc-irow mc-ihd"
    }, React.createElement("span", null, "\uD488\uBAA9"), React.createElement("span", null, "\uC218\uB7C9"), React.createElement("span", null, "\uB2E8\uAC00"), React.createElement("span", null)), (a.items || []).map(function (x, xi) {
      return React.createElement("div", {
        key: xi,
        className: "mc-irow"
      }, React.createElement(NmMcPick, {
        kind: "item",
        bad: !x.code,
        placeholder: "\uD488\uBAA9",
        value: {
          code: x.code,
          name: x.name
        },
        onPick: function onPick(r) {
          return upd(function (d) {
            Object.assign(d.acts[ai].items[xi], {
              code: r.code,
              name: r.name
            });
          });
        },
        onPickMany: function onPickMany(rows) {
          return upd(function (d) {
            var its = d.acts[ai].items;
            Object.assign(its[xi], {
              code: String(rows[0].code),
              name: rows[0].name
            });
            rows.slice(1).forEach(function (r) {
              return its.splice(xi + 1, 0, {
                code: String(r.code),
                name: r.name,
                qty: its[xi].qty || "1",
                price: ""
              });
            });
          });
        }
      }), React.createElement("input", {
        className: "num",
        inputMode: "decimal",
        value: x.qty,
        onChange: function onChange(e) {
          return upd(function (d) {
            d.acts[ai].items[xi].qty = e.target.value.replace(/[^\d.]/g, "");
          });
        }
      }), React.createElement("input", {
        className: "num",
        inputMode: "numeric",
        value: x.price || "",
        placeholder: "",
        onChange: function onChange(e) {
          return upd(function (d) {
            d.acts[ai].items[xi].price = e.target.value.replace(/[^\d]/g, "");
          });
        }
      }), React.createElement("button", {
        type: "button",
        className: "mc-del",
        "aria-label": "\uD488\uBAA9 \uBE7C\uAE30",
        onClick: function onClick() {
          return upd(function (d) {
            d.acts[ai].items.splice(xi, 1);
          });
        }
      }, "\u2715"));
    }), React.createElement("span", {
      className: "mc-adds-sm"
    }, React.createElement("button", {
      type: "button",
      className: "mc-add-sm",
      onClick: function onClick() {
        return upd(function (d) {
          d.acts[ai].items.push({
            code: "",
            name: "",
            qty: "1",
            price: ""
          });
        });
      }
    }, "+ \uD488\uBAA9"), Picker && pickers ? React.createElement("button", {
      type: "button",
      className: "mc-add-sm",
      onClick: function onClick() {
        return openPick("item", function (rows) {
          return upd(function (d) {
            var its = d.acts[ai].items.filter(function (x) {
              return x.code || x.name;
            });
            rows.forEach(function (r) {
              return its.push({
                code: String(r.code),
                name: r.name,
                qty: "1",
                price: ""
              });
            });
            d.acts[ai].items = its;
          });
        });
      }
    }, "\uD83D\uDD0D \uD488\uBAA9 \uAC80\uC0C9") : null))) : React.createElement(NmMcSet, {
      a: a,
      tl: tl,
      onChange: function onChange(na) {
        return upd(function (d) {
          d.acts[ai] = na;
        });
      }
    }));
  }), React.createElement("div", {
    className: "mc-adds"
  }, React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return upd(function (d) {
        d.acts.push({
          type: "set",
          target: "",
          targetLabel: "",
          how: "info",
          src: ""
        });
      });
    }
  }, "+ \uCE78 \uBC14\uAFB8\uAE30")))), React.createElement("div", {
    className: "mc-f"
  }, React.createElement("span", null, "\uC2E4\uD589"), React.createElement("div", {
    className: "mc-row2"
  }, React.createElement("div", {
    className: "seg seg-sm mc-seg"
  }, [["init", "초기값"], ["auto", "자동 변경"], ["save", "저장할 때"]].map(function (_ref60) {
    var _ref61 = _slicedToArray(_ref60, 2),
      v = _ref61[0],
      l = _ref61[1];
    return React.createElement("button", {
      key: v,
      type: "button",
      className: "seg-item" + (nmMacroTrigger(draft) === v ? " is-on" : ""),
      onClick: function onClick() {
        return upd(function (d) {
          d.trigger = v;
          delete d.mode;
        });
      }
    }, l);
  })), cash ? null : React.createElement(React.Fragment, null, React.createElement("span", {
    className: "mc-sub"
  }, "\uC801\uC6A9 \uD654\uBA74"), React.createElement("div", {
    className: "seg seg-sm mc-seg"
  }, ["매출", "매입", "둘다"].map(function (s) {
    return React.createElement("button", {
      key: s,
      type: "button",
      className: "seg-item" + ((draft.scope || "둘다") === s ? " is-on" : ""),
      onClick: function onClick() {
        return upd(function (d) {
          d.scope = s;
        });
      }
    }, s === "둘다" ? "둘 다" : s);
  })), React.createElement("label", {
    className: "mc-chk"
  }, React.createElement("input", {
    type: "checkbox",
    checked: !!draft.collected,
    onChange: function onChange(e) {
      return upd(function (d) {
        if (e.target.checked) d.collected = true;else delete d.collected;
      });
    }
  }), " \uC218\uC9D1\uB41C \uC804\uD45C\uC5D0\uB3C4 \uC801\uC6A9"))))))), pk && Picker && pickers && pickers[pk.kind] ? React.createElement("div", {
    className: "mc-pickwrap"
  }, React.createElement(Picker, {
    title: pickers[pk.kind].title,
    items: pickers[pk.kind].items,
    fields: pickers[pk.kind].fields,
    columns: pickers[pk.kind].columns,
    initialQuery: pk.q || "",
    onPick: function onPick(it) {
      var d = pk.done;
      setPk(null);
      d([it]);
    },
    onPickMany: function onPickMany(arr) {
      var d = pk.done;
      setPk(null);
      d(arr);
    },
    onClose: function onClose() {
      return setPk(null);
    }
  })) : null, React.createElement("footer", {
    className: "mc-foot"
  }, draft ? React.createElement("button", {
    type: "button",
    className: "mc-delbtn",
    onClick: del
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
  }, "\uC800\uC7A5") : null)))), document.body);
}
Object.assign(window, {
  nmMacroLive: nmMacroLive,
  nmMacroTitle: nmMacroTitle,
  nmMacroLine: nmMacroLine,
  nmMacroMatchAny: nmMacroMatchAny,
  nmMacroSnap: nmMacroSnap,
  nmMacroTargetLists: nmMacroTargetLists,
  nmMacroTrigger: nmMacroTrigger,
  nmMacroActs: nmMacroActs,
  nmMacroProps: nmMacroProps,
  nmMacroCalc: nmMacroCalc,
  nmMacroRound: nmMacroRound,
  nmMacroPick: nmMacroPick,
  nmMacroOverlap: nmMacroOverlap,
  NM_MACRO_KEY: NM_MACRO_KEY,
  nmMacrosRead: nmMacrosRead,
  nmMacrosWrite: nmMacrosWrite,
  useNmMacros: useNmMacros,
  nmMacroFor: nmMacroFor,
  nmMacroMatch: nmMacroMatch,
  nmMacroApply: nmMacroApply,
  nmMacroParse: nmMacroParse,
  nmMacroParseLocal: nmMacroParseLocal,
  NmMacroModal: NmMacroModal
});
(function injectNmMacroCss() {
  if (document.getElementById("nm-macro-css")) return;
  var s = document.createElement("style");
  s.id = "nm-macro-css";
  s.textContent = "\n.mc-btn{ appearance:none; cursor:pointer; display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 11px; border-radius:8px; border:1px solid var(--line); background:var(--card); color:var(--ink); font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; }\n.mc-btn:hover{ border-color:var(--ink-3); }\n.mc-btn .mc-n{ font:600 11px Inter,sans-serif; padding:1px 6px; border-radius:6px; background:var(--bg-2); color:var(--ink-2); }\n.mc-root{ position:fixed; inset:0; z-index:120; background:rgba(20,20,20,.32); display:flex; align-items:center; justify-content:center; padding:20px; }\n.mc{ width:min(980px,96vw); max-height:90vh; display:flex; flex-direction:column; background:var(--card); border-radius:16px; box-shadow:0 30px 80px -20px rgba(0,0,0,.4); overflow:hidden; font-family:Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.mc-head{ display:flex; align-items:center; gap:10px; padding:16px 20px; border-bottom:1px solid var(--line); }\n.mc-head h3{ margin:0; font-size:17px; font-weight:700; }\n.mc-new{ margin-left:auto; appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); border-radius:8px; height:32px; padding:0 12px; font:600 12.5px inherit; font-family:inherit; color:var(--ink); }\n.mc-x{ appearance:none; cursor:pointer; border:0; background:transparent; font-size:16px; width:32px; height:32px; border-radius:8px; color:var(--ink-2); }\n.mc-x:hover{ background:var(--bg-2); }\n.mc-talk{ display:flex; align-items:center; gap:10px; padding:12px 20px; border-bottom:1px solid var(--line); background:var(--bg-2); }\n.mc-talk-ic{ color:var(--ink-2); }\n.mc-talk input{ flex:1; min-width:0; height:38px; border:1px solid var(--line); border-radius:10px; padding:0 12px; font:500 13.5px inherit; font-family:inherit; background:var(--card); color:var(--ink); }\n.mc-talk input:focus{ outline:0; border-color:var(--ink); }\n.mc-talk-go{ appearance:none; cursor:pointer; border:0; background:var(--accent,#111); color:#fff; height:38px; padding:0 16px; border-radius:10px; font:600 13px inherit; font-family:inherit; white-space:nowrap; }\n.mc-talk-go:disabled{ opacity:.5; }\n.mc-body{ display:grid; grid-template-columns:240px minmax(0,1fr); min-height:0; flex:1; overflow:hidden; }\n.mc-list{ border-right:1px solid var(--line); overflow:auto; padding:8px; display:flex; flex-direction:column; gap:4px; }\n.mc-item{ position:relative; cursor:pointer; padding:10px 12px; border-radius:10px; display:flex; flex-direction:column; gap:2px; }\n.mc-item:hover{ background:var(--bg-2); } .mc-item.is-on{ background:var(--bg-2); box-shadow:inset 0 0 0 1px var(--line); }\n.mc-item b{ font-size:13.5px; font-weight:600; } .mc-item .mc-line{ font-size:12px; color:var(--ink-2); line-height:1.5; word-break:keep-all; overflow-wrap:anywhere; } .mc-item span{ font-size:11.5px; color:var(--ink-3); }\n.mc-mode{ position:absolute; top:10px; right:10px; font:600 10.5px inherit; font-style:normal; padding:1px 6px; border-radius:6px; background:var(--bg-2); color:var(--ink-2); }\n.mc-mode.is-man{ background:transparent; box-shadow:inset 0 0 0 1px var(--line); }\n.mc-ops{ display:flex; gap:4px; margin-top:6px; }\n.mc-item .mc-ops{ font-size:inherit; color:inherit; }\n.mc-op{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); border-radius:7px; height:24px; padding:0 9px; font:600 11.5px inherit; font-family:inherit; color:var(--ink-2); }\n.mc-op:hover{ border-color:var(--ink-3); color:var(--ink); }\n.mc-op-del{ color:#c33; } .mc-op-del:hover{ border-color:#c33; color:#c33; }\n.mc-item.is-off b, .mc-item.is-off .mc-line{ opacity:.45; }\n.mc-item .mc-offtag{ margin-left:6px; font:600 10px Inter,\"Noto Sans KR\",sans-serif; padding:1px 5px; border-radius:5px; background:var(--bg-2); color:var(--ink-2); vertical-align:1px; }\n.mc-run{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); border-radius:7px; height:24px; padding:0 10px; font:600 11.5px inherit; font-family:inherit; color:var(--ink); }\n.mc-run:hover{ border-color:var(--ink); }\n.mc-empty{ color:var(--ink-3); font-size:12.5px; padding:16px 10px; } .mc-empty-lg{ padding:40px 10px; text-align:center; }\n.mc-edit{ overflow:auto; padding:16px 20px; display:flex; flex-direction:column; gap:16px; }\n@keyframes mcShake{ 0%,100%{ transform:none; } 25%{ transform:translateX(-4px); } 75%{ transform:translateX(4px); } }\n.mc-shake{ animation:mcShake .25s ease-in-out 2; }\n.mc-notes{ background:color-mix(in oklab, #e0a100 12%, transparent); color:var(--ink); border-radius:10px; padding:10px 12px; font-size:12.5px; display:flex; flex-direction:column; gap:3px; }\n.mc-f{ display:flex; flex-direction:column; gap:6px; } .mc-f > span{ font-size:11.5px; color:var(--ink-3); font-weight:600; }\n.mc-f > input, .mc-fill input, .mc-fill select, .mc-irow input{ height:36px; border:1px solid var(--line); border-radius:8px; padding:0 10px; font:500 13px inherit; font-family:inherit; background:var(--card); color:var(--ink); min-width:0; }\n.mc-f > input:focus, .mc-fill input:focus, .mc-irow input:focus{ outline:0; border-color:var(--ink); }\n.mc-cond{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }\n.mc-chip{ font-size:13px; padding:7px 12px; border-radius:8px; background:var(--bg-2); } .mc-eq{ color:var(--ink-3); }\n.mc-multi{ flex:1; min-width:220px; display:flex; flex-wrap:wrap; align-items:center; gap:4px; min-height:36px; padding:3px 4px; border:1px solid var(--line); border-radius:8px; background:var(--card); }\n.mc-multi.is-bad{ border-color:#d33; box-shadow:0 0 0 2px rgba(221,51,51,.12); }\n.mc-multi .mc-pick{ flex:1; min-width:120px; } .mc-multi .mc-pick input{ border:0; height:28px; padding:0 6px; }\n.mc-tag{ display:inline-flex; align-items:center; gap:5px; height:26px; padding:0 4px 0 8px; border-radius:6px; background:var(--bg-2); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; }\n.mc-tag em{ font-style:normal; font:500 10.5px Inter,sans-serif; color:var(--ink-3); }\n.mc-tag button{ appearance:none; border:0; background:transparent; cursor:pointer; color:var(--ink-3); width:18px; height:18px; border-radius:4px; font-size:10px; }\n.mc-tag button:hover{ background:var(--card); color:var(--ink); }\n.mc-mag{ appearance:none; cursor:pointer; flex:none; width:36px; height:36px; display:grid; place-items:center; border:1px solid var(--line); border-radius:8px; background:var(--card); color:var(--ink-2); }\n.mc-mag:hover{ border-color:var(--ink-3); color:var(--ink); }\n.mc-adds-sm{ display:flex; gap:12px; align-items:center; }\n.mc-pickwrap .pick-root{ z-index:140; }\n.mc-subsel{ height:36px; border:1px solid var(--line); border-radius:8px; padding:0 26px 0 10px; font:500 13px Inter,\"Noto Sans KR\",sans-serif; background:var(--card); color:var(--ink); max-width:220px; }\n.mc-sbox{ position:relative; } .mc-sbox input, .mc-sbox .mc-pick-val{ padding-right:34px; }\n.mc-sbox-mag{ position:absolute; right:3px; top:50%; transform:translateY(-50%); appearance:none; border:0; background:transparent; cursor:pointer; width:30px; height:30px; border-radius:6px; display:grid; place-items:center; color:var(--ink-3); }\n.mc-sbox-mag:hover{ background:var(--bg-2); color:var(--ink); }\n.mc-multi .mc-sbox input{ padding-right:30px; }\n.mc-conds{ display:flex; flex-direction:column; gap:8px; align-items:stretch; }\n.mc-cond .mc-chip{ min-width:96px; text-align:center; } .mc-cond .mc-del{ margin-left:auto; }\n.mc-cond select, .mc-cond .mc-cval, .mc-addcond, .mc-cond .mc-date{ height:36px; border:1px solid var(--line); border-radius:8px; padding:0 10px; font:500 13px Inter,\"Noto Sans KR\",sans-serif; background:var(--card); color:var(--ink); }\n.mc-cond .mc-cval{ flex:1; min-width:120px; } .mc-cond .mc-op{ width:96px; }\n.mc-addcond{ align-self:flex-start; border-style:dashed; color:var(--ink-2); cursor:pointer; }\n.mc-days{ display:inline-flex; gap:4px; flex-wrap:wrap; }\n.mc-days button{ appearance:none; cursor:pointer; width:34px; height:32px; border-radius:8px; border:1px solid var(--line); background:var(--card); font:600 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.mc-days button.is-on{ background:var(--ink); border-color:var(--ink); color:var(--card); }\n.mc-days .mc-days-q{ width:auto; padding:0 10px; border-style:dashed; font-weight:500; }\n.mc-seg{ flex:none; }\n.mc-pick{ position:relative; display:inline-flex; min-width:220px; flex:1; }\n.mc-pick input, .mc-pick-val{ width:100%; height:36px; border:1px solid var(--line); border-radius:8px; padding:0 10px; font:500 13px inherit; font-family:inherit; background:var(--card); color:var(--ink); text-align:left; }\n.mc-pick-val{ appearance:none; cursor:pointer; display:flex; align-items:center; gap:8px; }\n.mc-pick-val em, .mc-pick-list em{ font-style:normal; font:500 11px Inter,sans-serif; color:var(--ink-3); background:var(--bg-2); padding:1px 6px; border-radius:5px; }\n.mc-pick.is-bad input, .mc-pick.is-bad .mc-pick-val{ border-color:#d33; box-shadow:0 0 0 2px rgba(221,51,51,.12); }\n.mc-pick-list{ position:absolute; top:40px; left:0; right:0; z-index:5; max-height:240px; overflow:auto; background:var(--card); border:1px solid var(--line); border-radius:10px; box-shadow:0 14px 34px -12px rgba(0,0,0,.3); padding:4px; display:flex; flex-direction:column; }\n.mc-pick-list button{ appearance:none; cursor:pointer; border:0; background:transparent; display:flex; align-items:center; gap:8px; text-align:left; padding:7px 8px; border-radius:7px; font:500 13px inherit; font-family:inherit; color:var(--ink); }\n.mc-pick-list button.is-hi{ background:var(--bg-2); } .mc-pick-list b{ font-weight:600; } .mc-pick-list i{ font-style:normal; color:var(--ink-3); font-size:11.5px; margin-left:auto; }\n.mc-acts{ display:flex; flex-direction:column; gap:8px; }\n.mc-act{ border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; flex-direction:column; gap:8px; }\n.mc-act-h{ display:flex; align-items:center; gap:8px; font-size:12.5px; }\n.mc-act-h em{ font-style:normal; font-weight:600; padding:3px 10px; border-radius:6px; }\n.mc-act-h em.is-items{ background:color-mix(in oklab, #7b61ff 14%, transparent); color:#5b43d6; } .mc-act-h em.is-fill{ background:color-mix(in oklab, #1a9e8f 14%, transparent); color:#137a6e; }\n.mc-act-h i{ font-style:normal; color:var(--ink-3); }\n.mc-del{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:26px; height:26px; border-radius:6px; }\n.mc-del:hover{ background:var(--bg-2); color:var(--ink); }\n.mc-items{ display:flex; flex-direction:column; gap:6px; }\n.mc-irow{ display:grid; grid-template-columns:minmax(0,1fr) 70px 120px 28px; gap:6px; align-items:center; }\n.mc-irow .mc-pick{ min-width:0; } .mc-irow input.num{ text-align:right; }\n.mc-ihd span{ font-size:11px; color:var(--ink-3); }\n.mc-add-sm{ align-self:flex-start; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-2); font:600 12.5px inherit; font-family:inherit; padding:4px 2px; }\n.mc-fill{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }\n.mc-set{ display:flex; flex-direction:column; gap:6px; } .mc-sub2{ padding-left:4px; }\n.mc-formula{ font-family:\"JetBrains Mono\",ui-monospace,monospace !important; }\n.mc-toks{ display:flex; flex-wrap:wrap; gap:4px; align-items:center; }\n.mc-toks button{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--bg-2); border-radius:6px; height:24px; padding:0 8px; font:500 11.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink-2); }\n.mc-toks button.is-op{ background:var(--card); font-family:ui-monospace,monospace; }\n.mc select.is-bad{ border-color:#d33; box-shadow:0 0 0 2px rgba(221,51,51,.12); }\n.mc-bad{ font-style:normal; color:#c33; font-size:11.5px; margin-left:6px; }\n.fld.mc-hide{ display:none !important; } .fld.mc-lock input, .fld.mc-lock button, .fld.mc-lock select{ pointer-events:none; } .fld.mc-lock{ opacity:.7; }\n.fld.mc-req .fld-label::after{ content:\" *\"; color:#d33; } .el-inp.mc-lock{ background:var(--bg-2) !important; color:var(--ink-2); } .mc-fill select{ padding-right:24px; } .mc-fill input{ flex:1; }\n.mc-arrow{ color:var(--ink-3); } .mc-today{ font-size:13px; color:var(--ink-2); }\n.mc-adds{ display:flex; gap:8px; }\n.mc-adds button{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; border-radius:8px; height:32px; padding:0 12px; font:600 12.5px inherit; font-family:inherit; color:var(--ink-2); }\n.mc-adds button:hover{ border-color:var(--ink-3); color:var(--ink); }\n.mc-hint{ font-size:11.5px; color:var(--ink-3); }\n.mc-row2{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; } .mc-sub{ font-size:11.5px; color:var(--ink-3); margin-left:8px; }\n.mc-sub0{ margin-left:0; } .mc-f .mc-row2 + .mc-row2{ margin-top:8px; }\n.mc-chk{ display:inline-flex; align-items:center; gap:6px; font-size:12.5px; color:var(--ink-2); cursor:pointer; }\n.mc-list-h{ font-size:11px; color:var(--ink-3); padding:4px 8px 2px; }\n.mc-item.is-over{ box-shadow:inset 0 2px 0 var(--ink); }\n.mc-item .mc-csum{ font-size:11.5px; color:var(--ink-3); }\n.mc-item .mc-asum{ display:flex; flex-wrap:wrap; gap:3px; margin-top:3px; }\n.mc-item .mc-asum i{ font-style:normal; font-size:11px; padding:1px 6px; border-radius:5px; background:var(--bg-2); color:var(--ink-2); max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.mc-item.is-on .mc-asum i{ background:var(--card); }\n.mc-rank{ display:inline-grid; place-items:center; min-width:18px; height:18px; margin-right:6px; border-radius:5px; background:var(--bg-2); font:600 10.5px Inter,sans-serif; color:var(--ink-2); vertical-align:1px; }\n.mc-item.is-on .mc-rank{ background:var(--card); }\n.mc-stop{ margin-left:6px; font:600 10px Inter,\"Noto Sans KR\",sans-serif; padding:1px 5px; border-radius:5px; background:color-mix(in oklab, #d33 12%, transparent); color:#b22; vertical-align:1px; }\n.mc-foot{ display:flex; align-items:center; gap:8px; padding:12px 20px; border-top:1px solid var(--line); background:var(--bg-2); }\n.mc-delbtn{ appearance:none; cursor:pointer; border:0; background:transparent; color:#c33; font:600 13px inherit; font-family:inherit; }\n.mc-err{ margin-right:auto; color:#c33; font-size:12.5px; }\n.mc-done{ display:flex; align-items:center; gap:10px; margin:8px 0 0; padding:8px 12px; border-radius:10px; background:var(--bg-2); font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); }\n.mc-done button{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:transparent; font:600 12.5px inherit; font-family:inherit; color:var(--accent,#111); text-decoration:underline; }\n@media (max-width:760px){ .mc-body{ grid-template-columns:1fr; } .mc-list{ border-right:0; border-bottom:1px solid var(--line); max-height:160px; } .mc-irow{ grid-template-columns:minmax(0,1fr) 56px 80px 28px; } }\n";
  document.head.appendChild(s);
})();