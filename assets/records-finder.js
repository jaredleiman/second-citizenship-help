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
 * by name without an outbound link.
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
    { id: 'germany', name: 'Germany', matches: { birth: ['matricula'], marriage: ['matricula'], death: ['matricula'], genealogies: ['familySearchLibrary'] } },
    { id: 'poland', name: 'Poland', matches: { birth: ['matricula'], marriage: ['matricula'], death: ['matricula'], genealogies: ['familySearchLibrary'] } },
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
