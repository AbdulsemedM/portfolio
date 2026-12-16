import * as THREE from "three";
import { PLATE, buildLayers, studio } from "./models";

export interface StageOptions {
  canvas: HTMLCanvasElement;
  /** Opening section, then one element per app. Their positions drive the scene. */
  opening: HTMLElement;
  blocks: HTMLElement[];
  tags: HTMLElement[];
  screens: string[][];
  onReady: () => void;
}

const clamp = (t: number) => Math.min(1, Math.max(0, t));
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 4);
const inOut = (t: number) => ((t = clamp(t)), t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));

const CAMERA = 12, FOV = 20;

/**
 * Runs the opened-up app. On wide screens it follows the scroll: the stack
 * sinks away, its top layer stands up as a phone, and the phone changes app as
 * each block of text arrives. Elsewhere it only plays the opening.
 */
export function runStage({ canvas, opening, blocks, tags, screens, onReady }: StageOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  let ratio = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(ratio);

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = matchMedia("(min-width: 900px)");
  const family = getComputedStyle(canvas).fontFamily;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.z = CAMERA;
  const env = studio(renderer);
  const L = buildLayers(renderer, env, family);

  // tilt > turn holds the stack; `slot` marks where the screen sits in it.
  const tilt = new THREE.Group(), turn = new THREE.Group(), slot = new THREE.Object3D();
  turn.add(slot, ...L.rest);
  tilt.add(turn);
  scene.add(tilt, L.front);

  // One save, travelling down through the layers and back up.
  const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.021, 20, 20), new THREE.MeshBasicMaterial({ color: 0xffb48f, toneMapped: false }));
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 1, 8), new THREE.MeshBasicMaterial({ color: 0xd98a66, transparent: true, opacity: 0.65, toneMapped: false }));
  beam.rotation.x = Math.PI / 2;
  turn.add(pulse, beam);

  let raf = 0, start = 0, last = 0, alive = true, visible = true;

  // --- Screens ---------------------------------------------------------------
  const loader = new THREE.TextureLoader();
  const cache = new Map<string, THREE.Texture>();
  const texture = (src: string) => {
    let t = cache.get(src);
    if (!t) {
      t = loader.load(src, (done) => { if (alive) { renderer.initTexture(done); wake(); } });
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      cache.set(src, t);
    }
    return t;
  };
  const loaded = (src: string) => Boolean((texture(src).image as HTMLImageElement | undefined)?.complete);
  let shown = screens[0][0], coming = "", wipe = 0, app = 0, page = 0, hold = 0;
  L.screen.uniforms.a.value = L.screen.uniforms.b.value = texture(shown);

  // --- Layout ----------------------------------------------------------------
  let W = 1, H = 1, vh = 1, vw = 1, live = false;
  const home = { x: 0, y: 0, s: 1 }, stand = { x: 0, s: 1 };
  let tops: number[] = [], openingH = 1, first = 1;
  const measure = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    if (!W || !H) return;
    live = wide.matches && !still;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    vh = 2 * CAMERA * Math.tan((FOV * Math.PI) / 360);
    vw = vh * camera.aspect;
    const small = W < 900;
    home.x = small ? -vw * 0.13 : vw * 0.115;
    home.y = small ? vh * 0.2 : -vh * 0.01;
    home.s = small ? Math.min(0.78, vw * 0.345) : Math.min(1.36, vw * 0.212);
    stand.s = Math.min((vh * 0.8) / PLATE.h, (vw * 0.34) / PLATE.w);
    stand.x = vw * 0.23;
    openingH = opening.offsetHeight;
    const y = scrollY;
    tops = blocks.map((b) => { const r = b.getBoundingClientRect(); return r.top + y + r.height / 2; });
    first = opening.getBoundingClientRect().top + y;
  };

  // --- Pointer ---------------------------------------------------------------
  let mx = 0, my = 0, px = 0, py = 0;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
  };

  // --- Frame -----------------------------------------------------------------
  const v = new THREE.Vector3(), pA = new THREE.Vector3(), pB = new THREE.Vector3(), sA = new THREE.Vector3();
  const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), e = new THREE.Euler();
  let flow = 0, slow = 0, frames = 0;

  const frame = (now: number) => {
    raf = 0;
    if (!alive || !visible) return;
    if (!start) { start = last = now; onReady(); }
    const time = (now - start) / 1000, dt = Math.min(0.05, (now - last) / 1000);

    // Slow graphics card: lower the resolution rather than the smoothness.
    if (time > 1.5 && frames < 90 && now - last < 200) {
      frames++; slow += now - last;
      if (frames === 90 && slow / 90 > 25 && ratio > 1) { ratio = 1; renderer.setPixelRatio(1); measure(); }
    }
    last = now;

    const y = scrollY - first;
    // 0 while the stack is the subject, 1 once the screen stands on its own.
    const leave = live ? inOut((y - openingH * 0.06) / (openingH * 0.86)) : 0;
    const enter = still ? 1 : easeOut((time - 0.1) / 2), open = still ? 1 : inOut((time - 0.9) / 2.2);
    px = damp(px, mx, 3, dt); py = damp(py, my, 3, dt);
    const drift = still ? 0 : 1;

    // The stack
    tilt.visible = leave < 0.995;
    tilt.position.set(home.x, home.y, 0);
    tilt.scale.setScalar(home.s);
    tilt.rotation.x = -1.06 + py * 0.16 + (1 - enter) * 0.75;
    turn.rotation.z = 0.66 + px * 0.4 - (1 - enter) * 0.9 + Math.sin(time * 0.35) * 0.05 * open * drift;
    const gap = 0.07 + open * (0.6 + py * 0.12);
    const bob = (i: number) => Math.sin(time * 0.7 - i * 0.6) * 0.012 * open * drift;
    slot.position.z = 1.5 * gap + bob(0);
    L.rest.forEach((l, i) => { l.position.z = (0.5 - i) * gap + bob(i + 1) - leave * (2.6 + i * 0.5); });

    const c = (time % 5) / 5, down = c < 0.5 ? inOut(c / 0.42) : 1 - inOut((c - 0.52) / 0.42);
    const a = slot.position.z - 0.03, b = L.rest[1].position.z + 0.03;
    pulse.visible = beam.visible = open > 0.9 && !still && leave < 0.04;
    pulse.position.set(0.28, -0.12, a + (b - a) * down);
    beam.position.set(0.28, -0.12, (a + b) / 2);
    beam.scale.y = Math.max(0.001, a - b);

    // The screen: from its place in the stack to standing upright
    tilt.updateMatrixWorld(true);
    slot.matrixWorld.decompose(pA, qA, sA);
    const middle = scrollY + innerHeight / 2;
    let goal = 0;
    if (live && tops.length) {
      // Position measured in apps: 1.5 is halfway between the second and third.
      for (let i = 0; i < tops.length; i++) if (middle > tops[i]) goal = i + (i < tops.length - 1 ? (middle - tops[i]) / (tops[i + 1] - tops[i]) : 0);
    }
    flow = damp(flow, goal, 7, dt);
    pB.set(stand.x, Math.sin(time * 0.6) * 0.012, 0);
    e.set(-0.03 + py * 0.14, -0.44 + px * 0.42 + Math.sin(flow * Math.PI) ** 2 * 0.3 * (Math.floor(flow) % 2 ? -1 : 1) * 0.8, 0.012);
    qB.setFromEuler(e);
    L.front.position.lerpVectors(pA, pB, leave);
    L.front.quaternion.slerpQuaternions(qA, qB, leave);
    L.front.scale.setScalar(sA.x + (stand.s - sA.x) * leave);
    L.thicken(leave);

    // What it is showing
    const current = live ? Math.min(screens.length - 1, Math.max(0, Math.round(goal))) : 0;
    if (current !== app) { app = current; page = 0; hold = 0; }
    else if (!still && (hold += dt) > 4) { hold = 0; page = (page + 1) % screens[app].length; }
    const want = screens[app][page];
    if (coming) {
      wipe = Math.min(1, wipe + dt / 0.95);
      L.screen.uniforms.t.value = inOut(wipe);
      if (wipe === 1) { shown = coming; coming = ""; L.screen.uniforms.a.value = texture(shown); L.screen.uniforms.t.value = 0; }
    } else if (want !== shown && loaded(want)) {
      coming = want; wipe = 0;
      L.screen.uniforms.b.value = texture(want);
    }

    renderer.render(scene, camera);

    // Labels hang off the right-hand edge of each layer
    const parts = [L.front, L.rest[0], L.rest[1]], lead = W < 900 ? 18 : 44;
    tags.forEach((el, i) => {
      const on = open > 0.75 + i * 0.08 && leave < 0.03;
      el.dataset.on = String(on);
      if (leave > 0.12) return;
      let X = -1e9, Y = 0;
      for (const [ex, ey] of [[PLATE.w / 2 - 0.04, PLATE.h / 2 - 0.2], [PLATE.w / 2, -PLATE.h / 2 + 0.3], [PLATE.w / 2, 0.3]]) {
        v.set(ex, ey, 0); parts[i].localToWorld(v); v.project(camera);
        const x = (v.x * 0.5 + 0.5) * W;
        if (x > X) { X = x; Y = (-v.y * 0.5 + 0.5) * H; }
      }
      el.style.transform = `translate3d(${(X + lead).toFixed(1)}px, ${(Y - 14).toFixed(1)}px, 0)`;
    });
    if (!still || time < 0.5 || coming) raf = requestAnimationFrame(frame);
  };
  function wake() { last = performance.now(); if (alive && visible && !raf) raf = requestAnimationFrame(frame); }

  measure();
  const ro = new ResizeObserver(() => { measure(); wake(); });
  ro.observe(canvas);
  ro.observe(document.body);
  const io = new IntersectionObserver(([x]) => { visible = x.isIntersecting; if (visible) wake(); });
  io.observe(canvas);
  addEventListener("pointermove", onMove, { passive: true });

  // The first screen is on its way; fetch the others once it has had its turn.
  const later = setTimeout(() => { if (live || !still) (live ? screens.flat() : screens[0]).forEach(texture); }, 1200);

  return () => {
    alive = false;
    cancelAnimationFrame(raf); clearTimeout(later);
    ro.disconnect(); io.disconnect();
    removeEventListener("pointermove", onMove);
    cache.forEach((t) => t.dispose());
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      for (const m of [o.material].flat()) { (m as THREE.MeshBasicMaterial).map?.dispose(); m.dispose(); }
    });
    env.dispose();
    renderer.dispose();
  };
}
