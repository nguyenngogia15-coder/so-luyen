/* ===== Vòng 3: kiểm tra tuần · kể lại truyện · ôn cả bài khóa Đọc, Viết · hỏi lại đúng câu từng sai ===== */
/* Đáp án nhiễu có chung một nghĩa hoặc đọc giống hệt từ đúng thì câu hỏi có hai đáp án đúng: loại ra */
function vrClash(a, b) { const G = s => String(s).toLowerCase().replace(/\([^)]*\)/g, "").split(/[;,/]/).map(x => x.trim()).filter(Boolean), A = G(a); return G(b).some(x => A.includes(x)); }

/* ----- Nhớ câu nào từng sai hoặc còn ngờ trong từng bài ----- */
const mqWeak = id => Object.keys((P.mqw ||= {})[id] || {}).map(Number);
function mqNote(id, i, good) { const W = P.mqw ||= {}; if (good) { if (W[id]) { delete W[id][i]; if (!Object.keys(W[id]).length) delete W[id]; } } else (W[id] ||= {})[i] = 1; }

/* ----- Câu của khóa Đọc và khóa Viết đã qua, đến hạn thì hỏi lại ----- */
const coQ = () => co().q ||= {}, coQOk = e => !e.ds && !/hình vẽ|biểu đồ dưới/.test(e.q);
const coCourse = t => [...RL.map(l => [l, "r"]), ...WL.map(l => [l, "w"])].filter(([l]) => P.lessons[l.id]?.done && (l.ex || []).some(coQOk)).map(([l, sk]) => ({ l, sk, s: coQ()[l.id] || { b: 0, due: addDays(P.lessons[l.id].date || t, 1) } })).filter(x => x.s.due <= t).sort((a, b) => a.s.due < b.s.due ? -1 : 1);
const coQPick = l => { const ok = l.ex.map((e, i) => i).filter(i => coQOk(l.ex[i])), w = mqWeak(l.id).filter(i => ok.includes(i)); return w.length ? w[0] : ok[Math.floor(Math.random() * ok.length)]; };

