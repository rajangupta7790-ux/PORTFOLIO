// ===== AOS INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initDoor();
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true, offset: 60 });
  }
  initParticles();
  initTyped();
  initScrollSpy();
  initHamburger();
  initTheme();
  initProjectFilter();
  initContactForm();
  initScrollTop();
  initTilt();
  initScrollProgress();
  initScratch();
});

// ===== PARTICLES =====
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const isDark = () => !document.body.classList.contains('light-mode');

  for (let i = 0; i < 70; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const color = isDark() ? '0,212,255' : '0,140,180';
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${p.alpha})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });
    // Draw connections
    particles.forEach((p, i) => {
      for (let j = i + 1; j < particles.length; j++) {
        const d = Math.hypot(p.x - particles[j].x, p.y - particles[j].y);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${color},${0.06 * (1 - d/100)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// ===== TYPED TEXT =====
function initTyped() {
  const el = document.getElementById('typedRole');
  if (!el) return;
  const roles = ['Python Developer', 'Backend Engineer', 'Full Stack Developer', 'PHP Developer', 'Next.js Developer', 'SQL Developer', 'Machine Learning Enthusiast'];
  let i = 0, j = 0, deleting = false;
  function type() {
    const current = roles[i];
    el.textContent = deleting ? current.slice(0, j--) : current.slice(0, j++);
    if (!deleting && j === current.length + 1) {
      deleting = true;
      setTimeout(type, 1600);
      return;
    }
    if (deleting && j < 0) {
      deleting = false;
      i = (i + 1) % roles.length;
      j = 0;
    }
    setTimeout(type, deleting ? 55 : 90);
  }
  type();
}

// ===== SCROLL SPY =====
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  const nav = document.getElementById('navbar');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => obs.observe(s));

  // Scroll opacity
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 50
      ? 'rgba(8,12,20,0.97)' : 'rgba(8,12,20,0.85)';
    if (document.body.classList.contains('light-mode')) {
      nav.style.background = window.scrollY > 50
        ? 'rgba(240,244,250,0.99)' : 'rgba(240,244,250,0.88)';
    }
  });
}

// ===== HAMBURGER =====
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

// ===== THEME TOGGLE =====
function initTheme() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const saved = localStorage.getItem('theme');
  if (saved === 'light') applyLight();

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const icon = btn.querySelector('i');
    if (document.body.classList.contains('light-mode')) {
      icon.className = 'fa-solid fa-moon';
      localStorage.setItem('theme', 'light');
    } else {
      icon.className = 'fa-solid fa-sun';
      localStorage.setItem('theme', 'dark');
    }
  });
  function applyLight() {
    document.body.classList.add('light-mode');
    const icon = btn.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-moon';
  }
}

// ===== PROJECT FILTER =====
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cats = card.dataset.category || '';
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// ===== CONTACT FORM =====
function initContactForm() {
//   const form = document.getElementById('contactForm');
//   const success = document.getElementById('formSuccess');
//   if (!form) return;

//   form.addEventListener('submit', e => {
//     e.preventDefault();
//     let valid = true;

//     const fields = [
//       { id: 'name', errId: 'nameError', msg: 'Please enter your name.' },
//       { id: 'email', errId: 'emailError', msg: 'Please enter a valid email.', isEmail: true },
//       { id: 'subject', errId: 'subjectError', msg: 'Please enter a subject.' },
//       { id: 'message', errId: 'messageError', msg: 'Please enter a message.' },
//     ];

//     fields.forEach(f => {
//       const el = document.getElementById(f.id);
//       const errEl = document.getElementById(f.errId);
//       if (!el) return;
//       const val = el.value.trim();
//       let fieldOk = val.length > 0;
//       if (f.isEmail) fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
//       if (!fieldOk) {
//         errEl.textContent = f.msg;
//         el.style.borderColor = '#ff6b6b';
//         valid = false;
//       } else {
//         errEl.textContent = '';
//         el.style.borderColor = '';
//       }
//     });

//     if (!valid) return;

//     // Simulate send (mailto fallback)
//     const name = document.getElementById('name').value.trim();
//     const email = document.getElementById('email').value.trim();
//     const subject = document.getElementById('subject').value.trim();
//     const message = document.getElementById('message').value.trim();

//     const mailtoLink = `mailto:rajangupta7790@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
//     window.location.href = mailtoLink;

//     form.style.display = 'none';
//     success.style.display = 'block';
//     showToast('Message sent successfully! 🎉');
//   });

  // Netlify form handling - form submits naturally
  // No custom submission needed
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== SCROLL TO TOP =====
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}


