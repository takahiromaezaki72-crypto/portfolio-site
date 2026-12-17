document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. モバイル用ハンバーガーメニューの開閉
     ======================================================================== */
  const hamburger = document.getElementById('js-hamburger');
  const nav = document.getElementById('js-nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('is-open');
      nav.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // メニュー内のリンクをクリックしたら自動で閉じる
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        nav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     2. HEROメッセージのタイプライター演出（1文字ずつ表示）
     ======================================================================== */
  const typewriterEl = document.querySelector('.js-typewriter');
  if (typewriterEl) {
    const fullText = typewriterEl.getAttribute('data-text') || typewriterEl.textContent;
    typewriterEl.textContent = '';
    let index = 0;

    const typeTimer = setInterval(() => {
      typewriterEl.textContent += fullText.charAt(index);
      index += 1;
      if (index >= fullText.length) {
        clearInterval(typeTimer);
      }
    }, 65); // 65ミリ秒ごとに1文字表示
  }

  /* ========================================================================
     3. スクロールで画面に入ったら要素を表示（IntersectionObserver）
     ======================================================================== */
  const fadeTargets = document.querySelectorAll('.js-fade-up');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // 一度表示したら監視を終了
        }
      });
    },
    {
      threshold: 0.15 // 要素が15%見えたら発火
    }
  );

  fadeTargets.forEach((target) => {
    observer.observe(target);
  });

  /* ========================================================================
     4. HEROスライドショー（3枚を5秒間隔で自動切り替え）
     ======================================================================== */
  const heroSlides = document.querySelectorAll('#js-hero-slides .hero__slide');
  if (heroSlides.length > 1) {
    let currentSlide = 0;
    const SLIDE_INTERVAL = 5000; // 5秒ごとに切り替え

    setInterval(() => {
      heroSlides[currentSlide].classList.remove('is-active');
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add('is-active');
    }, SLIDE_INTERVAL);
  }
});
