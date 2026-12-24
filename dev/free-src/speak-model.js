/* ===== Bộ chấm nhiều tham số =====
   Thay vì một con số GOP cho mỗi âm, máy đo khoảng 20 tham số cho mỗi âm (độ khớp, độ rõ, âm nghe gần giống, độ dài, âm đứng cạnh, vị trí trong từ,
   trọng âm, năng lượng…), 10 tham số cho mỗi từ và 20 tham số cho cả câu (nhịp, chỗ ngừng, cao độ, tốc độ…), rồi đưa qua các cây quyết định
   học từ điểm của 5 giám khảo trên speechocean762 (người học thật). Chạy trong máy, không gọi AI. Mô hình nằm ở sp/score.json */
/* Năng lượng và cao độ (khung 10 ms, 70–400 Hz) */
function spTone(a) {
  const H = 160, n = Math.max(1, Math.floor((a.length - 740) / H) + 1), en = new Float32Array(n), f0 = new Float32Array(n); let mx = 0;
  for (let i = 0; i < n; i++) { let s = 0; for (let j = i * H; j < i * H + 320; j++) { const v = a[j] || 0; s += v * v; } en[i] = Math.sqrt(s / 320); if (en[i] > mx) mx = en[i]; }
  const thr = Math.max(mx * 0.05, 0.002), K = 95, c = new Float64Array(K);
  for (let i = 0; i < n; i++) {
    if (en[i] < thr) continue; const o = i * H; let m = 0; for (let j = 0; j < 512; j += 2) m += a[o + j] || 0; m /= 256; let ex = 1e-9; for (let j = 0; j < 512; j += 2) { const x = (a[o + j] || 0) - m; ex += x * x; }
    let best = -1; for (let k = 0; k < K; k++) { const l = o + 40 + k * 2; let my = 0; for (let j = 0; j < 512; j += 2) my += a[l + j] || 0; my /= 256; let xy = 0, yy = 1e-9; for (let j = 0; j < 512; j += 2) { const y = (a[l + j] || 0) - my; xy += ((a[o + j] || 0) - m) * y; yy += y * y; } c[k] = xy / Math.sqrt(ex * yy); if (c[k] > best) best = c[k]; }
    let k = 0; while (k < K && c[k] < best * 0.93) k++; while (k + 1 < K && c[k + 1] > c[k]) k++;
    if (c[k] > 0.5) f0[i] = 16000 / (40 + k * 2);
  }
  /* bỏ khung lẻ nhảy quãng tám */
  for (let i = 1; i < n - 1; i++) if (f0[i] && f0[i - 1] && f0[i + 1] && Math.abs(Math.log2(f0[i] / f0[i - 1])) > 0.4 && Math.abs(Math.log2(f0[i] / f0[i + 1])) > 0.4) f0[i] = f0[i - 1];
  return { en, f0 };
}
const spMed = v => { if (!v.length) return 0; const s = v.slice().sort((x, y) => x - y); return s[s.length >> 1]; }, spAvg = v => v.length ? v.reduce((x, y) => x + y, 0) / v.length : 0, spSd = v => { const m = spAvg(v); return v.length ? Math.sqrt(spAvg(v.map(x => (x - m) ** 2))) : 0; };
/* Tham số cho từng âm. L: kết quả spLogp; exp: [{w, ph}] (chỉ gồm từ đã đọc); a: âm thanh đã cắt hai đầu */
function spFeats(L, exp, a, tone) {
  const S = L.sharp || L, seq = [], own = [], ctx = spCtx(exp); exp.forEach((w, k) => (w.ph || []).forEach((p, j) => { seq.push(A2I[phBase(p)]); own.push([k, j]); }));
  const segs = spAlign(L, seq), n = seq.length, T = tone || spTone(a), step = L.step || 0.02, base = [];
  const nbOf = r => { let mx = -Infinity; for (let v = 0; v < NPH; v++) mx = Math.max(mx, r[v]); let z = 0; for (let v = 0; v < NPH; v++) z += Math.exp(r[v] - mx); return mx + Math.log(z); };
  const lse = (r, ids) => { let z = 0; for (const v of ids) z += Math.exp(r[v]); return Math.log(z + 1e-10); };
  /* CTC chỉ "bật" ở một khung cho mỗi âm: lấy ranh giới âm ở giữa hai lần bật để có độ dài thật hơn */
  const mid = segs.map(f => f.length ? (f[0] + f[f.length - 1]) / 2 : null); for (let i = 0; i < n; i++) if (mid[i] == null) mid[i] = i ? mid[i - 1] : 0;
  for (let i = 0; i < n; i++) {
    const fr = segs[i], [k, j] = own[i], w = exp[k], p = w.ph[j], ids = [...new Set([seq[i], ...phAlts(w.w, p, j, w.ph.length), ...ctx[k][j].alts.map(x => A2I[x])])];
    let g = -12, gt = -12, pk = -12, pk1 = -12, nb = 0, comp = 0, cost = 12;
    if (fr.length) {
      const acc = new Float64Array(NPH); cost = 0; pk = pk1 = -Infinity;
      for (const t of fr) { const r = L[t], z = nbOf(r); for (let v = 0; v < NPH; v++) acc[v] += r[v] - z; pk = Math.max(pk, lse(r, ids)); pk1 = Math.max(pk1, lse(S[t], ids)); nb = Math.max(nb, 1 - Math.exp(S[t][NPH])); let b = -Infinity; for (const v of S[t]) if (v > b) b = v; cost += b - S[t][seq[i]]; }
      gt = acc[seq[i]] / fr.length; g = Math.max(...ids.map(v => acc[v] / fr.length)); let b = -Infinity; for (let v = 0; v < NPH; v++) if (!ids.includes(v)) b = Math.max(b, acc[v] / fr.length); comp = b - g;
    }
    const lo = i ? (mid[i - 1] + mid[i]) / 2 : mid[i] - 3, hi = i < n - 1 ? (mid[i] + mid[i + 1]) / 2 : mid[i] + 4, f0 = Math.max(0, Math.round(lo * step * 100)), f1 = Math.max(f0 + 1, Math.round(hi * step * 100)); let e = 0, c = 0, pt = []; for (let f = f0; f < f1 && f < T.en.length; f++) { e += T.en[f]; c++; if (T.f0[f]) pt.push(T.f0[f]); }
    base.push({ k, j, p, g, gt, pk, pk1, nb, comp, cost, nf: fr.length, dur: Math.min(0.6, (hi - lo) * step), gap: i ? (mid[i] - mid[i - 1]) * step : 0, en: c ? e / c : 0, f0: spMed(pt), t: mid[i] * step });
  }
  const mg = spAvg(base.map(x => Math.max(-6, x.g))), md = spMed(base.map(x => x.dur)) || 0.08, me = spMed(base.map(x => x.en)) || 1e-4, wg = exp.map((_, k) => spAvg(base.filter(x => x.k === k).map(x => Math.max(-6, x.g))));
  const ph = base.map((x, i) => { const w = exp[x.k], l = w.ph.length, st = /\d/.test(x.p) ? +x.p.slice(-1) : -1;
    return [x.g, x.gt, x.pk, x.pk1, x.nb, x.comp, x.cost, x.nf, x.dur, x.dur / md, x.gap, i ? base[i - 1].g : 0, i < n - 1 ? base[i + 1].g : 0, wg[x.k], mg, isVowel(x.p) ? 1 : 0, st, x.j === 0 ? 1 : 0, x.j === l - 1 ? 1 : 0, l, Math.log((x.en + 1e-5) / me), seq[i]].map(v => +v.toFixed(4)); });
  return { ph, base, tone: T, md, me };
}
/* Tham số cho từng từ (dùng điểm âm đã đoán) */
function spWordFeats(F, exp, ps) {
  return exp.map((w, k) => { const id = F.base.map((x, i) => i).filter(i => F.base[i].k === k); if (!id.length) return null; const s = id.map(i => ps[i]), g = id.map(i => Math.max(-6, F.base[i].g)), so = s.slice().sort((x, y) => x - y);
    return [spAvg(s), so[0], so[1] ?? so[0], spAvg(g), Math.min(...g), id.length, spAvg(id.map(i => Math.min(12, F.base[i].cost))), spAvg(id.map(i => F.base[i].dur)) / (F.md || 0.08), F.base[id[0]].gap, spAvg(ps)].map(v => +v.toFixed(4)); });
}
/* Trọng âm của từ nhiều âm tiết: âm tiết nào dài, to và cao hơn. Trả về [tham số…] cho từ có từ 2 nguyên âm */
function spStressFeats(F, exp, k) {
  const v = F.base.filter(x => x.k === k && isVowel(x.p)); if (v.length < 2) return null; const main = v.findIndex(x => /1$/.test(x.p)); if (main < 0) return null;
  const f = v.map(x => x.f0).filter(Boolean), mf = spMed(f) || 150, E = v.map(x => Math.log(x.en + 1e-5)), D = v.map(x => Math.log(x.dur + 0.02)), P0 = v.map(x => x.f0 ? 12 * Math.log2(x.f0 / mf) : -1);
  const oth = a => { const o = a.filter((_, i) => i !== main); return [a[main] - Math.max(...o), a[main] - spAvg(o)]; };
  const z = v.map((_, i) => 0.9 * (D[i] - spAvg(D)) + 0.8 * (E[i] - spAvg(E)) + 0.08 * (P0[i] - spAvg(P0)) - (i === v.length - 1 && F.base.filter(x => x.k === k).slice(-1)[0] === v[i] ? 0.15 : 0)); let top = 0; z.forEach((x, i) => { if (x > z[top]) top = i; });
  return { x: [...oth(E), ...oth(D), ...oth(P0), v.length, main, spAvg(v.map(q => Math.max(-6, q.g))), top === main ? 1 : 0, z[main] - Math.max(...z.filter((_, i) => i !== main))].map(q => +q.toFixed(4)), top, main, n: v.length };
}
/* Tham số cho cả câu */
function spUttFeats(F, exp, ps, ws, a, dev) {
  const b = F.base, s = ps.slice().sort((x, y) => x - y), q = f => s[Math.min(s.length - 1, Math.floor(f * s.length))], span = Math.max(0.2, b[b.length - 1].t - b[0].t), z = spPauses(a), nw = exp.filter(w => w.ph).length, W = ws.filter(x => x != null);
  const wgap = []; for (let i = 1; i < b.length; i++) if (b[i].k !== b[i - 1].k) wgap.push(b[i].gap); const inn = []; for (let i = 1; i < b.length; i++) if (b[i].k === b[i - 1].k) inn.push(b[i].gap);
  const f = Array.from(F.tone.f0).filter(Boolean), mf = spMed(f) || 150, st = f.map(x => 12 * Math.log2(x / mf)).filter(x => Math.abs(x) < 14).sort((x, y) => x - y), vd = b.filter(x => isVowel(x.p)).map(x => x.dur); let npvi = 0; for (let i = 1; i < vd.length; i++) npvi += Math.abs(vd[i] - vd[i - 1]) / ((vd[i] + vd[i - 1]) / 2 + 1e-3); npvi = vd.length > 1 ? npvi / (vd.length - 1) : 0;
  const str = b.filter(x => /1$/.test(x.p)).map(x => x.dur), uns = b.filter(x => /0$/.test(x.p)).map(x => x.dur);
  return [spAvg(ps), q(0.1), q(0.25), q(0.5), spAvg(W), W.length ? Math.min(...W) : 0, b.length / span, nw / span, z.pauses.length, z.pauses.reduce((x, y) => x + y.len, 0) / span, z.pauses.reduce((x, y) => Math.max(x, y.len), 0), spAvg(wgap), spMed(wgap), spAvg(inn), spSd(inn), npvi, spSd(st), st.length ? st[Math.floor(st.length * 0.95)] - st[Math.floor(st.length * 0.05)] : 0, str.length && uns.length ? spAvg(str) / (spAvg(uns) + 1e-3) : 1, Math.min(12, dev), b.length, nw, spAvg(b.map(x => Math.max(-6, x.g)))].map(v => +v.toFixed(4));
}
/* ----- Cây quyết định: [thuộc tính, ngưỡng, trái, phải, lá] ----- */
function spLoadModel() { return SP.modelP ||= fetch(spBase() + "score.json").then(r => { if (!r.ok) throw new Error("score " + r.status); return r.json(); }).then(m => SP.model = m).catch(e => { SP.modelP = null; console.warn("Chưa tải được bộ chấm nhiều tham số, dùng cách chấm cũ", e); return null; }); }
function spTree(trees, x) { let s = 0; for (const [F, T, A, B, V] of trees) { if (!F.length) { s += V[0]; continue; } let i = 0; while (i >= 0) i = x[F[i]] <= T[i] ? A[i] : B[i]; s += V[-i - 1]; } return s; }
const spMap = (C, x) => { if (x <= C[0][0]) return C[0][1]; for (let i = 1; i < C.length; i++) if (x <= C[i][0]) { const [a, p] = C[i - 1], [b, q] = C[i]; return p + (x - a) / (b - a) * (q - p); } return C[C.length - 1][1]; };
/* Đổi thang giám khảo sang 0–100: âm 0–2, từ và câu 0–10. Đỏ (<50) đặt ở mức mà phần lớn lần báo lỗi là lỗi thật */
const SC_PH = [[0, 0], [1, 30], [1.3, 50], [1.65, 70], [1.85, 82], [1.95, 92], [1.99, 100]], SC_WD = [[2, 0], [4, 28], [6.5, 50], [8, 65], [9, 78], [9.7, 90], [9.97, 100]], SC_UT = [[2, 5], [4, 30], [5.5, 48], [6.5, 60], [7.3, 72], [8, 83], [8.7, 93], [9.1, 100]];
/* Chấm lại kết quả r (từ spGOP) bằng mô hình. exp: đúng các từ trong r.words */
function spModelScore(L, exp, r, a, dev) {
  const M = SP.model?.[L.m === "phx" ? "phx" : "ph"]; if (!M || !a) return r;
  const F = spFeats(L, exp, a); if (!F.ph.length) return r; const ps = F.ph.map(x => Math.max(0, Math.min(2, spTree(M.ph, x)))), wf = spWordFeats(F, exp, ps), ws = wf.map(x => x && Math.max(0, Math.min(10, spTree(M.w, x)))); let i = 0;
  const words = r.words.map((w, k) => { if (!w.phones?.length) return w;
    const phones = w.phones.map(x => { let s = Math.round(spMap(SC_PH, ps[i++])); if (x.elided) s = Math.max(s, 76); if (phBase(x.p) === "OY") s = Math.max(s, x.s); /* /ɔɪ/ quá hiếm trong dữ liệu học */ return { ...x, s, heard: s < 70 ? x.heard : null, miss: x.miss && s < 50 }; });
    const st = spStressFeats(F, exp, k), q = st && spTree(M.stress, st.x), z = { ...w, phones, score: Math.max(Math.round(spMap(SC_WD, ws[k])), w.phones.some(x => phBase(x.p) === "OY") ? w.score || 0 : 0) };
    if (st && 1 / (1 + Math.exp(-q)) > STRESS_T[L.m === "phx" ? "phx" : "ph"] && st.top !== st.main) z.stress = { got: st.top, want: st.main, n: st.n };
    return z; });
  const sc = words.filter(w => w.score != null), avg = sc.length ? sc.reduce((x, w) => x + w.score * w.phones.length, 0) / Math.max(1, sc.reduce((x, w) => x + w.phones.length, 0)) : null, out = { ...r, words, score: avg == null ? null : Math.round(avg) };
  /* Điểm cả câu, độ trôi chảy, ngữ điệu: chỉ khi đọc từ 3 từ và không quá dài (mô hình học từ câu đọc ngắn) */
  if (sc.length >= 3 && sc.length <= 30) { const u = spUttFeats(F, exp, ps, ws, a, dev), t = n => Math.round(spMap(SC_UT, spTree(M[n], u))); out.score = Math.round(0.6 * t("total") + 0.4 * avg); out.flu = t("fluency"); out.pros = t("prosodic"); }
  return out;
}
/* ----- So với từ dễ nhầm -----
   Điểm trung bình các âm che mất một âm sai duy nhất: đọc “ship” thành “sheep” vẫn đúng 2/3 âm nên vẫn cao.
   Vì vậy với từ đơn, máy so thẳng: tiếng vừa thu giống từ cần đọc hơn hay giống từ dễ nhầm hơn. */
