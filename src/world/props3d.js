import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// ============================================
// 3D PROPS & ITEMS (Abdurahmon + QA Fix)
// ============================================
// 3D buyumlar, mebellar, tuzoqlar va ularning colliderlari.

let animatedCard = null;
let animatedSpark = null;
let animatedSparkSource = null;
let animatedExitSign = null;
const animatedServerLeds = [];

export function updatePropsAnimation(timeSeconds) {
  if (animatedCard) {
    animatedCard.rotation.y = timeSeconds * 1.2;
    animatedCard.position.y = 1.21 + Math.sin(timeSeconds * 2) * 0.03;
  }

  if (animatedSpark) {
    const sparkShouldBeHidden =
      animatedSpark.userData.disabled === true ||
      (animatedSparkSource && animatedSparkSource.visible === false);

    if (sparkShouldBeHidden) {
      animatedSpark.visible = false;
      animatedSpark.userData.disabled = true;
    } else {
      const pulse = 0.8 + Math.sin(timeSeconds * 8) * 0.45;
      animatedSpark.visible = pulse > 0.35;
      animatedSpark.scale.setScalar(Math.max(0.65, pulse));
    }
  }

  for (let index = 0; index < animatedServerLeds.length; index += 1) {
    const led = animatedServerLeds[index];
    const pulse = 1.3 + Math.sin(timeSeconds * 3 + index * 0.7) * 0.8;
    led.material.emissiveIntensity = Math.max(0.6, pulse);
  }

  if (animatedExitSign) {
    animatedExitSign.material.emissiveIntensity =
      2.0 + Math.sin(timeSeconds * 2.5) * 0.65;
  }
}

