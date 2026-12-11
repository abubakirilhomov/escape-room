import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";

// ============================================
// 3D SCENE ENGINE (Sarvar — feature/3d-controls-qa)
// ============================================

const SCENE_CONFIG = {
  eyeHeight: 1.6,
  crouchHeight: 1.0,
  startX: 0,
  startZ: 5,
  defaultFov: 75,
  zoomFov: 42,
  zoomSpeed: 10,
  walkSpeed: 4.5,
  sprintSpeed: 7.5,
  crouchSpeed: 2.5,
  walkBobSpeed: 9,
  sprintBobSpeed: 14,
  bobAmplitude: 0.045,
  bobReturnSpeed: 10,
  walkStepInterval: 0.45,
  sprintStepInterval: 0.28,
  footstepStartFreq: 95,
  footstepEndFreq: 45,
  footstepDuration: 0.06,
  footstepGain: 0.04,
  flashlightColor: 0xe0f2fe,
  flashlightIntensity: 4.5,
  flashlightDistance: 18,
  flashlightAngle: Math.PI / 6,
  flashlightPenumbra: 0.45,
  flashlightDecay: 1.2,
  ceilingThresholdY: 3.8,
  playerRadius: 0.4,
  playerMinY: 0.2,
  playerMaxY: 1.8,
  maxDeltaSeconds: 0.1
};

let scene = null;
let camera = null;
let renderer = null;
let controls = null;
let flashlight = null;
let footstepAudioContext = null;
let colliders = [];
let isInitialized = false;
let isSprinting = false;
let isCrouching = false;
let isZooming = false;
let isFlashlightOn = true;
let bobTimer = 0;
let footstepCooldown = 0;

const movementState = {
  forward: false,
  backward: false,
  left: false,
  right: false
};

function setColliders(newColliders) {
  if (Array.isArray(newColliders)) {
    colliders = newColliders;
  }
}

function resetMovementState() {
  movementState.forward = false;
  movementState.backward = false;
  movementState.left = false;
  movementState.right = false;
  isSprinting = false;
  isZooming = false;
  footstepCooldown = 0;
}

// Web Audio API orqali qisqa past chastotali qadam ovozini chaladi
function playFootstepSound() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    return;
  }

  try {
    if (!footstepAudioContext) {
      footstepAudioContext = new AudioContextConstructor();
    }

    if (footstepAudioContext.state === "suspended") {
      footstepAudioContext.resume().catch(function () {});
    }

    const oscillator = footstepAudioContext.createOscillator();
    const gainNode = footstepAudioContext.createGain();
    const startTime = footstepAudioContext.currentTime;
    const endTime = startTime + SCENE_CONFIG.footstepDuration;

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(SCENE_CONFIG.footstepStartFreq, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(SCENE_CONFIG.footstepEndFreq, endTime);

    gainNode.gain.setValueAtTime(SCENE_CONFIG.footstepGain, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);

    oscillator.connect(gainNode);
    gainNode.connect(footstepAudioContext.destination);

    oscillator.start(startTime);
    oscillator.stop(endTime);
  } catch (error) {
    console.warn("Qadam ovozini chalishda xatolik:", error);
  }
}

function handleKeyChange(eventCode, isPressed, isRepeat = false) {
  if (eventCode === "KeyW" || eventCode === "ArrowUp") {
    movementState.forward = isPressed;
  } else if (eventCode === "KeyS" || eventCode === "ArrowDown") {
    movementState.backward = isPressed;
  } else if (eventCode === "KeyA" || eventCode === "ArrowLeft") {
    movementState.left = isPressed;
  } else if (eventCode === "KeyD" || eventCode === "ArrowRight") {
    movementState.right = isPressed;
  } else if (eventCode === "ShiftLeft" || eventCode === "ShiftRight") {
    isSprinting = isPressed;
  } else if (eventCode === "KeyC" && isPressed && !isRepeat) {
    isCrouching = !isCrouching;
  } else if (eventCode === "KeyZ" && isPressed && !isRepeat) {
    isZooming = !isZooming;
  }
}

// O'yinchining (x, z) nuqtasidagi hitbox devor colliderlariga urilishini tekshiradi
function collidesAt(targetX, targetZ) {
  const playerBox = new THREE.Box3(
    new THREE.Vector3(
      targetX - SCENE_CONFIG.playerRadius,
      SCENE_CONFIG.playerMinY,
      targetZ - SCENE_CONFIG.playerRadius
    ),
    new THREE.Vector3(
      targetX + SCENE_CONFIG.playerRadius,
      SCENE_CONFIG.playerMaxY,
      targetZ + SCENE_CONFIG.playerRadius
    )
  );

  for (let i = 0; i < colliders.length; i++) {
    const collider = colliders[i];
    if (collider && typeof collider.intersectsBox === "function" && collider.intersectsBox(playerBox)) {
      return true;
    }
  }
  return false;
}

