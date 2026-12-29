/* 자동부여 코드 생성 — 패턴(예: ABC-00000)의 숫자 블록을 1씩 증가 */
function nextAutoCode(pattern, used, len) {
  const pat = String(pattern || "").trim();
  if (!pat) {
    const L = len || 5;
    const nums = (used || []).map(v => String(v)).filter(v => /^\d+$/.test(v)).map(Number);
    const n = nums.length ? Math.max(...nums) + 1 : 1;
    return String(Math.min(n, Math.pow(10, L) - 1)).padStart(L, "0");
  }
  const m = pat.match(/^(.*?)(\d+)([^\d]*)$/);
  if (!m) return pat;
  const head = m[1], digits = m[2], tail = m[3], L = digits.length;
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp("^" + esc(head) + "(\\d{" + L + "})" + esc(tail) + "$");
  let maxN = null;
  (used || []).forEach(v => { const mm = re.exec(String(v || "")); if (mm) { const n = Number(mm[1]); if (maxN == null || n > maxN) maxN = n; } });
  const next = maxN == null ? Math.max(1, Number(digits)) : maxN + 1;
  return head + String(Math.min(next, Math.pow(10, L) - 1)).padStart(L, "0") + tail;
}
window.nextAutoCode = nextAutoCode;

/* ─────────────────────────────────────────────
   colconfig.jsx — 공통 화면설정/저장된 화면(뷰) 모듈
   여러 화면에서 공용. window 로 export.
   ───────────────────────────────────────────── */
const { useState, useEffect, useRef, useMemo } = React;

const CC_I = {
  close:   <svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  chevron: <svg viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  check:   <svg viewBox="0 0 24 24" fill="none"><path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  reset:   <svg viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 1015 4M3 4v6h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  search:  <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.6"/><path d="M16 16l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
};

function showToast(msg, kind) {
  let host = document.getElementById("nm-toast-host");
  if (!host) { host = document.createElement("div"); host.id = "nm-toast-host"; host.className = "toast-host"; document.body.appendChild(host); }
  const el = document.createElement("div");
  el.className = "toast " + (kind === "info" ? "toast-info" : "toast-ok");
  el.innerHTML = '<span class="toast-ic">' + (kind === "info" ? "ℹ" : "✓") + '</span><span>' + msg + '</span>';
  host.appendChild(el);
  requestAnimationFrame(() => el.classList.add("is-in"));
  setTimeout(() => { el.classList.remove("is-in"); setTimeout(() => el.remove(), 260); }, 2200);
}

// 확인 팝업 — 예/아니오
function ColFieldSettingsModal({ open, initial, onSave, onClose }) {
  const [label, setLabel] = useState("");
  const [inputable, setInputable] = useState(true);
  const [editable, setEditable] = useState(true);
  const [required, setRequired] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => {
    if (open && initial) {
      setLabel(initial.label || "");
      setInputable(initial.inputable !== false);
      setEditable(initial.editable !== false);
      setRequired(!!initial.required);
      setTimeout(() => inputRef.current && inputRef.current.focus(), 40);
    }
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const fn = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); onClose(); } };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  }, [open, onClose]);
  if (!open) return null;
  const submit = (e) => { e.preventDefault(); if (!label.trim()) return; onSave({ label: label.trim(), inputable, editable, required }); };
  const cfsRow = (on, set, t, d) => (
    <button type="button" className={`cfs-row ${on ? "is-on" : ""}`} onClick={() => set(!on)}>
      <span className="cfs-check">{on ? CC_I.check : null}</span>
      <span className="cfs-txt"><b>{t}</b><span>{d}</span></span>
    </button>
  );
  return (
    <div className="modal-root" role="dialog" aria-modal="true" style={{ zIndex: 93 }}>
      <div className="modal-scrim" onClick={onClose} />
      <form className="modal modal-newitem" style={{ maxWidth: 420 }} onSubmit={submit}>
        <header className="modal-head">
          <div>
            <h2 className="modal-title">열 설정</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>{CC_I.close}</button>
        </header>
        <div className="ni-body">
          <label className="fld"><span className="fld-label">열 이름 <span className="req">*</span></span>
            <input ref={inputRef} className="fld-input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="열 이름" /></label>
          <div className="cfs-rows">
            {cfsRow(inputable, setInputable, "입력 가능", "이 열에 값을 입력할 수 있습니다")}
            {cfsRow(editable, setEditable, "수정 가능", "채워진 값을 바꿀 수 있습니다")}
            {cfsRow(required, setRequired, "필수", "비어 있으면 붉게 표시됩니다")}
          </div>
        </div>
        <footer className="modal-foot">
          <div className="ff-left" />
          <div className="ff-right">
            <button type="button" className="btn-ghost" onClick={onClose}>취소</button>
            <button type="submit" className="btn-primary">저장 <kbd className="btn-kbd">F8</kbd></button>
          </div>
        </footer>
      </form>
    </div>
  );
}

// 입력창 공통: 창 이동 / 너비 조절 / 위치·크기 고정(⛶)
function useWinFrame(baseKey, defaultWidth = 860, open = true) {
  const WK = baseKey + ".winW", PK = baseKey + ".winPos", LK = baseKey + ".winLock";
  const readNum = (k) => { try { const v = localStorage.getItem(k); return v == null ? null : Number(v); } catch (e) { return null; } };
  const readPos = () => { try { return JSON.parse(localStorage.getItem(PK)); } catch (e) { return null; } };
  const [winLocked, setWinLocked] = useState(false);
  const [width, setWidth] = useState(() => { const v = readNum(WK); return v == null ? defaultWidth : v; });
  const [winPos, setWinPos] = useState(() => readPos() || { x: 0, y: 0 });
  const resizing = useRef(null);
  const saveWin = (w, p) => { try { localStorage.setItem(WK, String(w)); localStorage.setItem(PK, JSON.stringify(p)); localStorage.setItem(LK, "1"); } catch (e) {} };
  useEffect(() => { if (!open) return; setWinLocked(false); const sw = readNum(WK); setWidth(sw == null ? defaultWidth : sw); setWinPos(readPos() || { x: 0, y: 0 }); }, [open]);
  const onWinDragDown = (e) => {
    if (e.target.closest("button, input, select, textarea, .th-resize, .entry-resize, kbd, .vpm, .cfg-wrap, .win-tools")) return;
    const st = { sx: e.clientX, sy: e.clientY, ox: winPos.x, oy: winPos.y }; let last = { x: st.ox, y: st.oy };
    const move = (ev) => { last = { x: st.ox + ev.clientX - st.sx, y: st.oy + ev.clientY - st.sy }; setWinPos(last); };
    const up = () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); if (winLocked) saveWin(width, last); };
    window.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
  };
  const onWinBtnDown = (e) => {
    e.preventDefault(); e.stopPropagation();
    const st = { sx: e.clientX, sy: e.clientY, ox: winPos.x, oy: winPos.y }; let moved = false; let last = { x: st.ox, y: st.oy };
    const move = (ev) => { if (Math.abs(ev.clientX - st.sx) + Math.abs(ev.clientY - st.sy) > 4) moved = true; last = { x: st.ox + ev.clientX - st.sx, y: st.oy + ev.clientY - st.sy }; setWinPos(last); };
    const up = () => {
      window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up);
      if (!moved) { setWinLocked(p => { const n = !p; if (n) saveWin(width, last); return n; }); }
      else if (winLocked) saveWin(width, last);
    };
    window.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
  };
  const onResizeDown = (e) => { resizing.current = { sx: e.clientX, sw: width }; e.preventDefault(); };
  useEffect(() => {
    const mv = (e) => { if (!resizing.current) return; setWidth(Math.max(480, resizing.current.sw + (e.clientX - resizing.current.sx) * 2)); };
    const up = () => { if (resizing.current && winLocked) saveWin(width, winPos); resizing.current = null; };
    window.addEventListener("mousemove", mv); window.addEventListener("mouseup", up);
    return () => { window.removeEventListener("mousemove", mv); window.removeEventListener("mouseup", up); };
  }, [winLocked, width, winPos]);
  const isPhone = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
  /* 휴대폰: 저장된 창 위치·너비 무시 (화면 밖으로 밀려 잘리지 않게) */
  const winStyle = isPhone ? { width: "100%", maxWidth: "100%" } : { width: `min(${width}px, 100%)`, maxWidth: "100%", transform: (winPos.x || winPos.y) ? `translate(${winPos.x}px, ${winPos.y}px)` : undefined };
  const resetWin = () => { try { localStorage.removeItem(WK); localStorage.removeItem(PK); localStorage.removeItem(LK); } catch (e) {} setWidth(defaultWidth); setWinPos({ x: 0, y: 0 }); setWinLocked(false); };
  const WinResize = () => <span className="entry-resize" onMouseDown={onResizeDown} title="너비 조절" />;
  const WinTools = () => (
    <div className="win-tools">
      <button type="button" className={`win-tool ${winLocked ? "is-on" : ""}`} title="드래그로 창 이동 / 모서리로 크기 조절 · 클릭하면 현재 위치·크기 고정(저장)" onMouseDown={onWinBtnDown}>⛶</button>
    </div>
  );
  return { width, winPos, winLocked, winStyle, resetWin, onWinDragDown, onWinBtnDown, onResizeDown, WinTools, WinResize };
}

function ConfirmModal({ open, title = "확인", message, confirmLabel = "확인", extraLabel, onExtra, danger, onConfirm, onClose }) {
  const isSave = /^저장/.test(String(confirmLabel || ""));
  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); onClose(); }
      else if (e.key === "F8" && isSave) { e.stopImmediatePropagation(); e.preventDefault(); onConfirm && onConfirm(); }
    };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  }, [open, onClose, onConfirm, isSave]);
  if (!open) return null;
  return (
    <div className="modal-root" role="dialog" aria-modal="true" style={{ zIndex: 95 }}>
      <div className="modal-scrim" onClick={onClose} />
      <div className="modal modal-confirm">
        <div className="confirm-body">
          <h2 className="confirm-title">{title}</h2>
          <p className="confirm-msg">{message}</p>
        </div>
        <footer className="modal-foot">
          <div className="ff-left" />
          <div className="ff-right">
            <button type="button" className="btn-ghost" onClick={onClose}>취소</button>
            {extraLabel ? <button type="button" className="btn-ghost" onClick={onExtra}>{extraLabel}</button> : null}
            <button type="button" className={`btn-primary ${danger ? "btn-danger" : ""}`} onClick={onConfirm}>{confirmLabel}{/^저장/.test(String(confirmLabel || "")) ? <kbd className="btn-kbd">F8</kbd> : null}</button>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* 전 화면 공통 확인 팝업 — window.confirm 대체. await nmConfirm({ title, message, confirmLabel, danger, extraLabel }) → true/false/"extra" */
let __nmConfirmRoot = null;
function nmConfirm({ title = "확인", message, confirmLabel = "확인", danger = false, extraLabel } = {}) {
  return new Promise((resolve) => {
    let host = document.getElementById("nm-confirm-host");
    if (!host) { host = document.createElement("div"); host.id = "nm-confirm-host"; document.body.appendChild(host); }
    if (!__nmConfirmRoot) __nmConfirmRoot = ReactDOM.createRoot(host);
    const done = (v) => { __nmConfirmRoot.render(null); resolve(v); };
    __nmConfirmRoot.render(<ConfirmModal open title={title} message={message} confirmLabel={confirmLabel} danger={danger} extraLabel={extraLabel} onExtra={() => done("extra")} onConfirm={() => done(true)} onClose={() => done(false)} />);
  });
}

/* 전표 내역 팝업 — 거래처·품목이 어느 전표에 쓰이고 있는지 보여주고, 해당 화면으로 열기 */
function nmUsedDocs({ partner, partnerCode, item, itemCode } = {}) {
  const out = [];
  const pk = partner || partnerCode ? String(partnerCode || nmPartnerCode(partner) || "~" + nmNorm(partner)) : "";
  const ik = item || itemCode ? String(itemCode || nmItemCode(item) || "~" + nmNorm(item)) : "";
  ["매입", "매출"].forEach(kind => (readDocs(kind) || []).forEach(d => {
    if (d.deleted) return;
    if (pk && nmPK(d) !== pk) return;
    if (ik && !(d.lines || []).some(l => nmIK(l) === ik)) return;
    out.push({ kind, id: d.id, date: d.date, partner: d.partner, status: d.status, summary: (d.lines || []).map(l => l.item || l.name).filter(Boolean).slice(0, 3).join(", ") + ((d.lines || []).length > 3 ? ` 외 ${(d.lines || []).length - 3}건` : "") });
  }));
  if (item) { try { (JSON.parse(localStorage.getItem("nonamed.docs.adjust.v1")) || []).forEach(d => { if (d.item === item) out.push({ kind: "조정", id: d.id, date: d.date, partner: "", status: d.reason || "", summary: `${d.item} ${d.qty > 0 ? "+" : ""}${d.qty}` }); }); } catch (e) {} }
  return out.sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
function DocListModal({ title, docs, onClose }) {
  useEffect(() => { const fn = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); onClose(); } }; window.addEventListener("keydown", fn, true); return () => window.removeEventListener("keydown", fn, true); }, [onClose]);
  const openDoc = (d) => { const url = d.kind === "매입" ? "매입관리.html" : d.kind === "매출" ? "매출관리.html" : "품목리스트.html?tab=조정"; window.open(url + (url.includes("?") ? "&" : "?") + "q=" + encodeURIComponent(d.id), "_blank"); };
  return (
    <div className="modal-root" role="dialog" aria-modal="true" style={{ zIndex: 96 }}>
      <div className="modal-scrim" onClick={onClose} />
      <div className="modal" style={{ width: "min(720px, 94vw)", maxWidth: "none" }}>
        <header className="modal-head"><div><h2 className="modal-title">{title}</h2><div className="modal-sub keep">총 {docs.length}건 · 항목을 누르면 해당 화면이 새 창으로 열립니다</div></div><button type="button" className="modal-close" onClick={onClose}>{CC_I.close}</button></header>
        <div className="nm-doclist">
          <div className="nm-doclist-h"><span>구분</span><span>전표번호</span><span>일자</span><span>거래처</span><span>품목</span><span>상태</span></div>
          {docs.map(d => (
            <button key={d.kind + d.id} type="button" className="nm-doclist-row" onClick={() => openDoc(d)} title="해당 화면에서 열기">
              <span className={`nm-doc-kind k-${d.kind}`}>{d.kind}</span><span className="is-mono">{d.id}</span><span className="is-mono">{d.date}</span><span>{d.partner}</span><span className="nm-doc-sum">{d.summary}</span><span>{d.status}</span>
            </button>
          ))}
        </div>
        <footer className="modal-foot"><div className="ff-left" /><div className="ff-right"><button type="button" className="btn-primary" onClick={onClose}>닫기</button></div></footer>
      </div>
    </div>
  );
}
function nmDocList({ title, docs }) {
  return new Promise((resolve) => {
    let host = document.getElementById("nm-confirm-host");
    if (!host) { host = document.createElement("div"); host.id = "nm-confirm-host"; document.body.appendChild(host); }
    if (!__nmConfirmRoot) __nmConfirmRoot = ReactDOM.createRoot(host);
    const done = () => { __nmConfirmRoot.render(null); resolve(); };
    __nmConfirmRoot.render(<DocListModal title={title} docs={docs} onClose={done} />);
  });
}

function nextViewCode(views) {
  let n = 0;
  (views || []).forEach(v => { const m = /^V-(\d+)$/.exec(v.code || ""); if (m) n = Math.max(n, parseInt(m[1], 10)); });
  return "V-" + String(n + 1).padStart(2, "0");
}
function ViewPresetMenu({ views = [], activeCode, enabled = true, onApply, onSaveNew, onOverwrite, onRename, onDelete }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!enabled) setOpen(false); }, [enabled]);
  const active = views.find(v => v.code === activeCode);
  if (!enabled) return null;
  return (
    <div className="vpm">
      <button type="button" className={`btn-ghost vpm-btn ${active ? "is-on" : ""} ${!enabled ? "is-disabled" : ""}`} disabled={!enabled} onClick={() => { if (enabled) setOpen(o => !o); }} title={enabled ? "저장된 화면" : "화면 설정을 켜면 사용할 수 있습니다"}>
        <svg viewBox="0 0 24 24" fill="none" width="16" height="16"><path d="M4 7l8-3 8 3-8 3-8-3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M4 12l8 3 8-3M4 17l8 3 8-3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
        {active ? <><span className="vpm-code">{active.code}</span><span className="vpm-name">{active.name}</span></> : "저장된 화면"}
        <span className="vpm-caret">{CC_I.chevron}</span>
      </button>
      {open ? (
        <>
          <div className="vpm-scrim" onClick={() => setOpen(false)} />
          <div className="vpm-menu">
            <div className="vpm-menu-h">저장된 화면</div>
            <div className="vpm-list">
              {views.length === 0 ? (
                <div className="vpm-empty">아직 저장된 화면이 없습니다.</div>
              ) : views.map(v => (
                <div key={v.code} className={`vpm-item ${v.code === activeCode ? "is-on" : ""}`}>
                  <button type="button" className="vpm-pick" onClick={() => { onApply(v.code); setOpen(false); }}>
                    <span className="vpm-code">{v.code}</span>
                    <span className="vpm-name">{v.name}</span>
                    {v.code === activeCode ? <span className="vpm-dot" /> : null}
                  </button>
                  <button type="button" className="vpm-mini" title="이름 변경" onClick={() => onRename(v.code)}>이름</button>
                  <button type="button" className="vpm-mini vpm-del" title="삭제" onClick={() => onDelete(v.code)}>삭제</button>
                </div>
              ))}
            </div>
            <button type="button" className="vpm-new" onClick={() => { onSaveNew(); setOpen(false); }}>＋ 신규</button>
          </div>
        </>
      ) : null}
    </div>
  );
}

/* 화면(뷰) 저장·이름변경 팝업 */
function SaveViewModal({ open, title = "화면 저장", code, initialName = "", saveLabel = "저장", fieldLabel = "화면 이름", placeholder = "예: 월말 정산용", onSave, onClose }) {
  const [name, setName] = useState(initialName);
  const inputRef = useRef(null);
  useEffect(() => { if (open) { setName(initialName); setTimeout(() => inputRef.current?.focus(), 40); } }, [open]);
  useEffect(() => {
    if (!open) return;
    const fn = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); onClose(); } };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  }, [open, onClose]);
  if (!open) return null;
  const submit = (e) => { if (e) e.preventDefault(); if (!name.trim()) return; onSave(name.trim()); };
  return (
    <div className="modal-root" role="dialog" aria-modal="true" style={{ zIndex: 90 }}>
      <div className="modal-scrim" onClick={onClose} />
      <div className="modal modal-newitem" style={{ maxWidth: 420 }}>
        <header className="modal-head">
          <div>
            <h2 className="modal-title">{title}</h2>
            {code ? <div className="modal-sub keep">코드 <b>{code}</b></div> : null}
          </div>
          <button type="button" className="modal-close" onClick={onClose}>{CC_I.close}</button>
        </header>
        <div className="ni-body">
          <label className="fld"><span className="fld-label">{fieldLabel} <span className="req">*</span></span>
            <input ref={inputRef} className="fld-input" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") submit(e); }} placeholder={placeholder} /></label>
        </div>
        <footer className="modal-foot">
          <div className="ff-left" />
          <div className="ff-right">
            <button type="button" className="btn-ghost" onClick={onClose}>취소</button>
            <button type="button" className="btn-primary" onClick={submit}>{saveLabel}</button>
          </div>
        </footer>
      </div>
    </div>
  );
}

function ColPickModal({ open, scope, baseKeys, srcGroups, activeSlots, existing, onApply, onClose }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState([]);
  useEffect(() => { if (open) { setQ(""); setSel([]); } }, [open]);
  useEffect(() => {
    if (!open) return;
    const fn = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); onClose(); } };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  }, [open, onClose]);
  const dragRef = useRef(null);
  useEffect(() => {
    const up = () => { dragRef.current = null; };
    window.addEventListener("mouseup", up);
    return () => window.removeEventListener("mouseup", up);
  }, []);
  if (!open) return null;
  const BASE_KEYS = baseKeys || [];
  const SLOT_ROWS = [
    ...Array.from({ length: 10 }, (_, i) => ({ key: "문자형" + (i + 1), type: "text" })),
    ...Array.from({ length: 10 }, (_, i) => ({ key: "숫자형" + (i + 1), type: "money" })),
    ...Array.from({ length: 10 }, (_, i) => ({ key: "그룹형" + (i + 1), type: "lookup" })),
    ...Array.from({ length: 10 }, (_, i) => ({ key: "일자형" + (i + 1), type: "date" })),
  ];
  const applied = new Set((existing || []).map(x => x && x.label).filter(Boolean));
  const groups = [
    ...(srcGroups && srcGroups["조회 기술키"] ? [{ name: "조회 기술키", items: ccExpandLookup(srcGroups["조회 기술키"].map(n => ({ key: n, plain: true }))) }] : []),
    { name: "입력 기술키" + (scope ? "(" + scope + ")" : ""), items: ccExpandLookup(BASE_KEYS.map(n => ({ key: n, plain: true }))) },
    { name: "입력 추가키" + (scope ? "(" + scope + ")" : ""), items: ccExpandLookup(activeSlots && activeSlots.length ? activeSlots.map(s => ({ key: s.key, type: s.type, label2: s.label })) : SLOT_ROWS) },
  ];
  const qq = q.trim();
  const toggle = (it) => setSel(prev => prev.some(x => x.key === it.key) ? prev.filter(x => x.key !== it.key) : [...prev, it]);
  let any = false;
  const body = groups.map((g, gi) => {
    const items = g.items.filter(it => (!qq || it.key.includes(qq)) && !applied.has(it.key) && !applied.has(it.label2));
    if (!items.length) return null;
    any = true;
    const allOn = items.every(it => sel.some(x => x.key === it.key));
    return (
      <React.Fragment key={g.name + gi}>
        <div className="slotpick-grp" style={{ padding: "8px 12px" }}>{g.name}</div>
        <button type="button" className={`pickrow pickrow-all ${allOn ? "is-on" : ""}`} onClick={() => setSel(prev => allOn ? prev.filter(x => !items.some(it => it.key === x.key)) : [...prev, ...items.filter(it => !prev.some(x => x.key === it.key))])}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" tabIndex={-1} readOnly checked={allOn} style={{ width: 15, height: 15, pointerEvents: "none" }} />
          </span>
        </button>
        {items.map(it => {
          const on = sel.some(x => x.key === it.key);
          return (
            <button key={g.name + it.key} type="button" className={`pickrow ${on ? "is-on" : ""}`}
              onMouseDown={() => { dragRef.current = { val: !on }; setSel(prev => on ? prev.filter(x => x.key !== it.key) : [...prev, it]); }}
              onMouseEnter={() => { const d = dragRef.current; if (!d) return; setSel(prev => { const has = prev.some(x => x.key === it.key); if (d.val && !has) return [...prev, it]; if (!d.val && has) return prev.filter(x => x.key !== it.key); return prev; }); }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input type="checkbox" tabIndex={-1} readOnly checked={on} style={{ width: 15, height: 15, pointerEvents: "none" }} />
                {it.label2 && it.label2 !== it.key ? it.label2 + " · " + it.key : it.key}
              </span>
              {it.plain || it.asSource ? null : <span className="ae-type">{it.type === "text" ? "문자" : it.type === "money" ? "숫자" : it.type === "date" ? "일자" : "그룹"}</span>}
            </button>
          );
        })}
      </React.Fragment>
    );
  });
  return (
    <div className="modal-root" style={{ zIndex: 95 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" style={{ width: 520, maxWidth: "94vw" }}>
        <header className="modal-head">
          <div><h2 className="modal-title">항목 검색</h2></div>
          <button type="button" className="modal-close" onClick={onClose}>{CC_I.close}</button>
        </header>
        <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input className="fld-input" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="검색" />
          <div style={{ maxHeight: 320, overflowY: "auto", border: "1px solid var(--line-soft)", borderRadius: 10 }} onMouseDown={(e) => e.preventDefault()}>
            {body}{!any ? <div className="fld-hint" style={{ padding: 14 }}>검색 결과가 없습니다</div> : null}
          </div>
        </div>
        <footer className="modal-foot">
          <div className="ff-left"><span className="fld-hint">{sel.length}개 선택</span></div>
          <div className="ff-right">
            <button type="button" className="btn-ghost" onClick={onClose}>취소</button>
            <button type="button" className="btn-primary" disabled={!sel.length} onClick={() => { onApply(sel.map(it => (it.plain || it.asSource) ? { label: it.key, type: "source", source: it.key } : { label: it.key, type: it.type, slot: it.key })); onClose(); }}>적용</button>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* 전표 필수값 누락 — 수집된(카톡·문자·사진) 전표 확인용: 거래처 코드 · 품목 코드 · 수량 · 단가 · 필수로 정한 상단 항목 */
function nmVoucherMissing(v, hdrFields) {
  const out = []; if (!v) return out;
  if (!String(v.partnerCode || "").trim()) out.push({ k: "partner", label: "거래처 코드" });
  (hdrFields || []).forEach(f => { if (f && f.required && !String((v.hdr || {})[f.key] || "").trim()) out.push({ k: "hdr", key: f.key, label: f.label }); });
  (v.lines || []).forEach((l, r) => {
    if (!String(l.name || "").trim() && !l.code) return;
    if (!String(l.code || "").trim()) out.push({ k: "line", r, c: "name", label: (r + 1) + "번 줄 품목 코드" });
    if (String(l.qty == null ? "" : l.qty).trim() === "" || Number(l.qty) === 0) out.push({ k: "line", r, c: "qty", label: (r + 1) + "번 줄 수량" });
    if (l.price === "" || l.price == null) out.push({ k: "line", r, c: "price", label: (r + 1) + "번 줄 단가" });
  });
  return out;
}
/* 매출·매입 입력화면 항목 추가 규칙 (입력항목 기준표): 상단 = 문자형·숫자형·일자형·그룹형 각 10개, 품목 줄 열 = 문자형·숫자형 */
const NM_ENTRY_SLOTS = { text: "문자형", money: "숫자형", date: "일자형", lookup: "그룹형" };
function nmEntrySlotNext(existing, type) {
  const base = NM_ENTRY_SLOTS[type]; if (!base) return "";
  const used = new Set((existing || []).map(c => c && (c.slot || c.label)));
  for (let n = 1; n <= 10; n++) if (!used.has(base + n)) return base + n;
  return "";
}
function nmEntryTypes(kinds, initial) {
  const t = kinds.slice(); if (initial && initial.type && !t.includes(initial.type)) t.push(initial.type); return t;
}
function AddColModal({ nextCode, initial, existing = [], used, types, noFmt, srcGroups, scope, baseKeys, activeSlots, entryMode, onManageList, onPickValue, onAdd, onClose }) {
  const [label, setLabel] = useState(initial ? (initial.label || "") : "");
  const [type, setType] = useState(initial ? (initial.type || (types && types[0]) || "source") : ((types && types[0]) || "source"));
  const [formula, setFormula] = useState(initial ? (initial.formula || "") : "");
  const [source, setSource] = useState(initial ? (initial.source || "품목코드") : "품목코드");
  const [dflt, setDflt] = useState(initial ? (initial.dflt || "") : "");
  const [required, setRequired] = useState(initial ? !!initial.required : false);
  useEffect(() => {
    return undefined;
  }, []);
  const submit = (e) => {
    e.preventDefault();
    if (!label.trim()) return;
    const pick = slot || label.trim();
    const listMode = !!srcGroups;
    const eff = listMode ? (formula.trim() ? "formula" : (type === "source" ? "source" : "dflt")) : type;
    if (entryMode && type === "lookup" && !srcCat) { openCat(); return; }
    if (entryMode) { onAdd({ label: label.trim(), type, srcCat: type === "lookup" ? srcCat : undefined, dflt: dflt.trim(), slot: initial ? (initial.slot || null) : (nmEntrySlotNext(existing, type) || null), required, formula: type === "formula" ? formula.trim() : undefined, source: type === "source" ? source : undefined }); return; }
    onAdd({ label: label.trim(), type: eff, formula: formula.trim(), source: listMode ? pick : source, srcCat, dflt: dflt.trim(), fmt, maxLen: maxLen ? Number(maxLen) : null, autoPat: autoPat.trim(), slot: slot || null, required });
  };
  const [fmt, setFmt] = useState(initial && initial.fmt ? initial.fmt : "free");
  const [maxLen, setMaxLen] = useState(initial && initial.maxLen ? String(initial.maxLen) : "");
  const [autoPat, setAutoPat] = useState(initial && initial.autoPat ? initial.autoPat : "00001");
  const FMTS = [["free", "자유"], ["auto", "자동부여"]];
  const TYPES = entryMode
    ? [["code","코드"],["text","문자"],["money","숫자"],["date","일자"],["lookup","그룹"],["source","정보불러오기"],["formula","계산식"]].filter(t => !types || types.includes(t[0]))
    : [["source","정보불러오기"],["formula","계산식"],["date","일자"],["text","문자"],["money","금액"],["lookup","검색형"],["dflt","고정값"]].filter(t => !types || types.includes(t[0]));
  /* 입력화면: 유형을 고르면 이름이 비었거나 자동 이름일 때 다음 칸 이름(문자형1·숫자형1…)을 넣음 */
  const autoLbl = React.useRef("");
  React.useEffect(() => {
    if (!entryMode || initial) return;
    const nm = nmEntrySlotNext(existing, type);
    if (!label.trim() || label === autoLbl.current) { setLabel(nm); autoLbl.current = nm; }
  }, [type]);
  const onlyDflt = !!(types && types.length === 1 && types[0] === "dflt");
  // 기존 테이블 값에서 끌어올 수 있는 소스 — 품목 / 거래처
  const SOURCE_FIELDS = srcGroups || {
    "품목": ["품목코드", "품목명", "규격", "단위", "매입가", "판매가", "재고"],
    "거래처": ["거래처명", "대표자", "사업자번호", "전화번호", "주소"],
    "재고": ["현재고", "안전재고", "입고예정", "창고위치", "최근입고일"],
  };
  const FIELDS = Object.keys(SOURCE_FIELDS);
  const LK_DEFAULTS = { "거래처": [], "품목": [], "재고": ["창고A", "창고B", "냉장1", "냉동1"] };
  const [srcCat, setSrcCat] = useState(initial && initial.srcCat ? initial.srcCat : (srcGroups ? Object.keys(srcGroups)[0] : entryMode ? (() => { try { return Object.keys(JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}"))[0] || ""; } catch (e) { return ""; } })() : "품목"));
  const [customLists, setCustomLists] = useState(() => { try { return JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}"); } catch { return {}; } });
  const [newListOpen, setNewListOpen] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [newListVals, setNewListVals] = useState("");
  const [rowsOpen, setRowsOpen] = useState(false);
  const [rowsDraft, setRowsDraft] = useState([]);
  const saveCustomList = () => {
    const nm = newListName.trim(); const vals = newListVals.split(/[\n,\/]/).map(v => v.trim()).filter(Boolean);
    if (!nm || !vals.length) return;
    const next = { ...customLists, [nm]: vals };
    setCustomLists(next);
    try { localStorage.setItem("cc.customLists.v1", JSON.stringify(next)); } catch {}
    setSrcCat(nm); setType("lookup");
    if (!label.trim() || EXTRA_SLOTS.some(x => x.key === label.trim()) || label.trim() === srcCat) setLabel(nm);
    setNewListOpen(false);
  };
  const [slot, setSlot] = useState(initial && initial.slot ? initial.slot : "");
  const [slotQ, setSlotQ] = useState("");
  const [slotPick, setSlotPick] = useState(false);
  const [pickQ, setPickQ] = useState("");
  const [catPick, setCatPick] = useState(false);
  const [catQ, setCatQ] = useState("");
  const [catSel, setCatSel] = useState("");
  const [editListName, setEditListName] = useState("");
  const [editRows, setEditRows] = useState([]);
  const [editChk, setEditChk] = useState([]);
  const openCat = () => { setCatQ(""); setCatSel(srcCat); setCatPick(true); };
  const [npOpen, setNpOpen] = useState(false);
  const [npName, setNpName] = useState("");
  const [npRows, setNpRows] = useState([""]);
  const [npChk, setNpChk] = useState([]);
  const [npCode, setNpCode] = useState("");
  const [itemQ, setItemQ] = useState("");
  const nextListCode = () => String(Object.keys(customLists).length + 1).padStart(5, "0");
  const [raOpen, setRaOpen] = useState(false);
  const [raCode, setRaCode] = useState("");
  const [raName, setRaName] = useState("");
  const [raIdx, setRaIdx] = useState(-1);
  const nextItemCode = () => {
    const used = npRows.map(v => parseInt(String(v).trim().split(/\s+/)[0], 10)).filter(n => !isNaN(n));
    const n = used.length ? Math.max(...used) + 1 : 1;
    return String(n).padStart(5, "0");
  };
  const [forceOpen, setForceOpen] = useState(false);
  const BASE_KEYS = baseKeys || ["거래처코드","거래처명","휴대전화","전화","팩스","이메일","대표","사업자","주소","업태","종목","메모","그룹1","그룹2"];
  const slideOpen = true;
  const acEsc = () => { if (raOpen) { setRaOpen(false); return; } if (npOpen) { setNpOpen(false); return; } if (editListName) { setEditListName(""); return; } if (catPick) { setCatPick(false); return; } if (slotPick) { setSlotPick(false); return; } if (rowsOpen) { setRowsOpen(false); return; } onClose(); };
  const acEscRef = React.useRef(acEsc); acEscRef.current = acEsc;
  useEffect(() => {
    const fn = (e) => { if (e.key === "F2") { if (raOpen) return; e.stopImmediatePropagation(); e.preventDefault();         if (npOpen) { setRaIdx(-1); setRaCode(nextItemCode()); setRaName(""); setRaOpen(true); return; } if (catPick) { if (editListName) { const used = editRows.map(v => parseInt(String(v).trim().split(/\s+/)[0], 10)).filter(n => !isNaN(n)); setRaIdx(-1); setRaCode(String((used.length ? Math.max(...used) : 0) + 1).padStart(5, "0")); setRaName(""); setRaOpen(true); return; } setNpName(""); setNpCode(nextListCode()); setNpRows([""]); setNpOpen(true); return; } return; } if (e.key === "Escape") { if (window.__ccExtLookup) return; e.stopImmediatePropagation(); e.preventDefault(); acEsc(); } };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  }, [onClose, slotPick, rowsOpen, catPick, editListName, npOpen, raOpen, editRows]);
  const EXTRA_SLOTS = React.useMemo(() => {
    const mk = (pre, n, ty) => Array.from({ length: n }, (_, i) => ({ key: `${pre}${i + 1}`, type: ty }));
    return [...mk("문자형", 10, "text"), ...mk("숫자형", 5, "money"), ...mk("검색형", 5, "lookup")];
  }, []);
  const usedSlots = React.useMemo(() => new Set([...(used || []), ...(existing || []).map(c => (c && (c.slot || c.label)) || null)].filter(Boolean)), [used, existing]);
  const pickSlot = (s) => {
    if (usedSlots.has(s.key) && (!initial || initial.slot !== s.key)) return;
    if (slot === s.key) { setSlot(""); return; }
    setSlot(s.key);
    if (onlyDflt || !TYPES.some(t => t[0] === type)) setType(s.type);
    if (!label.trim() || EXTRA_SLOTS.some(x => x.key === label.trim())) setLabel(s.key);
  };
  const pickField = (f) => {
    setType("source");
    setSrcCat(f);
    const first = SOURCE_FIELDS[f][0];
    setSource(first);
    if (!label.trim()) setLabel(first);
  };
  return (
    <div className="modal-root" role="dialog" aria-modal="true" style={{ zIndex: 80 }} ref={(el) => { if (el) el.__nmEsc = () => acEscRef.current(); }}>
      <div className="modal-scrim" onClick={onClose} />
      <form className="modal modal-newitem modal-addcol" onSubmit={submit}>
        <header className="modal-head">
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="addcol-code-badge">{initial ? (initial.code || "열 설정") : (nextCode || "열 추가")}{(slot || (initial && initial.slot)) ? <span className="addcol-slot-tag">{slot || initial.slot}</span> : null}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <input className="modal-title-input" style={{ flex: "1 1 200px", minWidth: 160 }} value={label} onChange={(e) => setLabel(e.target.value)} placeholder="열 이름" />
              <div className="fld" style={{ flex: "0 0 220px", display: (entryMode || (initial && !initial.slot)) ? "none" : undefined }}>
                <div className="cc-lookup">
                  <input className="fld-input" readOnly disabled={!!initial} value={slot || (initial && initial.slot) || ""} placeholder="추가키 슬롯 선택" onClick={() => { if (initial) return; setPickQ(""); setSlotPick(true); }} style={{ cursor: initial ? "not-allowed" : "pointer", opacity: initial ? .55 : 1 }} />
                  {initial ? null : <button type="button" className="cc-lookup-btn" tabIndex={-1} onClick={() => { setPickQ(""); setSlotPick(true); }}>{CC_I.search}</button>}
                </div>
              </div>
            </div>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>{CC_I.close}</button>
        </header>
        <div className="addcol-cols">
        <div className="ni-body">
          <label className="fld fld-row" style={{ display: srcGroups ? "none" : "flex", flexDirection: "row", alignItems: "center", gap: 8, opacity: initial && (initial.key === "code" || initial.key === "name") ? .55 : 1 }}>
            <input type="checkbox" checked={initial && (initial.key === "code" || initial.key === "name") ? true : required} disabled={initial && (initial.key === "code" || initial.key === "name")} onChange={(e) => setRequired(e.target.checked)} style={{ width: 16, height: 16 }} />
            <span className="fld-label">필수입력</span>
          </label>

          <div className="fld" style={{ display: "none" }}>
          </div>

          {srcGroups && (slot || label) ? (() => {
            const isNum = /^숫자형/.test(slot || label || "");
            const isLk = /^검색형/.test(slot || label || "");
            const kind = isNum ? "숫자" : isLk ? "검색" : "문자";
            return (
              <React.Fragment>
                <div className="addcol-divider"><span>{(slot || label)} 설정</span></div>
                <label className="fld" style={{ marginTop: 12, display: type === "source" ? "none" : undefined }}><span className="fld-label">기본값</span>
                  <input className={`fld-input ${isNum ? "is-mono" : ""}`} value={dflt} inputMode={isNum ? "numeric" : undefined}
                    onChange={(e) => setDflt(isNum ? e.target.value.replace(/[^\d.]/g, "") : e.target.value)} placeholder={isNum ? "0" : ""} />
                </label>
                {type === "source" ? <span className="fld-hint" style={{ marginTop: 8 }}>{(slot || label)} 값을 그대로 불러옵니다.</span> : null}
                {isNum ? (
                  <label className="fld" style={{ marginTop: 12 }}><span className="fld-label">계산식</span>
                    <input className="fld-input is-mono" value={formula} onChange={(e) => setFormula(e.target.value)} />
                  </label>
                ) : null}
              </React.Fragment>
            );
          })() : null}

          <div className="addcol-divider" style={{ display: (onlyDflt || srcGroups) ? "none" : undefined }}><span>유형 선택</span></div>

          <div className="addcol-slide" style={{ display: srcGroups ? "none" : undefined, maxHeight: slideOpen ? 1600 : 0, opacity: slideOpen ? 1 : 0, overflow: "hidden", transition: "max-height .3s ease, opacity .22s ease" }}>

          <div className="fld" style={{ marginTop: 4, display: onlyDflt ? "none" : undefined }}>
            <span className="fld-label">유형</span>
            <div className="seg seg-sm" style={{ alignSelf: "flex-start", flexWrap: "wrap" }}>
              {TYPES.map(([v, ko]) => (
                <button key={v} type="button" disabled={!!(entryMode && !initial && NM_ENTRY_SLOTS[v] && !nmEntrySlotNext(existing, v))} title={entryMode && !initial && NM_ENTRY_SLOTS[v] && !nmEntrySlotNext(existing, v) ? NM_ENTRY_SLOTS[v] + " 10개를 모두 사용했습니다" : undefined} className={`seg-item ${type === v ? "is-on" : ""}`} onClick={() => setType(v)}>{ko}</button>
              ))}
            </div>
          </div>

          <div className="addcol-divider" style={{ display: (onlyDflt || type !== "source") ? "none" : undefined }}><span>또는 기존 정보에서 가져오기</span></div>

          <div className="fld" style={{ marginTop: 4, display: (onlyDflt || type !== "source") ? "none" : undefined }}>
            <div className="field-chips">
              {FIELDS.map(f => (
                <button
                  key={f}
                  type="button"
                  className={`field-chip ${type === "source" && srcCat === f ? "is-on" : ""}`}
                  onClick={() => pickField(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          {type === "formula" ? (
            <label className="fld" style={{ marginTop: 12 }}><span className="fld-label">계산식</span>
              <input className="fld-input is-mono" value={formula} onChange={(e) => setFormula(e.target.value)} />
            </label>
          ) : type === "source" ? (
            <label className="fld" style={{ marginTop: 12 }}><span className="fld-label">{srcCat} 항목 선택</span>
              <div className="fld-wrap fld-select">
                <select className="fld-input" value={source} onChange={(e) => { setSource(e.target.value); if (!label.trim()) setLabel(e.target.value); }}>
                  {(SOURCE_FIELDS[srcCat] || []).map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <span className="fld-hint" style={{ marginTop: 4 }}>{srcCat} 테이블의 값을 자동으로 불러옵니다.</span>
            </label>
          ) : type === "lookup" ? (
            <div className="fld" style={{ marginTop: 12 }}><span className="fld-label">{entryMode ? "그룹 목록" : "검색 대상"}</span>
              <div className="cc-lookup">
                <input className="fld-input" readOnly value={newListOpen ? "새 항목리스트" : srcCat} onClick={openCat} style={{ cursor: "pointer" }} />
                <button type="button" className="cc-lookup-btn" tabIndex={-1} onClick={openCat}>{CC_I.search}</button>
              </div>
              {newListOpen ? (
                <div className="cc-newlist">
                  <label className="fld" style={{ marginTop: 10 }}><span className="fld-label">항목명</span>
                    <input className="fld-input" value={newListName} onChange={(e) => setNewListName(e.target.value)} />
                  </label>
                  <div className="fld" style={{ marginTop: 10 }}><span className="fld-label">항목 리스트</span>
                    <button type="button" className="fld-input cc-listbtn" onClick={() => { setRowsDraft(newListVals.split(/[\n,\/]/).map(v => v.trim()).filter(Boolean)); setRowsOpen(true); }} style={{ textAlign: "left", cursor: "pointer" }}>
                      {newListVals.split(/[\n,\/]/).map(v => v.trim()).filter(Boolean).join(" · ") || "리스트 항목 등록…"}
                    </button>
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <button type="button" className="btn-ghost" onClick={() => setNewListOpen(false)}>취소</button>
                    <button type="button" className="btn-primary" onClick={saveCustomList}>리스트 저장</button>
                  </div>
                </div>
              ) : (
                <span className="fld-hint" style={{ marginTop: 4 }}>{customLists[srcCat] ? customLists[srcCat].join(" · ") : null}</span>
              )}
            </div>
          ) : null}
          {type !== "formula" && !noFmt && !entryMode ? (
            <div className="fld" style={{ marginTop: 12 }}><span className="fld-label">입력 규칙</span>
              <div className="seg seg-sm" style={{ alignSelf: "flex-start", flexWrap: "wrap" }}>
                {FMTS.map(([v, ko]) => (
                  <button key={v} type="button" className={`seg-item ${fmt === v ? "is-on" : ""}`} onClick={() => setFmt(v)}>{ko}</button>
                ))}
              </div>
              {fmt === "auto" ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                  <input className="fld-input is-mono" style={{ width: 160 }} value={autoPat} onChange={(e) => setAutoPat(e.target.value.toUpperCase())} />
                </div>
              ) : null}
              <div style={{ alignItems: "center", gap: 8, marginTop: 8, display: fmt === "auto" && autoPat ? "none" : "flex" }}>
                <input className="fld-input is-mono" style={{ width: 90 }} inputMode="numeric" value={maxLen} onChange={(e) => setMaxLen(e.target.value.replace(/[^\d]/g, "").slice(0, 3))} placeholder="자릿수" />
              </div>
              <span className="fld-hint" style={{ marginTop: 6 }}>{fmt === "auto" && autoPat ? `${autoPat} → ${nextAutoCode(autoPat, [autoPat])} → ${nextAutoCode(autoPat, [nextAutoCode(autoPat, [autoPat])])}` : fmt === "auto" ? `${"0".repeat(Number(maxLen) || 5)} → ${"0".repeat((Number(maxLen) || 5) - 1)}1` : null}</span>
            </div>
          ) : null}
          {type === "lookup" ? null : type !== "formula" ? (
            <label className="fld" style={{ marginTop: 12 }}><span className="fld-label">유형 / 기본값</span>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span className="ae-type" style={{ minWidth: 54 }}>{type === "money" ? "숫자" : type === "date" ? "일자" : type === "lookup" ? "검색" : "문자"}</span>
                <input className={`fld-input ${type === "money" ? "is-mono" : ""}`} type={type === "date" ? "date" : "text"} value={dflt} onChange={(e) => setDflt(type === "money" ? e.target.value.replace(/[^\d]/g, "") : e.target.value)} placeholder={type === "money" ? "0" : type === "date" ? "" : ""} />
              </div>
            </label>
          ) : null}
          </div>
        </div>
        <aside className="addcol-existing" style={{ display: "none" }}>
          <div className="ae-h">추가된 열{existing.length ? " · " + existing.length + "개" : ""}</div>
          {existing.length === 0 ? (
            <div className="ae-empty">아직 추가한 열이 없습니다.</div>
          ) : (
            <div className="ae-list">
              {(() => {
                const grpOf = (x) => {
                  const nm = String((x.slot || x.source || x.label) || "");
                  if (/^(문자형|숫자형|검색형)\d+$/.test(nm)) return "입력 추가키";
                  if (srcGroups && (srcGroups["조회 기술키"] || []).includes(nm)) return "조회 기술키";
                  if (BASE_KEYS.includes(nm)) return "입력 기술키";
                  return "기타";
                };
                const order = ["조회 기술키", "입력 기술키", "입력 추가키", "기타"];
                const buckets = {};
                existing.forEach(x => { const g = grpOf(x); (buckets[g] = buckets[g] || []).push(x); });
                return order.filter(g => buckets[g] && buckets[g].length).map(g => (
                  <React.Fragment key={g}>
                    <div className="slotpick-grp" style={{ marginTop: 4 }}>{g} · {buckets[g].length}</div>
                    {buckets[g].map(c => (
                      <div key={(c.key || c.code) + c.label} className={`ae-item ${initial && c.key === initial.key ? "is-cur" : ""}`}>
                        <span className="ae-code">{c.code || "열"}</span>
                        <span className="ae-name">{c.label}</span>
                        <span className="ae-type">{({ source: "정보", formula: "계산식", date: "일자", text: "문자", money: "금액", 기술: "기술" })[c.type] || c.type}{c.dflt ? " · 기본" : ""}</span>
                      </div>
                    ))}
                  </React.Fragment>
                ));
              })()}
            </div>
          )}
        </aside>
        </div>
        <footer className="modal-foot">
          <div className="ff-left" />
          <div className="ff-right">
            <button type="button" className="btn-ghost" onClick={onClose}>취소</button>
            <button type="submit" className="btn-primary">저장 <kbd className="btn-kbd">F8</kbd></button>
          </div>
        </footer>
      </form>
      {raOpen ? (
        <div className="modal-root" style={{ zIndex: 99 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setRaOpen(false); }}>
          <div className="modal" style={{ width: 380, maxWidth: "92vw" }}>
            <header className="modal-head">
              <div><h2 className="modal-title">{raIdx >= 0 ? "항목 수정" : "항목 추가"}</h2></div>
              <button type="button" className="modal-close" onClick={() => setRaOpen(false)}>{CC_I.close}</button>
            </header>
            <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <label className="fld"><span className="fld-label">항목코드</span>
                <input className="fld-input is-mono" autoFocus value={raCode} onChange={(e) => setRaCode(e.target.value)} />
              </label>
              <label className="fld"><span className="fld-label">명칭</span>
                <input className="fld-input" value={raName} onChange={(e) => setRaName(e.target.value)} />
              </label>
            </div>
            <footer className="modal-foot">
              <div className="ff-left" />
              <div className="ff-right">
                <button type="button" className="btn-ghost" onClick={() => setRaOpen(false)}>취소</button>
                <button type="button" className="btn-primary" disabled={!raName.trim() && !raCode.trim()} onClick={() => {
                  const v = [raCode.trim(), raName.trim()].filter(Boolean).join(" ");
                  if (editListName) {
                    if (raIdx >= 0) { setEditRows(p => p.map((x, i) => i === raIdx ? v : x)); setEditChk([]); }
                    else setEditRows(p => [...p.filter(x => String(x).trim()), v]);
                  } else if (raIdx >= 0) { setNpRows(p => p.map((x, i) => i === raIdx ? v : x)); setNpChk([]); }
                  else setNpRows(p => { const base = p.filter(x => x.trim()); return [...base, v]; });
                  setRaOpen(false);
                }}>{raIdx >= 0 ? "수정" : "추가"}</button>
              </div>
            </footer>
          </div>
        </div>
      ) : null}
      {npOpen ? (
        <div className="modal-root" style={{ zIndex: 98 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setNpOpen(false); }}>
          <div className="modal" style={{ width: 440, maxWidth: "94vw" }}>
            <header className="modal-head">
              <div><h2 className="modal-title">검색 대상 신규</h2></div>
              <button type="button" className="modal-close" onClick={() => setNpOpen(false)}>{CC_I.close}</button>
            </header>
            <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <label className="fld"><span className="fld-label">검색대상코드</span>
                <input className="fld-input is-mono" autoFocus value={npCode} onChange={(e) => setNpCode(e.target.value)} />
              </label>
              <label className="fld"><span className="fld-label">검색대상명</span>
                <input className="fld-input" value={npName} onChange={(e) => setNpName(e.target.value)} />
              </label>
            </div>
            <footer className="modal-foot">
              <div className="ff-left" />
              <div className="ff-right">
                <button type="button" className="btn-ghost" onClick={() => setNpOpen(false)}>취소</button>
                <button type="button" className="btn-primary" disabled={!npName.trim()} onClick={() => {
                  const nm = npName.trim();
                  const next = { ...customLists, [nm]: [] };
                  setCustomLists(next);
                  try { localStorage.setItem("cc.customLists.v1", JSON.stringify(next)); } catch {}
                  setSrcCat(nm); setCatSel(nm); setType("lookup"); setNpOpen(false);
                }}>저장 <kbd className="btn-kbd">F8</kbd></button>
              </div>
            </footer>
          </div>
        </div>
      ) : null}
      {catPick ? (
        <div className="modal-root" style={{ zIndex: 96 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setCatPick(false); }}>
          <div className="modal" style={{ width: 460, maxWidth: "94vw" }}>
            <header className="modal-head">
              <div><h2 className="modal-title">{editListName ? editListName + " 검색" : "검색 대상 리스트"}</h2><div className="modal-sub">{editListName ? "항목을 선택하거나 신규 등록하세요." : "입력 시 띄울 코드도움 대상입니다."}</div></div>
              <button type="button" className="modal-close" onClick={() => setCatPick(false)}>{CC_I.close}</button>
            </header>
            <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {editListName ? (
                <React.Fragment>
                  <div className="cc-lookup">
                    <input className="fld-input" autoFocus value={itemQ} onChange={(e) => setItemQ(e.target.value)} placeholder="검색" />
                    <button type="button" className="cc-lookup-btn" tabIndex={-1}>{CC_I.search}</button>
                  </div>
                  <div style={{ maxHeight: 300, overflowY: "auto", border: "1px solid var(--line-soft)", borderRadius: 10 }}>
                    <div className="slotpick-grp" style={{ padding: "8px 12px" }}>{editListName}</div>
                    {editRows.filter(v => !itemQ.trim() || String(v).includes(itemQ.trim())).length === 0 ? <div className="fld-hint" style={{ padding: 14 }}>항목이 없습니다</div> : null}
                    {editRows.map((v, i) => ({ v, i })).filter(({ v }) => !itemQ.trim() || String(v).includes(itemQ.trim())).map(({ v, i }) => (
                      <button key={i} type="button" className={`pickrow ${editChk[0] === i ? "is-on" : ""}`} onClick={() => setEditChk([i])}>
                        <span>{String(v).trim().split(/\s+/).length > 1 ? String(v).trim().replace(/\s+/, " · ") : v}</span>
                      </button>
                    ))}
                  </div>
                </React.Fragment>
              ) : (
                <React.Fragment>
                  <div className="cc-lookup">
                    <input className="fld-input" autoFocus value={catQ} onChange={(e) => setCatQ(e.target.value)} placeholder="검색"
                      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const rows = [...FIELDS, ...Object.keys(customLists)].filter(f => !catQ.trim() || f.includes(catQ.trim())); const pickd = rows.includes(catSel) ? catSel : rows[0]; if (pickd) { setNewListOpen(false); setSrcCat(pickd); setCatPick(false); } } }} />
                    <button type="button" className="cc-lookup-btn" tabIndex={-1}>{CC_I.search}</button>
                  </div>
                  <div style={{ maxHeight: 300, overflowY: "auto", border: "1px solid var(--line-soft)", borderRadius: 10 }}>
                    {[...FIELDS, ...Object.keys(customLists)].filter(f => !catQ.trim() || f.includes(catQ.trim())).map(f => (
                      <button key={f} type="button" className={`pickrow ${(catSel || srcCat) === f ? "is-on" : ""}`} onClick={() => setCatSel(f)} onDoubleClick={() => { setNewListOpen(false); setSrcCat(f); setCatPick(false); }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <input type="checkbox" tabIndex={-1} readOnly checked={(catSel || srcCat) === f} style={{ width: 15, height: 15, pointerEvents: "none" }} />
                          {f}
                        </span>
                        {customLists[f] ? <span className="ae-type">{customLists[f].length}개</span> : <span className="ae-type">기술key</span>}
                      </button>
                    ))}
                  </div>
                </React.Fragment>
              )}
            </div>
            <footer className="modal-foot">
              <div className="ff-left">{editListName ? `${editRows.length}건 · F2 신규` : `${[...FIELDS, ...Object.keys(customLists)].filter(f => !catQ.trim() || f.includes(catQ.trim())).length}건 · Enter 선택 · F2 신규`}</div>
              <div className="ff-right">
                {editListName ? (
                  <React.Fragment>
                    {editChk.length ? <button type="button" className="btn-ghost" onClick={() => { setEditRows(p => p.filter((_, i) => !editChk.includes(i))); setEditChk([]); }}>삭제</button> : null}
                    <button type="button" className="btn-ghost" disabled={editChk.length !== 1} onClick={() => { const i = editChk[0]; const parts = String(editRows[i] || "").trim().split(/\s+/); setRaIdx(i); setRaCode(parts.length > 1 ? parts[0] : ""); setRaName(parts.length > 1 ? parts.slice(1).join(" ") : (parts[0] || "")); setRaOpen(true); }}>수정</button>
                    <button type="button" className="btn-primary" onClick={() => { const used = editRows.map(v => parseInt(String(v).trim().split(/\s+/)[0], 10)).filter(n => !isNaN(n)); setRaIdx(-1); setRaCode(String((used.length ? Math.max(...used) : 0) + 1).padStart(5, "0")); setRaName(""); setRaOpen(true); }}>+ 신규 등록 <kbd className="btn-kbd">F2</kbd></button>
                    <button type="button" className="btn-ghost" onClick={() => {
                      const vals = editRows.map(v => v.trim()).filter(Boolean);
                      const next = { ...customLists, [editListName]: vals };
                      setCustomLists(next);
                      try { localStorage.setItem("cc.customLists.v1", JSON.stringify(next)); } catch {}
                      setEditListName("");
                    }}>저장 <kbd className="btn-kbd">F8</kbd></button>
                  </React.Fragment>
                ) : (
                  <React.Fragment>
                    <button type="button" className="btn-ghost" disabled={!customLists[catSel || srcCat]} onClick={() => { const nm = catSel || srcCat; if (onManageList) { onManageList(nm); return; } setEditListName(nm); setEditRows([...(customLists[nm] || [])]); setEditChk([]); setItemQ(""); }}>수정</button>
                    <button type="button" className="btn-ghost" onClick={() => { setNewListOpen(false); setSrcCat(catSel || srcCat); setCatPick(false); }}>적용</button>
                    <button type="button" className="btn-primary" onClick={() => { setNpName(""); setNpCode(nextListCode()); setNpRows([""]); setNpOpen(true); }}>+ 신규 <kbd className="btn-kbd">F2</kbd></button>
                  </React.Fragment>
                )}
              </div>
            </footer>
          </div>
        </div>
      ) : null}
      {slotPick ? (
        <div className="modal-root" style={{ zIndex: 95 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setSlotPick(false); }}>
          <div className="modal" style={{ width: 520, maxWidth: "94vw" }}>
            <header className="modal-head">
              <div><h2 className="modal-title">항목 검색</h2></div>
              <button type="button" className="modal-close" onClick={() => setSlotPick(false)}>{CC_I.close}</button>
            </header>
            <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input className="fld-input" autoFocus value={pickQ} onChange={(e) => setPickQ(e.target.value)} placeholder="검색" />
              <div style={{ maxHeight: 320, overflowY: "auto", border: "1px solid var(--line-soft)", borderRadius: 10 }}>
                {(() => {
                  const q = pickQ.trim();
                  const SLOT_ROWS = [
                    Array.from({ length: 10 }, (_, i) => ({ key: "문자형" + (i + 1), type: "text" })),
                    Array.from({ length: 5 }, (_, i) => ({ key: "숫자형" + (i + 1), type: "money" })),
                    Array.from({ length: 5 }, (_, i) => ({ key: "검색형" + (i + 1), type: "lookup" })),
                  ];
                  const groups = [
                    ...(srcGroups ? [{ name: "조회 기술키", items: ccExpandLookup((srcGroups["조회 기술키"] || []).map(n => ({ key: n, plain: true }))) }] : []),
                    { name: "입력 기술키" + (scope ? "(" + scope + ")" : ""), items: ccExpandLookup(BASE_KEYS.map(n => ({ key: n, plain: true }))) },
                    { name: "입력 추가키" + (scope ? "(" + scope + ")" : ""), items: ccExpandLookup(activeSlots ? activeSlots.map(s => ({ key: s.key, type: s.type, label2: s.label })) : SLOT_ROWS.flat()) },

                  ];
                  let any = false;
                  const out = groups.map((g, gi) => {
                    const applied = new Set((existing || []).map(x => x && x.label).filter(Boolean));
                    const items = g.items.filter(it => (!q || it.key.includes(q)) && !(it.plain && applied.has(it.key)));
                    if (!items.length) return null;
                    any = true;
                    return (
                      <React.Fragment key={g.name + gi}>
                        <div className="slotpick-grp" style={{ padding: "8px 12px" }}>{g.name}</div>
                        {items.map(it => {
                          if (it.plain) return <button key={g.name + it.key} type="button" className="pickrow" onClick={() => { setLabel(it.key); setSlotPick(false); setForceOpen(true); }}>{it.key}</button>;
                          const taken = !it.view && usedSlots.has(it.key) && (!initial || initial.slot !== it.key);
                          return (
                            <button key={g.name + it.key} type="button" className="pickrow" disabled={taken} style={taken ? { opacity: .4, cursor: "not-allowed" } : undefined}
                              onClick={() => { if (it.view) { setLabel(it.key); setSlotPick(false); setForceOpen(true); return; } pickSlot(it); setSlotPick(false); }}>
                              <span>{it.label2 && it.label2 !== it.key ? it.label2 + " · " + it.key : it.key}</span>
                              <span className="ae-type">{it.type === "text" ? "문자" : it.type === "money" ? "숫자" : "검색"}{taken ? " · 사용중" : ""}</span>
                            </button>
                          );
                        })}
                      </React.Fragment>
                    );
                  });
                  return <React.Fragment>{out}{!any ? <div className="fld-hint" style={{ padding: 14 }}>검색 결과가 없습니다</div> : null}</React.Fragment>;
                })()}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {rowsOpen ? (
        <div className="modal-root" style={{ zIndex: 90 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setRowsOpen(false); }}>
          <div className="modal" style={{ width: 420, maxWidth: "92vw" }}>
            <header className="modal-head"><div><h2 className="modal-title">항목 리스트 등록</h2><div className="modal-sub">{newListName.trim() || "새 리스트"}에 들어갈 값을 추가하세요.</div></div></header>
            <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 360, overflowY: "auto" }}>
              {rowsDraft.length === 0 ? <div className="fld-hint">등록된 항목이 없습니다</div> : null}
              {rowsDraft.map((v, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span className="fld-hint is-mono" style={{ width: 22, textAlign: "right" }}>{i + 1}</span>
                  <input className="fld-input" value={v} autoFocus={i === rowsDraft.length - 1}
                    onChange={(e) => setRowsDraft(p => p.map((x, j) => j === i ? e.target.value : x))}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); setRowsDraft(p => [...p, ""]); } }} />
                  <button type="button" className="btn-ghost" onClick={() => setRowsDraft(p => p.filter((_, j) => j !== i))}>삭제</button>
                </div>
              ))}
              <button type="button" className="btn-ghost" style={{ alignSelf: "flex-start", marginTop: 4 }} onClick={() => setRowsDraft(p => [...p, ""])}>+ 신규</button>
            </div>
            <footer className="modal-foot"><div className="ff-left" /><div className="ff-right">
              <button type="button" className="btn-ghost" onClick={() => setRowsOpen(false)}>취소</button>
              <button type="button" className="btn-primary" onClick={() => { setNewListVals(rowsDraft.map(v => v.trim()).filter(Boolean).join("\n")); setRowsOpen(false); }}>확인</button>
            </div></footer>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ─────────────────────────────────────────────
   평면 테이블용 범용 화면설정 시스템
   (품목·거래처·주문 등 전표가 아닌 목록에서 사용)
   ───────────────────────────────────────────── */
// 커스텀 열 값 계산 — formula(수식) / text(고정문구)
/* 소스 문자열 → 값 해생. "·" 로 연결된 코드·값 중 한쪽만 뽑는 "(코드)"/"(값)" 지원 */
function ccResolveSrc(src, row, baseColumns) {
  let s = String(src || "").trim(); let part = null;
  const pm = /^(.*)\((코드|값)\)$/.exec(s);
  if (pm) { s = pm[1].trim(); part = pm[2]; }
  let v;
  const b = (baseColumns || []).find(c => c.label === s);
  if (b) v = row[b.key];
  else {
    const m = /^(문자형|숫자형|검색형)(\d+)$/.exec(s);
    const g = /^그룹(\d+)$/.exec(s);
    if (m) v = row[(m[1] === "문자형" ? "xt" : m[1] === "숫자형" ? "xn" : "xs") + m[2]];
    else if (g && Number(g[1]) >= 3) v = row["xs" + (Number(g[1]) - 2)];
    else v = row[s];
  }
  if (v === undefined || v === null) v = "";
  if (part) {
    const sp = String(v).split(/\s*·\s*/);
    // "코드 · 값" 형태가 아니면(구분자 없음) 전체를 값으로, 코드는 미등록 처리
    if (sp.length < 2) v = part === "값" ? String(v) : "";
    else v = part === "코드" ? (sp[0] || "") : sp.slice(1).join(" · ");
  }
  return v;
}

/* 검색형·그룹 슬롯은 항목 선택 시 (코드)/(값) 로 분리해 골를 수 있다 */
function ccExpandLookup(items) {
  const out = [];
  (items || []).forEach(it => {
    out.push(it);
    const isLk = it.type === "lookup" || /^(그룹\d+|검색형\d+|그룹형\d+)$/.test(String(it.key || ""));
    if (!isLk) return;
    ["코드", "값"].forEach(p => out.push({ ...it, key: it.key + "(" + p + ")", label2: it.label2 ? it.label2 + "(" + p + ")" : undefined, asSource: true }));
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
    let expr = String(col.formula || "");
    (baseColumns || []).forEach(c => {
      const v = Number(row[c.key]);
      const num = isFinite(v) ? v : 0;
      if (c.label) expr = expr.split(c.label).join("(" + num + ")");
    });
    if (!/^[0-9+\-*/().\s]+$/.test(expr) || !expr.trim()) return col.dflt || "";
    try { const out = Function('"use strict";return (' + expr + ')')(); return (typeof out === "number" && isFinite(out)) ? out.toLocaleString("ko-KR") : (col.dflt || ""); }
    catch (e) { return ""; }
  }
  return "";
}

// 범용 화면설정 훅
function useColConfig({ allColumns, defaultVisible, prefix }) {
  const K = prefix + ".colcfg.";
  const ls = (k, d) => { try { const v = JSON.parse(localStorage.getItem(K + k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) {} };

  const [hidden, setHidden] = useState(() => ls("hidden", allColumns.filter(c => !defaultVisible.includes(c.key) && !c.locked).map(c => c.key)));
  const [order, setOrder] = useState(() => ls("order", null));
  const [widths, setWidths] = useState(() => ls("widths", {}));
  const [labels, setLabels] = useState(() => ls("labels", {}));
  const [custom, setCustom] = useState(() => ls("custom", []));
  const [views, setViews] = useState(() => ls("views", []));
  const [dflts, setDflts] = useState(() => ls("dflts", {}));
  const [activeView, setActiveView] = useState(() => ls("activeView", null));
  useEffect(() => { save("activeView", activeView); }, [activeView]);
  const bootedRef = useRef(false);
  useEffect(() => {
    if (bootedRef.current) return;
    if (!views.length) return;
    bootedRef.current = true;
    const code = ls("activeView", null);
    if (code && views.some(v => v.code === code)) applyView(code, true);
  }, [views]);
  const [cfg, setCfg] = useState(false);

  useEffect(() => save("hidden", hidden), [hidden]);
  useEffect(() => save("order", order), [order]);
  useEffect(() => save("widths", widths), [widths]);
  useEffect(() => save("labels", labels), [labels]);
  useEffect(() => save("custom", custom), [custom]);
  useEffect(() => save("views", views), [views]);
  useEffect(() => save("dflts", dflts), [dflts]);

  const baseMap = useMemo(() => new Map(allColumns.map(c => [c.key, c])), [allColumns]);
  const hiddenSet = useMemo(() => new Set(hidden), [hidden]);

  const allCols = useMemo(() => {
    const customMap = new Map(custom.map(c => [c.key, c]));
    let keys = order && order.length ? order.slice() : [...allColumns.map(c => c.key), ...custom.map(c => c.key)];
    // 누락된 키 보정
    [...allColumns.map(c => c.key), ...custom.map(c => c.key)].forEach(k => { if (!keys.includes(k)) keys.push(k); });
    keys = keys.filter(k => baseMap.has(k) || customMap.has(k));
    return keys.map(k => {
      const cust = customMap.get(k);
      if (cust) return { key: k, label: labels[k] || cust.label, width: widths[k] ? widths[k] + "px" : (cust.width || "120px"), kind: cust.kind || "custom", isCustom: true, def: cust, hidden: hiddenSet.has(k) };
      const b = baseMap.get(k);
      return { ...b, label: labels[k] || b.label, width: widths[k] ? widths[k] + "px" : b.width, hidden: hiddenSet.has(k) && !b.locked, isCustom: false, dflt: dflts[k] || "", def: { key: k, label: labels[k] || b.label, dflt: dflts[k] || "", _base: true } };
    });
  }, [order, custom, labels, widths, hiddenSet, allColumns, baseMap, dflts]);

  const visibleCols = useMemo(() => allCols.filter(c => !c.hidden), [allCols]);

  const ensureOrder = () => (order && order.length ? order.slice() : allCols.map(c => c.key));
  const toggleCol = (key) => { const b = baseMap.get(key); if (b && b.locked) return; setHidden(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]); };
  const renameCol = (key, label) => setLabels(prev => ({ ...prev, [key]: label }));
  const setColDefault = (key, v) => setDflts(prev => ({ ...prev, [key]: v || "" }));
  const removeCol = (key) => { setCustom(prev => prev.filter(c => c.key !== key)); setHidden(prev => prev.filter(k => k !== key)); setOrder(prev => prev ? prev.filter(k => k !== key) : prev); };
  const addCustom = (col, afterKey) => {
    const code = "열추가 " + String.fromCharCode(65 + custom.length);
    const key = "cx" + Date.now().toString(36);
    setCustom(prev => [...prev, { ...col, code, key }]);
    const ks = ensureOrder();
    const anchor = afterKey || window.__ccAnchorKey;
    const at = anchor ? ks.indexOf(anchor) : -1;
    if (at >= 0) { ks.splice(at + 1, 0, key); setOrder(ks); }
    window.__ccAnchorKey = null;
  };
  const addCustomMany = (cols, afterKey) => {
    const anchor = afterKey || window.__ccAnchorKey;
    const made = cols.map((c, i) => ({ ...c, code: "열추가 " + String.fromCharCode(65 + custom.length + i), key: "cx" + Date.now().toString(36) + i }));
    setCustom(prev => [...prev, ...made]);
    const ks = ensureOrder();
    const at = anchor ? ks.indexOf(anchor) : -1;
    if (at >= 0) { ks.splice(at + 1, 0, ...made.map(m => m.key)); setOrder(ks); }
    window.__ccAnchorKey = null;
  };
  const updateCustom = (key, patch) => setCustom(prev => prev.map(c => c.key === key ? { ...c, ...patch } : c));
  const setWidth = (key, w) => setWidths(prev => ({ ...prev, [key]: w }));
  const moveCol = (fromK, toK) => { if (fromK === toK) return; const ks = ensureOrder(); const fi = ks.indexOf(fromK), ti = ks.indexOf(toK); if (fi < 0 || ti < 0) return; ks.splice(ti, 0, ks.splice(fi, 1)[0]); setOrder(ks); };
  const resetCols = () => { setHidden(allColumns.filter(c => !defaultVisible.includes(c.key) && !c.locked).map(c => c.key)); setOrder(null); setWidths({}); setLabels({}); setCustom([]); setActiveView(null); };

  // 저장된 화면(뷰)
  const snapshot = () => ({ hidden: [...hidden], order: order ? [...order] : null, widths: { ...widths }, labels: { ...labels }, custom: custom.map(c => ({ ...c })), dflts: { ...dflts } });
  const restore = (s) => { if (!s) return; setHidden(s.hidden || []); setOrder(s.order || null); setWidths(s.widths || {}); setLabels(s.labels || {}); setCustom(s.custom || []); setDflts(s.dflts || {}); };
  const applyView = (code, silent) => { const v = views.find(x => x.code === code); if (!v) return; const c = v.config || {}; setHidden(c.hidden || []); setOrder(c.order || null); setWidths(c.widths || {}); setLabels(c.labels || {}); setCustom(c.custom || []); setDflts(c.dflts || {}); setActiveView(code); if (!silent) showToast(code + ' "' + v.name + '" 화면을 적용했습니다', "info"); };
  const saveView = (name) => { const code = nextViewCode(views); setViews(prev => [...prev, { code, name, config: snapshot() }]); setActiveView(code); showToast(code + ' "' + name + '" 화면을 저장했습니다'); };
  const overwriteView = (code) => { const v = views.find(x => x.code === code); setViews(prev => prev.map(x => x.code === code ? { ...x, config: snapshot() } : x)); setActiveView(code); showToast(code + (v ? ' "' + v.name + '"' : "") + " 화면을 현재 상태로 갱신했습니다"); };
  const renameView = (code, name) => { setViews(prev => prev.map(v => v.code === code ? { ...v, name } : v)); showToast("화면 이름을 변경했습니다", "info"); };
  const deleteView = (code) => { const v = views.find(x => x.code === code); setViews(prev => prev.filter(x => x.code !== code)); setActiveView(a => a === code ? null : a); showToast(code + (v ? ' "' + v.name + '"' : "") + " 화면을 삭제했습니다", "info"); };

  // 설정 진입 시 스냅샷 → 취소 시 진입 전 구성으로 복원 (전 화면 공통)
  const cfgSnap = useRef(null);
  useEffect(() => { if (cfg) cfgSnap.current = snapshot(); }, [cfg]);
  const cancelCfg = () => { if (cfgSnap.current) restore(cfgSnap.current); setCfg(false); };

  return {
    cfg, setCfg, cancelCfg, allCols, visibleCols, custom, views, activeView,
    toggleCol, renameCol, removeCol, addCustom, addCustomMany, updateCustom, setWidth, moveCol, resetCols, setColDefault,
    applyView, saveView, overwriteView, renameView, deleteView, snapshot, restore,
  };
}

// 헤더 셀 팝오버 (평면 테이블용)
function ColCfgPopover({ col, x, y, onAddNew, onRename, onToggle, onRemove, onEdit, onClose }) {
  if (!col) return null;
  return (
    <>
      <div className="colpop-scrim" onClick={onClose} />
      <div className="colpop" style={{ left: x, top: y, transform: "translateX(-50%)" }}>
        <div className="colpop-head"><span className="colpop-sw" />{col.label}</div>
        <button type="button" className="colpop-item" onClick={() => { window.__ccAnchorKey = col.key; onAddNew(); onClose(); }}>새 열 추가</button>
        <button type="button" className="colpop-item" onClick={() => { onEdit(col.isCustom ? col.def : { key: col.key, label: col.label, _base: true }); onClose(); }}>설정</button>
        {!col.locked ? <button type="button" className="colpop-item" onClick={() => { onToggle(col.key); onClose(); }}>{col.hidden ? "표시하기" : "숨기기"}</button> : null}
        {col.isCustom ? <button type="button" className="colpop-item colpop-danger" onClick={() => { onRemove(col.key); onClose(); }}>열 삭제</button> : null}
      </div>
    </>
  );
}

// 커스텀 열 추가/수정 모달 (평면 테이블용 — 수식/고정문구)
function FlatAddColModal({ open, initial, baseColumns = [], srcGroups = [], onAdd, onClose }) {
  const [source, setSource] = useState(initial ? (initial.source || "") : "");
  const [label, setLabel] = useState(initial ? initial.label : "");
  const [type, setType] = useState(initial ? initial.type : "formula");
  const [formula, setFormula] = useState(initial ? (initial.formula || "") : "");
  const [text, setText] = useState(initial ? (initial.text || "") : "");
  const [dflt, setDflt] = useState(initial ? (initial.dflt || "") : "");
  const [dfltOpen, setDfltOpen] = useState(false);
  const [dfltPick, setDfltPick] = useState(false);
  const [dfltQ, setDfltQ] = useState("");
  const CC_ACCOUNTS = [
    { code: "101", name: "현금" }, { code: "103", name: "보통예금" }, { code: "108", name: "외상매출금" },
    { code: "110", name: "받을어음" }, { code: "120", name: "미수금" }, { code: "146", name: "상품" },
    { code: "251", name: "외상매입금" }, { code: "252", name: "지급어음" }, { code: "253", name: "미지급금" },
    { code: "255", name: "부가세예수금" }, { code: "135", name: "부가세대급금" },
    { code: "401", name: "상품매출" }, { code: "451", name: "상품매입" },
    { code: "801", name: "직원급여" }, { code: "831", name: "지급수수료" }, { code: "824", name: "운반보관료" },
    { code: "930", name: "잡이익" }, { code: "980", name: "잡손실" },
  ];
  const inputRef = useRef(null);
  const isDateField = !!(initial && (initial.key === "__date" || initial.key === "date" || initial.kind === "date"));
  const fRef = useRef(null);
  const insertToken = (tok) => {
    const el = fRef.current;
    if (!el) { setFormula(f => f + tok); return; }
    const s = el.selectionStart ?? formula.length, e = el.selectionEnd ?? formula.length;
    const next = formula.slice(0, s) + tok + formula.slice(e);
    setFormula(next);
    setTimeout(() => { el.focus(); const p = s + tok.length; el.setSelectionRange(p, p); }, 0);
  };
  useEffect(() => { if (open) { setLabel(initial ? (initial.label || "") : ""); setType(initial ? (initial.type || "formula") : "formula"); setFormula(initial ? (initial.formula || "") : ""); setText(initial ? (initial.text || "") : ""); setDflt(initial ? (initial.dflt || "") : ""); } }, [open, initial]);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 40); }, [open]);
  useEffect(() => {
    if (!open) return;
    const fn = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); onClose(); } };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  }, [open, onClose]);
  if (!open) return null;
  const submit = (e) => { e.preventDefault(); if (!label.trim()) return; onAdd({ label: label.trim(), type, formula, text, dflt: (dflt || "").trim(), source }); };
  const numCols = baseColumns.filter(c => ["num", "money", "price", "stock"].includes(c.kind));
  return (
    <div className="modal-root" role="dialog" aria-modal="true" style={{ zIndex: 92 }}>
      <div className="modal-scrim" onClick={onClose} />
      <form className="modal modal-newitem" style={{ maxWidth: 480 }} onSubmit={submit}>
        <header className="modal-head">
          <div>
            <div className="addcol-code-badge">{initial ? (initial.code || "열 설정") : "새 열"}</div>
            <input ref={inputRef} className="modal-title-input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="열 이름" />
          </div>
          <button type="button" className="modal-close" onClick={onClose}>{CC_I.close}</button>
        </header>
        <div className="ni-body">
          <div className="fld"><span className="fld-label">열 유형</span>
            <div className="field-chips">
              <button type="button" className={`field-chip ${type === "formula" ? "is-on" : ""}`} onClick={() => setType("formula")}>계산식</button>
              {srcGroups.length ? <button type="button" className={`field-chip ${type === "source" ? "is-on" : ""}`} onClick={() => setType("source")}>항목 불러오기</button> : null}
              <button type="button" className={`field-chip ${type === "text" ? "is-on" : ""}`} onClick={() => setType("text")}>고정 문구</button>
              <button type="button" className={`field-chip ${type === "dflt" ? "is-on" : ""}`} onClick={() => setType("dflt")}>기본값</button>
            </div>
          </div>
          {type === "source" ? (
            <div className="fld"><span className="fld-label">항목 선택</span>
              {srcGroups.map(g => (
                <div key={g.title} style={{ marginTop: 8 }}>
                  <span className="fld-hint" style={{ display: "block", marginBottom: 4 }}>{g.title}</span>
                  <div className="field-chips">
                    {ccExpandLookup(g.items.map(it => (typeof it === "string" ? { key: it } : { key: it.value, label2: it.alias }))).map(it => { const v = it.key; const al = it.label2; return (
                      <button key={v} type="button" className={`field-chip ${source === v ? "is-on" : ""}`} onClick={() => { setSource(v); if (!label.trim()) setLabel(al || v); }}>{v}{al && al !== v ? <span className="addcol-slot-tag">{al}</span> : null}</button>
                    ); })}
                  </div>
                </div>
              ))}
            </div>
          ) : type === "formula" ? (
            <label className="fld"><span className="fld-label">계산식</span>
              <input ref={fRef} className="fld-input is-mono" value={formula} onChange={(e) => setFormula(e.target.value)} />
              <div className="fx-tool">
                <div className="fx-row">
                  {numCols.map(c => (
                    <button type="button" key={c.key} className="fx-chip" onClick={() => insertToken(c.label)}>{c.label}</button>
                  ))}
                </div>
                <div className="fx-row">
                  {["+", "-", "×", "÷", "(", ")"].map(op => (
                    <button type="button" key={op} className="fx-op" onClick={() => insertToken(op === "×" ? "*" : op === "÷" ? "/" : op)}>{op}</button>
                  ))}
                  <button type="button" className="fx-op fx-clear" onClick={() => setFormula("")}>지우기</button>
                </div>
              </div>
            </label>
          ) : type === "dflt" ? (isDateField ? (
            <div className="fld"><span className="fld-label">기본값 · 일자</span>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <button type="button" className={`field-chip ${!dflt ? "is-on" : ""}`} onClick={() => setDflt("")}>오늘</button>
                <NmDate className="fld-input" value={/^\d{4}-\d{2}-\d{2}$/.test(dflt) ? dflt : ""} max="9999-12-31" onChange={(e) => setDflt(e.target.value)} style={{ width: 190 }} />
              </div>
            </div>
          ) : (
            <div className="fld"><span className="fld-label">기본값 · 계정과목</span>
              <div className="cc-lookup">
                <input className="fld-input" value={dflt} onChange={(e) => setDflt(e.target.value)} onKeyDown={(e) => { if (e.key === "F2") { e.preventDefault(); setDfltQ(dflt); setDfltPick(true); } if (e.key === "Enter") { e.preventDefault(); const q = dflt.trim(); const hit = CC_ACCOUNTS.find(a => a.name === q); if (!hit && q) { setDfltQ(q); setDfltPick(true); } } }} placeholder="계정과목 검색" />
                <button type="button" className="cc-lookup-btn" title="계정과목 코드도움 (F2)" onMouseDown={(e) => { e.preventDefault(); setDfltQ(dflt); setDfltPick(true); }}>{CC_I.search}</button>
                {dflt ? <button type="button" className="cc-lookup-clear" title="지우기" onClick={() => setDflt("")}>×</button> : null}
              </div>
            </div>
          )) : (
            <label className="fld"><span className="fld-label">표시할 문구</span>
              <input className="fld-input" value={text} onChange={(e) => setText(e.target.value)} /></label>
          )}
        </div>
        {dfltPick ? (() => {
          const q = (dfltQ || "").trim();
          const list = CC_ACCOUNTS.filter(a => !q || a.name.includes(q) || a.code.includes(q));
          return (
            <div className="cc-pick-root" onMouseDown={(e) => { if (e.target.classList.contains("cc-pick-root")) setDfltPick(false); }}>
              <div className="cc-pick">
                <div className="cc-pick-head">
                  <span className="cc-pick-title">계정과목 코드도움</span>
                  <button type="button" className="modal-close" onClick={() => setDfltPick(false)}>{CC_I.close}</button>
                </div>
                <input className="cc-acc-q" autoFocus value={dfltQ} onChange={(e) => setDfltQ(e.target.value)} placeholder="코드 또는 계정과목명" onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); setDfltPick(false); } if (e.key === "Enter" && list[0]) { e.preventDefault(); setDflt(list[0].name); if (!label.trim()) setLabel(list[0].name); setDfltPick(false); } }} />
                <div className="cc-pick-grid cc-pick-h"><div>코드</div><div>계정과목명</div></div>
                <div className="cc-pick-list">
                  {list.length ? list.map(a => (
                    <button key={a.code} type="button" className="cc-pick-grid cc-pick-row" onClick={() => { setDflt(a.name); if (!label.trim()) setLabel(a.name); setDfltPick(false); }}>
                      <div className="cc-acc-code">{a.code}</div><div>{a.name}</div>
                    </button>
                  )) : <div className="fx-hint" style={{ padding: "14px" }}>일치하는 계정과목이 없습니다</div>}
                </div>
              </div>
            </div>
          );
        })() : null}
        <footer className="modal-foot">
          <div className="ff-left" />
          <div className="ff-right">
            <button type="button" className="btn-ghost" onClick={onClose}>취소</button>
            <button type="submit" className="btn-primary">저장 <kbd className="btn-kbd">F8</kbd></button>
          </div>
        </footer>
      </form>
    </div>
  );
}

/* ─────────────────────────────────────────────
   입력화면 우측 "품목 정보 패널" — 표시 항목 설정
   ctx = { item, partner, line } (마스터에서 조회된 객체)
   ───────────────────────────────────────────── */
const PANEL_FIELD_DEFS = [
  { key: "i_code",   cat: "품목",   label: "품목코드",   get: (c) => c.item && c.item.code },
  { key: "i_name",   cat: "품목",   label: "품목명",     get: (c) => c.item && c.item.name },
  { key: "i_spec",   cat: "품목",   label: "규격",      get: (c) => c.item && c.item.spec },
  { key: "i_unit",   cat: "품목",   label: "단위",      get: (c) => c.item && c.item.unit },
  { key: "i_price",  cat: "품목",   label: "매입가",     get: (c) => c.item && c.item.price != null ? c.item.price.toLocaleString("ko-KR") : "" },
  { key: "i_sell",   cat: "품목",   label: "판매가",     get: (c) => c.item && c.item.sell != null ? c.item.sell.toLocaleString("ko-KR") : "" },
  { key: "i_stockq", cat: "품목",   label: "재고",      get: (c) => c.item && c.item.stock != null ? c.item.stock.toLocaleString("ko-KR") : "" },
  { key: "p_name",   cat: "거래처", label: "거래처명",   get: (c) => c.partner && c.partner.name },
  { key: "p_ceo",    cat: "거래처", label: "대표자",    get: (c) => c.partner && c.partner.ceo },
  { key: "p_biz",    cat: "거래처", label: "사업자번호", get: (c) => c.partner && c.partner.code },
  { key: "p_phone",  cat: "거래처", label: "전화번호",   get: (c) => c.partner && c.partner.phone },
  { key: "p_addr",   cat: "거래처", label: "주소",      get: (c) => c.partner && c.partner.region },
  { key: "s_stock",  cat: "재고",   label: "현재고",     get: (c) => c.item && c.item.stock != null ? c.item.stock.toLocaleString("ko-KR") : "" },
  { key: "s_safety", cat: "재고",   label: "안전재고",   get: (c) => c.item && c.item.safety != null ? c.item.safety.toLocaleString("ko-KR") : "" },
  { key: "s_eta",    cat: "재고",   label: "입고예정",   get: (c) => c.item && c.item.eta },
  { key: "s_loc",    cat: "재고",   label: "창고위치",   get: (c) => c.item && c.item.loc },
  { key: "s_last",   cat: "재고",   label: "최근입고일", get: (c) => c.item && c.item.lastIn },
];
function panelFieldValue(key, ctx) {
  const def = PANEL_FIELD_DEFS.find(d => d.key === key);
  if (!def) return { label: key, value: "" };
  let v = def.get(ctx || {});
  return { label: def.label, value: (v == null || v === "") ? "" : v };
}
// 패널 표시 항목 선택 모달 (체크박스, 카테고리별)
function PanelFieldPicker({ open, selected = [], onToggle, onClose }) {
  useEffect(() => {
    if (!open) return;
    const fn = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); onClose(); } };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  }, [open, onClose]);
  if (!open) return null;
  const cats = ["거래처", "품목", "재고"];
  const sel = new Set(selected);
  return (
    <div className="modal-root" role="dialog" aria-modal="true" style={{ zIndex: 93 }}>
      <div className="modal-scrim" onClick={onClose} />
      <div className="modal modal-newitem" style={{ maxWidth: 440 }}>
        <header className="modal-head">
          <div>
            <h2 className="modal-title">위젯 항목 추가</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>{CC_I.close}</button>
        </header>
        <div className="ni-body">
          {cats.map(cat => (
            <div className="pfp-group" key={cat}>
              <div className="pfp-cat">{cat}</div>
              <div className="pfp-chips">
                {PANEL_FIELD_DEFS.filter(d => d.cat === cat).map(d => (
                  <button type="button" key={d.key} className={`field-chip ${sel.has(d.key) ? "is-on" : ""}`} onClick={() => onToggle(d.key)}>{d.label}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <footer className="modal-foot">
          <div className="ff-left" />
          <div className="ff-right"><button type="button" className="btn-primary" onClick={onClose}>완료</button></div>
        </footer>
      </div>
    </div>
  );
}

// 위젯 설정 — 대시보드 "위젯 만들기"와 같은 화면 (왼쪽: 말로 만들기 / 오른쪽: 이름·항목·미리보기)
const PW_IDEAS = ["거래처 전화번호 주소", "거래처 전체", "품목 규격 단위 판매가", "품목 전체", "현재고 안전재고 입고예정", "재고 전체"];
function pwParse(text) {
  let t = " " + String(text || "") + " ";
  const out = [];
  [...PANEL_FIELD_DEFS].sort((x, y) => y.label.length - x.label.length).forEach(d => {
    if (t.includes(d.label)) { if (!out.includes(d.key)) out.push(d.key); t = t.split(d.label).join(" "); }
  });
  ["거래처", "품목", "재고"].forEach(cat => {
    if (t.includes(cat) && !out.some(k => (PANEL_FIELD_DEFS.find(d => d.key === k) || {}).cat === cat))
      PANEL_FIELD_DEFS.filter(d => d.cat === cat).forEach(d => { if (!out.includes(d.key)) out.push(d.key); });
  });
  return out;
}
function pwSampleCtx() {
  const rd = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  const it = rd(NM_LIST_KEY.품목)[0] || null, pt = rd(NM_LIST_KEY.거래처)[0] || null;
  return {
    item: it ? { code: it.code, name: it.name, spec: it.spec, unit: it.unit, price: it.cost != null && it.cost !== "" ? Number(it.cost) : null, sell: it.price != null && it.price !== "" ? Number(it.price) : null } : null,
    partner: pt ? { name: pt.name, ceo: pt.ceo, code: pt.biz || pt.bizNo || "", phone: pt.phone, region: pt.addr || pt.region } : null,
  };
}
function PanelSettingsModal({ open, initialName = "", initialFields = [], ctx, onSave, onClose }) {
  const [name, setName] = useState(initialName);
  const [fields, setFields] = useState(initialFields);
  const [ask, setAsk] = useState("");
  const [pop, setPop] = useState(null);
  const [touched, setTouched] = useState(false);
  const askRef = useRef(null);
  useEffect(() => { if (open) { setName(initialName); setFields(initialFields); setAsk(""); setPop(null); setTouched(!!initialName && !/^(위젯|패널)\s*[A-Z0-9]*$/.test(initialName)); setTimeout(() => askRef.current && askRef.current.focus(), 40); } }, [open]);
  const save = () => { const n = name.trim() || "위젯"; onSave(n, fields); };
  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); if (document.querySelector(".nm-pw .wm-pop")) setPop(null); else onClose(); }
      else if (e.key === "F8") { e.stopImmediatePropagation(); e.preventDefault(); save(); }
    };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  });
  const sample = useMemo(() => (open ? (ctx || pwSampleCtx()) : null), [open]);
  if (!open) return null;
  const cats = ["거래처", "품목", "재고"];
  const toggle = (k) => setFields(prev => prev.includes(k) ? prev.filter(x => x !== k) : [...prev, k]);
  const catOf = (k) => (PANEL_FIELD_DEFS.find(d => d.key === k) || {}).cat;
  const make = (txt) => {
    const t = String(txt != null ? txt : ask).trim(); if (!t) return;
    const ks = pwParse(t);
    if (!ks.length) { showToast("항목을 찾지 못했습니다", "info"); return; }
    setFields(ks);
    if (!touched) { const cs = cats.filter(c => ks.some(k => catOf(k) === c)); setName(cs.length === 1 ? cs[0] + " 정보" : cs.join("·")); }
  };
  return ReactDOM.createPortal(
    <div className="modal-root wm-root nm-pw" role="dialog" aria-modal="true" ref={(el) => { if (el) el.__nmEsc = () => { if (document.querySelector(".nm-pw .wm-pop")) setPop(null); else onClose(); }; }}>
      <button type="button" className="wm-scrim" aria-label="닫기" onClick={onClose} />
      <div className="wm">
        <div className="wm-head">
          <h2>위젯 설정</h2>
          <button type="button" className="wm-x" aria-label="닫기" onClick={onClose}>{CC_I.close}</button>
        </div>
        <div className="wm-body">
          <div className="wm-ask">
            <span className="wm-lbl">무엇을 볼까요?</span>
            <textarea ref={askRef} rows={4} value={ask} onChange={(e) => setAsk(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); make(); } }} />
            <button type="button" className="wm-go" disabled={!ask.trim()} onClick={() => make()}>만들기</button>
            <div className="wm-ideas">
              {PW_IDEAS.map(t => <button key={t} type="button" onClick={() => { setAsk(t); make(t); }}>{t}</button>)}
            </div>
          </div>
          <div className="wm-pv">
            <label className="wm-name">
              <span>이름</span>
              <input value={name} onChange={(e) => { setName(e.target.value); setTouched(true); }} onKeyDown={(e) => { if (e.key === "Enter") save(); }} />
            </label>
            <div className="wm-chips">
              {cats.map(c => { const n = fields.filter(k => catOf(k) === c).length; return (
                <div className="wm-chip-w" key={c}>
                  <button type="button" className={"wm-chip" + (pop === c ? " is-open" : "")} onClick={() => setPop(p => p === c ? null : c)}>
                    <span>{c}</span><b>{n ? n + "개" : "없음"}</b>
                    <svg viewBox="0 0 24 24" fill="none" width="12" height="12"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                  {pop === c ? (
                    <React.Fragment>
                      <div className="pw-scrim" onClick={() => setPop(null)} />
                      <div className="wm-pop">
                        {PANEL_FIELD_DEFS.filter(d => d.cat === c).map(d => (
                          <button key={d.key} type="button" onClick={() => toggle(d.key)}>
                            <span className={"pw-ck" + (fields.includes(d.key) ? " is-on" : "")}>{fields.includes(d.key) ? CC_I.check : null}</span>{d.label}
                          </button>
                        ))}
                      </div>
                    </React.Fragment>
                  ) : null}
                </div>
              ); })}
            </div>
            {fields.length ? (
              <div className="pw-card">
                <div className="pw-card-h">{name.trim() || "위젯"}</div>
                {fields.map(k => { const fv = panelFieldValue(k, sample); return (
                  <div className="pw-row" key={k}>
                    <span className="pw-l">{fv.label}</span>
                    <span className="pw-v">{fv.value === "" ? "—" : fv.value}</span>
                    <button type="button" className="pw-rm" aria-label="빼기" onClick={() => toggle(k)}>{CC_I.close}</button>
                  </div>
                ); })}
              </div>
            ) : (
              <div className="wm-blank">
                <svg viewBox="0 0 24 24" fill="none" width="28" height="28"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
              </div>
            )}
            <div className="wm-foot">
              <span style={{ flex: 1 }} />
              <button type="button" className="wm-btn" onClick={onClose}>취소</button>
              <button type="button" className="wm-btn is-main" onClick={save}>저장</button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
(function injectPwCss(){
  if (document.getElementById("nm-pw-css")) return;
  const s = document.createElement("style"); s.id = "nm-pw-css";
  s.textContent = `
.nm-pw.wm-root{ position:fixed; inset:0; z-index:95; display:grid; place-items:center; padding:24px; }
.nm-pw .wm-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); cursor:default; }
.nm-pw .wm{ position:relative; width:min(880px,100%); max-height:calc(100dvh - 48px); overflow:auto; background:#fff; border-radius:18px; box-shadow:0 30px 80px rgba(0,0,0,.25); display:flex; flex-direction:column; font-family:Inter,"Noto Sans KR",system-ui,sans-serif; color:#111; }
.nm-pw .wm-head{ display:flex; align-items:center; justify-content:space-between; padding:18px 24px 14px; border-bottom:1px solid #F0F0F0; position:sticky; top:0; background:#fff; z-index:6; }
.nm-pw .wm-head h2{ margin:0; font-size:20px; font-weight:700; }
.nm-pw .wm-x{ width:36px; height:36px; border:0; border-radius:10px; background:transparent; display:grid; place-items:center; cursor:pointer; color:#111; }
.nm-pw .wm-x svg{ width:18px; height:18px; }
.nm-pw .wm-x:hover{ background:#F3F3F3; }
.nm-pw .wm-body{ display:grid; grid-template-columns:300px 1fr; min-height:440px; }
.nm-pw .wm-ask{ padding:20px 24px; border-right:1px solid #F0F0F0; display:flex; flex-direction:column; gap:12px; }
.nm-pw .wm-lbl{ font-size:13px; font-weight:600; color:#444; }
.nm-pw .wm-ask textarea{ border:2px solid #111; border-radius:12px; padding:12px 14px; font:15px/1.5 Inter,"Noto Sans KR",sans-serif; resize:none; outline:none; color:#111; }
.nm-pw .wm-go{ height:46px; border:0; border-radius:12px; background:#111; color:#fff; font-size:15px; font-weight:600; cursor:pointer; }
.nm-pw .wm-go:disabled{ opacity:.35; cursor:default; }
.nm-pw .wm-ideas{ display:flex; flex-wrap:wrap; gap:6px; }
.nm-pw .wm-ideas button{ height:32px; padding:0 12px; border:1px solid #E2E2E2; border-radius:999px; background:#fff; font-size:13px; color:#111; cursor:pointer; }
.nm-pw .wm-ideas button:hover{ border-color:#111; }
.nm-pw .wm-pv{ padding:20px 24px; display:flex; flex-direction:column; gap:14px; background:#FBFBFB; min-width:0; }
.nm-pw .wm-name{ display:flex; align-items:center; gap:10px; height:44px; border-radius:10px; background:#fff; border:1px solid #E2E2E2; padding:0 12px; color:#6B6B6B; }
.nm-pw .wm-name span{ font-size:13px; flex:none; }
.nm-pw .wm-name input{ flex:1; min-width:0; border:0; outline:none; background:transparent; font-size:15px; font-weight:600; color:#111; }
.nm-pw .wm-name:focus-within{ border-color:#111; }
.nm-pw .wm-chips{ display:flex; flex-wrap:wrap; gap:6px; }
.nm-pw .wm-chip-w{ position:relative; }
.nm-pw .wm-chip{ height:36px; padding:0 12px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:13px; color:#111; display:flex; align-items:center; gap:6px; cursor:pointer; }
.nm-pw .wm-chip span{ color:#6B6B6B; } .nm-pw .wm-chip b{ font-weight:600; }
.nm-pw .wm-chip.is-open, .nm-pw .wm-chip:hover{ border-color:#111; }
.nm-pw .pw-scrim{ position:fixed; inset:0; z-index:4; }
.nm-pw .wm-pop{ position:absolute; left:0; top:42px; z-index:5; min-width:170px; max-height:320px; overflow:auto; background:#fff; border-radius:12px; padding:6px; box-shadow:0 12px 32px rgba(0,0,0,.16); display:flex; flex-direction:column; gap:2px; }
.nm-pw .wm-pop button{ height:38px; padding:0 10px; border:0; border-radius:8px; background:transparent; font-size:14px; text-align:left; cursor:pointer; color:#111; display:flex; align-items:center; gap:8px; white-space:nowrap; }
.nm-pw .wm-pop button:hover{ background:#F6F6F6; }
.nm-pw .pw-ck{ width:16px; height:16px; border-radius:5px; border:1.5px solid #CFCFCF; display:grid; place-items:center; flex:none; }
.nm-pw .pw-ck.is-on{ background:#111; border-color:#111; color:#fff; }
.nm-pw .pw-ck svg{ width:11px; height:11px; }
.nm-pw .wm-blank{ flex:1; display:grid; place-items:center; color:#CFCFCF; border:2px dashed #E6E6E6; border-radius:14px; min-height:220px; }
.nm-pw .pw-card{ flex:1; background:#fff; border:1px solid #E8E8E8; border-radius:14px; padding:14px 16px; display:flex; flex-direction:column; gap:2px; max-width:360px; }
.nm-pw .pw-card-h{ font-size:14px; font-weight:700; margin-bottom:6px; }
.nm-pw .pw-row{ display:flex; align-items:center; gap:10px; min-height:32px; border-top:1px solid #F3F3F3; font-size:13px; }
.nm-pw .pw-l{ color:#6B6B6B; flex:none; min-width:76px; }
.nm-pw .pw-v{ flex:1; min-width:0; text-align:right; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.nm-pw .pw-rm{ width:22px; height:22px; border:0; border-radius:6px; background:transparent; color:#9A9A9A; display:grid; place-items:center; cursor:pointer; flex:none; }
.nm-pw .pw-rm:hover{ background:#F0F0F0; color:#111; }
.nm-pw .pw-rm svg{ width:12px; height:12px; }
.nm-pw .wm-foot{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.nm-pw .wm-btn{ height:44px; padding:0 18px; border:1px solid #DADADA; border-radius:12px; background:#fff; font-size:14px; cursor:pointer; color:#111; }
.nm-pw .wm-btn.is-main{ border:0; background:#111; color:#fff; font-weight:600; padding:0 20px; }
@media (max-width:760px){
  .nm-pw.wm-root{ padding:0; place-items:end stretch; }
  .nm-pw .wm{ border-radius:18px 18px 0 0; max-height:92dvh; }
  .nm-pw .wm-body{ grid-template-columns:1fr; min-height:0; }
  .nm-pw .wm-ask{ border-right:0; border-bottom:1px solid #F0F0F0; }
  .nm-pw .pw-card{ max-width:none; }
}
`;
  document.head.appendChild(s);
})();


// 다중 패널 상태 훅 (패널 A/B… 추가·삭제·순서변경, 각 패널이 필드 목록 보유)
function usePanels(newKey, legacyKey) {
  const [panels, setPanels] = useState(() => {
    let init = null;
    try { const v = JSON.parse(localStorage.getItem(newKey)); if (Array.isArray(v)) init = v; } catch (e) {}
    if (!init) { try { const old = JSON.parse(localStorage.getItem(legacyKey)); if (Array.isArray(old) && old.length) init = [{ id: "base", title: "품목 정보", fields: old }]; } catch (e) {} }
    if (!init || !init.length) init = [{ id: "base", title: "품목 정보", fields: [] }];
    return init;
  });
  useEffect(() => { try { localStorage.setItem(newKey, JSON.stringify(panels)); } catch (e) {} }, [panels]);
  const nextTitle = () => "위젯 " + String.fromCharCode(65 + Math.max(0, panels.length - 1));
  const addPanel = (title, fields) => setPanels(p => [...p, { id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), title: title || ("위젯 " + String.fromCharCode(65 + p.length)), fields: Array.isArray(fields) ? [...fields] : [], zone: "right" }]);
  const removePanel = (id) => setPanels(p => p.filter(x => x.id !== id));
  const renamePanel = (id, title) => setPanels(p => p.map(x => x.id === id ? { ...x, title } : x));
  const toggleField = (id, key) => setPanels(p => p.map(x => x.id === id ? { ...x, fields: x.fields.includes(key) ? x.fields.filter(k => k !== key) : [...x.fields, key] } : x));
  const movePanel = (fromId, toId) => setPanels(p => { if (fromId === toId) return p; const arr = p.slice(); const fi = arr.findIndex(x => x.id === fromId), ti = arr.findIndex(x => x.id === toId); if (fi < 0 || ti < 0) return p; const tz = arr[ti].zone || "right"; const moved = { ...arr[fi], zone: tz }; arr.splice(fi, 1); const ni = arr.findIndex(x => x.id === toId); arr.splice(ni, 0, moved); return arr; });
  const moveToZone = (id, zone) => setPanels(p => { const fi = p.findIndex(x => x.id === id); if (fi < 0) return p; const arr = p.slice(); const moved = { ...arr[fi], zone }; arr.splice(fi, 1); arr.push(moved); return arr; });
  const setPanelWidth = (id, w) => setPanels(p => p.map(x => x.id === id ? { ...x, width: w } : x));
  const setPanelHeight = (id, h) => setPanels(p => p.map(x => x.id === id ? { ...x, height: h } : x));
  const setPanelFields = (id, fields) => setPanels(p => p.map(x => x.id === id ? { ...x, fields: [...fields] } : x));
  const toggleHidden = (id) => setPanels(p => p.map(x => x.id === id ? { ...x, hidden: !x.hidden } : x));
  const dragRef = useRef(null);
  const replacePanels = (arr) => setPanels(Array.isArray(arr) ? arr.map(x => ({ ...x, fields: [...(x.fields || [])] })) : p => p);
  return { panels, addPanel, removePanel, renamePanel, toggleField, setPanelFields, toggleHidden, movePanel, moveToZone, setPanelWidth, setPanelHeight, replacePanels, dragRef, nextTitle };
}

// 위젯 크기 조절 — 오른쪽(너비) · 아래(높이) · 모서리(둘 다), 제한 없이
function usePanelResize(onSet, onSetH) {
  const st = useRef(null);
  useEffect(() => {
    const move = (e) => {
      const c = st.current; if (!c) return;
      if (c.m !== "h") onSet(c.id, Math.max(140, Math.round(c.w + (e.clientX - c.x))));
      if (c.m !== "w" && onSetH) onSetH(c.id, Math.max(80, Math.round(c.h + (e.clientY - c.y))));
    };
    const up = () => { if (!st.current) return; st.current = null; document.body.style.cursor = ""; document.body.style.userSelect = ""; };
    window.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
  }, [onSet, onSetH]);
  return (id, el, m) => (e) => { e.preventDefault(); e.stopPropagation(); const aside = el.closest(".recside"); const r = aside.getBoundingClientRect(); st.current = { id, m: m || "w", x: e.clientX, y: e.clientY, w: r.width, h: r.height }; document.body.style.userSelect = "none"; document.body.style.cursor = m === "h" ? "row-resize" : m === "wh" ? "nwse-resize" : "col-resize"; };
}

// 패널 본문 렌더 — 각 패널을 품목 정보 패널 우측의 별도 컬럼(aside)으로 렌더
function InfoPanelBody({ api, ctx, cfg, onAddField, onRenamePanel, onAddPanel, panels, baseId, renderBaseExtra, subFor, zone }) {
  const startRz = usePanelResize(api.setPanelWidth, api.setPanelHeight);
  const drag = api.dragRef;
  const [menuFor, setMenuFor] = useState(null); // { id, x, y }
  const openMenu = (e, id) => { const b = e.currentTarget.getBoundingClientRect(); setMenuFor({ id, x: Math.max(8, b.right - 150), y: b.bottom + 4 }); };
  const all = panels || api.panels;
  const list = zone ? all.filter(pn => (pn.zone || "right") === zone) : all;
  const zoneDrop = (e) => { e.preventDefault(); if (drag.current && zone) api.moveToZone(drag.current, zone); drag.current = null; };
  const dragProps = (id) => ({
    draggable: true,
    /* 놓을 자리 표시는 끌기가 시작된 다음에 — dragstart 안에서 화면이 바뀌면 크롬이 끌기를 바로 취소함 */
    onDragStart: (e) => { drag.current = id; try { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", id); } catch (er) {} setTimeout(() => document.body.classList.add("nm-wg-drag"), 0); },
    onDragEnd: () => { setTimeout(() => document.body.classList.remove("nm-wg-drag"), 0); },
    onDragOver: (e) => e.preventDefault(),
    onDrop: (e) => { e.preventDefault(); e.stopPropagation(); if (drag.current) api.movePanel(drag.current, id); drag.current = null; },
  });
  if (cfg) {
    return (
      <div className={`pz pz-${zone || "right"}`} onDragOver={(e) => e.preventDefault()} onDrop={zoneDrop}>
        {list.map(pn => (
          <aside className="recside rs-col" key={pn.id} style={{ ...(pn.width ? { width: pn.width + "px" } : {}), ...(pn.height ? { height: pn.height + "px" } : {}) }} {...dragProps(pn.id)}>
            <span className="rs-col-rz" onMouseDown={(e) => startRz(pn.id, e.currentTarget, "w")(e)} title="너비 조절" />
            <span className="rs-col-rzh" onMouseDown={(e) => startRz(pn.id, e.currentTarget, "h")(e)} title="높이 조절" />
            <span className="rs-col-rzc" onMouseDown={(e) => startRz(pn.id, e.currentTarget, "wh")(e)} title="크기 조절" />
            <div className="rs-col-h" title="드래그로 위치 변경">
              <span className="rs-panel-grip">⠿</span>
              <span className="rs-panel-t">{pn.title}</span>
              <button type="button" className="rs-wg-more" onMouseDown={(e) => e.stopPropagation()} onClick={(e) => openMenu(e, pn.id)} title="위젯 메뉴" aria-label="위젯 메뉴">⋯</button>
            </div>
            {menuFor && menuFor.id === pn.id ? (
              <>
                <div className="colpop-scrim" onClick={() => setMenuFor(null)} />
                <div className="colpop" style={{ position: "fixed", left: menuFor.x, top: menuFor.y }}>
                  <button type="button" className="colpop-item" onClick={() => { onRenamePanel(pn.id, pn.title); setMenuFor(null); }}>위젯 설정</button>
                  <button type="button" className="colpop-item" onClick={() => { onAddField(pn.id); setMenuFor(null); }}>항목 추가</button>
                  <button type="button" className="colpop-item colpop-danger" onClick={() => { api.removePanel(pn.id); setMenuFor(null); }}>위젯 삭제</button>
                </div>
              </>
            ) : null}
            <div className={`rs-col-body ${pn.hidden ? "is-colhidden" : ""}`}>
              {pn.fields.length === 0 ? null : pn.fields.map(k => { const f = panelFieldValue(k, ctx); return (
                <div className="rs-info-row" key={k}><span className="rs-info-k">{f.label}</span><span className="rs-info-v">{f.value || "—"}</span><button type="button" className="rs-info-rm" title="제거" onClick={() => api.toggleField(pn.id, k)}>{CC_I.close}</button></div>
              ); })}
              <div style={{ padding: "6px 10px 10px" }}><button type="button" className="rs-cfg-add" onClick={() => onAddField(pn.id)}>＋ 항목 추가</button></div>
            </div>
          </aside>
        ))}
        {(!zone || zone === "right") ? (
          <aside className="recside rs-col rs-col-add">
            <button type="button" className="rs-cfg-add rs-add-panel" onClick={() => (onAddPanel ? onAddPanel() : api.addPanel())}>＋ 위젯 추가</button>
          </aside>
        ) : <div className="pz-hint" />}
      </div>
    );
  }
  const isVisible = (pn) => pn.id === baseId || pn.fields.length > 0;
  const visible = list.filter(isVisible);
  if (!visible.length) return null;
  return (
    <div className={`pz pz-${zone || "right"}`}>
      {visible.map(pn => (
        <aside className="recside rs-col" key={pn.id} style={{ ...(pn.width ? { width: pn.width + "px" } : {}), ...(pn.height ? { height: pn.height + "px" } : {}) }}>
          <div className="rs-head"><div className="rs-head-top"><div className="rs-title rs-col-title">{pn.title}</div></div>{subFor ? <div className="rs-sub">{subFor(pn)}</div> : null}</div>
          <div className="rs-col-body">
            {pn.fields.map(k => { const f = panelFieldValue(k, ctx); return (
              <div className="rs-info-row" key={k}><span className="rs-info-k">{f.label}</span><span className="rs-info-v">{f.value || "—"}</span></div>
            ); })}
            {pn.id === baseId && renderBaseExtra ? renderBaseExtra() : null}
          </div>
        </aside>
      ))}
    </div>
  );
}

/* ── 공통 CSS 주입 (신규 클래스만) ── */
/* 공통 조건검색창 — 전 화면 공용
   fields: [{ key, label, node }] / node 는 .fld 엘리먼트
   화면설정(F10) → 항목 숨기기/표시, 화면별로 유지 */
function SearchCondModal({ open, prefix = "common", title = "조건 검색", sub, fields = [], zIndex = 70, onReset, onSearch, onClose }) {
  const K = "nm.searchcfg." + prefix;
  const [hidden, setHidden] = useState([]);
  const [cfg, setCfg] = useState(false);
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(K)); setHidden(Array.isArray(v) ? v : []); } catch (e) { setHidden([]); } }, [K]);
  useEffect(() => { if (!open) setCfg(false); }, [open]);
  const save = (next) => { setHidden(next); try { localStorage.setItem(K, JSON.stringify(next)); } catch (e) {} };
  const toggle = (k) => save(hidden.indexOf(k) >= 0 ? hidden.filter(x => x !== k) : hidden.concat([k]));
  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); if (cfg) setCfg(false); else onClose && onClose(); }
      else if (e.key === "F10") { e.stopImmediatePropagation(); e.preventDefault(); setCfg(v => !v); }
      else if (e.key === "F8" && !cfg) { e.stopImmediatePropagation(); e.preventDefault(); onSearch && onSearch(); }
    };
    window.addEventListener("keydown", fn, true);
    return () => window.removeEventListener("keydown", fn, true);
  }, [open, cfg, onClose, onSearch]);
  if (!open) return null;
  const all = fields.filter(Boolean);
  const shown = cfg ? all : all.filter(f => hidden.indexOf(f.key) < 0);
  return (
    <div className="modal-root" role="dialog" aria-modal="true" data-search-modal="" style={{ zIndex }}>
      <div className="modal-scrim" onClick={() => { if (cfg) setCfg(false); else onClose && onClose(); }} />
      <div className="modal modal-newitem">
        <header className="modal-head">
          <div>
            <h2 className="modal-title">{title}{cfg ? " · 화면설정" : ""}</h2>
            <div className="modal-sub">{cfg ? null : sub}</div>
          </div>
          <div className="sc-head-act">
            <button type="button" className={"sc-cfg-btn" + (cfg ? " is-on" : "")} onClick={() => setCfg(v => !v)}>화면설정 <kbd className="btn-kbd">F10</kbd></button>
            <button type="button" className="modal-close" onClick={onClose}>{CC_I.close}</button>
          </div>
        </header>
        <div className={"ni-body sc-body" + (cfg ? " is-cfg" : "")}>
          <div className="ni-grid">
            {shown.map(f => {
              if (!cfg) return <React.Fragment key={f.key}>{f.node}</React.Fragment>;
              const off = hidden.indexOf(f.key) >= 0;
              return (
                <div className={"sc-cfg-item" + (off ? " is-off" : "")} key={f.key} onClick={() => toggle(f.key)} title={off ? "클릭하여 표시" : "클릭하여 숨김"}>
                  <span className="sc-chk">{off ? null : CC_I.check}</span>
                  <div className="sc-cfg-inner">{f.node}</div>
                </div>
              );
            })}
          </div>
          {!shown.length ? <div className="sc-empty">표시할 검색 항목이 없습니다.</div> : null}
        </div>
        <footer className="modal-foot">
          <div className="ff-left">
            {cfg
              ? <button type="button" className="btn-ghost" onClick={() => save([])}>모든 항목 표시</button>
              : <button type="button" className="btn-ghost" onClick={onReset}>초기화</button>}
          </div>
          <div className="ff-right">
            {cfg
              ? <button type="button" className="btn-primary" onClick={() => { setCfg(false); showToast("검색 항목 설정을 적용했습니다"); }}>설정 완료</button>
              : <React.Fragment>
                  <button type="button" className="btn-ghost" onClick={onClose}>닫기</button>
                  <button type="button" className="btn-primary" onClick={onSearch}>검색 <kbd className="btn-kbd">F8</kbd></button>
                </React.Fragment>}
          </div>
        </footer>
      </div>
    </div>
  );
}

/* 적용된 검색조건 표시 칩 */
function SearchCondChips({ items = [], onClear }) {
  const list = items.filter(f => f && String(f.value == null ? "" : f.value).trim() !== "" && f.value !== "전체");
  if (!list.length) return null;
  return (
    <div className="sc-chips">
      <span className="sc-chips-k">검색조건</span>
      {list.map(f => <span className="sc-chip" key={f.key}><b>{f.label}</b>{String(f.value)}</span>)}
      {onClear ? <button type="button" className="sc-chip-clear" onClick={onClear}>조건 해제</button> : null}
    </div>
  );
}

/* ── 화면 간 전표 공유 (매입·매출 → 재고) ──
   각 화면이 자기 전표 배열을 localStorage 에 기록하고, 재고관리가 읽어 품목별 입·출고를 집계한다.
   docs: [{ id, date, partner, lines:[{ item, qty }] }] */
const CC_DOC_KEY = { 매입: "nonamed.docs.purchase.v1", 매출: "nonamed.docs.sales.v1" };
function nmSlimDocs(docs) {
  return (docs || []).filter(d => d && !d.deleted).map(d => ({ id: d.id, date: d.date, partner: d.partner, partnerCode: nmPK(d), status: d.status, lines: (d.lines || []).map(l => ({ code: nmIK(l), item: l.item || l.name, spec: l.spec || "", qty: Number(l.qty) || 0 })) }));
}
function publishDocs(kind, docs) {
  try {
    const slim = nmSlimDocs(docs);
    localStorage.setItem(CC_DOC_KEY[kind], JSON.stringify(slim));
    window.dispatchEvent(new CustomEvent("nonamed:docs", { detail: { kind } }));
  } catch (e) {}
}
function readDocs(kind) {
  /* 전표 목록(서버와 같이 맞춰지는 자료)이 있으면 그걸 기준으로 — 다른 기기에서 입력한 전표도 재고에 바로 반영 */
  try { const l = JSON.parse(localStorage.getItem(kind === "매출" ? "nonamed.list.sales.v1" : "nonamed.list.purchase.v1")); if (Array.isArray(l)) return nmSlimDocs(l); } catch (e) {}
  try { const v = JSON.parse(localStorage.getItem(CC_DOC_KEY[kind])); return Array.isArray(v) ? v : null; } catch (e) { return null; }
}
/* 매입·매출 화면에서: orders 가 바뀜 때마다 공유 */
function useDocPublish(kind, docs) {
  useEffect(() => { publishDocs(kind, docs); }, [kind, docs]);
}
/* 목록 상태를 localStorage 에 저장·복원 (전표·거래처·품목 등 화면 데이터). 같은 key 를 쓰는 화면끼리 공유되며 다른 탭 변경도 반영 */
/* 실제 회사로 로그인한 상태인가 (샘플 자료는 로그인 없이 볼 때만 — 실제 회사엔 샘플을 넣지 않음) */
function nmRealCo() { try { const s = JSON.parse(localStorage.getItem("nonamed.session.v1")); return !!(s && s.companyId && s.companyId !== "tpl"); } catch (e) { return false; } }
window.nmRealCo = nmRealCo;
function usePersistedList(key, initial0) {
  const initial = nmRealCo() ? [] : initial0;
  const read = () => { try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
  const [list, setList] = useState(() => read() || (typeof initial === "function" ? initial() : initial) || []);
  const skip = useRef(false), keyRef = useRef(key);
  useEffect(() => {
    /* 같은 화면에서 저장소가 바뀌면(거래처↔계좌↔사원 탭) 새 저장소를 읽음 — 이전 목록을 새 저장소에 덮어쓰지 않게 */
    if (keyRef.current !== key) { keyRef.current = key; skip.current = true; setList(read() || (typeof initial === "function" ? initial() : initial) || []); return; }
    if (skip.current) { skip.current = false; return; } try { localStorage.setItem(key, JSON.stringify(list)); window.dispatchEvent(new CustomEvent("nonamed:list", { detail: { key } })); } catch (e) {} }, [key, list]);
  useEffect(() => {
    const fn = (e) => { if (e && e.detail && e.detail.key && e.detail.key !== key) return; if (e && e.key && e.key !== key) return; const v = read(); if (v && JSON.stringify(v) !== JSON.stringify(list)) { skip.current = true; setList(v); } };
    window.addEventListener("nonamed:list", fn); window.addEventListener("storage", fn);
    return () => { window.removeEventListener("nonamed:list", fn); window.removeEventListener("storage", fn); };
  }, [key, list]);
  return [list, setList];
}
/* "최근작성" 표시 기준(전 화면 공통): 이 화면 세션에서 **마지막으로 저장한 1건**만.
   메모리에만 기록되므로 새로고침·메뉴 재진입 시 사라진다. 저장 시 stampSaved(row) → 목록에서 isRecent(row) */
window.__nmLastSaved = window.__nmLastSaved || {};
function stampSaved(row) { if (row && row.id != null) window.__nmLastSaved[String(row.id)] = Date.now(); window.__nmLastSavedId = row && row.id != null ? String(row.id) : null; return row; }
function isRecent(row) { return !!row && row.id != null && window.__nmLastSavedId === String(row.id); }

const NM_LIST_KEY = { 매입: "nonamed.list.purchase.v1", 매출: "nonamed.list.sales.v1", 거래처: "nonamed.list.partners.v1", 품목: "nonamed.list.items.v1", 세금: "nonamed.list.tax.v1", 계좌: "nonamed.list.accounts.v1", 사원: "nonamed.list.employees.v1" };
/* 거래처·품목 테이블(거래처등록·품목리스트 화면이 저장)에서 검색용 목록을 읽는 공통 함수 — 전 화면 거래처/품목 검색은 이것을 쓴다 */
function readPartnerList() { try { const v = JSON.parse(localStorage.getItem(NM_LIST_KEY.거래처)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function readItemList() { try { const v = JSON.parse(localStorage.getItem(NM_LIST_KEY.품목)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
/* ★ 목록 검색(전 메뉴 공통): 화면 [조회]에 보이는 칸의 값으로 찾는다.
   띄어쓰기로 여러 단어 → 모두 들어 있는 줄. 숫자는 쉼표 있는/없는 모양 둘 다 찾음 */
const NM_SEARCH_SKIP = ["print", "check", "no", "_chk", "go"];
function nmSearchText(row, cols, valOf) {
  return (cols || []).filter(c => c && !NM_SEARCH_SKIP.includes(c.key)).map(c => {
    let v; try { v = valOf ? valOf(row, c) : row[c.key]; } catch (e) { v = ""; }
    if (v == null || typeof v === "object") return "";
    if (typeof v === "number") return v + " " + v.toLocaleString("ko-KR");
    return String(v);
  }).join(" ").toLowerCase();
}
function nmSearchRow(row, cols, q, valOf) {
  const t = String(q || "").trim().toLowerCase(); if (!t) return true;
  const txt = nmSearchText(row, cols, valOf);
  return t.split(/\s+/).every(w => txt.includes(w));
}
function nmSearchHint(cols) {
  const ls = (cols || []).filter(c => c && !NM_SEARCH_SKIP.includes(c.key) && c.label).map(c => c.label);
  return ls.length ? ls.slice(0, 4).join(", ") + (ls.length > 4 ? " 등" : "") + " 검색" : "검색";
}

/* ★ excel 내려받기(전 메뉴 공통): 진짜 .xlsx 로 저장. 코드·번호·전화 칸은 글자(앞자리 0 유지), 금액·수량은 숫자.
   SheetJS 는 처음 누를 때 불러오고, 못 불러오면 CSV 로 받음 */
const NM_SHEETJS = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
let __nmXlsxP = null;
function nmLoadXlsx() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (__nmXlsxP) return __nmXlsxP;
  __nmXlsxP = new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = NM_SHEETJS; sc.onload = () => window.XLSX ? res(window.XLSX) : rej(new Error("xlsx")); sc.onerror = () => { __nmXlsxP = null; rej(new Error("xlsx")); }; document.head.appendChild(sc); });
  return __nmXlsxP;
}
const NM_TEXT_COL = /코드|번호|전화|휴대|팩스|사업자|우편|바코드|계좌|ID|id/;
function nmCellOut(v, head) {
  if (v == null || v === "—") return "";
  if (typeof v === "number") return isFinite(v) ? v : "";
  const t = String(v);
  if (NM_TEXT_COL.test(head || "")) return t;
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) return Number(t.replace(/,/g, ""));
  if (/^-?(0|[1-9]\d{0,14})(\.\d+)?$/.test(t)) return Number(t);
  return t;
}
async function nmExcel(filename, headers, matrix, sheetName) {
  const base = String(filename || "목록").replace(/\.(csv|xlsx)$/i, "");
  const rows = (matrix || []).map(r => r.map((v, i) => nmCellOut(v, headers[i])));
  try {
    const X = await nmLoadXlsx();
    const ws = X.utils.aoa_to_sheet([headers, ...rows]);
    headers.forEach((h, i) => { for (let r = 1; r <= rows.length; r++) { const ref = X.utils.encode_cell({ r, c: i }); const c = ws[ref]; if (c && typeof c.v === "string") c.t = "s"; else if (c && typeof c.v === "number" && !NM_TEXT_COL.test(h)) c.z = Number.isInteger(c.v) ? "#,##0" : "#,##0.##"; } });
    ws["!cols"] = headers.map((h, i) => ({ wch: Math.min(40, Math.max(6, String(h).length * 2 + 2, ...rows.slice(0, 200).map(r => String(r[i] == null ? "" : r[i]).length * 1.6 + 2))) }));
    const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, (sheetName || base).slice(0, 31).replace(/[\\/?*[\]:]/g, " "));
    const out = X.write(wb, { type: "array", bookType: "xlsx" });
    const url = URL.createObjectURL(new Blob([out], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
    const el = document.createElement("a"); el.href = url; el.download = base + ".xlsx"; document.body.appendChild(el); el.click(); el.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
  } catch (e) {
    const esc = (v) => { const t = v == null ? "" : String(v); return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
    const blob = new Blob(["﻿" + [headers, ...rows].map(r => r.map(esc).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = base + ".csv"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

/* ★ 현재고(전 메뉴 공통) = 매입(완료) − 매출(완료) ± 재고 조정, 품목 코드 기준.
   품목에 저장된 stock 숫자는 쓰지 않는다(기초재고 칸 없음 — 처음 재고는 재고 조정으로 넣음). */
function nmStockMap() {
  let items = []; try { items = JSON.parse(localStorage.getItem(NM_LIST_KEY.품목)) || []; } catch (e) {}
  const byId = {}; (items || []).forEach(it => { byId[it.id] = String(it.code || it.id); });
  const m = {};
  const add = (k, q) => { if (!k || !q) return; m[k] = (m[k] || 0) + q; };
  ["매입", "매출"].forEach(kind => (readDocs(kind) || []).forEach(d => {
    if (!d || d.deleted || (d.status && d.status !== "완료")) return;
    (d.lines || []).forEach(l => add(nmIK(l), (kind === "매입" ? 1 : -1) * (Number(l.qty) || 0)));
  }));
  nmResolveAdj().forEach(e => add(e.code, e.qty));
  return nmApplyLinks(m).stock;
}
/* ★ 재고 조정 = 그 일자 기준 실제 수량 입력.
   조정 전표 {id, date, mgr, lines:[{code, qty(그날 맞출 수량), memo}]} → 그날 재고가 그 수량이 되도록 차이(증감)를 매번 다시 계산.
   (옛 조정 {itemId, qty=증감} 은 증감 그대로.) 같은 날은 매입·매출 → 옛 증감 → 실사 순서. */
function nmAdjEvents(adjDocs, opt) {
  opt = opt || {};
  let items = []; try { items = JSON.parse(localStorage.getItem(NM_LIST_KEY.품목)) || []; } catch (e) {}
  const byId = {}; (items || []).forEach(it => { byId[it.id] = String(it.code || it.id); });
  if (!adjDocs) { try { adjDocs = JSON.parse(localStorage.getItem("nonamed.docs.adjust.v1")) || []; } catch (e) { adjDocs = []; } }
  const ev = [];
  ["매입", "매출"].forEach(kind => (readDocs(kind) || []).forEach(d => {
    if (!d || d.deleted || (d.status && d.status !== "완료")) return;
    (d.lines || []).forEach(l => { const q = Number(l.qty) || 0; if (q) ev.push({ date: String(d.date).slice(0, 10), ord: 0, id: d.id, code: nmIK(l), d: (kind === "매입" ? 1 : -1) * q }); });
  }));
  (adjDocs || []).forEach(doc => {
    if (!doc || doc.id === opt.excludeDocId) return;
    const date = String(doc.date || "").slice(0, 10);
    if (Array.isArray(doc.lines)) doc.lines.forEach((l, i) => { if (!l || !l.code || l.qty === "" || l.qty == null || isNaN(Number(l.qty))) return; ev.push({ date, ord: 2, id: doc.id, i, doc, line: l, code: String(l.code), set: Number(l.qty) }); });
    else { const code = byId[doc.itemId] || nmItemCode(doc.item); if (code) ev.push({ date, ord: 1, id: doc.id, doc, code, d: Number(doc.qty) || 0 }); }
  });
  ev.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.ord - b.ord || (a.id < b.id ? -1 : a.id > b.id ? 1 : (a.i || 0) - (b.i || 0)));
  return ev;
}
function nmResolveAdj(adjDocs) {
  const run = {}, out = [];
  nmAdjEvents(adjDocs).forEach(e => {
    const cur = run[e.code] || 0;
    if (e.ord === 0) { run[e.code] = cur + e.d; return; }
    const q = e.ord === 2 ? e.set - cur : e.d;
    run[e.code] = cur + q;
    const multi = e.ord === 2 && (e.doc.lines || []).filter(l => l && l.code).length > 1;
    out.push({ id: e.id + (multi ? "-" + (e.i + 1) : ""), docId: e.id, doc: e.doc, date: e.date, code: e.code, qty: Math.round(q * 100) / 100, after: run[e.code], target: e.ord === 2 ? e.set : null,
      memo: e.ord === 2 ? (e.line.memo || "") : (e.doc.memo || ""), reason: e.ord === 2 ? "" : (e.doc.reason || ""), by: e.doc.mgr || e.doc.by || "" });
  });
  return out;
}
/* 그 일자(포함) 기준 품목 재고 — 조정 입력 창의 [재고불러오기]용. excludeDocId: 지금 고치는 조정 전표는 빼고 계산 */
function nmStockAt(code, date, excludeDocId) {
  const run = {}; const d0 = String(date || "").slice(0, 10);
  nmAdjEvents(null, { excludeDocId }).forEach(e => { if (d0 && e.date > d0) return; const cur = run[e.code] || 0; run[e.code] = e.ord === 0 || e.ord === 1 ? cur + e.d : e.set; });
  return run[String(code)] || 0;
}
function nmStockOf(code) { return nmStockMap()[String(code)] || 0; }
/* ★ 단위 연결(품목 화면 [단위 연결]) — 기준품목 + 연결품목(연결수량 : 기준수량). 재고 '환산'이면 연결품목 재고를 기준품목으로 합쳐 봄 */
const NM_ITEM_LINK_KEY = "nonamed.item.links.v1";
function readItemLinks() { try { const v = JSON.parse(localStorage.getItem(NM_ITEM_LINK_KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function writeItemLinks(list) { try { localStorage.setItem(NM_ITEM_LINK_KEY, JSON.stringify(list)); window.dispatchEvent(new CustomEvent("nonamed:list", { detail: { key: NM_ITEM_LINK_KEY } })); } catch (e) {} }
/* 코드별 재고(m: {code: qty})에 '환산' 연결을 적용 → 기준품목 = 합친 재고, 연결품목 = 합친 재고 ÷ 비율 */
function nmApplyLinks(m, keyOf) {
  const out = { ...m }; const merged = {};
  readItemLinks().forEach(L => {
    if (!L || L.mode !== "환산" || !L.baseCode) return;
    const bk = keyOf ? keyOf(L.baseCode) : String(L.baseCode); if (bk == null) return;
    const kids = (L.kids || []).map(k => ({ k: keyOf ? keyOf(k.code) : String(k.code), f: (Number(k.bq) || 0) / (Number(k.kq) || 1) })).filter(x => x.k != null && x.f > 0);
    const pool = (m[bk] || 0) + kids.reduce((a, x) => a + (m[x.k] || 0) * x.f, 0);
    out[bk] = pool;
    kids.forEach(x => { out[x.k] = Math.round((pool / x.f) * 100) / 100; merged[x.k] = bk; });
  });
  return { stock: out, merged };
}

/* 잔액 조정 (미수금·미지급 현황에서 입력) — 거래처 코드 기준. amount: +면 잔액 늘림, -면 줄임 */
const NM_BALADJ_KEY = { 매입: "nonamed.baladj.purchase.v1", 매출: "nonamed.baladj.sales.v1" };
function readBalAdj(kind) { try { const v = JSON.parse(localStorage.getItem(NM_BALADJ_KEY[kind])); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function writeBalAdj(kind, list) { try { localStorage.setItem(NM_BALADJ_KEY[kind], JSON.stringify(list)); window.dispatchEvent(new CustomEvent("nonamed:list", { detail: { key: NM_BALADJ_KEY[kind] } })); } catch (e) {} }

/* ★ 코드 기준 연결 — 모든 코드형(거래처·품목·계정과목·계좌) 공통 규칙
   - 전표·입출금·세금·활동 등 모든 기록은 코드로 거래처·품목을 기억한다 (partnerCode, line.code).
   - 기록에 적힌 이름은 그 기록에 보이는 글자일 뿐, 집계·원장·잔액·재고는 전부 코드로 묶는다.
   - 집계 화면의 이름은 마스터의 현재 이름(nmPName)으로 보인다.
   - 코드가 없는 옛 기록은 nmBackfillCodes() 가 이름으로 한 번 찾아 코드를 채운다(화면 열 때마다, 빈 것만).
   - 기록에 쓰인 코드는 마스터에서 바꿀 수 없다(nmCodeUsed). */
const __nmIdx = { p: {}, i: {} };
function nmNorm(s) { return String(s == null ? "" : s).trim().toLowerCase(); }
function __nmIndex(kind) {
  const key = kind === "p" ? NM_LIST_KEY.거래처 : NM_LIST_KEY.품목;
  let raw = null; try { raw = localStorage.getItem(key); } catch (e) {}
  const c = __nmIdx[kind];
  if (c.raw !== raw || !c.byCode) {
    let list = []; try { list = JSON.parse(raw) || []; } catch (e) {}
    if (!Array.isArray(list)) list = [];
    const byCode = {}, byName = {};
    list.forEach(x => { const code = String(x.code || x.id || ""); if (!code) return; byCode[code] = x; const n = nmNorm(x.name); if (n && !(n in byName)) byName[n] = code; });
    c.raw = raw; c.byCode = byCode; c.byName = byName;
  }
  return c;
}
function nmPartnerCode(name) { return __nmIndex("p").byName[nmNorm(name)] || ""; }
function nmItemCode(name) { return __nmIndex("i").byName[nmNorm(name)] || ""; }
/* 거래처 키: 코드 → (없으면) 이름으로 찾은 코드 → (마스터에도 없으면) "~이름" */
function nmPK(rec, nameKey, codeKey) {
  if (!rec) return "";
  const n = rec[nameKey || "partner"], c = rec[codeKey || "partnerCode"];
  return String(c || nmPartnerCode(n) || (nmNorm(n) ? "~" + nmNorm(n) : ""));
}
function nmPName(key, fallback) { if (!key) return fallback || ""; if (key[0] === "~") return fallback || key.slice(1); const p = __nmIndex("p").byCode[key]; return p ? p.name : (fallback || key); }
function nmPRec(key) { return key && key[0] !== "~" ? (__nmIndex("p").byCode[key] || null) : null; }
/* 품목 키 */
function nmIK(line) { if (!line) return ""; const n = line.item || line.name; return String(line.code || line.itemCode || nmItemCode(n) || (nmNorm(n) ? "~" + nmNorm(n) : "")); }
function nmIName(key, fallback) { if (!key) return fallback || ""; if (key[0] === "~") return fallback || key.slice(1); const p = __nmIndex("i").byCode[key]; return p ? p.name : (fallback || key); }
/* 같은 거래처인지 (코드 기준) */
function nmSameP(a, b) { const x = nmPK(a), y = nmPK(b); return !!x && x === y; }
/* 저장 직전: 기록에 코드 채우기 */
/* 코드 채우기 — 전표의 거래처·품목 칸은 코드를 불러온 것. 이름은 불러올 때 마스터 이름이 들어가고, 전표에서 바꿀 수 있다(바꿔도 연결은 코드) */
function nmWithPCode(rec, nameKey, codeKey) {
  if (!rec) return rec; const ck = codeKey || "partnerCode";
  if (rec[ck]) return rec;
  const c = nmPartnerCode(rec[nameKey || "partner"]);
  return c ? { ...rec, [ck]: c } : rec;
}
function nmWithICode(line) { if (!line || line.code) return line; const c = nmItemCode(line.item || line.name); return c ? { ...line, code: c } : line; }
/* 옛 기록 코드 채우기 — 빈 것만, 이름이 마스터와 같을 때만. 저장소별로 한 번씩 */
const NM_REF_STORES = [
  { key: "nonamed.list.purchase.v1", doc: true }, { key: "nonamed.list.sales.v1", doc: true },
  { key: "hana.cash.records.v1", cash: true },
  { key: "nonamed.list.tax.v1", nameKey: "name" },
  { key: "nonamed.activity.docs.v1" },
];
function nmBackfillCodes() {
  if (!__nmIndex("p").raw && !__nmIndex("i").raw) return;
  NM_REF_STORES.forEach(st => {
    let arr; try { arr = JSON.parse(localStorage.getItem(st.key)); } catch (e) { return; }
    if (!Array.isArray(arr)) return;
    let changed = false;
    const out = arr.map(r => {
      if (!r || typeof r !== "object") return r;
      let x = r;
      if (st.cash) {
        if (Array.isArray(r.lines)) {
          const ls = r.lines.map(l => { let y = nmWithPCode(l); y = nmWithPCode(y, "jrpartner", "jrpartnerCode"); return y; });
          if (ls.some((l, i) => l !== r.lines[i])) { x = { ...r, lines: ls }; changed = true; }
        }
        const y = nmWithPCode(x); if (y !== x) { x = y; changed = true; }
        return x;
      }
      const y = nmWithPCode(x, st.nameKey || "partner"); if (y !== x) { x = y; changed = true; }
      if (st.doc && Array.isArray(x.lines)) {
        const ls = x.lines.map(nmWithICode);
        if (ls.some((l, i) => l !== x.lines[i])) { x = { ...x, lines: ls }; changed = true; }
      }
      return x;
    });
    if (changed) { try { localStorage.setItem(st.key, JSON.stringify(out)); window.dispatchEvent(new CustomEvent("nonamed:list", { detail: { key: st.key } })); } catch (e) {} }
  });
}
/* 거래처·품목 마스터가 바뀌면(이름 변경 등) 모든 기록의 이름을 다시 맞춤 */
(function nmWatchMasters() {
  let t = null;
  const run = (e) => { const k = (e && ((e.detail && e.detail.key) || e.key)) || ""; if (k && k !== NM_LIST_KEY.거래처 && k !== NM_LIST_KEY.품목) return; clearTimeout(t); t = setTimeout(() => { try { nmBackfillCodes(); } catch (err) {} }, 60); };
  window.addEventListener("nonamed:list", run); window.addEventListener("storage", run);
})();
/* 코드가 기록에 쓰였는지 (마스터 코드 변경·삭제 막기용) */
function nmCodeUsed(kind /* "partner" | "item" */, code) {
  code = String(code || ""); if (!code) return 0;
  let n = 0;
  const rd = (k) => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  if (kind === "partner") {
    ["nonamed.list.purchase.v1", "nonamed.list.sales.v1", "nonamed.activity.docs.v1"].forEach(k => rd(k).forEach(r => { if (r && !r.deleted && nmPK(r) === code) n++; }));
    rd("nonamed.list.tax.v1").forEach(r => { if (r && nmPK(r, "name") === code) n++; });
    rd("hana.cash.records.v1").forEach(r => { if (((r && r.lines) || [r]).some(l => l && (nmPK(l) === code || nmPK(l, "jrpartner", "jrpartnerCode") === code))) n++; });
  } else {
    ["nonamed.list.purchase.v1", "nonamed.list.sales.v1"].forEach(k => rd(k).forEach(r => { if (r && !r.deleted && (r.lines || []).some(l => nmIK(l) === code)) n++; }));
  }
  return n;
}
try { nmBackfillCodes(); } catch (e) {}

/* 휴대폰 뒤로가기(앱 뒤로 스와이프): 열린 창을 하나씩 닫음. 닫을 게 있었으면 true
   순서: 휴대폰 입력의 아래 시트 → 이전 단계 → 입력창 닫기 → 그 밖의 창(Esc 와 같게) */
window.nmBack = function () {
  try {
    const vis = (el) => el && el.offsetParent !== null;
    const click = (sel) => { const b = Array.from(document.querySelectorAll(sel)).filter(vis).pop(); if (b) { b.click(); return true; } return false; };
    if (document.querySelector(".me-sheet-root")) return click(".me-sheet-root .me-sh-head .me-ico") || true;
    if (document.querySelector(".me-root")) return click('.me-root .me-top [aria-label="이전"]') || click('.me-root .me-top [aria-label="닫기"]') || true;
    if (document.querySelector(".modal-root, .pick-root, .mc-root, .wm-root, .cfg-scrim, .nm-cfgm, [role=dialog]")) {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
      return true;
    }
  } catch (e) {}
  return false;
};

/* 코드도움 옵션("코드 · 이름") */
function partnerLookupOptions() { return readPartnerList().filter(p => !p.stopped).map(p => (p.code || p.id) + " · " + p.name); }
function nmItemStopped(it) { return !!(it && (it.stopped || it.status === "단종" || it.status === "사용중지")); }
function itemLookupOptions() { return readItemList().filter(x => !nmItemStopped(x)).map(x => (x.code || x.id) + " · " + x.name); }
/* PickerOverlay 용 거래처 항목 */
function partnerPickerItems() { return readPartnerList().filter(p => !p.stopped).map(p => ({ name: p.name, code: p.code || p.id, ceo: p.ceo || "", phone: p.phone || p.mobile || "", region: p.addr || "", biz: p.biz || "", bank: p.bank || "", _key: p.code || p.id })); }

/* 입출금 전표 → 매입(지급)/매출(수금) 연동. 입출금관리가 hana.cash.records.v1 에 저장한 전표의 라인 중
   외상매출금 계정(입금/차변) → 매출 수금, 외상매입금 계정(지급/대변) → 매입 지급 으로 집계한다 */
const CASH_RECORDS_KEY = "hana.cash.records.v1";
function cashPaymentsFor(kind /* "매입" | "매출" */) {
  let recs = []; try { recs = JSON.parse(localStorage.getItem(CASH_RECORDS_KEY)) || []; } catch (e) {}
  const out = [];
  recs.forEach(r => {
    const lines = (r.lines && r.lines.length) ? r.lines : [r];
    lines.forEach(l => {
      const g = l.gubun || (l.kind === "입금" ? "입금" : "지급");
      const acc = l.account || (l.kind === "입금" ? "외상매출금" : "외상매입금");
      const partner = String(l.partner || "").trim(); const amount = Number(String(l.amount).replace(/[^\d.-]/g, "")) || 0;
      if (!partner || !amount) return;
      const isRecv = (g === "입금" || g === "차변") && acc === "외상매출금";
      const isPay = (g === "지급" || g === "대변") && acc === "외상매입금";
      if ((kind === "매출" && isRecv) || (kind === "매입" && isPay)) out.push({ id: r.id, date: r.date, partner, partnerCode: l.partnerCode || nmPartnerCode(partner) || "", amount, memo: l.memo || r.memo || (kind === "매출" ? "수금" : "지급"), source: "입출금", acct: l.acct || r.acct || "" });
    });
  });
  return out.sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
function useCashPayments(kind) {
  const [v, setV] = useState(() => cashPaymentsFor(kind));
  useEffect(() => { const fn = () => setV(cashPaymentsFor(kind)); window.addEventListener("storage", fn); window.addEventListener("focus", fn); window.addEventListener("nonamed:cash", fn); return () => { window.removeEventListener("storage", fn); window.removeEventListener("focus", fn); window.removeEventListener("nonamed:cash", fn); }; }, [kind]);
  return v;
}

/* 재고 화면에서: 매입·매출 전표를 구독 (다른 탭에서 입력되도 갱신) */
function useSharedDocs() {
  const load = () => ({ 매입: readDocs("매입"), 매출: readDocs("매출") });
  const [docs, setDocs] = useState(load);
  useEffect(() => {
    const fn = () => setDocs(load());
    window.addEventListener("nonamed:docs", fn);
    window.addEventListener("storage", fn);
    window.addEventListener("focus", fn);
    return () => { window.removeEventListener("nonamed:docs", fn); window.removeEventListener("storage", fn); window.removeEventListener("focus", fn); };
  }, []);
  return docs;
}

function CommonTopBar({ crumb }) {
  /* 상단 바 = 대시보드와 같은 모양(account.jsx NmTopBar). 검색에서 고르면 그 거래처·품목 수정 화면을 엽니다 */
  const pick = (r, kind) => { const code = encodeURIComponent(r.code || ""); window.location.href = (kind === "품목" ? "품목리스트.html" : "거래처등록.html") + "?edit=" + code; };
  return window.NmTopBar ? <window.NmTopBar sticky onPick={pick} /> : <header className="topbar ctb"><div className="ctb-left">{window.AccountMenu ? <window.AccountMenu /> : null}</div></header>;
}

(function injectColcfgCss(){
  if (document.getElementById("colconfig-css")) return;
  const s = document.createElement("style");
  s.id = "colconfig-css";
  s.textContent = `
/* 최근작성(마지막 저장 1건) 행 음영 — 전 화면 공통. 각 화면 CSS 보다 뒤에 적용되도록 !important */
.t-row.row-new{ box-shadow: inset 3px 0 0 var(--accent) !important; background: color-mix(in oklab, var(--accent-soft) 38%, var(--card)) !important; }
.t-row.row-new:hover{ background: color-mix(in oklab, var(--accent-soft) 48%, var(--card)) !important; }
/* ── 공통 모달 기본 스타일 (화면별 css가 없을 때의 기본값) ── */
.pick-ico{ display:inline-flex; align-items:center; justify-content:center; width:18px; height:18px; flex:0 0 auto; color:var(--ink-3,#6B6B6B); }
.pick-ico svg{ width:18px; height:18px; }
.cc-lookup-btn svg{ width:16px; height:16px; }
.sc-chips{ display:flex; align-items:center; flex-wrap:wrap; gap:6px; }
.sc-chips-k{ font:500 11.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-3,#6B6B6B); }
.sc-chip{ display:inline-flex; align-items:center; gap:6px; padding:4px 9px; border-radius:999px; background:var(--accent-soft,#EEEEEE); color:var(--accent-ink,#111111); font:400 11.5px Inter,"Noto Sans KR",sans-serif; }
.sc-chip b{ font-weight:600; opacity:.7; }
.sc-chip-clear{ padding:4px 9px; border-radius:999px; border:1px solid var(--line,rgba(17,17,17,.14)); background:transparent; color:var(--ink-2,#444444); font:400 11.5px Inter,"Noto Sans KR",sans-serif; cursor:pointer; }
.sc-chip-clear:hover{ background:var(--card-2,#FAFAFA); }
.sc-head-act{ display:flex; align-items:center; gap:8px; }
.sc-cfg-btn{ display:inline-flex; align-items:center; gap:6px; padding:7px 11px; border-radius:10px; border:1px solid var(--line,rgba(17,17,17,.12)); background:var(--card-2,#FAFAFA); color:var(--ink-2,#444444); font:500 12px Inter,"Noto Sans KR",sans-serif; cursor:pointer; white-space:nowrap; }
.sc-cfg-btn:hover{ background:#fff; }
.sc-cfg-btn.is-on{ background:var(--accent,#111111); border-color:transparent; color:#fff; }
.sc-cfg-btn.is-on .btn-kbd{ background:rgba(255,255,255,.22); color:#fff; border-color:transparent; }
.sc-body{ max-height:min(56vh,520px); overflow:auto; overscroll-behavior:contain; }
.sc-body.is-cfg .ni-grid{ gap:10px; }
.sc-cfg-item{ position:relative; padding:8px 10px 8px 34px; border:1px dashed var(--line,rgba(17,17,17,.16)); border-radius:12px; background:var(--card-2,#FAFAFA); cursor:pointer; }
.sc-cfg-item:hover{ border-color:var(--accent,#111111); }
.sc-cfg-item.is-off{ opacity:.45; }
.sc-cfg-inner{ pointer-events:none; }
.sc-chk{ position:absolute; left:10px; top:13px; width:16px; height:16px; border-radius:5px; border:1.5px solid var(--line,rgba(17,17,17,.2)); background:#fff; display:grid; place-items:center; color:#fff; }
.sc-cfg-item:not(.is-off) .sc-chk{ background:var(--accent,#111111); border-color:var(--accent,#111111); }
.sc-chk svg{ width:11px; height:11px; }
.sc-empty{ padding:22px 4px 8px; text-align:center; font:400 12.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-3,#6B6B6B); }
.modal-root{ position:fixed; inset:0; z-index:80; display:grid; place-items:center; }
.modal-scrim{ position:absolute; inset:0; background:rgba(17,17,17,.35); backdrop-filter:blur(2px); }
.modal{ position:relative; z-index:1; background:var(--card,#FFFFFF); border:1px solid var(--line,rgba(17,17,17,.12)); border-radius:18px; box-shadow:0 30px 80px -20px rgba(17,17,17,.25); max-height:90vh; display:flex; flex-direction:column; overflow:hidden; }
.modal-head{ display:flex; align-items:flex-start; justify-content:space-between; gap:14px; padding:20px 26px 14px; border-bottom:1px solid var(--line-soft,rgba(17,17,17,.06)); }
.modal-title{ margin:0; font:700 18px Inter,"Noto Sans KR",sans-serif; color:var(--ink,#111111); }
.modal-sub{ margin-top:4px; font-size:12px; color:var(--ink-3,#6B6B6B); }
.modal-close{ appearance:none; border:0; background:transparent; width:32px; height:32px; border-radius:8px; display:grid; place-items:center; color:var(--ink-3,#6B6B6B); cursor:pointer; font-size:16px; }
.modal-close:hover{ background:var(--bg-2,#EEEEEE); color:var(--ink,#111111); }
.modal-close svg{ width:20px; height:20px; }
.modal-foot{ padding:14px 26px 18px; border-top:1px solid var(--line-soft,rgba(17,17,17,.06)); background:var(--card-2,#FAFAFA); display:flex; align-items:center; justify-content:space-between; gap:14px; }
.ff-left{ display:flex; align-items:center; gap:8px; font:500 12.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-3); }
.modal .btn-ghost, .modal .btn-primary{ white-space:nowrap; }
.ff-right{ display:flex; align-items:center; gap:8px; }
.modal .btn-ghost{ appearance:none; cursor:pointer; border:1px solid var(--line,rgba(17,17,17,.12)); background:var(--card,#FFFFFF); color:var(--ink-2,#444444); font:600 13px Inter,"Noto Sans KR",sans-serif; border-radius:10px; padding:9px 16px; }
.modal .btn-ghost:hover{ background:var(--bg-2,#EEEEEE); }
.btn-kbd{ font:500 10px Inter,"Noto Sans KR",sans-serif; background:rgba(255,255,255,.22); border:1px solid rgba(255,255,255,.35); border-radius:5px; padding:1px 5px; margin-left:6px; }

.ctb{ display:flex; align-items:center; justify-content:space-between; gap:16px; }
.ctb-left{ display:flex; align-items:center; }
.ctb-left .ac-menu{ left:0; right:auto; }
.ctb-search{ display:flex; align-items:center; gap:8px; flex:1; max-width:340px; margin-left:auto; color:var(--ink-3,#8a8177); }
.ctb-search input{ border:0; outline:0; background:transparent; font:400 13.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink,#33291f); width:100%; }
.ctb-right{ display:flex; align-items:center; gap:4px; }
.ctb-sep{ width:1px; height:20px; background:var(--line,#E2E2E2); margin:0 8px; }
.ctb-ic{ position:relative; appearance:none; border:0; background:transparent; width:32px; height:32px; border-radius:8px; display:grid; place-items:center; color:var(--ink-2,#5c5245); cursor:pointer; }
.ctb-ic:hover{ background:var(--card-2,#F3F3F3); }
.ctb-ic.has-dot::after{ content:""; position:absolute; top:5px; right:6px; width:6px; height:6px; border-radius:50%; background:#E0A100; }
.ctb .user-pill{ display:flex; align-items:center; gap:8px; }

.active-view{ display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 10px 0 12px; border-radius:999px; background:var(--accent-soft); color:var(--accent-ink); border:1px solid color-mix(in oklab, var(--accent) 30%, transparent); cursor:pointer; appearance:none; }

.active-view:hover{ background:color-mix(in oklab, var(--accent) 18%, var(--accent-soft)); }

.active-view.is-none{ background:var(--card); color:var(--ink-3); border-style:dashed; }

.active-view-code{ font:600 11px Inter,"Noto Sans KR",sans-serif; }

.active-view-name{ font:600 13px Inter,"Noto Sans KR",sans-serif; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }

.active-view-caret{ display:grid; place-items:center; color:currentColor; opacity:.7; }

.active-view-caret svg{ width:14px; height:14px; }

.active-view-wrap{ position:relative; display:inline-block; }

.active-view-menu{ left:0; right:auto; }

.active-view-menu .vpm-pick{ width:100%; }

.active-view-clear{ width:100%; margin-top:4px; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 12px Inter,"Noto Sans KR",sans-serif; padding:7px; border-radius:8px; }

.active-view-clear:hover{ background:var(--card-2); color:var(--ink); }

.t-scroll{ overflow-x: auto; overflow-y: visible; }

.t-scroll .t-row{ min-width: var(--row-min, 0); }

.is-colhidden{ opacity:.4; }

.vpm{ position:relative; display:inline-block; }

.vpm-btn{ max-width:260px; }

.vpm-btn .vpm-code{ font:600 11px Inter,"Noto Sans KR",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 7px; }

.vpm-btn .vpm-name{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:120px; }

.vpm-btn.is-disabled{ opacity:.45; cursor:not-allowed; }

.vpm-btn.is-on{ border-color: color-mix(in oklab, var(--accent) 40%, var(--line)); }

.vpm-caret{ display:grid; place-items:center; margin-left:2px; color:var(--ink-3); }

.vpm-caret svg{ width:15px; height:15px; }

.vpm-scrim{ position:fixed; inset:0; z-index:59; }

.vpm-menu{ position:absolute; top:calc(100% + 6px); right:0; z-index:60; width:300px; background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.3); padding:6px; }

.vpm-menu-h{ font:600 10.5px Inter,"Noto Sans KR",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); padding:6px 8px 4px; }

.vpm-list{ display:flex; flex-direction:column; gap:1px; max-height:280px; overflow-y:auto; }

.vpm-empty{ font-size:12.5px; color:var(--ink-3); text-align:center; padding:16px 8px; line-height:1.6; }

.vpm-item{ display:flex; align-items:center; gap:2px; border-radius:8px; padding:2px; }

.vpm-item.is-on{ background:var(--accent-soft); }

.vpm-item:hover{ background:var(--card-2); }

.vpm-pick{ flex:1; min-width:0; appearance:none; cursor:pointer; border:0; background:transparent; display:flex; align-items:center; gap:8px; padding:6px 6px; text-align:left; }

.vpm-pick .vpm-code{ flex:none; font:600 11px Inter,"Noto Sans KR",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 7px; }

.vpm-item.is-on .vpm-pick .vpm-code{ background:var(--card); }

.vpm-pick .vpm-name{ flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; color:var(--ink); }

.vpm-dot{ width:6px; height:6px; border-radius:50%; background:var(--accent); flex:none; }

.vpm-mini{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 11px Inter,"Noto Sans KR",sans-serif; padding:4px 6px; border-radius:6px; flex:none; }

.vpm-mini:hover{ background:var(--bg-2); color:var(--ink); }

.vpm-mini.vpm-del{ width:24px; display:grid; place-items:center; }

.vpm-mini.vpm-del:hover{ background:var(--bad); color:#fff; }

.vpm-mini.vpm-del svg{ width:12px; height:12px; }

.vpm-new{ width:100%; margin-top:4px; appearance:none; cursor:pointer; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:transparent; color:var(--accent-ink); font:600 12.5px Inter,"Noto Sans KR",sans-serif; padding:8px; border-radius:9px; }

.vpm-new:hover{ background:var(--accent-soft); }

.toast-host{ position:fixed; left:50%; bottom:100px; transform:translateX(-50%); z-index:200; display:flex; flex-direction:column; gap:8px; align-items:center; pointer-events:none; }
@media (max-width:760px){ .toast-host{ bottom:calc(110px + env(safe-area-inset-bottom, 0px)) !important; } .toast{ white-space:nowrap; max-width:calc(100vw - 32px); } }

.toast{ display:flex; align-items:center; gap:9px; background:var(--ink); color:#fff; font:500 13.5px Inter,"Noto Sans KR",sans-serif; padding:11px 18px; border-radius:999px; box-shadow:0 12px 32px -8px rgba(17,17,17,.45); opacity:0; transform:translateY(12px); transition:opacity .24s, transform .24s; max-width:80vw; }

.toast.is-in{ opacity:1; transform:translateY(0); }

.toast-ic{ display:grid; place-items:center; width:19px; height:19px; border-radius:50%; font-size:12px; flex:none; }

.toast-ok .toast-ic{ background:var(--ok, #1F8A5B); color:#fff; }

.toast-info .toast-ic{ background:var(--accent); color:#fff; }

.modal-confirm{ width:min(440px,94vw); max-width:none; }

.confirm-body{ padding:26px 26px 8px; }

.confirm-title{ margin:0 0 8px; font:700 17px Inter,"Noto Sans KR",sans-serif; color:var(--ink); }

.confirm-msg{ margin:0; font-size:13.5px; line-height:1.65; color:var(--ink-2); word-break:keep-all; }

.btn-primary.btn-danger{ background:var(--bad); border-color:var(--bad); color:#fff !important; }
.user-co{ display:inline-block; margin-right:6px; padding:1px 7px; border-radius:6px; background:var(--card-2,#F3F3F3); color:var(--ink-2); font-size:11px; font-weight:600; max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; vertical-align:middle; }
.nm-doclist{ padding:6px 22px 10px; max-height:56vh; overflow:auto; display:flex; flex-direction:column; gap:4px; }
.nm-doclist-h,.nm-doclist-row{ display:grid; grid-template-columns:52px 110px 96px minmax(0,1fr) minmax(0,1.4fr) 64px; gap:10px; align-items:center; padding:8px 10px; font-size:12.5px; }
.nm-doclist-h{ color:var(--ink-3); font-size:11px; letter-spacing:0; border-bottom:1px solid var(--line-soft,rgba(17,17,17,.08)); }
.nm-doclist-row{ appearance:none; border:1px solid transparent; background:var(--card-2,#FAFAFA); border-radius:10px; cursor:pointer; text-align:left; color:var(--ink); font:inherit; }
.nm-doclist-row:hover{ border-color:var(--accent); background:#fff; }
.nm-doclist-row > span{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.nm-doc-kind{ font:700 11px Inter,"Noto Sans KR",sans-serif; padding:2px 8px; border-radius:999px; text-align:center; background:var(--ink); color:#fff; }
.nm-doc-kind.k-매출{ background:var(--accent); } .nm-doc-kind.k-조정{ background:var(--ink-3); }
.btn-primary.btn-danger *{ color:#fff; }

.btn-primary.btn-danger:hover{ filter:brightness(.94); }

.modal-addcol{ width: min(680px, 96vw); max-width:none; }

.addcol-cols{ display:flex; align-items:stretch; }

.addcol-cols .ni-body{ flex:1; min-width:0; }

.addcol-existing{ width:220px; flex:none; border-left:1px solid var(--line-soft); background:var(--card-2); padding:16px 14px; display:flex; flex-direction:column; gap:8px; overflow-y:auto; }

.ae-h{ font:600 10.5px Inter,"Noto Sans KR",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }

.ae-empty{ font-size:12.5px; color:var(--ink-3); padding:8px 0; }

.ae-list{ display:flex; flex-direction:column; gap:6px; }

.ae-item{ display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:7px; padding:7px 9px; background:var(--card); border:1px solid var(--line); border-radius:9px; }

.ae-item.is-cur{ border-color:var(--accent); background:var(--accent-soft); }

.ae-code{ font:600 10px Inter,"Noto Sans KR",sans-serif; color:var(--accent-ink); background:var(--accent-soft); border-radius:999px; padding:1px 6px; white-space:nowrap; }

.ae-item.is-cur .ae-code{ background:var(--card); }

.ae-name{ font-size:12.5px; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }

.ae-type{ font-size:10.5px; color:var(--ink-3); white-space:nowrap; }

@media (max-width: 600px){ .addcol-cols{ flex-direction:column; } .addcol-existing{ width:auto; border-left:0; border-top:1px solid var(--line-soft); max-height:160px; } }

.addcol-code-badge{ display:inline-flex; align-items:center; flex-wrap:wrap; white-space:nowrap; font-family:Inter,"Noto Sans KR",sans-serif; font-size:11px; font-weight:600; color:var(--accent-ink); background:var(--accent-soft); padding:3px 10px; border-radius:999px; margin-bottom:8px; }

.addcol-slot-tag{ display:inline-block; white-space:nowrap; margin-left:8px; padding:2px 7px; border-radius:5px; background:rgba(0,0,0,.06); color:var(--ink-3); font-size:10.5px; }
.modal-title-input{ display:block; width:100%; appearance:none; border:0; border-bottom:1.5px solid var(--line); background:transparent; outline:none; font-family:Inter,"Noto Sans KR",sans-serif; font-weight:700; font-size:20px; letter-spacing:-.015em; color:var(--ink); padding:2px 0 5px; }

.modal-title-input:focus{ border-bottom-color:var(--accent); }

.modal-title-input::placeholder{ color:var(--ink-3); font-weight:400; }

.modal-sub{ font-size: 12.5px; color: var(--ink-3); margin-top: 4px; font-family:Inter,"Noto Sans KR",sans-serif; }

.cfg-hint{ padding:8px 12px; margin-bottom:6px; background:color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border:1px solid color-mix(in oklab, var(--accent) 25%, transparent); border-radius:9px; font-size:12px; color:var(--accent-ink); display:flex; align-items:center; flex-wrap:wrap; gap:6px; }

.cfg-hint-txt{ flex:1; min-width:200px; }

.cfg-hidden{ display:inline-flex; align-items:center; flex-wrap:wrap; gap:5px; }

.cfg-hidden-lb{ font:600 10.5px Inter,"Noto Sans KR",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }

.cfg-hidden-chip{ appearance:none; cursor:pointer; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:var(--card); color:var(--accent-ink); font:600 11.5px Inter,"Noto Sans KR",sans-serif; padding:3px 9px; border-radius:999px; }

.cfg-hidden-chip:hover{ background:var(--accent-soft); }

.cfg-reset{ appearance:none; cursor:pointer; margin-left:auto; border:1px solid var(--accent); background:var(--card); color:var(--accent-ink); font:600 11px Inter,"Noto Sans KR",sans-serif; padding:3px 10px; border-radius:999px; }

.cfg-reset:hover{ background:var(--accent); color:#fff; }

.cfg-reset svg{ width:12px; height:12px; vertical-align:-1px; }

.cfg-addchips{ display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap; margin-left:10px; }

.cfg-addchips-lbl{ font:600 10.5px Inter,"Noto Sans KR",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }

.colpop-scrim{ position:fixed; inset:0; z-index:45; }

.colpop{ position:absolute; top:42px; left:50%; transform:translateX(-50%); z-index:46; max-width:calc(100% - 12px); background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 16px 40px -12px rgba(17,17,17,.28); padding:6px; min-width:180px; display:flex; flex-direction:column; gap:2px; }

.colpop-head{ font-size:11px; letter-spacing:0; color:var(--ink-3); font-family:Inter,"Noto Sans KR",sans-serif; padding:6px 10px 4px; display:flex; align-items:center; gap:6px; }

.colpop-sw{ width:12px; height:12px; border-radius:3px; background:var(--accent); border:1px solid var(--accent-ink); flex:none; }

.colpop-set{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:var(--accent-soft); color:var(--accent-ink); font-weight:600; font-size:11px; padding:3px 10px; border-radius:999px; }

.colpop-set:hover{ background:var(--accent); color:#fff; }

.colpop-item{ appearance:none; cursor:pointer; border:0; background:transparent; text-align:left; color:var(--ink); font:500 13px Inter,"Noto Sans KR",sans-serif; padding:9px 12px; border-radius:8px; display:flex; align-items:center; gap:8px; }

.colpop-item svg{ width:15px; height:15px; }

.colpop-item:hover{ background:var(--card-2); }

.colpop-danger{ color:var(--bad); }

.colpop-sub{ font-size:10.5px; letter-spacing:0; color:var(--ink-3); font-family:Inter,"Noto Sans KR",sans-serif; padding:7px 12px 2px; }

.colpop-plus{ color:var(--accent); font-weight:700; margin-right:7px; }

.colpop-reset-item{ color:var(--ink-2); border-top:1px solid var(--line-soft); margin-top:2px; }

.colpop-reset-item svg{ width:13px; height:13px; margin-right:2px; }

.colpop-danger:hover{ background:color-mix(in oklab, var(--bad) 10%, var(--card)); }

.addcol-main{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12.5px Inter,"Noto Sans KR",sans-serif; padding:7px 14px; border-radius:9px; display:inline-flex; align-items:center; gap:5px; transition:all .12s; }

.addcol-main svg{ width:14px; height:14px; }

.addcol-main:hover{ border-color:var(--accent); color:var(--accent-ink); background:color-mix(in oklab, var(--accent-soft) 30%, transparent); }

.addcol-tools{ display:flex; align-items:center; gap:10px; }

.addcol-link{ appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 12px Inter,"Noto Sans KR",sans-serif; padding:0; transition:color .12s; }

.addcol-link:hover{ color:var(--accent-ink); }

.addcol-link-muted:hover{ color:var(--bad); }

.addcol-sep{ width:1px; height:11px; background:var(--line); }

.field-chips{ display:flex; flex-wrap:wrap; gap:8px; }
.slotpick{ position:absolute; top:calc(100% + 6px); left:0; right:0; z-index:60; background:var(--card); border:1px solid var(--line); border-radius:12px; box-shadow:0 18px 44px rgba(0,0,0,.16); padding:12px; max-height:300px; overflow-y:auto; display:flex; flex-direction:column; gap:8px; }
.slotpick-grp{ font:600 11.5px Inter,"Noto Sans KR",sans-serif; letter-spacing:0; color:var(--ink-3); text-transform:uppercase; margin-top:2px; }
.pickrow{ appearance:none; width:100%; display:flex; align-items:center; justify-content:space-between; gap:10px; background:transparent; border:0; border-top:1px solid var(--line-soft); padding:10px 12px; font:500 13.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink); cursor:pointer; text-align:left; }
.pickrow.is-on{ background:var(--accent-soft); font-weight:600; }
.pk-allchk{ appearance:none; cursor:pointer; display:inline-flex; align-items:center; gap:5px; border:1px solid var(--line); background:var(--card); color:var(--ink-2); font:600 10.5px Inter,"Noto Sans KR",sans-serif; padding:3px 7px; border-radius:999px; text-transform:none; letter-spacing:0; }
.pk-allchk:hover{ border-color:var(--accent); color:var(--accent-ink); }
.pickrow:hover:not(:disabled){ background:var(--accent-soft); }

.field-chip{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink); font:500 13px Inter,"Noto Sans KR",sans-serif; padding:8px 14px; border-radius:999px; transition:all .12s; }

.field-chip:hover{ border-color:var(--accent); background:var(--accent-soft); }
.fx-tool{ margin-top:8px; display:flex; flex-direction:column; gap:6px; padding:8px; background:var(--card-2); border:1px solid var(--line-soft); border-radius:9px; }
.fx-row{ display:flex; flex-wrap:wrap; gap:5px; }
.fx-chip{ appearance:none; cursor:pointer; border:1px solid color-mix(in oklab, var(--accent) 35%, var(--line)); background:var(--card); color:var(--accent-ink); font:600 12px Inter,"Noto Sans KR",sans-serif; padding:5px 10px; border-radius:7px; }
.fx-chip:hover{ background:var(--accent-soft); }
.fx-op{ appearance:none; cursor:pointer; width:32px; height:30px; display:grid; place-items:center; border:1px solid var(--line); background:var(--card); color:var(--ink); font:700 14px Inter,"Noto Sans KR",sans-serif; border-radius:7px; }
.fx-op:hover{ border-color:var(--accent); color:var(--accent-ink); }
.fx-op.fx-clear{ width:auto; padding:0 10px; font:500 12px Inter,"Noto Sans KR",sans-serif; color:var(--ink-3); }
.fx-hint{ font-size:11px; color:var(--ink-3); }
.cc-lookup{ position:relative; display:flex; align-items:center; }
.cc-lookup .fld-input{ padding-right:64px; }
.cc-lookup-btn svg{ width:16px; height:16px; }
.cc-lookup-btn{ position:absolute; right:6px; width:26px; height:26px; display:flex; align-items:center; justify-content:center; border:1px solid var(--line); background:#fff; border-radius:6px; color:var(--ink-3); cursor:pointer; }
.cc-lookup-btn:hover{ border-color:var(--accent); color:var(--accent); }
.cc-lookup-clear{ position:absolute; right:38px; width:20px; height:20px; display:flex; align-items:center; justify-content:center; border:0; background:transparent; color:var(--ink-3); font-size:15px; cursor:pointer; }
.cc-lookup-clear:hover{ color:var(--bad); }
.cc-lookup-scrim{ position:fixed; inset:0; z-index:110; }
.cc-acc-pop{ position:absolute; top:100%; left:0; right:0; z-index:120; margin-top:4px; background:#fff; border:1px solid var(--line); border-radius:8px; box-shadow:0 8px 24px rgba(0,0,0,.14); padding:6px; display:flex; flex-direction:column; gap:4px; }
.cc-acc-q{ border:1px solid var(--line); border-radius:6px; padding:6px 9px; font:400 13px Inter,"Noto Sans KR",sans-serif; outline:0; }
.cc-acc-q:focus{ border-color:var(--accent); }
.cc-acc-list{ max-height:190px; overflow-y:auto; display:flex; flex-direction:column; gap:1px; }
.cc-acc-item{ appearance:none; border:0; background:transparent; text-align:left; padding:6px 9px; border-radius:6px; font:400 13px Inter,"Noto Sans KR",sans-serif; color:var(--ink); cursor:pointer; display:flex; align-items:center; gap:10px; }
.cc-acc-item:hover{ background:var(--card-2); color:var(--accent-ink); }
.cc-acc-code{ font:500 11.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-3); flex:none; width:34px; }
.cc-pick-root{ position:fixed; inset:0; z-index:140; display:grid; place-items:center; background:rgba(17,17,17,.32); padding:24px; }
/* ── 공통 코드도움 팝업 (useCcLookup UI) — 화면별 .pick-* 정의가 없을 때의 기본값 ── */
.cc-codechip{ flex:none; margin-left:6px; margin-right:34px; padding:1px 6px; border-radius:6px; background:var(--accent-soft,#EEEEEE); color:var(--accent-ink,#111111); font-family:Inter,"Noto Sans KR",sans-serif; font-size:10.5px; font-weight:600; white-space:nowrap; }
.cc-sug{ position:fixed; z-index:120; background:#fff; border:1px solid var(--line); border-radius:8px; box-shadow:0 8px 24px rgba(0,0,0,.12); max-height:220px; overflow-y:auto; display:flex; flex-direction:column; padding:4px; }
.cc-sug-item{ text-align:left; padding:7px 10px; border:0; background:none; border-radius:6px; font-size:13px; color:var(--ink); cursor:pointer; }
.cc-sug-item:hover{ background:var(--card-2); }
.pick-root{ position:fixed; inset:0; z-index:130; display:grid; place-items:center; padding:24px; }
.pick-scrim{ position:absolute; inset:0; background:rgba(20,22,26,.5); backdrop-filter:blur(3px); }
.pick-box{ position:relative; width:min(560px,100%); max-height:70vh; background:#fff; border:1px solid var(--line); border-radius:16px; box-shadow:0 40px 80px -20px rgba(20,22,26,.4); display:flex; flex-direction:column; overflow:hidden; }
.pick-head{ display:flex; align-items:center; justify-content:space-between; padding:16px 20px 12px; border-bottom:1px solid var(--line); }
.pick-head h3{ font-size:17px; font-weight:700; margin:0; color:var(--ink); }
.pick-search{ display:flex; align-items:center; gap:10px; padding:12px 20px; border-bottom:1px solid var(--line); }
.pick-search input{ flex:1; border:0; outline:0; background:transparent; font-size:15px; color:var(--ink); }
.pick-table{ display:flex; flex-direction:column; overflow:hidden; flex:1; min-height:0; }
.pick-trow{ display:grid; align-items:center; gap:10px; padding:10px 18px; }
.pick-thead{ background:var(--card-2); border-bottom:1px solid var(--line); font-size:11px; letter-spacing:0; color:var(--ink-3); }
.pick-tbody{ overflow-y:auto; flex:1; }
.pick-opt{ appearance:none; cursor:pointer; border:0; background:transparent; width:100%; text-align:left; border-bottom:1px solid var(--line); font-size:13.5px; color:var(--ink-2); }
.pick-opt:hover{ background:var(--card-2); }
.pick-empty{ padding:30px; text-align:center; color:var(--ink-3); font-size:13.5px; }
.pk-cell{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.pk-cell.is-strong{ font-weight:600; color:var(--ink); }
.pick-foot{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:10px 20px; border-top:1px solid var(--line); background:var(--card-2); }
.pick-foot-cnt{ font-size:11.5px; color:var(--ink-3); }
.pick-new{ appearance:none; cursor:pointer; border:0; background:var(--accent); color:#fff; font-size:13px; font-weight:600; padding:8px 16px; border-radius:9px; }
.cc-pick{ width:min(460px,100%); max-height:70vh; background:var(--card); border:1px solid var(--line); border-radius:14px; box-shadow:0 30px 80px -20px rgba(17,17,17,.35); display:flex; flex-direction:column; gap:8px; padding:14px; }
.cc-pick-head{ display:flex; align-items:center; justify-content:space-between; }
.cc-pick-title{ font:700 15px Inter,"Noto Sans KR",sans-serif; color:var(--ink); }
.cc-pick-grid{ display:grid; grid-template-columns:70px 1fr; gap:10px; align-items:center; }
.cc-pick-h{ font:600 11px Inter,"Noto Sans KR",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); padding:4px 10px; border-bottom:1px solid var(--line-soft); }
.cc-pick-list{ overflow-y:auto; display:flex; flex-direction:column; gap:1px; }
.cc-pick-row{ appearance:none; border:0; background:transparent; text-align:left; padding:8px 10px; border-radius:7px; font:400 13.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink); cursor:pointer; }
.cc-pick-row:hover{ background:var(--accent-soft); color:var(--accent-ink); }

.field-chip.is-on{ background:var(--accent); color:#fff; border-color:transparent; }

.addcol-divider{ display:flex; align-items:center; gap:12px; margin:18px 0 6px; color:var(--ink-3); font-size:12px; }

.addcol-divider::before, .addcol-divider::after{ content:""; flex:1; height:1px; background:var(--line); }

.modal-sub b{ color: var(--ink); font-weight: 600; }
.table-card{ position: relative; }
.content.is-cfg-mode{ background: color-mix(in oklab, var(--accent-soft) 22%, var(--bg, #F6F6F6)); transition: background .2s; }
.main{ transition: background .25s; }
.main:has(> .content.is-cfg-mode){ background: color-mix(in oklab, var(--accent) 9%, var(--bg)); box-shadow: inset 0 0 0 3px color-mix(in oklab, var(--accent) 32%, transparent); }
.modal-entry:has(.entry-grid.is-cfg){ background: color-mix(in oklab, var(--accent) 7%, var(--card)); box-shadow: 0 0 0 3px color-mix(in oklab, var(--accent) 30%, transparent), 0 24px 60px rgba(15,23,42,.22); }
.entry-grid .fld{ position:relative; }
.fld-menu{ position:absolute; top:100%; left:0; z-index:60; background:var(--card); border:1px solid var(--line); border-radius:10px; box-shadow:0 12px 26px rgba(15,23,42,.14); padding:4px; display:flex; flex-direction:column; min-width:124px; }
.fld-menu button{ appearance:none; background:transparent; border:0; text-align:left; padding:7px 10px; border-radius:7px; font:500 12.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink); cursor:pointer; white-space:nowrap; }
.fld-menu button:hover{ background:color-mix(in oklab, var(--accent) 12%, transparent); }
.fld-menu button.is-danger{ color:var(--bad); }
.gm-hid{ grid-column:1 / -1; display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
.gm-hid-lbl{ font:600 11.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-3); }
.gm-chip{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; color:var(--ink-2); font:500 12px Inter,"Noto Sans KR",sans-serif; border-radius:999px; padding:3px 10px; }
.gm-chip:hover{ border-color:var(--accent); color:var(--accent-ink); }
.is-on-cfg{ border-color: color-mix(in oklab, var(--accent) 55%, var(--line)) !important; color: var(--accent-ink) !important; background: var(--accent-soft) !important; }
.th-drag{ cursor: grab; user-select: none; position: relative; }
.th-drag:active{ cursor: grabbing; }
.th-drag:hover{ background: color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border-radius: 6px; }
.th-drag.is-cfg{ background: color-mix(in oklab, var(--accent-soft) 45%, var(--card-2)); position: relative; }
.th-resize{ position: absolute; right: -6px; top: 0; bottom: 0; width: 12px; cursor: col-resize; z-index: 3; }
.th-resize::after{ content: ""; position: absolute; right: 5px; top: 4px; bottom: 4px; width: 2px; background: transparent; border-radius: 2px; }
.th-resize:hover::after{ background: var(--accent); }
.cfg-hint{ position: relative; z-index: 4; padding: 9px 13px; margin-bottom: 10px; display:flex; align-items:center; gap:10px; background: color-mix(in oklab, var(--accent-soft) 40%, var(--card-2)); border: 1px solid color-mix(in oklab, var(--accent) 25%, transparent); border-radius: 10px; font-size: 12.5px; color: var(--ink-2); line-height: 1.5; }
.cfg-reset{ appearance:none; cursor:pointer; margin-left:auto; white-space:nowrap; border:1px solid var(--accent); background:var(--card); color:var(--accent-ink); font:600 11px Inter,"Noto Sans KR",sans-serif; padding:4px 10px; border-radius:999px; }
.cfg-reset:hover{ background:var(--accent); color:#fff; }
.table-card.is-cfg-mode{ background: color-mix(in oklab, var(--accent-soft) 20%, var(--card)); transition: background .2s; }
.pfp-group{ margin-bottom:14px; }
.pfp-cat{ font:600 10.5px Inter,"Noto Sans KR",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); margin-bottom:7px; }
.pfp-chips{ display:flex; flex-wrap:wrap; gap:8px; }
.rs-cfg-add{ appearance:none; cursor:pointer; width:100%; border:1px dashed color-mix(in oklab, var(--accent) 45%, var(--line)); background:transparent; color:var(--accent-ink); font:600 12px Inter,"Noto Sans KR",sans-serif; padding:8px; border-radius:9px; }
.rs-cfg-add:hover{ background:var(--accent-soft); }
.rs-info{ display:flex; flex-direction:column; gap:1px; padding:8px 6px; }
.rs-info-row{ display:flex; align-items:center; gap:8px; padding:7px 10px; border-radius:8px; }
.rs-info-row:hover{ background:var(--card-2); }
.rs-info-k{ flex:none; width:74px; font-size:11.5px; color:var(--ink-3); }
.rs-info-v{ flex:1; min-width:0; font-size:13px; color:var(--ink); font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.rs-info-rm{ flex:none; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:20px; height:20px; display:grid; place-items:center; border-radius:5px; }
.rs-info-rm:hover{ background:var(--bad); color:#fff; }
.rs-info-rm svg{ width:11px; height:11px; }
.rs-sec-h{ padding:9px 14px 4px; font:600 10.5px Inter,"Noto Sans KR",sans-serif; letter-spacing:0; text-transform:uppercase; color:var(--ink-3); }
.rs-panels{ display:flex; flex-direction:row; flex-wrap:nowrap; align-items:flex-start; gap:8px; padding:8px; overflow-x:auto; }
.rs-col{ width:210px; flex:none; position:relative; }
.rs-col-rz{ position:absolute; top:0; right:-3px; bottom:0; width:8px; cursor:col-resize; z-index:5; }
.modal-entry .entry-main > .eltab{ min-width:360px; }
.modal-entry .entry-main > .pz-right{ min-width:0; flex-shrink:1; }
.modal-entry .entry-main > .pz-right > .rs-col{ flex-shrink:1; min-width:140px; }
.rs-wg-more{ appearance:none; border:0; background:transparent; width:24px; height:22px; border-radius:6px; color:var(--ink-3); font:700 14px/1 Inter,sans-serif; cursor:pointer; flex:none; }
.rs-wg-more:hover{ background:var(--bg-2); color:var(--ink); }
.rs-col-rzh{ position:absolute; left:0; right:0; bottom:-3px; height:8px; cursor:row-resize; z-index:5; }
.rs-col-rzc{ position:absolute; right:-4px; bottom:-4px; width:14px; height:14px; cursor:nwse-resize; z-index:6; }
.rs-col-rzc::after{ content:""; position:absolute; right:5px; bottom:5px; width:7px; height:7px; border-right:2px solid var(--ink-3); border-bottom:2px solid var(--ink-3); border-radius:0 0 2px 0; }
.recside.rs-col[style*="height"]{ display:flex; flex-direction:column; }
.recside.rs-col[style*="height"] > .rs-col-body{ flex:1; min-height:0; overflow:auto; }
.rs-col-rz:hover{ background:color-mix(in oklab, var(--accent) 40%, transparent); }
.rs-col-h{ display:flex; align-items:center; gap:6px; padding:9px 11px; background:var(--card-2); border-bottom:1px solid var(--line-soft); cursor:grab; }
.rs-col-h:active{ cursor:grabbing; }
.rs-col-body{ flex:1; overflow-y:auto; padding:4px 2px; }
.rs-col-title{ font-size:14px !important; }
.rs-col-add{ width:150px !important; border-style:dashed !important; border-color:color-mix(in oklab, var(--accent) 35%, var(--line)) !important; display:grid !important; place-items:center; background:transparent !important; }
.rs-col-add .rs-add-panel{ width:auto; min-height:0; border:0 !important; background:transparent; color:var(--accent-ink); }
.rs-stack{ display:flex; flex-direction:row; align-items:stretch; gap:12px; flex:none; overflow-x:auto; max-width:560px; }
.pz{ display:flex; flex-direction:row; align-items:stretch; gap:12px; }
.pz-right{ flex:none; }
.pz-top, .pz-bottom{ flex-wrap:wrap; }
.pz-top:empty, .pz-bottom:empty{ display:none; }
.pz-hint{ min-width:150px; border:1px dashed color-mix(in oklab, var(--accent) 35%, var(--line)); border-radius:12px; display:grid; place-items:center; padding:14px; font-size:11.5px; color:var(--ink-3); text-align:center; }
.entry-zones-top{ margin-bottom:12px; }
.entry-zones-bottom{ margin-top:12px; }
body:not(.nm-wg-drag) .pz-hint{ display:none; }
.pz-hint{ min-height:44px; }
.rs-panel-grip{ color:var(--ink-3); font-size:13px; letter-spacing:-1px; }
.rs-panel-t{ flex:1; min-width:0; font:600 12.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.rs-panel-name{ appearance:none; border:0; background:transparent; cursor:pointer; display:flex; align-items:center; gap:4px; text-align:left; }
.rs-panel-name:hover{ color:var(--accent-ink); }
.rs-panel-caret{ display:grid; place-items:center; color:var(--ink-3); flex:none; }
.rs-panel-caret svg{ width:13px; height:13px; }
.rs-panel-mini{ flex:none; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); font:500 11px Inter,"Noto Sans KR",sans-serif; padding:3px 6px; border-radius:6px; }
.rs-panel-mini:hover{ background:var(--bg-2); color:var(--ink); }
.rs-panel-mini.rs-panel-del{ width:22px; display:grid; place-items:center; }
.rs-panel-mini.rs-panel-del:hover{ background:var(--bad); color:#fff; }
.rs-panel-mini.rs-panel-del svg{ width:11px; height:11px; }
.rs-panel-empty{ padding:12px; font-size:12px; color:var(--ink-3); text-align:center; }
.rs-add-panel{ flex:0 0 auto; border-style:dashed !important; border-color: color-mix(in oklab, var(--accent) 35%, var(--line)) !important; }
.modal-head-drag{ cursor: move; user-select: none; }
.modal{ position: relative; }
.entry-resize{ position:absolute; top:0; right:-7px; width:16px; height:100%; cursor:ew-resize; z-index:30; display:flex; align-items:center; justify-content:center; }
.entry-resize::after{ content:""; width:4px; height:54px; border-radius:999px; background:var(--line); transition:background .15s; }
.entry-resize:hover::after{ background:var(--accent); }
.modal-head-drag button, .modal-head-drag input, .modal-head-drag kbd{ cursor: auto; }
.win-tools{ display:flex; align-items:center; gap:4px; }
.win-tool{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); color:var(--ink-2); width:30px; height:30px; border-radius:8px; display:grid; place-items:center; font-size:14px; line-height:1; }
.win-tool:hover{ background:var(--card-2); color:var(--ink); border-color:color-mix(in oklab, var(--accent) 40%, var(--line)); }
.win-tool:active{ background:var(--accent-soft); }
.win-tool.is-on{ background:var(--accent); color:#fff; border-color:transparent; }
.win-tool.is-on:hover{ background:var(--accent); color:#fff; }
.enter-cfg{ display:flex; align-items:center; flex-wrap:wrap; gap:8px; padding:8px 12px; margin-bottom:8px; background:var(--card-2); border:1px solid var(--line-soft); border-radius:10px; }
.enter-cfg-lbl{ font:600 12px Inter,"Noto Sans KR",sans-serif; color:var(--ink-2); }
.enter-chips{ display:flex; flex-wrap:wrap; gap:6px; }
.enter-chip{ display:inline-flex; align-items:center; gap:6px; cursor:grab; user-select:none; background:var(--card); border:1px solid color-mix(in oklab, var(--accent) 30%, var(--line)); border-radius:999px; padding:4px 11px 4px 5px; font:600 12px Inter,"Noto Sans KR",sans-serif; color:var(--ink); }
.enter-chip:active{ cursor:grabbing; }
.enter-chip .enter-num{ display:grid; place-items:center; width:17px; height:17px; border-radius:50%; background:var(--accent); color:#fff; font:700 10.5px Inter,"Noto Sans KR",sans-serif; }
.enter-cfg-hint{ font-size:11px; color:var(--ink-3); }
.cfs-rows{ display:flex; flex-direction:column; gap:8px; margin-top:6px; }
.cfs-row{ appearance:none; cursor:pointer; text-align:left; display:flex; align-items:center; gap:11px; padding:11px 13px; border:1px solid var(--line); border-radius:11px; background:var(--card); }
.cfs-row:hover{ background:var(--card-2); }
.cfs-row.is-on{ border-color:var(--accent); background:var(--accent-soft); }
.cfs-check{ flex:none; width:20px; height:20px; border-radius:6px; border:1.5px solid var(--line); display:grid; place-items:center; color:#fff; background:var(--card); }
.cfs-row.is-on .cfs-check{ background:var(--accent); border-color:var(--accent); }
.cfs-check svg{ width:13px; height:13px; }
.cfs-txt{ display:flex; flex-direction:column; gap:1px; }
.cfs-txt b{ font-size:13.5px; font-weight:600; color:var(--ink); }
.cfs-txt span{ font-size:11.5px; color:var(--ink-3); }
.el-req-empty{ background: color-mix(in oklab, var(--bad, #d64545) 10%, transparent) !important; box-shadow: inset 0 0 0 1.5px color-mix(in oklab, var(--bad, #d64545) 50%, transparent) !important; }
.el-locked{ background: color-mix(in oklab, var(--ink, #111111) 5%, transparent) !important; color: var(--ink-3) !important; cursor: not-allowed; }`;
  document.head.appendChild(s);
})();

/* ─────────────────────────────────────────────
   공통 핫키 체계
   F2  신규
   F3  품목·항목 코드도움
   F4  거래처 코드도움
   F8  저장
   F9  조건 검색
   F10 화면 설정
   ESC 닫기 (설정 중이면 설정만 닫힘)
   ※ F6·F7 은 화면별 특수 기능에 배정
   ───────────────────────────────────────────── */
const HOTKEYS = [
  { k: "F2",  label: "신규" },
  { k: "F3",  label: "품목 코드도움" },
  { k: "F4",  label: "거래처 코드도움" },
  { k: "F8",  label: "저장" },
  { k: "F9",  label: "조건 검색" },
  { k: "F10", label: "화면 설정" },
  { k: "ESC", label: "닫기" },
];
function useHotkeys(map) {
  useEffect(() => {
    const fn = (e) => {
      const h = map[e.key];
      if (!h) return;
      if (document.querySelector(".modal-root")) return;
      e.preventDefault();
      h();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  });
}
function HotkeyBar({ extra = [] }) {
  return (
    <div className="hk-bar">
      {[...HOTKEYS, ...extra].map(h => (
        <span key={h.k} className="hk-item"><kbd className="hk-key">{h.k}</kbd>{h.label}</span>
      ))}
    </div>
  );
}
const CC_HOTKEY_CSS = `
.hk-bar{ display:flex; align-items:center; gap:14px; flex-wrap:wrap; padding:8px 2px 0; }
.hk-item{ display:inline-flex; align-items:center; gap:5px; font:400 11.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-3); }
.hk-key{ font:600 10.5px Inter,"Noto Sans KR",sans-serif; background:var(--card-2); border:1px solid var(--line); border-bottom-width:2px; border-radius:4px; padding:1px 5px; color:var(--ink-2); }
`;


/* ─────────────────────────────────────────────
   공통 코드도움(검색형) — 거래처/품목 입력화면 공용
   ───────────────────────────────────────────── */
const CODE_FLD_DEFAULT = { code: { fmt: "auto", autoPat: "00001", maxLen: 5 } };
/* 코드가 비었을 때 다음 번호 — 입력화면 [설정]의 코드 형식(자동번호 패턴·자릿수)을 따름 */
function nmNextCode(metaKey, used) {
  let m = {}; try { m = (JSON.parse(localStorage.getItem(metaKey)) || {}).code || {}; } catch (e) {}
  m = { ...CODE_FLD_DEFAULT.code, ...m };
  return nextAutoCode(m.fmt === "auto" ? m.autoPat : "", (used || []).map(String), m.maxLen || 5);
}
/* ★ 전표 번호: 메뉴 글자-거래일자(YYYYMMDD)-그날 순번  예) a-20260101-1
   서버 모드 = 서버 번호표(nm_vno_take)에서 받음 → 여러 기기가 동시에 만들어도 안 겹침. 서버가 안 되면 이 기기 목록의 그날 가장 큰 순번 + 1
   옛 번호(S-26-001 등)는 그대로 둠 */
const NM_VNO = { "매출": "a", "매입": "b", "입출금": "c", "세금": "d", "조정": "e", "활동": "f" };
function nmVnoDay(date) { const d = String(date || "").replace(/\D/g, "").slice(0, 8); if (d.length === 8) return d; const t = new Date(Date.now() - new Date().getTimezoneOffset() * 60000); return t.toISOString().slice(0, 10).replace(/-/g, ""); }
function nmVnoMax(prefix, day, list) { const re = new RegExp("^" + prefix + "-" + day + "-(\\d+)$"); return (list || []).reduce((m, x) => { const r = re.exec(String((x && (x.id || x.code)) || "")); return r ? Math.max(m, Number(r[1])) : m; }, 0); }
async function nmVnoTake(kind, date, count, list) {
  const p = NM_VNO[kind] || "z", day = nmVnoDay(date), n = Math.max(1, count || 1), lm = nmVnoMax(p, day, list);
  let start = 0;
  try {
    const A = window.nmAuth; let ses = null; try { ses = JSON.parse(localStorage.getItem("nonamed.session.v1")); } catch (e) {}
    const cid = ses && ses.companyId && ses.companyId !== "tpl" ? ses.companyId : "";
    if (A && A.on && A.sb && cid) { const r = await A.sb.rpc("nm_vno_take", { p_cid: cid, p_prefix: p, p_day: day, p_count: n, p_min: lm }); if (r && !r.error && r.data) start = Number(r.data) || 0; }
  } catch (e) {}
  if (!start) start = lm + 1;
  return Array.from({ length: n }, (_, i) => p + "-" + day + "-" + (start + i));
}
/* 새 기록 여러 개에 번호 붙이기 (date 별로 묶어 한 번에 받음) → 같은 순서로 돌려줌. key = 번호를 넣을 칸(기본 id) */
async function nmVnoFill(kind, recs, list, key) {
  const k = key || "id", byDay = {};
  (recs || []).forEach((r, i) => { const d = nmVnoDay(r.date); (byDay[d] = byDay[d] || []).push(i); });
  const out = (recs || []).slice();
  for (const d of Object.keys(byDay)) {
    const ids = await nmVnoTake(kind, d, byDay[d].length, list);
    byDay[d].forEach((i, j) => { out[i] = { ...out[i], [k]: ids[j] }; });
  }
  return out;
}

/* ★ 코드형 칸 공통 (그룹·거래처·품목 등 "코드 · 이름" 목록) — 아래 목록 없음.
   코드나 이름을 그대로 치고 Enter·칸 이동 → 맞으면 연결, 안 맞으면 Enter 로 검색 팝업(onLookup), 칸 이동이면 원래 값으로.
   더블클릭·돋보기 = 검색 팝업. 목록이 비어 있는 칸은 친 글자 그대로 둠 */
function nmMatchOpt(opts, t) {
  const n = String(t || "").trim().toLowerCase(); if (!n) return null;
  return (opts || []).find(o => { const s = String(o); const i = s.indexOf(" · "); return s.toLowerCase() === n || (i > 0 && (s.slice(0, i).toLowerCase() === n || s.slice(i + 3).toLowerCase() === n)); }) || null;
}
function NmCodeInput(props) {
  const [q, setQ] = React.useState(null);
  const value = String(props.value || "");
  const m = value.match(/^(\S+)\s*·\s*(.+)$/);
  const shown = m ? m[2] : value;
  const opts = props.options || [];
  const commit = (t) => {
    const hit = nmMatchOpt(opts, t);
    if (hit) { if (hit !== value) props.onChange(hit); return true; }
    if (!String(t).trim()) { if (value) props.onChange(""); return true; }
    if (!opts.length) { props.onChange(String(t).trim()); return true; }
    return false;
  };
  return (
    <React.Fragment>
      <input className={props.className} value={q != null ? q : shown} autoComplete="off" enterKeyHint="next"
        onDoubleClick={() => props.onLookup && props.onLookup(String(q != null ? q : "").trim())}
        onFocus={() => setQ(shown)}
        onChange={(e) => setQ(e.target.value)}
        onBlur={() => { if (q == null) return; commit(q); setQ(null); }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" || q == null) return;
          const t = q.trim();
          if (commit(t)) { const hit = nmMatchOpt(opts, t); if (t) e.preventDefault(); setQ(hit ? (hit.indexOf(" · ") > 0 ? hit.slice(hit.indexOf(" · ") + 3) : hit) : q); return; }
          e.preventDefault(); setQ(null); props.onLookup && props.onLookup(t);
        }} />
      {m ? <span className="cc-codechip">{m[1]}</span> : null}
    </React.Fragment>
  );
}
window.NmCodeInput = NmCodeInput; window.nmMatchOpt = nmMatchOpt;
function CcLookupFieldBase({ k, label, value, onChange, invalid, ctx }) {
  const { catOf, lkAll, setLookupFor } = ctx.current;
  const cat = catOf(k, label);
  return (
    <div className="cc-lookup">
      <NmCodeInput className={`fld-input ${invalid ? "is-invalid" : ""}`} value={value} options={lkAll(k, label)} onChange={onChange}
        onLookup={(q) => setLookupFor({ key: k, label, cat, q })} />
      <button type="button" className="cc-lookup-btn" title="코드도움" onClick={() => setLookupFor({ key: k, label, cat })}>{CC_I.search}</button>
    </div>
  );
}

function useCcLookup({ fldMeta, setValue, setToast, builtin }) {
  const { useState, useEffect, useRef } = React;
  const [lookupFor, setLookupFor] = useState(null);
  const [lkSug, setLkSug] = useState(null);
  const [newEntry, setNewEntry] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const LK_BUILTIN = builtin || {};
  const readLists = () => { try { const j = JSON.parse(localStorage.getItem("cc.customLists.v1") || "{}"); const p = partnerLookupOptions(); const it = itemLookupOptions(); if (p.length) j["거래처"] = p; if (it.length) { j["품목"] = it; j["재고"] = it; } return j; } catch (e) { return {}; } };
  const catOf = (k, label) => ((fldMeta || {})[k] || {}).srcCat || label || "";
  const lkAll = (k, label) => {
    const cat = catOf(k, label);
    const lists = readLists();
    return lists[cat] || LK_BUILTIN[cat] || [];
  };
  const optionsFor = (k, val, label) => {
    const q = String(val || "").trim().toLowerCase();
    if (!q) return [];
    return lkAll(k, label).filter(o => o.toLowerCase().includes(q) && o.toLowerCase() !== q);
  };
  const sugPos = (r, n) => {
    if (!r) return {};
    const h = Math.min(n * 34 + 8, 220);
    const below = window.innerHeight - r.bottom;
    const top = below > h + 8 ? r.bottom + 4 : Math.max(8, r.top - h - 4);
    return { position: "fixed", left: r.left, top, width: Math.max(r.width, 220), zIndex: 200 };
  };
  useEffect(() => {
    window.__ccExtLookup = !!lookupFor;
    if (!lookupFor) return;
    const h = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); if (newEntry) { setNewEntry(null); return; } setLookupFor(null); } };
    window.addEventListener("keydown", h, true);
    return () => { window.removeEventListener("keydown", h, true); window.__ccExtLookup = false; };
  }, [lookupFor, newEntry]);

  const lkCtx = useRef({});
  lkCtx.current = { catOf, optionsFor, lkAll, sugPos, lkSug, setLkSug, setLookupFor };
  const LookupField = React.useMemo(() => (props) => <CcLookupFieldBase {...props} ctx={lkCtx} />, []);

  const UI = () => {
    if (!lookupFor) return null;
    const lists = readLists();
    const all = lists[lookupFor.cat] || LK_BUILTIN[lookupFor.cat] || [];
    const q = (lookupFor.q || "").trim();
    const opts = q ? all.filter(o => o.toLowerCase().includes(q.toLowerCase())) : all;
    const isCustom = !!(lookupFor.cat && !LK_BUILTIN[lookupFor.cat]);
    const nextCode = () => {
      const nums = all.map(o => { const mm = String(o).match(/(\d{3,})/); return mm ? parseInt(mm[1], 10) : 0; });
      return String((nums.length ? Math.max(...nums) : 0) + 1).padStart(5, "0");
    };
    const addNew = () => setNewEntry({ code: nextCode(), name: q, orig: null });
    const writeList = (arr) => { try { localStorage.setItem("cc.customLists.v1", JSON.stringify({ ...lists, [lookupFor.cat]: arr })); } catch (e) {} };
    const saveNewEntry = () => {
      const code = (newEntry.code || "").trim(), nm = (newEntry.name || "").trim();
      if (!code || !nm) return;
      const val = code + " · " + nm;
      if (isCustom) { const cur = lists[lookupFor.cat] || []; writeList(newEntry.orig ? cur.map(o => o === newEntry.orig ? val : o) : [...cur, val]); }
      if (lookupFor.key) { setValue(lookupFor.key, val); setLookupFor(null); }
      setNewEntry(null);
      setToast && setToast(newEntry.orig ? "「" + nm + "」로 수정했습니다." : "「" + nm + "」를 등록했습니다.");
    };
    const deleteEntry = () => {
      if (!isCustom || !newEntry.orig) return;
      writeList((lists[lookupFor.cat] || []).filter(o => o !== newEntry.orig));
      setNewEntry(null); setLookupFor(f => ({ ...f }));
      setToast && setToast("항목을 삭제했습니다.");
    };
    return (
      <div className="pick-root" role="dialog" aria-modal="true">
        <div className="pick-scrim" onClick={() => setLookupFor(null)} />
        <div className="pick-box">
          <header className="pick-head">
            <h3>{lookupFor.label} 검색</h3>
            <button type="button" className="modal-close" onClick={() => setLookupFor(null)}>{CC_I.close}</button>
          </header>
          <div className="pick-search">
            <span className="pick-ico">{CC_I.search}</span>
            <input autoFocus value={lookupFor.q || ""} placeholder="검색"
              onChange={(e) => setLookupFor(f => ({ ...f, q: e.target.value }))}
              onKeyDown={(e) => {
                if (e.key === "Enter") { e.preventDefault(); if (opts[0]) { setValue(lookupFor.key, opts[0]); setLookupFor(null); } else addNew(); }
                else if (e.key === "F2") { e.preventDefault(); addNew(); }
                else if (e.key === "Escape") { e.preventDefault(); setLookupFor(null); }
              }} />
          </div>
          <div className="pick-table">
            <div className="pick-trow pick-thead" style={{ gridTemplateColumns: "110px 1fr auto" }}><div className="pk-cell">코드</div><div className="pk-cell">{lookupFor.cat || lookupFor.label}</div><div className="pk-cell">{editMode && isCustom ? "클릭하여 수정" : ""}</div></div>
            <div className="pick-tbody">
              {opts.length === 0 ? <div className="pick-empty">{q ? "「" + q + "」와 일치하는 항목이 없습니다" : "등록된 항목이 없습니다"}</div> : null}
              {opts.map((o, i) => { const mm = String(o).match(/^(\S+)\s*·\s*(.+)$/); return (
                <div key={o + i} className="pick-trow pick-opt" style={{ gridTemplateColumns: "110px 1fr auto", cursor: "pointer" }}
                  onClick={() => {
                    if ((editMode || !lookupFor.key) && isCustom) { setNewEntry({ code: mm ? mm[1] : "", name: mm ? mm[2] : o, orig: o }); }
                    else if (lookupFor.key) { setValue(lookupFor.key, o); setLookupFor(null); }
                  }}>
                  <div className="pk-cell is-mono" style={{ color: "var(--accent-ink)" }}>{mm ? mm[1] : ""}</div>
                  <div className="pk-cell is-strong">{mm ? mm[2] : o}</div>
                  {editMode && isCustom ? <span className="pk-cell" style={{ color: "var(--accent-ink)", fontSize: 12 }}>수정</span> : <div />}
                </div>
              ); })}
            </div>
          </div>
          <footer className="pick-foot">
            <span className="pick-foot-cnt">{opts.length}건 · {editMode ? "항목 클릭 · 수정" : "Enter 선택 · F2 신규"}</span>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {isCustom ? <button type="button" className={`btn-ghost btn-sm ${editMode ? "is-on-cfg" : ""}`} onClick={() => setEditMode(v => !v)}>{editMode ? "수정 종료" : "수정"}</button> : null}
              {isCustom || q ? <button type="button" className="pick-new" onClick={addNew}>+ 신규 <kbd className="btn-kbd">F2</kbd></button> : null}
            </div>
          </footer>
        </div>
        {newEntry ? (
          <div className="modal-root" style={{ zIndex: 140 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setNewEntry(null); }}>
            <div className="modal" style={{ width: 380, maxWidth: "92vw" }}>
              <header className="modal-head"><div><h2 className="modal-title">{newEntry.orig ? "항목 수정" : "신규"}</h2><div className="modal-sub">{lookupFor.cat || lookupFor.label} 리스트{newEntry.orig ? " 항목을 수정합니다." : "에 추가합니다."}</div></div><button type="button" className="modal-close" onClick={() => setNewEntry(null)}>{CC_I.close}</button></header>
              <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <label className="fld"><span className="fld-label">검색코드</span>
                  <input className="fld-input is-mono" value={newEntry.code} onChange={(e) => setNewEntry(p => ({ ...p, code: e.target.value.replace(/[^\d]/g, "") }))} />
                </label>
                <label className="fld"><span className="fld-label">검색명</span>
                  <input className="fld-input" autoFocus value={newEntry.name} onChange={(e) => setNewEntry(p => ({ ...p, name: e.target.value }))}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); saveNewEntry(); } }} />
                </label>
              </div>
              <footer className="modal-foot"><div className="ff-left">{newEntry.orig ? <button type="button" className="btn-ghost" style={{ color: "var(--bad)" }} onClick={deleteEntry}>삭제</button> : null}</div><div className="ff-right">
                <button type="button" className="btn-ghost" onClick={() => setNewEntry(null)}>취소</button>
                <button type="button" className="btn-primary" onClick={saveNewEntry}>저장 <kbd className="btn-kbd">F8</kbd></button>
              </div></footer>
            </div>
          </div>
        ) : null}
      </div>
    );
  };

  return { lookupFor, setLookupFor, lkSug, setLkSug, newEntry, setNewEntry, lkAll, optionsFor, sugPos, LookupField, UI };
}

Object.assign(window, { nmVoucherMissing, CcAddColModal: AddColModal, NM_ENTRY_SLOTS, nmEntrySlotNext, nmEntryTypes, cashPaymentsFor, useCashPayments, CASH_RECORDS_KEY, nmConfirm, nmUsedDocs, nmDocList, stampSaved, isRecent, usePersistedList, NM_LIST_KEY, readPartnerList, readItemList, partnerLookupOptions, itemLookupOptions, partnerPickerItems, CC_DOC_KEY, publishDocs, readDocs, useDocPublish, useSharedDocs, ccResolveSrc, ccExpandLookup, SearchCondModal, SearchCondChips, CODE_FLD_DEFAULT, useCcLookup, useWinFrame, CommonTopBar, showToast, ConfirmModal, SaveViewModal, ColFieldSettingsModal, ViewPresetMenu, nextViewCode, AddColModal, ColPickModal, CC_I, useColConfig, ColCfgPopover, FlatAddColModal, calcFlatCol, PANEL_FIELD_DEFS, panelFieldValue, PanelFieldPicker, PanelSettingsModal, usePanels, InfoPanelBody, HOTKEYS, useHotkeys, HotkeyBar, CC_HOTKEY_CSS });

/* F2 → 신규 (전 화면 공통)
   팝업이 열려 있으면 가장 위 팝업의 "+ 신규"(.pick-new) 버튼을, 아니면 페이지의 "신규" 기본 버튼(.page-actions/.page-head .btn-primary)을 누른다.
   각 화면 개별 F2 핸들러보다 먼저 실행되어 중복 실행을 막는다. 입력 필드(코드도움 input 등)에 자체 F2 처리가 있으면 그것을 우선한다. */
if (!window.__f2GlobalNew) {
  window.__f2GlobalNew = true;
  window.addEventListener("keydown", (e) => {
    if (e.key !== "F2" || e.defaultPrevented) return;
    const roots = Array.from(document.querySelectorAll(".modal-root, .pick-root"));
    const top = roots[roots.length - 1];
    if (top) {
      const btns = Array.from(top.querySelectorAll(".pick-new")).filter(b => !b.disabled && (!b.closest(".modal-root, .pick-root") || b.closest(".modal-root, .pick-root") === top));
      const b = btns[btns.length - 1];
      if (b) { e.preventDefault(); e.stopImmediatePropagation(); b.click(); }
      return; // 팝업 안에서는 페이지 신규 버튼으로 새지 않음
    }
    if (document.querySelector(".is-cfg-mode")) return;
    const pb = Array.from(document.querySelectorAll(".page-head .btn-primary, .page-actions .btn-primary, .title-add")).find(b => /신규/.test(b.textContent || "") && !b.disabled && b.offsetParent !== null);
    if (pb) { e.preventDefault(); e.stopImmediatePropagation(); pb.click(); }
  }, true);
}

/* ★ 입력 중 닫기 확인 (전 화면 공통)
   저장 버튼이 있는 입력 팝업에서 글자를 입력한 뒤 ESC·X·취소·바깥 클릭으로 닫으려 하면
   "저장하지 않고 닫으시겠습니까?" 를 먼저 묻는다. 확인하면 window.__nmDiscardOK 를 찍고 원래 닫기를 실행
   (화면별 자체 확인 requestClose/tryClose 는 이 값을 보고 다시 묻지 않음) */
function nmTopModal() { const roots = Array.from(document.querySelectorAll(".modal-root, .pick-root")); return roots[roots.length - 1] || null; }
function nmIsEntryRoot(r) { if (!r) return false; return Array.from(r.querySelectorAll("button")).some(b => b.closest(".modal-root, .pick-root") === r && /^\s*저장/.test(b.textContent || "")); }
function nmDiscardRecent() { return Date.now() - (window.__nmDiscardOK || 0) < 1500; }
window.nmDiscardRecent = nmDiscardRecent;
if (!window.__nmDirtyGuard) {
  window.__nmDirtyGuard = true;
  document.addEventListener("input", (e) => { const t = e.target; if (!t || !t.closest) return; const r = t.closest(".modal-root, .pick-root"); if (r && nmIsEntryRoot(r)) r.__nmDirty = true; }, true);
  const ask = (r, go) => {
    if (r.__nmAsking) return; r.__nmAsking = true;
    nmConfirm({ title: "입력 취소", message: "저장하지 않고 닫으시겠습니까? 입력한 내용이 사라집니다", confirmLabel: "닫기", danger: true }).then(ok => {
      r.__nmAsking = false;
      if (ok === true) { r.__nmDirty = false; window.__nmDiscardOK = Date.now(); go(); }
    });
  };
  const closeBtnOf = (r) => {
    const own = (el) => el.closest(".modal-root, .pick-root") === r;
    const btns = Array.from(r.querySelectorAll(".modal-foot button, .entry-foot button, button")).filter(b => own(b) && !b.disabled && /^\s*(취소|닫기)/.test(b.textContent || ""));
    return btns[0] || Array.from(r.querySelectorAll(".modal-close")).find(own) || null;
  };
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.getElementById("nm-confirm-host") && document.querySelector("#nm-confirm-host .modal-root, #nm-confirm-host .confirm-modal")) return;
    const r = nmTopModal();
    if (!r || !r.__nmDirty || !nmIsEntryRoot(r)) return;
    const b = closeBtnOf(r); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    ask(r, () => b.click());
  }, true);
  document.addEventListener("click", (e) => {
    const t = e.target; if (!t || !t.closest) return;
    const r = t.closest(".modal-root, .pick-root");
    if (!r || !r.__nmDirty || !nmIsEntryRoot(r) || r !== nmTopModal()) return;
    const btn = t.closest("button");
    const isClose = (btn && btn.closest(".modal-root, .pick-root") === r && (btn.classList.contains("modal-close") || /^\s*(취소|닫기)\s*$/.test(btn.textContent || ""))) || t.classList.contains("modal-scrim");
    if (!isClose || nmDiscardRecent()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    ask(r, () => { (btn || t).click(); });
  }, true);
}

/* ESC → 가장 위에 열린 팝업의 취소/닫기 (전 화면 공통)
   개별 팝업이 ESC 를 직접 처리(stopImmediatePropagation)하면 그것이 우선. 처리되지 않은 경우에만
   푸터의 "취소"/"닫기" 버튼 또는 헤더 X 를 눌러 준다. */
if (!window.__escModalClose) {
  window.__escModalClose = true;
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    const roots = Array.from(document.querySelectorAll(".modal-root, .pick-root"));
    const top = roots[roots.length - 1];
    if (!top) return;
    const own = (el) => el.closest(".modal-root, .pick-root") === top;
    const btns = Array.from(top.querySelectorAll(".modal-foot button, .nav-edit-foot button, .confirm-modal button")).filter(b => own(b) && !b.disabled && /^(취소|닫기)/.test((b.textContent || "").trim()));
    const b = btns[0] || Array.from(top.querySelectorAll(".modal-close")).find(own);
    if (b) { e.preventDefault(); b.click(); }
  });
}

/* F8 → 열린 모달 폼 저장 (전 화면 공통)
   가장 나중에 열린(=DOM 상 마지막) .modal-root/.pick-root 컨테이너를 찾아 그 안의 form 을 제출하고,
   form 이 없으면 푸터의 "저장" 기본 버튼을 클릭한다. 각 화면의 개별 F8 핸들러보다 먼저 실행되어 중복 저장을 막는다. */
if (!window.__f8ModalSubmit) {
  window.__f8ModalSubmit = true;
  window.addEventListener("keydown", (e) => {
    if (e.key !== "F8" || e.defaultPrevented) return;
    const roots = Array.from(document.querySelectorAll(".modal-root, .pick-root")).filter(r => r.offsetParent !== null || getComputedStyle(r).position === "fixed");
    const top = roots[roots.length - 1];
    if (!top) return;
    const forms = Array.from(top.querySelectorAll("form")).filter(f => !f.closest(".modal-root, .pick-root") || f.closest(".modal-root, .pick-root") === top);
    const f = forms[forms.length - 1];
    if (f) { e.preventDefault(); e.stopImmediatePropagation(); f.requestSubmit(); return; }
    const btns = Array.from(top.querySelectorAll(".modal-foot .btn-primary, .aef-foot .btn-primary, .nav-edit-foot .btn-primary")).filter(b => /저장|검색|확인|완료/.test(b.textContent || "") && !b.disabled && b.closest(".modal-root, .pick-root") === top);
    const b = btns[btns.length - 1];
    if (b) { e.preventDefault(); e.stopImmediatePropagation(); b.click(); }
  }, true);
}

/* ══════════════════════════════════════════════════════════════
   휴대폰 전표 입력 (한 단계씩) — 매입·매출 공용
   ① 거래처 → ② 품목 담기(수량·단가 창) → ③ 확인하고 저장
   보이는 항목 = PC [화면 설정]에서 보이게 한 항목 (순서·이름 그대로)
     · 직접 입력 칸 → 입력칸 / 계산·표시 칸 → 작은 글씨 요약
     · 「휴대폰에서 숨기기」 한 항목은 빠짐 (nonamed.<ns>.mobileHidden.v1)
     · 거래처·품목·수량·단가는 항상 보임 (저장에 꼭 필요)
   ══════════════════════════════════════════════════════════════ */
function useNarrowScreen(px = 760) {
  const q = "(max-width:" + px + "px)";
  const [narrow, setNarrow] = React.useState(() => !!(window.matchMedia && window.matchMedia(q).matches));
  React.useEffect(() => {
    if (!window.matchMedia) return;
    const m = window.matchMedia(q), fn = () => setNarrow(m.matches);
    m.addEventListener ? m.addEventListener("change", fn) : m.addListener(fn);
    return () => { m.removeEventListener ? m.removeEventListener("change", fn) : m.removeListener(fn); };
  }, [q]);
  return narrow;
}

const ME_BASE_LABELS = { name: "품목명", spec: "규격", unit: "단위", qty: "수량", price: "단가", supply: "공급가액", vat: "부가세", memo: "메모" };
const meRead = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const meNum = (v) => Number(String(v == null ? "" : v).replace(/[^0-9.-]/g, "")) || 0;
const meWon = (n) => Math.round(n || 0).toLocaleString("ko-KR");
const meToday = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const meMD = (s) => { const p = String(s || "").slice(5, 10).split("-"); return p.length === 2 ? Number(p[0]) + "." + Number(p[1]) : ""; };
const meIc = (d, w = 16) => <svg width={w} height={w} viewBox="0 0 16 16" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const ME_I = { x: "M4 4l8 8M12 4l-8 8", back: "M10 3L5 8l5 5", search: "M7 12A5 5 0 107 2a5 5 0 000 10zM11 11l3.5 3.5", plus: "M8 3v10M3 8h10", minus: "M3 8h10", chev: "M6 3.5L10.5 8 6 12.5" };

/* PC 입력 화면 설정을 읽어 휴대폰에 보일 항목을 정함 */
function meConfig(ns, customCols) {
  const P = "nonamed." + ns + ".";
  const mobileHidden = meRead(P + "mobileHidden.v1", []);
  const hiddenCols = meRead(P + "entryHidden.v1", []);
  const baseLabels = meRead(P + "baseLabels.v1", {});
  const colOrder = meRead(P + "entryColOrder.v1", null);
  const hdrFields = meRead(P + "hdrFields.v1", []);
  const gridMeta = meRead(P + "gridMeta.v1", {});
  const gridOrder = meRead(P + "gridOrder.v1", null);
  const custom = (customCols || []).filter(Boolean);
  const valid = Object.keys(ME_BASE_LABELS).concat(custom.map(c => c.key));
  const order = (Array.isArray(colOrder) ? colOrder : []).filter(k => valid.includes(k));
  valid.forEach(k => { if (!order.includes(k)) order.push(k); });
  const always = ["name", "qty", "price"];
  const cols = order.filter(k => always.includes(k) || (!hiddenCols.includes(k) && !mobileHidden.includes(k))).map(k => {
    const cc = custom.find(c => c.key === k);
    return { key: k, label: baseLabels[k] || ME_BASE_LABELS[k] || (cc && cc.label) || k, custom: cc || null,
      kind: k === "memo" ? "input" : (k === "qty" || k === "price" || k === "name") ? "core" : (k === "spec" || k === "unit") ? "info" : "calc" };
  });
  const gLabel = (k, d) => (gridMeta[k] && gridMeta[k].label) || d;
  const base = ["date", "partner", "mgr"].concat(hdrFields.map(f => f.key));
  let gk = base;
  if (Array.isArray(gridOrder)) { gk = gridOrder.filter(k => base.includes(k)); base.forEach(k => { if (!gk.includes(k)) gk.push(k); }); }
  const head = gk.filter(k => k === "partner" || (!(gridMeta[k] && gridMeta[k].hide) && !mobileHidden.includes(k))).map(k => {
    const hf = hdrFields.find(f => f.key === k);
    return { key: k, label: hf ? hf.label : gLabel(k, k === "date" ? "거래일자" : k === "partner" ? "거래처" : "담당자"), custom: !!hf };
  });
  return { cols, head, partnerLabel: gLabel("partner", "거래처") };
}

/* 한글을 자모로 풀기(가 → ㄱㅏ) — 비슷한 품목 찾기용 */
function meJamo(s) { let o = ""; for (const ch of String(s || "")) { const c = ch.charCodeAt(0) - 0xAC00; if (c >= 0 && c < 11172) { o += String.fromCharCode(0x1100 + Math.floor(c / 588), 0x1161 + Math.floor((c % 588) / 28)); if (c % 28) o += String.fromCharCode(0x11A7 + (c % 28)); } else o += ch; } return o; }
function meLev(a, b) { const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n); let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
function MobileEntry({ ns = "purchase", kind = "매입", partners = [], items = [], mgrs = [], records = [], customCols = [], calcCustom, initial, onSave, onClose, onMap, NewItem }) {
  const cfg = React.useMemo(() => meConfig(ns, customCols), [ns, customCols]);
  const editing = !!(initial && initial.editId);
  const [step, setStep] = React.useState(editing ? 3 : 1);
  const [partner, setPartner] = React.useState((initial && initial.partner) || "");
  const [lines, setLines] = React.useState(() => ((initial && initial.lines) || []).filter(l => l && String(l.name || "").trim()).map(l => {
    const it = items.find(x => x.code === l.code) || {};
    return { code: l.code || "", name: l.name, spec: l.spec || it.spec || "", unit: l.unit || it.unit || "", tax: l.tax || it.tax || "과세", qty: meNum(l.qty), price: meNum(l.price), memo: l.memo || "", raw: l.raw || "" };
  }));
  const [head, setHead] = React.useState(() => ({ date: (initial && initial.date) || meToday(), mgr: (initial && initial.mgr && initial.mgr !== "—") ? initial.mgr : "", status: (initial && initial.status) || "완료", hdr: { ...((initial && initial.hdr) || {}) } }));
  const [q, setQ] = React.useState("");
  const [tab, setTab] = React.useState("freq");
  const [sheet, setSheet] = React.useState(null); /* { idx|null, line } */
  const [err, setErr] = React.useState("");
  React.useEffect(() => { const o = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = o; }; }, []);
  React.useEffect(() => { setQ(""); setErr(""); const el = document.querySelector(".me-body"); if (el) el.scrollTop = 0; }, [step]);

  const live = records.filter(r => r && !r.deleted);
  const recent = React.useMemo(() => {
    const seen = {}, out = [];
    live.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).forEach(r => { if (!r.partner || seen[r.partner]) return; seen[r.partner] = 1; out.push({ name: r.partner, date: r.date, total: r.total }); });
    return out;
  }, [records]);
  const partnerList = React.useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) { const names = recent.map(r => r.name); return recent.slice(0, 12).concat(partners.filter(p => !names.includes(p.name)).slice(0, Math.max(0, 12 - recent.length)).map(p => ({ name: p.name }))); }
    return partners.filter(p => [p.name, p.ceo, p.phone, p.code].join(" ").toLowerCase().includes(s)).slice(0, 30).map(p => { const r = recent.find(x => x.name === p.name); return r || { name: p.name }; });
  }, [q, recent, partners]);
  /* 이 거래처와 거래한 품목: 횟수·마지막 단가·마지막 수량 */
  const hist = React.useMemo(() => {
    const o = {};
    live.filter(r => r.partner === partner).sort((a, b) => String(a.date).localeCompare(String(b.date))).forEach(r => (r.lines || []).forEach(l => {
      const k = l.code || l.name; if (!k) return;
      const h = o[k] || (o[k] = { n: 0 }); h.n++; h.price = meNum(l.price); h.qty = meNum(l.qty); h.date = r.date;
    }));
    return o;
  }, [records, partner]);
  const itemList = React.useMemo(() => {
    const s = q.trim().toLowerCase();
    const all = items.filter(it => !s || [it.name, it.code, it.spec].join(" ").toLowerCase().includes(s));
    if (tab === "freq" && !s) { const f = all.filter(it => hist[it.code] || hist[it.name]).sort((a, b) => (hist[b.code] || hist[b.name]).n - (hist[a.code] || hist[a.name]).n); return f.length ? f : all.slice(0, 30); }
    return all.slice(0, 60);
  }, [q, tab, items, hist]);
  const qtyIn = (it) => lines.filter(l => (l.code && l.code === it.code) || (!l.code && l.name === it.name)).reduce((a, l) => a + l.qty, 0);
  const lineSupply = (l) => l.qty * l.price, lineVat = (l) => nmLineVat(l);
  const supply = lines.reduce((a, l) => a + lineSupply(l), 0), vat = lines.reduce((a, l) => a + lineVat(l), 0);

  const openItem = (it) => {
    const i = lines.findIndex(l => l.code && l.code === it.code);
    if (i >= 0) { setSheet({ idx: i, line: { ...lines[i] } }); return; }
    const h = hist[it.code] || hist[it.name] || {};
    setSheet({ idx: null, last: h, line: { code: it.code, name: it.name, spec: it.spec || "", unit: it.unit || "", tax: it.tax || "과세", qty: 1, price: h.price != null ? h.price : meNum(kind === "매출" ? (it.sell != null ? it.sell : it.price) : it.price), memo: "" } });
  };
  const putLine = () => {
    const l = sheet.line; if (!(l.qty > 0)) { setErr("수량을 넣어 주세요."); return; }
    setLines(p => sheet.idx == null ? [...p, l] : p.map((x, i) => i === sheet.idx ? l : x)); setSheet(null); setErr(""); if (sheet.idx == null && step === 2) setStep(3);
    if (sheet.mapFrom && l.code && onMap) { try { onMap(partner, sheet.mapFrom, items.find(x => x.code === l.code) || l); } catch (e) {} }
  };
  const dropLine = () => { setLines(p => p.filter((_, i) => i !== sheet.idx)); setSheet(null); };
  /* 코드 없는 줄(문자·카톡으로 들어온 글) → 등록 품목 고르기. 고르면 다음부터 같은 글은 자동으로 (품목 매핑) */
  /* 비슷한 품목: 이름이 서로 들어 있거나, 자모로 풀어 글자가 비슷한 것(당긍→당근) */
  const recoFor = (l) => {
    const k = String(l.raw || l.name || "").replace(/\s/g, "").toLowerCase(); if (!k) return [];
    const kn = String(l.name || "").replace(/\s/g, "").toLowerCase() || k;
    const ja = meJamo(kn);
    return items.map(it => { const n = String(it.name || "").replace(/\s/g, "").toLowerCase(); if (!n) return null; if (k.includes(n) || n.includes(kn)) return { it, sc: 2 + n.length / 100 }; const jn = meJamo(n); const sc = 1 - meLev(ja, jn) / Math.max(ja.length, jn.length); return sc >= 0.6 ? { it, sc } : null; })
      .filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 5).map(x => x.it);
  };
  const [newIt, setNewIt] = React.useState(null);
  const pickFor = (it) => setSheet(s => { const h = hist[it.code] || hist[it.name] || {}; return { ...s, pick: false, pq: "", mapFrom: s.line.code ? s.mapFrom : (s.line.raw || s.line.name), line: { ...s.line, code: it.code, name: it.name, spec: it.spec || "", unit: it.unit || "", tax: it.tax || "과세", price: s.line.price || (h.price != null ? h.price : meNum(kind === "매출" ? (it.sell != null ? it.sell : it.price) : it.price)) } }; });
  const calcOf = (c, l) => {
    if (c.key === "supply") return meWon(lineSupply(l)); if (c.key === "vat") return l.tax === "과세" ? meWon(lineVat(l)) : "면세";
    if (c.custom && calcCustom) { try { return calcCustom(c.custom, { 수량: l.qty, 단가: l.price, 금액: lineSupply(l), 공급가액: lineSupply(l), 부가세: lineVat(l) }, { partner, itemName: l.name, itemCode: l.code, itemSpec: l.spec }) || ""; } catch (e) { return ""; } }
    return "";
  };
  const lineInfo = (l) => cfg.cols.filter(c => c.kind === "info" && l[c.key]).map(c => l[c.key]).concat(cfg.cols.filter(c => c.kind === "calc").map(c => { const v = calcOf(c, l); return v ? c.label + " " + v : ""; })).filter(Boolean).join(" · ");

  const save = () => {
    if (!partner.trim()) { setErr(cfg.partnerLabel + "를 골라 주세요."); setStep(1); return; }
    if (!lines.length) { setErr("품목을 1개 이상 담아 주세요."); setStep(2); return; }
    onSave({ editId: initial && initial.editId, date: head.date, partner: partner.trim(), partnerCode: (() => { if (initial && initial.partnerCode && partner.trim() === initial.partner) return initial.partnerCode; const pm = (partners || []).find(p => p.name === partner.trim()); return pm && pm.code ? String(pm.code) : nmPartnerCode(partner.trim()); })(), mgr: head.mgr.trim() || "—", status: head.status, hdr: head.hdr,
      lines: lines.map(l => ({ code: l.code, name: l.name, spec: l.spec, qty: l.qty, price: l.price, tax: l.tax, memo: l.memo || "" })) });
  };
  const close = async () => { if ((lines.length || partner) && !editing && !(await nmAsk({ title: "입력 취소", message: "입력한 내용을 버리고 닫으시겠습니까?", confirmLabel: "닫기", danger: true }))) return; onClose(); };
  const title = editing ? kind + " 수정" : kind + " 입력";
  const pcLike = step === 3 && editing;
  const partnerCode = (() => { const n = partner.trim(); if (!n) return ""; if (initial && initial.partnerCode && n === initial.partner) return initial.partnerCode; const pm = (partners || []).find(p => p.name === n); return pm && pm.code ? String(pm.code) : ""; })();
  const showMemo = cfg.cols.some(c => c.key === "memo");

  return ReactDOM.createPortal(
    <div className={"me-root" + (step === 3 ? " is-pc" : " is-pick")} role="dialog" aria-modal="true" aria-label={title}>
      <header className="me-top">
        {pcLike ? <b className="me-title">{title}</b> : null}
        {pcLike ? <button type="button" className="me-ico" onClick={close} aria-label="닫기">{meIc(ME_I.x, 16)}</button> : <>
        {step > 1 ? <button type="button" className="me-ico" onClick={() => setStep(step - 1)} aria-label="이전">{meIc(ME_I.back, 18)}</button>
          : <button type="button" className="me-ico" onClick={close} aria-label="닫기">{meIc(ME_I.x, 18)}</button>}
        <b className="me-title">{step === 1 ? cfg.partnerLabel + " 선택" : step === 2 ? "품목 선택" : title}</b>
        {step > 1 ? <button type="button" className="me-ico" onClick={close} aria-label="닫기">{meIc(ME_I.x, 16)}</button> : null}
        </>}
      </header>

      <div className="me-body">
        {step === 1 ? (
          <>
            <label className="me-search">{meIc(ME_I.search)}<input value={q} onChange={(e) => setQ(e.target.value)} placeholder={cfg.partnerLabel + " 이름 · 대표 · 전화번호"} aria-label={cfg.partnerLabel + " 검색"} /></label>
            <div className="me-sub"><b>{q.trim() ? "검색 결과" : "최근 거래한 곳"}</b></div>
            <div className="me-tray">
              {partnerList.length ? partnerList.map(p => (
                <button key={p.name} type="button" className={"me-card" + (p.name === partner ? " is-sel" : "")} onClick={() => { setPartner(p.name); setStep(editing ? 3 : 2); }}>
                  <span className="me-av">{String(p.name).slice(0, 1)}</span>
                  <span className="me-c-main"><b>{p.name}</b>{p.date ? <em>{meMD(p.date)} · {meWon(p.total)}원</em> : <em>거래 기록 없음</em>}</span>
                  {meIc(ME_I.chev, 14)}
                </button>
              )) : <div className="me-empty">찾는 {cfg.partnerLabel}가 없습니다. PC의 거래처 화면에서 먼저 등록해 주세요.</div>}
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <button type="button" className="me-chip" onClick={() => setStep(1)}><span className="me-av is-sm">{partner.slice(0, 1)}</span>{partner}<em>바꾸기</em></button>
            <label className="me-search">{meIc(ME_I.search)}<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="품목명 · 코드 · 규격" aria-label="품목 검색" /></label>
            <div className="me-seg" role="group" aria-label="목록">
              <button type="button" className={tab === "freq" ? "is-on" : ""} aria-pressed={tab === "freq"} onClick={() => setTab("freq")}>이 {cfg.partnerLabel} 자주</button>
              <button type="button" className={tab === "all" ? "is-on" : ""} aria-pressed={tab === "all"} onClick={() => setTab("all")}>전체 품목</button>
            </div>
            <div className="me-tray">
              {itemList.length ? itemList.map(it => {
                const n = qtyIn(it), h = hist[it.code] || hist[it.name];
                return (
                  <button key={it.code || it.name} type="button" className={"me-card" + (n ? " is-sel" : "")} onClick={() => openItem(it)}>
                    <span className="me-c-main"><b>{it.name}{it.spec ? " " + it.spec : ""}</b><em>{[it.unit, h ? "지난 단가 " + meWon(h.price) : null, it.tax].filter(Boolean).join(" · ")}</em></span>
                    {n ? <span className="me-qty num">{n}</span> : <span className="me-add" aria-label="담기">{meIc(ME_I.plus, 14)}</span>}
                  </button>
                );
              }) : <div className="me-empty">찾는 품목이 없습니다.</div>}
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <>
            {initial && initial.srcText ? <div className="me-src"><div className="me-src-h">{initial.chk ? <span className="nm-chk-tag">확인필요</span> : null}<span>{(initial.src || "원문") + (initial.chk ? "로 들어온 주문" : "")}</span></div><p>{String(initial.srcText).replace(/[\u2066-\u2069]/g, "")}</p>{initial.hint ? <p className="me-hint">{initial.hint}</p> : null}</div> : null}
            <div className="me-pf">
              {cfg.head.map(h => h.key === "partner" ? (
                <div key="partner" className="me-f is-wide"><span>{h.label} <i className="me-req">*</i></span>
                  <button type="button" className="me-box" onClick={() => setStep(1)}>{partnerCode ? <i className="me-code">{partnerCode}</i> : null}<b>{partner || ""}</b>{meIc(ME_I.search, 15)}</button></div>
              ) : h.key === "date" ? (
                <div key="date" className="me-f is-wide"><span>{h.label}</span><div className="me-box"><NmDate value={head.date} onChange={(e) => setHead(p => ({ ...p, date: e.target.value }))} /></div></div>
              ) : h.key === "mgr" ? (
                <label key="mgr" className="me-f"><span>{h.label}</span>
                  <select className="me-box" value={head.mgr} onChange={(e) => setHead(p => ({ ...p, mgr: e.target.value }))}>
                    <option value=""></option>{mgrs.map(m => <option key={m.name} value={m.name}>{m.name}{m.dept ? " · " + m.dept : ""}</option>)}
                  </select>
                </label>
              ) : (
                <label key={h.key} className="me-f"><span>{h.label}</span><input className="me-box" value={head.hdr[h.key] || ""} onChange={(e) => { const v = e.target.value; setHead(p => ({ ...p, hdr: { ...p.hdr, [h.key]: v } })); }} /></label>
              ))}
              <div className="me-f"><span>상태</span>
                <div className="me-seg is-sm" role="group" aria-label="상태">{["완료", "주문"].map(s => <button key={s} type="button" className={head.status === s ? "is-on" : ""} aria-pressed={head.status === s} onClick={() => setHead(p => ({ ...p, status: s }))}>{s}</button>)}</div>
              </div>
            </div>
            <div className="me-tbl">
              <table>
                <thead><tr><th className="is-no"></th>{cfg.cols.map(c => <th key={c.key} className={"c-" + (c.custom ? "x" : c.key)}>{c.label}</th>)}</tr></thead>
                <tbody>
                  {lines.map((l, i) => (
                    <tr key={i} onClick={() => setSheet({ idx: i, line: { ...l } })}>
                      <td className="is-no"><span>{i + 1}</span></td>
                      {cfg.cols.map(c => <td key={c.key} className={"c-" + (c.custom ? "x" : c.key)}>{
                        c.key === "name" ? <span className="me-tn">{l.code ? <i className="me-code">{l.code}</i> : <i className="me-nocode">품목 고르기</i>}<b>{l.name}</b></span>
                        : c.key === "qty" ? (l.qty === "" || l.qty == null ? "" : meWon(l.qty)) : c.key === "price" ? (l.price === "" || l.price == null ? "" : meWon(l.price))
                        : c.key === "memo" ? (l.memo || "") : c.kind === "info" ? (l[c.key] || "") : calcOf(c, l)
                      }</td>)}
                    </tr>
                  ))}
                  <tr className="is-add" onClick={() => setStep(2)}><td className="is-no"><span>{lines.length + 1}</span></td><td colSpan={cfg.cols.length}>{meIc(ME_I.plus, 12)} 품목 담기</td></tr>
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </div>

      <footer className="me-foot">
        {err ? <p className="me-err" role="alert">{err}</p> : null}
        {step === 2 ? (
          <button type="button" className="me-next" onClick={() => { if (!lines.length) { setErr("품목을 1개 이상 담아 주세요."); return; } setStep(3); }}>
            <span className="me-cnt num">{lines.length}</span><span className="num me-next-t">{meWon(supply + vat)}원</span><span className="me-next-b">다음</span>
          </button>
        ) : step === 3 ? (
          <>
            <div className="me-total"><span>합계</span><b className="num">{meWon(supply + vat)}원</b></div>
            <button type="button" className="me-cancel" onClick={close}>취소</button>
            <button type="button" className="me-save" onClick={save}>{initial && initial.chk ? "확인 완료" : editing ? "수정저장" : "저장"}</button>
          </>
        ) : null}
      </footer>

      {newIt && NewItem ? ReactDOM.createPortal(<div className="me-newit"><NewItem initialName={newIt.name} onSave={(it) => { setNewIt(null); if (it && it.code) pickFor(it); }} onClose={() => setNewIt(null)} /></div>, document.body) : null}
      {sheet ? (
        <div className="me-sheet-root">
          <button type="button" className="me-scrim" aria-label="닫기" onClick={() => setSheet(null)} />
          <section className="me-sheet" role="dialog" aria-label={sheet.line.name + " 담기"}>
            <span className="me-grip" aria-hidden="true" />
            <div className="me-sh-head">
              <div><h2>{sheet.line.name}</h2><span>{[sheet.line.code || "코드 없음", sheet.line.spec, sheet.line.unit, sheet.line.tax].filter(Boolean).join(" · ")}{sheet.line.code && !sheet.pick ? <button type="button" className="me-relink" onClick={() => setSheet(s => ({ ...s, pick: true, pq: "" }))}>바꾸기</button> : null}</span></div>
              <button type="button" className="me-ico is-soft" onClick={() => setSheet(null)} aria-label="닫기">{meIc(ME_I.x, 14)}</button>
            </div>
            {initial && initial.srcText ? (() => {
              const raw = String(sheet.line.raw || "").trim(), nm = String(sheet.line.name || "").trim();
              const rows = String(initial.srcText).replace(/[\u2066-\u2069]/g, "").split("\n").filter(t => t.trim());
              return <div className="me-sh-src" aria-label="받은 문자">{rows.map((t, i) => <div key={i} className={(raw && t.includes(raw)) || (!raw && nm && t.includes(nm)) ? "is-hit" : ""}>{t}</div>)}</div>;
            })() : null}
            {!sheet.line.code || sheet.pick ? (
              <div className="me-pick">
                {!sheet.pick ? (
                  <div className="me-pick-chips">
                    {recoFor(sheet.line).map(it => <button key={it.code} type="button" onClick={() => pickFor(it)}><b>{it.name}</b>{it.spec ? <em>{it.spec}</em> : null}</button>)}
                    <button type="button" className="is-all" onClick={() => setSheet(s => ({ ...s, pick: true, pq: "" }))}>{meIc(ME_I.search, 13)} 찾기</button>
                    {NewItem ? <button type="button" className="is-all" onClick={() => setNewIt({ name: sheet.line.name || "" })}>{meIc(ME_I.plus, 13)} 새 품목</button> : null}
                  </div>
                ) : (
                  <React.Fragment>
                    <span className="me-pick-h">{sheet.line.code ? "품목 바꾸기" : "등록된 품목에서 찾기"}</span>
                    <label className="me-search is-sm">{meIc(ME_I.search)}<input autoFocus value={sheet.pq || ""} onChange={(e) => { const v = e.target.value; setSheet(s => ({ ...s, pq: v })); }} placeholder="품목명 · 코드 · 규격" aria-label="품목 검색" /></label>
                    {String(sheet.pq || "").trim() ? <div className="me-pick-list">
                      {items.filter(it => { const t = String(sheet.pq || "").trim().toLowerCase(); return [it.name, it.code, it.spec].join(" ").toLowerCase().includes(t); }).slice(0, 40).map(it => (
                        <button key={it.code} type="button" onClick={() => pickFor(it)}><b>{it.name}{it.spec ? " " + it.spec : ""}</b><em>{[it.code, it.unit].filter(Boolean).join(" · ")}</em></button>
                      ))}
                    </div> : null}
                  </React.Fragment>
                )}
              </div>
            ) : null}
            <div className="me-fld">
              <span>{(cfg.cols.find(c => c.key === "qty") || {}).label || "수량"}</span>
              <div className="me-stepper">
                <button type="button" aria-label="하나 빼기" onClick={() => setSheet(s => ({ ...s, line: { ...s.line, qty: Math.max(0, s.line.qty - 1) } }))}>{meIc(ME_I.minus, 18)}</button>
                <label><input className="num" inputMode="decimal" value={sheet.line.qty === 0 ? "" : String(sheet.line.qty)} onChange={(e) => { const v = meNum(e.target.value); setSheet(s => ({ ...s, line: { ...s.line, qty: v } })); }} aria-label="수량" /><em>{sheet.line.unit}</em></label>
                <button type="button" className="is-dark" aria-label="하나 더하기" onClick={() => setSheet(s => ({ ...s, line: { ...s.line, qty: s.line.qty + 1 } }))}>{meIc(ME_I.plus, 18)}</button>
              </div>
              <div className="me-quick">
                {[1, 5, 10].map(n => <button key={n} type="button" className="num" onClick={() => setSheet(s => ({ ...s, line: { ...s.line, qty: s.line.qty + n } }))}>+{n}</button>)}
                {sheet.last && sheet.last.qty ? <button type="button" onClick={() => setSheet(s => ({ ...s, line: { ...s.line, qty: s.last.qty } }))}>지난번 {meWon(sheet.last.qty)}</button> : null}
              </div>
            </div>
            <label className="me-fld">
              <span>{(cfg.cols.find(c => c.key === "price") || {}).label || "단가"}{sheet.last && sheet.last.price != null ? <em className="num">지난 거래 {meMD(sheet.last.date)} · {meWon(sheet.last.price)}원</em> : null}</span>
              <span className="me-input"><input className="num" inputMode="numeric" value={sheet.line.price ? meWon(sheet.line.price) : ""} onChange={(e) => { const v = meNum(e.target.value); setSheet(s => ({ ...s, line: { ...s.line, price: v } })); }} /><em>원</em></span>
            </label>
            {showMemo ? (
              <label className="me-fld"><span>{cfg.cols.find(c => c.key === "memo").label}</span>
                <span className="me-input"><input value={sheet.line.memo || ""} onChange={(e) => { const v = e.target.value; setSheet(s => ({ ...s, line: { ...s.line, memo: v } })); }} /></span>
              </label>
            ) : null}
            {lineInfo(sheet.line) ? <p className="me-info num">{lineInfo(sheet.line)}</p> : null}
            <div className="me-amt"><span>금액{sheet.line.tax !== "과세" ? " (면세)" : " (부가세 " + meWon(lineVat(sheet.line)) + "원 별도)"}</span><b className="num">{meWon(lineSupply(sheet.line))}원</b></div>
            <div className="me-sh-btns">
              {sheet.idx != null ? <button type="button" className="me-del" onClick={dropLine}>빼기</button> : null}
              <button type="button" className="me-save" onClick={putLine}>{sheet.idx != null ? "고치기" : "담기"}</button>
            </div>
          </section>
        </div>
      ) : null}
    </div>, document.body);
}

(function injectMobileEntryCss() {
  if (document.getElementById("me-css")) return;
  const s = document.createElement("style"); s.id = "me-css";
  s.textContent = `
.me-root{ position:fixed; inset:0; z-index:90; background:#F8F8F8; color:#111; display:flex; flex-direction:column; font-family:Inter,"Noto Sans KR",system-ui,sans-serif; font-size:14px; letter-spacing:-.01em; }
.me-root .num{ font-feature-settings:"tnum" 1; }
.me-src{ margin:0 0 10px; padding:8px 10px; border-radius:12px; background:#FFFBF0; border:1px solid #F1E2B8; }
.me-src-h{ display:flex; align-items:center; gap:6px; font-size:12px; color:#6B6B6B; }
.me-src p{ margin:6px 0 0; padding:6px 10px; border-radius:8px; background:#fff; border:1px solid #F1E2B8; white-space:pre-wrap; font-size:13px; line-height:1.35; color:#111; }
.me-src .nm-chk-tag{ display:inline-flex; align-items:center; height:20px; padding:0 7px; border-radius:6px; background:#FFF4DB; color:#8A5A00; font-size:11px; font-weight:600; }
.me-row.is-btn{ appearance:none; width:100%; background:transparent; border-left:0; border-right:0; border-top:0; text-align:left; color:inherit; font:inherit; }
.me-row.is-btn > b{ display:flex; align-items:center; gap:8px; font-weight:600; color:#111; min-width:0; }
.me-code{ font-style:normal; font-size:11px; font-weight:600; color:#444; background:#F1F1F1; border-radius:6px; padding:2px 6px; flex:none; }
.me-grid{ margin-top:10px; background:#fff; border:1px solid #ECECEC; border-radius:14px; overflow:hidden; display:flex; flex-direction:column; }
.me-gr{ appearance:none; border:0; border-bottom:1px solid #F1F1F1; background:#fff; width:100%; display:grid; grid-template-columns:minmax(0,1fr) 52px 64px 72px; gap:6px; align-items:center; padding:10px 12px; text-align:right; font-size:14px; color:#111; }
.me-gr > :first-child{ text-align:left; }
.me-gr.is-head{ background:#FAFAFA; padding:8px 12px; font-size:12px; color:#6B6B6B; }
.me-gr em{ font-style:normal; font-size:11px; color:#999; margin-left:1px; }
.me-gr-n{ display:flex; flex-direction:column; align-items:flex-start; gap:3px; min-width:0; }
.me-gr-n b{ font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:100%; }
.me-src p.me-hint{ margin-top:10px; padding:8px 10px; border-radius:10px; background:#FFF4E5; color:#8A4B00; font-size:13px; font-weight:600; }
.me-nocode{ font-style:normal; font-size:11px; font-weight:700; color:#fff; background:#E5484D; border-radius:6px; padding:2px 6px; margin-right:6px; vertical-align:2px; }
.me-pick{ margin:4px 0 14px; padding:8px; border-radius:12px; background:#F4F4F4; display:flex; flex-direction:column; gap:8px; }
.me-newit{ position:relative; z-index:3000; }
.me-sh-src{ margin:0 0 10px; padding:6px 10px; border-radius:10px; background:#FFFBF0; border:1px solid #F1E2B8; max-height:92px; overflow:auto; font-size:13px; line-height:1.45; color:#6B6B6B; white-space:pre-wrap; }
.me-sh-src .is-hit{ color:#111; font-weight:700; background:#FFEFC2; border-radius:4px; margin:0 -4px; padding:0 4px; }
.me-pick-h{ font-size:13px; font-weight:700; }
.me-pick-chips{ display:flex; flex-wrap:nowrap; gap:6px; overflow-x:auto; -webkit-overflow-scrolling:touch; scrollbar-width:none; }
.me-pick-chips::-webkit-scrollbar{ display:none; }
.me-pick-chips button{ flex:none; white-space:nowrap; height:34px; padding:0 11px; border-radius:10px; border:1px solid #DADADA; background:#fff; font:inherit; font-size:14px; color:#111; display:inline-flex; align-items:center; gap:6px; }
.me-pick-chips button em{ font-style:normal; font-size:12px; color:#6B6B6B; }
.me-pick-chips button.is-all{ border-style:dashed; color:#444; }
.me-pick-list{ max-height:220px; overflow:auto; display:flex; flex-direction:column; gap:4px; }
.me-pick-list button{ text-align:left; padding:9px 12px; border-radius:10px; border:0; background:#fff; font:inherit; display:flex; flex-direction:column; gap:2px; color:#111; }
.me-pick-list button em{ font-style:normal; font-size:12px; color:#6B6B6B; }
.me-search.is-sm{ height:42px; }
.me-relink{ margin-left:8px; border:0; background:none; padding:0; font:inherit; font-size:12px; color:#111; text-decoration:underline; }
.me-root button{ font-family:inherit; color:#111; cursor:pointer; }
.me-root input,.me-root select{ font-family:inherit; color:#111; }
.me-root :focus-visible{ outline:2px solid #111; outline-offset:2px; }
.me-top{ display:flex; align-items:center; gap:4px; padding:calc(env(safe-area-inset-top,0px) + 8px) 8px 6px; }
.me-title{ flex:1; font-size:16px; font-weight:600; padding-left:4px; }
.me-ico{ width:44px; height:44px; flex:none; border:0; border-radius:10px; background:transparent; display:grid; place-items:center; }
.me-ico.is-soft{ width:40px; height:40px; background:#F3F3F3; }
.me-body{ flex:1; overflow-y:auto; -webkit-overflow-scrolling:touch; padding:18px 16px 20px; display:flex; flex-direction:column; gap:12px; }
.me-body > *{ flex-shrink:0; }
.me-h{ margin:4px 0 0; font-size:24px; font-weight:700; letter-spacing:-.03em; }
.me-search{ display:flex; align-items:center; gap:10px; background:#EEEEEE; border-radius:12px; padding:0 16px; height:52px; color:#555; }
.me-search input{ flex:1; min-width:0; border:0; background:transparent; font-size:16px; outline:none; }
.me-sub{ display:flex; justify-content:space-between; font-size:13px; color:#444; padding-top:4px; }
.me-tray{ background:#EEEEEE; border-radius:14px; padding:6px; display:flex; flex-direction:column; gap:6px; }
.me-card{ appearance:none; border:0; background:#fff; border-radius:10px; min-height:64px; padding:10px 14px; display:flex; align-items:center; gap:12px; text-align:left; color:#999; width:100%; }
.me-card.is-sel{ box-shadow:inset 0 0 0 1.5px #111; }
.me-card.is-line{ align-items:flex-start; }
.me-card > b{ color:#111; font-size:15px; white-space:nowrap; }
.me-c-main{ flex:1; min-width:0; display:flex; flex-direction:column; gap:3px; }
.me-c-main b{ font-size:15px; font-weight:600; color:#111; }
.me-c-main em{ font-style:normal; font-size:12px; color:#6B6B6B; }
.me-link{ font-style:normal; font-size:13px; color:#6B6B6B; }
.me-av{ width:40px; height:40px; flex:none; border-radius:50%; background:#111; color:#fff; display:grid; place-items:center; font-size:14px; font-weight:600; }
.me-av.is-sm{ width:26px; height:26px; font-size:12px; }
.me-qty{ height:32px; min-width:32px; padding:0 10px; border-radius:16px; background:#111; color:#fff; font-size:13px; font-weight:600; display:grid; place-items:center; box-sizing:border-box; }
.me-add{ width:36px; height:36px; flex:none; border-radius:50%; border:1px solid #D6D6D6; display:grid; place-items:center; color:#111; }
.me-empty{ background:#fff; border-radius:10px; padding:18px 14px; font-size:13px; color:#6B6B6B; text-align:center; }
.me-chip{ align-self:flex-start; display:flex; align-items:center; gap:8px; height:36px; padding:0 12px 0 5px; border-radius:999px; background:#fff; border:1px solid #E2E2E2; font-size:14px; font-weight:600; }
.me-chip em{ font-style:normal; font-weight:400; font-size:12px; color:#6B6B6B; }
.me-seg{ display:flex; background:#EEEEEE; border-radius:10px; padding:4px; gap:4px; }
.me-seg button{ flex:1; height:36px; border:0; border-radius:7px; background:transparent; font-size:13px; }
.me-seg button.is-on{ background:#fff; font-weight:600; }
.me-seg.is-sm button{ flex:none; padding:0 18px; font-size:14px; }
.me-more{ height:44px; border:0; border-radius:10px; background:transparent; display:flex; align-items:center; justify-content:center; gap:6px; font-size:14px; color:#444; }
.me-form{ background:#fff; border-radius:14px; border:1px solid #ECECEC; display:flex; flex-direction:column; }
.me-row{ min-height:54px; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:6px 10px 6px 16px; font-size:15px; border-bottom:1px solid #F1F1F1; }
.me-row:last-child{ border-bottom:0; }
.me-row > span{ color:#6B6B6B; flex:none; }
.me-row input,.me-row select{ min-width:0; flex:1; text-align:right; border:0; background:transparent; font-size:15px; font-weight:600; outline:none; padding:8px 6px; }
.me-row select{ appearance:none; -webkit-appearance:none; direction:rtl; }
.me-row.is-col input{ text-align:right; }
.me-sum{ display:flex; justify-content:space-between; font-size:14px; color:#555; padding:0 4px; }
.me-foot{ padding:10px 16px calc(env(safe-area-inset-bottom,0px) + 16px); border-top:1px solid #ECECEC; background:#F8F8F8; display:flex; flex-direction:column; gap:8px; }
.me-foot:empty{ display:none; }
.me-err{ margin:0; font-size:13px; color:#C2410C; font-weight:500; }
.me-total{ display:flex; justify-content:space-between; align-items:baseline; }
.me-total span{ font-size:14px; font-weight:600; }.me-total b{ font-size:24px; font-weight:700; letter-spacing:-.02em; }
.me-root.is-pick{ background:#fff; }
.me-root.is-pick .me-top{ border-bottom:1px solid #EDEDED; padding-bottom:8px; }
.me-root.is-pick .me-body{ padding-top:10px; gap:6px; }
.me-root.is-pick .me-search{ background:#F3F3F3; height:34px; border-radius:9px; padding:0 10px; gap:8px; }
.me-root.is-pick .me-search input{ font-size:14px; }
.me-root.is-pick .me-search svg{ width:14px; height:14px; }
.me-root.is-pick .me-body > .me-seg{ padding:2px; border-radius:8px; gap:2px; }
.me-root.is-pick .me-body > .me-seg button{ height:24px; font-size:12.5px; border-radius:6px; }
.me-root.is-pick .me-chip{ height:28px; font-size:13px; padding:0 10px 0 4px; gap:6px; }
.me-root.is-pick .me-av.is-sm{ width:20px; height:20px; font-size:10px; }
.me-root.is-pick .me-tray{ background:transparent; padding:0; gap:0; border-radius:0; margin:0 -16px; }
.me-root.is-pick .me-card{ border-radius:0; min-height:54px; padding:8px 20px; border-bottom:1px solid #F1F1F1; }
.me-root.is-pick .me-c-main{ gap:1px; }
.me-root.is-pick .me-card.is-sel{ box-shadow:none; }
.me-root.is-pick .me-c-main b{ font-size:16px; font-weight:500; }
.me-root.is-pick .me-c-main em{ font-size:13px; color:#8A8A8A; }
.me-root.is-pick .me-card > svg{ color:#BDBDBD; }
.me-root.is-pick .me-av{ width:36px; height:36px; background:#F1F1F1; color:#444; }
.me-root.is-pick .me-qty{ background:transparent; color:#111; font-size:17px; font-weight:700; padding:0; }
.me-root.is-pick .me-add{ border:0; background:#F3F3F3; width:34px; height:34px; }
.me-root.is-pick .me-sub{ padding:6px 4px 0; color:#6B6B6B; }
.me-root.is-pick .me-sub b{ font-weight:500; }
.me-root.is-pick .me-chip{ border:0; background:#F3F3F3; }
.me-root.is-pc{ background:#fff; }
.me-root.is-pc .me-foot{ flex-direction:row; align-items:center; gap:8px; background:#fff; }
.me-root.is-pc .me-total{ flex:1; justify-content:flex-start; gap:8px; }
.me-root.is-pc .me-total span{ font-size:13px; font-weight:400; color:#6B6B6B; }
.me-root.is-pc .me-total b{ font-size:20px; }
.me-root.is-pc .me-save{ height:44px; padding:0 18px; border-radius:10px; font-size:14px; }
.me-cancel{ height:44px; padding:0 16px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:14px; font-weight:600; flex:none; }
.me-pf{ display:grid; grid-template-columns:1fr 1fr; gap:12px 10px; }
.me-f{ display:flex; flex-direction:column; gap:6px; min-width:0; }
.me-f.is-wide{ grid-column:1 / -1; }
.me-f > span{ font-size:13px; color:#444; }
.me-req{ font-style:normal; color:#111; font-weight:700; }
.me-box{ appearance:none; -webkit-appearance:none; box-sizing:border-box; width:100%; height:42px; border:0; border-radius:10px; background:#F1F1F1; padding:0 12px; display:flex; align-items:center; gap:10px; font-size:14px; color:#111; outline:none; text-align:left; }
.me-box:focus,.me-box:focus-within{ box-shadow:inset 0 0 0 1.5px #111; }
.me-box > b{ flex:1; min-width:0; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.me-box > svg{ color:#888; flex:none; }
.me-box .nmd{ flex:1; }
.me-f .me-seg{ height:42px; box-sizing:border-box; padding:3px; }
.me-f .me-seg button{ flex:1; height:36px; padding:0; }
.me-tbl{ margin-top:6px; border:1px solid #E6E6E6; border-radius:12px; overflow-x:auto; -webkit-overflow-scrolling:touch; }
.me-tbl table{ border-collapse:collapse; min-width:100%; font-size:13px; }
.me-tbl th{ height:34px; background:#FAFAFA; color:#6B6B6B; font-weight:500; font-size:12px; text-align:center; white-space:nowrap; padding:0 8px; border-bottom:1px solid #E6E6E6; border-right:1px solid #EFEFEF; }
.me-tbl td{ height:44px; padding:0 8px; text-align:right; white-space:nowrap; border-bottom:1px solid #EFEFEF; border-right:1px solid #EFEFEF; font-feature-settings:"tnum" 1; }
.me-tbl th:last-child,.me-tbl td:last-child{ border-right:0; }
.me-tbl tr:last-child td{ border-bottom:0; }
.me-tbl tbody tr{ cursor:pointer; }
.me-tbl tbody tr:active td{ background:#F6F6F6; }
.me-tbl .is-no{ width:30px; min-width:30px; padding:0 4px; text-align:center; }
.me-tbl td.is-no span{ display:inline-grid; place-items:center; min-width:20px; height:20px; border:1px solid #DDD; border-radius:5px; font-size:11px; color:#555; }
.me-tbl .c-name{ text-align:left; min-width:120px; }
.me-tbl .c-spec,.me-tbl .c-unit,.me-tbl .c-memo{ text-align:left; }
.me-tbl .c-memo{ min-width:80px; }
.me-tn{ display:flex; align-items:center; gap:6px; }
.me-tn b{ font-weight:500; }
.me-tbl tr.is-add td{ color:#888; text-align:left; }
.me-tbl tr.is-add td:last-child{ font-size:13px; }
.me-save{ height:56px; border:0; border-radius:14px; background:#111; color:#fff !important; font-size:16px; font-weight:600; flex:none; }
.me-sh-btns .me-save{ flex:1; }
.me-next{ height:56px; border:0; border-radius:14px; background:#111; color:#fff !important; display:flex; align-items:center; padding:0 8px 0 18px; gap:10px; }
.me-cnt{ background:#F4A27A; color:#111; font-size:13px; font-weight:700; border-radius:6px; padding:2px 8px; }
.me-next-t{ flex:1; text-align:left; font-size:15px; font-weight:600; color:#fff; }
.me-next-b{ height:40px; padding:0 16px; border-radius:10px; background:#fff; color:#111; font-size:15px; font-weight:600; display:grid; place-items:center; }
.me-sheet-root{ position:absolute; inset:0; z-index:2; }
.me-scrim{ position:absolute; inset:0; border:0; background:rgba(17,17,17,.45); width:100%; }
.me-sheet{ position:absolute; left:0; right:0; bottom:0; max-height:calc(100% - 40px); overflow-y:auto; background:#fff; border-radius:22px 22px 0 0; padding:10px 20px calc(env(safe-area-inset-bottom,0px) + 20px); display:flex; flex-direction:column; gap:16px; box-shadow:0 -12px 40px rgba(0,0,0,.18); animation:meUp .2s cubic-bezier(.2,.8,.3,1); }
@keyframes meUp{ from{ transform:translateY(60px); } }
.me-grip{ align-self:center; width:40px; height:5px; border-radius:3px; background:#D6D6D6; }
.me-sh-head{ display:flex; justify-content:space-between; align-items:flex-start; gap:12px; }
.me-sh-head h2{ margin:0 0 4px; font-size:20px; font-weight:700; letter-spacing:-.02em; }
.me-sh-head span{ font-size:13px; color:#6B6B6B; }
.me-fld{ display:flex; flex-direction:column; gap:8px; }
.me-fld > span{ display:flex; justify-content:space-between; align-items:baseline; font-size:13px; font-weight:600; color:#444; }
.me-fld > span em{ font-style:normal; font-weight:400; font-size:12px; color:#6B6B6B; }
.me-stepper{ display:flex; align-items:center; gap:10px; }
.me-stepper > button{ width:60px; height:60px; flex:none; border:0; border-radius:14px; background:#EEEEEE; display:grid; place-items:center; }
.me-stepper > button.is-dark{ background:#111; color:#fff !important; }
.me-stepper label{ flex:1; height:60px; border-radius:14px; border:2px solid #111; display:flex; align-items:center; justify-content:center; gap:6px; box-sizing:border-box; }
.me-stepper input{ width:96px; border:0; outline:none; text-align:right; font-size:28px; font-weight:700; background:transparent; }
.me-stepper em{ font-style:normal; font-size:16px; color:#6B6B6B; }
.me-quick{ display:flex; gap:6px; }
.me-quick button{ flex:1; height:40px; border:1px solid #E2E2E2; border-radius:10px; background:#fff; font-size:14px; }
.me-input{ height:52px; border-radius:12px; background:#EEEEEE; display:flex; align-items:center; padding:0 16px; gap:6px; }
.me-input input{ flex:1; min-width:0; border:0; outline:none; background:transparent; font-size:18px; font-weight:600; }
.me-input em{ font-style:normal; color:#6B6B6B; }
.me-info{ margin:0; font-size:12px; color:#6B6B6B; }
.me-amt{ display:flex; justify-content:space-between; align-items:center; padding:14px 16px; border-radius:12px; background:#F8F8F8; }
.me-amt span{ font-size:13px; color:#6B6B6B; }.me-amt b{ font-size:20px; font-weight:700; }
.me-sh-btns{ display:flex; gap:8px; }
.me-del{ height:56px; padding:0 22px; border:1px solid #E2E2E2; border-radius:14px; background:#fff; font-size:15px; }
`;
  document.head.appendChild(s);
})();
Object.assign(window, { MobileEntry, useNarrowScreen });

/* ── 공통 날짜 입력: 연 / 월 / 일 순서 고정 (브라우저 언어와 무관) + 달력 버튼 ──
   <input type="date"> 와 같은 쓰임: value="YYYY-MM-DD", onChange(e) → e.target.value */
const NmDate = React.forwardRef(function NmDate(props, ref) {
  /* 나머지 속성(...rest)은 파일 간 전역 이름(_excluded) 충돌을 피하려고 직접 고름 */
  const { value, onChange, onKeyDown, className, style, min, max, disabled } = props;
  const rest = {}; Object.keys(props).forEach(k => { if (/^(data-|aria-)/.test(k) || k === "id" || k === "name" || k === "onFocus" || k === "autoFocus") rest[k] = props[k]; });
  const split = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ""); return m ? [m[1], m[2], m[3]] : ["", "", ""]; };
  const [p, setP] = useState(() => split(value));
  const yR = useRef(null), mR = useRef(null), dR = useRef(null), nR = useRef(null);
  React.useImperativeHandle(ref, () => ({ focus: () => yR.current?.focus(), get value() { return value; } }), [value]);
  useEffect(() => { const s = split(value); if (s.join("-") !== p.join("-")) setP(s); }, [value]);
  const emit = (v) => onChange && onChange({ target: { value: v }, currentTarget: { value: v } });
  const valid = (y, m, d) => { if (y.length !== 4 || !m || !d) return ""; const mm = Math.min(12, Math.max(1, +m)), last = new Date(+y, mm, 0).getDate(), dd = Math.min(last, Math.max(1, +d)); return `${y}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`; };
  const put = (i, raw, len, next) => {
    const v = raw.replace(/\D/g, "").slice(0, len);
    const np = p.slice(); np[i] = v; setP(np);
    if (np.every(x => !x)) emit("");
    else if (np[0].length === 4 && np[1].length === 2 && np[2].length === 2) { const ok = valid(...np); if (ok) emit(ok); }
    if (v.length === len && next) next.current?.focus();
  };
  const fix = () => {
    if (p.every(x => !x)) return;
    const y = p[0] ? p[0].padStart(4, "20").slice(-4) : String(new Date().getFullYear());
    const ok = valid(y, p[1] || "1", p[2] || "1"); if (!ok) return;
    setP(split(ok)); if (ok !== value) emit(ok);
  };
  const onBlurAll = (e) => { if (!e.currentTarget.contains(e.relatedTarget)) fix(); };
  const key = (prev, next, last) => (e) => {
    if (e.key === "Backspace" && !e.currentTarget.value && prev) { e.preventDefault(); prev.current?.focus(); return; }
    if (e.key === "Enter" && !last) { e.preventDefault(); next.current?.focus(); return; }
    if (e.key === "Enter" && last) fix();
    if (last && onKeyDown) onKeyDown(e);
  };
  return (
    <span className={"nmd " + (className || "")} style={style} onBlur={onBlurAll} data-disabled={disabled ? "1" : undefined}>
      <input ref={yR} className="nmd-y" value={p[0]} inputMode="numeric" maxLength={4} disabled={disabled} {...rest} onChange={(e) => put(0, e.target.value, 4, mR)} onKeyDown={key(null, mR, false)} aria-label="연" />
      <i>/</i>
      <input ref={mR} className="nmd-m" value={p[1]} inputMode="numeric" maxLength={2} disabled={disabled} onChange={(e) => put(1, e.target.value, 2, dR)} onKeyDown={key(yR, dR, false)} aria-label="월" />
      <i>/</i>
      <input ref={dR} className="nmd-d" value={p[2]} inputMode="numeric" maxLength={2} disabled={disabled} onChange={(e) => put(2, e.target.value, 2, null)} onKeyDown={key(mR, null, true)} aria-label="일" />
      <button type="button" className="nmd-cal" tabIndex={-1} title="달력" disabled={disabled}
        onClick={() => { const n = nR.current; if (!n) return; try { n.showPicker ? n.showPicker() : n.focus(); } catch (e) { n.focus(); } }}>
        <svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="16" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
      </button>
      <input ref={nR} type="date" className="nmd-native" tabIndex={-1} aria-hidden="true" value={/^\d{4}-\d{2}-\d{2}$/.test(value || "") ? value : ""} min={min} max={max || "9999-12-31"}
        onChange={(e) => { if (e.target.value) { setP(split(e.target.value)); emit(e.target.value); } }} />
    </span>
  );
});
window.NmDate = NmDate;
(function injectNmDateCss(){
  if (document.getElementById("nmd-css")) return;
  const s = document.createElement("style"); s.id = "nmd-css";
  s.textContent = `
.nmd{ display:inline-flex !important; align-items:center; gap:1px; position:relative; box-sizing:border-box; white-space:nowrap; cursor:text; }
.nmd > input:not(.nmd-native){ appearance:none; border:0 !important; outline:0; background:transparent !important; box-shadow:none !important; padding:0 !important; margin:0; height:auto !important; min-width:0;
  font:inherit; font-family:Inter,"Noto Sans KR",sans-serif; font-variant-numeric:tabular-nums; color:inherit; text-align:center; }
.nmd > input.nmd-y{ flex:none !important; width:4.4ch !important; } .nmd > input.nmd-m, .nmd > input.nmd-d{ flex:none !important; width:2.4ch !important; }
.nmd > i{ font-style:normal; color:var(--ink-3, #999); padding:0 1px; }
.nmd-cal{ appearance:none; border:0; background:transparent; padding:0 0 0 6px; margin-left:auto; color:var(--ink-3, #888); cursor:pointer; display:inline-grid; place-items:center; flex:none; }
.nmd-cal:hover{ color:var(--ink, #111); }
.nmd-cal svg{ width:16px; height:16px; }
.nmd-native{ position:absolute; left:0; bottom:0; width:100%; height:0; padding:0; border:0; opacity:0; pointer-events:none; }
.nmd:focus-within{ border-color: var(--ink, #111); }
.nmd[data-disabled]{ opacity:.6; }
`;
  document.head.appendChild(s);
})();

/* ── 공통 시간 입력: HH:MM (24시간, 브라우저 언어와 무관) ── value "HH:MM", onChange(e) → e.target.value */
function NmTime(props) {
  const { value, onChange, className, style, disabled } = props;
  const [t, setT] = useState(value || "");
  useEffect(() => { setT(value || ""); }, [value]);
  const emit = (v) => onChange && onChange({ target: { value: v }, currentTarget: { value: v } });
  const norm = (raw) => { const d = String(raw || "").replace(/\D/g, "").slice(0, 4); if (!d) return ""; const h = Math.min(23, +(d.length <= 2 ? d : d.slice(0, d.length - 2))), m = d.length <= 2 ? 0 : Math.min(59, +d.slice(-2)); return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"); };
  const onCh = (e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); const v = d.length > 2 ? d.slice(0, 2) + ":" + d.slice(2) : d; setT(v); if (d.length === 4) emit(norm(d)); else if (!d) emit(""); };
  const fix = () => { const v = norm(t); setT(v); if (v !== (value || "")) emit(v); };
  return <input className={className} style={style} disabled={disabled} value={t} inputMode="numeric" maxLength={5} onChange={onCh} onBlur={fix} onKeyDown={(e) => { if (e.key === "Enter") fix(); }} />;
}
window.NmTime = NmTime;

/* ★ 줄 입력 표 (공통) — 재고 조정·단위 연결 등 팝업 안의 품목 줄
   <div className="nm-lt" style={{"--lt-cols": "44px 120px 1fr 32px"}}>
     <div className="nm-lt-row nm-lt-hd">…</div>
     <div className="nm-lt-row"><span className="nm-lt-no">1</span><span className="nm-lt-c is-w" data-l="품목코드"><NmItemCell …/></span> … <button className="nm-lt-x"/></div>
   PC = 표, 휴대폰(760px 이하) = 줄마다 카드 (칸 이름은 data-l, is-w = 한 줄 전체, is-t = 굵게) */
function nmItemFind(items, q) {
  const t = String(q || "").trim().toLowerCase();
  if (!t) return items;
  const cd = (x) => String(x.code || x.id || "").toLowerCase();
  const ex = items.filter(x => cd(x) === t), st = items.filter(x => cd(x) !== t && cd(x).startsWith(t));
  const rest = items.filter(x => !ex.includes(x) && !st.includes(x) && [x.code, x.name, x.spec, x.unit, x.barcode].join(" ").toLowerCase().includes(t));
  return [...ex, ...st, ...rest];
}
function NmItemCell(props) {
  /* 품목코드 직접 입력: Enter·칸 이동 시 코드가 맞으면 연결 · 없으면 Enter 로 검색 팝업 · 빈칸 더블클릭 = 검색 팝업 */
  const items = props.items || [], ex = (props.exclude || []).map(String);
  const [q, setQ] = React.useState(null);
  const [pop, setPop] = React.useState(null);
  const cur = items.find(x => String(x.code || x.id) === String(props.value || ""));
  const shown = cur ? String(cur.code || cur.id) : String(props.value || "");
  const pool = items.filter(x => !(typeof nmItemStopped === "function" && nmItemStopped(x)) && !ex.includes(String(x.code || x.id)));
  const exact = (t) => { const k = String(t || "").trim().toLowerCase(); return k ? pool.find(x => String(x.code || x.id).toLowerCase() === k) : null; };
  const pick = (x) => { props.onChange(String(x.code || x.id)); setQ(null); };
  return (
    <span className="nm-lt-pick">
      <input className="nm-lt-in is-mono" autoFocus={props.autoFocus} value={q != null ? q : shown} autoComplete="off" enterKeyHint="next"
        onDoubleClick={() => { if (!String(q != null ? q : shown).trim()) setPop({ q: "" }); }}
        onFocus={() => setQ(shown)}
        onChange={(e) => setQ(e.target.value)}
        onBlur={() => { if (q == null) return; const t = q.trim(); const hit = exact(t); if (hit) pick(hit); else { if (!t && props.value) props.onChange(""); setQ(null); } }}
        onKeyDown={(e) => {
          if (e.key !== "Enter") return;
          e.preventDefault();
          const t = String(q != null ? q : shown).trim(); const hit = exact(t);
          if (hit) { pick(hit); setQ(String(hit.code || hit.id)); }
          else setPop({ q: t });
        }} />
      {pop ? <NmItemSearchPop items={pool} q0={pop.q} onPick={(x) => { setPop(null); pick(x); }} onClose={() => setPop(null)} /> : null}
    </span>
  );
}
/* ★ 품목 검색 팝업 (공통) — 품목코드 빈칸 더블클릭. ↑↓ 이동 · Enter 선택 · F2 신규 · Esc 닫기 */
function nmReadItemsForPick() { try { const v = JSON.parse(localStorage.getItem(NM_LIST_KEY.품목)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function NmItemSearchPop(props) {
  const [q, setQ] = React.useState(props.q0 || "");
  const [aq, setAq] = React.useState(props.q0 || "");   /* 목록에 반영된 검색어 — Enter 로 반영 */
  const [act, setAct] = React.useState(0);
  const [newOpen, setNewOpen] = React.useState(false);
  const src = (props.items || nmReadItemsForPick()).filter(x => !nmItemStopped(x));
  const rowsAll = nmItemFind(src, aq);
  const pg = useNmPage(rowsAll, aq); const rows = pg.paged;
  React.useEffect(() => { setAct(0); }, [pg.page]);
  React.useEffect(() => { setAct(0); }, [aq]);
  const inRef = React.useRef(null), listRef = React.useRef(null);
  React.useEffect(() => { const t = setTimeout(() => inRef.current && inRef.current.focus(), 30); return () => clearTimeout(t); }, []);
  React.useEffect(() => { const el = listRef.current && listRef.current.children[act]; el && el.scrollIntoView && el.scrollIntoView({ block: "nearest" }); }, [act]);
  const canNew = !!window.ItemEntryModal;
  React.useEffect(() => {
    const fn = (e) => {
      if (newOpen) return;
      if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); props.onClose(); }
      else if (e.key === "F2") { e.preventDefault(); e.stopImmediatePropagation(); if (canNew) setNewOpen(true); }
      else if (e.key === "F8") { e.stopImmediatePropagation(); }
    };
    window.addEventListener("keydown", fn, true); return () => window.removeEventListener("keydown", fn, true);
  });
  const key = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setAct(a => Math.min(rows.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAct(a => Math.max(0, a - 1)); }
    else if (e.key === "PageDown") { e.preventDefault(); pg.setPage(p => Math.min(pg.count, p + 1)); }
    else if (e.key === "PageUp") { e.preventDefault(); pg.setPage(p => Math.max(1, p - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); if (q !== aq) { setAq(q); return; } if (rows[act]) props.onPick(rows[act]); }
  };
  return ReactDOM.createPortal(
    <div className="nmsp-root" onMouseDown={(e) => { if (e.target === e.currentTarget) props.onClose(); }}>
      <div className="nmsp" role="dialog" aria-modal="true" aria-label="품목 검색">
        <header className="nmsp-head"><h3>품목 검색<em>{rowsAll.length}</em></h3><button type="button" className="nmsp-x" aria-label="닫기" onClick={props.onClose}>✕</button></header>
        <label className="nmsp-q"><input ref={inRef} value={q} onChange={(e) => { setQ(e.target.value); if (!e.target.value) setAq(""); }} onKeyDown={key} enterKeyHint="search" autoComplete="off" spellCheck={false} /></label>
        <div className="nmsp-row nmsp-hd"><span>품목코드</span><span>품목명</span><span className="nmsp-spec">규격</span><span>단위</span></div>
        <div className="nmsp-list" ref={listRef}>
          {rows.length ? rows.map((x, i) => (
            <button key={(x.id || x.code) + "-" + i} type="button" className={"nmsp-row" + (i === act ? " is-act" : "")} onMouseEnter={() => setAct(i)} onClick={() => props.onPick(x)}>
              <span className="is-mono">{x.code || x.id}</span><span className="is-name">{x.name}</span><span className="nmsp-spec">{x.spec || ""}</span><span>{x.unit || ""}</span>
            </button>
          )) : <div className="nmsp-empty">검색 결과가 없습니다</div>}
        </div>
        <footer className="nmsp-foot">
          <NmPager page={pg.page} count={pg.count} onPage={(n) => { pg.setPage(n); setTimeout(() => { const el = document.querySelector(".nmsp-list"); if (el) el.scrollTop = 0; }, 0); }} pos="is-pick" />
          <span>{rowsAll.length}건 · ↑↓ 이동 · Enter 선택{canNew ? " · F2 신규" : ""}</span>
          {canNew ? <button type="button" className="nmsp-new" onClick={() => setNewOpen(true)}>+ 신규 <kbd>F2</kbd></button> : null}
        </footer>
      </div>
      {newOpen && canNew ? <window.ItemEntryModal initialName={q.trim()} onSaved={(it) => { setNewOpen(false); props.onPick(it); }} onClose={() => setNewOpen(false)} /> : null}
    </div>, document.body);
}
window.NmItemSearchPop = NmItemSearchPop;
window.NmItemCell = NmItemCell; window.nmItemFind = nmItemFind;
(function injectNmLtCss(){
  if (document.getElementById("nm-lt-css")) return;
  const s = document.createElement("style"); s.id = "nm-lt-css";
  s.textContent = `
.nm-lt{ border:1px solid #EAEAEA; border-radius:10px; overflow:visible; background:#fff; }
.nm-lt-row{ display:grid; grid-template-columns:var(--lt-cols); align-items:center; border-top:1px solid #F0F0F0; min-height:40px; }
.nm-lt-row:first-child{ border-top:0; }
.nm-lt-hd{ background:#FAFAFA; font-size:12.5px; color:#6B6B6B; min-height:36px; border-radius:10px 10px 0 0; }
.nm-lt-hd > span, .nm-lt-ft > span{ padding:0 10px; } .nm-lt-row .r{ text-align:right; }
.nm-lt-ft{ background:#FAFAFA; font-weight:600; border-radius:0 0 10px 10px; }
.nm-lt-no{ text-align:center; color:#9A9A9A; font-size:12.5px; }
.nm-lt-c{ padding:0 4px; min-width:0; }
.nm-lt-ro{ padding:0 10px; font-size:13.5px; color:#333; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.nm-lt-in{ width:100%; height:32px; border:1px solid transparent; border-radius:6px; background:transparent; padding:0 6px; font:13.5px Inter,"Noto Sans KR",sans-serif; color:#111; box-sizing:border-box; box-shadow:none; }
.nm-lt-in:hover{ border-color:#E6E6E6; }
.nm-lt-in:focus{ outline:0 !important; border-color:#111 !important; background:#fff; box-shadow:none !important; } .nm-lt-in.r{ text-align:right; }
.nm-lt-pick{ position:relative; display:block; }
.nm-lt-x{ appearance:none; border:0; background:none; color:#C4C4C4; width:28px; height:28px; display:grid; place-items:center; cursor:pointer; } .nm-lt-x svg{ width:13px; height:13px; } .nm-lt-x:hover{ color:#111; }
.nmsp-root{ position:fixed; inset:0; z-index:300; background:rgba(17,17,17,.32); display:grid; place-items:start center; padding:10vh 16px 16px; }
.nmsp{ width:720px; max-width:100%; max-height:76vh; background:#fff; border-radius:16px; box-shadow:0 24px 60px rgba(0,0,0,.22); display:flex; flex-direction:column; overflow:hidden; }
.nmsp-head{ display:flex; align-items:center; justify-content:space-between; padding:14px 18px 12px 24px; border-bottom:1px solid #EEE; }
.nmsp-head h3{ margin:0; font:700 19px "Noto Sans KR",Inter,sans-serif; color:#111; display:flex; align-items:center; gap:8px; }
.nmsp-head em{ font:600 12px Inter,sans-serif; font-style:normal; color:#8A8A8A; background:#F2F2F2; border-radius:999px; padding:1px 7px; }
.nmsp-x{ appearance:none; border:0; background:none; width:34px; height:34px; border-radius:8px; cursor:pointer; color:#333; font-size:16px; } .nmsp-x:hover{ background:#F3F3F3; }
.nmsp-q{ display:flex; align-items:center; padding:12px 24px; border-bottom:1px solid #EEE; }
.nmsp-q input{ flex:1; border:0 !important; outline:0 !important; box-shadow:none !important; padding:0 !important; height:auto !important; font:600 16px "Noto Sans KR",Inter,sans-serif; color:#111; background:none; min-width:0; }
.nmsp-row{ display:grid; grid-template-columns:100px minmax(120px,1.4fr) 110px 70px; gap:12px; align-items:center; padding:0 24px; min-height:42px; font:13.5px "Noto Sans KR",Inter,sans-serif; color:#333; text-align:left; }
.nmsp-hd{ background:#FAFAFA; color:#6B6B6B; font-size:12.5px; min-height:38px; border-bottom:1px solid #EEE; }
.nmsp-list{ overflow-y:auto; min-height:90px; flex:1; }
.nmsp-list .nmsp-row{ appearance:none; border:0; border-bottom:1px solid #F3F3F3; background:#fff; width:100%; cursor:pointer; }
.nmsp-list .nmsp-row.is-act{ background:#F3F3F3; }
.nmsp-row span{ min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.nmsp-row .is-name{ font-weight:600; color:#111; } .nmsp-row .is-mono{ font-family:Inter,monospace; font-variant-numeric:tabular-nums; }
.nmsp-empty{ padding:36px 0; text-align:center; color:#6B6B6B; font-size:14px; }
.nmsp-foot{ display:flex; align-items:center; justify-content:space-between; padding:12px 20px; border-top:1px solid #EEE; background:#FAFAFA; font-size:12.5px; color:#6B6B6B; }
.nmsp-new{ appearance:none; border:0; background:#111; color:#fff; height:40px; padding:0 16px; border-radius:10px; font:700 14px "Noto Sans KR",Inter,sans-serif; display:inline-flex; align-items:center; gap:10px; cursor:pointer; }
.nmsp-new kbd{ font:600 11px Inter,sans-serif; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.25); border-radius:5px; padding:1px 6px; }
@media (max-width:760px){
  .nmsp-root{ padding:0; place-items:end stretch; }
  .nmsp{ width:100%; max-height:88vh; border-radius:16px 16px 0 0; }
  .nmsp-row{ grid-template-columns:76px minmax(0,1fr) 56px; gap:10px; padding:0 16px; min-height:48px; }
  .nmsp-spec{ display:none; }
  .nmsp-q{ padding:12px 16px; } .nmsp-q input{ font-size:16px; }
  .nmsp-foot > span{ display:none; } .nmsp-foot{ justify-content:flex-end; }
}
.nm-lt-add{ appearance:none; border:0; background:none; padding:6px 0; text-align:left; font:500 13px Inter,"Noto Sans KR",sans-serif; color:#111; cursor:pointer; align-self:flex-start; }
@media (max-width:760px){
  .nm-lt{ border:0; background:transparent; display:flex; flex-direction:column; gap:10px; }
  .nm-lt-hd{ display:none !important; }
  .nm-lt-row{ position:relative; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; padding:10px 34px 10px 10px; border:1px solid #EAEAEA !important; border-radius:10px; background:#fff; min-height:0; align-items:end; }
  .nm-lt-row > .nm-lt-no{ display:none; }
  .nm-lt-row > .nm-lt-x{ position:absolute; right:3px; top:4px; }
  .nm-lt-c{ padding:0; min-width:0; }
  .nm-lt-c.is-w{ grid-column:span 2; } .nm-lt-c.is-f{ grid-column:1/-1; }
  .nm-lt-c[data-l]::before{ content:attr(data-l); display:block; font-size:11px; font-weight:400; color:#8A8A8A; margin:0 0 3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .nm-lt-ro{ display:block; padding:0; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; line-height:38px; }
  .nm-lt-ro[data-l]::before{ line-height:1.3; }
  .nm-lt-ro::after{ content:"\\200b"; }
  .nm-lt-c.is-t{ font-weight:600; }
  .nm-lt-in{ height:38px; background:#F3F3F3; font-size:16px; padding:0 8px; border-radius:8px; }
  .nm-lt-ft{ display:flex !important; justify-content:flex-end; padding:10px 12px; border:0 !important; background:transparent; }
  .nm-lt-ft > span:not(.nm-lt-sum){ display:none; }
}`;
  document.head.appendChild(s);
})();


/* 거래처·계좌·사원은 코드를 함께 쓴다 (한 코드 = 하나만) */
function nmSharedCodes() {
  const rd = (k) => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  return [...rd(NM_LIST_KEY.거래처).map(p => String(p.code || p.id || "")), ...rd(NM_LIST_KEY.계좌).map(x => String(x.code || "")), ...rd(NM_LIST_KEY.사원).map(x => String(x.code || ""))].filter(Boolean);
}
window.nmSharedCodes = nmSharedCodes;
function nmMasterNextCode(list) { const n = list.reduce((m, x) => { const v = parseInt(String(x.code || "").replace(/\D/g, ""), 10); return isNaN(v) ? m : Math.max(m, v); }, 0) + 1; return String(n).padStart(5, "0"); }
function nmBankAccounts() { try { const v = JSON.parse(localStorage.getItem(NM_LIST_KEY.계좌)); return Array.isArray(v) ? v.filter(x => !x.stopped) : null; } catch (e) { return null; } }
function nmEmployees() { try { const v = JSON.parse(localStorage.getItem(NM_LIST_KEY.사원)); return Array.isArray(v) ? v.filter(x => !x.stopped) : null; } catch (e) { return null; } }
window.nmBankAccounts = nmBankAccounts; window.nmEmployees = nmEmployees;



/* 목록 검색창: 글자는 입력칸에만, Enter 를 눌러야 목록에 반영(지우면 바로 전체). 모든 목록 검색창 공통 */
function useNmQueryInput(query, setQuery) {
  const [draft, setDraft] = React.useState(query || "");
  React.useEffect(() => { setDraft(query || ""); }, [query]);
  return {
    value: draft,
    onChange: (e) => { const v = e.target.value; setDraft(v); if (!v) setQuery(""); },
    onKeyDown: (e) => { if (e.key === "Enter") { e.preventDefault(); setQuery(e.currentTarget.value); } }
  };
}
window.useNmQueryInput = useNmQueryInput;

/* ══ 매크로 (매출·매입 입력) ══════════════════════════════════════════
   저장: nonamed.macros.v1 = [{ id, name, scope:"매출"|"매입"|"둘다", mode:"auto"|"manual",
     cond:{ partnerCode:""(=아무 거래처) | 코드, partnerName },
     acts:[ { type:"items", items:[{ code, name, qty, price }] },
            { type:"fill", target:칸키("mgr"|상단항목키), targetLabel, src:"partner"|"text"|"today", key:거래처항목키, value } ] }]
   거래처·품목은 코드로 기억(이름이 같아도 정확히). 실행은 입력창에서만, AI 는 '말로 만들기'에만 씀. */
const NM_MACRO_KEY = "nonamed.macros.v1";
const NM_MACRO_PFIELDS = [["phone", "전화번호"], ["mobile", "휴대전화"], ["ceo", "대표자"], ["addr", "주소"], ["addrDetail", "상세주소"], ["zip", "우편번호"], ["biz", "사업자번호"], ["fax", "팩스"], ["email", "이메일"], ["industry", "업태"], ["category", "종목"], ["note", "메모"], ["grp1", "그룹1"], ["grp2", "그룹2"], ["name", "거래처명"], ["code", "거래처코드"]];
function nmMacrosRead() { try { const v = JSON.parse(localStorage.getItem(NM_MACRO_KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function nmMacrosWrite(list) { try { localStorage.setItem(NM_MACRO_KEY, JSON.stringify(list)); } catch (e) {} window.dispatchEvent(new CustomEvent("nm:macros")); }
function useNmMacros() {
  const [list, setList] = React.useState(nmMacrosRead);
  React.useEffect(() => { const f = () => setList(nmMacrosRead()); window.addEventListener("nm:macros", f); window.addEventListener("storage", f); return () => { window.removeEventListener("nm:macros", f); window.removeEventListener("storage", f); }; }, []);
  return list;
}
function nmMacroLive(m, kind) { return !m.off && nmMacroFor(m, kind); }
function nmMacroFor(m, kind) { if (kind === "입출금" || m.scope === "입출금") return m.scope === kind; return !m.scope || m.scope === "둘다" || m.scope === kind; }
function nmMacroPartner(code) { const c = String(code || ""); return c ? (readPartnerList().find(p => String(p.code || p.id) === c) || null) : null; }
const NM_WD = ["일", "월", "화", "수", "목", "금", "토"];
/* 조건 목록 (옛 형식 cond:{partnerCode} 도 읽음). 모두 맞아야 실행 */
function nmMacroConds(m) {
  if (Array.isArray(m.conds)) return m.conds;
  const c = m.cond || {};
  return c.partnerCode || c.ambiguous ? [{ field: "partner", code: String(c.partnerCode || ""), name: c.partnerName || "" }] : [];
}
/* 조건의 거래처·품목: 하나(code) 또는 여러 개(codes, 그중 하나면 맞음) */
function nmMacroCodes(c) { const a = (c.codes || []).map(String).filter(Boolean); return a.length ? a : (c.code ? [String(c.code)] : []); }
function nmMacroNames(c) { const a = (c.names || []).filter(Boolean); return a.length ? a : (c.name ? [c.name] : []); }
function nmMacroPCond(m) { const c = nmMacroConds(m).find(x => x.field === "partner"); const cs = c ? nmMacroCodes(c) : []; return cs.length === 1 ? { code: cs[0], name: nmMacroNames(c)[0] || "", codes: cs } : { code: "", name: "", codes: cs }; }
function nmMacroCondOk(c, form) {
  const d = String(form.date || "");
  const dt = /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + "T00:00:00") : null;
  const cmp = (a, b, op) => { a = String(a == null ? "" : a).trim(); b = String(b == null ? "" : b).trim(); if (!b) return op === "비어 있음" ? !a : true; if (op === "포함") return a.includes(b); if (op === "아님") return a !== b; return a === b; };
  switch (c.field) {
    case "partner": { const cs = nmMacroCodes(c); return !cs.length || cs.includes(String(form.partnerCode || "")); }
    case "weekday": return !(c.days || []).length || (!!dt && c.days.includes(dt.getDay()));
    case "monthday": { if (!dt) return false; if (c.day === "말일") { const nx = new Date(dt.getTime()); nx.setDate(dt.getDate() + 1); return nx.getDate() === 1; } const n = Number(c.day) || 0; return !n || dt.getDate() === n; }
    case "date": return !c.value || d === c.value;
    case "mgr": return cmp(form.mgr, c.value, c.op);
    case "status": return !c.value || (form.status || "완료") === c.value;
    default:
      if (/^hdr:/.test(c.field)) return cmp((form.hdr || {})[c.field.slice(4)], c.value, c.op);
      if (/^pf:/.test(c.field)) { const p = nmMacroPartner(form.partnerCode); return cmp(p && p[c.field.slice(3)], c.value, c.op); }
      if (/^ef:/.test(c.field)) { let e = null; try { e = (typeof nmEmployees === "function" ? nmEmployees() : []).find(x => x.name === form.mgr) || null; } catch (x) {} return cmp(e && e[c.field.slice(3)], c.value, c.op); }
      if (/^itf:/.test(c.field)) return true;
      return true;
  }
}
function nmMacroCondText(c) {
  if (c.field === "partner" || c.field === "item") { const ns = nmMacroNames(c), cs = nmMacroCodes(c); const list = ns.length ? ns : cs; return (c.field === "item" ? "품목명" : "거래처명") + " = " + (list.length ? list.slice(0, 3).join("·") + (list.length > 3 ? " 외 " + (list.length - 3) : "") : "?"); }
  if (c.field === "weekday") return "요일 = " + (c.days || []).slice().sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)).map(x => NM_WD[x]).join("·");
  if (c.field === "monthday") return "매월 " + (c.day === "말일" ? "말일" : (c.day || "?") + "일");
  if (c.field === "date") return "거래일자 = " + (c.value || "?");
  if (c.field === "status") return "상태 = " + (c.value || "?");
  return (c.label || (c.field === "mgr" ? "담당자" : c.field)) + " " + (c.op || "=") + " " + (c.value || "");
}
/* 거래처가 없어도 되는 실행(초기값·저장·줄 규칙)용: 조건만 봄 */
function nmMacroMatchAny(m, form) { return nmMacroConds(m).every(c => c.field === "item" || /^(line|itf):/.test(c.field) || nmMacroCondOk(c, form)); }
function nmMacroSnap(f) { return JSON.stringify([f.lines, f.hdr, f.mgr, f.date, f.status]); }
function nmMacroMatch(m, form, skipPartner) {
  if (!skipPartner && !String((form && form.partnerCode) || "")) return false;
  return nmMacroConds(m).every(c => (skipPartner && c.field === "partner") || c.field === "item" || /^(line|itf):/.test(c.field) || nmMacroCondOk(c, form));
}
function nmMacroToday() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
/* ── 매크로 엔진 ──
   실행 시점 m.trigger: "init"(새 입력창 열 때·초기값) | "auto"(조건 칸이 바뀔 때) | "save"(저장할 때) | "manual"(버튼). 옛 m.mode 도 읽음.
   할 일: items(품목 넣기) · set(칸 바꾸기) · 옛 fill(칸 채우기 → set 으로 읽음)
   set = { target:"date"|"mgr"|"status"|"hdr:<키>"|"line:<키>", how, value, src, formula, attr:{kind:"round"|"prop"|"value", step, mode, req, lock, hide, src} }
   how: default(원래 계산값) · keep(기존값 유지) · text(직접 입력) · info(정보 불러오기) · calc(계산식) · last(마지막으로 작성한 전표) · attr(속성)
   st = { fills:{칸:넣은값}, fillRank:{칸:순위}, items:Set(매크로id), lineDone:Set } — 같은 입력창에서 두 번 넣지 않음. 조건이 새로 맞으면 이미 들어 있는 값(사람이 넣은 값 포함)도 바꿈 */
function nmMacroTrigger(m) { return m.trigger || (m.mode === "manual" ? "manual" : "auto"); }
function nmMacroActs(m) {
  return (m.acts || []).map(a => a.type !== "fill" ? a : {
    type: "set", target: a.target === "mgr" ? "mgr" : "hdr:" + a.target, targetLabel: a.targetLabel,
    how: a.src === "text" ? "text" : "info", value: a.value || "", src: a.src === "today" ? "today" : "partner:" + (a.key || "")
  });
}
function nmMacroRound(v, step, mode) {
  const n = Number(String(v == null ? "" : v).replace(/,/g, "")); if (!isFinite(n) || String(v).trim() === "") return v;
  const st = Number(step) || 1; const k = n / st;
  const r = mode === "올림" ? Math.ceil(k - 1e-9) : mode === "반올림" ? Math.round(k) : Math.floor(k + 1e-9);
  const out = r * st; const dec = (String(step).split(".")[1] || "").length;
  return dec ? out.toFixed(dec) : String(Math.round(out));
}
function nmMacroNum(v) { const n = Number(String(v == null ? "" : v).replace(/,/g, "")); return isFinite(n) ? n : 0; }
/* 계산식: {라벨} 을 값으로 바꾼 뒤 숫자와 사칙연산·괄호·% 만 허용 */
function nmMacroCalc(formula, vars) {
  let ok = true;
  const ex = String(formula || "").replace(/\{([^}]+)\}/g, (_, k) => { const key = k.trim(); if (!(key in vars)) { ok = false; return "0"; } return "(" + nmMacroNum(vars[key]) + ")"; });
  if (!ok || !/^[\d\s+\-*/().%]+$/.test(ex)) return null;
  try { const v = Function("\"use strict\";return (" + ex.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)") + ")")(); return isFinite(v) ? Math.round(v * 10000) / 10000 : null; } catch (e) { return null; }
}
function nmMacroCondLine(c, l) {
  if (c.field === "item") { const cs = nmMacroCodes(c); return !cs.length || cs.includes(String(l.code || "")); }
  if (/^itf:/.test(c.field)) { const it = l.code ? (readItemList().find(x => String(x.code || x.id) === String(l.code)) || {}) : {}; const a = String(it[c.field.slice(4)] == null ? "" : it[c.field.slice(4)]).trim(), b = String(c.value == null ? "" : c.value).trim(); if (c.op === "비어 있음") return !a; if (!b) return true; if (c.op === "포함") return a.includes(b); if (c.op === "아님") return a !== b; return a === b; }
  if (/^line:/.test(c.field)) { const k = c.field.slice(5); const v = (l[k] != null ? l[k] : (l.custom || {})[k]); const a = String(v == null ? "" : v).trim(), b = String(c.value == null ? "" : c.value).trim();
    if (c.op === "비어 있음") return !a; if (!b) return true; if (c.op === "포함") return a.includes(b); if (c.op === "아님") return a !== b; return a === b; }
  return true;
}
function nmMacroLineKeyVal(l, k) { return l[k] != null && l[k] !== "" ? l[k] : ((l.custom || {})[k] != null ? l.custom[k] : ""); }
function nmMacroApply(m, form, opt) {
  const st = opt.state || { fills: {}, items: new Set() };
  if (!st.fillRank) st.fillRank = {};
  if (!st.lineDone) st.lineDone = new Set();
  const rank = opt.rank != null ? opt.rank : 999;
  let f = { ...form, lines: (form.lines || []).slice(), hdr: { ...(form.hdr || {}) } };
  const partner = nmMacroPartner(f.partnerCode);
  const merge = m.dup !== "new";
  const lineConds = nmMacroConds(m).filter(c => c.field === "item" || /^(line|itf):/.test(c.field));
  const emp = () => { try { return (typeof nmEmployees === "function" ? nmEmployees() : []).find(e => e.name === f.mgr) || null; } catch (e) { return null; } };
  const info = (src, l) => {
    if (!src) return "";
    if (src === "today") return nmMacroToday();
    const [kind, key] = src.split(":");
    if (kind === "partner") return String((partner && partner[key]) || "");
    if (kind === "item") { const it = l && l.code ? (readItemList().find(x => String(x.code || x.id) === String(l.code)) || {}) : {}; return String(it[key] != null ? it[key] : ""); }
    if (kind === "employee") { const e = emp(); return String((e && e[key]) || ""); }
    return "";
  };
  const last = () => (opt.lastRecord ? opt.lastRecord() : null);
  const headGet = (t) => t === "mgr" ? (f.mgr || "") : t === "date" ? (f.date || "") : t === "status" ? (f.status || "") : (f.hdr[t.slice(4)] || "");
  const headSet = (t, v) => { if (t === "mgr") f.mgr = v; else if (t === "date") f.date = v; else if (t === "status") f.status = v; else f.hdr[t.slice(4)] = v; };
  const headVars = () => {
    const v = {}; (opt.headTargets || []).forEach(t => { v[t.label] = headGet(t.key); });
    let sq = 0, ss = 0, sv = 0; f.lines.forEach(l => { if (!l.code) return; const q = nmMacroNum(l.qty), p = nmMacroNum(l.price), sup = q * p; sq += q; ss += sup; sv += (opt.lineVat ? opt.lineVat(l) : 0); });
    v["수량합계"] = sq; v["공급가합계"] = ss; v["부가세합계"] = sv; v["합계"] = ss + sv; return v;
  };
  const lineVars = (l) => { const v = headVars(); (opt.lineTargets || []).forEach(t => { v[t.label] = t.key === "supply" ? nmMacroNum(l.qty) * nmMacroNum(l.price) : t.key === "vat" ? (opt.lineVat ? opt.lineVat(l) : nmMacroNum(l.vat)) : nmMacroLineKeyVal(l, t.key); }); return v; };
  const claim = (key, cur) => {   /* true 면 이 매크로가 바꿔도 됨 */
    if (opt.force) return true;
    if (st.fillRank[key] != null && st.fillRank[key] < rank && cur !== "" && cur != null) return false;   /* 위쪽 매크로가 채운 칸 */
    return true;
  };
  const mark = (key, v) => { st.fills[key] = v; st.fillRank[key] = rank; };
  nmMacroActs(m).forEach(a => {
    if (a.type === "items") {
      if (opt.skipHead || st.items.has(m.id)) return;
      const its = (a.items || []).filter(x => x.code);
      if (!its.length) return;
      st.items.add(m.id);
      let r = f.lines.findIndex(l => !(l.code || l.name)); if (r < 0) r = f.lines.length;
      its.forEach((x) => {
        const it = opt.itemOf(x.code) || {}; const q = Number(x.qty) || 1;
        if (merge) { const ex = f.lines.findIndex(l => String(l.code || "") === String(x.code)); if (ex >= 0) { const l = f.lines[ex]; f.lines[ex] = { ...l, qty: String((Number(l.qty) || 0) + q) }; return; } }
        while (r < f.lines.length && (f.lines[r].code || f.lines[r].name)) r++;
        while (r >= f.lines.length) f.lines.push(opt.blankLine());
        f.lines[r] = { ...f.lines[r], code: String(x.code), name: it.name || x.name || "", spec: it.spec || "", unit: it.unit || f.lines[r].unit || "",
          price: x.price !== "" && x.price != null ? Number(x.price) || 0 : (it.price != null ? it.price : ""), tax: it.tax || "과세", qty: String(q) };
        r++;
      });
      const lastL = f.lines[f.lines.length - 1];
      if (lastL && (lastL.code || lastL.name || lastL.qty || lastL.price)) f.lines.push(opt.blankLine());
      return;
    }
    if (a.type !== "set" || !a.target) return;
    if (a.how === "attr" && a.attr && a.attr.kind === "prop") return;   /* 칸 속성은 nmMacroProps 가 화면에 */
    if (!/^line:/.test(a.target)) {
      if (opt.skipHead) return;
      const t = a.target, cur = headGet(t);
      if (a.how === "keep") { mark(t, cur); return; }
      if (!claim(t, cur)) return;
      let v;
      if (a.how === "default") v = t === "date" ? nmMacroToday() : t === "status" ? "완료" : (opt.headDefault ? opt.headDefault(t) : "");
      else if (a.how === "text") v = String(a.value || "");
      else if (a.how === "info" || (a.how === "attr" && a.attr && a.attr.kind === "value")) v = info(a.how === "info" ? a.src : a.attr.src, null);
      else if (a.how === "calc") { const r = nmMacroCalc(a.formula, headVars()); if (r == null) return; v = String(r); }
      else if (a.how === "last") { const rec = last(); if (!rec) return; v = t === "mgr" ? rec.mgr : t === "date" ? rec.date : t === "status" ? rec.status : (rec.hdr || {})[t.slice(4)]; if (v == null) return; v = String(v === "—" ? "" : v); }
      else if (a.how === "attr" && a.attr && a.attr.kind === "round") v = nmMacroRound(cur, a.attr.step, a.attr.mode);
      else return;
      mark(t, v); headSet(t, v);
      return;
    }
    /* 품목 줄: 품목이 있는 줄마다(조건의 품목·줄 칸에 맞는 줄만) */
    const k = a.target.slice(5);
    f.lines = f.lines.map((l, ri) => {
      if (!(opt.lineOk ? opt.lineOk(l) : l.code)) return l;
      if (!lineConds.every(c => nmMacroCondLine(c, l))) return l;
      const doneKey = m.id + "|" + a.target + "|" + ri + "|" + (opt.lineSig ? opt.lineSig(l) : l.code);
      if (opt.lineOnce && st.lineDone.has(doneKey)) return l;
      const fk = "L" + ri + ":" + k + ":" + (opt.lineSig ? opt.lineSig(l) : l.code);
      const cur = nmMacroLineKeyVal(l, k);
      if (a.how === "keep") { mark(fk, cur); st.lineDone.add(doneKey); return l; }
      if (!opt.force && st.fillRank[fk] != null && st.fillRank[fk] < rank) return l;
      let v;
      const it = (opt.itemOf && opt.itemOf(l.code)) || {};
      if (a.how === "default") v = k === "price" ? (it.price != null ? it.price : "") : k === "vat" ? "" : k === "qty" ? "1" : k === "spec" ? (it.spec || "") : k === "unit" ? (it.unit || "") : k === "tax" ? (it.tax || "과세") : "";
      else if (a.how === "text") v = String(a.value || "");
      else if (a.how === "info" || (a.how === "attr" && a.attr && a.attr.kind === "value")) v = info(a.how === "info" ? a.src : a.attr.src, l);
      else if (a.how === "calc") { const r = nmMacroCalc(a.formula, lineVars(l)); if (r == null) return l; v = String(r); }
      else if (a.how === "last") { const rec = last(); if (!rec) return l; const ll = (rec.lines || []).find(x => String(x.code || "") === String(l.code)); if (!ll) return l; v = ll[k] != null ? ll[k] : (ll.custom || {})[k]; if (v == null) return l; v = String(v); }
      else if (a.how === "attr" && a.attr && a.attr.kind === "round") { const base = k === "vat" && (cur === "" || cur == null) && opt.lineVat ? opt.lineVat(l) : k === "supply" ? nmMacroNum(l.qty) * nmMacroNum(l.price) : cur; v = nmMacroRound(base, a.attr.step, a.attr.mode); }
      else return l;
      st.lineDone.add(doneKey); mark(fk, v);
      if (k === "supply") { const q = nmMacroNum(l.qty) || 1; return { ...l, price: String(Math.round(nmMacroNum(v) / q * 100) / 100) }; }
      if (opt.lineDirect && opt.lineDirect.includes(k)) return { ...l, [k]: v };
      if (["code", "name", "spec", "unit", "qty", "price", "tax", "memo", "vat"].includes(k)) return { ...l, [k]: k === "qty" || k === "price" || k === "vat" ? String(v).replace(/,/g, "") : v };
      return { ...l, custom: { ...(l.custom || {}), [k]: v } };
    });
  });
  return f;
}
/* 칸 속성(필수·잠금·숨김): 조건이 맞는 매크로의 속성을 모음 → { 칸: { req, lock, hide } } */
function nmMacroProps(macros, kind, form) {
  const out = {};
  (macros || []).forEach(m => {
    if (!nmMacroFor(m, kind) || m.off) return;
    if (form && form.chk && !m.collected) return;   /* 수집된(카톡·사진) 전표에는 '수집된 전표에도 적용' 매크로만 */
    if (!nmMacroConds(m).every(c => c.field === "item" || /^line:/.test(c.field) || nmMacroCondOk(c, form))) return;
    nmMacroActs(m).forEach(a => {
      if (a.type !== "set" || a.how !== "attr" || !a.attr || a.attr.kind !== "prop") return;
      const o = out[a.target] || (out[a.target] = {});
      if (a.attr.req) o.req = true; if (a.attr.lock) o.lock = true; if (a.attr.hide) o.hide = true;
    });
  });
  return out;
}
/* 실행할 매크로 고르기: 목록 순서대로, '다른 매크로 실행 안 함' 매크로가 있으면 그 하나만 */
function nmMacroPick(ms, all) {
  const order = (all || []).map(x => x.id);
  const sorted = ms.slice().sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const ex = sorted.find(m => m.stop);
  return ex ? [ex] : sorted;
}
/* 조건이 겹칠 수 있는지(같은 화면·같이 맞을 수 있는 조건) */
function nmMacroOverlap(a, b) {
  const sa = a.scope || "둘다", sb = b.scope || "둘다";
  if (sa !== "둘다" && sb !== "둘다" && sa !== sb) return false;
  const ca = nmMacroConds(a), cb = nmMacroConds(b);
  for (const x of ca) for (const y of cb) {
    if (x.field !== y.field) continue;
    if (x.field === "partner") { const a = nmMacroCodes(x), b = nmMacroCodes(y); if (a.length && b.length && !a.some(v => b.includes(v))) return false; }
    if (x.field === "weekday" && (x.days || []).length && (y.days || []).length && !(x.days || []).some(d => (y.days || []).includes(d))) return false;
    if (x.field === "monthday" && x.day && y.day && x.day !== y.day) return false;
    if ((x.field === "date" || x.field === "status") && x.value && y.value && x.value !== y.value) return false;
    if ((x.field === "mgr" || /^(hdr|pf):/.test(x.field)) && (x.op || "=") === "=" && (y.op || "=") === "=" && x.value && y.value && x.value !== y.value) return false;
  }
  return true;
}
/* 왼쪽 목록용 짧은 글: 항목명(적용 내용) */
function nmMacroActText(a, labs, eq) {
  if (a.type === "items") { const its = (a.items || []).filter(x => x.code || x.name); const t = its.slice(0, 2).map(x => (x.name || x.code) + " " + (x.qty || 1)).join(", ") + (its.length > 2 ? " 외 " + (its.length - 2) : ""); return eq ? "품목=" + t : "품목명(" + t + ")"; }
  const TL = { mgr: "담당자", date: "거래일자", status: "상태", partner: "거래처명", "line:qty": "수량", "line:price": "단가", "line:supply": "공급가액", "line:vat": "부가세", "line:spec": "규격", "line:unit": "단위", "line:memo": "메모" };
  const lab = a.targetLabel || TL[a.target] || (labs && labs[a.target]) || String(a.target || "?").replace(/^(hdr|line):/, "");
  const srcText = (src) => {
    if (!src) return "?"; if (src === "today") return "오늘";
    const [k, f] = src.split(":");
    const fl = (nmMasterFields(k === "partner" ? "partner" : k === "item" ? "item" : "employee").find(x => x[0] === f) || [0, f])[1];
    return (k === "partner" ? "거래처 " : k === "item" ? "품목 " : "담당자 ") + fl;
  };
  const at = a.attr || {};
  const stepTxt = (st) => ({ "0.001": "소수3", "0.01": "소수2", "0.1": "소수1", "1": "1원", "10": "10원", "100": "100원", "1000": "1,000원" })[String(st || "1")] || st;
  const d = a.how === "default" ? "기본" : a.how === "keep" ? "유지" : a.how === "text" ? (a.value || "?") : a.how === "info" ? srcText(a.src) : a.how === "calc" ? (a.formula || "?") : a.how === "last" ? "최신전표"
    : a.how === "attr" ? ((at.kind || "round") === "round" ? stepTxt(at.step) + " " + (at.mode || "절사") : at.kind === "prop" ? ([at.req && "필수", at.lock && "잠금", at.hide && "숨김"].filter(Boolean).join("·") || "속성") : srcText(at.src)) : "?";
  return eq ? lab + "=" + d : lab + "(" + d + ")";
}
/* 목록: 제목 = 바꾸는 칸 + 실행 시점 (예: 담당자 자동변경), 내용 = 거래처=송파 이면 담당자=홍길동 */
function nmMacroCondShort(c) {
  const list = (a) => a.slice(0, 3).join("·") + (a.length > 3 ? " 외 " + (a.length - 3) : "");
  if (c.field === "partner" || c.field === "item") { const ns = nmMacroNames(c), cs = nmMacroCodes(c); return (c.field === "item" ? "품목" : "거래처") + "=" + (list(ns.length ? ns : cs) || "?"); }
  if (c.field === "weekday") return "요일=" + (c.days || []).slice().sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)).map(x => NM_WD[x]).join("·");
  if (c.field === "monthday") return "매월 " + (c.day === "말일" ? "말일" : (c.day || "?") + "일");
  if (c.field === "date") return "거래일자=" + (c.value || "?");
  if (c.field === "status") return "상태=" + (c.value || "?");
  const lab = String(c.label || (c.field === "mgr" ? "담당자" : c.field)).replace(/^품목 줄의 /, "");
  const op = c.op || "=";
  return op === "=" ? lab + "=" + (c.value || "") : op === "비어 있음" ? lab + " 비어 있음" : lab + " " + op + " " + (c.value || "");
}
function nmMacroTitle(m, labs) {
  const TL = { mgr: "담당자", date: "거래일자", status: "상태", "line:qty": "수량", "line:price": "단가", "line:supply": "공급가액", "line:vat": "부가세", "line:spec": "규격", "line:unit": "단위", "line:memo": "메모" };
  const names = [];
  nmMacroActs(m).forEach(a => { const n = a.type === "items" ? "품목" : (a.targetLabel || TL[a.target] || (labs && labs[a.target]) || String(a.target || "").replace(/^(hdr|line):/, "")); if (n && !names.includes(n)) names.push(n); });
  const tr = ({ init: "초기값", auto: "자동변경", save: "저장 시 변경", manual: "버튼 실행" })[nmMacroTrigger(m)];
  return (names.join("·") || "매크로") + " " + tr;
}
function nmMacroLine(m, labs) {
  const cs = nmMacroConds(m).map(nmMacroCondShort), as = nmMacroActs(m).map(a => nmMacroActText(a, labs, true));
  return (cs.length ? cs.join(", ") + " 이면 " : "") + as.join(", ");
}
function nmMacroSummary(m) {
  const cs = nmMacroConds(m);
  const parts = nmMacroActs(m).map(nmMacroActText);
  return (cs.length ? cs.map(nmMacroCondText).join(", ") : "아무 거래처") + (parts.length ? " · " + parts.join(", ") : "");
}

/* 말로 만들기 — 화면 안 해석기(서버 AI 가 없거나 실패할 때도 동작) */
function nmMacroParseLocal(text, ctx) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  const flat = t.replace(/\s/g, "");
  const notes = [];
  const ps = readPartnerList().filter(p => !p.stopped && p.name);
  const its = (ctx.items || []).filter(x => x.name);
  /* 조건: 거래처 · 요일 · 매월 N일 · 날짜 · 담당자 · 상태 · 상단 항목 */
  const conds = [];
  let pName = "";
  /* 코드가 적혀 있으면 코드가 기준 (이름이 같은 거래처·품목이 여러 개여도 정확히) */
  const pByCode = {}, iByCode = {};
  ps.forEach(p => { pByCode[String(p.code || p.id)] = p; });
  its.forEach(x => { iByCode[String(x.code)] = x; });
  const codeToks = [];
  { const re = /[A-Za-z0-9][A-Za-z0-9_-]*/g; let mt;
    while ((mt = re.exec(t))) {
      const tok = mt[0], after = t.slice(mt.index + tok.length), before = t.slice(Math.max(0, mt.index - 8), mt.index);
      const numeric = /^\d+$/.test(tok);
      if (numeric && /^\s*(개|박스|box|kg|g|ea|EA|봉|단|망|팩|병|캔|원|일|시|월|년|%|번|줄|장|포|통|판|롤|세트|묶음|BOX|Kg|KG)/.test(after)) continue;
      const ctxP = /^\s*\)?\s*(거래처)?\s*(이면|면|일\s*때|일때|거래처)/.test(after) || /거래처\s*(코드)?\s*\(?\s*$/.test(before);
      const ctxCode = /코드\s*$/.test(before);
      const p = pByCode[tok], it = iByCode[tok];
      const nameNext = (x) => x && after.replace(/^[\s)]*/, "").replace(/\s/g, "").startsWith(String(x.name).replace(/\s/g, ""));
      if (p && (ctxP || (!it && (!numeric || tok.length >= 4 || /^0/.test(tok) || ctxCode || nameNext(p))))) codeToks.push({ kind: "p", tok, idx: mt.index, rec: p });
      else if (it && (!numeric || tok.length >= 4 || /^0/.test(tok) || ctxCode || nameNext(it))) codeToks.push({ kind: "i", tok, idx: mt.index, rec: it, after });
    }
  }
  const anyP = /(아무|모든|전체|어느)\s*거래처|거래처(명|를|을|가|이)?\s*(넣|입력|선택|고르|정하|정해|들어)/.test(t);
  const pTok = codeToks.find(c => c.kind === "p");
  if (pTok) { conds.push({ field: "partner", code: String(pTok.rec.code || pTok.rec.id), name: pTok.rec.name }); pName = pTok.rec.name; }
  else if (!anyP) {
    const hit = ps.filter(p => flat.includes(String(p.name).replace(/\s/g, ""))).sort((a, b) => b.name.length - a.name.length);
    if (hit.length) {
      const same = hit.filter(p => p.name === hit[0].name);
      pName = hit[0].name;
      if (same.length === 1) conds.push({ field: "partner", code: String(same[0].code || same[0].id), name: same[0].name });
      else { conds.push({ field: "partner", code: "", name: hit[0].name, ambiguous: true }); notes.push(`'${hit[0].name}' 거래처가 ${same.length}곳입니다. 코드를 골라 주세요.`); }
    } else {
      const m = /거래처(?:가|는|이)?\s*['"]?([가-힣A-Za-z0-9()]+?)['"]?\s*(?:이면|면|일\s*때|일때)/.exec(t) || /([가-힣A-Za-z0-9()]{2,})\s*거래처(?:이면|면|일\s*때|일때)/.exec(t);
      const nm = m ? m[1] : "";
      const cand = nm ? ps.filter(p => p.name.includes(nm)) : [];
      if (nm) {
        pName = nm;
        if (cand.length === 1) conds.push({ field: "partner", code: String(cand[0].code || cand[0].id), name: cand[0].name });
        else { conds.push({ field: "partner", code: "", name: nm, ambiguous: true }); notes.push(cand.length ? `'${nm}'(으)로 찾은 거래처가 ${cand.length}곳입니다. 골라 주세요.` : `'${nm}' 거래처를 찾지 못했습니다. 골라 주세요.`); }
      }
    }
  }
  /* 요일: 매주 화요일 / 월,수,금 / 평일 / 주말 */
  const days = [];
  if (/평일/.test(t)) days.push(1, 2, 3, 4, 5);
  if (/주말/.test(t)) days.push(6, 0);
  const wdRe = /([월화수목금토일])(?:요일|욜)/g; let w;
  while ((w = wdRe.exec(t))) days.push(NM_WD.indexOf(w[1]));
  const wdList = /([월화수목금토일])\s*[,·\/]\s*([월화수목금토일])(?:\s*[,·\/]\s*([월화수목금토일]))?(?:\s*[,·\/]\s*([월화수목금토일]))?/.exec(t);
  if (wdList) wdList.slice(1).filter(Boolean).forEach(x => days.push(NM_WD.indexOf(x)));
  const uniq = Array.from(new Set(days.filter(x => x >= 0)));
  if (uniq.length) conds.push({ field: "weekday", days: uniq });
  /* 매월 N일 / 말일 */
  const md = /(?:매월|매달|달마다)\s*(\d{1,2})\s*일/.exec(t);
  if (md) conds.push({ field: "monthday", day: String(Number(md[1])) });
  else if (/(매월|매달)?\s*말일/.test(t)) conds.push({ field: "monthday", day: "말일" });
  /* 특정 날짜 */
  const dd = /(\d{4})[-.\/년]\s*(\d{1,2})[-.\/월]\s*(\d{1,2})일?/.exec(t);
  if (dd) conds.push({ field: "date", value: dd[1] + "-" + String(dd[2]).padStart(2, "0") + "-" + String(dd[3]).padStart(2, "0") });
  /* 담당자 */
  const mg = /담당자?(?:가|는|이)?\s*['"]?([가-힣A-Za-z0-9]+?)['"]?\s*(?:이면|면|일\s*때|일때)/.exec(t);
  if (mg) conds.push({ field: "mgr", label: "담당자", op: "=", value: mg[1] });
  /* 거래처의 항목: "거래처의 주소가 광주이면", "거래처 업태가 도매면" (주소는 '포함') */
  NM_MACRO_PFIELDS.filter(x => !/^(name|code)$/.test(x[0])).sort((a, b) => b[1].length - a[1].length).forEach(([k, l]) => {
    const r = new RegExp("거래처\\s*의?\\s*" + l.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*(?:이|가|은|는|에)?\\s*['\"]?([^\\s'\",]+?)['\"]?\\s*(?:이|가)?\\s*(?:이면|면|일\\s*때|일때|포함되면|들어가면|있으면)").exec(t);
    if (r && !conds.some(c => c.field === "pf:" + k)) conds.push({ field: "pf:" + k, label: "거래처의 " + l, op: /^(addr|addrDetail|note|category|industry)$/.test(k) ? "포함" : "=", value: r[1].replace(/(이|가|에)$/, "") });
  });
  /* 상태 */
  if (/주문\s*(상태)?(이면|면|일\s*때)/.test(t)) conds.push({ field: "status", value: "주문" });
  else if (/완료\s*(상태)?(이면|면|일\s*때)/.test(t)) conds.push({ field: "status", value: "완료" });
  /* 상단 항목: "문자1이 택배면" */
  (ctx.targets || []).forEach(tg => {
    const lab = tg.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const r = new RegExp(lab + "\\s*(?:이|가|은|는)?\\s*['\"]?([^'\"\\s,]+?)['\"]?\\s*(?:이면|면|일\\s*때|일때)").exec(t);
    if (r) conds.push({ field: "hdr:" + tg.key, label: tg.label, op: "=", value: r[1] });
  });
  const acts = [];
  /* 품목: 이름이 들어 있고 뒤에 숫자가 있으면 수량 */
  const pFlat = pName.replace(/\s/g, "");
  const flatNoP = pFlat ? flat.split(pFlat).join("") : flat;
  const items = [];
  const codedNames = {};
  codeToks.filter(c => c.kind === "i").forEach(c => {
    const af = c.after.replace(/^\s*\)?\s*/, "");
    const nmF = String(c.rec.name).replace(/\s/g, "");
    const rest = af.replace(/\s/g, "").startsWith(nmF) ? af.replace(/\s/g, "").slice(nmF.length) : af.replace(/\s/g, "");
    const q = /^[x×*]?(\d+(?:\.\d+)?)/.exec(rest);
    const pr = /^[^,]{0,8}?(?:단가|에|@)(\d[\d,]*)원/.exec(rest);
    codedNames[nmF] = (codedNames[nmF] || 0) + 1;
    items.push({ pos: t.slice(0, c.idx).replace(/\s/g, "").length * 1000, code: String(c.rec.code), name: c.rec.name, qty: q ? q[1] : "1", price: pr ? pr[1].replace(/,/g, "") : "", ambiguous: 0, byCode: true });
  });
  const byName = {};
  its.forEach(x => { const k = String(x.name).replace(/\s/g, ""); (byName[k] = byName[k] || []).push(x); });
  const names = Object.keys(byName).filter(k => k.length >= 2 ? flatNoP.includes(k) : new RegExp("(^|[^가-힣])" + k + "($|[^가-힣])").test(t)).sort((a, b) => b.length - a.length);
  const taken = [];
  names.forEach(k => {
    if (codedNames[k]) return;   /* 코드로 이미 넣은 품목 이름은 다시 찾지 않음 */
    let i = flatNoP.indexOf(k);
    while (i >= 0 && taken.some(([a, b]) => i < b && i + k.length > a)) i = flatNoP.indexOf(k, i + 1);
    if (i < 0) return;
    taken.push([i, i + k.length]);
    const after = flatNoP.slice(i + k.length, i + k.length + 12);
    const q = /^[x×*]?(\d+(?:\.\d+)?)/.exec(after);
    const pr = /(?:단가|에|@)(\d[\d,]*)원/.exec(after);
    const list = byName[k];
    items.push({ pos: Math.max(0, t.replace(/\s/g, "").indexOf(k)) * 1000 + 1, code: list.length === 1 ? String(list[0].code) : "", name: list[0].name, qty: q ? q[1] : "1", price: pr ? pr[1].replace(/,/g, "") : "", ambiguous: list.length > 1 ? list.length : 0 });
    if (list.length > 1) notes.push(`'${list[0].name}' 품목이 ${list.length}개입니다. 코드를 골라 주세요.`);
  });
  items.sort((a, b) => a.pos - b.pos);
  if (items.length) acts.push({ type: "items", items: items.map(x => { const y = Object.assign({}, x); delete y.pos; delete y.byCode; return y; }) });
  /* 칸 채우기: "문자1에 전화번호", "메모에 '오전 배송' 넣어" */
  const targets = ctx.targets || [];
  const pf = [["전화번호", "phone"], ["전화", "phone"], ["휴대전화", "mobile"], ["휴대폰", "mobile"], ["핸드폰", "mobile"], ["대표자", "ceo"], ["대표", "ceo"], ["상세주소", "addrDetail"], ["주소", "addr"], ["우편번호", "zip"], ["사업자번호", "biz"], ["사업자", "biz"], ["팩스", "fax"], ["이메일", "email"], ["업태", "industry"], ["종목", "category"], ["거래처메모", "note"], ["그룹1", "grp1"], ["그룹2", "grp2"]];
  targets.slice().sort((a, b) => b.label.length - a.label.length).forEach(tg => {
    const lab = tg.label.replace(/\s/g, "");
    const i = flat.indexOf(lab + "에"); const j = i < 0 ? flat.indexOf(lab + "칸에") : i;
    if (j < 0) return;
    const rest = flat.slice(j + lab.length).replace(/^칸?에/, "");
    if (/^(오늘|오늘날짜|날짜)/.test(rest)) { acts.push({ type: "fill", target: tg.key, targetLabel: tg.label, src: "today" }); return; }
    const q = /^["'“‘]([^"'”’]+)["'”’]/.exec(rest);
    if (q) { const qs = new RegExp(tg.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*(?:칸)?\\s*에\\s*[\"'“‘]([^\"'”’]+)[\"'”’]").exec(t); acts.push({ type: "fill", target: tg.key, targetLabel: tg.label, src: "text", value: qs ? qs[1] : q[1] }); return; }
    const hitF = pf.find(([w]) => rest.replace(/^(거래처의?|거래처)/, "").startsWith(w));
    if (hitF) { acts.push({ type: "fill", target: tg.key, targetLabel: tg.label, src: "partner", key: hitF[1] }); return; }
    const v = /^(.+?)(?:을|를)?(?:넣|입력|적|채우|불러)/.exec(rest);
    if (v) acts.push({ type: "fill", target: tg.key, targetLabel: tg.label, src: "text", value: v[1] });
  });
  /* 담당자 지정: "담당자는 김철수", "담당자를 김철수로" — 사원 목록에서 찾음 */
  { const r = /담당자?\s*(?:는|은|를|을)\s*['"]?([가-힣A-Za-z0-9]+?)['"]?\s*(?:이다|입니다|다|로|으로|지정|넣|입력|$|[,.])/.exec(t);
    const nmv = r ? r[1].replace(/(으로|로|이다|이|가)$/, "") : "";
    if (nmv && !/^(최신|마지막|직전|필수|기본)/.test(nmv)) {
      const emps = (typeof nmEmployees === "function" ? (nmEmployees() || []) : []).filter(e => e.name === nmv || String(e.code || "") === nmv);
      acts.push({ type: "set", target: "mgr", targetLabel: "담당자", how: "text", value: emps.length === 1 ? emps[0].name : nmv, code: emps.length === 1 ? String(emps[0].code || "") : "" });
      if (emps.length !== 1) notes.push(emps.length ? `'${nmv}' 사원이 ${emps.length}명입니다. 골라 주세요.` : `'${nmv}' 사원을 사원 목록에서 찾지 못했습니다. 확인해 주세요.`);
    }
  }
  /* 칸 바꾸기: "단가는 최신 전표로", "부가세 10원 단위 절사", "단가는 {판매가}*0.9", "담당자 필수", "문자1 잠금" */
  const LT = [["단가", "line:price"], ["수량", "line:qty"], ["부가세", "line:vat"], ["공급가액", "line:supply"], ["공급가", "line:supply"], ["규격", "line:spec"], ["단위", "line:unit"], ["메모", "line:memo"]];
  const HT = [["담당자", "mgr"], ["거래일자", "date"], ["상태", "status"], ...(ctx.targets || []).map(tg => [tg.label, "hdr:" + tg.key])];
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  [...HT, ...LT].sort((a, b) => b[0].length - a[0].length).forEach(([lab, key]) => {
    const L = "(?<!원\\s*)(?<![가-힣])" + esc(lab);
    if (acts.some(a => a.type === "fill" && ("hdr:" + a.target === key || a.target === key))) return;
    const base = { type: "set", target: key, targetLabel: lab };
    if (new RegExp(L + "\\s*(?:은|는|을|를|칸은|칸을)?\\s*(?:최신|마지막|직전|지난)\\s*(?:전표|거래)").test(t)) { acts.push({ ...base, how: "last" }); return; }
    const rd = new RegExp(L + "\\s*(?:은|는|을|를)?\\s*(?:(\\d[\\d,]*)\\s*원\\s*단위|소수\\s*(첫|둘|셋)째\\s*자리|정수)?\\s*(?:에서|로|으로)?\\s*(절사|반올림|올림|버림)").exec(t);
    if (rd) { const step = rd[1] ? rd[1].replace(/,/g, "") : rd[2] ? ({ 첫: "0.1", 둘: "0.01", 셋: "0.001" })[rd[2]] : "1"; acts.push({ ...base, how: "attr", attr: { kind: "round", step, mode: rd[3] === "버림" ? "절사" : rd[3] } }); return; }
    const req = new RegExp(L + "\\s*(?:은|는|을|를|칸은|칸을)?\\s*(필수|꼭\\s*입력)").test(t), lock = new RegExp(L + "\\s*(?:은|는|을|를|칸은|칸을)?\\s*(잠금|잠가|잠그|못\\s*고치|수정\\s*못|고정)").test(t), hide = new RegExp(L + "\\s*(?:은|는|을|를|칸은|칸을)?\\s*(숨김|숨겨|안\\s*보이)").test(t);
    if (req || lock || hide) { acts.push({ ...base, how: "attr", attr: { kind: "prop", req, lock, hide: hide && !/^line:/.test(key) } }); return; }
    const df = new RegExp(L + "\\s*(?:은|는|을|를)?\\s*(?:기본\\s*설정|기본값|원래\\s*값)").test(t);
    if (df) { acts.push({ ...base, how: "default" }); return; }
    const cf = new RegExp(L + "\\s*(?:은|는|을|를)?\\s*(?:=|:)?\\s*(\\{[^}]+\\}[^가-힣,]*)").exec(t);
    if (cf && /\{/.test(cf[1])) { acts.push({ ...base, how: "calc", formula: cf[1].trim() }); return; }
  });
  if (!acts.length) notes.push("넣을 품목이나 칸을 찾지 못했습니다. 아래에서 직접 추가해 주세요.");
  const trigger = /저장\s*(할\s*때|하면|시|때)/.test(t) ? "save" : /(초기값|처음|새로\s*열|열\s*때|열면)/.test(t) ? "init" : "auto";
  const nm = (pName || (conds.length ? nmMacroCondText(conds[0]).replace(" = ", " ") : "아무 거래처")) + " · " + (items.length ? items[0].name + (items.length > 1 ? " 외 " + (items.length - 1) : "") : acts.length ? (acts[0].targetLabel || "") + " 채우기" : "매크로");
  return { macro: { id: "", name: nm.slice(0, 30), scope: ctx.kind || "둘다", trigger, conds, acts }, notes };
}
/* 서버 AI(nm-macro-ai) 로 이름만 뽑고, 코드 찾기는 화면에서. 서버가 없으면 화면 해석기 */
async function nmMacroParse(text, ctx) {
  const A = window.nmAuth;
  let sess = null; try { sess = JSON.parse(localStorage.getItem("nonamed.session.v1")); } catch (e) {}
  if (A && A.sb && A.sb.functions && sess && sess.companyId && sess.companyId !== "tpl") {
    try {
      const r = await Promise.race([
        A.sb.functions.invoke("nm-macro-ai", { body: { text: String(text).slice(0, 300), company: sess.companyId, targets: (ctx.targets || []).map(x => x.label), pfields: NM_MACRO_PFIELDS.map(x => x[1]) } }),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 20000)),
      ]);
      const sp = r && !r.error && r.data && r.data.spec;
      if (sp) {
        /* AI 가 정리한 문장을 화면 해석기 형식으로 다시 써서 코드까지 찾음 */
        const parts = [];
        if (sp.partnerCode && !sp.anyPartner) parts.push(String(sp.partnerCode) + " 거래처면");
        else if (sp.partner && !sp.anyPartner) parts.push(sp.partner + " 이면");
        else parts.push("아무 거래처");
        (sp.when || []).forEach(w => parts.push(String(w)));
        (sp.items || []).forEach(x => parts.push((x.code ? String(x.code) + " " : "") + String(x.name || "") + " " + (Number(x.qty) || 1) + (x.price ? " 단가" + x.price + "원" : "")));
        (sp.fills || []).forEach(x => parts.push(String(x.target || "") + "에 " + (x.src === "partner" ? "거래처" + String(x.field || "") : x.src === "today" ? "오늘" : "'" + String(x.value || "") + "'") + " 넣기"));
        const out = nmMacroParseLocal(parts.join(" , "), ctx);
        if (sp.reply) out.notes.unshift(sp.reply);
        return out;
      }
    } catch (e) {}
  }
  return nmMacroParseLocal(text, ctx);
}

/* 작은 검색 칸: 거래처·품목을 이름·코드로 찾아 고름 (같은 이름이 여러 개여도 코드로 구분) */
/* 매크로 창의 거래처·품목·사원 칸: 드롭다운 없이 '검색' — Enter 를 누르면 코드·이름이 딱 하나 맞을 때 바로, 아니면 입력창과 같은 검색 팝업(체크해서 여러 개) */
const NmMcSearchCtx = React.createContext(null);
function NmMcPick({ kind, value, placeholder, onPick, onPickMany, bad }) {
  const search = React.useContext(NmMcSearchCtx);
  if (search) return <NmMcSearchBox kind={kind} value={value} placeholder={placeholder} onPick={onPick} onPickMany={onPickMany} bad={bad} search={search} />;
  return <NmMcPickList kind={kind} value={value} placeholder={placeholder} onPick={onPick} bad={bad} />;
}
function nmMcSrc(kind) {
  return kind === "employee" ? (typeof nmEmployees === "function" ? (nmEmployees() || []) : []).map(e => ({ code: String(e.code || e.id || e.name), name: e.name }))
    : kind === "partner" ? readPartnerList().filter(p => !p.stopped).map(p => ({ code: String(p.code || p.id), name: p.name }))
    : readItemList().filter(x => !nmItemStopped(x)).map(x => ({ code: String(x.code || x.id), name: x.name }));
}
function NmMcSearchBox({ kind, value, placeholder, onPick, onPickMany, bad, search }) {
  const [q, setQ] = React.useState("");
  const [edit, setEdit] = React.useState(false);
  const has = value && (value.code || value.name);
  const go = () => {
    const t = q.trim(); const src = nmMcSrc(kind);
    const byCode = t ? src.filter(r => r.code === t) : [];
    const byName = t ? src.filter(r => r.name === t) : [];
    const one = byCode.length === 1 ? byCode[0] : (!byCode.length && byName.length === 1 ? byName[0] : null);
    if (one) { onPick(one); setQ(""); setEdit(false); return; }
    search(kind, (rows) => { if (!rows || !rows.length) return; if (rows.length > 1 && onPickMany) onPickMany(rows); else onPick(rows[0]); setQ(""); setEdit(false); }, t);
  };
  return (
    <span className={"mc-pick mc-sbox" + (bad ? " is-bad" : "")}>
      {has && !edit ? <button type="button" className="mc-pick-val" onClick={() => { setEdit(true); setQ(""); }}>{value.code ? <em>{value.code}</em> : null}{value.name}</button>
        : <input autoFocus={edit} value={q} placeholder={placeholder} onChange={(e) => setQ(e.target.value)} onBlur={() => { if (!q) setEdit(false); }}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); e.stopPropagation(); go(); } else if (e.key === "Escape" && edit) { e.stopPropagation(); setEdit(false); } }} />}
      <button type="button" className="mc-sbox-mag" title="검색" aria-label="검색" onMouseDown={(e) => e.preventDefault()} onClick={go}>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg></button>
    </span>
  );
}
function NmMcPickList({ kind, value, placeholder, onPick, bad }) {
  const [q, setQ] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [hi, setHi] = React.useState(0);
  const src = kind === "employee" ? (typeof nmEmployees === "function" ? (nmEmployees() || []) : []).map(e => ({ code: String(e.code || e.id || e.name), name: e.name, sub: e.dept || "" }))
    : kind === "partner" ? readPartnerList().filter(p => !p.stopped).map(p => ({ code: String(p.code || p.id), name: p.name, sub: p.ceo || p.phone || "" }))
    : readItemList().filter(x => !nmItemStopped(x)).map(x => ({ code: String(x.code || x.id), name: x.name, sub: [x.spec, x.unit].filter(Boolean).join(" · ") }));
  const s = q.trim().toLowerCase();
  const rows = open ? src.filter(r => !s || r.name.toLowerCase().includes(s) || r.code.toLowerCase().includes(s)).slice(0, 80) : [];
  const pick = (r) => { onPick(r); setOpen(false); setQ(""); };
  return (
    <span className={"mc-pick" + (bad ? " is-bad" : "")}>
      {value && value.code && !open ? <button type="button" className="mc-pick-val" onClick={() => { setOpen(true); setQ(value.name || ""); }}><em>{value.code}</em>{value.name}</button> : (
        <input autoFocus={open} value={q} placeholder={value && value.name ? value.name : placeholder} onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); setHi(0); }}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setHi(h => Math.min(rows.length - 1, h + 1)); } else if (e.key === "ArrowUp") { e.preventDefault(); setHi(h => Math.max(0, h - 1)); } else if (e.key === "Enter") { e.preventDefault(); if (rows[hi]) pick(rows[hi]); } else if (e.key === "Escape") { e.stopPropagation(); setOpen(false); } }} />
      )}
      {open && rows.length ? <span className="mc-pick-list">{rows.map((r, i) => <button key={r.code + i} type="button" className={i === hi ? "is-hi" : ""} onMouseDown={(e) => { e.preventDefault(); pick(r); }} onMouseEnter={() => setHi(i)}><em>{r.code}</em><b>{r.name}</b><i>{r.sub}</i></button>)}</span> : null}
    </span>
  );
}

function nmMacroNorm(m) { const d = JSON.parse(JSON.stringify(m)); d.conds = nmMacroConds(d).map(c => Object.assign({}, c)); delete d.cond; d.acts = nmMacroActs(d); d.trigger = nmMacroTrigger(d); delete d.mode; return d; }
/* 거래처·사원·품목 테이블의 항목(기본 + 화면에서 추가한 문자형·숫자형·그룹형·일자형) — 조건·정보 불러오기 공통 */
const NM_MACRO_EFIELDS = [["dept", "부서"], ["phone", "전화번호"], ["mobile", "휴대전화"], ["email", "이메일"], ["code", "사원코드"], ["name", "사원명"]];
function nmMasterFields(kind) {
  const base = kind === "partner" ? NM_MACRO_PFIELDS : kind === "employee" ? NM_MACRO_EFIELDS : NM_MACRO_IFIELDS;
  const ns = kind === "partner" ? "nonamed.partner" : kind === "employee" ? "nonamed.employee" : "nonamed.item";
  let meta = {}; try { meta = JSON.parse(localStorage.getItem(ns + ".fldMeta.v1")) || {}; } catch (e) {}
  const extra = [];
  [["xt", "문자형"], ["xn", "숫자형"], ["xs", "그룹형"], ["xd", "일자형"]].forEach(([p, l]) => { for (let n = 1; n <= 10; n++) { const m = meta[p + n]; if (m) extra.push([l + n, (m.label || (l + n))]); } });
  const seen = new Set(base.map(x => x[0]));
  return [...base, ...extra.filter(x => !seen.has(x[0]))];
}
/* 조건 추가: 먼저 입력화면 항목을 고르고(거래처·거래일자·담당자·상태·품목·품목 줄 칸·위쪽 추가항목), 그 다음 그 항목 자체 / 그 항목 테이블의 정보 */
function nmMacroCondBase(field) {
  if (field === "partner" || /^pf:/.test(field)) return "partner";
  if (field === "weekday" || field === "monthday" || field === "date") return "date";
  if (field === "mgr" || /^ef:/.test(field)) return "mgr";
  if (field === "item" || /^itf:/.test(field)) return "item";
  return field;
}
function nmMacroCondBases(targets) {
  if (targets && targets.cash) return [["date", "거래일자"], ...targets.map(t => [(t.line ? "line:" : "hdr:") + t.key, t.label])];
  return [["partner", "거래처"], ["date", "거래일자"], ["mgr", "담당자"], ["status", "상태(완료·주문)"], ["item", "품목"], ["line:qty", "수량"], ["line:price", "단가"], ["line:memo", "메모"], ...(targets || []).map(t => [(t.line ? "line:" : "hdr:") + t.key, t.line ? "품목 줄의 " + t.label : t.label])];
}
function nmMacroCondSubs(base) {
  if (base === "partner") return [["partner", "거래처"], ...nmMasterFields("partner").filter(x => !/^(name|code)$/.test(x[0])).map(([k, l]) => ["pf:" + k, "거래처의 " + l])];
  if (base === "date") return [["weekday", "요일"], ["monthday", "매월 며칠"], ["date", "날짜"]];
  if (base === "mgr") return [["mgr", "담당자 이름"], ...nmMasterFields("employee").filter(x => x[0] !== "name").map(([k, l]) => ["ef:" + k, "담당자의 " + l])];
  if (base === "item") return [["item", "품목"], ...nmMasterFields("item").filter(x => !/^(name|code)$/.test(x[0])).map(([k, l]) => ["itf:" + k, "품목의 " + l])];
  return [];
}
function nmMacroCondFields(targets) {
  if (targets && targets.cash) return [["weekday", "거래일자 · 요일"], ["monthday", "거래일자 · 매월 며칠"], ["date", "거래일자 · 날짜"], ...targets.map(t => [(t.line ? "line:" : "hdr:") + t.key, t.label])];
  return [["partner", "거래처"], ["item", "품목 (품목 줄)"], ["line:qty", "품목 줄의 수량"], ["line:price", "품목 줄의 단가"], ["line:memo", "품목 줄의 메모"], ["weekday", "거래일자 · 요일"], ["monthday", "거래일자 · 매월 며칠"], ["date", "거래일자 · 날짜"], ["mgr", "담당자"], ["status", "상태(완료·주문)"],
    ...(targets || []).map(t => [(t.line ? "line:" : "hdr:") + t.key, t.line ? "품목 줄의 " + t.label : t.label]), ...nmMacroCondSubs("partner").slice(1), ...nmMacroCondSubs("mgr").slice(1), ...nmMacroCondSubs("item").slice(1)];
}
function nmMacroNewCondBase(base, targets) { return nmMacroNewCond(base === "date" ? "weekday" : base, targets); }
function nmMacroNewCond(field, targets) {
  if (field === "partner" || field === "item") return { field, code: "", name: "" };
  if (field === "weekday") return { field, days: [] };
  if (field === "monthday") return { field, day: "1" };
  if (field === "date") return { field, value: "" };
  if (field === "status") return { field, value: "주문" };
  const o = nmMacroCondFields(targets).find(x => x[0] === field);
  return { field, label: o ? o[1] : field, op: "=", value: "" };
}
function NmMcCond({ c, targets, onChange, onDel, onPicker }) {
  const set = (p) => onChange(Object.assign({}, c, p));
  const o = nmMacroCondFields(targets).find(x => x[0] === c.field);
  const lab = c.field === "weekday" ? "요일" : c.field === "monthday" ? "매월" : c.field === "date" ? "거래일자" : c.field === "status" ? "상태" : (o ? o[1] : (c.label || c.field));
  const emps = c.field === "mgr" && typeof nmEmployees === "function" ? (nmEmployees() || []) : [];
  return (
    <div className="mc-cond">
      {(() => { const base = nmMacroCondBase(c.field); const bl = (nmMacroCondBases(targets).find(x => x[0] === base) || [0, lab])[1]; const subs = nmMacroCondSubs(base);
        return <React.Fragment><span className="mc-chip">{bl.replace(/ \(품목 줄\)$/, "")}</span>
          {subs.length ? <select className="mc-subsel" value={c.field} onChange={(e) => onChange(nmMacroNewCond(e.target.value, targets))}>{subs.map(o => <option key={o[0]} value={o[0]}>{o[1]}</option>)}</select> : null}</React.Fragment>; })()}
      {c.field === "item" || c.field === "partner" ? (() => {
        const cs = nmMacroCodes(c), ns = nmMacroNames(c);
        const put = (rows) => { const codes = cs.slice(), names = cs.map((x, i) => ns[i] || x); rows.forEach(r => { const k = String(r.code); if (!codes.includes(k)) { codes.push(k); names.push(r.name || k); } }); set({ code: codes.length === 1 ? codes[0] : "", name: codes.length === 1 ? names[0] : "", codes, names, ambiguous: undefined }); };
        const drop = (i) => { const codes = cs.filter((_, j) => j !== i), names = cs.map((x, j) => ns[j] || x).filter((_, j) => j !== i); set({ code: codes.length === 1 ? codes[0] : "", name: codes.length === 1 ? names[0] : "", codes, names }); };
        return <React.Fragment><span className="mc-eq">=</span>
          <span className={"mc-multi" + (cs.length ? "" : " is-bad")}>
            {cs.map((code, i) => <span key={code} className="mc-tag"><em>{code}</em>{ns[i] || ""}<button type="button" aria-label="빼기" onClick={() => drop(i)}>✕</button></span>)}
            <NmMcPick kind={c.field === "item" ? "item" : "partner"} placeholder={cs.length ? "" : (c.field === "item" ? "품목" : "거래처")} value={null} onPick={(r) => put([r])} onPickMany={(rows) => put(rows)} />
          </span>

        </React.Fragment>;
      })()
      : c.field === "weekday" ? <span className="mc-days">{[1, 2, 3, 4, 5, 6, 0].map(dn => <button key={dn} type="button" className={(c.days || []).includes(dn) ? "is-on" : ""} onClick={() => set({ days: (c.days || []).includes(dn) ? c.days.filter(x => x !== dn) : [...(c.days || []), dn] })}>{NM_WD[dn]}</button>)}
          <button type="button" className="mc-days-q" onClick={() => set({ days: [1, 2, 3, 4, 5] })}>평일</button><button type="button" className="mc-days-q" onClick={() => set({ days: [6, 0] })}>주말</button></span>
      : c.field === "monthday" ? <select value={c.day || "1"} onChange={(e) => set({ day: e.target.value })}>{Array.from({ length: 31 }, (_, i) => String(i + 1)).map(n => <option key={n} value={n}>{n}일</option>)}<option value="말일">말일</option></select>
      : c.field === "date" ? <React.Fragment><span className="mc-eq">=</span><NmDate className="mc-date" value={c.value || ""} onChange={(e) => set({ value: e.target.value })} /></React.Fragment>
      : c.field === "status" ? <span className="seg seg-sm mc-seg">{["완료", "주문"].map(v => <button key={v} type="button" className={"seg-item" + (c.value === v ? " is-on" : "")} onClick={() => set({ value: v })}>{v}</button>)}</span>
      : (() => { const tt = (targets || []).find(t => (t.line ? "line:" : "hdr:") + t.key === c.field); return tt && tt.options; })() ? (() => { const tt = (targets || []).find(t => (t.line ? "line:" : "hdr:") + t.key === c.field); return <React.Fragment><span className="mc-eq">=</span><span className="seg seg-sm mc-seg">{tt.options.map(v => <button key={v} type="button" className={"seg-item" + (c.value === v ? " is-on" : "")} onClick={() => set({ value: v, op: "=" })}>{v}</button>)}</span></React.Fragment>; })()
      : <React.Fragment>
          <select className="mc-op" value={c.op || "="} onChange={(e) => set({ op: e.target.value })}>{["=", "포함", "아님", "비어 있음"].map(x => <option key={x} value={x}>{x}</option>)}</select>
          {c.op === "비어 있음" ? null : <input className="mc-cval" value={c.value || ""} placeholder="" list={emps.length ? "mc-emps" : undefined} onChange={(e) => set({ value: e.target.value })} />}
          {emps.length ? <datalist id="mc-emps">{emps.map(e => <option key={e.code || e.name} value={e.name} />)}</datalist> : null}
        </React.Fragment>}
      <button type="button" className="mc-del" aria-label="조건 삭제" onClick={onDel}>✕</button>
    </div>
  );
}
const NM_MACRO_HOWS = [["default", "기본설정"], ["keep", "기존값 유지"], ["text", "직접 입력"], ["info", "정보 불러오기"], ["calc", "계산식"], ["last", "최신 전표 내용"], ["attr", "속성"]];
const NM_MACRO_IFIELDS = [["name", "품목명"], ["code", "품목코드"], ["spec", "규격"], ["unit", "단위"], ["price", "판매가"], ["cost", "매입가"], ["tax", "과세구분"], ["barcode", "바코드"], ["grp1", "그룹1"], ["grp2", "그룹2"], ["note", "메모"]];
function nmMacroTargetLists(targets, lineTargets, cash) {
  if (cash) return { cash: true, head: [{ key: "date", label: "거래일자" }, ...(targets || []).map(t => ({ key: "hdr:" + t.key, label: t.label }))], line: (lineTargets || []).filter(t => t.act !== false).map(t => ({ key: "line:" + t.key, label: t.label, num: t.num, options: t.options })) };
  const head = [{ key: "date", label: "거래일자" }, { key: "mgr", label: "담당자" }, { key: "status", label: "상태" }, ...(targets || []).map(t => ({ key: "hdr:" + t.key, label: t.label }))];
  const line = (lineTargets || [{ key: "qty", label: "수량" }, { key: "price", label: "단가" }, { key: "supply", label: "공급가액" }, { key: "vat", label: "부가세" }, { key: "spec", label: "규격" }, { key: "unit", label: "단위" }, { key: "memo", label: "메모" }]).map(t => ({ key: "line:" + t.key, label: t.label, num: t.num }));
  return { head, line };
}
/* 담당자 칸은 사원 코드를 불러오는 칸 → 정보 불러오기·계산식 없이 '담당자 선택(코드로 고르기)' */
function nmMacroHowsFor(target) {
  if (target === "mgr") return [["default", "기본설정"], ["keep", "기존값 유지"], ["text", "담당자 선택"], ["last", "최신 전표 내용"], ["attr", "속성"]];
  return NM_MACRO_HOWS;
}
/* 불러올 정보: ① 테이블(거래처·품목·담당자·오늘) → ② 그 테이블에 설정된 항목 */
function NmMcSrc({ value, onChange, line }) {
  const v = value || "";
  const tb = v === "today" ? "today" : (v.split(":")[0] || "");
  const key = v.indexOf(":") > 0 ? v.slice(v.indexOf(":") + 1) : "";
  const tables = [["partner", "거래처"], ...(line ? [["item", "품목"]] : []), ["employee", "담당자"], ["today", "오늘 날짜"]];
  return (
    <React.Fragment>
      <select className={tb ? "" : "is-bad"} value={tb} onChange={(e) => { const t = e.target.value; onChange(t === "today" ? "today" : t ? t + ":" : ""); }}>
        <option value="">불러올 정보</option>
        {tables.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
      </select>
      {tb && tb !== "today" ? (
        <select className={key ? "" : "is-bad"} value={key} onChange={(e) => onChange(tb + ":" + e.target.value)}>
          <option value="">불러올 내용</option>
          {nmMasterFields(tb).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      ) : null}
    </React.Fragment>
  );
}
function nmMcSrcOk(v) { return v === "today" || /^[a-z]+:.+/.test(String(v || "")); }
/* 바꿀 칸 고르기 (위쪽 칸 · 품목 · 품목 줄 칸) */
function NmMcTarget({ value, tl, onPick }) {
  return (
    <select value={value || ""} onChange={(e) => onPick(e.target.value)}>
      <option value="">바꿀 칸</option>
      <optgroup label="위쪽 칸">{tl.head.map(o => <option key={o.key} value={o.key}>{o.label}</option>)}</optgroup>
      {tl.cash ? null : <optgroup label="품목">
        <option value="item">품목</option>
      </optgroup>}
      <optgroup label={tl.cash ? "줄 (입력한 줄마다)" : "품목 줄 (품목 있는 줄마다)"}>{tl.line.map(o => <option key={o.key} value={o.key}>{o.label}</option>)}</optgroup>
    </select>
  );
}
/* 바꿀 칸을 고르면 할 일 모양을 맞춤: 품목 = 품목 넣기(정보 불러오기 › 품목 › 품목 선택), 그 밖의 칸 = 칸 바꾸기 */
function nmMcRetarget(a, key, tl) {
  if (key === "item") return a.type === "items" ? a : { type: "items", items: [{ code: "", name: "", qty: "1", price: "" }] };
  const o = [...tl.head, ...tl.line].find(x => x.key === key);
  const base = a.type === "items" ? { type: "set", how: "info", src: "" } : Object.assign({}, a);
  base.target = key; base.targetLabel = o ? o.label : "";
  if (key === "mgr" && !nmMacroHowsFor("mgr").some(h => h[0] === base.how)) base.how = "text";
  return base;
}
function NmMcSet({ a, tl, onChange }) {
  const set = (p) => onChange(Object.assign({}, a, p));
  const isLine = /^line:/.test(a.target || "");
  const all = [...tl.head, ...tl.line];
  const tok = isLine ? [...tl.line, ...tl.head] : tl.head;
  const vars = [...tok.map(t => t.label), "수량합계", "공급가합계", "부가세합계", "합계"];
  const at = a.attr || {};
  const hint = { default: isLine ? "단가=품목 기본단가 · 부가세=공급가×세율 · 수량=1 · 규격·단위=품목 값" : "거래일자=오늘 · 상태=완료 · 그 밖의 칸=빈칸(칸 기본값이 있으면 그 값)",
    keep: "지금 들어 있는 값을 그대로 두고, 아래쪽 매크로가 이 칸을 바꾸지 못하게 합니다",
    last: isLine ? "마지막으로 작성한 전표에서 같은 품목 줄의 값" : "마지막으로 작성한 전표의 같은 칸 값" };
  return (
    <div className="mc-set">
      <div className="mc-fill">
        <NmMcTarget value={a.target} tl={tl} onPick={(k) => onChange(nmMcRetarget(a, k, tl))} />
        <span className="mc-arrow">←</span>
        <select value={a.how || "text"} onChange={(e) => set({ how: e.target.value, attr: a.target === "mgr" && e.target.value === "attr" ? { kind: "prop" } : a.attr })}>{nmMacroHowsFor(a.target).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        {a.how === "text" && a.target === "mgr" ? <NmMcPick kind="employee" bad={!a.value} placeholder="담당자" value={{ code: a.code || "", name: a.value || "" }} onPick={(r) => set({ value: r.name, code: r.code })} /> : null}
        {a.how === "text" && a.target === "status" ? <span className="seg seg-sm mc-seg">{["완료", "주문"].map(v => <button key={v} type="button" className={"seg-item" + (a.value === v ? " is-on" : "")} onClick={() => set({ value: v })}>{v}</button>)}</span> : null}
        {a.how === "text" && a.target === "date" ? <NmDate className="mc-date" value={a.value || ""} onChange={(e) => set({ value: e.target.value })} /> : null}
        {a.how === "text" && !["mgr", "status", "date"].includes(a.target) ? ((all.find(x => x.key === a.target) || {}).options ? <select className={a.value ? "" : "is-bad"} value={a.value || ""} onChange={(e) => set({ value: e.target.value })}><option value="">선택</option>{(all.find(x => x.key === a.target) || {}).options.map(v => <option key={v} value={v}>{v}</option>)}</select> : <input value={a.value || ""} placeholder="" onChange={(e) => set({ value: e.target.value })} />) : null}
        {a.how === "info" ? <NmMcSrc value={a.src} line={isLine} onChange={(v) => set({ src: v })} /> : null}
        {a.how === "calc" ? <input className="mc-formula" value={a.formula || ""} placeholder="" onChange={(e) => set({ formula: e.target.value })} /> : null}
        {a.how === "attr" ? (
          <select value={at.kind || "round"} onChange={(e) => set({ attr: Object.assign({}, at, { kind: e.target.value }) })}>
            {a.target === "mgr" ? <option value="prop">칸 속성(필수·잠금·숨김)</option> : <React.Fragment><option value="round">숫자 끝전·자릿수</option><option value="prop">칸 속성(필수·잠금·숨김)</option><option value="value">품목·거래처 속성값</option></React.Fragment>}
          </select>
        ) : null}
      </div>
      {a.how === "calc" ? <div className="mc-toks">{vars.map(v => <button key={v} type="button" onClick={() => set({ formula: (a.formula || "") + "{" + v + "}" })}>{v}</button>)}{["+", "-", "*", "/", "(", ")"].map(o => <button key={o} type="button" className="is-op" onClick={() => set({ formula: (a.formula || "") + o })}>{o}</button>)}
        {a.formula && nmMacroCalc(a.formula, Object.fromEntries(vars.map(v => [v, 1]))) == null ? <em className="mc-bad">계산식을 확인해 주세요</em> : null}</div> : null}
      {a.how === "attr" && (at.kind || "round") === "round" ? (
        <div className="mc-fill mc-sub2">
          <select value={at.step || "1"} onChange={(e) => set({ attr: Object.assign({}, at, { kind: "round", step: e.target.value }) })}>
            {[["0.001", "소수 셋째 자리"], ["0.01", "소수 둘째 자리"], ["0.1", "소수 첫째 자리"], ["1", "1원 단위(정수)"], ["10", "10원 단위"], ["100", "100원 단위"], ["1000", "1,000원 단위"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <div className="seg seg-sm mc-seg">{["절사", "반올림", "올림"].map(md => <button key={md} type="button" className={"seg-item" + ((at.mode || "절사") === md ? " is-on" : "")} onClick={() => set({ attr: Object.assign({}, at, { kind: "round", mode: md }) })}>{md}</button>)}</div>
        </div>
      ) : null}
      {a.how === "attr" && at.kind === "prop" ? (
        <div className="mc-fill mc-sub2">
          <label className="mc-chk"><input type="checkbox" checked={!!at.req} onChange={(e) => set({ attr: Object.assign({}, at, { req: e.target.checked }) })} /> 필수 입력</label>
          <label className="mc-chk"><input type="checkbox" checked={!!at.lock} onChange={(e) => set({ attr: Object.assign({}, at, { lock: e.target.checked }) })} /> 수정 잠금</label>
          {!isLine ? <label className="mc-chk"><input type="checkbox" checked={!!at.hide} onChange={(e) => set({ attr: Object.assign({}, at, { hide: e.target.checked }) })} /> 숨김</label> : null}
        </div>
      ) : null}
      {a.how === "attr" && at.kind === "value" ? <div className="mc-fill mc-sub2"><NmMcSrc value={at.src} line={isLine} onChange={(v) => set({ attr: Object.assign({}, at, { kind: "value", src: v }) })} /></div> : null}
    </div>
  );
}
function NmMacroModal({ kind, targets, lineTargets, onRun, onClose, Picker, pickers }) {
  const list = useNmMacros();
  const mine = list.filter(m => nmMacroFor(m, kind));
  const [selId, setSelId] = React.useState(() => (mine[0] && mine[0].id) || null);
  const [draft, setDraft] = React.useState(() => (mine[0] ? nmMacroNorm(mine[0]) : null));
  const [talk, setTalk] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [notes, setNotes] = React.useState([]);
  const [err, setErr] = React.useState("");
  const [dragOver, setDragOver] = React.useState(null);
  const [pk, setPk] = React.useState(null);   /* 거래처·품목 검색 팝업(입력창과 같은 팝업, 체크해서 여러 개) */
  const pkRef = React.useRef(null); pkRef.current = pk;
  const openPick = (field, done, q) => setPk({ kind: field === "item" ? "item" : field === "employee" ? "employee" : "partner", done, q: q || "" });
  const dragId = React.useRef(null);
  React.useEffect(() => {
    const fn = (e) => { if (e.key === "Escape") { if (pkRef.current || document.querySelector(".nmdlg-root")) return; e.stopImmediatePropagation(); e.preventDefault(); onClose(); } };
    window.addEventListener("keydown", fn, true); return () => window.removeEventListener("keydown", fn, true);
  }, [onClose]);
  const blank = () => ({ id: "", name: "새 매크로", scope: kind, trigger: "auto", conds: [], acts: [] });
  const select = (m) => { setSelId(m.id); setDraft(nmMacroNorm(m)); setNotes([]); setErr(""); };
  const talkRef = React.useRef(null);
  const startNew = () => { setSelId(null); setDraft(blank()); setNotes([]); setErr(""); setTalk(""); setTimeout(() => { if (talkRef.current) talkRef.current.focus(); }, 0); };
  const ask = async () => {
    const t = talk.trim(); if (!t || busy) return;
    setBusy(true); setErr("");
    const items = readItemList().filter(x => !nmItemStopped(x)).map(x => ({ code: String(x.code || x.id), name: x.name }));
    const out = await nmMacroParse(t, { kind, targets, items });
    setBusy(false); setSelId(null); setDraft(nmMacroNorm(out.macro)); setNotes(out.notes || []);
  };
  const upd = (fn) => setDraft(d => { const n = JSON.parse(JSON.stringify(d)); fn(n); return n; });
  const problems = (d) => {
    if (!d) return "";
    for (const c of d.conds || []) {
      if ((c.field === "partner" || c.field === "item") && !nmMacroCodes(c).length) return "조건의 " + (c.field === "item" ? "품목" : "거래처") + "를 골라 주세요";
      if (c.field === "weekday" && !(c.days || []).length) return "요일을 하나 이상 골라 주세요";
      if (c.field === "monthday" && !c.day) return "며칠인지 골라 주세요";
      if ((c.field === "date" || c.field === "status") && !c.value) return "조건 값을 넣어 주세요";
      if ((c.field === "mgr" || /^(hdr|pf):/.test(c.field)) && !c.value && c.op !== "비어 있음") return "'" + (c.label || "조건") + "' 값을 넣어 주세요";
    }
    for (const a of d.acts || []) {
      if (a.type === "items" && (a.items || []).some(x => !x.code)) return "코드가 없는 품목을 골라 주세요";
      if (a.type === "items" && !(a.items || []).length) return "넣을 품목을 골라 주세요";
      if (a.type === "fill" && !a.target) return "채울 칸을 골라 주세요";
      if (a.type === "set" && !a.target) return "바꿀 칸을 골라 주세요";
      if (a.type === "set" && a.how === "text" && (a.target === "mgr" || a.target === "status") && !a.value) return (a.target === "mgr" ? "담당자" : "상태") + "를 골라 주세요";
      if (a.type === "set" && a.how === "info" && !nmMcSrcOk(a.src)) return "불러올 정보를 골라 주세요";
      if (a.type === "set" && a.how === "text" && !a.value && (tl.line.find(x => x.key === a.target) || {}).options) return "넣을 값을 골라 주세요";
      if (a.type === "set" && a.how === "calc" && nmMacroCalc(a.formula, new Proxy({}, { has: () => true, get: () => 1 })) == null) return "계산식을 확인해 주세요";
      if (a.type === "set" && a.how === "attr" && a.attr && a.attr.kind === "value" && !nmMcSrcOk(a.attr.src)) return "불러올 속성값을 골라 주세요";
      if (a.type === "fill" && a.src === "partner" && !a.key) return "거래처 항목을 골라 주세요";
    }
    if (!(d.acts || []).length) return "할 일을 하나 이상 넣어 주세요";
    return "";
  };
  const save = () => {
    const p = problems(draft); if (p) { setTimeout(() => { const el = document.querySelector(".mc .is-bad, .mc .mc-bad"); if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); const i = el.querySelector("input"); if (i) i.focus(); el.classList.add("mc-shake"); setTimeout(() => el.classList.remove("mc-shake"), 500); } }, 0); return; }
    const d = { ...draft, name: nmMacroTitle(draft, tlLabs) };
    delete d.cond; (d.conds || []).forEach(c => { delete c.ambiguous; });
    (d.acts || []).forEach(a => (a.items || []).forEach(x => { delete x.ambiguous; }));
    let next;
    if (d.id) next = nmMacrosRead().map(m => m.id === d.id ? d : m);
    else { d.id = "MC-" + Date.now().toString(36); next = [...nmMacrosRead(), d]; }
    nmMacrosWrite(next); setSelId(d.id); setDraft(nmMacroNorm(d)); setErr("");
    const ov = next.filter(x => x.id !== d.id && nmMacroTrigger(x) !== "manual" && nmMacroTrigger(d) !== "manual" && nmMacroTrigger(x) === nmMacroTrigger(d) && nmMacroOverlap(d, x));
    if (ov.length && !d.stop) {
      const pos = next.findIndex(x => x.id === d.id);
      setNotes(ov.map(x => { const xi = next.findIndex(y => y.id === x.id); if (x.stop) return `'${x.name}'(단독)와 조건이 겹칩니다 — 둘 다 맞으면 '${x.name}'만 실행됩니다.`; return `'${x.name}'와 조건이 겹칠 수 있습니다 — 함께 실행되고, ${xi < pos ? `'${x.name}'(${xi + 1}번)` : `이 매크로(${pos + 1}번)`}가 먼저입니다. 같은 칸은 먼저인 쪽 값, 같은 품목은 ${d.dup === "new" ? "새 줄" : "수량 합치기"}.`; }));
      showToast("저장했습니다 · 겹치는 매크로가 있습니다", "info");
    } else { setNotes([]); showToast("매크로를 저장했습니다"); }
  };
  const delOne = async (m) => {
    const ok = await nmAsk({ title: "매크로 삭제", message: `'${nmMacroTitle(m, tlLabs)}' 매크로를 삭제하시겠습니까?`, confirmLabel: "삭제", danger: true });
    if (!ok) return;
    nmMacrosWrite(nmMacrosRead().filter(x => x.id !== m.id));
    if (selId === m.id || (draft && draft.id === m.id)) { setSelId(null); setDraft(null); }
    showToast("매크로를 삭제했습니다");
  };
  const del = () => { if (!draft || !draft.id) { setDraft(null); return; } delOne(draft); };
  const toggleOff = (m) => {
    const off = !m.off;
    nmMacrosWrite(nmMacrosRead().map(x => { if (x.id !== m.id) return x; const n = { ...x }; if (off) n.off = true; else delete n.off; return n; }));
    if (draft && draft.id === m.id) setDraft(d => { const n = { ...d }; if (off) n.off = true; else delete n.off; return n; });
    showToast(off ? "매크로를 중단했습니다" : "매크로를 다시 사용합니다");
  };
  const cash = kind === "입출금";
  const tl = nmMacroTargetLists(targets, lineTargets, cash);
  /* 조건에 쓸 칸 = 위쪽 칸(추가 항목 포함) + 품목 줄에 추가한 열 */
  const condT = cash ? Object.assign([...(targets || []), ...(lineTargets || []).filter(t => t.cond !== false).map(t => ({ key: t.key, label: t.label, line: true, options: t.options }))], { cash: true })
    : [...(targets || []), ...(lineTargets || []).filter(t => !["qty", "price", "supply", "vat", "spec", "unit", "memo"].includes(t.key)).map(t => ({ key: t.key, label: t.label, line: true }))];
  const tlLabs = {}; [...tl.head, ...tl.line].forEach(t => { tlLabs[t.key] = t.label; });
  const bad = problems(draft);
  return ReactDOM.createPortal(
    <div className="mc-root" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <NmMcSearchCtx.Provider value={Picker && pickers ? openPick : null}>
      <div className="mc" role="dialog" aria-modal="true" aria-label="매크로">
        <header className="mc-head"><h3>매크로</h3><button type="button" className="mc-new" onClick={startNew}>+ 새 매크로</button><button type="button" className="mc-x" aria-label="닫기" onClick={onClose}>✕</button></header>
        {cash ? null : <div className="mc-talk">
          <span className="mc-talk-ic">✦</span>
          <input ref={talkRef} value={talk} onChange={(e) => setTalk(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); ask(); } }}
            placeholder="말로 만들기" disabled={busy} />
          <button type="button" className="mc-talk-go" onClick={ask} disabled={busy}>{busy ? "만드는 중…" : "만들기"}</button>
        </div>}
        <div className="mc-body">
          <div className="mc-list">
            {mine.length ? mine.map((m, mi) => (
              <div key={m.id} className={"mc-item" + (selId === m.id ? " is-on" : "") + (m.off ? " is-off" : "") + (dragOver === m.id ? " is-over" : "")} onClick={() => select(m)}
                draggable onDragStart={() => { dragId.current = m.id; }} onDragOver={(e) => { e.preventDefault(); setDragOver(m.id); }} onDragLeave={() => setDragOver(null)}
                onDrop={(e) => { e.preventDefault(); setDragOver(null); const from = dragId.current; dragId.current = null; if (!from || from === m.id) return; const all = nmMacrosRead(); const fi = all.findIndex(x => x.id === from); const ti = all.findIndex(x => x.id === m.id); if (fi < 0 || ti < 0) return; const [mv] = all.splice(fi, 1); all.splice(ti, 0, mv); nmMacrosWrite(all); }}>
                <b><span className="mc-rank">{mi + 1}</span>{nmMacroTitle(m, tlLabs)}{m.off ? <span className="mc-offtag">중단</span> : null}</b>
                <span className="mc-line">{nmMacroLine(m, tlLabs)}</span>
                <span className="mc-ops">
                  {nmMacroTrigger(m) === "manual" && !m.off ? <button type="button" className="mc-run" onClick={(e) => { e.stopPropagation(); onRun(m); }}>실행</button> : null}
                  <button type="button" className="mc-op" onClick={(e) => { e.stopPropagation(); toggleOff(m); }}>{m.off ? "다시 사용" : "중단"}</button>
                  <button type="button" className="mc-op mc-op-del" onClick={(e) => { e.stopPropagation(); delOne(m); }}>삭제</button>
                </span>
              </div>
            )) : <div className="mc-empty">아직 매크로가 없습니다</div>}
          </div>
          <div className="mc-edit">
            {!draft ? <div className="mc-empty mc-empty-lg" /> : (
              <React.Fragment>
                <div className="mc-f"><span>조건</span>
                  <div className="mc-conds">
                    {(draft.conds || []).map((c, ci) => <NmMcCond key={ci} c={c} targets={condT} onPicker={Picker && pickers ? openPick : null} onChange={(nc) => upd(d => { d.conds[ci] = nc; })} onDel={() => upd(d => { d.conds.splice(ci, 1); })} />)}
                    <select className="mc-addcond" value="" onChange={(e) => { const v = e.target.value; if (!v) return; upd(d => { d.conds = d.conds || []; d.conds.push(nmMacroNewCondBase(v, condT)); }); }}>
                      <option value="">+ 조건 추가</option>
                      {nmMacroCondBases(condT).map(o => <option key={o[0]} value={o[0]}>{o[1]}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mc-f"><span>할 일</span>
                  <div className="mc-acts">
                    {(draft.acts || []).map((a, ai) => (
                      <div key={ai} className="mc-act">
                        <div className="mc-act-h"><em className="is-fill">칸 바꾸기</em>
                          <button type="button" className="mc-del" aria-label="할 일 삭제" onClick={() => upd(d => { d.acts.splice(ai, 1); })}>✕</button></div>
                        {a.type === "items" ? (<React.Fragment>
                          <div className="mc-fill">
                            <NmMcTarget value="item" tl={tl} onPick={(k) => upd(d => { d.acts[ai] = nmMcRetarget(d.acts[ai], k, tl); })} />
                            <span className="mc-arrow">←</span>
                            <select value="info" onChange={() => {}}><option value="info">정보 불러오기</option></select>
                            <select value="item" onChange={() => {}}><option value="item">품목</option></select>
                          </div>
                          <div className="mc-items">
                            <div className="mc-irow mc-ihd"><span>품목</span><span>수량</span><span>단가</span><span /></div>
                            {(a.items || []).map((x, xi) => (
                              <div key={xi} className="mc-irow">
                                <NmMcPick kind="item" bad={!x.code} placeholder="품목" value={{ code: x.code, name: x.name }} onPick={(r) => upd(d => { Object.assign(d.acts[ai].items[xi], { code: r.code, name: r.name }); })} onPickMany={(rows) => upd(d => { const its = d.acts[ai].items; Object.assign(its[xi], { code: String(rows[0].code), name: rows[0].name }); rows.slice(1).forEach(r => its.splice(xi + 1, 0, { code: String(r.code), name: r.name, qty: its[xi].qty || "1", price: "" })); })} />
                                <input className="num" inputMode="decimal" value={x.qty} onChange={(e) => upd(d => { d.acts[ai].items[xi].qty = e.target.value.replace(/[^\d.]/g, ""); })} />
                                <input className="num" inputMode="numeric" value={x.price || ""} placeholder="" onChange={(e) => upd(d => { d.acts[ai].items[xi].price = e.target.value.replace(/[^\d]/g, ""); })} />
                                <button type="button" className="mc-del" aria-label="품목 빼기" onClick={() => upd(d => { d.acts[ai].items.splice(xi, 1); })}>✕</button>
                              </div>
                            ))}
                            <span className="mc-adds-sm"><button type="button" className="mc-add-sm" onClick={() => upd(d => { d.acts[ai].items.push({ code: "", name: "", qty: "1", price: "" }); })}>+ 품목</button>
                              {Picker && pickers ? <button type="button" className="mc-add-sm" onClick={() => openPick("item", (rows) => upd(d => { const its = d.acts[ai].items.filter(x => x.code || x.name); rows.forEach(r => its.push({ code: String(r.code), name: r.name, qty: "1", price: "" })); d.acts[ai].items = its; }))}>🔍 품목 검색</button> : null}</span>
                          </div>
                        </React.Fragment>) : (
                          <NmMcSet a={a} tl={tl} onChange={(na) => upd(d => { d.acts[ai] = na; })} />
                        )}
                      </div>
                    ))}
                    
                    <div className="mc-adds">
                      <button type="button" onClick={() => upd(d => { d.acts.push({ type: "set", target: "", targetLabel: "", how: "info", src: "" }); })}>+ 칸 바꾸기</button>
                    </div>
                  </div>
                </div>
                <div className="mc-f"><span>실행</span>
                  <div className="mc-row2">
                    <div className="seg seg-sm mc-seg">
                      {[["init", "초기값"], ["auto", "자동 변경"], ["save", "저장할 때"]].map(([v, l]) => <button key={v} type="button" className={"seg-item" + (nmMacroTrigger(draft) === v ? " is-on" : "")} onClick={() => upd(d => { d.trigger = v; delete d.mode; })}>{l}</button>)}
                    </div>
                    {cash ? null : <React.Fragment><span className="mc-sub">적용 화면</span>
                    <div className="seg seg-sm mc-seg">
                      {["매출", "매입", "둘다"].map(s => <button key={s} type="button" className={"seg-item" + ((draft.scope || "둘다") === s ? " is-on" : "")} onClick={() => upd(d => { d.scope = s; })}>{s === "둘다" ? "둘 다" : s}</button>)}
                    </div>
                    <label className="mc-chk"><input type="checkbox" checked={!!draft.collected} onChange={(e) => upd(d => { if (e.target.checked) d.collected = true; else delete d.collected; })} /> 수집된 전표에도 적용</label></React.Fragment>}
                  </div>
                </div>
              </React.Fragment>
            )}
          </div>
        </div>
        {pk && Picker && pickers && pickers[pk.kind] ? <div className="mc-pickwrap"><Picker title={pickers[pk.kind].title} items={pickers[pk.kind].items} fields={pickers[pk.kind].fields} columns={pickers[pk.kind].columns} initialQuery={pk.q || ""}
          onPick={(it) => { const d = pk.done; setPk(null); d([it]); }} onPickMany={(arr) => { const d = pk.done; setPk(null); d(arr); }}
          onClose={() => setPk(null)} /></div> : null}
        <footer className="mc-foot">
          {draft ? <button type="button" className="mc-delbtn" onClick={del}>삭제</button> : null}
          <span className="mc-err" />
          <button type="button" className="btn-ghost" onClick={onClose}>닫기</button>
          {draft ? <button type="button" className="btn-primary" onClick={save}>저장</button> : null}
        </footer>
      </div>
      </NmMcSearchCtx.Provider>
    </div>, document.body);
}
Object.assign(window, { nmMacroLive, nmMacroTitle, nmMacroLine, nmMacroMatchAny, nmMacroSnap, nmMacroTargetLists, nmMacroTrigger, nmMacroActs, nmMacroProps, nmMacroCalc, nmMacroRound, nmMacroPick, nmMacroOverlap, NM_MACRO_KEY, nmMacrosRead, nmMacrosWrite, useNmMacros, nmMacroFor, nmMacroMatch, nmMacroApply, nmMacroParse, nmMacroParseLocal, NmMacroModal });
(function injectNmMacroCss(){
  if (document.getElementById("nm-macro-css")) return;
  const s = document.createElement("style"); s.id = "nm-macro-css";
  s.textContent = `
.mc-btn{ appearance:none; cursor:pointer; display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 11px; border-radius:8px; border:1px solid var(--line); background:var(--card); color:var(--ink); font:600 12.5px Inter,"Noto Sans KR",sans-serif; }
.mc-btn:hover{ border-color:var(--ink-3); }
.mc-btn .mc-n{ font:600 11px Inter,sans-serif; padding:1px 6px; border-radius:6px; background:var(--bg-2); color:var(--ink-2); }
.mc-root{ position:fixed; inset:0; z-index:120; background:rgba(20,20,20,.32); display:flex; align-items:center; justify-content:center; padding:20px; }
.mc{ width:min(980px,96vw); max-height:90vh; display:flex; flex-direction:column; background:var(--card); border-radius:16px; box-shadow:0 30px 80px -20px rgba(0,0,0,.4); overflow:hidden; font-family:Inter,"Noto Sans KR",sans-serif; color:var(--ink); }
.mc-head{ display:flex; align-items:center; gap:10px; padding:16px 20px; border-bottom:1px solid var(--line); }
.mc-head h3{ margin:0; font-size:17px; font-weight:700; }
.mc-new{ margin-left:auto; appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); border-radius:8px; height:32px; padding:0 12px; font:600 12.5px inherit; font-family:inherit; color:var(--ink); }
.mc-x{ appearance:none; cursor:pointer; border:0; background:transparent; font-size:16px; width:32px; height:32px; border-radius:8px; color:var(--ink-2); }
.mc-x:hover{ background:var(--bg-2); }
.mc-talk{ display:flex; align-items:center; gap:10px; padding:12px 20px; border-bottom:1px solid var(--line); background:var(--bg-2); }
.mc-talk-ic{ color:var(--ink-2); }
.mc-talk input{ flex:1; min-width:0; height:38px; border:1px solid var(--line); border-radius:10px; padding:0 12px; font:500 13.5px inherit; font-family:inherit; background:var(--card); color:var(--ink); }
.mc-talk input:focus{ outline:0; border-color:var(--ink); }
.mc-talk-go{ appearance:none; cursor:pointer; border:0; background:var(--accent,#111); color:#fff; height:38px; padding:0 16px; border-radius:10px; font:600 13px inherit; font-family:inherit; white-space:nowrap; }
.mc-talk-go:disabled{ opacity:.5; }
.mc-body{ display:grid; grid-template-columns:240px minmax(0,1fr); min-height:0; flex:1; overflow:hidden; }
.mc-list{ border-right:1px solid var(--line); overflow:auto; padding:8px; display:flex; flex-direction:column; gap:4px; }
.mc-item{ position:relative; cursor:pointer; padding:10px 12px; border-radius:10px; display:flex; flex-direction:column; gap:2px; }
.mc-item:hover{ background:var(--bg-2); } .mc-item.is-on{ background:var(--bg-2); box-shadow:inset 0 0 0 1px var(--line); }
.mc-item b{ font-size:13.5px; font-weight:600; } .mc-item .mc-line{ font-size:12px; color:var(--ink-2); line-height:1.5; word-break:keep-all; overflow-wrap:anywhere; } .mc-item span{ font-size:11.5px; color:var(--ink-3); }
.mc-mode{ position:absolute; top:10px; right:10px; font:600 10.5px inherit; font-style:normal; padding:1px 6px; border-radius:6px; background:var(--bg-2); color:var(--ink-2); }
.mc-mode.is-man{ background:transparent; box-shadow:inset 0 0 0 1px var(--line); }
.mc-ops{ display:flex; gap:4px; margin-top:6px; }
.mc-item .mc-ops{ font-size:inherit; color:inherit; }
.mc-op{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); border-radius:7px; height:24px; padding:0 9px; font:600 11.5px inherit; font-family:inherit; color:var(--ink-2); }
.mc-op:hover{ border-color:var(--ink-3); color:var(--ink); }
.mc-op-del{ color:#c33; } .mc-op-del:hover{ border-color:#c33; color:#c33; }
.mc-item.is-off b, .mc-item.is-off .mc-line{ opacity:.45; }
.mc-item .mc-offtag{ margin-left:6px; font:600 10px Inter,"Noto Sans KR",sans-serif; padding:1px 5px; border-radius:5px; background:var(--bg-2); color:var(--ink-2); vertical-align:1px; }
.mc-run{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--card); border-radius:7px; height:24px; padding:0 10px; font:600 11.5px inherit; font-family:inherit; color:var(--ink); }
.mc-run:hover{ border-color:var(--ink); }
.mc-empty{ color:var(--ink-3); font-size:12.5px; padding:16px 10px; } .mc-empty-lg{ padding:40px 10px; text-align:center; }
.mc-edit{ overflow:auto; padding:16px 20px; display:flex; flex-direction:column; gap:16px; }
@keyframes mcShake{ 0%,100%{ transform:none; } 25%{ transform:translateX(-4px); } 75%{ transform:translateX(4px); } }
.mc-shake{ animation:mcShake .25s ease-in-out 2; }
.mc-notes{ background:color-mix(in oklab, #e0a100 12%, transparent); color:var(--ink); border-radius:10px; padding:10px 12px; font-size:12.5px; display:flex; flex-direction:column; gap:3px; }
.mc-f{ display:flex; flex-direction:column; gap:6px; } .mc-f > span{ font-size:11.5px; color:var(--ink-3); font-weight:600; }
.mc-f > input, .mc-fill input, .mc-fill select, .mc-irow input{ height:36px; border:1px solid var(--line); border-radius:8px; padding:0 10px; font:500 13px inherit; font-family:inherit; background:var(--card); color:var(--ink); min-width:0; }
.mc-f > input:focus, .mc-fill input:focus, .mc-irow input:focus{ outline:0; border-color:var(--ink); }
.mc-cond{ display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.mc-chip{ font-size:13px; padding:7px 12px; border-radius:8px; background:var(--bg-2); } .mc-eq{ color:var(--ink-3); }
.mc-multi{ flex:1; min-width:220px; display:flex; flex-wrap:wrap; align-items:center; gap:4px; min-height:36px; padding:3px 4px; border:1px solid var(--line); border-radius:8px; background:var(--card); }
.mc-multi.is-bad{ border-color:#d33; box-shadow:0 0 0 2px rgba(221,51,51,.12); }
.mc-multi .mc-pick{ flex:1; min-width:120px; } .mc-multi .mc-pick input{ border:0; height:28px; padding:0 6px; }
.mc-tag{ display:inline-flex; align-items:center; gap:5px; height:26px; padding:0 4px 0 8px; border-radius:6px; background:var(--bg-2); font:500 12.5px Inter,"Noto Sans KR",sans-serif; }
.mc-tag em{ font-style:normal; font:500 10.5px Inter,sans-serif; color:var(--ink-3); }
.mc-tag button{ appearance:none; border:0; background:transparent; cursor:pointer; color:var(--ink-3); width:18px; height:18px; border-radius:4px; font-size:10px; }
.mc-tag button:hover{ background:var(--card); color:var(--ink); }
.mc-mag{ appearance:none; cursor:pointer; flex:none; width:36px; height:36px; display:grid; place-items:center; border:1px solid var(--line); border-radius:8px; background:var(--card); color:var(--ink-2); }
.mc-mag:hover{ border-color:var(--ink-3); color:var(--ink); }
.mc-adds-sm{ display:flex; gap:12px; align-items:center; }
.mc-pickwrap .pick-root{ z-index:140; }
.mc-subsel{ height:36px; border:1px solid var(--line); border-radius:8px; padding:0 26px 0 10px; font:500 13px Inter,"Noto Sans KR",sans-serif; background:var(--card); color:var(--ink); max-width:220px; }
.mc-sbox{ position:relative; } .mc-sbox input, .mc-sbox .mc-pick-val{ padding-right:34px; }
.mc-sbox-mag{ position:absolute; right:3px; top:50%; transform:translateY(-50%); appearance:none; border:0; background:transparent; cursor:pointer; width:30px; height:30px; border-radius:6px; display:grid; place-items:center; color:var(--ink-3); }
.mc-sbox-mag:hover{ background:var(--bg-2); color:var(--ink); }
.mc-multi .mc-sbox input{ padding-right:30px; }
.mc-conds{ display:flex; flex-direction:column; gap:8px; align-items:stretch; }
.mc-cond .mc-chip{ min-width:96px; text-align:center; } .mc-cond .mc-del{ margin-left:auto; }
.mc-cond select, .mc-cond .mc-cval, .mc-addcond, .mc-cond .mc-date{ height:36px; border:1px solid var(--line); border-radius:8px; padding:0 10px; font:500 13px Inter,"Noto Sans KR",sans-serif; background:var(--card); color:var(--ink); }
.mc-cond .mc-cval{ flex:1; min-width:120px; } .mc-cond .mc-op{ width:96px; }
.mc-addcond{ align-self:flex-start; border-style:dashed; color:var(--ink-2); cursor:pointer; }
.mc-days{ display:inline-flex; gap:4px; flex-wrap:wrap; }
.mc-days button{ appearance:none; cursor:pointer; width:34px; height:32px; border-radius:8px; border:1px solid var(--line); background:var(--card); font:600 12.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-2); }
.mc-days button.is-on{ background:var(--ink); border-color:var(--ink); color:var(--card); }
.mc-days .mc-days-q{ width:auto; padding:0 10px; border-style:dashed; font-weight:500; }
.mc-seg{ flex:none; }
.mc-pick{ position:relative; display:inline-flex; min-width:220px; flex:1; }
.mc-pick input, .mc-pick-val{ width:100%; height:36px; border:1px solid var(--line); border-radius:8px; padding:0 10px; font:500 13px inherit; font-family:inherit; background:var(--card); color:var(--ink); text-align:left; }
.mc-pick-val{ appearance:none; cursor:pointer; display:flex; align-items:center; gap:8px; }
.mc-pick-val em, .mc-pick-list em{ font-style:normal; font:500 11px Inter,sans-serif; color:var(--ink-3); background:var(--bg-2); padding:1px 6px; border-radius:5px; }
.mc-pick.is-bad input, .mc-pick.is-bad .mc-pick-val{ border-color:#d33; box-shadow:0 0 0 2px rgba(221,51,51,.12); }
.mc-pick-list{ position:absolute; top:40px; left:0; right:0; z-index:5; max-height:240px; overflow:auto; background:var(--card); border:1px solid var(--line); border-radius:10px; box-shadow:0 14px 34px -12px rgba(0,0,0,.3); padding:4px; display:flex; flex-direction:column; }
.mc-pick-list button{ appearance:none; cursor:pointer; border:0; background:transparent; display:flex; align-items:center; gap:8px; text-align:left; padding:7px 8px; border-radius:7px; font:500 13px inherit; font-family:inherit; color:var(--ink); }
.mc-pick-list button.is-hi{ background:var(--bg-2); } .mc-pick-list b{ font-weight:600; } .mc-pick-list i{ font-style:normal; color:var(--ink-3); font-size:11.5px; margin-left:auto; }
.mc-acts{ display:flex; flex-direction:column; gap:8px; }
.mc-act{ border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; flex-direction:column; gap:8px; }
.mc-act-h{ display:flex; align-items:center; gap:8px; font-size:12.5px; }
.mc-act-h em{ font-style:normal; font-weight:600; padding:3px 10px; border-radius:6px; }
.mc-act-h em.is-items{ background:color-mix(in oklab, #7b61ff 14%, transparent); color:#5b43d6; } .mc-act-h em.is-fill{ background:color-mix(in oklab, #1a9e8f 14%, transparent); color:#137a6e; }
.mc-act-h i{ font-style:normal; color:var(--ink-3); }
.mc-del{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-3); width:26px; height:26px; border-radius:6px; }
.mc-del:hover{ background:var(--bg-2); color:var(--ink); }
.mc-items{ display:flex; flex-direction:column; gap:6px; }
.mc-irow{ display:grid; grid-template-columns:minmax(0,1fr) 70px 120px 28px; gap:6px; align-items:center; }
.mc-irow .mc-pick{ min-width:0; } .mc-irow input.num{ text-align:right; }
.mc-ihd span{ font-size:11px; color:var(--ink-3); }
.mc-add-sm{ align-self:flex-start; appearance:none; cursor:pointer; border:0; background:transparent; color:var(--ink-2); font:600 12.5px inherit; font-family:inherit; padding:4px 2px; }
.mc-fill{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.mc-set{ display:flex; flex-direction:column; gap:6px; } .mc-sub2{ padding-left:4px; }
.mc-formula{ font-family:"JetBrains Mono",ui-monospace,monospace !important; }
.mc-toks{ display:flex; flex-wrap:wrap; gap:4px; align-items:center; }
.mc-toks button{ appearance:none; cursor:pointer; border:1px solid var(--line); background:var(--bg-2); border-radius:6px; height:24px; padding:0 8px; font:500 11.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink-2); }
.mc-toks button.is-op{ background:var(--card); font-family:ui-monospace,monospace; }
.mc select.is-bad{ border-color:#d33; box-shadow:0 0 0 2px rgba(221,51,51,.12); }
.mc-bad{ font-style:normal; color:#c33; font-size:11.5px; margin-left:6px; }
.fld.mc-hide{ display:none !important; } .fld.mc-lock input, .fld.mc-lock button, .fld.mc-lock select{ pointer-events:none; } .fld.mc-lock{ opacity:.7; }
.fld.mc-req .fld-label::after{ content:" *"; color:#d33; } .el-inp.mc-lock{ background:var(--bg-2) !important; color:var(--ink-2); } .mc-fill select{ padding-right:24px; } .mc-fill input{ flex:1; }
.mc-arrow{ color:var(--ink-3); } .mc-today{ font-size:13px; color:var(--ink-2); }
.mc-adds{ display:flex; gap:8px; }
.mc-adds button{ appearance:none; cursor:pointer; border:1px dashed var(--line); background:transparent; border-radius:8px; height:32px; padding:0 12px; font:600 12.5px inherit; font-family:inherit; color:var(--ink-2); }
.mc-adds button:hover{ border-color:var(--ink-3); color:var(--ink); }
.mc-hint{ font-size:11.5px; color:var(--ink-3); }
.mc-row2{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; } .mc-sub{ font-size:11.5px; color:var(--ink-3); margin-left:8px; }
.mc-sub0{ margin-left:0; } .mc-f .mc-row2 + .mc-row2{ margin-top:8px; }
.mc-chk{ display:inline-flex; align-items:center; gap:6px; font-size:12.5px; color:var(--ink-2); cursor:pointer; }
.mc-list-h{ font-size:11px; color:var(--ink-3); padding:4px 8px 2px; }
.mc-item.is-over{ box-shadow:inset 0 2px 0 var(--ink); }
.mc-item .mc-csum{ font-size:11.5px; color:var(--ink-3); }
.mc-item .mc-asum{ display:flex; flex-wrap:wrap; gap:3px; margin-top:3px; }
.mc-item .mc-asum i{ font-style:normal; font-size:11px; padding:1px 6px; border-radius:5px; background:var(--bg-2); color:var(--ink-2); max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mc-item.is-on .mc-asum i{ background:var(--card); }
.mc-rank{ display:inline-grid; place-items:center; min-width:18px; height:18px; margin-right:6px; border-radius:5px; background:var(--bg-2); font:600 10.5px Inter,sans-serif; color:var(--ink-2); vertical-align:1px; }
.mc-item.is-on .mc-rank{ background:var(--card); }
.mc-stop{ margin-left:6px; font:600 10px Inter,"Noto Sans KR",sans-serif; padding:1px 5px; border-radius:5px; background:color-mix(in oklab, #d33 12%, transparent); color:#b22; vertical-align:1px; }
.mc-foot{ display:flex; align-items:center; gap:8px; padding:12px 20px; border-top:1px solid var(--line); background:var(--bg-2); }
.mc-delbtn{ appearance:none; cursor:pointer; border:0; background:transparent; color:#c33; font:600 13px inherit; font-family:inherit; }
.mc-err{ margin-right:auto; color:#c33; font-size:12.5px; }
.mc-done{ display:flex; align-items:center; gap:10px; margin:8px 0 0; padding:8px 12px; border-radius:10px; background:var(--bg-2); font:500 12.5px Inter,"Noto Sans KR",sans-serif; color:var(--ink); }
.mc-done button{ margin-left:auto; appearance:none; cursor:pointer; border:0; background:transparent; font:600 12.5px inherit; font-family:inherit; color:var(--accent,#111); text-decoration:underline; }
@media (max-width:760px){ .mc-body{ grid-template-columns:1fr; } .mc-list{ border-right:0; border-bottom:1px solid var(--line); max-height:160px; } .mc-irow{ grid-template-columns:minmax(0,1fr) 56px 80px 28px; } }
`;
  document.head.appendChild(s);
})();
