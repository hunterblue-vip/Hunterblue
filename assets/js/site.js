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
