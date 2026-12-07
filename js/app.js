/* ============================================================
   support.js — 自愿续版层《明日讣告》
   纯前端 / 零外链 / 自包含 IIFE。收款码已本地化（纯 SVG，无图片依赖）。
   形式参考 xu-yuan（右下角常驻 chip + 旧信纸花窗），
   细节按本作基调调整：一份还没签下来的清样 · 替林秋把最后一版续上。
   事件契约：window 监听 'mingri:open-support' 开窗（感谢页派发）。
   ============================================================ */
(function(){
  'use strict';
  var body=document.body;
  if(!body)return;

  var STORAGE_KEY='mingri_ob_paid';
  var SESSION_KEY='mingri_ob_paid_session';
  var AUTO_SEEN_KEY='mingri_ob_auto_seen';
  var TOTAL_SITE_KEY='mingri_ob_site_visits';

  /* ---------- 存储 ---------- */
  function hasPaid(){
    try{
      if(localStorage.getItem(STORAGE_KEY))return true;
      if(sessionStorage.getItem(SESSION_KEY))return true;
    }catch(e){}
    return false;
  }
  function hasAutoSeen(){
    try{return localStorage.getItem(AUTO_SEEN_KEY)==='1';}catch(e){return false;}
  }
  function markAutoSeen(){try{localStorage.setItem(AUTO_SEEN_KEY,'1');}catch(e){}}
  function markPaid(){
    var raw=Date.now()+'_'+Math.random().toString(36).slice(2,10)+'_yuancheng';
    try{localStorage.setItem(STORAGE_KEY,raw);}catch(e){}
    try{sessionStorage.setItem(SESSION_KEY,raw);}catch(e){}
    document.body.classList.add('mingri-support-done');
  }

  /* ---------- 常驻 chip ---------- */
  var chip=null;
  function ensureChip(){
    if(chip)return;
    chip=document.createElement('button');
    chip.type='button';
    chip.id='mingriSupportChip';
    chip.className='mingri-support-chip';
    chip.setAttribute('aria-label','替林秋把最后一版续上');
    chip.innerHTML='<span class="msc-ink">▍</span><span class="msc-text">替林秋把最后一版续上</span>';
    chip.addEventListener('click',function(){show({manual:true});});
    document.body.appendChild(chip);
    if(hasPaid())document.body.classList.add('mingri-support-done');
  }

  /* ---------- 赞赏花窗（旧清样质感） ---------- */
  var overlay=null;
  function buildOverlay(){
    overlay=document.createElement('div');
    overlay.className='mingri-support-overlay';
    overlay.id='mingriSupportOverlay';
    overlay.hidden=true;
    overlay.innerHTML=
      '<section class="mingri-support-card" role="dialog" aria-modal="true" aria-labelledby="mingriSupportTitle">'+
        '<button type="button" class="mingri-support-close" aria-label="关闭">×</button>'+
        '<div class="msc-paper" aria-hidden="true"></div>'+
        '<div class="msc-inner">'+
          '<header class="msc-head">'+
            '<div class="msc-eyebrow">沅川晚报 · 完全自愿 · 不影响任何剧情与结局 (｡･ω･｡)</div>'+
            '<h2 id="mingriSupportTitle">替林秋把最后一版续上</h2>'+
            '<p class="msc-sub">就一份还没签下来的清样，愿意的话替它点个灯</p>'+
          '</header>'+
          '<div class="msc-body">'+
            '<figure class="msc-qr">'+
              '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
                '<rect width="160" height="160" fill="#fffdf5"/>'+
                '<g fill="#20201e">'+
                  '<rect x="8"  y="8"  width="38" height="38"/>'+
                  '<rect x="14" y="14" width="26" height="26" fill="#fffdf5"/>'+
                  '<rect x="20" y="20" width="14" height="14"/>'+
                  '<rect x="114" y="8"  width="38" height="38"/>'+
                  '<rect x="120" y="14" width="26" height="26" fill="#fffdf5"/>'+
                  '<rect x="126" y="20" width="14" height="14"/>'+
                  '<rect x="8"  y="114" width="38" height="38"/>'+
                  '<rect x="14" y="120" width="26" height="26" fill="#fffdf5"/>'+
                  '<rect x="20" y="126" width="14" height="14"/>'+
                  '<rect x="56" y="46" width="8" height="8"/><rect x="72" y="46" width="8" height="8"/><rect x="88" y="46" width="8" height="8"/>'+
                  '<rect x="104" y="46" width="8" height="8"/><rect x="64" y="54" width="8" height="8"/><rect x="96" y="54" width="8" height="8"/>'+
                  '<rect x="46" y="62" width="8" height="8"/><rect x="62" y="62" width="8" height="8"/><rect x="78" y="62" width="8" height="8"/>'+
                  '<rect x="94" y="62" width="8" height="8"/><rect x="110" y="62" width="8" height="8"/><rect x="126" y="62" width="8" height="8"/>'+
                  '<rect x="54" y="70" width="8" height="8"/><rect x="70" y="70" width="8" height="8"/><rect x="86" y="70" width="8" height="8"/>'+
                  '<rect x="102" y="70" width="8" height="8"/><rect x="118" y="70" width="8" height="8"/><rect x="134" y="70" width="8" height="8"/>'+
                  '<rect x="46" y="78" width="8" height="8"/><rect x="62" y="78" width="8" height="8"/><rect x="78" y="78" width="8" height="8"/>'+
                  '<rect x="94" y="78" width="8" height="8"/><rect x="110" y="78" width="8" height="8"/><rect x="126" y="78" width="8" height="8"/>'+
                  '<rect x="54" y="86" width="8" height="8"/><rect x="86" y="86" width="8" height="8"/><rect x="118" y="86" width="8" height="8"/>'+
                  '<rect x="70" y="94" width="8" height="8"/><rect x="102" y="94" width="8" height="8"/><rect x="134" y="94" width="8" height="8"/>'+
                  '<rect x="46" y="102" width="8" height="8"/><rect x="62" y="102" width="8" height="8"/><rect x="78" y="102" width="8" height="8"/>'+
                  '<rect x="94" y="102" width="8" height="8"/><rect x="110" y="102" width="8" height="8"/><rect x="126" y="102" width="8" height="8"/>'+
                  '<rect x="56" y="110" width="8" height="8"/><rect x="72" y="110" width="8" height="8"/><rect x="104" y="110" width="8" height="8"/>'+
                  '<rect x="64" y="118" width="8" height="8"/><rect x="96" y="118" width="8" height="8"/><rect x="112" y="118" width="8" height="8"/>'+
                '</g>'+
                '<rect x="20" y="20" width="120" height="120" fill="none" stroke="#a6492e" stroke-width="1" stroke-dasharray="3 4"/>'+
              '</svg>'+
              '<figcaption>扫一下 · 替林秋把最后一版续上 (=・ω・=)</figcaption>'+
            '</figure>'+
            '<div class="msc-copy">'+
              '<p>你好呀。谢谢你点进这个旧旧的备份，一页一页地翻下去。</p>'+
              '<p>这份清样是林秋趴在夜班桌上慢慢写完的。报纸停刊十七年了，没人再给她排字，也没人再替她把今天的稿子签下来。</p>'+
              '<p>如果在这些网页、卷宗和读者来信里，有哪一刻你心里轻轻动了一下——愿意随手扫一下，替这份没印出来的清样续上最后一行，我会替她记很久很久。</p>'+
              '<p>不方便也完全没关系。关掉这张纸条继续玩就好，后面的内容一点都不会少，一个线索也不会藏着。</p>'+
              '<p class="msc-note">这几块钱改不了那一夜的雾，也追不回 2005 年 3 月 11 日的末班车；只是让停在桌上的那份清样，多一点点回响。</p>'+
            '</div>'+
          '</div>'+
          '<footer class="msc-foot">'+
            '<button type="button" class="msc-done">我替她续了一下</button>'+
            '<button type="button" class="msc-later">先继续看</button>'+
          '</footer>'+
        '</div>'+
      '</section>';
    document.body.appendChild(overlay);

    overlay.querySelector('.mingri-support-close').addEventListener('click',hide);
    overlay.querySelector('.msc-later').addEventListener('click',hide);
    overlay.querySelector('.msc-done').addEventListener('click',function(){
      markPaid();
      hide();
      toast('收到啦，谢谢你。那最后一版，我替她续上了。');
    });
    overlay.addEventListener('click',function(e){if(e.target===overlay)hide();});
  }

  function show(opts){
    opts=opts||{};
    if(hasPaid()){
      if(opts.manual)toast('已经收到你的心意了，谢谢你。继续她那堆清样吧。');
      return;
    }
    if(!overlay)buildOverlay();
    overlay.hidden=false;
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){overlay.classList.add('is-open');});
    });
    var c=overlay.querySelector('.mingri-support-close');
    if(c)c.focus({preventScroll:true});
  }
  function hide(){
    if(!overlay)return;
    overlay.classList.remove('is-open');
    setTimeout(function(){overlay.hidden=true;},380);
  }
  function isOpen(){
    return !!overlay&&!overlay.hidden&&overlay.classList.contains('is-open');
  }

  /* ---------- toast（独立的，不干扰 app.js 的 toast） ---------- */
  function toast(text){
    var old=document.querySelector('.mingri-support-toast');
    if(old)old.remove();
    var el=document.createElement('div');
    el.className='mingri-support-toast';
    el.textContent=text;
    document.body.appendChild(el);
    requestAnimationFrame(function(){el.classList.add('show');});
    setTimeout(function(){
      el.classList.remove('show');
      setTimeout(function(){el.remove();},360);
    },3200);
  }

  /* ---------- 自动仅弹一次：进入网站 + 累计点击 ---------- */
  var realClicks=0;
  var firedOnPortal=false;

  function maybeFireAuto(){
    if(hasPaid()||hasAutoSeen())return;
    if(isOpen())return;
    // 只在第一次进入 portal / 头版时弹，避免打断其他机构的沉浸
    var hash=(location.hash||'').replace(/^#/,'');
    var currentSite=window.__mingri_route_site||'';
    if(currentSite!=='portal'&&!hash.startsWith('/portal'))return;
    if(document.hidden){
      var onVis=function(){
        if(document.hidden)return;
        document.removeEventListener('visibilitychange',onVis);
        maybeFireAuto();
      };
      document.addEventListener('visibilitychange',onVis);
      return;
    }
    markAutoSeen();
    firedOnPortal=true;
    show({auto:true});
  }

  function onDocClick(e){
    if(hasPaid()||hasAutoSeen())return;
    if(isOpen())return;
    if(e.target&&e.target.closest&&
       e.target.closest('#mingriSupportChip,#mingriSupportOverlay,.mingri-support-overlay,.mingri-support-chip'))return;
    // 启动屏、弹窗内的点击不算
    if(e.target&&e.target.closest&&
       e.target.closest('#start-screen,.overlay,.drawer'))return;
    realClicks++;
    if(realClicks>=5)maybeFireAuto();
  }

  /* ---------- 外部事件开窗（感谢页派发） ---------- */
  window.addEventListener('mingri:open-support',function(){show({manual:true});});

  /* ---------- Escape：窗开着时优先关窗 ---------- */
  window.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&isOpen()){
      e.stopPropagation();
      e.preventDefault();
      hide();
    }
  },true);

  /* ---------- init ---------- */
  ensureChip();
  document.addEventListener('click',onDocClick,true);

  /* 轻量调试接口 */
  window.MingriSupport={show:show,hide:hide,hasPaid:hasPaid};
})();

