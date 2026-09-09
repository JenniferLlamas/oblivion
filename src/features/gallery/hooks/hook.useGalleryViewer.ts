import type Swiper from "swiper";

export function initializeGalleryViewer(element: HTMLElement, gallery: Swiper, pause: () => void) {
  const section = element.closest("section");
  const dialog = section?.querySelector<HTMLDialogElement>("[data-gallery-viewer]");
  const image = dialog?.querySelector<HTMLImageElement>("[data-gallery-full-image]");
  const caption = dialog?.querySelector<HTMLElement>("[data-gallery-caption]");
  if (!dialog || !image || !caption) return;

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let opener: HTMLAnchorElement | null = null;
  let previousOverflow = "";
  let keyboardEnabled = false;

  element.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("[data-gallery-photo]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // Swiping must never open a photo at the end of a drag.
    if (("allowClick" in gallery && gallery.allowClick === false) || dialog.open) return;
    const thumbnail = link.querySelector("img");
    if (!thumbnail) return;
    opener = link;
    image.src = link.href;
    image.alt = thumbnail.alt;
    caption.textContent = thumbnail.alt;
    previousOverflow = document.body.style.overflow;
    keyboardEnabled = gallery.keyboard.enabled;
    pause();
    gallery.keyboard.disable();
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }, options);

  dialog.querySelector("[data-gallery-close]")?.addEventListener("click", () => dialog.close(), options);
  dialog.addEventListener("click", event => {
    if (event.target === dialog || event.target === dialog.querySelector("[data-gallery-backdrop]")) dialog.close();
  }, options);
  // Native dialog handles Escape, focus trapping, and making the page inert.
  dialog.addEventListener("close", () => {
    document.body.style.overflow = previousOverflow;
    if (!gallery.destroyed && keyboardEnabled) gallery.keyboard.enable();
    opener?.focus({ preventScroll: true });
    image.removeAttribute("src");
  }, options);

  gallery.on("destroy", () => {
    if (dialog.open) {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    }
    listeners.abort();
  });
}
