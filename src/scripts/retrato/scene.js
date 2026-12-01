// One cloud of square points that is either the portrait or the three layers.
// Loaded on demand. Frames are drawn only while something is moving.
import {
  WebGLRenderer, Scene, OrthographicCamera, Group, Points, BufferGeometry, BufferAttribute, ShaderMaterial,
  Mesh, BoxGeometry, MeshBasicMaterial, EdgesGeometry, LineSegments, LineBasicMaterial, Vector2, Vector3, Color, Raycaster,
} from "three";
import PORTRAIT from "./portrait-data.js";

const SLAB = { w: 8, h: 0.26, d: 5 };
const HEIGHT = 10; // world height of the portrait
const STAGGER = 0.35;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wide = window.matchMedia("(min-width: 62rem)");

let hero, stage, sceneBox, callouts, status, resetButton, labelsText;
let world = null;
let enabled = false;

const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// Deterministic noise, so every visit draws the same shapes.
const noise = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

/* ---------- Shapes ---------- */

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
    // A soft relief (head bulge plus lightness) gives parallax when it turns.
    const head = Math.exp(-((x / 2.1) ** 2 + ((y - 0.7) / 2.5) ** 2));
    const z = 1.9 * head + (light - 0.5) * 0.3;
    points.push({ x, y, z, light });
  });
  return { points, width, cell };
}

function portraitTarget(portrait, dark) {
  return portrait.points.map(({ x, y, z, light }) => {
    const side = dark ? 0.05 + Math.pow(light, 1.2) * 0.85 : 0.05 + Math.pow(1 - light, 1.35) * 0.87;
    return [x, y, z, side * portrait.cell, 0, 1];
  });
}

function layerHeights(layer) {
  return [0, 1, 2].map((i) => (i - 1) * 1.15 + (i > layer ? 2 : 0));
}

function partBoxes(layer, count) {
  if (!count) return [];
  const span = SLAB.w - 1.8, isTrack = layer === 2;
  return Array.from({ length: count }, (_, i) => {
    const x = count === 1 ? 0 : -span / 2 + (span * i) / (count - 1);
    const h = isTrack ? 0.45 + i * 0.24 : 0.8;
    const z = isTrack ? 0.9 - (1.8 * i) / (count - 1) : i % 2 ? -0.8 : 0.8;
    return { x, y: SLAB.h / 2 + h / 2, z, w: 0.95, h, d: 0.95 };
  });
}

// A point on one of the twelve edges of a box, t in [0, 1).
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