// Yurish paytida kamera tebranishini (head bobbing), o'tirish balandligini va silliq qaytishni boshqaradi
function updateHeadBobbing(deltaSeconds, isMoving) {
  if (!camera) {
    return;
  }

  const targetHeight = isCrouching ? SCENE_CONFIG.crouchHeight : SCENE_CONFIG.eyeHeight;

  if (controls && controls.isLocked === true && isMoving) {
    const effectiveSprint = isSprinting && !isCrouching;
    const bobSpeed = effectiveSprint ? SCENE_CONFIG.sprintBobSpeed : SCENE_CONFIG.walkBobSpeed;
    bobTimer += deltaSeconds * bobSpeed;
    camera.position.y = targetHeight + Math.sin(bobTimer) * SCENE_CONFIG.bobAmplitude;
  } else {
    const returnFactor = Math.min(1, deltaSeconds * SCENE_CONFIG.bobReturnSpeed);
    camera.position.y += (targetHeight - camera.position.y) * returnFactor;
  }
}

// Qulflangan rejimda WASD + Shift + Crouch bo'yicha kamerani harakatlantiradi
function updatePlayerMovement(deltaSeconds) {
  if (!camera) {
    return;
  }

  const forwardInput = Number(movementState.forward) - Number(movementState.backward);
  const rightInput = Number(movementState.right) - Number(movementState.left);
  const isMoving = forwardInput !== 0 || rightInput !== 0;

  if (!controls || controls.isLocked !== true || !isMoving) {
    footstepCooldown = 0;
    updateHeadBobbing(deltaSeconds, false);
    return;
  }

  const effectiveSprint = isSprinting && !isCrouching;

  footstepCooldown -= deltaSeconds;
  if (footstepCooldown <= 0) {
    playFootstepSound();
    footstepCooldown = effectiveSprint
      ? SCENE_CONFIG.sprintStepInterval
      : SCENE_CONFIG.walkStepInterval;
  }

  const forwardVector = new THREE.Vector3();
  camera.getWorldDirection(forwardVector);
  forwardVector.y = 0;
  if (forwardVector.lengthSq() > 0) {
    forwardVector.normalize();
  }

  const rightVector = new THREE.Vector3();
  rightVector.crossVectors(forwardVector, camera.up);
  if (rightVector.lengthSq() > 0) {
    rightVector.normalize();
  }

  const moveDirection = new THREE.Vector3();
  moveDirection.addScaledVector(forwardVector, forwardInput);
  moveDirection.addScaledVector(rightVector, rightInput);
  if (moveDirection.lengthSq() > 0) {
    moveDirection.normalize();
  }

  let currentSpeed = SCENE_CONFIG.walkSpeed;
  if (isCrouching) {
    currentSpeed = SCENE_CONFIG.crouchSpeed;
  } else if (effectiveSprint) {
    currentSpeed = SCENE_CONFIG.sprintSpeed;
  }

  const stepDistance = currentSpeed * deltaSeconds;
  const nextX = camera.position.x + moveDirection.x * stepDistance;
  if (!collidesAt(nextX, camera.position.z)) {
    camera.position.x = nextX;
  }

  const nextZ = camera.position.z + moveDirection.z * stepDistance;
  if (!collidesAt(camera.position.x, nextZ)) {
    camera.position.z = nextZ;
  }

  updateHeadBobbing(deltaSeconds, true);
}

// Z tugmasi bosilganda kamera FOV qiymatini silliq yaqinlashtiradi yoki asl holiga qaytaradi
function updateCameraZoom(deltaSeconds) {
  if (!camera) {
    return;
  }

  const targetFov = isZooming ? SCENE_CONFIG.zoomFov : SCENE_CONFIG.defaultFov;
  if (Math.abs(camera.fov - targetFov) < 0.01) {
    if (camera.fov !== targetFov) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
    return;
  }

  const zoomFactor = Math.min(1, deltaSeconds * SCENE_CONFIG.zoomSpeed);
  camera.fov += (targetFov - camera.fov) * zoomFactor;
  camera.updateProjectionMatrix();
}

