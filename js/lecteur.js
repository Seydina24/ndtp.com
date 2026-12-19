/* ==========================================================
   LECTEUR DE XASSAÏD — une seule page pour tous les Xassaïd
   Adresse : lecteur.html?x=ID  (et &p=12 pour une page précise)
   Les données viennent de js/xassaid-data.js
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const data = window.XASSAID || [];
  if (!data.length) return;

  const $ = (id) => document.getElementById(id);
  const chooser = $("xassaid-select");
  const jump = $("page-jump");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let observer = null;
  let current = null;

  chooser.innerHTML = data.map((x) => `<option value="${x.id}">${x.title}</option>`).join("");

  function show(id, page, pushState) {
    const x = data.find((item) => item.id === id) || data[0];
    current = x;
    chooser.value = x.id;
    document.title = `${x.title} | Lecteur de Xassaïd`;
    $("reader-title").textContent = x.title;
    $("reader-arabic").textContent = x.arabic;
    $("reader-meta").textContent = `${x.source} · ${x.pages} pages`;
    $("reader-pdf").href = `pdf/${x.id}.pdf`;
    $("page-total").textContent = `sur ${x.pages}`;

    const numbers = Array.from({ length: x.pages }, (_, i) => i + 1);
    jump.innerHTML = numbers.map((n) => `<option value="${n}">${n}</option>`).join("");

    $("reader-pages").innerHTML = numbers.map((n) => `
      <figure class="xassaid-page" id="page-${n}">
        <img src="images/xassaid/${x.id}/page-${String(n).padStart(2, "0")}.webp"
             width="${x.width}" height="${(x.heights && x.heights[n - 1]) || x.height}" loading="lazy" decoding="async"
             alt="${x.title} – page ${n} sur ${x.pages}">
        <figcaption>Page ${n} sur ${x.pages}</figcaption>
      </figure>`).join("");

    // Boutons de fin : Xassaïd précédent / suivant
    const i = data.indexOf(x);
    const prev = data[i - 1];
    const next = data[i + 1];
    $("reader-end").innerHTML =
      (prev ? `<a class="btn btn-light" href="lecteur.html?x=${prev.id}" data-x="${prev.id}"><i class="fa-solid fa-arrow-left"></i> ${prev.title}</a>` : "") +
      (next ? `<a class="btn btn-primary" href="lecteur.html?x=${next.id}" data-x="${next.id}">${next.title} <i class="fa-solid fa-arrow-right"></i></a>` : "") +
      `<a class="btn btn-light" href="xassaid-lire.html"><i class="fa-solid fa-list"></i> Tous les Xassaïd</a>`;

    if (pushState) history.pushState({}, "", `lecteur.html?x=${x.id}`);

    // Page courante affichée selon ce qui est visible à l'écran
    if (observer) observer.disconnect();
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) jump.value = entry.target.id.replace("page-", "");
        });
      }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
      document.querySelectorAll(".xassaid-page").forEach((el) => observer.observe(el));
    }

    const target = page && page >= 1 && page <= x.pages ? $("page-" + page) : null;
    if (target) {
      jump.value = String(page);
      target.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo({ top: 0 });
    }
  }

  chooser.addEventListener("change", () => show(chooser.value, 1, true));

  jump.addEventListener("change", () => {
    const target = $("page-" + jump.value);
    if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });

  // Les boutons précédent / suivant changent de Xassaïd sans recharger la page.
  $("reader-end").addEventListener("click", (event) => {
    const link = event.target.closest("a[data-x]");
    if (!link) return;
    event.preventDefault();
    show(link.dataset.x, 1, true);
  });

  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(location.search);
    show(params.get("x"), Number(params.get("p")), false);
  });

  const params = new URLSearchParams(location.search);
  show(params.get("x"), Number(params.get("p")), false);
});
