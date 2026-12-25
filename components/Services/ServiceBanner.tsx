"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./ServiceBanner.css";

// apni images yahan badlo
const services = [
  { name: "Web Design", text: "Layouts made around your brand and your customers.", image: "https://picsum.photos/seed/preface-s1/1600/1000" },
  { name: "Development", text: "Fast, responsive websites built with React and Next.js.", image: "https://picsum.photos/seed/preface-s2/1600/1000" },
  { name: "UI/UX Design", text: "Clear and simple journeys that are easy to use.", image: "https://picsum.photos/seed/preface-s3/1600/1000" },
  { name: "SEO", text: "A search friendly structure so people can find you.", image: "https://picsum.photos/seed/preface-s4/1600/1000" },
  { name: "Support", text: "Updates and fixes after your website goes live.", image: "https://picsum.photos/seed/preface-s5/1600/1000" },
];

const vertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = `
  uniform sampler2D uFrom, uTo;
  uniform float uProgress, uScreen, uFromRatio, uToRatio, uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;

  vec2 cover(vec2 uv, float ratio) {
    vec2 s = vec2(min(uScreen / ratio, 1.0), min(ratio / uScreen, 1.0));
    return (uv - 0.5) * s * 0.94 + 0.5 + uMouse * 0.02;
  }

  void main() {
    float strip = floor(vUv.x * 8.0);
    float p = clamp(uProgress * 1.6 - strip * 0.085, 0.0, 1.0);
    p = p * p * (3.0 - 2.0 * p);

    float wave = sin(vUv.y * 9.0 + uTime * 2.0 + strip) * 0.06;
    vec2 a = cover(vUv, uFromRatio) + vec2(wave * p, p * 0.15);
    vec2 b = cover(vUv, uToRatio) + vec2(wave * (1.0 - p), -(1.0 - p) * 0.15);

    float edge = 1.0 - p;
    float show = step(edge, vUv.y);
    vec3 color = mix(texture2D(uFrom, a).rgb, texture2D(uTo, b).rgb, show);

    float line = (1.0 - smoothstep(0.0, 0.004, abs(vUv.y - edge))) * step(0.001, p) * step(p, 0.999);
    color = mix(color, vec3(0.0, 0.9, 1.0), line);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function ServiceBanner() {
  const box = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    current.current = active;
  }, [active]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ antialias: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);

      const blank = new THREE.DataTexture(new Uint8Array([7, 9, 12, 255]), 1, 1);
      blank.needsUpdate = true;

      const loader = new THREE.TextureLoader();
      const textures = services.map((s) => loader.load(s.image));
      const ready = (i: number) => Boolean(textures[i].image);
      const ratio = (i: number) => {
        const img = textures[i].image as HTMLImageElement;
        return img.width / img.height;
      };

      const uniforms = {
        uFrom: { value: blank as InstanceType<typeof THREE.Texture> },
        uTo: { value: blank as InstanceType<typeof THREE.Texture> },
        uFromRatio: { value: 1 },
        uToRatio: { value: 1 },
        uProgress: { value: 1 },
        uScreen: { value: 1 },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2() },
      };

      const scene = new THREE.Scene();
      const camera = new THREE.Camera();
      const geometry = new THREE.PlaneGeometry(2, 2);
      const material = new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment });
      scene.add(new THREE.Mesh(geometry, material));

      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight);
        uniforms.uScreen.value = el.clientWidth / el.clientHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      const mouse = new THREE.Vector2();
      const onMove = (e: PointerEvent) => {
        mouse.set(e.clientX / window.innerWidth - 0.5, 0.5 - e.clientY / window.innerHeight);
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let shown = -1;
      let start = 0;

      const render = (time: number) => {
        const next = current.current;
        if (next !== shown && uniforms.uProgress.value === 1 && ready(next)) {
          uniforms.uFrom.value = uniforms.uTo.value;
          uniforms.uFromRatio.value = uniforms.uToRatio.value;
          uniforms.uTo.value = textures[next];
          uniforms.uToRatio.value = ratio(next);
          uniforms.uProgress.value = 0;
          shown = next;
          start = time;
        }
        if (uniforms.uProgress.value < 1) {
          uniforms.uProgress.value = Math.min((time - start) / 1100, 1);
        }
        uniforms.uTime.value = time / 1000;
        uniforms.uMouse.value.lerp(mouse, 0.05);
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
        window.removeEventListener("pointermove", onMove);
        textures.forEach((t) => t.dispose());
        blank.dispose();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <section className="sb">
      <div className="sb-canvas" ref={box} aria-hidden="true" />

      <div className="sb-head">
        <p>Our Services</p>
        <h1>Everything your website needs.</h1>
      </div>

      <div className="sb-info" key={active}>
        <p>{services[active].text}</p>
        <Link href="/contact" className="sb-btn">
          <span>Get a Quote</span>
          <i aria-hidden="true" />
        </Link>
      </div>

      <ul
        className={`sb-tabs ${paused ? "sb-tabs--paused" : ""}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {services.map((s, i) => (
          <li key={s.name} className={i === active ? "on" : ""}>
            <button
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <small>0{i + 1}</small>
              {s.name}
            </button>
            <span onAnimationEnd={() => setActive((i + 1) % services.length)} />
          </li>
        ))}
      </ul>
    </section>
  );
}