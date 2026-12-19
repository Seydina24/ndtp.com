/* ==========================================================
   GALERIES — agrandissement des photos d'un album
   La fenêtre d'agrandissement est déplacée dans <body> : sinon
   l'animation d'apparition de la section (transform) la piège
   à l'intérieur de l'album et le fond noir couvre toute la page.
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".photo-button");
  const lightbox = document.querySelector(".photo-lightbox");
  if (!buttons.length || !lightbox) return;

  document.body.appendChild(lightbox);

  const image = lightbox.querySelector("img");
  const caption = lightbox.querySelector(".lightbox-caption");
  const closeButton = lightbox.querySelector(".lightbox-close");
  let lastFocused = null;
  let token = 0;

  function open(button) {
    const photo = button.querySelector("img");
    if (!photo) return;
    lastFocused = button;
    const current = ++token;

    // Affichage immédiat avec la vignette déjà chargée…
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt;
    caption.textContent = button.dataset.caption || photo.alt;
    lightbox.classList.add("is-open", "is-loading");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    closeButton.focus({ preventScroll: true });

    // …puis remplacement par la grande photo dès qu'elle est prête.
    const full = button.dataset.full;
    if (full) {
      const loader = new Image();
      loader.onload = () => {
        if (current !== token) return;
        image.src = full;
        lightbox.classList.remove("is-loading");
      };
      loader.onerror = () => lightbox.classList.remove("is-loading");
      loader.src = full;
    } else {
      lightbox.classList.remove("is-loading");
    }
  }

  function close() {
    token++;
    lightbox.classList.remove("is-open", "is-loading");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    image.removeAttribute("src");
    if (lastFocused) lastFocused.focus({ preventScroll: true });
  }

  buttons.forEach((button) => button.addEventListener("click", () => open(button)));
  closeButton.addEventListener("click", close);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) close();
  });
});
