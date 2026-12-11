import * as THREE from "three";

// ============================================
// 3D CONTAINMENT MONSTER (Sarvar — Stage 13)
// ============================================

const MONSTER_CONFIG = {
  startX: 0,
  startZ: 8.5,
  speed: 3.4,
  radius: 0.38,
  minY: 0.2,
  maxY: 2.0,
  stopDistance: 0.75,
  attackRange: 1.0,
  attackCooldownSeconds: 4.0,
  warningDistance: 6.0,
  auraBaseIntensity: 2.2,
  auraAlertIntensity: 4.2,
  auraDistance: 8.5
};

let monsterGroup = null;
let monsterAuraLight = null;
let leftArmPivot = null;
let rightArmPivot = null;
let leftLegPivot = null;
let rightLegPivot = null;
let headPivot = null;
let eyeMeshes = [];
let damageCooldown = 0;
let animationTimer = 0;

function collidesAt(targetX, targetZ, colliders) {
  if (!Array.isArray(colliders)) {
    return false;
  }

  const monsterBox = new THREE.Box3(
    new THREE.Vector3(
      targetX - MONSTER_CONFIG.radius,
      MONSTER_CONFIG.minY,
      targetZ - MONSTER_CONFIG.radius
    ),
    new THREE.Vector3(
      targetX + MONSTER_CONFIG.radius,
      MONSTER_CONFIG.maxY,
      targetZ + MONSTER_CONFIG.radius
    )
  );

  for (let i = 0; i < colliders.length; i++) {
    const collider = colliders[i];
    if (!collider || typeof collider.intersectsBox !== "function") {
      continue;
    }
    if (typeof collider.isEmpty === "function" && collider.isEmpty()) {
      continue;
    }
    if (collider.intersectsBox(monsterBox)) {
      return true;
    }
  }
  return false;
}

