/**
 * ============================================================================
 * RAKSHA BANDHAN MEMORY WEBSITE - INTERACTIVE JAVASCRIPT
 * Features:
 *  - 2-second Loading screen transition
 *  - Ambient Canvas (Falling petals, floating hearts, golden bokeh particles)
 *  - Character-by-character typewriter wish animation
 *  - Lightbox modal with photo slider & keyboard navigation
 *  - IntersectionObserver for smooth scroll-reveal effects
 *  - Interactive pulsing heart with particle bursts and affirmation cycling
 *  - 3D Animated sealed envelope with sliding letter
 *  - 3D Gift box opening with realistic Confetti explosion engine
 *  - Audio player with Web Audio API melodic synthesizer fallback
 *  - Scroll-spy floating navigation dock
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. LOADING SCREEN ANIMATION (~2 seconds)
     ========================================================================== */
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.classList.add('fade-out');
      setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 800);
    }
  }, 2000);

  /* ==========================================================================
     2. AMBIENT BACKGROUND CANVAS (Petals, Sparks & Bokeh)
     ========================================================================== */
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class AmbientParticle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -20;
      this.type = Math.random() > 0.45 ? 'petal' : (Math.random() > 0.5 ? 'spark' : 'heart');
      this.size = this.type === 'petal' ? Math.random() * 8 + 6 : (this.type === 'heart' ? Math.random() * 12 + 10 : Math.random() * 3 + 1.5);
      this.speedY = Math.random() * 1.2 + 0.6;
      this.speedX = Math.sin(Math.random() * 6) * 0.8;
      this.rotation = Math.random() * 360;
      this.rotSpeed = (Math.random() - 0.5) * 1.5;
      this.opacity = Math.random() * 0.6 + 0.25;
      this.color = this.type === 'petal' 
        ? ['#ff758c', '#ff7eb3', '#ffa8e8', '#ffd166'][Math.floor(Math.random() * 4)]
        : (this.type === 'heart' ? '#ff4d79' : '#ffd700');
    }

    update() {
      this.y += this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.7 + this.speedX * 0.3;
      this.rotation += this.rotSpeed;

      if (this.y > height + 20 || this.x < -30 || this.x > width + 30) {
        this.reset(false);
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;

      if (this.type === 'petal') {
        // Draw delicate flower petal
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.type === 'spark') {
        // Draw glowing golden spark with high-performance 2-layer radial render
        ctx.fillStyle = 'rgba(255, 215, 0, 0.35)';
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.type === 'heart') {
        // Draw soft tiny heart/flower
        ctx.fillStyle = this.color;
        ctx.font = `${this.size}px serif`;
        ctx.fillText('🌸', 0, 0);
      }
      ctx.restore();
    }
  }

  // Create particle pool (optimized for mobile)
  const particleCount = window.innerWidth < 600 ? 30 : 60;
  for (let i = 0; i < particleCount; i++) {
    particles.push(new AmbientParticle());
  }

  function animateAmbient() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    requestAnimationFrame(animateAmbient);
  }
  animateAmbient();

  /* ==========================================================================
     3. TYPEWRITER ANIMATION FOR SPECIAL WISH
     ========================================================================== */
  const wishMessage =
    "Dear Sis ❤️, no matter how much we grow or how far life takes us, the memories we share will always remain special. We may fight, laugh, tease each other and sometimes annoy each other, but our bond is something I will always treasure. On this Raksha Bandhan, I just want to wish you endless happiness, success and beautiful moments. Happy Raksha Bandhan, Sis! 🌸❤️";

  const typedWishElement = document.getElementById('typed-wish-text');
  const typingCursor = document.getElementById('typing-cursor');
  const replayTypingBtn = document.getElementById('replay-typing-btn');

  let typeIndex = 0;
  let typingTimer = null;
  let hasTypedOnce = false;

  function startTypewriter() {
    if (typingTimer) clearTimeout(typingTimer);
    typedWishElement.textContent = '';
    typeIndex = 0;
    typingCursor.style.display = 'inline-block';

    function typeChar() {
      if (typeIndex < wishMessage.length) {
        // Fast, smooth typing stream (2 characters per tick with tiny delay)
        const step = Math.min(2, wishMessage.length - typeIndex);
        typedWishElement.textContent += wishMessage.substr(typeIndex, step);
        typeIndex += step;
        const lastChar = wishMessage.charAt(typeIndex - 1);
        const delay = lastChar === '.' || lastChar === '!' ? 40 : 8;
        typingTimer = setTimeout(typeChar, delay);
      } else {
        hasTypedOnce = true;
      }
    }
    typeChar();
  }

  if (replayTypingBtn) {
    replayTypingBtn.addEventListener('click', startTypewriter);
  }

  // Hero CTA button scrolls to wish section and triggers typing
  const openSurpriseBtn = document.getElementById('open-surprise-btn');
  if (openSurpriseBtn) {
    openSurpriseBtn.addEventListener('click', () => {
      const wishSec = document.getElementById('wish');
      if (wishSec) {
        wishSec.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          startTypewriter();
        }, 500);
      }
    });
  }

  /* ==========================================================================
     4. SCROLL REVEAL (IntersectionObserver)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          // If wish card is revealed and hasn't typed yet, start typing
          if (entry.target.contains(typedWishElement) && !hasTypedOnce) {
            startTypewriter();
          }
          // Once revealed, no need to re-observe
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 50px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ==========================================================================
     5. MEMORY GALLERY & FULLSCREEN LIGHTBOX MODAL
     ========================================================================== */
  const galleryData = [
    {
      src: 'images/photo1.png',
      title: 'Childhood Laughs 🌸',
      desc: 'Playing together, sharing candies & secret jokes!'
    },
    {
      src: 'images/photo2.jpeg',
      title: 'Festive Moments ✨',
      desc: 'Festivals are never complete without your drama!'
    },
    {
      src: 'images/photo3.jpeg',
      title: 'Partner in Crime 🤫',
      desc: 'From breaking vases to blaming each other!'
    },
    {
      src: 'images/photo4.jpeg',
      title: 'Unconditional Support 💖',
      desc: 'Always standing up for each other no matter what.'
    },
    {
      src: 'images/photo5.jpeg',
      title: 'Silly Selfies 📸',
      desc: 'A million goofy pictures and inside jokes.'
    },
    {
      src: 'images/photo6.jpeg',
      title: 'Forever Bond 🌟',
      desc: 'Distance changes nothing - sis is forever number one!'
    }
  ];

  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentPhotoIndex = 0;

  function openLightbox(index) {
    currentPhotoIndex = (index + galleryData.length) % galleryData.length;
    const photo = galleryData[currentPhotoIndex];

    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.title;
    lightboxTitle.textContent = photo.title;
    lightboxDesc.textContent = photo.desc;
    lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${galleryData.length}`;

    lightboxModal.classList.add('active');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function showNextPhoto() {
    openLightbox(currentPhotoIndex + 1);
  }

  function showPrevPhoto() {
    openLightbox(currentPhotoIndex - 1);
  }

  // Attach click to each photo card
  const photoCards = document.querySelectorAll('.photo-card');
  photoCards.forEach((card, idx) => {
    card.addEventListener('click', () => openLightbox(idx));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNextPhoto);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevPhoto);

  // Keyboard navigation for lightbox
  window.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextPhoto();
    if (e.key === 'ArrowLeft') showPrevPhoto();
  });

  /* ==========================================================================
     6. INTERACTIVE HEART SECTION
     ========================================================================== */
  const interactiveHeartBtn = document.getElementById('interactive-heart-btn');
  const heartShockwave = document.getElementById('heart-shockwave');
  const heartAffirmation = document.getElementById('heart-affirmation');
  const loveTapCount = document.getElementById('love-tap-count');

  let loveCount = 0;
  const affirmations = [
    "Our bond will always be special. ❤️",
    "You are the world's most wonderful sister! 🌸",
    "Partner in all my life adventures! ✨",
    "Forever grateful to have you as my sister! 💖",
    "No matter what, I will always protect & support you! 🛡️",
    "May all your biggest dreams come true! 🌟",
    "Infinite hugs and best wishes for you, Sis! 💕"
  ];

  if (interactiveHeartBtn) {
    interactiveHeartBtn.addEventListener('click', (e) => {
      loveCount++;
      loveTapCount.textContent = loveCount;

      // Heart pulse animation
      interactiveHeartBtn.classList.remove('beating');
      void interactiveHeartBtn.offsetWidth; // force reflow
      interactiveHeartBtn.classList.add('beating');

      // Shockwave animation
      heartShockwave.classList.remove('animate');
      void heartShockwave.offsetWidth;
      heartShockwave.classList.add('animate');

      // Update affirmation text
      const nextAffirmation = affirmations[(loveCount - 1) % affirmations.length];
      heartAffirmation.textContent = nextAffirmation;

      // Spawn floating hearts from click coordinates
      const rect = interactiveHeartBtn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      for (let i = 0; i < 7; i++) {
        spawnFloatingHeart(centerX, centerY);
      }
    });
  }

  function spawnFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart-particle';
    const emojis = ['💖', '❤️', '🌸', '✨', '💕', '🥰', '💐'];
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const randX = (Math.random() - 0.5) * 180;
    const randRot = (Math.random() - 0.5) * 90;
    heart.style.setProperty('--rand-x', `${randX}px`);
    heart.style.setProperty('--rand-rot', `${randRot}deg`);

    heart.style.left = `${x + (Math.random() - 0.5) * 40}px`;
    heart.style.top = `${y + (Math.random() - 0.5) * 20}px`;

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1800);
  }

  /* ==========================================================================
     7. MEMORY ENVELOPE (Letter Sliding)
     ========================================================================== */
  const envelopeBox = document.getElementById('envelope-box');
  const envelopeHint = document.getElementById('envelope-hint');
  let isEnvelopeOpen = false;

  if (envelopeBox) {
    envelopeBox.addEventListener('click', () => {
      isEnvelopeOpen = !isEnvelopeOpen;
      if (isEnvelopeOpen) {
        envelopeBox.classList.add('is-open');
        if (envelopeHint) envelopeHint.textContent = '✨ Click again to close letter ✨';
      } else {
        envelopeBox.classList.remove('is-open');
        if (envelopeHint) envelopeHint.textContent = '✨ Click the seal to open the letter ✨';
      }
    });

    // Keyboard accessibility (Enter / Space to open)
    envelopeBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        envelopeBox.click();
      }
    });
  }

  /* ==========================================================================
     8. FINAL GIFT SURPRISE & CONFETTI ENGINE
     ========================================================================== */
  const giftBox = document.getElementById('gift-box');
  const finalMessageCard = document.getElementById('final-message-card');
  const giftPrompt = document.getElementById('gift-prompt');
  const replayAllBtn = document.getElementById('replay-all-btn');
  let giftOpened = false;

  if (giftBox) {
    giftBox.addEventListener('click', () => {
      if (!giftOpened) {
        giftOpened = true;
        giftBox.classList.add('is-opened');
        if (giftPrompt) giftPrompt.textContent = '🎉 Surprise Unlocked! 🎉';

        // Launch Confetti Shower (1.5x snappier)
        launchConfetti(250);

        // Reveal final message card 1.5x faster (330ms instead of 500ms)
        setTimeout(() => {
          if (finalMessageCard) {
            finalMessageCard.classList.add('show');
            finalMessageCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 330);
      }
    });

    // Keyboard support
    giftBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        giftBox.click();
      }
    });
  }

  if (replayAllBtn) {
    replayAllBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     HTML5 CANVAS CONFETTI ENGINE (1.5x Accelerated Physics)
     ========================================================================== */
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiPieces = [];
  let confettiAnimationId = null;

  function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfettiCanvas();
  window.addEventListener('resize', resizeConfettiCanvas);

  class ConfettiPiece {
    constructor() {
      this.x = window.innerWidth / 2 + (Math.random() - 0.5) * 200;
      this.y = window.innerHeight * 0.7;
      this.vx = (Math.random() - 0.5) * 33; // 1.5x horizontal velocity
      this.vy = -(Math.random() * 26 + 18); // 1.5x vertical burst
      this.gravity = 0.65; // 1.5x gravity
      this.size = Math.random() * 10 + 6;
      this.rotation = Math.random() * 360;
      this.rotSpeed = (Math.random() - 0.5) * 22; // 1.5x rotation speed
      this.opacity = 1;
      this.colors = ['#ff416c', '#ffd166', '#845ec2', '#00c9a7', '#ff6f91', '#ffc75f', '#ffffff'];
      this.color = this.colors[Math.floor(Math.random() * this.colors.length)];
      this.shape = Math.random() > 0.4 ? 'rect' : 'circle';
    }

    update() {
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.98;
      this.rotation += this.rotSpeed;
      if (this.vy > 0) {
        this.opacity -= 0.01;
      }
    }

    draw() {
      confettiCtx.save();
      confettiCtx.translate(this.x, this.y);
      confettiCtx.rotate((this.rotation * Math.PI) / 180);
      confettiCtx.globalAlpha = Math.max(0, this.opacity);
      confettiCtx.fillStyle = this.color;

      if (this.shape === 'rect') {
        confettiCtx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6);
      } else {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        confettiCtx.fill();
      }
      confettiCtx.restore();
    }
  }

  function launchConfetti(count = 200) {
    for (let i = 0; i < count; i++) {
      confettiPieces.push(new ConfettiPiece());
    }

    if (!confettiAnimationId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      const p = confettiPieces[i];
      p.update();
      p.draw();
      if (p.opacity <= 0 || p.y > window.innerHeight + 50) {
        confettiPieces.splice(i, 1);
      }
    }

    if (confettiPieces.length > 0) {
      confettiAnimationId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimationId = null;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* ==========================================================================
     9. BACKGROUND MUSIC CONTROLLER & WEB AUDIO SYNTHESIZER FALLBACK
     ========================================================================== */
  const musicBtn = document.getElementById('music-btn');
  const bgAudio = document.getElementById('bg-audio');
  let isPlaying = false;
  let synthInterval = null;
  let audioCtx = null;

  // Gentle emotional lullaby arpeggio chords synthesized if MP3 is missing
  function playSynthMelody() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      // Pentatonic soothing frequencies (C Major / A Minor emotional scales)
      const notes = [261.63, 329.63, 392.00, 523.25, 440.00, 329.63, 392.00, 659.25, 523.25, 392.00];
      let noteIdx = 0;

      synthInterval = setInterval(() => {
        if (!isPlaying) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[noteIdx % notes.length], audioCtx.currentTime);

        gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 1.3);

        noteIdx++;
      }, 550);
    } catch (e) {
      console.log('Web Audio Synth unavailable:', e);
    }
  }

  function stopSynthMelody() {
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
  }

  if (musicBtn && bgAudio) {
    bgAudio.volume = 0.8;

    musicBtn.addEventListener('click', () => {
      if (!isPlaying) {
        // Try playing the user's mp3 file first
        bgAudio.load();
        const playPromise = bgAudio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              isPlaying = true;
              musicBtn.classList.add('playing');
            })
            .catch((err) => {
              console.log('Audio play fallback:', err);
              // Fallback to built-in soothing Web Audio synthesizer
              isPlaying = true;
              musicBtn.classList.add('playing');
              playSynthMelody();
            });
        }
      } else {
        // Pause audio
        bgAudio.pause();
        stopSynthMelody();
        isPlaying = false;
        musicBtn.classList.remove('playing');
      }
    });
  }

  /* ==========================================================================
     10. FLOATING NAVIGATION SCROLL-SPY
     ========================================================================== */
  const navItems = document.querySelectorAll('.floating-nav .nav-item');
  const navSections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 200;

    navSections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navItems.forEach((item) => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${currentSectionId}`) {
        item.classList.add('active');
      }
    });
  });

});
