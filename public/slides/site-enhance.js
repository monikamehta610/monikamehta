/*
 * Shared behaviour for all slide decks (static file, no server).
 * - Adds a "back to library" bar at the top of the deck.
 * - Swipe left/right on touch screens to change slides.
 * - Home / End keys jump to first / last slide; F toggles fullscreen.
 * - Announces the slide counter to screen readers.
 */
(function () {
  "use strict";

  var path = window.location.pathname;
  var isBio = /\/bio-/.test(path);
  var isEss = /\/ess-/.test(path);
  var library = isBio ? "/courses/biology" : isEss ? "/courses/ess" : "/courses";
  var libraryLabel = isBio ? "IBDP Biology library" : isEss ? "IBDP ESS library" : "All course materials";

  // 1. Back-to-library bar
  if (!document.querySelector(".site-back")) {
    var bar = document.createElement("nav");
    bar.className = "site-back";
    bar.setAttribute("aria-label", "Deck navigation");
    bar.innerHTML =
      '<a href="' + library + '">&larr; ' + libraryLabel + '</a>' +
      '<span class="site-topic" aria-label="Topic navigation"></span>' +
      '<a href="/">Hub home</a>';
    document.body.insertBefore(bar, document.body.firstChild);
    try { addTopicLinks(bar.querySelector(".site-topic")); } catch (err) { /* optional enhancement */ }
  }

  // Previous / next topic in the same course, using the generated deck order.
  function addTopicLinks(holder) {
    if (!holder || typeof fetch !== "function" || typeof DOMParser !== "function") return;
    var courseKey = isBio ? "biology" : isEss ? "ess" : null;
    var current = "/slides/" + window.location.pathname.split("/").pop();
    fetch("/slides/deck-order.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (order) {
      if (!order || !courseKey || !order[courseKey]) return;
      var list = order[courseKey];
      var i = list.indexOf(current);
      if (i < 0) return;
      var parser = new DOMParser();
      function titleOf(href, fallback) {
        return fetch(href).then(function (r) { return r.text(); }).then(function (html) {
          var doc = parser.parseFromString(html, "text/html");
          var t = (doc.querySelector("title") || {}).textContent || fallback;
          // Strip the course prefix ("IB DP Biology", "IB Biology", "IB ESS", "ESS Topic")
          // so the link shows the topic code and name, e.g. "A1.2 — Nucleic Acids".
          return t
            .replace(/^\s*IB\s+(DP\s+)?(Biology|ESS)\s*/i, "")
            .replace(/^\s*(ESS\s+)?Topic\s+/i, "")
            .trim();
        }).catch(function () { return fallback; });
      }
      var parts = [];
      var linkFor = function (href, label, arrow) {
        var a = document.createElement("a");
        a.href = href;
        a.textContent = arrow === "prev" ? "\u2039 " + label : label + " \u203A";
        a.title = arrow === "prev" ? "Previous topic: " + label : "Next topic: " + label;
        return a;
      };
      var jobs = [];
      if (i > 0) jobs.push(titleOf(list[i - 1], "Previous topic").then(function (t) { return linkFor(list[i - 1], t, "prev"); }));
      if (i < list.length - 1) jobs.push(titleOf(list[i + 1], "Next topic").then(function (t) { return linkFor(list[i + 1], t, "next"); }));
      Promise.all(jobs).then(function (links) {
        links.forEach(function (a) { holder.appendChild(a); });
        // Show the count so students know where they are in the course.
        var pos = document.createElement("span");
        pos.className = "site-topic-pos";
        pos.textContent = (i + 1) + " of " + list.length;
        holder.insertBefore(pos, holder.firstChild);
      });
    });
  }

  // Bio decks use btnPrev/btnNext + slideCounter; ESS decks use prevBtn/nextBtn.
  var prev = document.getElementById("btnPrev") || document.getElementById("prevBtn");
  var next = document.getElementById("btnNext") || document.getElementById("nextBtn");
  var counter = document.getElementById("slideCounter");
  if (!prev || !next) return; // not a slide deck (e.g. plain document): keep only the back bar

  // 2. Announce slide changes to assistive tech
  if (counter) {
    counter.setAttribute("role", "status");
    counter.setAttribute("aria-live", "polite");
  }

  function step(dir) {
    if (dir > 0 && !next.disabled) next.click();
    if (dir < 0 && !prev.disabled) prev.click();
  }

  // Jump to first/last slide by pressing the deck's own buttons until they disable.
  // Works for both deck families without relying on their internal functions.
  function jumpToEnd(dir) {
    var btn = dir < 0 ? prev : next;
    for (var i = 0; i < 500 && !btn.disabled; i++) btn.click();
  }

  // 3. Swipe navigation
  var startX = null, startY = null, startT = 0;
  document.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { startX = null; return; }
    if (e.target.closest && e.target.closest("button, a, input, select, textarea, summary, .nav")) {
      startX = null; return;
    }
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startT = Date.now();
  }, { passive: true });

  document.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - startX;
    var dy = t.clientY - startY;
    var fast = Date.now() - startT < 800;
    startX = null;
    if (fast && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      step(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  // 4. Keyboard shortcuts (arrows are already handled by each deck)
  document.addEventListener("keydown", function (e) {
    if (e.target && e.target.closest && e.target.closest("input, textarea, select")) return;
    if (e.key === "Home") {
      e.preventDefault(); jumpToEnd(-1);
    } else if (e.key === "End") {
      e.preventDefault(); jumpToEnd(1);
    } else if ((e.key === "f" || e.key === "F") && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (document.fullscreenElement) {
        document.exitFullscreen && document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      }
    }
  });
})();
