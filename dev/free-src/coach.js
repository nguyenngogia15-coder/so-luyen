/* ===== Học thông minh =====
   1. Ôn thông minh (#coach): trộn ngữ pháp, nghe, phân biệt âm và phát âm đã học, hỏi lại đúng lúc sắp quên (1, 3, 7, 16, 35 ngày).
   2. Luyện tai nhiều giọng: cùng một cặp âm nhưng mỗi lần một giọng khác (Anh/Mỹ, nam/nữ), báo đúng sai ngay.
   3. Nói 3 vòng: nói lại cùng một ý ba lần, mỗi vòng ngắn thời gian hơn. */
const CO_BOX = [1, 3, 7, 16, 35];
const co = () => { const c = P.co ||= {}; c.g ||= {}; c.e ||= {}; c.log ||= {}; return c; };
const coStep = (s, ok) => { s.b = ok ? Math.min(CO_BOX.length - 1, (s.b ?? 0) + 1) : 0; s.due = addDays(today(), ok ? CO_BOX[s.b] : 1); return s; };
const coShuf = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* ----- Nhiều giọng cho một từ ----- */
/* Các cặp chỉ khác nhau rõ ở giọng Mỹ thì chỉ dùng giọng Mỹ */
const EAR_US = new Set(["ah-aa", "vowel-r", "schwa-er", "ow-oy", "t-d"]), EAR = { ix: {}, sh: {} };
const earName = v => v === "sp" ? "Mỹ · mẫu" : (ACCS.find(x => x[0] === v) || [])[1] || "";
const earIx = v => EAR.ix[v] ||= fetch("voice/" + v + "/index.json").then(r => { if (!r.ok) throw new Error("http " + r.status); return r.json(); }).catch(e => { delete EAR.ix[v]; throw e; });
const earSh = k => EAR.sh[k] ||= fetch("voice/" + k + ".mp3").then(r => { if (!r.ok) throw new Error("http " + r.status); return r.arrayBuffer(); }).catch(e => { delete EAR.sh[k]; throw e; });
/* Chọn ngẫu nhiên một giọng có đủ mọi từ trong nhóm, tránh lặp lại giọng vừa dùng */
async function earPick(l, words, last) {
  const V = EAR_US.has(l?.id) ? ["us", "usf"] : ["us", "usf", "uk", "ukf"], ok = ["sp"];
  if (words.every(w => !/\s/.test(w))) for (const v of V) { try { const ix = await earIx(v); if (words.every(w => ix[vpKey(w)])) ok.push(v); } catch {} }
  const pool = ok.filter(v => v !== last); return (pool.length ? pool : ok)[Math.floor(Math.random() * (pool.length || ok.length))];
}
async function earPlay(w, v, rate = 1) {
  if (v && v !== "sp") try { const e = (await earIx(v))[vpKey(w)]; if (e) { const ab = await earSh(v + "/" + String(e[0]).padStart(2, "0")); await gemPlayBlob(new Blob([new Uint8Array(ab, e[1], e[2])], { type: "audio/mpeg" }), rate); return; } } catch {}
  return spSay(w, rate);
}
/* Sau khi chọn: nghe lại cả hai từ cạnh nhau, cùng một giọng, để tai bắt được chỗ khác */
const earIpa = w => { const ph = SP.lexData && spWordPh(SP.lexData, w); return ph ? "/" + arpaIpa(ph) + "/" : ""; };
function earContrast(pair, v, l) {
  return h("div", { class: "stack", style: "gap:6px" }, h("div", { class: "row", style: "gap:8px" }, h("span", { class: "small muted" }, `So hai từ (giọng ${earName(v)}):`), pair.map(w => h("button", { class: "btn small", type: "button", onclick: () => earPlay(w, v) }, `🔊 ${w} ${earIpa(w)}`))));
}

