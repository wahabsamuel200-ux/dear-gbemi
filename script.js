
document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  const countdown = $("countdown");
  const enterButton = $("enterButton");

  const happy = $("happy");
  const birthday = $("birthday");
  const gbemi = $("gbemi");

  const screens = document.querySelectorAll(".screen");

  // =====================================
  // SCREEN NAVIGATION
  // =====================================

  function showScreen(id) {
    screens.forEach(screen => screen.classList.remove("active"));

    const target = $(id);
    if (target) target.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =====================================
  // BACKGROUND MUSIC
  // =====================================

  const backgroundMusic = $("backgroundMusic");
  const musicButton = $("musicButton");

  if (backgroundMusic) {
    backgroundMusic.volume = 0.45;
  }

  function updateMusicButton() {
    if (!musicButton || !backgroundMusic) return;

    const playing = !backgroundMusic.paused;

    musicButton.classList.toggle("playing", playing);
    musicButton.setAttribute(
      "aria-label",
      playing ? "Pause music" : "Play music"
    );

    const icon = musicButton.querySelector("span");

    if (icon) {
      icon.textContent = playing ? "♫" : "♪";
    }
  }

  function startMusic() {
    if (!backgroundMusic) return;

    backgroundMusic.play()
      .then(updateMusicButton)
      .catch(error => {
        console.log("Music could not start:", error);
        updateMusicButton();
      });
  }

  musicButton?.addEventListener("click", () => {
    if (!backgroundMusic) return;

    if (backgroundMusic.paused) {
      startMusic();
    } else {
      backgroundMusic.pause();
      updateMusicButton();
    }
  });

  backgroundMusic?.addEventListener("play", updateMusicButton);
  backgroundMusic?.addEventListener("pause", updateMusicButton);

  // =====================================
  // CINEMATIC COUNTDOWN
  // =====================================

  const sequence = ["1", "2", "3", "HAPPY", "BIRTHDAY", "GBEMISOLA"];
  let index = 0;
  let countdownTimer;

  function playSequence() {
    if (!countdown || !enterButton) return;

    if (index >= sequence.length) {
      enterButton.disabled = false;
      enterButton.classList.add("ready");
      return;
    }

    countdown.textContent = sequence[index];

    [happy, birthday, gbemi].forEach(el => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
    });

    if (index >= 3 && happy) {
      happy.style.opacity = "1";
      happy.style.transform = "translateY(0)";
    }

    if (index >= 4 && birthday) {
      birthday.style.opacity = "1";
      birthday.style.transform = "translateY(0)";
    }

    if (index >= 5 && gbemi) {
      gbemi.style.opacity = "1";
      gbemi.style.transform = "translateY(0)";
    }

    index++;

    countdownTimer = setTimeout(
      playSequence,
      index <= 3 ? 1000 : 1300
    );
  }

  countdownTimer = setTimeout(playSequence, 500);

  // =====================================
  // NAVIGATION
  // =====================================

  $("enterButton")?.addEventListener("click", () => {
    startMusic();
    showScreen("welcome");
  });

  $("birthdayButton")?.addEventListener("click", () => showScreen("celebration"));

  $("memoriesButton")?.addEventListener("click", () => showScreen("memories"));

  $("letterButton")?.addEventListener("click", () => showScreen("letter"));

  $("openLetter")?.addEventListener("click", () => {
    $("envelope")?.classList.add("open");

    setTimeout(() => {
      $("letterText")?.classList.remove("hidden");
      $("nextButton")?.classList.remove("hidden");
    }, 1000);
  });

  $("nextButton")?.addEventListener("click", () => showScreen("final"));

  $("restartButton")?.addEventListener("click", () => {
    clearTimeout(countdownTimer);

    showScreen("opening");
    index = 0;

    if (enterButton) {
      enterButton.disabled = true;
      enterButton.classList.remove("ready");
    }

    playSequence();
  });

  // =====================================
  // FIVE HIDDEN SECRETS
  // =====================================

  const secretButtons = document.querySelectorAll(".secret-item");
  const secretCount = $("secretCount");
  const secretMessage = $("secretMessage");
  const secretMessageText = $("secretMessageText");
  const closeSecret = $("closeSecret");

  const secretMessages = [
    "A little reminder: your smile has a way of making an ordinary day feel special. ❤️",

    "May this new chapter bring you peace, happiness, answered prayers and everything your heart quietly hopes for. ✨",

    "Like a flower, may you keep growing, blooming and becoming an even more beautiful version of yourself. 🌹",

    "Here's your little treasure: never forget that you are worthy of kindness, genuine happiness and beautiful things. 💛",

    "And finally... I'm genuinely glad our paths crossed. I hope life gives you countless reasons to smile. Happy Birthday, Gbemi. ❤️"
  ];

  const discoveredSecrets = new Set();

  secretButtons.forEach(button => {
    button.addEventListener("click", () => {
      const secretIndex = Number(button.dataset.secret);

      if (
        !Number.isInteger(secretIndex) ||
        secretIndex < 0 ||
        secretIndex >= secretMessages.length
      ) return;

      if (secretMessageText) {
        secretMessageText.textContent = secretMessages[secretIndex];
      }

      secretMessage?.classList.remove("hidden");

      if (!discoveredSecrets.has(secretIndex)) {
        discoveredSecrets.add(secretIndex);
        button.classList.add("discovered");

        if (secretCount) {
          secretCount.textContent = discoveredSecrets.size;
        }
      }
    });
  });

  closeSecret?.addEventListener("click", () => {
    secretMessage?.classList.add("hidden");
  });

  // =====================================
  // SEVEN-PHOTO 3D CAROUSEL
  // =====================================

  const gallery = $("memoryCarousel");

  const galleryCards = gallery
    ? Array.from(gallery.querySelectorAll(".carousel-card"))
    : [];

  const previous = $("carouselPrevious");
  const next = $("carouselNext");
  const indicator = $("carouselIndicator");

  const dots = Array.from(document.querySelectorAll(".carousel-dot"));

  let currentPhoto = 0;

  const positions = [
    "active",
    "right-one",
    "right-two",
    "hidden-right",
    "hidden-left",
    "left-two",
    "left-one"
  ];

  function updateGallery() {
    if (!galleryCards.length) return;

    galleryCards.forEach((card, i) => {
      const offset =
        (i - currentPhoto + galleryCards.length) % galleryCards.length;

      card.classList.remove(
        "active",
        "left-one",
        "right-one",
        "left-two",
        "right-two",
        "hidden-left",
        "hidden-right"
      );

      card.classList.add(positions[offset] || "hidden-right");

      card.style.display = "block";
      card.style.pointerEvents = offset === 0 ? "auto" : "none";
    });

    if (indicator) {
      indicator.textContent =
        `${currentPhoto + 1} / ${galleryCards.length}`;
    }

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentPhoto);
    });
  }

  function changePhoto(direction) {
    if (!galleryCards.length) return;

    currentPhoto =
      (currentPhoto + direction + galleryCards.length) % galleryCards.length;

    updateGallery();
  }

  previous?.addEventListener("click", () => changePhoto(-1));
  next?.addEventListener("click", () => changePhoto(1));

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      currentPhoto = i;
      updateGallery();
    });
  });

  // SWIPE SUPPORT

  let touchStartX = 0;

  gallery?.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  gallery?.addEventListener("touchend", event => {
    const difference =
      event.changedTouches[0].screenX - touchStartX;

    if (difference < -40) changePhoto(1);
    if (difference > 40) changePhoto(-1);
  }, { passive: true });

  updateGallery();

  // =====================================
  // THREE-PAGE PHOTO BOOK
  // =====================================

  const photoBook = $("photoBook");

  const bookPages = Array.from(
    document.querySelectorAll(".book-page")
  );

  const openBookButton = $("openBook");
  const previousPage = $("previousPage");
  const nextPage = $("nextPage");
  const pageIndicator = $("pageIndicator");

  let bookPageIndex = 0;

  const bookPhotos = [
    "photos/gbemi-01.jpg",
    "photos/gbemi-02.jpg",
    "photos/gbemi-03.jpg"
  ];

  bookPages.forEach((page, i) => {
    const placeholder = page.querySelector(".page-photo-placeholder");
    const photo = bookPhotos[i];

    if (!placeholder || !photo) return;

    const img = document.createElement("img");
    img.src = photo;
    img.alt = `Gbemi memory ${i + 1}`;

    placeholder.replaceChildren(img);
  });

  function updateBookPage() {
    bookPages.forEach((page, i) => {
      page.classList.toggle("active-page", i === bookPageIndex);
    });

    if (pageIndicator) {
      pageIndicator.textContent =
        `${bookPageIndex + 1} / ${bookPages.length}`;
    }

    if (previousPage) {
      previousPage.disabled = bookPageIndex === 0;
    }

    if (nextPage) {
      nextPage.disabled = bookPageIndex === bookPages.length - 1;
    }
  }

  openBookButton?.addEventListener("click", () => {
    photoBook?.classList.add("book-open");
  });

  previousPage?.addEventListener("click", () => {
    if (bookPageIndex > 0) {
      bookPageIndex--;
      updateBookPage();
    }
  });

  nextPage?.addEventListener("click", () => {
    if (bookPageIndex < bookPages.length - 1) {
      bookPageIndex++;
      updateBookPage();
    }
  });

  updateBookPage();

  // =====================================
  // FLOATING PARTICLES
  // =====================================

  const particles = $("particles");
  const symbols = ["✦", "♥", "✧", "·"];

  if (particles) {
    setInterval(() => {
      const particle = document.createElement("span");

      particle.className = "particle";
      particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      particle.style.left = Math.random() * 100 + "%";
      particle.style.animationDuration =
        (5 + Math.random() * 5) + "s";

      particles.appendChild(particle);

      setTimeout(() => particle.remove(), 10000);
    }, 500);
  }
});
