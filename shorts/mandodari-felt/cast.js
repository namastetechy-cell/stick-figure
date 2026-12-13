// cast line-up for checking designs: node _lib/still.mjs mandodari-felt/cast.html out.png 1080 1920
(async function () { await document.fonts.load('900 40px Poppins', 'मंदोदरी');
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#F2D9A8' }, S);
const R = [[MANDO, 270, 900, .78], [HEMA, 810, 900, .7], [MAYA, 270, 1850, .7], [MEGH, 640, 1850, .5]];
R.forEach(([o, x, y, s]) => { const r = feltHuman(S, o); tf(r.g, x, y, s); r.upd(1, { mood: 'happy', aR: 30, bR: 30 }); });
const rv = feltRavan(S, {}); tf(rv.g, 900, 1850, .45); rv.upd(1, {});
const fr = feltFrog(S, { crown: true }); tf(fr.g, 640, 1350, 1); fr.upd(1, { happy: true });
const th = thought(S, 'सीता?'); Tf(th, 'translate(820 1200) scale(.8)');
const ri = ribbonTitle(S, 'मंदोदरी', { sub: 'रावण की पटरानी' }); Tf(ri, 'translate(540 120)');
window.renderAt = () => {}; window.DEMO = { width: 1080, height: 1920, fps: 30, duration: 1 }; window.__ready = true; })();
