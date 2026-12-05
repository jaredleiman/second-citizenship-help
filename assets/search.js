/* Second Citizenship Help - Homepage Country Search */
/* Vanilla JS only. Loaded only by index.html. Zero external calls. */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("[data-country-search-form]");
    var input = document.getElementById("country-search");
    var grid = document.querySelector("[data-country-tiles]");
    var status = document.querySelector("[data-search-status]");

    if (!form || !input || !grid) {
      return;
    }

    var tiles = Array.prototype.slice.call(grid.querySelectorAll("[data-country-tile]"));

    function normalize(str) {
      return (str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
    }

    function getMatches(rawQuery) {
      var q = normalize(rawQuery);
      if (!q) {
        return tiles.slice();
      }
      return tiles.filter(function (tile) {
        var name = normalize(tile.getAttribute("data-country-name"));
        var aliases = normalize(tile.getAttribute("data-country-aliases"));
        return name.indexOf(q) !== -1 || (aliases && aliases.indexOf(q) !== -1);
      });
    }

    function applyFilter() {
      var raw = input.value;
      var q = normalize(raw);

      if (!q) {
        tiles.forEach(function (tile) {
          tile.hidden = false;
        });
        grid.classList.remove("is-filtered", "is-single-match");
        if (status) {
          status.textContent = "";
          status.hidden = true;
        }
        return [];
      }

      var matches = getMatches(raw);

      if (matches.length === 0) {
        // No-match state: restore full grid + echo typed text plainly
        tiles.forEach(function (tile) {
          tile.hidden = false;
        });
        grid.classList.remove("is-filtered", "is-single-match");
        if (status) {
          status.textContent = 'No country matches "' + raw.trim() + '".';
          status.hidden = false;
        }
        return [];
      }

      tiles.forEach(function (tile) {
        tile.hidden = matches.indexOf(tile) === -1;
      });
      grid.classList.add("is-filtered");
      grid.classList.toggle("is-single-match", matches.length === 1);
      if (status) {
        status.textContent = "";
        status.hidden = true;
      }
      return matches;
    }

    input.addEventListener("input", applyFilter);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var matches = applyFilter();
      if (matches.length > 0) {
        var link = matches[0].querySelector("a[href]");
        if (link) {
          window.location.href = link.getAttribute("href");
        }
      } else if (status && !status.hidden) {
        status.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
})();
