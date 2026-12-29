// Block-figure cast specs (every male character has a moustache).
const neck = (c = '#F2C35A') => (x, w, h) => { x.strokeStyle = c; x.lineWidth = 16; x.lineCap = 'square';
  for (let i = 0; i < 9; i++) { const u = i / 8, px = w * (.3 + .4 * u), py = 18 + 150 * Math.sin(Math.PI * u); x.fillStyle = c; x.fillRect(px - 11, py - 11, 22, 22); }
  x.fillStyle = '#D7263D'; x.beginPath(); x.arc(w / 2, 188, 16, 0, 7); x.fill(); };
const sash = (c, w0 = 70) => (x, w, h) => { x.fillStyle = c; x.beginPath(); x.moveTo(w * .14, 0); x.lineTo(w * .14 + w0, 0); x.lineTo(w * .92, h); x.lineTo(w * .92 - w0 * 1.2, h); x.fill(); };
const both = (...f) => (x, w, h) => f.forEach(g => g(x, w, h));
const tiger = (x, w, h) => { x.save(); x.beginPath(); x.moveTo(w * .62, 0); x.lineTo(w * .92, 0); x.lineTo(w, h * .1); x.lineTo(w, h); x.lineTo(w * .2, h); x.closePath(); x.clip();
  x.fillStyle = '#F2A82A'; x.fillRect(0, 0, w, h); x.fillStyle = '#1A1010'; for (let i = 0; i < 12; i++) { const y = i * 40 - 20; x.beginPath(); x.moveTo(w * .1 + i * 22, y); x.quadraticCurveTo(w * .5, y + 30, w + 10, y - 20 + i * 4); x.lineTo(w + 10, y - 4 + i * 4); x.quadraticCurveTo(w * .5, y + 46, w * .1 + i * 22, y + 16); x.fill(); } x.restore(); };
const mala = (x, w, h) => { x.fillStyle = '#6A2A14'; for (let i = 0; i < 15; i++) { const u = i / 14; x.beginPath(); x.arc(w * (.24 + .52 * u), 14 + 230 * Math.sin(Math.PI * u), 11, 0, 7); x.fill(); } };
const robe = (x, w, h) => { x.fillStyle = '#F6E2C2'; x.beginPath(); x.moveTo(w * .4, 0); x.lineTo(w * .6, 0); x.lineTo(w * .72, h); x.lineTo(w * .28, h); x.fill(); x.fillStyle = '#F2C35A'; x.fillRect(0, h - 26, w, 26); };
export const CAST = {
  brahma: { name: 'Brahma', skin: '#F2D8B8', torso: '#E8862A', arms: '#E8862A', hips: '#F2A850', legs: '#E07A22', chest: robe, head: 'three',
    face: { beard: 'white', mous: 'white', tilak: 'dot', brow: '#E8E4DC' }, crown: { tiers: 4, tip: '#2E9C6A', band: '#2E9C6A' }, items: { L: 'book', R: 'kamandal' } },
  vishnu: { name: 'Vishnu', skin: '#5A4AB8', torso: '#5A4AB8', hips: '#F2C230', legs: '#C8283A', chest: neck(), head: 'halo', earrings: true,
    face: { eyes: 'lid', lidCol: '#5A4AB8', mous: 'curl', tilak: 'u' }, crown: { tiers: 5, tip: '#F2C35A', band: '#D7263D', gem: '#D7263D' }, items: { R: 'gada', L: 'lotus' } },
  shiva: { name: 'Shiva', skin: '#C46A96', torso: '#C46A96', hips: '#F2A82A', legs: '#9A4A72', chest: both(mala, tiger), head: 'jata', earrings: true,
    face: { eyes: 'lid', lidCol: '#C46A96', mous: 'curl', tilak: 'tri', third: true }, items: { R: 'trishul' }, pose: { R: { out: .3, fwd: .7 }, L: { out: .25, fwd: .3, open: 0 } } },
  ram: { name: 'Ram', skin: '#3E6AC0', torso: '#3E6AC0', hips: '#C2243A', legs: '#F2B52A', chest: both(sash('#C2243A'), neck()), hair: '#14101A', longHair: true, head: 'crown', earrings: true,
    face: { mous: 'neat', tilak: 'u' }, crown: { tiers: 4, tip: '#F2C35A', band: '#D7263D', gem: '#D7263D', r: .52 }, items: { L: 'bow' } },
  sita: { name: 'Sita', skin: '#F0C49A', torso: '#D8641E', arms: '#F0C49A', legs: '#E8862A', skirt: true, skirtBand: '#F2C230', chest: both(sash('#F6A040', 90), neck()), hair: '#14101A', longHair: 'waist', head: 'tiara', earrings: true,
    face: { eyes: 'lash', lips: true, bindi: true, cheek: true }, items: { L: 'lotus' } },
};
