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

// Email chooser, on computers only. Many computers have no email app set up, so an
// email button can do nothing there. This shows a small box instead: Gmail, Outlook,
// email app or copy. It covers every email link on the site by itself, including new
// songs and pictures. Phones and iPads skip it and open their email app as usual.
window.chooseEmail = (function () {
  var ua = navigator.userAgent;
  var iPad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1; // iPads say they are Macs, but Macs have no touch screen
  var computer = !iPad && !/iPhone|iPad|iPod|Android|Mobile/i.test(ua) &&
    (/Windows/.test(ua) || window.matchMedia("(pointer: fine)").matches);
  var box, mail;

  // Splits a mailto: link into its address, subject and message
  function read(href) {
    var bits = href.replace(/^mailto:/i, "").split("?");
    var m = { href: href, to: decodeURIComponent(bits[0]), subject: "", body: "" };
    (bits[1] || "").split("&").forEach(function (pair) {
      var at = pair.indexOf("=");
      if (at > 0) m[pair.slice(0, at).toLowerCase()] = decodeURIComponent(pair.slice(at + 1)).replace(/\r\n/g, "\n");
    });
    return m;
  }
  function build() {
    box = document.createElement("dialog");
    box.className = "mail-box";
    box.setAttribute("aria-labelledby", "mail-box-title");
    box.innerHTML =
      '<button class="mail-close" type="button" aria-label="Close">&times;</button>' +
      '<h2 id="mail-box-title">Send your <span class="gold">email</span></h2>' +
      '<a class="btn" data-gmail target="_blank" rel="noopener">Open in Gmail</a>' +
      '<a class="btn" data-outlook target="_blank" rel="noopener">Open in Outlook</a>' +
      '<a class="btn" data-app>Use my email app</a>' +
      '<button class="btn" type="button" data-copy></button>' +
      '<p role="status"></p>' +
      '<textarea readonly hidden aria-label="Your message, ready to copy"></textarea>';
    document.body.appendChild(box);
    box.querySelector(".mail-close").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); }); // a click outside the box
    box.querySelector("[data-copy]").addEventListener("click", copy);
  }
  function copy() {
    var text = mail.subject || mail.body
      ? "To: " + mail.to + "\nSubject: " + mail.subject + "\n\n" + mail.body
      : mail.to;
    function done() { box.querySelector("p").textContent = "Copied! Now paste it into a new email."; }
    function byHand() { // the browser won't let us copy, so show the words ready to copy
      var area = box.querySelector("textarea");
      area.value = text;
      area.hidden = false;
      area.select();
      box.querySelector("p").textContent = "Copy the words below into a new email.";
    }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, byHand);
    else byHand();
  }
  // Shows the box and returns true, or returns false so the email app opens as usual
  function choose(href) {
    if (!computer || !window.HTMLDialogElement) return false;
    if (!box) build();
    mail = read(href);
    var to = encodeURIComponent(mail.to), subject = encodeURIComponent(mail.subject), body = encodeURIComponent(mail.body);
    box.querySelector("[data-gmail]").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + to + "&su=" + subject + "&body=" + body;
    // This is Outlook for work accounts. Personal ones (Hotmail, Outlook.com) use a different address.
    box.querySelector("[data-outlook]").href = "https://outlook.office.com/mail/deeplink/compose?to=" + to + "&subject=" + subject + "&body=" + body;
    box.querySelector("[data-app]").href = mail.href;
    box.querySelector("[data-copy]").textContent = mail.subject || mail.body ? "Copy the message" : "Copy the address";
    box.querySelector("p").textContent = "";
    box.querySelector("textarea").hidden = true;
    box.showModal();
    return true;
  }
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!link || link.closest(".mail-box")) return;
    if (choose(link.href)) e.preventDefault();
  });
  return choose;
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
    var mail = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    if (!window.chooseEmail(mail)) location.href = mail;
  });
});

// Art page: swipe, arrow buttons or arrow keys move one picture at a time
document.querySelectorAll("[data-lookbook]").forEach(function (book) {
  var row = book.querySelector(".lb-row");
  var pics = Array.prototype.slice.call(row.children);
  // "Ask about this piece" under every description: opens an email with that picture's title already filled in
  pics.forEach(function (p) {
    var title = p.querySelector("h2").textContent.trim();
    var ask = document.createElement("a");
    ask.className = "ask-link";
    ask.textContent = "Ask about this piece";
    ask.setAttribute("aria-label", "Ask about this piece: " + title);
    ask.href = "mailto:hunterblueteam@gmail.com?subject=" + encodeURIComponent("Ask about a piece: " + title) +
      "&body=" + encodeURIComponent("Hi Hunter Blue team,\n\nI'd love to know more about \"" + title + "\".\n\nI'd like to (exhibit it / buy a print / something else): \nMy name and city: \n\nThank you!");
    p.querySelector("figcaption").appendChild(ask);
  });
  var now = 0, waiting = false;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  // The picture in the middle is full size; the others shrink and fade the further away they are
  function draw() {
    waiting = false;
    var step = pics[1].offsetLeft - pics[0].offsetLeft;
    pics.forEach(function (p, i) {
      var away = (p.offsetLeft - pics[0].offsetLeft - row.scrollLeft) / step; // 0 = in the middle, 1 = next one along
      var far = Math.min(1, Math.abs(away));
      if (Math.abs(away) < .5) now = i;
      var img = p.querySelector("img");
      img.style.transformOrigin = (away > 0 ? "0" : "100%") + " 50%";
      img.style.transform = calm.matches ? "" : "scale(" + (1 - .4 * far) + ")";
      img.style.opacity = 1 - .5 * far;
      var words = p.querySelector("figcaption");
      words.style.opacity = Math.max(0, 1 - 2 * far);
      words.style.pointerEvents = far < .5 ? "" : "none"; // hidden words can't be tapped by accident
    });
  }
  function redraw() { if (!waiting) { waiting = true; requestAnimationFrame(draw); } }
  function go(i) {
    i = (i + pics.length) % pics.length; // after the last picture, back to the first
    row.scrollTo({ left: pics[i].offsetLeft - pics[0].offsetLeft, behavior: calm.matches ? "auto" : "smooth" });
  }
  book.querySelector(".lb-prev").addEventListener("click", function () { go(now - 1); });
  book.querySelector(".lb-next").addEventListener("click", function () { go(now + 1); });
  row.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(now + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(now - 1); }
  });
  pics.forEach(function (p, i) { p.addEventListener("click", function () { if (i !== now) go(i); }); });
  row.addEventListener("scroll", redraw, { passive: true });
  // Turning the iPad or phone changes the picture size, so put the same picture back in the middle
  var wide = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth !== wide) {
      wide = window.innerWidth;
      row.scrollLeft = pics[now].offsetLeft - pics[0].offsetLeft;
    }
    redraw();
  });
  draw();
});
