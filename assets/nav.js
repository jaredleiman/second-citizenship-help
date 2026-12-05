/* Second Citizenship Help - Forty-style Slide-In Menu Controller */
/* Vanilla JS only. Zero external requests. Graceful CSS :target fallback without JS. */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var menu = document.getElementById("site-menu");
    var toggle = document.querySelector("[data-menu-toggle]");
    var closeBtn = menu ? menu.querySelector("[data-menu-close]") : null;

    if (!menu || !toggle) {
      return;
    }

    function openMenu() {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeMenu() {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      if (window.location.hash === "#site-menu") {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      toggle.focus();
    }

    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      if (menu.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function (event) {
        event.preventDefault();
        closeMenu();
      });
    }

    menu.addEventListener("click", function (event) {
      if (event.target === menu) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
      }
    });
  });
})();