/* ----- Những gì đến hạn ôn ----- */
const coGram = t => LESSONS.filter(l => P.lessons[l.id]?.done && l.ex?.length).map(l => ({ l, s: co().g[l.id] || { b: 0, due: addDays(P.lessons[l.id].date || t, 1) } })).filter(x => x.s.due <= t).sort((a, b) => a.s.due < b.s.due ? -1 : 1);
const coList = t => e4().ls.filter(x => /^t\d+s\d+:\d+$/.test(x.k) && (x.miss || []).some(w => /[a-z0-9]/i.test(w)) && (x.due || addDays(new Date(x.at || 0).toLocaleDateString("en-CA"), 1)) <= t).sort((a, b) => (b.n || 1) - (a.n || 1));
/* Cặp âm: âm bạn đang đọc sai nhiều, cộng các bài phát âm đã đạt đến hạn ôn */
function coSound(t) {
  const out = new Map(), add = (l, p) => { if (l && !out.has(l.id)) { const s = co().e[l.id]; if (!s || s.due <= t) out.set(l.id, { l, p }); } };
  for (const w of e4WeakPhones().slice(0, 6)) add(PR_LESSONS.find(l => (l.ph || []).includes(phBase(w.p))), w);
  for (const l of PR_LESSONS) if (prDone(l) && (co().e[l.id] || (P.pr[l.id].done < t))) add(l);
  return [...out.values()];
}
function coDue(t = today()) { const g = Math.min(5, coGram(t).length), l = Math.min(3, coList(t).length), s = coSound(t).slice(0, 3), e = s.filter(x => x.l.pairs.length).length * 2, m = s.length; return { g, l, e, m, n: g + l + e + m }; }
function coBuild() {
  const t = today(), items = [];
  for (const { l } of coGram(t).slice(0, 5)) { const s = co().g[l.id] ||= { b: 0 }, bad = mqWeak(l.id).filter(k => k < l.ex.length), i = bad.length ? bad[0] : s.i == null ? Math.floor(Math.random() * l.ex.length) : (s.i + 1) % l.ex.length; items.push({ k: "g", l, i, st: { ans: {}, checked: false } }); }
  for (const x of coList(t).slice(0, 3)) items.push({ k: "l", x });
  for (const { l, p } of coSound(t).slice(0, 3)) {
    for (const pr of coShuf(l.pairs).slice(0, 2)) items.push({ k: "e", l, pair: pr, w: pr[Math.random() < 0.5 ? 0 : 1] });
    const mine = (p?.w || []).filter(w => /^[a-z']+$/.test(w)), src = mine.length ? mine : l.words; items.push({ k: "m", l, p, w: src[Math.floor(Math.random() * src.length)] });
  }
  /* Trộn: hai câu liền nhau không cùng loại (nếu được) */
  return gateSpread(coShuf(items), x => x.k);
}

/* ----- Màn ôn ----- */
const CO_VIEW = { g: (...a) => coG(...a), l: (...a) => coL(...a), e: (...a) => coE(...a), m: (...a) => coM(...a) };
const CO_SK = { g: ["Ngữ pháp", "✍️"], l: ["Nghe", "🎧"], e: ["Phân biệt âm", "👂"], m: ["Phát âm", "🎤"] };
function pageCoach() {
  const C = UI.co, back = h("a", { class: "btn btn-quiet", href: "#today", style: "align-self:flex-start" }, "‹ Hôm nay");
  if (!SP.lexData) spLex().then(() => document.querySelector(".co-page") && render(), () => {});
  if (!C) {
    const d = coDue(), done = co().log[today()] || 0;
    return h("div", { class: "stack co-page", style: "gap:16px" }, back, h("div", { class: "stack page-banner", style: "gap:6px" }, h("span", { class: "eyebrow" }, "Ôn thông minh"), h("h1", null, d.n ? `${d.n} câu đến hạn hôm nay` : done ? "Hôm nay ôn xong rồi" : "Chưa có gì cần ôn"),
      h("p", { class: "muted", style: "margin:0;max-width:66ch" }, "Trộn các phần bạn đã học: ngữ pháp, câu nghe từng sót, âm hay nhầm. Câu nào nhớ thì lâu mới gặp lại (1, 3, 7, 16, 35 ngày), câu nào quên thì mai gặp lại.")),
      d.n ? h("section", { class: "card stack", style: "gap:12px" }, h("div", { class: "row", style: "gap:8px" }, Object.keys(CO_SK).map(k => [k, d[k]]).filter(x => x[1]).map(([k, n]) => h("span", { class: "chip" }, `${CO_SK[k][1]} ${CO_SK[k][0]} ${n}`))), h("div", { class: "row" }, h("button", { class: "btn btn-primary", type: "button", onclick: () => { UI.co = { q: coBuild(), i: 0, ok: 0, first: {}, total: 0 }; UI.co.total = UI.co.q.length; render(); window.scrollTo(0, 0); } }, "Bắt đầu ôn"), h("span", { class: "small muted" }, `khoảng ${Math.max(2, Math.round(d.n * 0.45))} phút`)))
        : h("p", { class: "empty" }, done ? "Quay lại vào ngày mai nhé." : "Qua vài bài ngữ pháp, nghe chép vài câu hoặc học bài phát âm, web sẽ tự xếp lịch ôn ở đây từ ngày hôm sau."),
      coWhy());
  }
  const it = C.q[C.i];
  if (!it) return coEnd(C, back);
  const next = ok => { C.i++; if (!ok && !it.again && !C.test) C.q.push(coAgain(it)); render(); window.scrollTo(0, 0); };
  /* Ghi kết quả lần đầu gặp; lần hỏi lại trong buổi không đổi lịch */
  const mark = ok => { if (it.done) return; it.done = true; it.ok = ok; if (!it.again) { if (ok) C.ok++; coSave(it, ok, C); } saveProfile(); };
  const body = CO_VIEW[it.k](it, mark, next);
  return h("div", { class: "stack co-page", style: "gap:14px" }, h("div", { class: "row", style: "justify-content:space-between" }, h("button", { class: "btn btn-quiet", type: "button", onclick: () => { alStop(); C.q.length = C.i; render(); } }, "× Dừng ở đây"), h("span", { class: "small muted" }, `Câu ${C.i + 1}/${C.q.length}`)),
    h("div", { class: "meter" }, h("i", { style: `width:${C.i / C.q.length * 100}%` })), h("section", { class: "card stack", style: "gap:12px" }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, `${CO_SK[it.k][1]} ${CO_SK[it.k][0]}`), it.again ? h("span", { class: "chip warn" }, "Hỏi lại câu vừa sai") : null), body));
}
let coAgain = it => it.k === "g" ? { ...it, st: { ans: {}, checked: false }, again: true, done: false } : it.k === "e" ? { ...it, w: it.pair[Math.random() < 0.5 ? 0 : 1], v: null, played: false, picked: null, again: true, done: false } : { ...it, typed: null, res: null, again: true, done: false, played: false };
function coSave(it, ok, C) {
  const c = co(); XP_CAP.review ??= 40; award("review", ok ? 3 : 1);
  if (it.k === "g") { const s = c.g[it.l.id] ||= { b: 0 }; s.i = it.i; coStep(s, ok); addAct("review", 0.5); }
  else if (it.k === "l") { const x = e4().ls.find(z => z.k === it.x.k); if (x) { if (ok && (x.b || 0) >= 2) e4().ls.splice(e4().ls.indexOf(x), 1); else coStep(x, ok); } addAct("listening", 0.5); }
  else { /* một cặp âm gồm vài câu: có câu sai thì mai ôn lại */ const f = C.first[it.l.id] ||= { ok: true, b: c.e[it.l.id]?.b }; f.ok &&= ok; c.e[it.l.id] = coStep({ b: f.b }, f.ok); addAct(it.k === "m" ? "speaking" : "listening", 0.3); }
}
const coNextBtn = (ok, next) => h("div", { class: "row" }, h("button", { class: "btn btn-primary co-next", type: "button", onclick: () => next(ok) }, "Tiếp ›"));
/* Ngữ pháp: một câu của một bài đã học, có giải thích và đường về bài */
function coG(it, mark, next) {
  const e = it.l.ex[it.i], node = exNode(it.l, e, it.i, it.st), chk = () => { if (it.st.ans[it.i] == null || it.st.ans[it.i] === "") return; it.st.checked = true; mark(exRight(e, it.st.ans[it.i])); render(); };
  node.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target.tagName === "INPUT") { ev.preventDefault(); chk(); } });
  return h("div", { class: "stack", style: "gap:10px" }, node, it.st.checked ? [h("p", { class: "small", style: "margin:0" }, "Thuộc bài: ", h("a", { href: "#lesson-" + it.l.id }, it.l.title), " (xem lại lý thuyết)"), coNextBtn(it.ok, next)] : h("div", { class: "row" }, h("button", { class: "btn btn-primary", type: "button", onclick: chk }, "Kiểm tra")));
}
/* Nghe: phát lại câu từng sót, chỉ điền những từ đã sót */
async function coLPlay(it, rate = 1) { const [id, i] = it.x.k.split(":"), m = (await lsMeta())[id]?.segs?.[+i]; if (!m) throw new Error("thiếu âm thanh"); const d = await alDecode("voice/ls/" + id + ".mp3"); return alPlay(d.buf, Math.max(0, m[1] - 0.1), m[2] + 0.2, rate); }
function coL(it, mark, next) {
  const nz = w => spSpellKeep(String(w)).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, "").trim(), miss = new Set(it.x.miss.map(nz)), toks = it.x.x.split(/\s+/); it.typed ||= {};
  if (!it.played) { it.played = true; setTimeout(() => coLPlay(it).catch(() => {}), 150); }
  const hole = toks.map((w, i) => miss.has(nz(w)) && nz(w) ? i : -1).filter(i => i >= 0), chk = () => { it.res = hole.map(i => nz(it.typed[i] || "") === nz(toks[i])); mark(it.res.every(Boolean)); render(); };
  const line = h("p", { class: "co-line" }, toks.flatMap((w, i) => { const q = hole.indexOf(i); return [q < 0 ? w : it.res ? h("b", { class: it.res[q] ? "good-t" : "bad-t" }, w) : h("input", { type: "text", class: "co-in", autocomplete: "off", spellcheck: "false", "aria-label": "Từ còn thiếu", style: `width:${Math.max(4, w.length + 1)}ch`, value: it.typed[i] || "", oninput: e => { it.typed[i] = e.target.value; }, onkeydown: e => { if (e.key === "Enter") { e.preventDefault(); chk(); } } }), " "]; }));
  return h("div", { class: "stack", style: "gap:10px" }, h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: () => coLPlay(it).catch(() => toast("Chưa phát được câu này")) }, "▶ Nghe lại"), h("button", { class: "btn btn-quiet", type: "button", onclick: () => coLPlay(it, 0.75).catch(() => {}) }, "🐢 0.75×"), h("span", { class: "small muted" }, it.test ? "Nghe rồi điền hai từ còn thiếu" : "Điền những từ lần trước bạn nghe sót")), line,
    it.res ? [it.ok ? h("p", { class: "note good small", style: "margin:0" }, "Đúng hết. Lần này tai đã bắt được.") : h("p", { class: "note warn small", style: "margin:0" }, "Nghe chậm 0.75×, để ý từ này bị đọc nhẹ, nối với từ trước hay mất âm cuối. Rồi nhại theo 2–3 lần."), coNextBtn(it.ok, next)] : h("div", { class: "row" }, h("button", { class: "btn btn-primary", type: "button", onclick: chk }, "Kiểm tra")));
}
/* Tai: nghe một từ bằng giọng ngẫu nhiên, chọn trong cặp */
function coE(it, mark, next) {
  const play = async () => { it.v ||= await earPick(it.l, it.pair, UI.earLast); UI.earLast = it.v; earPlay(it.w, it.v); }; if (!it.played) { it.played = true; setTimeout(play, 150); }
  return h("div", { class: "stack", style: "gap:10px" }, h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: play }, "🔊 Nghe lại"), h("span", { class: "small muted" }, "Bạn nghe thấy từ nào?")),
    h("div", { class: "opts" }, it.pair.map(x => h("button", { type: "button", class: "opt" + (it.picked ? (x === it.w ? " right" : x === it.picked ? " wrong" : "") : ""), disabled: it.picked || null, onclick: () => { it.picked = x; mark(x === it.w); render(); } }, x))),
    it.picked ? [h("span", { class: "small" }, it.ok ? "Đúng." : `Chưa đúng, từ vừa đọc là “${it.w}”.`), earContrast(it.pair, it.v, it.l), coNextBtn(it.ok, next)] : null);
}
/* Miệng: đọc một từ có âm hay sai */
function coM(it, mark, next) {
  const need = ["phx"], judge = async (blob, say) => { const r = await spCheckText(blob, it.w, say, "phx", it.l); it.res = r; pronStat(r.words); mark((r.words[0]?.score ?? r.score ?? 0) >= PR_PASS.word); render(); };
  return h("div", { class: "stack", style: "gap:10px" }, h("div", { class: "row", style: "gap:12px;align-items:center" }, h("span", { class: "sp-big" }, it.w), h("span", { class: "sp-ipa-big" }, it.l.ipa?.[it.w] || earIpa(it.w)), sayBtn(it.w, "🔊 Mẫu", "btn")), h("p", { class: "small", style: "margin:0" }, h("b", null, it.l.t + ". "), it.l.trap),
    spModelCard(need), spReady(need) && !it.res ? recBox(judge, { max: recMax(it.w), hint: "Đọc to, rõ một lần rồi bấm Xong." }) : null, it.res ? [resultView(it.res, { label: it.ok ? "Đạt" : `Cần ${PR_PASS.word} điểm` }), coNextBtn(it.ok, next)] : h("div", { class: "row" }, h("button", { class: "btn btn-quiet small", type: "button", onclick: () => { it.again = true; next(true); } }, "Bỏ qua câu nói này")));
}
function coEnd(C, back) {
  if (C.test) return wtEnd(C, back);
  if (!C.saved) { C.saved = true; const n = C.q.filter(x => x.done && !x.again).length; if (n) { const L = co().log; L[today()] = (L[today()] || 0) + n; for (const k of Object.keys(L)) if (k < addDays(today(), -60)) delete L[k]; } saveProfile(); }
  const seen = C.q.filter(x => x.done && !x.again), by = {}; for (const x of seen) { const b = by[x.k] ||= [0, 0]; b[1]++; if (x.ok) b[0]++; } const wrong = seen.filter(x => !x.ok);
  return h("div", { class: "stack co-page", style: "gap:16px" }, back, h("section", { class: "card stack", style: "gap:12px" }, h("span", { class: "eyebrow" }, "Xong buổi ôn"), h("div", { class: "row", style: "gap:14px;align-items:baseline" }, h("span", { class: "band-big" }, `${C.ok}/${seen.length}`), h("span", { class: "muted" }, "nhớ ngay lần đầu")),
    h("div", { class: "row", style: "gap:8px" }, Object.entries(by).map(([k, [a, n]]) => h("span", { class: "chip " + (a === n ? "good" : a / n >= 0.5 ? "warn" : "bad") }, `${CO_SK[k][1]} ${CO_SK[k][0]} ${a}/${n}`))),
    wrong.length ? h("div", { class: "stack", style: "gap:4px" }, h("b", null, "Mai gặp lại:"), h("ul", { class: "gex" }, wrong.map(x => h("li", null, x.k === "g" ? h("a", { href: "#lesson-" + x.l.id }, x.l.title) : x.k === "l" ? x.x.x : x.k === "z" ? "Đọc Linear: " + LN_LAB[x.kd].t.toLowerCase() : "fbcjs".includes(x.k) ? (x.x.ok?.[0] || x.x.en || x.x.ph || x.x.s) : h("a", { href: "#pr-" + x.l.id }, `${x.l.t}${x.w ? " (" + x.w + ")" : ""}`))))) : seen.length ? h("p", { class: "note good", style: "margin:0" }, "Nhớ hết. Những câu này sẽ quay lại sau vài ngày nữa.") : null,
    h("div", { class: "row" }, h("a", { class: "btn btn-primary", href: "#today", onclick: () => { UI.co = null; } }, "Về Hôm nay"), h("button", { class: "btn btn-quiet", type: "button", onclick: () => { UI.co = null; render(); } }, "Xem còn gì cần ôn"))));
}
const coWhy = () => h("details", { class: "card" }, h("summary", null, h("b", null, "Vì sao học kiểu này nhớ lâu hơn")), h("ul", { class: "gex", style: "margin-top:8px" },
  h("li", null, "Ôn cách quãng: gặp lại đúng lúc sắp quên thì nhớ lâu hơn ôn dồn một lần (tổng hợp 48 thí nghiệm học ngoại ngữ, Kim và Webb 2022)."),
  h("li", null, "Tự nhớ ra trước khi xem đáp án: phần nghe bắt bạn điền từ, phần nói bắt bạn đọc ra, không chỉ đọc lại."),
  h("li", null, "Trộn các dạng: phải tự nhận ra câu này thuộc bài nào, giống lúc thi. Nghiên cứu cho thấy nên học kỹ từng bài trước, sau đó mới trộn."),
  h("li", null, "Luyện tai bằng nhiều giọng: nghe một âm qua nhiều người nói giúp phân biệt âm, và cả phát âm cũng tốt lên (tổng hợp 79 và 31 nghiên cứu, Uchihara và cộng sự 2024–2025).")));

