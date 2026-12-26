// FILM & TV SONGS: the songs shown on film-tv.html, in the order they appear.
// To add, swap or remove a song, change one block below.
//   title  = the song name
//   cover  = picture in assets/img/
//   video  = the code after "v=" in its YouTube link (the play button opens it)
//   where  = the film scene heading
//   scene  = one line that paints the picture
//   mood   = two or three words
//   best   = the best moment, written like "1:12". Play then starts there. Leave "" until Naz picks one.
// DRAFT: the songs, scenes and moods are stand-ins until Naz chooses his own.
window.HB_FILM_SONGS = [
  { title: "Maharani", cover: "covers/maharani.jpg", video: "T0zAaa6Eg5w",
    where: "INT. PALACE BALLROOM. NIGHT", scene: "The doors swing open and every head turns.",
    mood: "Regal, bold, hypnotic", best: "" },
  { title: "Payback", cover: "covers/payback.jpg", video: "RAsSUD_uxEE",
    where: "EXT. HOTEL STEPS. MIDNIGHT", scene: "Sunglasses on, diamonds in the handbag, and nobody looks back.",
    mood: "Cheeky, dangerous, stylish", best: "" },
  { title: "Hidden Scars", cover: "covers/hidden-scars.jpg", video: "lZdQFG7NGoA",
    where: "INT. DRESSING ROOM. AFTER THE SHOW", scene: "The wig comes off, the mirror lights stay on, and the truth comes out.",
    mood: "Tender, raw, honest", best: "" },
  { title: "Famous", cover: "covers/famous.jpg", video: "4iPXdzaiLNU",
    where: "EXT. RED CARPET. NIGHT", scene: "A hundred cameras flash for someone nobody knew yesterday.",
    mood: "Dark, glamorous, dramatic", best: "" },
  { title: "Sunnier Days", cover: "covers/sunnier-days.jpg", video: "bBwDZT2RXpI",
    where: "EXT. COAST ROAD. MORNING", scene: "Windows down, best friends singing, and the credits start to roll.",
    mood: "Joyful, warm, hopeful", best: "" },
  { title: "Let Me Down Easy", cover: "covers/let-me-down-easy.jpg", video: "fTF9PI1vuKs",
    where: "INT. KITCHEN. 3AM", scene: "Two people, one last dance, and a suitcase by the door.",
    mood: "Bittersweet, sultry, late-night", best: "" }
];

// Draws the songs into the element with data-film-songs.
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function secs(t) { return String(t || "").split(":").reduce(function (a, b) { return a * 60 + (parseInt(b, 10) || 0); }, 0); }
  var el = document.querySelector("[data-film-songs]");
  if (!el) return;
  el.innerHTML = (window.HB_FILM_SONGS || []).map(function (s) {
    var start = secs(s.best), img = "assets/img/" + esc(s.cover);
    return '<li class="reel-song">' +
      '<img class="glow" src="' + img + '" alt="" aria-hidden="true" loading="lazy">' +
      '<div class="wrap">' +
      '<a class="cover" href="https://www.youtube.com/watch?v=' + esc(s.video) + (start ? "&amp;t=" + start + "s" : "") + '" data-yt="' + esc(s.video) + '" data-yt-start="' + start + '" target="_blank" rel="noopener" aria-label="Play ' + esc(s.title) + '">' +
      '<img src="' + img + '" alt="" width="600" height="600" loading="lazy"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg></i></a>' +
      '<div class="words"><p class="slug">' + esc(s.where) + "</p>" +
      "<h2>" + esc(s.title) + "</h2>" +
      '<p class="scene">' + esc(s.scene) + "</p>" +
      '<dl><div><dt>Mood</dt><dd>' + esc(s.mood) + "</dd></div>" +
      "<div><dt>Best moment</dt><dd>" + (s.best ? esc(s.best) : "Naz to pick") + "</dd></div></dl>" +
      "</div></div></li>";
  }).join("");
})();
