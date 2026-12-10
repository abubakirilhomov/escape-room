import * as THREE from "three";
import { getWorldContext } from "./scene.js";

// ============================================
// 3D RAYCASTER & INTERACTIONS (Ibrohim — feature/3d-highlight)
// ============================================
// Ekran markazidagi (+) nishon qaragan 3D obyektni aniqlaydi, yoritadi va
// E tugmasi / sichqoncha bosilganda kerakli amalni bajaradi.

const INTERACTION_CONFIG = {
  maxDistance: 4.5,
  highlightBoost: 0.6,
  minHighlightIntensity: 0.8,
  fallbackHighlightColor: 0x164e63
};

const HIDE_ON_INSPECT_IDS = [
  "reception_desk",
  "lab_journal",
  "microscope_table",
  "medicine_cabinet",
  "broken_outlet",
  "hazardous_flask"
];

const raycaster = new THREE.Raycaster();
raycaster.far = INTERACTION_CONFIG.maxDistance;
const screenCenter = new THREE.Vector2(0, 0);

let activeObject = null;
let activeCamera = null;
let activeInteractableMeshes = [];
let activeHandlers = {};
let listenersAttached = false;
let highlightedMesh = null;
let originalEmissiveIntensity = 0;
let originalEmissiveHex = null;
let crosshairPulseTimeout = null;

function isObjectVisible(object) {
  let current = object;
  while (current) {
    if (current.visible === false) {
      return false;
    }
    current = current.parent;
  }
  return true;
}

function findInteractableAncestor(object, rootScene) {
  let current = object;
  while (current && current !== rootScene) {
    if (current.userData && (current.userData.objectId || current.userData.actionType)) {
      return current;
    }
    current = current.parent;
  }
  return null;
}

function findTargetObject() {
  if (!activeCamera) {
    return null;
  }

  raycaster.setFromCamera(screenCenter, activeCamera);

  const worldContext = getWorldContext();
  const worldScene = (worldContext && worldContext.scene) || activeCamera.parent || null;
  const targets = worldScene ? worldScene.children : activeInteractableMeshes;

  if (!Array.isArray(targets) || targets.length === 0) {
    return null;
  }

  const intersections = raycaster.intersectObjects(targets, true);
  for (let i = 0; i < intersections.length; i += 1) {
    const hitObject = intersections[i].object;
    if (!isObjectVisible(hitObject)) {
      continue;
    }
    // Birinchi ko'rinib turgan sirt devor yoki oddiy mebel bo'lsa, orqasidagi obyektga o'tmaymiz
    const targetObject = findInteractableAncestor(hitObject, worldScene);
    if (targetObject) {
      return { object: targetObject, distance: intersections[i].distance };
    }
  }

  return null;
}

function renderInteractionPrompt(target, handlers) {
  const promptElement = document.querySelector("#interaction-prompt");
  if (!promptElement) {
    return;
  }

  if (target) {
    const targetObject = target.object;
    const userData = targetObject.userData || {};
    const label = userData.label || "Tekshirish";
    const distanceText = target.distance.toFixed(1);
    let doorIndicator = "";

    if (userData.actionType === "door") {
      const isOpen = typeof userData.isOpen === "boolean"
        ? userData.isOpen
        : typeof handlers.canEnterRoom === "function"
          ? handlers.canEnterRoom(userData.targetRoomId)
          : false;
      doorIndicator = isOpen ? "🔓 " : "🔒 ";
    }

    promptElement.textContent = "[E] " + doorIndicator + label + " (" + distanceText + "m)";
    promptElement.classList.remove("hidden");
  } else {
    promptElement.classList.add("hidden");
  }
}

function pulseCrosshair() {
  const crosshair = document.querySelector("#crosshair");
  if (!crosshair) {
    return;
  }

  crosshair.classList.add("scale-150", "text-amber-300");
  if (crosshairPulseTimeout !== null) {
    window.clearTimeout(crosshairPulseTimeout);
  }
  crosshairPulseTimeout = window.setTimeout(function () {
    crosshair.classList.remove("scale-150", "text-amber-300");
    crosshairPulseTimeout = null;
  }, 150);
}

function setHighlight(targetObject) {
  if (highlightedMesh === targetObject) {
    return;
  }

  // Avvalgi nishonlangan obyekt materialini asl holatiga qaytaramiz
  if (
    highlightedMesh &&
    highlightedMesh.material &&
    typeof highlightedMesh.material.emissiveIntensity === "number"
  ) {
    highlightedMesh.material.emissiveIntensity = originalEmissiveIntensity;
    if (
      originalEmissiveHex !== null &&
      highlightedMesh.material.emissive &&
      typeof highlightedMesh.material.emissive.setHex === "function"
    ) {
      highlightedMesh.material.emissive.setHex(originalEmissiveHex);
    }
  }

  highlightedMesh = null;
  originalEmissiveIntensity = 0;
  originalEmissiveHex = null;

  if (
    targetObject &&
    targetObject.material &&
    typeof targetObject.material.emissiveIntensity === "number"
  ) {
    highlightedMesh = targetObject;
    originalEmissiveIntensity = targetObject.material.emissiveIntensity;

    // Agar materialda emissive rangi qora (0) bo'lsa, vaqtincha yorug'lik rangini beramiz
    if (
      targetObject.material.emissive &&
      typeof targetObject.material.emissive.getHex === "function" &&
      targetObject.material.emissive.getHex() === 0
    ) {
      originalEmissiveHex = 0;
      targetObject.material.emissive.setHex(INTERACTION_CONFIG.fallbackHighlightColor);
    }

    targetObject.material.emissiveIntensity = Math.max(
      originalEmissiveIntensity + INTERACTION_CONFIG.highlightBoost,
      INTERACTION_CONFIG.minHighlightIntensity
    );
  }
}

