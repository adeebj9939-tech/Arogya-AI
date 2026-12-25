import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { generateTypographyPoints, ParticlePoint } from '../utils/particleGenerator';
import { soundEngine } from '../audio/soundEngine';

export const ThreeCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  // 3D Objects & Buffers
  const particlesRef = useRef<ParticlePoint[]>([]);
  const pointsGeometryRef = useRef<THREE.BufferGeometry | null>(null);
  const pointsMaterialRef = useRef<THREE.PointsMaterial | null>(null);
  const dnaGroupRef = useRef<THREE.Group | null>(null);
  const ecgLineRef = useRef<THREE.Line | null>(null);
  const ecgPulseMeshRef = useRef<THREE.Mesh | null>(null);
  const auraGroupRef = useRef<THREE.Group | null>(null);
  const shockwaveRingsRef = useRef<THREE.Mesh[]>([]);

  // Interaction & Timeline State
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const isDraggingRef = useRef(false);
  const orbitAnglesRef = useRef({ theta: 0, phi: 0 });
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const timelineProgressRef = useRef(0);
  const hasImpactedRef = useRef(false);
  const lastECGBeatTimeRef = useRef(0);
  const clickWaveRef = useRef<{ active: boolean; startTime: number }>({ active: false, startTime: 0 });

  // High-End Cybernetic Teal / Emerald / Diamond Color Palette
  const colors = {
    primary: [0.0, 0.96, 0.83], // #00F5D4 Cyan
    secondary: [0.06, 0.72, 0.51], // #10B981 Emerald
    accent: [1.0, 1.0, 1.0], // White
    hexCyan: 0x00f5d4,
    hexEmerald: 0x10b981,
    hexDeepBlue: 0x030d1a,
  };

  // Helper to generate soft radial particle glow texture
  const createGlowTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)');
    gradient.addColorStop(0.5, 'rgba(0, 245, 212, 0.5)');
    gradient.addColorStop(0.8, 'rgba(16, 185, 129, 0.18)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    return new THREE.CanvasTexture(canvas);
  };

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Scene Initialization
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020710, 0.018);
    sceneRef.current = scene;

    const width = containerRef.current.clientWidth || window.innerWidth;
    const height = containerRef.current.clientHeight || window.innerHeight;

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 1000);
    camera.position.set(-5, 3.5, 36);
    cameraRef.current = camera;

    // 3. WebGL Renderer with ACES Tone Mapping
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    containerRef.current.replaceChildren(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Volumetric Cinematic Lighting
    const ambientLight = new THREE.AmbientLight(0x0a192f, 1.4);
    scene.add(ambientLight);

    const keyCyanLight = new THREE.DirectionalLight(colors.hexCyan, 3.2);
    keyCyanLight.position.set(-18, 22, 28);
    scene.add(keyCyanLight);

    const fillEmeraldLight = new THREE.DirectionalLight(colors.hexEmerald, 2.4);
    fillEmeraldLight.position.set(22, -12, 20);
    scene.add(fillEmeraldLight);

    const topRimLight = new THREE.PointLight(0xffffff, 2.5, 60);
    topRimLight.position.set(0, 18, -8);
    scene.add(topRimLight);

    // 5. Floor Reflection Grid (Deep Cybernetic Medical Grid)
    const floorGrid = new THREE.GridHelper(100, 50, colors.hexCyan, 0x092635);
    floorGrid.position.y = -8.8;
    (floorGrid.material as THREE.Material).transparent = true;
    (floorGrid.material as THREE.Material).opacity = 0.25;
    scene.add(floorGrid);

    // 6. Particle System for "AROGYA AI KIOSK" (18,000 High-Precision Points)
    const particleData = generateTypographyPoints(18000, {
      primary: colors.primary,
      secondary: colors.secondary,
      accent: colors.accent,
    });
    particlesRef.current = particleData;

    const count = particleData.length;
    const positions = new Float32Array(count * 3);
    const pointColors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    particleData.forEach((p, idx) => {
      positions[idx * 3] = p.x0;
      positions[idx * 3 + 1] = p.y0;
      positions[idx * 3 + 2] = p.z0;

      pointColors[idx * 3] = p.r;
      pointColors[idx * 3 + 1] = p.g;
      pointColors[idx * 3 + 2] = p.b;

      sizes[idx] = p.size;
    });

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeometry.setAttribute('color', new THREE.BufferAttribute(pointColors, 3));
    pointsGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    pointsGeometryRef.current = pointsGeometry;

    const glowTexture = createGlowTexture();
    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.42,
      vertexColors: true,
      map: glowTexture || undefined,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    pointsMaterialRef.current = pointsMaterial;

    const particleSystem = new THREE.Points(pointsGeometry, pointsMaterial);
    scene.add(particleSystem);

    // 7. Background Floating Ambient Dust Field (1,200 subtle drifting bokeh particles)
    const dustCount = 1200;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 60;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.22,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustSystem = new THREE.Points(dustGeo, dustMat);
    scene.add(dustSystem);

    // 8. Holographic DNA Double-Helix Pillars (Left & Right 3D flanks)
    const dnaGroup = new THREE.Group();
    const helixRadius = 1.5;
    const helixHeight = 20;
    const helixTurns = 3.5;
    const helixSteps = 80;

    const nodeGeo = new THREE.SphereGeometry(0.12, 10, 10);
    const cyanNodeMat = new THREE.MeshBasicMaterial({ color: colors.hexCyan, transparent: true, opacity: 0.85 });
    const emeraldNodeMat = new THREE.MeshBasicMaterial({ color: colors.hexEmerald, transparent: true, opacity: 0.85 });
    const rungMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.3 });

    [-18, 18].forEach((offsetX) => {
      const subDna = new THREE.Group();
      subDna.position.set(offsetX, 0, -3);

      for (let i = 0; i < helixSteps; i++) {
        const t = (i / helixSteps) * helixHeight - helixHeight / 2;
        const angle = (i / helixSteps) * helixTurns * Math.PI * 2;

        const x1 = Math.cos(angle) * helixRadius;
        const z1 = Math.sin(angle) * helixRadius;
        const x2 = Math.cos(angle + Math.PI) * helixRadius;
        const z2 = Math.sin(angle + Math.PI) * helixRadius;

        const nodeA = new THREE.Mesh(nodeGeo, cyanNodeMat);
        nodeA.position.set(x1, t, z1);
        subDna.add(nodeA);

        const nodeB = new THREE.Mesh(nodeGeo, emeraldNodeMat);
        nodeB.position.set(x2, t, z2);
        subDna.add(nodeB);

        if (i % 2 === 0) {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(x1, t, z1),
            new THREE.Vector3(x2, t, z2),
          ]);
          const line = new THREE.Line(lineGeo, rungMat);
          subDna.add(line);
        }
      }
      dnaGroup.add(subDna);
    });

    scene.add(dnaGroup);
    dnaGroupRef.current = dnaGroup;

    // 9. Glowing Dynamic 3D ECG Heartbeat Ribbon directly under the title
    const ecgGroup = new THREE.Group();
    ecgGroup.position.set(0, -5.4, 3);

    const ecgSegments = 160;
    const ecgPoints: THREE.Vector3[] = [];
    const ecgWidth = 34;

    for (let i = 0; i <= ecgSegments; i++) {
      const x = (i / ecgSegments) * ecgWidth - ecgWidth / 2;
      const normalizedX = (x + ecgWidth / 2) % 8;

      let y = 0;
      if (normalizedX > 1.2 && normalizedX < 1.8) {
        y = Math.sin(((normalizedX - 1.2) / 0.6) * Math.PI) * 0.35;
      } else if (normalizedX >= 2.2 && normalizedX < 2.4) {
        y = -0.35;
      } else if (normalizedX >= 2.4 && normalizedX < 2.7) {
        y = 2.4;
      } else if (normalizedX >= 2.7 && normalizedX < 2.9) {
        y = -0.75;
      } else if (normalizedX > 3.6 && normalizedX < 4.5) {
        y = Math.sin(((normalizedX - 3.6) / 0.9) * Math.PI) * 0.55;
      }

      ecgPoints.push(new THREE.Vector3(x, y, 0));
    }

    const ecgCurve = new THREE.CatmullRomCurve3(ecgPoints);
    const ecgGeometry = new THREE.BufferGeometry().setFromPoints(ecgCurve.getPoints(320));
    const ecgMaterial = new THREE.LineBasicMaterial({
      color: colors.hexCyan,
      transparent: true,
      opacity: 0.8,
      linewidth: 2,
    });
    const ecgLine = new THREE.Line(ecgGeometry, ecgMaterial);
    ecgGroup.add(ecgLine);
    ecgLineRef.current = ecgLine;

    // Pulsing traveling cardiac light point
    const pulseGeo = new THREE.SphereGeometry(0.32, 16, 16);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
    });
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
    ecgGroup.add(pulseMesh);
    ecgPulseMeshRef.current = pulseMesh;

    scene.add(ecgGroup);

    // 10. Concentric Holographic Aura Halos & Shockwave Rings
    const auraGroup = new THREE.Group();
    const shockwaves: THREE.Mesh[] = [];

    for (let r = 0; r < 2; r++) {
      const ringGeo = new THREE.RingGeometry(8.5 + r * 2.5, 8.7 + r * 2.5, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: colors.hexCyan,
        transparent: true,
        opacity: 0.18 - r * 0.06,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.set(0, 0, -2.5);
      auraGroup.add(ringMesh);
      shockwaves.push(ringMesh);
    }
    shockwaveRingsRef.current = shockwaves;
    scene.add(auraGroup);
    auraGroupRef.current = auraGroup;

    // Window Resize Handler
    const handleResize = () => {
      const container = containerRef.current;
      const renderer = rendererRef.current;
      const camera = cameraRef.current;
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      try {
        renderer.setSize(w, h);
      } catch {
        // safe guard
      }
    };

    window.addEventListener('resize', handleResize);

    // Mouse & Touch Parallax
    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;

      if (isDraggingRef.current) {
        const deltaX = e.clientX - lastMousePosRef.current.x;
        const deltaY = e.clientY - lastMousePosRef.current.y;
        orbitAnglesRef.current.theta += deltaX * 0.005;
        orbitAnglesRef.current.phi = Math.max(-0.45, Math.min(0.45, orbitAnglesRef.current.phi + deltaY * 0.005));
        lastMousePosRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      lastMousePosRef.current = { x: e.clientX, y: e.clientY };
      try {
        soundEngine.init();
        soundEngine.playHeartbeat();
      } catch {
        // safe
      }

      // Trigger visual shockwave pulse on click
      clickWaveRef.current = { active: true, startTime: performance.now() / 1000 };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Sound effect on load
    try {
      soundEngine.playWhoosh(2.2);
    } catch {
      // safe
    }

    // Main Render & Smooth Continuous Physics Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const positionsAttr = pointsGeometryRef.current?.getAttribute('position') as THREE.BufferAttribute | undefined;

      // 1. Timeline Progress Calculation (Cinematic Intro -> Settled Living 3D State)
      const introDuration = 4.8;
      const progress = Math.min(1, elapsedTime / introDuration);
      timelineProgressRef.current = progress;

      // Audio impact trigger at convergence (around t = 3.6s)
      if (progress >= 0.75 && !hasImpactedRef.current) {
        try {
          soundEngine.playImpact();
        } catch {
          // safe
        }
        hasImpactedRef.current = true;
      }

      // 2. Interactive Mouse Parallax Smoothing
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // 3. Cinematic Camera Trajectory
      if (cameraRef.current) {
        const cam = cameraRef.current;

        // Smooth cubic ease for camera dolly
        const smoothEase = progress < 0.5 
          ? 4 * progress * progress * progress 
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        // Dolly in from deep space: (-5, 3.5, 36) -> (0, 0, 18.2)
        const startX = -5;
        const startY = 3.5;
        const startZ = 36;
        const endX = 0;
        const endY = 0;
        const endZ = 18.2;

        const currentX = startX + (endX - startX) * smoothEase + mouseRef.current.x * 1.6;
        const currentY = startY + (endY - startY) * smoothEase + mouseRef.current.y * 1.3;
        const currentZ = startZ + (endZ - startZ) * smoothEase;

        cam.position.set(currentX, currentY, currentZ);
        cam.lookAt(0, mouseRef.current.y * 0.35, 0);
      }

      // 4. Dynamic Particle Convergence Physics
      if (positionsAttr && particlesRef.current.length > 0) {
        const positions = positionsAttr.array as Float32Array;
        const particleList = particlesRef.current;

        // Click ripple wave calculation
        const nowSec = performance.now() / 1000;
        let waveRadius = -1;
        if (clickWaveRef.current.active) {
          const waveAge = nowSec - clickWaveRef.current.startTime;
          if (waveAge < 1.4) {
            waveRadius = waveAge * 14;
          } else {
            clickWaveRef.current.active = false;
          }
        }

        // Horizontal laser sweep across typography
        const laserSweepX = -16 + ((elapsedTime * 8) % 36);

        for (let i = 0; i < particleList.length; i++) {
          const p = particleList[i];
          const i3 = i * 3;

          // Local eased progress with radial wave offset
          const localProgress = Math.max(0, Math.min(1, (progress - p.phaseOffset * 0.28) / 0.72));
          const t = localProgress * localProgress * (3 - 2 * localProgress);

          if (t < 0.98) {
            // Swirling cosmic vortex state
            const swirlAngle = elapsedTime * (1.3 + p.speedFactor * 0.7) + i * 0.0018;
            const swirlRadius = (1 - t) * 6.5;

            const vortexX = Math.cos(swirlAngle) * swirlRadius;
            const vortexY = Math.sin(swirlAngle * 1.25) * (swirlRadius * 0.45);
            const vortexZ = Math.sin(swirlAngle) * swirlRadius;

            positions[i3] = p.x0 + (p.x1 - p.x0) * t + vortexX;
            positions[i3 + 1] = p.y0 + (p.y1 - p.y0) * t + vortexY;
            positions[i3 + 2] = p.z0 + (p.z1 - p.z0) * t + vortexZ;
          } else {
            // Settled 3D Typography state with breathing, laser gleam, and click ripples
            const breathingY = Math.sin(elapsedTime * 2.2 + p.x1 * 0.3) * 0.035;
            const breathingZ = Math.cos(elapsedTime * 1.8 + p.y1 * 0.4) * 0.045;

            // Laser sweep gleam elevation
            let gleamZ = 0;
            const distToLaser = Math.abs(p.x1 - laserSweepX);
            if (distToLaser < 1.8) {
              gleamZ = Math.cos((distToLaser / 1.8) * Math.PI * 0.5) * 0.35;
            }

            // Click ripple shockwave
            let rippleZ = 0;
            if (waveRadius > 0) {
              const distFromCenter = Math.sqrt(p.x1 * p.x1 + p.y1 * p.y1);
              const diff = Math.abs(distFromCenter - waveRadius);
              if (diff < 2.0) {
                rippleZ = Math.sin((1 - diff / 2.0) * Math.PI) * 0.65;
              }
            }

            positions[i3] = p.x1;
            positions[i3 + 1] = p.y1 + breathingY;
            positions[i3 + 2] = p.z1 + breathingZ + gleamZ + rippleZ;
          }
        }
        positionsAttr.needsUpdate = true;
      }

      // 5. DNA Double-Helix Pillars Rotation
      if (dnaGroupRef.current) {
        dnaGroupRef.current.rotation.y = elapsedTime * 0.5;
        dnaGroupRef.current.position.y = Math.sin(elapsedTime * 0.75) * 0.4;
      }

      // 6. Traveling ECG Cardiac Light Wave & Audio Heartbeat Sync
      if (ecgPulseMeshRef.current) {
        const speed = 14;
        const ecgWidth = 34;
        const currentX = ((elapsedTime * speed) % ecgWidth) - ecgWidth / 2;

        const normalizedX = (currentX + ecgWidth / 2) % 8;
        let pulseY = -5.4;

        if (normalizedX >= 2.4 && normalizedX < 2.7) {
          pulseY = -5.4 + 2.4;
          // Synchronized heart monitor beep
          if (elapsedTime - lastECGBeatTimeRef.current > 0.5) {
            try {
              soundEngine.playECGBeep();
            } catch {
              // safe
            }
            lastECGBeatTimeRef.current = elapsedTime;
          }
        } else if (normalizedX > 1.2 && normalizedX < 1.8) {
          pulseY = -5.4 + Math.sin(((normalizedX - 1.2) / 0.6) * Math.PI) * 0.35;
        } else if (normalizedX > 3.6 && normalizedX < 4.5) {
          pulseY = -5.4 + Math.sin(((normalizedX - 3.6) / 0.9) * Math.PI) * 0.55;
        }

        ecgPulseMeshRef.current.position.set(currentX, pulseY + 5.4, 0);

        const pulseScale = 1.0 + Math.sin(elapsedTime * 14) * 0.3;
        ecgPulseMeshRef.current.scale.set(pulseScale, pulseScale, pulseScale);
      }

      // 7. Concentric Aura Floating Pulse
      if (auraGroupRef.current) {
        const auraScale = 1.0 + Math.sin(elapsedTime * 1.5) * 0.04;
        auraGroupRef.current.scale.set(auraScale, auraScale, 1);
      }

      // 8. Render Frame
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        try {
          rendererRef.current.render(sceneRef.current, cameraRef.current);
        } catch {
          // safe
        }
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      try {
        renderer.dispose();
      } catch {
        // safe
      }
      try {
        pointsGeometry.dispose();
        pointsMaterial.dispose();
      } catch {
        // safe
      }
      rendererRef.current = null;
      sceneRef.current = null;
      cameraRef.current = null;
      pointsGeometryRef.current = null;
      pointsMaterialRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full cursor-grab active:cursor-grabbing overflow-hidden bg-radial from-[#041320] via-[#020b14] to-[#01050a]"
    />
  );
};