// ===== 3D TILT ON CARDS =====
function initTilt() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.project-card, .achievement-card, .edu-card').forEach(el => {
    el.addEventListener('mousemove', e => {
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      el.style.transition = 'transform 0.08s ease-out';
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transition = '';
      el.style.transform = '';
    });
  });
}

// ===== SCROLL PROGRESS BAR =====
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scrollProgress';
  document.body.appendChild(bar);
  const update = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}


// ===== SCRATCH CARD (About photo) =====
function initScratch() {
  const wrap = document.querySelector('.about-img-wrap');
  const img = wrap && wrap.querySelector('.about-img');
  if (!wrap || !img) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'scratch-canvas';
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Scratch card covering my photo. Press Enter to reveal it.');
  wrap.appendChild(canvas);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  let w = 0, h = 0, touched = false, done = false, drawing = false, last = null, moves = 0;

  function paint() {
    const r = img.getBoundingClientRect();
    w = Math.round(r.width); h = Math.round(r.height);
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#1b2638'); g.addColorStop(0.5, '#4a5b78'); g.addColorStop(1, '#1b2638');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) {
      ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.14) + ')';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#00d4ff';
    ctx.font = '700 22px Poppins, sans-serif';
    ctx.fillText('Scratch here', w / 2, h / 2 - 6);
    ctx.fillStyle = '#e8edf5';
    ctx.font = '400 13px Poppins, sans-serif';
    ctx.fillText('to see who is behind the code', w / 2, h / 2 + 20);
  }

  function reveal() {
    if (done) return;
    done = true;
    canvas.style.pointerEvents = 'none';
    canvas.style.transition = 'opacity 0.6s ease';
    canvas.style.opacity = '0';
    setTimeout(() => canvas.remove(), 700);
  }

  function clearedRatio() {
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < d.length; i += 64) { total++; if (d[i] < 40) clear++; }
    return clear / total;
  }

  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function scratch(e) {
    const p = pos(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 40;
    ctx.beginPath();
    ctx.moveTo(last ? last.x : p.x, last ? last.y : p.y);
    ctx.lineTo(p.x + 0.01, p.y);
    ctx.stroke();
    last = p;
    touched = true;
    if (++moves % 10 === 0 && clearedRatio() > 0.5) reveal();
  }

  canvas.addEventListener('pointerdown', e => {
    drawing = true; last = null;
    canvas.setPointerCapture(e.pointerId);
    scratch(e);
  });
  canvas.addEventListener('pointermove', e => { if (drawing) scratch(e); });
  const stop = () => { drawing = false; last = null; if (!done && touched && clearedRatio() > 0.5) reveal(); };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);
  canvas.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } });

  paint();
  if (!img.complete) img.addEventListener('load', () => { if (!touched) paint(); });
  if ('ResizeObserver' in window) {
    let lastW = w;
    new ResizeObserver(() => {
      const nw = Math.round(img.getBoundingClientRect().width);
      if (!done && !touched && nw !== lastW) { lastW = nw; paint(); }
    }).observe(img);
  }
}


// ===== PROJECTS DOOR (click to open, walk in, projects appear) =====
function initDoor() {
  const sec = document.getElementById('projects');
  const stage = document.getElementById('doorStage');
  const btn = document.getElementById('doorBtn');
  const reveal = document.getElementById('projectsReveal');
  const back = document.getElementById('doorBack');
  if (!sec || !stage || !btn || !reveal) return;

  sec.classList.add('door-enabled');
  // These cards animate in after the door opens, so AOS must not manage them
  reveal.querySelectorAll('[data-aos]').forEach(el => el.removeAttribute('data-aos'));
  reveal.querySelectorAll('.project-card').forEach((c, i) => c.style.setProperty('--i', i));

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduce ? 'auto' : 'smooth';
  let busy = false;

  function openDoor() {
    if (busy || sec.classList.contains('is-open')) return;
    busy = true;
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    const finish = () => {
      sec.classList.add('is-open');
      busy = false;
      sec.scrollIntoView({ behavior, block: 'start' });
      reveal.focus({ preventScroll: true });
    };
    if (reduce) { finish(); return; }
    setTimeout(() => stage.classList.add('entering'), 900);
    setTimeout(finish, 1900);
  }

  function closeDoor() {
    sec.classList.remove('is-open');
    stage.classList.remove('entering');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    sec.scrollIntoView({ behavior, block: 'start' });
    btn.focus({ preventScroll: true });
  }

  btn.addEventListener('click', openDoor);
  if (back) back.addEventListener('click', closeDoor);

  // Knock once when the door scrolls into view, to invite a click
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setTimeout(() => {
            btn.classList.add('knock');
            setTimeout(() => btn.classList.remove('knock'), 1500);
          }, 400);
          io.disconnect();
        }
      });
    }, { threshold: 0.6 });
    io.observe(stage);
  }
}