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
      '<span class="site-back-crumb">IB Science Learning Hub</span>' +
      '<a href="/">Hub home</a>';
    document.body.insertBefore(bar, document.body.firstChild);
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
