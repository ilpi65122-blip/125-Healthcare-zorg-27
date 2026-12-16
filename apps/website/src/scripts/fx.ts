/**
 * Site-wide motion: progress bar, word reveals, parallax, card spotlight, magnetic buttons,
 * cursor light on dark bands. Progressive enhancement: nothing here hides content without JS,
 * and everything is skipped under prefers-reduced-motion.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(pointer: fine)').matches;

// Scroll progress bar
const bar = document.querySelector<HTMLElement>('.progress');
const sun = document.querySelector<HTMLElement>('.progress-sun');
// Parallax elements: data-speed="0.2" moves at 20% of scroll relative to the viewport centre
const par = [...document.querySelectorAll<HTMLElement>('[data-speed]')];
// Zoom-on-scroll images: scale from 1.15 to 1 as the section passes
const zooms = [...document.querySelectorAll<HTMLElement>('[data-zoom]')];

let ticking = false;
function frame() {
  ticking = false;
  const h = document.documentElement;
  const k = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  if (bar) bar.style.transform = `scaleX(${k})`;
  if (sun) { sun.style.left = `${k * 100}%`; sun.style.opacity = k > 0.005 ? '1' : '0'; sun.classList.toggle('is-moon', k > 0.8); }
  if (reduce) return;
  const vh = window.innerHeight;
  for (const el of par) {
    const r = el.parentElement!.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) continue;
    const d = (r.top + r.height / 2 - vh / 2) * Number(el.dataset.speed);
    el.style.setProperty('--py', `${d.toFixed(1)}px`);
  }
  for (const el of zooms) {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) continue;
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    el.style.setProperty('--zoom', (1.18 - p * 0.18).toFixed(4));
  }
}
const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
window.addEventListener('scroll', req, { passive: true });
window.addEventListener('resize', req);
frame();

// Split headings into words for a staggered rise
if (!reduce) {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = '1';
    const words = (el.textContent ?? '').trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent!.trim());
    el.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
  });
}

// Reveal on enter (also drives split words and image wipes)
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.reveal, [data-split], .wipe').forEach((el) => (reduce ? el.classList.add('is-in') : io.observe(el)));

if (!reduce && fine) {
  // Card spotlight + gentle tilt
  document.querySelectorAll<HTMLElement>('.fx-card').forEach((card) => {
    card.addEventListener('pointermove', (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width;
      const y = (ev.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
      card.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
    });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });
  // Magnetic primary buttons
  document.querySelectorAll<HTMLElement>('.pill--primary').forEach((b) => {
    b.addEventListener('pointermove', (ev) => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(ev.clientX - r.left - r.width / 2) * 0.18}px ${(ev.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });
  // Cursor light on dark bands
  document.querySelectorAll<HTMLElement>('[data-glow]').forEach((sec) => {
    sec.addEventListener('pointermove', (ev) => {
      const r = sec.getBoundingClientRect();
      sec.style.setProperty('--gx', `${ev.clientX - r.left}px`);
      sec.style.setProperty('--gy', `${ev.clientY - r.top}px`);
    });
  });
}