// Assigns every point of the cloud to the layer drawing for this state.
function layerTarget(total, state, offset) {
  const ys = layerHeights(state.layer);
  const boxes = partBoxes(state.layer, state.count);
  const out = [];
  const push = (x, y, z, size, accent, alpha) => out.push([x, y - offset, z, size, accent, alpha]);

  const perPart = Math.floor((total * 0.3) / Math.max(1, boxes.length));
  boxes.forEach((box, p) => {
    const chosen = p === state.part;
    for (let i = 0; i < perPart; i++) {
      let local;
      if (i < perPart * 0.45) local = onEdge(box, (i + 0.5) / (perPart * 0.45));
      else {
        // The top face fills with a regular dot grid; denser when selected.
        const j = i - Math.ceil(perPart * 0.45), n = perPart - Math.ceil(perPart * 0.45), side = Math.ceil(Math.sqrt(n));
        local = [((j % side) / (side - 1) - 0.5) * box.w, box.h / 2, ((((j / side) | 0) / (side - 1)) - 0.5) * box.d];
      }
      push(box.x + local[0], ys[state.layer] + box.y + local[1], box.z + local[2], chosen ? 0.085 : 0.05, chosen ? 1 : 0, 1);
    }
  });

  const rest = total - out.length;
  const weights = ys.map((_, i) => (i === state.layer ? 2.6 : i > state.layer ? 0.7 : 1.2));
  const sum = weights.reduce((a, b) => a + b, 0);
  ys.forEach((y, layer) => {
    const n = layer === 2 ? total - out.length : Math.floor((rest * weights[layer]) / sum);
    const selected = layer === state.layer, above = layer > state.layer;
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
  uniform float progress; uniform float scale; uniform vec2 pointer; uniform float repel; uniform float aspect;
  varying float vAccent; varying float vAlpha;
  void main() {
    float t = clamp((progress - delay) / ${(1 - STAGGER).toFixed(2)}, 0.0, 1.0);
    t = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
    vec3 p = mix(position, toPosition, t);
    vec3 s = mix(style, toStyle, t);
    // Mid-flight the points scatter a little, like loose dust.
    p.z += sin(t * 3.14159) * (delay - 0.17) * 6.0;
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vec2 away = (clip.xy - pointer) * vec2(aspect, 1.0);
    float distance = length(away);
    float push = smoothstep(0.22, 0.0, distance) * repel;
    clip.xy += normalize(away + 0.0001) / vec2(aspect, 1.0) * push * 0.07;
    gl_Position = clip;
    gl_PointSize = max(1.0, s.x * scale) * (1.0 + push * 0.8);
    vAccent = max(s.y, push * 1.4); vAlpha = s.z;
  }`;
const fragment = `
  uniform vec3 ink; uniform vec3 accent;
  varying float vAccent; varying float vAlpha;
  void main() { gl_FragColor = vec4(mix(ink, accent, clamp(vAccent, 0.0, 1.0)), vAlpha);
    #include <colorspace_fragment>
  }`;

function build() {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.setAttribute("aria-hidden", "true");
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, -50, 50);
  camera.position.z = 20;
  const root = new Group();
  scene.add(root);

  const portrait = portraitPoints();
  const total = portrait.points.length;
  const geometry = new BufferGeometry();
  const attribute = (name) => geometry.setAttribute(name, new BufferAttribute(new Float32Array(total * 3), 3));
  ["position", "toPosition", "style", "toStyle"].forEach(attribute);
  geometry.setAttribute("delay", new BufferAttribute(Float32Array.from({ length: total }, (_, i) => noise(i, 1) * STAGGER), 1));
  const material = new ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, transparent: true, depthTest: false,
    uniforms: {
      progress: { value: 1 }, scale: { value: 1 }, pointer: { value: new Vector2(9, 9) }, repel: { value: 0 }, aspect: { value: 1 },
      ink: { value: new Color() }, accent: { value: new Color() },
    },
  });
  const cloud = new Points(geometry, material);
  cloud.frustumCulled = false;
  root.add(cloud);

  // The wire box that frames the portrait.
  const frame = new LineSegments(new EdgesGeometry(new BoxGeometry(portrait.width * 1.12, HEIGHT * 0.74, 3.6)),
    new LineBasicMaterial({ transparent: true, opacity: 0.35 }));
  frame.position.set(0, -0.35, 0.4);
  root.add(frame);

  // Invisible volumes used for clicks and for placing labels.
  const hidden = new MeshBasicMaterial({ visible: false });
  const slabs = [0, 1, 2].map((layer) => {
    const mesh = new Mesh(new BoxGeometry(SLAB.w, SLAB.h, SLAB.d), hidden);
    mesh.userData.layer = layer;
    root.add(mesh);
    return mesh;
  });
  const pieces = new Group();
  root.add(pieces);

  return {
    renderer, scene, camera, root, portrait, total, geometry, material, frame, slabs, pieces,
    state: null, k: 0, kFrom: 0, kTo: 0, start: 0, frameId: 0, labels: [],
    mouse: { x: 0, y: 0, tx: 0, ty: 0, ndc: new Vector2(9, 9), inside: 0 }, yaw: 0,
  };
}

function currentPoints() {
  const { geometry, material, total } = world;
  const a = geometry.attributes, t = material.uniforms.progress.value;
  for (let i = 0; i < total; i++) {
    const local = ease(clamp((t - a.delay.array[i]) / (1 - STAGGER), 0, 1));
    for (let k = 0; k < 3; k++) {
      const j = i * 3 + k;
      a.position.array[j] = mix(a.position.array[j], a.toPosition.array[j], local);
      a.style.array[j] = mix(a.style.array[j], a.toStyle.array[j], local);
    }
  }
}

// Pairs points by height so the shape flows from top to bottom without crossing.
function setTarget(target, animate) {
  const { geometry, material, total } = world;
  const a = geometry.attributes;
  if (animate) currentPoints();
  const order = Array.from({ length: total }, (_, i) => i).sort((i, j) => a.position.array[i * 3 + 1] - a.position.array[j * 3 + 1]);
  const sorted = target.slice().sort((p, q) => p[1] - q[1]);
  // Before the first drawing there are no positions yet, so keep the given order.
  const first = !animate;
  for (let n = 0; n < total; n++) {
    const i = first ? n : order[n];
    const p = first ? target[n] : sorted[n];
    a.toPosition.array.set([p[0], p[1], p[2]], i * 3);
    a.toStyle.array.set([p[3], p[4], p[5]], i * 3);
    if (first) { a.position.array.set([p[0], p[1], p[2]], i * 3); a.style.array.set([p[3], p[4], p[5]], i * 3); }
  }
  ["position", "toPosition", "style", "toStyle"].forEach((name) => { a[name].needsUpdate = true; });
  material.uniforms.progress.value = animate ? 0 : 1;
}

const isDark = () => document.documentElement.dataset.theme === "dark";
const layerOffset = (layer) => { const ys = layerHeights(layer); return (Math.min(...ys) + Math.max(...ys)) / 2 + 0.2; };

function targetFor(state) {
  return state.layer === null ? portraitTarget(world.portrait, isDark()) : layerTarget(world.total, state, layerOffset(state.layer));
}

function placeVolumes(state) {
  world.pieces.children.slice().forEach((mesh) => { mesh.geometry.dispose(); world.pieces.remove(mesh); });
  if (state.layer === null) return;
  const ys = layerHeights(state.layer), offset = layerOffset(state.layer);
  world.slabs.forEach((mesh, i) => { mesh.position.y = ys[i] - offset; });
  partBoxes(state.layer, state.count).forEach((box, i) => {
    const mesh = new Mesh(new BoxGeometry(box.w, box.h, box.d), world.slabs[0].material);
    mesh.position.set(box.x, ys[state.layer] - offset + box.y, box.z);
    mesh.userData = { part: i, height: box.h };
    world.pieces.add(mesh);
  });
}

function callout(text, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.tabIndex = -1; // The same actions exist as buttons in the page.
  button.className = "callout " + className;
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function placeLabels(state) {
  callouts.replaceChildren();
  world.labels = [];
  if (state.layer === null) return;
  world.slabs.forEach((mesh, i) => {
    const el = callout(labelsText[i], i === state.layer ? "on" : "", () => stage.setLayer(i));
    callouts.append(el);
    world.labels.push({ el, node: mesh, at: new Vector3(SLAB.w / 2, 0, -SLAB.d / 2) });
  });
  world.pieces.children.forEach((mesh, i) => {
    const el = callout(String(i + 1), "num" + (i === state.part ? " on" : ""), () => stage.setPart(i));
    callouts.append(el);
    world.labels.push({ el, node: mesh, at: new Vector3(0, mesh.userData.height / 2 + 0.1, 0), centred: true });
  });
}

function frameCamera() {
  const { camera, k } = world;
  const width = sceneBox.clientWidth, height = sceneBox.clientHeight, aspect = width / height;
  // Portrait: bottom of the shoulders on the bottom edge.
  const portraitHeight = Math.max(HEIGHT * 1.08, (world.portrait.width * 1.02) / aspect);
  const portraitY = portraitHeight / 2 - HEIGHT / 2;
  // Layers: leave room for the panel on the right and the selector below.
  const panel = wide.matches ? Math.min(432, width * 0.32) + 48 : 0;
  const free = (width - panel) / height;
  const layersHeight = Math.max(wide.matches ? 12 : 9.8, (width < 560 ? 10.6 : 13) / free);
  const viewHeight = mix(portraitHeight, layersHeight, k);
  const viewWidth = viewHeight * aspect;
  const shiftX = (panel / 2 / height) * layersHeight * k;
  const centreY = mix(portraitY, wide.matches ? -0.25 : 0, k);
  camera.left = -viewWidth / 2 + shiftX; camera.right = viewWidth / 2 + shiftX;
  camera.top = viewHeight / 2 + centreY; camera.bottom = -viewHeight / 2 + centreY;
  camera.updateProjectionMatrix();
  return { width, height, viewHeight };
}

function draw() {
  if (!world || !enabled) return;
  const { renderer, scene, camera, root, material, mouse, k, frame } = world;
  const { width, height, viewHeight } = frameCamera();
  if (!width || !height) return;
  root.rotation.set(
    mix(mouse.y * 0.16, 0.52 + mouse.y * 0.05, k),
    mix(mouse.x * 0.42, -0.78 + mouse.x * 0.12 + world.yaw, k),
    0, "XYZ");
  frame.material.opacity = 0.35 * (1 - k);
  material.uniforms.scale.value = (height / viewHeight) * renderer.getPixelRatio();
  material.uniforms.aspect.value = width / height;
  material.uniforms.pointer.value.copy(mouse.ndc);
  material.uniforms.repel.value = mouse.inside * (1 - k * 0.7);
  scene.updateMatrixWorld();
  renderer.render(scene, camera);
  const point = new Vector3();
  world.labels.forEach(({ el, node, at, centred }) => {
    node.localToWorld(point.copy(at)).project(camera);
    let x = ((point.x + 1) / 2) * width, y = ((1 - point.y) / 2) * height;
    x -= centred ? el.offsetWidth / 2 : -6;
    y -= centred ? el.offsetHeight : el.offsetHeight / 2;
    x = clamp(x, 4, width - el.offsetWidth - 4);
    y = clamp(y, 4, height - el.offsetHeight - 4);
    el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    el.style.opacity = String(k > 0.85 ? 1 : 0);
  });
}

// Runs only while the morph or the pointer easing is in progress.
function tick(now) {
  world.frameId = 0;
  const { mouse, material } = world;
  const duration = parseFloat(css("--dur-morph")) || 1;
  const t = clamp((now - world.start) / duration, 0, 1);
  material.uniforms.progress.value = world.start ? t : 1;
  world.k = world.start ? mix(world.kFrom, world.kTo, ease(t)) : world.kTo;
  mouse.x += (mouse.tx - mouse.x) * 0.09;
  mouse.y += (mouse.ty - mouse.y) * 0.09;
  draw();
  const moving = Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > 0.002;
  if ((world.start && t < 1) || moving) wake();
}
function wake() { if (enabled && !world.frameId) world.frameId = requestAnimationFrame(tick); }

function update(state, animate = true) {
  if (!world || !enabled) return;
  world.state = state;
  setTarget(targetFor(state), animate);
  placeVolumes(state);
  placeLabels(state);
  world.kFrom = world.k;
  world.kTo = state.layer === null ? 0 : 1;
  world.start = animate ? performance.now() : 0;
  if (!animate) world.k = world.kTo;
  if (state.layer === null) { world.yaw = 0; resetButton.hidden = true; }
  draw();
  wake();
}

function paint() {
  world.material.uniforms.ink.value.set(css("--ink"));
  world.material.uniforms.accent.value.set(css("--accent"));
  world.frame.material.color.set(css("--ink"));
}

function bindPointer(signal) {
  const { mouse } = world;
  let drag = null;
  hero.addEventListener("pointermove", (event) => {
    if (!enabled) return;
    const box = sceneBox.getBoundingClientRect();
    mouse.tx = clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1, 1);
    mouse.ty = clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1, 1);
    mouse.ndc.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    mouse.inside = event.pointerType === "touch" && !drag ? 0 : 1;
    if (drag && event.pointerId === drag.id) {
      const dx = event.clientX - drag.x;
      if (Math.abs(dx) > 6) drag.moved = true;
      if (drag.moved && world.state.layer !== null) {
        world.yaw = clamp(drag.yaw + dx * 0.006, -0.7, 0.7);
        resetButton.hidden = false;
      }
    }
    wake();
    draw();
  }, { signal });
  hero.addEventListener("pointerleave", () => { mouse.tx = 0; mouse.ty = 0; mouse.inside = 0; mouse.ndc.set(9, 9); wake(); }, { signal });
  const canvas = world.renderer.domElement;
  canvas.addEventListener("pointerdown", (event) => {
    if (drag) return;
    drag = { id: event.pointerId, x: event.clientX, yaw: world.yaw, moved: false };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointerup", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const clicked = !drag.moved;
    drag = null;
    if (event.pointerType === "touch") { mouse.inside = 0; mouse.ndc.set(9, 9); }
    if (clicked) pick(event);
  });
  canvas.addEventListener("pointercancel", () => { drag = null; });
}

function pick(event) {
  if (world.state.layer === null) { stage.setLayer(0); return; }
  const box = sceneBox.getBoundingClientRect();
  const ray = new Raycaster();
  ray.setFromCamera(new Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2), world.camera);
  // Pieces win over layers, so a faded layer never blocks them.
  const piece = ray.intersectObjects(world.pieces.children, false)[0];
  if (piece) { stage.setPart(piece.object.userData.part); return; }
  const slab = ray.intersectObjects(world.slabs, false)[0];
  if (slab && slab.object.userData.layer !== world.state.layer) stage.setLayer(slab.object.userData.layer);
}

function onState(state) {
  if (!world || !enabled) return;
  const previous = world.state;
  const reshaped = !previous || previous.layer !== state.layer || previous.mode !== state.mode;
  update(state, reshaped || previous.part !== state.part);
}

function resize() {
  if (!world || !sceneBox.clientWidth) return;
  world.renderer.setSize(sceneBox.clientWidth, sceneBox.clientHeight, false);
  draw();
}

/**
 * Mounts the scene inside the hero. Returns its controls, or null without WebGL.
 * @param {HTMLElement} root hero element
 * @param {{ setLayer(n: number): void, setPart(n: number): void, snapshot(): object }} controls
 */
export function mountScene(root, controls) {
  hero = root;
  stage = controls;
  sceneBox = root.querySelector("[data-scene]");
  callouts = root.querySelector("[data-callouts]");
  status = root.querySelector("[data-status]");
  resetButton = root.querySelector("[data-reset]");
  labelsText = JSON.parse(root.dataset.layers);

  const listeners = new AbortController();
  const { signal } = listeners;
  let themeWatch, sizeWatch;

  try {
    world = build();
  } catch (error) {
    console.warn("3D unavailable:", error);
    return null;
  }

  function show() {
    if (!world) return;
    enabled = true;
    sceneBox.classList.add("is-3d");
    world.renderer.domElement.hidden = false;
    callouts.hidden = false;
    status.textContent = "";
    paint();
    resize();
    update(stage.snapshot(), false);
  }
  function hide() {
    enabled = false;
    sceneBox.classList.remove("is-3d");
    if (world) world.renderer.domElement.hidden = true;
    callouts.hidden = true;
    resetButton.hidden = true;
  }
  function dispose() {
    hide();
    listeners.abort();
    themeWatch?.disconnect();
    sizeWatch?.disconnect();
    if (!world) return;
    cancelAnimationFrame(world.frameId);
    world.renderer.domElement.remove();
    world.geometry.dispose();
    world.material.dispose();
    world.renderer.dispose();
    world.renderer.forceContextLoss();
    callouts.replaceChildren();
    world = null;
  }

  sceneBox.prepend(world.renderer.domElement);
  bindPointer(signal);
  world.renderer.domElement.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    hide();
    status.textContent = hero.dataset.errorText;
  }, { signal });
  resetButton.addEventListener("click", () => { world.yaw = 0; resetButton.hidden = true; draw(); }, { signal });
  themeWatch = new MutationObserver(() => { if (world && enabled) { paint(); update(world.state, false); } });
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(sceneBox);
  show();
  return { show, hide, update: onState, dispose, isVisible: () => enabled, reducedMotion };
}
