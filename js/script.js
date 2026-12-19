/* ==========================================================
   NOUROU DARAYNI TOUBA PIRE — INTERACTIONS
   Menu mobile, animations au défilement, retour en haut,
   année automatique.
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
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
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
});