/* 明日讣告 · 应用逻辑
   纯静态、无框架；信息即钥匙；无时间系统。
*/
(() => {
  'use strict';

  const SAVE_KEY = 'mingri-obituary-save-v2';
  const DEFAULT_SETTINGS = { volume: 0.6, crt: true, motion: true, font: 'normal' };

  const state = {
    info: [],
    sources: {},
    flags: {},
    ending: null,
    settings: { ...DEFAULT_SETTINGS },
    route: '/portal',
    visited: ['portal'],
    seenRoutes: [],
    tabs: [],
    activeTabId: null
  };

  let audioCtx = null;
  let masterGain = null;
  let ambientStarted = false;
  let muted = false;
  let schedTimer = null;
  let nextNoteTime = 0;
  let step = 0;
  let barCount = 0;
  let padLP = null;
  let currentRendered = null;
  let sortOrder = [];
  let sortItems = [];
  let lastFocused = null;
  let skipSaveOnUnload = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const has = (id) => state.info.includes(id);
  let tabSerial = 0;

  function routeSite(route) {
    const r = normalizeRoute(route);
    const page = PAGES[r] || HIDDEN[r];
    if (page && ['portal', 'forum', 'blog', 'bus', 'company', 'archive'].includes(page.site)) return page.site;
    if (page && ['admin', 'last'].includes(page.site)) return 'portal';
    if (r.startsWith('/forum')) return 'forum';
    if (r.startsWith('/blog')) return 'blog';
    if (r.startsWith('/bus')) return 'bus';
    if (r.startsWith('/company')) return 'company';
    if (r.startsWith('/archive')) return 'archive';
    return 'portal';
  }

  function routeTitle(route) {
    const page = PAGES[route] || HIDDEN[route];
    return page ? String(page.title).split(' - ')[0] : '未找到页面';
  }

  function createTab(route = '/portal') {
    const r = normalizeRoute(route);
    return {
      id: 'tab-' + Date.now().toString(36) + '-' + (++tabSerial),
      site: routeSite(r), route: r, title: routeTitle(r),
      history: [r], historyIndex: 0, scroll: {}
    };
  }

  function activeTab() {
    return state.tabs.find(t => t.id === state.activeTabId) || state.tabs[0] || null;
  }

  function ensureTabs() {
    if (!state.tabs.length) {
      const tab = createTab(state.route || '/portal');
      state.tabs = [tab];
      state.activeTabId = tab.id;
    }
    if (!activeTab()) state.activeTabId = state.tabs[0].id;
    const tab = activeTab();
    if (tab) state.route = tab.route;
  }

  function rememberScroll() {
    if (!currentRendered) return;
    const tab = activeTab();
    const viewport = $('#viewport');
    if (tab && viewport && state.route) tab.scroll[state.route] = viewport.scrollTop;
  }

  function restoreTabs(rawTabs, activeId, fallbackRoute) {
    const ids = new Set();
    const sites = new Set();
    const restored = [];
    (Array.isArray(rawTabs) ? rawTabs : []).slice(0, 6).forEach(raw => {
      if (!raw || typeof raw !== 'object') return;
      const r = normalizeRoute(raw.route || '/portal');
      const site = routeSite(r);
      if (sites.has(site)) return;
      let id = typeof raw.id === 'string' && raw.id ? raw.id : 'tab-restored-' + (++tabSerial);
      if (ids.has(id)) id += '-' + (++tabSerial);
      let history = Array.isArray(raw.history) ? raw.history.filter(x => typeof x === 'string').slice(-60).map(normalizeRoute) : [];
      if (!history.length) history = [r];
      if (!history.includes(r)) history.push(r);
      const scroll = {};
      if (raw.scroll && typeof raw.scroll === 'object') {
        Object.keys(raw.scroll).forEach(k => {
          const n = Number(raw.scroll[k]);
          if (Number.isFinite(n) && n >= 0) scroll[normalizeRoute(k)] = n;
        });
      }
      const savedIndex = Number(raw.historyIndex);
      restored.push({
        id, site, route: r, title: routeTitle(r), history,
        historyIndex: Number.isFinite(savedIndex) ? Math.max(0, Math.min(savedIndex, history.length - 1)) : history.length - 1,
        scroll
      });
      restored[restored.length - 1].route = history[restored[restored.length - 1].historyIndex];
      restored[restored.length - 1].site = routeSite(restored[restored.length - 1].route);
      ids.add(id); sites.add(site);
    });
    state.tabs = restored;
    state.activeTabId = restored.some(t => t.id === activeId) ? activeId : (restored[0] && restored[0].id);
    if (!state.tabs.length && fallbackRoute) {
      const tab = createTab(fallbackRoute);
      state.tabs = [tab]; state.activeTabId = tab.id;
    }
    ensureTabs();
  }

  /* ---------------- 存档 ---------------- */
  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) { ensureTabs(); return false; }
      const d = JSON.parse(raw);
      if (Array.isArray(d.info)) state.info = d.info.filter(id => INFO_LABELS[id]);
      if (d.sources && typeof d.sources === 'object') {
        Object.keys(d.sources).forEach(id => {
          if (!INFO_LABELS[id] || !Array.isArray(d.sources[id])) return;
          state.sources[id] = d.sources[id].filter(x => x && typeof x.route === 'string').slice(0, 12).map(x => ({
            route: normalizeRoute(x.route), title: String(x.title || routeTitle(x.route))
          }));
        });
      }
      if (d.flags) state.flags = d.flags;
      if (d.ending) state.ending = d.ending;
      if (d.settings) state.settings = { ...DEFAULT_SETTINGS, ...d.settings };
      if (d.route) state.route = normalizeRoute(d.route);
      if (Array.isArray(d.visited)) state.visited = d.visited;
      if (Array.isArray(d.seenRoutes)) state.seenRoutes = d.seenRoutes.filter(x => typeof x === 'string').map(normalizeRoute).slice(-400);
      restoreTabs(d.tabs, d.activeTabId, state.route || '/portal');
      return true;
    } catch (e) { ensureTabs(); return false; }
  }

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        info: state.info, sources: state.sources, flags: state.flags,
        ending: state.ending, settings: state.settings, route: state.route,
        visited: state.visited, seenRoutes: state.seenRoutes, tabs: state.tabs, activeTabId: state.activeTabId
      }));
    } catch (e) { /* 隐私模式忽略 */ }
  }

  function clearSaveAndReload() {
    skipSaveOnUnload = true;
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* 隐私模式忽略 */ }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    location.reload();
  }

  function hasSave() {
    return state.info.length > 0 || !!state.ending || state.visited.length > 1 ||
      state.tabs.length > 1 || state.tabs.some(t => t.route !== '/portal' || t.history.length > 1);
  }

  /* ---------------- 音频（程序化合成原创氛围配乐） ---------------- */
  // 纯 WebAudio 合成，无任何外部音频素材：A 小调 Am-F-C-G 进行 + 稀疏钟琴 motif，
  // 配合呼吸式低通 pad、地鸣低音、夜风噪声与结局终止和弦，营造挽歌氛围。
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const TEMPO = 60;
  const SPB = 60 / TEMPO;
  const S16 = SPB / 4;
  const CHORDS = [
    { pad: [57, 60, 64], bass: 45 }, // Am
    { pad: [53, 57, 60], bass: 41 }, // F
    { pad: [60, 64, 67], bass: 48 }, // C
    { pad: [55, 59, 62], bass: 43 }, // G
  ];
  const MELODY = [
    [[0, 69], [6, 72], [10, 76]],
    [[0, 76], [6, 72], [10, 69], [14, 67]],
    [[0, 69], [8, 72], [12, 76]],
    [[0, 67], [6, 69], [10, 72], [14, 69]],
  ];

  function initAudio() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = muted ? 0 : state.settings.volume;
    masterGain.connect(audioCtx.destination);
    startAmbient();
  }

  function makeBus(gainValue) {
    const g = audioCtx.createGain();
    g.gain.value = gainValue;
    g.connect(masterGain);
    return g;
  }

  function startAmbient() {
    if (!audioCtx || ambientStarted) return;
    ambientStarted = true;
    const now = audioCtx.currentTime;

    // 1) 持续地鸣：A2 + 纯五度 E3
    const droneBus = makeBus(0.05);
    [45, 52].forEach((m) => {
      const o = audioCtx.createOscillator();
      o.type = 'sine'; o.frequency.value = mtof(m);
      o.connect(droneBus); o.start(now);
    });

    // 2) 夜风 / 远雨：低通噪声，幅度缓动呼吸
    const noiseBus = makeBus(0.0);
    const len = audioCtx.sampleRate * 4;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
    const src = audioCtx.createBufferSource();
    src.buffer = buf; src.loop = true;
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 380;
    const ng = audioCtx.createGain(); ng.gain.value = 0.5;
    const lfo = audioCtx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoG = audioCtx.createGain(); lfoG.gain.value = 0.25;
    lfo.connect(lfoG).connect(ng.gain);
    src.connect(lp).connect(ng).connect(noiseBus);
    src.start(now); lfo.start(now);
    noiseBus.gain.setValueAtTime(0.0001, now);
    noiseBus.gain.linearRampToValueAtTime(0.06, now + 2.5);

    // 3) pad 母线：缓动低通让织体呼吸
    const padBus = audioCtx.createGain(); padBus.gain.value = 0.5;
    padLP = audioCtx.createBiquadFilter();
    padLP.type = 'lowpass'; padLP.frequency.value = 900; padLP.Q.value = 0.6;
    const padLFO = audioCtx.createOscillator(); padLFO.frequency.value = 0.05;
    const padLFOG = audioCtx.createGain(); padLFOG.gain.value = 350;
    padLFO.connect(padLFOG).connect(padLP.frequency);
    padLP.connect(padBus).connect(masterGain);
    padLFO.start(now);

    // 4) 启动调度器
    barCount = 0; step = 0;
    nextNoteTime = now + 0.15;
    schedTimer = setInterval(scheduler, 25);
  }

  function scheduler() {
    if (!audioCtx) return;
    while (nextNoteTime < audioCtx.currentTime + 0.18) {
      const bar = Math.floor(step / 16) % 4;
      const s = step % 16;
      scheduleStep(bar, s, nextNoteTime);
      if (s === 0) barCount++;
      nextNoteTime += S16;
      step++;
    }
  }

  function scheduleStep(bar, s, time) {
    const chord = CHORDS[bar];
    if (s === 0) {
      chord.pad.forEach((m) => playPad(m, time, SPB * 4.3));
      playBass(chord.bass, time, SPB * 3.8);
      if (barCount % 8 === 0) playShimmer(time);
    }
    const events = MELODY[bar] || [];
    for (const ev of events) {
      if (ev[0] === s) playBell(ev[1], time);
    }
  }

  function playPad(midi, time, dur) {
    [0, 4].forEach((detune) => {
      const o = audioCtx.createOscillator();
      o.type = detune ? 'sawtooth' : 'sine';
      o.frequency.value = mtof(midi);
      o.detune.value = detune;
      const g = audioCtx.createGain();
      const peak = detune ? 0.018 : 0.03;
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(peak, time + 0.7);
      g.gain.setValueAtTime(peak, time + dur - 0.8);
      g.gain.linearRampToValueAtTime(0.0001, time + dur);
      o.connect(g).connect(padLP || masterGain);
      o.start(time); o.stop(time + dur + 0.1);
    });
  }

  function playBass(midi, time, dur) {
    const g = audioCtx.createGain(); g.connect(masterGain);
    [0, -12].forEach((oct) => {
      const o = audioCtx.createOscillator();
      o.type = oct === -12 ? 'sine' : 'triangle';
      o.frequency.value = mtof(midi + oct);
      const og = audioCtx.createGain();
      og.gain.setValueAtTime(0.0001, time);
      og.gain.linearRampToValueAtTime(oct === -12 ? 0.06 : 0.025, time + 0.06);
      og.gain.linearRampToValueAtTime(0.0001, time + dur);
      o.connect(og).connect(g);
      o.start(time); o.stop(time + dur + 0.05);
    });
  }

  function playBell(midi, time) {
    const hp = audioCtx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 480;
    const g = audioCtx.createGain(); g.connect(hp).connect(masterGain);
    [0, 12].forEach((oct, i) => {
      const o = audioCtx.createOscillator();
      o.type = i ? 'sine' : 'triangle';
      o.frequency.value = mtof(midi + oct);
      const og = audioCtx.createGain();
      const peak = i ? 0.012 : 0.045;
      og.gain.setValueAtTime(0.0001, time);
      og.gain.linearRampToValueAtTime(peak, time + 0.01);
      og.gain.exponentialRampToValueAtTime(0.0001, time + 2.4);
      o.connect(og).connect(g);
      o.start(time); o.stop(time + 2.6);
    });
  }

  function playShimmer(time) {
    [76, 79, 83].forEach((m, i) => {
      const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m);
      const g = audioCtx.createGain();
      const t = time + i * 0.4;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.02, t + 0.8);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5);
      o.connect(g).connect(masterGain);
      o.start(t); o.stop(t + 3.7);
    });
  }

  function sfx(type) {
    if (!audioCtx || muted) return;
    const now = audioCtx.currentTime;
    if (type === 'click') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 1.2;
      const len = audioCtx.sampleRate * 0.05;
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const s = audioCtx.createBufferSource(); s.buffer = buf;
      g.gain.value = 0.05;
      s.connect(bp).connect(g); s.start(now);
      const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = 880;
      const og = audioCtx.createGain();
      og.gain.setValueAtTime(0.015, now);
      og.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      o.connect(og).connect(masterGain); o.start(now); o.stop(now + 0.05);
    } else if (type === 'reveal') {
      [69, 72, 76, 81].forEach((m, i) => {
        const o = audioCtx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(m);
        const g = audioCtx.createGain();
        const t = now + i * 0.07;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.035, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o.connect(g).connect(masterGain); o.start(t); o.stop(t + 0.55);
      });
    } else if (type === 'error') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      [180, 140].forEach((f, i) => {
        const o = audioCtx.createOscillator();
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.04, now + i * 0.11);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.12);
        o.connect(g); o.start(now + i * 0.11); o.stop(now + i * 0.11 + 0.13);
      });
    } else if (type === 'stamp') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      const o = audioCtx.createOscillator();
      o.type = 'sine'; o.frequency.value = 90;
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      o.connect(g); o.start(now); o.stop(now + 0.24);
      const len = audioCtx.sampleRate * 0.12;
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const s = audioCtx.createBufferSource(); s.buffer = buf;
      const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500;
      const sg = audioCtx.createGain(); sg.gain.value = 0.06;
      s.connect(bp).connect(sg).connect(masterGain); s.start(now);
    } else if (type === 'print') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      const len = audioCtx.sampleRate * 0.5;
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const s = audioCtx.createBufferSource(); s.buffer = buf;
      const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900;
      g.gain.value = 0.09;
      s.connect(bp).connect(g); s.start(now);
    } else if (type === 'ending') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      [45, 52, 57, 60, 64].forEach((m) => {
        const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m);
        const og = audioCtx.createGain();
        og.gain.setValueAtTime(0.0001, now);
        og.gain.linearRampToValueAtTime(0.04, now + 1.2);
        og.gain.linearRampToValueAtTime(0.0001, now + 5);
        o.connect(og).connect(g); o.start(now); o.stop(now + 5.2);
      });
    }
  }

  function setMuted(v) {
    muted = v;
    if (masterGain) masterGain.gain.value = muted ? 0 : state.settings.volume;
    const b = $('#btn-mute');
    if (b) { b.textContent = muted ? '×' : '♪'; b.title = muted ? '取消静音' : '静音'; }
  }

  /* ---------------- 地址 ---------------- */
  const PUBLIC_MAP = {
    'yuancheng-evening.com': {
      '/': '/portal', '/news/1107': '/portal/news', '/news/1106': '/portal/news/2',
      '/feature/three-foggy-nights': '/portal/news/3',
      '/classifieds': '/portal/classifieds', '/obituaries': '/portal/obituaries',
      '/weather': '/portal/weather', '/weather?t=2340': '/weather?t=2340',
      '/tv': '/portal/tv', '/letters': '/portal/letters', '/corrections': '/portal/corrections',
      '/contact': '/portal/contact', '/archive/2005-03-11': '/portal/archive',
      '/notice': '/portal/notice', '/feature/17': '/portal/feature/17', '/column/oldtown': '/portal/oldtown',
      '/internal/meeting-1107': '/portal/meeting', '/letters/2009-11-05': '/portal/letters/zhaomin',
      '/news/1108': '/portal/news/4', '/obituaries/linqiu': '/portal/obituaries/linqiu',
      '/aftermath': '/portal/aftermath', '/feature/17/2': '/portal/feature/17/2',
      '/feature/17/page-2': '/portal/feature/17/2', '/admin/honeypot': '/admin/honeypot',
      '/letters/2009-11-10': '/portal/letters/teacher', '/letters/anonymous': '/portal/letters/worker',
      '/about': '/portal/about', '/rss.xml': '/portal/rss', '/search': '/search',
      '/admin': '/admin', '/last-edition': '/last-edition', '/404': '/404'
    },
    'bbs.yuancheng.cn': {
      '/': '/forum', '/board/demolition': '/forum/board/demolition',
      '/board/rent': '/forum/board/rent', '/board/football': '/forum/board/football',
      '/thread/NQ-1107': '/forum/thread/1', '/thread/1723': '/forum/thread/2',
      '/thread/1724': '/forum/thread/3', '/thread/1725': '/forum/thread/4',
      '/thread/1726': '/forum/thread/5', '/thread/1727': '/forum/thread/6',
      '/thread/1728': '/forum/thread/7',
      '/recover': '/forum/recover', '/recover?NQ-1107': '/forum/recover?NQ-1107',
      '/recover?NQ-1108': '/forum/recover?NQ-1108', '/user/zhaomin': '/forum/user/zhaomin'
    },
    'blog.yuancheng.cn': {
      '/': '/blog', '/linqiu': '/blog', '/linqiu/redpork': '/blog/post/redpork',
      '/linqiu/typesetting': '/blog/post/typesetting', '/linqiu/nightshift': '/blog/post/nightshift',
      '/linqiu/film': '/blog/post/film', '/linqiu/cabbage': '/blog/post/recipe-cabbage',
      '/linqiu/books': '/blog/post/booklist', '/linqiu/lastword': '/blog/post/lastword',
      '/linqiu/guestbook': '/blog/guestbook',
      '/linqiu/mother': '/blog/post/mother', '/linqiu/typo': '/blog/post/typo',
      '/linqiu/notebook': '/blog/post/notebook', '/linqiu/march': '/blog/post/march',
      '/linqiu/0311': '/blog/post/0311'
    },
    'nanqiao-bus.com': {
      '/': '/bus', '/line17': '/bus', '/lost': '/bus/lost', '/notice': '/bus/driver-notice',
      '/complaint': '/bus/complaint', '/line17/map': '/bus/route', '/fare': '/bus/fare',
      '/dispatch': '/bus/dispatch', '/interview': '/bus/driver-interview', '/lost/ledger': '/bus/lost-ledger',
      '/notice/2005-03-11': '/bus/notice-2005'
    },
    'nanqiao-construction.com': {
      '/': '/company', '/projects': '/company/projects', '/projects/building-3': '/company/projects/3',
      '/gallery': '/company/gallery', '/news': '/company/news', '/tender': '/company/bid',
      '/chairman': '/company/speech', '/staff': '/company/staff',
      '/statement': '/company/statement', '/safety': '/company/safety', '/brochure': '/company/brochure',
      '/projects/building-3/log': '/company/pour-log', '/memo': '/company/internal-memo',
      '/gallery/2005': '/company/gallery/2005', '/delivery': '/company/delivery'
    },
    'archive.yuancheng.gov.cn': {
      '/': '/archive', '/missing': '/archive/missing', '/case/B-09': '/archive/case-closed',
      '/case/B-09/appendix-2': '/archive/case-detail',
      '/map': '/archive/map', '/reading-room': '/archive/reading-room',
      '/cache/2005-03-11': '/archive/2005-03-11', '/cache/2005-03-18': '/archive/2005-03-18',
      '/doc/A-17': '/archive/doc/A-17',
      '/case/B-10': '/archive/personnel', '/case/B-11': '/archive/zhaoguoxiang',
      '/doc/A-17-full': '/archive/report-full',
      '/case/B-09/appendix-3': '/archive/interview-full', '/case/B-09/ledger': '/archive/ledger-b09',
      '/dossier/2005-03': '/archive/dossier-2005', '/audio/printing-room': '/archive/audio-transcript',
      '/evidence': '/archive/evidence-list', '/timeline': '/archive/case-timeline'
    }
  };

  function normalizeRoute(input) {
    let r = String(input || '').trim();
    if (!r) return '/404';
    r = r.replace(/^https?:\/\//i, '');
    const hp = r.match(/^([^/]+)(\/.*)?$/);
    if (hp) {
      const host = hp[1].toLowerCase().replace(/^www\./i, '');
      const table = PUBLIC_MAP[host];
      if (table) {
        let p = hp[2] || '/';
        if (p.length > 1) p = p.replace(/\/+$/, '');
        if (table[p]) return table[p];
      }
    }
    r = r.replace(/^www\./i, '');
    if (/^yuancheng-evening\.com/i.test(r)) {
      r = r.replace(/^yuancheng-evening\.com/i, '');
    } else if (/^bbs\.yuancheng\.cn/i.test(r)) {
      r = r.replace(/^bbs\.yuancheng\.cn/i, '/forum');
    } else if (/^blog\.yuancheng\.cn/i.test(r)) {
      r = r.replace(/^blog\.yuancheng\.cn/i, '/blog');
    } else if (/^www\.nanqiao-bus\.com/i.test(r)) {
      r = r.replace(/^www\.nanqiao-bus\.com/i, '/bus');
    } else if (/^www\.nanqiao-construction\.com/i.test(r)) {
      r = r.replace(/^www\.nanqiao-construction\.com/i, '/company');
    } else if (/^archive\.yuancheng\.gov\.cn/i.test(r)) {
      r = r.replace(/^archive\.yuancheng\.gov\.cn/i, '/archive');
    }
    if (!r.startsWith('/')) r = '/' + r;
    if (r === '' || r === '/') r = '/portal';
    if (/^NQ-\d{4}$/i.test(r.replace(/^\//, ''))) r = '/forum/recover?' + r.replace(/^\//, '').toUpperCase();
    if (r.startsWith('/forum/') && r.includes('recover') && !r.includes('?')) {
      const id = r.split('/').pop();
      if (id && id !== 'recover') r = '/forum/recover?' + id;
    }
    if (r.startsWith('/archive/') && /^\/archive\/\d{4}-\d{2}-\d{2}/.test(r)) {
      r = r.replace(/^\/archive\/(\d{4}-\d{2}-\d{2}).*/, '/archive/$1');
    }
    return r;
  }

  function fakeUrl(route) {
    const map = {
      '/portal': 'www.yuancheng-evening.com',
      '/portal/news': 'www.yuancheng-evening.com/news/1107',
      '/portal/news/2': 'www.yuancheng-evening.com/news/1106',
      '/portal/news/3': 'www.yuancheng-evening.com/feature/three-foggy-nights',
      '/portal/classifieds': 'www.yuancheng-evening.com/classifieds',
      '/portal/obituaries': 'www.yuancheng-evening.com/obituaries',
      '/portal/weather': 'www.yuancheng-evening.com/weather',
      '/portal/tv': 'www.yuancheng-evening.com/tv',
      '/portal/letters': 'www.yuancheng-evening.com/letters',
      '/portal/corrections': 'www.yuancheng-evening.com/corrections',
      '/portal/contact': 'www.yuancheng-evening.com/contact',
      '/portal/archive': 'www.yuancheng-evening.com/archive/2005-03-12',
      '/portal/about': 'www.yuancheng-evening.com/about',
      '/portal/rss': 'www.yuancheng-evening.com/rss.xml',
      '/portal/notice': 'www.yuancheng-evening.com/notice',
      '/portal/feature/17': 'www.yuancheng-evening.com/feature/17',
      '/portal/oldtown': 'www.yuancheng-evening.com/column/oldtown',
      '/portal/meeting': 'www.yuancheng-evening.com/internal/meeting-1107',
      '/portal/letters/zhaomin': 'www.yuancheng-evening.com/letters/2009-11-05',
      '/portal/news/4': 'www.yuancheng-evening.com/news/1108',
      '/portal/obituaries/linqiu': 'www.yuancheng-evening.com/obituaries/linqiu',
      '/portal/aftermath': 'www.yuancheng-evening.com/aftermath',
      '/portal/feature/17/2': 'www.yuancheng-evening.com/feature/17/page-2',
      '/portal/letters/teacher': 'www.yuancheng-evening.com/letters/2009-11-10',
      '/portal/letters/worker': 'www.yuancheng-evening.com/letters/anonymous',
      '/search': 'www.yuancheng-evening.com/search',
      '/forum': 'bbs.yuancheng.cn',
      '/forum/board/demolition': 'bbs.yuancheng.cn/board/demolition',
      '/forum/board/rent': 'bbs.yuancheng.cn/board/rent',
      '/forum/board/football': 'bbs.yuancheng.cn/board/football',
      '/forum/thread/1': 'bbs.yuancheng.cn/thread/1722',
      '/forum/thread/2': 'bbs.yuancheng.cn/thread/1723',
      '/forum/thread/3': 'bbs.yuancheng.cn/thread/1724',
      '/forum/thread/4': 'bbs.yuancheng.cn/thread/1725',
      '/forum/thread/5': 'bbs.yuancheng.cn/thread/1726',
      '/forum/thread/6': 'bbs.yuancheng.cn/thread/1727',
      '/forum/thread/7': 'bbs.yuancheng.cn/thread/1728',
      '/forum/recover': 'bbs.yuancheng.cn/recover',
      '/blog': 'blog.yuancheng.cn/linqiu',
      '/blog/post/redpork': 'blog.yuancheng.cn/linqiu/redpork',
      '/blog/post/typesetting': 'blog.yuancheng.cn/linqiu/typesetting',
      '/blog/post/nightshift': 'blog.yuancheng.cn/linqiu/nightshift',
      '/blog/post/film': 'blog.yuancheng.cn/linqiu/film',
      '/blog/post/recipe-cabbage': 'blog.yuancheng.cn/linqiu/cabbage',
      '/blog/post/booklist': 'blog.yuancheng.cn/linqiu/books',
      '/blog/post/lastword': 'blog.yuancheng.cn/linqiu/lastword',
      '/blog/post/mother': 'blog.yuancheng.cn/linqiu/mother',
      '/blog/post/typo': 'blog.yuancheng.cn/linqiu/typo',
      '/blog/post/notebook': 'blog.yuancheng.cn/linqiu/notebook',
      '/blog/post/march': 'blog.yuancheng.cn/linqiu/march',
      '/blog/guestbook': 'blog.yuancheng.cn/linqiu/guestbook',
      '/bus': 'www.nanqiao-bus.com/line17',
      '/bus/lost': 'www.nanqiao-bus.com/lost',
      '/bus/driver-notice': 'www.nanqiao-bus.com/notice',
      '/bus/complaint': 'www.nanqiao-bus.com/complaint',
      '/bus/route': 'www.nanqiao-bus.com/line17/map',
      '/bus/fare': 'www.nanqiao-bus.com/fare',
      '/bus/dispatch': 'www.nanqiao-bus.com/dispatch',
      '/bus/driver-interview': 'www.nanqiao-bus.com/interview',
      '/bus/lost-ledger': 'www.nanqiao-bus.com/lost/ledger',
      '/bus/notice-2005': 'www.nanqiao-bus.com/notice/2005-03-11',
      '/company': 'www.nanqiao-construction.com',
      '/company/projects': 'www.nanqiao-construction.com/projects',
      '/company/projects/3': 'www.nanqiao-construction.com/projects/building-3',
      '/company/gallery': 'www.nanqiao-construction.com/gallery',
      '/company/news': 'www.nanqiao-construction.com/news',
      '/company/bid': 'www.nanqiao-construction.com/tender',
      '/company/speech': 'www.nanqiao-construction.com/chairman',
      '/company/statement': 'www.nanqiao-construction.com/statement',
      '/company/safety': 'www.nanqiao-construction.com/safety',
      '/company/brochure': 'www.nanqiao-construction.com/brochure',
      '/company/pour-log': 'www.nanqiao-construction.com/projects/building-3/log',
      '/company/internal-memo': 'www.nanqiao-construction.com/memo',
      '/company/gallery/2005': 'www.nanqiao-construction.com/gallery/2005',
      '/company/delivery': 'www.nanqiao-construction.com/delivery',
      '/archive': 'archive.yuancheng.gov.cn',
      '/archive/missing': 'archive.yuancheng.gov.cn/missing',
      '/archive/case-closed': 'archive.yuancheng.gov.cn/case/B-09',
      '/archive/case-detail': 'archive.yuancheng.gov.cn/case/B-09/appendix-2',
      '/archive/personnel': 'archive.yuancheng.gov.cn/case/B-10',
      '/archive/zhaoguoxiang': 'archive.yuancheng.gov.cn/case/B-11',
      '/archive/report-full': 'archive.yuancheng.gov.cn/doc/A-17-full',
      '/archive/interview-full': 'archive.yuancheng.gov.cn/case/B-09/appendix-3',
      '/archive/ledger-b09': 'archive.yuancheng.gov.cn/case/B-09/ledger',
      '/archive/dossier-2005': 'archive.yuancheng.gov.cn/dossier/2005-03',
      '/archive/audio-transcript': 'archive.yuancheng.gov.cn/audio/printing-room',
      '/archive/evidence-list': 'archive.yuancheng.gov.cn/evidence',
      '/archive/case-timeline': 'archive.yuancheng.gov.cn/timeline',
      '/archive/map': 'archive.yuancheng.gov.cn/map',
      '/archive/reading-room': 'archive.yuancheng.gov.cn/reading-room',
      '/admin': 'www.yuancheng-evening.com/admin',
      '/last-edition': 'www.yuancheng-evening.com/last-edition',
      '/404': 'www.yuancheng-evening.com/404'
    };
    if (map[route]) return map[route];
    if (route.startsWith('/archive/2005-03-11')) return 'archive.yuancheng.gov.cn/cache/2005-03-11';
    if (route.startsWith('/archive/2005-03-18')) return 'archive.yuancheng.gov.cn/cache/2005-03-18';
    if (route.startsWith('/archive/doc/')) return 'archive.yuancheng.gov.cn/doc/' + route.split('/').pop();
    if (route.startsWith('/forum/recover?')) return 'bbs.yuancheng.cn/recover?' + route.split('?')[1];
    if (route.startsWith('/forum/user/')) return 'bbs.yuancheng.cn/user/' + route.split('/').pop();
    if (route.startsWith('/weather?')) return 'www.yuancheng-evening.com' + route;
    if (route.startsWith('/company/staff')) return 'www.nanqiao-construction.com/staff';
    if (route.startsWith('/blog/post/')) return 'blog.yuancheng.cn/linqiu/' + route.split('/').pop();
    if (route === '/admin/honeypot') return 'www.yuancheng-evening.com/admin/honeypot';
    if (route === '/admin/pending') return 'www.yuancheng-evening.com/admin/pending';
    if (route.startsWith('/admin')) return 'www.yuancheng-evening.com/admin';
    return 'www.yuancheng-evening.com' + (route === '/' ? '' : route);
  }

  /* ---------------- 提示 ---------------- */
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function learn(id, noRerender = false, sourceRoute = state.route) {
    if (!id || !INFO_LABELS[id]) return;
    const isNew = !has(id);
    const fallback = INFO_SOURCES[id] || ['/portal', '来源页面'];
    const route = normalizeRoute(sourceRoute || fallback[0]);
    if (!Array.isArray(state.sources[id])) state.sources[id] = [];
    const exists = state.sources[id].some(x => x.route === route);
    if (route !== '/404' && route !== '/403' && !exists) {
      state.sources[id].push({ route, title: route === fallback[0] ? fallback[1] : routeTitle(route) });
    }
    if (!isNew && exists) return;
    if (isNew) state.info.push(id);
    save();
    $$('.info[data-info="' + id + '"]').forEach(n => n.classList.add('known'));
    toast(isNew ? '已记录信息：' + INFO_LABELS[id] : '已补充来源：' + INFO_LABELS[id]);
    sfx('reveal');
    refreshStatus();
    renderRecords();
    if (!noRerender && !$('.overlay')) {
      setTimeout(() => {
        if (!state.route) return;
        renderRoute(state.route, true);
      }, 260);
    }
  }

  function refreshStatus() {
    const count = $('#record-count');
    if (count) count.textContent = String(state.info.length);
    const back = $('#btn-back'), forward = $('#btn-forward');
    const tab = activeTab();
    if (back) back.disabled = !tab || tab.historyIndex <= 0;
    if (forward) forward.disabled = !tab || tab.historyIndex >= tab.history.length - 1;
  }

  /* ---------------- 采访本 ---------------- */
  const NOTEBOOK_GROUPS = [
    ['事故报告 A-17', ['date_real', 'date_fake', 'victim_name', 'page3']],
    ['公交与天气', ['bus_time']],
    ['论坛与博客', ['thread_real', 'thread_fake', 'zhaomin', 'red_umbrella']],
    ['读者来信与失踪案', ['pattern', 'eight_years']],
    ['集团材料', ['employee_id', 'pour_log', 'personnel', 'fake_fire', 'fake_rectify']],
    ['后台与终稿', ['admin_user', 'original', 'fake_depression']]
  ];

  function renderRecords() {
    const list = $('#record-list');
    if (!list) return;
    let html = '';
    if (!state.info.length) {
      html += '<div class="record-empty">采访本还是空的。<br>在网页里读到值得记下的材料，点一下原文就能归档。</div>';
    } else {
      const row = (id) => {
        const index = state.info.indexOf(id);
        const fallback = INFO_SOURCES[id] || ['/portal', '来源页面'];
        const captured = Array.isArray(state.sources[id]) ? state.sources[id] : [];
        const sources = captured.length ? captured : [{ route: fallback[0], title: fallback[1] }];
        return sources.map((source, sourceIndex) => '<button type="button" class="record-item" data-record-route="' + escapeHtml(source.route) + '">' +
          '<span class="record-order">' + String(index + 1).padStart(2, '0') + (sources.length > 1 ? '.' + (sourceIndex + 1) : '') + '</span>' +
          '<span class="record-copy"><b>' + escapeHtml(INFO_LABELS[id]) + '</b>' +
          '<small>' + escapeHtml(source.title || routeTitle(source.route)) + (sources.length > 1 ? ' · 来源 ' + (sourceIndex + 1) + '/' + sources.length : '') + '</small><code>' + escapeHtml(fakeUrl(source.route)) + '</code></span>' +
          '<span class="record-open" aria-hidden="true">↗</span></button>').join('');
      };
      const placed = new Set();
      html += NOTEBOOK_GROUPS.map(([name, ids]) => {
        const rows = ids.filter(id => has(id)).map(id => { placed.add(id); return row(id); }).join('');
        return rows ? '<div class="record-group"><div class="record-group-head">' + name + '</div>' + rows + '</div>' : '';
      }).join('');
      const rest = state.info.filter(id => !placed.has(id));
      if (rest.length) html += '<div class="record-group"><div class="record-group-head">未归类</div>' + rest.map(row).join('') + '</div>';
    }
    html += '<div class="record-guide"><button type="button" class="mbtn" id="record-guide">需要一点方向？</button><small>可选提示，不替你判断下一步。</small></div>';
    list.innerHTML = html;
    $$('.record-item', list).forEach(el => el.addEventListener('click', () => {
      closeDrawer();
      navigate(el.dataset.recordRoute);
    }));
    const guide = $('#record-guide', list);
    if (guide) guide.addEventListener('click', showInvestigationHint);
    const count = $('#record-count');
    if (count) count.textContent = String(state.info.length);
  }

  function currentHint() {
    if (!has('thread_real')) return [
      '你还没有拿到林秋被删掉的那条主题。先看论坛主题列表，别被同名的公开讨论帖带偏。',
      '已删主题只留下一个 NQ 编号。站务公告可以按编号恢复它。',
      '在论坛首页找到 NQ-1107 并记下，然后到站务公告提交恢复。'
    ];
    if (!has('date_real')) return [
      '事故日期不要用集团项目页上的时间代替。公交公司的历史公告更接近原始记录。',
      '去南桥公交的 17 路线主页，翻到 2005 年的停运公告。',
      '公告写的是 2005-03-11 末班车停运。把这个日期带进档案馆检索。'
    ];
    if (!has('victim_name') || !has('page3')) return [
      '档案里的姓名被涂黑了，报告还缺一页。你需要在不同卷宗之间交叉核对。',
      '事故报告涂黑处、档案汇编、物证清单，都能互相补上缺的那一块。',
      '在 2005-03-11 事故报告里核对涂黑姓名；第 3 页在档案汇编或物证清单里补记。'
    ];
    if (!has('pattern')) return [
      '终稿不能只写 2005 年。南桥站附近还有没被并进同一份结论的失踪。',
      'B-09 卷宗按日期列了失踪夜；分类广告里的失物登记也能按时间排。',
      '打开档案馆 B-09，记下三个失踪夜；或把分类广告的失物按日期升序排列。'
    ];
    if (!has('admin_user') || !has('employee_id')) return [
      'CMS 不接受凭空猜出来的账号。总编辑是谁、赵国强的工号是多少，都得先在站内找到。',
      '总编辑的名字在讣告或停刊公告上；工号在工资表、人员登记或档案汇编里。',
      '记下郑维和 0311，再从晚报页脚进入后台。默认维护账号不能签版。'
    ];
    if (!has('original')) return [
      '登录成功不等于可以签版。清样只对完成核验的编辑开放。',
      '如果后台把你挡在清样外，说明还有材料没核完。检查死者身份、第 3 页和三起失踪记录。',
      '补齐三项核验后重新登录；签之前，先把原稿、删改版和证人版都读一遍。'
    ];
    if (!state.flags.read_witness_request) return [
      '原稿已经能签。但你还没听过证人对发表方式的要求。',
      '留言本里的赵敏通向论坛资料；她的站内信会说明她怕什么。',
      '读完赵敏的站内信，再回最后一版，会出现证人保护版。'
    ];
    return [
      '证据已经足够，剩下的是选择，不是再找材料。',
      '原稿保留实名附录；证人保护版隐去身份；删改版与撤版也各有代价。',
      '回到最后一版，逐段核对三种版本的差别，再决定签哪一版。'
    ];
  }

  function showInvestigationHint() {
    closeDrawer();
    const hints = currentHint();
    let level = 0;
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">OPTIONAL GUIDANCE</div>
      <h2>调查提示</h2>
      <p id="hint-copy" style="min-height:74px;line-height:1.9"></p>
      <div class="modal-actions"><button class="mbtn" data-hint="0">一点方向</button><button class="mbtn" data-hint="1">下一步</button><button class="mbtn" data-hint="2">明确操作</button></div>
    `);
    const copy = $('#hint-copy', wrap);
    const show = (n) => { level = n; copy.textContent = hints[level]; };
    $$('[data-hint]', wrap).forEach(b => b.addEventListener('click', () => show(Number(b.dataset.hint))));
    show(0);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------------- 弹层 ---------------- */
  function openModal(html, body = false) {
    closeModal();
    lastFocused = document.activeElement;
    const wrap = document.createElement('div');
    wrap.className = 'overlay';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML = `<div class="modal" tabindex="-1">${html}</div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) closeModal();
    });
    const close = $('.modal-close', wrap);
    if (close) close.addEventListener('click', closeModal);
    const modal = $('.modal', wrap);
    const target = $('button:not([disabled]), input, select, a[href]', modal);
    if (target) target.focus();
    else if (modal) modal.focus();
    return wrap;
  }

  function closeModal() {
    const had = $$('.overlay').length > 0;
    $$('.overlay').forEach(el => el.remove());
    if (had && lastFocused && lastFocused.isConnected) {
      try { lastFocused.focus(); } catch (e) { /* ignore */ }
    }
    lastFocused = null;
  }

  function showWarning(onConfirm) {
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">CONTENT WARNING</div>
      <h2>内容警告</h2>
      <p>本作涉及失踪、谋杀、火灾、工伤死亡、权力包庇与媒体失声。没有血腥画面，但可能引起不适。</p>
      <ul class="warning-list">
        <li>建议 16 岁以上游玩。</li>
        <li>可随时按 Esc 关闭弹窗。</li>
        <li>所有人物、机构、地点与事件均为虚构。</li>
      </ul>
      <div class="modal-actions">
        <button class="mbtn primary" id="warning-ok">我已知晓</button>
        <button class="mbtn ghost" id="warning-cancel">返回</button>
      </div>
    `);
    const ok = $('#warning-ok', wrap);
    const cancel = $('#warning-cancel', wrap);
    if (ok) ok.addEventListener('click', () => { closeModal(); if (onConfirm) onConfirm(); });
    if (cancel) cancel.addEventListener('click', closeModal);
  }

  function showAbout() {
    openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">ABOUT</div>
      <h2>关于《明日讣告》</h2>
      <p>2026 年，你买下一家旧晚报的域名。网站恢复上线，最后一版停在“待签”。</p>
      <p>通过公开网页、归档资料与后台清样核对被改动的记录。最后由你决定如何处理待签清样。</p>
      <h3>操作</h3>
      <p>浏览页面中的链接、署名、日期与编号。部分栏目需要凭已知信息检索；站内搜索、论坛主题恢复与 CMS 登录均可使用。</p>
      <h3>制作</h3>
      <p>纯静态网页；无后端、无账号、无数据收集。所有机构、人物、地点与事件均为虚构。图片为 AI 生成的概念场景，不含人物正脸。</p>
      <div class="modal-actions"><button class="mbtn" id="about-close">关闭</button></div>
    `);
    const b = $('#about-close');
    if (b) b.addEventListener('click', closeModal);
  }

  function showSettings() {
    const s = state.settings;
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">SETTINGS</div>
      <h2>设置</h2>
      <div class="setting-row"><span>主音量</span><input id="set-volume" type="range" min="0" max="1" step="0.05" value="${s.volume}"></div>
      <div class="setting-row"><span>CRT 扫描线 / 颗粒</span><input id="set-crt" type="checkbox" ${s.crt ? 'checked' : ''}></div>
      <div class="setting-row"><span>动态效果</span><input id="set-motion" type="checkbox" ${s.motion ? 'checked' : ''}></div>
      <div class="setting-row"><span>字号</span><select id="set-font">
        <option value="normal" ${s.font === 'normal' ? 'selected' : ''}>正常</option>
        <option value="large" ${s.font === 'large' ? 'selected' : ''}>大号</option>
      </select></div>
      <div class="setting-row"><span>清除存档</span><button class="mbtn" id="set-clear">清除</button></div>
      <p style="margin-top:14px;font-size:var(--fs-xs);color:#8c8579">本作没有云端存档。清除浏览器数据会丢失进度。</p>
      <div class="modal-actions"><button class="mbtn primary" id="set-close">完成</button></div>
    `);
    const vol = $('#set-volume', wrap);
    const crt = $('#set-crt', wrap);
    const motion = $('#set-motion', wrap);
    const font = $('#set-font', wrap);
    const clear = $('#set-clear', wrap);
    const close = $('#set-close', wrap);
    if (vol) vol.addEventListener('input', () => {
      state.settings.volume = Number(vol.value);
      if (masterGain && !muted) masterGain.gain.value = state.settings.volume;
      save();
    });
    if (crt) crt.addEventListener('change', () => {
      state.settings.crt = crt.checked;
      document.body.classList.toggle('no-crt', !crt.checked);
      save();
    });
    if (motion) motion.addEventListener('change', () => {
      state.settings.motion = motion.checked;
      document.body.classList.toggle('no-motion', !motion.checked);
      save();
    });
    if (font) font.addEventListener('change', () => {
      state.settings.font = font.value;
      document.documentElement.dataset.font = font.value;
      save();
    });
    if (clear) clear.addEventListener('click', () => {
      if (confirm('确定清除存档？此操作不可撤销。')) clearSaveAndReload();
    });
    if (close) close.addEventListener('click', closeModal);
  }

  /* ---------------- 抽屉 ---------------- */
  function openDrawer() {
    const d = $('#drawer');
    if (!d) return;
    d.classList.add('open');
    d.setAttribute('aria-hidden', 'false');
    renderRecords();
    const c = $('#drawer-close');
    if (c) c.focus();
  }
  function closeDrawer() {
    const d = $('#drawer');
    if (!d) return;
    const was = d.classList.contains('open');
    d.classList.remove('open');
    d.setAttribute('aria-hidden', 'true');
    if (was) {
      const b = $('#btn-records');
      if (b) b.focus();
    }
  }

  /* ---------------- 路由 ---------------- */
  function parseHash() {
    const h = location.hash.replace(/^#/, '');
    return normalizeRoute(h || '/portal');
  }

  const TAB_ICONS = { portal: '报', forum: '坛', blog: '博', bus: '交', company: '建', archive: '档' };

  function renderTabs() {
    const list = $('#tab-list');
    if (!list) return;
    list.innerHTML = state.tabs.map(tab => {
      const active = tab.id === state.activeTabId;
      return '<div class="browser-tab' + (active ? ' active' : '') + '" data-site="' + tab.site + '">' +
        '<button type="button" class="tab-select" role="tab" aria-selected="' + active + '" data-tab-id="' + escapeHtml(tab.id) + '" title="' + escapeHtml(fakeUrl(tab.route)) + '">' +
        '<span class="tab-favicon" aria-hidden="true">' + (TAB_ICONS[tab.site] || '页') + '</span>' +
        '<span class="tab-label">' + escapeHtml(tab.title || routeTitle(tab.route)) + '</span></button>' +
        '<button type="button" class="tab-close" data-close-tab="' + escapeHtml(tab.id) + '" aria-label="关闭标签页：' + escapeHtml(tab.title) + '"' + (state.tabs.length === 1 ? ' disabled' : '') + '>×</button></div>';
    }).join('');
  }

  function activateTab(id) {
    if (id === state.activeTabId) return;
    const tab = state.tabs.find(t => t.id === id);
    if (!tab) return;
    rememberScroll();
    state.activeTabId = tab.id;
    renderRoute(tab.route, true);
  }

  function closeTab(id) {
    if (state.tabs.length <= 1) return;
    const index = state.tabs.findIndex(t => t.id === id);
    if (index < 0) return;
    const wasActive = id === state.activeTabId;
    if (wasActive) rememberScroll();
    state.tabs.splice(index, 1);
    if (wasActive) {
      const next = state.tabs[Math.min(index, state.tabs.length - 1)];
      state.activeTabId = next.id;
      renderRoute(next.route, true);
    } else {
      renderTabs(); save();
    }
  }

  function tabGo(delta) {
    const tab = activeTab();
    if (!tab) return;
    const next = tab.historyIndex + delta;
    if (next < 0 || next >= tab.history.length) return;
    rememberScroll();
    tab.historyIndex = next;
    tab.route = tab.history[next];
    tab.site = routeSite(tab.route);
    renderRoute(tab.route, true);
  }

  function navigate(route) {
    let r = normalizeRoute(route);
    if (r === '/archive/doc/A-17' && !has('page3')) r = '/archive/report-full';
    ensureTabs();
    rememberScroll();
    let tab = activeTab();
    const site = routeSite(r);
    if (tab.site !== site) {
      tab = state.tabs.find(t => t.site === site);
      if (!tab) {
        tab = createTab(r);
        state.tabs.push(tab);
      }
      state.activeTabId = tab.id;
    }
    if (tab.route !== r) {
      tab.history = tab.history.slice(0, tab.historyIndex + 1);
      tab.history.push(r);
      if (tab.history.length > 60) tab.history.shift();
      tab.historyIndex = tab.history.length - 1;
      tab.route = r;
    }
    tab.site = site;
    renderRoute(r, true);
  }

  function applyCompanyCrumb(root, page) {
    const body = $('.company-body', root);
    if (!body) return;
    const name = String(page.title || '').split(' - ')[0];
    const crumb = document.createElement('div');
    crumb.className = 'company-crumb';
    crumb.innerHTML = '<a href="#" class="navlink" data-route="/company">南桥建设集团</a> / <span>' + name + '</span>';
    body.insertBefore(crumb, body.firstChild);
  }

  function composeSiteHtml(route, page) {
    const tpl = document.createElement('div');
    tpl.innerHTML = page.render(state);
    appendSiteFoot(tpl, route, page.site);
    appendSiteNav(tpl, page.site);
    markActiveNav(tpl, route);
    applySiteCrumb(tpl, page, route);
    if (page.site === 'forum') applyForumReply(tpl);
    applyPortalExtras(tpl, route);
    applyBlogExtras(tpl, route);
    if (page.site === 'company' && route !== '/company') applyCompanyCrumb(tpl, page);
    applySiteFacts(tpl, page.site, route);
    applySiteFrame(tpl, page.site);
    ensureH1(tpl, page.title);
    return tpl;
  }

  function applySiteFrame(root, siteKey) {
    if (!['portal', 'forum', 'blog', 'bus', 'company', 'archive'].includes(siteKey)) return;
    const siteEl = $('.site', root);
    if (!siteEl || siteEl.matches('.site-last,.site-404,.site-403') || $('.site-frame', siteEl)) return;
    const frame = document.createElement('div');
    frame.className = 'site-frame site-frame-' + siteKey;
    frame.setAttribute('data-frame-site', siteKey);
    while (siteEl.firstChild) frame.appendChild(siteEl.firstChild);
    siteEl.appendChild(frame);
  }

  function applySiteFacts(root, siteKey, route) {
    if (siteKey !== 'company' && siteKey !== 'archive') return;
    if (route === '/company' || route === '/archive' || route === '/archive/reading-room') return;
    const siteEl = $('.site', root);
    if (!siteEl || siteEl.matches('.site-last,.site-404,.site-403')) return;
    if ($('.site-facts', siteEl)) return;
    if (siteEl.textContent.replace(/\s+/g, '').length >= 900) return;
    const host = $('.company-body, .archive-body', siteEl);
    if (!host) return;
    const facts = document.createElement('div');
    facts.className = 'site-facts' + (siteKey === 'company' ? ' site-facts-company' : '');
    if (siteKey === 'company') {
      facts.innerHTML = '<div><b>集团简介</b><p>南桥建设集团成立于 1998 年，承担南桥片区旧城改造与安置房建设，累计完成建筑面积 42 万平方米。</p></div>' +
        '<div><b>联系方式</b><p>地址：南桥路 1 号<br>电话：0823-88110311<br>传真：0823-88110312</p></div>' +
        '<div><b>集团快讯</b><p>2009-11　南桥花园一期进入交付准备<br>2009-10　获评“优秀城市建设者”<br>2009-06　安全生产月活动结束</p></div>' +
        '<div><b>在建项目</b><p>南桥花园一期 3 号楼<br>南桥花园二期土方工程<br>南桥站配套道路</p></div>' +
        '<div><b>荣誉资质</b><p>市优秀城市建设者（2009）<br>市文明单位（2007—2008）<br>安全生产先进单位（2006）</p></div>' +
        '<div><b>相关资料</b><p>' + navLink('/company/projects', '项目展示') + navLink('/company/news', '集团新闻') + navLink('/company/bid', '招标公告') + '</p></div>';
    } else {
      facts.innerHTML = '<div><b>利用规定</b><p>查阅未开放档案须持单位介绍信及本人身份证，复印按页收费，不得拍摄原件。</p></div>' +
        '<div><b>馆藏统计</b><p>全宗 37 个，案卷 12,480 卷，照片档案 2,310 张，现行文件 860 件。</p></div>' +
        '<div><b>相关全宗</b><p>' + navLink('/archive/dossier-2005', '2005 年档案汇编') + navLink('/archive/reading-room', '阅览须知') + navLink('/archive', '检索首页') + '</p></div>';
    }
    const ps = Array.from(host.querySelectorAll(':scope > p'));
    const tail = ps.reverse().find(p => p.querySelector('a'));
    if (tail) host.insertBefore(facts, tail);
    else host.appendChild(facts);
  }

  function renderRoute(route, fromHash) {
    const r = normalizeRoute(route);
    ensureTabs();
    const viewport = $('#viewport');
    if (!viewport) return;
    const tab = activeTab();
    const previousRoute = state.route;
    const previousScroll = viewport.scrollTop;
    const preserveScroll = currentRendered === r && !!tab && tab.route === r && previousRoute === r;
    if (preserveScroll) tab.scroll[r] = previousScroll;
    state.route = r;
    let page = PAGES[r];
    let accessible = !!page;

    if (!page && HIDDEN[r]) {
      page = HIDDEN[r];
      const req = page.requires || [];
      const missing = req.filter(x => !has(x));
      if (missing.length) { page = PAGES['/403']; accessible = false; }
    }
    if (!page) { page = PAGES['/404']; accessible = false; }
    if (r === '/last-edition' && !has('original')) { page = PAGES['/403']; accessible = false; }
    if (accessible && !state.seenRoutes.includes(r)) {
      state.seenRoutes.push(r);
      if (state.seenRoutes.length > 400) state.seenRoutes.shift();
    }

    viewport.innerHTML = composeSiteHtml(r, page).innerHTML;
    markLinkStates(viewport);
    $$('img', viewport).forEach(img => {
      img.loading = 'lazy';
      img.decoding = 'async';
    });
    $$('.info', viewport).forEach(el => {
      if (has(el.dataset.info)) el.classList.add('known');
    });
    document.title = page.title + ' · 明日讣告';
    currentRendered = r;
    window.__mingri_route_site = page.site || routeSite(r);
    if (tab) {
      tab.route = r;
      tab.site = routeSite(r);
      tab.title = String(page.title).split(' - ')[0];
    }
    if (page.site && !state.visited.includes(page.site)) state.visited.push(page.site);

    if (location.hash !== '#' + r) {
      try { history.replaceState(null, '', '#' + r); } catch (e) { /* ignore */ }
    }

    const addr = $('#address');
    if (addr) addr.value = fakeUrl(r);
    const surl = $('#status-url');
    if (surl) surl.textContent = fakeUrl(r);
    renderTabs();
    refreshStatus();
    bindPage();
    viewport.scrollTop = preserveScroll ? previousScroll : ((tab && tab.scroll[r]) || 0);
    try { viewport.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    save();
  }

  const SITE_FOOT_TEXT = {
    portal: '© 2009 沅川晚报社　·　值班编辑 林秋　·　未经授权不得转载',
    forum: 'Powered by 沅川论坛 2.0　·　2003—2009　·　今日发帖 47　·　昨日 51',
    blog: '© 2009 夜班编辑室　·　林秋　·　最佳浏览 1024×768　·　RSS 订阅',
    bus: '© 2009 南桥公交公司　·　服务热线 8823-1107　·　南桥站调度室',
    company: '© 2009 南桥建设集团　·　南桥路 1 号　·　电话 0823-88110311',
    archive: '开放时间 周一至周五 09:00—16:30　·　咨询电话 8823-1107　·　沅川市城建档案馆'
  };

  const SITE_FOOT_COLS = {
    portal: [
      ['本报服务', [['/portal/archive', '旧刊检索'], ['/portal/rss', 'RSS 订阅'], ['/portal/contact', '联系方式'], ['/portal/about', '关于本报']]],
      ['读者与投稿', [['/portal/letters', '读者来信'], ['/portal/corrections', '更正与说明'], ['/portal/classifieds', '分类广告'], ['/forum', '论坛']]],
      ['友情链接', [['/forum', '沅川论坛'], ['/bus', '南桥公交'], ['/company', '南桥建设集团'], ['/archive', '市城建档案馆']]]
    ],
    forum: [
      ['版面导航', [['/forum/board/demolition', '拆迁交流'], ['/forum/board/rent', '租房信息'], ['/forum/board/football', '足球版'], ['/forum/recover', '站务公告']]],
      ['站务信息', [['/forum', '论坛首页'], ['/forum/recover', '主题恢复'], ['/portal', '沅川晚报']]],
      ['相关站点', [['/bus', '南桥公交'], ['/company', '南桥建设集团'], ['/archive', '市城建档案馆']]]
    ],
    blog: [
      ['博客栏目', [['/blog', '博客首页'], ['/blog/guestbook', '留言本'], ['/blog/post/lastword', '如果明天没有报纸'], ['/blog/post/typesetting', '讣告的留白']]],
      ['本站信息', [['/portal', '沅川晚报'], ['/forum', '沅川论坛']]],
      ['友情链接', [['/bus', '南桥公交'], ['/company', '南桥建设集团'], ['/archive', '市城建档案馆']]]
    ],
    bus: [
      ['乘客服务', [['/bus/route', '线路图'], ['/bus/fare', '票价与 IC 卡'], ['/bus/lost', '失物招领'], ['/bus/complaint', '服务监督']]],
      ['运营信息', [['/bus/dispatch', '调度室'], ['/bus/driver-notice', '驾驶员通知'], ['/bus/notice-2005', '历史公告']]],
      ['相关站点', [['/portal', '沅川晚报'], ['/company', '南桥建设集团'], ['/archive', '市城建档案馆']]]
    ],
    company: [
      ['集团概况', [['/company', '集团首页'], ['/company/speech', '董事长致辞'], ['/company/safety', '安全生产'], ['/company/statement', '集团声明']]],
      ['业务板块', [['/company/projects', '项目展示'], ['/company/news', '集团新闻'], ['/company/bid', '招标公告'], ['/company/gallery', '员工风采']]],
      ['联系与公开', [['/company/delivery', '交付信息'], ['/company/brochure', '项目画册'], ['/portal', '沅川晚报']]]
    ],
    archive: [
      ['查档服务', [['/archive', '检索首页'], ['/archive/reading-room', '阅览须知'], ['/archive/map', '馆藏地图'], ['/archive/dossier-2005', '2005 档案汇编']]],
      ['馆藏专题', [['/archive/missing', '失踪人口卷宗'], ['/archive/case-closed', '结案卷宗'], ['/archive/evidence-list', '物证清单'], ['/archive/case-timeline', '案卷编年索引']]],
      ['相关站点', [['/portal', '沅川晚报'], ['/company', '南桥建设集团'], ['/bus', '南桥公交']]]
    ]
  };

  function appendSiteFoot(root, r, siteKey) {
    const siteEl = $('.site', root);
    if (!siteEl) return;
    if (siteEl.matches('.site-last,.site-404,.site-403')) return;
    if (siteEl.querySelector('.portal-footer,.forum-foot,.site-foot,.admin-box')) return;
    const foot = document.createElement('footer');
    foot.className = 'site-foot';
    const inner = document.createElement('div');
    inner.className = 'foot-inner';
    const cols = SITE_FOOT_COLS[siteKey];
    if (cols && cols.length) {
      const colWrap = document.createElement('div');
      colWrap.className = 'foot-cols';
      colWrap.innerHTML = cols.map(c => '<div class="foot-col"><b>' + c[0] + '</b>' +
        c[1].map(x => navLink(x[0], x[1])).join('') + '</div>').join('');
      inner.appendChild(colWrap);
    }
    const line = document.createElement('div');
    line.className = 'foot-line';
    line.textContent = SITE_FOOT_TEXT[siteKey] || '© 2009 沅川市';
    const urlLine = document.createElement('div');
    urlLine.className = 'foot-url';
    urlLine.textContent = fakeUrl(r);
    inner.appendChild(line);
    inner.appendChild(urlLine);
    foot.appendChild(inner);
    siteEl.appendChild(foot);
  }

  function navLink(route, text) {
    return '<a href="#" class="navlink" data-route="' + route + '">' + text + '</a>';
  }

  function markLinkStates(root) {
    const seen = new Set(state.seenRoutes);
    $$('.navlink[data-route]', root).forEach(a => {
      const rr = normalizeRoute(a.dataset.route);
      a.classList.toggle('is-current', rr === state.route);
      a.classList.toggle('is-visited', rr !== state.route && seen.has(rr));
      if (rr === state.route) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function appendSiteNav(root, siteKey) {
    const viewport = root;
    if (!viewport) return;
    if (siteKey === 'portal') {
      const mast = $('.portal-mast', viewport);
      if (!mast || $('.portal-nav', viewport)) return;
      const items = [
        ['/portal', '首页'], ['/portal/news', '本地新闻'], ['/portal/classifieds', '分类广告'],
        ['/portal/obituaries', '讣告'], ['/portal/archive', '旧刊'], ['/portal/tv', '电视'],
        ['/portal/weather', '天气'], ['/portal/letters', '读者来信'], ['/forum', '论坛'], ['/bus', '公交']
      ];
      mast.insertAdjacentHTML('afterend', '<nav class="portal-nav" aria-label="站内导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'forum') {
      const head = $('.forum-head', viewport);
      if (!head || $('.forum-nav', viewport)) return;
      const items = [
        ['/forum', '论坛首页'], ['/forum/board/demolition', '拆迁交流'],
        ['/forum/board/rent', '租房信息'], ['/forum/board/football', '足球版'], ['/forum/recover', '站务公告']
      ];
      head.insertAdjacentHTML('afterend', '<nav class="forum-nav" aria-label="论坛导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'bus') {
      const head = $('.bus-head', viewport);
      if (!head || $('.bus-nav', viewport)) return;
      const items = [
        ['/bus', '本站首页'], ['/bus/route', '线路图'], ['/bus/fare', '票价与 IC 卡'],
        ['/bus/lost', '失物招领'], ['/bus/complaint', '服务监督'], ['/bus/dispatch', '调度室'],
        ['/bus/driver-notice', '驾驶员通知'], ['/portal', '沅川晚报']
      ];
      head.insertAdjacentHTML('afterend', '<nav class="bus-nav" aria-label="公交站内导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'archive') {
      const head = $('.archive-head', viewport);
      if (!head || $('.archive-nav', viewport)) return;
      const items = [
        ['/archive', '检索首页'], ['/archive/missing', '失踪人口卷宗'],
        ['/archive/case-closed', '结案卷宗'], ['/archive/dossier-2005', '2005 档案汇编'],
        ['/archive/reading-room', '阅览须知'], ['/archive/map', '馆藏地图'], ['/portal', '沅川晚报']
      ];
      head.insertAdjacentHTML('afterend', '<nav class="archive-nav" aria-label="档案馆导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'company') {
      const head = $('.company-head', viewport);
      if (!head || $('.company-nav', viewport)) return;
      const items = [
        ['/company', '首页'], ['/company/projects', '项目展示'], ['/company/news', '集团新闻'],
        ['/company/bid', '招标公告'], ['/company/speech', '董事长致辞'], ['/company/gallery', '员工风采']
      ];
      head.insertAdjacentHTML('afterend', '<nav class="company-nav" aria-label="集团站内导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'blog') {
      const head = $('.blog-head', viewport);
      if (!head || $('.blog-nav', viewport)) return;
      const items = [['/blog', '博客首页'], ['/blog/guestbook', '留言本'], ['/portal', '晚报'], ['/forum', '论坛']];
      head.insertAdjacentHTML('afterend', '<nav class="blog-nav" aria-label="博客导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    }
  }

  function markActiveNav(root, route) {
    $$('nav a[data-route]', root).forEach(a => {
      const active = a.dataset.route === route;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  const SITE_HOME = {
    portal: '/portal', forum: '/forum', blog: '/blog',
    bus: '/bus', company: '/company', archive: '/archive'
  };
  const SITE_CRUMB_ANCHOR = {
    portal: '.portal-nav', forum: '.forum-nav', blog: '.blog-head',
    bus: '.bus-nav', archive: '.archive-nav'
  };

  function applySiteCrumb(root, page, route) {
    const viewport = root;
    if (!viewport) return;
    const siteEl = $('.site', viewport);
    if (!siteEl || siteEl.matches('.site-last,.site-404,.site-403')) return;
    const siteKey = page.site;
    const home = SITE_HOME[siteKey];
    if (!home || route === home || siteKey === 'company') return;
    if ($('.site-crumb', viewport)) return;
    const anchor = $(SITE_CRUMB_ANCHOR[siteKey], viewport);
    if (!anchor) return;
    const meta = Object.values(SITE_MAP).find(s => s.site === siteKey);
    const name = meta ? meta.name : '首页';
    const label = String(page.title || '').split(' - ')[0];
    const crumb = document.createElement('div');
    crumb.className = 'site-crumb';
    crumb.innerHTML = '<a href="#" class="navlink" data-route="' + home + '">' + name +
      '</a><span class="sep">›</span><b>' + label + '</b>';
    anchor.insertAdjacentElement('afterend', crumb);
  }

  function applyForumReply(root) {
    const viewport = root;
    if (!viewport) return;
    if (!$('.thread-post', viewport) || $('.forum-reply', viewport)) return;
    const box = document.createElement('div');
    box.className = 'forum-reply';
    box.innerHTML = '<div class="reply-head">快速回复</div>' +
      '<textarea rows="4" disabled placeholder="游客无法回复，请先登录后发表。"></textarea>' +
      '<div class="reply-actions"><span>当前身份：游客 · 本版禁止发布未经核实的信息</span>' +
      '<button type="button" disabled>发表回复</button></div>';
    const pager = $('.forum-pager', viewport);
    const host = pager ? pager.parentNode : $('.thread-post', viewport).parentNode;
    host.appendChild(box);
  }

  const PORTAL_RELATED = [
    ['/portal/news/3', '记者手记：三个雾夜'],
    ['/portal/oldtown', '老街 17 号'],
    ['/portal/feature/17', '17 号楼的裂缝'],
    ['/portal/news/2', '南桥花园一期交付'],
    ['/portal/news/4', '南桥站末班车'],
    ['/portal/archive', '2005 年旧刊']
  ];

  function applyPortalExtras(root, route) {
    if (route === '/portal') return;
    const viewport = root;
    if (!viewport || $('.article-extra', viewport)) return;
    const headline = $('.headline', viewport);
    if (!headline) return;
    const container = headline.parentElement;
    if (!container) return;
    const ps = container.querySelectorAll(':scope > p');
    const lastP = ps.length ? ps[ps.length - 1] : null;
    const used = lastP ? lastP.textContent : '';
    let links = PORTAL_RELATED.filter(x => x[0] !== route && !used.includes(x[1]));
    if (!links.length) links = PORTAL_RELATED.filter(x => x[0] !== route);
    links = links.slice(0, 3);
    const extra = document.createElement('div');
    extra.className = 'article-extra';
    extra.innerHTML = '<div class="article-editor">责任编辑：林秋　版式：夜班　校对：郑维</div>' +
      '<div class="article-related"><b>相关阅读</b><ul>' +
      links.map(x => '<li>' + navLink(x[0], x[1]) + '</li>').join('') + '</ul></div>' +
      '<div class="article-tools"><a href="#" class="navlink js-print">打印本页</a><span>·</span>' +
      '<a href="#" class="navlink js-top">返回顶部</a></div>';
    container.insertBefore(extra, lastP);
  }

  const BLOG_COMMENTS = {
    '/blog/post/lastword': [
      ['老周', '2009-11-08 00:04', '清样我拿走了。你别等了。'],
      ['匿名', '2009-11-08 00:17', '明天还会出吗？'],
      ['桥头阿强', '2009-11-08 06:20', '南桥站那边昨晚有人等你。']
    ],
    '/blog/post/typesetting': [
      ['老周', '2009-10-28 23:12', '留白对了，字号再小一号。'],
      ['匿名', '2009-10-29 08:41', '第三段那个名字为什么空着？'],
      ['林秋', '2009-10-29 09:05', '名字不能错。等我确认。']
    ],
    '/blog/post/nightshift': [
      ['老周', '2009-11-08 00:12', '末班车我坐过。司机不说话，只点头。'],
      ['匿名', '2009-11-08 08:03', '南桥站不是早拆了吗？'],
      ['桥头阿强', '2009-11-08 09:40', '17 路还在跑。别问了。']
    ],
    '/blog/post/recipe-cabbage': [
      ['阿琴', '2009-10-19 12:40', '梅干菜要提前泡，不然发苦。'],
      ['匿名', '2009-10-19 20:11', '照做了，咸了。但下饭。']
    ],
    '/blog/post/booklist': [
      ['小顾', '2009-10-01 21:03', '《城市边缘》那本，图书馆三楼有。'],
      ['匿名', '2009-10-02 08:17', '书单收了。最后一本找不到。']
    ],
    '/blog/post/mother': [
      ['阿琴', '2009-10-13 19:44', '信留着就好。别烧。'],
      ['匿名', '2009-10-14 00:02', '我妈也不会用手机。']
    ],
    '/blog/post/typo': [
      ['老周', '2009-11-02 23:50', '错一个字，得赔一期。'],
      ['小顾', '2009-11-03 09:12', '铅字反过来，确实看不出来。']
    ],
    '/blog/post/march': [
      ['老周', '2009-03-12 00:20', '日子是死的，人是活的。'],
      ['匿名', '2009-03-12 10:05', '每年这一天，南桥站都特别安静。']
    ]
  };

  const BLOG_ORDER = [
    ['/blog/post/typesetting', '排版心得：讣告的留白'],
    ['/blog/post/nightshift', '夜班日记：最后一班'],
    ['/blog/post/film', '影评：雾中风景'],
    ['/blog/post/redpork', '红烧肉'],
    ['/blog/post/recipe-cabbage', '梅干菜烧肉'],
    ['/blog/post/booklist', '旧书单'],
    ['/blog/post/mother', '母亲的信'],
    ['/blog/post/typo', '排字间手记：错字'],
    ['/blog/post/notebook', '采访笔记：南桥站'],
    ['/blog/post/march', '三月十二'],
    ['/blog/post/lastword', '如果明天没有报纸']
  ];

  function applyBlogExtras(root, route) {
    if (!route.startsWith('/blog/post/')) return;
    const viewport = root;
    if (!viewport || $('.blog-comments', viewport)) return;
    const posts = $$('.blog-post', viewport);
    if (posts.length !== 1) return;
    const post = posts[0];
    let anchor = post;
    const idx = BLOG_ORDER.findIndex(x => x[0] === route);
    if (idx >= 0) {
      const prev = BLOG_ORDER[idx - 1], next = BLOG_ORDER[idx + 1];
      const nav = document.createElement('div');
      nav.className = 'post-nav';
      nav.innerHTML = (prev ? '<span class="pn">上一篇：' + navLink(prev[0], prev[1]) + '</span>' : '<span class="pn">已是第一篇</span>') +
        (next ? '<span class="pn">下一篇：' + navLink(next[0], next[1]) + '</span>' : '<span class="pn">已是最后一篇</span>');
      post.insertAdjacentElement('afterend', nav);
      anchor = nav;
    }
    const comments = BLOG_COMMENTS[route];
    if (!comments) return;
    const box = document.createElement('div');
    box.className = 'blog-comments';
    box.innerHTML = '<h3>评论（' + comments.length + '）</h3>' +
      comments.map(c => '<div class="comment"><div class="c-head"><b>' + c[0] + '</b><span>' + c[1] + '</span></div><p>' + c[2] + '</p></div>').join('') +
      '<div class="comment-form"><textarea rows="3" disabled placeholder="评论需经博主审核后显示。"></textarea><button type="button" disabled>提交评论</button></div>';
    anchor.insertAdjacentElement('afterend', box);
  }

  function ensureH1(root, title) {
    const viewport = root;
    if (!viewport) return;
    const siteEl = $('.site', viewport) || viewport;
    if (siteEl.querySelector('h1')) return;
    const h = document.createElement('h1');
    h.className = 'sr-only';
    h.textContent = title || document.title;
    siteEl.prepend(h);
  }

  function bindPage() {
    const viewport = $('#viewport');
    if (!viewport) return;

    $$('.navlink', viewport).forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if (a.dataset.route) navigate(a.dataset.route);
      });
    });
    $$('.js-print', viewport).forEach(a => a.addEventListener('click', (e) => {
      e.preventDefault();
      try { window.print(); } catch (err) { /* ignore */ }
    }));
    $$('.js-top', viewport).forEach(a => a.addEventListener('click', (e) => {
      e.preventDefault();
      viewport.scrollTop = 0;
    }));

    $$('.info', viewport).forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        learn(el.dataset.info);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          learn(el.dataset.info);
        }
      });
    });

    $$('[data-action]', viewport).forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        handleAction(el.dataset.action, el);
      });
    });

    $$('[data-route]', viewport).forEach(el => {
      if (el.classList.contains('navlink')) return;
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(el.dataset.route);
      });
    });

    $$('.pg', viewport).forEach(pg => {
      pg.setAttribute('role', 'button');
      pg.setAttribute('tabindex', '0');
      const unavailable = () => toast('该分页未包含在恢复备份中。');
      pg.addEventListener('click', unavailable);
      pg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unavailable(); } });
    });
    $$('.forum-toolbar .btn-old', viewport).filter(b => !b.dataset.action && !b.dataset.route).forEach(b => {
      b.addEventListener('click', () => {
        if (b.textContent.trim() === '刷新') renderRoute(state.route, true);
        else toast('恢复备份为只读，不能发布新内容。');
      });
    });
    $$('.gallery-tags span', viewport).forEach(tag => {
      tag.setAttribute('role', 'button'); tag.setAttribute('tabindex', '0');
      const filter = () => toast(tag.textContent.trim() === '全部' ? '当前显示本备份收录的全部照片。' : '该分类未收录其他照片。');
      tag.addEventListener('click', filter);
      tag.addEventListener('keydown', e => { if (e.key === 'Enter') filter(); });
    });
    $$('.search-hot span', viewport).forEach(tag => tag.addEventListener('click', () => {
      const input = $('#search-input');
      if (input) { input.value = tag.textContent.trim(); handleAction('search'); }
    }));
    const forumSearch = $('#forum-search');
    if (forumSearch) forumSearch.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const q = forumSearch.value.trim().toLowerCase();
      const rows = $$('.forum-table tr', viewport);
      let found = 0;
      rows.forEach((row, i) => {
        if (i === 0) return;
        const match = !q || row.textContent.toLowerCase().includes(q);
        row.style.display = match ? '' : 'none';
        if (match) found++;
      });
      toast(q ? '本页找到 ' + found + ' 条主题。' : '已显示本页全部主题。');
    });

    const rec = $('#recover-input');
    if (rec) rec.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); handleAction('recover'); } });
    const arc = $('#archive-input');
    if (arc) arc.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); handleAction('archive-search'); } });
    const si = $('#search-input');
    if (si) si.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); handleAction('search'); } });
    const au = $('#admin-user'), ap = $('#admin-pass');
    [au, ap].forEach(inp => { if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); handleAction('login'); } }); });
  }

  function handleAction(action, el) {
    if (action === 'recover') {
      const v = ($('#recover-input') || {}).value || '';
      const id = v.trim().toUpperCase().replace(/^NQ-?/, 'NQ-');
      if (id === 'NQ-1107') { learn('thread_real', true, '/forum'); navigate('/forum/recover?NQ-1107'); }
      else if (id === 'NQ-1108') { learn('thread_fake', true, '/forum/thread/1'); navigate('/forum/recover?NQ-1108'); }
      else { toast('没有这个主题编号'); sfx('error'); }
    } else if (action === 'archive-search') {
      const v = (($('#archive-input') || {}).value || '').trim();
      if (v.includes('2005-03-11')) { learn('date_real', true, '/bus'); navigate('/archive/2005-03-11'); }
      else if (v.includes('2005-03-18')) { learn('date_fake', true, '/company/projects'); navigate('/archive/2005-03-18'); }
      else if (/A-?17/i.test(v)) navigate(has('page3') ? '/archive/doc/A-17' : '/archive/report-full');
      else if (/B-?09|失踪/i.test(v)) navigate('/archive/missing');
      else if (/B-?10|人员/i.test(v)) navigate('/archive/personnel');
      else if (/B-?11|赵国强|寻人/i.test(v)) navigate('/archive/zhaoguoxiang');
      else { toast('没有找到相关卷宗'); sfx('error'); }
    } else if (action === 'login') {
      const u = (($('#admin-user') || {}).value || '').trim().toLowerCase();
      const p = (($('#admin-pass') || {}).value || '').trim();
      if (u === 'admin' && p === 'admin') {
        state.flags.honeypot = true; save();
        navigate('/admin/honeypot');
        toast('已登录：admin');
        return;
      }
      if ((u === 'zhengwei' || u === '郑维') && p === '0311') {
        if (!has('admin_user') || !has('employee_id')) {
          const err = $('#login-err');
          if (err) err.textContent = '用户名或密码错误。';
          sfx('error'); return;
        }
        state.flags.honeypot = false;
        const coreReady = ['victim_name', 'page3', 'pattern'].every(has);
        save();
        if (!coreReady) {
          navigate('/admin/pending');
          toast('已登录：郑维 · 清样待核');
          return;
        }
        learn('original', true);
        save();
        navigate('/last-edition');
        toast('已登录：郑维');
        return;
      }
      const err = $('#login-err');
      if (err) err.textContent = '用户名或密码错误。';
      sfx('error');
    } else if (action === 'search') {
      const q = (($('#search-input') || {}).value || '').trim();
      const box = $('#search-results');
      if (!box) return;
      if (!q) {
        box.innerHTML = '请输入关键词。';
        sfx('error');
        return;
      }
      const hits = [];
      const add = (r, t, d) => hits.push(`<div style="padding:8px 0;border-bottom:1px dotted #c8bda9"><a href="#" class="navlink" data-route="${r}">${t}</a><br><span style="font-size:10px;color:#8c8579">${d}</span></div>`);
      if (/赵国强|钢筋工/.test(q)) {
        add('/portal/classifieds', '分类广告 · 寻人：赵国强', '2009-11-07 · 家属征集线索');
        add('/portal/archive', '2005-03-12 旧刊 · 暂停施工与寻人启事', '报纸文字转录 · 第 1 版及第 2 版残片');
      }
      if (/马国强|马国栋|建设集团|南桥花园/.test(q)) {
        add('/portal/news', '南桥片区改造进入扫尾阶段', '2009-11-07 头版清样');
        add('/portal/oldtown', '南桥旧事：南桥三记', '2009-10-24 · 副刊');
        add('/portal/archive', '2005-03-12 旧刊 · 3 号楼暂停施工', '2005 年旧刊文字转录');
      }
      if (/郑维|zhengwei|总编/.test(q)) {
        add('/portal/obituaries', '林秋同志讣告', '网站资料 · 联系人郑维');
        add('/portal/about', '关于本报 · 值班表', '总编辑：郑维');
        add('/portal/notice', '停刊公告 · 2009 年 11 月值班表', '网站公告');
      }
      if (/赵敏|zhaomin/.test(q)) {
        add('/portal/archive', '旧刊寻人启事 · 联系人赵敏', '2005-03-12 · 第 2 版残片转录');
        add('/portal/classifieds', '分类广告 · 赵国强寻人', '2009-11-07');
      }
      if (/23:40|2340|末班/.test(q)) {
        add('/portal/news', '头版出行提示 · 17 路末班', '23:40 抵达南桥站终点');
        add('/portal/weather', '天气与大雾预警', '2009-11-07 · 23:40 后有雾');
        add('/portal/tv', '电视节目 · 法治在线', '23:40 · 南桥失踪案重播');
      }
      if (/2005-03-11|2005-03-12|3\s*月\s*1[12]|事故/.test(q)) {
        add('/portal/archive', '2005-03-12 旧刊 · 暂停施工与寻人启事', '涉及 3 月 11 日夜间施工');
        add('/portal/oldtown', '南桥旧事 · 楼', '2005 年南桥花园一期动工');
      }
      if (/林秋|linqiu/.test(q)) {
        add('/portal/obituaries', '林秋同志讣告', '2009-11-08 · 网站发布');
        add('/portal/obituaries/linqiu', '林秋同志生平', '网站发布稿及后台更正');
        add('/portal/notice', '停刊公告', '最后一版未签印');
        add('/portal/oldtown', '南桥旧事', '专栏主持：林秋');
        add('/portal/corrections', '更正与致歉', '网站后台修改记录');
      }
      if (!hits.length) {
        box.innerHTML = `没有找到“${escapeHtml(q)}”。这里不检索未刊稿、私人页面、其他机构档案或已删除内容。`;
      } else {
        box.innerHTML = `<div style="font-size:10px;color:#8c8579;margin-bottom:4px">找到 ${hits.length} 条结果</div>` + hits.join('');
        markLinkStates(box);
        $$('.navlink', box).forEach(a => a.addEventListener('click', e => {
          e.preventDefault();
          if (a.dataset.route) navigate(a.dataset.route);
        }));
      }
      sfx('click');
    } else if (action === 'sort') {
      openSort();
    } else if (action === 'compare') {
      openCompare();
    } else if (action === 'read-witness') {
      if (!has('zhaomin')) { toast('没有可读取的站内信。'); sfx('error'); return; }
      state.flags.read_witness_request = true;
      save();
      sfx('reveal');
      renderRoute(state.route, true);
      toast('已读证人请求：隐去赵敏与夜班工人身份');
    } else if (action === 'redact') {
      state.flags.redacted = true;
      learn('victim_name', true, '/archive/2005-03-11');
      save();
      toast('已恢复死者姓名：赵国强');
      sfx('stamp');
      setTimeout(() => renderRoute(state.route, true), 350);
    } else if (action === 'sign') {
      if (state.flags.honeypot) {
        toast('系统维护账号仅有查看权限，不能签版或撤版。');
        sfx('error');
        return;
      }
      const v = el.dataset.version;
      if (v === 'original' || v === 'witness') {
        const required = ['original', 'victim_name', 'page3', 'pattern'];
        const missing = required.filter(id => !has(id));
        if (missing.length) {
          toast('发稿核验未完成：' + missing.map(id => INFO_LABELS[id]).join('、'));
          sfx('error');
          return;
        }
        if (v === 'witness' && !state.flags.read_witness_request) {
          toast('尚未读取证人的匿名请求。');
          sfx('error');
          return;
        }
      }
      openSignConfirm(v);
    } else if (action === 'back') {
      tabGo(-1);
    }
  }

  /* ---------------- 排序交互 ---------------- */
  function openSort() {
    const rows = [
      { date: '2008-12-19', name: '陈静', item: '公交卡', place: '17 路末班车' },
      { date: '2006-03-11', name: '周小云', item: '红色雨伞', place: '南桥站' },
      { date: '2007-08-02', name: '李红', item: '黑色雨鞋', place: '17 路末班车' }
    ];
    let asc = false, solved = false;
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">LOST & FOUND</div>
      <h2>失物登记簿</h2>
      <p>按发现日期排列。点击表头切换顺序。</p>
      <table class="project-table">
        <thead><tr><th><button id="sort-date" class="btn-old" style="padding:2px 6px">发现日期 ↕</button></th><th>物品</th><th>地点</th><th>登记人</th></tr></thead>
        <tbody id="sort-body"></tbody>
      </table>
      <div id="sort-msg" class="scene-note" style="min-height:18px"></div>
      <div class="modal-actions"><button class="mbtn" id="sort-cancel">关闭</button></div>
    `);
    const body = $('#sort-body', wrap), msg = $('#sort-msg', wrap), dateBtn = $('#sort-date', wrap);
    function renderRows() {
      const list = rows.slice().sort((a, b) => asc ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
      if (body) body.innerHTML = list.map(r => `<tr><td>${r.date}</td><td>${r.item}</td><td>${r.place}</td><td>${r.name}</td></tr>`).join('');
    }
    renderRows();
    if (dateBtn) dateBtn.addEventListener('click', () => {
      asc = !asc;
      renderRows();
      sfx('click');
      if (msg) msg.textContent = '已按日期排序。';
      if (!solved && asc) { solved = true; learn('pattern', true); setTimeout(() => { closeModal(); renderRoute(state.route, true); }, 900); }
    });
    const cancel = $('#sort-cancel', wrap);
    if (cancel) cancel.addEventListener('click', closeModal);
  }

  /* ---------------- 照片背注 ---------------- */
  function openCompare() {
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">PHOTO REGISTER · LF-2006-0312</div>
      <h2>红伞照片与背注</h2>
      <p>照片与文字背注是两条材料：画面只证明伞的外观，刻字来自登记人的文字记录。</p>
      <div class="scene-photo"><img src="assets/red_umbrella_platform.jpg" alt="雾中候车亭旁的一把红伞"><div class="cap">失物登记附片 · 2006-03-12 · 不与其他机位照片叠合</div></div>
      <div class="doc doc-dossier" style="margin-top:10px;padding:14px">
        <b>原件背注（转录）</b>
        <p>“红伞一把，伞柄刻 L.Q.。南桥站候车亭拾得。附片后补入集团 2005 年相册，同册附当年 3 月工资表。”</p>
        <p style="color:#7d7662">刻字在照片中不可辨认，不能声称通过放大或照片重合看见。</p>
      </div>
      <div class="modal-actions"><button class="mbtn primary" id="compare-detail">记录照片与背注</button><button class="mbtn" id="compare-close">关闭</button></div>
    `);
    const detail = $('#compare-detail', wrap);
    if (detail) detail.addEventListener('click', () => {
      state.flags.umbrella_note_read = true;
      learn('red_umbrella', true, '/company/gallery/2005');
      save();
      setTimeout(() => { closeModal(); renderRoute(state.route, true); }, 700);
    });
    const close = $('#compare-close', wrap);
    if (close) close.addEventListener('click', () => { closeModal(); renderRoute(state.route, true); });
  }

  /* ---------------- 签版 ---------------- */
  function openSignConfirm(version) {
    const label = {
      original: '签发原稿',
      witness: '签发证人保护版',
      edited: '签发删改版',
      stop: '撤版'
    }[version] || '签版';
    const desc = {
      original: '保留实名附录，以完成核验的原稿签发。',
      witness: '保留事实与证据编号，按证人请求隐去可识别身份。',
      edited: '以郑维审定的删改版签发。',
      stop: '不签发任何版本，原稿与删改版均保留为未印清样。'
    }[version] || '';
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">SIGN OFF</div>
      <h2>${label}</h2>
      <p>${desc}</p>
      <p style="color:#a6492e">确认后不可撤销。</p>
      <div class="modal-actions">
        <button class="mbtn primary" id="sign-yes">${version === 'stop' ? '确认撤版' : '确认签版'}</button>
        <button class="mbtn" id="sign-no">再想想</button>
      </div>
    `);
    const yes = $('#sign-yes', wrap);
    const no = $('#sign-no', wrap);
    if (no) no.addEventListener('click', closeModal);
    if (yes) yes.addEventListener('click', () => {
      closeModal();
      printThenEnding(version);
    });
  }

  function printThenEnding(version) {
    sfx(version === 'stop' ? 'stamp' : 'print');
    const overlay = document.createElement('div');
    overlay.className = 'print-overlay';
    if (version === 'stop') {
      overlay.innerHTML = `
        <div class="print-sheet">
          <div style="text-align:center;font-family:var(--mono);font-size:8px;letter-spacing:.2em;color:#8c8579">LAST EDITION · NOT SIGNED</div>
          <h2>最后一版未签印</h2>
          <div class="pline"></div>
          <p>原稿、证人保护版与删改版均保留在后台。印刷机没有送纸，没有任何一篇文章以本次操作见报。</p>
          <p>清样状态：撤版保留　·　签发人：无　·　2009-11-07 23:59</p>
        </div>`;
    } else {
      const hasPour = has('pour_log');
      const hasPersonnel = has('personnel');
      const hasZhaomin = has('zhaomin');
      const evidenceNote = (hasPour || hasPersonnel)
        ? '、' + [hasPour ? '浇筑记录' : '', hasPersonnel ? '人员登记' : ''].filter(Boolean).join('与')
        : '';
      const copy = version === 'edited' ? {
        title: '林秋同志生平',
        lines: ['林秋同志，女，32 岁，本报夜班编辑。因长期抑郁，于 2009 年 11 月 7 日在印刷间自杀。本报深表哀悼。', '南桥站三名女性失踪案，经警方调查，均系离家出走，与南桥建设集团无关。']
      } : version === 'witness' ? {
        title: '地基下面 · 证人保护版',
        lines: ['本版依据 A-17、B-09' + evidenceNote + '，公开赵国强事故材料，并请求重启周小云、李红、陈静三起失踪案调查。三人的结局仍待查，不作推定。', '应来信人要求，家属写作“赵某”，夜班工人仅称“王某”。附录只列证据编号，不公开住址、联系方式与可识别家属的信息。']
      } : {
        title: '地基下面 · 原稿',
        lines: ['事故报告、夜班笔录' + evidenceNote + '显示：赵国强坠落后未获救援，现场继续浇筑。具体法律责任由司法机关认定。', '周小云、李红、陈静三案重启核查；现有材料不能证明三人的死因。' + (hasZhaomin ? '实名附录保留赵敏与夜班工人王某。' : '附录只列证据编号，不公开证人身份。')]
      };
      overlay.innerHTML = `
        <div class="print-sheet">
          <div style="text-align:center;font-family:var(--mono);font-size:8px;letter-spacing:.2em;color:#8c8579">YUANCHUAN EVENING NEWS · LAST EDITION</div>
          <h2>${copy.title}</h2>
          <div class="pline"></div>
          <p>${copy.lines[0]}</p><p>${copy.lines[1]}</p>
          <div class="pline"></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--mono);font-size:8px;color:#8c8579"><span>值班编辑：${version === 'edited' ? '郑维' : '林秋'}</span><span>2009-11-07 23:59</span></div>
        </div>`;
    }
    document.body.appendChild(overlay);
    setTimeout(() => {
      overlay.remove();
      const key = version === 'edited' ? 'complicity' : version === 'stop' ? 'silence' : version === 'witness' ? 'witness' : 'truth';
      showEnding(key);
    }, 3200);
  }

  const ENDINGS = {
    complicity: {
      title: '共谋',
      text: '你签了郑维的版本。\n网站继续运行。林秋被写成抑郁自杀，三名女性继续“离家出走”。\n第二天 23:59，讣告栏多了一条新的明日讣告：值班编辑，姓名是你。'
    },
    truth: {
      title: '真相',
      text: '你签了林秋的原稿。\n赵国强事故材料公开，郑维和马国强接受调查，三起失踪案重启核查。报道同时写明：三人的结局仍待查，不用猜测填补空白。\n网站当晚被关停。最后一页是郑维的留言：“你也会出现在明天的讣告里。”'
    },
    witness: {
      title: '证人',
      text: '你签了证人保护版。\n事故材料与三案复核请求公开，赵敏与夜班工人的身份从公开文本中隐去，三起失踪案重启核查。\n赵敏的新住址没有出现在网页上。她是否安全，不能由一张报纸保证。郑维只留下一句：“你还是签了。”'
    },
    silence: {
      title: '停刊',
      text: '你撤下待签任务，保留了最后一版清样。\n没有文章因这次操作印出。网站下线，三起失踪案仍写着“离家出走”，赵国强的事故材料仍未公开。\n最后一屏是 CMS 登录页：“值班编辑：无。”'
    }
  };

  const THANKS = {
    truth: {
      eyebrow: '真相 · 原稿签发',
      visitor: '访客 No.' + String(Math.floor(Math.random() * 90000) + 10000),
      title: '谢谢你，替她把稿子签了',
      body: [
        '郑维的回复你看到了。他的威胁不是空的。',
        '可那份稿子已经印出来了。赵国强的名字、A-17 的落款、3 月 11 日夜里继续浇筑的那几行——它们不再只停在 CMS 的清样夹里。',
        '网站当晚关停没关系。清样我留着。',
        '你是这十七年里第一个走进那家晚报备份的人。也是第一个，把那张没签的清样变成了印字的纸。',
        '替林秋谢你。'
      ],
      sign: '—— 那最后一版，终于见了报。',
      endrule: '沅川晚报 · 最后一版 · 2009-11-07'
    },
    witness: {
      eyebrow: '证人保护 · 隐名签发',
      visitor: '访客 No.' + String(Math.floor(Math.random() * 90000) + 10000),
      title: '谢谢你，留了他们的名字',
      body: [
        '赵敏没有留下新的地址。',
        '你签的那版清样，家属栏写的是"赵某"，夜班工人只标注"王某"。三起失踪案重启核查，可网页上没有能追到谁的字。',
        '她会不会安全，一张报纸保证不了。但至少，她不再必须用真名才能把话放出来。',
        '林秋在 CMS 里留的那句"名字不能错"，你替她改对了一半。',
        '替林秋，替那个不知道能不能收到消息的赵敏，谢你。'
      ],
      sign: '—— 名字藏起来了，可纸没丢。',
      endrule: '沅川晚报 · 最后一版 · 2009-11-07'
    },
    complicity: {
      eyebrow: '共谋 · 删改版签发',
      visitor: '访客 No.' + String(Math.floor(Math.random() * 90000) + 10000),
      title: '你安全了',
      body: [
        '郑维的版本印出来了。',
        '林秋被写成抑郁自杀，三个"离家出走"的名字继续挂在失踪人口栏目底下。网站还在跑。南桥建设集团的新闻还在首页第三版。',
        '你签的那一行字，换来了下一顿饭、下一个月的房租，还有下一份值班表上你还在的名字。',
        '第二天 23:59，讣告栏悄悄多了一条。值班编辑。姓名是你。',
        '替林秋说一句：她没怪你。只是那张清样，她不再替你续了。'
      ],
      sign: '—— 你安全了。只是明天的讣告上，是你的名字。',
      endrule: '沅川晚报 · 最后一版 · 2009-11-07'
    },
    silence: {
      eyebrow: '停刊 · 撤版',
      visitor: '访客 No.' + String(Math.floor(Math.random() * 90000) + 10000),
      title: '清样还躺在桌上',
      body: [
        '你点了撤版。',
        '印刷机没有送纸。那份清样还躺在 CMS 的待签文件夹里，原稿、证人版、删改版，全都原封不动。网站下线了。值班编辑栏写着：无。',
        '三起失踪案还是"离家出走"。赵国强的名字还是没出现在任何一张公开的纸上。',
        '林秋没有机会再写新的稿子。可你没有替任何人签一份让她闭嘴的。',
        '这也算一件事。'
      ],
      sign: '—— 没签，也是一种签。',
      endrule: '沅川晚报 · 最后一版 · 2009-11-07'
    }
  };

  function showEnding(key) {
    state.ending = key;
    save();
    const e = ENDINGS[key] || ENDINGS.silence;
    const t = THANKS[key] || THANKS.silence;
    const el = document.createElement('div');
    el.className = 'ending-screen';
    el.innerHTML = `
      <div class="ending-inner">
        <div class="ending-kicker">ENDING · ${escapeHtml(e.title)}</div>
        <div class="ending-title">${escapeHtml(e.title)}</div>
        <div class="ending-text">${escapeHtml(e.text)}</div>
        <div class="ending-actions">
          <button class="mbtn primary" data-ending="title">回到标题</button>
          <button class="mbtn" data-ending="restart">重新开始</button>
        </div>
      </div>
      <div class="thanks-card" data-thanks="${escapeHtml(key)}">
        <div class="thanks-paper" aria-hidden="true">
          <svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">
            <line x1="12" y1="14" x2="308" y2="14" stroke="#20201e" stroke-width="1.2"/>
            <line x1="12" y1="22" x2="308" y2="22" stroke="#20201e" stroke-width="0.6"/>
            <line x1="12" y1="32" x2="308" y2="32" stroke="#a6492e" stroke-width="1.4"/>
            <text x="160" y="54" font-family="SimSun,serif" font-size="11" text-anchor="middle" fill="#20201e" letter-spacing="4">YUANCHUAN EVENING NEWS</text>
            <line x1="12" y1="66" x2="308" y2="66" stroke="#20201e" stroke-width="0.5" stroke-dasharray="2 3"/>
            <text x="160" y="82" font-family="SimSun,serif" font-size="9" text-anchor="middle" fill="#7d3320">No.　　　 　最后一版　　　 2009-11-07</text>
            <line x1="12" y1="96" x2="308" y2="96" stroke="#20201e" stroke-width="1"/>
            <circle cx="48" cy="114" r="2.4" fill="#a6492e"/>
            <circle cx="160" cy="118" r="2.4" fill="#20201e"/>
            <circle cx="272" cy="114" r="2.4" fill="#a6492e"/>
            <line x1="12" y1="132" x2="308" y2="132" stroke="#20201e" stroke-width="0.4" stroke-dasharray="1 2"/>
          </svg>
        </div>
        <div class="thanks-eyebrow">${escapeHtml(t.eyebrow)}　·　${escapeHtml(t.visitor)}</div>
        <div class="thanks-title">${escapeHtml(t.title)}</div>
        <div class="thanks-body">${t.body.map(line => '<p>' + escapeHtml(line) + '</p>').join('')}</div>
        <div class="thanks-sign">${escapeHtml(t.sign)}</div>
        <div class="thanks-endrule">—— ${escapeHtml(t.endrule)} ——</div>
        <div class="thanks-actions">
          <button class="mbtn primary" data-thanks-support>替林秋把最后一版续上</button>
          <button class="mbtn" data-thanks-restart>重新开始</button>
          <button class="mbtn ghost" data-thanks-title>回到标题</button>
        </div>
      </div>`;
    document.body.appendChild(el);
    $$('[data-ending]', el).forEach(b => b.addEventListener('click', () => {
      if (b.dataset.ending === 'restart') { clearSaveAndReload(); }
      else { el.remove(); $('#game').classList.add('hidden'); $('#start-screen').classList.remove('hidden'); refreshStart(); }
    }));
    $$('[data-thanks-support]', el).forEach(b => b.addEventListener('click', () => {
      try { window.dispatchEvent(new CustomEvent('mingri:open-support')); } catch (e) {}
    }));
    $$('[data-thanks-restart]', el).forEach(b => b.addEventListener('click', () => clearSaveAndReload()));
    $$('[data-thanks-title]', el).forEach(b => b.addEventListener('click', () => {
      el.remove(); $('#game').classList.add('hidden'); $('#start-screen').classList.remove('hidden'); refreshStart();
    }));
    sfx('stamp');
    sfx('ending');
  }

  /* ---------------- 启动 / 继续 ---------------- */
  function refreshStart() {
    const cont = $('#btn-continue');
    const start = $('#btn-start');
    const endEl = $('#start-ending');
    const oldBtn = $('#btn-oldpaper');
    const sub = $('.start-sub');
    if (cont) cont.disabled = !hasSave() || !!state.ending;
    if (start) start.textContent = state.ending ? '重新开始' : hasSave() ? '新游戏' : '开始游戏';
    if (oldBtn) oldBtn.classList.toggle('hidden', !state.ending);
    if (sub) {
      if (!sub.dataset.base) sub.dataset.base = sub.innerHTML;
      const subs = {
        complicity: '网站还在运行。<br>明天的讣告上，是你的名字。',
        truth: '最后一版印出来了。<br>网站当晚关停。',
        witness: '证人保护版已签发。<br>公开文本隐去了证人身份。',
        silence: '最后一版没有印出来。<br>网站已下线。'
      };
      sub.innerHTML = (state.ending && subs[state.ending]) || sub.dataset.base;
    }
    if (endEl) {
      if (state.ending && ENDINGS[state.ending]) {
        endEl.classList.remove('hidden');
        endEl.innerHTML = `已通关：<b>${escapeHtml(ENDINGS[state.ending].title)}</b>　·　${state.ending === 'truth' ? '真相见报，代价留下。' : state.ending === 'witness' ? '证人身份已隐去，三案重启核查。' : state.ending === 'silence' ? '最后一版没有印出来。' : '你安全了，但真相被埋了。'}`;
      } else {
        endEl.classList.add('hidden');
      }
    }
  }

  function resetProgress() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* 隐私模式忽略 */ }
    state.info = [];
    state.sources = {};
    state.flags = {};
    state.ending = null;
    state.route = '/portal';
    state.visited = ['portal'];
    state.tabs = [];
    state.activeTabId = null;
    currentRendered = null;
    try { history.replaceState(null, '', '#/portal'); } catch (e) { location.hash = '#/portal'; }
    ensureTabs();
    renderRecords();
  }

  function startGame() {
    initAudio();
    ensureTabs();
    $('#start-screen').classList.add('hidden');
    $('#game').classList.remove('hidden');
    renderTabs();
    refreshStatus();
    const loading = $('#loading');
    if (loading) {
      loading.classList.remove('hidden');
      setTimeout(() => {
        loading.classList.add('hidden');
        const raw = location.hash ? parseHash() : (state.route || '/portal');
        navigate(raw);
      }, 1200);
    } else {
      navigate(parseHash() || state.route || '/portal');
    }
  }

  function applySettings() {
    document.body.classList.toggle('no-crt', !state.settings.crt);
    document.body.classList.toggle('no-motion', !state.settings.motion);
    document.documentElement.dataset.font = state.settings.font || 'normal';
    setMuted(muted);
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    load();
    applySettings();
    refreshStart();
    renderRecords();

    // 启动页按钮
    const startBtn = $('#btn-start');
    const contBtn = $('#btn-continue');
    const setBtn = $('#btn-settings');
    const aboutBtn = $('#btn-about');
    if (startBtn) startBtn.addEventListener('click', () => {
      if (state.ending) { clearSaveAndReload(); return; }
      showWarning(() => {
        if (hasSave()) {
          if (!confirm('开始新游戏将覆盖当前调查进度，确定继续吗？')) return;
          resetProgress();
        }
        startGame();
      });
    });
    if (contBtn) contBtn.addEventListener('click', () => { if (hasSave()) startGame(); });
    if (setBtn) setBtn.addEventListener('click', showSettings);
    if (aboutBtn) aboutBtn.addEventListener('click', showAbout);
    const oldBtn = $('#btn-oldpaper');
    if (oldBtn) oldBtn.addEventListener('click', () => {
      if (!state.ending || !ENDINGS[state.ending]) return;
      const e = ENDINGS[state.ending];
      openModal(`
        <button class="modal-close" aria-label="关闭">×</button>
        <div class="modal-kicker">LAST EDITION · 2009-11-07</div>
        <h2>${escapeHtml(e.title)}</h2>
        <p style="white-space:pre-line;line-height:2">${escapeHtml(e.text)}</p>
        <div class="modal-actions"><button class="mbtn" id="oldpaper-close">收起报纸</button></div>
      `);
      const c = $('#oldpaper-close');
      if (c) c.addEventListener('click', closeModal);
    });

    // 顶栏
    const back = $('#btn-back'), fwd = $('#btn-forward'), refresh = $('#btn-refresh');
    if (back) back.addEventListener('click', () => tabGo(-1));
    if (fwd) fwd.addEventListener('click', () => tabGo(1));
    if (refresh) refresh.addEventListener('click', () => {
      if (!state.route) return;
      sfx('click');
      const loading = $('#loading');
      if (loading) {
        loading.classList.remove('hidden');
        setTimeout(() => {
          loading.classList.add('hidden');
          renderRoute(state.route, true);
        }, 650);
      } else {
        renderRoute(state.route, true);
      }
    });
    const form = $('#address-form');
    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = ($('#address') || {}).value || '';
      navigate(v);
    });
    const bm = $('#btn-bookmarks');
    if (bm) bm.addEventListener('click', () => toggleBookmarks());
    const recordBtn = $('#btn-records');
    if (recordBtn) recordBtn.addEventListener('click', openDrawer);
    const drawerClose = $('#drawer-close');
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    const mute = $('#btn-mute');
    if (mute) mute.addEventListener('click', () => { initAudio(); setMuted(!muted); });

    const tabbar = $('#tabbar');
    if (tabbar) tabbar.addEventListener('click', e => {
      const close = e.target.closest('[data-close-tab]');
      if (close) { closeTab(close.dataset.closeTab); return; }
      const select = e.target.closest('[data-tab-id]');
      if (select) activateTab(select.dataset.tabId);
    });
    const sites = $('#btn-sites');
    if (sites) sites.addEventListener('click', toggleBookmarks);
    window.addEventListener('hashchange', () => {
      const r = parseHash();
      if (r === currentRendered) return;
      navigate(r);
    });
    window.addEventListener('beforeunload', () => {
      if (skipSaveOnUnload) return;
      rememberScroll();
      save();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeModal(); closeDrawer(); return; }
      if (e.key === 'Tab') {
        const ov = $('.overlay');
        if (!ov) return;
        const f = $$('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', ov)
          .filter(el => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.addEventListener('click', (e) => {
      const dd = $('#bookmarks-menu');
      if (dd && !dd.classList.contains('hidden') && !dd.contains(e.target) && !e.target.closest('#btn-bookmarks,#btn-sites')) {
        dd.classList.add('hidden');
      }
    });
  }

  function toggleBookmarks() {
    const dd = $('#bookmarks-menu');
    if (!dd) return;
    if (!dd.classList.contains('hidden')) { dd.classList.add('hidden'); return; }
    const items = [
      ['/portal', '沅川晚报', 'www.yuancheng-evening.com', 'portal'],
      ['/forum', '沅川论坛', 'bbs.yuancheng.cn', 'forum'],
      ['/blog', '夜班编辑室', 'blog.yuancheng.cn/linqiu', 'blog'],
      ['/bus', '南桥公交', 'www.nanqiao-bus.com', 'bus'],
      ['/company', '南桥建设集团', 'www.nanqiao-construction.com', 'company'],
      ['/archive', '市城建档案馆', 'archive.yuancheng.gov.cn', 'archive']
    ];
    dd.innerHTML = '<h4>收藏夹</h4>' + items.map(([r, n, u, site]) =>
      state.visited.includes(site)
        ? `<a href="#" data-bm-route="${r}">${n}<span class="dd-url">${u}</span></a>`
        : `<a class="locked">${n} · 未发现<span class="dd-url">${u}</span></a>`
    ).join('') + (has('admin_user') ? `<a href="#" data-bm-route="/admin">晚报 CMS<span class="dd-url">www.yuancheng-evening.com/admin</span></a>` : '<a class="locked">晚报 CMS · 需要权限<span class="dd-url">www.yuancheng-evening.com/admin</span></a>');
    dd.classList.remove('hidden');
    $$('[data-bm-route]', dd).forEach(a => a.addEventListener('click', (e) => {
      e.preventDefault();
      dd.classList.add('hidden');
      navigate(a.dataset.bmRoute);
    }));
  }

  document.addEventListener('DOMContentLoaded', init);
})();
