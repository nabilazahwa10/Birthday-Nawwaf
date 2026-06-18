// ============================================
// GANTI PASSWORD DI SINI (format: tanggal bulan tahun, 6 digit)
// Contoh: lahir 19 Juni 2006 -> "190606"
// ============================================
const PASSWORD = "190606";

let entered = "";

// ============================================
// NAVIGASI ANTAR HALAMAN
// ============================================
function goToPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (pageId === "page-1") {
    spawnHearts();
  }
}

// ============================================
// LOGIC NUMPAD PASSWORD
// ============================================
function pressNum(num) {
  if (entered.length >= 6) return;

  entered += num;
  updateDots();
  document.getElementById("error-msg").textContent = "\u00A0";

  if (entered.length === 6) {
    setTimeout(checkPassword, 250);
  }
}

function deleteLast() {
  entered = entered.slice(0, -1);
  updateDots();
  document.getElementById("error-msg").textContent = "\u00A0";
}

function updateDots() {
  for (let i = 0; i < 6; i++) {
    const dot = document.getElementById("d" + i);
    if (dot) dot.classList.toggle("filled", i < entered.length);
  }
}

function checkPassword() {
  if (entered === PASSWORD) {
    goToPage("page-1");
  } else {
    document.getElementById("error-msg").textContent = "hmm, coba lagi ya sayang~ 🥺";
    entered = "";
    updateDots();
  }
}

// ============================================
// EFEK HATI MELAYANG
// ============================================
function spawnHearts() {
  const container = document.getElementById("hearts-container");
  if (!container) return;

  const emojis = ["🤍", "💙", "✦", "✨", "💎"];

  for (let i = 0; i < 14; i++) {
    setTimeout(() => {
      const h = document.createElement("div");
      h.className = "heart";
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      h.style.left = Math.random() * 100 + "vw";
      h.style.fontSize = 14 + Math.random() * 14 + "px";
      h.style.animationDuration = 4 + Math.random() * 4 + "s";
      h.style.animationDelay = Math.random() * 2 + "s";
      container.appendChild(h);
      setTimeout(() => h.remove(), 9000);
    }, i * 180);
  }
}

// ============================================
// TOMBOL SURPRISE DI HALAMAN TERAKHIR
// ============================================
function celebrate() {
  // spawn hati 3x berturut-turut
  for (let i = 0; i < 3; i++) {
    setTimeout(() => spawnHearts(), i * 400);
  }

  // ganti teks tombol
  const btn = document.querySelector("#page-7 .btn-primary");
  if (btn) {
    btn.textContent = "🎉 happy 20th, Muhammad Nawwaf Arib Purba! 🎉";
    setTimeout(() => {
      btn.textContent = "tap for a surprise 🎉";
    }, 3000);
  }

  // spawn 30 emoji love melayang besar-besar
  const container = document.getElementById("hearts-container");
  if (!container) return;

  const loveEmojis = ["🤍", "💙", "🫧", "✨", "💎", "🤍", "💙"];

  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      el.className = "heart";
      el.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
      el.style.left = Math.random() * 100 + "vw";
      el.style.fontSize = 20 + Math.random() * 30 + "px";
      el.style.animationDuration = 3 + Math.random() * 3 + "s";
      el.style.animationDelay = "0s";
      el.style.opacity = "1";
      container.appendChild(el);
      setTimeout(() => el.remove(), 6000);
    }, i * 80);
  }
}

// ============================================
// MUAT FOTO DARI FOLDER /photos OTOMATIS
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-photo]").forEach((el) => {
    const src = el.getAttribute("data-photo");
    const img = new Image();
    img.onload = () => {
      el.style.backgroundImage = `url('${src}')`;
      el.classList.remove("ph-empty");
    };
    img.onerror = () => {
      // foto belum ada, biarkan placeholder tampil
    };
    img.src = src;
  });
});