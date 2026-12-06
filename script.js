/* ============================================================
   CAPSOFT HEALTHCARE v3 — script.js
   Particles | Repelling Orbs | Cursor Trail | Navbar
   Scroll Reveal | Stat Counters | 3D Tilt | Modal
   Carousel | Table | Coverflow | Drag Badge
   ============================================================ */

/* ── Particle network — breathing, mouse-repel, connected lines ─ */
(function initParticles() {
  const c = document.getElementById('ptc');
  if (!c) return;
  const ctx = c.getContext('2d');
  let W = 0, H = 0;
  const REPEL = 140, LINK = 120;
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    W = c.width = window.innerWidth;
    H = c.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  /* count scales with viewport area */
  const COUNT = Math.min(90, Math.floor(window.innerWidth * window.innerHeight / 18000));
  const pts = Array.from({ length: COUNT }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .42,
    vy: (Math.random() - .5) * .42,
    r:  Math.random() * 1.9 + .5,
    ph: Math.random() * Math.PI * 2,
  }));

  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  (function draw(ts = 0) {
    ctx.clearRect(0, 0, W, H);

    pts.forEach(p => {
      /* drift + edge wrap */
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;

      /* mouse-repel */
      const dx = p.x - mouse.x, dy = p.y - mouse.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < REPEL * REPEL && d2 > 0.01) {
        const d = Math.sqrt(d2);
        const f = (1 - d / REPEL) * 3.2;
        p.x += (dx / d) * f * 1.6;
        p.y += (dy / d) * f * 1.6;
      }

      /* breathing opacity (sine wave on phase) */
      const a = .3 + .26 * Math.sin(ts / 1400 + p.ph);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(42,122,104,${a * 0.55})`;
      ctx.fill();
    });

    /* connect nearby particles with fading mint lines */
    for (let i = 0; i < pts.length - 1; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(42,122,104,${(1 - d / LINK) * .18})`;
          ctx.lineWidth = .8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  })();
})();



/* ── Mouse-repelling orbs ────────────────────────────────── */
(function initRepelOrbs() {
  const defs = [
    { id: 'orb0', hx: 0.14, hy: 0.28 },
    { id: 'orb1', hx: 0.78, hy: 0.55 },
    { id: 'orb2', hx: 0.48, hy: 0.82 },
    { id: 'orb3', hx: 0.86, hy: 0.18 },
  ];

  const orbs = defs.map(d => {
    const el = document.getElementById(d.id);
    if (!el) return null;
    const x = d.hx * window.innerWidth;
    const y = d.hy * window.innerHeight;
    return { el, hx: d.hx, hy: d.hy, x, y, vx: 0, vy: 0 };
  }).filter(Boolean);

  if (!orbs.length) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  const REPEL_R = 380, REPEL_S = 3.2, DAMP = 0.87, SPRING = 0.03;

  (function loop() {
    const W = window.innerWidth, H = window.innerHeight;
    orbs.forEach(o => {
      const homeX = o.hx * W, homeY = o.hy * H;
      const dx = o.x - mx, dy = o.y - my;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      if (dist < REPEL_R) {
        const f = ((REPEL_R - dist) / REPEL_R) * REPEL_S;
        o.vx += (dx / dist) * f;
        o.vy += (dy / dist) * f;
      }
      o.vx += (homeX - o.x) * SPRING;
      o.vy += (homeY - o.y) * SPRING;
      o.vx *= DAMP; o.vy *= DAMP;
      o.x += o.vx; o.y += o.vy;
      const ow = o.el.offsetWidth / 2, oh = o.el.offsetHeight / 2;
      o.el.style.transform = `translate(${(o.x - ow).toFixed(1)}px,${(o.y - oh).toFixed(1)}px)`;
    });
    requestAnimationFrame(loop);
  })();
})();

/* ── Navbar hamburger & click-only dropdown triggers ─────── */
(function initNav() {
  const ham  = document.getElementById('ham');
  const menu = document.getElementById('navMenu');
  if (!ham || !menu) return;

  function closeAllDropdowns(exceptNi) {
    menu.querySelectorAll('.ni.open').forEach(item => {
      if (item === exceptNi) return;
      item.classList.remove('open');
      const trig = item.querySelector('.nl');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    });
  }

  ham.addEventListener('click', () => {
    menu.classList.toggle('open');
    ham.setAttribute('aria-expanded', menu.classList.contains('open'));
  });

  menu.querySelectorAll('.ni').forEach(ni => {
    const trigger = ni.querySelector('.nl');
    const dd = ni.querySelector('.dd');
    if (!trigger || !dd) return;

    trigger.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !ni.classList.contains('open');
      closeAllDropdowns(ni);
      ni.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      if (!willOpen && typeof trigger.blur === 'function') trigger.blur();
    });

    dd.querySelectorAll('a').forEach(subLink => {
      subLink.addEventListener('click', () => {
        closeAllDropdowns(null);
        menu.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
      });
    });
  });

  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) closeAllDropdowns(null);
    if (!ham.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      ham.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllDropdowns(null);
  });
})();

