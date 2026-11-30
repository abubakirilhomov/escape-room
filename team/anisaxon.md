# 🌸 Anisaxon — Interaktiv Xona Obyektlari va Ovoz Effektlari (Gameplay)

> Sening `renderRoom()` va navigatsiya funksiyalaring `main` ga qo'shildi! 👏 Endi o'yinni oddiy matn + tugmalardan haqiqiy **interaktiv Escape Room** ga aylantiramiz:
> 1. Har bir xonada **bosiladigan laboratoriya obyektlari** (`🗄️ Qabul stoli`, `📋 Devor e'loni`, `🔌 Buzilgan rozetka (-10 HP tuzoq!)`, `🔬 Mikroskop`, `🩺 Medkit (+25 HP)`, `📹 Kamera monitori`).
> 2. **Web Audio API ovoz effektlari** (buyum olganda, xato bo'lganda, g'alaba qozonganda chiroyli ovozlar — kutubxonasiz!).

## 📋 Vazifa

**Branch:** `feature/interactive-rooms`

> ⚠️ **Muhim qoidalar:**
> - `index.html` fayliga **tegma**! Faqat `src/main.js` va `tasks.md` ni o'zgartir.
> - `AGENTS.md` qoidalariga rioya qil (`innerHTML` ishlatma, `textContent` va `document.createElement` ishlat, `const`/`let`, ikkitalik qo'shtirnoq `"..."`).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/interactive-rooms
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md, docs/GAME_DESIGN.md va team/anisaxon.md ni o'qi.
Biz feature/interactive-rooms branchida ishlayapmiz.
Faqat src/main.js va tasks.md ni o'zgartir (index.html ga tegma!).

Vazifa (src/main.js da):
1. items massiviga medkit obyektini qo'sh:
   { id: "medkit", name: "Medkit", description: "Birinchi yordam qutisi (+25 HP).", roomId: "research_lab" }
   Va research_lab xonasining itemIds ga "medkit" ni qo'sh.
2. playSound(type) funksiyasini yoz (Web Audio API — AudioContext yordamida, try/catch ichida):
   - "collect": yoqimli yuqori ohang (520Hz -> 780Hz)
   - "error": past ohang (180Hz)
   - "damage": ogohlantirish ohangi (140Hz sawtooth)
   - "win": g'alaba ohangi (523Hz, 659Hz, 784Hz)
3. roomObjects massivini yarat — har bir xonadagi interaktiv obyektlar:
   - reception: "🗄️ Qabul stoli" (item: "access_card"), "📋 Devor e'loni" (clue: "Eslatma: Research Lab ga kirish uchun Level 1 karta kerak."), "🔌 Buzilgan rozetka" (trap: -10 HP)
   - research_lab: "📄 Laboratoriya jurnali" (item: "research_note"), "🔬 Mikroskop stoli" (item: "override_chip"), "🩺 Apteka qutisi" (item: "medkit"), "🧪 Xavfli kolba" (trap: -15 HP)
   - security_room: "📹 Kamera monitori" (clue: "Xavfsizlik simlari tartibi: 🔵 Ko'k → 🟡 Sariq → 🔴 Qizil → 🟢 Yashil.")
4. inspectObject(objectId) funksiyasini yoz:
   - Agar object.type === "item" bo'lsa collectItem(object.itemId), playSound("collect"), renderRoom().
   - Agar object.type === "clue" bo'lsa renderFeedback("💡 " + object.message).
   - Agar object.type === "trap" bo'lsa playSound("damage"), renderFeedback("⚠️ " + object.message), agar typeof takeDamage === "function" bo'lsa takeDamage(object.damage) chaqirsin!
5. renderRoom() ni yangilab, oddiy item tugmalari o'rniga shu xonaning roomObjects larini chiroyli kartochka-tugmalar ko'rinishida chiqar (bosilganda inspectObject(obj.id) ishlasin).
6. tasks.md da Anisaxonning feature/interactive-rooms checkboxlarini [x] qil.
7. npm run build bilan tekshir va feature/interactive-rooms branchiga commit & push qil (main ga tegma!).
```

---

## ✅ Qisqa namuna: `playSound(type)` (Web Audio API)

```js
function playSound(type) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      return;
    }
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.value = 0.08;

    if (type === "collect") {
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.12);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === "damage") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === "error") {
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } else if (type === "win") {
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.12);
      osc.frequency.setValueAtTime(784, ctx.currentTime + 0.24);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    }
  } catch (error) {
    // Brauzer audio ruxsati bo'lmasa xato bermasin
  }
}
```

---

## 🧪 Tekshirish
1. `npm run dev` da o'yinni boshla.
2. Reception da `"🗄️ Qabul stoli"`, `"📋 Devor e'loni"`, `"🔌 Buzilgan rozetka"` kartochkalari chiqishi kerak.
3. `"🔌 Buzilgan rozetka"` ni bossa ovoz chiqib, Log da ogohlantirish chiqadi (`-10 HP`).
4. `"🗄️ Qabul stoli"` ni bossa `Access Card` olinadi va yoqimli ovoz eshitiladi!
5. `npm run build` xatosiz o'tsin.
6. Commit va push qil:
   ```bash
   git add src/main.js tasks.md
   git commit -m "feat: interaktiv xona obyektlari, tuzoqlar, medkit va ovoz effektlari qo'shildi"
   git push origin feature/interactive-rooms
   ```
