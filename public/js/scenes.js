/* GOC — restrained 3D. Three placements, one WebGL context.
 *
 * Rules held here: a single renderer is created once and reused; every
 * scene is lazy-mounted by the caller on intersection; the loop skips any
 * stage that is off screen or whose tab is hidden; devicePixelRatio is
 * capped at 2; total geometry stays well under 60k triangles. Callers are
 * responsible for not mounting on mobile or under prefers-reduced-motion.
 */
import * as THREE from '/vendor/three.module.min.js';

const INK = 0x0e1c2e;
const BRASS = 0xb8873b;
const PAPER = 0xf6f3ec;

let renderer = null;
const stages = [];
let running = false;

function getRenderer() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(INK, 1);
  return renderer;
}

/* Navy matte with a brass rim term. The fresnel is added on top of the
   standard material rather than replacing it, so lighting stays physical. */
function plateMaterial() {
  const mat = new THREE.MeshStandardMaterial({ color: INK, roughness: 0.72, metalness: 0.12 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRim = { value: new THREE.Color(BRASS) };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRim;')
      .replace(
        '#include <dithering_fragment>',
        `float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.0);
         gl_FragColor.rgb += uRim * fres * 0.45;
         #include <dithering_fragment>`
      );
  };
  return mat;
}

function roundedPlate(w, h, r, depth) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return new THREE.ExtrudeGeometry(s, {
    depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1, curveSegments: 4
  });
}

/* ── Scene 1 — interlocking industrial plates ──────────────────── */
function buildPlates(stage) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 13.5);

  const group = new THREE.Group();
  const mat = plateMaterial();

  // Six plates interlocked on three axes — reads as stacked industrial stock.
  const specs = [
    { s: [4.4, 3.0, 0.34], p: [0, 0, 0], r: [0, 0, 0] },
    { s: [4.4, 3.0, 0.34], p: [0.55, 0.35, -0.9], r: [0, 0, Math.PI / 2] },
    { s: [3.4, 2.4, 0.30], p: [-0.7, -0.5, 0.85], r: [Math.PI / 2, 0, 0] },
    { s: [3.0, 3.0, 0.26], p: [1.1, -0.9, 0.4], r: [0, Math.PI / 2, Math.PI / 4] },
    { s: [2.4, 1.7, 0.22], p: [-1.3, 1.1, -0.3], r: [Math.PI / 2, Math.PI / 4, 0] },
    { s: [2.0, 2.0, 0.20], p: [0.2, 1.4, 1.1], r: [Math.PI / 4, 0, 0] }
  ];
  for (const sp of specs) {
    const m = new THREE.Mesh(roundedPlate(sp.s[0], sp.s[1], 0.12, sp.s[2]), mat);
    m.position.set(...sp.p);
    m.rotation.set(...sp.r);
    group.add(m);
  }
  group.rotation.set(0.32, -0.5, 0.08);
  group.scale.setScalar(0.78);
  group.position.set(1.9, 0.1, 0);      // clear of the headline column
  scene.add(group);

  scene.add(new THREE.AmbientLight(PAPER, 0.5));
  const key = new THREE.DirectionalLight(PAPER, 1.5);
  key.position.set(-4, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(BRASS, 3.2);   // brass rim from behind
  rim.position.set(5, -2, -6);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0x3d5a7a, 0.7);
  fill.position.set(6, 1, 3);
  scene.add(fill);

  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  const MAX = 6 * (Math.PI / 180);                       // damped, max 6 degrees
  function onMove(e) {
    const r = stage.getBoundingClientRect();
    tilt.tx = ((e.clientX - r.left) / r.width - 0.5) * 2 * MAX;
    tilt.ty = ((e.clientY - r.top) / r.height - 0.5) * 2 * MAX;
  }
  window.addEventListener('pointermove', onMove, { passive: true });

  return {
    scene, camera,
    update(dt) {
      group.rotation.y += 0.15 * dt;                     // 0.15 rad/s
      tilt.x += (tilt.tx - tilt.x) * 0.045;
      tilt.y += (tilt.ty - tilt.y) * 0.045;
      group.rotation.x = 0.32 + tilt.y;
      group.position.x = 1.9 + tilt.x * 1.6;
    },
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    dispose() { window.removeEventListener('pointermove', onMove); }
  };
}

