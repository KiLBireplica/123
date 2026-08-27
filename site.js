(() => {
  const menu = document.querySelector(".mobile-sheet");
  const overlay = document.querySelector(".sheet-overlay");
  const openButton = document.querySelector(".menu-button");
  const closeButton = document.querySelector(".sheet-close");
  if (!menu || !overlay || !openButton || !closeButton) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    overlay.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    openButton.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  openButton.addEventListener("click", () => setOpen(true));
  closeButton.addEventListener("click", () => setOpen(false));
  overlay.addEventListener("click", () => setOpen(false));
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
})();
