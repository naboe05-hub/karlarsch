'use client';

// Spinning chrome Karl Arsch head for the homepage.
// Needs:  npm install three   and   npm install -D @types/three
// Model:  public/models/karl-head.glb

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

type Props = { className?: string; modelUrl?: string };

// A small "photo studio" for the chrome to reflect: bright sky, dark ground,
// soft boxes and black flags, so the flat faces flash as the head turns.
function studioEnvironment(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(12, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader:
        'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 p; void main(){
        float y = p.y;
        vec3 top = vec3(1.1), hor = vec3(0.32), low = vec3(0.03);
        vec3 c = y > 0.0 ? mix(hor, top, smoothstep(0.02, 0.75, y)) : mix(vec3(0.55), low, smoothstep(0.0, -0.18, y));
        gl_FragColor = vec4(c, 1.0); }`,
    })
  );
  scene.add(sky);
  const panel = (w: number, h: number, color: THREE.ColorRepresentation, pos: [number, number, number]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  panel(5, 7, new THREE.Color(5, 5, 5), [-7, 2, 5]); // key soft box, front-left
  panel(2.5, 8, new THREE.Color(3, 3, 3), [8, 1, -2]); // strip light, right
  panel(1.4, 14, 0x000000, [2.5, 0, 9]); // black flag, front
  panel(1.0, 14, 0x000000, [-9, 0, -4]); // black flag, back-left
  panel(10, 1.2, 0x000000, [0, 3.2, -9]); // black band, back

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(scene, 0.02).texture;
  pmrem.dispose();
  scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    }
  });
  return env;
}

export default function ChromeHead({ className, modelUrl = '/models/karl-head.glb' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    // pan-y: on phones, swiping up/down still scrolls the page; sideways drags spin the head
    canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.environment = studioEnvironment(renderer);
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    const tilt = new THREE.Group(); // leans slightly toward the pointer
    const pivot = new THREE.Group(); // spins around Y
    tilt.add(pivot);
    scene.add(tilt);

    let disposed = false;
    new GLTFLoader().load(modelUrl, (gltf) => {
      if (disposed) return;
      const model = gltf.scene;
      model.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          mat.metalness = 1;
          mat.roughness = 0.12;
          mat.color.set(0xf2f2f2);
          mat.envMapIntensity = 1;
        }
      });
      const box = new THREE.Box3().setFromObject(model);
      model.position.sub(box.getCenter(new THREE.Vector3())); // centre it
      pivot.add(model);
      container.dataset.ready = '1';
    });

    // Drag to spin: it keeps its momentum, then eases back to the slow auto-spin.
    const AUTO = reduce ? 0 : 0.55; // radians per second
    let vel = AUTO;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let tx = 0;
    let ty = 0;

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (!reduce) {
        tx = ((e.clientY - r.top) / r.height - 0.5) * 0.25;
        ty = ((e.clientX - r.left) / r.width - 0.5) * 0.35;
      }
      if (!dragging) return;
      const now = performance.now();
      const dt = Math.max(1, now - lastT) / 1000;
      const d = (e.clientX - lastX) * 0.012;
      pivot.rotation.y += d;
      vel = d / dt;
      lastX = e.clientX;
      lastT = now;
    };
    const up = () => {
      dragging = false;
      canvas.style.cursor = 'grab';
    };
    const leave = () => {
      tx = 0;
      ty = 0;
    };
    canvas.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    canvas.addEventListener('pointerleave', leave);

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole head in frame on narrow screens too
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const distH = 2.5 / 2 / Math.tan(vFov / 2);
      const distW = 2.3 / 2 / (Math.tan(vFov / 2) * camera.aspect);
      camera.position.z = Math.max(distH, distW);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!dragging) {
        vel += (AUTO - vel) * Math.min(1, dt * 1.6);
        pivot.rotation.y += vel * dt;
      }
      tilt.rotation.x += (tx - tilt.rotation.x) * Math.min(1, dt * 4);
      tilt.rotation.y += (ty - tilt.rotation.y) * Math.min(1, dt * 4);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointerleave', leave);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry.dispose();
          (mesh.material as THREE.Material).dispose();
        }
      });
      scene.environment?.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [modelUrl]);

  return (
    <div
      ref={ref}
      className={className}
      role="img"
      aria-label="Spinning chrome Karl Arsch head. Drag to turn it."
    />
  );
}
