"use client";

import { useEffect, useRef } from "react";

export default function ContactWave() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 60);
      camera.position.set(0, 3.5, 9);
      camera.lookAt(0, 0, 0);

      const geometry = new THREE.PlaneGeometry(26, 16, 110, 70);
      geometry.rotateX(-Math.PI / 2);
      const position = geometry.attributes.position;
      const material = new THREE.PointsMaterial({ color: "#00e5ff", size: 0.04, transparent: true, opacity: 0.6 });
      scene.add(new THREE.Points(geometry, material));

      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight);
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      let energy = 0;
      const pulse = () => (energy = Math.min(energy + 0.25, 1));
      window.addEventListener("contact-pulse", pulse);

      renderer.setAnimationLoop((time) => {
        const t = time / 1000;
        energy *= 0.96;
        for (let i = 0; i < position.count; i++) {
          const x = position.getX(i);
          const z = position.getZ(i);
          const base = Math.sin(x * 0.6 + t) * Math.cos(z * 0.5 + t * 0.8) * 0.45;
          const ripple = Math.sin(Math.hypot(x, z) * 2.2 - t * 7) * energy * 0.45;
          position.setY(i, base + ripple);
        }
        position.needsUpdate = true;
        renderer.render(scene, camera);
      });

      cleanup = () => {
        renderer.setAnimationLoop(null);
        window.removeEventListener("resize", resize);
        window.removeEventListener("contact-pulse", pulse);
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

  return <div className="ct-wave" ref={box} aria-hidden="true" />;
}