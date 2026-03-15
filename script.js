

(function () {
  'use strict';

  /* ============================================================
     SCROLL PROGRESS BAR
     ============================================================ */
  const progressBar = document.getElementById('scroll-progress');

  function updateProgress() {
    const scrolled  = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct       = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });


  /* ============================================================
     STICKY NAV — scroll effect
     ============================================================ */
  const header = document.getElementById('site-header');

  function handleScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateProgress();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  /* ============================================================
     BACK TO TOP
     ============================================================ */
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', function () {
    if (backToTop) {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ============================================================
     MOBILE NAV TOGGLE
     ============================================================ */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        navToggle.focus();
      }
    });
  }


  /* ============================================================
     SMOOTH SCROLL + URL UPDATE
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 72;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - headerHeight,
        behavior: 'smooth'
      });
      history.pushState(null, '', targetId);
    });
  });


  /* ============================================================
     ACTIVE NAV LINK
     ============================================================ */
  const sections   = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function setActiveNavLink() {
    const scrollPos = window.scrollY + (header ? header.offsetHeight : 72) + 10;
    let current = '';
    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) current = section.getAttribute('id');
    });
    navAnchors.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', setActiveNavLink, { passive: true });
  setActiveNavLink();


  /* ============================================================
     SCROLL REVEAL — IntersectionObserver
     covers .reveal, .reveal-left, .reveal-right
     ============================================================ */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }


  /* ============================================================
     PARTICLE CANVAS — hero background
     ============================================================ */
  (function initParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx    = canvas.getContext('2d');
    let W, H, particles = [], animFrame;

    // Respect reduced motion preference
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    function resize() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    var COUNT = Math.min(80, Math.floor((W * H) / 14000));

    function Particle() {
      this.reset();
    }
    Particle.prototype.reset = function () {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.4;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.45 + 0.1;
      this.color = Math.random() > 0.6
        ? 'rgba(255,107,0,'  + this.alpha + ')'
        : 'rgba(255,255,255,' + this.alpha * 0.5 + ')';
    };
    Particle.prototype.update = function () {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < -10) this.x = W + 10;
      if (this.x > W + 10) this.x = -10;
      if (this.y < -10) this.y = H + 10;
      if (this.y > H + 10) this.y = -10;
    };

    // Build particles
    COUNT = Math.min(100, Math.floor((W * H) / 12000));
    for (var i = 0; i < COUNT; i++) {
      particles.push(new Particle());
    }

    // Mouse repel
    var mouse = { x: -999, y: -999 };
    var heroEl = document.querySelector('.hero');
    if (heroEl) {
      heroEl.addEventListener('mousemove', function (e) {
        var rect = heroEl.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      }, { passive: true });
      heroEl.addEventListener('mouseleave', function () {
        mouse.x = -999; mouse.y = -999;
      });
    }

    function drawLine(a, b, dist, maxDist) {
      var alpha = (1 - dist / maxDist) * 0.18;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255,107,0,' + alpha + ')';
      ctx.lineWidth   = 0.6;
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    var MAX_LINK = 130;

    function tick() {
      ctx.clearRect(0, 0, W, H);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];

        // Repel from cursor
        var dx = p.x - mouse.x;
        var dy = p.y - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 90) {
          var force = (90 - dist) / 90;
          p.vx += (dx / dist) * force * 0.04;
          p.vy += (dy / dist) * force * 0.04;
          // Speed cap
          var spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          if (spd > 1.2) { p.vx = (p.vx / spd) * 1.2; p.vy = (p.vy / spd) * 1.2; }
        }

        p.update();

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Draw connections
        for (var j = i + 1; j < particles.length; j++) {
          var q    = particles[j];
          var ddx  = p.x - q.x;
          var ddy  = p.y - q.y;
          var d    = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < MAX_LINK) drawLine(p, q, d, MAX_LINK);
        }
      }

      animFrame = requestAnimationFrame(tick);
    }

    // Pause when not visible for perf
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        tick();
      } else {
        cancelAnimationFrame(animFrame);
      }
    });
    io.observe(canvas);
  })();


  /* ============================================================
     CUSTOM CURSOR
     ============================================================ */
  (function initCursor() {
    var dot  = document.querySelector('.cursor-dot');
    var ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    // Only on true pointer devices
    if (!window.matchMedia('(hover: hover)').matches) return;

    var cx = -100, cy = -100;
    var rx = -100, ry = -100;

    document.addEventListener('mousemove', function (e) {
      cx = e.clientX; cy = e.clientY;
    }, { passive: true });

    // Smooth ring follow
    function animCursor() {
      rx += (cx - rx) * 0.14;
      ry += (cy - ry) * 0.14;
      dot.style.left  = cx + 'px';
      dot.style.top   = cy + 'px';
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animCursor);
    }
    animCursor();

    // Expand on interactive elements
    var hoverEls = document.querySelectorAll(
      'a, button, .btn, .service-card, .pill, .sector-tag, .audience-card, .pipeline-step'
    );
    hoverEls.forEach(function (el) {
      el.addEventListener('mouseenter', function () { ring.classList.add('hover-expand'); });
      el.addEventListener('mouseleave', function () { ring.classList.remove('hover-expand'); });
    });

    document.addEventListener('mouseleave', function () {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    });
  })();


  /* ============================================================
     COUNTER ANIMATION — hero stats
     ============================================================ */
  (function initCounters() {
    var counters = document.querySelectorAll('.counter-num[data-target]');
    if (!counters.length) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateCounter(el) {
      var target   = parseInt(el.dataset.target, 10);
      var duration = prefersReduced ? 0 : 1400;
      var start    = null;

      function step(ts) {
        if (!start) start = ts;
        var pct = Math.min((ts - start) / duration, 1);
        // ease out cubic
        var eased = 1 - Math.pow(1 - pct, 3);
        el.textContent = Math.round(eased * target);
        if (pct < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    }

    if ('IntersectionObserver' in window) {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      counters.forEach(function (c) { counterObserver.observe(c); });
    } else {
      counters.forEach(function (c) { c.textContent = c.dataset.target; });
    }
  })();


  /* ============================================================
     TYPEWRITER — cycles through rotating words in hero headline
     ============================================================ */
  (function initTypewriter() {
    var target = document.getElementById('typewriter-word');
    if (!target) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    var words = ['Digital Risk', 'AI Governance', 'Cyber Resilience', 'Tech Risk'];
    var wi = 0, ci = 0, deleting = false;
    var delay = 110;

    function type() {
      var word    = words[wi];
      var display = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
      target.textContent = display;

      if (!deleting && ci > word.length) {
        deleting = true;
        delay = 1800; // pause before deleting
      } else if (deleting && ci < 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        ci = 0;
        delay = 300;
      } else {
        delay = deleting ? 60 : 110;
      }

      setTimeout(type, delay);
    }

    // Small initial delay so page load settles
    setTimeout(type, 1200);
  })();


  /* ============================================================
     HERO CURSOR GLOW (mouse parallax)
     ============================================================ */
  var heroEl   = document.querySelector('.hero');
  var heroGlow = document.querySelector('.hero-glow');

  if (heroEl && heroGlow) {
    heroEl.addEventListener('mousemove', function (e) {
      var rect = heroEl.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width)  * 100;
      var y = ((e.clientY - rect.top)  / rect.height) * 100;
      heroGlow.style.left      = x + '%';
      heroGlow.style.top       = y + '%';
      heroGlow.style.transform = 'translate(-50%, -50%)';
    }, { passive: true });
  }


  /* ============================================================
     CONTACT FORM VALIDATION
     ============================================================ */
  var form        = document.getElementById('contact-form');
  var formSuccess = document.getElementById('form-success');
  var formError   = document.getElementById('form-error');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      formSuccess.style.display = 'none';
      formError.style.display   = 'none';
      formError.textContent     = '⚠️ Please fill in all required fields.';

      var firstName = form.querySelector('#first-name').value.trim();
      var lastName  = form.querySelector('#last-name').value.trim();
      var email     = form.querySelector('#email').value.trim();

      if (!firstName || !lastName || !email) {
        formError.style.display = 'block';
        formError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) {
        formError.textContent = '⚠️ Please enter a valid email address.';
        formError.style.display = 'block';
        return;
      }

      var submitBtn = form.querySelector('.form-submit');
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(function () {
        formSuccess.style.display = 'block';
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        form.reset();
        submitBtn.textContent = 'Send Message →';
        submitBtn.disabled = false;
      }, 1200);
    });
  }

})();
