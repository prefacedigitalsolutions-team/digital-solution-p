"use client";

import { useEffect, useRef } from "react";

// apni images yahan badlo, jaise "/images/hero.jpg"
const IMAGES = [
  "https://picsum.photos/seed/preface-hero/900/560",
  "https://picsum.photos/seed/preface-one/300/360",
  "https://picsum.photos/seed/preface-two/300/360",
  "https://picsum.photos/seed/preface-three/300/360",
  "https://picsum.photos/seed/preface-work1/450/350",
  "https://picsum.photos/seed/preface-work2/450/350",
];

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

// screen wali website, sirf ek baar banti hai
function drawSite(c: HTMLCanvasElement, imgs: (HTMLImageElement | null)[]) {
  const g = c.getContext("2d")!;
  g.setTransform(0.75, 0, 0, 0.75, 0, 0);

  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  };
  const text = (t: string, x: number, y: number, size: number, color = "#ffffff") => {
    g.fillStyle = color;
    g.font = `800 ${size}px Arial, sans-serif`;
    g.fillText(t, x, y);
  };
  const photo = (i: number, x: number, y: number, w: number, h: number) => {
    rect(x, y, w, h, "#11161d");
    const img = imgs[i];
    if (!img) return;
    const s = Math.max(w / img.width, h / img.height);
    const sw = w / s;
    const sh = h / s;
    g.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
  };

  rect(0, 0, 1024, 1920, "#07090c");
  photo(0, 0, 0, 1024, 643);
  rect(0, 0, 620, 643, "rgba(7,9,12,0.65)");

  text("PREFACE", 50, 68, 30);
  text("Home      Work      Contact", 640, 66, 22);
  text("Your brand,", 50, 300, 86);
  text("online.", 50, 400, 86, "#00e5ff");
  text("Websites that bring customers.", 52, 455, 28, "#c8d0d8");
  rect(50, 500, 230, 64, "#ffffff");
  text("Get Started", 85, 541, 26, "#07090c");

  text("What we do", 50, 740, 52);
  ["Design", "Develop", "Grow"].forEach((name, i) => {
    const x = 50 + i * 316;
    photo(i + 1, x, 790, 292, 350);
    text(name, x, 1190, 34);
  });

  text("Selected work", 50, 1300, 52);
  photo(4, 50, 1340, 450, 350);
  photo(5, 524, 1340, 450, 350);

  text("Let's build yours.", 50, 1830, 72);
  rect(50, 1860, 200, 4, "#00e5ff");
}

const vertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragment = `
  uniform sampler2D uMap;
  uniform float uReveal, uOffset, uView;
  varying vec2 vUv;

  void main() {
    vec3 color = texture2D(uMap, vec2(vUv.x, vUv.y * uView + uOffset)).rgb;
    float strip = floor((1.0 - vUv.y) * 5.0);
    float k = clamp(uReveal * 1.5 - strip * 0.1, 0.0, 1.0);
    if (vUv.x > k) color = vec3(0.003, 0.005, 0.008);
    if (k > 0.0 && k < 1.0 && abs(vUv.x - k) < 0.004) color = vec3(0.0, 0.78, 1.0);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

export default function About3d({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current;
    const el = box.current;
    if (!root || !el) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const [THREE, { RoundedBoxGeometry }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
        import("three/examples/jsm/environments/RoomEnvironment.js"),
      ]);
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      const pmrem = new THREE.PMREMGenerator(renderer);
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = env;

      const cyan = new THREE.DirectionalLight("#00e5ff", 2.5);
      cyan.position.set(-6, 2, -2);
      const red = new THREE.DirectionalLight("#ff2e43", 2);
      red.position.set(6, 1, -2);
      scene.add(cyan, red);

      const metal = new THREE.MeshStandardMaterial({ color: "#8d949d", metalness: 0.95, roughness: 0.32 });
      const dark = new THREE.MeshStandardMaterial({ color: "#0b0d10", metalness: 0.4, roughness: 0.45 });

      const laptop = new THREE.Group();
      scene.add(laptop);
      laptop.add(new THREE.Mesh(new RoundedBoxGeometry(5, 0.18, 3.3, 2, 0.08), metal));

      const keys = new THREE.InstancedMesh(new THREE.BoxGeometry(0.29, 0.04, 0.23), dark, 65);
      const m = new THREE.Matrix4();
      for (let i = 0; i < 65; i++) {
        m.setPosition(-2.04 + (i % 13) * 0.34, 0.09, -1.3 + Math.floor(i / 13) * 0.29);
        keys.setMatrixAt(i, m);
      }
      const pad = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.02, 1.05), metal);
      pad.position.set(0, 0.09, 0.9);
      laptop.add(keys, pad);

      const lid = new THREE.Group();
      lid.position.set(0, 0.14, -1.6);
      laptop.add(lid);

      const shell = new THREE.Mesh(new RoundedBoxGeometry(5, 3.3, 0.09, 2, 0.04), metal);
      shell.position.y = 1.65;
      const bezel = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 3.2), new THREE.MeshBasicMaterial({ color: "#000000" }));
      bezel.position.set(0, 1.65, 0.047);

      const page = document.createElement("canvas");
      page.width = 768;
      page.height = 1440;
      drawSite(page, []);

      const texture = new THREE.CanvasTexture(page);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = false;
      texture.minFilter = THREE.LinearFilter;

      const view = (1024 * (2.95 / 4.7)) / 1920;
      const uniforms = {
        uMap: { value: texture },
        uReveal: { value: 0 },
        uOffset: { value: 1 - view },
        uView: { value: view },
      };
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(4.7, 2.95),
        new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment })
      );
      screen.position.set(0, 1.65, 0.05);
      lid.add(shell, bezel, screen);

      let last = "";
      let ready = false;
      Promise.all(IMAGES.map(loadImage)).then((imgs) => {
        if (cancelled) return;
        drawSite(page, imgs);
        texture.needsUpdate = true;
        ready = true;
        last = "";
      });

      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        const tan = Math.tan(THREE.MathUtils.degToRad(17.5));
        camera.position.set(0, 1.4, Math.max(10, 6 / (2 * tan * camera.aspect)));
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        last = "";
      };
      resize();
      window.addEventListener("resize", resize);
      renderer.compile(scene, camera);

      const { lerp, smoothstep, clamp, damp } = THREE.MathUtils;
      let p = 0;
      let prev = 0;
      let intro = 0;
      let reveal = 0;

      const render = (time: number) => {
        // har screen (60Hz ya 120Hz) par same speed
        const dt = Math.min((time - (prev || time)) / 1000, 0.05);
        prev = time;

        const r = root.getBoundingClientRect();
        const target = clamp(-r.top / (r.height - window.innerHeight), 0, 1);
        p = Math.abs(target - p) < 0.0005 ? target : damp(p, target, 8, dt);
        intro = Math.min(intro + dt / 1.4, 1);
        if (p < 0.05) reveal = 0;
        else if (ready && p > 0.18) reveal = Math.min(reveal + dt / 1.2, 1);

        // kuch nahi badla to render mat karo
        const state = `${p.toFixed(4)}|${intro}|${reveal}`;
        if (state === last) return;
        last = state;
        root.style.setProperty("--p", p.toFixed(3));

        const e = 1 - Math.pow(1 - intro, 3);
        const open = smoothstep(p, 0.02, 0.45);
        const turn = smoothstep(p, 0.05, 0.55);

        lid.rotation.x = lerp(Math.PI / 2, -0.18, open);
        laptop.rotation.y = lerp(-0.65, 0, turn) - (1 - e) * 2;
        laptop.rotation.x = lerp(0.22, 0, turn);
        laptop.position.y = lerp(-1.8, -1.45, turn) - (1 - e) * 2;
        laptop.scale.setScalar(lerp(0.85, 1.08, turn) * (0.7 + 0.3 * e));

        uniforms.uReveal.value = reveal;
        uniforms.uOffset.value = (1 - view) * (1 - smoothstep(p, 0.55, 0.98));
        renderer.render(scene, camera);
      };

      const io = new IntersectionObserver(([entry]) => {
        prev = 0;
        renderer.setAnimationLoop(entry.isIntersecting ? render : null);
      });
      io.observe(root);

      cleanup = () => {
        renderer.setAnimationLoop(null);
        io.disconnect();
        window.removeEventListener("resize", resize);
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            o.geometry.dispose();
            [o.material].flat().forEach((mat) => mat.dispose());
          }
        });
        texture.dispose();
        env.dispose();
        pmrem.dispose();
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
    <section className="showcase" ref={section}>
      <div className="showcase-pin">
        <div className="showcase-canvas" ref={box} aria-hidden="true" />
        {children}
      </div>
    </section>
  );
}