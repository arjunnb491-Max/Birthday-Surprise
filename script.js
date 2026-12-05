/* ============================================================
   EDITABLE BIRTHDAY CONFIG
   Change her name, letter text, photo paths, and button labels here!
   ============================================================ */

const HER_NAME = "Mithu";

const PHOTO_PATHS = {
  photo1: "images/img2.jpg", // Screen 5: Your Beautiful Smile
  photo2: "images/photo2.jpg", // Screen 6: Full-length polaroid
  photo3: "images/photo3.jpg", // Screen 7: Happy Birthday floral frame
};

const LETTER_TEXT = [
  `Dear ${HER_NAME},`,
  "Happy 19th Birthday to one of the sweetest souls!",
  "Since 2007, you have made the world a brighter, warmer place.",
  "Your smile, your laugh, and your kindness mean more than words can say.",
  "Wishing you a year full of love, joy, and everything you dream of.",
  "Always stay as amazing as you are! 💗",
];

const BUTTON_LABELS = {
  openGift: "Click To Open",
  ready1: "Yes",
  ready2: "Of Course",
  ready3: "Definetly",
  like1: "VERY",
  like2: "A LOTT",
  like3: "INFINITE",
  knowMost: "Click to know!",
  smileNext: "Next",
  clickMe: "click me",
  letterNext: "Next",
  signatureBtn: "With Love",
};

/* ============================================================
   CUTE WHITE-OUTLINED CAT STICKER FALLBACKS
   If /stickers/cat1.png ... cat9.png are missing, these SVG cutouts
   render automatically so nothing ever looks broken.
   ============================================================ */
function makeCatStickerSvg(type) {
  const presets = {
    cat1: { fur: "#F7D9B4", extra: `<rect x="34" y="54" width="24" height="14" rx="4" fill="#222"/><rect x="64" y="54" width="24" height="14" rx="4" fill="#222"/><line x1="58" y1="59" x2="64" y2="59" stroke="#222" stroke-width="3"/>` }, // Sunglasses
    cat2: { fur: "#FFFDF9", extra: `<circle cx="88" cy="36" r="8" fill="#FFA0A8"/><circle cx="76" cy="34" r="6" fill="#FF758F"/><path d="M90 95 L96 72 M84 95 L82 74" stroke="#5A9E4B" stroke-width="3"/><circle cx="96" cy="68" r="7" fill="#FF8FA3"/><circle cx="82" cy="70" r="7" fill="#FFA0A8"/>` }, // Pink bow + tulips
    cat3: { fur: "#F5E6D3", extra: `<path d="M36 42 Q60 22 84 42 Z" fill="#8C1D2D"/><rect x="68" y="34" width="24" height="7" rx="3" fill="#8C1D2D"/><text x="86" y="28" font-size="18">⭐</text>` }, // Maroon cap + star
    cat4: { fur: "#FFF8F0", extra: `<circle cx="38" cy="74" r="8" fill="#FFA0A8" opacity="0.75"/><circle cx="84" cy="74" r="8" fill="#FFA0A8" opacity="0.75"/>` }, // Blushing cheeks
    cat5: { fur: "#FDE2B8", extra: `<text x="48" y="102" font-size="22">❤️</text>` }, // Paw heart
    cat6: { fur: "#FFF5F7", extra: `<text x="26" y="38" font-size="16">🎀</text><text x="78" y="38" font-size="16">🎀</text><circle cx="40" cy="72" r="7" fill="#FFA0A8" opacity="0.7"/><circle cx="82" cy="72" r="7" fill="#FFA0A8" opacity="0.7"/>` }, // Blushing + bows
    cat7: { fur: "#F7A654", extra: `<circle cx="45" cy="60" r="7" fill="#222"/><circle cx="75" cy="60" r="7" fill="#222"/><circle cx="47" cy="58" r="2.5" fill="#fff"/><circle cx="77" cy="58" r="2.5" fill="#fff"/>` }, // Wide-eyed orange kitten
    cat8: { fur: "#F49A42", extra: `<path d="M36 50 L52 55 M84 50 L68 55" stroke="#4A1C1C" stroke-width="3.5" stroke-linecap="round"/><text x="86" y="92" font-size="22">👉</text>` }, // Grumpy orange + pointing
    cat9: { fur: "#FFF9F2", extra: `<polygon points="60,8 44,36 76,36" fill="#FFA0A8" stroke="#A62626" stroke-width="2"/><circle cx="60" cy="8" r="4" fill="#FFE066"/><text x="16" y="98" font-size="22">🎂</text><text x="82" y="98" font-size="22">🌷</text>` }, // Party hat + cake + tulips
  };

  const cfg = presets[type] || presets.cat1;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round" fill="none">
        <polygon points="30,44 38,18 54,36"/>
        <polygon points="90,44 82,18 66,36"/>
        <circle cx="60" cy="66" r="34"/>
      </g>
      <polygon points="30,44 38,18 54,36" fill="${cfg.fur}" stroke="#4A1C1C" stroke-width="2.5"/>
      <polygon points="90,44 82,18 66,36" fill="${cfg.fur}" stroke="#4A1C1C" stroke-width="2.5"/>
      <circle cx="60" cy="66" r="34" fill="${cfg.fur}" stroke="#4A1C1C" stroke-width="2.5"/>
      <circle cx="46" cy="61" r="4.2" fill="#3A1D1D"/>
      <circle cx="74" cy="61" r="4.2" fill="#3A1D1D"/>
      <polygon points="57,69 63,69 60,73" fill="#FF758F"/>
      <path d="M52 76 Q60 82 68 76" fill="none" stroke="#4A1C1C" stroke-width="2.5" stroke-linecap="round"/>
      ${cfg.extra}
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* ============================================================
   GLOBAL SCREEN TRANSITION FUNCTION
   ============================================================ */
let currentScreen = 1;

function showScreen(n) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach((sec) => {
    const num = Number(sec.dataset.screen);
    if (num === n) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });
  currentScreen = n;

  // Launch confetti & floating hearts when entering final screen
  if (n === 7) {
    launchCelebration();
  }
}

