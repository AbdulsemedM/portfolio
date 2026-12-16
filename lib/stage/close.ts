import * as THREE from "three";
import { PLATE, buildLayers, drawn, studio } from "./models";

export interface ClosingOptions {
  canvas: HTMLCanvasElement;
  /** 0 while the layers lie open, 1 once they have closed. Read on every frame. */
  progress: () => number;
  onReady: () => void;
  /** Called when the finished phone switches on, and again if it opens back up. */
  onLit: (lit: boolean) => void;
}

const clamp = (t: number) => Math.min(1, Math.max(0, t));
const part = (t: number, a: number, b: number) => { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));

const CAMERA = 12, FOV = 20;
/** Where each layer lies once they touch, given how thick they are. */
const REST = [0.075, 0.0415, 0.0105, -0.048];

/** The opening, played the other way: the layers settle into one phone, it stands up, and its screen comes on empty. */
export function runClosing({ canvas, progress, onReady, onLit }: ClosingOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.z = CAMERA;
  const env = studio(renderer);
  const family = getComputedStyle(canvas).fontFamily;
  const L = buildLayers(renderer, env, family);
  const tilt = new THREE.Group(), turn = new THREE.Group();
  turn.add(L.front, ...L.rest);
  tilt.add(turn);
  scene.add(tilt);

  const off = drawn(renderer, (g) => { g.fillStyle = "#0c0a09"; g.fillRect(0, 0, 1000, 2085); });
  const on = drawn(renderer, (g) => {
    const fill = g.createLinearGradient(0, 0, 0, 2085);
    fill.addColorStop(0, "#ffffff"); fill.addColorStop(1, "#f0e8e4");
    g.fillStyle = fill; g.fillRect(0, 0, 1000, 2085);
    g.fillStyle = "#0c0a09"; g.beginPath(); g.roundRect(345, 52, 310, 88, 44); g.fill();
    g.fillStyle = "#2a2320"; g.beginPath(); g.roundRect(330, 2012, 340, 13, 7); g.fill();
    g.fillStyle = "#b3a59d"; g.textBaseline = "middle"; g.font = `500 138px ${family}`;
    g.letterSpacing = "-5px"; g.fillText("Untitled", 108, 420);
  });
  L.screen.uniforms.a.value = off;
  L.screen.uniforms.b.value = on;

  // A text cursor, waiting to replace that word.
  const caret = new THREE.Mesh(new THREE.PlaneGeometry(0.013, 0.15), new THREE.MeshBasicMaterial({ color: 0xb4532a, transparent: true, toneMapped: false }));
  caret.position.set(-0.382, 0.612, 0.0225);
  L.front.add(caret);

  let W = 1, H = 1, vw = 1, vh = 1, small = false;
  const measure = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    if (!W || !H) return;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    vh = 2 * CAMERA * Math.tan((FOV * Math.PI) / 360);
    vw = vh * camera.aspect;
    small = innerWidth < 900;
  };

  let mx = 0, my = 0, px = 0, py = 0;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
  };

  let raf = 0, last = 0, time = 0, ready = false, alive = true, visible = false;
  let p = still ? 1 : progress(), lit = false, glow = still ? 1 : 0, blink = 0;

  const frame = (now: number) => {
    raf = 0;
    if (!alive || !visible) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now; time += dt;
    p = still ? 1 : damp(p, progress(), 6, dt);
    px = damp(px, mx, 3, dt); py = damp(py, my, 3, dt);

    const shut = part(p, 0, 0.62), up = part(p, 0.28, 0.96), drift = still ? 0 : 1;
    const bob = (i: number) => Math.sin(time * 0.7 - i * 0.6) * 0.012 * (1 - shut) * drift;
    const gap = 0.667;
    const at = (i: number) => (1.5 - i) * gap + (REST[i] - (1.5 - i) * gap) * shut + bob(i);
    L.front.position.z = at(0);
    L.rest.forEach((l, i) => { l.position.z = at(i + 1); });

    const lying = small ? Math.min(0.8, vw * 0.36) : Math.min(1.3, vw * 0.2);
    const standing = Math.min((vh * (small ? 0.84 : 0.76)) / PLATE.h, vw * 0.5);
    tilt.position.set(small ? 0 : vw * 0.22, Math.sin(time * 0.6) * 0.014 * up * drift, 0);
    tilt.scale.setScalar(lying + (standing - lying) * up);
    tilt.rotation.set(-1.06 + 1.02 * up + py * 0.14, (-0.42 + px * 0.36) * up, 0);
    turn.rotation.z = (0.66 + px * 0.3) * (1 - up) + 0.012 * up;

    const now_ = p > 0.93 || (lit && p > 0.8);
    if (now_ !== lit) { lit = now_; blink = 0; onLit(lit); }
    glow = still ? 1 : clamp(glow + (lit ? dt / 0.9 : -dt / 0.3));
    L.screen.uniforms.t.value = part(glow, 0, 1);
    blink += dt;
    caret.material.opacity = glow < 1 ? 0 : still ? 1 : part(Math.cos(blink * 5.4), -0.25, 0.25);

    renderer.render(scene, camera);
    if (!ready) { ready = true; onReady(); }
    if (!still) raf = requestAnimationFrame(frame);
  };
  const wake = () => { last = 0; if (alive && visible && !raf) raf = requestAnimationFrame(frame); };

  measure();
  const ro = new ResizeObserver(() => { measure(); wake(); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([x]) => { visible = x.isIntersecting; if (visible) wake(); });
  io.observe(canvas);
  addEventListener("pointermove", onMove, { passive: true });

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    removeEventListener("pointermove", onMove);
    off.dispose(); on.dispose();
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      for (const m of [o.material].flat()) { (m as THREE.MeshBasicMaterial).map?.dispose(); m.dispose(); }
    });
    env.dispose();
    renderer.dispose();
  };
}
