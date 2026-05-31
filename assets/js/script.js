/* Konfigurasi tanggal ulang tahun */
const birthDate = new Date(2003, 5, 25);
let sharedFireworks;

/* Helper selector elemen */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* Inisialisasi AOS dan animasi masuk */
function initEntranceAnimations() {
  if (window.AOS) {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 80
    });
  }

  if (window.gsap) {
    gsap.from(".mini-nav", { y: -28, opacity: 0, duration: 0.8, ease: "power3.out" });
    gsap.from(".music-toggle", { y: 28, opacity: 0, delay: 0.4, duration: 0.8, ease: "power3.out" });
    gsap.to(".doodle, .sticker", {
      y: "random(-16, 16)",
      x: "random(-8, 8)",
      rotate: "random(-5, 5)",
      duration: 3.4,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.18
    });
  }
}

/* Alur pembuka amplop sebelum masuk website utama */
function initLetterIntro() {
  const intro = $("#letterIntro");
  const mainWebsite = $("#mainWebsite");
  const openButton = $("#openLetterBtn");
  if (!intro || !mainWebsite || !openButton) return;

  document.body.classList.add("intro-active");

  function revealMainWebsite() {
    mainWebsite.classList.add("is-visible");
    mainWebsite.setAttribute("aria-hidden", "false");
    document.body.classList.remove("intro-active");
    document.body.classList.add("intro-complete");

    if (window.gsap) {
      gsap.fromTo(mainWebsite, { opacity: 0, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.95, ease: "power3.out" });
      gsap.fromTo(".mini-nav", { y: -28, opacity: 0 }, { y: 0, opacity: 1, delay: 0.18, duration: 0.7, ease: "power3.out" });
      gsap.fromTo(".hero-copy", { y: 28, opacity: 0 }, { y: 0, opacity: 1, delay: 0.28, duration: 0.8, ease: "power3.out" });
      gsap.fromTo(".hero-collage", { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, delay: 0.36, duration: 0.85, ease: "power3.out" });
    } else {
      mainWebsite.style.opacity = "1";
      mainWebsite.style.transform = "scale(1)";
    }

    if (window.AOS) {
      setTimeout(() => AOS.refreshHard(), 120);
    }
  }

  openButton.addEventListener("click", () => {
    playBackgroundMusic();
    intro.classList.add("is-opening");

    if (window.gsap) {
      gsap.to(openButton, { scale: 0.96, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" });
      gsap.to(".intro-eyebrow, .intro-copy", { y: -10, opacity: 0.35, duration: 0.65, ease: "power2.out" });
      gsap.to(intro, {
        opacity: 0,
        scale: 1.04,
        delay: 3.35,
        duration: 0.85,
        ease: "power3.inOut",
        onComplete: () => {
          intro.style.display = "none";
          revealMainWebsite();
        }
      });
    } else {
      setTimeout(() => {
        intro.style.display = "none";
        revealMainWebsite();
      }, 4200);
    }
  }, { once: true });
}

/* Perhitungan umur otomatis dan countdown */
function updateBirthdayTime() {
  const now = new Date();
  let age = now.getFullYear() - birthDate.getFullYear();
  const hasBirthdayPassed =
    now.getMonth() > birthDate.getMonth() ||
    (now.getMonth() === birthDate.getMonth() && now.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassed) {
    age -= 1;
  }

  let nextBirthday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate(), 0, 0, 0);
  if (nextBirthday <= now) {
    nextBirthday = new Date(now.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate(), 0, 0, 0);
  }

  const diff = nextBirthday - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  $("#ageNumber").textContent = String(age);
  $("#days").textContent = String(days).padStart(2, "0");
  $("#hours").textContent = String(hours).padStart(2, "0");
  $("#minutes").textContent = String(minutes).padStart(2, "0");
  $("#seconds").textContent = String(seconds).padStart(2, "0");
}

/* Confetti ketika website dibuka */
function launchOpeningConfetti() {
  if (!window.confetti) return;

  const defaults = {
    particleCount: 80,
    spread: 72,
    ticks: 260,
    scalar: 0.85,
    colors: ["#bfe5f8", "#ffffff", "#b9cdbc", "#f4b9c6", "#fff1a8"]
  };

  confetti({ ...defaults, origin: { x: 0.18, y: 0.18 } });
  confetti({ ...defaults, origin: { x: 0.82, y: 0.18 } });
}

/* Partikel hati mengambang dengan tsParticles */
async function initHeartParticles() {
  if (!window.tsParticles) return;

  await tsParticles.load("heartParticles", {
    fullScreen: { enable: false },
    detectRetina: true,
    particles: {
      number: { value: 22, density: { enable: true, area: 900 } },
      shape: {
        type: "char",
        character: [
          { value: "♡", font: "Gaegu", style: "", weight: "700" },
          { value: "✦", font: "Gaegu", style: "", weight: "700" },
          { value: "✿", font: "Gaegu", style: "", weight: "700" }
        ]
      },
      color: { value: ["#e39aad", "#8bad93", "#9bcfea"] },
      opacity: { value: { min: 0.22, max: 0.58 } },
      size: { value: { min: 12, max: 24 } },
      move: {
        enable: true,
        speed: { min: 0.35, max: 1.15 },
        direction: "top",
        outModes: { default: "out" },
        random: true
      },
      rotate: { value: { min: -12, max: 12 }, animation: { enable: true, speed: 3 } }
    },
    interactivity: {
      events: { onHover: { enable: true, mode: "repulse" } },
      modes: { repulse: { distance: 90, duration: 0.25 } }
    }
  });
}

/* Love berjatuhan yang dibuat berkala */
function spawnFallingLove() {
  const love = document.createElement("span");
  love.textContent = Math.random() > 0.45 ? "♡" : "♥";
  love.style.position = "fixed";
  love.style.left = `${Math.random() * 100}vw`;
  love.style.top = "-32px";
  love.style.color = Math.random() > 0.5 ? "#e39aad" : "#9bcfea";
  love.style.fontFamily = "Gaegu, cursive";
  love.style.fontWeight = "700";
  love.style.fontSize = `${18 + Math.random() * 18}px`;
  love.style.pointerEvents = "none";
  love.style.zIndex = "2";
  document.body.appendChild(love);

  if (window.gsap) {
    gsap.to(love, {
      y: window.innerHeight + 80,
      x: `+=${Math.random() * 120 - 60}`,
      rotate: Math.random() * 220 - 110,
      opacity: 0,
      duration: 7 + Math.random() * 3,
      ease: "none",
      onComplete: () => love.remove()
    });
  } else {
    setTimeout(() => love.remove(), 8000);
  }
}

/* Sparkle animation menggunakan canvas */
function initSparkles() {
  const canvas = $("#sparkleCanvas");
  const context = canvas.getContext("2d");
  const sparkles = Array.from({ length: 52 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.6 + Math.random() * 1.8,
    alpha: 0.15 + Math.random() * 0.55,
    speed: 0.003 + Math.random() * 0.008
  }));

  function resize() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function draw() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    sparkles.forEach((sparkle) => {
      sparkle.alpha += sparkle.speed;
      const opacity = 0.22 + Math.abs(Math.sin(sparkle.alpha)) * 0.58;
      const x = sparkle.x * window.innerWidth;
      const y = sparkle.y * window.innerHeight;

      context.save();
      context.translate(x, y);
      context.rotate(sparkle.alpha);
      context.strokeStyle = `rgba(127, 158, 136, ${opacity})`;
      context.lineWidth = 1.2;
      context.beginPath();
      context.moveTo(-sparkle.size * 4, 0);
      context.lineTo(sparkle.size * 4, 0);
      context.moveTo(0, -sparkle.size * 4);
      context.lineTo(0, sparkle.size * 4);
      context.stroke();
      context.restore();
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

/* Parallax ringan untuk elemen hero */
function initParallax() {
  const parallaxItems = $$("[data-speed]");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    parallaxItems.forEach((item) => {
      const speed = Number(item.dataset.speed);
      item.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
  }, { passive: true });
}

/* Interaksi buka kartu ulang tahun */
function initBirthdayCard() {
  const card = $("#birthdayCard");
  const openButton = $("#openCardBtn");
  let hasTypedLetter = false;

  function typeLetter() {
    if (hasTypedLetter) return;
    hasTypedLetter = true;

    const lines = $$(".letter-line");
    let lineIndex = 0;

    function typeNextLine() {
      const line = lines[lineIndex];
      if (!line) return;

      const target = line.querySelector(".typing-text");
      const text = line.dataset.text;
      let charIndex = 0;
      target.textContent = "";
      line.classList.remove("typed");

      const timer = setInterval(() => {
        target.textContent = text.slice(0, charIndex);
        charIndex += 1;

        if (charIndex > text.length) {
          clearInterval(timer);
          line.classList.add("typed");
          lineIndex += 1;
          setTimeout(typeNextLine, 210);
        }
      }, line.classList.contains("love-signature") ? 42 : 18);
    }

    setTimeout(typeNextLine, 720);
  }

  function openCard() {
    card.classList.add("open");
    document.querySelector("#card").scrollIntoView({ behavior: "smooth", block: "center" });
    typeLetter();
    playBackgroundMusic();

    if (window.gsap) {
      gsap.to(card, { rotateY: 180, duration: 1.05, ease: "power3.inOut" });
      gsap.fromTo(".script-title", { opacity: 0, y: 16 }, { opacity: 1, y: 0, delay: 0.55, duration: 0.7, ease: "power3.out" });
      gsap.fromTo(".card-love", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, delay: 0.8, duration: 0.55, stagger: 0.1, ease: "back.out(1.7)" });
    }
  }

  openButton.addEventListener("click", openCard);
  card.addEventListener("click", openCard);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCard();
    }
  });
}

