/* Second Citizenship Help: dual citizenship world map.
 *
 * Map source: country boundaries from Natural Earth
 * (https://www.naturalearthdata.com/), which is public domain; see
 * https://www.naturalearthdata.com/about/terms-of-use/. Geometry was
 * projected and simplified at build time by
 * tools/generate-world-map.py. Verdicts are baked into the page from
 * the same dataset as assets/dual-citizenship.js.
 *
 * This script only adds a hover/focus tooltip. Every covered country
 * is a plain link in the markup, so navigation, touch, keyboard, and
 * no-JS use never depend on this file. It stores nothing, tracks
 * nothing, and makes no network call.
 */
(function () {
  'use strict';

  var wrap = document.getElementById('dual-map');
  if (!wrap) return;
  var svg = wrap.querySelector('svg');
  if (!svg) return;

  var tip = document.createElement('div');
  tip.className = 'dm-tooltip';
  tip.setAttribute('hidden', '');
  document.body.appendChild(tip);

  function textFor(path) {
    var name = path.getAttribute('data-name');
    var verdict = path.getAttribute('data-verdict');
    if (!name || !verdict) return '';
    var text = name + ': ' + verdict;
    if (path.getAttribute('data-origin') === 'true') {
      text += '. Depends on your current citizenship';
    }
    return text;
  }

  function show(text, x, y) {
    if (!text) return;
    tip.textContent = text;
    tip.removeAttribute('hidden');
    move(x, y);
  }

  function move(x, y) {
    var pad = 14;
    var rect = tip.getBoundingClientRect();
    var left = x + pad;
    var top = y + pad;
    if (left + rect.width > window.innerWidth - 8) {
      left = x - rect.width - pad;
    }
    if (top + rect.height > window.innerHeight - 8) {
      top = y - rect.height - pad;
    }
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }

  function hide() {
    tip.setAttribute('hidden', '');
  }

  svg.addEventListener('mousemove', function (ev) {
    var path = ev.target.closest ? ev.target.closest('.dm-country') : null;
    if (!path || path.classList.contains('dm-none')) {
      hide();
      return;
    }
    show(textFor(path), ev.clientX, ev.clientY);
  });
  svg.addEventListener('mouseleave', hide);

  svg.addEventListener('focusin', function (ev) {
    var link = ev.target.closest ? ev.target.closest('.dm-link') : null;
    if (!link) return;
    var path = link.querySelector('.dm-country');
    var rect = link.getBoundingClientRect();
    show(path ? textFor(path) : link.getAttribute('aria-label'),
         rect.left + rect.width / 2, rect.top);
  });
  svg.addEventListener('focusout', hide);
})();
