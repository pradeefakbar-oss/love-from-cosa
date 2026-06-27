document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  const openGift = document.getElementById('openGift');
  const reasonText = document.getElementById('reasonText');
  const nextReason = document.getElementById('nextReason');
  const daysTogether = document.getElementById('daysTogether');
  const hoursTogether = document.getElementById('hoursTogether');
  const minutesTogether = document.getElementById('minutesTogether');
  const secondsTogether = document.getElementById('secondsTogether');
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const flame = document.getElementById('flame');
  const blowCandle = document.getElementById('blowCandle');
  const cakeMessage = document.getElementById('cakeMessage');
  const languageTitle = document.getElementById('languageTitle');
  const languageCountry = document.getElementById('languageCountry');
  const worldLanguage = document.getElementById('worldLanguage');
  const worldCountry = document.getElementById('worldCountry');
  const fireworkBtn = document.getElementById('fireworkBtn');
  const backTop = document.getElementById('backTop');
  const musicModal = document.getElementById('musicPlayerModal');
  const closeMusic = document.getElementById('closeMusic');
  const musicFrame = document.getElementById('musicFrame');
  const secretHeart = document.getElementById('secretHeart');
  const secretPage = document.getElementById('secretPage');
  const closeSecret = document.getElementById('closeSecret');
  const heartContainer = document.getElementById('heart-container');
  const sakuraContainer = document.getElementById('sakura-container');
  const snowContainer = document.getElementById('snow-stars');
  const meteorContainer = document.getElementById('meteor-container');

  const loveStart = new Date('2025-11-19T00:00:00+07:00');
  const birthdayDate = new Date('2026-06-28T00:00:00+07:00');
  const reasons = [
    'Aku sayang kamu karena senyummu.',
    'Kamu bikin hari-hariku terasa lebih hangat.',
    'Kamu selalu membuatku merasa tenang.',
    'Cara kamu tertawa itu sangat menenangkan.',
    'Kamu punya hati yang sangat lembut.',
    'Aku suka setiap kebiasaan kecilmu.',
    'Kamu membuat dunia jadi lebih indah.',
    'Aku senang bisa mengenalmu.',
    'Kamu adalah alasan terbaik untuk tersenyum.',
    'Aku selalu ingin menjaga kebahagiaanmu.',
    'Kamu pantas mendapatkan semua cinta di dunia.',
    'Aku bangga bisa memanggilmu sayang.',
    'Kamu membuatku ingin menjadi versi terbaik.',
    'Setiap momen bersama kamu terasa berharga.',
    'Kamu selalu ada di pikiranku.',
    'Aku sayang cara kamu peduli pada orang lain.'
  ];

  const languages = [
    { title: 'Selamat Ulang Tahun', country: 'Indonesia' },
    { title: 'Happy Birthday', country: 'English' },
    { title: 'Joyeux Anniversaire', country: 'France' },
    { title: 'Alles Gute zum Geburtstag', country: 'Germany' },
    { title: 'Feliz Cumpleaños', country: 'Spain' },
    { title: 'Buon Compleanno', country: 'Italy' },
    { title: 'お誕生日おめでとう', country: 'Japan' },
    { title: '생일 축하해', country: 'Korea' },
    { title: 'Sretan rođendan', country: 'Croatia' },
    { title: 'Grattis på födelsedagen', country: 'Sweden' }
  ];

  let reasonIndex = 0;
  let languageIndex = 0;
  let secretClicks = 0;
  let scrollTick = false;

  function hideLoader() {
    if (!loader) return;
    loader.style.opacity = '0';
    loader.style.transition = 'opacity 0.8s ease';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 800);
  }

  function updateLoveCounter() {
    const now = new Date();
    const diff = now - loveStart;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (daysTogether) daysTogether.textContent = String(days).padStart(3, '0');
    if (hoursTogether) hoursTogether.textContent = String(hours).padStart(4, '0');
    if (minutesTogether) minutesTogether.textContent = String(minutes).padStart(5, '0');
    if (secondsTogether) secondsTogether.textContent = String(seconds).padStart(6, '0');
  }

  function updateBirthdayCountdown() {
    const now = new Date();
    const diff = birthdayDate - now;

    if (diff <= 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minutesEl) minutesEl.textContent = '00';
      if (secondsEl) secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  function updateReason() {
    if (!reasonText) return;
    reasonText.textContent = reasons[reasonIndex];
  }

  function updateLanguage() {
    const current = languages[languageIndex];
    if (languageTitle) languageTitle.textContent = current.title;
    if (languageCountry) languageCountry.textContent = current.country;
    if (worldLanguage) worldLanguage.textContent = current.title;
    if (worldCountry) worldCountry.textContent = current.country;
  }

  function createHeart() {
    if (!heartContainer) return;
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${4 + Math.random() * 3}s`;
    heart.style.fontSize = `${16 + Math.random() * 18}px`;
    heartContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }

  function createSakura() {
    if (!sakuraContainer) return;
    const petal = document.createElement('span');
    petal.className = 'sakura';
    petal.textContent = '❀';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${5 + Math.random() * 4}s`;
    petal.style.opacity = '0.9';
    sakuraContainer.appendChild(petal);
    setTimeout(() => petal.remove(), 9000);
  }

  function createSnow() {
    if (!snowContainer) return;
    const star = document.createElement('span');
    star.className = 'shooting-star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 25}%`;
    star.style.animationDuration = `${1.6 + Math.random() * 0.8}s`;
    snowContainer.appendChild(star);
    setTimeout(() => star.remove(), 2500);
  }

  function createMeteor() {
    if (!meteorContainer) return;
    const meteor = document.createElement('div');
    meteor.className = 'shooting-star';
    meteor.style.left = `${Math.random() * 80}%`;
    meteor.style.top = `${Math.random() * 20}%`;
    meteor.style.animationDuration = `${1.2 + Math.random() * 0.8}s`;
    meteorContainer.appendChild(meteor);
    setTimeout(() => meteor.remove(), 2200);
  }

  function handleScroll() {
    if (!backTop) return;
    if (!scrollTick) {
      window.requestAnimationFrame(() => {
        backTop.style.display = window.scrollY > 600 ? 'flex' : 'none';
        scrollTick = false;
      });
      scrollTick = true;
    }
  }

  function openMusicPlayer() {
    if (!musicModal || !musicFrame) return;
    musicModal.classList.add('is-open');
    musicModal.setAttribute('aria-hidden', 'false');
    musicFrame.src = 'https://www.youtube.com/embed/lVkKLf4DCn8?autoplay=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3';
  }

  function closeMusicPlayer() {
    if (!musicModal || !musicFrame) return;
    musicModal.classList.remove('is-open');
    musicModal.setAttribute('aria-hidden', 'true');
    musicFrame.src = '';
  }

  if (openGift) {
    openGift.addEventListener('click', () => {
      document.querySelector('.intro')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const letterSection = document.querySelector('.letter');
  const openLetterBtn = document.getElementById('openLetter');
  const closeLetterBtn = document.getElementById('closeLetter');
  const letterPaper = document.getElementById('letterPaper');

  if (letterSection && openLetterBtn && closeLetterBtn && letterPaper) {
    openLetterBtn.addEventListener('click', () => {
      letterSection.classList.add('is-open');
      letterPaper.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    closeLetterBtn.addEventListener('click', () => {
      letterSection.classList.remove('is-open');
      openLetterBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        letterSection.classList.remove('is-open');
      }
    });
  }

  if (closeMusic) {
    closeMusic.addEventListener('click', closeMusicPlayer);
  }

  if (musicModal) {
    musicModal.addEventListener('click', (event) => {
      if (event.target === musicModal) {
        closeMusicPlayer();
      }
    });
  }

  if (nextReason) {
    nextReason.addEventListener('click', () => {
      reasonIndex = (reasonIndex + 1) % reasons.length;
      updateReason();
    });
  }

  if (blowCandle) {
    blowCandle.addEventListener('click', () => {
      if (flame) flame.style.display = 'none';
      if (cakeMessage) cakeMessage.textContent = 'Semoga semua impianmu terkabul, Sayang ❤️';
      blowCandle.textContent = '🎂 Lilin Sudah Padam';
      blowCandle.disabled = true;
    });
  }

  if (fireworkBtn && typeof confetti === 'function') {
    fireworkBtn.addEventListener('click', () => {
      confetti({
        particleCount: 220,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ff5ea8', '#ffd166', '#7b2cbf', '#ffffff']
      });
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#ff5ea8', '#ffd166', '#7b2cbf', '#ffffff']
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#ff5ea8', '#ffd166', '#7b2cbf', '#ffffff']
      });
    });
  }

  if (secretHeart && secretPage && closeSecret) {
    secretHeart.addEventListener('click', () => {
      secretClicks += 1;
      if (secretClicks >= 7) {
        secretPage.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        secretHeart.textContent = '💖';
      } else {
        secretHeart.textContent = '❤️'.repeat(secretClicks);
      }
    });

    closeSecret.addEventListener('click', () => {
      secretPage.style.display = 'none';
      document.body.style.overflow = '';
      secretClicks = 0;
      secretHeart.textContent = '❤️';
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  updateReason();
  updateLanguage();
  updateLoveCounter();
  updateBirthdayCountdown();

  setInterval(updateLoveCounter, 1000);
  setInterval(updateBirthdayCountdown, 1000);
  setInterval(() => {
    languageIndex = (languageIndex + 1) % languages.length;
    updateLanguage();
  }, 2600);

  setInterval(createHeart, 900);
  setInterval(createSakura, 1400);
  setInterval(createSnow, 220);
  setInterval(createMeteor, 3500);

  if (window.innerWidth > 768) {
    setInterval(createMeteor, 5000);
  }

  window.addEventListener('load', () => {
    setTimeout(hideLoader, 900);
  });

  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 900);
  }
});
