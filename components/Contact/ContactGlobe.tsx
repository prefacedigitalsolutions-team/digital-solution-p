"use client";

import { useEffect, useRef } from "react";

const MAP = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets/earth_specular_2048.jpg";

export default function ContactGlobe() {
  const box = useRef<HTMLDivElement>(null);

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
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
      const globe = new THREE.Group();
      scene.add(globe);

      const rad = THREE.MathUtils.degToRad;
      const toXYZ = (lat: number, lon: number, r: number) =>
        new THREE.Vector3(
          r * Math.cos(rad(lat)) * Math.sin(rad(lon)),
          r * Math.sin(rad(lat)),
          r * Math.cos(rad(lat)) * Math.cos(rad(lon))
        );

      // andar ka solid gola, taaki peeche ke dots chhup jayein
      globe.add(new THREE.Mesh(new THREE.SphereGeometry(1.98, 48, 48), new THREE.MeshBasicMaterial({ color: "#0a1218" })));

      // map image se sirf zameen wale dots
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (cancelled) return;
        const c = document.createElement("canvas");
        c.width = 360;
        c.height = 180;
        const g = c.getContext("2d")!;
        g.drawImage(img, 0, 0, 360, 180);
        const pixels = g.getImageData(0, 0, 360, 180).data;
        const points: InstanceType<typeof THREE.Vector3>[] = [];
        const total = 16000;
        for (let i = 0; i < total; i++) {
          const lat = THREE.MathUtils.radToDeg(Math.asin(1 - (2 * (i + 0.5)) / total));
          const lon = ((i * 137.508) % 360) - 180;
          const x = Math.min(Math.floor(lon + 180), 359);
          const y = Math.min(Math.floor(90 - lat), 179);
          if (pixels[(y * 360 + x) * 4] < 80) points.push(toXYZ(lat, lon, 2));
        }
        globe.add(
          new THREE.Points(
            new THREE.BufferGeometry().setFromPoints(points),
            new THREE.PointsMaterial({ color: "#00e5ff", size: 0.028 })
          )
        );
      };
      img.src = MAP;

      // Delhi marker
      const home = toXYZ(28.6, 77.2, 2.02);
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), new THREE.MeshBasicMaterial({ color: "#ff2e43" }));
      pin.position.copy(home);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.07, 0.085, 40),
        new THREE.MeshBasicMaterial({ color: "#ff2e43", transparent: true, side: THREE.DoubleSide })
      );
      ring.position.copy(home);
      ring.lookAt(home.clone().multiplyScalar(2));
      globe.add(pin, ring);

      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight);
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.position.z = Math.max(6.5, 6.5 / camera.aspect);
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      let spin = 0;
      let lastX = 0;
      let dragging = false;
      const down = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        el.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        spin += (e.clientX - lastX) * 0.006;
        lastX = e.clientX;
      };
      const up = () => (dragging = false);
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);

      renderer.setAnimationLoop((time) => {
        const t = time / 1000;
        if (!dragging) spin *= 0.97;
        globe.rotation.x = 0.35;
        globe.rotation.y = rad(-77.2) + Math.sin(t * 0.25) * 0.35 + spin;
        const pulse = (t % 1.6) / 1.6;
        ring.scale.setScalar(1 + pulse * 3);
        ring.material.opacity = 1 - pulse;
        renderer.render(scene, camera);
      });

      cleanup = () => {
        renderer.setAnimationLoop(null);
        window.removeEventListener("resize", resize);
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
            o.geometry.dispose();
            [o.material].flat().forEach((m) => m.dispose());
          }
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return <div className="ct-globe" ref={box} aria-hidden="true" />;
}