/* Lightbox untuk Memory Gallery */
function initLightbox() {
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const closeButton = $("#lightboxClose");

  $$(".memory-item").forEach((item) => {
    item.addEventListener("click", () => {
      lightboxImage.src = item.dataset.src;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      lightboxImage.src = "";
    }, 220);
  }

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });
}

/* Fireworks reusable untuk tombol Celebrate dan Birthday Surprise */
function launchFireworksShow(duration = 4200) {
  if (!window.Fireworks) return;

  if (!sharedFireworks) {
    sharedFireworks = new Fireworks.default($("#fireworksMount"), {
      autoresize: true,
      opacity: 0.42,
      acceleration: 1.02,
      friction: 0.97,
      gravity: 1.2,
      particles: 68,
      traceLength: 3,
      explosion: 5,
      brightness: { min: 55, max: 88 },
      hue: { min: 185, max: 345 },
      delay: { min: 18, max: 34 },
      sound: { enabled: false }
    });
  }

  sharedFireworks.start();
  setTimeout(() => sharedFireworks.stop(), duration);
}

/* Fireworks dan confetti tombol Celebrate */
function initCelebrateButton() {
  const button = $("#celebrateBtn");

  button.addEventListener("click", () => {
    playBackgroundMusic();

    if (window.confetti) {
      confetti({
        particleCount: 170,
        spread: 95,
        origin: { y: 0.68 },
        colors: ["#bfe5f8", "#ffffff", "#b9cdbc", "#f4b9c6", "#fff1a8"]
      });
    }

    launchFireworksShow();
  });
}

