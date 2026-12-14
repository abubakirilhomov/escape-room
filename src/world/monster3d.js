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
  auraBaseIntensity: 2.6,
  auraAlertIntensity: 4.8,
  auraDistance: 9.5
};

let monsterGroup = null;
let monsterAuraLight = null;
let chestCoreMesh = null;
let leftArmPivot = null;
let rightArmPivot = null;
let leftLegPivot = null;
let rightLegPivot = null;
let headPivot = null;
let jawPivot = null;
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
    color: 0x090b10,
    roughness: 0.72,
    metalness: 0.3
  });
  const socketMaterial = new THREE.MeshStandardMaterial({
    color: 0x020305,
    roughness: 0.95
  });
  const veinMaterial = new THREE.MeshStandardMaterial({
    color: 0x7f1d1d,
    emissive: 0x991b1b,
    emissiveIntensity: 1.05,
    roughness: 0.42
  });
  const coreMaterial = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0xef4444,
    emissiveIntensity: 2.4,
    roughness: 0.25
  });
  const boneMaterial = new THREE.MeshStandardMaterial({
    color: 0xe7e5e4,
    roughness: 0.5
  });
  const eyeMaterial = new THREE.MeshStandardMaterial({
    color: 0xff1e2d,
    emissive: 0xff1122,
    emissiveIntensity: 3.5,
    roughness: 0.15
  });

  // Oyoqlar va tizzadan pastki tirnoqlar
  function createStalkingLeg(side) {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.22, 0.9, 0);

    const upperLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.48, 8), bodyMaterial);
    upperLeg.position.y = -0.22;
    legPivot.add(upperLeg);

    const lowerLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.46, 8), veinMaterial);
    lowerLeg.position.set(0, -0.66, -0.04);
    legPivot.add(lowerLeg);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.26), bodyMaterial);
    foot.position.set(0, -0.86, 0.05);
    legPivot.add(foot);

    return legPivot;
  }

  leftLegPivot = createStalkingLeg(-1);
  rightLegPivot = createStalkingLeg(1);
  group.add(leftLegPivot);
  group.add(rightLegPivot);

  // Bukchaygan qora gavda, yelka qanotlari va yaltiroq qizil yurak yadrosi
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.26, 10), bodyMaterial);
  pelvis.position.set(0, 0.96, 0);
  group.add(pelvis);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.22, 0.92, 10), bodyMaterial);
  torso.position.set(0, 1.44, 0.04);
  torso.rotation.x = 0.18;
  group.add(torso);

  chestCoreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.17, 1), coreMaterial);
  chestCoreMesh.position.set(0, 1.48, 0.24);
  group.add(chestCoreMesh);

  for (let ribIndex = 0; ribIndex < 4; ribIndex++) {
    const ribWidth = 0.64 - ribIndex * 0.07;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(ribWidth, 0.055, 0.38), boneMaterial);
    rib.position.set(0, 1.72 - ribIndex * 0.14, 0.09);
    rib.rotation.x = 0.14;
    group.add(rib);
  }

  // Yelka tikanaklari
  [-1, 1].forEach(function (side) {
    const shoulder = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.28), bodyMaterial);
    shoulder.position.set(side * 0.42, 1.82, 0.06);
    shoulder.rotation.z = -side * 0.25;
    group.add(shoulder);

    const shoulderSpike = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.38, 6), boneMaterial);
    shoulderSpike.position.set(side * 0.5, 2.02, 0.02);
    shoulderSpike.rotation.z = -side * 0.55;
    group.add(shoulderSpike);
  });

  // Orqa umurtqa tikanaklari
  for (let spineIndex = 0; spineIndex < 5; spineIndex++) {
    const spine = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.34, 6), boneMaterial);
    spine.position.set(0, 1.84 - spineIndex * 0.18, -0.22);
    spine.rotation.x = -Math.PI / 2.5;
    group.add(spine);
  }

  // Harakatlanuvchi jag'li, shoxli va tishli dahshatli bosh
  headPivot = new THREE.Group();
  headPivot.position.set(0, 2.05, 0.18);

  const skull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.4, 0.46), bodyMaterial);
  headPivot.add(skull);

  const browRidge = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.09, 0.12), veinMaterial);
  browRidge.position.set(0, 0.14, 0.21);
  browRidge.rotation.x = 0.25;
  headPivot.add(browRidge);

  // Chuqur qora ko'z kosalari va qon-qizil ko'zlar
  [-0.105, 0.105].forEach(function (eyeX) {
    const socket = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), socketMaterial);
    socket.position.set(eyeX, 0.04, 0.2);
    headPivot.add(socket);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), eyeMaterial);
    eye.position.set(eyeX, 0.04, 0.24);
    headPivot.add(eye);
    eyeMeshes.push(eye);
  });

  // Yuqori tishlar
  for (let toothIndex = -2; toothIndex <= 2; toothIndex++) {
    const upperTooth = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.11, 5), boneMaterial);
    upperTooth.position.set(toothIndex * 0.065, -0.18, 0.22);
    upperTooth.rotation.x = Math.PI;
    headPivot.add(upperTooth);
  }

  // Pastki jag' va pastki tishlar (ochilib-yopiladi)
  jawPivot = new THREE.Group();
  jawPivot.position.set(0, -0.18, -0.02);

  const lowerJaw = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.4), bodyMaterial);
  lowerJaw.position.set(0, -0.08, 0.08);
  jawPivot.add(lowerJaw);

  for (let toothIndex = -2; toothIndex <= 2; toothIndex++) {
    const lowerTooth = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.09, 5), boneMaterial);
    lowerTooth.position.set(toothIndex * 0.058, 0.01, 0.25);
    jawPivot.add(lowerTooth);
  }
  headPivot.add(jawPivot);

  // Katta va kichik shoxlar
  [-1, 1].forEach(function (side) {
    const mainHorn = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.48, 7), boneMaterial);
    mainHorn.position.set(side * 0.19, 0.34, -0.04);
    mainHorn.rotation.z = -side * 0.45;
    mainHorn.rotation.x = -0.28;
    headPivot.add(mainHorn);

    const sideHorn = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.24, 6), veinMaterial);
    sideHorn.position.set(side * 0.22, 0.18, 0.08);
    sideHorn.rotation.z = -side * 0.8;
    headPivot.add(sideHorn);
  });

  group.add(headPivot);

  // Oldinga cho'zilgan uzun tirnoqli qo'llar
  function createClawedArm(side) {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.44, 1.78, 0.06);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.065, 0.74, 8), bodyMaterial);
    upperArm.position.set(0, -0.1, 0.34);
    upperArm.rotation.x = Math.PI / 2.35;
    armPivot.add(upperArm);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.048, 0.68, 8), veinMaterial);
    forearm.position.set(0, -0.18, 0.8);
    forearm.rotation.x = Math.PI / 2.1;
    armPivot.add(forearm);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.16), bodyMaterial);
    hand.position.set(0, -0.2, 1.06);
    armPivot.add(hand);

    for (let clawIndex = -1; clawIndex <= 1; clawIndex++) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.28, 6), boneMaterial);
      claw.position.set(clawIndex * 0.05, -0.2, 1.2);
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
  monsterAuraLight.position.set(0, 1.75, 0.42);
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
  if (jawPivot) {
    jawPivot.rotation.set(0.15, 0, 0);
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

  const isCloseWarning = distance <= MONSTER_CONFIG.warningDistance;

  // Qo'rqinchli yurish, jag' qisilishi va yurak/ko'zlar miltillashi animatsiyasi
  const strideSpeed = isCloseWarning ? 9.5 : 7.5;
  const stride = Math.sin(animationTimer * strideSpeed);
  monsterGroup.position.y = Math.abs(stride) * 0.06;

  if (leftLegPivot && rightLegPivot) {
    leftLegPivot.rotation.x = stride * 0.48;
    rightLegPivot.rotation.x = -stride * 0.48;
  }
  if (leftArmPivot && rightArmPivot) {
    leftArmPivot.rotation.x = -0.18 + stride * 0.26;
    rightArmPivot.rotation.x = -0.18 - stride * 0.26;
  }
  if (headPivot) {
    const twitch = isCloseWarning ? Math.sin(animationTimer * 18) * 0.06 : 0;
    headPivot.rotation.z = Math.sin(animationTimer * 4.2) * 0.14 + twitch;
  }
  if (jawPivot) {
    const jawSnap = Math.abs(Math.sin(animationTimer * (isCloseWarning ? 10 : 5)));
    jawPivot.rotation.x = 0.12 + jawSnap * 0.28;
  }
  if (chestCoreMesh && chestCoreMesh.material) {
    const heartPulse = 1 + Math.sin(animationTimer * (isCloseWarning ? 14 : 6)) * 0.12;
    chestCoreMesh.scale.setScalar(heartPulse);
    chestCoreMesh.material.emissiveIntensity = isCloseWarning ? 3.5 : 2.2;
  }
  if (monsterAuraLight) {
    const baseGlow = isCloseWarning
      ? MONSTER_CONFIG.auraAlertIntensity
      : MONSTER_CONFIG.auraBaseIntensity;
    monsterAuraLight.intensity = baseGlow + Math.sin(animationTimer * 12) * 0.7;
  }
  eyeMeshes.forEach(function (eye) {
    if (eye.material) {
      eye.material.emissiveIntensity = isCloseWarning ? 5.0 : 3.4;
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
