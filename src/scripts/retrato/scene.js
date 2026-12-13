// One cloud of square points that is the portrait (position 0) or the three method
// layers (positions 1 to 3). Loaded on demand; the scroll position drives it.
import {
  WebGLRenderer, Scene, OrthographicCamera, Group, Points, BufferGeometry, BufferAttribute, ShaderMaterial,
  Mesh, BoxGeometry, MeshBasicMaterial, EdgesGeometry, LineSegments, LineBasicMaterial, Vector2, Vector3, Color, Raycaster,
  Matrix3, Matrix4, Euler,
} from "three";
import PORTRAIT from "./portrait-data.js";

const SLAB = { w: 8, h: 0.26, d: 5 };
const HEIGHT = 10; // world height of the portrait
// Share of each transition spent waiting for a point's turn. The portrait leaves as a
// front that climbs from the shoulders, so the face stays whole while it can be read;
// between layers the turns are random.
const SWEEP = 0.6;
const STAGGER = 0.35;
// Ranks mixed across the height that also keep their left to right order.
const BAND = 400;
// World size the three layers need once turned.
const LAYERS = { w: 11.4, h: 9.2, y: 0.25 };

const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const noise = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

/* ---------- Shapes (same drawing as the published site) ---------- */

function portraitPoints() {
  const { cols, rows, cells } = PORTRAIT;
  const bytes = Uint8Array.from(atob(cells), (c) => c.charCodeAt(0));
  const width = (HEIGHT * cols) / rows, cell = HEIGHT / rows;
  const points = [];
  bytes.forEach((value, i) => {
    if (!value) return;
    const x = ((i % cols) + 0.5) * cell - width / 2;
    const y = HEIGHT / 2 - (((i / cols) | 0) + 0.5) * cell;
    const light = (value - 1) / 254;
    const head = Math.exp(-((x / 2.1) ** 2 + ((y - 0.7) / 2.5) ** 2));
    points.push({ x, y, z: 1.9 * head + (light - 0.5) * 0.3, light });
  });
  return { points, width, cell };
}

const portraitTarget = (portrait, dark) => portrait.points.map(({ x, y, z, light }) => {
  const side = dark ? 0.05 + Math.pow(light, 1.2) * 0.85 : 0.05 + Math.pow(1 - light, 1.35) * 0.87;
  return [x, y, z, side * portrait.cell, 0, 1];
});

const layerHeights = (layer) => [0, 1, 2].map((i) => (i - 1) * 1.15 + (i > layer ? 2 : 0));
const layerOffset = (layer) => { const ys = layerHeights(layer); return (Math.min(...ys) + Math.max(...ys)) / 2 + 0.2; };

function partBoxes(layer, count) {
  const span = SLAB.w - 1.8, isTrack = layer === 2;
  return Array.from({ length: count }, (_, i) => {
    const x = count === 1 ? 0 : -span / 2 + (span * i) / (count - 1);
    const h = isTrack ? 0.45 + i * 0.24 : 0.8;
    const z = isTrack ? 0.9 - (1.8 * i) / (count - 1) : i % 2 ? -0.8 : 0.8;
    return { x, y: SLAB.h / 2 + h / 2, z, w: 0.95, h, d: 0.95 };
  });
}

function onEdge(box, t) {
  const { w, h, d } = box;
  const lengths = [w, w, w, w, h, h, h, h, d, d, d, d];
  let at = t * (4 * (w + h + d)), edge = 0;
  while (at > lengths[edge]) at -= lengths[edge++];
  const a = at / lengths[edge] - 0.5, s = edge % 2 ? 0.5 : -0.5, u = edge % 4 < 2 ? -0.5 : 0.5;
  if (edge < 4) return [a * w, s * h, u * d];
  if (edge < 8) return [s * w, a * h, u * d];
  return [s * w, u * h, a * d];
}

