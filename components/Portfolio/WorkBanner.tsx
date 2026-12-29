"use client";

import { useEffect, useRef, useState } from "react";
import "./WorkBanner.css";

// [IMAGE SETUP] Apni 10 images ke exact filenames/extensions yahan likhein (folder: public/img/portfolio/)
const PORTFOLIO_IMAGES = [
  "corporate-1.jpg",
  "corporate-2.jpg",
  "rashmi-1.jpg",
  "rashmi-2.jpg",
  "ecatalogue-1.jpg",
  "ecatalogue-2.jpg",
  "photoshoot-1.jpg",
  "photoshoot-2.jpg",
  "skv-1.jpg",
  "preface-1.jpg",
];

// [IMAGE DATA] Yahan har project ka image path `/img/portfolio/...` ban raha hai
const projects = PORTFOLIO_IMAGES.map((file, i) => ({
  name: `Project ${String(i + 1).padStart(2, "0")}`,
  type: "Website Design & Development",
  url: "#",
  image: `/img/portfolio/${file}`, // <-- YE LINE IMAGE PATH HAI
}));

const COLS = 8;
const ROWS = 6;
const CW = 3.2;
const CH = 2.2;

const vertex = `
  uniform float uBend, uOpen;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    w.z -= (w.x * w.x + w.y * w.y) * uBend * (1.0 - uOpen);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const fragment = `
  uniform sampler2D uMap;
  uniform float uHover, uOpen, uAlpha;
  varying vec2 vUv;

  void main() {
    float focus = max(uHover, uOpen);
    vec2 uv = (vUv - 0.5) * (1.0 - uHover * 0.08 * (1.0 - uOpen)) + 0.5;
    vec3 color = texture2D(uMap, uv).rgb;
    float gray = dot(color, vec3(0.3, 0.59, 0.11));
    color = mix(vec3(gray) * 0.55, color, focus);
    gl_FragColor = vec4(color, uAlpha);
  }
