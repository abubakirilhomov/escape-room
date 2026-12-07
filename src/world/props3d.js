// ============================================
// 3D PROPS & ITEMS (Abdurahmon — feature/3d-props)
// ============================================
import * as THREE from "three";

function addMesh(scene, geometry, material, position, userData) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(position.x, position.y, position.z);
  if (userData) {
    mesh.userData = userData;
  }
  scene.add(mesh);
  return mesh;
}

export function buildLaboratoryProps(scene) {
  if (!scene || typeof scene.add !== "function") {
    throw new TypeError("3D buyumlarni qurish uchun Three.js scene kerak.");
  }

  const metal = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.35 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.45 });
  const cyan = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 1.5 });
  const blue = new THREE.MeshStandardMaterial({ color: 0x60a5fa, emissive: 0x1d4ed8, emissiveIntensity: 0.8 });
  const red = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, emissiveIntensity: 1.2 });
  const green = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x14532d, emissiveIntensity: 0.8 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.55, roughness: 0.15 });
  const interactableMeshes = [];

  // Reception
  const receptionDesk = addMesh(scene, new THREE.BoxGeometry(2.2, 1, 1), darkMetal, { x: 2.5, y: 0.5, z: 5 }, {
    objectId: "reception_desk",
    label: "Qabul stolidagi kirish kartasi"
  });
  interactableMeshes.push(receptionDesk);
  interactableMeshes.push(addMesh(scene, new THREE.BoxGeometry(0.7, 0.05, 0.45), cyan, { x: 2.5, y: 1.03, z: 5 }, {
    objectId: "reception_desk",
    label: "Qabul stolidagi kirish kartasi"
  }));

  interactableMeshes.push(addMesh(scene, new THREE.BoxGeometry(1.2, 0.8, 0.08), metal, { x: -4.8, y: 1.8, z: 4 }, {
    objectId: "wall_notice",
    label: "Devor e'lonini o'qish"
  }));

  interactableMeshes.push(addMesh(scene, new THREE.BoxGeometry(0.45, 0.7, 0.18), red, { x: 4.8, y: 1, z: 2 }, {
    objectId: "broken_outlet",
    label: "Buzilgan rozetka"
  }));

  // Research Laboratory
  const labDesk = addMesh(scene, new THREE.BoxGeometry(2.2, 1, 1), darkMetal, { x: -2.5, y: 0.5, z: -4 }, {
    objectId: "lab_journal",
    label: "Laboratoriya jurnalini tekshirish"
  });
  interactableMeshes.push(labDesk);

  interactableMeshes.push(addMesh(scene, new THREE.CylinderGeometry(0.28, 0.38, 1.1, 16), metal, { x: 2.5, y: 0.55, z: -5 }, {
    objectId: "microscope_table",
    label: "Mikroskop stolini tekshirish"
  }));
  interactableMeshes.push(addMesh(scene, new THREE.BoxGeometry(0.35, 0.08, 0.25), cyan, { x: 2.5, y: 1.15, z: -5 }, {
    objectId: "microscope_table",
    label: "Boshqaruv chipini olish"
  }));

  interactableMeshes.push(addMesh(scene, new THREE.BoxGeometry(0.9, 1.2, 0.5), green, { x: -4.6, y: 1.5, z: -7 }, {
    objectId: "medicine_cabinet",
    label: "Medkit olish"
  }));

  interactableMeshes.push(addMesh(scene, new THREE.CylinderGeometry(0.35, 0.45, 1.2, 16), glass, { x: 0, y: 0.6, z: -6 }, {
    objectId: "hazardous_flask",
    label: "Xavfli kolba"
  }));

  interactableMeshes.push(addMesh(scene, new THREE.BoxGeometry(1.6, 1.2, 0.7), darkMetal, { x: 3.5, y: 0.85, z: -8.5 }, {
    actionType: "puzzle",
    puzzleId: "research_terminal",
    label: "Tadqiqot terminaliga parol kiritish"
  }));

  // Security Room
  interactableMeshes.push(addMesh(scene, new THREE.BoxGeometry(1.8, 1.1, 0.12), blue, { x: -3.5, y: 1.6, z: -14 }, {
    objectId: "camera_monitor",
    label: "Kamera monitorini tekshirish"
  }));
  interactableMeshes.push(addMesh(scene, new THREE.BoxGeometry(1.6, 1.3, 0.7), darkMetal, { x: 3.5, y: 0.85, z: -15 }, {
    actionType: "puzzle",
    puzzleId: "security_override",
    label: "Xavfsizlik kodini kiritish"
  }));

  return interactableMeshes;
}