/* ── Scroll progress bar at top of viewport ──────────────── */
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  function update() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? window.scrollY / h : 0;
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

/* ── Button ripple on click ──────────────────────────────── */
(function initRipple() {
  const sel = '.btn, .nav-cta, .sl-cta, .sbtn, .tbl-sbtn, .msub, .f-btn';
  document.addEventListener('click', e => {
    const btn = e.target.closest(sel);
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = (e.clientX - r.left) + 'px';
    ripple.style.top  = (e.clientY - r.top)  + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
})();


/* ── Auto-tag content elements for scroll reveal ─────────── */
(function autoTagReveal() {
  /* Section-level reveal */
  document.querySelectorAll('section.sec, section.hero, section.vid-sec, section.bio-sec, section.fac-sec, section.ther-sec, section.qual-sec, section.prod-sec, section.dir-sec, section.rev-sec, section.seo-sec, section.cert-sec, section.inner-hero, section.vals-sec, section.about-sec, section.port-sec, section.ing-sec').forEach(sec => {
    if (!sec.classList.contains('hero')) sec.classList.add('sec-rv');
  });

  /* Inline / content reveal */
  const sel = [
    '.h1','.h2','.h3',
    '.tag','.lead','.about-lead','.vid-head','.vid-sub',
    '.sl-wrap','.qcard','.c3d-par','.stat','.cbadge',
    '.rcard','.rev-sum',
    '.sgb','.t-pill','.ptg','.cf-img','.adv-item',
    '.stat-chip','.drag-badge',
    '.chart-wrap','.ing-tbl','.tbl-ctrl','.pagination',
    '.vid-wrap','.iso-panel','.spc','.seo-h','.seo-h2','.seo-p','.seo-li',
    '.fc','.footer-bar',
    '.dir-txt .mp','.dir-txt .signoff',
    '.bio-cta','.fac-cta','.port-p','.port-banner'
  ].join(',');

  document.querySelectorAll(sel).forEach(el => {
    if (!el.classList.contains('rv') && !el.classList.contains('sec-rv')) el.classList.add('rv');
  });

  /* Images scale-in */
  document.querySelectorAll('.sg-2col img, .port-banner img, .orbit-frame img, .cf-img')
    .forEach(img => { if (!img.classList.contains('img-rv')) img.classList.add('img-rv'); });

  /* Stagger children within grids */
  document.querySelectorAll('.vals-grid, .bio-grid, .qual-grid, .stats-row, .pills-wrap, .port-tags, .rev-cards, .certs-row, .seo-list, .adv-grid, .sg-bullets, .footer-g').forEach(grid => {
    Array.from(grid.children).forEach((child, i) => {
      const delay = Math.min(i * 55, 440);
      if (!child.style.transitionDelay) child.style.transitionDelay = delay + 'ms';
    });
  });
})();

/* ── Scroll reveal observer ──────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.rv, .sec-rv, .img-rv');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ── Stat counter animation (0 → target) ────────────────── */
(function initStatCounters() {
  const els = document.querySelectorAll('.stat__n[data-count]');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const dur = 2200;
      const start = performance.now();
      el.classList.add('counting');

      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        /* ease-out cubic */
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) {
          requestAnimationFrame(tick);
        } else {
          el.classList.remove('counting');
        }
      })(start);

      io.unobserve(el);
    });
  }, { threshold: 0.6 });

  /* start at 0 so they're blank until visible */
  els.forEach(el => { el.textContent = '0'; io.observe(el); });
})();

