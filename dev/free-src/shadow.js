/* ===== Shadowing: nghe từng câu rồi nói lại, máy chấm phát âm từng âm + nhịp + tốc độ so với giọng mẫu (không gọi AI) =====
   Nguồn: bài nghe trong web (giọng Gemini hoặc Kokoro, mốc câu căn chính xác) hoặc video YouTube (mốc câu theo phụ đề). */
const SHW = { api: null, player: null, vid: null, tm: null, rec: null, userUrl: null };

/* ----- Ghi âm tự dừng khi bạn ngừng nói (phòng thi, game): trả về blob, blob.why cho biết vì sao dừng ----- */
async function autoRec({ maxSec = 15, quietSec = 2.5, idleSec = 6, onState } = {}) {
  const r = await micTake({ maxSec, quietSec, idleSec, auto: true, onState }); r.blob.why = r.why; r.blob.spoke = r.spoke; return r.blob;
}

/* ----- Chấm một câu shadowing ----- */
function wordTimes(r, L) {
  return r.words.map(w => { const f = (w.phones || []).filter(x => x.fr); if (!f.length) return null; return { s: L.t[f[0].fr[0]], e: L.t[f[f.length - 1].fr[1]] + L.step }; });
}
async function shadowScore(text, blob, modelA16, modelDur, along) {
  const K = SP.phx ? "phx" : "ph"; await Promise.all([spLoad(K), spLoadModel()]);
  const { a: ua, z } = spSpeechOnly(await spDecode(blob)); if (along && modelA16 && coLeak(ua, modelA16) > 0.5) throw { vn: "Micro thu luôn tiếng mẫu từ loa nên chưa chấm được. Nói đuổi thì cần đeo tai nghe.", code: "leak" };
  const exp = await spExpected(text); if (!exp.some(x => x.ph)) throw { vn: "Câu này chưa có phiên âm để chấm." };
  const Lu = await spLogp(ua, null, K), ru = spStrict(Lu, exp, z.speech, ua); if (ru.bad) throw { vn: SP_BAD[ru.bad], code: ru.bad };
  spClipInfo(ru, Lu, ua); const tu = wordTimes(ru, Lu);
  let tm = null, mSpan = modelDur || null;
  if (modelA16) { const ma = spTrim(modelA16), Lm = await spLogp(ma, () => {}, K), rm = spGOP(Lm, exp); tm = wordTimes(rm, Lm); const v = tm.filter(Boolean); if (v.length) mSpan = v[v.length - 1].e - v[0].s; }
  const vu = tu.filter(Boolean), uSpan = vu.length ? vu[vu.length - 1].e - vu[0].s : z.speech;
  const notes = []; let rhythm = null;
  if (tm && ru.cover >= 0.9) { /* thiếu từ thì nhịp và tốc độ không có ý nghĩa */
    const idx = exp.map((_, k) => k).filter(k => tu[k] && tm[k]);
    if (idx.length >= 3) {
      const nu = k => (tu[k].s - tu[idx[0]].s) / Math.max(0.2, tu[idx[idx.length - 1]].s - tu[idx[0]].s), nm = k => (tm[k].s - tm[idx[0]].s) / Math.max(0.2, tm[idx[idx.length - 1]].s - tm[idx[0]].s);
      const mad = idx.reduce((a, k) => a + Math.abs(nu(k) - nm(k)), 0) / idx.length; rhythm = Math.max(0, Math.min(100, Math.round(100 - mad * 380)));
      const extra = [], miss = [];
      for (let q = 0; q < idx.length - 1; q++) { const a = idx[q], b = idx[q + 1], gu = tu[b].s - tu[a].e, gm = tm[b].s - tm[a].e;
        if (gu > 0.4 && gm < 0.15) extra.push(exp[a].w + " … " + exp[b].w); if (gm > 0.3 && gu < 0.1) miss.push(exp[a].w + " | " + exp[b].w); }
      if (extra.length) notes.push("Bạn ngắt hơi giữa cụm mà người mẫu nói liền: " + extra.slice(0, 3).join(", ") + ".");
      if (miss.length) notes.push("Người mẫu ngừng ở chỗ này, bạn nói liền qua: " + miss.slice(0, 3).join(", ") + ".");
    }
  }
  let speed = null;
  if (mSpan && uSpan && ru.cover >= 0.9) { const k = uSpan / mSpan; speed = { ratio: +k.toFixed(2), score: Math.max(0, Math.min(100, Math.round(100 - Math.abs(Math.log(k)) * 160))) };
    if (k > 1.25) notes.push(`Bạn nói chậm hơn mẫu khoảng ${Math.round((k - 1) * 100)}%. Thử nói liền các từ nhỏ (to, of, and) và bớt kéo dài từng từ.`); else if (k < 0.8) notes.push(`Bạn nói nhanh hơn mẫu khoảng ${Math.round((1 - k) * 100)}%, chú ý giữ rõ âm cuối.`); }
  /* Ngữ điệu: so đường lên xuống giọng với mẫu */
  let tone = null; if (modelA16 && ru.cover >= 0.9) try { const pm = gmPitch(spTrim(modelA16)), pu = gmPitch(ua); if (pu.filter(x => x.st != null).length >= 8 && pm.filter(x => x.st != null).length >= 8) { tone = gmCompare(pm, pu).score; if (tone < 55) notes.push("Ngữ điệu còn khác mẫu: nghe lại xem chỗ nào lên cao, chỗ nào hạ giọng ở cuối câu, rồi bắt chước cả cách lên xuống."); } } catch (e) { console.warn(e); }
  for (const w of ru.words) if (w.stress) { notes.push(`Từ “${w.w}”: nhấn âm tiết ${w.stress.want + 1}, có vẻ bạn đang nhấn âm tiết ${w.stress.got + 1}.`); break; }
  /* Nhịp và tốc độ chỉ là điểm cộng thêm cho người đọc đúng câu: nhân với phần đã đọc, và tổng không vượt quá phát âm quá 8 điểm */
  const pron = ru.score ?? 0, parts = [[pron, 0.65], [rhythm, 0.15], [tone, 0.1], [speed?.score, 0.1]].filter(x => x[0] != null), wsum = parts.reduce((a, x) => a + x[1], 0);
  const avg = parts.reduce((a, x) => a + x[0] * x[1], 0) / wsum, total = Math.max(0, Math.round(Math.min(avg, pron + 8)));
  const linked = ru.words.flatMap(w => w.phones.filter(x => x.elided).map(() => w.w)); if (linked.length) notes.push("Máy đã chấp nhận chỗ bạn nối/nuốt âm tự nhiên như người bản xứ: " + [...new Set(linked)].slice(0, 4).join(", ") + ".");
  return { words: ru.words, cover: ru.cover, fit: ru.fit, a16: ru.a16, flu: ru.flu, tone, pron, rhythm, speed, total, notes };
}

