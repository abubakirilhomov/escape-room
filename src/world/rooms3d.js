import * as THREE from "three";

const ROOM_WIDTH = 10;
const ROOM_HEIGHT = 4;
const WALL_THICKNESS = 0.3;
const DOOR_WIDTH = 2;
const STANDARD_DOOR_HEIGHT = 3;

let roomLights = {};
let roomLightPanels = {};

const roomDefinitions = [
  {
    id: "reception",
    startZ: 0,
    endZ: 10,
    lightColor: 0x22d3ee,
    accentColor: 0x22d3ee,
    floorColor: 0x162635
  },
  {
    id: "research_lab",
    startZ: -10,
    endZ: 0,
    lightColor: 0xb9e8ff,
    accentColor: 0x67e8f9,
    floorColor: 0x172a38
  },
  {
    id: "security_room",
    startZ: -20,
    endZ: -10,
    lightColor: 0xff5b66,
    accentColor: 0xfbbf24,
    floorColor: 0x2a2029
  },
  {
    id: "emergency_exit",
    startZ: -28,
    endZ: -20,
    lightColor: 0x4ade80,
    accentColor: 0x4ade80,
    floorColor: 0x173129
  }
];

function addBox(scene, geometry, material, position, colliders) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(position.x, position.y, position.z);
  scene.add(mesh);

  if (colliders) {
    colliders.push(new THREE.Box3().setFromObject(mesh));
  }

  return mesh;
}

function addSolidWall(scene, width, height, depth, position, material, colliders) {
  return addBox(
    scene,
    new THREE.BoxGeometry(width, height, depth),
    material,
    position,
    colliders
  );
}

function addRoomSurfaces(scene, room, materials, colliders) {
  const centerZ = (room.startZ + room.endZ) / 2;
  const depth = room.endZ - room.startZ;

  addBox(
    scene,
    new THREE.BoxGeometry(ROOM_WIDTH, 0.2, depth),
    materials.floor,
    { x: 0, y: -0.08, z: centerZ },
    null
  );
  addBox(
    scene,
    new THREE.BoxGeometry(ROOM_WIDTH, 0.18, depth),
    materials.ceiling,
    { x: 0, y: ROOM_HEIGHT + 0.09, z: centerZ },
    null
  );

  addSolidWall(
    scene,
    WALL_THICKNESS,
    ROOM_HEIGHT,
    depth,
    { x: -ROOM_WIDTH / 2 + WALL_THICKNESS / 2, y: ROOM_HEIGHT / 2, z: centerZ },
    materials.wall,
    colliders
  );
  addSolidWall(
    scene,
    WALL_THICKNESS,
    ROOM_HEIGHT,
    depth,
    { x: ROOM_WIDTH / 2 - WALL_THICKNESS / 2, y: ROOM_HEIGHT / 2, z: centerZ },
    materials.wall,
    colliders
  );

  const innerLeftX = -ROOM_WIDTH / 2 + WALL_THICKNESS + 0.015;
  const innerRightX = ROOM_WIDTH / 2 - WALL_THICKNESS - 0.015;
  [innerLeftX, innerRightX].forEach(function (x) {
    addBox(
      scene,
      new THREE.BoxGeometry(0.035, 0.08, depth - 0.6),
      materials.accent,
      { x: x, y: 3.35, z: centerZ },
      null
    );
    addBox(
      scene,
      new THREE.BoxGeometry(0.035, 0.035, depth - 0.6),
      materials.accent,
      { x: x, y: 0.55, z: centerZ },
      null
    );

    for (let panelIndex = 0; panelIndex < 4; panelIndex += 1) {
      const panelZ = room.startZ + 1.4 + panelIndex * 2.2;
      addBox(
        scene,
        new THREE.BoxGeometry(0.045, 2.7, 0.06),
        materials.accent,
        { x: x, y: 2, z: panelZ },
        null
      );
    }

    addBox(
      scene,
      new THREE.BoxGeometry(0.045, 0.025, depth - 0.8),
      materials.accent,
      { x: x > 0 ? 4.25 : -4.25, y: 0.035, z: centerZ },
      null
    );
  });

  const lightPanel = addBox(
    scene,
    new THREE.BoxGeometry(2.6, 0.1, 0.7),
    materials.lightPanel,
    { x: 0, y: ROOM_HEIGHT - 0.12, z: centerZ },
    null
  );
  const pointLight = new THREE.PointLight(room.lightColor, 4, 18, 2);
  pointLight.position.set(0, ROOM_HEIGHT - 0.35, centerZ);
  scene.add(pointLight);
  roomLights[room.id] = pointLight;
  roomLightPanels[room.id] = materials.lightPanel;
  lightPanel.userData.roomId = room.id;
}

