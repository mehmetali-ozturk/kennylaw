/* =====================================================
   NIGEL KENNY HUKUK BÜROSU — JS Interactions
   ===================================================== */

// Slogan rotator — retro ad style
const slogans = [
  "BAŞIN BELADA MI?",
  "GÖZALTINA MI ALINDIZ?",
  "HAKKINIZT YENİLDİ Mİ?",
  "KAZANMAK İSTİYOR MUSUN?",
  "HAKSIZLIĞA UĞRADIZ MI?"
];

let sloganIndex = 0;
const sloganEl = document.getElementById('slogan-text');

function rotateSloganOut() {
  sloganEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  sloganEl.style.opacity = '0';
  sloganEl.style.transform = 'translateY(-10px)';
  setTimeout(() => {
    sloganIndex = (sloganIndex + 1) % slogans.length;
    sloganEl.textContent = slogans[sloganIndex];
    sloganEl.style.transform = 'translateY(10px)';
    setTimeout(() => {
      sloganEl.style.opacity = '1';
      sloganEl.style.transform = 'translateY(0)';
    }, 50);
  }, 350);
}

setInterval(rotateSloganOut, 3000);

// ---- Card entrance animations on scroll ----
const animateOnScroll = () => {
  const targets = document.querySelectorAll(
    '.why-card, .service-card, .testimonial-card, .bullet-item, .badge-item'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = entry.target.dataset.transform || 'translateY(0)';
          }, (entry.target.dataset.delay || 0) * 1);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.5s ease ${(i % 6) * 80}ms, transform 0.5s ease ${(i % 6) * 80}ms`;
    el.dataset.delay = (i % 6) * 80;
    el.dataset.transform = 'translateY(0)';
    observer.observe(el);
  });
};

// ---- Retro CTA button ripple effect ----
function addRippleEffect(selector) {
  document.querySelectorAll(selector).forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 20px; height: 20px;
        background: rgba(255,255,255,0.5);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.5s ease-out forwards;
        left: ${e.offsetX - 10}px;
        top: ${e.offsetY - 10}px;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ---- Inject ripple keyframe ----
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(15); opacity: 0; }
  }
`;
document.head.appendChild(styleSheet);

// ---- Random "wobble" on phone number display ----
const phoneDom = document.querySelector('.phone-number-display');
if (phoneDom) {
  setInterval(() => {
    const wobbles = [
      'translateX(-3px)', 'translateX(3px)', 'translateX(0)',
      'translateX(-2px)', 'translateX(2px)', 'translateX(0)'
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i >= wobbles.length) {
        clearInterval(interval);
        phoneDom.style.transform = '';
        return;
      }
      phoneDom.style.transform = wobbles[i++];
    }, 60);
  }, 5000);
}

// ---- Why-card hover sound feedback (visual bounce) ----
document.querySelectorAll('.why-card, .service-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transition = 'transform 0.1s cubic-bezier(0.36, 0.07, 0.19, 0.97), box-shadow 0.1s';
  });
});

// ---- Smooth nav on anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Ticker duplication guard (ensure enough content) ----
const ticker = document.querySelector('.ticker-content');
if (ticker) {
  // Already duplicated in HTML, but ensure animation timing matches content
  const tickerWidth = ticker.scrollWidth;
  const viewportWidth = window.innerWidth;
  // Adjust speed based on content: ~80px per second
  const speed = tickerWidth / 80;
  ticker.style.animationDuration = `${speed}s`;
}

// ---- Init ----
window.addEventListener('load', () => {
  animateOnScroll();
  addRippleEffect('.cta-button, .mega-cta-button');
});

// ---- Easter egg: Konami code triggers "Super Kenny Mode" ----
const konamiCode = [
  'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
  'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
  'b','a'
];
let konamiIdx = 0;
document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === konamiCode.length) {
      konamiIdx = 0;
      activateSuperKenny();
    }
  } else {
    konamiIdx = 0;
  }
});

function activateSuperKenny() {
  const banner = document.createElement('div');
  banner.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    background: rgba(10,31,92,0.97);
    font-family: 'Bangers', cursive;
    color: #FFD700;
    text-shadow: 4px 4px 0 #CC0000;
    font-size: clamp(2rem, 6vw, 4rem);
    letter-spacing: 4px;
    text-align: center;
    padding: 40px;
    cursor: pointer;
    animation: superKennyIn 0.4s ease;
  `;
  banner.innerHTML = `
    <div style="font-size: 5rem; margin-bottom: 20px;">⚖️🦸</div>
    <div>SÜPER KENNY MODU AKTİF!</div>
    <div style="font-size: 1rem; color: #fff; margin-top: 20px; font-family: Oswald, sans-serif;">
      Konami kodunu buldunuz! Kenny her davayı kabul eder!
    </div>
    <div style="margin-top: 30px; font-size: 1.2rem; background: #CC0000; padding: 12px 30px; border: 3px solid #FFD700;">
      (Kapatmak için tıklayın)
    </div>
  `;
  const styleEl = document.createElement('style');
  styleEl.textContent = `@keyframes superKennyIn { from { opacity: 0; transform: scale(0.5); } to { opacity: 1; transform: scale(1); } }`;
  document.head.appendChild(styleEl);
  document.body.appendChild(banner);
  banner.addEventListener('click', () => {
    banner.remove();
    styleEl.remove();
  });
}
