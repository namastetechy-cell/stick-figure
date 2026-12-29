// Block-figure kit (three.js): glossy toy-brick style characters, built from simple solids.
// blockFig(spec) -> THREE.Group, feet at y=0, facing +z. About 3.7 units to the top of the head.
// spec: { skin, torso, arms, hips, legs, face: {...}, chest(ctx, w, h), hair, head: 'crown'|'halo'|'jata'|'three', items: {L, R}, skirt }
// face: { eyes: 'dot'|'lid'|'lash', brow, mous: 'curl'|'neat'|'white'|null, beard: 'white'|null, tilak: 'u'|'tri'|'dot'|null, third, bindi, lips }
import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

export const plastic = (col, o = {}) => new THREE.MeshPhysicalMaterial({ color: col, roughness: .3, clearcoat: .8, clearcoatRoughness: .15, ...o });
export const gold = () => new THREE.MeshStandardMaterial({ color: '#F2C35A', metalness: 1, roughness: .2 });
export const silver = () => new THREE.MeshStandardMaterial({ color: '#E8ECF2', metalness: 1, roughness: .18 });
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
const add = (p, o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); p.add(o); return o; };

// ---------- face texture: 2048 x 552 wraps the head cylinder (r .46, h .78); 708 px per unit, face centred at x 1024
function faceTex(skin, f = {}) {
  return canvasTex(2048, 552, (x) => {
    x.fillStyle = skin; x.fillRect(0, 0, 2048, 552);
    const C = 1024, ink = '#16101A';
    x.lineCap = 'round'; x.lineJoin = 'round';
    if (f.beard === 'white') {          // white beard mask from the cheeks down, with a moustache line
      x.fillStyle = '#F6F4EE'; x.beginPath(); x.moveTo(C - 250, 230); x.quadraticCurveTo(C - 270, 552, C - 100, 560); x.lineTo(C + 100, 560); x.quadraticCurveTo(C + 270, 552, C + 250, 230);
      x.quadraticCurveTo(C + 120, 330, C, 300); x.quadraticCurveTo(C - 120, 330, C - 250, 230); x.fill();
      x.strokeStyle = '#D8D2C8'; x.lineWidth = 6; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(C + s * 10, 360); x.quadraticCurveTo(C + s * 110, 330, C + s * 170, 390); x.stroke(); } }
    // eyes
    const ey = 228, ex = 105;
    for (const s of [-1, 1]) {
      const cx = C + s * ex;
      if (f.eyes === 'lid') { x.fillStyle = '#FFFFFF'; x.beginPath(); x.ellipse(cx, ey + 6, 44, 26, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = ink; x.beginPath(); x.ellipse(cx, ey + 12, 20, 20, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = f.lidCol || skin; x.beginPath(); x.ellipse(cx, ey - 6, 48, 26, 0, Math.PI, 0); x.fill(); x.fillRect(cx - 50, ey - 40, 100, 34);
        x.strokeStyle = ink; x.lineWidth = 9; x.beginPath(); x.moveTo(cx - 46, ey - 2); x.quadraticCurveTo(cx, ey - 16, cx + 46, ey - 2); x.stroke(); }
      else { x.fillStyle = ink; x.beginPath(); x.ellipse(cx, ey, 30, 40, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(cx - 9, ey - 14, 10, 0, Math.PI * 2); x.fill();
        if (f.eyes === 'lash') { x.strokeStyle = ink; x.lineWidth = 7; for (const k of [0, 1]) { x.beginPath(); x.moveTo(cx + s * (22 + k * 10), ey - 30 + k * 12); x.lineTo(cx + s * (40 + k * 12), ey - 44 + k * 10); x.stroke(); } } }
      x.strokeStyle = f.brow || ink; x.lineWidth = f.thickBrow ? 18 : 11; x.beginPath(); x.moveTo(cx - s * 42, ey - 70 + (f.stern ? 12 : 0)); x.quadraticCurveTo(cx, ey - 92, cx + s * 46, ey - 72 - (f.stern ? 8 : 0)); x.stroke();
    }
    // tilak / marks
    if (f.tilak === 'u') { x.strokeStyle = '#FFFFFF'; x.lineWidth = 12; x.beginPath(); x.moveTo(C - 26, 40); x.quadraticCurveTo(C - 24, 130, C, 132); x.quadraticCurveTo(C + 24, 130, C + 26, 40); x.stroke(); x.fillStyle = '#D7263D'; x.fillRect(C - 7, 50, 14, 74); }
    if (f.tilak === 'tri') { x.strokeStyle = '#FFFFFF'; x.lineWidth = 10; for (const k of [0, 1, 2]) { x.beginPath(); x.moveTo(C - 120, 46 + k * 22); x.quadraticCurveTo(C, 36 + k * 22, C + 120, 46 + k * 22); x.stroke(); } }
    if (f.tilak === 'dot' || f.bindi) { x.fillStyle = '#D7263D'; x.beginPath(); x.arc(C, f.bindi ? 150 : 120, f.bindi ? 15 : 12, 0, Math.PI * 2); x.fill(); }
    if (f.third) { x.fillStyle = '#FFFFFF'; x.beginPath(); x.ellipse(C, 130, 13, 26, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = '#D7263D'; x.beginPath(); x.ellipse(C, 130, 7, 16, 0, 0, Math.PI * 2); x.fill(); }
    // nose hint, mouth
    x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 7; x.beginPath(); x.moveTo(C - 14, 300); x.quadraticCurveTo(C, 312, C + 14, 300); x.stroke();
    if (f.beard !== 'white') {
      if (f.lips) { x.fillStyle = '#C8283A'; x.beginPath(); x.moveTo(C - 50, 384); x.quadraticCurveTo(C, 366, C + 50, 384); x.quadraticCurveTo(C, 420, C - 50, 384); x.fill(); }
      else { x.strokeStyle = ink; x.lineWidth = 10; x.beginPath(); x.moveTo(C - 56, 384); x.quadraticCurveTo(C, f.stern ? 392 : 418, C + 56, 384); x.stroke(); }
    }
    // moustache (every male character has one)
    const mc = f.mousCol || ink;
    if (f.mous === 'curl') { x.fillStyle = mc; x.beginPath(); x.moveTo(C, 330); x.bezierCurveTo(C - 60, 312, C - 120, 330, C - 150, 360); x.bezierCurveTo(C - 172, 380, C - 180, 344, C - 160, 330);
      x.bezierCurveTo(C - 176, 372, C - 120, 380, C - 90, 362); x.bezierCurveTo(C - 50, 350, C - 20, 352, C, 356); x.bezierCurveTo(C + 20, 352, C + 50, 350, C + 90, 362); x.bezierCurveTo(C + 120, 380, C + 176, 372, C + 160, 330);
      x.bezierCurveTo(C + 180, 344, C + 172, 380, C + 150, 360); x.bezierCurveTo(C + 120, 330, C + 60, 312, C, 330); x.fill(); }
    if (f.mous === 'neat') { x.fillStyle = mc; x.beginPath(); x.moveTo(C, 332); x.quadraticCurveTo(C - 70, 312, C - 112, 352); x.quadraticCurveTo(C - 60, 350, C, 354); x.quadraticCurveTo(C + 60, 350, C + 112, 352); x.quadraticCurveTo(C + 70, 312, C, 332); x.fill(); }
    if (f.mous === 'white') { x.fillStyle = '#FFFFFF'; x.beginPath(); x.moveTo(C, 330); x.quadraticCurveTo(C - 90, 310, C - 160, 380); x.quadraticCurveTo(C - 80, 356, C, 362); x.quadraticCurveTo(C + 80, 356, C + 160, 380); x.quadraticCurveTo(C + 90, 310, C, 330); x.fill(); }
    if (f.cheek) { x.fillStyle = 'rgba(255,110,120,.25)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(C + s * 170, 320, 44, 28, 0, 0, Math.PI * 2); x.fill(); } }
  });
}

// ---------- parts
function head(skin, f) { const g = new THREE.Group();
  const side = mesh(new THREE.CylinderGeometry(.46, .46, .78, 64, 1, true, -Math.PI, Math.PI * 2), plastic('#FFFFFF', { map: faceTex(skin, f) }));
  add(g, side, 0, .39 + .06, 0);
  const sk = plastic(skin);
  for (const y of [.06, .84]) { add(g, mesh(new THREE.TorusGeometry(.42, .045, 12, 48), sk), 0, y, 0).rotation.x = Math.PI / 2; add(g, mesh(new THREE.CylinderGeometry(.42, .42, .09, 48), sk), 0, y, 0); }
  add(g, mesh(new THREE.CylinderGeometry(.24, .24, .16, 32), sk), 0, .92, 0);      // top stud
  add(g, mesh(new THREE.CylinderGeometry(.26, .26, .12, 32), sk), 0, -.02, 0);     // neck
  return g; }
function torsoGeo() { const s = new THREE.Shape(); s.moveTo(-.8, 0); s.lineTo(.8, 0); s.lineTo(.62, 1.3); s.lineTo(-.62, 1.3); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: .72, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 4, curveSegments: 4 }); g.translate(0, 0, -.36);
  const P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, (P.getX(i) + .86) / 1.72, (P.getY(i) + .05) / 1.4); return g; }
function chestTex(col, draw) { return canvasTex(512, 416, (x, w, h) => { x.fillStyle = col; x.fillRect(0, 0, w, h); if (draw) draw(x, w, h); }); }

export function crown(p, { r = .5, tiers = 4, tip = '#2E9C6A', band = '#2E9C6A', gem = null } = {}) { const g = new THREE.Group(), G = gold(), B = plastic(band); let y = 0;
  for (let i = 0; i < tiers; i++) { const rr = r * (1 - i * .15), h = .2 - i * .015;
    add(g, mesh(new THREE.CylinderGeometry(rr * .93, rr, h, 48), G), 0, y + h / 2, 0); add(g, mesh(new THREE.TorusGeometry(rr * .97, .03, 10, 48), B), 0, y + h * .25, 0).rotation.x = Math.PI / 2; y += h; }
  add(g, mesh(new THREE.ConeGeometry(r * .32, .42, 32), plastic(tip)), 0, y + .2, 0); add(g, mesh(new THREE.SphereGeometry(.05, 16, 12), G), 0, y + .44, 0);
  if (gem) add(g, mesh(new THREE.SphereGeometry(.08, 20, 16), plastic(gem, { roughness: .1 })), 0, .12, r * 1.0);
  p.add(g); return g; }
function halo(p) { const g = new THREE.Group(), G = gold(); add(g, mesh(new THREE.TorusGeometry(.82, .07, 16, 64), G));
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, c = mesh(new THREE.ConeGeometry(.07, .26, 12), G); c.position.set(Math.cos(a) * .98, Math.sin(a) * .98, 0); c.rotation.z = a - Math.PI / 2; g.add(c); }
  p.add(g); return g; }
