/* ===================================================================
   Abdullahi Shuaibu - portfolio script
   Edit PROJECTS and CERTIFICATIONS below to update the site.
   For a project, set  live: 'https://...'  or  code: 'https://github.com/...'
   and the buttons appear automatically.
=================================================================== */

const PROJECTS = [
  {
    title: 'Hospital Connect System',
    type: 'Full-stack',
    stack: 'Spring Boot 6 · MySQL · HTML · CSS',
    summary: 'A full-stack hospital management and appointment booking platform. Patients can book appointments, track vaccines and request ambulance services.',
    focus: 'Backend enterprise system design and deployment.',
    live: '', code: ''
  },
  {
    title: 'MealMove',
    type: 'Microservices',
    stack: 'Java · Spring Boot · Kafka · PostgreSQL · Docker',
    summary: 'A campus food delivery platform designed as microservices that talk to each other through Apache Kafka, each with its own PostgreSQL database, packaged with Docker.',
    focus: 'Service boundaries, event-driven messaging and containerised deployment.',
    live: '', code: ''
  },
  {
    title: 'Spring Security Demo',
    type: 'Security',
    stack: 'Spring Boot 6 · Spring Security · JWT · OAuth 2',
    summary: 'A secure web application using modern Spring Boot 6 security, with JWT authentication and OAuth 2 sign-in.',
    focus: 'Authentication, authorisation and token-based security.',
    live: '', code: ''
  },
  {
    title: 'ASU Medical Centre',
    type: 'Website',
    stack: 'HTML · Tailwind · Bootstrap · JavaScript',
    summary: 'A responsive multi-page hospital website with matching services and departments, a top-staff directory, appointment booking, job applications and an emergency ambulance button.',
    focus: 'Responsive design from smart watches to 4K screens.',
    live: '', code: ''
  },
  {
    title: 'Academic website, Prof. Rahanatu Lawal',
    type: 'Client website',
    stack: 'HTML · Bootstrap · Tailwind',
    summary: 'A personal academic website for a professor at Ahmadu Bello University, covering her biography, research, publications, achievements and news.',
    focus: 'Built and maintained for a real client.',
    live: '', code: ''
  },
  {
    title: 'Hostel Hub',
    type: 'Website',
    stack: 'HTML · CSS · JavaScript',
    summary: 'A responsive web directory connecting off-campus students and residents with verified local tradespeople and service providers.',
    focus: 'Search-friendly listings and a simple, fast interface.',
    live: '', code: ''
  },
  {
    title: 'StudioSafe',
    type: 'Concept',
    stack: 'HTML · CSS · JavaScript',
    summary: 'A secure locker rental concept and web interface that helps architecture students safely store drawings, models and studio equipment on campus.',
    focus: 'Product concept and interface design.',
    live: '', code: ''
  }
];