/* ── Scene 2 — one node per vertical, joined by brass lines ────── */
function buildNodes(stage) {
  const data = JSON.parse(stage.getAttribute('data-nodes') || '[]');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  const spots = [
    new THREE.Vector3(-4.3, 1.5, 0.4),
    new THREE.Vector3(-1.4, -1.7, -1.1),
    new THREE.Vector3(1.6, 1.8, 0.9),
    new THREE.Vector3(4.3, -0.9, -0.5)
  ];

  const group = new THREE.Group();
  const nodes = data.map((_, i) => {
    const m = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.52, 0),            // low poly, 20 faces
      new THREE.MeshStandardMaterial({ color: 0x16273c, roughness: 0.6, metalness: 0.15, emissive: BRASS, emissiveIntensity: 0.03 })
    );
    m.position.copy(spots[i] || new THREE.Vector3());
    group.add(m);
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(m.geometry),
      new THREE.LineBasicMaterial({ color: BRASS, transparent: true, opacity: 0.72 })
    );
    wire.position.copy(m.position);
    group.add(wire);
    return { mesh: m, wire, base: m.position.clone(), hot: 0 };
  });

  const pts = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) pts.push(nodes[i].base, nodes[j].base);
  }
  const links = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: BRASS, transparent: true, opacity: 0.22 })
  );
  group.add(links);
  scene.add(group);

  scene.add(new THREE.AmbientLight(PAPER, 0.55));
  const key = new THREE.DirectionalLight(PAPER, 1.2); key.position.set(-3, 4, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(BRASS, 1.1); rim.position.set(4, -2, -4); scene.add(rim);

  const hits = Array.from(stage.querySelectorAll('[data-node]'));
  const label = stage.querySelector('[data-node-label]');
  let active = -1;

  hits.forEach((a, i) => {
    const on = () => { active = i; if (label) { label.textContent = data[i].name; label.classList.add('is-on'); } };
    const off = () => { if (active === i) { active = -1; if (label) label.classList.remove('is-on'); } };
    a.addEventListener('pointerenter', on);
    a.addEventListener('focus', on);
    a.addEventListener('pointerleave', off);
    a.addEventListener('blur', off);
  });

  const v = new THREE.Vector3();
  let t = 0;

  return {
    scene, camera,
    update(dt, w, h) {
      t += dt;
      group.rotation.y = Math.sin(t * 0.12) * 0.28;
      group.rotation.x = Math.sin(t * 0.09) * 0.12;
      group.updateMatrixWorld();

      nodes.forEach((n, i) => {
        const want = i === active ? 1 : 0;
        n.hot += (want - n.hot) * 0.14;
        n.mesh.material.emissiveIntensity = 0.03 + n.hot * 0.5;
        n.wire.material.opacity = 0.72 + n.hot * 0.28;
        const s = 1 + n.hot * 0.22;
        n.mesh.scale.setScalar(s);
        n.wire.scale.setScalar(s);
        n.mesh.position.y = n.base.y + Math.sin(t * 0.7 + i) * 0.09;
        n.wire.position.y = n.mesh.position.y;

        // Keep the anchor over the projected node so hover and focus align.
        v.copy(n.mesh.position).applyMatrix4(group.matrixWorld).project(camera);
        const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
        const a = hits[i];
        if (a) { a.style.left = x + 'px'; a.style.top = y + 'px'; }
        if (i === active && label) { label.style.left = x + 'px'; label.style.top = y + 'px'; }
      });
    },
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    dispose() {}
  };
}

