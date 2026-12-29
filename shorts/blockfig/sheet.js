// Character sheet for the block-figure cast: node _lib/still.mjs blockfig/index.html out.png 1920 1080
import * as THREE from 'three';
import { RoomEnvironment } from '../_lib/vendor/RoomEnvironment.js';
import { blockFig, stage } from '../_lib/blockfig.js';
import { CAST } from './cast.js';
await document.fonts.load('900 34px Poppins');
const W = 1920, H = 1080, { r, scene } = stage(W, H);
const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55;
const cam = new THREE.PerspectiveCamera(27, W / H, .1, 100); const only = new URLSearchParams(location.search).get('only');
if (only) { cam.position.set(0, 2.7, 11.5); cam.lookAt(0, 2.4, 0); document.getElementById('ttl').style.display = 'none'; } else { cam.position.set(0, 2.6, 16.5); cam.lookAt(0, 2.25, 0); }
cam.updateMatrixWorld();
const keys = only ? [only] : Object.keys(CAST), gap = 2.55;
keys.forEach((k, i) => { const f = blockFig(CAST[k]); const x = (i - (keys.length - 1) / 2) * gap; f.position.x = x; f.rotation.y = -x * .035; scene.add(f);
  const p = new THREE.Vector3(x, -.15, 0).project(cam), d = document.createElement('div'); d.className = 'lab'; d.innerHTML = CAST[k].name + '<small>MYTHOCHAPTERS</small>';
  d.style.left = ((p.x + 1) / 2 * W) + 'px'; d.style.top = ((1 - p.y) / 2 * H + 6) + 'px'; document.body.appendChild(d); });
r.render(scene, cam);
window.__ready = true;