function layerTarget(total, layer, count, part) {
  const ys = layerHeights(layer), offset = layerOffset(layer);
  const boxes = partBoxes(layer, count);
  const out = [];
  const push = (x, y, z, size, accent, alpha) => out.push([x, y - offset, z, size, accent, alpha]);
  const perPart = Math.floor((total * 0.3) / boxes.length);
  boxes.forEach((box, p) => {
    const chosen = p === part;
    for (let i = 0; i < perPart; i++) {
      let local;
      if (i < perPart * 0.45) local = onEdge(box, (i + 0.5) / (perPart * 0.45));
      else {
        const j = i - Math.ceil(perPart * 0.45), n = perPart - Math.ceil(perPart * 0.45), side = Math.ceil(Math.sqrt(n));
        local = [((j % side) / (side - 1) - 0.5) * box.w, box.h / 2, ((((j / side) | 0) / (side - 1)) - 0.5) * box.d];
      }
      push(box.x + local[0], ys[layer] + box.y + local[1], box.z + local[2], chosen ? 0.085 : 0.05, chosen ? 1 : 0, 1);
    }
  });
  const rest = total - out.length;
  const weights = ys.map((_, i) => (i === layer ? 2.6 : i > layer ? 0.7 : 1.2));
  const sum = weights.reduce((a, b) => a + b, 0);
  ys.forEach((y, l) => {
    const n = l === 2 ? total - out.length : Math.floor((rest * weights[l]) / sum);
    const selected = l === layer, above = l > layer;
    const edges = Math.floor(n * (above ? 0.8 : 0.45));
    for (let i = 0; i < n; i++) {
      let x, py, z;
      if (i < edges) [x, py, z] = onEdge(SLAB, (i + 0.5) / edges);
      else {
        const j = i - edges, m = n - edges, cols = Math.max(2, Math.round(Math.sqrt(m * (SLAB.w / SLAB.d)))), rows = Math.max(2, Math.ceil(m / cols));
        x = ((j % cols) / (cols - 1) - 0.5) * SLAB.w * 0.97;
        z = ((((j / cols) | 0) / (rows - 1)) - 0.5) * SLAB.d * 0.97;
        py = SLAB.h / 2;
      }
      const edge = i < edges;
      push(x, y + py, z, edge ? 0.05 : selected ? 0.04 : 0.026, selected && edge ? 1 : 0, above ? 0.4 : 1);
    }
  });
  return out;
}

/* ---------- Renderer ---------- */

const vertex = `
  attribute vec3 toPosition; attribute vec3 style; attribute vec3 toStyle; attribute float delay;
  uniform float progress; uniform float stagger; uniform mat3 turn; uniform mat3 toTurn; uniform float scale; uniform vec2 pointer; uniform float repel; uniform float aspect; uniform float portrait;
  varying float vAccent; varying float vAlpha;
  float chance(float k) { return fract(sin(dot(position.xy, vec2(12.9898, 78.233)) + k) * 43758.5453); }
  void main() {
    float t = clamp((progress - delay) / (1.0 - stagger), 0.0, 1.0);
    t = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
    // Each point turns only as it travels: the part still being the portrait stays facing front.
    vec3 p = mix(turn * position, toTurn * toPosition, t);
    vec3 s = mix(style, toStyle, t);
    p.z += sin(t * 3.14159) * (fract(delay * 97.0) - 0.5) * 2.0;
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vec2 away = (clip.xy - pointer) * vec2(aspect, 1.0);
    // On the portrait the pointer takes points apart one by one instead of bending the face;
    // on the layers it pushes them aside.
    float whole = portrait * (1.0 - t);
    float push = smoothstep(0.22, 0.0, length(away)) * repel * (1.0 - whole);
    float near = smoothstep(0.3, 0.05, length(away)) * repel * whole;
    float first = chance(1.0) * 0.75;
    float loose = smoothstep(first, first + 0.25, near);
    float angle = chance(2.0) * 6.28318;
    clip.xy += normalize(away + 0.0001) / vec2(aspect, 1.0) * push * 0.07;
    clip.xy += vec2(cos(angle), sin(angle)) / vec2(aspect, 1.0) * loose * (0.02 + 0.12 * chance(3.0) * chance(3.0));
    gl_Position = clip;
    gl_PointSize = max(1.0, s.x * scale) * (1.0 + push * 0.8) * mix(1.0, 0.5 + chance(4.0), loose);
    vAccent = max(s.y, max(push * 1.4, loose * step(0.6, chance(5.0)))); vAlpha = s.z;
  }`;
const fragment = `
  uniform vec3 ink; uniform vec3 accent;
  varying float vAccent; varying float vAlpha;
  void main() { gl_FragColor = vec4(mix(ink, accent, clamp(vAccent, 0.0, 1.0)), vAlpha);
    #include <colorspace_fragment>
  }`;

/**
 * @param {{ stage: HTMLElement, holder: HTMLElement, callouts: HTMLElement, areas: () => { portrait: DOMRect, layers: DOMRect },
 *   names: string[], onPortrait(): void, onLayer(n: number): void, onPart(layer: number, part: number): void, onLost(): void }} options
 * @returns scene controls, or null without WebGL
 */
