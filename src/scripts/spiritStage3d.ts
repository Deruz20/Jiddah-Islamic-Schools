import * as THREE from 'three';

export interface SpiritStageController {
  setAccentColor: (hex: string) => void;
  setPointer: (nx: number, ny: number) => void;
  pulseTransition: () => void;
  destroy: () => void;
}

/**
 * Bright, luxury architectural studio cyclorama stage (Three.js).
 * - Renders a clean matte alabaster pedestal, brushed champagne-gold hairline ring,
 *   subtle accent orbit ring, and soft gallery studio lighting on a light seamless canvas.
 * - Mobile / coarse-pointer & prefers-reduced-motion render on-demand (0% idle GPU/CPU)
 *   for effortless responsiveness on mid-range phones.
 */
export function mountSpiritStage3D(container: HTMLElement): SpiritStageController | null {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarseOrNarrow =
    window.innerWidth < 900 || window.matchMedia('(pointer: coarse)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isCoarseOrNarrow,
      alpha: true,
      powerPreference: 'low-power',
    });
  } catch {
    return null;
  }

  const maxDpr = isCoarseOrNarrow ? 1 : 1.5;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(container.clientWidth || 640, container.clientHeight || 560, false);
  renderer.domElement.className = 'ss-stage-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    34,
    (container.clientWidth || 640) / (container.clientHeight || 560),
    0.1,
    40
  );
  camera.position.set(0, 1.28, 5.5);
  camera.lookAt(0, -0.35, 0);

  // Soft bright gallery lighting
  const ambient = new THREE.AmbientLight(0xffffff, 1.35);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.55);
  keyLight.position.set(2.4, 5.5, 3.2);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xeef3f0, 0.85);
  fillLight.position.set(-3.0, 2.2, 2.0);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0xe57217, 1.4, 9, 1.8);
  rimLight.position.set(-2.4, 1.2, -1.5);
  scene.add(rimLight);

  // Sculpted matte warm-alabaster gallery plinth
  const plinthGeo = new THREE.CylinderGeometry(1.72, 1.88, 0.16, isCoarseOrNarrow ? 32 : 56);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0xece9e1,
    roughness: 0.72,
    metalness: 0.06,
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.set(0, -1.62, 0);
  scene.add(plinth);

  // Inner top plinth bevel surface
  const topDiscGeo = new THREE.CircleGeometry(1.68, isCoarseOrNarrow ? 32 : 56);
  const topDiscMat = new THREE.MeshStandardMaterial({
    color: 0xf7f5f0,
    roughness: 0.82,
    metalness: 0.03,
  });
  const topDisc = new THREE.Mesh(topDiscGeo, topDiscMat);
  topDisc.rotation.x = -Math.PI / 2;
  topDisc.position.set(0, -1.535, 0);
  scene.add(topDisc);

  // Refined brushed-brass hairline rim around pedestal
  const ringGeo = new THREE.TorusGeometry(1.74, 0.014, 10, isCoarseOrNarrow ? 44 : 72);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xc99c2e,
    transparent: true,
    opacity: 0.58,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0, -1.53, 0);
  scene.add(ring);

  // Outer dynamic color-keyed architectural hairline ring
  const outerRingGeo = new THREE.TorusGeometry(2.26, 0.008, 8, isCoarseOrNarrow ? 44 : 72);
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: 0xe57217,
    transparent: true,
    opacity: 0.28,
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.set(0, -1.68, 0);
  scene.add(outerRing);

  // Subtle floating architectural arc behind the garment (clean editorial framing)
  const archGeo = new THREE.TorusGeometry(2.05, 0.006, 8, 64, Math.PI);
  const archMat = new THREE.MeshBasicMaterial({
    color: 0x0b2c1b,
    transparent: true,
    opacity: 0.12,
  });
  const arch = new THREE.Mesh(archGeo, archMat);
  arch.position.set(0, -0.35, -1.2);
  scene.add(arch);

  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let pulse = 0;
  let isVisible = true;
  let rafId = 0;
  let lastRenderAt = 0;
  const targetAccent = new THREE.Color(0xe57217);

  const renderOnce = (t = 0) => {
    curX += (targetX - curX) * 0.1;
    curY += (targetY - curY) * 0.1;
    pulse *= 0.88;

    camera.position.x = curX * 0.45;
    camera.position.y = 1.28 - curY * 0.18;
    camera.lookAt(0, -0.35, 0);

    ring.rotation.z = t * 0.08;
    outerRing.rotation.z = -t * 0.05;
    ring.scale.setScalar(1 + pulse * 0.05);
    ringMat.opacity = 0.52 + pulse * 0.34;
    outerRingMat.opacity = 0.24 + pulse * 0.28;
    rimLight.color.lerp(targetAccent, 0.12);
    outerRingMat.color.lerp(targetAccent, 0.12);

    renderer.render(scene, camera);
  };

  let startTime = performance.now();
  const minFrameGapMs = 33; // Smooth 30fps ambient studio drift on desktop

  const tick = (now: number) => {
    rafId = 0;
    if (!isVisible || isCoarseOrNarrow) return;
    if (now - lastRenderAt >= minFrameGapMs) {
      lastRenderAt = now;
      renderOnce((now - startTime) * 0.001);
    }
    rafId = requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries[0]?.isIntersecting ?? true;
      if (visible === isVisible) return;
      isVisible = visible;
      if (isVisible && !reducedMotion && !isCoarseOrNarrow && !rafId) {
        startTime = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.05 }
  );
  io.observe(container);

  const onResize = () => {
    const w = container.clientWidth || 640;
    const h = container.clientHeight || 560;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderOnce((performance.now() - startTime) * 0.001);
  };
  const ro = new ResizeObserver(onResize);
  ro.observe(container);

  renderOnce(0);
  if (!reducedMotion && !isCoarseOrNarrow) {
    rafId = requestAnimationFrame(tick);
  }

  return {
    setAccentColor(hex: string) {
      try {
        targetAccent.set(hex);
      } catch {
        targetAccent.set(0xe57217);
      }
      if (reducedMotion || isCoarseOrNarrow) {
        rimLight.color.copy(targetAccent);
        outerRingMat.color.copy(targetAccent);
        renderOnce((performance.now() - startTime) * 0.001);
      }
    },
    setPointer(nx: number, ny: number) {
      if (reducedMotion || isCoarseOrNarrow) return;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    },
    pulseTransition() {
      if (reducedMotion) return;
      pulse = 1.0;
      if (isCoarseOrNarrow) {
        rimLight.color.copy(targetAccent);
        outerRingMat.color.copy(targetAccent);
        renderOnce((performance.now() - startTime) * 0.001);
      }
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      plinthGeo.dispose();
      plinthMat.dispose();
      topDiscGeo.dispose();
      topDiscMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      archGeo.dispose();
      archMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
