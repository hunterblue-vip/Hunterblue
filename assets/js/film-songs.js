// FILM & TV SONGS: the songs shown on film-tv.html, in the order they appear.
// To add, swap or remove a song, change one block below.
//   title  = the song name
//   cover  = picture in assets/img/
//   video  = the code after "v=" in its YouTube link (the play button opens it)
//   goodFor = the kind of scene it suits, in plain words (shown after "Perfect for")
//   scene  = one line that paints the picture (shown after "Picture it")
//   mood   = two or three words
//   best   = the best moment, written like "1:12". Play then starts there. Leave "" to hide it until Naz picks one.
// DRAFT: the songs, scenes and moods are stand-ins until Naz chooses his own.
window.HB_FILM_SONGS = [
  { title: "Maharani", cover: "covers/maharani.jpg", video: "T0zAaa6Eg5w",
    goodFor: "Grand entrances", scene: "The doors swing open and every head turns.",
    mood: "Regal, bold, hypnotic", best: "" },
  { title: "Payback", cover: "covers/payback.jpg", video: "RAsSUD_uxEE",
    goodFor: "Getaways and sweet revenge", scene: "Sunglasses on, diamonds in the handbag, and nobody looks back.",
    mood: "Cheeky, dangerous, stylish", best: "" },
  { title: "Hidden Scars", cover: "covers/hidden-scars.jpg", video: "lZdQFG7NGoA",
    goodFor: "Heart-to-heart moments", scene: "The wig comes off, the mirror lights stay on, and the truth comes out.",
    mood: "Tender, raw, honest", best: "" },
  { title: "Famous", cover: "covers/famous.jpg", video: "4iPXdzaiLNU",
    goodFor: "Fame and glamour", scene: "A hundred cameras flash for someone nobody knew yesterday.",
    mood: "Dark, glamorous, dramatic", best: "" },
  { title: "Sunnier Days", cover: "covers/sunnier-days.jpg", video: "bBwDZT2RXpI",
    goodFor: "Happy endings", scene: "Windows down, best friends singing, and the credits start to roll.",
    mood: "Joyful, warm, hopeful", best: "" },
  { title: "Let Me Down Easy", cover: "covers/let-me-down-easy.jpg", video: "fTF9PI1vuKs",
    goodFor: "Break-ups and last dances", scene: "Two people, one last dance, and a suitcase by the door.",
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
      '<img src="' + img + '" alt="" width="600" height="600" loading="lazy"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>Listen</i></a>' +
      '<div class="words"><h3>' + esc(s.title) + "</h3>" +
      '<p class="good"><span>Perfect for</span> ' + esc(s.goodFor) + "</p>" +
      '<p class="scene"><b>Picture it:</b> ' + esc(s.scene) + "</p>" +
      '<p class="mood"><b>Mood:</b> ' + esc(s.mood) + "</p>" +
      (s.best ? '<p class="mood"><b>Best moment:</b> ' + esc(s.best) + "</p>" : "") +
      "</div></div></li>";
  }).join("");
})();
