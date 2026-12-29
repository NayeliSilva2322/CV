import { useEffect, useRef } from "react";
import * as THREE from "three";
import { PALETTE_EVENT, readColor } from "../../styles/palette";

// Campo de radar 3D: una nube de puntos en anillos concéntricos cuya altura
// simula celdas de precipitación que se desplazan (guiño a PiuraNet).
// - Gira lento y sigue al puntero con suavizado (lerp), solo con mouse.
// - Con "reducir movimiento" se dibuja un único fotograma estático.
// - Se pausa fuera de pantalla y con la pestaña oculta.

const RINGS = 34;
const POINTS_PER_RING = 120;
const RADIUS = 3.2;

const SKY = new THREE.Color();
const ORANGE = new THREE.Color();
const BASE = new THREE.Color();
const dye = () => {
  SKY.set(readColor("--accent-sky"));
  ORANGE.set(readColor("--accent-orange"));
  BASE.set(readColor("--accent-deep"));
};

// Celdas de "lluvia": centro, radio y velocidad angular alrededor del radar.
const CELLS = [
  { r: 1.9, a: 0.4, size: 0.7, amp: 1.25, speed: 0.12 },
  { r: 2.5, a: 2.6, size: 0.55, amp: 0.9, speed: 0.08 },
  { r: 2.2, a: 4.4, size: 0.5, amp: 0.75, speed: 0.16 },
];

export default function RadarField3D({ className }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    dye();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 3.2, 6.8);
    camera.lookAt(0, 0, 0);

    // Geometría: puntos en anillos polares
    const count = RINGS * POINTS_PER_RING;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const polar = new Float32Array(count * 2);
    let i = 0;
    for (let ring = 1; ring <= RINGS; ring += 1) {
      const r = (ring / RINGS) * RADIUS;
      for (let p = 0; p < POINTS_PER_RING; p += 1) {
        const a = (p / POINTS_PER_RING) * Math.PI * 2 + ring * 0.07;
        polar[i * 2] = r;
        polar[i * 2 + 1] = a;
        positions[i * 3] = Math.cos(a) * r;
        positions[i * 3 + 2] = Math.sin(a) * r;
        i += 1;
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const field = new THREE.Points(geometry, material);
    scene.add(field);

    // Barrido del radar: un sector translúcido que gira
    const sweepGeo = new THREE.CircleGeometry(RADIUS, 48, 0, Math.PI / 7);
    const sweepMat = new THREE.MeshBasicMaterial({
      color: SKY,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const sweep = new THREE.Mesh(sweepGeo, sweepMat);
    sweep.rotation.x = -Math.PI / 2;
    sweep.position.y = 0.01;
    scene.add(sweep);

    const tmp = new THREE.Color();
    const updateField = (t) => {
      const cells = CELLS.map((c) => {
        const a = c.a + t * c.speed;
        return { x: Math.cos(a) * c.r, z: Math.sin(a) * c.r, s2: c.size * c.size, amp: c.amp };
      });
      for (let k = 0; k < count; k += 1) {
        const x = positions[k * 3];
        const z = positions[k * 3 + 2];
        let h = 0;
        for (const c of cells) {
          const dx = x - c.x;
          const dz = z - c.z;
          h += c.amp * Math.exp(-(dx * dx + dz * dz) / (2 * c.s2));
        }
        // ondulación suave de fondo para que el disco no se vea plano
        h += 0.05 * Math.sin(polar[k * 2] * 3 - t * 0.8);
        positions[k * 3 + 1] = h;
        const n = Math.min(h / 1.1, 1);
        if (n < 0.5) tmp.copy(BASE).lerp(SKY, n * 2);
        else tmp.copy(SKY).lerp(ORANGE, (n - 0.5) * 2);
        colors[k * 3] = tmp.r;
        colors[k * 3 + 1] = tmp.g;
        colors[k * 3 + 2] = tmp.b;
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.color.needsUpdate = true;
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // Puntero: objetivo + valor suavizado (sensación de resorte)
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e) => {
      const rect = mount.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    if (finePointer && !reduceMotion) window.addEventListener("pointermove", onPointer, { passive: true });

    let raf = 0;
    let running = false;
    let visible = true;
    const clock = new THREE.Clock();

    const frame = () => {
      const t = clock.getElapsedTime();
      updateField(t);
      sweep.rotation.z = -t * 0.9;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      field.rotation.y = t * 0.05 + pointer.x * 0.25;
      sweep.rotation.y = 0;
      scene.rotation.x = pointer.y * 0.08;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      clock.start();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    if (reduceMotion) {
      updateField(2.5);
      field.rotation.y = 0.3;
      sweep.rotation.z = -1;
      renderer.render(scene, camera);
    } else {
      start();
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(mount);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    // Al cambiar de paleta, los puntos y el barrido toman los colores nuevos
    const onPalette = () => {
      dye();
      sweepMat.color.copy(SKY);
      if (reduceMotion) { updateField(2.5); renderer.render(scene, camera); }
    };
    window.addEventListener(PALETTE_EVENT, onPalette);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener(PALETTE_EVENT, onPalette);
      geometry.dispose();
      material.dispose();
      sweepGeo.dispose();
      sweepMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