/* ----- Giao diện chung cho một câu ----- */
function shadowCard({ text, n, i, go, playModel, modelInfo, extra, onScore, best }) {
  const S = UI.shw, st3 = S.step ||= 1, R = S.res && S.res.key === S.key + ":" + i ? S.res : null;
  const info = h("span", { class: "small muted" });
  const userPlay = () => { if (SHW.userUrl) { micQuiet(); const a = new Audio(SHW.userUrl); AL_PLAY.a = a; a.play().catch(() => {}); } };
  const after = h("span", { class: "row", style: "gap:6px" }), key = S.key + ":" + i, here = () => UI.shw === S && S.key + ":" + S.i === key && document.body.contains(auto);
  const judge = async (blob, say) => { say?.("Đang chấm…"); if (SHW.userUrl) URL.revokeObjectURL(SHW.userUrl); SHW.userUrl = URL.createObjectURL(blob); const r = await onScore(blob, st3 === 2); if (r.total >= SHW_PASS) { const D = (P.shadow ||= {})[S.key] ||= { best: {} }, z = D.st ||= {}; z[i] = (z[i] || 0) | 1 << (st3 - 1); saveProfile(); } if (S.key + ":" + S.i !== key) return; S.res = { key, ...r }; render(); };
  const LBL = st3 === 2 ? "▶● Nói đuổi cùng mẫu" : "▶● Nghe rồi nói", idle = t => { auto.classList.remove("on"); auto.disabled = false; auto.textContent = t || LBL; };
  const grade = async blob => { after.replaceChildren(); auto.disabled = true; auto.classList.remove("on"); auto.textContent = "Đang chấm…"; micKeep(true); try { await judge(blob, t => info.textContent = t); micFlush(); if (here()) { idle(); info.textContent = ""; } } catch (e) { console.warn(e); idle("● Nói lại"); info.textContent = micErr(e); after.replaceChildren(h("button", { class: "btn btn-quiet small", type: "button", onclick: userPlay }, "▶ Nghe lại đoạn vừa thu")); } };
  /* Chờ câu mẫu phát xong (hoặc bị dừng). Trả về false nếu bạn bấm bỏ qua để nói luôn */
  const waitEnd = a => new Promise(r => { if (!a || a.ended) return r(); for (const ev of ["ended", "pause", "error"]) a.addEventListener(ev, () => r(), { once: true }); SHW.skip = r; });
  const auto = h("button", { class: "btn btn-primary sp-rec", type: "button", onclick: async () => {
    if (MIC.rec) return MIC.rec.stop(); if (SHW.skip) return SHW.skip();
    after.replaceChildren();
    try {
      if (st3 !== 2 && auto.textContent !== "● Nói lại") { info.textContent = "Nghe mẫu…"; auto.textContent = "Bỏ qua, nói luôn"; const a = await playModel(1); await waitEnd(a); SHW.skip = null; if (!here()) return; await new Promise(r => setTimeout(r, 150)); }
      auto.disabled = true; auto.textContent = "Đang mở micro…";
      const dur = modelInfo?.dur || 5, r = await micTake({ hold: true, along: st3 === 2, auto: !!S.autoStop, quietSec: 2.2, idleSec: 10, expect: dur, maxSec: Math.min(90, Math.max(recMax(text), dur * 3 + 8)),
        onState: (st, x) => { if (st !== "rec") return; if (auto.disabled) { auto.disabled = false; auto.classList.add("on"); if (st3 === 2) setTimeout(() => MIC.rec && playModel(1), 250); }
          auto.textContent = `■ Tôi nói xong (${mmss(Math.floor(x.el))})`; lvl.style.width = Math.round(x.level * 100) + "%"; meter.hidden = false;
          info.textContent = x.left <= 5 ? `Còn ${Math.ceil(Math.max(0, x.left))} giây` : !x.spoke ? "🎤 Tới lượt bạn, nói đi!" : x.quietLeft != null ? `Im lặng… tự dừng sau ${Math.ceil(x.quietLeft)} giây, nói tiếp thì máy thu tiếp` : S.autoStop ? "Đang ghi…" : "Đang ghi… nói xong thì bấm nút"; } });
      meter.hidden = true; if (!here()) return;
      if (r.why === "user" && r.spoke) return grade(r.blob);
      /* Máy tự dừng thì không chấm vội: để bạn quyết định */
      if (SHW.userUrl) URL.revokeObjectURL(SHW.userUrl); SHW.userUrl = URL.createObjectURL(r.blob); idle("● Nói lại"); micKeep(true);
      info.textContent = !r.spoke ? "Máy chưa nghe thấy bạn nói." : r.why === "max" ? "Hết thời gian thu." : "Máy tự dừng vì bạn ngừng nói. Nói xong cả câu chưa?";
      after.replaceChildren(...[r.spoke ? h("button", { class: "btn btn-primary small", type: "button", onclick: () => grade(r.blob) }, "Xong rồi, chấm đi") : null, h("button", { class: "btn btn-quiet small", type: "button", onclick: userPlay }, "▶ Nghe lại")].filter(Boolean));
    } catch (e) { SHW.skip = null; meter.hidden = true; idle(); info.textContent = micErr(e); }
  } }, LBL);
  const lvl = h("i"), meter = h("div", { class: "sp-lvl", hidden: true }, lvl);
  const textNode = h("p", { class: "prompt shw-text" + (st3 === 3 && !R ? " hid" : ""), style: "font-size:1.2rem;margin:0" }, text);
  return h("section", { class: "card stack", style: "gap:10px", "data-lsseg": "1" },
    h("div", { class: "row", style: "justify-content:space-between" }, h("b", null, `Câu ${i + 1}/${n}`), h("div", { class: "row", style: "gap:6px" }, best != null ? scoreChip(best, "Tốt nhất ") : null)),
    h("div", { class: "row", style: "gap:6px" }, SHW_STEPS.map(([t, d], k) => { const ok = ((P.shadow || {})[S.key]?.st?.[i] || 0) >> k & 1; return h("button", { type: "button", class: "opt", title: d, "aria-pressed": String(st3 === k + 1), onclick: () => { S.step = k + 1; S.res = null; micQuiet(); render(); } }, (ok ? "✓ " : k + 1 + ". ") + t); })),
    h("span", { class: "small muted" }, SHW_STEPS[st3 - 1][1]),
    textNode,
    h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: () => playModel(1) }, "▶ Nghe mẫu"), h("button", { class: "btn btn-quiet", type: "button", onclick: () => playModel(0.75) }, "🐢 0.75×"), extra || null),
    spModelCard(["ph"]),
    spReady(["ph"]) ? h("div", { class: "stack", style: "gap:6px" }, h("div", { class: "row" }, auto, meter, info, after), h("label", { class: "small row", style: "gap:4px" }, h("input", { type: "checkbox", checked: S.autoStop || null, onchange: e => { S.autoStop = e.target.checked; try { localStorage.setItem("shw-auto", S.autoStop ? "1" : ""); } catch {} } }), "Tự dừng khi tôi ngừng nói (tắt: chỉ dừng khi tôi bấm)"), h("details", null, h("summary", { class: "small" }, "Tự bấm ghi âm (không tự phát mẫu)"), recBox(judge, { max: recMax(text), hint: "Nói lại cả câu, xong bấm Xong." }))) : null,
    R ? h("div", { class: "stack", style: "gap:8px" },
      h("div", { class: "row", style: "gap:12px;align-items:center" }, h("span", { class: "band-big" }, R.total), h("div", { class: "stack", style: "gap:4px" }, h("div", { class: "row", style: "gap:6px" }, scoreChip(R.pron, "Phát âm "), R.flu != null ? scoreChip(R.flu, "Trôi chảy ") : null, R.rhythm != null ? scoreChip(R.rhythm, "Nhịp ") : null, R.tone != null ? scoreChip(R.tone, "Ngữ điệu ") : null, R.speed ? h("span", { class: "chip " + scCls(R.speed.score) }, `Tốc độ ${R.speed.ratio}× mẫu`) : null), h("span", { class: "small muted" }, "Tổng = 65% phát âm + 15% nhịp + 10% ngữ điệu + 10% tốc độ; thiếu từ hoặc sai câu thì bị trừ"))),
      h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: userPlay }, "▶ Giọng bạn"), h("button", { class: "btn btn-quiet", type: "button", onclick: async () => { const a = await playModel(1); if (a) a.addEventListener("ended", () => setTimeout(userPlay, 250), { once: true }); } }, "▶ Mẫu rồi tới bạn")),
      resultView({ words: R.words, score: R.pron, fit: R.fit, a16: R.a16 }, { label: "Từng từ" }),
      R.total >= SHW_PASS && st3 < 3 ? h("div", { class: "note good row", style: "gap:10px" }, h("span", null, `Đạt bước ${st3}. Lên bước ${st3 + 1}: ${SHW_STEPS[st3][0].toLowerCase()}.`), h("button", { class: "btn small", type: "button", onclick: () => { S.step = st3 + 1; S.res = null; render(); } }, "Lên bước tiếp ›")) : null,
      R.notes.length ? h("ul", { class: "gex" }, R.notes.map(t => h("li", null, t))) : null) : null,
    h("div", { class: "row" }, h("button", { class: "btn btn-quiet", type: "button", disabled: i === 0 || null, onclick: () => go(-1) }, "‹ Câu trước"), h("button", { class: "btn" + (R ? " btn-primary" : " btn-quiet"), type: "button", disabled: i >= n - 1 || null, onclick: () => go(1) }, "Câu tiếp ›")));
}
/* Ba bước cho một câu: nghe hiểu rồi nói → nói đuổi sát giọng mẫu → bỏ chữ, chỉ còn tai */
const SHW_PASS = 75, SHW_STEPS = [["Nghe rồi nói", "Nhìn chữ, nghe hết câu rồi nói lại. Tập đúng âm trước."], ["Nói đuổi", "Đeo tai nghe. Máy phát mẫu và thu cùng lúc, bạn nói đuổi sát theo sau khoảng nửa giây để bắt nhịp và ngữ điệu."], ["Ẩn chữ", "Không nhìn chữ, chỉ nghe rồi nói lại. Làm được là tai đã nghe ra từng từ."]];
function shadowSave(key, i, total) {
  const st = (P.shadow ||= {})[key] ||= { best: {} }; st.best[i] = Math.max(st.best[i] ?? 0, total); st.last = today(); P.shDay = { [today()]: (P.shDay?.[today()] || 0) + 1 };
  award("speaking", 3); addAct("speaking", 1); const all = Object.values(P.shadow).flatMap(x => Object.values(x.best)); (P.shStat ||= {}).n = all.length; P.shStat.avg = Math.round(all.reduce((a, b) => a + b, 0) / Math.max(1, all.length)); saveProfile();
}

