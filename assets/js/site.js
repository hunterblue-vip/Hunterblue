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

// Art page: swipe, arrow buttons or arrow keys move one picture at a time
document.querySelectorAll("[data-lookbook]").forEach(function (book) {
  var row = book.querySelector(".lb-row");
  var pics = Array.prototype.slice.call(row.children);
  var now = -1;
  function mark() {
    var mid = row.getBoundingClientRect().left + row.clientWidth / 2;
    var best = 0, gap = Infinity;
    pics.forEach(function (p, i) {
      var r = p.getBoundingClientRect();
      var d = Math.abs(r.left + r.width / 2 - mid);
      if (d < gap) { gap = d; best = i; }
    });
    if (best === now) return;
    now = best;
    pics.forEach(function (p, i) { p.classList.toggle("on", i === now); });
  }
  function go(i) {
    i = (i + pics.length) % pics.length; // after the last picture, back to the first
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: pics[i].offsetLeft - pics[0].offsetLeft, behavior: calm ? "auto" : "smooth" });
  }
  book.querySelector(".lb-prev").addEventListener("click", function () { go(now - 1); });
  book.querySelector(".lb-next").addEventListener("click", function () { go(now + 1); });
  row.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(now + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(now - 1); }
  });
  pics.forEach(function (p, i) { p.addEventListener("click", function () { if (i !== now) go(i); }); });
  row.addEventListener("scroll", mark, { passive: true });
  window.addEventListener("resize", mark);
  mark();
  book.classList.add("ready");
});
