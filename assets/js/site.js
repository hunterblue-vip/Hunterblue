// Mobile menu + footer year
(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Close the menu when any menu link is tapped (e.g. Contact on the same page)
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();

// Swipe rows ("flows"): previous / next buttons and arrow keys
document.querySelectorAll("[data-flow]").forEach(function (wrap) {
  var row = wrap.querySelector(".flow");
  var prev = wrap.querySelector("[data-prev]");
  var next = wrap.querySelector("[data-next]");
  if (!row) return;
  function step(dir) {
    var item = row.firstElementChild;
    var w = item ? item.getBoundingClientRect().width + 20 : 300;
    row.scrollBy({ left: dir * w * 2, behavior: "smooth" });
  }
  if (prev) prev.addEventListener("click", function () { step(-1); });
  if (next) next.addEventListener("click", function () { step(1); });
  row.setAttribute("tabindex", "0");
  row.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
});

// Arriving at a #section from another page (e.g. Contact): pages fill in music,
// videos and images after loading, which can push the section down. Re-scroll
// to it once things settle, so it lands in the right place (Safari especially).
(function () {
  var id = location.hash && location.hash.slice(1);
  if (!id) return;
  function go() {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: "start" });
  }
  var stop = false;
  ["wheel", "touchstart", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { stop = true; }, { once: true, passive: true });
  });
  [150, 600, 1500].forEach(function (t) { setTimeout(function () { if (!stop) go(); }, t); });
  window.addEventListener("load", function () { if (!stop) go(); });
})();
