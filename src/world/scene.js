import * as THREE from "three";

// ============================================
// 3D SCENE ENGINE (Fundament — Sarvar kengaytiradi)
// ============================================

let scene = null;
let camera = null;
let renderer = null;
let isInitialized = false;

export function getWorldContext() {
  return { scene, camera, renderer };
}

export function init3DScene(options = {}) {
  if (isInitialized) {
    return getWorldContext();
  }

  const canvas = document.querySelector("#game-canvas");
  if (!canvas) {
    return null;
  }

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030712);
  scene.fog = new THREE.FogExp2(0x030712, 0.045);

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 1.6, 4);

  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const ambientLight = new THREE.AmbientLight(0x99d5ff, 0.7);
  scene.add(ambientLight);

  const keyLight = new THREE.PointLight(0x22d3ee, 2.5, 25);
  keyLight.position.set(0, 3.2, 0);
  scene.add(keyLight);

  // Vaqtinchalik pol (Anisaxon rooms3d.js da to'liq 4 xonani quradi)
  const grid = new THREE.GridHelper(30, 30, 0x0891b2, 0x1e293b);
  scene.add(grid);

  if (typeof options.onReady === "function") {
    options.onReady({ scene, camera, renderer });
  }

  window.addEventListener("resize", function () {
    if (!camera || !renderer) {
      return;
    }
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    if (typeof options.onUpdate === "function") {
      options.onUpdate();
    }
    renderer.render(scene, camera);
  }

  isInitialized = true;
  animate();
  return getWorldContext();
}
