# 🌸 Anisaxon — Ovozni Boshqarish Tugmasi (Sound Toggle — Stage 8)

> Sening interaktiv xona obyektlaring va Web Audio ovoz effektlaring `main` ga qo'shildi! 👏 Endi o'yinchi xohlasa ovozni o'chirib-yoqa olishi uchun **Sound Toggle** tugmasini qo'shamiz (`docs/ROADMAP.md` Stage 8).

## 📋 Vazifa

**Branch:** `feature/sound-toggle`

> ⚠️ **Muhim qoidalar:**
> - `index.html` fayliga **tegma**! Tugmani `src/main.js` orqali `#feedback-panel` ichiga qo'shamiz, shunda boshqalar bilan merge conflict chiqmaydi.
> - `AGENTS.md` qoidalariga rioya qil (`const`/`let`, ikkitalik qo'shtirnoq `"..."`, `textContent` ishlat, inline JS yo'q).

Avval yangi branchga o't:
```bash
git fetch origin
git checkout feature/sound-toggle
```

---

## 🤖 AI Agent uchun tayyor instruksiya (Prompt)

Agar AI agent ishlatsang, unga quyidagi xabarni ber:

```text
AGENTS.md va team/anisaxon.md ni o'qi.
Biz feature/sound-toggle branchida ishlayapmiz.
Faqat src/main.js va tasks.md ni o'zgartir (index.html ga tegma!).

Vazifa (src/main.js da):
1. let isSoundEnabled = true; holat o'zgaruvchisini qo'sh.
2. playSound(type) funksiyasining eng boshiga tekshiruv qo'sh:
   if (!isSoundEnabled) { return; }
3. renderSoundToggle() funksiyasini yoz:
   - #sound-toggle-btn tugmasini top; agar hali yaratilmagan bo'lsa, document.createElement("button") bilan yaratib, #feedback-panel ning oxiriga (appendChild) qo'shsin va click listenerda toggleSound() ni chaqirsin.
   - Tugma matni: isSoundEnabled bo'lsa "🔊 Ovoz: Yoqilgan", aks holda "🔇 Ovoz: O'chirilgan".
   - Tailwind klasslari: mt-3 w-full text-xs font-semibold py-2 px-3 rounded-lg border border-gray-700 bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer.
4. toggleSound() funksiyasini yoz:
   - isSoundEnabled = !isSoundEnabled;
   - renderSoundToggle();
   - Agar isSoundEnabled bo'lsa playSound("collect") va renderFeedback("🔊 Ovoz effektlari yoqildi."), aks holda renderFeedback("🔇 Ovoz effektlari o'chirildi.").
5. initializeGame() ichida renderSoundToggle() ni chaqir.
6. tasks.md da Anisaxonning Stage 8 (Sound toggle) checkboxini [x] qil.
7. npm run build bilan tekshir va feature/sound-toggle branchiga commit & push qil (main ga tegma!).
```

---

## 🧪 Tekshirish
1. `npm run dev` da o'yinni och → **Log** paneli ostida `"🔊 Ovoz: Yoqilgan"` tugmasi ko'rinadi.
2. Tugmani bos → `"🔇 Ovoz: O'chirilgan"` ga o'zgaradi va buyum/tuzoq bosilganda ovoz chiqmaydi.
3. Yana bos → `"🔊 Ovoz: Yoqilgan"` ga qaytadi va ovoz ishlaydi!
4. `npm run build` xatosiz o'tsin.
5. Commit va push qil:
   ```bash
   git add src/main.js tasks.md
   git commit -m "Stage 8: ovozni o'chirib-yoqish tugmasi (sound toggle) qo'shildi"
   git push origin feature/sound-toggle
   ```
