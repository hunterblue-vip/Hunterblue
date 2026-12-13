// HUNTER BLUE DISCOGRAPHY: the one place to list releases.
// NEWEST FIRST. To add a new release, copy a line and paste it at the TOP of the list.
//   id    = the number at the end of the Apple Music link (music.apple.com/.../album/name/THIS-NUMBER)
//   type  = "Single", "EP" or "Album"
//   cover = optional picture in assets/img/ (leave it out and a black-and-gold title card is shown)
//   link  = optional DistroKid HyperFollow link for this release (e.g. "https://distrokid.com/hyperfollow/hunterblue/seven").
//           When it's there, tapping the cover opens his own HyperFollow page with every platform.
//           When it's missing: iPhone/iPad/Mac visitors go to iTunes to buy it; everyone else goes to his Spotify.
window.HB_RELEASES = [
  { id: "6821248581", title: "Maharani (feat. Rori Wild)", type: "Single", year: 2026, cover: "covers/maharani.jpg" },
  { id: "6813797510", title: "Seven", type: "Single", year: 2026, cover: "covers/seven.jpg" },
  { id: "6808421866", title: "Never Gonna (Blush Mix)", type: "Single", year: 2026, cover: "covers/never-gonna.jpg" },
  { id: "6803092248", title: "See My Shoes", type: "Single", year: 2026, cover: "covers/see-my-shoes.jpg" },
  { id: "6792140744", title: "Emotional", type: "Single", year: 2026, cover: "covers/emotional.jpg" },
  { id: "6787589024", title: "TOY TOP", type: "Single", year: 2026, cover: "covers/toy-top.jpg" },
  { id: "6777444462", title: "DIVA", type: "Single", year: 2026, cover: "covers/diva.jpg" },
  { id: "1896172537", title: "Beyond the Cosmos", type: "Single", year: 2026, cover: "covers/beyond-the-cosmos.jpg" },
  { id: "1894970949", title: "Good Times Avenue", type: "Single", year: 2026, cover: "covers/good-times-avenue.jpg" },
  { id: "1890814116", title: "Me & You", type: "Single", year: 2026, cover: "covers/me-and-you.jpg" },
  { id: "1886009423", title: "Mad Monkey Maddness", type: "Single", year: 2026, cover: "covers/mad-monkey-maddness.jpg" },
  { id: "1880203076", title: "Sunnier Days", type: "Single", year: 2026, cover: "covers/sunnier-days.jpg" },
  { id: "1875800489", title: "Lookie Lookie (Disco House Mix)", type: "Single", year: 2026, cover: "covers/lookie-lookie.jpg" },
  { id: "1870227015", title: "Let Me Down Easy", type: "Single", year: 2026, cover: "covers/let-me-down-easy.jpg" },
  { id: "1864247820", title: "Queen Of The Night (Deluxe Edition)", type: "Album", year: 2026, cover: "covers/queen-of-the-night-deluxe.jpg" },
  { id: "1847472782", title: "Queen of the Night", type: "Single", year: 2025, cover: "covers/queen-of-the-night.jpg" },
  { id: "1835784712", title: "Dirty Piano Man (Sunset House Mix)", type: "Single", year: 2025, cover: "covers/dirty-piano-man-sunset.jpg" },
  { id: "1833660355", title: "Dirty Piano Man", type: "Single", year: 2025, cover: "covers/dirty-piano-man.jpg" },
  { id: "1821742315", title: "Smoochey", type: "Single", year: 2025, cover: "covers/smoochey.jpg" },
  { id: "1817518938", title: "PAYBACK", type: "Single", year: 2025, cover: "covers/payback.jpg" },
  { id: "1807851143", title: "Addiction", type: "Single", year: 2025, cover: "covers/addiction.jpg" },
  { id: "1801302990", title: "Tremble Below", type: "Single", year: 2025, cover: "covers/tremble-below.jpg" },
  { id: "1798829248", title: "Famous", type: "Single", year: 2025, cover: "covers/famous.jpg" },
  { id: "1792613604", title: "Hidden Scars (feat. MICH)", type: "Single", year: 2025, cover: "covers/hidden-scars.jpg" },
  { id: "1790627794", title: "Stuntman", type: "Single", year: 2025, cover: "covers/stuntman.jpg" },
  { id: "1763004820", title: "Battery (Dirty Mix)", type: "Single", year: 2024, cover: "covers/battery-dirty-mix.jpg" },
  { id: "1762258626", title: "Battery (The Drag Cartel Mix)", type: "Single", year: 2024, cover: "covers/battery-drag-cartel.jpg" },
  { id: "1737613315", title: "I'd Follow That", type: "EP", year: 2024, cover: "covers/id-follow-that.jpg" },
  { id: "1708232670", title: "Club Kitty", type: "Album", year: 2023, cover: "covers/club-kitty.jpg" },
  { id: "1684758945", title: "Cake", type: "Single", year: 2023, cover: "cake.jpg" },
  { id: "1764982468", title: "Bamboo", type: "Single", year: 2020, cover: "bamboo.jpg" },
  { id: "1765615641", title: "Mona Lisa Man", type: "Single", year: 2020, cover: "mona-lisa-man.jpg" },
  { id: "1765428078", title: "So Gay", type: "Single", year: 2020, cover: "so-gay.jpg" },
  { id: "1494165459", title: "The Red Story", type: "Album", year: 2020, cover: "red-story.jpg" }
];

// Draws the releases into any element with data-releases="all" or data-releases="10" (newest 10).
(function () {
  var list = window.HB_RELEASES || [];
  var SPOTIFY = "https://open.spotify.com/artist/4HIRqw5r5qKl9S33K0KNdI";
  var APPLE = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function card(r) {
    var listen = r.link
      ? r.link
      : (APPLE ? "https://music.apple.com/album/" + r.id + "?app=itunes" : SPOTIFY);
    var art = r.cover
      ? '<img src="assets/img/' + esc(r.cover) + '" alt="" loading="lazy">'
      : '<span class="type-card" aria-hidden="true"><small>Hunter Blue</small>' + esc(r.title) + "</span>";
    return '<a class="rel" href="' + listen + '" target="_blank" rel="noopener">' + art +
      "<b>" + esc(r.title) + "</b><span>" + esc(r.type) + " &middot; " + esc(r.year) + "</span></a>";
  }
  document.querySelectorAll("[data-releases]").forEach(function (el) {
    var n = el.getAttribute("data-releases");
    var items = n === "all" ? list : list.slice(0, parseInt(n, 10) || 10);
    el.innerHTML = items.map(card).join("");
  });
})();