function hairCap(p, col, long) { const m = plastic(col, { roughness: .45 }); const g = new THREE.Group();
  add(g, mesh(new THREE.SphereGeometry(.5, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), m), 0, .78, 0).scale.set(1, .55, 1);
  add(g, mesh(new THREE.CylinderGeometry(.495, .495, .5, 48, 1, true, 1.05, Math.PI * 2 - 2.1), m), 0, .62, 0);   // open in front (theta 0 = +z) for the face
  add(g, mesh(new THREE.CylinderGeometry(.495, .495, .1, 48, 1, true, -1.05, 2.1), m), 0, .82, 0);   // fringe over the forehead
  if (long === 'waist') { add(g, mesh(new RoundedBoxGeometry(1.45, 2.2, .2, 4, .1), m), 0, -.3, -.5);
    for (const s of [-1, 1]) { const c = add(g, mesh(new RoundedBoxGeometry(.17, 1.0, .52, 4, .08), m), s * .5, .26, -.06); c.rotation.z = s * .07; }
    const cv = new THREE.CubicBezierCurve3(new THREE.Vector3(-.5, -.12, .12), new THREE.Vector3(-.6, -.35, .5), new THREE.Vector3(-.44, -.7, .58), new THREE.Vector3(-.38, -1.3, .54));   // braid over the right shoulder
    const hm = plastic(col, { roughness: .6, clearcoat: .2 }); for (let i = 0; i <= 24; i++) { const u = i / 24, pt = cv.getPoint(u), b = add(g, mesh(new THREE.SphereGeometry(.12 - .04 * u, 20, 14), hm), pt.x + (i % 2 ? .03 : -.03), pt.y, pt.z); b.scale.set(1, 1.35, .75); b.rotation.z = i % 2 ? .5 : -.5; }
    const e = cv.getPoint(1); add(g, mesh(new THREE.CylinderGeometry(.05, .09, .2, 16), gold()), e.x, e.y - .14, e.z); add(g, mesh(new THREE.SphereGeometry(.06, 16, 12), plastic('#D7263D')), e.x, e.y - .28, e.z); }
  else if (long) add(g, mesh(new RoundedBoxGeometry(1.0, 1.15, .22, 4, .08), m), 0, .3, -.38);
  p.add(g); return g; }
