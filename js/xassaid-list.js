/* Construit la liste des Xassaïd à partir de js/xassaid-data.js */
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("xassaid-list");
  if (!list || !window.XASSAID) return;
  list.innerHTML = window.XASSAID.map((x) => `
    <article class="xassaid-item" id="${x.id}">
      <h3>${x.title}</h3>
      <p class="xassaid-arabic" lang="ar" dir="rtl">${x.arabic}</p>
      <p class="xassaid-meta">${x.source} · ${x.pages} pages</p>
      <div class="xassaid-actions">
        <a class="btn btn-primary" href="lecteur.html?x=${x.id}"><i class="fa-solid fa-book-open"></i> Lire</a>
        <a class="btn btn-light" href="pdf/${x.id}.pdf" download><i class="fa-solid fa-file-pdf"></i> PDF (${x.pdfSize})</a>
      </div>
    </article>`).join("");
});
