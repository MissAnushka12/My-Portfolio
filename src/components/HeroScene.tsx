import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Module-scope scratch math helpers to avoid GC allocations inside the render loop
const _targetPointer = { x: 0, y: 0 };
const _smoothPointer = { x: 0, y: 0 };
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createDialRingTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;

    // Subtle concentric hairline arcs
    ctx.strokeStyle = 'rgba(130, 170, 255, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 224, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(139, 92, 246, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 198, 0, Math.PI * 2);
    ctx.stroke();

    // Precision radial calibration ticks
    const tickCount = 72;
    for (let i = 0; i < tickCount; i += 1) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const innerR = isMajor ? 203 : 212;
      const outerR = 224;
      ctx.strokeStyle = isMajor
        ? 'rgba(165, 200, 255, 0.58)'
        : 'rgba(120, 150, 220, 0.22)';
      ctx.lineWidth = isMajor ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
      ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  texture.needsUpdate = true;
  return texture;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(180, 210, 255, 0.72)');
    gradient.addColorStop(0.65, 'rgba(125, 110, 245, 0.18)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function HeroScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0x06070d, 0);

    const getSize = () => ({
      width: Math.max(container.clientWidth, 1),
      height: Math.max(container.clientHeight, 1),
    });

    const initialSize = getSize();
    renderer.setSize(initialSize.width, initialSize.height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06070d, 0.045);

    const camera = new THREE.PerspectiveCamera(
      42,
      initialSize.width / initialSize.height,
      0.1,
      80,
    );
    camera.position.set(0, 0.2, 8.6);

    // Procedural studio environment map for realistic dark metallic & glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm/cool studio 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0x88b4ff, 0x16122c, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xeef4ff, 2.4);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const blueRim = new THREE.PointLight(0x3b82f6, 16, 22, 1.7);
    blueRim.position.set(4.5, 2.2, 2.8);
    scene.add(blueRim);

    const violetRim = new THREE.PointLight(0x8b5cf6, 14, 22, 1.7);
    violetRim.position.set(-4.2, -1.8, 2.0);
    scene.add(violetRim);

    // Keep track of disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    // --- Hero Composite 3D Sculpture (Astrolabe Core) ---
    const heroGroup = new THREE.Group();
    const getBaseY = (w: number) => {
      if (w >= 1024) return 0.08;
      if (w >= 640) return -0.9;
      return -2.15;
    };
    const updateHeroPlacement = (w: number) => {
      if (w >= 1280) {
        heroGroup.position.set(3.05, getBaseY(w), 0);
        heroGroup.scale.setScalar(0.88);
      } else if (w >= 1024) {
        heroGroup.position.set(2.75, getBaseY(w), -0.2);
        heroGroup.scale.setScalar(0.78);
      } else if (w >= 640) {
        heroGroup.position.set(0.95, getBaseY(w), -0.8);
        heroGroup.scale.setScalar(0.7);
      } else {
        heroGroup.position.set(0, getBaseY(w), -0.9);
        heroGroup.scale.setScalar(0.58);
      }
    };
    updateHeroPlacement(initialSize.width);
    scene.add(heroGroup);

    // 1. Primary faceted obsidian-indigo crystal core
    const coreGeo = trackGeo(new THREE.IcosahedronGeometry(0.95, 1));
    const coreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x1e2952,
        metalness: 0.15,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        iridescence: 0.85,
        iridescenceIOR: 1.4,
        transmission: isSoftwareGl ? 0 : 0.45,
        thickness: 1.4,
        ior: 1.65,
        transparent: true,
        opacity: isSoftwareGl ? 0.78 : 0.96,
        emissive: 0x1b2458,
        emissiveIntensity: 0.45,
      }),
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    heroGroup.add(coreMesh);

    // 2. Inner precision glowing octahedron nucleus
    const innerGeo = trackGeo(new THREE.OctahedronGeometry(0.46, 0));
    const innerMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        emissive: 0x4f46e5,
        emissiveIntensity: 1.35,
        metalness: 0.35,
        roughness: 0.2,
      }),
    );
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    heroGroup.add(innerCore);

    // 3. Delicate wireframe cage wrapping the crystal
    const cageGeo = trackGeo(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.18, 0)));
    const cageMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.38,
      }),
    );
    const cageLines = new THREE.LineSegments(cageGeo, cageMat);
    heroGroup.add(cageLines);

    // 4. Primary brushed dark titanium equatorial gimbal ring + 4 collar clamps
    const titaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x262d42,
        metalness: 0.92,
        roughness: 0.24,
        clearcoat: 0.4,
      }),
    );
    const primaryRingGroup = new THREE.Group();
    const ring1Geo = trackGeo(new THREE.TorusGeometry(1.72, 0.055, 20, 96));
    const ring1 = new THREE.Mesh(ring1Geo, titaniumMat);
    ring1.rotation.x = Math.PI * 0.38;
    primaryRingGroup.add(ring1);

    const clampGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.14, 0.22));
    const accentBlueMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        emissive: 0x2563eb,
        emissiveIntensity: 0.65,
        metalness: 0.85,
        roughness: 0.2,
      }),
    );
    for (let i = 0; i < 4; i += 1) {
      const angle = (i / 4) * Math.PI * 2;
      const clamp = new THREE.Mesh(clampGeo, i % 2 === 0 ? accentBlueMat : titaniumMat);
      clamp.position.set(Math.cos(angle) * 1.72, Math.sin(angle) * 1.72, 0);
      clamp.rotation.z = angle;
      ring1.add(clamp);
    }
    heroGroup.add(primaryRingGroup);

    // 5. Electric-blue anodized tilted gyroscope ring
    const blueRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        metalness: 0.88,
        roughness: 0.18,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.35,
      }),
    );
    const ring2Geo = trackGeo(new THREE.TorusGeometry(2.14, 0.026, 16, 108));
    const ring2 = new THREE.Mesh(ring2Geo, blueRingMat);
    ring2.rotation.set(Math.PI * 0.24, Math.PI * 0.2, 0.25);
    heroGroup.add(ring2);

    // 6. Subtle twilight-violet meridian ring
    const violetRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        metalness: 0.82,
        roughness: 0.26,
        emissive: 0x5b21b6,
        emissiveIntensity: 0.32,
      }),
    );
    const ring3Geo = trackGeo(new THREE.TorusGeometry(2.48, 0.018, 12, 116));
    const ring3 = new THREE.Mesh(ring3Geo, violetRingMat);
    ring3.rotation.set(Math.PI * 0.56, -Math.PI * 0.18, 0.1);
    heroGroup.add(ring3);

    // 7. Procedural calibration dial plane tilted behind/below the astrolabe
    const dialTex = trackTex(createDialRingTexture(renderer.capabilities.getMaxAnisotropy()));
    const dialGeo = trackGeo(new THREE.PlaneGeometry(5.6, 5.6));
    const dialMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: dialTex,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const dialPlane = new THREE.Mesh(dialGeo, dialMat);
    dialPlane.rotation.set(Math.PI * 0.41, -0.15, 0);
    dialPlane.position.set(0, -0.22, -0.45);
    heroGroup.add(dialPlane);

    // 8. Four chamfered beveled diamond prism satellites orbiting the core
    const prismShape = new THREE.Shape();
    prismShape.moveTo(0, 0.22);
    prismShape.lineTo(0.14, 0);
    prismShape.lineTo(0, -0.22);
    prismShape.lineTo(-0.14, 0);
    prismShape.closePath();

    const prismGeo = trackGeo(
      new THREE.ExtrudeGeometry(prismShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 2,
      }),
    );
    prismGeo.center();

    const satelliteGroup = new THREE.Group();
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; yAmp: number }[] = [];
    for (let i = 0; i < 4; i += 1) {
      const satMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: i % 2 === 0 ? 0x60a5fa : 0x8b5cf6,
          metalness: 0.85,
          roughness: 0.16,
          clearcoat: 1.0,
          emissive: i % 2 === 0 ? 0x1e3a8a : 0x4c1d95,
          emissiveIntensity: 0.4,
        }),
      );
      const mesh = new THREE.Mesh(prismGeo, satMat);
      mesh.scale.setScalar(0.85 + (i % 2) * 0.35);
      satelliteGroup.add(mesh);
      satellites.push({
        mesh,
        radius: 2.38 + (i % 2) * 0.42,
        speed: 0.28 + i * 0.04,
        phase: (i / 4) * Math.PI * 2,
        yAmp: 0.45 + (i % 2) * 0.35,
      });
    }
    heroGroup.add(satelliteGroup);

    // 9. Instanced orbital precision nodes along the outer circumference
    const nodeCount = 24;
    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.038, 12, 12));
    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.4,
        roughness: 0.2,
        emissive: 0x60a5fa,
        emissiveIntensity: 0.75,
      }),
    );
    const nodeInstances = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    for (let i = 0; i < nodeCount; i += 1) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const r = 2.74 + Math.sin(angle * 3) * 0.14;
      _dummy.position.set(
        Math.cos(angle) * r,
        Math.sin(angle * 2) * 0.48,
        Math.sin(angle) * r,
      );
      const s = 0.7 + ((i * 7) % 10) * 0.06;
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      nodeInstances.setMatrixAt(i, _dummy.matrix);
      _color.set(i % 3 === 0 ? 0xa78bfa : 0x60a5fa);
      nodeInstances.setColorAt(i, _color);
    }
    nodeInstances.instanceMatrix.needsUpdate = true;
    if (nodeInstances.instanceColor) nodeInstances.instanceColor.needsUpdate = true;
    nodeInstances.computeBoundingSphere();
    heroGroup.add(nodeInstances);

    // 10. Subtle atmospheric star/dust particles across the full hero background
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x93c5fd),
      new THREE.Color(0xa78bfa),
      new THREE.Color(0xe2e8f0),
    ];

    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      // Deterministic pseudo-random spread for crisp consistent appearance
      const seedA = Math.sin(i * 12.9898) * 43758.5453;
      const seedB = Math.sin(i * 78.233) * 43758.5453;
      const seedC = Math.sin(i * 39.425) * 43758.5453;
      const ra = seedA - Math.floor(seedA);
      const rb = seedB - Math.floor(seedB);
      const rc = seedC - Math.floor(seedC);

      positions[i3] = (ra - 0.5) * 18;
      positions[i3 + 1] = (rb - 0.5) * 10;
      positions[i3 + 2] = (rc - 0.5) * 10 - 2.5;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleTex = trackTex(createSoftParticleTexture());
    const particleMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.11,
        map: particleTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Event listeners
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      _targetPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _targetPointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const onResize = () => {
      const { width, height } = getSize();
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      updateHeroPlacement(width);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };

    const onContextRestored = () => {
      setWebglUnavailable(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const updateScene = (dt: number, t: number) => {
      // Smooth exponential damping on pointer parallax
      _smoothPointer.x = THREE.MathUtils.damp(_smoothPointer.x, _targetPointer.x, 3.5, dt);
      _smoothPointer.y = THREE.MathUtils.damp(_smoothPointer.y, _targetPointer.y, 3.5, dt);

      // Gentle scroll parallax offset
      const scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);

      heroGroup.rotation.y = _smoothPointer.x * 0.28 + t * 0.14;
      heroGroup.rotation.x = _smoothPointer.y * -0.18 + Math.sin(t * 0.35) * 0.08;
      heroGroup.position.y = getBaseY(getSize().width) + Math.sin(t * 0.7) * 0.1 + scrollRatio * 0.45;

      coreMesh.rotation.y = -t * 0.22;
      coreMesh.rotation.x = t * 0.14;
      innerCore.rotation.y = t * 0.55;
      innerCore.rotation.z = t * 0.32;
      cageLines.rotation.y = -t * 0.16;

      primaryRingGroup.rotation.z = t * 0.18;
      ring2.rotation.y = -t * 0.24 + Math.PI * 0.2;
      ring3.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.42) * 0.12;
      ring3.rotation.z = -t * 0.12;
      dialPlane.rotation.z = -t * 0.06;
      nodeInstances.rotation.y = t * 0.12;

      for (let i = 0; i < satellites.length; i += 1) {
        const sat = satellites[i];
        const a = t * sat.speed + sat.phase;
        sat.mesh.position.set(
          Math.cos(a) * sat.radius,
          Math.sin(a * 1.4) * sat.yAmp,
          Math.sin(a) * sat.radius,
        );
        sat.mesh.rotation.y = a + t * 0.8;
        sat.mesh.rotation.x = t * 0.5;
      }

      particles.rotation.y = t * 0.015 + _smoothPointer.x * 0.05;
      particles.rotation.x = _smoothPointer.y * 0.03;
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 6);
    };

    // Initial frame
    updateScene(0.016, 0.8);
    renderer.render(scene, camera);

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      updateScene(dt, elapsed);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
        data-testid="hero-scene-fallback"
      >
        <div className="absolute right-[-6%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22)_0%,rgba(139,92,246,0.12)_38%,rgba(6,7,13,0)_72%)]" />
        <svg
          className="absolute right-[8%] top-1/2 hidden h-[440px] w-[440px] -translate-y-1/2 text-[#60a5fa]/35 lg:block"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="200" cy="200" rx="170" ry="72" transform="rotate(-24 200 200)" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="200" cy="200" rx="165" ry="62" transform="rotate(38 200 200)" stroke="#8b5cf6" strokeOpacity="0.6" strokeWidth="1" />
          <polygon points="200,130 250,200 200,270 150,200" stroke="#93c5fd" strokeOpacity="0.65" strokeWidth="1.2" fill="rgba(59,130,246,0.08)" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
