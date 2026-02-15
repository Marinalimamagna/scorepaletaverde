// Mobile menu
const burger = document.querySelector('[data-burger]');
const mobile = document.querySelector('[data-mobile]');
if (burger && mobile) {
  burger.addEventListener('click', () => {
    const open = mobile.getAttribute('data-open') === 'true';
    mobile.setAttribute('data-open', String(!open));
    mobile.style.maxHeight = open ? '0px' : mobile.scrollHeight + 'px';
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Fake KPI counters (optional)
document.querySelectorAll('[data-counter]').forEach(el => {
  const target = Number(el.getAttribute('data-counter')) || 0;
  const prefix = el.getAttribute('data-prefix') || '';
  const suffix = el.getAttribute('data-suffix') || '';
  let cur = 0;
  const step = Math.max(1, Math.round(target / 60));
  const t = setInterval(() => {
    cur += step;
    if (cur >= target) { cur = target; clearInterval(t); }
    el.textContent = `${prefix}${cur.toLocaleString('pt-BR')}${suffix}`;
  }, 20);
});

// Contact form demo (no backend)
const form = document.querySelector('[data-contact-form]');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const msg = form.querySelector('textarea[name="message"]').value.trim();

    if (!name || !email || !msg) {
      alert('Preencha nome, e-mail e mensagem.');
      return;
    }
    alert('Mensagem enviada! (demo) — Conecte ao backend quando quiser.');
    form.reset();
  });
}
