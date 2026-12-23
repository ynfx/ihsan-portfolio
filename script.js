(function () {
  "use strict";

  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Header state, scroll progress and active link
  var header = document.querySelector(".site-header");
  var progress = document.getElementById("scrollProgress");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    }
    highlightNav();
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  function closeMenu() {
    if (!toggle || !links) return;
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Active nav link based on scroll position
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
  function highlightNav() {
    var pos = window.scrollY + 120;
    var currentId = "home";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= pos) currentId = sec.id;
    });
    navAnchors.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + currentId && !a.classList.contains("btn"));
    });
  }

  // Reveal on scroll
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Animated counters
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var duration = 1200;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
  }

  // Project filter
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("#projects .card"));
  var emptyNote = document.getElementById("emptyNote");
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      var visible = 0;
      cards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visible++;
      });
      if (emptyNote) emptyNote.hidden = visible > 0;
    });
  });

  // Contact form validation
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  if (form) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(input, message) {
      var field = input.closest(".field");
      var errorEl = form.querySelector('[data-error-for="' + input.id + '"]');
      if (field) field.classList.toggle("has-error", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function validateField(input) {
      var value = input.value.trim();
      var message = "";
      if (!value) {
        message = "This field is required.";
      } else if (input.id === "name" && value.length < 2) {
        message = "Please enter at least 2 characters.";
      } else if (input.id === "email" && !emailPattern.test(value)) {
        message = "Please enter a valid email address.";
      } else if (input.id === "message" && value.length < 10) {
        message = "Please write at least 10 characters.";
      }
      setError(input, message);
      return !message;
    }

    var inputs = Array.prototype.slice.call(form.querySelectorAll("input, textarea"));
    inputs.forEach(function (input) {
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        if (input.closest(".field").classList.contains("has-error")) validateField(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var allValid = true;
      var firstInvalid = null;
      inputs.forEach(function (input) {
        var valid = validateField(input);
        if (!valid && !firstInvalid) firstInvalid = input;
        allValid = allValid && valid;
      });

      if (!allValid) {
        if (status) {
          status.textContent = "Please fix the errors above.";
          status.classList.add("is-error");
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      var subject = encodeURIComponent("Project inquiry from " + name);
      var body = encodeURIComponent(message + "\n\nFrom: " + name + " <" + email + ">");
      window.location.href = "mailto:ihsansafe@proton.me?subject=" + subject + "&body=" + body;

      if (status) {
        status.textContent = "Thanks, " + name + "! Your email app will open to finish sending the message.";
        status.classList.remove("is-error");
      }
      form.reset();
      inputs.forEach(function (input) { setError(input, ""); });
    });
  }

  // Visitor details: screen, time zone, language, device, returning visit count
  (function trackVisitor() {
    try {
      var visitCount = (parseInt(window.localStorage.getItem("ihsan_visits") || "0", 10) || 0) + 1;
      window.localStorage.setItem("ihsan_visits", String(visitCount));
      var tz = "";
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
      var langs = "";
      try { langs = (navigator.languages || []).join(", "); } catch (e) {}
      var conn = "";
      try {
        var c = navigator.connection || {};
        conn = [c.effectiveType, c.downlink ? c.downlink + " Mbps" : ""].filter(Boolean).join(" · ");
      } catch (e) {}
      var touch = 0;
      try { touch = navigator.maxTouchPoints > 0 ? 1 : 0; } catch (e) {}
      var ua = navigator.userAgent || "";
      var isAndroid = /Android/i.test(ua);
      var isIPad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && touch === 1);
      var device = "desktop";
      if (isIPad || (isAndroid && !/Mobile/i.test(ua))) device = "tablet";
      else if (/Mobi|iPhone|iPod|Windows Phone/i.test(ua)) device = "mobile";
      var platform = "";
      try { platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || ""; } catch (e) {}
      var model = "";
      var m = ua.match(/Android[^;]*;\s*([^;)]+?)(?:\s+Build\/|\))/i);
      if (m && !/^(wv|K|Linux|U)$/i.test(m[1].trim())) model = m[1].trim();
      if (/iPhone/i.test(ua)) model = "iPhone";
      else if (/iPad/i.test(ua)) model = "iPad";
      var TRACK_URL = "https://ihsan-cc-cd-stats-mmjhse.freebuff.site/api/track";
      var send = function () {
        try {
          var payload = JSON.stringify({
            site: window.location.host,
            screen: window.screen ? window.screen.width + "x" + window.screen.height : "",
            viewport: window.innerWidth + "x" + window.innerHeight,
            dpr: window.devicePixelRatio ? String(window.devicePixelRatio) : "",
            tz: tz,
            lang: navigator.language || "",
            langs: langs,
            platform: platform,
            cores: navigator.hardwareConcurrency ? String(navigator.hardwareConcurrency) : "",
            memory: navigator.deviceMemory ? String(navigator.deviceMemory) : "",
            conn: conn,
            touch: touch,
            device: device,
            model: model,
            page: window.location.pathname,
            visits: visitCount,
            ref: document.referrer || ""
          });
          if (navigator.sendBeacon) {
            navigator.sendBeacon(TRACK_URL, payload);
          } else {
            fetch(TRACK_URL, { method: "POST", body: payload, keepalive: true }).catch(function () {});
          }
        } catch (e) {}
      };
      // Ask the browser for the exact device model when it can tell us.
      try {
        if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
          navigator.userAgentData.getHighEntropyValues(["model", "platform"]).then(function (h) {
            if (h && h.model) model = h.model;
            if (h && h.platform) platform = h.platform;
            send();
          }).catch(send);
          return;
        }
      } catch (e) {}
      send();
    } catch (e) {}
  })();

  onScroll();
})();