function addPartition(scene, z, materials, colliders, doorDefinition) {
  const sideWidth = (ROOM_WIDTH - DOOR_WIDTH) / 2;

  addSolidWall(
    scene,
    sideWidth,
    ROOM_HEIGHT,
    WALL_THICKNESS,
    { x: -(DOOR_WIDTH + sideWidth) / 2, y: ROOM_HEIGHT / 2, z: z },
    materials.wall,
    colliders
  );
  addSolidWall(
    scene,
    sideWidth,
    ROOM_HEIGHT,
    WALL_THICKNESS,
    { x: (DOOR_WIDTH + sideWidth) / 2, y: ROOM_HEIGHT / 2, z: z },
    materials.wall,
    colliders
  );
  addSolidWall(
    scene,
    DOOR_WIDTH,
    ROOM_HEIGHT - STANDARD_DOOR_HEIGHT,
    WALL_THICKNESS,
    { x: 0, y: (ROOM_HEIGHT + STANDARD_DOOR_HEIGHT) / 2, z: z },
    materials.wall,
    colliders
  );

  [-3, 3].forEach(function (x) {
    addBox(
      scene,
      new THREE.BoxGeometry(1.45, 2.15, 0.06),
      materials.wallPanel,
      { x: x, y: 1.95, z: z + WALL_THICKNESS / 2 + 0.04 },
      null
    );
    addBox(
      scene,
      new THREE.BoxGeometry(1.05, 0.045, 0.035),
      materials.accent,
      { x: x, y: 2.45, z: z + WALL_THICKNESS / 2 + 0.09 },
      null
    );
  });

  addDoor(scene, {
    width: DOOR_WIDTH - 0.24,
    height: STANDARD_DOOR_HEIGHT - 0.12,
    z: z,
    meshZ: z,
    materials: materials,
    colliders: colliders,
    metadata: {
      actionType: "door",
      targetRoomId: doorDefinition.targetRoomId,
      label: doorDefinition.label
    }
  });

  addDoorFrame(scene, z, materials, DOOR_WIDTH, STANDARD_DOOR_HEIGHT);
}

function addDoorFrame(scene, z, materials, width, height) {
  const frameMaterial = materials.accent;
  const frameWidth = 0.12;

  // Yon ustunlarni eshik teshigi ichki chetiga qo'yamiz (devor bilan Z-fighting bo'lmasligi uchun)
  [-1, 1].forEach(function (side) {
    addBox(
      scene,
      new THREE.BoxGeometry(frameWidth, height, WALL_THICKNESS + 0.04),
      frameMaterial,
      { x: side * (width / 2 - frameWidth / 2), y: height / 2, z: z },
      null
    );
  });

  addBox(
    scene,
    new THREE.BoxGeometry(width - frameWidth * 2, frameWidth, WALL_THICKNESS + 0.04),
    frameMaterial,
    { x: 0, y: height - frameWidth / 2, z: z },
    null
  );
}

