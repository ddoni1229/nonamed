/* importx.jsx — 엑셀 일괄 등록 (공용)
   ① 올리기: 엑셀(.xlsx/.xls)·CSV 끌어놓기 / 파일 고르기 / 엑셀에서 복사해 붙여넣기, [양식 받기]
   ② 칸 맞추기: 머리글 자동 인식(이카운트·더존 등 다른 프로그램 머리글 포함), 바꾼 이름·추가항목도, 한 번 맞춘 건 기억
   ③ 확인: 줄마다 새로/바뀜/같음/오류, 칸 오류 표시·그 자리에서 고치기, 같은 코드·사업자번호·이름이 있으면 덮어쓰기/건너뛰기
   ④ 완료: 결과 요약 + [되돌리기]
   window.ImportWizard({ open, onClose, adapter, list, setList })
   adapter = { id, title, noun, fields:[{key,label,required,type,options,aliases,example}], match:[key...], makeCode(used), toRecord(vals, prev) } */
const IMX_SHEETJS = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
let imxLoading = null;
function imxLoadXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (imxLoading) return imxLoading;
  imxLoading = new Promise((res, rej) => {
    const s = document.createElement("script"); s.src = IMX_SHEETJS; s.async = true;
    s.onload = () => window.XLSX ? res(window.XLSX) : rej(new Error("XLSX"));
    s.onerror = () => { imxLoading = null; rej(new Error("엑셀 읽기 도구를 불러오지 못했습니다")); };
    document.head.appendChild(s);
  });
  return imxLoading;
}

/* 머리글 비교용: 공백·괄호·기호·필수표시 제거, 소문자 */
const imxNorm = (s) => String(s == null ? "" : s).replace(/\(.*?\)|\[.*?\]/g, "").replace(/[\s*_\-.·:/\\]/g, "").toLowerCase();

/* CSV / 붙여넣기(탭) 읽기 — 따옴표 처리 */
function imxParseDelimited(text) {
  const t = String(text || "").replace(/^﻿/, "");
  const first = t.split(/\r?\n/, 1)[0] || "";
  const delim = (first.match(/\t/g) || []).length >= (first.match(/,/g) || []).length && /\t/.test(first) ? "\t" : ",";
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; continue; }
    if (c === '"' && cell === "") { q = true; continue; }
    if (c === delim) { row.push(cell); cell = ""; continue; }
    if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; continue; }
    cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(v => String(v).trim() !== ""));
}
/* 파일 → { sheets: [{ name, rows }] } */
async function imxReadFile(file) {
  const name = file.name || "";
  if (/\.(csv|txt|tsv)$/i.test(name)) {
    const buf = await file.arrayBuffer();
    let text;
    try { text = new TextDecoder("utf-8", { fatal: true }).decode(buf); } catch (e) { text = new TextDecoder("euc-kr").decode(buf); }
    return { sheets: [{ name: name.replace(/\.\w+$/, ""), rows: imxParseDelimited(text) }] };
  }
  const XLSX = await imxLoadXLSX();
  const wb = XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: true });
  return {
    sheets: wb.SheetNames.map(n => {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: false, defval: "", dateNF: "yyyy-mm-dd", blankrows: false });
      return { name: n, rows: rows.map(r => r.map(v => (v == null ? "" : String(v)))).filter(r => r.some(v => v.trim() !== "")) };
    }).filter(s => s.rows.length),
  };
}

/* 머리글 줄 찾기: 위쪽 10줄 중 맞는 칸이 가장 많은 줄 */
function imxFindHeader(rows, fields) {
  let best = 0, bestScore = -1;
  rows.slice(0, 10).forEach((r, i) => { const sc = r.filter(h => imxMatchField(h, fields)).length; if (sc > bestScore) { bestScore = sc; best = i; } });
  return bestScore > 0 ? best : 0;
}
function imxMatchField(header, fields) {
  const h = imxNorm(header);
  if (!h) return null;
  for (const f of fields) { if ([f.label, f.key, ...(f.aliases || [])].some(a => imxNorm(a) === h)) return f.key; }
  for (const f of fields) { if ([f.label, ...(f.aliases || [])].some(a => { const n = imxNorm(a); return n.length >= 2 && (h.startsWith(n) || (h.length >= 3 && n.startsWith(h))); })) return f.key; }
  return null;
}

/* 값 다듬기 + 검사: { v, err, warn } */
const imxDigits = (s) => String(s || "").replace(/\D/g, "");
/* 전화번호: 엑셀이 지운 맨 앞 0 되살림 → 올바른 번호면 하이픈, 아니면 null */
const IMX_TEL_OK = [/^1[5-9]\d{6}$/, /^02\d{7,8}$/, /^0[3-6][1-5]\d{7,8}$/, /^01[016789]\d{7,8}$/, /^070\d{8}$/, /^050\d{8,9}$/, /^080\d{7,8}$/];
function imxFmtPhone(s) {
  let d = imxDigits(s); if (!d) return "";
  if (!IMX_TEL_OK.some(r => r.test(d)) && !d.startsWith("0") && IMX_TEL_OK.some(r => r.test("0" + d))) d = "0" + d;
  if (!IMX_TEL_OK.some(r => r.test(d))) return null;
  if (d.length === 8) return d.replace(/^(\d{4})(\d{4})$/, "$1-$2");
  if (d.startsWith("02")) return d.replace(/^(02)(\d{3,4})(\d{4})$/, "$1-$2-$3");
  if (d.length === 12) return d.replace(/^(\d{4})(\d{4})(\d{4})$/, "$1-$2-$3");
  return d.length === 10 ? d.replace(/^(\d{3})(\d{3})(\d{4})$/, "$1-$2-$3") : d.replace(/^(\d{3})(\d{4})(\d{4})$/, "$1-$2-$3");
}
function imxBizOk(d) {
  if (!/^\d{10}$/.test(d)) return false;
  const k = [1, 3, 7, 1, 3, 7, 1, 3, 5]; let s = 0;
  for (let i = 0; i < 9; i++) s += Number(d[i]) * k[i];
  s += Math.floor((Number(d[8]) * 5) / 10);
  return (10 - (s % 10)) % 10 === Number(d[9]);
}
function imxDate(s) {
  const t = String(s || "").trim(); if (!t) return "";
  if (/^\d{5}(\.\d+)?$/.test(t)) { const d = new Date(Math.round((Number(t) - 25569) * 864e5)); return d.toISOString().slice(0, 10); }
  const m = t.match(/^(\d{2,4})[.\-/년\s]+(\d{1,2})[.\-/월\s]+(\d{1,2})/);
  if (m) { const y = m[1].length === 2 ? "20" + m[1] : m[1]; return y + "-" + m[2].padStart(2, "0") + "-" + m[3].padStart(2, "0"); }
  if (/^\d{8}$/.test(t)) return t.slice(0, 4) + "-" + t.slice(4, 6) + "-" + t.slice(6, 8);
  return null;
}
function imxClean(f, raw) {
  const s = String(raw == null ? "" : raw).trim();
  if (!s) return f.dflt ? { v: "", useDflt: true } : { v: "", err: f.required ? "필수" : "" };
  if (f.maxLen && s.length > f.maxLen) return { v: s, err: f.maxLen + "자 넘음 (" + s.length + "자)" };
  if (f.digits && !/^\d+$/.test(s)) return { v: s, err: "숫자만 입력" };
  switch (f.type) {
    case "phone": { const t = imxFmtPhone(s); return t ? { v: t } : { v: s, warn: "자릿수가 맞지 않음" }; }
    case "biz": { const d = imxDigits(s); if (d.length !== 10) return { v: s, warn: "10자리가 아님" }; return { v: d.replace(/^(\d{3})(\d{2})(\d{5})$/, "$1-$2-$3"), warn: imxBizOk(d) ? "" : "검증번호가 맞지 않음" }; }
    case "email": return { v: s, warn: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s) ? "" : "이메일 모양이 아님" };
    case "num": { const n = Number(s.replace(/[,\s원₩]/g, "")); return isNaN(n) ? { v: s, err: "숫자가 아님" } : { v: n }; }
    case "date": { const d = imxDate(s); return d ? { v: d } : { v: s, err: "날짜 형식" }; }
    case "select": {
      const o = (f.options || []).find(x => imxNorm(x) === imxNorm(s)) || (f.synonyms && f.synonyms[imxNorm(s)]);
      return o ? { v: o } : { v: s, err: (f.options || []).join("/") + " 중 하나" };
    }
    case "lookup": {
      /* 그룹(검색형) 칸: 그 목록에 등록된 코드 또는 이름과 같을 때만 가져옴 — 목록 값은 "코드 · 이름" */
      const n = imxNorm(s);
      const o = (f.list || []).find(x => { const t = String(x); const i = t.indexOf(" · "); return imxNorm(t) === n || (i > 0 && (imxNorm(t.slice(0, i)) === n || imxNorm(t.slice(i + 3)) === n)); });
      return o ? { v: o } : { v: s, err: "'" + (f.cat || f.label) + "'에 등록되지 않은 값" };
    }
    default: return { v: s };
  }
}