`;

export default function WorkBanner() {
  const box = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const close = useRef<() => void>(() => {});
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
      const geometry = new THREE.PlaneGeometry(3, 2, 16, 12);

      // [IMAGE LOADER] Three.js yahan sabhi 10 local images ko texture me load karta hai
      const loader = new THREE.TextureLoader();
      const textures = projects.map((p) => loader.load(p.image)); // <-- YE LINE IMAGE LOAD KARTI HAI

      const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        // [IMAGE REPEAT] `% projects.length` se 10 images 48 tiles par repeat hoti hain
        const id = i % projects.length;
        const material = new THREE.ShaderMaterial({
          vertexShader: vertex,
          fragmentShader: fragment,
          transparent: true,
          uniforms: {
            uMap: { value: textures[id] }, // <-- YE LINE HAR TILE KO IMAGE TEXTURE DETI HAI
            uBend: { value: 0.02 },
            uHover: { value: 0 },
            uOpen: { value: 0 },
            uAlpha: { value: 1 },
          },
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.frustumCulled = false;
        scene.add(mesh);
        return {
          mesh,
          material,
          id,
          x: col * CW + (row % 2) * (CW / 2),
          y: row * CH,
          gx: 0,
          gy: 0,
        };
      });

      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight);
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.position.z = camera.aspect < 0.8 ? 13 : 10;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      const offset = { x: 0, y: 0 };
      const velocity = { x: 0, y: 0 };
      const pointer = { x: -9999, y: -9999, lastX: 0, lastY: 0, moved: 0, down: false };
      let selected: (typeof tiles)[number] | null = null;
      let hovered: (typeof tiles)[number] | null = null;

      const a = new THREE.Vector3();
      const b = new THREE.Vector3();
      const pick = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        const mx = (pointer.x / w) * 2 - 1;
        const my = 1 - (pointer.y / h) * 2;
        return (
          tiles.find(({ gx, gy }) => {
            const z = -(gx * gx + gy * gy) * 0.02;
            a.set(gx, gy, z).project(camera);
            b.set(gx + 1.5, gy + 1, z).project(camera);
            return Math.abs(mx - a.x) < Math.abs(b.x - a.x) && Math.abs(my - a.y) < Math.abs(b.y - a.y);
          }) ?? null
        );
      };

      const locate = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        pointer.x = e.clientX - r.left;
        pointer.y = e.clientY - r.top;
      };
      const down = (e: PointerEvent) => {
        locate(e);
        pointer.down = true;
        pointer.moved = 0;
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
        el.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        locate(e);
        if (!pointer.down || selected) return;
        const dx = e.clientX - pointer.lastX;
        const dy = e.clientY - pointer.lastY;
        pointer.moved += Math.abs(dx) + Math.abs(dy);
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
        velocity.x = dx * 0.011;
        velocity.y = -dy * 0.011;
        offset.x += velocity.x;
        offset.y += velocity.y;
      };
      const up = () => {
        if (pointer.down && pointer.moved < 8 && !selected) {
          selected = pick();
          if (selected) setOpen(selected.id);
        }
        pointer.down = false;
      };
      const cancel = () => (pointer.down = false);
      const leave = () => (pointer.x = -9999);

      close.current = () => {
        selected = null;
        setOpen(null);
      };
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && close.current();

      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", cancel);
      el.addEventListener("pointerleave", leave);
      window.addEventListener("keydown", onKey);

      const width = COLS * CW;
      const height = ROWS * CH;
      const wrap = (v: number, size: number) => ((((v + size / 2) % size) + size) % size) - size / 2;
      const lerp = THREE.MathUtils.lerp;
      let born = 0;

      const render = (time: number) => {
        if (!born) born = time;

        if (!pointer.down && !selected) {
          velocity.x *= 0.94;
          velocity.y *= 0.94;
          offset.x += velocity.x + 0.004;
          offset.y += velocity.y + 0.002;
        }

        hovered = selected || pointer.down ? null : pick();
        const speed = Math.min(Math.hypot(velocity.x, velocity.y), 0.3);
        const half = Math.tan(THREE.MathUtils.degToRad(22.5)) * (camera.position.z - 4);
        const fit = Math.min((half * 2 * camera.aspect * 0.86) / 3, (half * 2 * 0.52) / 2);

        tiles.forEach((tile, i) => {
          const u = tile.material.uniforms;
          const isOpen = tile === selected;
          tile.gx = wrap(tile.x + offset.x, width);
          tile.gy = wrap(tile.y - offset.y * -1, height);

          u.uOpen.value = lerp(u.uOpen.value, isOpen ? 1 : 0, 0.09);
          u.uHover.value = lerp(u.uHover.value, tile === hovered ? 1 : 0, 0.12);
          u.uAlpha.value = lerp(u.uAlpha.value, selected && !isOpen ? 0.08 : 1, 0.08);
          u.uBend.value = 0.02 + speed * 0.05;

          const t = Math.min(Math.max((time - born - (i % 13) * 70) / 1300, 0), 1);
          const intro = 1 - Math.pow(1 - t, 3);
          const o = u.uOpen.value;

          tile.mesh.position.set(
            lerp(tile.gx, 0, o),
            lerp(tile.gy, half * 0.14, o),
            lerp(-(1 - intro) * 25, 4, o)
          );
          tile.mesh.scale.setScalar(lerp(1, fit, o));
          tile.mesh.renderOrder = o > 0.01 ? 2 : 1;
          tile.material.depthTest = o < 0.01;
        });

        if (cursor.current) {
          cursor.current.style.transform = `translate(${pointer.x}px, ${pointer.y}px)`;
          cursor.current.style.opacity = hovered ? "1" : "0";
        }
        renderer.render(scene, camera);
      };

      const io = new IntersectionObserver(([entry]) => {
        renderer.setAnimationLoop(entry.isIntersecting ? render : null);
      });
      io.observe(el);

      cleanup = () => {
        renderer.setAnimationLoop(null);
        io.disconnect();
        window.removeEventListener("resize", resize);
        window.removeEventListener("keydown", onKey);
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", cancel);
        el.removeEventListener("pointerleave", leave);
        tiles.forEach((t) => t.material.dispose());
        textures.forEach((t) => t.dispose()); // <-- IMAGE TEXTURES MEMORY CLEANUP
        geometry.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  const project = open === null ? null : projects[open];

  return (
    <section className="wb">
      <div className="wb-canvas" ref={box} />
      <span className="wb-cursor" ref={cursor}>View</span>

      <h1 className={`wb-head ${project ? "wb-head--hide" : ""}`}>
        Selected Work
        <span>Drag anywhere. Click to open.</span>
      </h1>

      {project && (
        <div className="wb-detail">
          <button className="wb-close" onClick={() => close.current()}>
            Close ✕
          </button>
          <p>{project.type}</p>
          <h2>{project.name}</h2>
          <a href={project.url} className="wb-visit">
            <span>Visit Website</span>
          </a>
        </div>
      )}
    </section>
  );
}