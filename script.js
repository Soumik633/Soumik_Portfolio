const FORMSPREE_ID = "xeeredzg";
const GDRIVE_FOLDER_ID = "YOUR_FOLDER_ID_HERE";
const GDRIVE_RESUME_ID = "YOUR_RESUME_FILE_ID_HERE";
const ENABLE_BACKGROUND_EFFECTS = false;

(function () {
  const btn = document.getElementById('resumeBtn');
  if (btn && GDRIVE_RESUME_ID !== "YOUR_RESUME_FILE_ID_HERE") {
    btn.href = `https://drive.google.com/file/d/${GDRIVE_RESUME_ID}/view`;
  }
})();

const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
cursorDot?.remove();
cursorRing?.remove();

(function () {
  if (!ENABLE_BACKGROUND_EFFECTS) {
    document.getElementById('matrixCanvas')?.remove();
    return;
  }

  const canvas = document.getElementById('matrixCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, cols, drops;
  const chars = '01アイウエオカキクケコ<>/{}[]#@$%PYTHON SQL DATA ML AI'.split('');

  function init() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols = Math.floor(W / 18);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(245,245,240,0.05)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#e94560';
    ctx.font = '13px monospace';
    drops.forEach((y, i) => {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * 18, y * 18);
      if (y * 18 > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }

  init();
  setInterval(draw, 55);
  window.addEventListener('resize', init);
})();

(function () {
  if (!ENABLE_BACKGROUND_EFFECTS) {
    document.getElementById('techParticles')?.remove();
    return;
  }

  const container = document.getElementById('techParticles');
  if (!container) return;
  const icons = ['⚡','🤖','💡','📊','🧠','🔢','🖥️','⌨️','🐍','📈','🔬','💾','🌐','⚙️','📡','🔗','✨','🚀'];

  function spawnParticle() {
    const el = document.createElement('span');
    el.className = 'tech-particle';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = Math.random() * 100 + 'vw';
    const dur = 12 + Math.random() * 18;
    el.style.animationDuration = dur + 's';
    el.style.animationDelay = (Math.random() * -dur) + 's';
    container.appendChild(el);
    setTimeout(() => el.remove(), (dur + 2) * 1000);
  }

  for (let i = 0; i < 18; i++) spawnParticle();
  setInterval(spawnParticle, 1800);
})();

const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 60);
  backToTop?.classList.toggle('visible', window.scrollY > 400);
});

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger?.addEventListener('click', () => navLinks?.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

(function () {
  const el = document.getElementById('typedText');
  if (!el) return;
  const phrases = [
    'B.Tech CSE (Data Science & ML) Student',
    'Aspiring Data Scientist',
    'Python & ML Enthusiast',
    'Competitive Programming',
    'Problem Solver & Developer',
  ];
  const SPEED_TYPE = 55;
  const SPEED_DELETE = 30;
  const PAUSE = 1800;
  let pi = 0, ci = 0, deleting = false;

  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(type, PAUSE);
        return;
      }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? SPEED_DELETE : SPEED_TYPE);
  }

  type();
})();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.classList.remove('reveal-pending');
      revealObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: '120px 0px', threshold: 0.04 });

document.querySelectorAll('.reveal, .edu-item').forEach(el => {
  el.classList.add('reveal-pending');
  revealObserver.observe(el);
});

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const step = Math.ceil(target / 40);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current;
      }, 35);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

document.querySelectorAll('.skills-grid').forEach(grid => {
  grid.querySelectorAll('.skill-card').forEach((card, index) => {
    card.style.setProperty('--skill-delay', `${index * 18}ms`);
  });
});

