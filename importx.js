"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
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
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _createForOfIteratorHelper(e, t) { var _n2 = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n2) { if (Array.isArray(e) || (_n2 = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n2 && (e = _n2); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n2 = _n2.call(e); }, n: function n() { u = !0; var r = _n2.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u && null != _n2.return) { var r = _n2.return(); if (Object(r) !== r) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var IMX_SHEETJS = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
var imxLoading = null;
function imxLoadXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (imxLoading) return imxLoading;
  imxLoading = new Promise(function (res, rej) {
    var s = document.createElement("script");
    s.src = IMX_SHEETJS;
    s.async = true;
    s.onload = function () {
      return window.XLSX ? res(window.XLSX) : rej(new Error("XLSX"));
    };
    s.onerror = function () {
      imxLoading = null;
      rej(new Error("엑셀 읽기 도구를 불러오지 못했습니다"));
    };
    document.head.appendChild(s);
  });
  return imxLoading;
}
var imxNorm = function imxNorm(s) {
  return String(s == null ? "" : s).replace(/\(.*?\)|\[.*?\]/g, "").replace(/[\s*_\-.·:/\\]/g, "").toLowerCase();
};
function imxParseDelimited(text) {
  var t = String(text || "").replace(/^﻿/, "");
  var first = t.split(/\r?\n/, 1)[0] || "";
  var delim = (first.match(/\t/g) || []).length >= (first.match(/,/g) || []).length && /\t/.test(first) ? "\t" : ",";
  var rows = [];
  var row = [],
    cell = "",
    q = false;
  for (var i = 0; i < t.length; i++) {
    var c = t[i];
    if (q) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          cell += '"';
          i++;
        } else q = false;
      } else cell += c;
      continue;
    }
    if (c === '"' && cell === "") {
      q = true;
      continue;
    }
    if (c === delim) {
      row.push(cell);
      cell = "";
      continue;
    }
    if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }
    cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter(function (r) {
    return r.some(function (v) {
      return String(v).trim() !== "";
    });
  });
}
function imxReadFile(_x) {
  return _imxReadFile.apply(this, arguments);
}
function _imxReadFile() {
  _imxReadFile = _asyncToGenerator(_regenerator().m(function _callee3(file) {
    var name, buf, text, XLSX, wb, _t3, _t4;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          name = file.name || "";
          if (!/\.(csv|txt|tsv)$/i.test(name)) {
            _context3.n = 2;
            break;
          }
          _context3.n = 1;
          return file.arrayBuffer();
        case 1:
          buf = _context3.v;
          try {
            text = new TextDecoder("utf-8", {
              fatal: true
            }).decode(buf);
          } catch (e) {
            text = new TextDecoder("euc-kr").decode(buf);
          }
          return _context3.a(2, {
            sheets: [{
              name: name.replace(/\.\w+$/, ""),
              rows: imxParseDelimited(text)
            }]
          });
        case 2:
          _context3.n = 3;
          return imxLoadXLSX();
        case 3:
          XLSX = _context3.v;
          _t3 = XLSX;
          _t4 = _t3.read;
          _context3.n = 4;
          return file.arrayBuffer();
        case 4:
          wb = _t4.call(_t3, _context3.v, {
            type: "array",
            cellDates: true
          });
          return _context3.a(2, {
            sheets: wb.SheetNames.map(function (n) {
              var rows = XLSX.utils.sheet_to_json(wb.Sheets[n], {
                header: 1,
                raw: false,
                defval: "",
                dateNF: "yyyy-mm-dd",
                blankrows: false
              });
              return {
                name: n,
                rows: rows.map(function (r) {
                  return r.map(function (v) {
                    return v == null ? "" : String(v);
                  });
                }).filter(function (r) {
                  return r.some(function (v) {
                    return v.trim() !== "";
                  });
                })
              };
            }).filter(function (s) {
              return s.rows.length;
            })
          });
      }
    }, _callee3);
  }));
  return _imxReadFile.apply(this, arguments);
}
function imxFindHeader(rows, fields) {
  var best = 0,
    bestScore = -1;
  rows.slice(0, 10).forEach(function (r, i) {
    var sc = r.filter(function (h) {
      return imxMatchField(h, fields);
    }).length;
    if (sc > bestScore) {
      bestScore = sc;
      best = i;
    }
  });
  return bestScore > 0 ? best : 0;
}
function imxMatchField(header, fields) {
  var h = imxNorm(header);
  if (!h) return null;
  var _iterator = _createForOfIteratorHelper(fields),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var f = _step.value;
      if ([f.label, f.key].concat(_toConsumableArray(f.aliases || [])).some(function (a) {
        return imxNorm(a) === h;
      })) return f.key;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var _iterator2 = _createForOfIteratorHelper(fields),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var _f = _step2.value;
      if ([_f.label].concat(_toConsumableArray(_f.aliases || [])).some(function (a) {
        var n = imxNorm(a);
        return n.length >= 2 && (h.startsWith(n) || h.length >= 3 && n.startsWith(h));
      })) return _f.key;
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return null;
}
var imxDigits = function imxDigits(s) {
  return String(s || "").replace(/\D/g, "");
};
var IMX_TEL_OK = [/^1[5-9]\d{6}$/, /^02\d{7,8}$/, /^0[3-6][1-5]\d{7,8}$/, /^01[016789]\d{7,8}$/, /^070\d{8}$/, /^050\d{8,9}$/, /^080\d{7,8}$/];
function imxFmtPhone(s) {
  var d = imxDigits(s);
  if (!d) return "";
  if (!IMX_TEL_OK.some(function (r) {
    return r.test(d);
  }) && !d.startsWith("0") && IMX_TEL_OK.some(function (r) {
    return r.test("0" + d);
  })) d = "0" + d;
  if (!IMX_TEL_OK.some(function (r) {
    return r.test(d);
  })) return null;
  if (d.length === 8) return d.replace(/^(\d{4})(\d{4})$/, "$1-$2");
  if (d.startsWith("02")) return d.replace(/^(02)(\d{3,4})(\d{4})$/, "$1-$2-$3");
  if (d.length === 12) return d.replace(/^(\d{4})(\d{4})(\d{4})$/, "$1-$2-$3");
  return d.length === 10 ? d.replace(/^(\d{3})(\d{3})(\d{4})$/, "$1-$2-$3") : d.replace(/^(\d{3})(\d{4})(\d{4})$/, "$1-$2-$3");
}
function imxBizOk(d) {
  if (!/^\d{10}$/.test(d)) return false;
  var k = [1, 3, 7, 1, 3, 7, 1, 3, 5];
  var s = 0;
  for (var i = 0; i < 9; i++) s += Number(d[i]) * k[i];
  s += Math.floor(Number(d[8]) * 5 / 10);
  return (10 - s % 10) % 10 === Number(d[9]);
}
function imxDate(s) {
  var t = String(s || "").trim();
  if (!t) return "";
  if (/^\d{5}(\.\d+)?$/.test(t)) {
    var d = new Date(Math.round((Number(t) - 25569) * 864e5));
    return d.toISOString().slice(0, 10);
  }
  var m = t.match(/^(\d{2,4})[.\-/년\s]+(\d{1,2})[.\-/월\s]+(\d{1,2})/);
  if (m) {
    var y = m[1].length === 2 ? "20" + m[1] : m[1];
    return y + "-" + m[2].padStart(2, "0") + "-" + m[3].padStart(2, "0");
  }
  if (/^\d{8}$/.test(t)) return t.slice(0, 4) + "-" + t.slice(4, 6) + "-" + t.slice(6, 8);
  return null;
}
function imxClean(f, raw) {
  var s = String(raw == null ? "" : raw).trim();
  if (!s) return f.dflt ? {
    v: "",
    useDflt: true
  } : {
    v: "",
    err: f.required ? "필수" : ""
  };
  if (f.maxLen && s.length > f.maxLen) return {
    v: s,
    err: f.maxLen + "자 넘음 (" + s.length + "자)"
  };
  if (f.digits && !/^\d+$/.test(s)) return {
    v: s,
    err: "숫자만 입력"
  };
  switch (f.type) {
    case "phone":
      {
        var t = imxFmtPhone(s);
        return t ? {
          v: t
        } : {
          v: s,
          warn: "자릿수가 맞지 않음"
        };
      }
    case "biz":
      {
        var d = imxDigits(s);
        if (d.length !== 10) return {
          v: s,
          warn: "10자리가 아님"
        };
        return {
          v: d.replace(/^(\d{3})(\d{2})(\d{5})$/, "$1-$2-$3"),
          warn: imxBizOk(d) ? "" : "검증번호가 맞지 않음"
        };
      }
    case "email":
      return {
        v: s,
        warn: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s) ? "" : "이메일 모양이 아님"
      };
    case "num":
      {
        var n = Number(s.replace(/[,\s원₩]/g, ""));
        return isNaN(n) ? {
          v: s,
          err: "숫자가 아님"
        } : {
          v: n
        };
      }
    case "date":
      {
        var _d = imxDate(s);
        return _d ? {
          v: _d
        } : {
          v: s,
          err: "날짜 형식"
        };
      }
    case "select":
      {
        var o = (f.options || []).find(function (x) {
          return imxNorm(x) === imxNorm(s);
        }) || f.synonyms && f.synonyms[imxNorm(s)];
        return o ? {
          v: o
        } : {
          v: s,
          err: (f.options || []).join("/") + " 중 하나"
        };
      }
    case "lookup":
      {
        var _n = imxNorm(s);
        var _o = (f.list || []).find(function (x) {
          var t = String(x);
          var i = t.indexOf(" · ");
          return imxNorm(t) === _n || i > 0 && (imxNorm(t.slice(0, i)) === _n || imxNorm(t.slice(i + 3)) === _n);
        });
        return _o ? {
          v: _o
        } : {
          v: s,
          err: "'" + (f.cat || f.label) + "'에 등록되지 않은 값"
        };
      }
    default:
      return {
        v: s
      };
  }
}
function imxGuessSpan(rows, hr) {
  var h2 = rows[hr + 1] || [],
    d = rows.slice(hr + 2, hr + 42);
  if (!h2.length || d.length < 4) return 1;
  var h2Text = h2.filter(function (v) {
    return String(v).trim();
  }).length >= 2 && h2.every(function (v) {
    return !String(v).trim() || !/^[\d,.\-\s]+$/.test(String(v));
  });
  var firstEmpty = function firstEmpty(r) {
    return !String((r || [])[0] || "").trim();
  };
  if (!h2Text || !firstEmpty(h2)) return 1;
  var ok = 0,
    n = 0;
  for (var i = 0; i + 1 < d.length; i += 2) {
    n++;
    if (!firstEmpty(d[i]) && firstEmpty(d[i + 1])) ok++;
  }
  return n && ok / n >= 0.7 ? 2 : 1;
}
var imxSplitLv = function imxSplitLv(x) {
  var t = String(x),
    i = t.indexOf(" · ");
  return i > 0 ? [t.slice(0, i), t.slice(i + 3)] : [t, t];
};
var imxNextCode = function imxNextCode(arr) {
  var nums = arr.map(function (o) {
    var m = String(o).match(/(\d{3,})/);
    return m ? parseInt(m[1], 10) : 0;
  });
  return String((nums.length ? Math.max.apply(Math, _toConsumableArray(nums)) : 0) + 1).padStart(5, "0");
};
var imxVKey = function imxVKey(id) {
  return "nonamed.import." + id + ".values.v1";
};
var imxReadV = function imxReadV(id) {
  try {
    return JSON.parse(localStorage.getItem(imxVKey(id))) || {};
  } catch (e) {
    return {};
  }
};
var imxSaveV = function imxSaveV(id, m) {
  try {
    localStorage.setItem(imxVKey(id), JSON.stringify(m));
  } catch (e) {}
};
var imxKey = function imxKey(id) {
  return "nonamed.import." + id + ".map.v1";
};
var imxReadMap = function imxReadMap(id) {
  try {
    return JSON.parse(localStorage.getItem(imxKey(id))) || {};
  } catch (e) {
    return {};
  }
};
var imxSaveMap = function imxSaveMap(id, m) {
  try {
    localStorage.setItem(imxKey(id), JSON.stringify(m));
  } catch (e) {}
};
function ImportWizard(_ref) {
  var open = _ref.open,
    onClose = _ref.onClose,
    adapter = _ref.adapter,
    list = _ref.list,
    setList = _ref.setList;
  var _React = React,
    uS = _React.useState,
    uM = _React.useMemo,
    uR = _React.useRef,
    uE = _React.useEffect;
  var A = adapter;
  var _uS = uS(1),
    _uS2 = _slicedToArray(_uS, 2),
    step = _uS2[0],
    setStep = _uS2[1];
  var _uS3 = uS(null),
    _uS4 = _slicedToArray(_uS3, 2),
    book = _uS4[0],
    setBook = _uS4[1];
  var _uS5 = uS(0),
    _uS6 = _slicedToArray(_uS5, 2),
    sheetIx = _uS6[0],
    setSheetIx = _uS6[1];
  var _uS7 = uS(0),
    _uS8 = _slicedToArray(_uS7, 2),
    hdrRow = _uS8[0],
    setHdrRow = _uS8[1];
  var _uS9 = uS(1),
    _uS0 = _slicedToArray(_uS9, 2),
    span = _uS0[0],
    setSpan = _uS0[1];
  var _uS1 = uS({}),
    _uS10 = _slicedToArray(_uS1, 2),
    vmap = _uS10[0],
    setVmap = _uS10[1];
  var _uS11 = uS(true),
    _uS12 = _slicedToArray(_uS11, 2),
    vOpen = _uS12[0],
    setVOpen = _uS12[1];
  var _uS13 = uS({}),
    _uS14 = _slicedToArray(_uS13, 2),
    map = _uS14[0],
    setMap = _uS14[1];
  var _uS15 = uS({}),
    _uS16 = _slicedToArray(_uS15, 2),
    edits = _uS16[0],
    setEdits = _uS16[1];
  var _uS17 = uS("update"),
    _uS18 = _slicedToArray(_uS17, 2),
    dup = _uS18[0],
    setDup = _uS18[1];
  var _uS19 = uS("all"),
    _uS20 = _slicedToArray(_uS19, 2),
    tab = _uS20[0],
    setTab = _uS20[1];
  var _uS21 = uS(""),
    _uS22 = _slicedToArray(_uS21, 2),
    busy = _uS22[0],
    setBusy = _uS22[1];
  var _uS23 = uS(""),
    _uS24 = _slicedToArray(_uS23, 2),
    err = _uS24[0],
    setErr = _uS24[1];
  var _uS25 = uS(false),
    _uS26 = _slicedToArray(_uS25, 2),
    drag = _uS26[0],
    setDrag = _uS26[1];
  var _uS27 = uS(""),
    _uS28 = _slicedToArray(_uS27, 2),
    paste = _uS28[0],
    setPaste = _uS28[1];
  var _uS29 = uS(null),
    _uS30 = _slicedToArray(_uS29, 2),
    done = _uS30[0],
    setDone = _uS30[1];
  var _uS31 = uS(null),
    _uS32 = _slicedToArray(_uS31, 2),
    editCell = _uS32[0],
    setEditCell = _uS32[1];
  var _uS33 = uS(false),
    _uS34 = _slicedToArray(_uS33, 2),
    rules = _uS34[0],
    setRules = _uS34[1];
  var fileRef = uR(null);
  uE(function () {
    if (open) {
      setStep(1);
      setBook(null);
      setErr("");
      setEdits({});
      setDone(null);
      setPaste("");
      setTab("all");
    }
  }, [open]);
  uE(function () {
    if (!open) return;
    var k = function k(e) {
      if (e.key === "Escape" && !editCell) onClose();
    };
    window.addEventListener("keydown", k);
    return function () {
      return window.removeEventListener("keydown", k);
    };
  }, [open, editCell]);
  var fields = A.fields;
  var sheet = book && book.sheets[sheetIx];
  var virt = function virt(rows, hr, sp) {
    if (sp !== 2) return {
      hd: rows[hr] || [],
      bd: rows.slice(hr + 1)
    };
    var W = rows.reduce(function (m, r) {
      return Math.max(m, r.length);
    }, 0);
    var pad = function pad(r) {
      var a = (r || []).slice(0, W);
      while (a.length < W) a.push("");
      return a;
    };
    var bd = [];
    for (var i = hr + 2; i < rows.length; i += 2) bd.push([].concat(_toConsumableArray(pad(rows[i])), _toConsumableArray(pad(rows[i + 1]))));
    return {
      hd: [].concat(_toConsumableArray(pad(rows[hr])), _toConsumableArray(pad(rows[hr + 1]))),
      bd: bd
    };
  };
  var V = uM(function () {
    return sheet ? virt(sheet.rows, hdrRow, span) : {
      hd: [],
      bd: []
    };
  }, [sheet, hdrRow, span]);
  var headers = V.hd;
  var body = V.bd;
  var rowNo = function rowNo(ri) {
    return span === 2 ? hdrRow + 3 + ri * 2 : hdrRow + ri + 2;
  };
  var colShown = function colShown(i) {
    return !!String(headers[i] || "").trim() || body.slice(0, 30).some(function (r) {
      return String(r[i] || "").trim();
    });
  };
  var autoMap = function autoMap(rows, hr, sp) {
    var saved = imxReadMap(A.id),
      m = {},
      used = new Set();
    virt(rows, hr, sp || 1).hd.forEach(function (h, i) {
      var sk = saved[imxNorm(h)];
      var k = sk && fields.some(function (f) {
        return f.key === sk;
      }) ? sk : imxMatchField(h, fields);
      if (k && !used.has(k)) {
        m[i] = k;
        used.add(k);
      }
    });
    return m;
  };
  var openBook = function openBook(b) {
    if (!b.sheets.length) {
      setErr("내용이 있는 시트가 없습니다");
      return;
    }
    var si = Math.max(0, b.sheets.findIndex(function (s) {
      return imxFindHeader(s.rows, fields) >= 0 && s.rows.slice(0, 10).some(function (r) {
        return r.some(function (h) {
          return imxMatchField(h, fields);
        });
      });
    }));
    var hr = imxFindHeader(b.sheets[si].rows, fields),
      sp = imxGuessSpan(b.sheets[si].rows, hr);
    setBook(b);
    setSheetIx(si);
    setHdrRow(hr);
    setSpan(sp);
    setMap(autoMap(b.sheets[si].rows, hr, sp));
    setEdits({});
    setVmap(loadV());
    setErr("");
    setStep(2);
  };
  var onFile = function () {
    var _onFile = _asyncToGenerator(_regenerator().m(function _callee(file) {
      var b, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            if (file) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            setBusy("파일을 읽는 중…");
            setErr("");
            _context.p = 2;
            _context.n = 3;
            return imxReadFile(file);
          case 3:
            b = _context.v;
            openBook(_objectSpread({
              name: file.name
            }, b));
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            setErr(_t && _t.message || "파일을 읽지 못했습니다. CSV로 저장해서 올려 보세요.");
          case 5:
            setBusy("");
          case 6:
            return _context.a(2);
        }
      }, _callee, null, [[2, 4]]);
    }));
    function onFile(_x2) {
      return _onFile.apply(this, arguments);
    }
    return onFile;
  }();
  var onPasteText = function onPasteText(text) {
    var rows = imxParseDelimited(text);
    if (rows.length < 2) {
      setErr("머리글 줄과 내용 줄을 함께 복사해 주세요");
      return;
    }
    openBook({
      name: "붙여넣기",
      sheets: [{
        name: "붙여넣기",
        rows: rows
      }]
    });
  };
  var changeSheet = function changeSheet(i) {
    var hr = imxFindHeader(book.sheets[i].rows, fields),
      sp = imxGuessSpan(book.sheets[i].rows, hr);
    setSheetIx(i);
    setHdrRow(hr);
    setSpan(sp);
    setMap(autoMap(book.sheets[i].rows, hr, sp));
    setEdits({});
  };
  var changeHdr = function changeHdr(r) {
    var sp = imxGuessSpan(sheet.rows, r);
    setHdrRow(r);
    setSpan(sp);
    setMap(autoMap(sheet.rows, r, sp));
    setEdits({});
  };
  var changeSpan = function changeSpan(sp) {
    setSpan(sp);
    setMap(autoMap(sheet.rows, hdrRow, sp));
    setEdits({});
  };
  var loadV = function loadV() {
    var sv = imxReadV(A.id),
      out = {};
    fields.forEach(function (f) {
      var m = sv[f.key];
      if (!m || f.type === "phone") return;
      var ok = f.type === "select" ? f.options || [] : f.list || [];
      Object.keys(m).forEach(function (k) {
        if (m[k] === "" || ok.includes(m[k])) (out[f.key] = out[f.key] || {})[k] = {
          to: m[k]
        };
      });
    });
    return out;
  };
  var setCol = function setCol(i, key) {
    return setMap(function (m) {
      var n = _objectSpread({}, m);
      Object.keys(n).forEach(function (c) {
        if (n[c] === key && key) delete n[c];
      });
      if (key) n[i] = key;else delete n[i];
      return n;
    });
  };
  var downloadTemplate = function () {
    var _downloadTemplate = _asyncToGenerator(_regenerator().m(function _callee2() {
      var head, ex, fname, XLSX, ws, wb, guide, g, esc, blob, a, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            head = fields.map(function (f) {
              return f.label + (f.required ? " *" : "");
            });
            ex = fields.map(function (f) {
              return f.example != null ? f.example : "";
            });
            fname = A.title.replace(/\s/g, "") + "_양식.xlsx";
            _context2.p = 1;
            _context2.n = 2;
            return imxLoadXLSX();
          case 2:
            XLSX = _context2.v;
            ws = XLSX.utils.aoa_to_sheet([head, ex]);
            ws["!cols"] = fields.map(function (f) {
              return {
                wch: Math.max(10, f.label.length * 2 + 4)
              };
            });
            wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, A.noun);
            guide = [["칸", "필수", "적는 법"]].concat(_toConsumableArray(fields.map(function (f) {
              return [f.label, f.required ? "필수" : "", f.type === "select" ? (f.options || []).join(" / ") + " 중 하나" : f.type === "phone" ? "숫자만 적어도 됨 (하이픈 자동)" : f.type === "biz" ? "10자리 (하이픈 자동)" : f.type === "num" ? "숫자 (쉼표 있어도 됨)" : f.type === "date" ? "2026-12-03 형식" : f.key === "code" ? f.auto ? "비워 두면 자동으로 붙음" : "직접 입력" : f.type === "lookup" && f.list && f.list.length ? "목록: " + f.list.slice(0, 6).join(" / ") : ""].map(function (t, i) {
                return i === 2 ? [t, f.digits ? "숫자만" : "", f.maxLen ? f.maxLen + "자 이내" : "", f.dflt ? "비우면 " + f.dflt : ""].filter(Boolean).join(" · ") : t;
              });
            })));
            g = XLSX.utils.aoa_to_sheet(guide);
            g["!cols"] = [{
              wch: 16
            }, {
              wch: 6
            }, {
              wch: 36
            }];
            XLSX.utils.book_append_sheet(wb, g, "적는 법");
            XLSX.writeFile(wb, fname);
            _context2.n = 4;
            break;
          case 3:
            _context2.p = 3;
            _t2 = _context2.v;
            esc = function esc(v) {
              return /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
            };
            blob = new Blob(["﻿" + [head, ex].map(function (r) {
              return r.map(esc).join(",");
            }).join("\r\n")], {
              type: "text/csv;charset=utf-8"
            });
            a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = fname.replace(/xlsx$/, "csv");
            a.click();
          case 4:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 3]]);
    }));
    function downloadTemplate() {
      return _downloadTemplate.apply(this, arguments);
    }
    return downloadTemplate;
  }();
  var findPrev = function findPrev(vals) {
    var _iterator3 = _createForOfIteratorHelper(A.match),
      _step3;
    try {
      var _loop = function _loop() {
          var k = _step3.value;
          var v = vals[k];
          if (!v) return 0;
          var nv = k === "biz" ? imxDigits(v) : imxNorm(v);
          var hit = list.find(function (r) {
            var rv = k === "code" ? r.code || r.id : r[k];
            return rv && (k === "biz" ? imxDigits(rv) : imxNorm(rv)) === nv;
          });
          if (hit) return {
            v: {
              prev: hit,
              by: k
            }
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
    return null;
  };
  var rows = uM(function () {
    if (!sheet) return [];
    var seen = {};
    return body.map(function (r, ri) {
      var vals = {},
        errs = {},
        warns = {},
        dflts = [];
      fields.forEach(function (f) {
        var ci = Object.keys(map).find(function (c) {
          return map[c] === f.key;
        });
        var raw = ri + ":" + f.key in edits ? edits[ri + ":" + f.key] : ci != null ? r[ci] : "";
        if (ci == null && !(ri + ":" + f.key in edits)) {
          if (f.dflt) dflts.push(f);else if (f.required) errs[f.key] = "필수";
          return;
        }
        var pm = f.type === "phone" && raw != null && String(raw).trim() ? (vmap[f.key] || {})[imxNorm(raw)] : null;
        if (pm) {
          var _c = imxClean(f, pm.to);
          if (_c.v !== "") vals[f.key] = _c.v;
          if (_c.warn) warns[f.key] = _c.warn;
          return;
        }
        var vm = (f.type === "lookup" || f.type === "select") && raw != null && String(raw).trim() ? (vmap[f.key] || {})[imxNorm(raw)] : null;
        if (vm) {
          if (vm.to) vals[f.key] = vm.to;else if (f.required) errs[f.key] = "필수";
          return;
        }
        var c = imxClean(f, raw);
        if (c.v !== "") vals[f.key] = c.v;
        if (c.useDflt) dflts.push(f);
        if (c.err) errs[f.key] = c.err;
        if (c.warn) warns[f.key] = c.warn;
      });
      if (A.validate && !Object.keys(errs).length) Object.assign(errs, A.validate(vals) || {});
      var idk = vals.code && !A.noCode ? "c:" + imxNorm(vals.code) : "";
      if (idk) {
        if (seen[idk] != null) errs._dup = rowNo(seen[idk]) + "줄과 겹침";else seen[idk] = ri;
      }
      var m = Object.keys(errs).length ? null : findPrev(vals);
      if (!m) dflts.forEach(function (f) {
        vals[f.key] = f.type === "num" ? Number(String(f.dflt).replace(/[^\d.-]/g, "")) || 0 : f.dflt;
      });
      var filled = m ? [] : dflts.map(function (f) {
        return f.key;
      });
      var status = "new",
        diff = [];
      if (Object.keys(errs).length) status = "err";else if (m) {
        diff = fields.filter(function (f) {
          var _m$prev$f$key;
          return vals[f.key] !== undefined && String((_m$prev$f$key = m.prev[f.key]) !== null && _m$prev$f$key !== void 0 ? _m$prev$f$key : "") !== String(vals[f.key]);
        }).map(function (f) {
          return f.key;
        });
        status = diff.length ? dup === "skip" ? "skip" : "upd" : "same";
      }
      return {
        ri: ri,
        vals: vals,
        errs: errs,
        warns: warns,
        status: status,
        prev: m && m.prev,
        by: m && m.by,
        diff: diff,
        filled: filled
      };
    });
  }, [sheet, hdrRow, span, map, edits, dup, list, vmap]);
  var vFields = fields.filter(function (f) {
    return (f.type === "lookup" || f.type === "select" || f.type === "phone") && Object.values(map).includes(f.key);
  });
  var unmatched = uM(function () {
    var out = {};
    vFields.forEach(function (f) {
      var ci = Object.keys(map).find(function (c) {
        return map[c] === f.key;
      });
      var cnts = {};
      body.forEach(function (r, ri) {
        if (ri + ":" + f.key in edits) return;
        var raw = String(r[ci] == null ? "" : r[ci]).trim();
        if (!raw) return;
        var n = imxNorm(raw);
        var c = imxClean(f, raw);
        if (f.type === "phone" ? !c.warn : !c.err) return;
        (cnts[n] = cnts[n] || {
          raw: raw,
          n: n,
          count: 0
        }).count++;
      });
      var opts = f.type === "select" ? f.options || [] : f.type === "phone" ? [] : f.list || [];
      var items = Object.values(cnts).sort(function (a, b) {
        return b.count - a.count;
      }).map(function (it) {
        var c = opts.filter(function (o) {
          var _imxSplitLv = imxSplitLv(o),
            _imxSplitLv2 = _slicedToArray(_imxSplitLv, 2),
            nm = _imxSplitLv2[1];
          var on = imxNorm(nm);
          return on.length >= 1 && it.n.length >= 1 && (on.includes(it.n) || it.n.includes(on));
        });
        return _objectSpread(_objectSpread({}, it), {}, {
          sugg: c.length === 1 ? c[0] : null
        });
      });
      if (items.length) out[f.key] = {
        f: f,
        opts: opts,
        items: items
      };
    });
    return out;
  }, [sheet, hdrRow, span, map, edits, fields]);
  var vLeft = Object.values(unmatched).reduce(function (a, g) {
    return a + g.items.filter(function (it) {
      return !(vmap[g.f.key] || {})[it.n];
    }).length;
  }, 0);
  var vTotal = Object.values(unmatched).reduce(function (a, g) {
    return a + g.items.length;
  }, 0);
  var setV = function setV(fk, n, v) {
    return setVmap(function (m) {
      var x = _objectSpread({}, m[fk] || {});
      if (v == null) delete x[n];else x[n] = v;
      return _objectSpread(_objectSpread({}, m), {}, _defineProperty({}, fk, x));
    });
  };
  var addTarget = function addTarget(g, raw, cur) {
    var taken = [].concat(_toConsumableArray(g.opts), _toConsumableArray(Object.values(cur || {}).filter(function (v) {
      return v.add;
    }).map(function (v) {
      return v.to;
    })));
    return {
      to: imxNextCode(taken) + " · " + raw,
      add: true
    };
  };
  var vBulk = function vBulk(kind) {
    return setVmap(function (m) {
      var next = _objectSpread({}, m);
      Object.values(unmatched).forEach(function (g) {
        var x = _objectSpread({}, next[g.f.key] || {});
        g.items.forEach(function (it) {
          if (x[it.n]) return;
          if (kind === "sugg" && it.sugg) x[it.n] = {
            to: it.sugg
          };else if (kind === "add" && g.f.type === "lookup") x[it.n] = addTarget(g, it.raw, x);else if (kind === "blank") x[it.n] = {
            to: ""
          };
        });
        next[g.f.key] = x;
      });
      return next;
    });
  };
  var cnt = uM(function () {
    return rows.reduce(function (a, r) {
      a[r.status] = (a[r.status] || 0) + 1;
      return a;
    }, {});
  }, [rows]);
  var needMissing = fields.filter(function (f) {
    return f.required && !f.dflt && !Object.values(map).includes(f.key);
  });
  var commitValues = function commitValues() {
    var lists = {};
    try {
      lists = JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}");
    } catch (e) {}
    var beforeLists = JSON.stringify(lists);
    var changed = false;
    var sv = imxReadV(A.id);
    Object.keys(vmap).forEach(function (fk) {
      var f = fields.find(function (x) {
        return x.key === fk;
      });
      if (!f) return;
      if (f.type === "phone") return;
      Object.keys(vmap[fk]).forEach(function (n) {
        var v = vmap[fk][n];
        if (v.add && f.cat && !["거래처", "품목", "재고"].includes(f.cat)) {
          var cur = lists[f.cat] || [];
          if (!cur.includes(v.to)) {
            lists[f.cat] = [].concat(_toConsumableArray(cur), [v.to]);
            changed = true;
          }
        }
        (sv[fk] = sv[fk] || {})[n] = v.to;
      });
    });
    imxSaveV(A.id, sv);
    if (changed) try {
      localStorage.setItem("cc.customLists.v1", JSON.stringify(lists));
    } catch (e) {}
    return changed ? beforeLists : null;
  };
  var apply = function apply() {
    var before = list;
    var beforeLists = commitValues();
    var used = list.map(function (r) {
      return String(r.code || r.id);
    });
    var adds = [],
      upd = {};
    if (A.toRecords) {
      var news = rows.filter(function (r) {
        return r.status === "new";
      }).map(function (r) {
        return _objectSpread({}, r.vals);
      });
      Promise.resolve(A.toRecords(news, list)).then(function (recs) {
        setList(function (prev) {
          return [].concat(_toConsumableArray(prev), _toConsumableArray(recs || []));
        });
        var m = imxReadMap(A.id);
        Object.keys(map).forEach(function (c) {
          var h = imxNorm(headers[c]);
          if (h) m[h] = map[c];
        });
        imxSaveMap(A.id, m);
        setDone({
          added: news.length,
          updated: 0,
          skipped: 0,
          errs: cnt.err || 0,
          before: before,
          beforeLists: beforeLists
        });
        setStep(4);
      });
      return;
    }
    rows.forEach(function (r) {
      if (r.status === "new") {
        var vals = _objectSpread({}, r.vals);
        if (!vals.code) {
          vals.code = A.makeCode(used);
        }
        used.push(String(vals.code));
        adds.push(A.toRecord(vals, null));
      } else if (r.status === "upd") {
        var keep = {};
        r.diff.forEach(function (k) {
          keep[k] = r.vals[k];
        });
        upd[r.prev.id] = A.toRecord(_objectSpread({}, keep), r.prev);
      }
    });
    setList(function (prev) {
      return [].concat(_toConsumableArray(adds.reverse()), _toConsumableArray(prev.map(function (p) {
        return upd[p.id] || p;
      })));
    });
    var m = imxReadMap(A.id);
    Object.keys(map).forEach(function (c) {
      var h = imxNorm(headers[c]);
      if (h) m[h] = map[c];
    });
    imxSaveMap(A.id, m);
    setDone({
      added: adds.length,
      updated: Object.keys(upd).length,
      skipped: (cnt.skip || 0) + (cnt.same || 0),
      errs: cnt.err || 0,
      before: before,
      beforeLists: beforeLists
    });
    setStep(4);
  };
  var undo = function undo() {
    if (done) {
      setList(done.before);
      if (done.beforeLists) try {
        localStorage.setItem("cc.customLists.v1", done.beforeLists);
      } catch (e) {}
      if (window.showToast) window.showToast("일괄 등록을 되돌렸습니다");
      onClose();
    }
  };
  if (!open) return null;
  var ST = {
    new: ["새로", "is-new"],
    upd: ["바뀜", "is-upd"],
    same: ["같음", "is-same"],
    skip: ["건너뜀", "is-same"],
    err: ["오류", "is-err"]
  };
  var shown = rows.filter(function (r) {
    return tab === "all" || (tab === "err" ? r.status === "err" : tab === "new" ? r.status === "new" : r.status === "upd" || r.status === "same" || r.status === "skip");
  });
  var LIMIT = 300;
  var mappedFields = fields.filter(function (f) {
    return Object.values(map).includes(f.key) || Object.keys(edits).some(function (k) {
      return k.endsWith(":" + f.key);
    });
  });
  var STEPS = ["올리기", "칸 맞추기", "확인", "완료"];
  var lbl = function lbl(k) {
    return (fields.find(function (f) {
      return f.key === k;
    }) || {}).label || k;
  };
  var notes = function notes(r) {
    var out = [];
    if (r.errs._dup) out.push(["err", "파일 안 " + r.errs._dup]);
    fields.forEach(function (f) {
      var e = r.errs[f.key];
      if (e) out.push(["err", f.label + ": " + (e === "필수" ? "비어 있음 (필수)" : e)]);
    });
    fields.forEach(function (f) {
      var w = r.warns[f.key];
      if (w) out.push(["warn", f.label + ": " + w]);
    });
    if (r.status !== "err" && r.filled && r.filled.length) out.push(["info", "기본값으로 채움: " + r.filled.map(lbl).join(", ")]);
    if (r.by) out.push(["info", lbl(r.by) + " 같은 " + A.noun + " 있음" + (r.status === "upd" ? " · 바뀜: " + r.diff.map(lbl).join(", ") : r.status === "same" ? " · 바뀐 칸 없음" : r.status === "skip" ? " · 건너뜀" : "")]);
    return out;
  };
  var ofType = function ofType(t) {
    return fields.filter(function (f) {
      return f.type === t;
    }).map(function (f) {
      return f.label;
    });
  };
  var reqs = fields.filter(function (f) {
    return f.required;
  }).map(function (f) {
    return f.label + (f.dflt ? " (기본값 있음)" : "");
  });
  var lim = fields.filter(function (f) {
    return f.maxLen || f.digits;
  });
  var lks = fields.filter(function (f) {
    return f.type === "lookup";
  });
  var dfs = fields.filter(function (f) {
    return f.dflt;
  });
  var codeF = fields.find(function (f) {
    return f.key === "code";
  });
  var RulesBox = function RulesBox() {
    return React.createElement("div", {
      className: "imx-rules"
    }, React.createElement("div", {
      className: "imx-rules-g"
    }, React.createElement("h4", null, React.createElement("span", {
      className: "dot is-err"
    }), "\uC624\uB958 \u2014 \uC774 \uC904\uC740 \uB4F1\uB85D\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4"), React.createElement("ul", null, reqs.length ? React.createElement("li", null, React.createElement("b", null, "\uD544\uC218 \uCE78\uC774 \uBE44\uC5B4 \uC788\uC74C"), " \xB7 ", reqs.join(", ")) : null, lim.map(function (f) {
      return React.createElement("li", {
        key: "l" + f.key
      }, React.createElement("b", null, "\uD615\uC2DD\uC774 \uB2E4\uB984"), " \xB7 ", f.label, ": ", [f.digits ? "숫자만" : "", f.maxLen ? f.maxLen + "자 이내" : ""].filter(Boolean).join(", "));
    }), ofType("num").length ? React.createElement("li", null, React.createElement("b", null, "\uC22B\uC790\uAC00 \uC544\uB2D8"), " \xB7 ", ofType("num").join(", ")) : null, ofType("date").length ? React.createElement("li", null, React.createElement("b", null, "\uB0A0\uC9DC \uD615\uC2DD\uC774 \uC544\uB2D8"), " \xB7 ", ofType("date").join(", ")) : null, fields.filter(function (f) {
      return f.type === "select";
    }).map(function (f) {
      return React.createElement("li", {
        key: f.key
      }, React.createElement("b", null, "\uC815\uD574\uC9C4 \uAC12\uC774 \uC544\uB2D8"), " \xB7 ", f.label, ": ", (f.options || []).join(" / "));
    }), lks.map(function (f) {
      return React.createElement("li", {
        key: "k" + f.key
      }, React.createElement("b", null, "\uB4F1\uB85D\uB418\uC9C0 \uC54A\uC740 \uAC12"), " \xB7 ", f.label, ": '", f.cat, "'\uC5D0 \uB4F1\uB85D\uB41C \uCF54\uB4DC \uB610\uB294 \uC774\uB984\uB9CC \uAC00\uC838\uC634", f.list.length ? " (" + f.list.slice(0, 4).join(", ") + (f.list.length > 4 ? "…" : "") + ")" : " — 등록된 값 없음");
    }), React.createElement("li", null, React.createElement("b", null, "\uD30C\uC77C \uC548\uC5D0\uC11C \uACB9\uCE68"), " \xB7 \uC704\uCABD \uC904\uACFC ", lbl("code"), "\uAC00 \uAC19\uC73C\uBA74 \uB4A4 \uC904\uC744 \uC624\uB958\uB85C \uB46C\uC694"))), React.createElement("div", {
      className: "imx-rules-g"
    }, React.createElement("h4", null, React.createElement("span", {
      className: "dot is-warn"
    }), "\uC8FC\uC758 \u2014 \uB4F1\uB85D\uC740 \uB418\uC9C0\uB9CC \uD55C \uBC88 \uBCF4\uC138\uC694"), React.createElement("ul", null, ofType("biz").length ? React.createElement("li", null, React.createElement("b", null, "\uC0AC\uC5C5\uC790\uBC88\uD638"), " \xB7 10\uC790\uB9AC\uAC00 \uC544\uB2C8\uAC70\uB098 \uAD6D\uC138\uCCAD \uAC80\uC99D\uBC88\uD638 \uACC4\uC0B0\uC774 \uB9DE\uC9C0 \uC54A\uC74C") : null, ofType("phone").length ? React.createElement("li", null, React.createElement("b", null, "\uC804\uD654\uBC88\uD638"), " \xB7 ", ofType("phone").join(", "), ": \uC790\uB9BF\uC218\uAC00 \uB9DE\uC9C0 \uC54A\uC74C (\uB9E8 \uC55E 0\uC774 \uBE60\uC9C4 \uBC88\uD638\uB294 \uC790\uB3D9\uC73C\uB85C \uBD99\uC784)") : null, ofType("email").length ? React.createElement("li", null, React.createElement("b", null, "\uC774\uBA54\uC77C"), " \xB7 \u25CB\u25CB@\u25CB\u25CB.\u25CB\u25CB \uBAA8\uC591\uC774 \uC544\uB2D8") : null)), A.rules ? React.createElement("div", {
      className: "imx-rules-g"
    }, React.createElement("h4", null, React.createElement("span", {
      className: "dot"
    }), A.noun), React.createElement("ul", null, A.rules.map(function (_ref2) {
      var _ref3 = _slicedToArray(_ref2, 2),
        t = _ref3[0],
        d = _ref3[1];
      return React.createElement("li", {
        key: t
      }, React.createElement("b", null, t), " \xB7 ", d);
    }))) : null, A.toRecords ? null : React.createElement("div", {
      className: "imx-rules-g"
    }, React.createElement("h4", null, React.createElement("span", {
      className: "dot"
    }), "\uC774\uBBF8 \uC788\uB294 ", A.noun), React.createElement("ul", null, React.createElement("li", null, React.createElement("b", null, "\uCF54\uB4DC \uAE30\uC900"), " \xB7 ", A.match.map(lbl).join(" → "), "\uAC00 \uAC19\uC740 ", A.noun, "\uB9CC \uC774\uBBF8 \uC788\uB294 \uAC83\uC73C\uB85C \uBD10\uC694. \uCF54\uB4DC\uAC00 \uC5C6\uC73C\uBA74 \uC0C8\uB85C \uB4F1\uB85D"), React.createElement("li", null, React.createElement("b", null, "\uBC14\uB010 \uCE78\uB9CC \uB36E\uC5B4\uC4F0\uAE30"), " \xB7 \uC5D1\uC140\uC5D0 \uAC12\uC774 \uC788\uB294 \uCE78\uB9CC \uBC14\uAFB8\uACE0, \uBE48 \uCE78\uC740 \uC9C0\uAE08 \uAC12\uC744 \uADF8\uB300\uB85C \uB46C\uC694"), React.createElement("li", null, React.createElement("b", null, "\uAC74\uB108\uB6F0\uAE30"), " \xB7 \uC774\uBBF8 \uC788\uB294 ", A.noun, "\uB294 \uC190\uB300\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4"), codeF && codeF.auto ? React.createElement("li", null, React.createElement("b", null, codeF.label, "\uAC00 \uBE44\uC5B4 \uC788\uC73C\uBA74"), " \xB7 \uC800\uC7A5\uD560 \uB54C \uB2E4\uC74C \uBC88\uD638\uB97C \uC790\uB3D9\uC73C\uB85C \uB9E4\uACA8\uC694 (\uC785\uB825\uD654\uBA74 '\uC790\uB3D9' \uC124\uC815)") : null, codeF && !codeF.auto ? React.createElement("li", null, React.createElement("b", null, codeF.label), " \xB7 \uC785\uB825\uD654\uBA74\uC774 \uC9C1\uC811 \uC785\uB825\uC774\uB77C \uAF2D \uC801\uC5B4\uC57C \uD574\uC694") : null, dfs.length ? React.createElement("li", null, React.createElement("b", null, "\uAE30\uBCF8\uAC12"), " \xB7 \uC0C8\uB85C \uB4F1\uB85D\uD560 \uB54C \uBE48 \uCE78\uC740 \uC785\uB825\uD654\uBA74 \uAE30\uBCF8\uAC12\uC73C\uB85C \uCC44\uC6CC\uC694: ", dfs.map(function (f) {
      return f.label + "=" + f.dflt;
    }).join(", ")) : null)));
  };
  return React.createElement("div", {
    className: "imx-root",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": A.title
  }, React.createElement("button", {
    type: "button",
    className: "imx-scrim",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }), React.createElement("section", {
    className: "imx-box"
  }, React.createElement("header", {
    className: "imx-head"
  }, React.createElement("h2", null, A.title), React.createElement("ol", {
    className: "imx-steps"
  }, STEPS.map(function (s, i) {
    return React.createElement("li", {
      key: s,
      className: step === i + 1 ? "is-on" : step > i + 1 ? "is-done" : ""
    }, React.createElement("span", {
      className: "num"
    }, i + 1), s);
  })), React.createElement("button", {
    type: "button",
    className: "imx-x",
    "aria-label": "\uB2EB\uAE30",
    onClick: onClose
  }, React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M4 4l8 8M12 4l-8 8",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })))), step === 1 ? React.createElement("div", {
    className: "imx-body"
  }, React.createElement("label", {
    className: "imx-drop" + (drag ? " is-drag" : ""),
    onDragOver: function onDragOver(e) {
      e.preventDefault();
      setDrag(true);
    },
    onDragLeave: function onDragLeave() {
      return setDrag(false);
    },
    onDrop: function onDrop(e) {
      e.preventDefault();
      setDrag(false);
      onFile(e.dataTransfer.files[0]);
    }
  }, React.createElement("input", {
    ref: fileRef,
    type: "file",
    accept: ".xlsx,.xls,.csv,.tsv,.txt",
    onChange: function onChange(e) {
      onFile(e.target.files[0]);
      e.target.value = "";
    }
  }), React.createElement("svg", {
    width: "28",
    height: "28",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: "M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), React.createElement("b", null, busy || "엑셀 파일을 끌어다 놓거나 눌러서 고르세요")), React.createElement("div", {
    className: "imx-or"
  }, React.createElement("span", null, "\uB610\uB294 \uBD99\uC5EC\uB123\uAE30")), React.createElement("textarea", {
    className: "imx-paste",
    "aria-label": "\uC5D1\uC140\uC5D0\uC11C \uBCF5\uC0AC\uD574 \uBD99\uC5EC\uB123\uAE30",
    value: paste,
    onChange: function onChange(e) {
      return setPaste(e.target.value);
    },
    onPaste: function onPaste(e) {
      var t = e.clipboardData.getData("text");
      if (t && /\t|\n/.test(t)) {
        e.preventDefault();
        setPaste(t);
        onPasteText(t);
      }
    }
  }), err ? React.createElement("p", {
    className: "imx-err",
    role: "alert"
  }, err) : null, React.createElement("footer", {
    className: "imx-foot"
  }, React.createElement("button", {
    type: "button",
    className: "imx-btn",
    onClick: downloadTemplate
  }, "\uC591\uC2DD \uBC1B\uAE30"), React.createElement("span", {
    className: "imx-grow"
  }), React.createElement("button", {
    type: "button",
    className: "imx-btn is-main",
    disabled: !paste.trim(),
    onClick: function onClick() {
      return onPasteText(paste);
    }
  }, "\uB2E4\uC74C"))) : null, step === 2 && sheet ? React.createElement("div", {
    className: "imx-body"
  }, React.createElement("div", {
    className: "imx-bar"
  }, React.createElement("span", {
    className: "imx-file"
  }, book.name), book.sheets.length > 1 ? React.createElement("label", {
    className: "imx-sel"
  }, React.createElement("span", null, "\uC2DC\uD2B8"), React.createElement("select", {
    value: sheetIx,
    onChange: function onChange(e) {
      return changeSheet(Number(e.target.value));
    }
  }, book.sheets.map(function (s, i) {
    return React.createElement("option", {
      key: i,
      value: i
    }, s.name);
  }))) : null, React.createElement("label", {
    className: "imx-sel"
  }, React.createElement("span", null, "\uD55C \uAC74"), React.createElement("select", {
    value: span,
    onChange: function onChange(e) {
      return changeSpan(Number(e.target.value));
    }
  }, React.createElement("option", {
    value: 1
  }, "1\uC904"), React.createElement("option", {
    value: 2
  }, "2\uC904"))), React.createElement("label", {
    className: "imx-sel"
  }, React.createElement("span", null, "\uBA38\uB9AC\uAE00 \uC904"), React.createElement("select", {
    value: hdrRow,
    onChange: function onChange(e) {
      return changeHdr(Number(e.target.value));
    }
  }, sheet.rows.slice(0, 10).map(function (r, i) {
    return React.createElement("option", {
      key: i,
      value: i
    }, i + 1, "\uC904 \xB7 ", r.filter(Boolean).slice(0, 3).join(", "));
  }))), React.createElement("span", {
    className: "imx-grow"
  }), React.createElement("span", {
    className: "imx-hint num"
  }, body.length, "\uAC74")), needMissing.length ? React.createElement("p", {
    className: "imx-err"
  }, "\uAF2D \uD544\uC694\uD55C \uCE78\uC774 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4: ", needMissing.map(function (f) {
    return f.label;
  }).join(", ")) : null, React.createElement("div", {
    className: "imx-map"
  }, React.createElement("div", {
    className: "imx-map-h"
  }, React.createElement("span", null, "\uD30C\uC77C\uC758 \uCE78"), React.createElement("span", null, "\uC608\uC2DC"), React.createElement("span", null, A.noun, " \uCE78")), headers.map(function (h, i) {
    return !colShown(i) ? null : React.createElement("div", {
      key: i,
      className: "imx-map-r" + (map[i] ? "" : " is-off")
    }, React.createElement("b", null, h || React.createElement("em", null, "(\uBE48 \uBA38\uB9AC\uAE00)")), React.createElement("span", {
      className: "imx-ex"
    }, body.slice(0, 3).map(function (r) {
      return r[i];
    }).filter(Boolean).join(" · ") || "—"), React.createElement("select", {
      "aria-label": (h || i + 1 + "번째") + " 칸 맞추기",
      value: map[i] || "",
      onChange: function onChange(e) {
        return setCol(i, e.target.value);
      }
    }, React.createElement("option", {
      value: ""
    }, "\uAC00\uC838\uC624\uC9C0 \uC54A\uC74C"), fields.map(function (f) {
      return React.createElement("option", {
        key: f.key,
        value: f.key
      }, f.label, f.required ? " *" : "", Object.values(map).includes(f.key) && map[i] !== f.key ? " (다른 칸에 연결됨)" : "");
    })));
  })), React.createElement("footer", {
    className: "imx-foot"
  }, React.createElement("button", {
    type: "button",
    className: "imx-btn",
    onClick: function onClick() {
      return setStep(1);
    }
  }, "\uCC98\uC74C\uC73C\uB85C"), React.createElement("span", {
    className: "imx-grow"
  }), React.createElement("button", {
    type: "button",
    className: "imx-btn is-main",
    disabled: needMissing.length > 0 || !Object.keys(map).length,
    onClick: function onClick() {
      setTab(cnt.err ? "err" : "all");
      setStep(3);
    }
  }, "\uB2E4\uC74C"))) : null, step === 3 ? React.createElement("div", {
    className: "imx-body"
  }, React.createElement("div", {
    className: "imx-bar"
  }, React.createElement("div", {
    className: "imx-tabs",
    role: "tablist"
  }, [["all", "전체", rows.length], ["new", "새로", cnt.new || 0]].concat(_toConsumableArray(A.toRecords ? [] : [["upd", "이미 있음", (cnt.upd || 0) + (cnt.same || 0) + (cnt.skip || 0)]]), [["err", "오류", cnt.err || 0]]).map(function (_ref4) {
    var _ref5 = _slicedToArray(_ref4, 3),
      k = _ref5[0],
      l = _ref5[1],
      n = _ref5[2];
    return React.createElement("button", {
      key: k,
      type: "button",
      role: "tab",
      "aria-selected": tab === k,
      className: tab === k ? "is-on" : "",
      onClick: function onClick() {
        return setTab(k);
      }
    }, l, " ", React.createElement("span", {
      className: "num"
    }, n));
  })), React.createElement("button", {
    type: "button",
    className: "imx-rbtn" + (rules ? " is-on" : ""),
    "aria-expanded": rules,
    onClick: function onClick() {
      return setRules(function (v) {
        return !v;
      });
    }
  }, "\uAC80\uC0AC \uADDC\uCE59"), React.createElement("span", {
    className: "imx-grow"
  }), A.toRecords ? null : React.createElement("div", {
    className: "imx-dup",
    role: "group",
    "aria-label": "\uC774\uBBF8 \uC788\uB294 \uD56D\uBAA9"
  }, React.createElement("span", null, "\uC774\uBBF8 \uC788\uC73C\uBA74"), React.createElement("button", {
    type: "button",
    className: dup === "update" ? "is-on" : "",
    "aria-pressed": dup === "update",
    onClick: function onClick() {
      return setDup("update");
    }
  }, "\uBC14\uB010 \uCE78\uB9CC \uB36E\uC5B4\uC4F0\uAE30"), React.createElement("button", {
    type: "button",
    className: dup === "skip" ? "is-on" : "",
    "aria-pressed": dup === "skip",
    onClick: function onClick() {
      return setDup("skip");
    }
  }, "\uAC74\uB108\uB6F0\uAE30"))), rules ? React.createElement(RulesBox, null) : null, vTotal ? React.createElement("div", {
    className: "imx-vm"
  }, React.createElement("div", {
    className: "imx-vm-h"
  }, React.createElement("button", {
    type: "button",
    className: "imx-vm-t",
    "aria-expanded": vOpen,
    onClick: function onClick() {
      return setVOpen(function (v) {
        return !v;
      });
    }
  }, "\uAC12 \uB9DE\uCD94\uAE30 ", React.createElement("span", {
    className: "num"
  }, vLeft ? vLeft + " / " + vTotal + "종 남음" : vTotal + "종 완료")), React.createElement("span", {
    className: "imx-grow"
  }), vOpen ? React.createElement(React.Fragment, null, React.createElement("button", {
    type: "button",
    className: "imx-btn is-sm",
    onClick: function onClick() {
      return vBulk("sugg");
    }
  }, "\uBE44\uC2B7\uD55C \uAC12 \uC790\uB3D9 \uB9DE\uCDA4"), Object.values(unmatched).some(function (g) {
    return g.f.type === "lookup";
  }) ? React.createElement("button", {
    type: "button",
    className: "imx-btn is-sm",
    onClick: function onClick() {
      return vBulk("add");
    }
  }, "\uB0A8\uC740 \uAC12 \uBAA8\uB450 \uC0C8\uB85C \uB4F1\uB85D") : null, React.createElement("button", {
    type: "button",
    className: "imx-btn is-sm",
    onClick: function onClick() {
      return vBulk("blank");
    }
  }, "\uB0A8\uC740 \uAC12 \uBAA8\uB450 \uBE44\uC6B0\uAE30"), React.createElement("button", {
    type: "button",
    className: "imx-btn is-sm",
    onClick: function onClick() {
      return setVmap({});
    }
  }, "\uCC98\uC74C\uB300\uB85C")) : null), vOpen ? Object.values(unmatched).map(function (g) {
    return React.createElement("div", {
      key: g.f.key,
      className: "imx-vm-g"
    }, React.createElement("div", {
      className: "imx-vm-r imx-vm-hd"
    }, React.createElement("span", null, g.f.label, " \xB7 \uD30C\uC77C\uC758 \uAC12"), React.createElement("span", {
      className: "num"
    }, "\uC904 \uC218"), React.createElement("span", null, g.f.type === "phone" ? "고친 번호" : g.f.cat || g.f.label)), g.f.type === "phone" ? g.items.slice(0, 200).map(function (it) {
      var v = (vmap[g.f.key] || {})[it.n];
      var bad = v && v.to !== "" && !imxFmtPhone(v.to);
      return React.createElement("div", {
        key: it.n,
        className: "imx-vm-r" + (v && !bad ? " is-done" : "")
      }, React.createElement("b", null, it.raw), React.createElement("span", {
        className: "num"
      }, it.count.toLocaleString("ko-KR")), React.createElement("span", {
        className: "imx-vm-tel"
      }, React.createElement("input", {
        key: v ? v.to : "",
        inputMode: "tel",
        className: bad ? "is-bad" : "",
        defaultValue: v ? imxFmtPhone(v.to) || v.to : it.raw,
        onBlur: function onBlur(e) {
          var x = e.target.value.trim();
          if (x === it.raw.trim() && !v) return;
          setV(g.f.key, it.n, x === it.raw.trim() ? null : {
            to: x
          });
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === "Enter") e.currentTarget.blur();
        }
      }), React.createElement("button", {
        type: "button",
        className: "imx-btn is-sm" + (v && v.to === "" ? " is-on" : ""),
        onClick: function onClick() {
          return setV(g.f.key, it.n, v && v.to === "" ? null : {
            to: ""
          });
        }
      }, "\uBE44\uC6B0\uAE30")));
    }) : g.items.slice(0, 200).map(function (it) {
      var v = (vmap[g.f.key] || {})[it.n];
      var sel = !v ? "" : v.add ? "__add" : v.to === "" ? "__blank" : v.to;
      return React.createElement("div", {
        key: it.n,
        className: "imx-vm-r" + (v ? " is-done" : "")
      }, React.createElement("b", null, it.raw), React.createElement("span", {
        className: "num"
      }, it.count.toLocaleString("ko-KR")), React.createElement("select", {
        value: sel,
        onChange: function onChange(e) {
          var x = e.target.value;
          setV(g.f.key, it.n, !x ? null : x === "__add" ? addTarget(g, it.raw, vmap[g.f.key]) : x === "__blank" ? {
            to: ""
          } : {
            to: x
          });
        }
      }, React.createElement("option", {
        value: ""
      }, it.sugg ? "고르기 (비슷한 값: " + imxSplitLv(it.sugg)[1] + ")" : "고르기"), g.opts.map(function (o) {
        return React.createElement("option", {
          key: o,
          value: o
        }, o);
      }), g.f.type === "lookup" ? React.createElement("option", {
        value: "__add"
      }, v && v.add ? "새로 등록 · " + v.to : "+ 새로 등록") : null, React.createElement("option", {
        value: "__blank"
      }, "\uBE44\uC6B0\uAE30")));
    }), g.items.length > 200 ? React.createElement("p", {
      className: "imx-hint",
      style: {
        padding: "6px 12px"
      }
    }, "200 / ", g.items.length, "\uC885 \u2014 \uB098\uBA38\uC9C0\uB294 \uC704 \uBC84\uD2BC\uC73C\uB85C \uD55C \uBC88\uC5D0") : null);
  }) : null) : null, React.createElement("div", {
    className: "imx-grid-w"
  }, React.createElement("table", {
    className: "imx-grid"
  }, React.createElement("thead", null, React.createElement("tr", null, React.createElement("th", {
    className: "num"
  }, "\uC904"), React.createElement("th", null, "\uC0C1\uD0DC"), mappedFields.map(function (f) {
    return React.createElement("th", {
      key: f.key
    }, f.label);
  }), React.createElement("th", {
    className: "imx-note-h"
  }, "\uD655\uC778\uD560 \uC810"))), React.createElement("tbody", null, shown.slice(0, LIMIT).map(function (r) {
    return React.createElement("tr", {
      key: r.ri,
      className: "is-" + r.status
    }, React.createElement("td", {
      className: "num imx-rn"
    }, rowNo(r.ri)), React.createElement("td", null, React.createElement("span", {
      className: "imx-st " + ST[r.status][1]
    }, ST[r.status][0])), mappedFields.map(function (f) {
      var _r$prev$f$key, _r$vals$f$key;
      var k = r.ri + ":" + f.key,
        e = r.errs[f.key],
        w = r.warns[f.key],
        ch = r.status === "upd" && r.diff.includes(f.key);
      var isEd = editCell === k;
      return React.createElement("td", {
        key: f.key,
        className: (e ? "has-err " : w ? "has-warn " : "") + (ch ? "is-chg " : "") + (f.type === "num" ? "num is-n" : ""),
        title: e || w || (ch ? "지금: " + ((_r$prev$f$key = r.prev[f.key]) !== null && _r$prev$f$key !== void 0 ? _r$prev$f$key : "") : ""),
        onClick: function onClick() {
          return setEditCell(k);
        }
      }, isEd ? React.createElement("input", {
        autoFocus: true,
        defaultValue: k in edits ? edits[k] : (_r$vals$f$key = r.vals[f.key]) !== null && _r$vals$f$key !== void 0 ? _r$vals$f$key : body[r.ri][Object.keys(map).find(function (c) {
          return map[c] === f.key;
        })] || "",
        onBlur: function onBlur(ev) {
          var v = ev.target.value;
          setEdits(function (x) {
            return _objectSpread(_objectSpread({}, x), {}, _defineProperty({}, k, v));
          });
          setEditCell(null);
        },
        onKeyDown: function onKeyDown(ev) {
          if (ev.key === "Enter") ev.target.blur();
          if (ev.key === "Escape") {
            ev.stopPropagation();
            setEditCell(null);
          }
        }
      }) : React.createElement(React.Fragment, null, f.key === "code" && f.auto && !r.vals.code ? React.createElement("em", {
        className: "imx-auto"
      }, "\uC790\uB3D9") : r.vals[f.key] != null ? f.type === "num" && typeof r.vals[f.key] === "number" ? r.vals[f.key].toLocaleString("ko-KR") : String(r.vals[f.key]) : ""));
    }), React.createElement("td", {
      className: "imx-note"
    }, notes(r).map(function (_ref6, i) {
      var _ref7 = _slicedToArray(_ref6, 2),
        t = _ref7[0],
        m = _ref7[1];
      return React.createElement("span", {
        key: i,
        className: "is-" + t
      }, m);
    })));
  }))), shown.length > LIMIT ? React.createElement("p", {
    className: "imx-hint",
    style: {
      padding: "8px 10px"
    }
  }, LIMIT, " / ", shown.length, "\uC904") : null, !shown.length ? React.createElement("p", {
    className: "imx-hint",
    style: {
      padding: "20px 10px"
    }
  }, "\uD574\uB2F9\uD558\uB294 \uC904\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null), React.createElement("footer", {
    className: "imx-foot"
  }, React.createElement("button", {
    type: "button",
    className: "imx-btn",
    onClick: function onClick() {
      return setStep(2);
    }
  }, "\uCE78 \uB2E4\uC2DC \uB9DE\uCD94\uAE30"), React.createElement("span", {
    className: "imx-grow"
  }), React.createElement("button", {
    type: "button",
    className: "imx-btn is-main",
    disabled: !((cnt.new || 0) + (cnt.upd || 0)),
    onClick: apply
  }, [cnt.new ? cnt.new + "건 새로 등록" : "", cnt.upd ? cnt.upd + "건 덮어쓰기" : ""].filter(Boolean).join(" · ") || "등록할 줄이 없습니다"))) : null, step === 4 && done ? React.createElement("div", {
    className: "imx-body imx-done"
  }, React.createElement("svg", {
    width: "40",
    height: "40",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true"
  }, React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10",
    fill: "#111"
  }), React.createElement("path", {
    d: "M7.5 12.5l3 3 6-6.5",
    stroke: "#fff",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), React.createElement("h3", null, A.noun, " ", done.added + done.updated, "\uAC74\uC744 \uBC18\uC601\uD588\uC2B5\uB2C8\uB2E4"), React.createElement("ul", {
    className: "num"
  }, React.createElement("li", null, "\uC0C8\uB85C \uB4F1\uB85D ", React.createElement("b", null, done.added)), A.toRecords ? null : React.createElement("li", null, "\uB36E\uC5B4\uC4F0\uAE30 ", React.createElement("b", null, done.updated)), A.toRecords ? null : React.createElement("li", null, "\uAC74\uB108\uB700\xB7\uAC19\uC74C ", React.createElement("b", null, done.skipped)), done.errs ? React.createElement("li", {
    className: "is-err"
  }, "\uC624\uB958\uB85C \uBE60\uC9D0 ", React.createElement("b", null, done.errs)) : null), React.createElement("footer", {
    className: "imx-foot"
  }, React.createElement("button", {
    type: "button",
    className: "imx-btn",
    onClick: undo
  }, "\uB418\uB3CC\uB9AC\uAE30"), React.createElement("span", {
    className: "imx-grow"
  }), React.createElement("button", {
    type: "button",
    className: "imx-btn is-main",
    onClick: onClose
  }, "\uB2EB\uAE30"))) : null));
}
window.ImportWizard = ImportWizard;
function imxFieldsFrom(base, metaKey, slots) {
  var m = {};
  try {
    m = JSON.parse(localStorage.getItem(metaKey)) || {};
  } catch (e) {}
  var lists = {};
  try {
    lists = JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}");
  } catch (e) {}
  var deco = function deco(f, x) {
    x = x || {};
    var g = _objectSpread({}, f);
    if (x.label && x.label !== f.label) {
      g.label = x.label;
      g.aliases = [].concat(_toConsumableArray(f.aliases || []), [f.label]);
    }
    if (f.key === "code") {
      g.auto = (x.fmt || "auto") === "auto";
      g.required = !g.auto;
      if (x.fmt === "num") g.digits = true;
      if (x.maxLen && !g.auto) g.maxLen = Number(x.maxLen);
    } else {
      g.required = !!(f.required || x.required);
      if (x.maxLen) g.maxLen = Number(x.maxLen);
    }
    if (x.dflt && f.key !== "code") g.dflt = x.dflt;
    if (g.type === "lookup" || /^grp\d+$/.test(f.key)) {
      g.type = "lookup";
      var cands = [x.srcCat, g.label, f.label].filter(Boolean);
      var ext = function ext(c) {
        return c === "거래처" && window.partnerLookupOptions ? window.partnerLookupOptions() : (c === "품목" || c === "재고") && window.itemLookupOptions ? window.itemLookupOptions() : null;
      };
      g.cat = x.srcCat || cands.find(function (c) {
        return lists[c];
      }) || g.label;
      g.list = ext(g.cat) || lists[g.cat] || [];
    }
    return g;
  };
  var out = base.filter(function (f) {
    return !(m[f.key] && m[f.key].hide);
  }).map(function (f) {
    return deco(f, m[f.key]);
  });
  (slots || []).forEach(function (s) {
    var x = m[s.key];
    if (!x || !x.on || x.hide) return;
    out.push(deco({
      key: s.key,
      label: s.label,
      type: s.type === "num" ? "num" : s.type === "lookup" ? "lookup" : s.type === "date" ? "date" : "text",
      aliases: [s.label]
    }, x));
  });
  return out;
}
window.imxFieldsFrom = imxFieldsFrom;
function imxCodeGen(metaKey, fallbackPat, fallbackLen) {
  return function (used) {
    var m = {};
    try {
      m = (JSON.parse(localStorage.getItem(metaKey)) || {}).code || {};
    } catch (e) {}
    var pat = m.fmt === "auto" && m.autoPat ? m.autoPat : fallbackPat;
    var all = /partner|account|employee/.test(metaKey) && window.nmSharedCodes ? [].concat(_toConsumableArray(used || []), _toConsumableArray(window.nmSharedCodes())) : used;
    return (window.nextAutoCode || function (p) {
      return p;
    })(pat, all, m.maxLen || fallbackLen);
  };
}
window.imxCodeGen = imxCodeGen;
(function imxStyle() {
  if (document.getElementById("imx-style")) return;
  var st = document.createElement("style");
  st.id = "imx-style";
  st.textContent = "\n.imx-root{ position:fixed; inset:0; z-index:400; display:grid; place-items:center; font-family:Inter,\"Noto Sans KR\",system-ui,sans-serif; color:#111; }\n.imx-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); cursor:default; }\n.imx-box{ position:relative; width:min(1080px,94vw); max-height:90vh; background:#fff; border-radius:16px; box-shadow:0 30px 80px rgba(0,0,0,.25); display:flex; flex-direction:column; overflow:hidden; }\n.imx-head{ display:flex; align-items:center; gap:16px; padding:18px 22px 14px; border-bottom:1px solid #F0F0F0; }\n.imx-head h2{ margin:0; font-size:18px; font-weight:700; white-space:nowrap; }\n.imx-steps{ display:flex; gap:4px; list-style:none; margin:0 auto 0 8px; padding:0; }\n.imx-steps li{ display:flex; align-items:center; gap:6px; height:28px; padding:0 10px; border-radius:999px; font-size:12px; color:#9A9A9A; }\n.imx-steps li .num{ width:18px; height:18px; border-radius:50%; display:grid; place-items:center; background:#EEEEEE; font-size:11px; font-weight:600; color:#6B6B6B; }\n.imx-steps li.is-on{ color:#111; font-weight:600; background:#F3F3F3; } .imx-steps li.is-on .num{ background:#111; color:#fff; }\n.imx-steps li.is-done{ color:#444; } .imx-steps li.is-done .num{ background:#444; color:#fff; }\n.imx-x{ width:34px; height:34px; border:0; border-radius:9px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#111; } .imx-x:hover{ background:#F1F1F1; }\n.imx-body{ display:flex; flex-direction:column; gap:12px; padding:16px 22px 0; min-height:0; flex:1; overflow:hidden; }\n.imx-drop{ position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; min-height:200px; border:1.5px dashed #CFCFCF; border-radius:12px; background:#FAFAFA; color:#444; cursor:pointer; text-align:center; padding:20px; }\n.imx-drop:hover, .imx-drop.is-drag{ border-color:#111; background:#F3F3F3; }\n.imx-drop input{ position:absolute; inset:0; opacity:0; cursor:pointer; }\n.imx-drop b{ font-size:15px; font-weight:600; color:#111; } .imx-drop span{ font-size:12px; color:#6B6B6B; }\n.imx-or{ display:flex; align-items:center; gap:10px; font-size:12px; color:#6B6B6B; } .imx-or::before,.imx-or::after{ content:\"\"; flex:1; height:1px; background:#EEEEEE; }\n.imx-paste{ min-height:90px; resize:vertical; border:1px solid #E2E2E2; border-radius:10px; padding:10px 12px; font:13px/1.5 ui-monospace,Menlo,monospace; outline:none; }\n.imx-paste:focus{ border-color:#111; }\n.imx-err{ margin:0; padding:9px 12px; border-radius:9px; background:#FBEDE4; color:#9A3F14; font-size:13px; }\n.imx-foot{ display:flex; align-items:center; gap:10px; padding:14px 0 18px; border-top:1px solid #F0F0F0; margin-top:auto; flex-wrap:wrap; }\n.imx-grow{ flex:1; }\n.imx-hint{ font-size:12px; color:#6B6B6B; }\n.imx-btn{ height:40px; padding:0 16px; border:1px solid #DADADA; border-radius:10px; background:#fff; font:inherit; font-size:14px; cursor:pointer; color:#111; }\n.imx-btn:hover{ background:#F6F6F6; } .imx-btn.is-main{ border:0; background:#111; color:#fff; font-weight:600; } .imx-btn.is-main:hover{ background:#2A2A2A; }\n.imx-btn:disabled{ opacity:.4; cursor:default; }\n.imx-vm{ border:1px solid #EEEEEE; border-radius:10px; background:#FAFAFA; margin:0 0 12px; max-height:46vh; overflow:auto; }\n.imx-vm-h{ display:flex; align-items:center; gap:6px; flex-wrap:wrap; padding:8px 12px; position:sticky; top:0; background:#FAFAFA; z-index:1; }\n.imx-vm-t{ appearance:none; border:0; background:none; font:600 13px \"Noto Sans KR\",Inter,sans-serif; color:#111; cursor:pointer; display:inline-flex; gap:8px; align-items:center; padding:4px 0; }\n.imx-vm-t .num{ font-weight:500; color:#B4501F; font-size:12px; }\n.imx-btn.is-sm{ height:30px; padding:0 10px; font-size:12.5px; }\n.imx-vm-g{ background:#fff; border-top:1px solid #EEEEEE; }\n.imx-vm-r{ display:grid; grid-template-columns:minmax(120px,1fr) 70px 280px; gap:12px; align-items:center; padding:6px 12px; border-bottom:1px solid #F3F3F3; font-size:13px; }\n.imx-vm-r.is-done b{ color:#6B6B6B; font-weight:500; }\n.imx-vm-r .num{ text-align:right; color:#6B6B6B; }\n.imx-vm-hd{ font-size:12px; color:#6B6B6B; background:#FCFCFC; }\n.imx-vm-r select{ height:30px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font:inherit; font-size:13px; padding:0 8px; max-width:280px; }\n.imx-vm-r:not(.is-done) select{ border-color:#E8B79C; }\n.imx-vm-tel{ display:flex; gap:6px; align-items:center; }\n.imx-vm-tel input{ flex:1; min-width:0; height:30px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font:inherit; font-size:13px; padding:0 8px; }\n.imx-vm-r:not(.is-done) .imx-vm-tel input, .imx-vm-tel input.is-bad{ border-color:#E8B79C; }\n.imx-vm-tel .imx-btn.is-on{ background:#111; color:#fff; border-color:#111; }\n@media (max-width:760px){ .imx-vm-tel{ grid-column:1/-1; } .imx-vm-tel input{ height:40px; font-size:16px; } }\n@media (max-width:760px){ .imx-vm-r{ grid-template-columns:1fr 50px; } .imx-vm-r select{ grid-column:1/-1; max-width:none; } }\n.imx-bar{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; }\n.imx-file{ font-size:13px; font-weight:600; max-width:260px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.imx-sel{ display:flex; align-items:center; gap:6px; font-size:12px; color:#6B6B6B; }\n.imx-sel select, .imx-map-r select{ height:32px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font:inherit; font-size:13px; padding:0 8px; color:#111; max-width:260px; }\n.imx-map{ overflow:auto; border:1px solid #EEEEEE; border-radius:10px; min-height:0; }\n.imx-map-h, .imx-map-r{ display:grid; grid-template-columns:minmax(120px,1fr) minmax(140px,1.4fr) 220px; gap:12px; align-items:center; padding:8px 12px; }\n.imx-map-h{ position:sticky; top:0; background:#FAFAFA; font-size:12px; color:#6B6B6B; border-bottom:1px solid #EEEEEE; }\n.imx-map-r{ border-bottom:1px solid #F3F3F3; font-size:13px; } .imx-map-r b{ font-weight:600; } .imx-map-r b em{ color:#9A9A9A; font-weight:400; }\n.imx-map-r.is-off b{ color:#9A9A9A; } .imx-map-r.is-off select{ color:#9A9A9A; }\n.imx-ex{ color:#6B6B6B; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12px; }\n.imx-tabs{ display:flex; gap:3px; background:#EEEEEE; border-radius:10px; padding:3px; }\n.imx-tabs button{ height:30px; padding:0 12px; border:0; border-radius:7px; background:transparent; font:inherit; font-size:13px; color:#444; cursor:pointer; }\n.imx-tabs button.is-on{ background:#fff; color:#111; font-weight:600; } .imx-tabs .num{ color:#9A9A9A; margin-left:2px; }\n.imx-dup{ display:flex; align-items:center; gap:4px; font-size:12px; color:#6B6B6B; }\n.imx-dup button{ height:30px; padding:0 10px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font:inherit; font-size:12px; cursor:pointer; color:#444; }\n.imx-dup button.is-on{ border-color:#111; color:#111; font-weight:600; }\n.imx-grid-w{ overflow:auto; border:1px solid #EEEEEE; border-radius:10px; min-height:120px; flex:1; }\n.imx-grid{ border-collapse:separate; border-spacing:0; font-size:13px; min-width:100%; }\n.imx-grid th{ position:sticky; top:0; z-index:1; background:#FAFAFA; text-align:left; font-weight:500; font-size:12px; color:#6B6B6B; padding:8px 10px; border-bottom:1px solid #EEEEEE; white-space:nowrap; }\n.imx-grid td{ padding:7px 10px; border-bottom:1px solid #F3F3F3; white-space:nowrap; max-width:240px; overflow:hidden; text-overflow:ellipsis; cursor:text; vertical-align:top; }\n.imx-grid td.is-n{ text-align:right; }\n.imx-grid td small{ display:block; font-size:11px; margin-top:2px; }\n.imx-grid td.has-err{ background:#FDF1EA; } .imx-grid td.has-err small{ color:#B4501F; font-weight:600; }\n.imx-grid td.has-warn small{ color:#8A6D1F; }\n.imx-grid td.is-chg{ background:#F3F7FF; }\n.imx-grid td input{ width:100%; min-width:100px; height:28px; border:1.5px solid #111; border-radius:6px; padding:0 6px; font:inherit; outline:none; }\n.imx-rn{ color:#9A9A9A; font-size:11px; cursor:default !important; }\n.imx-grid th.imx-note-h, .imx-grid td.imx-note{ position:sticky; right:0; background:#fff; border-left:1px solid #EEEEEE; min-width:220px; max-width:300px; white-space:normal; }\n.imx-grid th.imx-note-h{ background:#FAFAFA; z-index:2; }\n.imx-grid td.imx-note span{ display:block; font-size:12px; line-height:1.5; color:#6B6B6B; }\n.imx-grid td.imx-note span.is-err{ color:#B4501F; font-weight:600; } .imx-grid td.imx-note span.is-warn{ color:#8A6D1F; }\n.imx-grid td.has-warn{ background:#FBF6E6; }\n.imx-rbtn{ height:32px; padding:0 12px; margin-left:8px; border:1px solid #E4E4E4; border-radius:8px; background:#fff; font:inherit; font-size:13px; color:#444; cursor:pointer; }\n.imx-rbtn.is-on{ background:#111; border-color:#111; color:#fff; }\n.imx-rules{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin:0 0 12px; padding:14px 16px; border:1px solid #EEEEEE; border-radius:10px; background:#FAFAFA; font-size:12.5px; color:#444; }\n.imx-rules-top{ grid-column:1/-1; margin:0; font-size:12px; color:#6B6B6B; }\n.imx-rules h4{ margin:0 0 6px; font-size:13px; font-weight:600; color:#111; display:flex; align-items:center; gap:6px; }\n.imx-rules .dot{ width:8px; height:8px; border-radius:50%; background:#BDBDBD; } .imx-rules .dot.is-err{ background:#B4501F; } .imx-rules .dot.is-warn{ background:#C9A227; }\n.imx-rules ul{ margin:0; padding:0; list-style:none; } .imx-rules li{ margin:0 0 4px; line-height:1.5; } .imx-rules li b{ font-weight:600; color:#111; } .imx-rules em{ font-style:normal; color:#8A8A8A; }\n@media (max-width:760px){ .imx-rules{ grid-template-columns:1fr; } .imx-grid th.imx-note-h, .imx-grid td.imx-note{ position:static; min-width:180px; } }\n.imx-why{ display:block; font-size:11px; color:#6B6B6B; margin-top:3px; } .imx-why.is-err{ color:#B4501F; font-weight:600; }\n.imx-auto{ font-style:normal; font-size:11px; color:#9A9A9A; }\n.imx-st{ display:inline-block; font-size:11px; font-weight:600; border-radius:999px; padding:2px 8px; }\n.imx-st.is-new{ background:#E6F2EB; color:#1F7A4D; } .imx-st.is-upd{ background:#E8EEFB; color:#2C4A7C; }\n.imx-st.is-same{ background:#F1F1F1; color:#6B6B6B; } .imx-st.is-err{ background:#FBEDE4; color:#B4501F; }\n.imx-done{ align-items:center; text-align:center; padding-top:36px; }\n.imx-done h3{ margin:6px 0 0; font-size:18px; }\n.imx-done ul{ list-style:none; padding:0; margin:6px 0 20px; display:flex; gap:18px; font-size:13px; color:#444; flex-wrap:wrap; justify-content:center; }\n.imx-done li b{ margin-left:4px; color:#111; } .imx-done li.is-err b{ color:#B4501F; }\n.imx-done .imx-foot{ width:100%; }\n@media (max-width:760px){\n  .imx-root{ place-items:end stretch; }\n  .imx-box{ width:100vw; max-height:94vh; border-radius:18px 18px 0 0; }\n  .imx-head{ flex-wrap:wrap; gap:8px; padding:14px 16px 10px; } .imx-steps{ order:3; width:100%; margin:0; overflow-x:auto; }\n  .imx-body{ padding:12px 16px 0; }\n  .imx-map-h{ display:none; } .imx-map-r{ grid-template-columns:1fr; gap:4px; } .imx-map-r select{ max-width:none; width:100%; }\n  .imx-dup{ width:100%; }\n}";
  document.head.appendChild(st);
})();