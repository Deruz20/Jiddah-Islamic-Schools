import * as THREE from 'three';

export interface SpiritStageController {
  setAccentColor: (hex: string) => void;
  setPointer: (nx: number, ny: number) => void;
  pulseTransition: () => void;
  destroy: () => void;
}

/**
 * Lightweight, throttled-phone-safe Three.js lit architectural showroom stage.
 * - Renders a deep forest-emerald sculpted plinth, luminous Honor Gold floor halo ring,
 *   soft radial spotlight pool, and subtle ambient gold motes.
 * - On mobile / coarse-pointer viewports or prefers-reduced-motion: renders on-demand
 *   (initial draw + short burst during product transitions, then 0% idle GPU/CPU) so
 *   4x CPU-throttled mid-range phones stay locked at smooth ~60fps during GSAP transitions.
 * - On desktop fine-pointer viewports: smooth throttled ambient drift (~30fps cap) that
 *   pauses automatically via IntersectionObserver when scrolled offscreen.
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

  const maxDpr = isCoarseOrNarrow ? 1 : 1.25;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(container.clientWidth || 640, container.clientHeight || 520, false);
  renderer.domElement.className = 'ss-stage-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    36,
    (container.clientWidth || 640) / (container.clientHeight || 520),
    0.1,
    40
  );
  camera.position.set(0, 1.35, 5.4);
  camera.lookAt(0, -0.35, 0);

  // Architectural studio lighting
  const ambient = new THREE.AmbientLight(0xdfeee5, 0.72);
  scene.add(ambient);

  const keySpot = new THREE.SpotLight(0xfff1d6, 5.2, 14, Math.PI / 4.2, 0.75, 1.2);
  keySpot.position.set(0.4, 5.2, 2.2);
  scene.add(keySpot);

  const rimLight = new THREE.PointLight(0xe57217, 2.6, 10, 1.6);
  rimLight.position.set(-2.6, 1.4, -1.8);
  scene.add(rimLight);

  const accentLight = new THREE.PointLight(0xf2b830, 2.2, 10, 1.6);
  accentLight.position.set(2.5, 1.1, -1.4);
  scene.add(accentLight);

  // Sculpted cylindrical architectural showroom plinth
  const plinthGeo = new THREE.CylinderGeometry(1.75, 1.95, 0.22, isCoarseOrNarrow ? 28 : 44);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0b261a,
    roughness: 0.62,
    metalness: 0.22,
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.set(0, -1.55, 0);
  scene.add(plinth);

  // Luminous Honor Gold rim ring around the plinth
  const ringGeo = new THREE.TorusGeometry(1.78, 0.019, 10, isCoarseOrNarrow ? 40 : 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xf2b830,
    transparent: true,
    opacity: 0.68,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0, -1.43, 0);
  scene.add(ring);

  // Outer emerald/accent geometric halo ring
  const outerRingGeo = new THREE.TorusGeometry(2.35, 0.008, 8, isCoarseOrNarrow ? 40 : 64);
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: 0x39b56a,
    transparent: true,
    opacity: 0.3,
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.set(0, -1.62, 0);
  scene.add(outerRing);

  // Soft overhead light beam cone
  const coneGeo = new THREE.ConeGeometry(2.4, 5.8, 24, 1, true);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xf6dfaa,
    transparent: true,
    opacity: 0.048,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beam = new THREE.Mesh(coneGeo, coneMat);
  beam.position.set(0, 1.35, -0.2);
  scene.add(beam);

  // Subtle ambient gold motes
  const moteCount = isCoarseOrNarrow ? 24 : 48;
  const positions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const angle = (i / moteCount) * Math.PI * 2 + (i % 5) * 0.37;
    const radius = 0.85 + ((i * 7) % 19) * 0.12;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = -1.1 + ((i * 11) % 23) * 0.14;
    positions[i * 3 + 2] = Math.sin(angle) * radius - 0.4;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xf2b830,
    size: 0.032,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // Demand-driven + FPS-capped render loop
  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let pulse = 0;
  let isVisible = true;
  let rafId = 0;
  let lastRenderAt = 0;
  let burstUntil = 0;
  const targetAccent = new THREE.Color(0xe57217);

  const renderOnce = (t = 0) => {
    curX += (targetX - curX) * 0.12;
    curY += (targetY - curY) * 0.12;
    pulse *= 0.86;

    camera.position.x = curX * 0.5;
    camera.position.y = 1.35 - curY * 0.22;
    camera.lookAt(0, -0.35, 0);

    ring.rotation.z = t * 0.12;
    outerRing.rotation.z = -t * 0.08;
    ring.scale.setScalar(1 + pulse * 0.065);
    ringMat.opacity = 0.64 + pulse * 0.3;
    motes.rotation.y = t * 0.04;
    rimLight.color.lerp(targetAccent, 0.14);
    outerRingMat.color.lerp(targetAccent, 0.12);

    renderer.render(scene, camera);
  };

  let startTime = performance.now();
  const minFrameGapMs = isCoarseOrNarrow ? 66 : 33; // 15fps burst on mobile, 30fps smooth on desktop

  const tick = (now: number) => {
    rafId = 0;
    if (!isVisible) return;

    // On mobile / coarse devices, stop RAF once transition burst settles (0% idle CPU/GPU)
    if (isCoarseOrNarrow && now > burstUntil) {
      return;
    }

    if (now - lastRenderAt >= minFrameGapMs) {
      lastRenderAt = now;
      renderOnce((now - startTime) * 0.001);
    }
    rafId = requestAnimationFrame(tick);
  };

  const ensureLoop = (burstDurationMs = 0) => {
    if (reducedMotion || !isVisible) return;
    if (burstDurationMs > 0) {
      burstUntil = Math.max(burstUntil, performance.now() + burstDurationMs);
    }
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries[0]?.isIntersecting ?? true;
      if (visible === isVisible) return;
      isVisible = visible;
      if (isVisible && !reducedMotion && !isCoarseOrNarrow) {
        startTime = performance.now();
        ensureLoop();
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
    const h = container.clientHeight || 520;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderOnce((performance.now() - startTime) * 0.001);
  };
  const ro = new ResizeObserver(onResize);
  ro.observe(container);

  // Initial crisp static draw (continuous only on desktop fine pointer when !reducedMotion)
  renderOnce(0);
  if (!reducedMotion && !isCoarseOrNarrow) {
    ensureLoop();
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
        // Render one crisp accent update immediately without spinning a heavy mobile WebGL loop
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
      ringGeo.dispose();
      ringMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      coneGeo.dispose();
      coneMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
