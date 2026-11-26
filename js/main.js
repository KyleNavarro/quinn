/* Pia Quinn — menú móvil y animaciones de entrada (JS puro) */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- Menú móvil ---------- */
  const menu = document.getElementById("menu");
  const burger = document.querySelector(".burger");
  const close = document.querySelector(".menu__close");
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    (open ? close : burger).focus();
  };
  burger.addEventListener("click", () => setMenu(true));
  close.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false);
  });
  // Cerrar el menú si la pantalla vuelve a tamaño escritorio
  matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
    if (e.matches && menu.classList.contains("is-open")) setMenu(false);
  });

  /* ---------- Animaciones: títulos suben, párrafos e imágenes aparecen ---------- */
  const targets = [];
  document.querySelectorAll(".bc > h1, .bc > h2, .bc > pre").forEach((el) => { el.classList.add("pre-slide"); targets.push(el); });
  document.querySelectorAll(".bc > p").forEach((el) => { el.classList.add("pre-fade"); targets.push(el); });
  document.querySelectorAll(".reveal-fade").forEach((el) => { el.classList.add("pre-fade"); targets.push(el); });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -5% 0px", threshold: 0.01 });
  targets.forEach((el) => io.observe(el));
})();
