// 开发门禁：静态检查渲染、引用、多来源、搜索范围、核心证据与已删除 UI。运行：node verify.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = __dirname;
const data = fs.readFileSync(path.join(root, 'js/data.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(data + ';globalThis.__D={PAGES,HIDDEN,INFO_LABELS,INFO_SOURCES};', ctx);
const { PAGES, HIDDEN, INFO_LABELS, INFO_SOURCES } = ctx.__D;
const pages = { ...PAGES, ...HIDDEN };
const routes = Object.keys(pages);
const allInfo = Object.keys(INFO_LABELS);
const states = [
  { info: [], flags: {}, ending: null, settings: {} },
  { info: allInfo, flags: { redacted: true, read_witness_request: true }, ending: 'truth', settings: {} }
];
const renderErrors = [];
const clueRoutes = {};
Object.entries(pages).forEach(([route, page]) => {
  states.forEach((state, index) => {
    try {
      const output = page.render(state);
      if (typeof output !== 'string' || output.trim().length < 20) renderErrors.push(route + ': empty state ' + index);
      if (index === 1) [...output.matchAll(/data-info="([^"]+)"/g)].forEach(m => {
        if (!clueRoutes[m[1]]) clueRoutes[m[1]] = new Set();
        clueRoutes[m[1]].add(route);
      });
    } catch (e) { renderErrors.push(route + ' state ' + index + ': ' + e.message); }
  });
});
const inlineW = (data.match(/max-width:\s*\d+px/g) || []).length;
const inlineF = (data.match(/font-size:\s*\d+px/g) || []).length;
const imgs = [...data.matchAll(/assets\/([\w.-]+\.jpg)/g)].map(m => m[1]);
const uniq = [...new Set(imgs)];
const missing = uniq.filter(f => !fs.existsSync(path.join(root, 'assets', f)));
const counts = {};
imgs.forEach(f => { counts[f] = (counts[f] || 0) + 1; });
const links = [...data.matchAll(/L\('([^']+)'/g)].map(m => m[1]);
const missingLinks = [...new Set(links)].filter(r => !routes.includes(r));
const reuse = Object.entries(counts).filter(([, v]) => v > 2).map(([k, v]) => k + ':' + v);
const clueMarkup = [...data.matchAll(/\bI\('([^']+)'/g)].map(m => m[1]);
const unknownClues = clueMarkup.filter(id => !INFO_LABELS[id]);
const missingAcquisition = allInfo.filter(id => !clueMarkup.includes(id) && !app.includes("learn('" + id + "'"));
const missingSources = allInfo.filter(id => !INFO_SOURCES[id]);
const badSources = Object.entries(INFO_SOURCES).filter(([id, source]) =>
  !INFO_LABELS[id] || !Array.isArray(source) || !pages[source[0]]
).map(([id]) => id);
const sourceTargets = { employee_id: 3, page3: 3, pattern: 2, red_umbrella: 2 };
const insufficientSources = Object.entries(sourceTargets).filter(([id, n]) => !clueRoutes[id] || clueRoutes[id].size < n)
  .map(([id, n]) => id + ':' + (clueRoutes[id] ? clueRoutes[id].size : 0) + '/' + n);
const removedUi = /btn-clip|clip-list|drawer-save|state\.clips|剪报/.test(html + app + css);
const sites = ['portal', 'forum', 'blog', 'bus', 'company', 'archive'];
const missingFrames = sites.filter(site => !css.includes('.site-frame-' + site));
const banned = ['二十一年', '需要先', '你记得', '连续输错三次', '成立于 1988', '两张照片的重合',
  '2005-03-11 旧刊', '见报版', '次日见报', '安全离开沅川'];
const bannedFound = banned.filter(x => (data + app).includes(x));
const searchStart = app.indexOf("} else if (action === 'search')");
const searchEnd = app.indexOf("} else if (action === 'sort')", searchStart);
const searchCode = app.slice(searchStart, searchEnd);
const searchLinks = [...searchCode.matchAll(/\badd\('([^']+)'/g)].map(m => m[1]);
const searchScopeErrors = searchLinks.filter(r => !r.startsWith('/portal'));
const logicErrors = [];
if (HIDDEN['/company/staff'].requires.includes('red_umbrella')) logicErrors.push('staff still unlocked by umbrella');
if (!HIDDEN['/blog/post/0311'].requires.includes('thread_real')) logicErrors.push('draft not tied to restored thread');
if (!app.includes("const required = ['original', 'victim_name', 'page3', 'pattern']")) logicErrors.push('core evidence gate missing');
if (!app.includes('read_witness_request')) logicErrors.push('witness request gate missing');
if (!app.includes('sources: state.sources')) logicErrors.push('multi-source save missing');
if (/data-action="sign"/.test(HIDDEN['/admin/honeypot'].render(states[0]))) logicErrors.push('default admin can sign');
const maintenanceLast = HIDDEN['/last-edition'].render({ ...states[1], flags: { ...states[1].flags, honeypot: true } });
if (/data-action="sign"/.test(maintenanceLast) || !app.includes('if (state.flags.honeypot)')) logicErrors.push('maintenance read-only gate bypass');
if (!app.includes('state.flags.honeypot = false;')) logicErrors.push('editor login does not clear maintenance mode');
if ((data + app).includes('赵敏改称“赵某”') || (data + app).includes('赵敏写作“赵某”')) logicErrors.push('witness public copy exposes real name');
if (!data.includes('家属改称“赵某”') || !app.includes('家属写作“赵某”')) logicErrors.push('witness anonymized copy missing');
if (!PAGES['/portal/archive'].title.includes('2005-03-12')) logicErrors.push('old edition date regressed');
if (!PAGES['/portal/obituaries'].render(states[0]).includes('网站发布')) logicErrors.push('unprinted obituary described as print');
console.log('routes', routes.length, 'hidden', Object.keys(HIDDEN).length, '| states', states.length, '| render errors', renderErrors.length);
console.log('inline max-width', inlineW, '| inline font px', inlineF);
console.log('images', uniq.length, '| missing', missing.length, '| links', new Set(links).size, '| missing links', missingLinks.length);
console.log('records', allInfo.length, '| acquisition missing', missingAcquisition.length, '| source errors', missingSources.length + badSources.length);
console.log('multi-source targets', Object.keys(sourceTargets).length, '| insufficient', insufficientSources.length ? insufficientSources.join(', ') : 'none');
console.log('search results', searchLinks.length, '| outside newspaper', searchScopeErrors.length);
console.log('site frames', sites.length - missingFrames.length + '/' + sites.length, '| removed UI found', removedUi);
console.log('content/logic regressions', bannedFound.length + logicErrors.length);
console.log('reuse >2', reuse.length ? reuse.join(', ') : 'none');
if (renderErrors.length) console.log(renderErrors.join('\n'));
if (bannedFound.length) console.log('banned:', bannedFound.join(', '));
if (logicErrors.length) console.log(logicErrors.join('\n'));
const fail = inlineW || inlineF || missing.length || missingLinks.length || renderErrors.length ||
  missingSources.length || badSources.length || missingAcquisition.length || unknownClues.length || removedUi ||
  missingFrames.length || insufficientSources.length || searchScopeErrors.length || bannedFound.length || logicErrors.length;
console.log(fail ? 'FAIL' : 'PASS');
process.exitCode = fail ? 1 : 0;
