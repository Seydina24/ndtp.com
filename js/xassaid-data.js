/* ==========================================================================
   LISTE DES XASSAÏD
   Pour en ajouter un, il suffit de :
     1) mettre ses pages dans   images/xassaid/ID/page-01.webp, page-02.webp, …
     2) mettre son PDF dans     pdf/ID.pdf
     3) ajouter UN bloc ci-dessous (height = hauteur d'une page ; si les pages n'ont pas toutes la même hauteur, mettre « heights: [..] ») (la liste se trie toute seule par ordre alphabétique).
   Aucune nouvelle page à créer : tous les Xassaïd s'ouvrent dans lecteur.html.
   ========================================================================== */
window.XASSAID = [
  {
    id: "ahbabtu",
    title: "Ahbabtu",
    arabic: "أحببت رب العالمين",
    source: "Document PDF fourni par l'association",
    pages: 30,
    width: 1200,
    heights: [1726, 1731, 1841, 1839, 1853, 1776, 1814, 1780, 1848, 1815, 1814, 1807, 1879, 1827, 1867, 1827, 1936, 1763, 1757, 1864, 1825, 1827, 1867, 1879, 1841, 1853, 1815, 1847, 1932, 1887],
    pdfSize: "9 Mo"
  },
  {
    id: "bismi-l-ilahi-ikfini",
    title: "Bismi-l-Ilâhi Ikfinî",
    arabic: "بسم الإله اكفني",
    source: "Hadiya de Mame Cheikh Ibrahima Fall (d'après la couverture)",
    pages: 19,
    width: 1100,
    height: 1532,
    pdfSize: "5 Mo"
  },
  {
    id: "jazbu-ul-qulub",
    title: "Jazbu-l-Qulûb",
    arabic: "جذب القلوب لعلام الغيوب",
    source: "Source : Bibliothèque virtuelle mouride, Daaray Kamil (daaraykamil.com)",
    pages: 28,
    width: 1100,
    height: 1407,
    pdfSize: "6 Mo"
  },
  {
    id: "lam-yabdu",
    title: "Lam Yabdu",
    arabic: "قصيدة لم يبد",
    source: "Document PDF fourni par l'association",
    pages: 2,
    width: 1100,
    height: 1424,
    pdfSize: "100 Ko"
  },
  {
    id: "mawahibu-n-nafi",
    title: "Mawâhibu-n-Nâfiʿ fî Madâʾihi-sh-Shâfiʿ",
    arabic: "مواهب النافع في مدائح الشافع",
    source: "Extrait du Diwan Jazbu-l-Qulûb",
    pages: 38,
    width: 1100,
    height: 1563,
    pdfSize: "6 Mo"
  }
];
window.XASSAID.sort((a, b) => a.title.localeCompare(b.title, "fr"));