export function buildLaboratoryProps(scene) {
  const interactableMeshes = [];
  const colliders = [];
  const hazardZones = [];
  const gltfLoader = new GLTFLoader();

  function loadOptionalModel(url, fallbackObject, position, scale, userData) {
    gltfLoader.load(
      url,
      function (gltf) {
        const model = gltf.scene;
        model.position.set(position.x, position.y, position.z);
        model.scale.set(scale.x, scale.y, scale.z);

        model.traverse(function (child) {
          if (child.isMesh) {
            child.userData = userData || {};
            if (userData && (userData.objectId || userData.actionType)) {
              interactableMeshes.push(child);
            }
          }
        });

        scene.add(model);
        if (fallbackObject) {
          fallbackObject.visible = false;
        }
      },
      undefined,
      function () {
        // Model yo'q bo'lsa fallback Three.js modeli qoladi.
      }
    );
  }

  function addColliderForBox(centerX, centerY, centerZ, width, height, depth) {
    const box = new THREE.Box3(
      new THREE.Vector3(centerX - width / 2, centerY - height / 2, centerZ - depth / 2),
      new THREE.Vector3(centerX + width / 2, centerY + height / 2, centerZ + depth / 2)
    );
    colliders.push(box);
  }

  function createMesh(geometry, material, position, userData) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position.x, position.y, position.z);
    mesh.userData = userData || {};
    scene.add(mesh);
    if (userData && (userData.objectId || userData.actionType)) {
      interactableMeshes.push(mesh);
    }
    return mesh;
  }

  function createDesk(x, z) {
    const table = new THREE.Group();

    const top = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.16, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65, metalness: 0.2 })
    );
    top.position.y = 1.1;
    table.add(top);

    const legMaterial = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5 });
    for (const legX of [-1.4, 1.4]) {
      for (const legZ of [-0.45, 0.45]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.12), legMaterial);
        leg.position.set(legX, 0.55, legZ);
        table.add(leg);
      }
    }

    table.position.set(x, 0, z);
    scene.add(table);

    // O'yinchi stoldan o'tib ketmasligi uchun collider
    addColliderForBox(x, 1.0, z, 3.2, 2.0, 1.2);
    return table;
  }

  function createServerRack(x, z) {
    const rack = new THREE.Group();
    const rackUserData = { objectId: "server_rack", label: "🖥️ Server shkafi" };

    const metalMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.7,
      roughness: 0.35
    });
    const cabinet = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 2.4, 0.8),
      metalMaterial
    );
    cabinet.position.set(0, 1.2, 0);
    cabinet.userData = rackUserData;
    rack.add(cabinet);

    const blueMaterial = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 2.2
    });
    const greenMaterial = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x16a34a,
      emissiveIntensity: 2.0
    });

    for (let row = 0; row < 4; row++) {
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 8, 8),
        row % 2 === 0 ? blueMaterial : greenMaterial
      );
      led.position.set(0.52, 0.55 + row * 0.42, 0.2);
      led.userData = rackUserData;
      rack.add(led);
      animatedServerLeds.push(led); // Animated LED qo'shildi
    }

    rack.position.set(x, 0, z);
    scene.add(rack);
    interactableMeshes.push(cabinet);
    addColliderForBox(x, 1.2, z, 1.0, 2.4, 0.8);
  }

  function createCard(x, y, z) {
    const card = createMesh(
      new THREE.BoxGeometry(0.5, 0.04, 0.32),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0369a1, emissiveIntensity: 1.4 }),
      { x, y, z },
      { objectId: "reception_desk", label: "🗄️ Access Card ni olish" }
    );
    card.rotation.y = Math.PI * 0.12;

    animatedCard = card;
  }

  // Devorga tekis osilgan e'lon taxtasi (chap devor x = -5 da, z o'qi bo'ylab)
  function createWallNotice(x, y, z) {
    const userData = { objectId: "wall_notice", label: "📋 Devor e'lonini o'qish" };
    // Tashqi ramka
    createMesh(
      new THREE.BoxGeometry(0.06, 1.05, 1.65),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4 }),
      { x, y, z },
      userData
    );
    // Ichki sariq e'lon varag'i
    createMesh(
      new THREE.BoxGeometry(0.07, 0.85, 1.45),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0x92400e, emissiveIntensity: 0.25 }),
      { x: x + 0.02, y, z },
      userData
    );
  }

  // Haqiqiy 3D buzilgan rozetka (o'ng devor x = 5 da, z o'qi bo'ylab)
  function createBrokenOutlet(x, y, z) {
    const userData = { objectId: "broken_outlet", label: "🔌 Buzilgan rozetka" };
    // Oq plastik korpus
    animatedSparkSource = createMesh(
      new THREE.BoxGeometry(0.08, 0.36, 0.36),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 }),
      { x, y, z },
      userData
    );
    // Chuqurcha va 2 ta rozetka teshigi
    createMesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.04, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      { x: x - 0.03, y, z },
      userData
    ).rotation.z = Math.PI / 2;

    for (const holeZ of [-0.045, 0.045]) {
      createMesh(
        new THREE.CylinderGeometry(0.018, 0.018, 0.05, 10),
        new THREE.MeshStandardMaterial({ color: 0x020617 }),
        { x: x - 0.04, y, z: z + holeZ },
        userData
      ).rotation.z = Math.PI / 2;
    }

    // Chiqib turgan qizil/ko'k simlar va uchqun
    const wire1 = createMesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.26, 8),
      new THREE.MeshStandardMaterial({ color: 0xef4444 }),
      { x: x - 0.12, y: y - 0.08, z: z - 0.04 },
      userData
    );
    wire1.rotation.z = 0.8;

    const wire2 = createMesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.22, 8),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6 }),
      { x: x - 0.11, y: y - 0.1, z: z + 0.05 },
      userData
    );
    wire2.rotation.z = 1.1;

    // Qizil uchqun indikatori
    animatedSpark = createMesh(
      new THREE.SphereGeometry(0.035, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 2.0 }),
      { x: x - 0.18, y: y - 0.13, z },
      { ...userData, disabled: false }
    );
  }

  // Devorga osilgan 3D Apteka qutisi (Medkit)
  function createMedicineCabinet(x, y, z) {
    const userData = { objectId: "medicine_cabinet", label: "🩺 Medkit olish" };
    // Oq quti (chap devor x = -5 ga tekis)
    createMesh(
      new THREE.BoxGeometry(0.28, 0.75, 0.65),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }),
      { x, y, z },
      userData
    );
    // Qizil "+" belgisi (vertikal va gorizontal)
    const crossMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.4 });
    createMesh(new THREE.BoxGeometry(0.04, 0.36, 0.1), crossMat, { x: x + 0.14, y, z }, userData);
    createMesh(new THREE.BoxGeometry(0.04, 0.1, 0.36), crossMat, { x: x + 0.14, y, z }, userData);

    const cabinetFallback = new THREE.Group();
    cabinetFallback.position.set(x, y, z);

    return cabinetFallback;
  }

  // 3D Mikroskop
  function createMicroscope(x, y, z) {
    const userData = { objectId: "microscope_table", label: "🔬 Mikroskop stoli" };
    const microscopeFallback = new THREE.Group();
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.6, roughness: 0.3 });

    const base = createMesh(new THREE.BoxGeometry(0.45, 0.08, 0.45), metalMat, { x, y, z }, userData);
    const stand = createMesh(new THREE.BoxGeometry(0.12, 0.48, 0.12), metalMat, { x: x - 0.12, y: y + 0.25, z }, userData);
    const tube = createMesh(
      new THREE.CylinderGeometry(0.06, 0.07, 0.34, 12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7 }),
      { x: x + 0.04, y: y + 0.42, z },
      userData
    );
    tube.rotation.z = -0.35;

    microscopeFallback.position.set(x, y, z);
    microscopeFallback.add(base, stand, tube);
    return microscopeFallback;
  }

  // 3D Kompyuter Terminali / Konsol
  function createTerminal(x, z, screenColor, userData) {
    const terminalFallback = new THREE.Group();

    const base = createMesh(
      new THREE.BoxGeometry(1.3, 1.0, 0.75),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }),
      { x, y: 0.5, z },
      userData
    );
    const monitor = createMesh(
      new THREE.BoxGeometry(1.1, 0.75, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4 }),
      { x, y: 1.4, z: z - 0.1 },
      userData
    );
    const screen = createMesh(
      new THREE.BoxGeometry(0.95, 0.6, 0.04),
      new THREE.MeshStandardMaterial({ color: screenColor, emissive: screenColor, emissiveIntensity: 0.9 }),
      { x, y: 1.4, z: z - 0.03 },
      userData
    );

    terminalFallback.position.set(x, 0, z);
    terminalFallback.add(base, monitor, screen);
    addColliderForBox(x, 1.0, z, 1.35, 2.0, 0.8);
    return terminalFallback;
  }

  // ===== RECEPTION (z: 0..10) =====
  const receptionDesk = createDesk(2.5, 5);
  loadOptionalModel("/models/desk.glb", receptionDesk, { x: 2.5, y: 0, z: 5 }, { x: 1, y: 1, z: 1 }, null);

  createCard(2.5, 1.21, 5);
  createWallNotice(-4.92, 1.85, 4);
  createBrokenOutlet(4.92, 1.15, 2);

  // ===== RESEARCH LAB (z: -10..0) =====
  const researchDesk = createDesk(-2.5, -4);
  loadOptionalModel("/models/desk.glb", researchDesk, { x: -2.5, y: 0, z: -4 }, { x: 1, y: 1, z: 1 }, null);

  createMesh(
    new THREE.BoxGeometry(0.75, 0.08, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.8 }),
    { x: -2.5, y: 1.22, z: -4 },
    { objectId: "lab_journal", label: "📄 Laboratoriya jurnalini o'qish" }
  );

  const microscopeDesk = createDesk(2.5, -5);
  loadOptionalModel("/models/desk.glb", microscopeDesk, { x: 2.5, y: 0, z: -5 }, { x: 1, y: 1, z: 1 }, null);

  const microscope = createMicroscope(2.5, 1.22, -5);
  loadOptionalModel("/models/microscope.glb", microscope, { x: 2.5, y: 1.22, z: -5 }, { x: 1, y: 1, z: 1 }, { objectId: "microscope_table", label: "🔬 Mikroskop stoli" });

  const medicineCabinet = createMedicineCabinet(-4.82, 1.6, -7);
  loadOptionalModel("/models/medkit.glb", medicineCabinet, { x: -4.82, y: 1.6, z: -7 }, { x: 1, y: 1, z: 1 }, { objectId: "medicine_cabinet", label: "🩺 Medkit olish" });

  // Haqiqiy 3D Erlenmeyer Laboratoriya Kolbasi (tuzoq + proximity zona)
  function createHazardousFlask(x, z) {
    const userData = { objectId: "hazardous_flask", label: "🧪 Xavfli kolba" };
    // Taglik (qora shtativ asosi)
    createMesh(
      new THREE.CylinderGeometry(0.36, 0.4, 0.1, 18),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 }),
      { x, y: 0.05, z },
      userData
    );
    // Keng konus shisha tanasi
    createMesh(
      new THREE.CylinderGeometry(0.11, 0.34, 0.52, 20),
      new THREE.MeshStandardMaterial({ color: 0xa7f3d0, transparent: true, opacity: 0.45, roughness: 0.15 }),
      { x, y: 0.36, z },
      userData
    );
    // Ichidagi yorqin zaharli yashil suyuqlik
    createMesh(
      new THREE.CylinderGeometry(0.16, 0.29, 0.28, 18),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 1.1 }),
      { x, y: 0.25, z },
      userData
    );
    // Tor bo'yin
    createMesh(
      new THREE.CylinderGeometry(0.09, 0.11, 0.28, 16),
      new THREE.MeshStandardMaterial({ color: 0xa7f3d0, transparent: true, opacity: 0.5, roughness: 0.15 }),
      { x, y: 0.76, z },
      userData
    );
    // Og'iz halqasi
    createMesh(
      new THREE.TorusGeometry(0.1, 0.022, 10, 18),
      new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x15803d, emissiveIntensity: 0.4 }),
      { x, y: 0.9, z },
      userData
    ).rotation.x = Math.PI / 2;

    hazardZones.push({
      objectId: "hazardous_flask",
      x: x,
      z: z,
      radius: 1.35
    });
  }

  createHazardousFlask(0, -6);

  const researchTerminal = createTerminal(3.5, -8.5, 0x06b6d4, {
    actionType: "puzzle",
    label: "💻 Terminal parolini kiritish"
  });
  loadOptionalModel("/models/terminal.glb", researchTerminal, { x: 3.5, y: 0, z: -8.5 }, { x: 1, y: 1, z: 1 }, { actionType: "puzzle", label: "💻 Terminal parolini kiritish" });

  // ===== SECURITY ROOM (z: -20..-10) =====
  // Devorga osilgan kamera monitori (chap devor x = -4.85)
  const monitorUserData = { objectId: "camera_monitor", label: "📹 Kamera monitori" };
  createMesh(
    new THREE.BoxGeometry(0.12, 1.1, 1.8),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5 }),
    { x: -4.88, y: 1.75, z: -14 },
    monitorUserData
  );
  createMesh(
    new THREE.BoxGeometry(0.05, 0.9, 1.6),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.8 }),
    { x: -4.81, y: 1.75, z: -14 },
    monitorUserData
  );

  createServerRack(-3.8, -12.5);
  createServerRack(-3.8, -17.5);

  const securityTerminal = createTerminal(3.5, -15, 0xef4444, {
    actionType: "puzzle",
    label: "🔐 Xavfsizlik kodini kiritish"
  });
  loadOptionalModel("/models/terminal.glb", securityTerminal, { x: 3.5, y: 0, z: -15 }, { x: 1, y: 1, z: 1 }, { actionType: "puzzle", label: "🔐 Xavfsizlik kodini kiritish" });

  animatedExitSign = createMesh(
    new THREE.BoxGeometry(2.2, 0.55, 0.12),
    new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x16a34a,
      emissiveIntensity: 2.5
    }),
    { x: 0, y: 3.65, z: -27.75 },
    null
  );

  return { interactableMeshes, colliders, hazardZones };
}
