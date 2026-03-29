/* =============================
   Portfolio JS – Muhammed Naseef P K
============================= */

'use strict';

// ── Matrix Canvas ──────────────────────────────────
(function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  const ctx    = canvas.getContext('2d');
  let cols, drops;
  const chars  = '01アイウエオセキュリティ脅威検出NASEEF0xDEAD';

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    cols  = Math.floor(canvas.width / 18);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(6,13,10,0.07)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff6a';
    ctx.font      = '13px JetBrains Mono, monospace';
    drops.forEach((y, i) => {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * 18, y * 18);
      if (y * 18 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  resize();
  window.addEventListener('resize', resize);
  setInterval(draw, 50);
})();


// ── Custom Cursor ──────────────────────────────────
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform  = `translate(${mx}px, ${my}px)`;
  });

  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(animRing);
  }
  animRing();

  document.addEventListener('mousedown', () => {
    dot.style.transform  += ' scale(0.5)';
    ring.style.transform += ' scale(0.7)';
  });
  document.addEventListener('mouseup', () => {
    dot.style.transform  = dot.style.transform.replace(' scale(0.5)', '');
    ring.style.transform = ring.style.transform.replace(' scale(0.7)', '');
  });
})();


// ── Navbar ──────────────────────────────────────────
(function initNavbar() {
  const nav  = document.getElementById('navbar');
  const ham  = document.getElementById('hamburger');
  const menu = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  });

  ham.addEventListener('click', () => {
    menu.classList.toggle('open');
    const spans = ham.querySelectorAll('span');
    menu.classList.contains('open')
      ? (spans[0].style.transform = 'rotate(45deg) translate(5px,5px)',
         spans[1].style.opacity   = '0',
         spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)')
      : (spans[0].style.transform = '',
         spans[1].style.opacity   = '',
         spans[2].style.transform = '');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      document.querySelectorAll('.hamburger span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
})();

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === current);
  });
}


// ── Typewriter ──────────────────────────────────────
(function initTypewriter() {
  const el   = document.getElementById('typewriter');
  const words = [
    'SIEM Management',
    'Threat Hunting',
    'Incident Response',
    'SOC Operations',
    'Cortex XDR',
    'LogRhythm SIEM',
    'Ethical Hacking',
  ];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);

    let delay = deleting ? 60 : 100;
    if (!deleting && ci === word.length + 1) { delay = 1800; deleting = true; }
    if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();
})();


// ── Scroll Reveal ───────────────────────────────────
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
})();


// ── Skill Bars ──────────────────────────────────────
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.dataset.width + '%';
        io.unobserve(el);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(el => io.observe(el));
})();


// ── Counter Animation ────────────────────────────────
(function initCounters() {
  const nums = document.querySelectorAll('.stat-num');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = +el.dataset.target;
        let count    = 0;
        const step   = Math.ceil(target / 40);
        const timer  = setInterval(() => {
          count = Math.min(count + step, target);
          el.textContent = count;
          if (count >= target) clearInterval(timer);
        }, 40);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  nums.forEach(el => io.observe(el));
})();


// ── Contact Form ─────────────────────────────────────
(function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = form.querySelector('.form-btn');
    const span = btn.querySelector('span');
    span.textContent = 'Sending…';
    btn.disabled = true;

    // Simulate send (replace with real endpoint if needed)
    setTimeout(() => {
      span.textContent = '✓ Message Sent!';
      btn.style.background = 'linear-gradient(135deg,#00ff9d,#00d4ff)';
      form.reset();
      setTimeout(() => {
        span.textContent = 'Send Message';
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
})();


// ── Photo fallback ───────────────────────────────────
(function initPhotoFallback() {
  const img = document.getElementById('hero-photo');
  if (!img) return;
  img.addEventListener('error', () => {
    const container = img.closest('.photo-container');
    img.style.display = 'none';
    const div = document.createElement('div');
    div.style.cssText = `
      width:100%; height:100%;
      display:flex; flex-direction:column;
      align-items:center; justify-content:center;
      background: linear-gradient(145deg, #080d17 0%, #0d1935 50%, #0a1628 100%);
    `;
    div.innerHTML = `
      <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="initGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#00ff6a;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#00cc55;stop-opacity:1" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="42" r="24" fill="url(#initGrad)" opacity="0.15"/>
        <circle cx="60" cy="42" r="24" fill="none" stroke="url(#initGrad)" stroke-width="1.5"/>
        <circle cx="60" cy="42" r="10" fill="url(#initGrad)" opacity="0.5"/>
        <ellipse cx="60" cy="90" rx="30" ry="16" fill="url(#initGrad)" opacity="0.12"/>
        <ellipse cx="60" cy="90" rx="30" ry="16" fill="none" stroke="url(#initGrad)" stroke-width="1.5"/>
        <text x="60" y="96" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="600" fill="url(#initGrad)">MNK</text>
      </svg>
      <div style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:#4a5568;margin-top:0.5rem;text-align:center;padding:0 1rem">
        Copy your photo to<br><span style="color:#00ff6a">assets/profile.jpg</span>
      </div>
    `;
    container.appendChild(div);
  });
})();


// ── Glowing cursor trail on cards ────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const x     = ((e.clientX - rect.left) / rect.width)  * 100;
    const y     = ((e.clientY - rect.top)  / rect.height) * 100;
    const glow  = card.querySelector('.project-glow');
    if (glow) {
      glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,212,255,0.08) 0%, transparent 65%)`;
    }
  });
});


// ── Parallax subtle on hero ──────────────────────────
(function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    hero.style.backgroundPositionY = `${y * 0.3}px`;
  });
})();