/* ── Scene 3 — a brass thread drawn by scroll ──────────────────── */
function buildThread(stage) {
  const host = stage.closest('[data-thread]') || stage;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 8.5);

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.5, 2.7, -1.2),
    new THREE.Vector3(1.2, 1.9, 0.9),
    new THREE.Vector3(-1.4, 1.0, 0.7),
    new THREE.Vector3(1.5, 0.0, -1.0),
    new THREE.Vector3(-1.3, -1.0, -0.4),
    new THREE.Vector3(1.3, -1.9, 0.8),
    new THREE.Vector3(-0.9, -2.7, -0.7)
  ]);

  // A drawn tube reads as a thread; a hairline ghost shows the whole path.
  const SEG = 420, RAD = 6;
  const tubeGeo = new THREE.TubeGeometry(curve, SEG, 0.028, RAD, false);
  const INDEX_TOTAL = tubeGeo.index.count;
  tubeGeo.setDrawRange(0, 0);
  const thread = new THREE.Mesh(
    tubeGeo,
    new THREE.MeshStandardMaterial({ color: BRASS, roughness: 0.35, metalness: 0.6, emissive: BRASS, emissiveIntensity: 0.35 })
  );
  scene.add(thread);

  const ghost = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(curve.getPoints(SEG)),
    new THREE.LineBasicMaterial({ color: BRASS, transparent: true, opacity: 0.28 })
  );
  scene.add(ghost);

  scene.add(new THREE.AmbientLight(PAPER, 0.6));
  const key = new THREE.DirectionalLight(PAPER, 1.4); key.position.set(-2, 3, 5); scene.add(key);

  const marker = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.17, 0),
    new THREE.MeshBasicMaterial({ color: PAPER })
  );
  scene.add(marker);
  const halo = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.34, 0),
    new THREE.MeshBasicMaterial({ color: BRASS, transparent: true, opacity: 0.35, wireframe: true })
  );
  scene.add(halo);

  const items = Array.from(host.querySelectorAll('[data-ms]'));
  let progress = 0, shown = 0;
  const tmp = new THREE.Vector3();

  return {
    scene, camera,
    update() {
      // Scroll progress through the timeline section drives the thread.
      const r = host.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const raw = span > 0 ? (-r.top) / span : 0;
      const target = Math.max(0, Math.min(1, raw));
      progress += (target - progress) * 0.12;

      // Always show a little thread so the stage is never blank.
      const shownFrac = 0.03 + progress * 0.97;
      tubeGeo.setDrawRange(0, Math.floor(shownFrac * INDEX_TOTAL / (RAD * 6)) * RAD * 6);

      curve.getPointAt(Math.min(0.999, Math.max(0.001, 0.03 + progress * 0.97)), tmp);
      marker.position.copy(tmp);
      halo.position.copy(tmp);
      halo.rotation.y += 0.01;
      halo.rotation.x += 0.006;

      scene.rotation.y = Math.sin(progress * Math.PI) * 0.26;
      camera.position.y = 1.1 - progress * 2.2;   // travel down with the marker
      camera.lookAt(0, camera.position.y, 0);

      // Milestone cards fade in as the marker passes them.
      const want = Math.round(progress * items.length + 0.4);
      if (want !== shown) {
        shown = want;
        items.forEach((el, i) => { if (i < shown + 1) el.classList.add('is-in'); });
      }
    },
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    dispose() {}
  };
}

const BUILDERS = { plates: buildPlates, nodes: buildNodes, thread: buildThread };

/* ── Mount, loop, teardown ─────────────────────────────────────── */
export function mount(stage) {
  if (stage.__gocScene) return;
  const kind = stage.getAttribute('data-scene');
  const build = BUILDERS[kind];
  const target = stage.querySelector('[data-scene-canvas]');
  if (!build || !target) return;

  let entry;
  try {
    entry = build(stage);
  } catch (e) {
    return;                                   // fallback field stays visible
  }

  entry.stage = stage;
  entry.canvas = target;
  entry.ctx = target.getContext('2d');
  entry.visible = true;
  entry.w = 0;
  entry.h = 0;
  stage.__gocScene = entry;

  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { entry.visible = e.isIntersecting; }),
    { rootMargin: '120px' }
  );
  io.observe(stage);
  entry.io = io;

  stages.push(entry);
  stage.classList.add('is-live');
  if (!running) { running = true; requestAnimationFrame(loop); }
}

let lastTime = 0;
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  if (document.hidden) return;                // tab hidden: no work at all

  const r = getRenderer();
  for (const s of stages) {
    if (!s.visible) continue;                 // off screen: skip
    const rect = s.stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (w !== s.w || h !== s.h) {
      s.w = w; s.h = h;
      s.canvas.width = Math.round(w * dpr);
      s.canvas.height = Math.round(h * dpr);
      s.canvas.style.width = w + 'px';
      s.canvas.style.height = h + 'px';
      s.resize(w, h);
    }

    s.update(dt, w, h);
    r.setSize(w, h, false);
    r.render(s.scene, s.camera);
    s.ctx.clearRect(0, 0, s.canvas.width, s.canvas.height);
    s.ctx.drawImage(r.domElement, 0, 0, s.canvas.width, s.canvas.height);
  }
}

export function unmountAll() {
  for (const s of stages) {
    if (s.io) s.io.disconnect();
    if (s.dispose) s.dispose();
    if (s.stage) delete s.stage.__gocScene;
  }
  stages.length = 0;
}
