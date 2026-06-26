/* ==========================================================================
   BIRTHDAY WEBSITE - PREMIUM INTERACTIONS
   Shared by intro.html and index.html.
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function buildAmbientBackground() {
  const layer = document.querySelector('.ambient-bg');
  if (!layer) return;

  const heartSymbols = ['\u2764\uFE0F', '\uD83D\uDC95', '\uD83D\uDC97', '\uD83D\uDC96'];
  const isSmall = window.innerWidth < 600;
  const density = prefersReducedMotion ? 0.35 : 1;

  const heartCount = Math.round((isSmall ? 9 : 16) * density);
  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${randomBetween(14, 32)}px`;
    const duration = randomBetween(10, 20);
    heart.style.animationDuration = `${duration}s`;
    heart.style.animationDelay = `${Math.random() * duration}s`;
    layer.appendChild(heart);
  }

  const sparkleCount = Math.round((isSmall ? 16 : 30) * density);
  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    const duration = randomBetween(2, 5);
    sparkle.style.animationDuration = `${duration}s`;
    sparkle.style.animationDelay = `${Math.random() * duration}s`;
    layer.appendChild(sparkle);
  }

  const starCount = Math.round((isSmall ? 18 : 34) * density);
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    const duration = randomBetween(1.7, 4.8);
    star.style.animationDuration = `${duration}s`;
    star.style.animationDelay = `${Math.random() * duration}s`;
    layer.appendChild(star);
  }

  const particleCount = Math.round((isSmall ? 12 : 24) * density);
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    const duration = randomBetween(13, 26);
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${Math.random() * duration}s`;
    layer.appendChild(particle);
  }

  const petalCount = Math.round((isSmall ? 10 : 18) * density);
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--petal-drift', `${randomBetween(-70, 70)}px`);
    const duration = randomBetween(12, 24);
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${Math.random() * duration}s`;
    layer.appendChild(petal);
  }
}

function typeText(targetEl, text, speed = 55, onDone) {
  let i = 0;
  targetEl.textContent = '';
  const interval = setInterval(() => {
    targetEl.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (typeof onDone === 'function') onDone();
    }
  }, speed);
}

function launchConfetti(count = 90) {
  const colors = ['#e26a8c', '#a91547', '#f2c76c', '#ffd2df', '#ffffff'];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    const fallDuration = randomBetween(2.2, 3.8);
    piece.style.animationDuration = `${fallDuration}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), (fallDuration + 1) * 1000);
  }
}

function attachRipple(button) {
  if (!button) return;
  button.addEventListener('click', function (event) {
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
}

function attachGlobalClickRipple() {
  if (prefersReducedMotion) return;

  document.addEventListener('click', (event) => {
    const ripple = document.createElement('span');
    ripple.className = 'click-ripple';
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    ripple.style.transform = 'translate(-50%, -50%) scale(1)';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 720);
  });
}

function attachCursorSparkles() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

  let lastSpark = 0;
  document.addEventListener('pointermove', (event) => {
    const now = performance.now();
    if (now - lastSpark < 55) return;
    lastSpark = now;

    const sparkle = document.createElement('span');
    sparkle.className = 'cursor-sparkle';
    sparkle.style.left = `${event.clientX}px`;
    sparkle.style.top = `${event.clientY}px`;
    sparkle.style.setProperty('--spark-x', `${randomBetween(-22, 22)}px`);
    sparkle.style.setProperty('--spark-y', `${randomBetween(-28, 12)}px`);
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 820);
  });
}

function attachParallax() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

  const items = Array.from(document.querySelectorAll('.parallax-item'));
  const ambient = document.querySelector('.ambient-bg');
  let frameId = null;
  let targetX = 0;
  let targetY = 0;

  function render() {
    frameId = null;
    items.forEach((item) => {
      const depth = Number(item.dataset.depth || 0.02);
      item.style.setProperty('--parallax-x-item', `${targetX * depth}px`);
      item.style.setProperty('--parallax-y-item', `${targetY * depth}px`);
    });
    if (ambient) {
      ambient.style.setProperty('--parallax-x', `${targetX * -0.015}px`);
      ambient.style.setProperty('--parallax-y', `${targetY * -0.015}px`);
    }
  }

  document.addEventListener('pointermove', (event) => {
    targetX = event.clientX - window.innerWidth / 2;
    targetY = event.clientY - window.innerHeight / 2;
    if (!frameId) frameId = requestAnimationFrame(render);
  });
}

function splitBirthdayTitle() {
  const title = document.getElementById('birthdayTitle');
  if (!title || title.dataset.enhanced === 'true') return;

  let index = 0;
  Array.from(title.querySelectorAll('[data-word]')).forEach((wordEl) => {
    const text = wordEl.dataset.word || wordEl.textContent.trim();
    wordEl.textContent = '';
    Array.from(text).forEach((char) => {
      const letter = document.createElement('span');
      letter.className = char === ' ' ? 'title-space' : 'title-letter';
      letter.textContent = char;
      letter.style.animationDelay = `${0.14 + index * 0.065}s`;
      wordEl.appendChild(letter);
      index++;
    });
  });

  title.dataset.enhanced = 'true';
}

function revealMessageParagraphs() {
  const paragraphs = document.querySelectorAll('.card-message p');
  if (!paragraphs.length) return;

  if (!('IntersectionObserver' in window)) {
    paragraphs.forEach((paragraph) => paragraph.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      paragraphs.forEach((paragraph, index) => {
        setTimeout(() => paragraph.classList.add('revealed'), index * 150);
      });
      observer.disconnect();
    });
  }, { threshold: 0.24 });

  observer.observe(paragraphs[0]);
}

function attachFeatureImageInteractions() {
  const frame = document.querySelector('.card-feature-image-wrap');
  if (!frame || prefersReducedMotion) return;

  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  let tapTimer = null;
  let frameId = null;
  let nextX = 0;
  let nextY = 0;

  const resetMagnet = () => {
    frame.classList.remove('is-near');
    frame.style.setProperty('--feature-magnet-x', '0px');
    frame.style.setProperty('--feature-magnet-y', '0px');
  };

  const renderMagnet = () => {
    frameId = null;
    frame.style.setProperty('--feature-magnet-x', `${nextX}px`);
    frame.style.setProperty('--feature-magnet-y', `${nextY}px`);
  };

  if (!isCoarsePointer) {
    document.addEventListener('pointermove', (event) => {
      const rect = frame.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = event.clientX - centerX;
      const distanceY = event.clientY - centerY;
      const distance = Math.hypot(distanceX, distanceY);

      if (distance > 180) {
        resetMagnet();
        return;
      }

      const strength = 1 - distance / 180;
      nextX = Math.max(-7, Math.min(7, distanceX * 0.07 * strength));
      nextY = Math.max(-6, Math.min(6, distanceY * 0.06 * strength));
      frame.classList.add('is-near');

      if (!frameId) frameId = requestAnimationFrame(renderMagnet);
    });

    document.addEventListener('pointerleave', resetMagnet);
  }

  frame.addEventListener('pointerdown', () => {
    frame.classList.add('is-tapped', 'is-near');
    clearTimeout(tapTimer);
    tapTimer = setTimeout(() => {
      frame.classList.remove('is-tapped');
      if (isCoarsePointer) frame.classList.remove('is-near');
    }, 850);
  });
}

function initIntroPage() {
  const typingTarget = document.getElementById('typingText');
  const openBtn = document.getElementById('openCardBtn');
  const wrapper = document.querySelector('.page-wrapper');

  if (typingTarget) {
    typeText(typingTarget, 'A Special Surprise For You \uD83D\uDC96', 55);
  }

  attachRipple(openBtn);

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      openBtn.disabled = true;
      launchConfetti(120);

      try {
        sessionStorage.setItem('birthdayCardOpened', 'true');
      } catch (err) {
        /* sessionStorage unavailable; continue without it */
      }

      setTimeout(() => {
        if (wrapper) wrapper.classList.add('fade-out');
      }, 250);

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    });
  }
}