/* ----- Nói 3 vòng ----- */
const R3_T = { p1: [45, 35, 25], p2: [120, 90, 60] };
function coR3Tab() {
  const R = UI.r3 ||= { kind: "p1", q: null, an: [], open: false }, T = R3_T[R.kind], i = R.an.length, need = ["asr", "phx"];
  const pick = () => { if (R.kind === "p1") R.q = { t: deckPick("r3p1", SP_BANK.p1.flatMap(t => t.qs.map(x => x[0])), String) }; else { const c = deckPick("r3p2", SP_BANK.p2, x => x.card); R.q = { t: c.card, pts: c.pts }; } R.an = []; R.saved = false; }; if (!R.q) pick();
  const setK = k => { R.kind = k; pick(); render(); };
  const judge = async (blob, say) => { const a = await spAnalyze(blob, say); R.an.push(a); award("speaking", 5); addAct("speaking", 1.5);
    if (R.an.length === 3 && !R.saved) { R.saved = true; const H = P.r3 ||= []; H.push({ d: today(), q: R.q.t.slice(0, 90), k: R.kind, wpm: R.an.map(x => x.fl.wpm), long: R.an.map(x => x.fl.long), run: R.an.map(x => x.fl.run), pron: R.an.map(x => x.pron.score) }); if (H.length > 30) H.splice(0, H.length - 30); }
    saveProfile(); render(); };
  const row = (n, f, good) => { const v = R.an.map(f); return h("tr", null, h("th", { scope: "row" }, n), [0, 1, 2].map(k => { const up = k && v[k] != null && v[0] != null ? good * (v[k] - v[0]) : 0; return h("td", null, v[k] == null ? "–" : [String(v[k]), up ? h("span", { class: up > 0 ? "good-t" : "bad-t" }, up * good > 0 ? " ↑" : " ↓") : null]); })); };
  const last = R.an[i - 1], tips = [];
  if (last && i < 3) { if (last.fl.long) tips.push(`Vòng vừa rồi có ${last.fl.long} lần ngừng từ 1 giây trở lên. Vòng sau giữ đúng ý đó, chỉ nói liền hơn.`); if (last.fl.fillers > 1) tips.push(`Có ${last.fl.fillers} tiếng “ừm, à”. Bí thì ngừng im lặng một nhịp ngắn.`); if (last.fl.reps > 1) tips.push("Bạn lặp từ khi tìm ý. Dùng lại đúng câu đã nói ở vòng trước, không cần nghĩ câu mới."); if (last.pron.bad[0]) tips.push(`Đọc thử 2 lần từ “${last.pron.bad[0].w}” /${last.pron.bad[0].ipa}/ trước khi nói lại.`); tips.push(`Vòng ${i + 1} chỉ có ${T[i]} giây: nói cùng ý, bỏ chỗ thừa.`); }
  const H = P.r3 || [];
  return h("div", { class: "stack", style: "gap:14px" },
    h("p", { class: "small muted", style: "margin:0;max-width:70ch" }, "Nói cùng một câu trả lời ba lần, mỗi vòng ngắn thời gian hơn. Vì ý đã có sẵn, đầu bạn rảnh để nói trôi chảy; các từ và mẫu câu được dùng lại nhiều lần nên bật ra nhanh hơn ở bài sau."),
    h("div", { class: "row", style: "gap:6px" }, [["p1", "Câu Part 1 (45 → 35 → 25 giây)"], ["p2", "Thẻ Part 2 (2 phút → 90 → 60 giây)"]].map(([k, t]) => h("button", { type: "button", class: "opt", "aria-pressed": String(R.kind === k), onclick: () => setK(k) }, t))),
    h("section", { class: "card stack", style: "gap:12px" }, h("div", { class: "row", style: "justify-content:space-between" }, h("span", { class: "eyebrow" }, i < 3 ? `Vòng ${i + 1}/3 · ${T[i]} giây` : "Xong 3 vòng"), h("button", { class: "btn btn-quiet small", type: "button", onclick: () => { pick(); render(); } }, "🎲 Câu khác")),
      h("p", { class: "prompt", style: "margin:0;font-size:1.15rem" }, R.q.t), R.q.pts ? h("ul", { class: "gex" }, R.q.pts.map(p => h("li", null, p))) : null, h("div", { class: "row" }, sayBtn(R.q.t, "🔊 Nghe câu hỏi", "btn btn-quiet")),
      tips.length ? h("div", { class: "note stack", style: "gap:4px" }, h("b", null, `Trước khi nói vòng ${i + 1}`), h("ul", { class: "gex", style: "margin:0" }, tips.map(t => h("li", null, t)))) : null,
      i < 3 ? [spModelCard(need), spReady(need) ? recBox(judge, { max: T[i], autoMax: true, label: `● Nói vòng ${i + 1}`, hint: `Nói tối đa ${T[i]} giây.` }) : null] : null,
      i ? h("div", { class: "tbl" }, h("table", null, h("tr", null, h("th", null, ""), [1, 2, 3].map(k => h("th", { scope: "col" }, "Vòng " + k))), row("Từ mỗi phút", a => a.fl.wpm, 1), row("Từ mỗi cụm nói liền", a => a.fl.run, 1), row("Ngừng từ 1 giây", a => a.fl.long, -1), row("Tiếng “ừm, à”", a => a.fl.fillers, -1), row("Phát âm", a => a.pron.score, 1))) : null,
      i === 3 ? h("p", { class: "note " + (R.an[2].fl.wpm > R.an[0].fl.wpm ? "good" : ""), style: "margin:0" }, R.an[2].fl.wpm > 190 ? `Vòng 3 nói ${R.an[2].fl.wpm} từ/phút, đã hơi nhanh. Đừng ép nhanh hơn nữa, giữ rõ âm và ngắt đúng cụm.` : R.an[2].fl.wpm > R.an[0].fl.wpm ? `Tốc độ tăng từ ${R.an[0].fl.wpm} lên ${R.an[2].fl.wpm} từ/phút so với vòng 1. Mai chọn câu khác để thấy nó có giữ được không.` : "Vòng 3 chưa nhanh hơn vòng 1. Lần sau nói ít ý hơn, dùng lại nguyên câu của vòng trước.") : null,
      last ? h("details", null, h("summary", null, `Xem kỹ vòng ${i}`), h("div", { style: "margin-top:8px" }, metricsView(last, null))) : null),
    H.length ? h("details", { class: "card" }, h("summary", null, h("b", null, `Các lần trước (${H.length})`)), h("div", { class: "stack", style: "gap:0;margin-top:8px" }, H.slice().reverse().slice(0, 10).map(x => h("div", { class: "errline" }, h("span", null, x.q), h("span", { class: "small muted" }, `${x.d.split("-").reverse().join("/")} · ${x.wpm.join(" → ")} từ/phút · phát âm ${x.pron.map(z => z ?? "–").join(" → ")}`))))) : null);
}

