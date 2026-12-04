import * as THREE from "three";
import { getWorldContext } from "./scene.js";

// ============================================
// 3D RAYCASTER & INTERACTIONS (Ibrohim — feature/3d-interactions)
// ============================================
// Ekran markazidagi (+) nishon qaragan 3D obyektni aniqlaydi va
// E tugmasi / sichqoncha bosilganda kerakli amalni bajaradi.

const INTERACTION_CONFIG = {
  maxDistance: 4.5
};

const raycaster = new THREE.Raycaster();
raycaster.far = INTERACTION_CONFIG.maxDistance;
const screenCenter = new THREE.Vector2(0, 0);

let activeObject = null;
let activeCamera = null;
let activeInteractableMeshes = [];
let activeHandlers = {};
let listenersAttached = false;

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
    return findInteractableAncestor(hitObject, worldScene);
  }

  return null;
}

function renderInteractionPrompt(targetObject) {
  const promptElement = document.querySelector("#interaction-prompt");
  if (!promptElement) {
    return;
  }

  if (targetObject) {
    const label = (targetObject.userData && targetObject.userData.label) || "Tekshirish";
    promptElement.textContent = "[E] " + label;
    promptElement.classList.remove("hidden");
  } else {
    promptElement.classList.add("hidden");
  }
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

  const userData = activeObject.userData || {};

  if (userData.objectId) {
    if (typeof activeHandlers.inspectObject === "function") {
      activeHandlers.inspectObject(userData.objectId);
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
      triggerActiveInteraction();
    }
  });

  // Pointer lock document.body da bo'lgani uchun click ni document da tinglaymiz
  document.addEventListener("click", function () {
    triggerActiveInteraction();
  });

  listenersAttached = true;
}

export function init3DInteractions(camera, interactableMeshes, handlers) {
  activeCamera = camera || null;
  activeInteractableMeshes = Array.isArray(interactableMeshes) ? interactableMeshes : [];
  activeHandlers = handlers || {};
  activeObject = null;

  attachInteractionListeners();

  return function updateInteractions() {
    activeObject = findTargetObject();
    renderInteractionPrompt(activeObject);
  };
}
