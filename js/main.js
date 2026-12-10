/* ============================================================
   SABOR v2 — main script (written from scratch for v2)
   - Mobile navigation toggle
   - Reservation form -> WhatsApp with prefilled message
     (no backend; the demo contact is Hiosvany's WhatsApp,
     +53 5333 2747 — see SABOR-V2-README.md)
   - Footer year
   Zero external requests. No libraries.
   ============================================================ */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "5353332747";

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.textContent = open ? "Close" : "Menu";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "Menu";
      });
    });
  }

  /* ---------- Reservation -> WhatsApp ---------- */
  var form = document.getElementById("reserveForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("rName").value.trim();
      var date = document.getElementById("rDate").value;
      var guests = document.getElementById("rGuests").value;
      var notes = document.getElementById("rNotes").value.trim();
      var message = "Hello Sabor, I'd like to book a table.\n" +
        "Name: " + name + "\n" +
        "Date: " + (date || "flexible") + "\n" +
        "Guests: " + guests +
        (notes ? "\nNotes: " + notes : "");
      var url = "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---------- Sticky mobile CTA: hide it while the
     reservation section is on screen (it would cover
     the form), show it everywhere else ---------- */
  var mobileCta = document.querySelector(".mobile-cta");
  var reserveSection = document.getElementById("reserve");
  if (mobileCta && reserveSection && "IntersectionObserver" in window) {
    var ctaObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        mobileCta.classList.toggle("hidden", entry.isIntersecting);
      });
    }, { threshold: 0.12 });
    ctaObserver.observe(reserveSection);
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.querySelector(".js-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
