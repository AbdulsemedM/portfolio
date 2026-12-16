import * as THREE from "three";

/** The parts of the opened-up app: rounded plates, studio light, and the face of each layer. */

export const PLATE = { w: 1, h: 2.085, r: 0.165 };
const COPPER = 0xb4532a;

function outline(w: number, h: number, r: number) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

function face(inset: number) {
  const w = PLATE.w - inset, h = PLATE.h - inset;
  const g = new THREE.ShapeGeometry(outline(w, h, PLATE.r - inset / 2), 28);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}

function slab(depth: number, bevel = 0.01) {
  const { w, h, r } = PLATE;
  const g = new THREE.ExtrudeGeometry(outline(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth: depth - bevel * 2, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 6, curveSegments: 36,
  });
  g.translate(0, 0, -(depth - bevel * 2) / 2);
  return g;
}

/** A photo studio in miniature: soft boxes around the object, so metal has something to reflect. */
export function studio(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x1c1716);
  const boxes: [number, number, number, number, number, number, number][] = [
    [-4, 5, 2, 3, 6, 6, 0xffffff], [5, 4, -1, 1.2, 7, 9, 0xffe1d0], [0, 6, -3, 8, 1.5, 5, 0xffffff],
    [0, -5, 3, 6, 2, 1.2, 0xd98a66], [-5, -1, 4, 1, 6, 2, 0xffffff], 
    // Behind and to the right: what the edge of the standing phone reflects.
    [4.2, 0.6, -3.4, 2.6, 8, 3.4, 0xffe6d8],
  ];
  for (const [x, y, z, w, h, power, color] of boxes) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  }
  const p = new THREE.PMREMGenerator(renderer);
  const target = p.fromScene(s, 0.025);
  p.dispose();
  s.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); o.material.dispose(); } });
  return target.texture;
}

/** Holds two pictures; `t` draws a soft line of light down the glass from one to the next. */
export function screenMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { a: { value: null }, b: { value: null }, t: { value: 0 } },
    vertexShader: "varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `uniform sampler2D a, b; uniform float t; varying vec2 u;
      void main(){
        float k = smoothstep(0., .35, t * 1.35 - (1. - u.y));
        gl_FragColor = vec4(mix(texture2D(a, u).rgb, texture2D(b, u).rgb, k), 1.);
        #include <colorspace_fragment>
      }`,
  });
}

type Draw = (g: CanvasRenderingContext2D) => void;

export function drawn(renderer: THREE.WebGLRenderer, draw: Draw) {
  const c = document.createElement("canvas");
  c.width = 1000; c.height = 2085;
  const g = c.getContext("2d")!;
  g.lineJoin = "round";
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

const bar = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.roundRect(x, y, w, h, r);
};

/** How one request is handled, including the way back when it has to be tried again. */
const logic = (family: string): Draw => (g) => {
  const steps: [string, number][] = [["Request", 270], ["Check", 690], ["Save", 1110], ["Reply", 1530]];
  g.strokeStyle = "#d98a66"; g.lineWidth = 9;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(500, steps[i][1] + 220); g.lineTo(500, steps[i + 1][1]); g.stroke(); }
  g.setLineDash([26, 20]);
  g.beginPath(); g.moveTo(750, 1220); g.lineTo(880, 1220); g.lineTo(880, 800); g.lineTo(750, 800); g.stroke();
  g.setLineDash([]);
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = `600 82px ${family}`;
  for (const [label, y] of steps) {
    const hot = label === "Save";
    bar(g, 250, y, 500, 220, 44);
    g.fillStyle = hot ? "#b4532a" : "#2a2321"; g.fill();
    g.lineWidth = 7; g.strokeStyle = hot ? "#e7a482" : "#8d5a44"; g.stroke();
    g.fillStyle = "#fff"; g.fillText(label, 500, y + 114);
  }
};

const data = (family: string): Draw => (g) => {
  g.textBaseline = "middle"; g.font = `600 62px ${family}`; g.fillStyle = "#e7a482";
  ["id", "status", "saved"].forEach((t, i) => g.fillText(t, [110, 350, 720][i], 230));
  for (let r = 0; r < 12; r++) {
    const y = 310 + r * 128;
    g.fillStyle = r % 2 ? "#241d1b" : "#2d2421"; bar(g, 70, y, 860, 108, 22); g.fill();
    g.fillStyle = "#a89a93"; bar(g, 110, y + 42, 150, 24, 12); g.fill();
    g.fillStyle = "#d8cec9"; bar(g, 350, y + 42, 190 + ((r * 67) % 120), 24, 12); g.fill();
    g.fillStyle = "#c8633a"; g.beginPath(); g.arc(770, y + 54, 20, 0, 7); g.fill();
  }
};

export interface Layers {
  /** The screen. It has its own thickness control because it turns into a whole phone. */
  front: THREE.Group;
  thicken: (k: number) => void;
  /** Logic, data and the case, in that order. */
  rest: THREE.Group[];
  screen: THREE.ShaderMaterial;
}

export function buildLayers(renderer: THREE.WebGLRenderer, env: THREE.Texture, family: string): Layers {
  const metal = new THREE.MeshPhysicalMaterial({ color: COPPER, metalness: 1, roughness: 0.26, clearcoat: 0.4, clearcoatRoughness: 0.2, envMap: env });
  const tray = metal.clone();
  tray.envMapIntensity = 0.4; tray.roughness = 0.36;
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x1b1615, metalness: 0.2, roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.3, envMap: env, envMapIntensity: 0.1, transparent: true, opacity: 0.95 });
  const screen = screenMaterial();

  const front = new THREE.Group();
  const D = 0.035;
  const body = new THREE.Mesh(slab(D), metal);
  const bezel = new THREE.Mesh(face(0.022), new THREE.MeshBasicMaterial({ color: 0x060505 }));
  const lit = new THREE.Mesh(face(0.06), screen);
  front.add(body, bezel, lit);
  const keys = new THREE.Group();
  for (const [x, y, h] of [[1, 0.3, 0.3], [-1, 0.42, 0.17], [-1, 0.2, 0.17], [-1, 0.62, 0.08]]) {
    const k = new THREE.Mesh(new THREE.BoxGeometry(0.014, h, 0.034), metal);
    k.position.set(x * (PLATE.w / 2 + 0.004), y, 0);
    keys.add(k);
  }
  front.add(keys);
  const thicken = (k: number) => {
    const s = 1 + k * 1.9;
    body.scale.z = s;
    // Keep the face where it is and grow backwards, so nothing jumps towards the viewer.
    body.position.z = -(D * (s - 1)) / 2;
    bezel.position.z = D / 2 + 0.0012; lit.position.z = D / 2 + 0.0026;
    keys.position.z = body.position.z; keys.scale.setScalar(Math.max(0.001, k)); keys.visible = k > 0.5;
  };
  thicken(0);

  const plate = (material: THREE.Material, depth: number, map?: THREE.Texture) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(slab(depth), material));
    if (map) {
      const m = new THREE.Mesh(face(0.03), new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }));
      m.position.z = depth / 2 + 0.004;
      g.add(m);
    }
    return g;
  };
  return {
    front, thicken, screen,
    rest: [plate(glass, 0.03, drawn(renderer, logic(family))), plate(glass, 0.03, drawn(renderer, data(family))), plate(tray, 0.085)],
  };
}