function jata(p) { const m = plastic('#2A2030', { roughness: .5 }), g = new THREE.Group(); hairCap(g, '#2A2030', true);
  [[.34, .95], [.3, 1.13], [.25, 1.3], [.19, 1.45]].forEach(([R, y]) => add(g, mesh(new THREE.TorusGeometry(R, .11, 16, 40), m), 0, y, -.05).rotation.x = Math.PI / 2);
  add(g, mesh(new THREE.SphereGeometry(.17, 24, 16), m), 0, 1.58, -.05);
  const cs = new THREE.Shape(), d2r = Math.PI / 180; cs.absarc(0, 0, .17, 28.3 * d2r, 151.7 * d2r, true); cs.absarc(0, .07, .15, 175.9 * d2r, 4.1 * d2r, false);
  const moon = add(g, mesh(new THREE.ExtrudeGeometry(cs, { depth: .05, bevelEnabled: true, bevelThickness: .015, bevelSize: .012, bevelSegments: 3, curveSegments: 24 }), silver()), .2, 1.2, .28); moon.scale.setScalar(1.35);
  p.add(g); return g; }

// items, built around their grip point (the hand) at the origin
export const ITEMS = {
  gada() { const g = new THREE.Group(), G = gold(); add(g, mesh(new THREE.CylinderGeometry(.045, .045, 1.5, 16), G), 0, -.55, 0); const h = add(g, mesh(new THREE.SphereGeometry(.33, 32, 24), G), 0, -1.35, 0);
    for (const a of [0, Math.PI / 3, -Math.PI / 3]) { const t = add(g, mesh(new THREE.TorusGeometry(.335, .025, 8, 40), G), 0, -1.35, 0); t.rotation.y = a; } add(g, mesh(new THREE.SphereGeometry(.07, 16, 12), G), 0, .24, 0); return g; },
  lotus() { const g = new THREE.Group(), pm = plastic('#E8243A'), pl = plastic('#FF5A6A'); add(g, mesh(new THREE.CylinderGeometry(.025, .025, .9, 8), plastic('#2E8A3E')), 0, -.3, 0);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, e = mesh(new THREE.SphereGeometry(.1, 16, 12), i % 2 ? pl : pm); e.scale.set(.7, 1.9, .35); e.position.set(Math.cos(a) * .11, .3, Math.sin(a) * .11); e.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); g.add(e); }
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + .4, e = mesh(new THREE.SphereGeometry(.09, 16, 12), pm); e.scale.set(.7, 1.7, .35); e.position.set(Math.cos(a) * .04, .36, Math.sin(a) * .04); e.rotation.set(Math.sin(a) * .2, 0, -Math.cos(a) * .2); g.add(e); }
    return g; },
  trishul() { const g = new THREE.Group(), G = gold(); add(g, mesh(new THREE.CylinderGeometry(.04, .04, 3.2, 16), G), 0, .3, 0);
    const bar = add(g, mesh(new THREE.TorusGeometry(.3, .04, 10, 32, Math.PI), G), 0, 1.75, 0); bar.rotation.z = Math.PI;
    for (const x of [-.3, 0, .3]) add(g, mesh(new THREE.ConeGeometry(.09, x ? .5 : .62, 16), G), x, x ? 1.98 : 2.14, 0);
    add(g, mesh(new THREE.TorusGeometry(.12, .035, 10, 24), G), 0, 1.45, 0).rotation.y = Math.PI / 2; return g; },
  book() { const g = new THREE.Group(); add(g, mesh(new RoundedBoxGeometry(.55, .4, .14, 3, .02), plastic('#B8202E')), 0, .05, .16); add(g, mesh(new THREE.BoxGeometry(.5, .36, .15), plastic('#F6EEDC')), .03, .05, .16); return g; },
  kamandal() { const g = new THREE.Group(), m = plastic('#A86F16', { metalness: .4 }); add(g, mesh(new THREE.SphereGeometry(.22, 24, 16), m), 0, -.25, 0).scale.set(1, .85, 1); add(g, mesh(new THREE.TorusGeometry(.14, .03, 8, 24, Math.PI), m), 0, -.08, 0); return g; },
  bow() { const g = new THREE.Group(); const b = add(g, mesh(new THREE.TorusGeometry(1.1, .045, 12, 48, Math.PI * .62), plastic('#8A4A1E')), -.7, 0, 0); b.rotation.z = -Math.PI * .31;
    add(g, mesh(new THREE.CylinderGeometry(.008, .008, 1.9, 6), plastic('#F6EEDC')), .1, 0, 0); for (const y of [-.06, .06]) add(g, mesh(new THREE.CylinderGeometry(.055, .055, .05, 12), gold()), .37, y, 0); return g; },
};