const VS_T = 1.5;
/* Bộ chấm học từ những từ nằm trong câu. Từ đọc riêng lẻ đo dao động hơn (người bản xứ cũng có lúc chỉ 62), nên nới mốc giữa thang lại cho công bằng */
const spSolo = s => s <= 40 ? s : s < 62 ? Math.round(40 + (s - 40) * 32 / 22) : Math.round(72 + (s - 62) * 28 / 38);
function spRivals(text, lesson) {
  const w = spKey(text); if (/\s/.test(String(text).trim()) || !SP.lexData) return []; const me = spWordPh(SP.lexData, w); if (!me) return []; const mine = me.map(phBase).join(" "), out = new Map();
  const add = (ph, name) => { const k = ph.map(phBase).join(" "); if (k !== mine && !out.has(k)) out.set(k, { ph: ph.map(phBase), w: name }); };
  for (const l of PR_LESSONS) for (const p of l.pairs || []) { if (p.some(x => /\s/.test(x))) continue; const i = p.findIndex(x => spKey(x) === w); if (i >= 0) { const ph = spWordPh(SP.lexData, p[1 - i]); if (ph) add(ph, p[1 - i]); } }
  /* Từ không có cặp sẵn: đổi đúng âm của bài học sang âm hay nhầm với nó */
  if (!out.size && lesson?.ph?.length === 2 && lesson.pairs.some(p => { const [a, b] = p.map(q => (spWordPh(SP.lexData, q) || []).map(phBase)); return a.length && a.length === b.length && a.filter((q, i) => q !== b[i]).length === 1; })) { const [x, y] = lesson.ph; me.forEach((p, i) => { const b = phBase(p), z = b === x ? y : b === y ? x : null; if (z && !(i && phBase(me[i - 1]) === "S")) add(me.map((q, j) => j === i ? z : q), null); }); }
  return [...out.values()].slice(0, 4);
}
async function spContest(a, Ls, ph, rivals) {
  const tot = (L, q) => spAlign(L.sharp || L, q.map(x => A2I[x])).tot ?? -1e9, me = ph.map(phBase); let worst = null;
  for (const v of rivals) { const d = Ls.reduce((s, L) => s + tot(L, me) - tot(L, v.ph), 0) / Ls.length; if (!worst || d < worst.d) worst = { ...v, d: +d.toFixed(1) }; } return worst;
}
/* Ghép kết quả so sánh vào điểm của từ */
function spApplyVs(r, v) {
  const w = r.words[0]; if (!v || !w?.phones?.length) return r; r.vs = { w: v.w, ipa: arpaIpa(v.ph), d: v.d, bad: v.d < -VS_T, unsure: v.d >= -VS_T && v.d < 0 };
  const same = v.ph.length === w.phones.length;
  if (r.vs.bad) { w.phones = w.phones.map((x, i) => same && phBase(x.p) !== v.ph[i] ? { ...x, s: Math.min(x.s, 35), heard: v.ph[i] } : x); w.score = Math.min(w.score, 45); r.score = Math.min(r.score, 45); }
  else if (r.vs.unsure) { w.score = Math.min(w.score, 80); r.score = Math.min(r.score, 80); }
  else if (v.d > VS_T && r.fit >= 0.9 && w.phones.every(x => x.s >= 40)) { w.score = Math.max(w.score, 72); r.score = Math.max(r.score, 72); }
  return r;
}
const STRESS_T = { ph: 0.136, phx: 0.125 }; /* báo nhầm khoảng 3% số từ đọc đúng */
