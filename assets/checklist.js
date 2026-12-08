/* Second Citizenship Help — document checklist.
 *
 * All logic runs in the visitor's browser from the data object below.
 * The checklist stores nothing, tracks nothing, and makes no network
 * call: checkbox state lives only in page memory and is gone when the
 * tab closes. The Print button (window.print) is the save mechanism.
 *
 * Every item is drawn from the matching country guide on this site —
 * the guide section each checklist was taken from is named in the
 * country's `source` field, and items are phrased at the level the
 * guide itself uses. The checklist mirrors the document categories
 * the guides name; it is general information, not legal advice, and
 * a firm checks the actual records in a real case.
 */
(function () {
  'use strict';

  var DATA = {
    countries: [
      {
        id: 'italy',
        name: 'Italy',
        guide: 'italy.html',
        source: 'Italy guide, "Citizenship by descent (iure sanguinis)"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Italian municipal civil registry extracts for the emigrant ancestor',
              'Official naturalization records for the ancestor, or a certificate of non-naturalization'
            ]
          },
          {
            title: 'Linking documents — each generation',
            items: [
              'Certified birth records across each generation',
              'Certified marriage records across each generation',
              'Certified death records across each generation'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Apostille or legalization for foreign records',
              'Certified Italian translation of foreign records',
              'Name and date discrepancies resolved beforehand'
            ]
          }
        ]
      },
      {
        id: 'ireland',
        name: 'Ireland',
        guide: 'ireland.html',
        source: 'Ireland guide, "Citizenship by descent and the Foreign Births Register"',
        groups: [
          {
            title: 'Linking documents — every link in the chain',
            items: [
              'Full long-form birth certificates for every link in the chain',
              'Marriage certificates where surnames changed',
              'Death certificates where an ancestor is deceased'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Current identity documents',
              'Proof of residential address'
            ]
          }
        ]
      },
      {
        id: 'poland',
        name: 'Poland',
        guide: 'poland.html',
        source: 'Poland guide, "Confirmation of Polish citizenship by descent"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Polish state archival holdings or municipal registry extracts for the ancestor — such as population registers, old Polish passports, military booklets, or interwar residence records',
              'Foreign naturalization file for the ancestor, or an official non-naturalization certification'
            ]
          },
          {
            title: 'Linking documents — each generation',
            items: [
              'Civil birth certificates connecting each generation',
              'Civil marriage certificates connecting each generation'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Apostille or consular legalization for foreign public documents',
              'Translation into Polish by a sworn translator registered with the Polish Ministry of Justice, or through a Polish consulate'
            ]
          }
        ]
      },
      {
        id: 'germany',
        name: 'Germany',
        guide: 'germany.html',
        source: 'Germany guide, "Citizenship by descent, declaration, and restoration"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'German population register (Melderegister) records for the ancestor',
              'Historical German identity records',
              'Emigration or naturalization records'
            ]
          },
          {
            title: 'Linking documents — each generation',
            items: [
              'Birth certificates across the generations',
              'Marriage certificates across the generations'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Police clearances'
            ]
          }
        ]
      },
      {
        id: 'greece',
        name: 'Greece',
        guide: 'greece.html',
        source: 'Greece guide, "Citizenship by descent and municipal rolls"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'The ancestor located in a Greek Municipality\u2019s Municipal Roll (Dimotologio), or in the Municipal Male Registry (Mitroo Arrenon) for historical male lines',
              'Greek municipal family-status certificate (pistopoiitiko oikogeneiakis katastasis)',
              'Male Registry extract, where relevant'
            ]
          },
          {
            title: 'Linking documents — each link in the lineage',
            items: [
              'Foreign civil birth records for each link in the lineage',
              'Foreign civil marriage records for each link in the lineage',
              'Foreign civil death records for each link in the lineage',
              'Each intervening marriage and birth recorded through Greek consular channels and the Special Civil Registry (Eidiko Lixiarcheio)'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Apostille on the foreign civil records',
              'Certified Greek translations'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Identity documents'
            ]
          }
        ]
      },
      {
        id: 'canada',
        name: 'Canada',
        guide: 'canada.html',
        source: 'Canada guide, "Citizenship by descent and Form CIT 0001"',
        groups: [
          {
            title: 'Linking documents',
            items: [
              'Long-form civil birth certificates',
              'Marriage or name-change certificates resolving surname shifts',
              'Historical or citizenship records issued directly by original authorities, such as provincial or state vital statistics registries or government archives'
            ]
          },
          {
            title: 'Applicant documents and the application itself',
            items: [
              'Form CIT 0001, completed',
              'Photographs',
              'Valid identification',
              'Structured lineage addendum on paper, for great-grandparent and deeper dossiers'
            ]
          }
        ]
      },
      {
        id: 'croatia',
        name: 'Croatia',
        guide: 'croatia.html',
        source: 'Croatia guide, "Descent: Article 11 emigrants and Article 16 ethnic Croats"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Archival or passenger records confirming permanent emigration from Croatian territory before October 8, 1991 (Article 11), or historical ethnic declarations (Article 16)'
            ]
          },
          {
            title: 'Linking documents — every generation',
            items: [
              'Birth certificates connecting every generation',
              'Marriage certificates connecting every generation',
              'Death certificates connecting every generation'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Criminal background clearances',
              'A biographical narrative',
              'Valid identity records'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Apostille on the birth, marriage, and death certificates'
            ]
          }
        ]
      },
      {
        id: 'lithuania',
        name: 'Lithuania',
        guide: 'lithuania.html',
        source: 'Lithuania guide, "Reinstatement of citizenship by descent"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Archival documentation from Lithuanian state archives confirming the ancestor\u2019s pre-June 15, 1940 Lithuanian citizenship — such as interwar passports, census lists, state-service files, or military records',
              'Historical records proving the timing, destination, or forced nature of departure before March 11, 1990, where dual citizenship is sought'
            ]
          },
          {
            title: 'Linking documents',
            items: [
              'Civil vital records linking every generation down to the applicant'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Legalization of the civil vital records'
            ]
          }
        ]
      },
      {
        id: 'portugal',
        name: 'Portugal',
        guide: 'portugal.html',
        source: 'Portugal guide, "Nationality by descent"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Full Portuguese civil registry birth records (assentos de nascimento) for the Portuguese ancestor'
            ]
          },
          {
            title: 'Linking documents — each generation',
            items: [
              'Apostilled foreign civil birth certificates tracing unbroken parentage',
              'Apostilled foreign civil marriage certificates tracing unbroken parentage'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Portuguese language credentials, where required for grandchildren',
              'Criminal record certificates from countries of residence'
            ]
          }
        ]
      },
      {
        id: 'spain',
        name: 'Spain',
        guide: 'spain.html',
        source: 'Spain guide, "Nationality by origin and by option"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Literal Spanish civil registry birth certificate (certificación literal) for the Spanish parent or grandparent',
              'Proof of the parent\u2019s status as originally Spanish'
            ]
          },
          {
            title: 'Linking documents — each generation',
            items: [
              'Apostilled foreign vital records proving unbroken parentage'
            ]
          }
        ]
      },
      {
        id: 'france',
        name: 'France',
        guide: 'france.html',
        source: 'France guide, "Nationality by filiation and proof through a CNF"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Full French civil status extracts',
              'Proof of the transmitting parent\u2019s French nationality'
            ]
          },
          {
            title: 'Linking documents — each link in the chain',
            items: [
              'Legalized foreign vital records'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Historical consular or identity records establishing possession d\u2019état, where relevant'
            ]
          }
        ]
      },
      {
        id: 'austria',
        name: 'Austria',
        guide: 'austria.html',
        source: 'Austria guide, "Descent: Section 58c restoration and ordinary transmission"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Historical residence registration extracts (Meldezettel)',
              'Archival records proving the persecuted ancestor\u2019s status and departure on or before May 15, 1955'
            ]
          },
          {
            title: 'Linking documents — each generation',
            items: [
              'Birth records proving unbroken direct descent down to the applicant',
              'Marriage records proving unbroken direct descent down to the applicant',
              'Name-change records proving unbroken direct descent down to the applicant'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Criminal clearances',
              'Identity documents'
            ]
          }
        ]
      },
      {
        id: 'hungary',
        name: 'Hungary',
        guide: 'hungary.html',
        source: 'Hungary guide, "Citizenship by descent: simplified naturalisation and verification"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Archival registry extracts showing the ancestor\u2019s Hungarian status'
            ]
          },
          {
            title: 'Linking documents — each generation',
            items: [
              'Historical church or civil birth records for each generation',
              'Historical church or civil marriage records for each generation',
              'Historical church or civil death records for each generation'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'A handwritten Hungarian biography (önéletrajz), for simplified naturalisation',
              'Proof of clean criminal record standing',
              'Identity documentation'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Official translations into Hungarian'
            ]
          }
        ]
      },
      {
        id: 'mexico',
        name: 'Mexico',
        guide: 'mexico.html',
        source: 'Mexico guide, "Mexican nationality by birth abroad (descent)"',
        groups: [
          {
            title: 'Parent documents',
            items: [
              'Certified proof of the parent\u2019s Mexican nationality — a Mexican birth certificate (acta de nacimiento), nationality certificate, or valid Mexican passport'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'The applicant\u2019s apostilled or legalized foreign birth record showing parentage',
              'Valid photo identification for the parties',
              'Witnesses or parental marriage records, where local registry rules require them'
            ]
          }
        ]
      },
      {
        id: 'romania',
        name: 'Romania',
        guide: 'romania.html',
        source: 'Romania guide, "Restoration of citizenship by descent (Article 11)"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Archival proof confirming the ancestor\u2019s historical Romanian citizenship and territory'
            ]
          },
          {
            title: 'Linking documents — each generation',
            items: [
              'Apostilled or superlegalized civil birth certificates tracing unbroken lineage up to the third degree',
              'Apostilled or superlegalized civil marriage certificates tracing unbroken lineage up to the third degree',
              'Apostilled or superlegalized civil death certificates tracing unbroken lineage up to the third degree'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Translated criminal record certificates (cazier judiciar) from origin and residence jurisdictions',
              'Valid passport copies',
              'Statutory loyalty declarations',
              'B1 Romanian language certificate or three-year Romanian-study credentials, for descendants aged 65 or younger'
            ]
          }
        ]
      },
      {
        id: 'united-kingdom',
        name: 'United Kingdom',
        guide: 'united-kingdom.html',
        source: 'United Kingdom guide, "British Nationality Act 1981: Section 2 descent and Sections 3(2) and 3(5)"',
        groups: [
          {
            title: 'Parent documents',
            items: [
              'Evidence of the parent\u2019s UK status as British otherwise than by descent'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Civil birth records',
              'British passport application — eligible adults apply directly for a British passport'
            ]
          },
          {
            title: 'Historical registration routes',
            items: [
              'Section 4C registration records, for children of pre-1983 British mothers',
              'Form UKF, for children of pre-July 1, 2006 unmarried British fathers'
            ]
          }
        ]
      }
    ]
  };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function findCountry(id) {
    for (var i = 0; i < DATA.countries.length; i++) {
      if (DATA.countries[i].id === id) return DATA.countries[i];
    }
    return null;
  }

  function totalItems(country) {
    var n = 0;
    country.groups.forEach(function (g) { n += g.items.length; });
    return n;
  }

  var root = document.getElementById('document-checklist');
  if (!root) return;

  var countrySelect = document.getElementById('checklist-country');
  var bodyWrap = document.getElementById('checklist-body');
  var progressWrap = document.getElementById('checklist-progress');
  var missingWrap = document.getElementById('checklist-missing');
  var actionsWrap = document.getElementById('checklist-actions');

  /* Checkbox state: page memory only, keyed "countryId|groupIdx|itemIdx". */
  var checked = {};

  DATA.countries.forEach(function (c) {
    var opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name;
    countrySelect.appendChild(opt);
  });

  function key(countryId, gi, ii) { return countryId + '|' + gi + '|' + ii; }

  function render() {
    var country = findCountry(countrySelect.value);
    bodyWrap.innerHTML = '';
    progressWrap.innerHTML = '';
    missingWrap.innerHTML = '';
    actionsWrap.innerHTML = '';
    if (!country) {
      bodyWrap.hidden = true;
      progressWrap.hidden = true;
      missingWrap.hidden = true;
      actionsWrap.hidden = true;
      return;
    }
    bodyWrap.hidden = false;
    progressWrap.hidden = false;
    missingWrap.hidden = false;
    actionsWrap.hidden = false;

    var sourceNote = el('p', 'checklist-source',
      'Drawn from the ' + country.source + '. The wording follows the guide; a firm checks the actual records in a real case.');
    bodyWrap.appendChild(sourceNote);

    country.groups.forEach(function (group, gi) {
      var section = el('fieldset', 'checklist-group');
      var legend = el('legend', 'checklist-group-title', group.title);
      section.appendChild(legend);
      group.items.forEach(function (item, ii) {
        var id = 'cl-' + country.id + '-' + gi + '-' + ii;
        var label = el('label', 'checklist-item');
        label.htmlFor = id;
        var box = document.createElement('input');
        box.type = 'checkbox';
        box.id = id;
        box.checked = !!checked[key(country.id, gi, ii)];
        box.addEventListener('change', function () {
          checked[key(country.id, gi, ii)] = box.checked;
          renderStatus(country);
        });
        label.appendChild(box);
        label.appendChild(document.createTextNode(' ' + item));
        section.appendChild(label);
      });
      bodyWrap.appendChild(section);
    });

    var printBtn = el('button', 'checklist-print', 'Print this checklist');
    printBtn.type = 'button';
    printBtn.addEventListener('click', function () { window.print(); });
    actionsWrap.appendChild(printBtn);

    var links = el('p', 'checklist-links');
    var guideLink = document.createElement('a');
    guideLink.href = country.guide;
    guideLink.textContent = 'Read the full ' + country.name + ' guide';
    links.appendChild(guideLink);
    links.appendChild(document.createTextNode(' \u00b7 '));
    var checkerLink = document.createElement('a');
    checkerLink.href = 'eligibility-checker.html';
    checkerLink.textContent = 'Check the ' + country.name + ' route in the eligibility checker';
    links.appendChild(checkerLink);
    actionsWrap.appendChild(links);

    var cta = document.createElement('a');
    cta.className = 'checklist-cta';
    cta.href = country.guide + '#inquiry';
    cta.textContent = 'Ask about ' + country.name + ' \u2014 send an inquiry';
    actionsWrap.appendChild(cta);

    renderStatus(country);
  }

  function renderStatus(country) {
    var total = totalItems(country);
    var done = 0;
    var missing = [];
    country.groups.forEach(function (group, gi) {
      group.items.forEach(function (item, ii) {
        if (checked[key(country.id, gi, ii)]) done++;
        else missing.push(item);
      });
    });

    progressWrap.innerHTML = '';
    progressWrap.appendChild(el('p', 'checklist-progress-text',
      done + ' of ' + total + ' documents ready'));

    missingWrap.innerHTML = '';
    if (missing.length === 0) {
      missingWrap.appendChild(el('h3', 'checklist-missing-title',
        'Nothing left on this list'));
      missingWrap.appendChild(el('p', null,
        'You have checked off every document category the ' + country.name +
        ' guide names. That is the guide\u2019s list, not a filing decision \u2014 ' +
        'the firm that reviews your case confirms what your specific file needs.'));
    } else {
      missingWrap.appendChild(el('h3', 'checklist-missing-title',
        'What\u2019s still missing (' + missing.length + ')'));
      var list = el('ul', 'checklist-missing-list');
      missing.forEach(function (item) {
        list.appendChild(el('li', null, item));
      });
      missingWrap.appendChild(list);
    }
  }

  countrySelect.addEventListener('change', render);
  render();
})();
