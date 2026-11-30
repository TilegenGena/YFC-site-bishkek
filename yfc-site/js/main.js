/* =========================================================
   Youth First Concern — общая шапка, подвал и интерактив.
   Контакты и соцсети меняются ТОЛЬКО здесь, в объекте SITE —
   они автоматически обновятся на всех страницах.
   ========================================================= */

const SITE = {
  name: "Youth First Concern",
  tagline: "Общественная организация",
  address: "г. Бишкек, ул. Профессора Зимы, 19",
  phone: "+996 704 200 685",
  email: "",          // впишите email, например "info@yfc.kg" — пустое поле не показывается
  socials: {          // впишите ссылки — пустые иконки не показываются
    instagram: "",
    facebook: "",
    telegram: ""
  }
};

const PROGRAMS = [
  { href: "talking-club.html", title: "Talking Club", note: "Разговорный английский" },
  { href: "yfcamp.html", title: "YF Camp", note: "Летние лагеря" },
  { href: "yfclub.html", title: "YF Club", note: "Молодёжный клуб" },
  { href: "leaders.html", title: "Молодые лидеры", note: "Лидерство и волонтёрство" },
  { href: "social.html", title: "Социальные проекты", note: "Помощь и экоакции" },
  { href: "lyceums.html", title: "Тренинги в лицеях", note: "Профессиональные лицеи" },
  { href: "superwoman.html", title: "Superwoman", note: "Клуб для девушек" },
  { href: "sports.html", title: "Спорт", note: "Спортивные мероприятия" }
];

const ICONS = {
  chevron: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a5 5 0 0 0-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9a1 1 0 0 1 1-1Z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2 1.8 11.7c-1-.3-1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3Z"/></svg>'
};

function currentPage() {
  const file = location.pathname.split("/").pop();
  return file === "" ? "index.html" : decodeURIComponent(file);
}

function renderHeader() {
  const page = currentPage();
  const isProgram = PROGRAMS.some(p => p.href === page);
  const a = (href, label) => `<a href="${href}"${page === href ? ' class="active" aria-current="page"' : ""}>${label}</a>`;

  return `
  <div class="container header-inner">
    <a class="brand" href="index.html" aria-label="${SITE.name} — на главную">
      <img src="images/logo.png" alt="Логотип YFC" width="46" height="44">
      <span class="brand-text"><strong>${SITE.name}</strong><span>${SITE.tagline}</span></span>
    </a>
    <button class="burger" aria-label="Открыть меню" aria-expanded="false"><span></span></button>
    <nav class="nav" aria-label="Основное меню">
      ${a("index.html", "Главная")}
      ${a("about.html", "О нас")}
      <div class="nav-drop${isProgram ? " active" : ""}">
        <button type="button" aria-haspopup="true" aria-expanded="false">Наши проекты ${ICONS.chevron}</button>
        <div class="dropdown">
          ${PROGRAMS.map(p => `<a href="${p.href}"${page === p.href ? ' class="active"' : ""}>${p.title}<small>${p.note}</small></a>`).join("")}
        </div>
      </div>
      ${a("faq.html", "Вопросы и ответы")}
      <a class="btn btn--primary" href="#contacts">Связаться</a>
    </nav>
  </div>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  const tel = SITE.phone.replace(/[^\d+]/g, "");
  return `
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-brand">
          <img src="images/logo.png" alt="">
          <strong>${SITE.name}</strong>
        </div>
        <p>Мы верим в потенциал каждого молодого человека и создаём условия для его развития, обучения и участия в жизни сообщества.</p>
        <div class="socials">
          ${[["instagram", "Instagram"], ["facebook", "Facebook"], ["telegram", "Telegram"]]
            .filter(([k]) => SITE.socials[k])
            .map(([k, label]) => `<a href="${SITE.socials[k]}" target="_blank" rel="noopener" aria-label="${label}">${ICONS[k]}</a>`).join("")}
        </div>
      </div>
      <div>
        <h4>Организация</h4>
        <ul class="footer-links">
          <li><a href="index.html">Главная</a></li>
          <li><a href="about.html">О нас</a></li>
          <li><a href="faq.html">Вопросы и ответы</a></li>
        </ul>
      </div>
      <div>
        <h4>Проекты</h4>
        <ul class="footer-links">
          ${PROGRAMS.slice(0, 6).map(p => `<li><a href="${p.href}">${p.title}</a></li>`).join("")}
        </ul>
      </div>
      <div>
        <h4>Свяжитесь с нами</h4>
        <ul class="contact-list">
          <li>${ICONS.pin}<span>${SITE.address}</span></li>
          ${SITE.email ? `<li>${ICONS.mail}<a href="mailto:${SITE.email}">${SITE.email}</a></li>` : ""}
          <li>${ICONS.phone}<a href="tel:${tel}">${SITE.phone}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${year} ${SITE.name}. Все права защищены.</span>
      <span>Молодёжь — прежде всего.</span>
    </div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const footer = document.querySelector(".site-footer");
  if (header) header.innerHTML = renderHeader();
  if (footer) { footer.id = "contacts"; footer.innerHTML = renderFooter(); }

  // Липкая шапка с тенью при прокрутке
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Мобильное меню
  const burger = document.querySelector(".burger");
  burger && burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".nav a").forEach(link =>
    link.addEventListener("click", () => document.body.classList.remove("menu-open"))
  );

  // Выпадающее меню «Наши проекты» (по клику — для мобильных и клавиатуры)
  document.querySelectorAll(".nav-drop > button").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const drop = btn.parentElement;
      const open = drop.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  document.addEventListener("click", () =>
    document.querySelectorAll(".nav-drop.open").forEach(d => d.classList.remove("open"))
  );

  // Анимация появления блоков
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add("in"));
  }

  // Счётчики цифр
  const counters = document.querySelectorAll("[data-count]");
  const runCounter = el => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const dur = 1400;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = Math.round(target * eased) + (suffix ? `<sup>${suffix}</sup>` : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { runCounter(en.target); cio.unobserve(en.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => cio.observe(c));
  }
});
