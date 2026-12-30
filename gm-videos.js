/* Gamentor — فيديوهات سند والعملاء. طبقة فوق التطبيق بدون تعديل الكود الأصلي.
   ملاحظة لأي تعديل لاحق على البلاتفورم: سيبوا <script src="./gm-videos.js"> في index.html وفولدر videos/ زي ما هم. */
(function () {
  var V = './videos/';
  var INTROS = [
    { id: 'anger', btn: 'شاهد شرح المنتور', file: 'anger_intro.mp4', after: 'ابدأ مباشرة', always: true },
  ];
  var CUST = { 'مجدي': 'magdy', 'هالة': 'hala', 'كريم': 'karim' };
  var available = {};
  /* رقم نسخة للفيديوهات اللي اتغيرت، علشان المتصفح مايشغّلش النسخة القديمة من الكاش */
  var VER = { 'anger_outro_word.mp4': 6, 'anger_outro_01.mp4': 6, 'anger_outro_good.mp4': 6, 'anger_outro_hot.mp4': 6, 'anger_outro_promise.mp4': 6, 'anger_outro_02.mp4': 6, 'anger_intro.mp4': 7 };
  var bypass = false, playing = false, ourVideo = null, clipVideo = null;
  var outroDone = { anger: false, juice: false, ladder: false };
  var ang = { cid: null };

  /* أثناء فيديو سند: أي صوت تاني في التطبيق يقف */
  var _play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (playing && this !== ourVideo) { try { this.pause(); } catch (e) {} return Promise.resolve(); }
    return _play.apply(this, arguments);
  };

  function css() {
    var s = document.createElement('style');
    s.textContent =
      '#gmv{position:fixed;inset:0;z-index:99999;background:#000;transition:opacity .25s;overflow:hidden}#gmv.wait{opacity:0;pointer-events:none}#gmv.out{opacity:0;pointer-events:none}' +
      '#gmv video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;z-index:1}#gmv video.in{opacity:1}#gmv video.top{z-index:2;animation:gmvin .2s linear both}@keyframes gmvin{from{opacity:0}to{opacity:1}}' +
      '#gmv.pip{inset:auto;left:20px;bottom:20px;width:min(34vw,460px);aspect-ratio:16/9;border-radius:16px;box-shadow:0 18px 50px #000c;border:2px solid #eb2027}#gmv.pip video{object-fit:cover}' +
      '#gmv .bar{position:absolute;z-index:4;left:0;right:0;bottom:0;height:4px;background:#ffffff22}#gmv .bar s{display:block;height:100%;width:0;background:#eb2027}' +
      '#gmv .ct{position:absolute;z-index:5;top:18px;left:18px;display:flex;gap:8px;direction:ltr}#gmv .snd{position:absolute;z-index:5;top:18px;right:18px}' +
      '#gmv button{min-height:44px;padding:0 18px;border-radius:22px;border:1px solid #ffffff55;background:#000000aa;color:#fff;font:600 15px "Noto Kufi Arabic",Inter,sans-serif;cursor:pointer}' +
      '#gmv.pip .ct{top:8px;left:8px}#gmv.pip button{min-height:36px;padding:0 12px;font-size:13px}#gmv button:hover{background:#eb2027;border-color:#eb2027}' +
      '.gm-chart-focus{outline:3px solid #eb2027;outline-offset:6px;border-radius:14px;transition:outline-color .3s}' +
      '#gmc{display:none;position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;background:#000 50% 50%/cover no-repeat;transform:scale(1.08)}' +
      'body.gm-cust #gmc{display:block}#gmc video,#gmc canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;}#gmc canvas{display:none;z-index:1}#gmc video{z-index:2;opacity:0}#gmc video.on{opacity:1;transition:opacity .2s}' +
      'body.gm-hold .anger-play .aover:has(.acard.res){display:none !important}' +
      '.anger-play .aopt:disabled{visibility:hidden !important}' +
      'body.gm-cust .anger-play .astage{background:#000 !important}' +
      '#gmtrucks{position:absolute;inset:0;pointer-events:none;z-index:0}.gmtruck{position:absolute;height:auto;will-change:translate}' +
      '.gmtruck.arrive{animation:gmArr .8s cubic-bezier(.2,.7,.3,1) both}.gmtruck.go{animation:gmGo 1s cubic-bezier(.5,0,.8,.5) both}' +
      '@keyframes gmArr{from{translate:-60% 0;opacity:0}to{translate:0 0;opacity:1}}@keyframes gmGo{to{translate:var(--gmgo,120vw) 0}}' +      
      '.play .scene3d .pile.p-in{animation:gmPileIn .3s .85s both}@keyframes gmPileIn{from{opacity:0}to{opacity:1}}' +
      'body.gm-dispatch .play .scene3d .pile.p-out{transition:translate 1s cubic-bezier(.5,0,.8,.5) !important;translate:var(--gmgo,120vw) 0;transform:translate(-50%,-50%) !important;opacity:1 !important}body.gm-dispatch .play .scene3d .pile.p-in{opacity:0}' +
      'body.gm-hold .anger-play .abar{display:none !important}' +
      '.anger-play .cbubble.nudge{display:none !important}body.gm-cap .anger-play .cbubble{visibility:hidden !important}' +
      '#gmcap{position:absolute;z-index:7;top:200px;left:18px;width:min(360px,36vw);background:#fff;color:#111;border-radius:18px;padding:10px 16px;font:700 15px/1.55 "Noto Kufi Arabic",Inter,sans-serif;direction:rtl;box-shadow:0 10px 30px #0006}#gmcap b{display:block;color:#eb2027;font-size:12px}' +
      '#gmwait{position:absolute;z-index:7;left:50%;bottom:20px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;background:#000c;color:#fff;border-radius:20px;padding:8px 18px;font:700 14px "Noto Kufi Arabic",Inter,sans-serif;direction:rtl}#gmwait i{width:14px;height:14px;border-radius:50%;border:2px solid #fff5;border-top-color:#eb2027;animation:gmspin .8s linear infinite}@keyframes gmspin{to{transform:rotate(360deg)}}' +
      '#gmsnd{position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:99998;min-height:42px;padding:0 18px;border-radius:21px;border:0;background:#eb2027;color:#fff;font:700 14px "Noto Kufi Arabic",Inter,sans-serif;cursor:pointer;box-shadow:0 8px 24px #000a}' +
      '.anger-play .aopt.tempt{border-color:#ffffff26 !important;background:#171b1c !important;box-shadow:none !important;animation:none !important}' +
      '.anger-play .aopt:not(.dragging){transform:none !important;filter:none !important}.anger-play .aopt:not(:disabled){opacity:1 !important}' +
      '.anger-play .cbubble:not(.nudge){top:200px !important;bottom:auto !important;left:18px !important;right:auto !important;margin:0 !important;transform:none !important;width:min(360px,36vw) !important;min-width:0 !important;font-size:15px !important;line-height:1.6 !important;padding:12px 16px !important;text-align:right}.anger-play .cbubble:after{display:none !important}.anger-play .cbubble b{font-size:12px !important}' +
      'body.gm-cust .anger-play .astage > .room,body.gm-cust .anger-play .astage > .counter{display:none !important}' +
      'body.gm-cust .anger-play .cust{opacity:0 !important}body.gm-cust .anger-play .cust *{visibility:hidden !important}' +
      '@media (max-width:700px){#gmcap,.anger-play .cbubble:not(.nudge){top:12px !important;left:12px !important;right:12px !important;width:auto !important;max-width:none !important}.anger-play:has(.abtns) .abar{display:none !important}}';
    s.textContent += introCss();
    document.head.appendChild(s);
  }
  function soundOn() { return !document.querySelector('.hud [aria-label="Sound"]'); }
  function textOf(el) { return (el && (el.innerText || el.textContent) || '').trim(); }
  function pageHas(s) { return !s || (document.body.innerText || '').indexOf(s) >= 0; }
  function findBtn(label) {
    var bs = document.querySelectorAll('button,a,[role=button]');
    for (var i = 0; i < bs.length; i++) if (textOf(bs[i]).indexOf(label) >= 0) return bs[i];
    return null;
  }
  function closeSanadOverlay() {
    var b = document.querySelector('.svid .svid-ctl .btn');
    if (b) { bypass = true; try { b.click(); } finally { bypass = false; } }
  }

  /* ---------- فيديوهات سند: كل الفيديوهات ورا بعض من غير شاشة سودة ---------- */
  /* [بداية الكلام، نهاية الكلام] لكل فيديو: السكوت اللي في الأول والآخر بيتشال */
  var TRIM = {
    'anger_outro_01.mp4': [0.08, 5.8], 'anger_outro_02.mp4': [0.06, 11.29], 'anger_outro_good.mp4': [0.08, 6.7], 'anger_outro_hot.mp4': [0.04, 9.09], 'anger_outro_promise.mp4': [0.12, 11.62], 'anger_outro_word.mp4': [0.14, 7.82],
    'juice_outro_01.mp4': [0, 9.37], 'juice_outro_02.mp4': [0.22, 8.11], 'juice_outro_good.mp4': [0.16, 7.09], 'juice_outro_late.mp4': [0, 8.18], 'juice_outro_over.mp4': [0, 8.59],
    'ladder_outro_01.mp4': [0.16, 3.62], 'ladder_outro_02.mp4': [0.19, 7.65], 'ladder_outro_avoid.mp4': [0, 6.94], 'ladder_outro_good.mp4': [0.24, 8.18], 'ladder_outro_rush.mp4': [0, 9.67]
  };
  var pool = {}, cuts = {};
  function getVid(file, alt) {
    var k = file + (alt ? '#2' : ''), v = pool[k];
    if (!v) { v = pool[k] = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; v.src = V + file + (VER[file] ? '?v=' + VER[file] : ''); v.load(); }
    return v;
  }
  function warm(files) { files.forEach(function (f) { if (available[f]) getVid(f); }); }
  /* فيديو الشرح ملف واحد طويل: بنحسب فترات السكوت الطويلة فيه عشان نعدّيها */
  function findCuts(file) {
    if (cuts[file] || !available[file] || !window.OfflineAudioContext) return; cuts[file] = [];
    fetch(V + file + (VER[file] ? '?v=' + VER[file] : '')).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return new OfflineAudioContext(1, 22050, 22050).decodeAudioData(b); }).then(function (a) {
      var d = a.getChannelData(0), w = Math.floor(a.sampleRate * 0.05), r = [], mx = 0, i, j, s;
      for (i = 0; i + w < d.length; i += w) { s = 0; for (j = 0; j < w; j += 2) s += d[i + j] * d[i + j]; s = Math.sqrt(s * 2 / w); r.push(s); if (s > mx) mx = s; }
      var th = mx * 0.05, seg = [], from = 0, q = -1;
      for (i = 0; i < r.length; i++) {
        if (r[i] > th) { if (q >= 0 && i - q >= 16 && q > 0) { seg.push([from, q * 0.05 + 0.2]); from = i * 0.05 - 0.15; } q = -1; } else if (q < 0) q = i;
      }
      seg.push([from, q > 0 ? Math.min(a.duration, q * 0.05 + 0.4) : a.duration - 0.05]);
      cuts[file] = seg;
    }).catch(function () {});
  }
  function play(list, done) {
    if (playing) return;
    list = list.filter(function (it) { return available[it.file]; });
    var segs = [];
    list.forEach(function (it) {
      var c = cuts[it.file];
      if (c && c.length) c.forEach(function (x, n) { segs.push({ file: it.file, a: x[0], b: x[1], alt: n % 2, pip: it.pip, focus: it.focus }); });
      else { var t = TRIM[it.file] || [0, 1e9]; segs.push({ file: it.file, a: it.from != null ? it.from : t[0], b: it.to || t[1], pip: it.pip, focus: it.focus }); }
    });
    if (!segs.length) { done && done(); return; }
    playing = true; stopClip();
    var w = document.createElement('div'); w.id = 'gmv'; w.className = 'wait';
    w.innerHTML = '<div class="vs"></div><i class="bar"><s></s></i><div class="ct"><button type="button" class="sk">تخطّى ›</button><button type="button" class="pp" aria-label="إيقاف مؤقت">❚❚</button></div>';
    var box = w.firstChild, bar = w.querySelector('s'), i = -1, cur = null, focused = null, paused = false, timer = 0, starting = false, muted = false, stallAt = 0;
    segs.forEach(function (s, n) { s.v = getVid(s.file, s.alt); if (n > 1) return; seek(s); });
    segs.forEach(function (s) { if (s.v.parentNode !== box) { s.v.className = ''; box.appendChild(s.v); } });
    function seek(s) { try { if (Math.abs(s.v.currentTime - s.a) > 0.04) s.v.currentTime = s.a; } catch (e) {} if (s.v.readyState < 1) s.v.addEventListener('loadedmetadata', function () { if (s !== cur) try { s.v.currentTime = s.a; } catch (e) {} }, { once: true }); }
    function unfocus() { if (focused) { focused.classList.remove('gm-chart-focus'); focused = null; } }
    function go(n) {
      if (starting || !playing) return;
      if (n >= segs.length) return end();
      starting = true; stallAt = performance.now();
      var s = segs[n], old = cur; ourVideo = s.v; s.v.muted = muted;
      seek(s);
      var shown = false;
      function show() {
        if (shown || !playing) return; shown = true; s.v.removeEventListener('timeupdate', show);
        i = n; cur = s; starting = false; unfocus();
        w.className = s.pip ? 'pip' : '';
        if (s.focus) { var f = document.querySelector(s.focus); if (f) { focused = f; f.classList.add('gm-chart-focus'); f.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
        s.v.classList.add('in', 'top');
        if (old && old.v !== s.v) { old.v.classList.remove('top'); setTimeout(function () { if (cur !== old) { old.v.classList.remove('in'); try { old.v.pause(); } catch (e) {} } if (segs[n + 1]) seek(segs[n + 1]); }, 230); }
        else if (segs[n + 1]) seek(segs[n + 1]);
      }
      s.v.addEventListener('timeupdate', show);
      var p = s.v.play();
      if (p && p.then) p.then(function () { if (s.v.readyState >= 2) show(); }, function (e) {
        if (e && e.name === 'NotAllowedError') { muted = s.v.muted = true; soundBtn(); s.v.play().then(show, function () { starting = false; go(n + 1); }); }
        else if (e && e.name !== 'AbortError') { starting = false; go(n + 1); }
      });
    }
    function soundBtn() { var b = document.createElement('button'); b.type = 'button'; b.className = 'snd'; b.textContent = '🔊 شغّل الصوت'; b.onclick = function () { muted = false; if (cur) cur.v.muted = false; b.remove(); }; w.appendChild(b); }
    var total = segs.reduce(function (t, s) { return t + (s.b < 1e8 ? s.b - s.a : 30); }, 0);
    timer = setInterval(function () {
      if (starting) { if (performance.now() - stallAt > 20000) { starting = false; go(i + 2); } return; }
      if (!cur || paused) return;
      var t = cur.v.currentTime, out = Math.min(cur.b, (cur.v.duration || 1e9) - 0.06), before = 0;
      for (var k = 0; k < i; k++) before += segs[k].b < 1e8 ? segs[k].b - segs[k].a : 30;
      bar.style.width = Math.min(100, (before + t - cur.a) / total * 100) + '%';
      if (t >= out || cur.v.ended) go(i + 1);
    }, 30);
    function end() {
      if (!playing) return; playing = false; ourVideo = null; clearInterval(timer); unfocus();
      segs.forEach(function (s) { try { s.v.pause(); } catch (e) {} s.v.classList.remove('in', 'top'); });
      w.classList.add('out'); document.removeEventListener('keydown', esc, true); setTimeout(function () { w.remove(); }, 260); done && done();
    }
    function esc(e) { if (e.key === 'Escape') end(); else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (e.key === ' ' && !e.repeat) toggle(); } }
    function toggle() { if (!cur) return; paused = !paused; if (paused) cur.v.pause(); else cur.v.play().catch(function () {}); w.querySelector('.pp').textContent = paused ? '▶' : '❚❚'; }
    w.querySelector('.sk').onclick = end; w.querySelector('.pp').onclick = toggle;
    document.addEventListener('keydown', esc, true);
    document.querySelectorAll('audio,video').forEach(function (m) { if (!box.contains(m)) try { m.pause(); } catch (e) {} });
    try { speechSynthesis.cancel(); } catch (e) {}
    document.body.appendChild(w);
    go(0);
  }

  /* ---------- العملاء في «خط الغضب» ---------- */
  function custId() {
    var t = textOf(document.querySelector('.anger-play .weekbar .muted'));
    for (var k in CUST) if (t.indexOf(k) >= 0) return CUST[k];
    return null;
  }
  var NAMES = ['01', '02', '03', '04', 'worse', 'silence', 'calm', 'manager'];
  var card = null, vids = {}, cardCid = null, cur = null, holdT = 0;
  function placeCard() {
    var stage = document.querySelector('.anger-play .astage');
    if (card && stage && stage.firstChild !== card) stage.insertBefore(card, stage.firstChild);
  }
  function setPoster(cid) {
    if (!card) { card = document.createElement('div'); card.id = 'gmc'; still = document.createElement('canvas'); card.appendChild(still); card.appendChild(lipCanvas()); }
    placeCard();
    document.body.classList.add('gm-cust');
    if (cardCid === cid) return;
    stopClip(); cardCid = cid; still.style.display = 'none';
    card.style.backgroundImage = 'url("' + V + 'c/' + cid + '.jpg")';
    for (var k in vids) { vids[k].onerror = null; vids[k].pause(); vids[k].classList.remove('on'); vids[k].remove(); }
    vids = custVids(cid);
    NAMES.forEach(function (n) { card.appendChild(vids[n]); });
    warmCust(cid);
  }
  /* فيديوهات العملاء بتتحمّل بدري وبترتيب ظهورها، اتنين في المرة، عشان أول فيديو ما يستناش الباقي */
  var sets = {}, wq = [], loading = 0, ORDER = ['magdy', 'hala', 'karim'];
  function custVids(cid) {
    var o = sets[cid] || (sets[cid] = {});
    NAMES.forEach(function (n) {
      var f = 'c/' + cid + '_' + n + '.mp4', v = o[n];
      if (!v) { v = o[n] = document.createElement('video'); v.playsInline = true; v.preload = 'none'; }
      if (!v.getAttribute('src') && available[f]) v.src = V + f;
    });
    return o;
  }
  function warmCust(cid) {
    var at = Math.max(0, ORDER.indexOf(cid)); wq = [];
    ORDER.slice(at).forEach(function (c) {
      var o = custVids(c); ['01', 'silence', 'worse', '02', '03', '04', 'calm', 'manager'].forEach(function (n) { if (o[n].getAttribute('src') && !o[n].gmReq) wq.push(o[n]); });
    });
    pump();
  }
  function pump() {
    while (loading < 2 && wq.length) (function (v) {
      if (v.gmReq) return; v.gmReq = true; loading++;
      var over = false, t = setTimeout(end, 20000);
      function end() { if (over) return; over = true; clearTimeout(t); loading--; pump(); }
      v.addEventListener('canplaythrough', end, { once: true }); v.addEventListener('error', end, { once: true });
      v.preload = 'auto'; v.load();
    })(wq.shift());
  }  var CAP = {
    magdy: { name: 'أستاذ مجدي', calm: 'طيب… متشكر، وأنا مستني مكالمتك.', manager: 'لو سمحت، عايز أكلم مديرك حالًا!', silence: 'ألو؟ ألو؟ حضرتك معايا؟!', worse: 'حضرتك بتهرّج؟! كده أنا اتضايقت أكتر!' },
    hala: { name: 'مدام هالة', calm: 'الحمد لله، متشكرة إنك لحقتني.', manager: 'خلاص، لو سمحت عايزة أكلم المدير!', silence: 'ألو؟ ألو؟ حضرتك سامعني؟!', worse: 'يعني كمان الغلط بقى عندي أنا؟!' },
    karim: { name: 'أستاذ كريم', calm: 'تمام، الرقم وصلني. كده اطمنت شوية.', manager: 'لو سمحت حوّلني لقسم الشكاوى. مش هكمل مع حضرتك.', silence: 'حضرتك لسه بتدوّر؟ أنا مستني على الخط بقالي دقيقتين.', worse: 'خلي بالك إن المكالمة دي متسجلة عندي أنا كمان.' }
  };
  var SPEECH = {"magdy_01": [0.0, 4.93, 5.23], "magdy_02": [0.0, 3.17, 3.47], "magdy_03": [0.0, 1.92, 2.22], "magdy_04": [0.28, 3.08, 3.38], "magdy_calm": [0.0, 2.99, 3.29], "magdy_manager": [0.0, 1.97, 2.27], "magdy_silence": [0.27, 2.55, 2.85], "magdy_worse": [0.27, 2.59, 2.89], "hala_01": [0.28, 3.45, 3.75], "hala_02": [0.3, 3.06, 3.36], "hala_03": [0.0, 2.96, 3.26], "hala_04": [0.27, 2.85, 3.15], "hala_calm": [0.0, 2.94, 3.24], "hala_manager": [0.0, 3.2, 3.5], "hala_silence": [0.0, 2.88, 3.18], "hala_worse": [0.0, 2.01, 2.31], "karim_01": [0.0, 6.89, 7.19], "karim_02": [0.0, 5.27, 5.57], "karim_03": [0.27, 6.27, 6.57], "karim_04": [0.32, 4.75, 5.05], "karim_calm": [0.26, 5.44, 5.74], "karim_manager": [0.0, 4.02, 4.32], "karim_silence": [0.0, 4.84, 5.14], "karim_worse": [0.0, 2.96, 3.26]};
  var capT = 0;
  function caption(cid, n, sp) {
    hideCaption(); var c = CAP[cid], t = c && c[n]; if (!t) return;
    var stage = document.querySelector('.anger-play .astage'); if (!stage) return;
    var el = document.createElement('div'); el.id = 'gmcap'; el.innerHTML = '<b></b><span></span>';
    el.firstChild.textContent = c.name; stage.appendChild(el); document.body.classList.add('gm-cap');
    capT = setInterval(function () {
      if (!document.contains(el) || !cur) return clearInterval(capT);
      var k = Math.max(0, Math.min(1, (cur.v.currentTime - sp[0]) / Math.max(0.8, sp[1] - sp[0])));
      el.lastChild.textContent = t.slice(0, Math.ceil(t.length * k));
    }, 50);
  }
  function hideCaption() { document.body.classList.remove('gm-cap'); clearInterval(capT); var old = document.getElementById('gmcap'); if (old) old.remove(); }
  /* فيديوهات بتبدأ أو تنتهي بسواد: [أول لحظة صورتها كاملة، آخر لحظة قبل السواد] */
  var FADE = { hala_04: [0.2, 3.08], hala_worse: [0.2, 2.19], hala_manager: [0.2, 3.34], karim_01: [0.2, 7.16], karim_02: [0.2, 5.58], karim_03: [0.2, 6.54], karim_04: [0.2, 5.18], karim_calm: [0.2, 5.43], karim_manager: [0.2, 4.44], karim_silence: [0.2, 5.04], karim_worse: [0.2, 3.17] };
  /* أجزاء الصوت فيها شغّال والصورة واقفة: البق بيتحرك فيها بالكود مع علوّ الصوت.
     t0/t1 بالثواني، g مكان البق في صورة 1920×1080، env علوّ الصوت كل 20ms، tr حركة الراس كل 40ms */
  var LIPS = {"karim_04":[{"t0":2.15,"t1":3.3,"g":{"x":990,"y":460,"hw":48,"h":77,"d":20},"env":"000000367557535633985787777554567422221224443157446742244","tr":"2,4;2,4;2,4;2,4;2,4;2,4;2,2;2,2;0,2;0,2;0,2;0,2;0,0;0,0;0,0;0,0;0,0;0,-2;0,-2;-2,-2;-2,-2;-2,-2;-2,-4;-2,-4;-2,-4;-2,-4;-2,-4;-2,-4;-2,-6"},{"t0":4.25,"t1":4.6,"g":{"x":942,"y":370,"hw":63,"h":101,"d":25},"env":"64233797200165311","tr":"4,2;2,-2;2,-4;0,-2;0,0;0,2;0,2;0,2;0,0"}],"karim_silence":[{"t0":0.4,"t1":1.3,"g":{"x":1005,"y":496,"hw":40,"h":64,"d":16},"env":"573227756402762013787765525522453212249965555","tr":"-6,-12;0,-8;0,-8;0,-8;0,-4;-4,6;0,8;2,6;0,6;0,4;0,4;0,0;0,-2;0,-2;0,-6;0,-6;0,-4;0,-6;0,-6;0,-6;0,-6;0,-4;0,-4"}],"karim_worse":[{"t0":2.05,"t1":2.4,"g":{"x":963,"y":458,"hw":28,"h":45,"d":11},"env":"766643496523332103","tr":"2,4;2,4;0,2;0,2;0,0;0,-2;0,-4;0,-4;0,-2"}],"magdy_04":[{"t0":2.3,"t1":2.95,"g":{"x":948,"y":464,"hw":40,"h":64,"d":17},"env":"326433576647622118955422326842000","tr":"0,4;0,4;0,2;0,4;0,2;0,2;0,2;0,0;0,0;0,0;0,0;0,-2;0,-2;0,-2;0,-4;0,-4;0,-6"}],"hala_01":[{"t0":2.15,"t1":2.35,"g":{"x":1058,"y":530,"hw":46,"h":74,"d":19},"env":"6333367883","tr":"-14,26;-4,20;-2,14;4,4;2,0;2,0"}],"hala_03":[{"t0":2.15,"t1":2.85,"g":{"x":1057,"y":530,"hw":46,"h":74,"d":19},"env":"66787362358735665542234676455411000","tr":"2,4;2,4;2,4;2,4;2,2;0,2;0,2;0,0;0,0;0,0;0,0;0,0;0,0;0,-2;-2,-2;-4,-2;-10,-2;-14,-2"}],"hala_manager":[{"t0":2.2,"t1":2.4,"g":{"x":1034,"y":472,"hw":57,"h":91,"d":23},"env":"1025764557","tr":"0,-4;0,-6;0,0;0,10;-2,14;-2,14"}]};
  var lipC = null, lipX = null, lipRaf = 0, lipOff = document.createElement('canvas'), lipO = lipOff.getContext('2d');
  function lipCanvas() {
    if (lipC) return lipC;
    lipC = document.createElement('canvas'); lipC.id = 'gmlip'; lipC.width = 1280; lipC.height = 720; lipX = lipC.getContext('2d');
    var s = document.createElement('style'); s.textContent = '#gmc canvas#gmlip{display:block;z-index:3;background:transparent}'; document.head.appendChild(s);
    return lipC;
  }
  function lipOpen(L, t) {
    var i = (t - L.t0) / 0.02, k = Math.floor(i), a = +L.env.charAt(k) || 0, b = +L.env.charAt(k + 1) || 0, e = (a + (b - a) * (i - k)) / 9;
    var o = Math.max(0, Math.min(1, (e - 0.25) / 0.6));
    var edge = Math.min(1, (t - L.t0) / 0.12, (L.t1 - t) / 0.12);
    return o * Math.max(0, edge);
  }
  function lipPos(L, t) {
    var a = L.trA || (L.trA = L.tr.split(';').map(function (p) { return p.split(',').map(Number); }));
    var i = Math.max(0, (t - L.t0) / 0.04), k = Math.min(a.length - 1, Math.floor(i)), n = a[Math.min(a.length - 1, k + 1)], f = Math.min(1, i - k);
    return [a[k][0] + (n[0] - a[k][0]) * f, a[k][1] + (n[1] - a[k][1]) * f];
  }
  function lipDraw(v, g, open, dx, dy) {
    var sx = 1280 / 1920, pad = 14, cx = g.x + dx, sy = g.y + dy, X0 = Math.round(cx - g.hw - pad), W = Math.round(2 * (g.hw + pad)), H = Math.round(g.h), D = g.d * open;
    if (D < 0.6) return;
    lipOff.width = W; lipOff.height = H + Math.ceil(g.d) + 2; var oc = lipO;
    for (var c = 0; c < W; c += 2) {
      var u = (X0 + c + 1 - cx) / g.hw, p = u * u < 1 ? Math.pow(1 - u * u, 0.7) : 0, s = D * p;
      if (s < 0.3) continue;
      var gr = oc.createLinearGradient(0, 0, 0, s);
      gr.addColorStop(0, s > 8 ? '#a8968a' : '#4a1d18'); gr.addColorStop(Math.min(0.4, 3 / s), '#4a1d18'); gr.addColorStop(1, '#2a0c0a');
      oc.fillStyle = gr; oc.fillRect(c, 0, 2, s + 1);
      oc.drawImage(v, X0 + c, sy, 2, H, c, s, 2, H);
    }
    oc.globalCompositeOperation = 'destination-in';
    var m = oc.createLinearGradient(0, 0, 0, lipOff.height); m.addColorStop(0, '#000'); m.addColorStop(0.6, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)');
    oc.fillStyle = m; oc.fillRect(0, 0, W, lipOff.height);
    var hm = oc.createLinearGradient(0, 0, W, 0); hm.addColorStop(0, 'rgba(0,0,0,0)'); hm.addColorStop(pad / W, '#000'); hm.addColorStop(1 - pad / W, '#000'); hm.addColorStop(1, 'rgba(0,0,0,0)');
    oc.fillStyle = hm; oc.fillRect(0, 0, W, lipOff.height);
    oc.globalCompositeOperation = 'source-over';
    lipX.drawImage(lipOff, X0 * sx, sy * sx, W * sx, lipOff.height * sx);
  }
  function lipStop() { cancelAnimationFrame(lipRaf); lipRaf = 0; if (lipX) lipX.clearRect(0, 0, 1280, 720); }
  function lipStart(name, v, isOver) {
    lipStop(); var segs = LIPS[name]; if (!segs || !lipC) return;
    (function tick() {
      if (isOver()) return lipStop();
      lipX.clearRect(0, 0, 1280, 720);
      var t = v.currentTime;
      if (v.readyState >= 2 && v.classList.contains('on')) segs.forEach(function (L) {
        if (t < L.t0 || t > L.t1) return; var p = lipPos(L, t); try { lipDraw(v, L.g, lipOpen(L, t), p[0], p[1]); } catch (e) {}
      });
      lipRaf = requestAnimationFrame(tick);
    })();
  }
  var still = null;
  /* آخر صورة للعميل بتفضل ثابتة لحد ما الفيديو اللي بعده يظهر */
  function snap(v) {
    if (!still || !v || v.readyState < 2 || !v.classList.contains('on')) return;
    try { still.width = 1280; still.height = 720; still.getContext('2d').drawImage(v, 0, 0, 1280, 720); still.style.display = 'block'; v.classList.remove('on'); } catch (e) {}
  }
  function playClip(name, opts) {
    var n = name.slice(name.indexOf('_') + 1), v = vids[n];
    stopClip();
    if (!v || !v.getAttribute('src') || playing) return false;
    var hold = !(opts && opts.free);
    window.__gmHold = hold; window.__gmPause = !hold; document.body.classList.toggle('gm-hold', hold);
    var sp = SPEECH[name] || [0, 0, 0], fd = FADE[name] || [0, 1e9], me, say = /^0\d$/.test(n), t0 = performance.now(), last = -1, lastAt = t0, began = false, tries = 0, tryAt = t0;
    if (say) window.__gmDur = -1; 
    function done() {
      if (!me || me.over) return; me.over = true; clearInterval(me.t); lipStop(); waiting(false); snap(v); try { v.pause(); } catch (e) {}
      if (cur === me) cur = null;
      window.__gmHold = window.__gmPause = false; document.body.classList.remove('gm-hold');
      if (window.__gmDur < 0) window.__gmDur = 0;
      hideCaption();
    }
    me = cur = { v: v, done: done, name: name };
    lipStart(name, v, function () { return me.over; });
    v.muted = false; try { v.currentTime = 0; } catch (e) {}
    if (!say) caption(name.slice(0, name.indexOf('_')), n, sp);
    me.t = setInterval(function () {
      var t = v.currentTime, now = performance.now();
      if (t !== last) { if (t > 0.01) { began = true; waiting(false); } last = t; lastAt = now; }
      else if (now - lastAt > (began ? 12000 : 40000)) return done();
      if (!v.ended && now - lastAt > 1200 && v.readyState < 3) waiting(true);
      if (!began && v.readyState < 2 && now - tryAt > 12000) retry();
      if (v.paused && !v.ended) return;
      if (say && window.__gmDur < 0 && t >= sp[0]) window.__gmDur = Math.max(0.8, sp[1] - sp[0]);
      if (!me.shown && t >= Math.max(0.03, fd[0])) { me.shown = true; v.classList.add('on'); }
      if (me.shown && !me.froze && t >= fd[1]) { me.froze = true; snap(v); }
      if (v.ended || t >= (v.duration || 1e9) - 0.05) done();
    }, 30);
    /* لو التحميل اتقطع: يحاول تاني قبل ما يكمّل من غير الفيديو */
    function retry() { tryAt = performance.now(); if (++tries > 3) return; v.preload = 'auto'; v.load(); go(); }
    function fail() { if (me.over) return; if (tries >= 3) return done(); waiting(true); setTimeout(function () { if (!me.over) retry(); }, 800); }
    function go() {
      var p = v.play(); if (p && p.catch) p.catch(function (e) {
        if (me.over) return;
        if (e && e.name === 'NotAllowedError') { v.muted = true; soundPill(); v.play().catch(function (x) { if (x && x.name !== 'AbortError') done(); }); } else if (e && e.name !== 'AbortError' && !v.error) fail();
      });
    }
    v.onerror = fail; v.gmReq = true; v.preload = 'auto'; if (v.error) v.load(); go();
    return true;
  }
  function waiting(on) {
    var w = document.getElementById('gmwait'); if (!on) { if (w) w.remove(); return; } if (w) return;
    var stage = document.querySelector('.anger-play .astage'); if (!stage) return;
    w = document.createElement('div'); w.id = 'gmwait'; w.innerHTML = '<i></i>جارٍ الاتصال…'; stage.appendChild(w);
  }
  function soundPill() {
    if (document.getElementById('gmsnd')) return;
    var b = document.createElement('button'); b.id = 'gmsnd'; b.type = 'button'; b.textContent = '🔊 اضغط هنا لتشغيل صوت العميل';
    b.onclick = function () { for (var k in vids) vids[k].muted = false; b.remove(); };
    document.body.appendChild(b);
  }
  function stopClip() { if (cur) cur.done(); window.__gmHold = window.__gmPause = false; document.body.classList.remove('gm-hold'); hideCaption(); }
  function hideCard() { stopClip(); document.body.classList.remove('gm-cust'); var b = document.getElementById('gmsnd'); if (b) b.remove(); }
  /* اللعبة نفسها بتقول إيه اللي حصل، فالفيديو دايمًا مطابق للرد اللي اتاخد */
  window.__gmEv = function (type, d) {
    try {
      /* اللعبة الجديدة (gm-anger.js) هي اللي بتشغّل فيديوهاتها، فالطبقة القديمة ماتشغّلش أي حاجة */
      if (window.__gmAngerOwn) return;
      if (type === 'ring') { window.__gmNoTts = true; stopClip(); setPoster(d.id); return; }
      if (cardCid !== d.id) setPoster(d.id);
      if (type === 'say') playClip(d.id + '_0' + d.n);
      else if (type === 'nudge') playClip(d.id + '_silence', { free: true });
      else if (type === 'reply') { if (d.bad && !d.lost) playClip(d.id + '_worse'); else stopClip(); }
      else if (type === 'end') playClip(d.id + (d.r === 'calm' ? '_calm' : '_manager'));
    } catch (e) { stopClip(); }
  };
  function angerTick() {
    if (window.__gmAngerOwn) return;
    var root = document.querySelector('.anger-play:not(.adeb)');
    if (!root) { window.__gmNoTts = false; if (ang.cid) { hideCard(); ang.cid = null; } return; }
    var cid = custId(); if (!cid) return;
    if (cid !== ang.cid) { ang.cid = cid; setPoster(cid); }
    window.__gmNoTts = true; placeCard(); document.body.classList.add('gm-cust');
  }

  /* ---------- اختيار فيديو الختام حسب أداء اللاعب ---------- */
  function pickAnger() { return window.__gmAng || 'none'; }
  /* من أرقام الجلسة نفسها: الطلبات، الوارد، الفايض والمتأخر */
  function pickJuice() {
    var g = window.__gmJuice;
    if (!g) try { g = JSON.parse(localStorage.getItem('gamentor-beer')).state.game; } catch (e) {}
    var t = g && g.tiers && g.tiers[g.cfg.role]; if (!t || !t.orders.length) return 'none';
    var n = t.orders.length, h = Math.floor(n / 2), many = 0, so = 0, si = 0, up = 0, low = 0, i;
    for (i = 0; i < n; i++) {
      if (t.orders[i] >= 8 && t.orders[i] > t.incoming[i] * 2) many++;
      if (i >= h) { so += t.orders[i]; si += t.incoming[i]; }
      var net = t.stockH[i] - t.backlogH[i]; up = Math.max(up, net); low = Math.max(low, -net);
    }
    var m = so / (n - h), v = 0; for (i = h; i < n; i++) v += Math.pow(t.orders[i] - m, 2); v = Math.sqrt(v / (n - h));
    if (many <= 2 && v <= 3 && up <= 30 && low <= 20) return 'good';
    if (many > n * 0.2 || so > si * 1.4) return 'over';
    return low >= up ? 'late' : 'over';
  }
  function pickLadder() { return (window.__gmLad || {}).pick || 'good'; }
  function seq(game, pick, pipFirst) {
    var a = { file: game + '_outro_01.mp4' };
    if (pipFirst) { a.pip = true; a.focus = '.adeb .panel'; }
    var end = { file: game + '_outro_02.mp4' };
    /* خط الغضب: «بص على الرسم» اتشالت لأن مفيش رسم في النهاية.
       الأداء الكويس: «برافو إنك كمّلت الوردية» بس. المنفعل: «كل ما نبضك كان عالي، غضب العميل كان بيعلى معاه» بس.
       غير كده الفيديو الأول مابيظهرش، ويبدأ على طول بالفيديو الخاص بالنتيجة */
    if (game === 'anger') {
      if (pick === 'good' || pick === 'none' || pick === 'silent') a.to = 2.1;
      else if (pick === 'hot') a.from = 2.2;
      else if (pick !== 'none' && pick !== 'silent') return [{ file: game + '_outro_' + pick + '.mp4', pip: a.pip, focus: a.focus }, end];
    }
    /* مفيش فيديو مخصوص للسكوت أو للأداء المتوسط: النص على الشاشة بيقولها */
    if (pick === 'none' || pick === 'silent') return [a, end];
    return [a, { file: game + '_outro_' + pick + '.mp4' }, end];
  }
  function outroTick() {
    if (playing) return;
    var deb = document.querySelector('.adeb');
    if (!deb) outroDone.anger = false;
    else if (!outroDone.anger) {
      outroDone.anger = true; closeSanadOverlay(); hideCard();
      var pk = pickAnger();
      play(seq('anger', pk, true));
      return;
    }
    var juice = document.querySelector('.kpis3') && pageHas('تكلفة السلسلة');
    if (!juice) outroDone.juice = false;
    else if (!outroDone.juice) {
      outroDone.juice = true; closeSanadOverlay();
      play(seq('juice', pickJuice()));
      return;
    }
    var win = document.querySelector('.winimg');
    if (!win) outroDone.ladder = false;
    else if (!outroDone.ladder) {
      outroDone.ladder = true; closeSanadOverlay();
      var p = pickLadder();
      play(seq('ladder', p));
    }
  }



  /* ---------- سلسلة العصير: الشاحنات بتتحرك ---------- */
  /* عربية واحدة بس: اللي اللاعب بيحمّل فيها. بتقف مكان التحميل وتمشي لقدام */
  var jw = { week: null, sending: false };
  function pct(v, t) { return (v / t * 100) + '%'; }
  function juiceTick() {
    var sc = document.querySelector('.play .scene3d'); if (!sc) { jw.week = null; return; }
    var art = sc.querySelector('img.scene-art');
    if (art && art.getAttribute('src') !== './art/play-scene-clean.webp') art.setAttribute('src', './art/play-scene-clean.webp');
    var box = document.getElementById('gmtrucks');
    if (!box || box.parentNode !== sc) {
      box = document.createElement('div'); box.id = 'gmtrucks';
      var im = document.createElement('img'); im.src = './art/truckL.webp'; im.alt = ''; im.className = 'gmtruck';
      im.style.top = pct(530, 822); im.style.width = pct(207, 1913); box.appendChild(im);
      if (art && art.nextSibling) sc.insertBefore(box, art.nextSibling); else sc.appendChild(box);
    }
    var tk = box.firstChild, out = sc.querySelector('.pile.p-out'), x = out ? parseFloat(out.style.left) : 57;
    tk.style.left = (x - 5.41) + '%'; sc.style.setProperty('--gmgo', Math.ceil(sc.clientWidth * (106 - x) / 100) + 'px');
    var wk = textOf(document.querySelector('.play .weekbar .num'));
    if (wk !== jw.week) {
      jw.week = wk; document.body.classList.remove('gm-dispatch');
      tk.classList.remove('go', 'arrive'); void tk.offsetWidth; tk.classList.add('arrive');
    }
    var send = document.querySelector('.play .send'), sending = !!(send && send.disabled);
    if (sending && !jw.sending) { document.body.classList.add('gm-dispatch'); tk.classList.remove('arrive'); tk.classList.add('go'); }
    jw.sending = sending;
  }

  /* ---------- شاشة بداية سلسلة العصير وسلّم القرار (زي خط الغضب) ---------- */
  var GAMEINTRO = {
    'juice-chain': { file: 'juice_intro.mp4', title: 'سلسلة العصير', quote: '«غيّر العميل طلبه مرة واحدة… فاضطربت السلسلة كلها.»',
      rows: ['ستدير محطة واحدة من أربع محطات توصل العصير من المصنع إلى العميل.', '١٥ أسبوعًا، وفي كل أسبوع تسحب الكراتين إلى المخزن، وتحمّل شاحنة عميلك بما طلبه.', 'أهم قرار: كم ستطلب؟ ما تطلبه يصلك بعد أسبوعين.', 'الكرتونة على الرف تكلف نصف وحدة، والمتأخرة تكلف وحدة كاملة.'],
      goal: 'الهدف: أقل تكلفة للسلسلة كلها، دون رفوف ممتلئة أو طلبات متأخرة.' },
    'decision-ladder': { file: 'ladder_intro.mp4', title: 'سلّم القرار', quote: '«لا توجد إجابة مثالية، لكن توجد إجابة أفضل.»',
      rows: ['ارمِ النرد وتقدّم على اللوحة.', 'لكل علامة حمراء موقف من نوعها: الهاتف للعملاء، والساعة لوقتك، والحقيبة لعملك… وهكذا.', 'القرار الصحيح يرفعك على السلّم، والقرار المتسرّع أو التهرّب ينزلك مع الثعبان.'],
      goal: 'الهدف: أن تصل إلى المربع ٣٠ بقرارات متوازنة.' }
  };
  var lastHash = null;
  function introCss() {
    return '#gmintro{position:fixed;inset:0;z-index:9990;background:#000b;backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px}' +
      '#gmintro .c{direction:rtl;width:min(560px,100%);max-height:92vh;overflow:auto;background:#0d0f10;border:1px solid #ffffff1f;border-radius:20px;padding:26px 26px 22px;color:#fff;font-family:"Noto Kufi Arabic",Inter,sans-serif;box-shadow:0 30px 80px #000c}' +
      '#gmintro .hd{display:flex;align-items:center;gap:14px}#gmintro .hd img{width:64px;height:64px;border-radius:50%;object-fit:cover;background:#1a1d1e}' +
      '#gmintro h2{margin:0;color:#eb2027;font-size:30px;font-weight:800}#gmintro .q{margin:12px 0 16px;color:#ddd;font-size:15px}' +
      '#gmintro ul{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:10px}#gmintro li{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.7}' +
      '#gmintro li:before{content:"";flex:none;width:8px;height:8px;margin-top:9px;border-radius:50%;background:#eb2027}' +
      '#gmintro .g{border:1px solid #eb202766;background:#2a0b0d;border-radius:12px;padding:12px 14px;font-weight:700;font-size:15px;margin-bottom:18px}' +
      '#gmintro .b{display:flex;gap:12px}#gmintro button{flex:1;min-height:48px;border-radius:12px;font:700 15px "Noto Kufi Arabic",Inter,sans-serif;cursor:pointer;border:1px solid #ffffff40;background:transparent;color:#fff}' +
      '#gmintro button.p{background:#eb2027;border-color:#eb2027}#gmintro button:hover{filter:brightness(1.12)}';
  }
  function showGameIntro(key) {
    var g = GAMEINTRO[key]; if (!g || document.getElementById('gmintro')) return;
    if (key === 'decision-ladder' && window.__gmLadderOwn) return; /* gm-ladder.js ليها شاشة بداية بتاعتها */
    var w = document.createElement('div'); w.id = 'gmintro';
    w.innerHTML = '<div class="c" role="dialog" aria-modal="true"><div class="hd"><img src="./art/sanad-avatar.webp" alt=""><h2></h2></div><p class="q"></p><ul></ul><div class="g"></div><div class="b"><button type="button" class="p">▶ شاهد شرح المنتور</button><button type="button">ابدأ مباشرة</button></div></div>';
    w.querySelector('h2').textContent = g.title; w.querySelector('.q').textContent = g.quote; w.querySelector('.g').textContent = g.goal;
    var ul = w.querySelector('ul'); g.rows.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    var bs = w.querySelectorAll('button');
    bs[0].onclick = function () { w.remove(); if (available[g.file]) play([{ file: g.file }]); };
    bs[1].onclick = function () { w.remove(); };
    document.body.appendChild(w);
  }
  function hashTick() {
    var h = (location.hash || '').replace('#', '');
    if (h === lastHash) return; lastHash = h;
    var old = document.getElementById('gmintro'); if (old && !GAMEINTRO[h]) old.remove();
    var fi = GAMEINTRO[h] ? GAMEINTRO[h].file : null;
    if (fi) { warm([fi]); findCuts(fi); }
    var gk = h.indexOf('juice-chain-play') === 0 ? 'juice' : h === 'anger-line' ? 'anger' : h === 'decision-ladder' ? 'ladder' : null;
    if (h === 'anger-line' && !window.__gmAngerOwn) warmCust('magdy');
    if (gk) setTimeout(function () { warm([gk + '_outro_01.mp4', gk + '_outro_02.mp4']); }, 15000);
    if (GAMEINTRO[h]) setTimeout(function () { showGameIntro(h); }, 300);
  }

  /* ---------- فيديو البداية: يعترض الزرار ---------- */
  document.addEventListener('click', function (e) {
    if (bypass || playing) return;
    var el = e.target.closest && e.target.closest('button,a,[role=button]'); if (!el || el.closest('#gmintro') || el.closest('#ga') || window.__gmAngerOwn || !document.querySelector('.anger-play')) return;
    var t = textOf(el);
    for (var i = 0; i < INTROS.length; i++) {
      var r = INTROS[i];
      if (!available[r.file] || t.indexOf(r.btn) < 0 || !pageHas(r.page)) continue;
      var key = 'gmv_seen_' + r.id;
      try { if (!r.always && sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (x) {}
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      play([{ file: r.file }], function () {
        bypass = true;
        try { var nx = r.after ? findBtn(r.after) : el; if (nx && document.contains(nx)) nx.click(); } finally { bypass = false; }
      });
      return;
    }
  }, true);

  var queued = false, backup = 0;
  function tick() { if (!queued) return; queued = false; clearTimeout(backup); try { hashTick(); angerTick(); juiceTick(); outroTick(); } catch (e) {} }
  window.__gmPlay = play; window.__gmSeq = seq;
  var mo = new MutationObserver(function () { if (!queued) { queued = true; requestAnimationFrame(tick); backup = setTimeout(tick, 400); } });
  function start() {
    css(); load(0);
    addEventListener('resize', placeCard); addEventListener('hashchange', function () { try { hashTick(); } catch (e) {} });
  }
  function load(n) {
    fetch(V + 'manifest.json').then(function (r) { return r.json(); }).then(function (m) {
      (m.files || []).forEach(function (f) { available[f] = true; });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] }); queued = true; tick();
    }).catch(function () { if (n < 4) setTimeout(function () { load(n + 1); }, 1000 * (n + 1)); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
