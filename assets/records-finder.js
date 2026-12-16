/* Second Citizenship Help — ancestry records finder.
 *
 * All logic runs in the visitor's browser from the data object below.
 * The finder stores nothing, tracks nothing, and makes no network
 * call: selections live only in page memory and are gone when the
 * tab closes.
 *
 * Every archive, its coverage, and its country and record-type
 * matching are drawn from the genealogy guide on this site,
 * "Stop Paying Ancestry: 5 Free Sites That Prove Your Citizenship
 * Claim" (blog/free-genealogy-sites-citizenship.html), named in each
 * archive's `source` field. Only archives that guide cites appear,
 * and only for the countries and record types it states. Where the
 * guide states an archive's domain, the finder links to it exactly
 * as stated; the guide states no URL for Chronicling America, Trove,
 * or the FamilySearch Digital Library, so those archives are listed
 * by name without an outbound link. Archion is the one archive in
 * the finder that charges: its catalogue search is free, and viewing
 * its digitized church books requires a paid pass, as its coverage
 * text states.
 */
(function () {
  'use strict';

  var SOURCE = 'Coverage as stated in the genealogy guide on this site: "Stop Paying Ancestry: 5 Free Sites That Prove Your Citizenship Claim"';

  var ARCHIVES = {
    irishGenealogy: {
      name: 'Irish Genealogy',
      url: 'https://www.irishgenealogy.ie',
      urlText: 'irishgenealogy.ie',
      coverage: 'Publishes Ireland\'s civil records of births, marriages, and deaths, together with church records, at no cost. Use it to locate the Irish-side records and confirm the names, dates, and districts before ordering the certified copies the Foreign Births Register requires.'
    },
    matricula: {
      name: 'Matricula',
      url: 'https://matricula-online.eu',
      urlText: 'matricula-online.eu',
      coverage: 'Hosts digitized parish registers, mostly Catholic, from Central Europe, free to browse page by page. Parish baptism, marriage, and burial entries matter where civil registration started late or where a claim needs a record a civil registry no longer holds.'
    },
    antenati: {
      name: 'Antenati',
      url: 'https://antenati.cultura.gov.it',
      urlText: 'antenati.cultura.gov.it',
      coverage: 'The Ancestors Portal of the Italian State Archives, run by the Directorate General for Archives of the Ministry of Culture. It publishes digital reproductions of the civil status registers the State Archives hold, the registers that record births, marriages, and deaths, and consulting them is free of charge. Use it to confirm each Italian record exists and note its archive, register, and year before ordering the certified copy.'
    },
    szukajwarchiwach: {
      name: 'Szukajwarchiwach',
      url: 'https://szukajwarchiwach.gov.pl',
      urlText: 'szukajwarchiwach.gov.pl',
      coverage: 'The Polish state archives\' own service, run by the National Digital Archives. It presents scans and descriptions of archive materials held across the Polish state archives, free of charge and with no login required to search. For descent research it carries the metrical records, the parish and civil registration registers of births, marriages, and deaths that the state archives hold.'
    },
    archion: {
      name: 'Archion',
      url: 'https://www.archion.de',
      urlText: 'archion.de',
      coverage: 'The church book portal of the Protestant church in Germany, holding digitized Protestant church books: baptisms, marriages, burials, and confirmations. Archion charges for viewing: searching its database is free, but viewing the digitized church books requires a paid pass (Archion lists a one-month pass at 19.90 euros including VAT, and passes run for a set period and are not automatically renewed). Confirm a parish\'s books are online in the free search before buying a pass.'
    },
    chroniclingAmerica: {
      name: 'Chronicling America',
      url: null,
      urlText: null,
      coverage: 'The Library of Congress archive of historical American newspapers, free to search. Naturalization notices, obituaries, marriage announcements, and ship-arrival reporting help pin down when an ancestor arrived, naturalized, married, and died, and they point to the official record that proves each event.'
    },
    trove: {
      name: 'Trove',
      url: null,
      urlText: null,
      coverage: 'Free digitized Australian newspapers and other published material, run by the National Library of Australia. It documents birth, marriage, death, and naturalization notices for ancestors who emigrated to Australia.'
    },
    familySearchLibrary: {
      name: 'FamilySearch Digital Library',
      url: null,
      urlText: null,
      coverage: 'Holds digitized genealogy books, family histories, and local histories, free to read. A published genealogy rarely decides a claim on its own; it corroborates names, dates, and places across generations, and it often names the parish, registry office, or archive that holds the original record.'
    }
  };

  var TYPES = [
    { id: 'birth', name: 'Birth and baptism records' },
    { id: 'marriage', name: 'Marriage records' },
    { id: 'death', name: 'Death and burial records' },
    { id: 'newspapers', name: 'Newspaper notices and reports' },
    { id: 'genealogies', name: 'Published genealogies and local histories' }
  ];

  /* Matching, per archive and country, exactly as the genealogy
   * guide states it. The FamilySearch Digital Library entry follows
   * the guide's statement that it is a useful starting point for any
   * descent route covered on this site. */
  var COUNTRIES = [
    { id: 'ireland', name: 'Ireland', matches: { birth: ['irishGenealogy'], marriage: ['irishGenealogy'], death: ['irishGenealogy'], genealogies: ['familySearchLibrary'] } },
    { id: 'italy', name: 'Italy', matches: { birth: ['antenati'], marriage: ['antenati'], death: ['antenati'], genealogies: ['familySearchLibrary'] } },
    { id: 'germany', name: 'Germany', matches: { birth: ['matricula', 'archion'], marriage: ['matricula', 'archion'], death: ['matricula', 'archion'], genealogies: ['familySearchLibrary'] } },
    { id: 'poland', name: 'Poland', matches: { birth: ['matricula', 'szukajwarchiwach'], marriage: ['matricula', 'szukajwarchiwach'], death: ['matricula', 'szukajwarchiwach'], genealogies: ['familySearchLibrary'] } },
    { id: 'croatia', name: 'Croatia', matches: { birth: ['matricula'], marriage: ['matricula'], death: ['matricula'], genealogies: ['familySearchLibrary'] } },
    { id: 'austria', name: 'Austria', matches: { birth: ['matricula'], marriage: ['matricula'], death: ['matricula'], genealogies: ['familySearchLibrary'] } },
    { id: 'united-states', name: 'United States', matches: { newspapers: ['chroniclingAmerica'], genealogies: ['familySearchLibrary'] } },
    { id: 'australia', name: 'Australia', matches: { newspapers: ['trove'], genealogies: ['familySearchLibrary'] } }
  ];

  var countrySelect = document.getElementById('records-country');
  var typeSelect = document.getElementById('records-type');
  var results = document.getElementById('records-results');
  if (!countrySelect || !typeSelect || !results) { return; }

  COUNTRIES.forEach(function (country) {
    var option = document.createElement('option');
    option.value = country.id;
    option.textContent = country.name;
    countrySelect.appendChild(option);
  });
  TYPES.forEach(function (type) {
    var option = document.createElement('option');
    option.value = type.id;
    option.textContent = type.name;
    typeSelect.appendChild(option);
  });

  function findCountry(id) {
    for (var i = 0; i < COUNTRIES.length; i++) {
      if (COUNTRIES[i].id === id) { return COUNTRIES[i]; }
    }
    return null;
  }

  function render() {
    results.innerHTML = '';
    var country = findCountry(countrySelect.value);
    var typeId = typeSelect.value;
    if (!country || !typeId) {
      var prompt = document.createElement('p');
      prompt.className = 'records-empty';
      prompt.textContent = 'Choose a country and a record type to see the free archives that hold those records.';
      results.appendChild(prompt);
      return;
    }
    var archiveIds = country.matches[typeId] || [];
    if (!archiveIds.length) {
      var empty = document.createElement('p');
      empty.className = 'records-empty';
      empty.textContent = 'No free archive cited on this site covers that combination. The finder only lists archives the genealogy guide on this site cites, and it does not match a country or record type to an archive the guide does not name for it.';
      results.appendChild(empty);
      return;
    }
    archiveIds.forEach(function (archiveId) {
      var archive = ARCHIVES[archiveId];
      var card = document.createElement('div');
      card.className = 'records-result';
      var heading = document.createElement('h3');
      heading.textContent = archive.name;
      card.appendChild(heading);
      var coverage = document.createElement('p');
      coverage.textContent = archive.coverage;
      card.appendChild(coverage);
      if (archive.url) {
        var linkPara = document.createElement('p');
        var link = document.createElement('a');
        link.href = archive.url;
        link.textContent = archive.urlText;
        linkPara.appendChild(link);
        card.appendChild(linkPara);
      }
      var source = document.createElement('p');
      source.className = 'records-source';
      source.textContent = SOURCE;
      card.appendChild(source);
      results.appendChild(card);
    });
  }

  countrySelect.addEventListener('change', render);
  typeSelect.addEventListener('change', render);
  render();
})();
