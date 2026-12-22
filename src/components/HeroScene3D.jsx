import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function CSSFallback3D() {
  return (
    <div className="relative flex h-full w-full items-center justify-center perspective-1200">
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-indigo-600/25 blur-3xl" />
      <div className="pointer-events-none absolute h-52 w-52 translate-x-10 -translate-y-8 rounded-full bg-cyan-500/20 blur-3xl" />

      {/* Outer orbiting CSS ring */}
      <div className="absolute h-72 w-72 rounded-full border border-indigo-400/25 animate-spin-slow" />
      <div className="absolute h-56 w-56 rounded-full border border-cyan-400/20 [transform:rotateX(65deg)]" />

      {/* Floating glass 3D cube */}
      <div className="relative h-36 w-36 preserve-3d animate-orbit-cube">
        {[
          'translateZ(72px)',
          'rotateY(180deg) translateZ(72px)',
          'rotateY(90deg) translateZ(72px)',
          'rotateY(-90deg) translateZ(72px)',
          'rotateX(90deg) translateZ(72px)',
          'rotateX(-90deg) translateZ(72px)',
        ].map((transform, idx) => (
          <div
            key={idx}
            className="absolute inset-0 rounded-xl border border-indigo-300/35 bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-cyan-400/15 backdrop-blur-sm shadow-[inset_0_0_24px_rgba(99,102,241,0.22)]"
            style={{ transform }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 to-indigo-500 opacity-85 blur-[2px] shadow-[0_0_40px_rgba(34,211,238,0.8)]" />
      </div>
    </div>
  );
}

/**
 * Lightweight interactive Three.js neural-network sphere & floating glass cube cluster.
 * - Adaptive detail & DPR cap for crisp 60fps performance on mobile and desktop
 * - Mouse parallax, pointer drag spin, and scroll depth offset
 * - Pauses rendering when off-screen or tab hidden
 * - Graceful CSS 3D fallback if WebGL is unavailable or context is lost
 */
export default function HeroScene3D({ hintText }) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Quick WebGL support check
    let renderer;
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setWebglFailed(true);
        return;
      }

      renderer = new THREE.WebGLRenderer({
        antialias: window.innerWidth >= 768,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 7.6 : 6.9);

    // Subtle atmospheric lighting for the floating glass cubes
    const ambientLight = new THREE.AmbientLight(0x8b9bff, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x22d3ee, 18, 25);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8b5cf6, 16, 25);
    rimLight.position.set(-4.5, -2.5, 3);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Primary neural wireframe icosahedron sphere
    const sphereDetail = isMobile ? 1 : 2;
    const icoGeo = new THREE.IcosahedronGeometry(1.78, sphereDetail);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.42,
    });
    const wireframeSphere = new THREE.LineSegments(wireGeo, wireMat);
    root.add(wireframeSphere);

    // 2. Neural vertex nodes glowing around the sphere
    const posAttr = icoGeo.attributes.position;
    const nodePositions = [];
    const seen = new Set();
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        nodePositions.push(x, y, z);
      }
    }
    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodePositions, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: isMobile ? 0.085 : 0.075,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const neuralNodes = new THREE.Points(nodesGeo, nodesMat);
    root.add(neuralNodes);

    // 3. Inner crystalline energy core
    const coreGeo = new THREE.OctahedronGeometry(0.76, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x4f46e5,
      emissive: 0x3730a3,
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.15,
      transparent: true,
      opacity: 0.65,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    const coreWireGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.95, 0));
    const coreWireMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72,
    });
    const coreWire = new THREE.LineSegments(coreWireGeo, coreWireMat);
    root.add(coreWire);

    // 4. Orbital precision rings
    const ring1Geo = new THREE.TorusGeometry(2.38, 0.012, 8, isMobile ? 64 : 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = Math.PI * 0.15;
    root.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.68, 0.01, 8, isMobile ? 64 : 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.34,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = Math.PI * 0.28;
    root.add(ring2);

    // 5. Floating translucent glass 3D cube cluster
    const cubeGeos = [];
    const cubeMats = [];
    const cubeConfigs = [
      { pos: [2.25, 1.35, 0.7], size: 0.44, color: 0x6366f1, speed: 0.7 },
      { pos: [-2.15, -1.15, 0.9], size: 0.36, color: 0x06b6d4, speed: 0.9 },
      { pos: [1.85, -1.6, -0.5], size: 0.32, color: 0x8b5cf6, speed: 0.55 },
      { pos: [-1.95, 1.55, -0.6], size: 0.28, color: 0x38bdf8, speed: 0.8 },
    ];

    const floatingCubes = cubeConfigs.map((cfg, i) => {
      const geo = new THREE.BoxGeometry(cfg.size, cfg.size, cfg.size);
      const edgeGeo = new THREE.EdgesGeometry(geo);
      const mat = new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.25,
        roughness: 0.18,
        metalness: 0.15,
        transparent: true,
        opacity: 0.32,
      });
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0xe0e7ff,
        transparent: true,
        opacity: 0.55,
      });
      cubeGeos.push(geo, edgeGeo);
      cubeMats.push(mat, edgeMat);

      const group = new THREE.Group();
      group.add(new THREE.Mesh(geo, mat));
      group.add(new THREE.LineSegments(edgeGeo, edgeMat));
      group.position.set(...cfg.pos);
      group.userData = { basePos: cfg.pos, speed: cfg.speed, phase: i * 1.6 };
      root.add(group);
      return group;
    });

    // 6. Subtle ambient starfield / neural dust
    const starCount = isMobile ? 75 : 140;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const radius = 3.2 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    // Interactive pointer, drag & scroll parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const drag = { active: false, lastX: 0, lastY: 0, rotX: 0, rotY: 0 };
    let scrollFactor = 0;

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.targetX = nx * 0.45;
      pointer.targetY = ny * 0.35;

      if (drag.active) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        drag.rotY += dx * 0.008;
        drag.rotX += dy * 0.006;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
      }
    };

    const onPointerDown = (e) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
    };

    const onPointerUp = () => {
      drag.active = false;
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / 900, 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.position.z = window.innerWidth < 768 ? 7.6 : 6.9;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 1.75));
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    renderer.domElement.addEventListener('pointerdown', onPointerDown, { passive: true });

    // Pause when offscreen or hidden tab
    let inView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!inView || document.hidden) return;

      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      if (!reducedMotion) {
        wireframeSphere.rotation.y = t * 0.16;
        wireframeSphere.rotation.x = Math.sin(t * 0.22) * 0.12;
        neuralNodes.rotation.y = wireframeSphere.rotation.y;
        neuralNodes.rotation.x = wireframeSphere.rotation.x;

        coreMesh.rotation.y = -t * 0.35;
        coreMesh.rotation.x = t * 0.24;
        const pulse = 1 + Math.sin(t * 1.8) * 0.055;
        coreMesh.scale.setScalar(pulse);

        coreWire.rotation.y = t * 0.42;
        coreWire.rotation.z = t * 0.2;

        ring1.rotation.z = t * 0.22;
        ring2.rotation.z = -t * 0.17;

        stars.rotation.y = t * 0.025;

        floatingCubes.forEach((cube) => {
          const { basePos, speed, phase } = cube.userData;
          cube.position.y = basePos[1] + Math.sin(t * speed + phase) * 0.22;
          cube.rotation.x = t * 0.45 * speed + phase;
          cube.rotation.y = t * 0.6 * speed + phase;
        });
      }

      // Smooth pointer + drag + scroll parallax
      root.rotation.y = pointer.x * 0.85 + drag.rotY + scrollFactor * 0.9;
      root.rotation.x = -pointer.y * 0.65 + drag.rotX + scrollFactor * 0.35;
      root.position.y = -scrollFactor * 0.55;

      renderer.render(scene, camera);
    };

    // Draw one crisp frame immediately even if reduced motion is active
    renderer.render(scene, camera);
    if (!reducedMotion) {
      renderFrame();
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      [icoGeo, wireGeo, nodesGeo, coreGeo, coreWireGeo, ring1Geo, ring2Geo, starsGeo, ...cubeGeos].forEach((g) =>
        g.dispose()
      );
      [wireMat, nodesMat, coreMat, coreWireMat, ring1Mat, ring2Mat, starsMat, ...cubeMats].forEach((m) =>
        m.dispose()
      );
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex h-[340px] w-full min-w-0 select-none items-center justify-center overflow-hidden sm:h-[420px] lg:h-[520px]">
      {/* Soft ambient radial backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[70%] w-[70%] rounded-full bg-indigo-600/20 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[18%] h-[42%] w-[42%] rounded-full bg-cyan-500/18 blur-[75px]"
      />

      {webglFailed ? (
        <CSSFallback3D />
      ) : (
        <div
          ref={containerRef}
          className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D neural network visualization"
        />
      )}

      {hintText && (
        <div className="pointer-events-none absolute bottom-1 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-700/60 bg-slate-900/70 px-3 py-1 text-[11px] font-medium tracking-wide text-slate-400 backdrop-blur-md">
          {hintText}
        </div>
      )}
    </div>
  );
}