function addDoor(scene, definition) {
  const doorMaterial = new THREE.MeshStandardMaterial({
    color: 0x123748,
    emissive: definition.metadata.actionType === "exit" ? 0x14532d : 0x083344,
    emissiveIntensity: 0.55,
    metalness: 0.55,
    roughness: 0.38
  });
  const door = addBox(
    scene,
    new THREE.BoxGeometry(definition.width, definition.height, 0.12),
    doorMaterial,
    { x: 0, y: definition.height / 2, z: definition.meshZ },
    null
  );

  const doorCollider = new THREE.Box3().setFromObject(door);
  door.userData = {
    ...definition.metadata,
    collider: doorCollider,
    originalCollider: doorCollider.clone(),
    originalPositionY: door.position.y,
    isOpen: false,
    openAnimationFrameId: null
  };
  definition.colliders.push(door.userData.collider);
}

function addExitWall(scene, materials, colliders) {
  const openingWidth = 8;
  const sideWidth = (ROOM_WIDTH - openingWidth) / 2;
  const wallZ = -28;
  const exitDoorHeight = 3.2;

  [-1, 1].forEach(function (side) {
    addSolidWall(
      scene,
      sideWidth,
      ROOM_HEIGHT,
      WALL_THICKNESS,
      { x: side * (openingWidth / 2 + sideWidth / 2), y: ROOM_HEIGHT / 2, z: wallZ },
      materials.wall,
      colliders
    );
    addBox(
      scene,
      new THREE.BoxGeometry(0.62, 2.35, 0.06),
      materials.wallPanel,
      { x: side * 4.48, y: 1.9, z: wallZ + WALL_THICKNESS / 2 + 0.04 },
      null
    );
  });
  addSolidWall(
    scene,
    openingWidth,
    ROOM_HEIGHT - exitDoorHeight,
    WALL_THICKNESS,
    { x: 0, y: (ROOM_HEIGHT + exitDoorHeight) / 2, z: wallZ },
    materials.wall,
    colliders
  );

  addDoor(scene, {
    width: openingWidth - 0.2,
    height: exitDoorHeight,
    z: wallZ,
    meshZ: -27.8,
    materials: materials,
    colliders: colliders,
    metadata: {
      actionType: "exit",
      label: "🏁 Laboratoriyadan chiqish"
    }
  });

  addDoorFrame(scene, wallZ, materials, openingWidth, exitDoorHeight);
}

export function updateRoomsAtmosphere(timeSeconds) {
  if (!Number.isFinite(timeSeconds)) {
    throw new TypeError("Atmosfera animatsiyasi uchun vaqt soniya ko'rinishida bo'lishi kerak.");
  }
  if (!roomLights.reception || !roomLights.security_room) {
    throw new Error("Atmosfera animatsiyasidan oldin laboratoriya xonalarini quring.");
  }

  roomLights.security_room.intensity = 2.2 + Math.sin(timeSeconds * 5);
  roomLights.reception.intensity = 3.8 + Math.sin(timeSeconds * 2) * 0.2;
  roomLightPanels.security_room.emissiveIntensity = 1.1 + (Math.sin(timeSeconds * 5) + 1) * 0.65;
  roomLightPanels.reception.emissiveIntensity = 1.8 + Math.sin(timeSeconds * 2) * 0.25;
}

export function open3DDoor(doorMesh) {
  if (!doorMesh || !doorMesh.position || !doorMesh.userData) {
    throw new TypeError("Ochish uchun 3D eshik mesh'i kerak.");
  }
  if (doorMesh.userData.isOpen === true) {
    return;
  }

  const collider = doorMesh.userData.collider;
  if (collider && typeof collider.makeEmpty !== "function") {
    throw new TypeError("Eshik collideri THREE.Box3 bo'lishi kerak.");
  }

  doorMesh.userData.isOpen = true;
  if (collider) {
    collider.makeEmpty();
  }

  const targetY = doorMesh.position.y + 2.8;

  function raiseDoor() {
    if (!doorMesh.userData.isOpen) {
      return;
    }

    doorMesh.position.y = Math.min(doorMesh.position.y + 0.08, targetY);
    if (doorMesh.position.y < targetY) {
      doorMesh.userData.openAnimationFrameId = requestAnimationFrame(raiseDoor);
    } else {
      doorMesh.userData.openAnimationFrameId = null;
    }
  }

  doorMesh.userData.openAnimationFrameId = requestAnimationFrame(raiseDoor);
}