/* Interaksi Birthday Surprise dengan kucing */
function initBirthdaySurprise() {
  const catButton = $("#birthdayCatBtn");
  const toast = $("#surpriseToast");
  let lastSparkleAt = 0;
  if (!catButton || !toast) return;

  function createCatSparkle(event) {
    const now = Date.now();
    if (now - lastSparkleAt < 90) return;
    lastSparkleAt = now;

    const sparkle = document.createElement("span");
    sparkle.className = "cat-sparkle";
    sparkle.textContent = Math.random() > 0.45 ? "✨" : "✦";
    sparkle.style.left = `${event.clientX + (Math.random() * 34 - 17)}px`;
    sparkle.style.top = `${event.clientY + (Math.random() * 34 - 17)}px`;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 900);
  }

  catButton.addEventListener("mousemove", createCatSparkle);

  catButton.addEventListener("click", () => {
    if (window.confetti) {
      confetti({
        particleCount: 120,
        spread: 85,
        startVelocity: 34,
        origin: { y: 0.56 },
        scalar: 0.82,
        colors: ["#8FC5FF", "#6FAFEF", "#ffffff", "#f4b9c6", "#b9cdbc"]
      });
      confetti({
        particleCount: 70,
        spread: 120,
        startVelocity: 24,
        origin: { x: 0.5, y: 0.72 },
        scalar: 0.62,
        colors: ["#8FC5FF", "#ffffff", "#f4b9c6"]
      });
    }

    launchFireworksShow(3600);
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");

    if (window.gsap) {
      gsap.fromTo(catButton, { scale: 0.96 }, { scale: 1.09, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" });
    }
  });
}

/* Kontrol play dan pause musik Monokrom */
async function playBackgroundMusic() {
  const audio = $("#bgMusic");
  const button = $("#musicToggle");
  if (!audio || !button) return;

  const label = button.querySelector(".music-label");
  const icon = button.querySelector(".music-icon");

  if (!audio.paused) return;

  try {
    audio.muted = false;
    await audio.play();
    button.classList.add("playing");
    label.textContent = "Monokrom - Tulus";
    icon.textContent = "🎶";
    button.setAttribute("aria-label", "Pause Monokrom - Tulus");
  } catch (error) {
    if (error.name !== "NotAllowedError") {
      console.warn("monokrom.mp3 not found");
    }
  }
}

function pauseBackgroundMusic() {
  const audio = $("#bgMusic");
  const button = $("#musicToggle");
  if (!audio || !button) return;

  const label = button.querySelector(".music-label");
  const icon = button.querySelector(".music-icon");

  audio.pause();
  button.classList.remove("playing");
  label.textContent = "Play Music";
  icon.textContent = "🎵";
  button.setAttribute("aria-label", "Play birthday music");
}

function initMusic() {
  const audio = $("#bgMusic");
  const button = $("#musicToggle");
  if (!audio || !button) return;

  audio.volume = 0.72;
  audio.muted = false;

  audio.addEventListener("error", () => {
    console.warn("monokrom.mp3 not found");
  });

  audio.addEventListener("pause", () => {
    if (!audio.ended) {
      button.classList.remove("playing");
      button.querySelector(".music-label").textContent = "Play Music";
      button.querySelector(".music-icon").textContent = "🎵";
    }
  });

  button.addEventListener("click", async () => {
    if (audio.paused) {
      await playBackgroundMusic();
    } else {
      pauseBackgroundMusic();
    }
  });

  const messageButton = $("#bukaPesanBtn");
  if (messageButton) {
    messageButton.addEventListener("click", () => {
      playBackgroundMusic();
    });
  }
}

/* Bootstrapping semua fitur */
document.addEventListener("DOMContentLoaded", () => {
  initEntranceAnimations();
  updateBirthdayTime();
  setInterval(updateBirthdayTime, 1000);
  launchOpeningConfetti();
  initHeartParticles();
  initSparkles();
  initParallax();
  initBirthdayCard();
  initLightbox();
  initCelebrateButton();
  initBirthdaySurprise();
  initMusic();
  initLetterIntro();
  setInterval(spawnFallingLove, 1200);
});