// ---------- the figure
export function blockFig(o) { const fig = new THREE.Group(), sk = plastic(o.skin);
  // legs / skirt
  const hipsM = plastic(o.hips || o.legs), legM = plastic(o.legs);
  if (o.skirt) { const s = mesh(new THREE.CylinderGeometry(1.16, 1.32, 1.55, 4, 1), legM); s.rotation.y = Math.PI / 4; s.scale.set(1, 1, .56); add(fig, s, 0, .78, 0);
    if (o.skirtBand) { const b = mesh(new THREE.CylinderGeometry(1.33, 1.34, .14, 4, 1), plastic(o.skirtBand)); b.rotation.y = Math.PI / 4; b.scale.set(1, 1, .57); add(fig, b, 0, .07, 0); } }
  else { add(fig, mesh(new RoundedBoxGeometry(1.62, .3, .8, 3, .05), hipsM), 0, 1.36, 0);
    for (const s of [-1, 1]) { add(fig, mesh(new RoundedBoxGeometry(.78, 1.08, .8, 3, .06), legM), s * .41, .66, 0); add(fig, mesh(new RoundedBoxGeometry(.78, .22, 1.02, 3, .06), legM), s * .41, .11, .1); } }
  // torso
  const chest = o.chestTex || chestTex(o.torso, o.chest), tM = [plastic('#FFFFFF', { map: chest }), plastic(o.torso)];
  add(fig, mesh(torsoGeo(), tM), 0, 1.53, 0);
  // head + headgear
  const hd = head(o.skin, o.face); add(fig, hd, 0, 2.92, 0);
  if (o.hair) hairCap(hd, o.hair, o.longHair);
  if (o.head === 'crown' || o.head === 'halo') { const cr = crown(hd, o.crown); cr.position.set(0, .86, 0); }
  if (o.head === 'halo') { const h = halo(hd); h.position.set(0, .95, -.42); }
  if (o.head === 'jata') jata(hd);
  if (o.head === 'tiara') { add(hd, mesh(new THREE.TorusGeometry(.49, .05, 12, 48, Math.PI * 1.2), gold()), 0, .84, 0).rotation.set(Math.PI / 2, 0, Math.PI * .9); add(hd, mesh(new THREE.SphereGeometry(.06, 16, 12), plastic('#D7263D')), 0, .86, .49);
    const bun = add(hd, mesh(new THREE.SphereGeometry(.28, 24, 16), plastic(o.hair || '#14101A', { roughness: .45 })), 0, .78, -.4); }
  if (o.earrings) for (const s of [-1, 1]) add(hd, mesh(new THREE.SphereGeometry(.06, 16, 12), gold()), s * .47, .32, 0);
  if (o.head === 'three') { // Brahma: three crowned heads (front, and two turned to the sides)
    crown(hd, o.crown).position.set(0, .86, 0);
    for (const s of [-1, 1]) { const h2 = head(o.skin, o.face); h2.scale.setScalar(.92); h2.position.set(s * .46, .02, -.3); h2.rotation.y = s * 1.15; fig.add(h2); h2.position.y += 2.92; crown(h2, o.crown).position.set(0, .86, 0); beard(h2, false); } }
  if (o.face && o.face.beard === 'white') beard(hd);
  // arms: shoulder ball, sleeve, wrist, C hand; then the held item at the hand
  const armM = plastic(o.arms || o.torso);
  for (const s of [-1, 1]) { const side = s < 0 ? 'R' : 'L';   // the figure's right hand is on screen left
    const A = o.pose?.[side] || { out: .22, fwd: .55 };
    const arm = new THREE.Group(); arm.position.set(s * .7, 2.62, 0); arm.rotation.set(-A.fwd, 0, s * A.out); fig.add(arm);
    add(arm, mesh(new THREE.SphereGeometry(.21, 24, 16), armM)); add(arm, mesh(new THREE.CylinderGeometry(.19, .17, .78, 24), armM), 0, -.4, 0);
    add(arm, mesh(new THREE.CylinderGeometry(.11, .11, .16, 16), sk), 0, -.84, 0);
    const end = new THREE.Vector3(0, -.95, 0).applyEuler(arm.rotation).add(arm.position);
    const hand = new THREE.Group(); hand.position.copy(end); fig.add(hand);
    const c = mesh(new THREE.TorusGeometry(.14, .075, 14, 32, Math.PI * 1.5), sk); c.rotation.set(Math.PI / 2, 0, 0); const hr = new THREE.Group(); hr.rotation.y = -3 * Math.PI / 4 + (A.open || 0); hr.add(c); hand.add(hr);
    const it = o.items?.[side]; if (it) { const I = typeof it === 'string' ? ITEMS[it]() : it(); if (A.item) { I.position.set(...(A.item.pos || [0, 0, 0])); I.rotation.set(...(A.item.rot || [0, 0, 0])); } hand.add(I); } }
  fig.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } });
  return fig; }
