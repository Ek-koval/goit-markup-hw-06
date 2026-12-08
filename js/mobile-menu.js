(() => {
  const menu = document.querySelector("[data-menu]");
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");

  const toggleMenu = () => {
    // Клас is-open показує/ховає мобільне меню
    const isOpen = menu.classList.toggle("is-open");
    openBtn.setAttribute("aria-expanded", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  openBtn.addEventListener("click", toggleMenu);
  // Закриваємо меню після переходу за посиланням-якорем
  menu.querySelectorAll(".mobile-nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      if (menu.classList.contains("is-open")) toggleMenu();
    }),
  );
  closeBtn.addEventListener("click", toggleMenu);

  // Закриваємо меню, якщо екран став ширшим за 768px
  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
    if (!e.matches) return;
    menu.classList.remove("is-open");
    openBtn.setAttribute("aria-expanded", false);
    document.body.style.overflow = "";
  });
})();