// Sahnadagi barcha 3D obyektlarga soya qabul qilish va tashlash xususiyatini beradi
function enableSceneShadows(targetScene) {
  if (!targetScene || typeof targetScene.traverse !== "function") {
    return;
  }

  targetScene.traverse(function (child) {
    if (!child || !child.isMesh) {
      return;
    }

    child.receiveShadow = true;
    const isFloorOrCeiling =
      child.parent === targetScene &&
      (child.position.y < 0 || child.position.y > SCENE_CONFIG.ceilingThresholdY);
    if (!isFloorOrCeiling) {
      child.castShadow = true;
    }
  });
}

// Restart bosilganda o'yinchi pozitsiyasini va holatini boshlang'ich nuqtaga qaytaradi
export function resetPlayerPosition() {
  isCrouching = false;
  isZooming = false;
  isFlashlightOn = true;
  bobTimer = 0;
  resetMovementState();

  if (flashlight) {
    flashlight.visible = true;
  }

  if (camera) {
    camera.position.set(SCENE_CONFIG.startX, SCENE_CONFIG.eyeHeight, SCENE_CONFIG.startZ);
    camera.rotation.set(0, 0, 0);
    camera.fov = SCENE_CONFIG.defaultFov;
    camera.updateProjectionMatrix();
  }
}

export function getWorldContext() {
  return { scene, camera, renderer, controls, setColliders, flashlight };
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
    SCENE_CONFIG.defaultFov,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(SCENE_CONFIG.startX, SCENE_CONFIG.eyeHeight, SCENE_CONFIG.startZ);

  // Kameraga biriktirilgan 3D fonar (F tugmasi bilan yoqilib-o'chiriladi)
  flashlight = new THREE.SpotLight(
    SCENE_CONFIG.flashlightColor,
    SCENE_CONFIG.flashlightIntensity,
    SCENE_CONFIG.flashlightDistance,
    SCENE_CONFIG.flashlightAngle,
    SCENE_CONFIG.flashlightPenumbra,
    SCENE_CONFIG.flashlightDecay
  );
  flashlight.position.set(0, 0, 0);
  flashlight.target.position.set(0, 0, -1);
  flashlight.visible = isFlashlightOn;
  flashlight.castShadow = true;
  if (flashlight.shadow && flashlight.shadow.mapSize) {
    flashlight.shadow.mapSize.width = 1024;
    flashlight.shadow.mapSize.height = 1024;
    flashlight.shadow.bias = -0.0005;
  }
  camera.add(flashlight);
  camera.add(flashlight.target);

  controls = new PointerLockControls(camera, document.body);
  scene.add(controls.object);

  canvas.addEventListener("click", function () {
    if (controls && controls.isLocked !== true) {
      controls.lock();
    }
  });

  controls.addEventListener("unlock", resetMovementState);

  window.addEventListener("keydown", function (event) {
    const targetTag = event.target && event.target.tagName;
    if (targetTag === "INPUT" || targetTag === "TEXTAREA") {
      return;
    }

    if (event.code === "KeyF" && !event.repeat) {
      isFlashlightOn = !isFlashlightOn;
      if (flashlight) {
        flashlight.visible = isFlashlightOn;
      }
      if (typeof options.onToggleFlashlight === "function") {
        options.onToggleFlashlight(isFlashlightOn);
      }
      return;
    }

    handleKeyChange(event.code, true, Boolean(event.repeat));
  });

  window.addEventListener("keyup", function (event) {
    handleKeyChange(event.code, false);
  });

  window.addEventListener("blur", resetMovementState);

  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (renderer.shadowMap) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  const ambientLight = new THREE.AmbientLight(0x99d5ff, 0.7);
  scene.add(ambientLight);

  const keyLight = new THREE.PointLight(0x22d3ee, 2.5, 25);
  keyLight.position.set(0, 3.2, 0);
  scene.add(keyLight);

  // Vaqtinchalik pol (Anisaxon rooms3d.js da to'liq 4 xonani quradi)
  const grid = new THREE.GridHelper(30, 30, 0x0891b2, 0x1e293b);
  scene.add(grid);

  if (typeof options.onReady === "function") {
    options.onReady({ scene, camera, renderer, controls, setColliders });
  }

  enableSceneShadows(scene);

  window.addEventListener("resize", function () {
    if (!camera || !renderer || window.innerHeight <= 0) {
      return;
    }
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), SCENE_CONFIG.maxDeltaSeconds);
    updatePlayerMovement(delta);
    updateCameraZoom(delta);
    if (typeof options.onUpdate === "function") {
      options.onUpdate(delta);
    }
    renderer.render(scene, camera);
  }

  isInitialized = true;
  animate();
  return getWorldContext();
}
