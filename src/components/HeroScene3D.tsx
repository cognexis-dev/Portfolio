import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';

interface HeroScene3DProps {
  theme: 'dark' | 'light';
}

// Module-scope reusable math objects for zero GC inside render loop
const _targetEuler = new THREE.Euler();

function createIdeScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  // Deep obsidian editor backdrop
  const bg = ctx.createLinearGradient(0, 0, 1024, 640);
  bg.addColorStop(0, '#070B1E');
  bg.addColorStop(1, '#0D1330');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle top bar
  ctx.fillStyle = '#11193B';
  ctx.fillRect(0, 0, 1024, 54);
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(0, 53, 1024, 1);

  // Subtle window controls (static, architectural)
  const dots = ['#F97316', '#3B82F6', '#8B5CF6'];
  dots.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(32 + idx * 24, 27, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 18px monospace';
  ctx.fillText('cognexis-studio / App.tsx', 130, 33);

  // Sidebar file explorer
  ctx.fillStyle = '#0A0F27';
  ctx.fillRect(0, 54, 210, 586);
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(209, 54, 1, 586);

  const files = ['src/', '  components/', '    HeroScene.tsx', '    Projects.tsx', '  data/', '    portfolio.ts', '  server.ts'];
  ctx.font = '400 16px monospace';
  files.forEach((f, i) => {
    ctx.fillStyle = i === 2 ? '#60A5FA' : '#64748B';
    ctx.fillText(f, 22, 100 + i * 32);
  });

  // Code lines
  const lines: Array<{ parts: Array<{ text: string; color: string }> }> = [
    {
      parts: [
        { text: 'const ', color: '#A78BFA' },
        { text: 'cognexis', color: '#60A5FA' },
        { text: ' = {', color: '#E2E8F0' },
      ],
    },
    {
      parts: [
        { text: '  developer: ', color: '#94A3B8' },
        { text: "'Dhruvit Chauhan'", color: '#FDBA74' },
        { text: ',', color: '#E2E8F0' },
      ],
    },
    {
      parts: [
        { text: '  role: ', color: '#94A3B8' },
        { text: "'Full Stack Web & App'", color: '#FDBA74' },
        { text: ',', color: '#E2E8F0' },
      ],
    },
    {
      parts: [
        { text: '  web: ', color: '#94A3B8' },
        { text: "['HTML', 'CSS', 'JS', 'Next.js']", color: '#38BDF8' },
        { text: ',', color: '#E2E8F0' },
      ],
    },
    {
      parts: [
        { text: '  mobile: ', color: '#94A3B8' },
        { text: "['Java', 'Firebase']", color: '#C084FC' },
        { text: ',', color: '#E2E8F0' },
      ],
    },
    {
      parts: [
        { text: '  backend: ', color: '#94A3B8' },
        { text: "['Node.js', 'C++']", color: '#38BDF8' },
        { text: ',', color: '#E2E8F0' },
      ],
    },
    {
      parts: [{ text: '};', color: '#E2E8F0' }],
    },
    { parts: [{ text: '', color: '#E2E8F0' }] },
    {
      parts: [
        { text: 'export function ', color: '#A78BFA' },
        { text: 'buildReality', color: '#60A5FA' },
        { text: '(idea: Idea) {', color: '#E2E8F0' },
      ],
    },
    {
      parts: [
        { text: '  return ', color: '#A78BFA' },
        { text: 'craftExperience', color: '#FB923C' },
        { text: '(idea, cognexis);', color: '#E2E8F0' },
      ],
    },
    {
      parts: [{ text: '}', color: '#E2E8F0' }],
    },
  ];

  ctx.font = '500 21px monospace';
  lines.forEach((line, rowIdx) => {
    const y = 112 + rowIdx * 40;
    ctx.fillStyle = '#334155';
    ctx.fillText(String(rowIdx + 1).padStart(2, '0'), 232, y);

    let x = 278;
    line.parts.forEach((part) => {
      ctx.fillStyle = part.color;
      ctx.fillText(part.text, x, y);
      x += ctx.measureText(part.text).width;
    });
  });

  // Bottom mini architecture bars
  const grad = ctx.createLinearGradient(250, 575, 970, 575);
  grad.addColorStop(0, '#2563EB');
  grad.addColorStop(0.55, '#7C3AED');
  grad.addColorStop(1, '#F97316');
  ctx.fillStyle = grad;
  ctx.fillRect(250, 582, 720, 6);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createBadgeTexture(
  label: string,
  sub: string,
  accentHex: string,
  bgHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle corner frame
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, 228, 228);

  ctx.fillStyle = accentHex;
  ctx.font = '700 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 110);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 26px monospace';
  ctx.fillText(sub, 128, 185);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCodeSnippetCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0A1029';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#3B82F6';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 244);

  ctx.fillStyle = '#93C5FD';
  ctx.font = '600 22px monospace';
  ctx.fillText('<CognexisUI>', 28, 56);

  ctx.fillStyle = '#C4B5FD';
  ctx.fillText('  stack="FullStack"', 28, 102);

  ctx.fillStyle = '#FDBA74';
  ctx.fillText('  android="Java+Firebase"', 28, 148);

  ctx.fillStyle = '#93C5FD';
  ctx.fillText('</CognexisUI>', 28, 194);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.45, 'rgba(147,197,253,0.65)');
  gradient.addColorStop(1, 'rgba(124,58,237,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

export function HeroScene3D({ theme }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const themeRef = useRef<'dark' | 'light'>(theme);
  const resetTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) {
      setReducedMotion(true);
    }

    const container = mountRef.current;
    if (!container) return;

    // Probe WebGL availability and software renderer
    let isSoftwareGl = false;
    try {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) {
        setWebglReady(false);
        return;
      }
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 480;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(0.2, 1.35, 6.2);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI / 4;
    controls.maxPolarAngle = Math.PI / 1.85;
    controls.target.set(0, 0.15, 0);

    // 3-point studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
    keyLight.position.set(4.5, 6.5, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimPurple = new THREE.DirectionalLight(0x8b5cf6, 1.3);
    rimPurple.position.set(-5, 3, -3.5);
    scene.add(rimPurple);

    const fillBlue = new THREE.PointLight(0x3b82f6, 2.2, 15, 2);
    fillBlue.position.set(2.5, -1, 3.5);
    scene.add(fillBlue);

    const accentOrange = new THREE.PointLight(0xf97316, 1.1, 10, 2);
    accentOrange.position.set(-2.6, 1.8, 2.2);
    scene.add(accentOrange);

    // Collect disposables
    const disposables: Array<{ dispose: () => void }> = [envTexture];

    // Main composite 3D Sculpture Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Composite Multi-Part Laptop Assembly
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, -0.35, 0);
    laptopGroup.rotation.set(0.14, -0.26, 0.03);
    rootGroup.add(laptopGroup);

    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x111936,
      metalness: 0.85,
      roughness: 0.24,
    });
    const darkDeckMat = new THREE.MeshStandardMaterial({
      color: 0x090d20,
      metalness: 0.4,
      roughness: 0.65,
    });
    const trackpadMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.35,
      roughness: 0.14,
      clearcoat: 0.8,
    });
    const trimAccentMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 0.45,
      metalness: 0.5,
      roughness: 0.3,
    });
    disposables.push(chassisMat, darkDeckMat, trackpadMat, trimAccentMat);

    // Base chassis (extruded beveled rounded slab)
    const baseShape = createRoundedRectShape(2.9, 2.0, 0.14);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
    baseMesh.castShadow = !isSoftwareGl;
    baseMesh.receiveShadow = !isSoftwareGl;
    laptopGroup.add(baseMesh);
    disposables.push(baseGeo);

    // Recessed keyboard well
    const wellGeo = new THREE.BoxGeometry(2.55, 0.02, 1.05);
    const wellMesh = new THREE.Mesh(wellGeo, darkDeckMat);
    wellMesh.position.set(0, 0.015, -0.22);
    laptopGroup.add(wellMesh);
    disposables.push(wellGeo);

    // Instanced keycaps (5 rows x 13 cols = 65 keys)
    const keyGeo = new THREE.BoxGeometry(0.15, 0.022, 0.14);
    const keyMat = new THREE.MeshStandardMaterial({
      color: 0x172042,
      metalness: 0.25,
      roughness: 0.5,
    });
    const keyCount = 65;
    const keysInstanced = new THREE.InstancedMesh(keyGeo, keyMat, keyCount);
    const dummyMatrix = new THREE.Matrix4();
    let kIdx = 0;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 13; c++) {
        dummyMatrix.makeTranslation(-1.12 + c * 0.186, 0.03, -0.58 + r * 0.18);
        keysInstanced.setMatrixAt(kIdx++, dummyMatrix);
      }
    }
    keysInstanced.computeBoundingSphere();
    laptopGroup.add(keysInstanced);
    disposables.push(keyGeo, keyMat);

    // Trackpad
    const trackpadGeo = new THREE.BoxGeometry(0.95, 0.014, 0.56);
    const trackpadMesh = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpadMesh.position.set(0, 0.018, 0.6);
    laptopGroup.add(trackpadMesh);
    disposables.push(trackpadGeo);

    // Subtle front amber LED edge accent
    const ledGeo = new THREE.BoxGeometry(0.42, 0.014, 0.02);
    const ledMesh = new THREE.Mesh(ledGeo, trimAccentMat);
    ledMesh.position.set(0, -0.02, 1.02);
    laptopGroup.add(ledMesh);
    disposables.push(ledGeo);

    // Display Hinge & Lid Group
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.02, -0.98);
    lidPivot.rotation.x = -0.24;
    laptopGroup.add(lidPivot);

    const lidShape = createRoundedRectShape(2.9, 1.9, 0.12);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    const lidMesh = new THREE.Mesh(lidGeo, chassisMat);
    lidMesh.position.set(0, 0.96, -0.03);
    lidMesh.castShadow = !isSoftwareGl;
    lidPivot.add(lidMesh);
    disposables.push(lidGeo);

    // Glowing IDE Screen
    const ideTexture = createIdeScreenTexture();
    ideTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const screenGeo = new THREE.PlaneGeometry(2.68, 1.68);
    const screenMat = new THREE.MeshStandardMaterial({
      map: ideTexture,
      emissiveMap: ideTexture,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.85,
      roughness: 0.15,
      metalness: 0.05,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0.96, 0.05);
    lidPivot.add(screenMesh);
    disposables.push(ideTexture, screenGeo, screenMat);

    // 2. Orbiting HTML / CSS / JS Tech Emblems (beveled square tiles)
    const badgeSpecs = [
      { label: 'HTML', sub: '< />', accent: '#F97316', bg: '#160D09', pos: [-1.85, 1.15, 0.65] as const },
      { label: 'CSS', sub: '{ }', accent: '#3B82F6', bg: '#091229', pos: [1.95, 1.35, 0.35] as const },
      { label: 'JS', sub: 'ES2026', accent: '#FBBF24', bg: '#161306', pos: [1.75, -0.55, 1.05] as const },
    ];

    const badgeMeshes: Array<{ group: THREE.Group; basePos: THREE.Vector3; phase: number }> = [];
    const tileShape = createRoundedRectShape(0.62, 0.62, 0.1);
    const tileGeo = new THREE.ExtrudeGeometry(tileShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    disposables.push(tileGeo);

    const tileBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.7,
      roughness: 0.2,
      clearcoat: 0.6,
    });
    disposables.push(tileBodyMat);

    badgeSpecs.forEach((spec, index) => {
      const group = new THREE.Group();
      group.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);

      const tileMesh = new THREE.Mesh(tileGeo, tileBodyMat);
      group.add(tileMesh);

      const tex = createBadgeTexture(spec.label, spec.sub, spec.accent, spec.bg);
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const faceGeo = new THREE.PlaneGeometry(0.56, 0.56);
      const faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.55,
        roughness: 0.25,
      });
      const faceMesh = new THREE.Mesh(faceGeo, faceMat);
      faceMesh.position.z = 0.078;
      group.add(faceMesh);

      disposables.push(tex, faceGeo, faceMat);
      rootGroup.add(group);
      badgeMeshes.push({
        group,
        basePos: new THREE.Vector3(spec.pos[0], spec.pos[1], spec.pos[2]),
        phase: index * 1.9,
      });
    });

    // 3. Floating Code Snippet Card
    const codeTex = createCodeSnippetCardTexture();
    codeTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const cardShape = createRoundedRectShape(1.45, 0.72, 0.08);
    const cardGeo = new THREE.ExtrudeGeometry(cardShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    const cardMesh = new THREE.Mesh(cardGeo, tileBodyMat);
    const cardFaceGeo = new THREE.PlaneGeometry(1.38, 0.66);
    const cardFaceMat = new THREE.MeshStandardMaterial({
      map: codeTex,
      emissiveMap: codeTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.6,
      roughness: 0.2,
    });
    const cardFace = new THREE.Mesh(cardFaceGeo, cardFaceMat);
    cardFace.position.z = 0.042;

    const codeCardGroup = new THREE.Group();
    codeCardGroup.add(cardMesh, cardFace);
    codeCardGroup.position.set(-1.65, -0.45, 1.15);
    codeCardGroup.rotation.set(-0.08, 0.35, -0.04);
    rootGroup.add(codeCardGroup);
    disposables.push(codeTex, cardGeo, cardFaceGeo, cardFaceMat);

    // 4. Abstract Geometric Glass / Metallic Polyhedra & Orbital Ring
    const orbRingGeo = new THREE.TorusGeometry(2.35, 0.018, 12, 96);
    const orbRingMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.2,
    });
    const orbRing = new THREE.Mesh(orbRingGeo, orbRingMat);
    orbRing.rotation.set(Math.PI / 2.6, 0.3, 0);
    orbRing.position.set(0, 0.25, -0.2);
    rootGroup.add(orbRing);
    disposables.push(orbRingGeo, orbRingMat);

    const crystalGeo = new THREE.IcosahedronGeometry(0.3, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      metalness: 0.2,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.65 : 1,
      ior: 1.55,
      thickness: 0.8,
      clearcoat: 1,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    crystal.position.set(2.05, 0.35, -0.65);
    rootGroup.add(crystal);
    disposables.push(crystalGeo, crystalMat);

    const octaGeo = new THREE.OctahedronGeometry(0.24, 0);
    const octaMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.88,
      roughness: 0.18,
    });
    const octa = new THREE.Mesh(octaGeo, octaMat);
    octa.position.set(-2.05, 0.4, -0.75);
    rootGroup.add(octa);
    disposables.push(octaGeo, octaMat);

    // 5. Subtle Particle Field
    const particleCount = 70;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5.0 - 0.6;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTex,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleTex, particleMat);

    // Pointer tilt tracking
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    resetTriggerRef.current = () => {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, 0.15, 0);
      controls.update();
    };

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation loop with software-WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!mq?.matches) {
        // Gentle float & pointer parallax
        rootGroup.position.y = Math.sin(elapsed * 1.1) * 0.08;

        _targetEuler.set(pointer.y * 0.1, pointer.x * 0.18, 0);
        rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, _targetEuler.x, 4, delta);
        rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, _targetEuler.y, 4, delta);

        badgeMeshes.forEach((b) => {
          b.group.position.y = b.basePos.y + Math.sin(elapsed * 1.4 + b.phase) * 0.11;
          b.group.rotation.y = Math.sin(elapsed * 0.8 + b.phase) * 0.18;
        });

        codeCardGroup.position.y = -0.45 + Math.cos(elapsed * 1.25) * 0.08;
        crystal.rotation.x += delta * 0.45;
        crystal.rotation.y += delta * 0.6;
        octa.rotation.y -= delta * 0.55;
        octa.rotation.z += delta * 0.35;
        orbRing.rotation.z += delta * 0.15;
        particles.rotation.y = elapsed * 0.03;
      }

      // Theme-reactive particle opacity
      particleMat.opacity = themeRef.current === 'dark' ? 0.68 : 0.32;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  // Graceful non-WebGL fallback (or reduced motion visual clarity)
  if (!webglReady) {
    return (
      <div className="relative flex h-full min-h-[380px] sm:min-h-[460px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-br from-slate-100 via-blue-50/70 to-violet-50/70 dark:from-[#0B1126] dark:via-[#0E1635] dark:to-[#151238] p-6">
        <div className="relative z-10 w-full max-w-md rounded-xl border border-slate-300/70 dark:border-slate-700/80 bg-[#080D21] p-5 shadow-2xl">
          <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="font-mono text-xs text-slate-400">cognexis-workspace.tsx</span>
            <span className="font-mono text-xs text-blue-400">HTML · CSS · JS</span>
          </div>
          <pre className="font-mono text-xs sm:text-sm leading-relaxed text-slate-200 overflow-x-auto">
            <code>{`const cognexis = {\n  developer: 'Dhruvit Chauhan',\n  focus: ['Web', 'Android', 'UI/UX'],\n  stack: ['Next.js', 'Node.js', 'Java']\n};`}</code>
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-blue-600/20 via-violet-600/15 to-orange-500/10 blur-3xl"
      />
      <div
        ref={mountRef}
        aria-label="Interactive 3D developer workspace featuring a floating laptop, HTML CSS and JavaScript symbols, and geometric elements"
        role="img"
        className="relative z-10 flex-1 w-full cursor-grab active:cursor-grabbing rounded-2xl"
      />
      <div className="relative z-20 mt-2 flex items-center justify-between px-2 text-xs text-slate-500 dark:text-slate-400">
        <span>
          {reducedMotion
            ? 'Interactive 3D studio model · Drag to orbit'
            : 'Drag to orbit · Move pointer to tilt'}
        </span>
        <button
          type="button"
          onClick={() => resetTriggerRef.current?.()}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset View</span>
        </button>
      </div>
    </div>
  );
}
