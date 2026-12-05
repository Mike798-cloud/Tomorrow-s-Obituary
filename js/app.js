/* 明日讣告 · 应用逻辑
   纯静态、无框架；信息即钥匙；无时间系统。
*/
(() => {
  'use strict';

  const SAVE_KEY = 'mingri-obituary-save-v2';
  const DEFAULT_SETTINGS = { volume: 0.6, crt: true, motion: true, font: 'normal' };

  const state = {
    info: [],
    flags: {},
    ending: null,
    settings: { ...DEFAULT_SETTINGS },
    route: '/portal',
    visited: ['portal'],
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
      if (d.flags) state.flags = d.flags;
      if (d.ending) state.ending = d.ending;
      if (d.settings) state.settings = { ...DEFAULT_SETTINGS, ...d.settings };
      if (d.route) state.route = normalizeRoute(d.route);
      if (Array.isArray(d.visited)) state.visited = d.visited;
      restoreTabs(d.tabs, d.activeTabId, state.route || '/portal');
      return true;
    } catch (e) { ensureTabs(); return false; }
  }

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        info: state.info, flags: state.flags,
        ending: state.ending, settings: state.settings, route: state.route,
        visited: state.visited, tabs: state.tabs, activeTabId: state.activeTabId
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
      '/portal/archive': 'www.yuancheng-evening.com/archive/2005-03-11',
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
      '/forum/thread/1': 'bbs.yuancheng.cn/thread/NQ-1107',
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

  function learn(id, noRerender = false) {
    if (!id || !INFO_LABELS[id] || has(id)) return;
    state.info.push(id);
    save();
    $$('.info[data-info="' + id + '"]').forEach(n => n.classList.add('known'));
    toast('已记录信息：' + INFO_LABELS[id]);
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

  /* ---------------- 调查记录 ---------------- */
  function renderRecords() {
    const list = $('#record-list');
    if (!list) return;
    if (!state.info.length) {
      list.innerHTML = '<div class="record-empty">还没有调查记录。<br>点击网页中的信息，记录会自动出现在这里。</div>';
    } else {
      list.innerHTML = state.info.map((id, index) => {
        const source = INFO_SOURCES[id] || ['/portal', '来源页面'];
        return '<button type="button" class="record-item" data-record-route="' + source[0] + '">' +
          '<span class="record-order">' + String(index + 1).padStart(2, '0') + '</span>' +
          '<span class="record-copy"><b>' + escapeHtml(INFO_LABELS[id]) + '</b>' +
          '<small>' + escapeHtml(source[1]) + '</small><code>' + escapeHtml(fakeUrl(source[0])) + '</code></span>' +
          '<span class="record-open" aria-hidden="true">↗</span></button>';
      }).join('');
      $$('.record-item', list).forEach(el => el.addEventListener('click', () => {
        closeDrawer();
        navigate(el.dataset.recordRoute);
      }));
    }
    const count = $('#record-count');
    if (count) count.textContent = String(state.info.length);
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
      <p>这不是一个关于找出凶手的故事，而是一个关于“要不要把最后一版印出来”的故事。</p>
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
    const r = normalizeRoute(route);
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
    crumb.innerHTML = '<a href="#/company">南桥建设集团</a> / <span>' + name + '</span>';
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
      facts.innerHTML = '<div><b>集团简介</b><p>南桥建设集团成立于 1988 年，承担南桥片区旧城改造与安置房建设，累计完成建筑面积 42 万平方米。</p></div>' +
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

    if (!page && HIDDEN[r]) {
      page = HIDDEN[r];
      const req = page.requires || [];
      const missing = req.filter(x => !has(x));
      if (missing.length) page = r === '/last-edition' ? PAGES['/403'] : PAGES['/404'];
    }
    if (!page) page = PAGES['/404'];
    if (r === '/last-edition' && !has('original')) page = PAGES['/403'];

    viewport.innerHTML = composeSiteHtml(r, page).innerHTML;
    $$('img', viewport).forEach(img => {
      img.loading = 'lazy';
      img.decoding = 'async';
    });
    $$('.info', viewport).forEach(el => {
      if (has(el.dataset.info)) el.classList.add('known');
    });
    document.title = page.title + ' · 明日讣告';
    currentRendered = r;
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
      ['馆藏专题', [['/archive/missing', '失踪人口卷宗'], ['/archive/case-closed', '结案卷宗'], ['/archive/evidence-list', '物证清单'], ['/archive/case-timeline', '全案时间线']]],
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
      if (id === 'NQ-1107') navigate('/forum/recover?NQ-1107');
      else if (id === 'NQ-1108') navigate('/forum/recover?NQ-1108');
      else { toast('没有这个主题编号'); sfx('error'); }
    } else if (action === 'archive-search') {
      const v = (($('#archive-input') || {}).value || '').trim();
      if (v.includes('2005-03-11')) navigate('/archive/2005-03-11');
      else if (v.includes('2005-03-18')) navigate('/archive/2005-03-18');
      else if (/A-?17/i.test(v)) navigate('/archive/doc/A-17');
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
      const add = (r, t, d) => hits.push(`<div style="padding:8px 0;border-bottom:1px dotted #c8bda9"><a href="#${r}" style="color:#1a3f8f">${t}</a><br><span style="font-size:10px;color:#8c8579">${d}</span></div>`);
      if (/赵国强|0311|钢筋工/.test(q)) {
        add('/portal/classifieds', '分类广告 · 寻人：赵国强', '2005 年 3 月 12 日，南桥工地');
        add('/company/staff', '2005 年 3 月员工工资表', '需要先确认合影里的红雨伞');
        add('/archive/doc/A-17', '案卷 A-17 · 第 3 页', '消防验收记录');
        add('/archive/personnel', '2005 年 3 月工地人员登记（B-10）', '夜班应到 11 人，实到 10 人');
        add('/archive/zhaoguoxiang', '赵国强寻人记录（B-11）', '赵敏，2005—2026');
      }
      if (/马国强|马国栋|建设集团/.test(q)) {
        add('/company/projects', '南桥花园一期 · 项目大事记', '2005 年 3 月奠基');
        add('/company/projects/3', '3 号楼工程日志', '2005-03-11 混凝土浇筑');
        add('/company/bid', '3 号楼地基加固工程招标', '2005-03-11 夜间施工');
        add('/company/news', '集团新闻', '2005—2009');
        add('/company/statement', '关于网络不实信息的声明', '2009-11-06 · “夜间消防演练”');
        add('/company/safety', '3 号楼消防整改回执', '整改完成：2005-03-13');
        add('/company/brochure', '南桥花园一期宣传册', '2009 · “安全生产零事故”');
        add('/company/internal-memo', '内部备忘录汇编（4 份）', '2005—2009 · 统一口径');
      }
      if (/郑维|zhengwei|总编/.test(q)) {
        add('/portal/obituaries', '林秋同志讣告', '家属：郑维（单位同事）');
        add('/admin', '晚报 CMS · 值班编辑登录', '需要用户名与工号');
        add('/company/speech', '董事长致辞', '2009 年 11 月修订');
        add('/portal/meeting', '编前会记录', '2009-11-07 22:10 · 内部资料');
      }
      if (/赵敏|zhaomin/.test(q)) {
        add('/portal/letters', '读者来信 · 赵', '2009-11-05 · “他叫赵国强，是我哥”');
        add('/blog/guestbook', '留言本 · 赵敏的留言', '2009-11-05');
        add('/forum/user/zhaomin', '用户资料：赵敏', '需要先在留言本里点开她的名字');
        add('/forum/thread/4', '有人认识赵敏吗', '她每年三月十二都来站台');
        add('/portal/letters/zhaomin', '赵敏来信（全文）', '2009-11-05 · “我只要他的名字”');
        add('/forum/thread/7', '17 号楼住户联名信', '2009-11-06 · 23 户签字');
      }
      if (/23:40|2340|末班/.test(q)) {
        add('/bus', '17 路末班车时刻表', '南桥站终点，通常无人下车');
        add('/forum/thread/2', '17 路末班车到底几点', '论坛讨论');
        add('/weather?t=2340', '23:40 雾警记录', '需要先记住末班车时间');
      }
      if (/2005-03-11|3\s*月\s*11|事故/.test(q)) {
        add('/archive/2005-03-11', '2005-03-11 事故调查报告', '需要准确的日期');
        add('/portal/archive', '2005-03-11 旧刊', '第 1 版扫描件');
        add('/forum/thread/5', '2005 年 3 月 11 日那晚谁在工地', '论坛旧帖');
        add('/portal/feature/17', '未刊稿：十七号楼的裂缝', '2009-11-06');
        add('/archive/report-full', '事故调查报告（全文）', '案卷 A-17');
        add('/archive/personnel', '工地人员登记（B-10）', '2005 年 3 月');
        add('/archive/dossier-2005', '2005 年 3 月档案汇编', '消防验收、门卫、送料单');
        add('/bus/notice-2005', '2005-03-11 停运通知', '南桥站，雾，23:40');
        add('/portal/feature/17/2', '未刊稿：十七号楼的裂缝（下）', '林秋遗稿');
      }
      if (/A-?17/i.test(q)) {
        add('/archive/doc/A-17', '案卷 A-17 · 第 3 页', '需要先在事故报告里恢复涂黑');
        add('/archive/map', '馆藏地图 · A 区', '城市建设卷宗');
      }
      if (/林秋|linqiu/.test(q)) {
        add('/blog', '夜班编辑室', '林秋的个人博客');
        add('/blog/post/nightshift', '夜班日记：最后一班', '2009-11-07 23:58');
        add('/portal/obituaries', '林秋同志讣告', '2009-11-08');
        add('/forum/recover', '主题恢复申请', '需要删除帖编号');
        add('/portal/feature/17', '未刊稿：十七号楼的裂缝', '林秋遗稿');
        add('/portal/notice', '停刊公告', '2009-11-08');
        add('/blog/post/mother', '母亲的信', '2009-10-12');
        add('/blog/post/notebook', '采访笔记：南桥站', '2009-10-30 · 未整理');
        add('/portal/meeting', '编前会记录', '2009-11-07 22:10');
        add('/portal/aftermath', '停刊之后（2009—2026）', '域名、备份与最后一版');
        add('/archive/audio-transcript', '印刷间录音整理', '2009-11-07 23:12—23:59');
        add('/portal/letters/teacher', '代笔老师的来信', '2009-11-10 · 林秋的母亲');
        add('/portal/letters/worker', '夜班工人的匿名信', '2009-11-06 · “开大机器声音”');
        add('/company/delivery', '南桥花园一期交付公告', '2009-11-08 · 17 号楼另行审核');
        add('/archive/evidence-list', '南桥站系列案 · 物证清单', '红伞、雨鞋、公交卡、保温桶');
        add('/archive/case-timeline', '全案时间线（1987—2026）', '据公开报道与卷宗整理');
      }
      if (!hits.length) {
        box.innerHTML = `没有找到“${escapeHtml(q)}”。回响搜索只索引公开页面，已删除的内容不会出现在这里。`;
      } else {
        box.innerHTML = `<div style="font-size:10px;color:#8c8579;margin-bottom:4px">找到 ${hits.length} 条结果</div>` + hits.join('');
      }
      sfx('click');
    } else if (action === 'sort') {
      openSort();
    } else if (action === 'compare') {
      openCompare();
    } else if (action === 'redact') {
      state.flags.redacted = true;
      learn('victim_name', true);
      learn('page3', true);
      save();
      toast('第 3 页：消防验收记录');
      sfx('stamp');
      setTimeout(() => renderRoute(state.route, true), 350);
    } else if (action === 'sign') {
      const v = el.dataset.version;
      if (v === 'original' || v === 'witness') {
        if (!has('original')) { toast('当前版本不可签发。'); sfx('error'); return; }
        if (v === 'witness' && !has('zhaomin')) { toast('证人信息缺失。'); sfx('error'); return; }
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

  /* ---------------- 照片比对 ---------------- */
  function openCompare() {
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">IMAGE COMPARE</div>
      <h2>图片对比</h2>
      <p>拖动滑块查看两张照片的重合位置。</p>
      <div class="compare-wrap">
        <img src="assets/portal_site_2009.jpg" alt="工地远景">
        <img src="assets/red_umbrella_platform.jpg" alt="南桥站方向" class="top" id="compare-top">
      </div>
      <div class="compare-controls"><span>工地</span><input id="compare-range" type="range" min="0" max="100" value="20"><span>南桥站</span></div>
      <div id="compare-msg" class="scene-note" style="min-height:18px;margin-top:6px">拖动滑块查看重合位置。</div>
      <div style="margin-top:8px"><button class="mbtn" id="compare-detail" style="display:none">查看细节</button></div>
      <div class="modal-actions"><button class="mbtn" id="compare-close">关闭</button></div>
    `);
    const range = $('#compare-range', wrap);
    const top = $('#compare-top', wrap);
    const detail = $('#compare-detail', wrap);
    const msg = $('#compare-msg', wrap);
    if (range && top) {
      range.addEventListener('input', () => {
        const v = Number(range.value);
        top.style.opacity = String(v / 100);
        if (detail) detail.style.display = v > 50 ? '' : 'none';
        if (msg) msg.textContent = v > 50 ? '两张照片的重合位置已显示。' : '拖动滑块查看重合位置。';
      });
    }
    if (detail) detail.addEventListener('click', () => {
      if (!has('red_umbrella')) {
        learn('red_umbrella', true);
        toast('已记录信息：红雨伞');
        sfx('reveal');
        setTimeout(() => { closeModal(); renderRoute(state.route, true); }, 1200);
      } else {
        toast('已记录信息：红雨伞');
      }
    });
    const close = $('#compare-close', wrap);
    if (close) close.addEventListener('click', () => { closeModal(); renderRoute(state.route, true); });
  }

  /* ---------------- 签版 ---------------- */
  function openSignConfirm(version) {
    const label = {
      original: '签发原稿',
      witness: '签发原稿 · 证人匿名',
      edited: '签发删改版',
      stop: '撤版'
    }[version] || '签版';
    const desc = {
      original: '以当前版本签发，明早见报。',
      witness: '以当前版本签发，证人姓名以化名见报。',
      edited: '以删改版签发。',
      stop: '撤下最后一版，不再签发。'
    }[version] || '';
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">SIGN OFF</div>
      <h2>${label}</h2>
      <p>${desc}</p>
      <p style="color:#a6492e">签版不可撤销。</p>
      <div class="modal-actions">
        <button class="mbtn primary" id="sign-yes">确认签版</button>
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
    sfx('print');
    const overlay = document.createElement('div');
    overlay.className = 'print-overlay';
    overlay.innerHTML = `
      <div class="print-sheet">
        <div style="text-align:center;font-family:var(--mono);font-size:8px;letter-spacing:.2em;color:#8c8579">YUANCHUAN EVENING NEWS · LAST EDITION</div>
        <h2>${version === 'edited' ? '林秋同志生平' : '地基下面'}</h2>
        <div class="pline"></div>
        <p>${version === 'edited' ? '林秋同志，女，32 岁，本报夜班编辑。因长期抑郁，于 2009 年 11 月 7 日在印刷间自杀。本报深表哀悼。' : '2005 年 3 月 11 日，南桥花园一期工地，钢筋工赵国强死在 3 号楼地基里。工地负责人马国强连夜浇筑混凝土，把尸体埋进地基。'}</p>
        <p>${version === 'edited' ? '南桥站三名女性失踪案，经警方调查，均系离家出走，与南桥建设集团无关。' : '2006—2008 年，三名在工地工作的女性——周小云、李红、陈静——先后发现异常，在南桥站失踪。警方以“离家出走”结案。'}</p>
        <div class="pline"></div>
        <div style="display:flex;justify-content:space-between;font-family:var(--mono);font-size:8px;color:#8c8579"><span>值班编辑：${version === 'edited' ? '郑维' : '林秋'}</span><span>2009-11-07 23:59</span></div>
      </div>`;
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
      text: '你签了林秋的原稿。\n案子见报。郑维和马国强被调查，三家家属收到迟到的道歉。\n网站当晚被关停。最后一页是郑维的留言：“你也会出现在明天的讣告里。”'
    },
    witness: {
      title: '证人',
      text: '你签了隐去赵敏姓名的版本。\n真相见报，赵敏安全离开沅川。\n郑维在留言里只写了一句话：“你还是签了。”'
    },
    silence: {
      title: '停刊',
      text: '你删除了最后一版。\n网站下线，最后一版永远没有印出来。三个女人仍然“离家出走”，郑维仍然“德高望重”。\n最后一屏是 CMS 登录页：“值班编辑：无。”'
    }
  };

  function showEnding(key) {
    state.ending = key;
    save();
    const e = ENDINGS[key] || ENDINGS.silence;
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
      </div>`;
    document.body.appendChild(el);
    $$('[data-ending]', el).forEach(b => b.addEventListener('click', () => {
      if (b.dataset.ending === 'restart') {
        clearSaveAndReload();
      } else {
        el.remove();
        $('#game').classList.add('hidden');
        $('#start-screen').classList.remove('hidden');
        refreshStart();
      }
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
        witness: '真相见报。<br>她安全离开了沅川。',
        silence: '最后一版没有印出来。<br>网站已下线。'
      };
      sub.innerHTML = (state.ending && subs[state.ending]) || sub.dataset.base;
    }
    if (endEl) {
      if (state.ending && ENDINGS[state.ending]) {
        endEl.classList.remove('hidden');
        endEl.innerHTML = `已通关：<b>${escapeHtml(ENDINGS[state.ending].title)}</b>　·　${state.ending === 'truth' ? '真相见报，代价留下。' : state.ending === 'witness' ? '证人安全，真相见报。' : state.ending === 'silence' ? '最后一版没有印出来。' : '你安全了，但真相被埋了。'}`;
      } else {
        endEl.classList.add('hidden');
      }
    }
  }

  function resetProgress() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* 隐私模式忽略 */ }
    state.info = [];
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