/* ----- Tab Shadowing trong trang Nói ----- */
function spShadowTab() {
  const S = UI.shw ||= { mode: "bank", id: LS_BANK[0].id, i: 0, hide: false, res: null, voice: "gem", autoStop: (() => { try { return !!localStorage.getItem("shw-auto"); } catch { return false; } })() };
  const modes = h("div", { class: "row", style: "gap:6px" }, [["bank", "Bài nghe trong web"], ["yt", "Video YouTube"]].map(([k, t]) => h("button", { type: "button", class: "opt", "aria-pressed": String(S.mode === k), onclick: () => { S.mode = k; S.res = null; alStop(); try { SHW.player?.pauseVideo(); } catch {} render(); } }, t)));
  const intro = h("p", { class: "small muted", style: "margin:0;max-width:70ch" }, "Shadowing: nghe một câu của người bản xứ rồi nói lại y hệt, cả âm, nhịp và chỗ ngừng. Máy chấm ngay trên máy bạn: phát âm từng âm, nhịp so với mẫu, tốc độ. Nên đeo tai nghe.");
  return h("div", { class: "stack", style: "gap:12px" }, intro, modes, S.mode === "yt" ? shadowYt(S) : shadowBank(S));
}
function shadowBank(S) {
  const s = lsById(S.id) || LS_BANK[0]; lsPrepare(s);
  const sents = alSents(s), n = sents.length, i = Math.min(S.i, n - 1), A = UI.lsA || {};
  const src = A.id === s.id ? lsSrcInfo(s, S.voice) : null, st = src ? lsSegs(s, src) : { state: "loading" }, seg = lsSegAt(s, src, st, i);
  S.key = "ls:" + s.id; S.i = i;
  const playModel = async rate => { const z = await lsSegFine(s, src, st, i); return z ? lsPlaySent(src, z, rate) : null; };
  const go = d => { S.i = Math.max(0, Math.min(n - 1, i + d)); S.res = null; micQuiet(); render(); };
  const best = (P.shadow || {})[S.key]?.best || {};
  const done = Object.keys(best).length, avg = done ? Math.round(Object.values(best).reduce((a, b) => a + b, 0) / done) : null;
  return h("div", { class: "stack", style: "gap:12px" },
    h("div", { class: "row", style: "gap:8px;align-items:center" }, h("span", { class: "small muted" }, "Bài:"), h("select", { onchange: e => { alStop(); S.id = e.target.value; S.i = 0; S.res = null; render(); } }, lsAll().map(x => h("option", { value: x.id, selected: x.id === s.id || null }, `${x.mine || x.shared ? "AI · " : "Đề " + x.test + " · "}S${x.sec} · ${x.title}`))),
      A.id === s.id && A.gemUrl && A.kUrl ? h("div", { class: "row", style: "gap:6px" }, [["gem", "Gemini"], ["k", "Kokoro"]].map(([k, t]) => h("button", { type: "button", class: "opt", "aria-pressed": String(src?.kind === k), onclick: () => { S.voice = k; S.res = null; alStop(); render(); } }, t))) : null,
      done ? h("span", { class: "small muted" }, `Đã nói ${done}/${n} câu · trung bình ${avg}`) : null),
    lsSegNote(s, src, st),
    seg ? shadowCard({ text: sents[i].x, n, i, go, playModel, modelInfo: { dur: seg[1] - seg[0] }, best: best[i],
      onScore: async (blob, along) => { const z = await lsSegFine(s, src, st, i), d = await alDecode(src.url), a = d.a16.subarray(Math.floor(z[0] * 16000), Math.ceil(z[1] * 16000)); const r = await shadowScore(sents[i].x, blob, a, null, along); shadowSave(S.key, i, r.total); return r; } })
      : h("p", { class: "small muted" }, "Đang chuẩn bị âm thanh và mốc câu…"),
    h("details", null, h("summary", { class: "small" }, "Chọn câu"), h("div", { class: "row", style: "gap:4px;margin-top:6px" }, sents.map((x, k) => h("button", { type: "button", class: "opt small", "aria-pressed": String(k === i), title: x.x, onclick: () => { S.i = k; S.res = null; alStop(); render(); } }, String(k + 1) + (best[k] != null ? " · " + best[k] : ""))))));
}