const CERTIFICATIONS = [
  ['Getting Started with Git and GitHub', 'IBM · Coursera', '2026'],
  ['Introduction to HTML, CSS & JavaScript', 'IBM · Coursera', '2026'],
  ['Java App Development Project: Fundamentals, OOP & File I/O', 'SkillUp · Coursera', '2026'],
  ['Object Oriented Programming in Java', 'IBM · Coursera', '2026'],
  ['Java Programming for Beginners', 'IBM · Coursera', '2026'],
  ['Introduction to Software Engineering', 'IBM · Coursera', '2026'],
  ['Introduction to Back-End Development', 'Meta · Coursera', '2026'],
  ['Introduction to Front-End Development', 'Meta · Coursera', '2026'],
  ['Oracle Cloud Infrastructure AI Foundations', 'Oracle', '2025']
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- selected work (accessible accordion with <details>) ---------- */
$('#workList').innerHTML = PROJECTS.map((p, i) => {
  const btn = (href, label) => `<a href="${href}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-lime hover:text-lime">${label} &#8599;</a>`;
  const links = [p.live && btn(p.live, 'Visit site'), p.code && btn(p.code, 'View code')].filter(Boolean).join('');
  return `
  <details class="group border-b border-white/10" data-reveal>
    <summary class="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 md:grid-cols-12 md:gap-4 md:py-8 [&::-webkit-details-marker]:hidden">
      <span class="font-mono text-xs text-mute md:col-span-1">${pad(i + 1)}</span>
      <span class="text-2xl font-semibold tracking-tight transition-colors group-hover:text-lime sm:text-4xl md:col-span-5">${esc(p.title)}</span>
      <span class="text-right text-2xl font-light text-mute transition-transform duration-300 group-open:rotate-45 md:order-last md:col-span-1" aria-hidden="true">+</span>
      <span class="col-start-2 text-sm text-mute md:col-span-3 md:col-start-auto">${esc(p.stack)}</span>
      <span class="col-start-2 md:col-span-2 md:col-start-auto"><span class="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest">${esc(p.type)}</span></span>
    </summary>
    <div class="grid gap-6 pb-10 md:grid-cols-12">
      <div class="md:col-span-6 md:col-start-2">
        <p class="text-lg leading-relaxed text-paper/85">${esc(p.summary)}</p>
        <p class="mt-3 text-mute">${esc(p.focus)}</p>
      </div>
      <div class="flex flex-wrap items-start gap-3 md:col-span-4 md:col-start-9 md:justify-end">
        ${links || '<span class="font-mono text-[11px] uppercase tracking-widest text-mute">Link coming soon</span>'}
      </div>
    </div>
  </details>`;
}).join('');

/* ---------- certifications ---------- */
$('#certList').innerHTML = CERTIFICATIONS.map(([name, by, year], i) => `
  <li class="group grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-b border-white/10 py-5 md:grid-cols-12 md:items-baseline" data-reveal>
    <span class="font-mono text-xs text-mute md:col-span-1">${pad(i + 1)}</span>
    <span class="text-xl font-medium tracking-tight transition-colors group-hover:text-lime sm:text-2xl md:col-span-7">${esc(name)}</span>
    <span class="col-start-2 text-mute md:col-span-3 md:col-start-auto">${esc(by)}</span>
    <span class="col-start-2 font-mono text-xs text-mute md:col-span-1 md:col-start-auto md:text-right">${year}</span>
  </li>`).join('');
document.querySelectorAll('[data-cert-count]').forEach((el) => (el.textContent = CERTIFICATIONS.length));

/* ---------- year + live Zaria clock ---------- */
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
const tick = () => {
  const t = new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' });
  document.querySelectorAll('[data-clock]').forEach((el) => (el.textContent = t));
};
tick(); setInterval(tick, 20000);

/* ---------- mobile menu ---------- */
const menuBtn = $('#menuBtn'), menu = $('#mobileMenu');
const setMenu = (open) => { menu.classList.toggle('hidden', !open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
menuBtn.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- seamless marquee (duplicate the strip once) ---------- */
const mq = $('[data-marquee]');
if (mq) mq.innerHTML += mq.innerHTML.replace(/<span>/g, '<span aria-hidden="true">');

/* ---------- reveal on scroll ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.remove('opacity-0', 'translate-y-8'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    el.classList.add('opacity-0', 'translate-y-8', 'transition', 'duration-700', 'ease-out');
    io.observe(el);
  });
}

/* ---------- make the hero name span the full width, whatever the font or screen ---------- */
function fitName() {
  const h = $('[data-fit]'); if (!h) return;
  h.style.fontSize = '';
  const lines = [...h.querySelectorAll('[data-fit-line]')];
  const widest = Math.max(...lines.map((l) => l.getBoundingClientRect().width));
  const base = parseFloat(getComputedStyle(h).fontSize);
  if (widest > 0) h.style.fontSize = Math.min(base * (h.clientWidth * 0.995) / widest, 560) + 'px';
}
fitName();
if (document.fonts) document.fonts.ready.then(fitName);
let fitTimer; addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitName, 120); });

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.remove('opacity-0', 'translate-y-4');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('opacity-0', 'translate-y-4'), 2800);
}

/* ---------- copy email ---------- */
$('#copyEmail').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('abdullahimoha750@gmail.com'); toast('Email copied'); }
  catch { toast('abdullahimoha750@gmail.com'); }
});

/* ---------- leave a recommendation ---------- */
$('#recForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = $('#recText').value.trim();
  if (!text) return;
  const name = $('#recName').value.trim();
  const card = document.createElement('blockquote');
  card.className = 'bg-coal p-6 sm:p-8';
  const p = document.createElement('p');
  p.className = 'text-xl leading-snug';
  p.textContent = '\u201C' + text + '\u201D';            // textContent: visitors cannot inject HTML
  card.appendChild(p);
  if (name) { const f = document.createElement('footer'); f.className = 'mt-4 font-mono text-[11px] uppercase tracking-widest text-mute'; f.textContent = '\u2014 ' + name; card.appendChild(f); }
  $('#recList').appendChild(card);
  e.target.reset();
  toast('Thank you for leaving a recommendation!');
});