/* =================== KIỂM TRA TUẦN =================== */
const WT_SK = { g: ["Ngữ pháp", "#grammar"], v: ["Từ vựng", "#vocab"], r: ["Đọc", "#reading"], l: ["Nghe", "#listen"] }, wtOf = k => ({ g: "g", v: "v", l: "l", z: "r", q: "r" })[k];
const wtLast = () => (P.wt || []).at(-1), wtDue = (t = today()) => { const L = wtLast(); return !L || addDays(L.d, 7) <= t; };
/* Câu nghe: bỏ trống hai từ mang nghĩa trong một câu bất kỳ của kho bài nghe */
const WT_STOP = new Set("the and that this with have from they there their would could should about which when where what your just into than then some more very been were will also because really well think know like people going".split(" "));
function wtListen(n) {
  const pool = LS_BANK.flatMap(s => alSents(s).map((x, i) => ({ k: s.id + ":" + i, x: x.x })).filter(x => { const c = wc(x.x); return c >= 7 && c <= 16; }));
  return coShuf(pool).map(x => { const w = [...new Set(x.x.split(/\s+/).map(z => z.replace(/[^A-Za-z']/g, "")))].filter(z => z.length >= 4 && /^[a-z]/.test(z) && !WT_STOP.has(z.toLowerCase())); return w.length < 2 ? null : { ...x, miss: coShuf(w).slice(0, 2) }; }).filter(Boolean).slice(0, n).map(x => ({ k: "l", x, test: true }));
}
async function wtVocab(n) {
  const ix = await vrIndex(), parts = [...(ix.topic || []), ...(ix.cefr || [])], out = [], used = new Set();
  for (const o of vrShuf(vrOldLessons()).slice(0, 8)) { const part = parts.find(p => p.id === o.pid); if (!part) continue; const data = await vrPart(o.pid).catch(() => null); if (!data) continue; for (const it of vrShuf(vrLesson(part, data, o.i)).slice(0, 3)) if (!used.has(it.w)) { used.add(it.w); out.push({ k: "v", pid: o.pid, q: vrQ(it, data) }); } }
  return coShuf(out).slice(0, n);
}
async function wtBuild() {
  const gl = LESSONS.filter(l => P.lessons[l.id]?.done && l.ex?.length), g = []; for (const l of coShuf(gl).slice(0, 6)) g.push({ k: "g", l, i: Math.floor(Math.random() * l.ex.length), st: { ans: {}, checked: false } });
  for (let k = 0; g.length && g.length < 6 && k < 30; k++) { const l = gl[k % gl.length], i = Math.floor(Math.random() * l.ex.length); if (!g.some(x => x.l === l && x.i === i)) g.push({ k: "g", l, i, st: { ans: {}, checked: false } }); }
  const v = await wtVocab(6).catch(() => []), lv = Object.values(lnS().p).some(x => x.best != null) ? 8 : 3, pk = kd => { const A = LN_LAB[kd].all().filter(x => +x.k.slice(2).split(":")[0] <= lv); return A[Math.floor(Math.random() * A.length)]; };
  const cmp = coShuf(LN_LAB.cmp.all().filter(x => +x.k.slice(2).split(":")[0] <= lv)).slice(0, 2), r = [...cmp.map(x => ({ k: "z", kd: "cmp", x, st: {} })), { k: "z", kd: "trap", x: pk("trap"), st: {} }, { k: "z", kd: "main", x: pk("main"), st: {} }];
  return gateSpread(coShuf([...g, ...v, ...r, ...wtListen(5)]), x => x.k);
}
function wtStart(btn) { if (btn) { btn.disabled = true; btn.textContent = "Đang soạn đề…"; } wtBuild().then(q => { UI.co = { q, i: 0, ok: 0, first: {}, total: 0, test: true }; location.hash === "#coach" ? render() : location.hash = "#coach"; scrollTo(0, 0); }).catch(e => { console.warn(e); toast("Chưa soạn được đề. Kiểm tra mạng rồi thử lại."); if (btn) { btn.disabled = false; btn.textContent = "Làm bài kiểm tra"; } }); }
const wtPc = a => a?.[1] ? Math.round(a[0] / a[1] * 100) : null, wtAll = x => { const v = Object.values(x.s), a = v.reduce((s, z) => s + z[0], 0), n = v.reduce((s, z) => s + z[1], 0); return n ? Math.round(a / n * 100) : 0; };
function wtBars(cur, prev) {
  return h("div", { class: "stack", style: "gap:10px" }, Object.entries(WT_SK).map(([k, [t]]) => { const c = wtPc(cur.s[k]), p = prev && wtPc(prev.s[k]); return h("div", { class: "wt-row" }, h("b", null, t), h("div", { class: "meter wt-m" }, h("i", { style: `width:${c ?? 0}%` }), p != null ? h("span", { class: "wt-p", style: `left:${p}%`, title: `Lần trước ${p}%` }) : null), h("span", null, c == null ? "chưa học" : [`${cur.s[k][0]}/${cur.s[k][1]}`, p != null && c !== p ? h("span", { class: c > p ? "good-t" : "bad-t" }, c > p ? " ↑" : " ↓") : null])); }), prev ? h("span", { class: "small muted" }, "Vạch đen là kết quả lần trước.") : null);
}
function wtCard() {
  const H = P.wt || [], L = H.at(-1), due = wtDue(), left = L ? Math.max(0, Math.round((new Date(addDays(L.d, 7)) - new Date(today())) / 864e5)) : 0;
  return h("section", { class: "card stack", style: "gap:12px" }, h("div", { class: "row", style: "justify-content:space-between" }, h("div", { class: "stack", style: "gap:2px" }, h("h3", null, "Kiểm tra tuần"), h("span", { class: "small muted" }, "Khoảng 20 câu trộn từ mọi thứ đã học, 12 phút. Mỗi câu làm một lần.")), due ? h("button", { class: "btn btn-primary", type: "button", onclick: ev => wtStart(ev.currentTarget) }, "Làm bài kiểm tra") : h("span", { class: "chip" }, `Còn ${left} ngày`)),
    L ? [wtBars(L, H.at(-2)), H.length > 1 ? h("div", { class: "wt-hist", role: "img", "aria-label": "Kết quả các tuần: " + H.slice(-10).map(x => wtAll(x) + "%").join(", ") }, H.slice(-10).map(x => h("div", null, h("span", { class: "small" }, wtAll(x) + "%"), h("i", { style: `height:${Math.max(4, wtAll(x) * 0.7)}px` }), h("span", { class: "small muted" }, x.d.slice(5).split("-").reverse().join("/"))))) : null, due ? null : h("button", { class: "btn btn-quiet small", type: "button", style: "align-self:flex-start", onclick: ev => wtStart(ev.currentTarget) }, "Làm thêm lần nữa")] : null);
}
function wtEnd(C, back) {
  const seen = C.q.filter(x => x.done), all = seen.length === C.q.length || seen.length >= 12;
  if (!C.saved) { C.saved = true; const s = {}; for (const x of seen) { const b = s[wtOf(x.k)] ||= [0, 0]; b[1]++; if (x.ok) b[0]++; } C.res = { d: today(), s }; if (all) { const H = P.wt ||= []; C.prev = H.filter(x => x.d !== today()).at(-1); const i = H.findIndex(x => x.d === today()); if (i >= 0) H[i] = C.res; else H.push(C.res); if (H.length > 60) H.shift(); award("review", 25); } const L = co().log; L[today()] = (L[today()] || 0) + seen.length; saveProfile(); }
  const R = C.res, pcs = Object.keys(WT_SK).map(k => [k, wtPc(R.s[k])]).filter(x => x[1] != null).sort((a, b) => a[1] - b[1]), low = pcs[0], wrong = seen.filter(x => !x.ok);
  return h("div", { class: "stack co-page", style: "gap:16px" }, back, h("section", { class: "card stack", style: "gap:14px" }, h("span", { class: "eyebrow" }, "Kết quả kiểm tra tuần"), h("div", { class: "row", style: "gap:14px;align-items:baseline" }, h("span", { class: "band-big" }, wtAll(R) + "%"), h("span", { class: "muted" }, C.prev ? `lần trước ${wtAll(C.prev)}%` : "lần đầu, dùng làm mốc cho các tuần sau")), all ? null : h("p", { class: "note", style: "margin:0" }, "Bạn dừng sớm nên kết quả này không lưu vào biểu đồ."), wtBars(R, C.prev),
      low && low[1] < 80 ? h("div", { class: "note stack", style: "gap:6px" }, h("span", null, "Tuần tới ưu tiên ", h("b", null, WT_SK[low[0]][0]), ": phần này đang thấp nhất."), h("a", { class: "btn small", style: "align-self:flex-start", href: WT_SK[low[0]][1], onclick: () => { UI.co = null; } }, "Tới " + WT_SK[low[0]][0] + " ›")) : low ? h("p", { class: "note good", style: "margin:0" }, "Phần nào cũng từ 80% trở lên. Có thể học nhanh hơn một chút.") : null,
      wrong.length ? h("details", { open: true }, h("summary", null, h("b", null, `Câu sai (${wrong.length}), web sẽ hỏi lại trong Ôn thông minh`)), h("ul", { class: "gex" }, wrong.map(x => h("li", null, x.k === "g" ? h("a", { href: "#lesson-" + x.l.id }, x.l.title) : x.k === "v" ? h("span", null, h("b", null, vrC(x.q.it)), " = " + vrCv(x.q.it)) : x.k === "l" ? x.x.x : "Đọc: " + LN_LAB[x.kd].t.toLowerCase())))) : null,
      h("div", { class: "row" }, h("a", { class: "btn btn-primary", href: "#today", onclick: () => { UI.co = null; } }, "Về Hôm nay"), h("button", { class: "btn btn-quiet", type: "button", onclick: () => { UI.co = null; render(); } }, "Xem biểu đồ các tuần"))));
}

/* =================== KỂ LẠI TRUYỆN =================== */
/* Từ gợi ý theo thứ tự câu chuyện, và một bản kể mẫu ngắn */
const ST_RT = {
  ru1: ["new|rain|umbrella|note|Monday|walked home", "Linh was new in the city. One rainy Friday, she found a red umbrella outside the library. There was a note on it. It asked her to bring the umbrella back on Monday. She walked home and wondered who wrote it."],
  ru2: ["library|desk|thank-you|class|new note|behind", "Linh took the umbrella back to the library. The woman at the desk did not know the owner. Linh wrote a thank-you note and went to class. When she came back, there was a new note. It said, “Look behind you.”"],
  ru3: ["behind|board|notes|forty-one|oldest|Mai", "Behind Linh, there was a board full of small notes. Forty-one people had used the umbrella and written about it. The oldest note was from a woman called Mai. She was alone in the city in 2016."],
  ru4: ["asked|Nam|bicycles|nurse|wife|letter", "Linh and her classmate Nam asked an old man who repaired bicycles. Mai lived above his shop when she was studying to be a nurse. He gave her the umbrella because it was his wife's. Mai wrote to him every year, but this year there was no letter."],
  ru5: ["letters|wrote|weeks|December|gone|shop", "Mr Ba showed them Mai's old letters. Linh and Nam wrote to her and waited for weeks. On a rainy morning in December, the umbrella was gone. Then Mr Ba called. There was a red umbrella outside his shop."],
  ru6: ["Mai|new job|hospital|notes|surprised|door", "The woman under the umbrella was Mai. She came back to the city because she had a new job at the big hospital. She read all the notes and was surprised. Then Linh wrote her own note, and they left the umbrella by the door."],
  cr1: ["engineer|bridge|clay|sinking|five weeks|nine days", "Minh was a new engineer who copied measurements into a computer. The road to a new bridge was built on soft clay, so the ground was sinking. He noticed that one point had the same number for five weeks. The bridge would open in nine days."],
  cr2: ["bridge|point seven|water|mud|weeks|watching", "Minh went to the bridge to look for point seven. It was under water, and the metal plate was covered with mud. He understood that nobody had measured it for weeks. When he came out of the water, Mr Tam was watching him."],
  cr3: ["knee|pension|wrote|water|measured|74", "Mr Tam said that he had hurt his knee and could not reach the point. He was afraid of losing part of his pension, so he wrote the old number again. Minh went into the water and measured it himself. The real number was 74."],
  cr4: ["number|proof|measure|mistake|twelve years ago|survey team", "Minh gave the new number to Mrs Hoa, but she did not believe him at first. One measurement was not proof. He asked her to let someone else measure it. She remembered her own mistake from twelve years ago and called the survey team."],
  cr5: ["survey team|faster|drain|closed|stone|Mr Tam", "The survey team found that the ground was sinking faster. A blocked drain was sending water under the road. The road was closed, and workers cleared the drain and brought stone. Then Mr Tam came to the office and told the truth."],
  cr6: ["six weeks|photograph|hole|salary|job|checked", "The bridge opened six weeks late. People were angry until they saw a photograph of the hole. Mr Tam lost one month of his salary, but he kept his job and taught Minh. At the opening, Minh checked his numbers one more time."] };
const stHit = (kw, text) => { const W = String(text).toLowerCase().match(/[a-z0-9'-]+/g) || [], st = w => w.length > 5 ? w.slice(0, 5) : w; return kw.toLowerCase().split(" ").filter(w => w.length > 2 || /\d/.test(w)).every(k => W.some(w => w === k || w.length > 3 && k.length > 3 && st(w).startsWith(st(k).slice(0, Math.max(4, st(k).length - 1))))); };
function stRetell(e, S) {
  const [kw, model] = ST_RT[e.id], K = kw.split("|"), R = S.rt ||= { m: "w" }, need = ["asr", "phx"], hit = R.text ? K.filter(k => stHit(k, R.text)) : [];
  const fin = (text, an) => { R.text = text; R.an = an || null; if (!R.paid) { R.paid = true; const B = stS(); (B.r ||= {})[e.id] = today(); award(an ? "speaking" : "writing", 8); addAct(an ? "speaking" : "review", 3); saveProfile(); } render(); };
  const ta = h("textarea", { rows: "5", spellcheck: "false", placeholder: "Linh was new in the city…", style: "width:100%", oninput: ev => { R.draft = ev.target.value; } }, R.draft || "");
  if (e.id !== "ru1") ta.placeholder = "Viết 4 đến 6 câu bằng thì quá khứ…";
  const lint = R.text && !R.an ? wLint(R.text) : [];
  return h("div", { class: "stack st-rt", style: "gap:10px" }, h("b", null, "Kể lại tập này bằng lời của bạn (nên làm)"), h("span", { class: "small muted" }, "4 đến 6 câu, không nhìn lại bài. Dùng các từ gợi ý theo thứ tự nếu bí. Kể lại buộc bạn dùng những từ vừa đọc."),
    h("div", { class: "row", style: "gap:6px" }, K.map(k => h("span", { class: "chip" + (R.text ? hit.includes(k) ? " good" : "" : "") }, (R.text && hit.includes(k) ? "✓ " : "") + k))),
    R.text ? null : h("div", { class: "row", style: "gap:6px" }, [["w", "✍️ Viết"], ["s", "🎤 Nói"]].map(([m, t]) => h("button", { type: "button", class: "opt", "aria-pressed": String(R.m === m), onclick: () => { R.m = m; render(); } }, t))),
    R.text ? [h("div", { class: "note stack", style: "gap:6px" }, h("b", null, `Bạn dùng được ${hit.length}/${K.length} từ gợi ý, ${wc(R.text)} từ.`), R.an ? h("span", null, `Tốc độ ${R.an.fl.wpm} từ/phút · ngừng lâu ${R.an.fl.long} lần · phát âm ${R.an.pron.score ?? "–"}/100.`) : null, h("p", { style: "margin:0" }, R.text)),
      R.an ? null : h("span", { class: "small muted" }, lint.length ? "Máy chỉ bắt được lỗi có mẫu rõ, còn lại hãy so với bản kể bên dưới." : "Máy không thấy lỗi thường gặp, nhưng vẫn có thể còn lỗi. So với bản kể bên dưới."),
      lint.length ? h("div", { class: "stack", style: "gap:4px" }, h("b", null, "Xem lại mấy chỗ này:"), h("ul", { class: "gex" }, lint.slice(0, 5).map(x => h("li", null, h("b", null, R.text.slice(x.at, x.at + x.len)), ": ", x.msg)))) : null,
      R.an ? h("details", null, h("summary", null, "Xem lỗi phát âm"), metricsView(R.an, null)) : null,
      h("div", { class: "stack", style: "gap:4px" }, h("b", null, "Một cách kể gọn"), h("p", { style: "margin:0" }, model), h("div", { class: "row" }, sayBtn(model, "🔊 Nghe", "btn small"), h("button", { class: "btn btn-quiet small", type: "button", onclick: () => { S.rt = { m: R.m, paid: R.paid }; render(); } }, "Kể lại lần nữa")))]
      : R.m === "w" ? [ta, h("div", { class: "row" }, h("button", { class: "btn btn-primary", type: "button", onclick: () => { if (wc(R.draft || "") < 12) { toast("Viết ít nhất hai câu nhé."); return; } fin(R.draft.trim()); } }, "Kể xong"))]
        : [spModelCard(need), spReady(need) ? recBox(async (blob, say) => { const a = await spAnalyze(blob, say); fin(a.text, a); }, { max: 90, label: "● Kể lại", hint: "Nói tối đa 90 giây." }) : null]);
}

/* =================== GẮN VÀO APP =================== */
(function () {
  const L5 = RL.find(l => l.id === "r05"), e5 = L5?.ex.find(e => e.q.includes("cùng đoạn trên")); if (e5) e5.q = "Bài: “Admittedly, online courses are cheaper. However, they cannot replace face-to-face teaching.” Câu: “Online learning will soon replace classrooms.”";
  WL.forEach(l => l.ex?.forEach(e => { e.q = e.q.replace(/ \(xem (biểu đồ|sơ đồ) dưới câu hỏi\)/, ""); }));
  /* Thêm luật soát: động từ bất quy tắc bị gắn -ed */
  const IRR = { find: "found", go: "went", buy: "bought", catch: "caught", run: "ran", teach: "taught", write: "wrote", come: "came", give: "gave", take: "took", make: "made", say: "said", tell: "told", think: "thought", leave: "left", feel: "felt", grow: "grew", know: "knew", drive: "drove", eat: "ate", drink: "drank", break: "broke", choose: "chose", fall: "fell", lose: "lost", meet: "met", pay: "paid", read: "read", send: "sent", speak: "spoke", spend: "spent", stand: "stood", win: "won", hurt: "hurt", put: "put", cut: "cut", see: "saw", sit: "sat", hold: "held", keep: "kept", build: "built", bring: "brought", begin: "began", become: "became", get: "got", forget: "forgot", understand: "understood", hear: "heard", sell: "sold", sleep: "slept", swim: "swam", wear: "wore", ring: "rang", rise: "rose" };
  for (const [b, pst] of Object.entries(IRR)) { const w = b.endsWith("e") ? b + "d" : /[^aeiou][aeiou][tnmg]$/.test(b) && !/ad$/.test(b) ? "(?:" + b + "ed|" + b + b.slice(-1) + "ed)" : b + "ed"; WL_R.push([new RegExp("\\b" + w + "\\b", "gi"), 1, `Động từ bất quy tắc: quá khứ của ${b} là ${pst}.`, "g16"]); }
  /* Truyện: thêm bước kể lại ở màn cuối */
  const _st = storyTab; storyTab = function () { const n = _st(), S = UI.st; if (S?.step === 3) { const e = STORIES.find(x => x.id === S.id), c = n.querySelector("section.card"); if (e && c && ST_RT[e.id]) c.lastElementChild.before(stRetell(e, S)); } return n; };
  /* Ôn thông minh: thêm loại q (khóa Đọc, Viết) và v (từ vựng, chỉ trong kiểm tra tuần) */
  CO_SK.q = ["Khóa Đọc, Viết", "📘"]; CO_SK.v = ["Từ vựng", "🔤"];
  const _dd = coDue; coDue = function (t = today()) { const d = _dd(t); try { d.q = Math.min(3, coCourse(t).length); } catch { d.q = 0; } d.n += d.q; return d; };
  const _b = coBuild; coBuild = function () { let x = []; try { x = coCourse(today()).slice(0, 3).map(({ l, sk }) => ({ k: "q", l, sk, i: coQPick(l), st: { ans: {} } })); } catch (e) { console.warn(e); } return gateSpread(coShuf([..._b(), ...x]), z => z.k); };
  const _ag = coAgain; coAgain = it => it.k === "q" ? { ...it, st: { ans: {} }, mst: null, again: true, done: false } : _ag(it);
  const _sv = coSave; coSave = function (it, ok, C) {
    if (it.k === "q") { XP_CAP.review ??= 40; award("review", ok ? 3 : 1); coQ()[it.l.id] = coStep(coQ()[it.l.id] || { b: 0 }, ok); mqNote(it.l.id, it.i, ok && it.mst?.conf !== "m"); addAct("review", 0.5); return; }
    if (it.k === "v") { XP_CAP.review ??= 40; award("review", ok ? 3 : 1); if (!ok) vrRevAdd(it.pid, it.q.it.w); addAct("review", 0.3); return; }
    if (it.k === "g") mqNote(it.l.id, it.i, ok && it.mst?.conf !== "m");
    if (it.k === "l" && it.test && !ok) { const L = e4().ls; if (!L.some(z => z.k === it.x.k)) L.push({ k: it.x.k, x: it.x.x, miss: it.x.miss.slice(), n: 1, at: Date.now() }); }
    return _sv(it, ok, C); };
  CO_VIEW.q = (it, mark, next) => { const e = it.l.ex[it.i]; it.mst ||= {}; return h("div", { class: "stack", style: "gap:10px" }, mqNode(it.l.id, e, it.i, it.mst, r => { mqCount(it.sk, r.conf, r.ok); mark(r.ok); render(); skShow(); }), it.mst.ok != null ? [h("p", { class: "small", style: "margin:0" }, "Thuộc bài: ", h("a", { href: (it.sk === "r" ? "#rl-" : "#wl-") + it.l.id }, it.l.title)), coNextBtn(it.ok, next)] : null); };
  CO_VIEW.v = (it, mark, next) => { const q = it.q; if (q.auto && !q.played) { q.played = true; setTimeout(() => vrSay(vrC(q.it)), 150); } return h("div", { class: "vr-q stack", style: "gap:12px" }, q.ask, vrAsk(q, it.picked || null, o => { if (it.picked) return; it.picked = o; mark(!!o.ok); render(); skShow(); }), it.picked ? [it.ok ? null : h("p", { class: "note bad", style: "margin:0" }, `${vrAns(q.it)}. ${q.it.e[0][0]}`), coNextBtn(it.ok, next)] : null); };
  /* Trang Ôn thông minh: thẻ kiểm tra tuần */
  const _pc = pageCoach; pageCoach = function () { const n = _pc(); try { if (!UI.co) { const c = wtCard(); (n.querySelector(".card, .empty") || n.lastElementChild).after(c); } } catch (e) { console.warn(e); } return n; };
  const _ti = todayItems; todayItems = function (t, lg) { const items = _ti(t, lg); try { const dn = Object.values(P.lessons).filter(x => x.done).length, L = wtLast(); if (L?.d === t || dn >= 5 && wtDue(t)) items.unshift({ tag: "Đo", title: "Kiểm tra tuần", sub: L ? `Lần trước ${wtAll(L)}%. Xem tuần này khá lên chưa` : "20 câu trộn từ những gì đã học, để biết mình mạnh yếu ở đâu", min: 12, href: "#coach", ok: L?.d === t, doneSub: L ? `Đạt ${wtAll(L)}%` : "" }); } catch (e) { console.warn(e); } return items; };
  /* Trang Hôm nay: ôn và kiểm tra tuần nằm ngay dưới nhiệm vụ bắt buộc, không giấu trong "Gợi ý thêm" */
  const _pt = pageToday; pageToday = function () { const n = _pt(); try {
    const t = today(), d = coDue(t), done = co().log[t] || 0, dn = Object.values(P.lessons).filter(x => x.done).length, wt = dn >= 5 && wtDue(t), rows = [];
    if (d.n) rows.push(["🧠", `Ôn thông minh: ${d.n} câu đến hạn`, `Khoảng ${Math.max(1, Math.round(d.n * 0.45))} phút. Ôn đúng lúc sắp quên thì nhớ lâu nhất.`, h("a", { class: "btn btn-primary small", href: "#coach" }, "Ôn ›")]); else if (done) rows.push(["✓", "Ôn thông minh: hôm nay xong rồi", `Đã ôn ${done} câu.`, null]);
    if (wt) rows.push(["📏", "Kiểm tra tuần", wtLast() ? `Lần trước ${wtAll(wtLast())}%. Khoảng 12 phút.` : "Khoảng 12 phút, để biết mình mạnh yếu ở đâu.", h("button", { class: "btn small" + (d.n ? "" : " btn-primary"), type: "button", onclick: ev => wtStart(ev.currentTarget) }, "Làm ›")]);
    if (rows.length) { const c = h("section", { class: "card stack rv-card", style: "gap:12px" }, rows.map(([ic, a, b2, act]) => h("div", { class: "row", style: "justify-content:space-between;gap:12px;flex-wrap:nowrap" }, h("div", { class: "row", style: "gap:12px;flex-wrap:nowrap;min-width:0" }, h("span", { "aria-hidden": "true", style: "font-size:1.3rem" }, ic), h("div", { class: "stack", style: "gap:2px;min-width:0" }, h("b", null, a), h("span", { class: "small muted" }, b2))), act))), q = n.querySelector(".dq-card"); q ? q.after(c) : n.append(c); }
  } catch (e) { console.warn(e); } return n; };
  document.head.append(h("style", null, `.rv-card .btn{white-space:nowrap;flex:none}.wt-row{display:grid;grid-template-columns:88px minmax(0,1fr) 70px;gap:12px;align-items:center}.wt-m{position:relative;overflow:visible}.wt-p{position:absolute;top:-4px;bottom:-4px;width:3px;background:var(--ink,#111)}.wt-hist{display:flex;gap:10px;align-items:flex-end;overflow-x:auto}.wt-hist>div{display:grid;justify-items:center;gap:4px;min-width:44px}.wt-hist i{width:26px;background:var(--accent)}.st-rt{border-top:1.5px dashed var(--line,#bbb);padding-top:14px}`));
})();