function openGDriveDoc(fileId, title) {
  const modal = document.getElementById('docModal');
  const frame = document.getElementById('docFrame');
  const titleEl = document.getElementById('modalTitle');
  frame.src = `https://drive.google.com/file/d/${fileId}/preview`;
  titleEl.textContent = title;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openDriveFolder() {
  if (GDRIVE_FOLDER_ID !== "YOUR_FOLDER_ID_HERE") {
    window.open(`https://drive.google.com/drive/folders/${GDRIVE_FOLDER_ID}`, '_blank');
  } else {
    alert('Set your GDRIVE_FOLDER_ID in script.js first!');
  }
}

function openDoc(filePath, title) {
  const modal = document.getElementById('docModal');
  const frame = document.getElementById('docFrame');
  const titleEl = document.getElementById('modalTitle');
  frame.src = filePath;
  titleEl.textContent = title;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDoc() {
  const modal = document.getElementById('docModal');
  const frame = document.getElementById('docFrame');
  modal.classList.remove('open');
  frame.src = '';
  document.body.style.overflow = '';
}

function closeDocModal(event) {
  if (event.target === document.getElementById('docModal')) closeDoc();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDoc();
});

document.getElementById('contactForm')?.addEventListener('submit', async function (e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  const successEl = document.getElementById('formSuccess');
  const errorEl = document.getElementById('formError');
  const formAction = this.getAttribute('action');

  if (!formAction || formAction.includes('YOUR_FORM_ID')) {
    errorEl.innerHTML = '⚠️ <strong>Not set up yet.</strong> In index.html, replace <code>YOUR_FORM_ID</code> in the form action="" with your real Formspree ID.';
    errorEl.style.display = 'flex';
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
  successEl.style.display = 'none';
  errorEl.style.display = 'none';

  try {
    const res = await fetch(formAction, {
      method: 'POST',
      body: new FormData(this),
      headers: { Accept: 'application/json' }
    });

    if (res.ok) {
      this.reset();
      this.style.display = 'none';
      successEl.style.display = 'flex';
    } else {
      const data = await res.json().catch(() => ({}));
      const msg = data.errors ? data.errors.map(err => err.message).join(', ') : 'Submission failed.';
      errorEl.textContent = '⚠️ ' + msg;
      errorEl.style.display = 'flex';
    }
  } catch {
    errorEl.textContent = '⚠️ Network error. Please email me directly.';
    errorEl.style.display = 'flex';
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
  }
});

(function () {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(section => activeObserver.observe(section));
})();

document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) scale(1.03) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

(function () {
  function prepareAccordionLayout(container) {
    let items = Array.from(container.querySelectorAll('.accordion-item'));
    if (!items.length) return;

    items.forEach((item, index) => {
      if (!item.dataset.accordionOrder) {
        item.dataset.accordionOrder = String(index);
      }
    });
    items.sort((a, b) => Number(a.dataset.accordionOrder) - Number(b.dataset.accordionOrder));

    container.querySelectorAll('.accordion-column, .accordion-single').forEach(wrapper => wrapper.remove());

    if (window.matchMedia('(max-width: 900px)').matches) {
      const mobileColumn = document.createElement('div');
      mobileColumn.className = 'accordion-column accordion-column-mobile';
      items.forEach(item => mobileColumn.appendChild(item));
      container.appendChild(mobileColumn);
      return;
    }

    const leftColumn = document.createElement('div');
    const rightColumn = document.createElement('div');
    leftColumn.className = 'accordion-column accordion-column-left';
    rightColumn.className = 'accordion-column accordion-column-right';

    const hasSingleLastItem = items.length % 2 === 1;
    const pairedItems = hasSingleLastItem ? items.slice(0, -1) : items;

    pairedItems.forEach((item, index) => {
      (index % 2 === 0 ? leftColumn : rightColumn).appendChild(item);
    });

    container.appendChild(leftColumn);
    container.appendChild(rightColumn);

    if (hasSingleLastItem) {
      const singleColumn = document.createElement('div');
      singleColumn.className = 'accordion-single';
      singleColumn.appendChild(items[items.length - 1]);
      container.appendChild(singleColumn);
    }
  }

  document.querySelectorAll('.portfolio-accordion').forEach(prepareAccordionLayout);
  window.addEventListener('resize', () => {
    document.querySelectorAll('.portfolio-accordion').forEach(prepareAccordionLayout);
  });

  const items = document.querySelectorAll('.accordion-item');
  items.forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${Math.min(index * 55, 330)}ms`);

    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    if (!trigger || !panel) return;

    const panelPrefix = item.classList.contains('project-accordion-item') ? 'project-panel' : 'cert-panel';
    panel.id = `${panelPrefix}-${index + 1}`;
    trigger.setAttribute('aria-controls', panel.id);

    const syncHeight = () => {
      if (item.classList.contains('is-open')) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    };

    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      panel.setAttribute('aria-hidden', String(!willOpen));
      panel.style.maxHeight = willOpen ? panel.scrollHeight + 'px' : '0px';
    });

    window.addEventListener('resize', syncHeight);
  });
})();

(function () {
  const code = [38,38,40,40,37,39,37,39,66,65];
  let idx = 0;

  document.addEventListener('keydown', (e) => {
    if (e.keyCode === code[idx]) {
      idx++;
      if (idx === code.length) {
        launchConfetti();
        idx = 0;
      }
    } else {
      idx = 0;
    }
  });

  function launchConfetti() {
    const colors = ['#e94560', '#0f3460', '#ffd700', '#00ea64', '#ffffff'];
    for (let i = 0; i < 80; i++) {
      const el = document.createElement('div');
      el.style.cssText = `
        position:fixed;
        top:${Math.random() * 100}vh;
        left:${Math.random() * 100}vw;
        width:${6 + Math.random() * 8}px;
        height:${6 + Math.random() * 8}px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
        pointer-events:none; z-index:9999;
        animation:confettiFall ${1 + Math.random() * 2}s ease forwards;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3000);
    }

    if (!document.getElementById('confettiStyle')) {
      const s = document.createElement('style');
      s.id = 'confettiStyle';
      s.textContent = `@keyframes confettiFall {
        from { transform:translateY(0) rotate(0deg); opacity:1; }
        to { transform:translateY(160px) rotate(720deg); opacity:0; }
      }`;
      document.head.appendChild(s);
    }
  }
})();
