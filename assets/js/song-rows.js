// Draws the big song rows on the Film & TV page and the Odyssey page. Nothing to edit here:
// the songs are listed in film-songs.js and odyssey-songs.js. data-songs on the page says which list to use.
// Any line a song doesn't have (scene, best...) is simply left out.
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function secs(t) { return String(t || "").split(":").reduce(function (a, b) { return a * 60 + (parseInt(b, 10) || 0); }, 0); }
  var el = document.querySelector("[data-songs]");
  if (!el) return;
  el.innerHTML = (window[el.getAttribute("data-songs")] || []).map(function (s) {
    var start = secs(s.best), img = "assets/img/" + esc(s.cover);
    return '<li class="reel-song">' +
      '<img class="glow" src="' + img + '" alt="" aria-hidden="true" loading="lazy">' +
      '<div class="wrap">' +
      '<a class="cover" href="https://www.youtube.com/watch?v=' + esc(s.video) + (start ? "&amp;t=" + start + "s" : "") + '" data-yt="' + esc(s.video) + '" data-yt-start="' + start + '" target="_blank" rel="noopener" aria-label="Play ' + esc(s.title) + '">' +
      '<img src="' + img + '" alt="" width="600" height="600" loading="lazy"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>Listen</i></a>' +
      '<div class="words"><h3>' + esc(s.title) + "</h3>" +
      (s.moment ? '<p class="good"><span>In the show</span> ' + esc(s.moment) + "</p>" : "") +
      (s.goodFor ? '<p class="good"><span>Perfect for</span> ' + esc(s.goodFor) + "</p>" : "") +
      (s.scene ? '<p class="scene"><b>Picture it:</b> ' + esc(s.scene) + "</p>" : "") +
      (s.mood ? '<p class="mood"><b>Mood:</b> ' + esc(s.mood) + "</p>" : "") +
      (s.best ? '<p class="mood"><b>Best moment:</b> ' + esc(s.best) + "</p>" : "") +
      "</div></div></li>";
  }).join("");
})();
