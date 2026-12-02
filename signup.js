"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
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
  useRef = _React.useRef;
var SU_ACCENT = "#D97757",
  SU_INK = "#1F1A14",
  SU_CARD = "#FBF8F2";
var suFormatBiz = function suFormatBiz(v) {
  var d = (v || "").replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 6) return d.slice(0, 3) + "-" + d.slice(3);
  return d.slice(0, 3) + "-" + d.slice(3, 5) + "-" + d.slice(5);
};
var suFormatCode = function suFormatCode(v) {
  var r = (v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  return r.length > 4 ? r.slice(0, 4) + "-" + r.slice(4) : r;
};
var suFormatPhone = function suFormatPhone(v) {
  var d = (v || "").replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return d.slice(0, 3) + "-" + d.slice(3);
  return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7);
};
function SuField(_ref) {
  var k = _ref.k,
    label = _ref.label,
    value = _ref.value,
    _onChange = _ref.onChange,
    _ref$type = _ref.type,
    type = _ref$type === void 0 ? "text" : _ref$type,
    focused = _ref.focused,
    setFocused = _ref.setFocused,
    autoComplete = _ref.autoComplete,
    inputMode = _ref.inputMode,
    right = _ref.right,
    err = _ref.err,
    inputRef = _ref.inputRef;
  return React.createElement("div", {
    className: "su-fw"
  }, React.createElement("label", {
    className: "field ".concat(focused === k ? "is-focus" : "", " ").concat(value ? "is-filled" : "", " ").concat(err ? "is-err" : "")
  }, React.createElement("span", {
    className: "field-label"
  }, label), React.createElement("input", {
    ref: inputRef,
    type: type,
    value: value,
    autoComplete: autoComplete,
    inputMode: inputMode,
    spellCheck: false,
    onChange: function onChange(e) {
      return _onChange(e.target.value);
    },
    onFocus: function onFocus() {
      return setFocused(k);
    },
    onBlur: function onBlur() {
      return setFocused(null);
    }
  }), right || null), err ? React.createElement("div", {
    className: "hint hint-err",
    role: "alert"
  }, React.createElement("span", {
    className: "dot"
  }), " ", err) : null);
}
function SignupApp() {
  var invite = suFormatCode(new URLSearchParams(location.search).get("invite") || "");
  var _useState = useState({
      email: "",
      pw: "",
      name: "",
      phone: "",
      agree: false
    }),
    _useState2 = _slicedToArray(_useState, 2),
    f = _useState2[0],
    setF = _useState2[1];
  var _useState3 = useState({}),
    _useState4 = _slicedToArray(_useState3, 2),
    errs = _useState4[0],
    setErrs = _useState4[1];
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    focused = _useState6[0],
    setFocused = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    showPw = _useState8[0],
    setShowPw = _useState8[1];
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    submitting = _useState0[0],
    setSubmitting = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    sent = _useState10[0],
    setSent = _useState10[1];
  var _useState11 = useState(""),
    _useState12 = _slicedToArray(_useState11, 2),
    resend = _useState12[0],
    setResend = _useState12[1];
  var _useState13 = useState(""),
    _useState14 = _slicedToArray(_useState13, 2),
    serverErr = _useState14[0],
    setServerErr = _useState14[1];
  var firstRef = useRef(null);
  var preview = !!(window.nmAuth && window.nmAuth.preview);
  var set = function set(k) {
    return function (v) {
      setF(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, _defineProperty({}, k, v));
      });
      setErrs(function (e) {
        var n = _objectSpread({}, e);
        delete n[k];
        return n;
      });
    };
  };
  useEffect(function () {
    setTimeout(function () {
      var _firstRef$current;
      return (_firstRef$current = firstRef.current) === null || _firstRef$current === void 0 ? void 0 : _firstRef$current.focus();
    }, 60);
  }, []);
  var validate = function validate() {
    var n = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) n.email = "이메일을 입력해 주세요.";
    if (f.pw.length < 8 || !/[A-Za-z]/.test(f.pw) || !/\d/.test(f.pw)) n.pw = "영문·숫자를 포함해 8자 이상 입력해 주세요.";
    if (!f.name.trim()) n.name = "이름을 입력해 주세요.";
    if (f.phone.replace(/\D/g, "").length < 10) n.phone = "휴대폰 번호를 확인해 주세요.";
    if (!f.agree) n.agree = "이용약관과 개인정보 처리방침에 동의해 주세요.";
    return n;
  };
  var submit = function () {
    var _ref2 = _asyncToGenerator(_regenerator().m(function _callee(e) {
      var n, r, m, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            e.preventDefault();
            setServerErr("");
            n = validate();
            setErrs(n);
            if (!Object.keys(n).length) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            if (!(!window.nmAuth || !window.nmAuth.on)) {
              _context.n = 2;
              break;
            }
            setServerErr("서버 설정(supabase-config.js)이 비어 있습니다.");
            return _context.a(2);
          case 2:
            setSubmitting(true);
            _context.p = 3;
            _context.n = 4;
            return window.nmAuth.signUp({
              email: f.email,
              pw: f.pw,
              name: f.name.trim(),
              phone: f.phone,
              invite: invite
            });
          case 4:
            r = _context.v;
            setSubmitting(false);
            if (r.needConfirm) setSent(true);else window.location.href = "dashboard.html";
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
            setSubmitting(false);
            m = window.nmAuth.errMsg(_t);
            if (/이메일/.test(m)) setErrs({
              email: m
            });else setServerErr(m);
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[3, 5]]);
    }));
    return function submit(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  var doResend = function () {
    var _ref3 = _asyncToGenerator(_regenerator().m(function _callee2() {
      var _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            setResend("busy");
            _context2.p = 1;
            _context2.n = 2;
            return window.nmAuth.resend(f.email);
          case 2:
            setResend("done");
            _context2.n = 4;
            break;
          case 3:
            _context2.p = 3;
            _t2 = _context2.v;
            setResend("");
            setServerErr(window.nmAuth.errMsg(_t2));
          case 4:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 3]]);
    }));
    return function doResend() {
      return _ref3.apply(this, arguments);
    };
  }();
  var fakeClick = function fakeClick() {
    window.nmAuth.verify && window.nmAuth.verify(f.email);
    window.location.href = "login.html?verified=1&email=" + encodeURIComponent(f.email.trim());
  };
  var eyeOpen = React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }), React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "2.6",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }));
  var eyeOff = React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M3 12s3.5-6.5 9-6.5c1.8 0 3.3.6 4.6 1.4M21 12s-3.5 6.5-9 6.5c-1.8 0-3.3-.6-4.6-1.4M4 4l16 16",
    stroke: "currentColor",
    strokeWidth: "1.4",
    strokeLinecap: "round"
  }));
  var top = React.createElement("header", {
    className: "mn-top"
  }, React.createElement("a", {
    href: "login.html",
    className: "mn-logo",
    "aria-label": "\uB85C\uADF8\uC778 \uD654\uBA74\uC73C\uB85C"
  }, "n."));
  var foot = React.createElement("footer", {
    className: "mn-foot"
  }, React.createElement("span", null), React.createElement("span", null, "v4.2.1"));
  var fld = function fld(k, label, input) {
    return React.createElement("label", {
      className: "mn-fld"
    }, label, input, errs[k] ? React.createElement("span", {
      className: "mn-hint is-err",
      role: "alert"
    }, errs[k]) : null);
  };
  if (sent) return React.createElement("div", {
    className: "mn-page"
  }, top, React.createElement("main", {
    className: "mn-main"
  }, React.createElement("div", {
    className: "mn-card mn-sent",
    role: "status"
  }, React.createElement("svg", {
    width: "44",
    height: "44",
    viewBox: "0 0 48 48",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("rect", {
    x: "6",
    y: "11",
    width: "36",
    height: "26",
    rx: "4",
    stroke: "#111111",
    strokeWidth: "1.5"
  }), React.createElement("path", {
    d: "M8 14l16 12 16-12",
    stroke: "#111111",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  })), React.createElement("h1", {
    className: "mn-h"
  }, "\uC778\uC99D \uBA54\uC77C\uC744 \uBCF4\uB0C8\uC5B4\uC694"), React.createElement("p", {
    className: "mn-p"
  }, React.createElement("b", null, f.email.trim()), " \uB85C \uBCF4\uB0B8 \uBA54\uC77C\uC5D0\uC11C", React.createElement("br", null), React.createElement("b", null, "\u300C\uC774\uBA54\uC77C \uC778\uC99D\uD558\uAE30\u300D"), " \uB9C1\uD06C\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.", React.createElement("br", null), "\uC778\uC99D\uC774 \uB05D\uB098\uBA74 \uB85C\uADF8\uC778 \uD654\uBA74\uC73C\uB85C \uC774\uB3D9\uD569\uB2C8\uB2E4."), React.createElement("ol", {
    className: "mn-steps",
    "aria-label": "\uB2E4\uC74C \uC21C\uC11C"
  }, React.createElement("li", {
    className: "is-done"
  }, React.createElement("i", null, "1"), "\uAC00\uC785 \uC815\uBCF4 \uC785\uB825"), React.createElement("li", {
    className: "is-on"
  }, React.createElement("i", null, "2"), "\uBA54\uC77C \uB9C1\uD06C \uD074\uB9AD"), React.createElement("li", null, React.createElement("i", null, "3"), "\uB85C\uADF8\uC778")), preview ? React.createElement("button", {
    type: "button",
    className: "mn-btn",
    onClick: fakeClick
  }, "\uBA54\uC77C \uB9C1\uD06C \uB204\uB978 \uAC83\uCC98\uB7FC \uC9C4\uD589") : null, React.createElement("nav", {
    className: "mn-links",
    "aria-label": "\uBA54\uC77C \uB3C4\uC6C0"
  }, React.createElement("button", {
    type: "button",
    className: "mn-linkbtn",
    onClick: doResend,
    disabled: resend === "busy"
  }, resend === "busy" ? "보내는 중…" : resend === "done" ? "다시 보냈어요" : "메일 다시 보내기"), React.createElement("span", {
    className: "mn-sep",
    "aria-hidden": "true"
  }), React.createElement("button", {
    type: "button",
    className: "mn-linkbtn",
    onClick: function onClick() {
      setSent(false);
      setResend("");
    }
  }, "\uC774\uBA54\uC77C \uB2E4\uC2DC \uC785\uB825"), React.createElement("span", {
    className: "mn-sep",
    "aria-hidden": "true"
  }), React.createElement("a", {
    href: "login.html",
    className: "is-strong"
  }, "\uB85C\uADF8\uC778")), serverErr ? React.createElement("div", {
    className: "mn-hint is-err",
    role: "alert"
  }, serverErr) : null, React.createElement("div", {
    className: "mn-hint"
  }, "\uBA54\uC77C\uC774 \uC548 \uBCF4\uC774\uBA74 \uC2A4\uD338\uD568\uB3C4 \uD655\uC778\uD574 \uC8FC\uC138\uC694."))), foot);
  return React.createElement("div", {
    className: "mn-page"
  }, top, React.createElement("main", {
    className: "mn-main"
  }, React.createElement("form", {
    className: "mn-card",
    onSubmit: submit,
    noValidate: true
  }, React.createElement("h1", {
    className: "mn-h"
  }, "\uD68C\uC6D0\uAC00\uC785"), invite ? React.createElement("div", {
    className: "mn-note"
  }, "\uCD08\uB300\uCF54\uB4DC ", React.createElement("b", null, invite), " \uB85C \uAC00\uC785\uD569\uB2C8\uB2E4. \uCCAB \uB85C\uADF8\uC778 \uB54C \uADF8 \uD68C\uC0AC \uC7A5\uBD80\uC5D0 \uC790\uB3D9\uC73C\uB85C \uD569\uB958\uD574\uC694.") : null, React.createElement("div", {
    className: "mn-fields"
  }, fld("email", "이메일", React.createElement("input", {
    ref: firstRef,
    className: "mn-in" + (errs.email ? " is-err" : ""),
    type: "email",
    inputMode: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
    spellCheck: false,
    value: f.email,
    onChange: function onChange(e) {
      return set("email")(e.target.value);
    }
  })), fld("pw", "비밀번호", React.createElement("span", {
    className: "mn-pw"
  }, React.createElement("input", {
    className: "mn-in" + (errs.pw ? " is-err" : ""),
    type: showPw ? "text" : "password",
    autoComplete: "new-password",
    placeholder: "\uC601\uBB38\xB7\uC22B\uC790 8\uC790 \uC774\uC0C1",
    value: f.pw,
    onChange: function onChange(e) {
      return set("pw")(e.target.value);
    }
  }), React.createElement("button", {
    type: "button",
    className: "mn-eye",
    onClick: function onClick() {
      return setShowPw(function (s) {
        return !s;
      });
    },
    "aria-label": showPw ? "비밀번호 숨기기" : "비밀번호 표시"
  }, showPw ? eyeOff : eyeOpen))), fld("name", "이름", React.createElement("input", {
    className: "mn-in" + (errs.name ? " is-err" : ""),
    type: "text",
    autoComplete: "name",
    value: f.name,
    onChange: function onChange(e) {
      return set("name")(e.target.value);
    }
  })), fld("phone", "휴대폰", React.createElement("input", {
    className: "mn-in" + (errs.phone ? " is-err" : ""),
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    placeholder: "010-0000-0000",
    value: f.phone,
    onChange: function onChange(e) {
      return set("phone")(suFormatPhone(e.target.value));
    }
  }))), React.createElement("div", {
    className: "mn-agree"
  }, React.createElement("label", {
    className: "mn-chk"
  }, React.createElement("input", {
    type: "checkbox",
    checked: f.agree,
    onChange: function onChange() {
      return set("agree")(!f.agree);
    }
  }), React.createElement("span", null, "\uC774\uC6A9\uC57D\uAD00 \uBC0F ", React.createElement("a", {
    href: "privacy.html",
    target: "_blank",
    rel: "noopener"
  }, "\uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68"), "\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4")), errs.agree ? React.createElement("span", {
    className: "mn-hint is-err",
    role: "alert"
  }, errs.agree) : null), serverErr ? React.createElement("div", {
    className: "mn-hint is-err",
    role: "alert"
  }, serverErr) : null, React.createElement("button", {
    type: "submit",
    className: "mn-btn",
    disabled: submitting
  }, submitting ? "처리 중…" : "가입하고 인증 메일 받기"), React.createElement("nav", {
    className: "mn-links",
    "aria-label": "\uACC4\uC815"
  }, React.createElement("span", {
    className: "mn-muted"
  }, "\uC774\uBBF8 \uACC4\uC815\uC774 \uC788\uC73C\uC2E0\uAC00\uC694?"), React.createElement("a", {
    href: "login.html",
    className: "is-strong"
  }, "\uB85C\uADF8\uC778")))), foot);
}
var suCss = "\n.wrap{ position:relative; display:grid; place-items:center; width:100%; }\n.card{ position:relative; z-index:2; background:var(--card); border:1px solid rgba(31,26,20,.55); box-shadow:0 0 0 6px rgba(250,250,250,.7),0 30px 80px -20px rgba(31,26,20,.18),0 8px 24px -8px rgba(31,26,20,.10); display:flex; flex-direction:column; align-items:center; gap:22px; transition:transform .35s ease; }\n.card-rounded{ border-radius:36px; padding:48px 56px 40px; }\n.su-card{ width:min(560px, 94vw); }\n.card.is-success{ transform:scale(.985); }\n.card-brand{ display:flex; align-items:center; gap:12px; }\n.card-brand-text .cb-title{ font-weight:700; font-size:18px; letter-spacing:-0.01em; font-family:Inter,\"Noto Sans KR\",sans-serif; }\n.card-brand-text .cb-sub{ font-family:Inter,\"Noto Sans KR\",sans-serif; font-size:9.5px; letter-spacing:0; color:var(--ink-3); margin-top:2px; }\n.su-steps{ display:flex; align-items:center; gap:10px; font-size:12px; color:var(--ink-3); }\n.su-step{ display:flex; align-items:center; gap:6px; }\n.su-step i{ font-style:normal; width:18px; height:18px; border-radius:50%; display:grid; place-items:center; border:1.2px solid var(--ink-3); font:600 10px Inter,\"Noto Sans KR\",sans-serif; }\n.su-step.is-on{ color:var(--ink); font-weight:600; } .su-step.is-on i{ background:var(--ink); border-color:var(--ink); color:#fff; }\n.su-step.is-done i{ background:var(--accent); border-color:var(--accent); color:#fff; }\n.su-step-line{ width:36px; height:1px; background:rgba(31,26,20,.2); }\n.fields{ display:flex; flex-direction:column; gap:10px; width:100%; max-width:380px; }\n.su-fw{ display:flex; flex-direction:column; gap:4px; min-width:0; }\n.su-2col{ display:grid; grid-template-columns:1fr 1fr; gap:10px; }\n.su-kind{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:4px; }\n.su-kind-b{ appearance:none; cursor:pointer; text-align:left; display:flex; flex-direction:column; gap:2px; padding:10px 14px; border-radius:16px; border:1px solid rgba(31,26,20,.16); background:transparent; color:var(--ink-2); font:inherit; transition:border-color .15s,background .15s; }\n.su-kind-b b{ font-size:14px; font-weight:600; color:var(--ink); }\n.su-kind-b span{ font-size:11.5px; color:var(--ink-2); }\n.su-kind-b:hover{ border-color:rgba(31,26,20,.4); }\n.su-kind-b.is-on{ border-color:var(--ink); background:#fff; box-shadow:0 0 0 3px rgba(31,26,20,.06); }\n.su-kind-b:focus-visible{ outline:2px solid var(--ink); outline-offset:2px; }\n.su-note{ font-size:12px; color:var(--ink-2); padding:2px 8px 0; line-height:1.55; }\n.su-sent{ text-align:center; gap:16px; }\n.su-mail{ color:var(--ink); }\n.su-h{ margin:0; font:700 22px/1.3 Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.01em; }\n.su-p{ margin:0; font-size:14px; line-height:1.7; color:var(--ink-2); }\n.su-p b{ color:var(--ink); font-weight:600; }\n.su-flow{ list-style:none; margin:4px 0 0; padding:0; display:flex; gap:14px; font-size:12px; color:var(--ink-2); flex-wrap:wrap; justify-content:center; }\n.su-flow li{ display:flex; align-items:center; gap:6px; }\n.su-flow i{ font-style:normal; width:18px; height:18px; border-radius:50%; display:grid; place-items:center; border:1.2px solid var(--ink-3); font:600 10px Inter,\"Noto Sans KR\",sans-serif; }\n.su-flow li.is-done i{ background:var(--accent); border-color:var(--accent); color:#fff; }\n.su-flow li.is-on{ color:var(--ink); font-weight:600; } .su-flow li.is-on i{ background:var(--ink); border-color:var(--ink); color:#fff; }\n.su-fake{ flex:none; width:100%; max-width:320px; background:var(--accent); }\n.su-fake:hover{ background:#c4664a; }\n.su-sent-links{ display:flex; align-items:center; gap:8px; font-size:12.5px; color:var(--ink-3); flex-wrap:wrap; justify-content:center; }\n.su-link{ appearance:none; border:0; background:transparent; padding:4px 2px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); cursor:pointer; text-decoration:underline; text-underline-offset:3px; }\n.su-link:disabled{ color:var(--ink-3); cursor:default; }\n.su-invite{ max-width:380px; padding:10px 14px; border-radius:14px; background:#fff; border:1px solid rgba(31,26,20,.12); }\n.field{ position:relative; display:flex; align-items:center; border-radius:999px; background:rgba(31,26,20,.04); border:1px solid transparent; transition:background .2s,border-color .2s,box-shadow .2s; padding:0 14px 0 16px; height:48px; }\n.field.is-focus{ background:#fff; border-color:var(--ink); box-shadow:0 0 0 4px rgba(31,26,20,.06); }\n.field.is-err{ border-color:var(--bad); }\n.field-label{ position:absolute; left:18px; top:50%; transform:translateY(-50%); font-size:14px; color:var(--ink-3); pointer-events:none; white-space:nowrap; transition:transform .18s,font-size .18s,color .18s,top .18s; }\n.field.is-focus .field-label,.field.is-filled .field-label{ top:9px; transform:none; font-size:10px; color:var(--ink-2); letter-spacing:0; font-weight:500; }\n.field input{ appearance:none; border:0; outline:0; background:transparent; width:100%; height:100%; padding:14px 0 0; font:500 14.5px Inter,\"Noto Sans KR\",sans-serif; color:var(--ink); min-width:0; }\n.field-eye{ appearance:none; border:0; background:transparent; width:24px; height:24px; border-radius:50%; display:grid; place-items:center; color:var(--ink-3); cursor:pointer; flex-shrink:0; }\n.field-eye:hover{ background:rgba(31,26,20,.08); color:var(--ink); }\n.hint{ display:flex; align-items:center; gap:8px; font-size:12px; padding:0 8px; }\n.hint .dot{ width:6px; height:6px; border-radius:50%; background:currentColor; flex:none; }\n.hint-err{ color:var(--bad); }\n.su-agree{ display:flex; flex-direction:column; gap:6px; padding:4px 6px 0; font-size:12.5px; color:var(--ink-2); }\n.check{ appearance:none; border:0; background:transparent; color:var(--ink-2); display:flex; align-items:flex-start; gap:8px; cursor:pointer; font:inherit; padding:0; text-align:left; }\n.check-box{ width:16px; height:16px; border-radius:6px; border:1.2px solid var(--ink-2); display:grid; place-items:center; color:var(--card); flex:none; margin-top:1px; transition:background .15s,border-color .15s; }\n.check.on .check-box{ background:var(--ink); border-color:var(--ink); }\n.check a{ color:var(--ink); font-weight:500; text-decoration:underline; text-underline-offset:3px; }\n.su-actions{ display:flex; align-items:center; gap:12px; width:100%; max-width:380px; }\n.su-back{ appearance:none; border:0; background:transparent; color:var(--ink-2); font:500 13px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; padding:8px 6px; white-space:nowrap; }\n.su-back:hover{ color:var(--ink); }\n.submit{ appearance:none; border:0; cursor:pointer; flex:1; height:52px; border-radius:999px; background:var(--ink); color:#fff; font:600 15px Inter,\"Noto Sans KR\",sans-serif; display:flex; align-items:center; justify-content:center; gap:10px; position:relative; overflow:hidden; transition:transform .12s,background .2s; }\n.submit:hover{ background:#2a241c; transform:translateY(-1px); } .submit:disabled{ cursor:default; }\n.submit.is-loading .submit-arrow{ animation:suPulse 1s ease-in-out infinite; } @keyframes suPulse{ 0%,100%{opacity:.4} 50%{opacity:1} }\n.submit.is-success{ background:var(--good); }\n.card-foot{ font-size:12px; color:var(--ink-3); display:flex; align-items:center; gap:8px; }\n.card-foot a{ color:var(--ink); text-decoration:none; font-weight:500; } .card-foot a:hover{ text-decoration:underline; text-underline-offset:3px; }\n.success-overlay{ position:fixed; inset:0; z-index:20; display:grid; place-items:center; background:rgba(240,240,240,.72); backdrop-filter:blur(4px); }\n.so-inner{ display:flex; flex-direction:column; align-items:center; gap:14px; color:var(--ink-2); font-size:14px; }\n.so-ring{ width:36px; height:36px; border-radius:50%; border:2px solid rgba(31,26,20,.15); border-top-color:var(--good); animation:suSpin .9s linear infinite; } @keyframes suSpin{ to{ transform:rotate(360deg); } }\n@media (max-width:560px){ .card-rounded{ padding:36px 24px 30px; } .su-2col{ grid-template-columns:1fr; } }\n";
var MONO_CSS = "\n/* \u2500\u2500 \uC2DC\uC548 D \xB7 \uBAA8\uB178 \uCE74\uB4DC \u2500\u2500 */\nbody{ background:#F8F8F8 !important; }\n.mn-page{ min-height:100vh; box-sizing:border-box; background:#F8F8F8; color:#111111; font-family:\"Inter\",\"Noto Sans KR\",system-ui,sans-serif; padding:32px clamp(20px,4vw,56px) 28px; display:flex; flex-direction:column; gap:24px; word-break:keep-all; }\n.mn-top{ display:flex; align-items:center; }\n.mn-logo{ font:700 20px/1 Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.02em; color:#111111; text-decoration:none; }\n.mn-main{ flex:1; display:flex; align-items:center; justify-content:center; padding:16px 0; }\n.mn-card{ width:100%; max-width:420px; background:#FFFFFF; border-radius:12px; padding:40px 36px 32px; box-sizing:border-box; display:flex; flex-direction:column; gap:24px; }\n.mn-h{ margin:0; font:700 24px Inter,\"Noto Sans KR\",sans-serif; letter-spacing:-.02em; }\n.mn-fields{ display:flex; flex-direction:column; gap:14px; }\n.mn-fld{ display:flex; flex-direction:column; gap:6px; font:500 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-in{ height:48px; width:100%; border:1px solid #CFCCC6; border-radius:6px; background:#FFFFFF; padding:0 14px; font:400 15px \"Inter\",Inter,\"Noto Sans KR\",sans-serif; color:#111111; box-sizing:border-box; }\n.mn-in::placeholder{ color:#9C9890; }\n.mn-in:focus{ outline:none; border-color:#111111; box-shadow:0 0 0 3px rgba(17,17,17,.08); }\n.mn-pw{ position:relative; display:flex; }\n.mn-pw .mn-in{ padding-right:48px; }\n.mn-eye{ position:absolute; right:4px; top:4px; width:40px; height:40px; border:0; background:transparent; cursor:pointer; color:#6B6B6B; display:grid; place-items:center; border-radius:6px; }\n.mn-eye:hover{ color:#111111; }\n.mn-hint{ font-size:12.5px; color:#6B6B6B; }\n.mn-hint.is-err{ color:#B5462F; }\n.mn-hint.is-ok{ color:#2F7D4F; }\n.mn-opts{ display:flex; flex-wrap:wrap; gap:18px; font:400 13px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-chk{ display:inline-flex; align-items:center; gap:8px; cursor:pointer; }\n.mn-chk input{ appearance:none; -webkit-appearance:none; margin:0; width:16px; height:16px; border:1.2px solid #111111; border-radius:50%; display:inline-grid; place-content:center; cursor:pointer; flex:none; }\n.mn-chk input:checked{ background:#111111; }\n.mn-chk input:checked::after{ content:\"\"; width:6px; height:3px; border-left:1.5px solid #FFFFFF; border-bottom:1.5px solid #FFFFFF; transform:translateY(-1px) rotate(-45deg); }\n.mn-chk input:focus-visible{ outline:2px solid #111111; outline-offset:2px; }\n.mn-btn{ height:48px; border:1px solid #111111; border-radius:6px; background:#FFFFFF; color:#111111; font:600 14.5px Inter,\"Noto Sans KR\",sans-serif; cursor:pointer; transition:background .15s,color .15s; }\n.mn-btn:hover:not(:disabled){ background:#111111; color:#FFFFFF; }\n.mn-btn:disabled{ cursor:default; opacity:.85; }\n.mn-btn.is-ok{ background:#111111; color:#FFFFFF; }\n.mn-links{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:6px 14px; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; }\n.mn-links a{ color:#444444; text-decoration:none; }\n.mn-links a.is-strong{ color:#111111; font-weight:600; }\n.mn-links a:hover{ text-decoration:underline; text-underline-offset:3px; }\n.mn-sep{ width:1px; height:11px; background:#CFCCC6; }\n.mn-foot{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 24px; font:400 12.5px Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; }\n.mn-help{ display:flex; flex-wrap:wrap; gap:8px 20px; }\n.mn-help button{ appearance:none; border:0; background:transparent; padding:4px 0; font:inherit; color:#111111; cursor:pointer; }\n.mn-help button:hover{ text-decoration:underline; text-underline-offset:3px; }\n.mn-done{ position:fixed; inset:0; z-index:20; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; background:rgba(248,248,248,.85); font:500 14px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-ring{ width:32px; height:32px; border-radius:50%; border:2px solid #E2E2E2; border-top-color:#111111; animation:mnSpin .9s linear infinite; }\n@keyframes mnSpin{ to{ transform:rotate(360deg); } }\n@media (max-width:480px){ .mn-card{ padding:32px 22px 26px; } }\n.mn-in.is-err{ border-color:#B5462F; }\n.mn-note{ font:400 12.5px/1.6 Inter,\"Noto Sans KR\",sans-serif; color:#444444; background:#F8F8F8; border-radius:6px; padding:10px 12px; }\n.mn-agree{ display:flex; flex-direction:column; gap:6px; font:400 13px Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-agree a{ color:#111111; font-weight:600; text-decoration:underline; text-underline-offset:3px; }\n.mn-muted{ color:#6B6B6B; }\n.mn-sent{ align-items:center; text-align:center; }\n.mn-p{ margin:0; font:400 14px/1.75 Inter,\"Noto Sans KR\",sans-serif; color:#444444; }\n.mn-p b{ color:#111111; font-weight:600; }\n.mn-steps{ list-style:none; margin:0; padding:0; display:flex; flex-wrap:wrap; justify-content:center; gap:14px; font:400 12px Inter,\"Noto Sans KR\",sans-serif; color:#6B6B6B; }\n.mn-steps li{ display:flex; align-items:center; gap:6px; }\n.mn-steps i{ font:600 10px Inter,\"Noto Sans KR\",sans-serif; font-style:normal; width:18px; height:18px; border-radius:50%; border:1.2px solid #9C9890; display:grid; place-items:center; }\n.mn-steps li.is-done i, .mn-steps li.is-on i{ background:#111111; border-color:#111111; color:#FFFFFF; }\n.mn-steps li.is-on{ color:#111111; font-weight:600; }\n.mn-sent .mn-btn{ width:100%; }\n.mn-linkbtn{ appearance:none; border:0; background:transparent; padding:2px 0; font:inherit; color:#444444; cursor:pointer; }\n.mn-linkbtn:hover{ text-decoration:underline; text-underline-offset:3px; }\n.mn-linkbtn:disabled{ color:#9C9890; cursor:default; }\n";
(function () {
  var s = document.createElement("style");
  s.id = "signup-css";
  s.textContent = MONO_CSS;
  document.head.appendChild(s);
})();
ReactDOM.createRoot(document.getElementById("app")).render(React.createElement(SignupApp, null));