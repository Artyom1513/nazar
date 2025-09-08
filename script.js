// ===== Бургер и мобильное меню =====
const burger = document.querySelector(".burger");
const mobileMenu = document.getElementById("mobileMenu");

if (burger && mobileMenu) {
  burger.addEventListener("click", () => {
    const active = mobileMenu.classList.toggle("show");
    burger.classList.toggle("active", active);
    burger.setAttribute("aria-expanded", active ? "true" : "false");
  });

  // Закрытие по клику на ссылку
  mobileMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("show");
      burger.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

// ===== Плавный скролл по якорям =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ===== Параллакс фона =====
const bg = document.querySelector(".background");
window.addEventListener("scroll", () => {
  const y = window.scrollY * 0.35; // скорость параллакса
  if (bg) bg.style.transform = `translateY(${y}px)`;
});

// ===== Прогресс-бар прокрутки =====
const scrollbar = document.getElementById("scrollbar");
const setScrollProgress = () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  if (scrollbar) scrollbar.style.width = `${scrolled}%`;
};
window.addEventListener("scroll", setScrollProgress);
window.addEventListener("load", setScrollProgress);

// ===== Появление блоков при скролле =====
const observer = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  }), { threshold: 0.2 }
);
document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

// ===== Эффект «печати» заголовка (один раз) =====
const typingEl = document.querySelector(".typing");
if (typingEl) {
  const text = typingEl.innerHTML;
  typingEl.innerHTML = "";
  let i = 0;
  const type = () => {
    if (i <= text.length) {
      typingEl.innerHTML = text.slice(0, i);
      i++;
      setTimeout(type, 24); // скорость печати
    }
  };
  type();
}

// ===== 3D-наклон карточек по движению мыши =====
const tiltEls = document.querySelectorAll(".tilt");
const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

tiltEls.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;   // 0..1
    const y = (e.clientY - rect.top) / rect.height;   // 0..1
    const rx = clamp((0.5 - y) * 12, -12, 12);        // вращение по X
    const ry = clamp((x - 0.5) * 12, -12, 12);        // вращение по Y
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(800px) rotateX(0) rotateY(0)";
  });
});

// ===== Демонстрационный обработчик формы (без отправки) =====
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Спасибо! Сообщение отправлено (демо). Подключите реальный обработчик позже.");
    form.reset();
  });
}