export function reset3DDoor(doorMesh) {
  if (!doorMesh || !doorMesh.position || !doorMesh.userData) {
    throw new TypeError("Qayta tiklash uchun 3D eshik mesh'i kerak.");
  }

  const { collider, originalCollider, openAnimationFrameId } = doorMesh.userData;
  if (
    openAnimationFrameId !== null &&
    typeof openAnimationFrameId !== "undefined" &&
    typeof cancelAnimationFrame === "function"
  ) {
    cancelAnimationFrame(openAnimationFrameId);
  }

  doorMesh.userData.openAnimationFrameId = null;
  doorMesh.userData.isOpen = false;
  if (Number.isFinite(doorMesh.userData.originalPositionY)) {
    doorMesh.position.y = doorMesh.userData.originalPositionY;
    doorMesh.updateMatrixWorld(true);
  }
  if (collider && originalCollider && typeof collider.copy === "function") {
    collider.copy(originalCollider);
  }
}

export function buildLaboratoryRooms(scene) {
  if (!scene || typeof scene.add !== "function") {
    throw new TypeError("Laboratoriya xonalarini qurish uchun Three.js scene kerak.");
  }

  roomLights = {};
  roomLightPanels = {};
  const colliders = [];

  roomDefinitions.forEach(function (room) {
    const materials = {
      wall: new THREE.MeshStandardMaterial({
        color: room.id === "security_room" ? 0x32232c : 0x263a49,
        metalness: 0.28,
        roughness: 0.78
      }),
      floor: new THREE.MeshStandardMaterial({
        color: room.floorColor,
        metalness: 0.32,
        roughness: 0.68
      }),
      ceiling: new THREE.MeshStandardMaterial({
        color: 0x263b4a,
        metalness: 0.18,
        roughness: 0.82
      }),
      accent: new THREE.MeshStandardMaterial({
        color: room.accentColor,
        emissive: room.accentColor,
        emissiveIntensity: 0.85,
        metalness: 0.25,
        roughness: 0.4
      }),
      lightPanel: new THREE.MeshStandardMaterial({
        color: 0xdff8ff,
        emissive: room.lightColor,
        emissiveIntensity: 2,
        roughness: 0.25
      })
    };

    addRoomSurfaces(scene, room, materials, colliders);
  });

  const partitionMaterials = {
    wall: new THREE.MeshStandardMaterial({
      color: 0x263a49,
      emissive: 0x07121b,
      emissiveIntensity: 0.5,
      metalness: 0.28,
      roughness: 0.78
    }),
    wallPanel: new THREE.MeshStandardMaterial({
      color: 0x0b2637,
      emissive: 0x0b3347,
      emissiveIntensity: 0.8,
      metalness: 0.3,
      roughness: 0.5
    }),
    accent: new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.85,
      metalness: 0.25,
      roughness: 0.4
    })
  };

  [
    { z: 0, targetRoomId: "research_lab", label: "🚪 Research Lab eshigi" },
    { z: -10, targetRoomId: "security_room", label: "🚪 Security Room eshigi" },
    { z: -20, targetRoomId: "emergency_exit", label: "🚪 Emergency Exit eshigi" }
  ].forEach(function (door) {
    addPartition(scene, door.z, partitionMaterials, colliders, door);
  });

  addSolidWall(
    scene,
    ROOM_WIDTH,
    ROOM_HEIGHT,
    WALL_THICKNESS,
    { x: 0, y: ROOM_HEIGHT / 2, z: 10 },
    partitionMaterials.wall,
    colliders
  );
  addExitWall(scene, partitionMaterials, colliders);

  scene.onBeforeRender = function () {
    updateRoomsAtmosphere(performance.now() / 1000);
  };

  return colliders;
}