/* ----- Micro có thu lẫn tiếng mẫu từ loa không (chế độ nói đuổi): so dạng sóng ----- */
function coLeak(u, m) {
  const dn = a => { const o = new Float32Array(Math.floor(a.length / 4)); for (let i = 0; i < o.length; i++) o[i] = (a[i * 4] + a[i * 4 + 1] + a[i * 4 + 2] + a[i * 4 + 3]) / 4; return o; }, U = dn(u), M = dn(m), W = Math.min(3200, M.length); if (U.length < W) return 0;
  let bs = 0, be = -1; for (let s = 0; s + W <= M.length; s += 400) { let e = 0; for (let j = 0; j < W; j += 4) e += M[s + j] ** 2; if (e > be) { be = e; bs = s; } } const x = M.subarray(bs, bs + W); let xx = 0; for (const v of x) xx += v * v; let best = 0, yy = 0; for (let j = 0; j < W; j++) yy += U[j] ** 2;
  for (let o = 0; o + W < U.length; o++) { if (yy > 1e-6) { let c = 0; for (let j = 0; j < W; j += 2) c += x[j] * U[o + j]; const r = Math.abs(2 * c) / Math.sqrt(xx * yy + 1e-12); if (r > best) best = r; } yy += U[o + W] ** 2 - U[o] ** 2; } return best;
}

