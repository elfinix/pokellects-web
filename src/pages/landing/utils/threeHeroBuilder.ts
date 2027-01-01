import * as THREE from 'three';

export interface ThreeHeroRig {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  pokeGroup: THREE.Group;
  buttonMesh: THREE.Mesh;
  buttonMat: THREE.MeshStandardMaterial;
  shockwaveMesh: THREE.Mesh;
  shockwaveMat: THREE.MeshBasicMaterial;
  particleSystem: THREE.Points;
  ballMeshes: THREE.Object3D[];
}

export function buildThreeHeroScene(container: HTMLElement): ThreeHeroRig {
  const scene = new THREE.Scene();
  const width = container.clientWidth || 500;
  const height = container.clientHeight || 500;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 1.35));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(5, 8, 5);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf43f5e, 1.4);
  rimLight.position.set(-6, -4, -4);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0x38bdf8, 1.2, 18);
  fillLight.position.set(-5, 4, 3);
  scene.add(fillLight);

  const pokeGroup = new THREE.Group();
  scene.add(pokeGroup);

  const ballRadius = 2.0;

  const topMesh = new THREE.Mesh(
    new THREE.SphereGeometry(ballRadius, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.5 - 0.05),
    new THREE.MeshPhysicalMaterial({
      color: 0xef4444,
      roughness: 0.16,
      metalness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    })
  );
  pokeGroup.add(topMesh);

  const botMesh = new THREE.Mesh(
    new THREE.SphereGeometry(ballRadius, 64, 32, 0, Math.PI * 2, Math.PI * 0.5 + 0.05, Math.PI * 0.5 - 0.05),
    new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.14,
      metalness: 0.06,
      clearcoat: 0.95,
      clearcoatRoughness: 0.08,
    })
  );
  pokeGroup.add(botMesh);

  const beltMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(ballRadius * 0.985, ballRadius * 0.985, 0.22, 64),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.85 })
  );
  pokeGroup.add(beltMesh);

  const buttonRimMesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.44, 0.085, 24, 48),
    new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.25, metalness: 0.92 })
  );
  buttonRimMesh.position.set(0, 0, 1.96);
  pokeGroup.add(buttonRimMesh);

  const buttonGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.22, 32);
  buttonGeo.rotateX(Math.PI / 2);
  const buttonMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x60a5fa,
    emissiveIntensity: 0.45,
    roughness: 0.18,
  });
  const buttonMesh = new THREE.Mesh(buttonGeo, buttonMat);
  buttonMesh.position.set(0, 0, 2.02);
  pokeGroup.add(buttonMesh);

  const shockwaveMat = new THREE.MeshBasicMaterial({
    color: 0x60a5fa,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const shockwaveMesh = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.55, 48), shockwaveMat);
  shockwaveMesh.position.set(0, 0, 2.05);
  pokeGroup.add(shockwaveMesh);

  const particleCount = 85;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const palette = [
    new THREE.Color(0xef4444),
    new THREE.Color(0x3b82f6),
    new THREE.Color(0x10b981),
    new THREE.Color(0xf59e0b),
    new THREE.Color(0x8b5cf6),
    new THREE.Color(0xec4899),
  ];

  for (let i = 0; i < particleCount; i += 1) {
    const angle = (i / particleCount) * Math.PI * 2;
    const radius = 2.7 + Math.random() * 1.8;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 2.0;
    positions[i * 3 + 2] = Math.sin(angle) * radius;

    const col = palette[i % palette.length];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleSystem = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, opacity: 0.8 })
  );
  scene.add(particleSystem);

  pokeGroup.rotation.x = 0.25;
  pokeGroup.rotation.y = -0.35;

  return {
    scene,
    camera,
    renderer,
    pokeGroup,
    buttonMesh,
    buttonMat,
    shockwaveMesh,
    shockwaveMat,
    particleSystem,
    ballMeshes: [topMesh, botMesh, buttonMesh, buttonRimMesh, beltMesh],
  };
}