function initMainPage() {
  let cameFromIntro = false;
  try {
    cameFromIntro = sessionStorage.getItem('birthdayCardOpened') === 'true';
    sessionStorage.removeItem('birthdayCardOpened');
  } catch (err) {
    /* ignore */
  }

  splitBirthdayTitle();
  revealMessageParagraphs();
  attachFeatureImageInteractions();

  if (cameFromIntro) {
    setTimeout(() => launchConfetti(90), 300);
  }

  const heartIcon = document.getElementById('likeIcon');
  if (heartIcon) {
    heartIcon.addEventListener('click', () => {
      heartIcon.classList.toggle('liked-state');
      heartIcon.classList.remove('liked');
      requestAnimationFrame(() => heartIcon.classList.add('liked'));
      heartIcon.textContent = heartIcon.classList.contains('liked-state') ? '\u2764\uFE0F' : '\uD83E\uDD0D';
    });
  }

  const musicBtn = document.getElementById('musicBtn');
  const musicIcon = document.getElementById('musicIcon');
  const audio = document.getElementById('bgMusic');
  const volumeSlider = document.getElementById('volumeSlider');

  if (musicBtn && audio) {
    audio.volume = volumeSlider ? Number(volumeSlider.value) : 0.55;

    const setPlayingUI = (isPlaying) => {
      musicBtn.classList.toggle('playing', isPlaying);
      musicBtn.dataset.tooltip = isPlaying ? 'Pause birthday music' : 'Play birthday music';
      if (musicIcon) musicIcon.textContent = isPlaying ? '\uD83D\uDD0A' : '\uD83C\uDFB5';
    };

    musicBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
      } else {
        audio.pause();
        setPlayingUI(false);
      }
    });

    if (volumeSlider) {
      volumeSlider.addEventListener('input', () => {
        audio.volume = Number(volumeSlider.value);
      });
    }

    window.addEventListener('load', () => {
      audio.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  buildAmbientBackground();
  attachGlobalClickRipple();
  attachCursorSparkles();
  attachParallax();

  if (document.body.classList.contains('intro-page')) {
    initIntroPage();
  }

  if (document.body.classList.contains('main-page-body')) {
    initMainPage();
  }
});