/* ----- YouTube ----- */
const ytId = u => (String(u).trim().match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/) || String(u).trim().match(/^([\w-]{11})$/) || [])[1] || null;
function ytApi() { return SHW.api ||= new Promise((res, rej) => { if (window.YT?.Player) return res(window.YT); const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { prev?.(); res(window.YT); }; const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; sc.onerror = () => { SHW.api = null; rej(new Error("Không tải được trình phát YouTube")); }; document.head.append(sc); }); }
function ytHost() { let el = document.getElementById("shw-yt-host"); if (!el) { el = h("div", { id: "shw-yt-host", class: "shw-yt-host" }, h("div", { id: "shw-yt" })); document.body.append(el); } return el; }
/* Trình phát nằm ngoài vùng vẽ lại của trang (vẽ lại không làm tải lại video), đặt đè lên ô giữ chỗ */
function ytPlace() { const host = document.getElementById("shw-yt-host"); if (!host) return; const ph = document.querySelector(".shw-yt-ph"); if (!ph) { host.style.display = "none"; try { SHW.player?.pauseVideo(); } catch {} return; } const r = ph.getBoundingClientRect(); Object.assign(host.style, { display: "block", top: r.top + scrollY + "px", left: r.left + scrollX + "px", width: r.width + "px", height: r.height + "px" }); }
setInterval(ytPlace, 250); addEventListener("resize", ytPlace);
async function ytOpen(id) {
  const YT = await ytApi(); ytHost(); ytPlace();
  if (SHW.player && SHW.vid === id) return SHW.player;
  if (SHW.player) { SHW.player.cueVideoById(id); SHW.vid = id; return SHW.player; }
  SHW.player = await new Promise(res => { const p = new YT.Player("shw-yt", { videoId: id, width: "100%", height: "100%", playerVars: { playsinline: 1, rel: 0, modestbranding: 1 }, events: { onReady: () => res(p) } }); });
  SHW.vid = id; return SHW.player;
}
/* Phát đúng đoạn [s, e]. Trình phát YouTube chỉ báo vị trí khoảng 4 lần mỗi giây, và ngay sau khi tua vẫn báo vị trí CŨ:
   phải chờ tua xong rồi mới canh điểm dừng (trước đây nghe lại một câu là dừng ngay), và tự đếm thời gian giữa hai lần báo. */
