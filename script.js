// ====== TEKS UTAMA (OG, TIDAK DIUBAH) ======
const text = `Hai hanuy, happy new year ya…
aku harap di tahun 2026 ini kamu beneran happy, sehat, dan gembiraa HAHAHA, kesalahan aku di 2025, harap di maafkan ya… yang bikin kamu sakit hati, yang bikin kamu ilfeel mungkin? Apapun itu, maaf ya. Aku minta maaf belum bisa jadi seseorang yang nemenin kamu 24/7… aku penuh kebingungan, apa yang harus aku lakukan… aku bingung. Saking minimnya komunikasi kita, mungkin sampe kamu lupa sama cara aku bercanda, aku tau… ga semua orang bisa Nerima candaan aku, dan aku ga pernah maksa kamu untuk Nerima itu, tapi tolong…tolong banget, kalo aku nyinggung pls ingetin aku… bisa ga?
Aku minta maaf kalo kamu harus cerita sama orang lain… mungkin kamu rasa kamu gabisa cerita sama aku, tapi sadarilah, aku ga pernah nutup pintu aku nuy, never. Jadi kalo kamu mau call like those couples on tiktok, ya call ajaa, walaupun aku masih newbie di dunia per call an si hehe. U can call me anytime as long as im not busy, aku akan usahain kokk walaupun aku lagi sibukk.
Tapi sebelum melangkah lebih jauh… aku punya satu pertanyaan penting, “ini bukan kompetisi, kan?” karena aku merasa keknya kamu udah punya seseorang yg lebih deket aja, jawab yes or no aja udah cukup kok… aku gamau semuanya sia sia… kalo memang kamu udah punya seseorang yang lebih deket lets say temen lv.100, dengan berat hati aku harus relain :3
Maaf kalo kamu merasa digantung sama aku… kalo memang kamu punya pilihan yang lebih baik, ambillah demi kebaikan dirimu, tapi jangan sama cewe lagi sat…
Tapi kalo emang gaada yang lain diantara kita, mungkin gacoan after school bisa terlaksanakan aishhh, itu aja si… wyatb pokoknya yap :>`;

// tampilkan teks langsung
document.getElementById("typing-text").innerText = text;

// ====== REVEAL PERTANYAAN ======
document.getElementById("revealBtn").addEventListener("click", () => {
  document.getElementById("question").style.display = "block";
});

// ====== ELEMENT ======
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const customBtn = document.getElementById("sendCustom");
const customText = document.getElementById("customText");
const result = document.getElementById("answerResult");

// ====== SAVE FUNCTION ======
function saveAnswer(data) {
  data.time = new Date().toLocaleString();
  localStorage.setItem("nuyAnswer", JSON.stringify(data));
}

// ====== LOCK UI AFTER ANSWER ======
function lockAll() {
  if (yesBtn) yesBtn.disabled = true;
  if (noBtn) noBtn.disabled = true;
  if (customBtn) customBtn.disabled = true;
  if (customText) customText.disabled = true;
}

// ====== YES ======
if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    saveAnswer({ type: "YES" });

    result.innerHTML = `
      Terima kasih sudah jujur 🤍<br><br>
      Aku ga janji jadi sempurna,<br>
      tapi aku janji buat usaha<br>
      dan ga main-main.
    `;
    result.style.display = "block";
    lockAll();
  });
}

// ====== NO ======
if (noBtn) {
  noBtn.addEventListener("click", () => {
    saveAnswer({ type: "NO" });

    result.innerHTML = `
      Terima kasih sudah jujur 🤍<br><br>
      Aku terima jawabannya.<br>
      Semoga kamu selalu bahagia,<br>
      beneran.
    `;
    result.style.display = "block";
    lockAll();
  });
}

// ====== CUSTOM ANSWER ======
if (customBtn) {
  customBtn.addEventListener("click", () => {
    const message = customText.value.trim();

    if (!message) {
      alert("Tulis dulu jawabannya ya 🤍");
      return;
    }

    saveAnswer({
      type: "CUSTOM",
      message: message
    });

    result.innerHTML = `
      Terima kasih sudah jujur 🤍<br><br>
      Jawaban kamu sudah tersimpan.
    `;
    result.style.display = "block";
    lockAll();
  });
}

// ====== FLOATING HEARTS (AESTHETIC ONLY) ======
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "🤍";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 5 + "s";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 800);
const exportBtn = document.getElementById("exportAnswer");

if (exportBtn) {
  exportBtn.addEventListener("click", () => {
    const data = localStorage.getItem("nuyAnswer");

    if (!data) {
      alert("Belum ada jawaban yang tersimpan.");
      return;
    }

    const parsed = JSON.parse(data);

    let content = "=== JAWABAN ===\n\n";
    content += `Waktu: ${parsed.time}\n\n`;
    content += `Tipe Jawaban: ${parsed.type}\n\n`;

    if (parsed.message) {
      content += "Isi Jawaban:\n";
      content += parsed.message + "\n";
    }

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "jawaban-nuy.txt";
    a.click();

    URL.revokeObjectURL(url);
  });
}