function buildScaryMonsterMesh() {
  const group = new THREE.Group();
  eyeMeshes = [];

  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x0b0d14,
    roughness: 0.78,
    metalness: 0.25
  });
  const veinMaterial = new THREE.MeshStandardMaterial({
    color: 0x7f1d1d,
    emissive: 0x991b1b,
    emissiveIntensity: 0.9,
    roughness: 0.45
  });
  const boneMaterial = new THREE.MeshStandardMaterial({
    color: 0xd6d3d1,
    roughness: 0.55
  });
  const eyeMaterial = new THREE.MeshStandardMaterial({
    color: 0xff1e2d,
    emissive: 0xff1122,
    emissiveIntensity: 3.2,
    roughness: 0.2
  });

  // Oyoqlar
  leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.2, 0.85, 0);
  const leftLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.85, 8), bodyMaterial);
  leftLeg.position.y = -0.42;
  leftLegPivot.add(leftLeg);
  group.add(leftLegPivot);

  rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.2, 0.85, 0);
  const rightLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.85, 8), bodyMaterial);
  rightLeg.position.y = -0.42;
  rightLegPivot.add(rightLeg);
  group.add(rightLegPivot);

  // Bukchaygan qora tana va qizil qovurg'a chiziqlari
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 1.0, 10), bodyMaterial);
  torso.position.set(0, 1.32, 0);
  torso.rotation.x = 0.14;
  group.add(torso);

  const chestCore = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), veinMaterial);
  chestCore.position.set(0, 1.38, 0.2);
  group.add(chestCore);

  for (let ribIndex = 0; ribIndex < 3; ribIndex++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.56 - ribIndex * 0.06, 0.05, 0.34), veinMaterial);
    rib.position.set(0, 1.54 - ribIndex * 0.18, 0.06);
    group.add(rib);
  }

  // Orqa tikanaklar
  for (let spineIndex = 0; spineIndex < 4; spineIndex++) {
    const spine = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 6), boneMaterial);
    spine.position.set(0, 1.72 - spineIndex * 0.2, -0.22);
    spine.rotation.x = -Math.PI / 2.6;
    group.add(spine);
  }

  // Shoxli, tishli va yonib turuvchi ko'zli bosh
  headPivot = new THREE.Group();
  headPivot.position.set(0, 1.94, 0.14);

  const skull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.46), bodyMaterial);
  headPivot.add(skull);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.38), bodyMaterial);
  jaw.position.set(0, -0.22, 0.05);
  jaw.rotation.x = 0.22;
  headPivot.add(jaw);

  // Tishlar
  for (let toothIndex = -2; toothIndex <= 2; toothIndex++) {
    const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.1, 5), boneMaterial);
    tooth.position.set(toothIndex * 0.06, -0.15, 0.24);
    tooth.rotation.x = Math.PI;
    headPivot.add(tooth);
  }

  // Qon-qizil ko'zlar
  [-0.1, 0.1].forEach(function (eyeX) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeMaterial);
    eye.position.set(eyeX, 0.05, 0.23);
    headPivot.add(eye);
    eyeMeshes.push(eye);
  });

  // Qayrilgan shoxlar
  [-1, 1].forEach(function (side) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.42, 7), boneMaterial);
    horn.position.set(side * 0.18, 0.34, -0.02);
    horn.rotation.z = -side * 0.42;
    horn.rotation.x = -0.2;
    headPivot.add(horn);
  });

  group.add(headPivot);

  // Oldinga cho'zilgan uzun tirnoqli qo'llar
  function createClawedArm(side) {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.4, 1.68, 0.06);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.72, 8), bodyMaterial);
    upperArm.position.set(0, -0.1, 0.32);
    upperArm.rotation.x = Math.PI / 2.4;
    armPivot.add(upperArm);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.65, 8), veinMaterial);
    forearm.position.set(0, -0.18, 0.76);
    forearm.rotation.x = Math.PI / 2.1;
    armPivot.add(forearm);

    for (let clawIndex = -1; clawIndex <= 1; clawIndex++) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.24, 6), boneMaterial);
      claw.position.set(clawIndex * 0.05, -0.2, 1.12);
      claw.rotation.x = Math.PI / 2;
      armPivot.add(claw);
    }

    return armPivot;
  }

  leftArmPivot = createClawedArm(-1);
  rightArmPivot = createClawedArm(1);
  group.add(leftArmPivot);
  group.add(rightArmPivot);

  // Maxluq yaqinlashganda yo'lakni qizil nur bilan yoritadigan aura chirog'i
  monsterAuraLight = new THREE.PointLight(
    0xdc2626,
    MONSTER_CONFIG.auraBaseIntensity,
    MONSTER_CONFIG.auraDistance,
    2
  );
  monsterAuraLight.position.set(0, 1.65, 0.4);
  group.add(monsterAuraLight);

  return group;
}

// Reception boshlang'ich nuqtasi orqasida maxluqni yaratadi
export function createMonster(scene) {
  if (!scene || typeof scene.add !== "function") {
    throw new TypeError("Maxluqni yaratish uchun Three.js scene kerak.");
  }

  monsterGroup = buildScaryMonsterMesh();
  scene.add(monsterGroup);
  resetMonster();
  return monsterGroup;
}

// Restartda maxluq pozitsiyasini va zarar cooldown'ini boshlang'ich holatga qaytaradi
export function resetMonster() {
  damageCooldown = 0;
  animationTimer = 0;

  if (!monsterGroup) {
    return;
  }

  monsterGroup.position.set(MONSTER_CONFIG.startX, 0, MONSTER_CONFIG.startZ);
  monsterGroup.rotation.set(0, Math.PI, 0);

  if (leftArmPivot && rightArmPivot) {
    leftArmPivot.rotation.set(0, 0, 0);
    rightArmPivot.rotation.set(0, 0, 0);
  }
  if (leftLegPivot && rightLegPivot) {
    leftLegPivot.rotation.set(0, 0, 0);
    rightLegPivot.rotation.set(0, 0, 0);
  }
  if (headPivot) {
    headPivot.rotation.set(0, 0, 0);
  }
  if (monsterAuraLight) {
    monsterAuraLight.intensity = MONSTER_CONFIG.auraBaseIntensity;
  }
}

