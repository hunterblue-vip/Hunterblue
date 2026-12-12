// HUNTER BLUE DISCOGRAPHY: the one place to list releases.
// NEWEST FIRST. To add a new release, copy a line and paste it at the TOP of the list.
//   id    = the number at the end of the Apple Music link (music.apple.com/.../album/name/THIS-NUMBER)
//   type  = "Single", "EP" or "Album"
//   cover = optional picture in assets/img/ (leave it out and a black-and-gold title card is shown)
// Each release gets three buttons: Listen (every platform), Apple Music and iTunes (buy).
window.HB_RELEASES = [
  { id: "6821248581", title: "Maharani (feat. Rori Wild)", type: "Single", year: 2026 },
  { id: "6813797510", title: "Seven", type: "Single", year: 2026 },
  { id: "6808421866", title: "Never Gonna (Blush Mix)", type: "Single", year: 2026 },
  { id: "6803092248", title: "See My Shoes", type: "Single", year: 2026 },
  { id: "6792140744", title: "Emotional", type: "Single", year: 2026 },
  { id: "6787589024", title: "TOY TOP", type: "Single", year: 2026 },
  { id: "6777444462", title: "DIVA", type: "Single", year: 2026 },
  { id: "1896172537", title: "Beyond the Cosmos", type: "Single", year: 2026 },
  { id: "1894970949", title: "Good Times Avenue", type: "Single", year: 2026 },
  { id: "1890814116", title: "Me & You", type: "Single", year: 2026 },
  { id: "1886009423", title: "Mad Monkey Maddness", type: "Single", year: 2026 },
  { id: "1880203076", title: "Sunnier Days", type: "Single", year: 2026 },
  { id: "1875800489", title: "Lookie Lookie (Disco House Mix)", type: "Single", year: 2026 },
  { id: "1870227015", title: "Let Me Down Easy", type: "Single", year: 2026 },
  { id: "1864247820", title: "Queen Of The Night (Deluxe Edition)", type: "Album", year: 2026 },
  { id: "1847472782", title: "Queen of the Night", type: "Single", year: 2025 },
  { id: "1835784712", title: "Dirty Piano Man (Sunset House Mix)", type: "Single", year: 2025 },
  { id: "1833660355", title: "Dirty Piano Man", type: "Single", year: 2025 },
  { id: "1821742315", title: "Smoochey", type: "Single", year: 2025 },
  { id: "1817518938", title: "PAYBACK", type: "Single", year: 2025 },
  { id: "1807851143", title: "Addiction", type: "Single", year: 2025 },
  { id: "1801302990", title: "Tremble Below", type: "Single", year: 2025 },
  { id: "1798829248", title: "Famous", type: "Single", year: 2025 },
  { id: "1792613604", title: "Hidden Scars (feat. MICH)", type: "Single", year: 2025 },
  { id: "1790627794", title: "Stuntman", type: "Single", year: 2025 },
  { id: "1763004820", title: "Battery (Dirty Mix)", type: "Single", year: 2024 },
  { id: "1762258626", title: "Battery (The Drag Cartel Mix)", type: "Single", year: 2024 },
  { id: "1737613315", title: "I'd Follow That", type: "EP", year: 2024 },
  { id: "1708232670", title: "Club Kitty", type: "Album", year: 2023 },
  { id: "1684758945", title: "Cake", type: "Single", year: 2023, cover: "cake.jpg" },
  { id: "1764982468", title: "Bamboo", type: "Single", year: 2020, cover: "bamboo.jpg" },
  { id: "1765615641", title: "Mona Lisa Man", type: "Single", year: 2020, cover: "mona-lisa-man.jpg" },
  { id: "1765428078", title: "So Gay", type: "Single", year: 2020, cover: "so-gay.jpg" },
  { id: "1494165459", title: "The Red Story", type: "Album", year: 2020, cover: "red-story.jpg" }
];

// Draws the releases into any element with data-releases="all" or data-releases="10" (newest 10).
(function () {
  var list = window.HB_RELEASES || [];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function card(r) {
    var apple = "https://music.apple.com/za/album/" + r.id;
    var listen = "https://album.link/i/" + r.id;
    var art = r.cover
      ? '<img src="assets/img/' + esc(r.cover) + '" alt="' + esc(r.title) + ' cover" loading="lazy">'
      : '<span class="type-card" aria-hidden="true"><small>Hunter Blue</small>' + esc(r.title) + "</span>";
    return '<div class="rel">' +
      '<a class="art" href="' + listen + '" target="_blank" rel="noopener" aria-label="Listen to ' + esc(r.title) + '">' + art + "</a>" +
      "<b>" + esc(r.title) + "</b><span>" + esc(r.type) + " &middot; " + esc(r.year) + "</span>" +
      '<div class="rel-links">' +
      '<a href="' + listen + '" target="_blank" rel="noopener">Listen</a>' +
      '<a href="' + apple + '" target="_blank" rel="noopener">Apple Music</a>' +
      '<a href="' + apple + '?app=itunes" target="_blank" rel="noopener">iTunes</a>' +
      "</div></div>";
  }
  document.querySelectorAll("[data-releases]").forEach(function (el) {
    var n = el.getAttribute("data-releases");
    var items = n === "all" ? list : list.slice(0, parseInt(n, 10) || 10);
    el.innerHTML = items.map(card).join("");
  });
})();
