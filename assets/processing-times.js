/* Second Citizenship Help: processing times tracker.
 *
 * The table is rendered in the visitor's browser from the data
 * object below. Every row is a route whose country guide on this
 * site states a processing timeline in its own text; the estimate
 * field quotes that timeline at the level the guide states it, and
 * the source field names the guide section it came from. Routes
 * whose guides state no timeline are not listed, because this page
 * does not fill gaps with guesses or third-party claims.
 *
 * The community columns start empty on purpose: every row begins
 * at 0 reports and no median. Reports arrive through the form on
 * processing-times.html (a plain Formspree POST, enhanced below to
 * submit via fetch and confirm inline); counted reports are added
 * to this data by hand, so a community median appears only when
 * real reports support one.
 */
(function () {
  'use strict';

  var FORMSPREE_ENDPOINT = 'https://formspree.io/f/mbgyjgje';

  var DATA = {
    entries: [
      {
        country: 'Israel',
        route: 'Marriage: the Gradual Process for spouses of Israeli citizens',
        routeType: 'Marriage',
        guide: 'israel.html',
        source: 'Israel guide, "Status for spouses of Israeli citizens (Gradual Process)"',
        estimate: 'Roughly four and a half years once approved: an initial preliminary stage of around six months on B/1 status, followed by four years on an A/5 temporary residence permit while maintaining center of life in Israel, before becoming eligible for citizenship or permanent residence.',
        reports: 0,
        median: null
      },
      {
        country: 'New Zealand',
        route: 'Citizenship by descent registration (Section 7)',
        routeType: 'Descent',
        guide: 'new-zealand.html',
        source: 'New Zealand guide, "Citizenship by descent under Section 7 and registration"',
        estimate: 'At least 8 weeks (40 working days) plus delivery time, and longer where external agencies must verify the descent claim.',
        reports: 0,
        median: null
      },
      {
        country: 'Egypt',
        route: 'Nationality through an Egyptian parent (Law 26 of 1975, Article 2)',
        routeType: 'Descent',
        guide: 'egypt.html',
        source: 'Egypt guide, "Nationality Through an Egyptian Parent (Law 26 of 1975, Article 2)"',
        estimate: 'The Ministry of Foreign Affairs states that the mission sends the file to the competent authorities in Egypt, that issuing a new birth certificate through a mission takes 6 to 8 weeks, and that a computerized birth certificate can be issued in Egypt within 1 to 2 weeks at the main headquarters for expatriate births in Abbasiya, Cairo, once the foreign birth certificate has been authenticated.',
        reports: 0,
        median: null
      }
    ]
  };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  var root = document.getElementById('processing-times');
  if (root) {
    var countrySelect = document.getElementById('tracker-country');
    var routeSelect = document.getElementById('tracker-route');
    var bodyWrap = document.getElementById('tracker-body');
    var countWrap = document.getElementById('tracker-count');

    var countries = [];
    DATA.entries.forEach(function (entry) {
      if (countries.indexOf(entry.country) === -1) countries.push(entry.country);
    });
    countries.sort();
    countries.forEach(function (name) {
      var opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      countrySelect.appendChild(opt);
    });

    function matches(entry) {
      if (countrySelect.value && entry.country !== countrySelect.value) return false;
      if (routeSelect.value && entry.routeType !== routeSelect.value) return false;
      return true;
    }

    function render() {
      bodyWrap.innerHTML = '';
      var shown = 0;

      var table = el('table', 'directory-table tracker-table');
      var thead = el('thead');
      var headRow = el('tr');
      ['Country', 'Route', 'Official estimate (from the guide)', 'Community reports'].forEach(function (h) {
        headRow.appendChild(el('th', null, h));
      });
      thead.appendChild(headRow);
      table.appendChild(thead);

      var tbody = el('tbody');
      DATA.entries.forEach(function (entry) {
        if (!matches(entry)) return;
        shown++;

        var row = el('tr');

        var countryCell = el('td');
        var guideLink = document.createElement('a');
        guideLink.href = entry.guide;
        guideLink.textContent = entry.country;
        countryCell.appendChild(guideLink);
        row.appendChild(countryCell);

        row.appendChild(el('td', null, entry.route));

        var estimateCell = el('td');
        estimateCell.appendChild(el('span', null, entry.estimate));
        estimateCell.appendChild(el('span', 'tracker-source', 'Source: ' + entry.source + '.'));
        row.appendChild(estimateCell);

        var reportsCell = el('td');
        if (entry.reports > 0 && entry.median) {
          reportsCell.textContent = entry.reports + ' reports; median ' + entry.median;
        } else {
          reportsCell.textContent = '0 reports yet';
        }
        row.appendChild(reportsCell);

        tbody.appendChild(row);
      });
      table.appendChild(tbody);
      bodyWrap.appendChild(table);

      if (shown === 0) {
        bodyWrap.appendChild(el('p', 'tracker-empty',
          'No tracked route matches that filter. Most routes are not tracked yet, because their guides state no official processing timeline.'));
      }

      countWrap.textContent = 'Showing ' + shown + ' of ' + DATA.entries.length +
        ' tracked routes. A route is tracked only when its guide on this site states a processing timeline.';
    }

    countrySelect.addEventListener('change', render);
    routeSelect.addEventListener('change', render);
    render();
  }

  /* Report form: the still-waiting box clears and disables the
   * decision date, and submission follows the same fetch-then-
   * fallback pattern as the law-change alerts form (alerts.js).
   * The form is a plain HTML POST to Formspree, so with JavaScript
   * off the submission still goes through. */
  var form = document.querySelector('form[data-report-form]');
  if (form) {
    var waitingBox = form.querySelector('input[name="still_waiting"]');
    var decisionInput = form.querySelector('input[name="decision_date"]');
    var status = form.querySelector('[data-report-status]');
    var submitBtn = form.querySelector('button[type="submit"]');

    function syncDecision() {
      if (!waitingBox || !decisionInput) return;
      if (waitingBox.checked) {
        decisionInput.value = '';
        decisionInput.disabled = true;
      } else {
        decisionInput.disabled = false;
      }
    }
    if (waitingBox) {
      waitingBox.addEventListener('change', syncDecision);
      syncDecision();
    }

    function showStatus(text) {
      if (status) {
        status.textContent = text;
        status.hidden = false;
      }
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (submitBtn) {
        submitBtn.disabled = true;
      }

      fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: new FormData(form)
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Request failed');
          }
          return response.json().catch(function () {
            return { ok: true };
          });
        })
        .then(function (result) {
          if (result && (result.ok === false || (Array.isArray(result.errors) && result.errors.length > 0))) {
            throw new Error('Submission rejected');
          }
          form.reset();
          syncDecision();
          if (submitBtn) {
            submitBtn.disabled = false;
          }
          showStatus('Thank you. Your timeline has been recorded, and it will be counted with the other reports for this route.');
        })
        .catch(function () {
          /* Graceful fallback: a plain POST, after which Formspree
           * shows its own confirmation page. */
          if (submitBtn) {
            submitBtn.disabled = false;
          }
          form.submit();
        });
    });
  }
})();
