export function initializeNavigation() {
  const button = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = document.getElementById("site-navigation");
  const header = button?.closest("header");
  if (!button || !menu || !header) return;
  header.setAttribute("data-enhanced", "");
  button.hidden = false;
  menu.inert = true;
  const setOpen = (open: boolean, restoreFocus = false) => {
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.toggleAttribute("data-open", open);
    menu.inert = !open;
    document.body.classList.toggle("menu-open", open);
    document.querySelector("main")?.toggleAttribute("inert", open);
    document.querySelector("footer")?.toggleAttribute("inert", open);
    if (open) menu.querySelector<HTMLAnchorElement>("a")?.focus();
    else if (restoreFocus) button.focus();
  };
  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  header.querySelector(".brand")?.addEventListener("click", () => setOpen(false));
  menu.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a");
    if (!link) return;
    setOpen(false);
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
  });
  document.addEventListener("keydown", event => {
    if (button.getAttribute("aria-expanded") !== "true") return;
    if (event.key === "Escape") setOpen(false, true);
    if (event.key !== "Tab") return;
    const focusable = Array.from(header.querySelectorAll<HTMLElement>("a, button:not([hidden])"));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });
}
