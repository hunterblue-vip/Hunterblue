// HUNTER BLUE VIDEOS: the one place to list YouTube videos.
// NEWEST FIRST. To add a new video, copy a line and paste it at the TOP of the list.
//   id    = the code after "v=" in the YouTube link (youtube.com/watch?v=THIS-CODE)
//   title = the name shown under the tile
window.HB_VIDEOS = [
  { id: "0Z7yQ_R-wE4", title: "Maharani (live performance)" },
  { id: "T0zAaa6Eg5w", title: "Maharani ft RoRi Wild (Official Music Video)" },
  { id: "VyGTYKlFfwI", title: "Beyond The Cosmos (Lyric Video)" },
  { id: "rRPe1g128qk", title: "Sunnier Days (Behind The Scenes)" },
  { id: "bBwDZT2RXpI", title: "Sunnier Days (Lyric Video)" },
  { id: "fTF9PI1vuKs", title: "Let Me Down Easy (Official Music Video)" },
  { id: "6VsZIlBKky4", title: "Payback (Rehearsals)" },
  { id: "oTl2bOEHpj4", title: "Smoochey (One Take)" },
  { id: "RAsSUD_uxEE", title: "Payback (Official Music Video)" },
  { id: "uFf7lzuj6B4", title: "Tremble Below" },
  { id: "4iPXdzaiLNU", title: "Famous (Official Lyric Video)" },
  { id: "lZdQFG7NGoA", title: "Hidden Scars (Official Lyric Video)" },
  { id: "-0tIsnDblGo", title: "Stuntman (Official Lyric Video)" },
  { id: "UD6lRWOs6PI", title: "Battery (The Drag Cartel Mix), live at Cabo Beach Club" },
  { id: "WNHMSC7PwfM", title: "Battery (The Drag Cartel Mix) (Official Music Video)" },
  { id: "Tc1yqV65mX0", title: "Cake" },
  { id: "jMd2muzkQ3I", title: "Ferrari (Official Music Video)" },
  { id: "kPHgEv3gYyE", title: "Boy Blue featuring MICH" },
  { id: "6LEtgX8Nd78", title: "Pretoria Pride 2019 performance" },
  { id: "IrXwtjYi5H0", title: "So Gay (Original Music Video)" },
  { id: "kS5b4J_H6h0", title: "Mona Lisa Man (Video)" },
  { id: "EQu5K93oY8Y", title: "Live TV interview, part 2" },
  { id: "5LNbFKSbR70", title: "Live TV interview, part 1" },
  { id: "IhvPcZ1hYN8", title: "So Gay (live TV performance)" },
  { id: "XXQGP0oWO-Y", title: "Mona Lisa Man (TV performance)" },
  { id: "nhoR09dwZ4w", title: "Cape Town TV debut, 2019" },
  { id: "rtE6Hm2xx1Q", title: "Mona Lisa Man (3rd single)" },
  { id: "fHf8lW7bGIQ", title: "Hunter EPK" },
  { id: "VL9fVvdaBcw", title: "Bamboo" },
  { id: "z9g-nlMab4o", title: "So Gay (Bigger Man Mix by Krupatron)" },
  { id: "VOyS3cF_zQA", title: "So Gay" }
];

// Draws video tiles into any element with data-videos="all" or data-videos="8" (newest 8).
// Tapping a tile plays it in a pop-up player.
(function () {
  var list = window.HB_VIDEOS || [];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  document.querySelectorAll("[data-videos]").forEach(function (el) {
    var n = el.getAttribute("data-videos");
    var items = n === "all" ? list : list.slice(0, parseInt(n, 10) || 8);
    el.innerHTML = items.map(function (v) {
      return '<a class="vid" href="https://www.youtube.com/watch?v=' + esc(v.id) + '" data-yt="' + esc(v.id) + '" target="_blank" rel="noopener">' +
        '<span class="thumb"><img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" loading="lazy"><i aria-hidden="true">&#9658;</i></span>' +
        "<b>" + esc(v.title) + "</b></a>";
    }).join("");
  });
  // Pop-up player
  var box;
  function close() { if (box) { box.remove(); box = null; document.body.style.overflow = ""; } }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-yt]");
    if (!a) return;
    e.preventDefault();
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Video player");
    box.innerHTML = '<button class="lb-close" aria-label="Close video">&times;</button>' +
      '<div class="lb-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + a.getAttribute("data-yt") +
      '?autoplay=1&rel=0' + (parseInt(a.getAttribute("data-yt-start"), 10) ? "&start=" + parseInt(a.getAttribute("data-yt-start"), 10) : "") + '" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    box.addEventListener("click", function (ev) { if (ev.target === box || ev.target.classList.contains("lb-close")) close(); });
    document.body.appendChild(box);
    document.body.style.overflow = "hidden";
    box.querySelector(".lb-close").focus();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
