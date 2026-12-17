/* Second Citizenship Help: processing times tracker.
 *
 * The table is rendered in the visitor's browser from the data
 * object below. Every row is a route for which an official source
 * states a processing timeline: either the country guide on this
 * site states it in its own text, or the deciding office states it
 * on its own official page. The estimate field quotes that timeline
 * at the level the source states it; the source field names the
 * source, and sourceUrl links to it when the source is an official
 * page online. Routes with no officially stated timeline are not
 * listed, because this page does not fill gaps with guesses or
 * third-party claims.
 *
 * The community columns start empty on purpose: every row begins
 * at 0 reports and no median. Reports arrive through the form on
 * processing-times.html (a plain Formspree POST, enhanced below to
 * submit via fetch and confirm inline); counted reports are added
 * to this data by hand, so a community median appears only when
 * real reports support one. Each entry also carries a slug: the
 * per-route page under processing-times/ that quotes the same
 * entry on its own page, linked from the route name in the table.
 */
(function () {
  'use strict';

  var FORMSPREE_ENDPOINT = 'https://formspree.io/f/mbgyjgje';

  var DATA = {
    entries: [
      {
        country: 'Israel',
        route: 'Marriage: the Gradual Process for spouses of Israeli citizens',
        slug: 'israel-gradual-process-spouses',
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
        slug: 'new-zealand-citizenship-by-descent-registration',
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
        slug: 'egypt-nationality-through-parent',
        routeType: 'Descent',
        guide: 'egypt.html',
        source: 'Egypt guide, "Nationality Through an Egyptian Parent (Law 26 of 1975, Article 2)"',
        estimate: 'The Ministry of Foreign Affairs states that the mission sends the file to the competent authorities in Egypt, that issuing a new birth certificate through a mission takes 6 to 8 weeks, and that a computerized birth certificate can be issued in Egypt within 1 to 2 weeks at the main headquarters for expatriate births in Abbasiya, Cairo, once the foreign birth certificate has been authenticated.',
        reports: 0,
        median: null
      },
      {
        country: 'Italy',
        route: 'Citizenship by descent: consular recognition (jure sanguinis)',
        slug: 'italy-citizenship-by-descent',
        routeType: 'Descent',
        guide: 'italy.html',
        source: 'Consulate General of Italy in Toronto, "Citizenship by descent" (Ministry of Foreign Affairs consular network)',
        sourceUrl: 'https://constoronto.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/cittadinanza/cittadinanza-italiana-per-discendenza/',
        estimate: 'The consulate states a maximum processing time of 24 months from submission of the complete application, and 36 months for applications submitted in 2026 onwards, under Article 10(7) of Legislative Decree 71/2011 as amended.',
        reports: 0,
        median: null
      },
      {
        country: 'Germany',
        route: 'Citizenship by declaration under Section 5 of the Nationality Act (BVA)',
        slug: 'germany-section-5-declaration',
        routeType: 'Descent',
        guide: 'germany.html',
        source: 'German federal service portal, service description for the Section 5 declaration (Federal Office of Administration, BVA)',
        sourceUrl: 'https://halle.de/serviceportal/dienstleistungen/leistung/deutsche-staatsangehoerigkeit-als-im-ausland-lebende-person-durch-erklaerung-erwerben/423463607',
        estimate: 'The official service description states a processing time of 2 to 3 years (Bearbeitungsdauer: 2 - 3 Jahre) for acquiring German citizenship by declaration as a person living abroad.',
        reports: 0,
        median: null
      },
      {
        country: 'Germany',
        route: 'Determination of German citizenship: citizenship certificate under Section 30 (BVA)',
        slug: 'germany-citizenship-certificate-section-30',
        routeType: 'Descent',
        guide: 'germany.html',
        source: 'German federal service portal, service description for the citizenship certificate for persons abroad (Federal Office of Administration, BVA)',
        sourceUrl: 'https://halle.de/serviceportal/dienstleistungen/leistung/staatsangehoerigkeitsausweis-fuer-personen-im-ausland-beantragen/423463603',
        estimate: 'The official service description states a processing time of 1 to 1.5 years, and notes that processing can take longer in individual cases.',
        reports: 0,
        median: null
      },
      {
        country: 'Ireland',
        route: 'Foreign Birth Registration',
        slug: 'ireland-foreign-birth-registration',
        routeType: 'Descent',
        guide: 'ireland.html',
        source: 'Department of Foreign Affairs (ireland.ie), "Registering a foreign birth"',
        sourceUrl: 'https://www.ireland.ie/en/dfa/citizenship/born-abroad/registering-a-foreign-birth/',
        estimate: 'The Department of Foreign Affairs states that Foreign Birth Registration applications are processed in strict date order, and that the process is currently taking approximately 12 months.',
        reports: 0,
        median: null
      },
      {
        country: 'Poland',
        route: 'Confirmation of possession of Polish citizenship (voivode)',
        slug: 'poland-citizenship-confirmation',
        routeType: 'Descent',
        guide: 'poland.html',
        source: 'Lower Silesian Voivodeship Office service card on gov.pl (Article 10(3a) of the Polish Citizenship Act)',
        sourceUrl: 'https://www.gov.pl/web/dolnoslaski-uw/potwierdzenie-posiadania-lub-utraty-obywatelstwa-polskiego',
        estimate: 'The voivodeship office service card states that the case is settled within 6 months of the application reaching the office competent to issue the decision. Time spent waiting on other authorities, or on the applicant supplementing documents, does not count toward that term.',
        reports: 0,
        median: null
      },
      {
        country: 'Spain',
        route: 'Nationality under the Democratic Memory Law (Ley 20/2022), consular files',
        slug: 'spain-democratic-memory-law',
        routeType: 'Descent',
        guide: 'spain.html',
        source: 'Consulate General of Spain in Sydney, Democratic Memory Law information document (exteriores.gob.es)',
        sourceUrl: 'http://exteriores.gob.es/Consulados/sydney/es/Comunicacion/Noticias/Documents/Ley%20de%20la%20Memoria%20Democr%C3%A1tica%20Consulado%20General%20Espa%C3%B1a%20en%20Sydney.pdf',
        estimate: 'The consulate states that, because of the high number of applications received, resolution of its Democratic Memory Law files is currently taking 12 months. The law closed to new applications on October 22, 2025; files already submitted are still being resolved.',
        reports: 0,
        median: null
      },
      {
        country: 'Portugal',
        route: 'Nationality attribution for children of Portuguese citizens (consular filing)',
        slug: 'portugal-nationality-children-of-citizens',
        routeType: 'Descent',
        guide: 'portugal.html',
        source: 'Consulate General of Portugal in Newark, "Nationality for children of Portuguese parents" (Ministry of Foreign Affairs)',
        sourceUrl: 'https://newark.consuladoportugal.mne.gov.pt/pt/assuntos-consulares/registo-civil/nacionalidade-para-filhos-de-pais-portugueses',
        estimate: 'The consulate lists the processing times recently observed at the Central Registry Office (Conservatoria dos Registos Centrais) in Lisbon: less than 6 months for minors, and more than 2 years for adults. It notes that times vary from case to case.',
        reports: 0,
        median: null
      },
      {
        country: 'United Kingdom',
        route: 'British citizenship registration and citizenship applications',
        slug: 'united-kingdom-citizenship-applications',
        routeType: 'Descent',
        guide: 'united-kingdom.html',
        source: 'GOV.UK, citizenship applications: "After you apply"',
        sourceUrl: 'https://www.gov.uk/apply-citizenship-british-nationality/after-you-apply',
        estimate: 'GOV.UK states that you will usually get a decision within 6 months, and that some applications can take longer.',
        reports: 0,
        median: null
      },
      {
        country: 'France',
        route: 'Certificate of French nationality (certificat de nationalite francaise)',
        slug: 'france-nationality-certificate',
        routeType: 'Descent',
        guide: 'france.html',
        source: 'Ministry of Justice (justice.gouv.fr), "Certificat de nationalite francaise: what is changing"',
        sourceUrl: 'https://www.justice.gouv.fr/actualites/actualite/certificat-nationalite-francaise-ce-qui-change',
        estimate: 'The Ministry of Justice states that the decision period is fixed at six months, counted from the date of the receipt confirming that the complete file has been submitted.',
        reports: 0,
        median: null
      },
      {
        country: 'Greece',
        route: 'Acquisition of Greek nationality from birth: declaratory decision',
        slug: 'greece-nationality-declaratory-decision',
        routeType: 'Descent',
        guide: 'greece.html',
        source: 'National Registry of Administrative Public Services (mitos.gov.gr), Ministry of the Interior service entry',
        sourceUrl: 'https://en.mitos.gov.gr/index.php/%CE%94%CE%94:Acquisition_of_Greek_nationality_from_birth_by_issuance_of_a_declaratory_decision',
        estimate: 'The official registry entry for this procedure states an estimated time of 18 months.',
        reports: 0,
        median: null
      },
      {
        country: 'Lithuania',
        route: 'Reinstatement of Lithuanian citizenship (Migration Department)',
        slug: 'lithuania-citizenship-reinstatement',
        routeType: 'Descent',
        guide: 'lithuania.html',
        source: 'Consulate General of Lithuania in Grodno (mfa.lt), citizenship information',
        sourceUrl: 'https://consulate-grodno.mfa.lt/konsuline-informacija/aktualiausia-informacija/pilietybe/36',
        estimate: 'The consulate states an examination term of 6 months, counted from the last document the Migration Department requested and received. Applications filed at a consulate are forwarded to the Migration Department.',
        reports: 0,
        median: null
      },
      {
        country: 'Croatia',
        route: 'Acquisition of Croatian citizenship through a consulate (Ministry of the Interior decides)',
        slug: 'croatia-citizenship-through-consulate',
        routeType: 'Descent',
        guide: 'croatia.html',
        source: 'Ministry of Foreign and European Affairs (mvep.gov.hr), "Applying for Croatian Citizenship" (Australia overview)',
        sourceUrl: 'https://mvep.gov.hr/consular-information-145927/applying-for-croatian-citizenship/180429',
        estimate: 'The ministry states that the waiting period is not strictly defined, and that the expected waiting time for a fully completed application is around 12 to 24 months, though it may take longer or shorter in some cases.',
        reports: 0,
        median: null
      },
      {
        country: 'Mexico',
        route: 'Declaration of Mexican nationality (Declaratoria de nacionalidad mexicana, SRE)',
        slug: 'mexico-declaration-of-nationality',
        routeType: 'Descent',
        guide: 'mexico.html',
        source: 'Secretaria de Relaciones Exteriores (sre.gob.mx), nationality service costs and response times',
        sourceUrl: 'https://sre.gob.mx/naturalizacion-costos-y-tiempos',
        estimate: 'The SRE services page states a maximum response time of 20 business days (tiempo maximo de respuesta: 20 dias habiles) for the Declaratoria de nacionalidad mexicana.',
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
      ['Country', 'Route', 'Official estimate', 'Community reports'].forEach(function (h) {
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

        var routeCell = el('td');
        if (entry.slug) {
          var pageLink = document.createElement('a');
          pageLink.href = 'processing-times/' + entry.slug + '.html';
          pageLink.textContent = entry.route;
          routeCell.appendChild(pageLink);
        } else {
          routeCell.textContent = entry.route;
        }
        row.appendChild(routeCell);

        var estimateCell = el('td');
        estimateCell.appendChild(el('span', null, entry.estimate));
        var sourceSpan = el('span', 'tracker-source');
        if (entry.sourceUrl) {
          sourceSpan.appendChild(document.createTextNode('Source: '));
          var sourceLink = document.createElement('a');
          sourceLink.href = entry.sourceUrl;
          sourceLink.textContent = entry.source;
          sourceSpan.appendChild(sourceLink);
          sourceSpan.appendChild(document.createTextNode('.'));
        } else {
          sourceSpan.textContent = 'Source: ' + entry.source + '.';
        }
        estimateCell.appendChild(sourceSpan);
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
          'No tracked route matches that filter. Most routes are not tracked yet, because no official source states a processing timeline for them.'));
      }

      countWrap.textContent = 'Showing ' + shown + ' of ' + DATA.entries.length +
        ' tracked routes. A route is tracked only when an official source states a processing timeline for it.';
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
