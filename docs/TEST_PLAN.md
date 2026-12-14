# Test Plan

Testing should be performed in the browser. The browser console should remain open during development.

## 1. Startup

- [ ] Page loads without errors.
- [ ] Initial room is Reception.
- [ ] Health starts at 100.
- [ ] Timer starts at 30:00.
- [ ] Inventory is empty.
- [ ] Game status is `playing`.

## 2. Inventory

- [ ] Access Card can be collected in Reception.
- [ ] Access Card appears in inventory.
- [ ] Access Card cannot be collected twice.
- [ ] Collected item is no longer offered as available in the room.
- [ ] Inventory is cleared on restart.

## 3. Navigation

- [ ] Research Laboratory is locked without Access Card.
- [ ] Locked message explains the missing requirement.
- [ ] Player can enter Research Laboratory after collecting Access Card.
- [ ] Player cannot jump directly to later rooms.
- [ ] Current room display updates after navigation.

## 4. Puzzles

- [ ] Empty password is rejected with a helpful message.
- [ ] Incorrect password is rejected.
- [ ] Password with extra spaces is normalized.
- [ ] Password with different letter casing is normalized.
- [ ] Correct password unlocks the research terminal.
- [ ] Solved state remains true while playing.
- [ ] Security puzzle cannot be bypassed by clicking unrelated UI.

## 5. Timer and endings

- [ ] Timer decreases once per second.
- [ ] Timer displays minutes and seconds correctly.
- [ ] Timer reaching zero causes defeat.
- [ ] Timer stops after defeat.
- [ ] Activating the exit with all requirements causes victory.
- [ ] Exit cannot be activated after the game ends.
- [ ] Restart resets room, inventory, health, timer and progress.
- [ ] Restart does not create multiple running timers.

## 6. UI and accessibility

- [ ] All actions can be activated with keyboard.
- [ ] Focus state is visible.
- [ ] Feedback is readable.
- [ ] Puzzle input has a label.
- [ ] Layout does not overflow at narrow width.
- [ ] Important information is not communicated by color alone.

## 7. Regression test

After each new stage, replay the previously completed stages. A new feature must not break item collection, navigation, puzzles or restart.

## 8. QA kuzatuvlari (`feature/3d-end-to-end-qa`)

- **Muhit cheklovi:** Ushbu kompyuterda Node.js/`npm` va `node_modules` o'rnatilmagani sababli `npm run dev` (brauzer testi) va `npm run build` bajarilmadi. Yuqoridagi brauzer checkboxlari brauzerda tekshirilgandan keyin belgilanishi uchun `[ ]` holatida qoldirildi.
- **Node simulyatsiyasi:** `src/main.js` dagi boshlash, inventar (`access_card`), xona navigatsiyasi, terminal jumboqi (`ORION` va 3 xatoda `-15 HP`), simlar mini-o'yini, g'alaba/mag'lubiyat va `restartGame()` oqimlari mock DOM muhitida tekshirildi.
- **Topilgan aniq nuqsonlar (teamlead bilan kelishish uchun):**
  1. `index.html` (`140` va `154`-qatorlar): `#sequence-puzzle`, `#sequence-title` va `#sequence-progress` ID lari HTML da ikki marta takrorlangan.
  2. `src/world/interactions.js` (`280-285`-qatorlar) va `src/world/rooms3d.js` (`351-359`-qatorlar): `reset3DInteractions()` eshik colliderini tiklaydi, ammo `obj.userData.isOpen` va `obj.position.y` ni yopiq holatga qaytarmaydi.
  3. `src/world/interactions.js` (`199-208`-qatorlar) va `src/main.js` (`687-694`-qatorlar): oldingi xonadagi obyekt/tuzoq bosilganda `inspectObject()` rad etsa ham 3D obyekt `visible = false` bo'lib yashirinib qoladi.
- **Teamlead fix:** duplikat sequence panel olib tashlandi; restart eshik mesh, animation frame va colliderni original holatga qaytaradi; `inspectObject()` rad etsa xona obyekti yashirilmaydi.
- **Local verification:** `npm run build` muvaffaqiyatli tugadi; HTML `id` larida takror qolmadi; `git diff --check` xatosiz. Bundle-size warning saqlanib qoldi.
- **Manual browser QA:** hali bajarilmagan; browser host mavjud bo'lmagani sababli brauzer checkboxlari ochiq qoldi.

## 9. Planned monster chase extension

- [ ] Monster spawns behind the player in Reception and begins moving only after the game starts.
- [ ] Monster follows the player through all four rooms without crossing walls or closed doors.
- [ ] Opening a door lets the monster continue through it.
- [ ] Monster contact within `1 m` deals `20` health once; a second hit cannot occur for `4 seconds`.
- [ ] Monster can be outrun while moving; a readable warning appears within `6 m`.
- [ ] Chase pauses while a puzzle is open and stops after victory or defeat.
- [ ] Restart returns the monster behind the starting position and clears the damage cooldown.
- [ ] No new console errors; `npm run build` passes.
- **Eslatma (`feature/monster-chase`):** `npm run build` (16 modul, xatosiz) va `rooms3d.js` + `monster3d.js` Node fizika/collider simulyatsiyasi (`3.4 m/s`, yopiq eshik to'sishi, 4 xona bo'ylab ochiq eshiklardan quvish, 6m ogohlantirish, 1m / 4s cooldown, restart) o'tdi; `chrome_devtools` MCP brauzer vositasi mavjud bo'lmagani uchun brauzer checkboxlari `[ ]` holatida qoldirildi.

## 10. Stage 11 Inspect UI manual QA

- [ ] Looking at an interactable object shows its label and distance in meters.
- [ ] A locked door shows `🔒`; an accessible door shows `🔓`.
- [ ] Interacting with a locked door does not start the opening animation.
- [ ] Interacting with an accessible door opens it and allows passage.
- [ ] Pressing `E` on an interactable object briefly pulses the crosshair.
- [ ] Rejected room-object interactions do not hide the object; restart restores doors.
- [ ] No new browser console errors.
