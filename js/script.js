/* ==========================================================
   NOUROU DARAYNI TOUBA PIRE — INTERACTIONS
   Menu mobile, animations au défilement, retour en haut,
   année automatique et formulaire de contact.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Récupérer les éléments du menu de navigation.
  const menuToggle = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");

  // Ouvrir et fermer le menu sur téléphone.
  function closeMenu() {
    if (!menuToggle || !navbar) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    navbar.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
      navbar.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    // Fermer le menu après avoir choisi une page.
    navbar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Fermer le menu avec la touche Échap.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    // Si l'écran redevient large, réinitialiser le menu mobile.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  // Faire apparaître doucement les sections au défilement.
  // Sélectionner les éléments qui doivent apparaître progressivement.
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  // Afficher le bouton de retour en haut après un peu de défilement.
  // Gérer le bouton qui ramène le visiteur en haut de la page.
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.classList.toggle("visible", window.scrollY > 450);
    };
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    });
  }

  // Mettre automatiquement l'année courante dans le pied de page.
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Le formulaire prépare un e-mail ; aucun serveur n'est nécessaire.
  // Préparer l’envoi du formulaire via le logiciel de messagerie.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nom = document.getElementById("nom").value.trim();
      const email = document.getElementById("email").value.trim();
      const sujet = document.getElementById("sujet").value.trim();
      const message = document.getElementById("message").value.trim();
      const body = `Nom : ${nom}\nE-mail : ${email}\n\n${message}`;
      const mailto = `mailto:seydinafall100@gmail.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(body)}`;
      const note = document.getElementById("form-note");
      if (note) note.textContent = "Votre application de messagerie va s’ouvrir pour envoyer le message.";
      window.location.href = mailto;
    });
  }
});

  // =====================================================
  // AGRANDISSEMENT DES PHOTOS DES ALBUMS
  // =====================================================

  // Vérifier si la page contient des photos
  const photoButtons = document.querySelectorAll(".photo-button");

  if (photoButtons.length > 0) {

    // Créer la fenêtre d'agrandissement
    const lightbox = document.createElement("div");
    lightbox.className = "photo-lightbox";

    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Fermer">&times;</button>
      <img src="" alt="Photo agrandie">
      <div class="lightbox-caption"></div>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeButton = lightbox.querySelector(".lightbox-close");

    // Agrandir une photo lorsqu'on clique dessus
    photoButtons.forEach((button) => {
      button.addEventListener("click", () => {

        const photo = button.querySelector("img");
        const caption = button.closest(".photo-item")
          ?.querySelector("figcaption");

        if (!photo) return;

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;

        lightboxCaption.textContent = caption
          ? caption.textContent
          : photo.alt;

        lightbox.classList.add("is-open");
      });
    });

    // Fermer avec le bouton X
    closeButton.addEventListener("click", () => {
      lightbox.classList.remove("is-open");
    });

    // Fermer en cliquant sur le fond noir
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        lightbox.classList.remove("is-open");
      }
    });

    // Fermer avec la touche Échap
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        lightbox.classList.remove("is-open");
      }
    });
  }