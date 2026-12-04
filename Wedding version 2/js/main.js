document.addEventListener("DOMContentLoaded", () => {
  // Ilagay dito ang iyong deployed Google Apps Script Web App URL (mula sa Code.gs)
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz8vwXlC5EBDTqxhQHHrMXSPxMWoT8lRwuFR_htaUArUHP-uuc2XJQYViwaN0elga8y/exec";

  // 0. Smart fallback resolver for Couple, Church, Reception & Dress Code images
  function resolveSmartImages() {
    const imgs = document.querySelectorAll("img[data-candidates]");
    imgs.forEach((img) => {
      const list = (img.getAttribute("data-candidates") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!list.length) return;

      let idx = 0;
      const tryNext = () => {
        idx += 1;
        if (idx < list.length) {
          img.src = list[idx];
        } else {
          img.removeEventListener("error", tryNext);
        }
      };

      img.addEventListener("error", tryNext);
      img.src = list[0];
    });
  }
  resolveSmartImages();

  // 1. Animated Corner Botanical Clusters & Floating Petals
  const floralClusterSVG = `
    <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 12 C55 45, 95 95, 118 165" stroke="#6E7C68" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M12 8 C70 25, 130 55, 185 95" stroke="#6E7C68" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M18 18 C32 82, 42 145, 35 215" stroke="#7E8D76" stroke-width="1.8" stroke-linecap="round"/>

      <ellipse cx="95" cy="78" rx="18" ry="8" transform="rotate(35 95 78)" fill="#8A9982" fill-opacity="0.78"/>
      <ellipse cx="145" cy="64" rx="19" ry="8" transform="rotate(18 145 64)" fill="#75866E" fill-opacity="0.75"/>
      <ellipse cx="52" cy="145" rx="18" ry="8" transform="rotate(68 52 145)" fill="#8A9982" fill-opacity="0.78"/>
      <ellipse cx="105" cy="135" rx="16" ry="7" transform="rotate(42 105 135)" fill="#9BA892" fill-opacity="0.75"/>
      <ellipse cx="176" cy="96" rx="15" ry="6.5" transform="rotate(24 176 96)" fill="#9BA892" fill-opacity="0.72"/>

      <g class="bloom-pulse" transform="translate(56, 56)">
        <circle cx="0" cy="0" r="34" fill="#C46A4A"/>
        <circle cx="-8" cy="-6" r="22" fill="#D57D5D"/>
        <circle cx="9" cy="6" r="20" fill="#B25537"/>
        <path d="M-16 -4 C-12 -18, 12 -18, 16 -4 C18 10, -18 10, -16 -4 Z" fill="#E39374"/>
        <path d="M-9 -2 C-6 -11, 6 -11, 9 -2 C10 6, -10 6, -9 -2 Z" fill="#9E472A"/>
        <circle cx="0" cy="0" r="5" fill="#F6CBB7"/>
      </g>

      <g class="bloom-pulse" transform="translate(124, 34)">
        <circle cx="0" cy="0" r="24" fill="#F4B89B"/>
        <circle cx="-5" cy="-4" r="15" fill="#FAD2BE"/>
        <circle cx="5" cy="4" r="14" fill="#E69E7E"/>
        <circle cx="0" cy="0" r="6" fill="#C46A4A"/>
      </g>

      <g class="bloom-pulse" transform="translate(36, 118)">
        <circle cx="0" cy="0" r="23" fill="#6D7E96"/>
        <circle cx="-5" cy="-4" r="14" fill="#8999B0"/>
        <circle cx="5" cy="4" r="13" fill="#54657D"/>
        <circle cx="0" cy="0" r="5" fill="#FCE6DA"/>
      </g>

      <g class="bloom-pulse" transform="translate(106, 108)">
        <circle cx="0" cy="-7" r="6" fill="#FFFDFB"/>
        <circle cx="7" cy="0" r="6" fill="#FFFDFB"/>
        <circle cx="0" cy="7" r="6" fill="#FFFDFB"/>
        <circle cx="-7" cy="0" r="6" fill="#FFFDFB"/>
        <circle cx="0" cy="0" r="4.5" fill="#C68E43"/>
      </g>

      <g class="bloom-pulse" transform="translate(162, 62)">
        <circle cx="0" cy="-6" r="5.5" fill="#FCE6DA"/>
        <circle cx="6" cy="0" r="5.5" fill="#FCE6DA"/>
        <circle cx="0" cy="6" r="5.5" fill="#FCE6DA"/>
        <circle cx="-6" cy="0" r="5.5" fill="#FCE6DA"/>
        <circle cx="0" cy="0" r="4" fill="#C46A4A"/>
      </g>
    </svg>
  `;

  ["floral-top-left", "floral-top-right", "floral-bottom-left", "floral-bottom-right"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = floralClusterSVG;
  });

  const petalContainer = document.getElementById("petal-container");
  if (petalContainer) {
    const petalCount = window.innerWidth < 600 ? 16 : 26;
    const terracottaPetalSVG = `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4C34 12 40 24 24 44C8 24 14 12 24 4Z" fill="#C46A4A" fill-opacity="0.62"/>
      </svg>`;
    const peachPetalSVG = `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4C34 12 40 24 24 44C8 24 14 12 24 4Z" fill="#F2AE8E" fill-opacity="0.72"/>
      </svg>`;
    const slateBlossomSVG = `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 5C32 14 36 27 24 43C12 27 16 14 24 5Z" fill="#6D7E96" fill-opacity="0.52"/>
      </svg>`;

    const svgs = [terracottaPetalSVG, peachPetalSVG, slateBlossomSVG];

    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement("span");
      petal.className = "floating-petal";
      const size = (Math.random() * 14 + 14).toFixed(0);
      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.left = `${(Math.random() * 98).toFixed(2)}%`;
      petal.style.top = `${(Math.random() * 98).toFixed(2)}%`;
      petal.style.setProperty("--dur", `${(Math.random() * 6 + 7).toFixed(1)}s`);
      petal.style.setProperty("--delay", `${(Math.random() * 5).toFixed(1)}s`);
      petal.style.setProperty("--max-op", `${(Math.random() * 0.3 + 0.35).toFixed(2)}`);
      petal.innerHTML = svgs[i % svgs.length];
      petalContainer.appendChild(petal);
    }
  }

  // 2. Wax Seal Envelope Open + Auto Background Audio + Hero Text Trigger
  const gate = document.getElementById("envelope-gate");
  const openBtn = document.getElementById("open-invitation-btn");
  const audioBar = document.getElementById("audio-bar");
  const audio = document.getElementById("bg-audio");
  const musicBtn = document.getElementById("music-toggle-btn");
  const musicStatus = document.getElementById("music-status-text");

  let userPausedMusic = false;
  let isOpeningEnvelope = false;

  const startMusic = () => {
    if (!audio || userPausedMusic) return;
    audio.play().then(() => {
      if (musicStatus) musicStatus.textContent = "Pause Music";
    }).catch(() => {
      if (musicStatus) musicStatus.textContent = "Play Music";
    });
  };

  const revealHeroTexts = () => {
    const heroTexts = document.querySelectorAll("#couple .text-reveal");
    heroTexts.forEach((el) => el.classList.add("in-view"));
  };

  if (openBtn && gate) {
    openBtn.addEventListener("click", () => {
      if (isOpeningEnvelope) return;
      isOpeningEnvelope = true;

      gate.classList.add("is-untied");

      setTimeout(() => {
        gate.classList.add("is-open");
        document.body.classList.remove("locked");
        if (audioBar) audioBar.classList.remove("hidden");
        userPausedMusic = false;
        startMusic();
        revealHeroTexts();
      }, 780);
    });
  }

  const unlockOnce = () => {
    if (gate && audio && !gate.classList.contains("is-open") && audio.paused && !userPausedMusic) {
      startMusic();
    }
  };
  document.addEventListener("pointerdown", unlockOnce, { once: true });

  if (musicBtn && audio) {
    musicBtn.addEventListener("click", () => {
      if (audio.paused) {
        userPausedMusic = false;
        audio.play().then(() => {
          if (musicStatus) musicStatus.textContent = "Pause Music";
        }).catch(() => {
          if (musicStatus) musicStatus.textContent = "Add MP3 to assets/audio";
        });
      } else {
        userPausedMusic = true;
        audio.pause();
        if (musicStatus) musicStatus.textContent = "Play Music";
      }
    });
  }

  // 3. Slideshows (Couple 4-Photo Gallery, Church & Reception)
  function createSlideshow({
    containerId,
    dotsId,
    prevId,
    nextId,
    counterId,
    intervalMs = 3800,
    autoStart = true,
  }) {
    const container = document.getElementById(containerId);
    if (!container) return { start: () => {} };

    const slides = Array.from(container.querySelectorAll(".slide"));
    const dotsEl = dotsId ? document.getElementById(dotsId) : null;
    const prevBtn = prevId ? document.getElementById(prevId) : null;
    const nextBtn = nextId ? document.getElementById(nextId) : null;
    const counterEl = counterId ? document.getElementById(counterId) : null;

    let current = 0;
    let timer = null;
    let isRunning = false;

    const dots = slides.map((_, idx) => {
      if (!dotsEl) return null;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slide-dot" + (idx === 0 ? " active" : "");
      btn.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      btn.addEventListener("click", () => {
        goTo(idx);
        restart();
      });
      dotsEl.appendChild(btn);
      return btn;
    });

    function goTo(index) {
      if (!slides.length) return;
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
      dots.forEach((dot, i) => dot && dot.classList.toggle("active", i === current));
      if (counterEl) {
        counterEl.textContent = `${current + 1} / ${slides.length}`;
      }
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function start() {
      if (isRunning || slides.length <= 1) return;
      isRunning = true;
      timer = setInterval(next, intervalMs);
    }

    function restart() {
      clearInterval(timer);
      if (isRunning) {
        timer = setInterval(next, intervalMs);
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { prev(); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { next(); restart(); });

    goTo(0);
    if (autoStart) start();

    return { start };
  }

  createSlideshow({
    containerId: "couple-slideshow",
    dotsId: "couple-dots",
    prevId: "couple-prev",
    nextId: "couple-next",
    counterId: "couple-counter",
    intervalMs: 3600,
    autoStart: true,
  });

  createSlideshow({
    containerId: "church-slideshow",
    dotsId: "church-dots",
    prevId: "church-prev",
    nextId: "church-next",
    counterId: "church-counter",
    intervalMs: 3800,
    autoStart: true,
  });

  createSlideshow({
    containerId: "reception-slideshow",
    dotsId: "reception-dots",
    prevId: "reception-prev",
    nextId: "reception-next",
    counterId: "reception-counter",
    intervalMs: 4200,
    autoStart: true,
  });

  // 4. Countdown to Tuesday, December 22, 2026 at 10:00 AM Philippine Time (UTC+8)
  const eventDate = new Date("2026-12-22T10:00:00+08:00").getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");

  function updateCountdown() {
    if (!daysEl) return;
    const now = Date.now();
    const diff = Math.max(0, eventDate - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, "0");
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 5. Staggered Scroll Reveal
  document.querySelectorAll(".section").forEach((section) => {
    const items = section.querySelectorAll(".text-reveal");
    items.forEach((item, index) => {
      if (!item.style.getPropertyValue("--stagger")) {
        item.style.setProperty("--stagger", `${Math.min(index * 0.07, 0.45)}s`);
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll(".text-reveal").forEach((el) => {
            el.classList.add("in-view");
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const textObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          textObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".text-reveal").forEach((el) => {
    if (!el.closest("#couple")) {
      textObserver.observe(el);
    }
  });

  // =========================================================================
  // 6. EXACT FULL-NAME HOUSEHOLD / GUEST LIST RSVP LOOKUP
  // =========================================================================
  const GUEST_GROUPS = [
    {
      primary: "CARLOS KEVIN B. SEDEÑO",
      allotted: 1,
      members: ["CARLOS KEVIN B. SEDEÑO"],
    },
    {
      primary: "CARLOS KENN F. SEDEÑO",
      allotted: 2,
      members: ["CARLOS KENN F. SEDEÑO", "LILIA B. SEDEÑO"],
    },
    {
      primary: "DIANA FRANCISCA S. KRISHNAMOORTHY",
      allotted: 2,
      members: ["DIANA FRANCISCA S. KRISHNAMOORTHY", "RENGARAJAN KRISHNAMOORTHY"],
    },
    {
      primary: "KARLEN S. LOZADA",
      allotted: 6,
      members: [
        "KARLEN S. LOZADA",
        "JEROME Y. LOZADA",
        "CARLOS S. JEREMY LOZADA",
        "LIL JULIBETH S. LOZADA",
        "KRISHNA JANE S. LOZADA",
        "JEROME JR S. LOZADA",
      ],
    },
    {
      primary: "DAINDY S. NAZARENO",
      allotted: 7,
      members: [
        "DAINDY S. NAZARENO",
        "ALVIN NAZARENO",
        "PERLITA NAZARENO",
        "ALBERT NAZARENO",
        "ALKENN NAZARENO",
        "LIALIE NAZARENO",
        "VIN DAINE NAZARENO",
      ],
    },
    {
      primary: "CARLOS LEANDRO IV B. SEDEÑO",
      allotted: 4,
      members: [
        "CARLOS LEANDRO IV B. SEDEÑO",
        "METHEL D. SEDEÑO",
        "CARLOS MARCELO VI D. SEDEÑO",
        "LILI BEA B. SEDEÑO",
      ],
    },
    {
      primary: "CHRISTIAN C. ATAS",
      allotted: 4,
      members: [
        "CHRISTIAN C. ATAS",
        "LILI MAEVIEN B. ATAS",
        "AALIYAH MAY B. ATAS",
        "LILMAE BEACRIS B. ATAS",
      ],
    },
    {
      primary: "FLORANTE N. DENINA",
      allotted: 5,
      members: [
        "FLORANTE N. DENINA",
        "VINA S. DENINA",
        "VERENNA FAYE DENINA",
        "KRIS TIFFANY DENINA",
        "KYLE GO",
      ],
    },
    {
      primary: "BUTCH FIGURACION",
      allotted: 2,
      members: ["BUTCH FIGURACION", "JOY FIGURACION"],
    },
    {
      primary: "IMELDA BAGNES",
      allotted: 2,
      members: ["IMELDA BAGNES", "ARCHIMEDES BAGNES"],
    },
    {
      primary: "ARNOLD ACUZAR",
      allotted: 2,
      members: ["ARNOLD ACUZAR", "GENA ACUZAR"],
    },
    { primary: "NANCY FLOREZA", allotted: 1, members: ["NANCY FLOREZA"] },
    { primary: "MELINDA BALAGAT", allotted: 1, members: ["MELINDA BALAGAT"] },
    { primary: "EDEN PESEBRE", allotted: 1, members: ["EDEN PESEBRE"] },
    { primary: "ADA BARELA", allotted: 1, members: ["ADA BARELA"] },
    {
      primary: "SIRIKIT GARGANERA",
      allotted: 2,
      members: ["SIRIKIT GARGANERA", "BONG GARGANERA"],
    },
    {
      primary: "RAMGIE REGALADO",
      allotted: 2,
      members: ["RAMGIE REGALADO", "MAYETH REGALADO"],
    },
    { primary: "JUVY ESTILLER", allotted: 1, members: ["JUVY ESTILLER"] },
    { primary: "JEFFREY RABUSA", allotted: 1, members: ["JEFFREY RABUSA"] },
    { primary: "CARLOS KURT SEDENO", allotted: 1, members: ["CARLOS KURT SEDENO"] },
    { primary: "ARNIE SERNAL", allotted: 1, members: ["ARNIE SERNAL"] },
    { primary: "JENNIFER LANZUELA", allotted: 2, members: ["JENNIFER LANZUELA"] },
    { primary: "FRANCIS GREG MARPURI", allotted: 1, members: ["FRANCIS GREG MARPURI"] },
    { primary: "MARK ADRIAN REGALA", allotted: 1, members: ["MARK ADRIAN REGALA"] },
    { primary: "DWIGHT RULL", allotted: 1, members: ["DWIGHT RULL"] },
    { primary: "GIOVANNI BARELA", allotted: 1, members: ["GIOVANNI BARELA"] },
    {
      primary: "JAY TARRIELA",
      allotted: 5,
      members: [
        "JAY TARRIELA",
        "LEY TARRIELA",
        "LOUISE TARRIELA",
        "JACOB TARRIELA",
        "LIZ TARRIELA",
      ],
    },
    { primary: "CHRISTINE BONADOR", allotted: 1, members: ["CHRISTINE BONADOR"] },
    { primary: "JAMIE FAE S. FLORES", allotted: 1, members: ["JAMIE FAE S. FLORES"] },
    { primary: "JOCELYN S. FLORES", allotted: 1, members: ["JOCELYN S. FLORES"] },
    { primary: "JONA LEE S. FLORES", allotted: 1, members: ["JONA LEE S. FLORES"] },
    { primary: "JORDIE DEN S. SEGUNDO", allotted: 1, members: ["JORDIE DEN S. SEGUNDO"] },
    {
      primary: "JESAM A. GUILET",
      allotted: 2,
      members: ["JESAM A. GUILET", "JIMARC A. GUILET"],
    },
    {
      primary: "RODOLFO FLORES",
      allotted: 2,
      members: ["RODOLFO FLORES", "JOAN FLORES"],
    },
    {
      primary: "WILFREDO GONZALES",
      allotted: 2,
      members: ["WILFREDO GONZALES", "JACQUELINE GONZALES"],
    },
    {
      primary: "AMELITO VISICO",
      allotted: 4,
      members: [
        "AMELITO VISICO",
        "LUZVIMINDA VISICO",
        "JOANA FE VISICO",
        "IRWIN VISICO",
      ],
    },
    {
      primary: "GERONIMO FLORES",
      allotted: 2,
      members: ["GERONIMO FLORES", "JAMAICA FLORES"],
    },
    {
      primary: "VANESA VILLASENOR",
      allotted: 2,
      members: ["VANESA VILLASENOR", "RAYMOND VILLASENOR"],
    },
    {
      primary: "JERILLE MAE ENTERIA",
      allotted: 2,
      members: ["JERILLE MAE ENTERIA", "PATRICK ENTERIA"],
    },
    {
      primary: "PAULINE SALVE",
      allotted: 3,
      members: ["PAULINE SALVE", "RAULSON SALVE", "RUBEN SALVE"],
    },
    {
      primary: "DIOSDADO MANDING",
      allotted: 2,
      members: ["DIOSDADO MANDING", "MISSY MANDING"],
    },
    {
      primary: "MARJORY VALDEZ",
      allotted: 2,
      members: ["MARJORY VALDEZ", "SHIRLEY VALDEZ"],
    },
    {
      primary: "ELNORA RAMIREZ",
      allotted: 2,
      members: ["ELNORA RAMIREZ", "CHERRY RAMIREZ"],
    },
    { primary: "FE DULAY", allotted: 1, members: ["FE DULAY"] },
    { primary: "ESTER DULAY", allotted: 2, members: ["ESTER DULAY"] },
    { primary: "SAMMY OSIO", allotted: 1, members: ["SAMMY OSIO"] },
    { primary: "ESTELA BADOL", allotted: 1, members: ["ESTELA BADOL"] },
    { primary: "MOSES BADOL", allotted: 1, members: ["MOSES BADOL"] },
    { primary: "MICHAEL VINCENT ABADO", allotted: 3, members: ["MICHAEL VINCENT ABADO"] },
    { primary: "DONALD SAGUID", allotted: 1, members: ["DONALD SAGUID"] },
    { primary: "ASUNCION SAGUID", allotted: 1, members: ["ASUNCION SAGUID"] },
    { primary: "ASHLEY MELECIO", allotted: 2, members: ["ASHLEY MELECIO"] },
    { primary: "LINDA PALALEO", allotted: 1, members: ["LINDA PALALEO"] },
    { primary: "BRENDA INGOSAN", allotted: 1, members: ["BRENDA INGOSAN"] },
    { primary: "JOCELYN BASILIO", allotted: 1, members: ["JOCELYN BASILIO"] },
    { primary: "MARIA OSIO", allotted: 1, members: ["MARIA OSIO"] },
    { primary: "CYNTHIA DE TORRES", allotted: 2, members: ["CYNTHIA DE TORRES"] },
    { primary: "JORDAN OSIO", allotted: 1, members: ["JORDAN OSIO"] },
    { primary: "RABERT MICHELLE MESA", allotted: 1, members: ["RABERT MICHELLE MESA"] },
    { primary: "RACHEL VERA", allotted: 4, members: ["RACHEL VERA"] },
    {
      primary: "CARLO ADRANEDA",
      allotted: 2,
      members: ["CARLO ADRANEDA", "CATE ADRANEDA"],
    },
    { primary: "WALTER OSIO", allotted: 2, members: ["WALTER OSIO"] },
    { primary: "LAD OSIO", allotted: 2, members: ["LAD OSIO"] },
    {
      primary: "LOIDA COILAN",
      allotted: 2,
      members: ["LOIDA COILAN", "ORLANDO COILAN"],
    },
    { primary: "MADELAINE DILLERA", allotted: 1, members: ["MADELAINE DILLERA"] },
    { primary: "SHEERA CALASANG", allotted: 1, members: ["SHEERA CALASANG"] },
    { primary: "KRYSTYN FERANCO", allotted: 1, members: ["KRYSTYN FERANCO"] },
    { primary: "MILDRED ALCOBA", allotted: 1, members: ["MILDRED ALCOBA"] },
    { primary: "JENIFER BALLOS", allotted: 1, members: ["JENIFER BALLOS"] },
    { primary: "ROGER SALOM", allotted: 2, members: ["ROGER SALOM"] },
    { primary: "JULIUS BULOSAN", allotted: 2, members: ["JULIUS BULOSAN"] },
    { primary: "JEABBY AARON ALCONIS", allotted: 2, members: ["JEABBY AARON ALCONIS"] },
    { primary: "JULIE GADGAD", allotted: 1, members: ["JULIE GADGAD"] },
    { primary: "NENA URBIZTONDO", allotted: 1, members: ["NENA URBIZTONDO"] },
    { primary: "JOCELYN TAGUD", allotted: 1, members: ["JOCELYN TAGUD"] },
    { primary: "FRANCIS SORIANO", allotted: 1, members: ["FRANCIS SORIANO"] },
    { primary: "RYAN ESPINO", allotted: 1, members: ["RYAN ESPINO"] },
    { primary: "MICHELLE DIMAS", allotted: 1, members: ["MICHELLE DIMAS"] },
    { primary: "FLORENCE DAO - AYEN", allotted: 2, members: ["FLORENCE DAO - AYEN"] },
    { primary: "NANCY BAYLON", allotted: 1, members: ["NANCY BAYLON"] },
    {
      primary: "JANAINE LICAYAN",
      allotted: 2,
      members: ["JANAINE LICAYAN", "GABRIEL LICAYAN"],
    },
    { primary: "CYNTHIA INGOSAN", allotted: 1, members: ["CYNTHIA INGOSAN"] },
  ];

  // Normalize text so "Sedeño" matches "Sedeno" regardless of case or extra spaces
  function normalizeName(str) {
    return (str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function findExactGuestMatch(query) {
    const norm = normalizeName(query);
    if (!norm) return null;

    for (const group of GUEST_GROUPS) {
      if (normalizeName(group.primary) === norm) {
        return {
          group,
          matchedMember: group.primary,
        };
      }
      for (const member of group.members) {
        if (normalizeName(member) === norm) {
          return {
            group,
            matchedMember: member,
          };
        }
      }
    }
    return null;
  }

  const searchInput = document.getElementById("guestSearchInput");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const householdPanel = document.getElementById("household-panel");
  const householdTitle = document.getElementById("household-title");
  const householdSeatBadge = document.getElementById("household-seat-badge");
  const liveTallyPill = document.getElementById("live-tally-pill");
  const membersListEl = document.getElementById("household-members-list");
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpStatusEl = document.getElementById("rsvp-status");
  const rsvpSubmitBtn = document.getElementById("rsvp-submit-btn");

  let selectedGroup = null;
  let memberResponses = {}; // { "NAME": "Attend" | "Decline" }

  function hideRevealedRsvp() {
    selectedGroup = null;
    memberResponses = {};
    if (householdPanel) householdPanel.classList.add("hidden");
  }

  function updateLiveTally() {
    if (!selectedGroup || !liveTallyPill) return;
    const attendingCount = Object.values(memberResponses).filter((v) => v === "Attend").length;
    liveTallyPill.textContent = `Attending: ${attendingCount}`;
  }

  function revealMatchedGroup(group, matchedMemberName) {
    selectedGroup = group;
    memberResponses = {};
    group.members.forEach((m) => {
      memberResponses[m] = "Attend";
    });

    if (rsvpStatusEl) rsvpStatusEl.textContent = "";

    const visibleMembers =
      matchedMemberName &&
      group.members.length === 1 &&
      normalizeName(matchedMemberName) !== normalizeName(group.primary)
        ? [matchedMemberName]
        : group.members;

    if (householdTitle) {
      householdTitle.textContent =
        visibleMembers.length > 1
          ? `${group.primary} & Party`
          : visibleMembers[0];
    }

    if (householdSeatBadge) {
      householdSeatBadge.textContent =
        visibleMembers.length === 1
          ? "1 Named Guest"
          : `${visibleMembers.length} Named Guests in Party`;
    }

    if (membersListEl) {
      membersListEl.innerHTML = "";
      visibleMembers.forEach((memberName, idx) => {
        const row = document.createElement("div");
        row.className = "member-rsvp-row";

        const info = document.createElement("div");
        info.className = "member-info";

        const nameSpan = document.createElement("span");
        nameSpan.className = "member-name";
        nameSpan.textContent = memberName;

        const roleSpan = document.createElement("span");
        roleSpan.className = "member-tag";
        roleSpan.textContent = idx === 0 ? "Invited Guest" : "Invited Companion";

        info.appendChild(nameSpan);
        info.appendChild(roleSpan);

        const btnGroup = document.createElement("div");
        btnGroup.className = "member-toggle-btns";

        const attendBtn = document.createElement("button");
        attendBtn.type = "button";
        attendBtn.className = "status-choice-btn attend-btn is-selected";
        attendBtn.textContent = "✓ Attend";

        const declineBtn = document.createElement("button");
        declineBtn.type = "button";
        declineBtn.className = "status-choice-btn decline-btn";
        declineBtn.textContent = "✕ Decline";

        attendBtn.addEventListener("click", () => {
          memberResponses[memberName] = "Attend";
          attendBtn.classList.add("is-selected");
          declineBtn.classList.remove("is-selected");
          updateLiveTally();
        });

        declineBtn.addEventListener("click", () => {
          memberResponses[memberName] = "Decline";
          declineBtn.classList.add("is-selected");
          attendBtn.classList.remove("is-selected");
          updateLiveTally();
        });

        btnGroup.appendChild(attendBtn);
        btnGroup.appendChild(declineBtn);

        row.appendChild(info);
        row.appendChild(btnGroup);
        membersListEl.appendChild(row);
      });
    }

    updateLiveTally();
    if (householdPanel) householdPanel.classList.remove("hidden");
  }

  function evaluateExactNameInput(rawValue) {
    const trimmed = (rawValue || "").trim();
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("hidden", !trimmed);
    }

    if (!trimmed) {
      hideRevealedRsvp();
      if (rsvpStatusEl) rsvpStatusEl.textContent = "";
      return;
    }

    const match = findExactGuestMatch(trimmed);
    if (match) {
      revealMatchedGroup(match.group, match.matchedMember);
    } else {
      hideRevealedRsvp();
      if (rsvpStatusEl) {
        rsvpStatusEl.textContent = "No exact match yet. Enter your full name as written on your invitation.";
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      evaluateExactNameInput(e.target.value);
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      clearSearchBtn.classList.add("hidden");
      hideRevealedRsvp();
      if (rsvpStatusEl) rsvpStatusEl.textContent = "";
    });
  }

  // Submit Household RSVP to Google Sheets
  if (rsvpForm) {
    rsvpForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const currentMatch = findExactGuestMatch(searchInput ? searchInput.value : "");
      if (!currentMatch || !selectedGroup) {
        hideRevealedRsvp();
        if (rsvpStatusEl) {
          rsvpStatusEl.textContent = "Please enter your exact full name as written on your invitation first.";
        }
        return;
      }

      const dietaryInput = document.getElementById("dietaryNotes");
      const notes = dietaryInput ? dietaryInput.value.trim() : "";

      const activeMembers = Object.keys(memberResponses);
      const attendingList = activeMembers.filter((m) => memberResponses[m] === "Attend");
      const declinedList = activeMembers.filter((m) => memberResponses[m] === "Decline");

      const payload = {
        event: "C & J · Carlos Kevin & Jamie Fae Wedding",
        primaryGuest: selectedGroup.primary,
        totalMembers: activeMembers.length,
        attendingCount: attendingList.length,
        declinedCount: declinedList.length,
        attendingNames: attendingList.join(", ") || "None",
        declinedNames: declinedList.join(", ") || "None",
        memberDetails: activeMembers.map((name) => ({
          name,
          status: memberResponses[name],
        })),
        notes: notes || "None",
      };

      const originalBtnText = rsvpSubmitBtn ? rsvpSubmitBtn.textContent : "SUBMIT RSVP ATTENDANCE";
      if (rsvpSubmitBtn) {
        rsvpSubmitBtn.disabled = true;
        rsvpSubmitBtn.textContent = "Recording Attendance...";
      }
      if (rsvpStatusEl) {
        rsvpStatusEl.textContent = "Saving your RSVP...";
      }

      try {
        if (!GOOGLE_SCRIPT_URL) {
          throw new Error("Please add your Google Apps Script Web App URL in js/main.js.");
        }

        const res = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => null);

        if (!res.ok || (data && data.status === "error")) {
          throw new Error((data && data.message) || "Server error while saving RSVP.");
        }

        if (rsvpStatusEl) {
          rsvpStatusEl.textContent = `Thank you! Recorded ${attendingList.length} attending and ${declinedList.length} declined.`;
        }
      } catch (err) {
        console.error("RSVP error:", err);
        if (rsvpStatusEl) {
          rsvpStatusEl.textContent =
            err.message || "Unable to send RSVP right now. Please try again shortly.";
        }
      } finally {
        if (rsvpSubmitBtn) {
          rsvpSubmitBtn.disabled = false;
          rsvpSubmitBtn.textContent = originalBtnText;
        }
      }
    });
  }
});