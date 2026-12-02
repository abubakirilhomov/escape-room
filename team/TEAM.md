# Jamoa — 3D Escape Room Sprint

## A'zolar

| Ism | Yosh | Qiziqishlari | Branch | 3D Sprint Vazifasi |
|---|---|---|---|---|
| Sarvar | 14 | IT, YouTube | `feature/3d-engine` | Three.js `PointerLockControls`, WASD yurish va collision (`src/world/scene.js`) |
| Anisaxon | 13 | Mushuklar, gullar, sayr | `feature/3d-rooms` | 4 ta 3D laboratoriya xonasi, yorug'lik va eshiklar (`src/world/rooms3d.js`) |
| Ibrohim | 15 | Futbol, PUBG | `feature/3d-interactions` | Crosshair (`+`), `Raycaster` va `E` tugmasi (`src/world/interactions.js`) |
| Abdurahmon | 13 | Futbol, PUBG | `feature/3d-props` | 3D buyumlar/mebellar (`src/world/props3d.js`) + Inventory UI (`renderInventory`) |
| Jahongir | 12 | Taekwondo, PUBG | `feature/3d-hud-minigame` | 3D HUD PointerLock boshqaruvi va rangli simlar mini-o'yini |

## Ish tartibi

1. `main` branch dan o'z branch ingni ol:
   ```bash
   git fetch origin
   git checkout feature/[seniki]
   ```
2. Faqat o'z vazifangdagi fayllarni o'zgartir
3. Har bir kichik o'zgarishdan keyin commit qil
4. Tayyor bo'lganda push qil: `git push origin feature/[seniki]`
5. Teamlead tekshiradi va `main` ga merge qiladi
