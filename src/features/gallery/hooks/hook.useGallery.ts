import Swiper from "swiper";
import { A11y, Autoplay, Keyboard, Navigation } from "swiper/modules";
import { initializeGalleryViewer } from "./hook.useGalleryViewer";

export function initializeGallery(element: HTMLElement) {
  const section = element.closest("section");
  const previous = section?.querySelector<HTMLButtonElement>("[data-gallery-previous]");
  const next = section?.querySelector<HTMLButtonElement>("[data-gallery-next]");
  const play = section?.querySelector<HTMLButtonElement>("[data-gallery-play]");
  const counter = section?.querySelector<HTMLElement>("[data-gallery-current]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let userPaused = reducedMotion.matches;

  const gallery = new Swiper(element, {
    modules: [A11y, Autoplay, Keyboard, Navigation],
    loop: true,
    speed: reducedMotion.matches ? 0 : 700,
    slidesPerView: 1.12,
    spaceBetween: 18,
    autoplay: { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true },
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: previous && next ? { prevEl: previous, nextEl: next } : undefined,
    a11y: {
      prevSlideMessage: "Fotografía anterior",
      nextSlideMessage: "Fotografía siguiente",
      slideLabelMessage: "Fotografía {{index}} de {{slidesLength}}",
    },
    breakpoints: {
      768: { slidesPerView: 2.25, spaceBetween: 24 },
      1440: { slidesPerView: 2.5, spaceBetween: 28 },
    },
    on: {
      slideChange(swiper) {
        if (counter) counter.textContent = String(swiper.realIndex + 1).padStart(2, "0");
      },
    },
  });

  const updatePlayback = () => {
    const paused = userPaused || reducedMotion.matches;
    if (paused) gallery.autoplay.stop();
    else if (!gallery.autoplay.running) gallery.autoplay.start();
    play?.setAttribute("aria-pressed", String(paused));
    play?.setAttribute("aria-label", paused ? "Reproducir galería" : "Pausar galería");
    if (play) {
      play.textContent = paused ? "Reproducir" : "Pausar";
      play.disabled = reducedMotion.matches;
      play.title = reducedMotion.matches ? "Movimiento reducido activado en tu dispositivo" : "";
    }
  };
  play?.addEventListener("click", () => {
    userPaused = !userPaused;
    updatePlayback();
  });
  section?.addEventListener("focusin", event => {
    if (event.target === play) return;
    userPaused = true;
    updatePlayback();
  });
  reducedMotion.addEventListener("change", () => {
    gallery.params.speed = reducedMotion.matches ? 0 : 700;
    updatePlayback();
  });
  const controls = section?.querySelector<HTMLElement>(".gallery-controls");
  if (controls) controls.hidden = false;
  updatePlayback();
  initializeGalleryViewer(element, gallery, () => {
    userPaused = true;
    updatePlayback();
  });
  return gallery;
}
