"use client";

import { useEffect, useRef, useState } from "react";
import "./BlogBanner.css";

// apne articles aur images yahan daalo
const posts = [
  { tag: "Business", title: "Why your business needs a website", text: "A website helps customers find you, trust you and contact you at any time.", image: "https://picsum.photos/seed/preface-b1/750/1000" },
  { tag: "Design", title: "What makes a design look professional", text: "Clear spacing, readable type and consistent colors make a big difference.", image: "https://picsum.photos/seed/preface-b2/750/1000" },
  { tag: "Speed", title: "Why slow websites lose visitors", text: "Heavy images and extra code make people wait. Here is what to fix first.", image: "https://picsum.photos/seed/preface-b3/750/1000" },
  { tag: "SEO", title: "SEO basics for small businesses", text: "Start with clear titles, useful content and a structure search engines understand.", image: "https://picsum.photos/seed/preface-b4/750/1000" },
];

const vertex = `
  uniform float uTurn;
  varying vec2 vUv;
  varying float vShade;

  void main() {
    vUv = uv;
    float angle = uTurn * 3.14159;
    float theta = angle - sin(angle) * 0.7 * uv.x;
    vec3 p = vec3(position.x * cos(theta), position.y, position.x * sin(theta));
    vShade = 1.0 - sin(angle) * 0.35 * (1.0 - uv.x * 0.5);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = `
  uniform sampler2D uFront, uBack;
  varying vec2 vUv;
  varying float vShade;

  void main() {
    vec4 color = gl_FrontFacing
      ? texture2D(uFront, vUv)
      : texture2D(uBack, vec2(1.0 - vUv.x, vUv.y));
    float spine = gl_FrontFacing ? vUv.x : 1.0 - (1.0 - vUv.x);
    color.rgb *= vShade * (0.78 + 0.22 * smoothstep(0.0, 0.12, spine));
    gl_FragColor = color;
  }
`;

export default function BlogBanner() {
  const box = useRef<HTMLDivElement>(null);
  const page = useRef(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (dir: number) => setActive((a) => (a + dir + posts.length) % posts.length);

  useEffect(() => {
    page.current = active;
  }, [active]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(1), 5000);
    return () => clearTimeout(id);
  }, [active, paused]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40);
      const book = new THREE.Group();
      scene.add(book);

      const textures: InstanceType<typeof THREE.CanvasTexture>[] = [];

      // ek page ka canvas
      const makePage = (draw: (g: CanvasRenderingContext2D) => void) => {
        const c = document.createElement("canvas");
        c.width = 750;
        c.height = 1000;
        draw(c.getContext("2d")!);
        const texture = new THREE.CanvasTexture(c);
        texture.anisotropy = 8;
        textures.push(texture);
        return texture;
      };

      const textPage = (i: number) =>
        makePage((g) => {
          const post = posts[i];
          g.fillStyle = "#ffffff";
          g.fillRect(0, 0, 750, 1000);
          g.fillStyle = "#07090c";
          g.font = "800 24px Arial";
          g.fillText("PREFACE JOURNAL", 70, 90);
          g.fillRect(70, 115, 610, 2);
          g.fillStyle = "#ff2e43";
          g.fillText(post.tag.toUpperCase(), 70, 210);

          const wrap = (value: string, y: number, lineHeight: number) => {
            let line = "";
            value.split(" ").forEach((word) => {
              if (g.measureText(line + word).width > 600) {
                g.fillText(line, 70, y);
                y += lineHeight;
                line = "";
              }
              line += word + " ";
            });
            g.fillText(line, 70, y);
            return y + lineHeight;
          };

          g.fillStyle = "#07090c";
          g.font = "800 66px Arial";
          const end = wrap(post.title, 300, 76);
          g.fillStyle = "#56616d";
          g.font = "400 30px Arial";
          wrap(post.text, end + 30, 48);
          g.fillStyle = "#00e5ff";
          g.fillRect(70, 900, 120, 10);
          g.fillStyle = "#07090c";
          g.font = "800 26px Arial";
          g.fillText(`0${i + 1}`, 645, 920);
        });

      const imagePage = (i: number) => {
        const texture = makePage((g) => {
          g.fillStyle = "#131a22";
          g.fillRect(0, 0, 750, 1000);
        });
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const g = (texture.image as HTMLCanvasElement).getContext("2d")!;
          const s = Math.max(750 / img.width, 1000 / img.height);
          g.drawImage(img, (750 - img.width * s) / 2, (1000 - img.height * s) / 2, img.width * s, img.height * s);
          texture.needsUpdate = true;
        };
        img.src = posts[i].image;
        return texture;
      };

      const geometry = new THREE.PlaneGeometry(2.4, 3.2, 40, 1);
      geometry.translate(1.2, 0, 0);

      const images = posts.map((_, i) => imagePage(i));
      const count = posts.length;

      const makeLeaf = (front: InstanceType<typeof THREE.Texture>, back: InstanceType<typeof THREE.Texture>) => {
        const material = new THREE.ShaderMaterial({
          vertexShader: vertex,
          fragmentShader: fragment,
          side: THREE.DoubleSide,
          uniforms: { uFront: { value: front }, uBack: { value: back }, uTurn: { value: 0 } },
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.frustumCulled = false;
        book.add(mesh);
        return mesh;
      };

      // pehla left page
      const first = makeLeaf(images[0], images[0]);
      first.material.uniforms.uTurn.value = 1;
      first.position.z = -0.1;

      const leaves = posts.map((_, i) => makeLeaf(textPage(i), images[(i + 1) % count]));

      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight);
        camera.aspect = el.clientWidth / el.clientHeight;
        const tan = Math.tan(THREE.MathUtils.degToRad(17.5));
        camera.position.z = Math.max(3.9 / (2 * tan), 5.3 / (2 * tan * camera.aspect));
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      const mouse = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.x = e.clientX / window.innerWidth - 0.5;
        mouse.y = e.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      book.rotation.y = -1.2;

      const render = () => {
        leaves.forEach((leaf, i) => {
          const u = leaf.material.uniforms.uTurn;
          u.value += ((i < page.current ? 1 : 0) - u.value) * 0.07;
          leaf.position.z = THREE.MathUtils.lerp(-i * 0.01, -(count - i) * 0.01, u.value);
        });
        book.rotation.y += (mouse.x * 0.3 - book.rotation.y) * 0.05;
        book.rotation.x += (-0.18 + mouse.y * 0.2 - book.rotation.x) * 0.05;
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
        [first, ...leaves].forEach((leaf) => leaf.material.dispose());
        textures.forEach((t) => t.dispose());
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

  const post = posts[active];

  return (
    <section className="bb">
      <div className="bb-text">
        <p className="bb-kicker">Preface Journal</p>
        <h1>Ideas worth reading.</h1>

        <div className="bb-post" key={active}>
          <span>{post.tag}</span>
          <h2>{post.title}</h2>
        </div>

        <div className="bb-actions">
          <a href="#articles" className="fold">Read Articles</a>
          <button className="bb-arrow" onClick={() => go(-1)} aria-label="Previous article">←</button>
          <button className="bb-arrow" onClick={() => go(1)} aria-label="Next article">→</button>
        </div>
      </div>

      <div
        className="bb-book"
        ref={box}
        onClick={() => go(1)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      />
    </section>
  );
}