/* 한 건이 2줄인 양식(예: 이카운트 내려받기) — 머리글 다음 줄도 머리글이고, 자료는 2줄씩 한 건 */
function imxGuessSpan(rows, hr) {
  const h2 = rows[hr + 1] || [], d = rows.slice(hr + 2, hr + 42);
  if (!h2.length || d.length < 4) return 1;
  const h2Text = h2.filter(v => String(v).trim()).length >= 2 && h2.every(v => !String(v).trim() || !/^[\d,.\-\s]+$/.test(String(v)));
  const firstEmpty = (r) => !String((r || [])[0] || "").trim();
  if (!h2Text || !firstEmpty(h2)) return 1;
  let ok = 0, n = 0; for (let i = 0; i + 1 < d.length; i += 2) { n++; if (!firstEmpty(d[i]) && firstEmpty(d[i + 1])) ok++; }
  return n && ok / n >= 0.7 ? 2 : 1;
}
/* 등록된 목록 값("코드 · 이름") 나누기 */
const imxSplitLv = (x) => { const t = String(x), i = t.indexOf(" · "); return i > 0 ? [t.slice(0, i), t.slice(i + 3)] : [t, t]; };
const imxNextCode = (arr) => { const nums = arr.map(o => { const m = String(o).match(/(\d{3,})/); return m ? parseInt(m[1], 10) : 0; }); return String((nums.length ? Math.max(...nums) : 0) + 1).padStart(5, "0"); };
const imxVKey = (id) => "nonamed.import." + id + ".values.v1";
const imxReadV = (id) => { try { return JSON.parse(localStorage.getItem(imxVKey(id))) || {}; } catch (e) { return {}; } };
const imxSaveV = (id, m) => { try { localStorage.setItem(imxVKey(id), JSON.stringify(m)); } catch (e) {} };

const imxKey = (id) => "nonamed.import." + id + ".map.v1";
const imxReadMap = (id) => { try { return JSON.parse(localStorage.getItem(imxKey(id))) || {}; } catch (e) { return {}; } };
const imxSaveMap = (id, m) => { try { localStorage.setItem(imxKey(id), JSON.stringify(m)); } catch (e) {} };

