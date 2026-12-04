import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";

// ============================================
// 3D SCENE ENGINE (Fundament — Sarvar kengaytiradi)
// ============================================

let scene = null;
let camera = null;
let renderer = null;
let controls = null;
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
  controls = new PointerLockControls(camera, canvas);
  controls.minPolarAngle = 0.1;
  controls.maxPolarAngle = Math.PI - 0.1;

  const movement = {
    forward: false,
    backward: false,
    left: false,
    right: false
  };
  const movementSpeed = 4;

  function clearMovement() {
    movement.forward = false;
    movement.backward = false;
    movement.left = false;
    movement.right = false;
  }

  function updateMovement(deltaSeconds) {
    if (!controls.isLocked) {
      return;
    }

    let forwardDirection = Number(movement.forward) - Number(movement.backward);
    let sideDirection = Number(movement.right) - Number(movement.left);
    const directionLength = Math.hypot(forwardDirection, sideDirection);

    if (directionLength === 0) {
      return;
    }

    forwardDirection = forwardDirection / directionLength;
    sideDirection = sideDirection / directionLength;
    camera.updateMatrix();
    controls.moveForward(forwardDirection * movementSpeed * deltaSeconds);
    controls.moveRight(sideDirection * movementSpeed * deltaSeconds);
  }

  function handleMovementKey(event, isPressed) {
    const movementKeys = {
      KeyW: "forward",
      KeyS: "backward",
      KeyA: "left",
      KeyD: "right"
    };
    const movementDirection = movementKeys[event.code];

    if (!movementDirection) {
      return;
    }

    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable || target.matches("input, textarea, select"))
    ) {
      movement[movementDirection] = false;
      return;
    }

    if (!controls.isLocked) {
      return;
    }

    event.preventDefault();
    movement[movementDirection] = isPressed;
  }

  canvas.addEventListener("click", function () {
    if (!controls.isLocked) {
      controls.lock();
    }
  });
  document.addEventListener("keydown", function (event) {
    handleMovementKey(event, true);
  });
  document.addEventListener("keyup", function (event) {
    handleMovementKey(event, false);
  });
  controls.addEventListener("unlock", clearMovement);
  window.addEventListener("blur", clearMovement);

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
    updateMovement(THREE.MathUtils.clamp(clock.getDelta(), 0, 0.1));
    if (typeof options.onUpdate === "function") {
      options.onUpdate();
    }
    renderer.render(scene, camera);
  }

  const clock = new THREE.Clock();
  isInitialized = true;
  animate();
  return getWorldContext();
}
