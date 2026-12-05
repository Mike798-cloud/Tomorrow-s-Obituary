// 开发门禁：静态检查渲染、引用、调查记录、资源与已删除 UI。运行：node verify.js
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
const renderState = { info: Object.keys(INFO_LABELS), flags: {}, ending: 'truth', settings: {} };
const renderErrors = [];
Object.entries(pages).forEach(([route, page]) => {
  try {
    const output = page.render(renderState);
    if (typeof output !== 'string' || output.trim().length < 20) renderErrors.push(route + ': empty');
  } catch (e) { renderErrors.push(route + ': ' + e.message); }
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
const missingAcquisition = Object.keys(INFO_LABELS).filter(id =>
  !clueMarkup.includes(id) && !app.includes("learn('" + id + "'")
);
const missingSources = Object.keys(INFO_LABELS).filter(id => !INFO_SOURCES[id]);
const badSources = Object.entries(INFO_SOURCES).filter(([id, source]) =>
  !INFO_LABELS[id] || !Array.isArray(source) || !pages[source[0]]
).map(([id]) => id);
const removedUi = /btn-clip|clip-list|drawer-save|state\.clips|剪报/.test(html + app + css);
const sites = ['portal', 'forum', 'blog', 'bus', 'company', 'archive'];
const missingFrames = sites.filter(site => !css.includes('.site-frame-' + site));
console.log('routes', routes.length, 'hidden', Object.keys(HIDDEN).length, '| render errors', renderErrors.length);
console.log('inline max-width', inlineW, '| inline font px', inlineF);
console.log('images', uniq.length, '| missing', missing.length);
console.log('links', new Set(links).size, '| missing', missingLinks.length);
console.log('records', Object.keys(INFO_LABELS).length, '| missing sources', missingSources.length, '| bad sources', badSources.length);
console.log('clue acquisition missing', missingAcquisition.length, '| unknown clue markup', unknownClues.length);
console.log('site frames', sites.length - missingFrames.length + '/' + sites.length, '| removed UI found', removedUi);
console.log('reuse >2', reuse.length ? reuse.join(', ') : 'none');
if (renderErrors.length) console.log(renderErrors.join('\n'));
const fail = inlineW || inlineF || missing.length || missingLinks.length || renderErrors.length ||
  missingSources.length || badSources.length || missingAcquisition.length || unknownClues.length || removedUi || missingFrames.length;
console.log(fail ? 'FAIL' : 'PASS');
process.exitCode = fail ? 1 : 0;