export function mountScene(options) {
  const { stage, holder, callouts } = options;
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (error) {
    console.warn("3D unavailable:", error);
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.setAttribute("aria-hidden", "true");
  holder.append(renderer.domElement);

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, -80, 80);
  camera.position.z = 20;
  const root = new Group();
  scene.add(root);

  const portrait = portraitPoints();
  const total = portrait.points.length;
  const geometry = new BufferGeometry();
  const names = ["position", "toPosition", "style", "toStyle"];
  names.forEach((name) => geometry.setAttribute(name, new BufferAttribute(new Float32Array(total * 3), 3)));
  const lowest = Math.min(...portrait.points.map((p) => p.y)), highest = Math.max(...portrait.points.map((p) => p.y));
  const sweep = Float32Array.from(portrait.points, ({ y }, i) => ((y - lowest) / (highest - lowest) * 0.92 + noise(i, 1) * 0.08) * SWEEP);
  const scatter = Float32Array.from({ length: total }, (_, i) => noise(i, 1) * STAGGER);
  geometry.setAttribute("delay", new BufferAttribute(new Float32Array(total), 1));
  const material = new ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, transparent: true, depthTest: false,
    uniforms: {
      progress: { value: 0 }, stagger: { value: SWEEP }, turn: { value: new Matrix3() }, toTurn: { value: new Matrix3() }, scale: { value: 1 }, pointer: { value: new Vector2(9, 9) }, repel: { value: 0 }, aspect: { value: 1 }, portrait: { value: 1 },
      ink: { value: new Color() }, accent: { value: new Color() },
    },
  });
  const cloud = new Points(geometry, material);
  cloud.frustumCulled = false;
  scene.add(cloud); // Not in root: the shader turns each point on its own.

  const frame = new LineSegments(new EdgesGeometry(new BoxGeometry(portrait.width * 1.12, HEIGHT * 0.74, 3.6)),
    new LineBasicMaterial({ transparent: true, opacity: 0.35 }));
  frame.position.set(0, -0.35, 0.4);
  root.add(frame);

  // Invisible volumes for clicks and for placing labels.
  const hidden = new MeshBasicMaterial({ visible: false });
  const slabs = [0, 1, 2].map((layer) => {
    const mesh = new Mesh(new BoxGeometry(SLAB.w, SLAB.h, SLAB.d), hidden);
    mesh.userData.layer = layer;
    root.add(mesh);
    return mesh;
  });
  const pieces = new Group();
  root.add(pieces);

  let config = { counts: [4, 4, 4], parts: [-1, -1, -1] };
  let keys = [], segment = -1, labelled = -1, labels = [];
  let position = 0, frameId = 0, yaw = 0, disposed = false;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, ndc: new Vector2(), at: new Vector2(), inside: 0, power: 0 };

  const rotation = new Matrix4(), euler = new Euler();
  const turnTo = (uniform, x, y) => uniform.value.setFromMatrix4(rotation.makeRotationFromEuler(euler.set(x, y, 0, "XYZ")));

  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const isDark = () => document.documentElement.dataset.theme === "dark";

  // Every drawing is sorted by height, so each point keeps one path through all of them.
  // Inside each band of ranks, left stays left, so the paths do not cross the whole face.
  function ranked(shape) {
    const order = Array.from({ length: total }, (_, i) => i).sort((a, b) => shape[a][1] - shape[b][1]);
    for (let start = 0; start < total; start += BAND) {
      order.slice(start, start + BAND).sort((a, b) => shape[a][0] - shape[b][0]).forEach((point, i) => { order[start + i] = point; });
    }
    return order;
  }

  function build() {
    const portraitShape = portraitTarget(portrait, isDark());
    const order = ranked(portraitShape);
    const layers = [0, 1, 2].map((layer) => {
      const shape = layerTarget(total, layer, config.counts[layer], config.parts[layer]);
      const out = new Array(total);
      ranked(shape).forEach((target, rank) => { out[order[rank]] = shape[target]; });
      return out;
    });
    keys = [portraitShape, ...layers].map((shape) => {
      const place = new Float32Array(total * 3), look = new Float32Array(total * 3);
      shape.forEach((p, i) => { place.set([p[0], p[1], p[2]], i * 3); look.set([p[3], p[4], p[5]], i * 3); });
      return { place, look };
    });
    segment = -1;
    labelled = -1;
  }

  function upload(next) {
    segment = next;
    const a = geometry.attributes, from = keys[next], to = keys[next + 1];
    a.position.array.set(from.place); a.style.array.set(from.look);
    a.toPosition.array.set(to.place); a.toStyle.array.set(to.look);
    a.delay.array.set(next === 0 ? sweep : scatter);
    material.uniforms.stagger.value = next === 0 ? SWEEP : STAGGER;
    material.uniforms.portrait.value = next === 0 ? 1 : 0;
    [...names, "delay"].forEach((name) => { a[name].needsUpdate = true; });
  }

  function label(text, className, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.tabIndex = -1; // The same actions exist as buttons in the page.
    button.className = "callout " + className;
    button.textContent = text;
    button.addEventListener("click", onClick);
    return button;
  }

  function place(layer) {
    labelled = layer;
    callouts.replaceChildren();
    labels = [];
    pieces.children.slice().forEach((mesh) => { mesh.geometry.dispose(); pieces.remove(mesh); });
    if (layer < 0) return;
    const ys = layerHeights(layer), offset = layerOffset(layer);
    slabs.forEach((mesh, i) => {
      mesh.position.y = ys[i] - offset;
      const el = label(options.names[i], i === layer ? "on" : "", () => options.onLayer(i));
      callouts.append(el);
      labels.push({ el, node: mesh, at: new Vector3(SLAB.w / 2, 0, -SLAB.d / 2) });
    });
    partBoxes(layer, config.counts[layer]).forEach((box, i) => {
      const mesh = new Mesh(new BoxGeometry(box.w, box.h, box.d), hidden);
      mesh.position.set(box.x, ys[layer] - offset + box.y, box.z);
      mesh.userData = { part: i };
      pieces.add(mesh);
      const el = label(String(i + 1), "num" + (i === config.parts[layer] ? " on" : ""), () => options.onPart(layer, i));
      callouts.append(el);
      labels.push({ el, node: mesh, at: new Vector3(0, box.h / 2 + 0.1, 0), centred: true });
    });
  }

  // The camera blends from "portrait in its area" to "layers in theirs".
  function frameCamera(k) {
    const box = holder.getBoundingClientRect();
    const width = box.width, height = box.height;
    const { portrait: p, layers: l } = options.areas();
    const view = (area, w, h, anchor) => {
      const unit = Math.max(w / area.width, h / area.height); // world units per pixel
      const x = -(area.left - box.left + area.width / 2 - width / 2) * unit;
      const y = anchor === "bottom"
        ? -HEIGHT / 2 + (area.bottom - box.top - height / 2) * unit
        : LAYERS.y + (area.top - box.top + area.height / 2 - height / 2) * unit;
      return { x, y, unit };
    };
    const a = view(p, portrait.width * 1.02, HEIGHT * 1.04, "bottom");
    const b = view(l, LAYERS.w, LAYERS.h, "centre");
    const unit = mix(a.unit, b.unit, k), x = mix(a.x, b.x, k), y = mix(a.y, b.y, k);
    camera.left = x - (width * unit) / 2; camera.right = x + (width * unit) / 2;
    camera.top = y + (height * unit) / 2; camera.bottom = y - (height * unit) / 2;
    camera.updateProjectionMatrix();
    return { width, height, unit };
  }

  function draw() {
    if (disposed || !stage.clientWidth) return;
    const next = Math.min(2, Math.floor(position));
    if (next !== segment) upload(next);
    material.uniforms.progress.value = clamp(position - next, 0, 1);
    const k = clamp(position, 0, 1);
    const eased = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const stop = Math.round(position);
    const settled = stop >= 1 && Math.abs(position - stop) < 0.06;
    const layer = stop >= 1 ? stop - 1 : -1;
    if (layer !== labelled) place(layer);
    const front = [mouse.y * 0.06, mouse.x * 0.14]; // Slight, so the face does not stretch.
    const turned = [0.52 + mouse.y * 0.05, -0.78 + mouse.x * 0.12 + yaw];
    root.rotation.set(mix(front[0], turned[0], eased), mix(front[1], turned[1], eased), 0, "XYZ");
    turnTo(material.uniforms.turn, ...(next === 0 ? front : turned));
    turnTo(material.uniforms.toTurn, ...turned);
    // On narrow screens the box would show as two stray rules.
    frame.material.opacity = holder.clientWidth < 640 ? 0 : 0.35 * (1 - eased);
    const { width, height, unit } = frameCamera(eased);
    material.uniforms.scale.value = renderer.getPixelRatio() / unit;
    material.uniforms.aspect.value = width / height;
    material.uniforms.pointer.value.copy(mouse.at);
    material.uniforms.repel.value = mouse.power * (1 - eased * 0.7);
    scene.updateMatrixWorld();
    renderer.render(scene, camera);
    const area = options.areas().layers, box = holder.getBoundingClientRect();
    const point = new Vector3();
    labels.forEach(({ el, node, at, centred }) => {
      node.localToWorld(point.copy(at)).project(camera);
      let x = ((point.x + 1) / 2) * width, y = ((1 - point.y) / 2) * height;
      x -= centred ? el.offsetWidth / 2 : -6;
      y -= centred ? el.offsetHeight : el.offsetHeight / 2;
      x = clamp(x, area.left - box.left + 4, area.right - box.left - el.offsetWidth - 4);
      y = clamp(y, area.top - box.top + 4, area.bottom - box.top - el.offsetHeight - 4);
      el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      el.hidden = !settled;
    });
  }

  // Frames are drawn only while the pointer easing is in progress.
  function tick() {
    frameId = 0;
    mouse.x += (mouse.tx - mouse.x) * 0.09;
    mouse.y += (mouse.ty - mouse.y) * 0.09;
    // The loosened patch trails the pointer and closes again slowly once it leaves.
    mouse.at.lerp(mouse.ndc, 0.2);
    mouse.power += (mouse.inside - mouse.power) * 0.09;
    draw();
    if (Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) + mouse.at.distanceTo(mouse.ndc)
      + Math.abs(mouse.inside - mouse.power) > 0.002) wake();
  }
  function wake() { if (!disposed && !frameId) frameId = requestAnimationFrame(tick); }

  function paint() {
    material.uniforms.ink.value.set(css("--ink"));
    material.uniforms.accent.value.set(css("--accent"));
    frame.material.color.set(css("--ink"));
  }

  function resize() {
    if (!holder.clientWidth) return;
    renderer.setSize(holder.clientWidth, holder.clientHeight, false);
    draw();
  }

  const listeners = new AbortController();
  const { signal } = listeners;
  let drag = null;
  stage.addEventListener("pointermove", (event) => {
    const box = holder.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 2 - 1, y = ((event.clientY - box.top) / box.height) * 2 - 1;
    mouse.tx = clamp(x, -1, 1); mouse.ty = clamp(y, -1, 1);
    mouse.ndc.set(x, -y);
    mouse.inside = event.pointerType === "touch" ? 0 : 1;
    if (mouse.power < 0.01) mouse.at.copy(mouse.ndc); // Arrive where the pointer is.
    if (drag && event.pointerId === drag.id) {
      const dx = event.clientX - drag.x;
      if (Math.abs(dx) > 6) drag.moved = true;
      if (drag.moved && position > 0.9) yaw = clamp(drag.yaw + dx * 0.006, -0.7, 0.7);
    }
    wake();
  }, { signal });
  stage.addEventListener("pointerleave", () => { mouse.tx = 0; mouse.ty = 0; mouse.inside = 0; wake(); }, { signal });
  const canvas = renderer.domElement;
  canvas.addEventListener("pointerdown", (event) => { drag = { id: event.pointerId, x: event.clientX, yaw, moved: false }; }, { signal });
  canvas.addEventListener("pointercancel", () => { drag = null; }, { signal });
  canvas.addEventListener("pointerup", (event) => {
    const clicked = drag && !drag.moved;
    drag = null;
    if (!clicked) return;
    if (position < 0.5) { options.onPortrait(); return; }
    const box = holder.getBoundingClientRect();
    const ray = new Raycaster();
    ray.setFromCamera(new Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2), camera);
    const piece = ray.intersectObjects(pieces.children, false)[0];
    if (piece) { options.onPart(labelled, piece.object.userData.part); return; }
    const slab = ray.intersectObjects(slabs, false)[0];
    if (slab && slab.object.userData.layer !== labelled) options.onLayer(slab.object.userData.layer);
  }, { signal });
  canvas.addEventListener("webglcontextlost", (event) => { event.preventDefault(); options.onLost(); }, { signal });

  const themeWatch = new MutationObserver(() => { paint(); build(); draw(); });
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(holder);

  build();
  paint();
  resize();

  return {
    setPosition(value) { position = clamp(value, 0, 3); if (position < 0.9) yaw = 0; draw(); },
    configure(next) { config = next; build(); draw(); },
    resize,
    dispose() {
      disposed = true;
      listeners.abort(); themeWatch.disconnect(); sizeWatch.disconnect();
      cancelAnimationFrame(frameId);
      canvas.remove(); callouts.replaceChildren();
      geometry.dispose(); material.dispose(); renderer.dispose();
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss();
    },
  };
}
