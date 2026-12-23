(function () {
  "use strict";

  // ===== EDIT YOUR PAGE HERE =====
  var PROFILE = {
    name: "ihsan",
    handle: "@ihsan",
    avatar: "assets/logo.webp",
    // Short line that types itself out
    bio: "Discord bot developer & website builder",
    // Longer text below it (leave empty to hide)
    bioFull: "I build Discord bots and websites. Pick a link below to find me.",
    links: [
      {
        label: "PayPal",
        sub: "paypal.me/ihsan60",
        url: "https://www.paypal.com/paypalme/ihsan60",
        icon: "paypal",
        color: "#60a5fa"
      },
      {
        label: "GitHub",
        sub: "github.com/aulh",
        url: "https://github.com/aulh",
        icon: "github",
        color: "#e2e8f0"
      },
      {
        label: "Email",
        sub: "ihsansafe@proton.me",
        url: "mailto:ihsansafe@proton.me",
        icon: "email",
        color: "#22d3ee"
      }
    ]
  };
  // ===== END EDIT =====

  var ICONS = {
    paypal: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.476 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>'
  };

  // Fill profile text
  var nameEl = document.getElementById("name");
  var handleEl = document.getElementById("handle");
  var bioFullEl = document.getElementById("bioFull");
  var avatarEl = document.getElementById("avatar");
  if (nameEl) nameEl.textContent = PROFILE.name;
  if (handleEl) handleEl.textContent = PROFILE.handle;
  if (avatarEl && PROFILE.avatar) avatarEl.src = PROFILE.avatar;
  if (bioFullEl) {
    bioFullEl.textContent = PROFILE.bioFull || "";
    bioFullEl.hidden = !PROFILE.bioFull;
  }
  document.title = PROFILE.name + " — Links";

  // Build links
  var linksEl = document.getElementById("links");
  if (linksEl) {
    PROFILE.links.forEach(function (item, i) {
      var a = document.createElement("a");
      a.className = "link";
      a.href = item.url;
      a.target = item.url.indexOf("mailto:") === 0 ? "_self" : "_blank";
      a.rel = "noopener noreferrer";
      a.style.animationDelay = (0.12 + i * 0.07) + "s";
      if (item.color) a.style.setProperty("--icon", item.color);

      var safeLabel = String(item.label);
      a.setAttribute("aria-label", safeLabel + (item.sub ? " — " + item.sub : ""));

      var icon = document.createElement("span");
      icon.className = "link-icon";
      icon.innerHTML = ICONS[item.icon] || ICONS.link;

      var text = document.createElement("span");
      text.className = "link-text";
      var label = document.createElement("span");
      label.className = "link-label";
      label.textContent = item.label;
      text.appendChild(label);
      if (item.sub) {
        var sub = document.createElement("span");
        sub.className = "link-sub";
        sub.textContent = item.sub;
        text.appendChild(sub);
      }

      var arrow = document.createElement("span");
      arrow.className = "link-arrow";
      arrow.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

      a.appendChild(icon);
      a.appendChild(text);
      a.appendChild(arrow);
      linksEl.appendChild(a);
    });
  }

  // Typing bio
  var bioEl = document.getElementById("bio");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (bioEl) {
    if (reduceMotion || !PROFILE.bio) {
      bioEl.textContent = PROFILE.bio || "";
      bioEl.classList.add("done");
    } else {
      var text = PROFILE.bio;
      var idx = 0;
      (function type() {
        bioEl.textContent = text.slice(0, idx);
        idx++;
        if (idx <= text.length) setTimeout(type, 45);
        else bioEl.classList.add("done");
      })();
    }
  }

  // Share button
  var shareBtn = document.getElementById("shareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", function () {
      var data = { title: document.title, url: window.location.href };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          shareBtn.textContent = "Link copied!";
          setTimeout(function () { shareBtn.textContent = "Share this page"; }, 1800);
        }).catch(function () {});
      }
    });
  }

  // Visit counter (local to this browser)
  var viewsEl = document.getElementById("views");
  if (viewsEl) {
    try {
      var key = "ihsan_links_views";
      var n = (parseInt(window.localStorage.getItem(key) || "0", 10) || 0) + 1;
      window.localStorage.setItem(key, String(n));
      viewsEl.textContent = n === 1 ? "1 visit" : n + " visits";
    } catch (e) {}
  }

  // Floating particles
  var canvas = document.getElementById("particles");
  if (canvas && canvas.getContext && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var dots = [];
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var colors = ["#8b5cf6", "#22d3ee", "#f472b6", "#ffffff"];

    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(24, Math.min(60, Math.floor((w * h) / 22000)));
      dots = [];
      for (var i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 2.2,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.15 - Math.random() * 0.45,
          a: 0.15 + Math.random() * 0.45,
          c: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        ctx.globalAlpha = d.a;
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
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
})();
