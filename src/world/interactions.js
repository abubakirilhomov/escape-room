// ============================================
// 3D RAYCASTER & INTERACTIONS (Ibrohim — feature/3d-interactions)
// ============================================
import * as THREE from "three";
import { open3DDoor } from "./rooms3d.js";

export function init3DInteractions(camera, interactableMeshes, handlers) {
  const raycaster = new THREE.Raycaster();
  raycaster.far = 4.5;
  let activeObject = null;

  function findTarget() {
    raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
    const worldMeshes = handlers.scene
      ? handlers.scene.children.filter(function (mesh) {
          return mesh.userData && (mesh.userData.objectId || mesh.userData.actionType);
        })
      : [];
    const candidates = interactableMeshes.concat(worldMeshes);
    const intersections = raycaster.intersectObjects(candidates, false);
    activeObject = intersections.length > 0 ? intersections[0].object : null;

    const prompt = document.querySelector("#interaction-prompt");
    if (!prompt) {
      return;
    }

    if (activeObject && (activeObject.userData.objectId || activeObject.userData.actionType)) {
      prompt.textContent = "[E] " + (activeObject.userData.label || "Tekshirish");
      prompt.classList.remove("hidden");
    } else {
      activeObject = null;
      prompt.textContent = "";
      prompt.classList.add("hidden");
    }
  }

  function interactWithActiveObject() {
    if (!activeObject) {
      return;
    }

    if (activeObject.userData.objectId && handlers.inspectObject) {
      handlers.inspectObject(activeObject.userData.objectId);
    } else if (activeObject.userData.actionType === "door") {
      if (handlers.moveToRoom && handlers.moveToRoom(activeObject.userData.targetRoomId)) {
        open3DDoor(activeObject);
      }
    } else if (activeObject.userData.actionType === "exit" && handlers.activateExit) {
      handlers.activateExit();
    } else if (activeObject.userData.actionType === "puzzle" && handlers.openPuzzle) {
      if (document.exitPointerLock) {
        document.exitPointerLock();
      }
      handlers.openPuzzle();
    }
  }

  window.addEventListener("keydown", function (event) {
    if (event.code === "KeyE") {
      interactWithActiveObject();
    }
  });

  const canvas = document.querySelector("#game-canvas");
  if (canvas) {
    canvas.addEventListener("click", function () {
      if (document.pointerLockElement) {
        interactWithActiveObject();
      }
    });
  }

  return function updateInteractions() {
    if (!camera) {
      return;
    }
    findTarget();
  };
}
