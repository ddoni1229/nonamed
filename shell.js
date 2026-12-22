"use strict";

function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
(function () {
  var st = document.createElement("style");
  st.id = "nm-tone";
  st.textContent = "body .topbar{background:rgba(248,248,248,.9);border-bottom:0;}" + "body .kpis{background:#EEEEEE;padding:6px;border-radius:12px;gap:6px;}" + "body .kpi{border:0;border-radius:8px;background:#fff;box-shadow:none;padding:16px 20px;}" + "body .kpi::before{display:none;}" + "body .kpi-k{font-family:inherit;font-size:13px;letter-spacing:0;text-transform:none;color:#6B6B6B;}" + "body .kpi-n{font-family:inherit;font-size:22px;font-weight:700;letter-spacing:-.01em;}" + "body .view-tabs{background:#EEEEEE;border:0;border-radius:10px;padding:4px;}" + "body .view-tab{font-family:inherit;font-weight:500;color:#444;padding:8px 18px;border-radius:7px;}" + "body .view-tab.is-on{background:#fff;color:#111;font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.06);}" + "body .period-bar,body .toolbar,body .summary-bar{border:0;border-radius:12px;}" + "body .table-card{border:0;border-radius:12px;}" + "html body,body button,body input,body select,body textarea{font-family:Inter,'Noto Sans KR','Pretendard',system-ui,-apple-system,sans-serif;}" + "body table,body .num,body .kpi-n{font-variant-numeric:tabular-nums;}" + "body code,body kbd,body pre{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;}" + "body .t-row{border-bottom:1px solid #F0F0F0;min-height:40px;transition:background .1s;}" + "body .t-row:hover{background:#F6F6F6;}" + "body .table-card .t-row > *:not(:last-child){border-right:0;}" + "body .table-card:has(.cfg-hint) .t-row > *:not(:last-child){border-right:1px dashed #E2E2E2;}" + "body .t-row.is-checked,body .t-row.is-checked:hover{background:#F3F3F3;}" + "body .t-row.t-head{position:relative;background:#fff;border-bottom:1px solid #E6E6E6;min-height:40px;padding-top:0;padding-bottom:0;padding-right:48px;" + "font-size:13px;font-weight:600;color:#444;text-transform:none;letter-spacing:0;}" + "body .t-row.t-head .tc,body .t-row.t-head .tc-val{font-size:13px!important;font-weight:600;color:#444;text-transform:none;}" + "body .t-row.t-head:hover{background:#fff;}" + "body .table-card:not(:has(.cfg-hint)) .t-row.t-head > :not(:last-child):not(.tc-check):not(.th-cfg):not(.tc-go){align-self:stretch;margin-right:-6px;padding-right:6px;box-shadow:inset -1px 0 #E6E6E6;}" + "body .cbx{border-radius:4px;}" + "body .cbx.is-on{background:#111;border-color:#111;}" + ".nm-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}" + "button:has(> .nm-dots + .nm-sr){width:40px;min-width:40px;padding:0!important;justify-content:center;display:inline-flex;align-items:center;}" + "button.btn-sm:has(> .nm-dots + .nm-sr){width:34px;min-width:34px;}" + "@media (max-width:760px){" + "body .table-card:not(.nm-tbl){overflow:visible!important;background:transparent;border:0;width:auto!important;min-width:0!important;max-width:100%!important;}" + "body .table-card:not(.nm-tbl) .t-scroll{overflow:visible!important;width:100%!important;min-width:0!important;display:block!important;}" + "body .table-card:not(.nm-tbl) .t-row{width:100%!important;min-width:0!important;box-sizing:border-box;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role][data-empty='1']{display:none!important;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head){display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:4px 12px!important;position:relative;padding:12px 14px 12px 48px!important;margin:0 0 8px;background:#fff;border:1px solid #ECECEC!important;border-radius:12px;min-height:0;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head).is-checked{border-color:#111!important;background:#fff;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > *{border:0!important;padding:0!important;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left!important;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role=check]{position:absolute;left:12px;top:12px;width:24px;justify-content:flex-start;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role=hide]{display:none!important;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role=title]{order:-3;grid-column:1;font-size:15px;font-weight:600;color:#111;}" + "body .table-card:not(.nm-tbl) .t-row[data-amt='0']:not(.t-head) > [data-role=title]{grid-column:1 / -1;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role=amt]{order:-2;grid-column:2;justify-self:end;font-size:15px;font-weight:700;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role=status]{order:-1;grid-column:1 / -1;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role=field]{grid-column:1 / -1;display:flex!important;gap:8px;font-size:13px;color:#333;align-items:baseline;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role=field]::before{content:attr(data-label);flex:none;min-width:64px;color:#9A9A9A;font-size:12px;}" + "body .table-card:not(.nm-tbl) .t-row:not(.t-head) > [data-role=field]:empty{display:none!important;}" + "body .table-card:not(.nm-tbl) .t-row.t-foot{background:#F3F3F3;border-color:#F3F3F3!important;padding-left:14px!important;}" + "body .table-card:not(.nm-tbl) .t-row.t-foot > [data-role=check]{display:none;}" + "body .table-card:not(.nm-tbl) .t-row.t-head{display:flex!important;align-items:center;gap:8px;min-height:40px;padding:0 48px 0 12px!important;margin:0 0 8px;border:0!important;background:transparent!important;}" + "body .table-card:not(.nm-tbl) .t-row.t-head > :not(.tc-check):not(.th-cfg){display:none!important;}" + "body .table-card:not(.nm-tbl):not(.nm-nochk) .t-row.t-head > .tc-check::after{content:'전체 선택';margin-left:8px;font-size:13px;font-weight:500;color:#444;white-space:nowrap;}" + "body .table-card:not(.nm-tbl) .t-row.t-head > .tc-check{width:auto!important;overflow:visible!important;}" + "body .table-card:not(.nm-tbl) .cfg-hint,body .table-card:not(.nm-tbl) .th-resize{display:none!important;}" + "}" + ".th-cfg{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:7px;background:transparent;color:#444;display:grid;place-items:center;cursor:pointer;z-index:2;}" + ".th-cfg:hover{background:#EEEEEE;}.th-cfg.is-on{background:#111;color:#fff;}" + "body .tb-meta:has(.tb-selcnt),body .tb-meta:has(.tb-sel){display:flex;align-items:center;gap:6px;background:#111;color:#fff;border-radius:10px;padding:4px 6px 4px 14px;}" + "body .tb-meta .tb-selcnt,body .tb-meta .tb-sel{color:#fff;font-weight:600;border:0;padding-left:0;margin-right:6px;}" + "body .tb-meta:has(.tb-selcnt) *,body .tb-meta:has(.tb-sel) *{color:#fff!important;}" + "body .tb-meta:has(.tb-selcnt) .btn-ghost,body .tb-meta:has(.tb-sel) .btn-ghost,body .tb-meta:has(.tb-sel) button{background:transparent;color:#fff;border-color:transparent;}" + "body .tb-meta:has(.tb-selcnt) .btn-ghost:hover,body .tb-meta:has(.tb-sel) button:hover{background:#2A2A2A;}" + "body .tb-meta:has(.tb-selcnt) svg,body .tb-meta:has(.tb-sel) svg{color:#fff;stroke:currentColor;}";
  (document.head || document.documentElement).appendChild(st);
  var DOTS = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="6.5" width="3" height="3" rx=".6" fill="currentColor"/><rect x="6.5" y="6.5" width="3" height="3" rx=".6" fill="currentColor"/><rect x="11.5" y="6.5" width="3" height="3" rx=".6" fill="currentColor"/></svg>';
  var cfgBtn = function cfgBtn() {
    var bs = document.querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) {
      var t = (bs[i].textContent || "").replace(/\s+/g, "");
      if (/^(화면설정|설정완료|설정끝내기|설정닫기)/.test(t) && !bs[i].closest(".t-head,.modal-root,[role=dialog]")) return bs[i];
    }
    return null;
  };
  var TITLE_RE = /^(거래처명|거래처|상호|품목명|품목|이름|계좌명|사원명|제목|계정과목|적요)$/,
    AMT_RE = /(합계|금액|공급가|잔액|입금액|출금액|차변|대변|판매가)/;
  var labelRows = function labelRows() {
    var cards = document.querySelectorAll(".table-card");
    for (var c = 0; c < cards.length; c++) {
      if (cards[c].classList.contains("nm-tbl")) continue;
      var head = cards[c].querySelector(".t-row.t-head");
      if (!head) continue;
      var hc = head.children,
        labels = [],
        title = -1,
        amt = -1,
        stat = -1;
      for (var i = 0; i < hc.length; i++) {
        var el = hc[i],
          t = el.classList.contains("th-cfg") ? "" : (el.textContent || "").replace(/\s+/g, " ").trim();
        labels.push(t);
        if (el.classList.contains("tc-check") || el.classList.contains("th-cfg")) continue;
        if (title < 0 && TITLE_RE.test(t)) title = i;
        if (amt < 0 && AMT_RE.test(t)) amt = i;
        if (stat < 0 && /^(상태|결과|발행상태|구분)$/.test(t)) stat = i;
      }
      if (title < 0) for (var j = 0; j < labels.length; j++) {
        var e2 = hc[j];
        if (e2.classList.contains("tc-check") || e2.classList.contains("ck-mono") || e2.classList.contains("th-cfg") || !labels[j] || j === amt || j === stat) continue;
        title = j;
        break;
      }
      var key = labels.join("|") + "#" + title + "#" + amt;
      var rows = cards[c].querySelectorAll(".t-row:not(.t-head)");
      for (var r = 0; r < rows.length; r++) {
        var row = rows[r],
          kids = row.children;
        for (var q = 0; q < kids.length; q++) {
          var tx = (kids[q].textContent || "").trim();
          var em = !kids[q].querySelector("select,input,button,svg,img") && (tx === "" || tx === "—" || tx === "-" || tx === "0원");
          if (em) kids[q].setAttribute("data-empty", "1");else kids[q].removeAttribute("data-empty");
        }
        if (row.getAttribute("data-nmk") === key && row.childElementCount === +row.getAttribute("data-nmn")) continue;
        row.setAttribute("data-nmk", key);
        row.setAttribute("data-nmn", kids.length);
        row.setAttribute("data-amt", amt >= 0 ? "1" : "0");
        for (var k = 0; k < kids.length; k++) {
          var cell = kids[k],
            lb = labels[k] || "",
            role = "";
          if (cell.classList.contains("tc-check")) role = "check";else if (k === title) role = "title";else if (k === amt) role = "amt";else if (k === stat) role = "status";else if (cell.classList.contains("ck-mono") && /^(no|순번)?$/i.test(lb)) role = "hide";else if (cell.classList.contains("tc-go") || /^(인쇄|순번)$/.test(lb) || !lb) role = "hide";
          cell.setAttribute("data-label", lb);
          cell.setAttribute("data-role", role || "field");
        }
      }
    }
  };
  var ensure = function ensure() {
    try {
      labelRows();
    } catch (e) {}
    var hs = document.querySelectorAll(".table-card .t-row.t-head");
    var b = cfgBtn();
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i],
        x = h.querySelector(":scope > .th-cfg");
      if (!b) {
        if (x) x.remove();
        continue;
      }
      if (!x) {
        x = document.createElement("button");
        x.type = "button";
        x.className = "th-cfg";
        x.setAttribute("aria-label", "열 설정");
        x.title = "열 설정 (화면 설정)";
        x.innerHTML = DOTS;
        x.addEventListener("click", function (e) {
          e.stopPropagation();
          var c = cfgBtn();
          if (c) c.click();
        });
        h.appendChild(x);
      }
      var on = /설정완료|설정끝내기|설정닫기/.test((b.textContent || "").replace(/\s+/g, "")) || b.classList.contains("is-on-cfg");
      x.classList.toggle("is-on", !!on);
    }
  };
  var tmr = 0;
  var start = function start() {
    new MutationObserver(function () {
      clearTimeout(tmr);
      tmr = setTimeout(ensure, 60);
    }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["class", "aria-pressed"]
    });
    ensure();
  };
  if (document.body) start();else document.addEventListener("DOMContentLoaded", start);
})();
(function () {
  var m = /[?&]popup=([12])/.exec(location.search);
  window.NM_POPUP = m ? Number(m[1]) : 0;
  if (!window.NM_POPUP || window.parent === window) return;
  var root = document.documentElement;
  root.classList.add("nm-popup", "nm-popup-" + window.NM_POPUP);
  var st = document.createElement("style");
  st.textContent = "html.nm-popup .ndk,html.nm-popup .nsb{display:none!important}" + "html.nm-popup-1,html.nm-popup-1 body{background:transparent!important}" + "html.nm-popup-1 body *{visibility:hidden}" + "html.nm-popup-1 [role=dialog],html.nm-popup-1 [role=dialog] *,html.nm-popup-1 .toast,html.nm-popup-1 .toast *{visibility:visible}";
  (document.head || root).appendChild(st);
  if (window.NM_POPUP !== 1) return;
  var had = false,
    miss = 0,
    t0 = Date.now();
  var tick = setInterval(function () {
    var on = !!document.querySelector("[role=dialog]");
    if (on) {
      had = true;
      miss = 0;
      return;
    }
    if (had && ++miss >= 2 || !had && Date.now() - t0 > 10000) {
      clearInterval(tick);
      try {
        window.parent.postMessage({
          nm: "popup-close"
        }, location.origin);
      } catch (e) {}
    }
  }, 200);
})();
var NAV = {
  home: "dashboard.html",
  partners: "거래처등록.html",
  items: "품목리스트.html",
  sales: "매출관리.html",
  purchase: "매입관리.html",
  collect: "입출금관리.html",
  tax: "세금관리.html"
};
function NmDots(_ref) {
  var _ref$size = _ref.size,
    size = _ref$size === void 0 ? 16 : _ref$size;
  return React.createElement("svg", {
    className: "nm-dots",
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    "aria-hidden": "true",
    style: {
      display: "block"
    }
  }, React.createElement("rect", {
    x: "1.5",
    y: "6.5",
    width: "3",
    height: "3",
    rx: ".6",
    fill: "currentColor"
  }), React.createElement("rect", {
    x: "6.5",
    y: "6.5",
    width: "3",
    height: "3",
    rx: ".6",
    fill: "currentColor"
  }), React.createElement("rect", {
    x: "11.5",
    y: "6.5",
    width: "3",
    height: "3",
    rx: ".6",
    fill: "currentColor"
  }));
}
window.NmDots = NmDots;
function CfgLabel(_ref2) {
  var on = _ref2.on;
  return on ? "설정 완료" : React.createElement(React.Fragment, null, React.createElement(NmDots, {
    size: 16
  }), React.createElement("span", {
    className: "nm-sr"
  }, "\uD654\uBA74 \uC124\uC815"));
}
window.CfgLabel = CfgLabel;
var NM_LAST_CO = "hana.lastCompany";
function nmCompanyName() {
  var s = null;
  try {
    s = JSON.parse(localStorage.getItem("nonamed.session.v1"));
  } catch (e) {}
  var cur = s && s.companyId !== "tpl" && s.company ? String(s.company) : "";
  try {
    if (cur && localStorage.getItem(NM_LAST_CO) !== cur) localStorage.setItem(NM_LAST_CO, cur);
  } catch (e) {}
  if (cur) return cur;
  try {
    return localStorage.getItem(NM_LAST_CO) || "";
  } catch (e) {
    return "";
  }
}
window.nmCompanyName = nmCompanyName;
function useCompanyName() {
  var _React$useState = React.useState(nmCompanyName),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    n = _React$useState2[0],
    setN = _React$useState2[1];
  React.useEffect(function () {
    var f = function f() {
      return setN(nmCompanyName());
    };
    window.addEventListener("nonamed:account", f);
    window.addEventListener("storage", f);
    return function () {
      window.removeEventListener("nonamed:account", f);
      window.removeEventListener("storage", f);
    };
  }, []);
  return n;
}
function SketchLogo(_ref3) {
  var _ref3$size = _ref3.size,
    size = _ref3$size === void 0 ? 32 : _ref3$size;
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
      flat: v.flat || []
    } : {
      order: null,
      labels: {},
      hidden: [],
      flat: []
    };
  } catch (e) {
    return {
      order: null,
      labels: {},
      hidden: [],
      flat: []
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
      expand: !(cfg.flat || []).includes(m.key) && !!SUB_MENUS[m.key]
    });
  });
}
function NavEditModal(_ref4) {
  var onClose = _ref4.onClose;
  var _React$useState3 = React.useState(readNavCfg),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    cfg = _React$useState4[0],
    setCfg = _React$useState4[1];
  var _React$useState5 = React.useState(null),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    drag = _React$useState6[0],
    setDrag = _React$useState6[1];
  var _React$useState7 = React.useState(null),
    _React$useState8 = _slicedToArray(_React$useState7, 2),
    over = _React$useState8[0],
    setOver = _React$useState8[1];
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
      var fl = c.flat || [];
      return _objectSpread(_objectSpread({}, c), {}, {
        flat: fl.includes(k) ? fl.filter(function (x) {
          return x !== k;
        }) : [].concat(_toConsumableArray(fl), [k])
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
    Object.entries(cfg.labels).forEach(function (_ref5) {
      var _ref6 = _slicedToArray(_ref5, 2),
        k = _ref6[0],
        v = _ref6[1];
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
    if (window.showToast) showToast("메뉴 설정을 저장했습니다");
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
  }, "\uBA54\uB274 \uC124\uC815")), React.createElement("button", {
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
      title: m.expand ? "하위 메뉴 끄기" : "하위 메뉴 켜기 (" + SUB_MENUS[m.key].join("·") + ")",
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
        flat: []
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
var SB_PATH = {
  home: "M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z",
  partners: "M6 7a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM1.5 14c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4M10.5 2.3a2.5 2.5 0 010 4.4M12 10c1.5.4 2.5 1.8 2.5 4",
  items: "M2 5l6-3 6 3v6l-6 3-6-3zM2 5l6 3 6-3M8 8v6",
  stock: "M2 5l6-3 6 3v6l-6 3-6-3zM2 5l6 3 6-3M8 8v6",
  sales: "M2 12l4-4 3 3 5-6M10.5 5H14v3.5",
  purchase: "M1.5 2.5h2l1.6 8h7.4L14 5H4.3M6 13.5h.01M12 13.5h.01",
  collect: "M3 2h10v12H3zM5.5 5h5M5.5 8h5M5.5 11h3",
  tax: "M4 2h6l3 3v9H4zM10 2v3h3M6.5 9h4M6.5 11.5h4",
  activity: "M1.5 8h2.5l2-5 3 10 2-5h3.5"
};
var sbIcon = function sbIcon(k) {
  return React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: SB_PATH[k] || SB_PATH.home,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.3",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  }));
};
var SB_OPEN_KEY = "nonamed.nav.open.v1",
  SB_MINI_KEY = "nonamed.nav.collapsed.v1",
  SB_POS_KEY = "nonamed.nav.pos.v1";
var SB_DOCK_ICON = React.createElement("svg", {
  width: "16",
  height: "16",
  viewBox: "0 0 16 16",
  "aria-hidden": "true"
}, React.createElement("rect", {
  x: "2",
  y: "2.5",
  width: "12",
  height: "11",
  rx: "2",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.3"
}), React.createElement("path", {
  d: "M2 10.5h12",
  stroke: "currentColor",
  strokeWidth: "1.3"
}));
var SB_SIDE_ICON = React.createElement("svg", {
  width: "16",
  height: "16",
  viewBox: "0 0 16 16",
  "aria-hidden": "true"
}, React.createElement("rect", {
  x: "2",
  y: "2.5",
  width: "12",
  height: "11",
  rx: "2",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.3"
}), React.createElement("path", {
  d: "M6 2.5v11",
  stroke: "currentColor",
  strokeWidth: "1.3"
}));
var sbRead = function sbRead(k, d) {
  try {
    var v = JSON.parse(localStorage.getItem(k));
    return v == null ? d : v;
  } catch (e) {
    return d;
  }
};
var sbWrite = function sbWrite(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};
function Sidebar(_ref7) {
  var active = _ref7.active;
  var _React$useState9 = React.useState(readNavCfg),
    _React$useState0 = _slicedToArray(_React$useState9, 2),
    cfg = _React$useState0[0],
    setCfg = _React$useState0[1];
  var _React$useState1 = React.useState(false),
    _React$useState10 = _slicedToArray(_React$useState1, 2),
    editOpen = _React$useState10[0],
    setEditOpen = _React$useState10[1];
  var _React$useState11 = React.useState(function () {
      return window.__nmActiveTab && window.__nmActiveTab.key === active ? window.__nmActiveTab.tab : null;
    }),
    _React$useState12 = _slicedToArray(_React$useState11, 2),
    curTab = _React$useState12[0],
    setCurTab = _React$useState12[1];
  var _React$useState13 = React.useState(function () {
      return sbRead(SB_OPEN_KEY, {});
    }),
    _React$useState14 = _slicedToArray(_React$useState13, 2),
    openSet = _React$useState14[0],
    setOpenSet = _React$useState14[1];
  var _React$useState15 = React.useState(function () {
      return !!sbRead(SB_MINI_KEY, false);
    }),
    _React$useState16 = _slicedToArray(_React$useState15, 2),
    mini = _React$useState16[0],
    setMini = _React$useState16[1];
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
  var _React$useState17 = React.useState(0),
    _React$useState18 = _slicedToArray(_React$useState17, 2),
    permTick = _React$useState18[1];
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
  var isOpen = function isOpen(k) {
    return openSet[k] != null ? !!openSet[k] : k === active;
  };
  var toggle = function toggle(k) {
    var next = _objectSpread(_objectSpread({}, openSet), {}, _defineProperty({}, k, !isOpen(k)));
    setOpenSet(next);
    sbWrite(SB_OPEN_KEY, next);
  };
  var fold = function fold() {
    var v = !mini;
    setMini(v);
    sbWrite(SB_MINI_KEY, v);
  };
  var posKey = React.useMemo(function () {
    return window.matchMedia && window.matchMedia("(max-width:760px)").matches ? SB_POS_KEY.replace(".v1", ".mobile.v1") : SB_POS_KEY;
  }, []);
  var _React$useState19 = React.useState(function () {
      return sbRead(posKey, "dock") === "side" ? "side" : "dock";
    }),
    _React$useState20 = _slicedToArray(_React$useState19, 2),
    pos = _React$useState20[0],
    setPos = _React$useState20[1];
  var setPosition = function setPosition(v) {
    setPos(v);
    sbWrite(posKey, v);
  };
  React.useEffect(function () {
    document.body.classList.toggle("nm-dock", pos === "dock");
    return function () {
      return document.body.classList.remove("nm-dock");
    };
  }, [pos]);
  var _React$useState21 = React.useState(null),
    _React$useState22 = _slicedToArray(_React$useState21, 2),
    dockOpen = _React$useState22[0],
    setDockOpen = _React$useState22[1];
  var brandName = useCompanyName();
  var dockRef = React.useRef(null);
  var dockOpenRef = React.useRef(null);
  dockOpenRef.current = dockOpen;
  React.useEffect(function () {
    if (pos !== "dock") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var last = new WeakMap();
    var t = null,
      off = 0,
      raf = 0;
    var paint = function paint(smooth) {
      var el = dockRef.current;
      if (!el) return;
      var max = el.offsetHeight + 28;
      el.style.transition = smooth ? "transform .45s cubic-bezier(.22,.8,.28,1), opacity .45s ease" : "none";
      el.style.transform = off ? "translateY(" + off + "px)" : "";
      el.style.opacity = off ? String(Math.max(0, 1 - off / max * 0.9)) : "";
      el.classList.toggle("is-hidden", off >= max);
    };
    var fn = function fn(e) {
      var sc = e.target === document ? document.scrollingElement : e.target;
      if (!sc || sc.nodeType !== 1) return;
      var y = sc.scrollTop,
        prev = last.has(sc) ? last.get(sc) : 0;
      last.set(sc, y);
      if (y === prev || dockOpenRef.current) return;
      var el = dockRef.current;
      if (!el) return;
      var max = el.offsetHeight + 28;
      off = Math.min(max, Math.max(0, off + (y - prev) * 0.6));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        return paint(false);
      });
      clearTimeout(t);
      t = setTimeout(function () {
        off = 0;
        paint(true);
      }, 400);
    };
    document.addEventListener("scroll", fn, {
      capture: true,
      passive: true
    });
    return function () {
      document.removeEventListener("scroll", fn, {
        capture: true
      });
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [pos]);
  React.useEffect(function () {
    if (!dockOpen) return;
    var out = function out(e) {
      if (!e.target.closest(".ndk-cell")) setDockOpen(null);
    };
    var esc = function esc(e) {
      if (e.key === "Escape") setDockOpen(null);
    };
    document.addEventListener("mousedown", out);
    document.addEventListener("keydown", esc);
    return function () {
      document.removeEventListener("mousedown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [dockOpen]);
  var ses = {};
  try {
    ses = JSON.parse(localStorage.getItem("nonamed.session.v1")) || {};
  } catch (e) {}
  var coName = ses.company || "회사 미지정",
    who = [ses.ceo, ses.role].filter(Boolean).join(" · ");
  if (pos === "dock") return React.createElement("div", {
    className: "ndk",
    ref: dockRef
  }, React.createElement("nav", {
    className: "ndk-bar",
    "aria-label": "\uC8FC \uBA54\uB274"
  }, React.createElement("a", {
    className: "ndk-brand",
    href: "dashboard.html",
    "aria-label": "n. 홈" + (brandName ? " · " + brandName : "")
  }, React.createElement("b", null, "n."), brandName ? React.createElement("span", null, brandName) : null), React.createElement("span", {
    className: "ndk-sep",
    "aria-hidden": "true"
  }), menus.map(function (m) {
    var subs = m.expand ? SUB_MENUS[m.key] : null;
    var on = active === m.key,
      open = dockOpen === m.key;
    return React.createElement("div", {
      key: m.key,
      className: "ndk-cell",
      onMouseEnter: subs ? function () {
        return setDockOpen(m.key);
      } : undefined,
      onMouseLeave: subs ? function () {
        return setDockOpen(function (o) {
          return o === m.key ? null : o;
        });
      } : undefined
    }, open ? React.createElement("div", {
      className: "ndk-pop",
      role: "menu",
      "aria-label": m.label
    }, React.createElement("span", {
      className: "ndk-pop-h"
    }, m.label), subs.map(function (t, i) {
      var cur = on && (curTab ? curTab === t : i === 0);
      return React.createElement("button", {
        key: t,
        type: "button",
        role: "menuitem",
        className: "ndk-sub" + (cur ? " is-on" : ""),
        onClick: function onClick() {
          setDockOpen(null);
          go(m.key, t);
        }
      }, t);
    })) : null, React.createElement("button", {
      type: "button",
      className: "ndk-item" + (on ? " is-on" : open ? " is-open" : ""),
      title: m.label,
      "aria-expanded": subs ? open : undefined,
      "aria-current": on && !subs ? "page" : undefined,
      onClick: function onClick() {
        setDockOpen(null);
        if (on) {
          if (subs) go(m.key, subs[0]);
          return;
        }
        go(m.key);
      }
    }, sbIcon(m.key), React.createElement("span", {
      className: "ndk-lab"
    }, m.label)));
  }), React.createElement("span", {
    className: "ndk-sep",
    "aria-hidden": "true"
  }), React.createElement("button", {
    type: "button",
    className: "ndk-item ndk-tool",
    onClick: function onClick() {
      return setEditOpen(true);
    },
    "aria-label": "\uBA54\uB274 \uC124\uC815",
    title: "\uBA54\uB274 \uC124\uC815"
  }, React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  }, React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "2.2",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.3"
  }), React.createElement("path", {
    d: "M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4",
    stroke: "currentColor",
    strokeWidth: "1.3",
    strokeLinecap: "round"
  }))), React.createElement("button", {
    type: "button",
    className: "ndk-item ndk-tool",
    onClick: function onClick() {
      return setPosition("side");
    },
    "aria-label": "\uC67C\uCABD \uC0AC\uC774\uB4DC\uBC14\uB85C",
    title: "\uC67C\uCABD \uC0AC\uC774\uB4DC\uBC14\uB85C"
  }, SB_SIDE_ICON)), editOpen ? ReactDOM.createPortal(React.createElement(NavEditModal, {
    onClose: function onClose() {
      return setEditOpen(false);
    }
  }), document.body) : null);
  return React.createElement("aside", {
    className: "nsb" + (mini ? " is-mini" : ""),
    "aria-label": "\uC0AC\uC774\uB4DC\uBC14"
  }, React.createElement("div", {
    className: "nsb-top"
  }, React.createElement("a", {
    className: "nsb-logo",
    href: "dashboard.html",
    "aria-label": "n. 홈" + (brandName ? " · " + brandName : "")
  }, "n.", brandName && !mini ? React.createElement("span", {
    className: "nsb-brandco"
  }, brandName) : null), React.createElement("span", {
    className: "nsb-tools"
  }, React.createElement("button", {
    type: "button",
    className: "nsb-fold nsb-todock",
    onClick: function onClick() {
      return setPosition("dock");
    },
    "aria-label": "\uD558\uB2E8 \uBA54\uB274\uB85C",
    title: "\uD558\uB2E8 \uBA54\uB274\uB85C"
  }, SB_DOCK_ICON), React.createElement("button", {
    type: "button",
    className: "nsb-fold",
    onClick: fold,
    "aria-label": mini ? "사이드바 펼치기" : "사이드바 접기",
    title: mini ? "펼치기" : "접기"
  }, React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  }, React.createElement("rect", {
    x: "2",
    y: "2.5",
    width: "12",
    height: "11",
    rx: "2",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.3"
  }), React.createElement("path", {
    d: "M6 2.5v11",
    stroke: "currentColor",
    strokeWidth: "1.3"
  }))))), React.createElement("nav", {
    className: "nsb-nav",
    "aria-label": "\uC8FC \uBA54\uB274"
  }, menus.map(function (m) {
    var subs = m.expand ? SUB_MENUS[m.key] : null;
    var open = !!subs && !mini && isOpen(m.key);
    var on = active === m.key;
    return React.createElement("div", {
      key: m.key,
      className: "nsb-grp"
    }, React.createElement("button", {
      type: "button",
      className: "nsb-item" + (on ? " is-on" : ""),
      title: m.label,
      "aria-expanded": subs && !mini ? open : undefined,
      "aria-current": on && !subs ? "page" : undefined,
      onClick: function onClick() {
        return subs && !mini ? toggle(m.key) : go(m.key);
      }
    }, sbIcon(m.key), React.createElement("span", {
      className: "nsb-lab"
    }, m.label), subs ? React.createElement("svg", {
      className: "nsb-chev" + (open ? " is-open" : ""),
      width: "10",
      height: "10",
      viewBox: "0 0 10 10",
      "aria-hidden": "true"
    }, React.createElement("path", {
      d: "M2 4l3 3 3-3",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.4"
    })) : null), open ? React.createElement("div", {
      className: "nsb-subs"
    }, subs.map(function (t, i) {
      var cur = on && (curTab ? curTab === t : i === 0);
      return React.createElement("button", {
        key: t,
        type: "button",
        className: "nsb-sub" + (cur ? " is-on" : ""),
        "aria-current": cur ? "page" : undefined,
        onClick: function onClick() {
          return go(m.key, t);
        }
      }, t);
    })) : null);
  })), React.createElement("div", {
    className: "nsb-foot"
  }, React.createElement("span", {
    className: "nsb-av",
    "aria-hidden": "true"
  }, String(coName).trim().slice(0, 1)), React.createElement("div", {
    className: "nsb-co"
  }, React.createElement("b", null, coName), who ? React.createElement("span", null, who) : null), React.createElement("button", {
    type: "button",
    className: "nsb-cfg",
    onClick: function onClick() {
      return setEditOpen(true);
    },
    "aria-label": "\uBA54\uB274 \uC124\uC815",
    title: "\uBA54\uB274 \uC124\uC815"
  }, React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  }, React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "2.2",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.3"
  }), React.createElement("path", {
    d: "M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4",
    stroke: "currentColor",
    strokeWidth: "1.3",
    strokeLinecap: "round"
  })))), editOpen ? ReactDOM.createPortal(React.createElement(NavEditModal, {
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
  SB_PATH: SB_PATH,
  sbIcon: sbIcon,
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
  var css = '.btn-primary,.btn-ghost,.sb-label,.title-add,.period-search{white-space:nowrap;}' + '.layout{grid-template-columns:auto minmax(0,1fr)!important;}' + '.nsb{position:sticky;top:0;align-self:start;height:100vh;width:232px;box-sizing:border-box;padding:16px 12px;display:flex;flex-direction:column;gap:16px;background:var(--bg,#F8F8F8);border-right:1px solid rgba(0,0,0,.07);font-family:Inter,"Noto Sans KR",system-ui,sans-serif;color:#111;letter-spacing:-.01em;z-index:6;transition:width .15s;}' + '.nsb-top{display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 4px 0 10px;flex:none;}' + '.nsb-logo{font:700 24px/1 Inter,sans-serif;letter-spacing:-.04em;color:#111;text-decoration:none;display:flex;align-items:baseline;gap:8px;min-width:0;}' + '.nsb-brandco{font:600 14px/1.2 Inter,"Noto Sans KR",sans-serif;letter-spacing:0;color:#444;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:120px;}' + '.ndk-brand{display:flex;align-items:baseline;gap:7px;height:44px;padding:0 12px 0 14px;color:#fff;text-decoration:none;white-space:nowrap;line-height:44px;}' + '.ndk-brand b{font:700 20px/44px Inter,sans-serif;letter-spacing:-.04em;color:#fff!important;}' + '.ndk-brand span{font:500 13px/44px Inter,"Noto Sans KR",sans-serif;color:#D4D4D4;max-width:140px;overflow:hidden;text-overflow:ellipsis;}' + '.ndk-brand:hover span{color:#fff;}' + '@media (max-width:900px){.ndk-brand span{display:none;}.ndk-brand{padding:0 10px;}}' + '.nsb button{font-family:inherit;}' + '.nsb-fold,.nsb-cfg{appearance:none;width:36px;height:36px;flex:none;border:0;border-radius:8px;background:transparent;color:#555;display:grid;place-items:center;cursor:pointer;}' + '.nsb-fold:hover,.nsb-cfg:hover{background:rgba(0,0,0,.06);color:#111;}' + '.nsb-nav{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:2px;}' + '.nsb-grp{display:flex;flex-direction:column;}' + '.nsb-item{appearance:none;display:flex;align-items:center;gap:10px;width:100%;height:40px;padding:0 10px;border:0;border-radius:8px;background:transparent;color:#111;font-size:14px;font-weight:400;text-align:left;cursor:pointer;white-space:nowrap;}' + '.nsb-item:hover{background:rgba(0,0,0,.04);}' + '.nsb-item.is-on{background:#EEEEEE;font-weight:600;}' + '.nsb-item svg{flex:none;}' + '.nsb-lab{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;}' + '.nsb-chev{color:#6B6B6B;transition:transform .15s;}.nsb-chev.is-open{transform:rotate(180deg);}' + '.nsb-subs{margin:2px 0 6px 19px;padding-left:14px;border-left:1px solid #E2E2E2;display:flex;flex-direction:column;}' + '.nsb-sub{appearance:none;height:36px;display:flex;align-items:center;padding:0 10px;border:0;border-radius:6px;background:transparent;font-size:13px;color:#444;text-align:left;cursor:pointer;white-space:nowrap;}' + '.nsb-sub:hover{background:rgba(0,0,0,.04);color:#111;}.nsb-sub.is-on{color:#111;font-weight:600;background:#EEEEEE;}' + '.nsb-item:focus-visible,.nsb-sub:focus-visible,.nsb-fold:focus-visible,.nsb-cfg:focus-visible,.nsb-logo:focus-visible{outline:2px solid #111;outline-offset:1px;}' + '.nsb-foot{display:flex;align-items:center;gap:10px;padding:10px;background:#EEEEEE;border-radius:10px;flex:none;}' + '.nsb-av{width:32px;height:32px;flex:none;border-radius:50%;background:#111;color:#fff;display:grid;place-items:center;font-size:13px;font-weight:600;}' + '.nsb-co{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;}' + '.nsb-co b{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.nsb-co span{font-size:11px;color:#6B6B6B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' + '.nsb.is-mini{width:64px;padding:16px 8px;}' + '.nsb.is-mini .nsb-top{flex-direction:column;height:auto;gap:8px;padding:0;}' + '.nsb.is-mini .nsb-item{justify-content:center;padding:0;}' + '.nsb.is-mini .nsb-lab,.nsb.is-mini .nsb-chev,.nsb.is-mini .nsb-co{display:none;}' + '.nsb.is-mini .nsb-foot{flex-direction:column;padding:8px 4px;gap:6px;}' + '.nsb-tools{display:flex;gap:2px;}' + '.nsb.is-mini .nsb-tools{flex-direction:column;}' + 'body.nm-dock .layout{grid-template-columns:minmax(0,1fr)!important;padding-bottom:96px;}' + '.ndk{position:fixed;left:0;right:0;bottom:20px;display:flex;justify-content:center;padding:0 16px;pointer-events:none;z-index:40;font-family:Inter,"Noto Sans KR",system-ui,sans-serif;letter-spacing:-.01em;will-change:transform;}' + '.ndk.is-hidden .ndk-bar{pointer-events:none;}' + '.ndk-bar{pointer-events:auto;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px;border-radius:16px;padding:6px;background:#111;box-shadow:0 12px 32px rgba(0,0,0,.18);max-width:100%;}' + '.ndk-cell{position:relative;}' + '.ndk-item{appearance:none;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;border:0;border-radius:11px;background:transparent;color:#D4D4D4;font:400 14px Inter,"Noto Sans KR",sans-serif;cursor:pointer;white-space:nowrap;}' + '.ndk-item:hover{background:#2A2A2A;color:#fff;}' + '.ndk-item.is-open{background:#2A2A2A;color:#fff;font-weight:500;}' + '.ndk-item.is-on{background:#fff;color:#111;font-weight:600;}' + '.ndk-item svg{flex:none;}' + '.ndk-tool{padding:0;width:44px;justify-content:center;}' + '.ndk-sep{width:1px;height:24px;background:#3A3A3A;margin:0 6px;}' + '.ndk-item:focus-visible,.ndk-sub:focus-visible{outline:2px solid #F28A55;outline-offset:1px;}' + '.ndk-pop::after{content:"";position:absolute;left:0;right:0;bottom:-12px;height:12px;}' + '.ndk-pop{position:absolute;bottom:54px;left:0;min-width:168px;background:#fff;border-radius:12px;padding:6px;box-shadow:0 12px 32px rgba(0,0,0,.14);display:flex;flex-direction:column;gap:2px;}' + '.ndk-pop-h{font-size:11px;color:#6B6B6B;padding:6px 10px 4px;}' + '.ndk-sub{appearance:none;height:38px;display:flex;align-items:center;padding:0 10px;border:0;border-radius:8px;font:400 14px Inter,"Noto Sans KR",sans-serif;color:#111;background:#F8F8F8;text-align:left;cursor:pointer;white-space:nowrap;}' + '.ndk-sub:hover{background:#EEEEEE;}.ndk-sub.is-on{font-weight:600;background:#EEEEEE;}' + '@media (max-width:900px){.ndk-lab{display:none;}.ndk-item{padding:0;width:44px;justify-content:center;}.ndk{bottom:12px;}}' + '@media (max-width:520px){.ndk{padding:0 8px;}.ndk-bar{gap:0;padding:4px;flex-wrap:nowrap;}.ndk-item,.ndk-tool{width:38px;height:42px;}.ndk-sep{display:none;}.ndk-cell:nth-last-child(-n+5) .ndk-pop{left:auto;right:0;}}' + 'body .content{gap:10px!important;padding-top:14px!important;}' + 'body .page-head{gap:12px!important;}' + 'body .page-title{font-size:26px!important;}' + 'body .period-bar,body .toolbar{padding:6px 10px!important;gap:10px!important;}' + 'body .list-search{height:36px!important;}' + '@media (pointer:coarse){' + 'html,body{overflow-x:hidden;}' + 'body .table-card{max-width:100%!important;width:auto!important;margin-right:0!important;border-right:1px solid var(--line,#E5E5E5);border-radius:14px;overflow-x:auto!important;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;}' + 'body .t-scroll{max-width:none;}' + '}' + '@media (max-width:760px){' + 'html,body{overflow-x:hidden;}' + 'body .main{min-width:0;max-width:100%;}' + 'body .content{padding:14px 12px 110px;gap:12px;min-width:0;max-width:100%;box-sizing:border-box;}' + 'body .content > *{max-width:100%;min-width:0;box-sizing:border-box;}' + 'body .table-card{max-width:100%;overflow-x:auto!important;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;}' + 'body .t-scroll{max-width:100%;overflow-x:auto;}' + 'body .topbar{padding:10px 12px;gap:8px;}' + 'body .ctb-ic,body .ctb-sep{display:none;}' + 'body .ctb-search{flex:1;min-width:0;}' + 'body .ctb-search input{min-width:0;width:100%;}' + 'body .user-pill{padding:3px;height:40px;gap:0;border-radius:999px;}' + 'body .user-pill .user-name,body .user-pill .user-chev,body .user-pill > svg{display:none;}' + 'body .page-head{gap:10px;align-items:flex-start;}' + 'body .page-head-l{gap:10px;}' + 'body .page-title{font-size:26px;}' + 'body .page-head .btn-ghost,body .page-head .btn-primary{height:38px;padding:0 12px;font-size:13px;}' + 'body .btn-kbd{display:none;}' + 'body .kpis{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px;}' + 'body .daterange{flex-wrap:wrap;max-width:100%;}' + 'body .view-tabs,body .seg{max-width:100%;overflow-x:auto;}' + 'body .modal-root{padding:0!important;place-items:end stretch!important;}' + 'body .modal-root > .modal,body .modal-root > div[class*="modal"]:not(.modal-scrim){width:100%!important;max-width:100%!important;max-height:calc(100dvh - 24px)!important;border-radius:18px 18px 0 0!important;margin:0!important;}' + 'body .modal-head{padding:16px 16px 12px;}' + 'body .modal-foot{padding:12px 16px;}' + 'body .entry-grid,body .detail-meta{grid-template-columns:minmax(0,1fr)!important;}' + 'body .modal-head{flex-wrap:wrap;}body .modal-title{white-space:nowrap;font-size:20px;}' + 'body .eltab{overflow-x:auto;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;}' + 'body .eltab-row{min-width:680px;}' + '}' + '@media (max-width:760px){' + '.nsb{width:64px;padding:16px 8px;}.nsb-top{flex-direction:column;height:auto;gap:8px;padding:0;}.nsb-fold:not(.nsb-todock){display:none;}' + '.nsb-item{justify-content:center;padding:0;}.nsb-lab,.nsb-chev,.nsb-co,.nsb-subs{display:none;}' + '.nsb-foot{flex-direction:column;padding:8px 4px;gap:6px;}' + '}' + '@media (max-width:760px){' + 'body .topbar.nm-top,body .db-top{padding:8px 12px 4px!important;}' + 'body .nm-top .db-search,body .db-top .db-search{height:36px!important;min-height:0!important;}' + 'body .content{gap:8px!important;padding-top:6px!important;}' + 'body .page-head{gap:6px 8px!important;align-items:center!important;}' + 'body .page-head-l{gap:8px!important;}' + 'body .page-title{font-size:20px!important;line-height:32px;}' + 'body .page-head .btn-primary,body .page-head .btn-ghost{height:32px!important;padding:0 10px!important;font-size:13px!important;border-radius:8px;gap:4px;}' + 'body .page-head .title-add{padding:0 10px 0 7px!important;gap:3px!important;font-size:12.5px!important;}' + 'body .page-head .title-add svg{width:13px;height:13px;}' + 'body .page-actions{gap:6px!important;margin-left:auto;}' + 'body .page-actions > .btn-ghost:has(> svg):not(.is-on-cfg){width:34px;padding:0!important;gap:0;justify-content:center;font-size:0!important;}' + 'body .view-tabs{padding:3px!important;}' + 'body .view-tab{padding:5px 14px!important;font-size:13px!important;}' + 'body .toolbar{padding:6px 8px!important;gap:6px!important;}' + 'body .toolbar .list-search{height:34px!important;}' + 'body .toolbar .period-search{height:30px;padding:0 10px;font-size:12.5px;}' + 'body .toolbar .use-seg{margin-left:0;}' + 'body .tb-break,body .period-break{order:8;margin:-6px 0 0!important;}' + 'body .sc-chips{order:9;}' + 'body .content > .toolbar,body .content > .period-bar,body .nm-tools{padding:0!important;gap:6px!important;background:transparent!important;border:0!important;}' + 'body .content .list-search{background:#fff;height:34px!important;min-width:130px!important;flex:1 1 130px;padding:0 10px!important;gap:6px;box-sizing:border-box;}' + 'body .content .list-search input{min-width:0;}' + 'body .toolbar .use-seg{background:#EEEEEE;}' + 'body .toolbar .use-seg button{height:30px;padding:0 8px;font-size:12.5px;}' + 'body .toolbar .use-seg button:not(.is-on) .num{display:none;}' + 'body .toolbar .tb-meta{margin-left:0;}' + 'body .content .period-search{width:34px;height:34px!important;padding:0!important;gap:0;justify-content:center;font-size:0!important;border-radius:9px;margin-left:0!important;flex:none;}' + 'body .content .period-search svg{display:none;}' + 'body .content .period-search::before{content:"";width:17px;height:17px;background:currentColor;-webkit-mask:var(--nm-filter) center/contain no-repeat;mask:var(--nm-filter) center/contain no-repeat;}' + 'body .pd-btn{height:34px;padding:0 9px;gap:5px;font-size:12.5px;}body .pd-btn .pd-name{display:none;}' + 'body .period-status{order:2;}' + 'body .period-status .seg-item,body .nm-tools .seg-item{padding:5px 12px;}' + 'body .content .t-row.t-head{min-height:34px;}' + 'body .nm-tools{display:flex;flex-wrap:wrap;align-items:center;}' + 'body .nm-tools > .period-bar,body .nm-tools > .toolbar{display:contents;}' + 'body .nm-tools .pd-btn{display:inline-flex;}' + 'body .nm-tools .period-search{order:1;}' + 'body .nm-tools .toolbar > .seg{order:2;}body .nm-tools .tb-meta{order:3;}' + 'body .nm-tools.is-pd .period-seg,body .nm-tools.is-pd .daterange{order:1;flex:1 1 100%;}' + 'body .nm-tools.is-pd .period-seg{overflow-x:auto;}' + 'body .nm-tools:not(.is-pd) .period-seg,body .nm-tools:not(.is-pd) .daterange{display:none;}' + 'body .nm-sum-title{display:none;}' + '}' + ':root{--nm-filter:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M4 7h9M19 7h1M4 17h1M11 17h9%27/%3E%3Ccircle cx=%2716%27 cy=%277%27 r=%272.6%27/%3E%3Ccircle cx=%278%27 cy=%2717%27 r=%272.6%27/%3E%3C/svg%3E");}' + '@media (min-width:761px){.nm-tools{display:contents;}.nm-tools .pd-btn{display:none;}}' + '.btn-primary,.btn-ghost{flex:none;}' + '.sb-cfg{appearance:none;border:0;background:transparent;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 6px;margin:0 14px 8px;border-radius:12px;color:var(--ink-3,#6B6B6B);font:500 10.5px Inter,"Noto Sans KR",sans-serif;}' + '.sb-cfg:hover{background:var(--card-2,#FAFAFA);color:var(--ink,#111111);}.sb-cfg svg{width:18px;height:18px;}' + '.modal.nav-edit{width:min(560px,94vw);max-width:560px;}' + '.nav-edit-body{padding:12px 20px;display:flex;flex-direction:column;gap:6px;max-height:60vh;overflow:auto;}' + '.nav-edit-row{display:grid;grid-template-columns:18px 22px 22px minmax(0,1fr) auto auto auto;align-items:center;gap:10px;padding:8px 10px;border:1px solid var(--line,rgba(17,17,17,.12));border-radius:12px;background:var(--card,#FFFFFF);cursor:grab;}' + '.nav-edit-sub{appearance:none;border:1px solid var(--line,rgba(17,17,17,.14));background:#fff;border-radius:7px;padding:4px 8px;font:600 11px Inter,"Noto Sans KR",sans-serif;color:var(--ink-2,#444444);cursor:pointer;white-space:nowrap;}' + '.nav-edit-sub.is-on{background:var(--accent,#111111);border-color:var(--accent,#111111);color:#fff;}' + '.sb-sub{display:flex;flex-direction:column;gap:2px;margin:-2px 10px 6px;padding:4px 0 4px 8px;border-left:1.5px solid var(--line,rgba(17,17,17,.12));}' + '.sb-sub-item{appearance:none;border:0;background:transparent;text-align:left;cursor:pointer;padding:6px 10px;border-radius:8px;font:500 12px Inter,"Noto Sans KR",sans-serif;color:var(--ink-3,#6B6B6B);white-space:nowrap;}' + '.sb-sub-item:hover{background:var(--card-2,#FAFAFA);color:var(--ink,#111111);}.sb-sub-item.is-active{background:var(--ink,#111111);color:var(--card,#FFFFFF);}' + '.nav-edit-row.is-over{border-color:var(--accent,#111111);box-shadow:0 0 0 2px color-mix(in oklab,var(--accent,#111111) 25%,transparent);}' + '.nav-edit-row.is-off{opacity:.5;}.nav-edit-row.is-off .nav-edit-name{text-decoration:line-through;}' + '.nav-edit-grip{color:var(--ink-3,#6B6B6B);font-size:14px;line-height:1;}' + '.nav-edit-chk{width:20px;height:20px;border-radius:6px;border:1.5px solid var(--line,rgba(17,17,17,.25));background:#fff;color:#fff;font-size:12px;line-height:1;cursor:pointer;padding:0;}' + '.nav-edit-chk.is-on{background:var(--accent,#111111);border-color:var(--accent,#111111);}' + '.nav-edit-ico{display:grid;place-items:center;color:var(--ink-2,#444444);}.nav-edit-ico svg{width:20px;height:20px;}' + '.nav-edit-name{min-width:0;padding:6px 10px;border:1px solid var(--line,rgba(17,17,17,.14));border-radius:8px;background:#fff;font:500 13.5px Inter,"Noto Sans KR",sans-serif;color:var(--ink,#111111);}' + '.nav-edit-name:focus{outline:none;border-color:var(--accent,#111111);}' + '.nav-edit-orig{font:400 11.5px Inter,"Noto Sans KR",sans-serif;color:var(--ink-3,#6B6B6B);white-space:nowrap;}' + '.nav-edit-arrows{display:flex;gap:4px;}.nav-edit-arrows button{width:26px;height:26px;border-radius:7px;border:1px solid var(--line,rgba(17,17,17,.14));background:#fff;cursor:pointer;color:var(--ink-2,#444444);}' + '.nav-edit-arrows button:disabled{opacity:.35;cursor:default;}' + '.nav-edit-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 20px 18px;border-top:1px solid var(--line-soft,rgba(17,17,17,.06));}.nav-edit-foot-r{display:flex;gap:8px;}' + '.modal-sub{margin-top:4px;font:400 12.5px Inter,"Noto Sans KR",sans-serif;color:var(--ink-3,#6B6B6B);}' + '.modal-head .modal-sub:not(.keep),.modal-head .page-sub:not(.keep),.modal-foot .entry-sub:not(.keep){display:none!important;}' + '.modal input::placeholder,.modal textarea::placeholder,.aef input::placeholder,.aef textarea::placeholder,.entry-body input::placeholder,.entry-body textarea::placeholder{color:transparent!important;}' + '.modal .list-search input::placeholder,.modal .pick-search input::placeholder,.modal .cc-lookup input::placeholder,.modal .srch-q input::placeholder,.modal .adj-pick input::placeholder,.pick-head input::placeholder,.pick-q input::placeholder,.searchcond input::placeholder,.sc-body input::placeholder{color:var(--ink-3,#6B6B6B)!important;}';
  var el = document.createElement("style");
  el.id = "shell-common-style";
  el.textContent = css;
  if (!document.getElementById("shell-common-style")) document.head.appendChild(el);
})();