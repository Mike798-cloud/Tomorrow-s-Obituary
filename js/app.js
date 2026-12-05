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
    clips: [],
    ending: null,
    settings: { ...DEFAULT_SETTINGS },
    route: '/portal',
    visited: ['portal']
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

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const has = (id) => state.info.includes(id);

  /* ---------------- 存档 ---------------- */
  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const d = JSON.parse(raw);
      if (Array.isArray(d.info)) state.info = d.info;
      if (d.flags) state.flags = d.flags;
      if (Array.isArray(d.clips)) state.clips = d.clips;
      if (d.ending) state.ending = d.ending;
      if (d.settings) state.settings = { ...DEFAULT_SETTINGS, ...d.settings };
      if (d.route) state.route = d.route;
      if (Array.isArray(d.visited)) state.visited = d.visited;
      return true;
    } catch (e) { return false; }
  }

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        info: state.info, flags: state.flags, clips: state.clips,
        ending: state.ending, settings: state.settings, route: state.route,
        visited: state.visited
      }));
    } catch (e) { /* 隐私模式忽略 */ }
  }

  function hasSave() {
    return state.info.length > 0 || !!state.ending || state.clips.length > 0 || state.visited.length > 1;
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
    toast('记下：' + INFO_LABELS[id]);
    sfx('reveal');
    refreshStatus();
    if (!noRerender && !$('.overlay')) {
      setTimeout(() => {
        if (!state.route) return;
        renderRoute(state.route, true);
      }, 260);
    }
  }

  function refreshStatus() {
    const can = has('original');
    const stamp = $('#status-stamp');
    if (stamp) stamp.textContent = can ? '可签' : '本版待签';
    document.body.classList.toggle('can-sign', can);
    const cc = $('#clip-count');
    if (cc) cc.textContent = String(state.clips.length);
  }

  /* ---------------- 剪报 ---------------- */
  function clipCurrent() {
    const route = state.route;
    const title = (document.title || route).replace(' · 明日讣告', '');
    if (state.clips.some(c => c.route === route)) { toast('这一页已经剪过了'); return; }
    state.clips.unshift({ route, title });
    if (state.clips.length > 20) state.clips.pop();
    save();
    renderClips();
    toast('已剪入：' + title);
    sfx('click');
  }

  function renderClips() {
    const list = $('#clip-list');
    if (!list) return;
    if (!state.clips.length) {
      list.innerHTML = '<div class="clip-empty">还没有剪过东西。<br>读到想留的页面，可以存进来。</div>';
    } else {
      list.innerHTML = state.clips.map((c, i) =>
        `<div class="clip-item" data-clip-index="${i}"><b>${escapeHtml(c.title)}</b><span>${escapeHtml(fakeUrl(c.route))}</span></div>`
      ).join('');
      $$('.clip-item', list).forEach(el => el.addEventListener('click', () => {
        const c = state.clips[Number(el.dataset.clipIndex)];
        if (c) { closeDrawer(); navigate(c.route); }
      }));
    }
    const cc = $('#clip-count');
    if (cc) cc.textContent = String(state.clips.length);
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
      <p>点击页面里的链接、人物名、日期、编号。它们可能是隐藏页面的钥匙。地址栏、站内搜索、论坛恢复、CMS 登录，是四个可以试钥匙的地方。</p>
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
      <p style="margin-top:14px;font-size:10px;color:#8c8579">本作没有云端存档。清除浏览器数据会丢失进度。</p>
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
      if (confirm('确定清除存档？此操作不可撤销。')) {
        localStorage.removeItem(SAVE_KEY);
        state.info = []; state.flags = {}; state.clips = []; state.ending = null;
        location.hash = '';
        location.reload();
      }
    });
    if (close) close.addEventListener('click', closeModal);
  }

  /* ---------------- 抽屉 ---------------- */
  function openDrawer() {
    const d = $('#drawer');
    if (!d) return;
    d.classList.add('open');
    d.setAttribute('aria-hidden', 'false');
    renderClips();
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
      const b = $('#btn-clip');
      if (b) b.focus();
    }
  }

  /* ---------------- 路由 ---------------- */
  function parseHash() {
    const h = location.hash.replace(/^#/, '');
    return normalizeRoute(h || '/portal');
  }

  function navigate(route) {
    const r = normalizeRoute(route);
    renderRoute(r, false);
  }

  function renderRoute(route, fromHash) {
    const r = normalizeRoute(route);
    state.route = r;
    let page = PAGES[r];
    let isHidden = false;

    if (!page && HIDDEN[r]) {
      isHidden = true;
      page = HIDDEN[r];
      const req = page.requires || [];
      const missing = req.filter(x => !has(x));
      if (missing.length) {
        page = r === '/last-edition' ? PAGES['/403'] : PAGES['/404'];
      }
    }
    if (!page) page = PAGES['/404'];

    // 最后一版：没有原稿就给 403
    if (r === '/last-edition' && !has('original')) page = PAGES['/403'];

    const viewport = $('#viewport');
    if (!viewport) return;
    viewport.innerHTML = page.render(state);
    appendSiteFoot(r, page.site);
    appendSiteNav(page.site);
    ensureH1(page.title);
    $$('img', viewport).forEach(img => {
      img.loading = 'lazy';
      img.decoding = 'async';
    });
    $$('.info', viewport).forEach(el => {
      if (has(el.dataset.info)) el.classList.add('known');
    });
    document.title = page.title + ' · 明日讣告';
    currentRendered = r;
    if (page.site && !state.visited.includes(page.site)) state.visited.push(page.site);

    if (!fromHash && location.hash !== '#' + r) {
      try { location.hash = '#' + r; } catch (e) { /* ignore */ }
    }

    const addr = $('#address');
    if (addr) addr.value = fakeUrl(r);
    const surl = $('#status-url');
    if (surl) surl.textContent = fakeUrl(r);
    refreshStatus();
    bindPage();
    viewport.scrollTop = 0;
    try { viewport.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    save();
  }

  function appendSiteFoot(r, siteKey) {
    const viewport = $('#viewport');
    if (!viewport) return;
    const siteEl = $('.site', viewport);
    if (!siteEl) return;
    if (siteEl.matches('.site-last,.site-404,.site-403')) return;
    if (siteEl.querySelector('.portal-footer,.forum-foot,.site-foot,.admin-box')) return;
    const siteMeta = Object.values(SITE_MAP).find(s => s.site === siteKey);
    const name = siteMeta ? siteMeta.name : '沅川市';
    const foot = document.createElement('footer');
    foot.className = 'site-foot';
    const inner = document.createElement('div');
    inner.className = 'foot-inner';
    inner.textContent = '© 2009 ' + name + '　·　' + fakeUrl(r) + '　·　最佳浏览 1024×768';
    foot.appendChild(inner);
    siteEl.appendChild(foot);
  }

  function navLink(route, text) {
    return '<a class="navlink" data-route="' + route + '">' + text + '</a>';
  }

  function appendSiteNav(siteKey) {
    const viewport = $('#viewport');
    if (!viewport) return;
    if (siteKey === 'portal') {
      const mast = $('.portal-mast', viewport);
      if (!mast || $('.portal-nav', viewport)) return;
      const items = [
        ['/portal', '首页'], ['/portal/news', '本地新闻'], ['/portal/classifieds', '分类广告'],
        ['/portal/archive', '旧刊'], ['/portal/tv', '电视'], ['/portal/weather', '天气'],
        ['/forum', '论坛'], ['/bus', '公交']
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
    }
  }

  function ensureH1(title) {
    const viewport = $('#viewport');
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
        navigate(a.dataset.route);
      });
    });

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
          if (err) err.textContent = '需要先确认用户名和工号。去晚报讣告栏和工资表看看。';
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
        if (!has('original')) { toast('你还没有拿到原稿'); sfx('error'); return; }
        if (v === 'witness' && !has('zhaomin')) { toast('你还没有找到证人'); sfx('error'); return; }
      }
      openSignConfirm(v);
    } else if (action === 'back') {
      history.back();
    }
  }

  /* ---------------- 排序交互 ---------------- */
  function openSort() {
    const base = [
      { date: '2008-12-19', name: '陈静' },
      { date: '2006-03-11', name: '周小云' },
      { date: '2007-08-02', name: '李红' }
    ];
    sortItems = base.slice().sort(() => Math.random() - 0.5);
    sortOrder = [];
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">TIMELINE</div>
      <h2>整理三条失物的时间线</h2>
      <p>按失踪发生的先后顺序，依次点击三张卡片。</p>
      <div class="sort-grid" id="sort-grid">
        ${sortItems.map((it, i) => `<div class="sort-item" data-sort-index="${i}"><span>${it.date} · ${it.name}</span><span class="num">${i + 1}</span></div>`).join('')}
      </div>
      <div id="sort-msg" style="font-size:11px;color:#7d7662;min-height:18px"></div>
      <div class="modal-actions"><button class="mbtn" id="sort-cancel">取消</button></div>
    `);
    $$('.sort-item', wrap).forEach(el => {
      el.addEventListener('click', () => {
        if (el.classList.contains('picked')) return;
        const idx = Number(el.dataset.sortIndex);
        el.classList.add('picked');
        sortOrder.push(sortItems[idx]);
        const msg = $('#sort-msg', wrap);
        if (msg) msg.textContent = '已选 ' + sortOrder.length + ' / 3';
        sfx('click');
        if (sortOrder.length === 3) {
          const ok = sortOrder[0].date === '2006-03-11' && sortOrder[1].date === '2007-08-02' && sortOrder[2].date === '2008-12-19';
          if (ok) {
            if (msg) msg.textContent = '时间线扣上了。三个失踪夜，对应三个施工夜。';
            learn('pattern', true);
            setTimeout(() => { closeModal(); renderRoute(state.route, true); }, 1100);
          } else {
            if (msg) msg.textContent = '顺序不对。再试一次。';
            sfx('error');
            setTimeout(() => openSort(), 900);
          }
        }
      });
    });
    const cancel = $('#sort-cancel', wrap);
    if (cancel) cancel.addEventListener('click', closeModal);
  }

  /* ---------------- 照片比对 ---------------- */
  function openCompare() {
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">COMPARE</div>
      <h2>叠合两张照片</h2>
      <p>拖动滑杆，让工地远景与南桥站方向重合。看看背景里多了什么。</p>
      <div class="compare-wrap">
        <img src="assets/construction_site.jpg" alt="工地远景">
        <img src="assets/bus_stop.jpg" alt="南桥站方向" class="top" id="compare-top">
        <div class="ring" id="compare-ring"></div>
      </div>
      <div class="compare-controls"><span>工地</span><input id="compare-range" type="range" min="0" max="100" value="20"><span>南桥站</span></div>
      <div id="compare-msg" style="font-size:11px;color:#7d7662;min-height:18px;margin-top:6px">把滑杆推过中间。</div>
      <div class="modal-actions"><button class="mbtn" id="compare-close">关闭</button></div>
    `);
    const range = $('#compare-range', wrap);
    const top = $('#compare-top', wrap);
    const ring = $('#compare-ring', wrap);
    const msg = $('#compare-msg', wrap);
    if (range && top) {
      range.addEventListener('input', () => {
        const v = Number(range.value);
        top.style.opacity = String(v / 100);
        if (v > 50) {
          if (ring) ring.classList.add('show');
          if (msg) msg.textContent = '红圈里有一把红雨伞。伞柄上刻着 L.Q.。';
          if (!has('red_umbrella')) {
            learn('red_umbrella', true);
            toast('记下：红雨伞（相册照片里的红点）');
          }
        } else {
          if (ring) ring.classList.remove('show');
          if (msg) msg.textContent = '把滑杆推过中间。';
        }
      });
    }
    const close = $('#compare-close', wrap);
    if (close) close.addEventListener('click', () => { closeModal(); renderRoute(state.route, true); });
  }

  /* ---------------- 签版 ---------------- */
  function openSignConfirm(version) {
    const label = {
      original: '签原稿 · 出版',
      witness: '签原稿 · 隐去证人姓名',
      edited: '签删改版',
      stop: '停刊 · 删除最后一版'
    }[version] || '签版';
    const desc = {
      original: '真相见报。郑维、马国强会被调查。你的访问记录也会留在网站上。',
      witness: '真相见报，赵敏的名字被隐去。她可以安全离开。',
      edited: '网站继续运行。林秋被写成抑郁自杀，三名女性继续“离家出走”。',
      stop: '删除最后一版。网站下线，最后一版永远不会印出来。'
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
        <div style="display:flex;justify-content:space-between;font-family:var(--mono);font-size:8px;color:#8c8579"><span>值班编辑：你</span><span>2009-11-07 23:59</span></div>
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
        localStorage.removeItem(SAVE_KEY);
        location.hash = '';
        location.reload();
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
    if (start) start.textContent = state.ending ? '重新开始' : '开始游戏';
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

  /* ---------------- 顶栏自动隐藏 ---------------- */
  let barTimer = null;
  function showTopbar() {
    const game = $('#game');
    if (!game) return;
    game.classList.remove('bar-hidden');
    clearTimeout(barTimer);
    barTimer = setTimeout(() => {
      const ae = document.activeElement;
      if (ae && ae.closest && ae.closest('#topbar')) { showTopbar(); return; }
      $('#bookmarks-menu')?.classList.add('hidden');
      game.classList.add('bar-hidden');
    }, 3000);
  }
  function initTopbarAutoHide() {
    const game = $('#game');
    const bar = $('#topbar');
    if (!game) return;
    if (game.dataset.barInit) { showTopbar(); return; }
    game.dataset.barInit = '1';
    game.addEventListener('mousemove', (e) => { if (e.clientY <= 10) showTopbar(); });
    document.addEventListener('touchstart', (e) => {
      const t = e.touches && e.touches[0];
      if (t && t.clientY <= 48) showTopbar();
    }, { passive: true });
    if (bar) bar.addEventListener('mouseenter', showTopbar);
    showTopbar();
  }

  function startGame() {
    initAudio();
    $('#start-screen').classList.add('hidden');
    $('#game').classList.remove('hidden');
    initTopbarAutoHide();
    const loading = $('#loading');
    if (loading) {
      loading.classList.remove('hidden');
      setTimeout(() => {
        loading.classList.add('hidden');
        const raw = location.hash ? parseHash() : (state.route || '/portal');
        if (!location.hash) {
          try { history.replaceState(null, '', '#' + raw); } catch (e) { /* ignore */ }
        }
        renderRoute(raw, true);
      }, 1200);
    } else {
      renderRoute(parseHash() || state.route || '/portal', true);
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
    renderClips();

    // 启动页按钮
    const startBtn = $('#btn-start');
    const contBtn = $('#btn-continue');
    const setBtn = $('#btn-settings');
    const aboutBtn = $('#btn-about');
    if (startBtn) startBtn.addEventListener('click', () => {
      if (state.ending) { localStorage.removeItem(SAVE_KEY); location.hash = ''; location.reload(); return; }
      if (state.info.length || state.clips.length) {
        showWarning(() => startGame());
      } else {
        showWarning(() => startGame());
      }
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
    if (back) back.addEventListener('click', () => history.back());
    if (fwd) fwd.addEventListener('click', () => history.forward());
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
    const clipBtn = $('#btn-clip');
    if (clipBtn) clipBtn.addEventListener('click', openDrawer);
    const drawerClose = $('#drawer-close');
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    const clipCurrentBtn = $('#clip-current');
    if (clipCurrentBtn) clipCurrentBtn.addEventListener('click', clipCurrent);
    const mute = $('#btn-mute');
    if (mute) mute.addEventListener('click', () => { initAudio(); setMuted(!muted); });

    window.addEventListener('hashchange', () => {
      const r = parseHash();
      if (r === currentRendered) return;
      renderRoute(r, true);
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
      if (dd && !dd.classList.contains('hidden') && !dd.contains(e.target) && e.target.id !== 'btn-bookmarks') {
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