function hideObjectById(objectId, clickedObject) {
  if (clickedObject) {
    clickedObject.visible = false;
  }

  // Bir nechta meshdan tuzilgan obyektlar (medkit, mikroskop, rozetka) to'liq yashirilsin
  activeInteractableMeshes.forEach(function (mesh) {
    if (mesh && mesh.userData && mesh.userData.objectId === objectId) {
      mesh.visible = false;
    }
  });
}

function handleDoorInteraction(doorObject) {
  if (typeof activeHandlers.moveToRoom !== "function") {
    return;
  }

  const targetRoomId = doorObject.userData.targetRoomId;
  const moveResult = activeHandlers.moveToRoom(targetRoomId);

  // moveToRoom qiymat qaytarmasa ham #feedback-text orqali eshik ochilganini tekshiramiz
  const feedbackElement = document.querySelector("#feedback-text");
  const feedbackIndicatesSuccess = Boolean(
    feedbackElement && feedbackElement.textContent.startsWith("🚪")
  );
  const didMoveSucceed =
    moveResult === true || (moveResult !== false && feedbackIndicatesSuccess);

  if (didMoveSucceed) {
    setHighlight(null);
    doorObject.visible = false;
    if (doorObject.userData.collider && typeof doorObject.userData.collider.makeEmpty === "function") {
      doorObject.userData.collider.makeEmpty();
    }
    activeObject = null;
    renderInteractionPrompt(null);
  }
}

function triggerActiveInteraction() {
  if (!document.pointerLockElement || !activeObject) {
    return;
  }

  pulseCrosshair();

  const userData = activeObject.userData || {};

  if (userData.actionType === "door") {
    userData.isOpen = typeof activeHandlers.canEnterRoom === "function"
      && activeHandlers.canEnterRoom(userData.targetRoomId);
  }

  if (userData.objectId) {
    if (typeof activeHandlers.inspectObject === "function") {
      activeHandlers.inspectObject(userData.objectId);
    }
    if (HIDE_ON_INSPECT_IDS.includes(userData.objectId)) {
      setHighlight(null);
      hideObjectById(userData.objectId, activeObject);
      activeObject = null;
      renderInteractionPrompt(null);
    }
    return;
  }

  if (userData.actionType === "door") {
    handleDoorInteraction(activeObject);
    return;
  }

  if (userData.actionType === "exit") {
    if (typeof activeHandlers.activateExit === "function") {
      activeHandlers.activateExit();
    }
    return;
  }

  if (userData.actionType === "puzzle") {
    if (typeof document.exitPointerLock === "function") {
      document.exitPointerLock();
    }
    if (typeof activeHandlers.openPuzzle === "function") {
      activeHandlers.openPuzzle();
    }
  }
}

function attachInteractionListeners() {
  if (listenersAttached) {
    return;
  }

  window.addEventListener("keydown", function (event) {
    if (event.code === "KeyE" && !event.repeat) {
      if (document.pointerLockElement && activeObject) {
        pulseCrosshair();
      }
      triggerActiveInteraction();
    }
  });

  // Pointer lock document.body da bo'lgani uchun click ni document da tinglaymiz
  document.addEventListener("click", function () {
    triggerActiveInteraction();
  });

  listenersAttached = true;
}

export function hide3DObjectById(objectId) {
  hideObjectById(objectId, null);
}

export function reset3DInteractions() {
  setHighlight(null);
  activeObject = null;
  renderInteractionPrompt(null);
  if (crosshairPulseTimeout !== null) {
    window.clearTimeout(crosshairPulseTimeout);
    crosshairPulseTimeout = null;
  }

  const worldContext = getWorldContext();
  const rootScene = worldContext && worldContext.scene;
  const seenObjects = new Set();

  activeInteractableMeshes.forEach(function (mesh) {
    if (mesh) {
      seenObjects.add(mesh);
    }
  });

  if (rootScene && typeof rootScene.traverse === "function") {
    rootScene.traverse(function (child) {
      if (child && child.userData && (child.userData.objectId || child.userData.actionType)) {
        seenObjects.add(child);
      }
    });
  }

  seenObjects.forEach(function (obj) {
    obj.visible = true;
    if (obj.userData && obj.userData.collider && obj.userData.originalCollider) {
      obj.userData.collider.copy(obj.userData.originalCollider);
    }
  });
}

export function init3DInteractions(camera, interactableMeshes, handlers) {
  setHighlight(null);
  activeCamera = camera || null;
  activeInteractableMeshes = Array.isArray(interactableMeshes) ? interactableMeshes : [];
  activeHandlers = handlers || {};
  activeObject = null;

  attachInteractionListeners();

  return function updateInteractions() {
    const target = findTargetObject();
    activeObject = target ? target.object : null;
    if (activeObject && activeObject.userData.actionType === "door") {
      activeObject.userData.isOpen = typeof activeHandlers.canEnterRoom === "function"
        && activeHandlers.canEnterRoom(activeObject.userData.targetRoomId);
    }
    setHighlight(activeObject);
    renderInteractionPrompt(target, activeHandlers);
  };
}