function ytPlaySeg(s, e, rate = 1) {
  const p = SHW.player; if (!p || MIC.rec && !MIC.rec.along) return null; clearInterval(SHW.tm); SHW.fake?.done("pause");
  s = Math.max(0, s); let from = 0; try { from = p.getCurrentTime(); } catch {}
  try { p.setPlaybackRate(rate); } catch {} p.seekTo(s, true); p.playVideo();
  const fake = SHW.fake = new EventTarget(); fake.ended = false; fake.paused = false; fake.currentTime = 0;
  fake.done = ev => { if (fake.ended || fake.paused) return; clearInterval(tm); if (ev === "ended") fake.ended = true; else fake.paused = true; fake.dispatchEvent(new Event(ev)); };
  let ok = false, last = null, at = 0, t0 = performance.now(), ran = false;
  const tm = SHW.tm = setInterval(() => {
    let t = 0, st = -1; try { t = p.getCurrentTime(); st = p.getPlayerState(); } catch {} const now = performance.now();
    if (!ok) { if (Math.abs(t - from) > 0.01 && t >= s - 1.5 && t < e || (st === 1 && t >= s - 1.5 && t < e && now - t0 > 150)) ok = true; else { if (now - t0 > 20000) fake.done("pause"); return; } }
    if (t !== last) { last = t; at = now; } const pos = st === 1 ? t + Math.min(0.5, (now - at) / 1000) * rate : t;
    if (st === 1) ran = true; if (pos >= e || st === 0) { try { p.pauseVideo(); } catch {} fake.done("ended"); } else if (ran && st === 2) fake.done("pause");
  }, 30);
  return fake;
}
/* Bản chép lời → câu có mốc thời gian. Nhận: phụ đề YouTube (có mốc từng từ), WebVTT/SRT, hoặc dán từ ô "Hiện bản chép lời" */
const ytClean = t => String(t).replace(/\[[^\]]*\]|\([^)]*\)|>>|♪/g, " ").replace(/^\s*[A-Z][A-Z .'-]{1,20}:\s*/, "").replace(/\s+/g, " ").trim();
const tsec = x => { const p = String(x).replace(",", ".").split(":").map(Number); return p.reduce((a, v) => a * 60 + v, 0); };
function ytParsePaste(txt) {
  const lines = String(txt).replace(/\r/g, "").split("\n"), cues = [];
  const arrow = /^(\d{1,2}:)?\d{1,2}:\d{2}[.,]\d{1,3}\s*-->\s*((\d{1,2}:)?\d{1,2}:\d{2}[.,]\d{1,3})/;
  for (let k = 0; k < lines.length; k++) {
    const L = lines[k].trim(); if (!L) continue;
    let m = L.match(arrow); if (m) { const [a, b] = L.split("-->").map(x => tsec(x.trim().split(/\s/)[0])); const txt2 = []; while (k + 1 < lines.length && lines[k + 1].trim() && !arrow.test(lines[k + 1].trim())) txt2.push(lines[++k].trim()); cues.push({ s: a, e: b, t: ytClean(txt2.join(" ").replace(/<[^>]+>/g, "")) }); continue; }
    m = L.match(/^(\d{1,2}(?::\d{2}){1,2})(?:\s+(.*))?$/); if (m) { let t = m[2] || ""; while (!t && k + 1 < lines.length && /seconds?|minutes?|giây|phút/.test(lines[k + 1])) k++; if (!t) { const nx = []; while (k + 1 < lines.length && lines[k + 1].trim() && !/^\d{1,2}(:\d{2}){1,2}(\s|$)/.test(lines[k + 1].trim())) nx.push(lines[++k].trim()); t = nx.join(" "); } cues.push({ s: tsec(m[1]), t: ytClean(t) }); }
  }
  cues.forEach((c, i) => { if (c.e == null) c.e = cues[i + 1] ? cues[i + 1].s : c.s + 4; });
  return cues.filter(c => c.t);
}
/* Phụ đề → danh sách từ có mốc. Phụ đề tự động (asr) có mốc từng từ; phụ đề người gõ chỉ có mốc từng dòng nên chia đều trong dòng */
/* Một từ nói ra kéo dài cỡ bao lâu: mốc kết thúc của phụ đề tự động là lúc từ sau bắt đầu, có thể gồm cả khoảng lặng */
const ytDur = w => 0.3 + 0.08 * String(w).replace(/[^a-z0-9]/gi, "").length;
function ytWords(cues) {
  const words = [];
  for (const c of cues) { if (c.w?.length) { c.w.forEach(([w, t], k) => words.push({ w, t, e: Math.min(c.w[k + 1] ? c.w[k + 1][1] : c.e, t + ytDur(w)) })); continue; }
    const ws = c.t.split(/\s+/).filter(Boolean), len = ws.reduce((a, w) => a + w.length + 1, 0); let acc = 0;
    ws.forEach(w => { const t = c.s + (c.e - c.s) * acc / len; acc += w.length + 1; words.push({ w, t, e: c.s + (c.e - c.s) * acc / len }); }); }
  return words;
}
/* Có cả phụ đề người gõ (chữ chuẩn, có dấu câu) và phụ đề tự động (mốc từng từ chính xác): lấy chữ của bản người gõ, mốc của bản tự động */
function ytAlignWords(words, aw) {
  const nz = w => String(w).toLowerCase().replace(/[^a-z0-9]/g, ""), A = aw.map(([w, t, e]) => ({ n: nz(w), t, e: Math.min(e, t + ytDur(w)) })); let j = 0; const hit = [];
  words.forEach((m, i) => { const k = nz(m.w); if (!k) return; for (let q = j; q < Math.min(A.length, j + 12); q++) if (A[q].n === k && Math.abs(A[q].t - m.t) < 8) { m.t = A[q].t; m.e = A[q].e; hit.push(i); j = q + 1; return; } });
  if (hit.length < 3) return words;
  const H = new Set(hit);
  for (let q = 0; q < words.length; q++) { if (H.has(q)) continue; let a = q - 1; while (a >= 0 && !H.has(a)) a--; let b = q + 1; while (b < words.length && !H.has(b)) b++;
    if (a >= 0 && b < words.length) { const f = (q - a) / (b - a); words[q].t = words[a].e + (words[b].t - words[a].e) * f; words[q].e = Math.min(words[b].t, words[q].t + 0.5); } }
  return words;
}
function ytSplit(words) {
  const punct = words.filter(x => /[.!?]["”]?$/.test(x.w)).length >= Math.max(2, words.length / 40), out = []; let cur = [];
  for (let k = 0; k < words.length; k++) {
    cur.push(words[k]); const nx = words[k + 1], gap = nx ? nx.t - words[k].e : 9;
    const end = punct ? (/[.!?]["”]?$/.test(words[k].w) && cur.length >= 3) || cur.length >= 28 : (gap > 0.55 && cur.length >= 4) || cur.length >= 14;
    if (end || !nx) { const last = cur[cur.length - 1]; out.push({ x: cur.map(z => z.w).join(" "), s: Math.max(0, cur[0].t - 0.12), e: nx ? Math.max(last.e, Math.min(last.e + 0.6, nx.t - 0.03)) : last.e + 0.8 }); cur = []; }
  }
  return out.filter(z => /[a-z]/i.test(z.x));
}
function ytSentences(cues) { return ytSplit(ytWords(cues)); }
function ytSentencesBest(r) { const w = ytWords(r.cues); return ytSplit(!r.asr && r.aw?.length ? ytAlignWords(w, r.aw) : w); }
function ytHow(r) { return r.asr ? "Phụ đề tự động của YouTube (mốc từng từ)" : r.aw?.length ? "Phụ đề của video, mốc căn theo từng từ" : "Phụ đề của video (mốc theo dòng, có thể lệch nhẹ: chỉnh bằng nút sớm/muộn)"; }
function shadowYt(S) {
  const Y = S.yt ||= { url: "", id: null, sents: null, how: "", err: "", busy: "", adj: {} };
  const urlIn = h("input", { type: "url", placeholder: "Dán link YouTube, ví dụ https://www.youtube.com/watch?v=…", value: Y.url, style: "flex:1;min-width:0", oninput: e => { Y.url = e.target.value; } });
  const load = async () => {
    const id = ytId(Y.url); if (!id) { Y.err = "Link YouTube chưa đúng."; render(); return; }
    Object.assign(Y, { id, sents: null, err: "", busy: "Đang mở video…", how: "", adj: {} }); S.i = 0; S.res = null; render();
    try { await ytOpen(id); } catch (e) { Y.err = e.message; Y.busy = ""; render(); return; }
    const cached = (() => { try { return JSON.parse(localStorage.getItem("yt2:" + id) || "null"); } catch { return null; } })();
    if (cached?.sents?.length) { Object.assign(Y, { sents: cached.sents, how: cached.how, adj: cached.adj || {}, busy: "" }); render(); return; }
    Y.busy = "Đang lấy phụ đề của video…"; render();
    try { const r = await window.__yt?.(id); if (r?.cues?.length) { ytSet(Y, ytSentencesBest(r), ytHow(r)); return; } } catch (e) { console.warn("yt captions", e); }
    Y.busy = ""; Y.need = true; render();
  };
  const ytSet = (Y, sents, how) => { if (!sents.length) { Y.err = "Không tách được câu nào."; Y.busy = ""; render(); return; } Object.assign(Y, { sents, how, busy: "", need: false, err: "" }); try { localStorage.setItem("yt2:" + Y.id, JSON.stringify({ sents, how, adj: Y.adj })); } catch {} render(); };
  const pasteBox = h("textarea", { rows: "6", placeholder: "Dán bản chép lời có mốc thời gian (phụ đề .vtt/.srt, hoặc chép từ ô \"Hiện bản chép lời\" của YouTube)…" });
  const aiBtn = h("button", { class: "btn", type: "button", disabled: !sample || null, onclick: async () => {
    aiBtn.disabled = true; Y.busy = "Gemini đang xem video và chép lời (30–90 giây, tốn 1 lượt AI)…"; render();
    try { const r = await sample.json(`Transcribe the spoken English in this video verbatim (only the first 8 minutes). Split it into natural sentences of at most 25 words. For each sentence give the start and end time in seconds from the start of the video, as precisely as you can (one decimal). Return ONLY JSON: {"sents":[{"s":1.2,"e":4.8,"t":"..."}]}`, { video: "https://www.youtube.com/watch?v=" + Y.id, modelTier: "default" });
      const sents = (r?.sents || []).map(x => ({ x: ytClean(x.t), s: +x.s, e: +x.e })).filter(x => x.x && isFinite(x.s) && isFinite(x.e) && x.e > x.s);
      ytSet(Y, sents.map(x => ({ ...x, s: Math.max(0, x.s - 0.2), e: x.e + 0.3 })), "Gemini chép lời (mốc ước lượng, chỉnh tay nếu lệch)");
    } catch (e) { Y.busy = ""; Y.err = aiMsg(e) + (e?.message ? " " + e.message : ""); render(); } } }, "Nhờ Gemini chép lời (1 lượt AI)");
  const head = h("section", { class: "card stack", style: "gap:8px" }, h("div", { class: "row" }, urlIn, h("button", { class: "btn btn-primary", type: "button", onclick: load }, "Mở video")),
    Y.err ? h("p", { class: "note bad small", style: "margin:0" }, Y.err) : null, Y.busy ? h("p", { class: "small muted", style: "margin:0" }, Y.busy) : null,
    Y.id ? h("div", { class: "shw-yt-ph" }) : null,
    Y.need ? h("div", { class: "stack", style: "gap:8px" }, h("p", { class: "note warn small", style: "margin:0" }, "Chưa lấy được phụ đề tự động của video này. Chọn một cách:"),
      h("ol", { class: "gex small" }, h("li", null, "Trên máy tính: mở video trên YouTube → bấm “…Thêm” dưới video → “Hiện bản chép lời” → bôi đen toàn bộ, chép rồi dán vào ô dưới. Có tệp phụ đề .vtt/.srt thì dán nội dung tệp (mốc chính xác nhất)."), h("li", null, "Hoặc nhờ Gemini xem video và chép lời (mốc chỉ gần đúng, có thể chỉnh tay từng câu).")),
      pasteBox, h("div", { class: "row" }, h("button", { class: "btn btn-primary", type: "button", onclick: () => { const c = ytParsePaste(pasteBox.value); if (!c.length) { Y.err = "Không đọc được mốc thời gian trong đoạn đã dán."; render(); return; } ytSet(Y, ytSentences(c), /-->/.test(pasteBox.value) ? "Tệp phụ đề bạn dán" : "Bản chép lời bạn dán (mốc theo giây)"); } }, "Dùng bản này"), aiBtn)) : null);
  if (!Y.sents) return h("div", { class: "stack", style: "gap:12px" }, head);
  const n = Y.sents.length, i = Math.min(S.i, n - 1), sn = Y.sents[i], ad = Y.adj[i] || [0, 0], s0 = sn.s + ad[0], e0 = sn.e + ad[1];
  S.key = "yt:" + Y.id; S.i = i;
  const best = (P.shadow || {})[S.key]?.best || {};
  const nudge = (k, d) => { const a = Y.adj[i] ||= [0, 0]; a[k] = +(a[k] + d).toFixed(2); try { localStorage.setItem("yt2:" + Y.id, JSON.stringify({ sents: Y.sents, how: Y.how, adj: Y.adj })); } catch {} render(); ytPlaySeg(sn.s + a[0], sn.e + a[1]); };
  const extra = h("span", { class: "row small", style: "gap:4px" }, h("span", { class: "muted" }, "Chỉnh mốc:"), h("button", { class: "btn btn-quiet small", type: "button", title: "Bắt đầu sớm hơn", onclick: () => nudge(0, -0.2) }, "⇤ sớm"), h("button", { class: "btn btn-quiet small", type: "button", onclick: () => nudge(0, 0.2) }, "muộn ⇥"), h("span", { class: "muted" }, "|"), h("button", { class: "btn btn-quiet small", type: "button", onclick: () => nudge(1, -0.2) }, "cắt sớm"), h("button", { class: "btn btn-quiet small", type: "button", onclick: () => nudge(1, 0.2) }, "kéo dài"));
  return h("div", { class: "stack", style: "gap:12px" }, head,
    h("span", { class: "small muted" }, `${Y.how} · ${n} câu`),
    shadowCard({ text: sn.x, n, i, playModel: async rate => ytPlaySeg(s0, e0, rate), modelInfo: { dur: e0 - s0 }, extra, best: best[i],
      go: d => { S.i = Math.max(0, Math.min(n - 1, i + d)); S.res = null; try { SHW.player?.pauseVideo(); } catch {} render(); },
      onScore: async blob => { const r = await shadowScore(sn.x, blob, null, Math.max(0.5, e0 - s0 - 0.35)); shadowSave(S.key, i, r.total); return r; } }));
}
