// Hamburger menu
const hamburger = document.querySelector('.nav-hamburger');
const mobileNav = document.getElementById('nav-mobile');

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileNav.setAttribute('aria-hidden', 'true');
}

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  mobileNav.setAttribute('aria-hidden', String(!isOpen));
});

// Close on outside click
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
    closeMobileMenu();
  }
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileMenu();
});

// Nav smooth scroll with fixed-header offset
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    closeMobileMenu();
    const navHeight = document.querySelector('nav').offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Ticker pause on hover
const ticker = document.querySelector('.ticker');
const tickerWrap = document.querySelector('.ticker-wrap');
if (ticker && tickerWrap) {
  tickerWrap.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
  tickerWrap.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
}

// Hero carousel: each later slide is downloaded only just before it is shown
const slides = document.querySelectorAll('.hero-slide');
if (slides.length > 1) {
  let current = 0;

  const load = img => {
    img.parentElement.querySelectorAll('[data-srcset]').forEach(source => {
      source.srcset = source.dataset.srcset;
      source.removeAttribute('data-srcset');
    });
    if (img.dataset.src) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    }
  };

  window.addEventListener('load', () => {
    load(slides[1]);
    setInterval(() => {
      const next = (current + 1) % slides.length;
      // wait for the next image rather than fading to a blank slide
      if (!slides[next].complete) return;
      slides[current].classList.remove('active');
      slides[next].classList.add('active');
      current = next;
      load(slides[(current + 1) % slides.length]);
    }, 5000);
  });


  // ZEFFY SIGNUP FORM
  const signup = document.querySelector('#zeffy-signup-form');
  if (signup) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const script = document.createElement('script');
      script.src = 'https://www.zeffy.com/embed/v2/zeffy-embed.js';
      script.onerror = () => {
        signup.querySelector('[data-zeffy-embed-fallback]').style.display = 'block';
        signup.querySelectorAll('iframe[data-zeffy-embed-src]')
          .forEach(f => f.src = f.dataset.zeffyEmbedSrc);
      };
      document.body.appendChild(script);
    }, { rootMargin: '600px' });
    observer.observe(signup);
  }
}

  // ZEFFY DONATION FORM
  const dialog = document.querySelector('#donate');
  document.querySelectorAll('[data-donate]').forEach(button => {
    button.addEventListener('click', () => {
      const frame = dialog.querySelector('iframe');
      if (!frame.src) frame.src = 'https://www.zeffy.com/embed/donation-form/festival-launch-fundraiser';
      dialog.showModal();
    });
  });

// MailerLite form handled via Universal script in <head>
