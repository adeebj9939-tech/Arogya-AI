import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { InteractiveElementId, LandingTheme } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface ThreeCanvasLandingProps {
  theme: LandingTheme;
  activeElement: InteractiveElementId;
  onElementSelect: (id: InteractiveElementId) => void;
  aspectRatioLocked?: boolean;
  presentationMode?: boolean;
}

export const ThreeCanvasLanding: React.FC<ThreeCanvasLandingProps> = ({
  theme,
  activeElement,
  onElementSelect,
  aspectRatioLocked = false,
  presentationMode = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const raycasterRef = useRef<THREE.Raycaster>(new THREE.Raycaster());
  const mousePosRef = useRef<THREE.Vector2>(new THREE.Vector2(0, 0));

  // Groups for 3D Elements
  const heroTextGroupRef = useRef<THREE.Group | null>(null);
  const humanHologramGroupRef = useRef<THREE.Group | null>(null);
  const stethoscopeGroupRef = useRef<THREE.Group | null>(null);
  const brainNodeGroupRef = useRef<THREE.Group | null>(null);
  const biometricMetersGroupRef = useRef<THREE.Group | null>(null);
  const ambientParticlesRef = useRef<THREE.Points | null>(null);
  const lightRimsRef = useRef<THREE.PointLight[]>([]);

  // Hover & interaction states
  const hoveredElementRef = useRef<InteractiveElementId>('none');
  const targetCameraPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 28));

  // Color scheme constants based on theme
  const colors = {
    pearl: 0xf8fafc,
    surgicalTeal: 0x00d2b4,
    cyanBlue: 0x0ea5e9,
    deepSlate: 0x0f172a,
    darkNavy: 0x071120,
    accentGlow: 0x38bdf8,
    warmWhite: 0xffffff,
  };

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. SCENE SETUP
    const scene = new THREE.Scene();
    const isDark = theme !== 'pearl_teal';
    scene.background = new THREE.Color(isDark ? 0x050c18 : 0xf1f5f9);
    scene.fog = new THREE.FogExp2(isDark ? 0x050c18 : 0xf1f5f9, 0.018);
    sceneRef.current = scene;

    const width = containerRef.current.clientWidth || window.innerWidth;
    const height = containerRef.current.clientHeight || window.innerHeight;

    // 2. CAMERA SETUP
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0.5, 29);
    cameraRef.current = camera;

    // 3. RENDERER SETUP
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.4 : 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    containerRef.current.replaceChildren(renderer.domElement);
    rendererRef.current = renderer;

    // 4. VOLUMETRIC CLINICAL LIGHTING
    const ambientLight = new THREE.AmbientLight(
      isDark ? 0x0f2038 : 0xffffff,
      isDark ? 1.2 : 1.8
    );
    scene.add(ambientLight);

    // Key Teal-Cyan Glow Light (Illuminates 3D Typography)
    const keyLight = new THREE.DirectionalLight(colors.cyanBlue, isDark ? 3.2 : 2.4);
    keyLight.position.set(-10, 15, 20);
    scene.add(keyLight);

    // Surgical Rim Light
    const rimLight = new THREE.DirectionalLight(colors.surgicalTeal, isDark ? 2.8 : 2.0);
    rimLight.position.set(15, -8, 15);
    scene.add(rimLight);

    // Soft Front Fill Light
    const fillLight = new THREE.DirectionalLight(0xffffff, isDark ? 1.5 : 1.8);
    fillLight.position.set(0, 10, 25);
    scene.add(fillLight);

    // Point Light behind Embossed Text for Soft Cyan-Blue Ambient Backlight
    const textGlowLight = new THREE.PointLight(colors.accentGlow, isDark ? 4.0 : 2.5, 45);
    textGlowLight.position.set(0, 0, 2);
    scene.add(textGlowLight);
    lightRimsRef.current = [textGlowLight];

    // Subtle Clinical Floor Grid
    const grid = new THREE.GridHelper(100, 50, colors.cyanBlue, isDark ? 0x1e293b : 0xcbd5e1);
    grid.position.y = -10;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = isDark ? 0.22 : 0.45;
    scene.add(grid);

    // 5. CENTER 3D EMBOSSED "AROGYA AI KIOSK" DISPLAY
    const heroGroup = new THREE.Group();
    heroGroup.name = 'hero_text_group';

    // Build Embossed 3D Letterform geometry & backing plaque
    const textPlaqueMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x0a1628 : 0xffffff,
      metalness: isDark ? 0.85 : 0.2,
      roughness: isDark ? 0.2 : 0.1,
      transmission: isDark ? 0.35 : 0.65,
      thickness: 1.5,
      ior: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      emissive: colors.cyanBlue,
      emissiveIntensity: isDark ? 0.08 : 0.02,
    });

    // Glass/Metallic HUD Frame behind text
    const plaqueGeo = new THREE.BoxGeometry(16, 6.2, 0.4);
    const plaqueMesh = new THREE.Mesh(plaqueGeo, textPlaqueMat);
    plaqueMesh.position.set(0, 0.2, -0.6);
    heroGroup.add(plaqueMesh);

    // Thin glowing neon border outline around frame
    const edges = new THREE.EdgesGeometry(plaqueGeo);
    const borderMat = new THREE.LineBasicMaterial({
      color: colors.cyanBlue,
      transparent: true,
      opacity: isDark ? 0.6 : 0.4,
      linewidth: 2,
    });
    const frameBorder = new THREE.LineSegments(edges, borderMat);
    frameBorder.position.copy(plaqueMesh.position);
    heroGroup.add(frameBorder);

    // 3D Embossed Blocks for "A R O G Y A" and "A I   K I O S K"
    const textLettersMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xf8fafc : 0x0f172a,
      metalness: isDark ? 0.9 : 0.6,
      roughness: isDark ? 0.15 : 0.25,
      emissive: colors.surgicalTeal,
      emissiveIntensity: isDark ? 0.15 : 0.05,
    });

    // Generate Embossed 3D Medical Cross + Typography Blocks
    // Medical Hologram Cross on Left
    const crossGroup = new THREE.Group();
    const crossMat = new THREE.MeshStandardMaterial({
      color: colors.surgicalTeal,
      metalness: 0.8,
      roughness: 0.2,
      emissive: colors.surgicalTeal,
      emissiveIntensity: 0.6,
    });
    const vCross = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.8, 0.6), crossMat);
    const hCross = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 0.6), crossMat);
    crossGroup.add(vCross);
    crossGroup.add(hCross);
    crossGroup.position.set(-6.2, 0.5, 0.2);
    heroGroup.add(crossGroup);

    // 3D Embossed Bar Accents
    const barTop = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.12, 0.3),
      new THREE.MeshBasicMaterial({ color: colors.cyanBlue })
    );
    barTop.position.set(0.6, 2.5, 0.1);
    heroGroup.add(barTop);

    const barBottom = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.08, 0.3),
      new THREE.MeshBasicMaterial({ color: colors.surgicalTeal })
    );
    barBottom.position.set(0.6, -2.1, 0.1);
    heroGroup.add(barBottom);

    // Subtitle 3D Laser Marker Points
    for (let i = 0; i < 9; i++) {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 8, 8),
        new THREE.MeshBasicMaterial({ color: colors.cyanBlue })
      );
      dot.position.set(-4.5 + i * 1.15, -1.8, 0.2);
      heroGroup.add(dot);
    }

    scene.add(heroGroup);
    heroTextGroupRef.current = heroGroup;

    // ==========================================
    // 6. FLOATING 3D ELEMENT 1: HOLOGRAPHIC HUMAN VITALS SCAN (Top-Left)
    // ==========================================
    const humanGroup = new THREE.Group();
    humanGroup.position.set(-9.8, 4.8, 2.5);
    humanGroup.name = 'hologram_vitals';

    // Human silhouette wireframe & point cloud
    const bodyPointsCount = 1400;
    const bodyPositions = new Float32Array(bodyPointsCount * 3);
    const bodyColors = new Float32Array(bodyPointsCount * 3);

    for (let i = 0; i < bodyPointsCount; i++) {
      // Anatomical shape distribution (Head, Torso, Arms, Legs)
      const u = Math.random();
      let x = 0, y = 0, z = 0;

      if (u < 0.18) {
        // Head / Cranium
        const angle = Math.random() * Math.PI * 2;
        const rad = Math.random() * 0.7;
        x = Math.cos(angle) * rad;
        y = 2.2 + Math.sin(angle) * rad * 1.2;
        z = (Math.random() - 0.5) * 0.7;
      } else if (u < 0.65) {
        // Torso / Chest / Spine
        const t = (Math.random() - 0.5) * 2.2;
        const widthT = (1.2 - Math.abs(t) * 0.4) * (Math.random() * 0.8 + 0.2);
        x = (Math.random() - 0.5) * widthT * 2.2;
        y = 0.5 + t;
        z = (Math.random() - 0.5) * 0.8;
      } else if (u < 0.85) {
        // Arms
        const side = Math.random() > 0.5 ? 1 : -1;
        const t = Math.random();
        x = side * (1.2 + t * 0.9);
        y = 1.0 - t * 1.8;
        z = (Math.random() - 0.5) * 0.4;
      } else {
        // Legs
        const side = Math.random() > 0.5 ? 1 : -1;
        const t = Math.random();
        x = side * (0.45 + t * 0.2);
        y = -0.7 - t * 2.0;
        z = (Math.random() - 0.5) * 0.5;
      }

      bodyPositions[i * 3] = x;
      bodyPositions[i * 3 + 1] = y;
      bodyPositions[i * 3 + 2] = z;

      // Dual cyan/teal glow
      const isHeartZone = Math.abs(x + 0.2) < 0.4 && Math.abs(y - 0.8) < 0.4;
      bodyColors[i * 3] = isHeartZone ? 1.0 : 0.05;
      bodyColors[i * 3 + 1] = isHeartZone ? 0.3 : 0.85;
      bodyColors[i * 3 + 2] = isHeartZone ? 0.4 : 0.95;
    }

    const bodyGeo = new THREE.BufferGeometry();
    bodyGeo.setAttribute('position', new THREE.BufferAttribute(bodyPositions, 3));
    bodyGeo.setAttribute('color', new THREE.BufferAttribute(bodyColors, 3));

    const bodyMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const bodyPoints = new THREE.Points(bodyGeo, bodyMat);
    humanGroup.add(bodyPoints);

    // Pulsing 3D Heart Beacon Mesh in Chest
    const heartBeaconGeo = new THREE.SphereGeometry(0.32, 16, 16);
    const heartBeaconMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
    });
    const heartBeacon = new THREE.Mesh(heartBeaconGeo, heartBeaconMat);
    heartBeacon.position.set(-0.25, 0.8, 0.1);
    heartBeacon.name = 'heart_beacon';
    humanGroup.add(heartBeacon);

    // Surrounding Scan Ring Rings
    const scanRingGeo = new THREE.RingGeometry(1.9, 2.05, 32);
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: colors.surgicalTeal,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
    });
    const scanRing = new THREE.Mesh(scanRingGeo, scanRingMat);
    humanGroup.add(scanRing);

    // Hitbox for raycasting
    const humanHitbox = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
    );
    humanHitbox.userData = { id: 'hologram_vitals' };
    humanGroup.add(humanHitbox);

    scene.add(humanGroup);
    humanHologramGroupRef.current = humanGroup;

    // ==========================================
    // 7. FLOATING 3D ELEMENT 2: GLOWING DIGITAL STETHOSCOPE (Top-Right)
    // ==========================================
    const stethGroup = new THREE.Group();
    stethGroup.position.set(9.8, 4.6, 2.5);
    stethGroup.name = 'stethoscope';

    // Stethoscope Chestpiece Head (Brushed Chrome & Surgical Teal Optical Diaphragm)
    const stethHeadGeo = new THREE.CylinderGeometry(1.3, 1.3, 0.4, 32);
    const stethHeadMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x1e293b : 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const stethHead = new THREE.Mesh(stethHeadGeo, stethHeadMat);
    stethHead.rotation.x = Math.PI / 4;
    stethGroup.add(stethHead);

    // Center Glowing Sensor Lens
    const stethLensGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.45, 32);
    const stethLensMat = new THREE.MeshStandardMaterial({
      color: colors.surgicalTeal,
      emissive: colors.surgicalTeal,
      emissiveIntensity: 0.8,
      metalness: 0.2,
      roughness: 0.1,
    });
    const stethLens = new THREE.Mesh(stethLensGeo, stethLensMat);
    stethLens.rotation.x = Math.PI / 4;
    stethGroup.add(stethLens);

    // Concentric Acoustic Frequency Wave Rings
    [1.7, 2.2, 2.7].forEach((rad, idx) => {
      const waveGeo = new THREE.RingGeometry(rad, rad + 0.04, 32);
      const waveMat = new THREE.MeshBasicMaterial({
        color: colors.cyanBlue,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.5 - idx * 0.12,
      });
      const waveMesh = new THREE.Mesh(waveGeo, waveMat);
      waveMesh.rotation.x = Math.PI / 4;
      stethGroup.add(waveMesh);
    });

    // Sleek Curved Holographic Tube Earpiece Lead
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.8, 1.2, -0.6),
      new THREE.Vector3(1.4, 2.2, -1.2),
      new THREE.Vector3(0.5, 3.0, -1.5),
    ]);
    const tubeGeo = new THREE.TubeGeometry(tubeCurve, 32, 0.12, 12, false);
    const tubeMat = new THREE.MeshPhysicalMaterial({
      color: colors.cyanBlue,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.75,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    stethGroup.add(tubeMesh);

    // Hitbox for raycasting
    const stethHitbox = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
    );
    stethHitbox.userData = { id: 'stethoscope' };
    stethGroup.add(stethHitbox);

    scene.add(stethGroup);
    stethoscopeGroupRef.current = stethGroup;

    // ==========================================
    // 8. FLOATING 3D ELEMENT 3: AI BRAIN NODE & NEURAL SYNAPSE (Bottom-Left)
    // ==========================================
    const brainGroup = new THREE.Group();
    brainGroup.position.set(-9.4, -4.2, 2.5);
    brainGroup.name = 'brain_node';

    // Dual Hemisphere Neural Cloud
    const synapseCount = 380;
    const synapsePositions: THREE.Vector3[] = [];
    const brainPointsArray = new Float32Array(synapseCount * 3);

    for (let i = 0; i < synapseCount; i++) {
      const hemisphere = i % 2 === 0 ? 1 : -1;
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.4 + (Math.random() - 0.5) * 0.4;

      const px = r * Math.sin(phi) * Math.cos(theta) * 0.85 + hemisphere * 0.75;
      const py = r * Math.sin(phi) * Math.sin(theta) * 1.1;
      const pz = r * Math.cos(phi) * 1.3;

      brainPointsArray[i * 3] = px;
      brainPointsArray[i * 3 + 1] = py;
      brainPointsArray[i * 3 + 2] = pz;
      synapsePositions.push(new THREE.Vector3(px, py, pz));
    }

    const synapseGeo = new THREE.BufferGeometry();
    synapseGeo.setAttribute('position', new THREE.BufferAttribute(brainPointsArray, 3));
    const synapseMat = new THREE.PointsMaterial({
      color: colors.accentGlow,
      size: 0.2,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    const synapsePoints = new THREE.Points(synapseGeo, synapseMat);
    brainGroup.add(synapsePoints);

    // Connect random nearest synaptic pairs with glowing laser lines
    const lineIndices: number[] = [];
    for (let i = 0; i < synapseCount; i += 3) {
      for (let j = i + 1; j < Math.min(i + 5, synapseCount); j++) {
        if (synapsePositions[i].distanceTo(synapsePositions[j]) < 1.1) {
          lineIndices.push(i, j);
        }
      }
    }

    const brainLinesGeo = new THREE.BufferGeometry().setFromPoints(synapsePositions);
    brainLinesGeo.setIndex(lineIndices);
    const brainLinesMat = new THREE.LineBasicMaterial({
      color: colors.cyanBlue,
      transparent: true,
      opacity: 0.35,
    });
    const brainLines = new THREE.LineSegments(brainLinesGeo, brainLinesMat);
    brainGroup.add(brainLines);

    // Central Quantum Core Node
    const coreNodeGeo = new THREE.IcosahedronGeometry(0.65, 2);
    const coreNodeMat = new THREE.MeshPhysicalMaterial({
      color: colors.surgicalTeal,
      emissive: colors.surgicalTeal,
      emissiveIntensity: 0.7,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const coreNode = new THREE.Mesh(coreNodeGeo, coreNodeMat);
    brainGroup.add(coreNode);

    // Hitbox for raycasting
    const brainHitbox = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
    );
    brainHitbox.userData = { id: 'brain_node' };
    brainGroup.add(brainHitbox);

    scene.add(brainGroup);
    brainNodeGroupRef.current = brainGroup;

    // ==========================================
    // 9. FLOATING 3D ELEMENT 4: BIOMETRIC HEALTH METERS & TELEMETRY DIALS (Bottom-Right)
    // ==========================================
    const meterGroup = new THREE.Group();
    meterGroup.position.set(9.4, -4.2, 2.5);
    meterGroup.name = 'health_meters';

    // Multi-Tiered Concentric Radial Gauge Rims
    const dial1Geo = new THREE.RingGeometry(1.6, 1.8, 48, 1, 0, Math.PI * 1.5);
    const dial1Mat = new THREE.MeshBasicMaterial({
      color: colors.surgicalTeal,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const dial1 = new THREE.Mesh(dial1Geo, dial1Mat);
    meterGroup.add(dial1);

    const dial2Geo = new THREE.RingGeometry(1.2, 1.35, 48, 1, Math.PI * 0.4, Math.PI * 1.3);
    const dial2Mat = new THREE.MeshBasicMaterial({
      color: colors.cyanBlue,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
    });
    const dial2 = new THREE.Mesh(dial2Geo, dial2Mat);
    meterGroup.add(dial2);

    // Center Dynamic ECG Pulse Wave Loop
    const miniEcgPts: THREE.Vector3[] = [];
    const ecgSegments = 40;
    for (let i = 0; i <= ecgSegments; i++) {
      const x = (i / ecgSegments) * 2.2 - 1.1;
      let y = 0;
      if (i === 18) y = -0.3;
      else if (i === 20) y = 0.8;
      else if (i === 22) y = -0.4;
      else if (i === 28) y = 0.25;
      miniEcgPts.push(new THREE.Vector3(x, y, 0));
    }
    const miniEcgGeo = new THREE.BufferGeometry().setFromPoints(miniEcgPts);
    const miniEcgMat = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
    const miniEcgLine = new THREE.Line(miniEcgGeo, miniEcgMat);
    meterGroup.add(miniEcgLine);

    // Orbital Status Indicators
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 12, 12),
        new THREE.MeshBasicMaterial({ color: i === 0 ? 0xffffff : colors.cyanBlue })
      );
      dot.position.set(Math.cos(angle) * 1.7, Math.sin(angle) * 1.7, 0);
      meterGroup.add(dot);
    }

    // Hitbox for raycasting
    const meterHitbox = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
    );
    meterHitbox.userData = { id: 'health_meters' };
    meterGroup.add(meterHitbox);

    scene.add(meterGroup);
    biometricMetersGroupRef.current = meterGroup;

    // ==========================================
    // 10. AMBIENT CLINICAL FLOATING PARTICLES
    // ==========================================
    const ambientCount = 800;
    const ambientPositions = new Float32Array(ambientCount * 3);
    for (let i = 0; i < ambientCount; i++) {
      ambientPositions[i * 3] = (Math.random() - 0.5) * 50;
      ambientPositions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      ambientPositions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const ambientGeo = new THREE.BufferGeometry();
    ambientGeo.setAttribute('position', new THREE.BufferAttribute(ambientPositions, 3));
    const ambientMat = new THREE.PointsMaterial({
      color: isDark ? colors.cyanBlue : 0x0284c7,
      size: 0.12,
      transparent: true,
      opacity: isDark ? 0.45 : 0.25,
      blending: THREE.AdditiveBlending,
    });
    const ambientPts = new THREE.Points(ambientGeo, ambientMat);
    scene.add(ambientPts);
    ambientParticlesRef.current = ambientPts;

    // ==========================================
    // 11. INTERACTION & RAYCASTING EVENT LISTENERS
    // ==========================================
    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      const camera = cameraRef.current;
      const raycaster = raycasterRef.current;
      if (!container || !camera || !raycaster) return;

      const rect = container.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;

      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mousePosRef.current.set(x, y);

      // Raycast to detect hover over the 4 floating elements
      raycaster.setFromCamera(mousePosRef.current, camera);
      const hitboxes = [humanHitbox, stethHitbox, brainHitbox, meterHitbox];
      const intersects = raycaster.intersectObjects(hitboxes, false);

      if (intersects.length > 0) {
        const hitId = intersects[0]?.object?.userData?.id as InteractiveElementId | undefined;
        if (hitId && hoveredElementRef.current !== hitId) {
          hoveredElementRef.current = hitId;
          if (container && container.style) {
            container.style.cursor = 'pointer';
          }
        }
      } else {
        if (hoveredElementRef.current !== 'none') {
          hoveredElementRef.current = 'none';
          if (container && container.style) {
            container.style.cursor = 'default';
          }
        }
      }
    };

    const handleClick = () => {
      if (hoveredElementRef.current && hoveredElementRef.current !== 'none') {
        try {
          soundEngine.playClick();
        } catch {
          // audio safe
        }
        onElementSelect(hoveredElementRef.current);
      }
    };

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

    const containerEl = containerRef.current;
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    if (containerEl) {
      containerEl.addEventListener('click', handleClick);
    }

    // ==========================================
    // 12. CONTINUOUS ANIMATION TICKER
    // ==========================================
    let frameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Mouse Parallax smooth lerp
      if (cameraRef.current) {
        const cam = cameraRef.current;
        const targetX = mousePosRef.current.x * 2.0;
        const targetY = 0.5 + mousePosRef.current.y * 1.2;

        cam.position.x += (targetX - cam.position.x) * 0.04;
        cam.position.y += (targetY - cam.position.y) * 0.04;
        cam.lookAt(0, 0, 0);
      }

      // Hero Plaque gentle breath
      if (heroTextGroupRef.current) {
        heroTextGroupRef.current.position.y = Math.sin(elapsedTime * 1.2) * 0.08;
      }

      // 1. Holographic Human Vitals floating & heart pulse
      if (humanHologramGroupRef.current) {
        const grp = humanHologramGroupRef.current;
        grp.position.y = 4.8 + Math.sin(elapsedTime * 1.4) * 0.25;
        grp.rotation.y = elapsedTime * 0.4;

        const isHovered = hoveredElementRef.current === 'hologram_vitals' || activeElement === 'hologram_vitals';
        const targetScale = isHovered ? 1.15 : 1.0;
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

        const heart = grp.getObjectByName('heart_beacon') as THREE.Mesh | undefined;
        if (heart) {
          const pulse = 1.0 + Math.sin(elapsedTime * 8.0) * 0.25;
          heart.scale.set(pulse, pulse, pulse);
        }
      }

      // 2. Glowing Digital Stethoscope floating
      if (stethoscopeGroupRef.current) {
        const grp = stethoscopeGroupRef.current;
        grp.position.y = 4.6 + Math.cos(elapsedTime * 1.3) * 0.22;
        grp.rotation.y = Math.sin(elapsedTime * 0.5) * 0.3;

        const isHovered = hoveredElementRef.current === 'stethoscope' || activeElement === 'stethoscope';
        const targetScale = isHovered ? 1.15 : 1.0;
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
      }

      // 3. AI Brain Node synaptic pulse & rotation
      if (brainNodeGroupRef.current) {
        const grp = brainNodeGroupRef.current;
        grp.position.y = -4.2 + Math.sin(elapsedTime * 1.5 + 1) * 0.22;
        grp.rotation.y = elapsedTime * 0.55;
        grp.rotation.x = Math.sin(elapsedTime * 0.4) * 0.2;

        const isHovered = hoveredElementRef.current === 'brain_node' || activeElement === 'brain_node';
        const targetScale = isHovered ? 1.15 : 1.0;
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
      }

      // 4. Biometric Health Meters dials rotation
      if (biometricMetersGroupRef.current) {
        const grp = biometricMetersGroupRef.current;
        grp.position.y = -4.2 + Math.cos(elapsedTime * 1.4 + 2) * 0.22;
        grp.rotation.z = elapsedTime * 0.25;

        const isHovered = hoveredElementRef.current === 'health_meters' || activeElement === 'health_meters';
        const targetScale = isHovered ? 1.15 : 1.0;
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
      }

      // Render Scene
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        try {
          rendererRef.current.render(sceneRef.current, cameraRef.current);
        } catch {
          // safe render
        }
      }
    };

    frameId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (containerEl) {
        containerEl.removeEventListener('click', handleClick);
      }
      try {
        renderer.dispose();
      } catch {
        // safe
      }
      rendererRef.current = null;
      sceneRef.current = null;
      cameraRef.current = null;
      heroTextGroupRef.current = null;
      humanHologramGroupRef.current = null;
      stethoscopeGroupRef.current = null;
      brainNodeGroupRef.current = null;
      biometricMetersGroupRef.current = null;
      ambientParticlesRef.current = null;
    };
  }, [theme, activeElement]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none overflow-hidden transition-all duration-700 ${
        aspectRatioLocked ? 'aspect-video max-w-7xl mx-auto rounded-3xl border border-cyan-500/30 shadow-2xl' : ''
      }`}
    />
  );
};