/* ── 3D smooth-tilt for all card types ───────────────────── */
(function initTilt() {
  /* sl-wrap → subtle tilt on the inner sl-card */
  document.querySelectorAll('.sl-wrap').forEach(wrap => {
    const card = wrap.querySelector('.sl-card');
    if (!card) return;
    wrap.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const y = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      card.style.transform =
        `perspective(1200px) rotateY(${(x * 3.5).toFixed(2)}deg) rotateX(${(-y * 3.5).toFixed(2)}deg) translateZ(2px)`;
    });
    wrap.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* stat cards */
  document.querySelectorAll('.stat').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const y = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      card.style.transform =
        `perspective(1000px) rotateY(${(x * 4).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* quality + review cards */
  document.querySelectorAll('.qcard, .rcard').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const y = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      card.style.transform =
        `perspective(1000px) rotateY(${(x * 3.5).toFixed(2)}deg) rotateX(${(-y * 3.5).toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();

/* ── Enquiry Modal ───────────────────────────────────────── */
function openModal(interest) {
  const bg = document.getElementById('modalBg');
  if (!bg) return;
  bg.classList.add('on');
  document.body.style.overflow = 'hidden';
  if (interest) { const f = document.getElementById('modalInterest'); if (f) f.value = interest; }
}

function closeModal() {
  const bg = document.getElementById('modalBg');
  if (!bg) return;
  bg.classList.remove('on');
  document.body.style.overflow = '';
}

document.addEventListener('click', e => {
  const bg = document.getElementById('modalBg');
  if (bg && e.target === bg) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const CONTACT_EMAIL = 'quadbiotech@gmail.com';
const CONTACT_WA_NUMBER = '919896265464';
const CONTACT_PHONE_DISPLAY = '+91-9896265464';
const REQUEST_TIMEOUT_MS = 8500;

function getAjaxFormEndpoint(actionUrl) {
  if (!actionUrl) return 'https://formsubmit.co/ajax/' + CONTACT_EMAIL;
  if (actionUrl.includes('formsubmit.co/ajax/')) return actionUrl;
  return actionUrl.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/');
}

async function fetchWithTimeout(url, options, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function tryJsonSubmit(url, formData, timeoutMs) {
  const res = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: formData,
  }, timeoutMs);
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (!ct.includes('application/json')) {
    throw new Error(`Unexpected response (${res.status})`);
  }
  const data = await res.json();
  const accepted = res.ok && data && data.success !== 'false' && data.success !== false;
  if (!accepted) {
    throw new Error((data && data.message) ? String(data.message) : `Status ${res.status}`);
  }
  return data;
}

function collectEnquiryDetails(formData) {
  const lines = [];
  for (const [key, val] of formData.entries()) {
    const cleaned = String(val || '').trim();
    if (!cleaned || key.startsWith('_')) continue;
    lines.push(`${key}: ${cleaned}`);
  }
  return lines;
}

function renderFormFeedback(form, { ok, title, subtitle, waUrl, mailUrl }) {
  let box = form.querySelector('.form-feedback');
  if (!box) {
    box = document.createElement('div');
    form.appendChild(box);
  }
  box.className = 'form-feedback' + (ok ? '' : ' form-feedback--warn');
  box.textContent = '';

  const t = document.createElement('div');
  t.className = 'ff-title';
  t.textContent = title;
  box.appendChild(t);

  const s = document.createElement('div');
  s.className = 'ff-sub';
  s.textContent = subtitle;
  box.appendChild(s);

  const actions = document.createElement('div');
  actions.className = 'ff-actions';

  const waBtn = document.createElement('a');
  waBtn.className = 'ff-btn ff-btn--wa';
  waBtn.href = waUrl;
  waBtn.target = '_blank';
  waBtn.rel = 'noopener noreferrer';
  waBtn.textContent = `Send on WhatsApp (${CONTACT_PHONE_DISPLAY})`;
  actions.appendChild(waBtn);

  if (!ok) {
    const mailBtn = document.createElement('a');
    mailBtn.className = 'ff-btn ff-btn--mail';
    mailBtn.href = mailUrl;
    mailBtn.textContent = `Open Email App (${CONTACT_EMAIL})`;
    actions.appendChild(mailBtn);
  }

  box.appendChild(actions);
}

async function submitForm(form, successMsg) {
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn ? btn.textContent : '';
  if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

  const formData = new FormData(form);
  const details = collectEnquiryDetails(formData);
  const subject = String(formData.get('_subject') || 'New Enquiry — Quad Biotech website');
  const bodyText = `*${subject}*\n\n` + details.join('\n');
  const waUrl = `https://wa.me/${CONTACT_WA_NUMBER}?text=${encodeURIComponent(bodyText)}`;
  const mailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details.join('\n'))}`;
  const endpoint = getAjaxFormEndpoint(form.getAttribute('action'));
  let lastError = null;

  try {
    let delivered = false;

    // 1. Primary: same-origin cPanel PHP mailer when running on HTTP(S) PHP hosting
    if (window.location.protocol.startsWith('http')) {
      try {
        await tryJsonSubmit('send-enquiry.php', new FormData(form), 7000);
        delivered = true;
      } catch (phpErr) {
        lastError = phpErr;
      }
    }

    // 2. Fallback: FormSubmit AJAX with strict timeout so UI never freezes
    if (!delivered) {
      await tryJsonSubmit(endpoint, new FormData(form), REQUEST_TIMEOUT_MS);
    }

    form.reset();
    renderFormFeedback(form, {
      ok: true,
      title: successMsg,
      subtitle: `Forwarded to ${CONTACT_EMAIL}. Want an instant reply? Forward the exact same details to our WhatsApp (${CONTACT_PHONE_DISPLAY}):`,
      waUrl,
      mailUrl,
    });
  } catch (err) {
    console.error(err || lastError);
    const reason = (err && err.name === 'AbortError')
      ? 'Email relay timed out'
      : (err && err.message ? err.message : 'Email relay unavailable');
    renderFormFeedback(form, {
      ok: false,
      title: `Could not complete email relay (${CONTACT_EMAIL})`,
      subtitle: `${reason}. Send your filled enquiry instantly via WhatsApp (${CONTACT_PHONE_DISPLAY}) or your Email app below:`,
      waUrl,
      mailUrl,
    });
  } finally {
    if (btn) { btn.textContent = originalText; btn.disabled = false; }
  }
}

function handleEnquiry(e) {
  e.preventDefault();
  submitForm(e.target, 'Thank you! Enquiry sent to quadbiotech@gmail.com.');
  return false;
}

function handleFooterForm(e) {
  e.preventDefault();
  submitForm(e.target, 'Message sent to quadbiotech@gmail.com.');
  return false;
}


/* ── Product marquee — infinite loop, pause on hover, 3D tilt ── */
(function initMarquee() {
  const track = document.getElementById('prodTrack');
  if (!track) return;

  /* Duplicate original set so translateX(-50%) loops seamlessly */
  const originals = Array.from(track.children);
  originals.forEach(el => {
    const clone = el.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.classList.remove('rv', 'img-rv', 'in');
    track.appendChild(clone);
  });

  /* Apply smooth JS 3D tilt to every pcard (originals + clones) */
  track.querySelectorAll('.pcard').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const y = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      card.style.transform =
        `perspective(1100px) rotateY(${(x * 4.5).toFixed(1)}deg) rotateX(${(-y * 4.5).toFixed(1)}deg) translateZ(6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();

/* ── Ingredients table search + pagination ───────────────── */
(function initTable() {
  const tbl    = document.getElementById('ingTable');
  const search = document.getElementById('tblSearch');
  const pgWrap = document.getElementById('pagination');
  if (!tbl) return;

  const ROWS_PER_PAGE = 5;
  let curPage = 1;

  function getRows() { return Array.from(tbl.querySelectorAll('tbody tr')); }

  function filterTable() {
    const q = (search ? search.value : '').trim().toLowerCase();
    getRows().forEach(r => r.classList.toggle('row-hide', q.length > 0 && !r.textContent.toLowerCase().includes(q)));
    curPage = 1;
    renderPages();
  }

  function visibleRows() { return getRows().filter(r => !r.classList.contains('row-hide')); }

  function renderPages() {
    const rows      = visibleRows();
    const pageCount = Math.ceil(rows.length / ROWS_PER_PAGE);
    const start     = (curPage - 1) * ROWS_PER_PAGE;
    const end       = start + ROWS_PER_PAGE;

    rows.forEach((r, i) => { r.style.display = (i >= start && i < end) ? '' : 'none'; });

    if (!pgWrap) return;
    pgWrap.innerHTML = '';

    for (let p = 1; p <= pageCount; p++) {
      const btn = document.createElement('button');
      btn.className = 'pgb' + (p === curPage ? ' on' : '');
      btn.textContent = p;
      btn.addEventListener('click', () => { curPage = p; renderPages(); });
      pgWrap.appendChild(btn);
    }

    if (pageCount > 1) {
      const nx = document.createElement('button');
      nx.className = 'pgb'; nx.textContent = '›';
      nx.addEventListener('click', () => { if (curPage < pageCount) { curPage++; renderPages(); } });
      pgWrap.appendChild(nx);

      const ls = document.createElement('button');
      ls.className = 'pgb'; ls.textContent = '»';
      ls.addEventListener('click', () => { curPage = pageCount; renderPages(); });
      pgWrap.appendChild(ls);
    }
  }

  window.filterTable = filterTable;
  renderPages();
})();

/* ── Coverflow click to center ───────────────────────────── */
(function initCoverflow() {
  document.querySelectorAll('.cf-img').forEach(img => {
    img.addEventListener('click', () => {
      document.querySelectorAll('.cf-img').forEach(i => i.classList.remove('c'));
      img.classList.add('c');
    });
  });
})();

/* ── Smooth anchor links ─────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