/* ============================================================
   CONFETTI & FLOATING HEARTS
   ============================================================ */
function launchCelebration(count = 40) {
  const layer = document.getElementById("confettiLayer");
  const pieces = ["❤️", "💖", "💗", "✨", "🌸", "🎉", "🎀"];

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "confetti-piece";
    el.textContent = pieces[i % pieces.length];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${16 + Math.random() * 14}px`;
    el.style.setProperty("--fall-time", `${2.4 + Math.random() * 2}s`);
    el.style.setProperty("--sway", `${(Math.random() - 0.5) * 120}px`);
    el.style.animationDelay = `${Math.random() * 0.6}s`;
    layer.appendChild(el);

    setTimeout(() => el.remove(), 5000);
  }
}

/* ============================================================
   SUBTLE CLICK SOUND (Web Audio API, no extra file needed)
   ============================================================ */
function playSoftClick() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(580, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.07);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  } catch {
    // Ignore if audio context is blocked
  }
}

/* ============================================================
   INITIALIZATION
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Apply editable names, photos & button labels
  const welcomeTitle = document.getElementById("welcomeTitle");
  welcomeTitle.textContent = `Hello ${HER_NAME}!`;
  document.title = `Happy Birthday, ${HER_NAME}! 💗`;

  const p1 = document.getElementById("photo1Img");
  const p2 = document.getElementById("photo2Img");
  const p3 = document.getElementById("photo3Img");
  p1.src = PHOTO_PATHS.photo1;
  p2.src = PHOTO_PATHS.photo2;
  p3.src = PHOTO_PATHS.photo3;

  // Photo fallback if any file is missing
  [p1, p2, p3].forEach((img) => {
    img.addEventListener("error", () => {
      img.src = makeCatStickerSvg("cat5");
    });
  });

  // Apply button labels from config
  document.querySelectorAll("[data-btn-label]").forEach((el) => {
    const key = el.getAttribute("data-btn-label");
    if (BUTTON_LABELS[key]) {
      el.textContent = BUTTON_LABELS[key];
    }
  });

  // 2. Apply cute cat sticker fallbacks if /stickers/*.png isn't present
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      img.src = makeCatStickerSvg(img.dataset.fallback);
    }, { once: true });
  });

  // 3. Screen 1: Gift box open animation -> Screen 2
  const openGiftBtn = document.getElementById("openGiftBtn");
  const welcomeGift = document.getElementById("welcomeGift");

  openGiftBtn.addEventListener("click", () => {
    playSoftClick();
    welcomeGift.classList.add("shake-open");
    launchCelebration(24);
    setTimeout(() => {
      showScreen(2);
    }, 620);
  });

  // 4. Generic navigation buttons (.go-next)
  document.querySelectorAll(".go-next").forEach((btn) => {
    btn.addEventListener("click", () => {
      playSoftClick();
      const target = Number(btn.dataset.next);
      showScreen(target);
    });
  });

  // 5. Screen 6: Populate and reveal letter line by line
  const letterLinesEl = document.getElementById("letterLines");
  const parchmentPaper = document.getElementById("parchmentPaper");
  const revealLetterBtn = document.getElementById("revealLetterBtn");
  const letterNextBtn = document.getElementById("letterNextBtn");
  let letterRevealed = false;

  LETTER_TEXT.forEach((lineText) => {
    const p = document.createElement("p");
    p.className = "letter-line";
    p.textContent = lineText;
    letterLinesEl.appendChild(p);
  });

  revealLetterBtn.addEventListener("click", () => {
    playSoftClick();
    if (letterRevealed) return;
    letterRevealed = true;
    parchmentPaper.classList.add("revealed");

    const lines = letterLinesEl.querySelectorAll(".letter-line");
    lines.forEach((line, idx) => {
      setTimeout(() => {
        line.classList.add("show");
      }, 280 + idx * 240);
    });

    setTimeout(() => {
      letterNextBtn.classList.add("visible");
    }, 450 + lines.length * 240);
  });

  // 6. Screen 7: "With Love" button -> Apple-style "By Adhil" animation
  const signatureBtn = document.getElementById("signatureBtn");
  const adhilOverlay = document.getElementById("adhilOverlay");
  const replayBtn = document.getElementById("replayBtn");

  signatureBtn.addEventListener("click", () => {
    playSoftClick();
    adhilOverlay.classList.add("show");
    adhilOverlay.setAttribute("aria-hidden", "false");
    launchCelebration(28);
  });

  // Replay inside overlay -> back to Screen 1 & reset state
  replayBtn.addEventListener("click", () => {
    playSoftClick();
    adhilOverlay.classList.remove("show");
    adhilOverlay.setAttribute("aria-hidden", "true");
    welcomeGift.classList.remove("shake-open");
    letterRevealed = false;
    parchmentPaper.classList.remove("revealed");
    letterNextBtn.classList.remove("visible");
    letterLinesEl.querySelectorAll(".letter-line").forEach((l) => l.classList.remove("show"));
    showScreen(1);
  });

  // 7. Optional background music toggle (off by default)
  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  const musicText = document.getElementById("musicText");
  let musicPlaying = false;

  musicToggle.addEventListener("click", async () => {
    if (!musicPlaying) {
      try {
        await bgMusic.play();
        musicPlaying = true;
        musicToggle.classList.add("playing");
        musicText.textContent = "Music: On";
      } catch {
        musicText.textContent = "Add audio/song.mp3";
        setTimeout(() => {
          musicText.textContent = "Music: Off";
        }, 2000);
      }
    } else {
      bgMusic.pause();
      musicPlaying = false;
      musicToggle.classList.remove("playing");
      musicText.textContent = "Music: Off";
    }
  });
});