/* =================== Gắn vào app =================== */
(function () {
  const _or = onRoute; window.removeEventListener("hashchange", _or);
  onRoute = function () { const raw = (location.hash || "").slice(1); if (raw !== "coach") return _or(); if (raw !== UI.route) { try { stopTTS(); gmStopAll(); } catch {} UI.route = raw; if (UI.co?.saved) UI.co = null; $("#lookup").hidden = true; render(); window.scrollTo(0, 0); } };
  window.addEventListener("hashchange", () => onRoute());
  const _nav = navTab; navTab = r => r === "coach" ? "today" : _nav(r); PLAN_LINKS.push("coach");
  const _ri = renderInner; renderInner = function () { if (UI.route !== "coach") return _ri(); const n = pageCoach(); renderNav(); UI.keyH = e => { if (e.key === "Enter" && !e.target.closest("input,textarea,button,a")) document.querySelector(".co-next")?.click(); }; $("#main").replaceChildren(n); renderAsk(); };
  const _ti = todayItems; todayItems = function (t, lg) { const items = _ti(t, lg); try { const done = co().log[t] || 0, d = coDue(t); if (done || d.n) items.unshift({ tag: "Ôn", title: done ? "Ôn thông minh" : `Ôn thông minh: ${d.n} câu đến hạn`, sub: "Trộn ngữ pháp, nghe và phát âm đã học, hỏi lại đúng lúc sắp quên", min: Math.max(2, Math.round(d.n * 0.45)), href: "#coach", ok: done > 0, doneSub: `Đã ôn ${done} câu hôm nay` }); } catch (e) { console.warn(e); } return items; };
  document.head.append(h("style", null, ".co-line{font-size:1.2rem;line-height:2.1;margin:0}.co-in{font:inherit;font-weight:700;border:0;border-bottom:2px solid var(--edge,#111);background:color-mix(in srgb,#1c7ed6 6%,transparent);padding:0 4px;text-align:center;max-width:100%}.co-in:focus{outline:2px solid #1c7ed6;outline-offset:2px}"));
})();