// Har kadrda maxluqni o'yinchi tomon siljitadi, devor/eshik colliderlarini tekshiradi va 1m ichida zarar beradi
export function updateMonster(deltaSeconds, targetPosition, colliders, options = {}) {
  if (!monsterGroup || !targetPosition) {
    return { distance: Infinity, isWarningVisible: false };
  }

  const dx = targetPosition.x - monsterGroup.position.x;
  const dz = targetPosition.z - monsterGroup.position.z;
  const distance = Math.hypot(dx, dz);

  if (options.isPaused === true || !Number.isFinite(deltaSeconds) || deltaSeconds <= 0) {
    return { distance: distance, isWarningVisible: false };
  }

  damageCooldown = Math.max(0, damageCooldown - deltaSeconds);
  animationTimer += deltaSeconds;

  // Maxluqni o'yinchiga qaratish
  if (distance > 0.001) {
    monsterGroup.rotation.y = Math.atan2(dx, dz);
  }

  // Qo'rqinchli yurish va qizil nur miltillashi animatsiyasi
  const stride = Math.sin(animationTimer * 7.5);
  if (leftLegPivot && rightLegPivot) {
    leftLegPivot.rotation.x = stride * 0.45;
    rightLegPivot.rotation.x = -stride * 0.45;
  }
  if (leftArmPivot && rightArmPivot) {
    leftArmPivot.rotation.x = -0.15 + stride * 0.22;
    rightArmPivot.rotation.x = -0.15 - stride * 0.22;
  }
  if (headPivot) {
    headPivot.rotation.z = Math.sin(animationTimer * 4.2) * 0.14;
  }

  const isCloseWarning = distance <= MONSTER_CONFIG.warningDistance;
  if (monsterAuraLight) {
    const baseGlow = isCloseWarning
      ? MONSTER_CONFIG.auraAlertIntensity
      : MONSTER_CONFIG.auraBaseIntensity;
    monsterAuraLight.intensity = baseGlow + Math.sin(animationTimer * 12) * 0.6;
  }
  eyeMeshes.forEach(function (eye) {
    if (eye.material) {
      eye.material.emissiveIntensity = isCloseWarning ? 4.5 : 3.0;
    }
  });

  // Harakatlanish: X va Z bo'yicha alohida collider tekshiruvi
  if (distance > MONSTER_CONFIG.stopDistance) {
    const dirX = dx / distance;
    const dirZ = dz / distance;
    const stepDistance = Math.min(
      MONSTER_CONFIG.speed * deltaSeconds,
      distance - MONSTER_CONFIG.stopDistance
    );

    let movedX = false;
    let movedZ = false;

    const nextZ = monsterGroup.position.z + dirZ * stepDistance;
    if (!collidesAt(monsterGroup.position.x, nextZ, colliders)) {
      monsterGroup.position.z = nextZ;
      movedZ = true;
    }

    // Agar Z harakati stol/devor bilan to'silgan bo'lsa, markaz (x = 0, eshik o'qi)
    // tomonga siljib to'siqdan aylanib o'tadi
    if (!movedZ && Math.abs(dirX) < 0.85 && Math.abs(monsterGroup.position.x) > 0.2) {
      const nudgeDir = monsterGroup.position.x > 0 ? -1 : 1;
      const nudgeX = monsterGroup.position.x + nudgeDir * stepDistance * 0.85;
      if (!collidesAt(nudgeX, monsterGroup.position.z, colliders)) {
        monsterGroup.position.x = nudgeX;
        movedX = true;
      }
    } else {
      const nextX = monsterGroup.position.x + dirX * stepDistance;
      if (!collidesAt(nextX, monsterGroup.position.z, colliders)) {
        monsterGroup.position.x = nextX;
        movedX = true;
      }
    }

    if (!movedX && !movedZ && Math.abs(dirZ) < 0.35) {
      const nudgeZDir = dz >= 0 ? 1 : -1;
      const nudgeZ = monsterGroup.position.z + nudgeZDir * stepDistance * 0.5;
      if (!collidesAt(monsterGroup.position.x, nudgeZ, colliders)) {
        monsterGroup.position.z = nudgeZ;
      }
    }
  }

  // 1m ichida 4 sekundlik cooldown bilan zarar berish
  if (distance <= MONSTER_CONFIG.attackRange && damageCooldown <= 0) {
    damageCooldown = MONSTER_CONFIG.attackCooldownSeconds;
    if (typeof options.onAttack === "function") {
      options.onAttack();
    }
  }

  return {
    distance: distance,
    isWarningVisible: isCloseWarning
  };
}