function beard(hd, long = true) { if (long) { const W = plastic('#F6F4EE', { roughness: .55 }), sh = new THREE.Shape();
    sh.moveTo(-.36, .14); sh.bezierCurveTo(-.44, -.2, -.38, -.5, -.25, -.72); sh.quadraticCurveTo(-.2, -.64, -.14, -.84); sh.quadraticCurveTo(-.08, -.74, 0, -.98);
    sh.quadraticCurveTo(.08, -.74, .14, -.84); sh.quadraticCurveTo(.2, -.64, .25, -.72); sh.bezierCurveTo(.38, -.5, .44, -.2, .36, .14); sh.quadraticCurveTo(0, .22, -.36, .14);
    const bd = mesh(new THREE.ExtrudeGeometry(sh, { depth: .08, bevelEnabled: true, bevelThickness: .07, bevelSize: .05, bevelSegments: 6, curveSegments: 20 }), W); bd.position.set(0, .02, .36); hd.add(bd);
    const L = plastic('#DCD6CC', { roughness: .6 });   // a few strand grooves
    for (const x of [-.16, 0, .16]) { const cv = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x * .9, .02, .52), new THREE.Vector3(x * 1.3, -.4, .53), new THREE.Vector3(x * .7, -.78 - (x ? 0 : .1), .5));
      hd.add(mesh(new THREE.TubeGeometry(cv, 24, .012, 6), L)); } }
  const b = mesh(new THREE.SphereGeometry(.4, 32, 20, 0, Math.PI * 2, Math.PI * .4, Math.PI * .6), plastic('#F6F4EE', { roughness: .5 })); b.scale.set(1.05, 1.2, .7); b.position.set(0, .3, .2); hd.add(b); }

// ---------- stage: renderer, purple studio, lights, shadow catcher
export function stage(W, H, { bg = ['#7A4AB8', '#3A1A6A', '#1E0E3A'] } = {}) {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H); r.setPixelRatio(1);
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.outputColorSpace = THREE.SRGBColorSpace;
  document.body.appendChild(r.domElement);
  const scene = new THREE.Scene();
  scene.background = canvasTex(1024, 576, (x, w, h) => { const g = x.createRadialGradient(w * .5, h * .42, 40, w * .5, h * .5, w * .7); bg.forEach((c, i) => g.addColorStop(i / (bg.length - 1), c)); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const key = new THREE.DirectionalLight('#FFF4E6', 2.6); key.position.set(4, 9, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.bias = -.0004;
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 7, bottom: -2, near: 1, far: 30 }); scene.add(key);
  const fill = new THREE.DirectionalLight('#C8B8FF', .9); fill.position.set(-7, 4, 6); scene.add(fill);
  const rim = new THREE.DirectionalLight('#FF9AE0', 1.4); rim.position.set(0, 6, -8); scene.add(rim);
  scene.add(new THREE.HemisphereLight('#E8DCFF', '#3A1A5A', .7));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .38 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  return { r, scene, THREE };
}
