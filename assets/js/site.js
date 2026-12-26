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

// Booking form that opens a pre-filled email (no form service needed).
// Add data-mailto-form and data-to="address" to a <form>; each field's name becomes a line.
document.querySelectorAll("form[data-mailto-form]").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var to = form.getAttribute("data-to");
    var get = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ""; };
    var where = [get("Venue"), get("City")].filter(Boolean).join(", ");
    var subject = "Odyssey booking" + (where ? ": " + where : "");
    var lines = ["Hi Hunter Blue team,", "", "I'd love to book Odyssey. Here are my details:", ""];
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.name === "Message") return;
      if (el.value.trim()) lines.push(el.name + ": " + el.value.trim());
    });
    if (get("Message")) lines.push("", get("Message"));
    lines.push("", "(Sent from the Odyssey page on hunter-blue.com)");
    location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  });
});

// Art page: the menu slides away as you scroll down, and comes back when you scroll up
(function () {
  var head = document.querySelector(".art-page .site-header");
  if (!head) return;
  var last = window.scrollY;
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    if (Math.abs(y - last) < 6) return;
    var menuOpen = head.querySelector(".nav.open");
    head.classList.toggle("away", y > last && y > 90 && !menuOpen);
    last = y;
  }, { passive: true });
  head.addEventListener("focusin", function () { head.classList.remove("away"); });
})();
