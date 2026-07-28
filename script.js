(function () {
    // NAV TOGGLE
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle) navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

    // LOADING SCREEN
    const loadingScreen = document.getElementById('loading-screen');
    const ls = document.getElementById('loadingStars');
    for (let i = 0; i < 80; i++) {
      const star = document.createElement('span');
      const size = 1 + Math.random() * 3;
      star.style.width = size + 'px'; star.style.height = size + 'px';
      star.style.left = Math.random() * 100 + '%'; star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = (Math.random() * 3) + 's';
      star.style.animationDuration = (1.5 + Math.random() * 2) + 's';
      ls.appendChild(star);
    }

    // WELCOME GATE — a real click here means the browser will happily let the
    // song play right away, no autoplay-blocking workarounds needed.
    const welcomeGate = document.getElementById('welcomeGate');
    const welcomeBtn = document.getElementById('welcomeBtn');
    welcomeBtn.addEventListener('click', function () {
      welcomeGate.classList.add('hidden');
      setTimeout(() => loadingScreen.classList.add('hidden'), 2600);
      const p = audioEl.play();
      if (p !== undefined) p.then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
    });

    // PARTICLES
    const particlesSymbols = ['❤️','✨','🌸','🌹','💫','⭐','🌺'];
    const particlesContainer = document.getElementById('particles');
    const count = window.innerWidth < 640 ? 14 : 28;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'particle';
      el.textContent = particlesSymbols[Math.floor(Math.random() * particlesSymbols.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.fontSize = (1 + Math.random() * 2.2) + 'rem';
      el.style.animationDuration = (14 + Math.random() * 22) + 's';
      el.style.animationDelay = (Math.random() * 18) + 's';
      particlesContainer.appendChild(el);
    }

    // CURSOR GLOW
    const glow = document.getElementById('cursor-glow');
    document.addEventListener('mousemove', (e) => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });

    // SCROLL PROGRESS
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (height > 0 ? (scrollTop / height) * 100 : 0) + '%';
    });

    // BACK TO TOP
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => backToTop.classList.toggle('show', window.scrollY > 500));
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // SPARKLE ON CLICK
    document.addEventListener('click', (e) => {
      const spark = document.createElement('div');
      spark.className = 'sparkle';
      spark.textContent = ['✨','💖','🌸','⭐'][Math.floor(Math.random() * 4)];
      spark.style.left = e.clientX + 'px'; spark.style.top = e.clientY + 'px';
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 1000);
    });

    // BEGIN JOURNEY
    document.getElementById('beginBtn').addEventListener('click', function () {
      document.getElementById('story').scrollIntoView({ behavior: 'smooth' });
    });

    // LETTER TYPING
    const letterEl = document.getElementById('loveLetterText');
    const letter = letterEl.getAttribute('data-letter') || '';
    let idx = 0;
    function typeLetter() { if (idx < letter.length) { letterEl.textContent += letter.charAt(idx); idx++; setTimeout(typeLetter, 26); } }
    new IntersectionObserver((entries) => { if (entries[0].isIntersecting && letterEl.textContent === '') typeLetter(); }).observe(letterEl);

    // TIMELINE REVEAL
    const cards = document.querySelectorAll('.timeline-card');
    const tlObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.25 });
    cards.forEach(c => tlObserver.observe(c));

    // 100 REASONS
    const reasonsBase = [
      "Your smile lights up my world", "Your laugh is my favorite melody", "You see the best in me",
      "Your kindness is infinite", "Your eyes tell stories", "You make ordinary days magical",
      "You are my peace", "You inspire me", "You believe in me", "Your heart is pure gold",
      "You make me want to be better", "Your voice calms me", "You are so strong",
      "You love deeply", "You are graceful", "You are my best friend", "You are gorgeous inside out",
      "You are thoughtful", "You are patient with me", "You are my dream come true",
      "You are my safe place", "You make me laugh", "You are so smart", "You are brave",
      "You are my sunshine", "You are my home", "You are my everything", "You are unforgettable",
      "You are delicate yet fierce", "You have the sweetest soul", "You are my missing piece",
      "You make life beautiful", "You are my favorite person", "You are my happily ever after",
      "You are so caring", "You are passionate", "You are authentic", "You are radiant",
      "You are my muse", "You are my partner", "You are my forever", "You are my heart",
      "You are my anchor", "You are my inspiration", "You are my reason", "You are my miracle",
      "You are my treasure", "You are my world", "You are my every dream", "You are my today and tomorrow"
    ];
    const reasonsGrid = document.getElementById('reasonsGrid');
    const reasons = reasonsBase.slice();
    while (reasons.length < 100) reasons.push(reasonsBase[reasons.length % reasonsBase.length] + ' ✦');
    reasons.slice(0, 100).forEach((r, i) => {
      const div = document.createElement('div');
      div.className = 'reason-card';
      div.textContent = (i + 1) + '. ' + r;
      reasonsGrid.appendChild(div);
    });

    // COUNTDOWN — fixed start date: 29 Aug 2025
    const startDate = new Date('2025-08-29T00:00:00');
    const milestoneNote = document.getElementById('milestoneNote');
    function milestoneText(days) {
      if (days < 7) return "just the beginning of something beautiful 🌱";
      if (days < 30) return "still in the honeymoon phase, and loving it 💛";
      if (days < 100) return "and it only keeps getting better 💗";
      if (days < 365) return "100+ days of pure magic ✨";
      return "over a year of choosing each other, every single day 💍";
    }
    function updateCountdown() {
      const now = new Date();
      let diff = now - startDate; if (diff < 0) diff = 0;
      const seconds = Math.floor(diff / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);
      const months = Math.floor(days / 30.44);
      const years = Math.floor(months / 12);
      document.getElementById('seconds').textContent = seconds % 60;
      document.getElementById('minutes').textContent = minutes % 60;
      document.getElementById('hours').textContent = hours % 24;
      document.getElementById('days').textContent = days;
      document.getElementById('months').textContent = months % 12;
      document.getElementById('years').textContent = years;
      if (milestoneNote) milestoneNote.textContent = milestoneText(days);
    }
    setInterval(updateCountdown, 1000); updateCountdown();

    // LOVE QUIZ
    const quizQuestions = document.querySelectorAll('.quiz-q');
    const quizResult = document.getElementById('quizResult');
    let quizAnswered = 0;
    quizQuestions.forEach(q => {
      const opts = q.querySelectorAll('.quiz-opt');
      opts.forEach(opt => {
        opt.addEventListener('click', function () {
          if (q.classList.contains('answered')) return;
          q.classList.add('answered');
          opts.forEach(o => o.classList.remove('chosen'));
          this.classList.add('chosen');
          quizAnswered++;
          if (quizAnswered === quizQuestions.length) {
            quizResult.style.display = 'block';
            for (let i = 0; i < 24; i++) {
              const el = document.createElement('span');
              el.textContent = ['💗','✨','🌸'][Math.floor(Math.random() * 3)];
              el.style.position = 'fixed'; el.style.left = (Math.random() * 100) + '%'; el.style.top = '-10%';
              el.style.fontSize = (1.4 + Math.random() * 2) + 'rem';
              el.style.animation = `floatParticle ${2 + Math.random() * 3}s ease-in forwards`;
              el.style.pointerEvents = 'none'; el.style.zIndex = '9999';
              document.body.appendChild(el);
              setTimeout(() => el.remove(), 4000);
            }
          }
        });
      });
    });

    // SECRET SURPRISE
    const secretBtn = document.getElementById('secretBtn');
    const secretMsg = document.getElementById('secretMsg');
    secretBtn.addEventListener('click', function () {
      for (let i = 0; i < 40; i++) {
        const el = document.createElement('span');
        el.textContent = ['🌸','🌺','🌹','💐','✨','❤️','🦋'][Math.floor(Math.random() * 7)];
        el.style.position = 'fixed'; el.style.left = (Math.random() * 100) + '%'; el.style.top = '-10%';
        el.style.fontSize = (1.6 + Math.random() * 2.4) + 'rem';
        el.style.animation = `floatParticle ${2 + Math.random() * 3}s ease-in forwards`;
        el.style.pointerEvents = 'none'; el.style.zIndex = '9999';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 4000);
      }
      secretMsg.style.display = 'block';
    });

    // GALLERY PASSWORD LOCK
    const GALLERY_PASSWORD = '1005046';
    const galleryLock = document.getElementById('galleryLock');
    const galleryGrid = document.getElementById('galleryGrid');
    const galleryPasswordInput = document.getElementById('galleryPassword');
    const galleryUnlockBtn = document.getElementById('galleryUnlockBtn');
    const galleryLockError = document.getElementById('galleryLockError');
    function unlockGallery() {
      galleryLock.style.display = 'none';
      galleryGrid.hidden = false;
      try { sessionStorage.setItem('galleryUnlocked', '1'); } catch (e) {}
    }
    function tryUnlock() {
      if (galleryPasswordInput.value.trim() === GALLERY_PASSWORD) {
        unlockGallery();
      } else {
        galleryLockError.classList.remove('show');
        void galleryLockError.offsetWidth;
        galleryLockError.classList.add('show');
      }
    }
    if (galleryLock) {
      let alreadyUnlocked = false;
      try { alreadyUnlocked = sessionStorage.getItem('galleryUnlocked') === '1'; } catch (e) {}
      if (alreadyUnlocked) unlockGallery();
      galleryUnlockBtn.addEventListener('click', tryUnlock);
      galleryPasswordInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryUnlock(); });
    }

    // GALLERY LIGHTBOX
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightboxImg');
    const lbCaption = document.getElementById('lightboxCaption');
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', function () {
        const img = this.querySelector('img');
        lbImg.src = img ? img.src : '';
        lbCaption.textContent = this.getAttribute('data-caption') || 'a beautiful memory';
        lightbox.classList.add('open');
      });
    });
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox || e.target.id === 'lightboxClose') lightbox.classList.remove('open'); });

    // FINAL PAGE OVERLAY
    const finalBtn = document.getElementById('finalBtn');
    const finalPage = document.getElementById('finalPage');
    finalBtn.addEventListener('click', function () {
      finalPage.classList.add('open');
      const fs = document.getElementById('finalStars'); fs.innerHTML = '';
      for (let i = 0; i < 120; i++) {
        const star = document.createElement('span');
        const size = 1 + Math.random() * 2.5;
        star.style.position = 'absolute'; star.style.width = size + 'px'; star.style.height = size + 'px';
        star.style.background = 'white'; star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%'; star.style.top = Math.random() * 100 + '%';
        star.style.opacity = 0.3 + Math.random() * 0.7;
        star.style.animation = `twinkle ${1.5 + Math.random() * 3}s infinite alternate`;
        fs.appendChild(star);
      }
    });
    document.getElementById('finalClose').addEventListener('click', () => finalPage.classList.remove('open'));

    // MUSIC — playback is started for real by the welcomeGate click above
    // (a genuine user gesture keeps the browser happy). This just wires the
    // manual play/pause button.
    const audioEl = document.getElementById('bgAudio');
    const playBtn = document.getElementById('playBtn');
    function setPlayingUI(isPlaying) { playBtn.textContent = isPlaying ? '⏸️' : '▶️'; }
    playBtn.addEventListener('click', function () {
      if (audioEl.paused) { audioEl.play().then(() => setPlayingUI(true)).catch(() => {}); } else { audioEl.pause(); setPlayingUI(false); }
    });

    console.log('✨ cinematic love letter loaded ✨');
  })();