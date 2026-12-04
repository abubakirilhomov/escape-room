import * as THREE from "three";

// ============================================
// 3D PROPS & ITEMS (Abdurahmon — feature/3d-props)
// ============================================
// Shu faylda 3D buyumlar, mebellar va tuzoqlar yaratiladi.

export function buildLaboratoryProps(scene) {
  const interactableMeshes = [];

  function createMesh(geometry, material, position, userData) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position.x, position.y, position.z);
    mesh.userData = userData;
    scene.add(mesh);
    interactableMeshes.push(mesh);
    return mesh;
  }

  function createDesk(x, z) {
    const table = new THREE.Group();

    const top = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.18, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 })
    );
    top.position.y = 1.1;
    table.add(top);

    const legMaterial = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.4 });
    for (const legX of [-1.35, 1.35]) {
      for (const legZ of [-0.42, 0.42]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.12), legMaterial);
        leg.position.set(legX, 0.55, legZ);
        table.add(leg);
      }
    }

    table.position.set(x, 0, z);
    scene.add(table);
  }

  function createCard(x, y, z) {
    const card = createMesh(
      new THREE.BoxGeometry(0.5, 0.04, 0.32),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0369a1, emissiveIntensity: 1.4 }),
      { x, y, z },
      { objectId: "reception_desk", label: "🗄️ Access Card ni olish" }
    );
    card.rotation.y = Math.PI * 0.12;
  }

  function createBox(x, y, z, size, color, userData, emissiveColor = 0x000000) {
    return createMesh(
      new THREE.BoxGeometry(size.width, size.height, size.depth),
      new THREE.MeshStandardMaterial({ color: color, emissive: emissiveColor, emissiveIntensity: emissiveColor ? 0.25 : 0 }),
      { x, y, z },
      userData
    );
  }

  // Reception (z: 0..10)
  createDesk(2.5, 5);
  createCard(2.5, 1.24, 5);

  createBox(-4.8, 1.8, 4, { width: 1.5, height: 1.0, depth: 0.08 }, 0xf59e0b, {
    objectId: "wall_notice",
    label: "📋 Devor e'lonini o'qish"
  }, 0x92400e);

  createBox(4.8, 1.0, 2, { width: 0.42, height: 0.65, depth: 0.12 }, 0xf43f5e, {
    objectId: "broken_outlet",
    label: "🔌 Buzilgan rozetka"
  }, 0x881337);

  // Research Lab (z: -10..0)
  createDesk(-2.5, -4);
  createBox(-2.5, 1.25, -4, { width: 0.75, height: 0.08, depth: 0.55 }, 0xede9fe, {
    objectId: "lab_journal",
    label: "📄 Laboratoriya jurnalini o'qish"
  });

  createDesk(2.5, -5);
  const microscopeBase = createBox(2.5, 1.24, -5, { width: 0.62, height: 0.12, depth: 0.48 }, 0xcbd5e1, {
    objectId: "microscope_table",
    label: "🔬 Mikroskop stoli"
  });
  microscopeBase.rotation.y = -0.2;

  createBox(-4.6, 1.5, -7, { width: 1.0, height: 1.6, depth: 0.35 }, 0xef4444, {
    objectId: "medicine_cabinet",
    label: "🩺 Medkit olish"
  }, 0x7f1d1d);

  const flask = createMesh(
    new THREE.CylinderGeometry(0.35, 0.18, 0.8, 16),
    new THREE.MeshStandardMaterial({ color: 0x22c55e, transparent: true, opacity: 0.75, emissive: 0x14532d, emissiveIntensity: 0.5 }),
    { x: 0, y: 0.62, z: -6 },
    { objectId: "hazardous_flask", label: "🧪 Xavfli kolba" }
  );
  flask.scale.y = 1.15;

  createBox(3.5, 0.85, -8.5, { width: 1.35, height: 1.7, depth: 0.7 }, 0x334155, {
    actionType: "puzzle",
    label: "💻 Terminal parolini kiritish"
  }, 0x0891b2);

  // Security Room (z: -20..-10)
  createBox(-3.5, 1.5, -14, { width: 1.8, height: 1.15, depth: 0.18 }, 0x0f172a, {
    objectId: "camera_monitor",
    label: "📹 Kamera monitori"
  }, 0x0891b2);

  createBox(3.5, 1.0, -15, { width: 1.6, height: 1.3, depth: 0.72 }, 0x1e293b, {
    actionType: "puzzle",
    label: "🔐 Xavfsizlik kodini kiritish"
  }, 0xb91c1c);

  return interactableMeshes;
}