function ImportWizard({ open, onClose, adapter, list, setList }) {
  const { useState: uS, useMemo: uM, useRef: uR, useEffect: uE } = React;
  const A = adapter;
  const [step, setStep] = uS(1);
  const [book, setBook] = uS(null);      /* { name, sheets } */
  const [sheetIx, setSheetIx] = uS(0);
  const [hdrRow, setHdrRow] = uS(0);
  const [span, setSpan] = uS(1);          /* 한 건 = 1줄 | 2줄 */
  const [vmap, setVmap] = uS({});        /* 필드 키 → { 파일 값(정규화) → { to, add } } */
  const [vOpen, setVOpen] = uS(true);
  const [map, setMap] = uS({});          /* 열 번호 → 필드 키 */
  const [edits, setEdits] = uS({});      /* "줄:키" → 고친 값 */
  const [dup, setDup] = uS("update");    /* update | skip */
  const [tab, setTab] = uS("all");
  const [busy, setBusy] = uS("");
  const [err, setErr] = uS("");
  const [drag, setDrag] = uS(false);
  const [paste, setPaste] = uS("");
  const [done, setDone] = uS(null);      /* { added, updated, skipped, before } */
  const [editCell, setEditCell] = uS(null);
  const [rules, setRules] = uS(false);
  const fileRef = uR(null);

  uE(() => { if (open) { setStep(1); setBook(null); setErr(""); setEdits({}); setDone(null); setPaste(""); setTab("all"); } }, [open]);
  uE(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape" && !editCell) onClose(); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open, editCell]);

  const fields = A.fields;
  const sheet = book && book.sheets[sheetIx];
  const virt = (rows, hr, sp) => {
    if (sp !== 2) return { hd: rows[hr] || [], bd: rows.slice(hr + 1) };
    const W = rows.reduce((m, r) => Math.max(m, r.length), 0);
    const pad = (r) => { const a = (r || []).slice(0, W); while (a.length < W) a.push(""); return a; };
    const bd = []; for (let i = hr + 2; i < rows.length; i += 2) bd.push([...pad(rows[i]), ...pad(rows[i + 1])]);
    return { hd: [...pad(rows[hr]), ...pad(rows[hr + 1])], bd };
  };
  const V = uM(() => sheet ? virt(sheet.rows, hdrRow, span) : { hd: [], bd: [] }, [sheet, hdrRow, span]);
  const headers = V.hd;
  const body = V.bd;
  const rowNo = (ri) => span === 2 ? hdrRow + 3 + ri * 2 : hdrRow + ri + 2;
  const colShown = (i) => !!String(headers[i] || "").trim() || body.slice(0, 30).some(r => String(r[i] || "").trim());

  const autoMap = (rows, hr, sp) => {
    const saved = imxReadMap(A.id), m = {}, used = new Set();
    virt(rows, hr, sp || 1).hd.forEach((h, i) => {
      const sk = saved[imxNorm(h)];
      const k = sk && fields.some(f => f.key === sk) ? sk : imxMatchField(h, fields);
      if (k && !used.has(k)) { m[i] = k; used.add(k); }
    });
    return m;
  };
  const openBook = (b) => {
    if (!b.sheets.length) { setErr("내용이 있는 시트가 없습니다"); return; }
    const si = Math.max(0, b.sheets.findIndex(s => imxFindHeader(s.rows, fields) >= 0 && s.rows.slice(0, 10).some(r => r.some(h => imxMatchField(h, fields)))));
    const hr = imxFindHeader(b.sheets[si].rows, fields), sp = imxGuessSpan(b.sheets[si].rows, hr);
    setBook(b); setSheetIx(si); setHdrRow(hr); setSpan(sp); setMap(autoMap(b.sheets[si].rows, hr, sp)); setEdits({}); setVmap(loadV()); setErr(""); setStep(2);
  };
  const onFile = async (file) => {
    if (!file) return;
    setBusy("파일을 읽는 중…"); setErr("");
    try { const b = await imxReadFile(file); openBook({ name: file.name, ...b }); }
    catch (e) { setErr((e && e.message) || "파일을 읽지 못했습니다. CSV로 저장해서 올려 보세요."); }
    setBusy("");
  };
  const onPasteText = (text) => { const rows = imxParseDelimited(text); if (rows.length < 2) { setErr("머리글 줄과 내용 줄을 함께 복사해 주세요"); return; } openBook({ name: "붙여넣기", sheets: [{ name: "붙여넣기", rows }] }); };
  const changeSheet = (i) => { const hr = imxFindHeader(book.sheets[i].rows, fields), sp = imxGuessSpan(book.sheets[i].rows, hr); setSheetIx(i); setHdrRow(hr); setSpan(sp); setMap(autoMap(book.sheets[i].rows, hr, sp)); setEdits({}); };
  const changeHdr = (r) => { const sp = imxGuessSpan(sheet.rows, r); setHdrRow(r); setSpan(sp); setMap(autoMap(sheet.rows, r, sp)); setEdits({}); };
  const changeSpan = (sp) => { setSpan(sp); setMap(autoMap(sheet.rows, hdrRow, sp)); setEdits({}); };
  /* 값 맞추기: 전에 맞춘 값 중 아직 목록에 있는 것만 불러옴 */
  const loadV = () => { const sv = imxReadV(A.id), out = {}; fields.forEach(f => { const m = sv[f.key]; if (!m || f.type === "phone") return; const ok = f.type === "select" ? (f.options || []) : (f.list || []); Object.keys(m).forEach(k => { if (m[k] === "" || ok.includes(m[k])) (out[f.key] = out[f.key] || {})[k] = { to: m[k] }; }); }); return out; };
  const setCol = (i, key) => setMap(m => { const n = { ...m }; Object.keys(n).forEach(c => { if (n[c] === key && key) delete n[c]; }); if (key) n[i] = key; else delete n[i]; return n; });

  /* 양식 받기 — 지금 화면의 칸(바꾼 이름·켠 추가항목 포함) */
  const downloadTemplate = async () => {
    const head = fields.map(f => f.label + (f.required ? " *" : ""));
    const ex = fields.map(f => f.example != null ? f.example : "");
    const fname = A.title.replace(/\s/g, "") + "_양식.xlsx";
    try {
      const XLSX = await imxLoadXLSX();
      const ws = XLSX.utils.aoa_to_sheet([head, ex]);
      ws["!cols"] = fields.map(f => ({ wch: Math.max(10, f.label.length * 2 + 4) }));
      const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, A.noun);
      const guide = [["칸", "필수", "적는 법"], ...fields.map(f => [f.label, f.required ? "필수" : "", f.type === "select" ? (f.options || []).join(" / ") + " 중 하나" : f.type === "phone" ? "숫자만 적어도 됨 (하이픈 자동)" : f.type === "biz" ? "10자리 (하이픈 자동)" : f.type === "num" ? "숫자 (쉼표 있어도 됨)" : f.type === "date" ? "2026-12-03 형식" : f.key === "code" ? (f.auto ? "비워 두면 자동으로 붙음" : "직접 입력") : f.type === "lookup" && f.list && f.list.length ? "목록: " + f.list.slice(0, 6).join(" / ") : ""].map((t, i) => i === 2 ? [t, f.digits ? "숫자만" : "", f.maxLen ? f.maxLen + "자 이내" : "", f.dflt ? "비우면 " + f.dflt : ""].filter(Boolean).join(" · ") : t))];
      const g = XLSX.utils.aoa_to_sheet(guide); g["!cols"] = [{ wch: 16 }, { wch: 6 }, { wch: 36 }];
      XLSX.utils.book_append_sheet(wb, g, "적는 법");
      XLSX.writeFile(wb, fname);
    } catch (e) {
      const esc = (v) => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
      const blob = new Blob(["﻿" + [head, ex].map(r => r.map(esc).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fname.replace(/xlsx$/, "csv"); a.click();
    }
  };

  /* ③ 확인용 계산 */
  const findPrev = (vals) => {
    for (const k of A.match) {
      const v = vals[k]; if (!v) continue;
      const nv = k === "biz" ? imxDigits(v) : imxNorm(v);
      const hit = list.find(r => { const rv = k === "code" ? (r.code || r.id) : r[k]; return rv && (k === "biz" ? imxDigits(rv) : imxNorm(rv)) === nv; });
      if (hit) return { prev: hit, by: k };
    }
    return null;
  };
  const rows = uM(() => {
    if (!sheet) return [];
    const seen = {};
    return body.map((r, ri) => {
      const vals = {}, errs = {}, warns = {}, dflts = [];
      fields.forEach(f => {
        const ci = Object.keys(map).find(c => map[c] === f.key);
        const raw = (ri + ":" + f.key) in edits ? edits[ri + ":" + f.key] : ci != null ? r[ci] : "";
        if (ci == null && !((ri + ":" + f.key) in edits)) { if (f.dflt) dflts.push(f); else if (f.required) errs[f.key] = "필수"; return; }
        const pm = f.type === "phone" && raw != null && String(raw).trim() ? (vmap[f.key] || {})[imxNorm(raw)] : null;
        if (pm) { const c = imxClean(f, pm.to); if (c.v !== "") vals[f.key] = c.v; if (c.warn) warns[f.key] = c.warn; return; }
        const vm = (f.type === "lookup" || f.type === "select") && raw != null && String(raw).trim() ? (vmap[f.key] || {})[imxNorm(raw)] : null;
        if (vm) { if (vm.to) vals[f.key] = vm.to; else if (f.required) errs[f.key] = "필수"; return; }
        const c = imxClean(f, raw);
        if (c.v !== "") vals[f.key] = c.v;
        if (c.useDflt) dflts.push(f);
        if (c.err) errs[f.key] = c.err;
        if (c.warn) warns[f.key] = c.warn;
      });
      if (A.validate && !Object.keys(errs).length) Object.assign(errs, A.validate(vals) || {});
      const idk = vals.code && !A.noCode ? "c:" + imxNorm(vals.code) : "";
      if (idk) { if (seen[idk] != null) errs._dup = rowNo(seen[idk]) + "줄과 겹침"; else seen[idk] = ri; }
      const m = Object.keys(errs).length ? null : findPrev(vals);
      if (!m) dflts.forEach(f => { vals[f.key] = f.type === "num" ? Number(String(f.dflt).replace(/[^\d.-]/g, "")) || 0 : f.dflt; });
      const filled = m ? [] : dflts.map(f => f.key);
      let status = "new", diff = [];
      if (Object.keys(errs).length) status = "err";
      else if (m) {
        diff = fields.filter(f => vals[f.key] !== undefined && String(m.prev[f.key] ?? "") !== String(vals[f.key])).map(f => f.key);
        status = diff.length ? (dup === "skip" ? "skip" : "upd") : "same";
      }
      return { ri, vals, errs, warns, status, prev: m && m.prev, by: m && m.by, diff, filled };
    });
  }, [sheet, hdrRow, span, map, edits, dup, list, vmap]);
  /* 등록되지 않은 값(그룹·선택 칸) — 값별 줄 수, 비슷한 후보 */
  const vFields = fields.filter(f => (f.type === "lookup" || f.type === "select" || f.type === "phone") && Object.values(map).includes(f.key));
  const unmatched = uM(() => {
    const out = {};
    vFields.forEach(f => {
      const ci = Object.keys(map).find(c => map[c] === f.key); const cnts = {};
      body.forEach((r, ri) => {
        if ((ri + ":" + f.key) in edits) return;
        const raw = String(r[ci] == null ? "" : r[ci]).trim(); if (!raw) return;
        const n = imxNorm(raw); const c = imxClean(f, raw);
        if (f.type === "phone" ? !c.warn : !c.err) return;
        (cnts[n] = cnts[n] || { raw, n, count: 0 }).count++;
      });
      const opts = f.type === "select" ? (f.options || []) : f.type === "phone" ? [] : (f.list || []);
      const items = Object.values(cnts).sort((a, b) => b.count - a.count).map(it => {
        const c = opts.filter(o => { const [, nm] = imxSplitLv(o); const on = imxNorm(nm); return on.length >= 1 && it.n.length >= 1 && (on.includes(it.n) || it.n.includes(on)); });
        return { ...it, sugg: c.length === 1 ? c[0] : null };
      });
      if (items.length) out[f.key] = { f, opts, items };
    });
    return out;
  }, [sheet, hdrRow, span, map, edits, fields]);
  const vLeft = Object.values(unmatched).reduce((a, g) => a + g.items.filter(it => !(vmap[g.f.key] || {})[it.n]).length, 0);
  const vTotal = Object.values(unmatched).reduce((a, g) => a + g.items.length, 0);
  const setV = (fk, n, v) => setVmap(m => { const x = { ...(m[fk] || {}) }; if (v == null) delete x[n]; else x[n] = v; return { ...m, [fk]: x }; });
  const addTarget = (g, raw, cur) => { /* 새로 등록할 값 → 다음 코드 */
    const taken = [...g.opts, ...Object.values(cur || {}).filter(v => v.add).map(v => v.to)];
    return { to: imxNextCode(taken) + " · " + raw, add: true };
  };
  const vBulk = (kind) => setVmap(m => {
    const next = { ...m };
    Object.values(unmatched).forEach(g => {
      const x = { ...(next[g.f.key] || {}) };
      g.items.forEach(it => {
        if (x[it.n]) return;
        if (kind === "sugg" && it.sugg) x[it.n] = { to: it.sugg };
        else if (kind === "add" && g.f.type === "lookup") x[it.n] = addTarget(g, it.raw, x);
        else if (kind === "blank") x[it.n] = { to: "" };
      });
      next[g.f.key] = x;
    });
    return next;
  });
  const cnt = uM(() => rows.reduce((a, r) => { a[r.status] = (a[r.status] || 0) + 1; return a; }, {}), [rows]);
  const needMissing = fields.filter(f => f.required && !f.dflt && !Object.values(map).includes(f.key));

  const commitValues = () => {
    let lists = {}; try { lists = JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}"); } catch (e) {}
    const beforeLists = JSON.stringify(lists); let changed = false;
    const sv = imxReadV(A.id);
    Object.keys(vmap).forEach(fk => {
      const f = fields.find(x => x.key === fk); if (!f) return;
      if (f.type === "phone") return;
      Object.keys(vmap[fk]).forEach(n => {
        const v = vmap[fk][n];
        if (v.add && f.cat && !["거래처", "품목", "재고"].includes(f.cat)) { const cur = lists[f.cat] || []; if (!cur.includes(v.to)) { lists[f.cat] = [...cur, v.to]; changed = true; } }
        (sv[fk] = sv[fk] || {})[n] = v.to;
      });
    });
    imxSaveV(A.id, sv);
    if (changed) try { localStorage.setItem("cc.customLists.v1", JSON.stringify(lists)); } catch (e) {}
    return changed ? beforeLists : null;
  };
  const apply = () => {
    const before = list;
    const beforeLists = commitValues();
    const used = list.map(r => String(r.code || r.id));
    const adds = [], upd = {};
    if (A.toRecords) { /* 여러 줄을 묶어 기록 만들기 (예: 재고 조정 = 일자별 전표) */
      const news = rows.filter(r => r.status === "new").map(r => ({ ...r.vals }));
      /* toRecords 는 기록 배열 또는 Promise(전표 번호를 서버에서 받을 때) */
      Promise.resolve(A.toRecords(news, list)).then(recs => {
        setList(prev => [...prev, ...(recs || [])]);
        const m = imxReadMap(A.id); Object.keys(map).forEach(c => { const h = imxNorm(headers[c]); if (h) m[h] = map[c]; }); imxSaveMap(A.id, m);
        setDone({ added: news.length, updated: 0, skipped: 0, errs: cnt.err || 0, before, beforeLists });
        setStep(4);
      });
      return;
    }
    rows.forEach(r => {
      if (r.status === "new") {
        const vals = { ...r.vals };
        if (!vals.code) { vals.code = A.makeCode(used); }
        used.push(String(vals.code));
        adds.push(A.toRecord(vals, null));
      } else if (r.status === "upd") {
        const keep = {}; r.diff.forEach(k => { keep[k] = r.vals[k]; });
        upd[r.prev.id] = A.toRecord({ ...keep }, r.prev);
      }
    });
    setList(prev => [...adds.reverse(), ...prev.map(p => upd[p.id] || p)]);
    /* 맞춘 머리글 기억 */
    const m = imxReadMap(A.id); Object.keys(map).forEach(c => { const h = imxNorm(headers[c]); if (h) m[h] = map[c]; }); imxSaveMap(A.id, m);
    setDone({ added: adds.length, updated: Object.keys(upd).length, skipped: (cnt.skip || 0) + (cnt.same || 0), errs: cnt.err || 0, before, beforeLists });
    setStep(4);
  };
  const undo = () => { if (done) { setList(done.before); if (done.beforeLists) try { localStorage.setItem("cc.customLists.v1", done.beforeLists); } catch (e) {} if (window.showToast) window.showToast("일괄 등록을 되돌렸습니다"); onClose(); } };

  if (!open) return null;
  const ST = { new: ["새로", "is-new"], upd: ["바뀜", "is-upd"], same: ["같음", "is-same"], skip: ["건너뜀", "is-same"], err: ["오류", "is-err"] };
  const shown = rows.filter(r => tab === "all" || (tab === "err" ? r.status === "err" : tab === "new" ? r.status === "new" : r.status === "upd" || r.status === "same" || r.status === "skip"));
  const LIMIT = 300;
  const mappedFields = fields.filter(f => Object.values(map).includes(f.key) || Object.keys(edits).some(k => k.endsWith(":" + f.key)));
  const STEPS = ["올리기", "칸 맞추기", "확인", "완료"];
  const lbl = (k) => (fields.find(f => f.key === k) || {}).label || k;
  const notes = (r) => {
    const out = [];
    if (r.errs._dup) out.push(["err", "파일 안 " + r.errs._dup]);
    fields.forEach(f => { const e = r.errs[f.key]; if (e) out.push(["err", f.label + ": " + (e === "필수" ? "비어 있음 (필수)" : e)]); });
    fields.forEach(f => { const w = r.warns[f.key]; if (w) out.push(["warn", f.label + ": " + w]); });
    if (r.status !== "err" && r.filled && r.filled.length) out.push(["info", "기본값으로 채움: " + r.filled.map(lbl).join(", ")]);
    if (r.by) out.push(["info", lbl(r.by) + " 같은 " + A.noun + " 있음" + (r.status === "upd" ? " · 바뀜: " + r.diff.map(lbl).join(", ") : r.status === "same" ? " · 바뀐 칸 없음" : r.status === "skip" ? " · 건너뜀" : "")]);
    return out;
  };
  const ofType = (t) => fields.filter(f => f.type === t).map(f => f.label);
  const reqs = fields.filter(f => f.required).map(f => f.label + (f.dflt ? " (기본값 있음)" : ""));
  const lim = fields.filter(f => f.maxLen || f.digits);
  const lks = fields.filter(f => f.type === "lookup");
  const dfs = fields.filter(f => f.dflt);
  const codeF = fields.find(f => f.key === "code");
  const RulesBox = () => (
    <div className="imx-rules">
      <div className="imx-rules-g">
        <h4><span className="dot is-err" />오류 — 이 줄은 등록되지 않습니다</h4>
        <ul>
          {reqs.length ? <li><b>필수 칸이 비어 있음</b> · {reqs.join(", ")}</li> : null}
          {lim.map(f => <li key={"l" + f.key}><b>형식이 다름</b> · {f.label}: {[f.digits ? "숫자만" : "", f.maxLen ? f.maxLen + "자 이내" : ""].filter(Boolean).join(", ")}</li>)}
          {ofType("num").length ? <li><b>숫자가 아님</b> · {ofType("num").join(", ")}</li> : null}
          {ofType("date").length ? <li><b>날짜 형식이 아님</b> · {ofType("date").join(", ")}</li> : null}
          {fields.filter(f => f.type === "select").map(f => <li key={f.key}><b>정해진 값이 아님</b> · {f.label}: {(f.options || []).join(" / ")}</li>)}
          {lks.map(f => <li key={"k" + f.key}><b>등록되지 않은 값</b> · {f.label}: '{f.cat}'에 등록된 코드 또는 이름만 가져옴{f.list.length ? " (" + f.list.slice(0, 4).join(", ") + (f.list.length > 4 ? "…" : "") + ")" : " — 등록된 값 없음"}</li>)}
          <li><b>파일 안에서 겹침</b> · 위쪽 줄과 {lbl("code")}가 같으면 뒤 줄을 오류로 둬요</li>
        </ul>
      </div>
      <div className="imx-rules-g">
        <h4><span className="dot is-warn" />주의 — 등록은 되지만 한 번 보세요</h4>
        <ul>
          {ofType("biz").length ? <li><b>사업자번호</b> · 10자리가 아니거나 국세청 검증번호 계산이 맞지 않음</li> : null}
          {ofType("phone").length ? <li><b>전화번호</b> · {ofType("phone").join(", ")}: 자릿수가 맞지 않음 (맨 앞 0이 빠진 번호는 자동으로 붙임)</li> : null}
          {ofType("email").length ? <li><b>이메일</b> · ○○@○○.○○ 모양이 아님</li> : null}
        </ul>
      </div>
      {A.rules ? <div className="imx-rules-g">
        <h4><span className="dot" />{A.noun}</h4>
        <ul>{A.rules.map(([t, d]) => <li key={t}><b>{t}</b> · {d}</li>)}</ul>
      </div> : null}
      {A.toRecords ? null : <div className="imx-rules-g">
        <h4><span className="dot" />이미 있는 {A.noun}</h4>
        <ul>
          <li><b>코드 기준</b> · {A.match.map(lbl).join(" → ")}가 같은 {A.noun}만 이미 있는 것으로 봐요. 코드가 없으면 새로 등록</li>
          <li><b>바뀐 칸만 덮어쓰기</b> · 엑셀에 값이 있는 칸만 바꾸고, 빈 칸은 지금 값을 그대로 둬요</li>
          <li><b>건너뛰기</b> · 이미 있는 {A.noun}는 손대지 않습니다</li>
          {codeF && codeF.auto ? <li><b>{codeF.label}가 비어 있으면</b> · 저장할 때 다음 번호를 자동으로 매겨요 (입력화면 '자동' 설정)</li> : null}
          {codeF && !codeF.auto ? <li><b>{codeF.label}</b> · 입력화면이 직접 입력이라 꼭 적어야 해요</li> : null}
          {dfs.length ? <li><b>기본값</b> · 새로 등록할 때 빈 칸은 입력화면 기본값으로 채워요: {dfs.map(f => f.label + "=" + f.dflt).join(", ")}</li> : null}
        </ul>
      </div>}
    </div>
  );

  return (
    <div className="imx-root" role="dialog" aria-modal="true" aria-label={A.title}>
      <button type="button" className="imx-scrim" aria-label="닫기" onClick={onClose} />
      <section className="imx-box">
        <header className="imx-head">
          <h2>{A.title}</h2>
          <ol className="imx-steps">{STEPS.map((s, i) => <li key={s} className={step === i + 1 ? "is-on" : step > i + 1 ? "is-done" : ""}><span className="num">{i + 1}</span>{s}</li>)}</ol>
          <button type="button" className="imx-x" aria-label="닫기" onClick={onClose}><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
        </header>

        {step === 1 ? (
          <div className="imx-body">
            <label className={"imx-drop" + (drag ? " is-drag" : "")} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); onFile(e.dataTransfer.files[0]); }}>
              <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv,.tsv,.txt" onChange={(e) => { onFile(e.target.files[0]); e.target.value = ""; }} />
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <b>{busy || "엑셀 파일을 끌어다 놓거나 눌러서 고르세요"}</b>
            </label>
            <div className="imx-or"><span>또는 붙여넣기</span></div>
            <textarea className="imx-paste" aria-label="엑셀에서 복사해 붙여넣기" value={paste} onChange={(e) => setPaste(e.target.value)} onPaste={(e) => { const t = e.clipboardData.getData("text"); if (t && /\t|\n/.test(t)) { e.preventDefault(); setPaste(t); onPasteText(t); } }} />
            {err ? <p className="imx-err" role="alert">{err}</p> : null}
            <footer className="imx-foot">
              <button type="button" className="imx-btn" onClick={downloadTemplate}>양식 받기</button>
              <span className="imx-grow" />
              <button type="button" className="imx-btn is-main" disabled={!paste.trim()} onClick={() => onPasteText(paste)}>다음</button>
            </footer>
          </div>
        ) : null}

        {step === 2 && sheet ? (
          <div className="imx-body">
            <div className="imx-bar">
              <span className="imx-file">{book.name}</span>
              {book.sheets.length > 1 ? <label className="imx-sel"><span>시트</span><select value={sheetIx} onChange={(e) => changeSheet(Number(e.target.value))}>{book.sheets.map((s, i) => <option key={i} value={i}>{s.name}</option>)}</select></label> : null}
              <label className="imx-sel"><span>한 건</span><select value={span} onChange={(e) => changeSpan(Number(e.target.value))}><option value={1}>1줄</option><option value={2}>2줄</option></select></label>
              <label className="imx-sel"><span>머리글 줄</span><select value={hdrRow} onChange={(e) => changeHdr(Number(e.target.value))}>{sheet.rows.slice(0, 10).map((r, i) => <option key={i} value={i}>{i + 1}줄 · {r.filter(Boolean).slice(0, 3).join(", ")}</option>)}</select></label>
              <span className="imx-grow" />
              <span className="imx-hint num">{body.length}건</span>
            </div>
            {needMissing.length ? <p className="imx-err">꼭 필요한 칸이 아직 없습니다: {needMissing.map(f => f.label).join(", ")}</p> : null}
            <div className="imx-map">
              <div className="imx-map-h"><span>파일의 칸</span><span>예시</span><span>{A.noun} 칸</span></div>
              {headers.map((h, i) => !colShown(i) ? null : (
                <div key={i} className={"imx-map-r" + (map[i] ? "" : " is-off")}>
                  <b>{h || <em>(빈 머리글)</em>}</b>
                  <span className="imx-ex">{body.slice(0, 3).map(r => r[i]).filter(Boolean).join(" · ") || "—"}</span>
                  <select aria-label={(h || i + 1 + "번째") + " 칸 맞추기"} value={map[i] || ""} onChange={(e) => setCol(i, e.target.value)}>
                    <option value="">가져오지 않음</option>
                    {fields.map(f => <option key={f.key} value={f.key}>{f.label}{f.required ? " *" : ""}{Object.values(map).includes(f.key) && map[i] !== f.key ? " (다른 칸에 연결됨)" : ""}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <footer className="imx-foot">
              <button type="button" className="imx-btn" onClick={() => setStep(1)}>처음으로</button>
              <span className="imx-grow" />
              <button type="button" className="imx-btn is-main" disabled={needMissing.length > 0 || !Object.keys(map).length} onClick={() => { setTab(cnt.err ? "err" : "all"); setStep(3); }}>다음</button>
            </footer>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="imx-body">
            <div className="imx-bar">
              <div className="imx-tabs" role="tablist">
                {[["all", "전체", rows.length], ["new", "새로", cnt.new || 0], ...(A.toRecords ? [] : [["upd", "이미 있음", (cnt.upd || 0) + (cnt.same || 0) + (cnt.skip || 0)]]), ["err", "오류", cnt.err || 0]].map(([k, l, n]) => (
                  <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "is-on" : ""} onClick={() => setTab(k)}>{l} <span className="num">{n}</span></button>
                ))}
              </div>
              <button type="button" className={"imx-rbtn" + (rules ? " is-on" : "")} aria-expanded={rules} onClick={() => setRules(v => !v)}>검사 규칙</button>
              <span className="imx-grow" />
              {A.toRecords ? null : <div className="imx-dup" role="group" aria-label="이미 있는 항목">
                <span>이미 있으면</span>
                <button type="button" className={dup === "update" ? "is-on" : ""} aria-pressed={dup === "update"} onClick={() => setDup("update")}>바뀐 칸만 덮어쓰기</button>
                <button type="button" className={dup === "skip" ? "is-on" : ""} aria-pressed={dup === "skip"} onClick={() => setDup("skip")}>건너뛰기</button>
              </div>}
            </div>
            {rules ? <RulesBox /> : null}
            {vTotal ? (
              <div className="imx-vm">
                <div className="imx-vm-h">
                  <button type="button" className="imx-vm-t" aria-expanded={vOpen} onClick={() => setVOpen(v => !v)}>값 맞추기 <span className="num">{vLeft ? vLeft + " / " + vTotal + "종 남음" : vTotal + "종 완료"}</span></button>
                  <span className="imx-grow" />
                  {vOpen ? <>
                    <button type="button" className="imx-btn is-sm" onClick={() => vBulk("sugg")}>비슷한 값 자동 맞춤</button>
                    {Object.values(unmatched).some(g => g.f.type === "lookup") ? <button type="button" className="imx-btn is-sm" onClick={() => vBulk("add")}>남은 값 모두 새로 등록</button> : null}
                    <button type="button" className="imx-btn is-sm" onClick={() => vBulk("blank")}>남은 값 모두 비우기</button>
                    <button type="button" className="imx-btn is-sm" onClick={() => setVmap({})}>처음대로</button>
                  </> : null}
                </div>
                {vOpen ? Object.values(unmatched).map(g => (
                  <div key={g.f.key} className="imx-vm-g">
                    <div className="imx-vm-r imx-vm-hd"><span>{g.f.label} · 파일의 값</span><span className="num">줄 수</span><span>{g.f.type === "phone" ? "고친 번호" : g.f.cat || g.f.label}</span></div>
                    {g.f.type === "phone" ? g.items.slice(0, 200).map(it => { const v = (vmap[g.f.key] || {})[it.n]; const bad = v && v.to !== "" && !imxFmtPhone(v.to); return (
                      <div key={it.n} className={"imx-vm-r" + (v && !bad ? " is-done" : "")}>
                        <b>{it.raw}</b><span className="num">{it.count.toLocaleString("ko-KR")}</span>
                        <span className="imx-vm-tel">
                          <input key={v ? v.to : ""} inputMode="tel" className={bad ? "is-bad" : ""} defaultValue={v ? (imxFmtPhone(v.to) || v.to) : it.raw}
                            onBlur={(e) => { const x = e.target.value.trim(); if (x === it.raw.trim() && !v) return; setV(g.f.key, it.n, x === it.raw.trim() ? null : { to: x }); }}
                            onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }} />
                          <button type="button" className={"imx-btn is-sm" + (v && v.to === "" ? " is-on" : "")} onClick={() => setV(g.f.key, it.n, v && v.to === "" ? null : { to: "" })}>비우기</button>
                        </span>
                      </div>
                    ); }) : g.items.slice(0, 200).map(it => { const v = (vmap[g.f.key] || {})[it.n]; const sel = !v ? "" : v.add ? "__add" : v.to === "" ? "__blank" : v.to; return (
                      <div key={it.n} className={"imx-vm-r" + (v ? " is-done" : "")}>
                        <b>{it.raw}</b><span className="num">{it.count.toLocaleString("ko-KR")}</span>
                        <select value={sel} onChange={(e) => { const x = e.target.value; setV(g.f.key, it.n, !x ? null : x === "__add" ? addTarget(g, it.raw, vmap[g.f.key]) : x === "__blank" ? { to: "" } : { to: x }); }}>
                          <option value="">{it.sugg ? "고르기 (비슷한 값: " + imxSplitLv(it.sugg)[1] + ")" : "고르기"}</option>
                          {g.opts.map(o => <option key={o} value={o}>{o}</option>)}
                          {g.f.type === "lookup" ? <option value="__add">{v && v.add ? "새로 등록 · " + v.to : "+ 새로 등록"}</option> : null}
                          <option value="__blank">비우기</option>
                        </select>
                      </div>
                    ); })}
                    {g.items.length > 200 ? <p className="imx-hint" style={{ padding: "6px 12px" }}>200 / {g.items.length}종 — 나머지는 위 버튼으로 한 번에</p> : null}
                  </div>
                )) : null}
              </div>
            ) : null}
            <div className="imx-grid-w">
              <table className="imx-grid">
                <thead><tr><th className="num">줄</th><th>상태</th>{mappedFields.map(f => <th key={f.key}>{f.label}</th>)}<th className="imx-note-h">확인할 점</th></tr></thead>
                <tbody>
                  {shown.slice(0, LIMIT).map(r => (
                    <tr key={r.ri} className={"is-" + r.status}>
                      <td className="num imx-rn">{rowNo(r.ri)}</td>
                      <td><span className={"imx-st " + ST[r.status][1]}>{ST[r.status][0]}</span></td>
                      {mappedFields.map(f => {
                        const k = r.ri + ":" + f.key, e = r.errs[f.key], w = r.warns[f.key], ch = r.status === "upd" && r.diff.includes(f.key);
                        const isEd = editCell === k;
                        return (
                          <td key={f.key} className={(e ? "has-err " : w ? "has-warn " : "") + (ch ? "is-chg " : "") + (f.type === "num" ? "num is-n" : "")} title={e || w || (ch ? "지금: " + (r.prev[f.key] ?? "") : "")} onClick={() => setEditCell(k)}>
                            {isEd ? <input autoFocus defaultValue={k in edits ? edits[k] : (r.vals[f.key] ?? (body[r.ri][Object.keys(map).find(c => map[c] === f.key)] || ""))} onBlur={(ev) => { const v = ev.target.value; setEdits(x => ({ ...x, [k]: v })); setEditCell(null); }} onKeyDown={(ev) => { if (ev.key === "Enter") ev.target.blur(); if (ev.key === "Escape") { ev.stopPropagation(); setEditCell(null); } }} />
                              : <>{f.key === "code" && f.auto && !r.vals.code ? <em className="imx-auto">자동</em> : (r.vals[f.key] != null ? (f.type === "num" && typeof r.vals[f.key] === "number" ? r.vals[f.key].toLocaleString("ko-KR") : String(r.vals[f.key])) : "")}</>}
                          </td>
                        );
                      })}
                      <td className="imx-note">{notes(r).map(([t, m], i) => <span key={i} className={"is-" + t}>{m}</span>)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {shown.length > LIMIT ? <p className="imx-hint" style={{ padding: "8px 10px" }}>{LIMIT} / {shown.length}줄</p> : null}
              {!shown.length ? <p className="imx-hint" style={{ padding: "20px 10px" }}>해당하는 줄이 없습니다</p> : null}
            </div>
            <footer className="imx-foot">
              <button type="button" className="imx-btn" onClick={() => setStep(2)}>칸 다시 맞추기</button>
              <span className="imx-grow" />
              <button type="button" className="imx-btn is-main" disabled={!((cnt.new || 0) + (cnt.upd || 0))} onClick={apply}>
                {[(cnt.new ? cnt.new + "건 새로 등록" : ""), (cnt.upd ? cnt.upd + "건 덮어쓰기" : "")].filter(Boolean).join(" · ") || "등록할 줄이 없습니다"}
              </button>
            </footer>
          </div>
        ) : null}

        {step === 4 && done ? (
          <div className="imx-body imx-done">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#111" /><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <h3>{A.noun} {done.added + done.updated}건을 반영했습니다</h3>
            <ul className="num">
              <li>새로 등록 <b>{done.added}</b></li>
              {A.toRecords ? null : <li>덮어쓰기 <b>{done.updated}</b></li>}
              {A.toRecords ? null : <li>건너뜀·같음 <b>{done.skipped}</b></li>}
              {done.errs ? <li className="is-err">오류로 빠짐 <b>{done.errs}</b></li> : null}
            </ul>
            <footer className="imx-foot">
              <button type="button" className="imx-btn" onClick={undo}>되돌리기</button>
              <span className="imx-grow" />
              <button type="button" className="imx-btn is-main" onClick={onClose}>닫기</button>
            </footer>
          </div>
        ) : null}
      </section>
    </div>
  );
}
window.ImportWizard = ImportWizard;

/* 화면별 설정 도우미 — 켠 추가항목과 바꾼 이름을 칸 목록에 반영 */
function imxFieldsFrom(base, metaKey, slots) {
  /* 입력화면 [설정] 값을 그대로 따름: 이름·숨김·필수·형식(숫자만/자릿수/자동번호)·기본값·검색형 목록 */
  let m = {}; try { m = JSON.parse(localStorage.getItem(metaKey)) || {}; } catch (e) {}
  let lists = {}; try { lists = JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}"); } catch (e) {}
  const deco = (f, x) => {
    x = x || {};
    const g = { ...f };
    if (x.label && x.label !== f.label) { g.label = x.label; g.aliases = [...(f.aliases || []), f.label]; }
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
      const cands = [x.srcCat, g.label, f.label].filter(Boolean);
      const ext = (c) => c === "거래처" && window.partnerLookupOptions ? window.partnerLookupOptions() : (c === "품목" || c === "재고") && window.itemLookupOptions ? window.itemLookupOptions() : null;
      g.cat = x.srcCat || cands.find(c => lists[c]) || g.label;
      g.list = ext(g.cat) || lists[g.cat] || [];
    }
    return g;
  };
  const out = base.filter(f => !(m[f.key] && m[f.key].hide)).map(f => deco(f, m[f.key]));
  (slots || []).forEach(s => {
    const x = m[s.key]; if (!x || !x.on || x.hide) return;
    out.push(deco({ key: s.key, label: s.label, type: s.type === "num" ? "num" : s.type === "lookup" ? "lookup" : s.type === "date" ? "date" : "text", aliases: [s.label] }, x));
  });
  return out;
}
window.imxFieldsFrom = imxFieldsFrom;
function imxCodeGen(metaKey, fallbackPat, fallbackLen) {
  return (used) => {
    let m = {}; try { m = (JSON.parse(localStorage.getItem(metaKey)) || {}).code || {}; } catch (e) {}
    const pat = m.fmt === "auto" && m.autoPat ? m.autoPat : fallbackPat;
    const all = /partner|account|employee/.test(metaKey) && window.nmSharedCodes ? [...(used || []), ...window.nmSharedCodes()] : used; // 거래처·계좌·사원 코드 공통
    return (window.nextAutoCode || ((p) => p))(pat, all, m.maxLen || fallbackLen);
  };
}
window.imxCodeGen = imxCodeGen;

(function imxStyle() {
  if (document.getElementById("imx-style")) return;
  const st = document.createElement("style"); st.id = "imx-style";
  st.textContent = `
.imx-root{ position:fixed; inset:0; z-index:400; display:grid; place-items:center; font-family:Inter,"Noto Sans KR",system-ui,sans-serif; color:#111; }
.imx-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); cursor:default; }
.imx-box{ position:relative; width:min(1080px,94vw); max-height:90vh; background:#fff; border-radius:16px; box-shadow:0 30px 80px rgba(0,0,0,.25); display:flex; flex-direction:column; overflow:hidden; }
.imx-head{ display:flex; align-items:center; gap:16px; padding:18px 22px 14px; border-bottom:1px solid #F0F0F0; }
.imx-head h2{ margin:0; font-size:18px; font-weight:700; white-space:nowrap; }
.imx-steps{ display:flex; gap:4px; list-style:none; margin:0 auto 0 8px; padding:0; }
.imx-steps li{ display:flex; align-items:center; gap:6px; height:28px; padding:0 10px; border-radius:999px; font-size:12px; color:#9A9A9A; }
.imx-steps li .num{ width:18px; height:18px; border-radius:50%; display:grid; place-items:center; background:#EEEEEE; font-size:11px; font-weight:600; color:#6B6B6B; }
.imx-steps li.is-on{ color:#111; font-weight:600; background:#F3F3F3; } .imx-steps li.is-on .num{ background:#111; color:#fff; }
.imx-steps li.is-done{ color:#444; } .imx-steps li.is-done .num{ background:#444; color:#fff; }
.imx-x{ width:34px; height:34px; border:0; border-radius:9px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#111; } .imx-x:hover{ background:#F1F1F1; }
.imx-body{ display:flex; flex-direction:column; gap:12px; padding:16px 22px 0; min-height:0; flex:1; overflow:hidden; }
.imx-drop{ position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; min-height:200px; border:1.5px dashed #CFCFCF; border-radius:12px; background:#FAFAFA; color:#444; cursor:pointer; text-align:center; padding:20px; }
.imx-drop:hover, .imx-drop.is-drag{ border-color:#111; background:#F3F3F3; }
.imx-drop input{ position:absolute; inset:0; opacity:0; cursor:pointer; }
.imx-drop b{ font-size:15px; font-weight:600; color:#111; } .imx-drop span{ font-size:12px; color:#6B6B6B; }
.imx-or{ display:flex; align-items:center; gap:10px; font-size:12px; color:#6B6B6B; } .imx-or::before,.imx-or::after{ content:""; flex:1; height:1px; background:#EEEEEE; }
.imx-paste{ min-height:90px; resize:vertical; border:1px solid #E2E2E2; border-radius:10px; padding:10px 12px; font:13px/1.5 ui-monospace,Menlo,monospace; outline:none; }
.imx-paste:focus{ border-color:#111; }
.imx-err{ margin:0; padding:9px 12px; border-radius:9px; background:#FBEDE4; color:#9A3F14; font-size:13px; }
.imx-foot{ display:flex; align-items:center; gap:10px; padding:14px 0 18px; border-top:1px solid #F0F0F0; margin-top:auto; flex-wrap:wrap; }
.imx-grow{ flex:1; }
.imx-hint{ font-size:12px; color:#6B6B6B; }
.imx-btn{ height:40px; padding:0 16px; border:1px solid #DADADA; border-radius:10px; background:#fff; font:inherit; font-size:14px; cursor:pointer; color:#111; }
.imx-btn:hover{ background:#F6F6F6; } .imx-btn.is-main{ border:0; background:#111; color:#fff; font-weight:600; } .imx-btn.is-main:hover{ background:#2A2A2A; }
.imx-btn:disabled{ opacity:.4; cursor:default; }
.imx-vm{ border:1px solid #EEEEEE; border-radius:10px; background:#FAFAFA; margin:0 0 12px; max-height:46vh; overflow:auto; }
.imx-vm-h{ display:flex; align-items:center; gap:6px; flex-wrap:wrap; padding:8px 12px; position:sticky; top:0; background:#FAFAFA; z-index:1; }
.imx-vm-t{ appearance:none; border:0; background:none; font:600 13px "Noto Sans KR",Inter,sans-serif; color:#111; cursor:pointer; display:inline-flex; gap:8px; align-items:center; padding:4px 0; }
.imx-vm-t .num{ font-weight:500; color:#B4501F; font-size:12px; }
.imx-btn.is-sm{ height:30px; padding:0 10px; font-size:12.5px; }
.imx-vm-g{ background:#fff; border-top:1px solid #EEEEEE; }
.imx-vm-r{ display:grid; grid-template-columns:minmax(120px,1fr) 70px 280px; gap:12px; align-items:center; padding:6px 12px; border-bottom:1px solid #F3F3F3; font-size:13px; }
.imx-vm-r.is-done b{ color:#6B6B6B; font-weight:500; }
.imx-vm-r .num{ text-align:right; color:#6B6B6B; }
.imx-vm-hd{ font-size:12px; color:#6B6B6B; background:#FCFCFC; }
.imx-vm-r select{ height:30px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font:inherit; font-size:13px; padding:0 8px; max-width:280px; }
.imx-vm-r:not(.is-done) select{ border-color:#E8B79C; }
.imx-vm-tel{ display:flex; gap:6px; align-items:center; }
.imx-vm-tel input{ flex:1; min-width:0; height:30px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font:inherit; font-size:13px; padding:0 8px; }
.imx-vm-r:not(.is-done) .imx-vm-tel input, .imx-vm-tel input.is-bad{ border-color:#E8B79C; }
.imx-vm-tel .imx-btn.is-on{ background:#111; color:#fff; border-color:#111; }
@media (max-width:760px){ .imx-vm-tel{ grid-column:1/-1; } .imx-vm-tel input{ height:40px; font-size:16px; } }
@media (max-width:760px){ .imx-vm-r{ grid-template-columns:1fr 50px; } .imx-vm-r select{ grid-column:1/-1; max-width:none; } }
.imx-bar{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.imx-file{ font-size:13px; font-weight:600; max-width:260px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.imx-sel{ display:flex; align-items:center; gap:6px; font-size:12px; color:#6B6B6B; }
.imx-sel select, .imx-map-r select{ height:32px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font:inherit; font-size:13px; padding:0 8px; color:#111; max-width:260px; }
.imx-map{ overflow:auto; border:1px solid #EEEEEE; border-radius:10px; min-height:0; }
.imx-map-h, .imx-map-r{ display:grid; grid-template-columns:minmax(120px,1fr) minmax(140px,1.4fr) 220px; gap:12px; align-items:center; padding:8px 12px; }
.imx-map-h{ position:sticky; top:0; background:#FAFAFA; font-size:12px; color:#6B6B6B; border-bottom:1px solid #EEEEEE; }
.imx-map-r{ border-bottom:1px solid #F3F3F3; font-size:13px; } .imx-map-r b{ font-weight:600; } .imx-map-r b em{ color:#9A9A9A; font-weight:400; }
.imx-map-r.is-off b{ color:#9A9A9A; } .imx-map-r.is-off select{ color:#9A9A9A; }
.imx-ex{ color:#6B6B6B; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12px; }
.imx-tabs{ display:flex; gap:3px; background:#EEEEEE; border-radius:10px; padding:3px; }
.imx-tabs button{ height:30px; padding:0 12px; border:0; border-radius:7px; background:transparent; font:inherit; font-size:13px; color:#444; cursor:pointer; }
.imx-tabs button.is-on{ background:#fff; color:#111; font-weight:600; } .imx-tabs .num{ color:#9A9A9A; margin-left:2px; }
.imx-dup{ display:flex; align-items:center; gap:4px; font-size:12px; color:#6B6B6B; }
.imx-dup button{ height:30px; padding:0 10px; border:1px solid #E2E2E2; border-radius:8px; background:#fff; font:inherit; font-size:12px; cursor:pointer; color:#444; }
.imx-dup button.is-on{ border-color:#111; color:#111; font-weight:600; }
.imx-grid-w{ overflow:auto; border:1px solid #EEEEEE; border-radius:10px; min-height:120px; flex:1; }
.imx-grid{ border-collapse:separate; border-spacing:0; font-size:13px; min-width:100%; }
.imx-grid th{ position:sticky; top:0; z-index:1; background:#FAFAFA; text-align:left; font-weight:500; font-size:12px; color:#6B6B6B; padding:8px 10px; border-bottom:1px solid #EEEEEE; white-space:nowrap; }
.imx-grid td{ padding:7px 10px; border-bottom:1px solid #F3F3F3; white-space:nowrap; max-width:240px; overflow:hidden; text-overflow:ellipsis; cursor:text; vertical-align:top; }
.imx-grid td.is-n{ text-align:right; }
.imx-grid td small{ display:block; font-size:11px; margin-top:2px; }
.imx-grid td.has-err{ background:#FDF1EA; } .imx-grid td.has-err small{ color:#B4501F; font-weight:600; }
.imx-grid td.has-warn small{ color:#8A6D1F; }
.imx-grid td.is-chg{ background:#F3F7FF; }
.imx-grid td input{ width:100%; min-width:100px; height:28px; border:1.5px solid #111; border-radius:6px; padding:0 6px; font:inherit; outline:none; }
.imx-rn{ color:#9A9A9A; font-size:11px; cursor:default !important; }
.imx-grid th.imx-note-h, .imx-grid td.imx-note{ position:sticky; right:0; background:#fff; border-left:1px solid #EEEEEE; min-width:220px; max-width:300px; white-space:normal; }
.imx-grid th.imx-note-h{ background:#FAFAFA; z-index:2; }
.imx-grid td.imx-note span{ display:block; font-size:12px; line-height:1.5; color:#6B6B6B; }
.imx-grid td.imx-note span.is-err{ color:#B4501F; font-weight:600; } .imx-grid td.imx-note span.is-warn{ color:#8A6D1F; }
.imx-grid td.has-warn{ background:#FBF6E6; }
.imx-rbtn{ height:32px; padding:0 12px; margin-left:8px; border:1px solid #E4E4E4; border-radius:8px; background:#fff; font:inherit; font-size:13px; color:#444; cursor:pointer; }
.imx-rbtn.is-on{ background:#111; border-color:#111; color:#fff; }
.imx-rules{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin:0 0 12px; padding:14px 16px; border:1px solid #EEEEEE; border-radius:10px; background:#FAFAFA; font-size:12.5px; color:#444; }
.imx-rules-top{ grid-column:1/-1; margin:0; font-size:12px; color:#6B6B6B; }
.imx-rules h4{ margin:0 0 6px; font-size:13px; font-weight:600; color:#111; display:flex; align-items:center; gap:6px; }
.imx-rules .dot{ width:8px; height:8px; border-radius:50%; background:#BDBDBD; } .imx-rules .dot.is-err{ background:#B4501F; } .imx-rules .dot.is-warn{ background:#C9A227; }
.imx-rules ul{ margin:0; padding:0; list-style:none; } .imx-rules li{ margin:0 0 4px; line-height:1.5; } .imx-rules li b{ font-weight:600; color:#111; } .imx-rules em{ font-style:normal; color:#8A8A8A; }
@media (max-width:760px){ .imx-rules{ grid-template-columns:1fr; } .imx-grid th.imx-note-h, .imx-grid td.imx-note{ position:static; min-width:180px; } }
.imx-why{ display:block; font-size:11px; color:#6B6B6B; margin-top:3px; } .imx-why.is-err{ color:#B4501F; font-weight:600; }
.imx-auto{ font-style:normal; font-size:11px; color:#9A9A9A; }
.imx-st{ display:inline-block; font-size:11px; font-weight:600; border-radius:999px; padding:2px 8px; }
.imx-st.is-new{ background:#E6F2EB; color:#1F7A4D; } .imx-st.is-upd{ background:#E8EEFB; color:#2C4A7C; }
.imx-st.is-same{ background:#F1F1F1; color:#6B6B6B; } .imx-st.is-err{ background:#FBEDE4; color:#B4501F; }
.imx-done{ align-items:center; text-align:center; padding-top:36px; }
.imx-done h3{ margin:6px 0 0; font-size:18px; }
.imx-done ul{ list-style:none; padding:0; margin:6px 0 20px; display:flex; gap:18px; font-size:13px; color:#444; flex-wrap:wrap; justify-content:center; }
.imx-done li b{ margin-left:4px; color:#111; } .imx-done li.is-err b{ color:#B4501F; }
.imx-done .imx-foot{ width:100%; }
@media (max-width:760px){
  .imx-root{ place-items:end stretch; }
  .imx-box{ width:100vw; max-height:94vh; border-radius:18px 18px 0 0; }
  .imx-head{ flex-wrap:wrap; gap:8px; padding:14px 16px 10px; } .imx-steps{ order:3; width:100%; margin:0; overflow-x:auto; }
  .imx-body{ padding:12px 16px 0; }
  .imx-map-h{ display:none; } .imx-map-r{ grid-template-columns:1fr; gap:4px; } .imx-map-r select{ max-width:none; width:100%; }
  .imx-dup{ width:100%; }
}`;
  document.head.appendChild(st);
})();
