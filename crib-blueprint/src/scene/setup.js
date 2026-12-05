import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { CSS2DRenderer } from 'three/examples/jsm/renderers/CSS2DRenderer.js';

export function createSceneContext(canvasContainer, labelsContainer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x13192b);
  scene.fog = new THREE.FogExp2(0x13192b, 0.005);

  const width = canvasContainer.clientWidth || 1000;
  const height = canvasContainer.clientHeight || 700;
  const initAspect = width / height;
  const initFov = initAspect < 1.25 ? Math.min(62, 42 * (1.25 / Math.max(0.6, initAspect))) : 42;

  const camera = new THREE.PerspectiveCamera(initFov, initAspect, 0.2, 260);
  camera.position.set(0, 18, 34);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  canvasContainer.appendChild(renderer.domElement);

  const labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(width, height);
  labelRenderer.domElement.style.position = 'absolute';
  labelRenderer.domElement.style.top = '0';
  labelRenderer.domElement.style.left = '0';
  labelRenderer.domElement.style.pointerEvents = 'none';
  labelsContainer.appendChild(labelRenderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.maxPolarAngle = Math.PI * 0.56;
  controls.minDistance = 6;
  controls.maxDistance = 85;
  controls.target.set(0, 6, 0);
  controls.update();

  // Studio + Key Lighting
  const hemiLight = new THREE.HemisphereLight(0xcddaff, 0x3b2d22, 1.05);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xfff4e0, 1.65);
  dirLight.position.set(22, 36, 26);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 110;
  dirLight.shadow.camera.left = -26;
  dirLight.shadow.camera.right = 26;
  dirLight.shadow.camera.top = 26;
  dirLight.shadow.camera.bottom = -18;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0x9fb8ff, 0.45);
  fillLight.position.set(-24, 18, 16);
  scene.add(fillLight);

  // Subtle floor grid helper far below table
  const floorPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(160, 160),
    new THREE.MeshStandardMaterial({ color: 0x0c101d, roughness: 0.95, metalness: 0.05 })
  );
  floorPlane.rotation.x = -Math.PI / 2;
  floorPlane.position.y = -30.5;
  floorPlane.receiveShadow = true;
  scene.add(floorPlane);

  // Postprocessing (UnrealBloomPass for night LEDs)
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.0, 0.45, 0.82);
  composer.addPass(bloomPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  let isNight = false;
  let autoOrbit = false;

  function setNightMode(night) {
    isNight = night;
    if (night) {
      scene.background.setHex(0x060812);
      scene.fog.color.setHex(0x060812);
      hemiLight.intensity = 0.22;
      hemiLight.color.setHex(0x3a4a82);
      dirLight.intensity = 0.24;
      fillLight.intensity = 0.14;
      bloomPass.strength = 0.62;
      bloomPass.radius = 0.55;
      bloomPass.threshold = 0.72;
      renderer.toneMappingExposure = 1.15;
    } else {
      scene.background.setHex(0x13192b);
      scene.fog.color.setHex(0x13192b);
      hemiLight.intensity = 1.05;
      hemiLight.color.setHex(0xcddaff);
      dirLight.intensity = 1.65;
      fillLight.intensity = 0.45;
      bloomPass.strength = 0.0;
      renderer.toneMappingExposure = 1.05;
    }
  }

  function resize() {
    const w = canvasContainer.clientWidth || 1000;
    const h = canvasContainer.clientHeight || 700;
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 1.25 ? Math.min(62, 42 * (1.25 / Math.max(0.6, aspect))) : 42;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    labelRenderer.setSize(w, h);
  }

  window.addEventListener('resize', resize);

  return {
    scene,
    camera,
    renderer,
    labelRenderer,
    controls,
    composer,
    bloomPass,
    hemiLight,
    dirLight,
    setNightMode,
    get isNight() {
      return isNight;
    },
    setAutoOrbit(v) {
      autoOrbit = v;
      controls.autoRotate = v;
      controls.autoRotateSpeed = 0.85;
    },
    get autoOrbit() {
      return autoOrbit;
    },
    resize,
    render() {
      controls.update();
      composer.render();
      labelRenderer.render(scene, camera);
    }
  };
}
