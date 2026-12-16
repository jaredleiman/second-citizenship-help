/* Second Citizenship Help: consulate finder.
 *
 * The finder and the directory table below it are rendered in the
 * visitor's browser from the data object below. Every entry names
 * a consulate general, a consulate, or an embassy consular section
 * in the United States, the states and territories in its district,
 * a link to its official site, and the official source page the
 * district was checked against. All entries were checked on
 * December 16, 2026 against each country's own embassy or consulate
 * website. Nothing here comes from Wikipedia, blogs, or directories.
 *
 * A few states are split by county between two offices. Those
 * states appear in both offices' state lists, and the coverage
 * text spells out the county line, so a search on a split state
 * returns both cards and the reader checks their county.
 *
 * Honorary consulates are not listed: the official sources do not
 * list them as handling citizenship matters. Combinations with no
 * verified entry return the honest empty state in the page rather
 * than a guess.
 */
(function () {
  'use strict';

  var COUNTRIES = [
    { name: 'Italy', guide: 'italy.html' },
    { name: 'Germany', guide: 'germany.html' },
    { name: 'Ireland', guide: 'ireland.html' },
    { name: 'Poland', guide: 'poland.html' },
    { name: 'Spain', guide: 'spain.html' },
    { name: 'Portugal', guide: 'portugal.html' }
  ];

  var STATES = [
    ['AL', 'Alabama'], ['AK', 'Alaska'], ['AZ', 'Arizona'], ['AR', 'Arkansas'],
    ['CA', 'California'], ['CO', 'Colorado'], ['CT', 'Connecticut'], ['DE', 'Delaware'],
    ['DC', 'District of Columbia'], ['FL', 'Florida'], ['GA', 'Georgia'], ['HI', 'Hawaii'],
    ['ID', 'Idaho'], ['IL', 'Illinois'], ['IN', 'Indiana'], ['IA', 'Iowa'],
    ['KS', 'Kansas'], ['KY', 'Kentucky'], ['LA', 'Louisiana'], ['ME', 'Maine'],
    ['MD', 'Maryland'], ['MA', 'Massachusetts'], ['MI', 'Michigan'], ['MN', 'Minnesota'],
    ['MS', 'Mississippi'], ['MO', 'Missouri'], ['MT', 'Montana'], ['NE', 'Nebraska'],
    ['NV', 'Nevada'], ['NH', 'New Hampshire'], ['NJ', 'New Jersey'], ['NM', 'New Mexico'],
    ['NY', 'New York'], ['NC', 'North Carolina'], ['ND', 'North Dakota'], ['OH', 'Ohio'],
    ['OK', 'Oklahoma'], ['OR', 'Oregon'], ['PA', 'Pennsylvania'], ['RI', 'Rhode Island'],
    ['SC', 'South Carolina'], ['SD', 'South Dakota'], ['TN', 'Tennessee'], ['TX', 'Texas'],
    ['UT', 'Utah'], ['VT', 'Vermont'], ['VA', 'Virginia'], ['WA', 'Washington'],
    ['WV', 'West Virginia'], ['WI', 'Wisconsin'], ['WY', 'Wyoming'],
    ['PR', 'Puerto Rico'], ['GU', 'Guam'], ['VI', 'U.S. Virgin Islands'],
    ['AS', 'American Samoa']
  ];

  var ITALY_SOURCE = 'Embassy of Italy in Washington, Consular network page (ambwashingtondc.esteri.it), checked December 16, 2026';
  var IRELAND_SOURCE = 'Department of Foreign Affairs, Team Ireland pages (ireland.ie), checked December 16, 2026';
  var POLAND_SOURCE = 'Embassy and Consulates page, Poland in the United States (gov.pl), checked December 16, 2026';
  var SPAIN_SOURCE = 'Consulate General of Spain in Boston, Jurisdiction page (exteriores.gob.es), checked December 16, 2026';

  var DATA = {
    entries: [
      /* Italy */
      {
        country: 'Italy', office: 'Consulate General of Italy in Boston',
        states: ['ME', 'MA', 'NH', 'RI', 'VT'],
        coverage: 'Maine, Massachusetts, New Hampshire, Rhode Island and Vermont.',
        url: 'https://consboston.esteri.it/consolato_boston/en/', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consulate General of Italy in Chicago',
        states: ['CO', 'IL', 'IA', 'KS', 'MN', 'MO', 'NE', 'ND', 'SD', 'WI', 'WY'],
        coverage: 'Colorado, Illinois, Iowa, Kansas, Minnesota, Missouri, Nebraska, North Dakota, South Dakota, Wisconsin and Wyoming.',
        url: 'https://conschicago.esteri.it/consolato_chicago/en/', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consulate of Italy in Detroit',
        states: ['IN', 'KY', 'MI', 'OH', 'TN'],
        coverage: 'Indiana, Kentucky, Michigan, Ohio and Tennessee.',
        url: 'https://consdetroit.esteri.it/consolato_detroit/en', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consulate General of Italy in Philadelphia',
        states: ['PA', 'DE', 'NC', 'WV', 'NJ', 'MD', 'VA'],
        coverage: 'Pennsylvania, Delaware, North Carolina and West Virginia. In New Jersey, the counties of Atlantic, Burlington, Camden, Cape May, Cumberland, Gloucester, Ocean and Salem. In Maryland, every county except Montgomery and Prince George\u2019s. In Virginia, every county except Arlington and Fairfax, and every city except Alexandria, Falls Church and Fairfax.',
        url: 'https://consfiladelfia.esteri.it/consolato_filadelfia/en/', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consulate General of Italy in Houston',
        states: ['AR', 'LA', 'OK', 'TX'],
        coverage: 'Arkansas, Louisiana, Oklahoma and Texas.',
        url: 'https://conshouston.esteri.it/consolato_houston/en/', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consulate General of Italy in Los Angeles',
        states: ['AZ', 'NM', 'NV', 'CA'],
        coverage: 'Arizona, Nevada and New Mexico. In California, the counties of Imperial, Kern, Los Angeles, Orange, Riverside, San Bernardino, San Diego, San Luis Obispo, Santa Barbara and Ventura.',
        url: 'https://conslosangeles.esteri.it/consolato_losangeles/en/', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consulate General of Italy in Miami',
        states: ['AL', 'FL', 'GA', 'MS', 'SC', 'PR', 'VI'],
        coverage: 'Alabama, Florida, Georgia, Mississippi and South Carolina, plus Puerto Rico and the U.S. Virgin Islands. The district also covers several Caribbean territories outside the United States.',
        url: 'https://consmiami.esteri.it/consolato_miami/en/', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consulate General of Italy in New York',
        states: ['NY', 'CT', 'NJ'],
        coverage: 'New York and Connecticut. In New Jersey, the counties of Bergen, Essex, Hudson, Hunterdon, Mercer, Middlesex, Monmouth, Morris, Passaic, Somerset, Sussex, Union and Warren. The district also covers Bermuda.',
        url: 'https://consnewyork.esteri.it/consolato_newyork/en/', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consulate General of Italy in San Francisco',
        states: ['AK', 'HI', 'ID', 'MT', 'OR', 'UT', 'WA', 'CA', 'GU', 'AS'],
        coverage: 'Alaska, Hawaii, Idaho, Montana, Oregon, Utah and Washington. In California, every county except the ten southern counties listed under Los Angeles. The district also covers Guam, the Northern Mariana Islands and American Samoa.',
        url: 'https://conssanfrancisco.esteri.it/consolato_sanfrancisco/en/', source: ITALY_SOURCE
      },
      {
        country: 'Italy', office: 'Consular Office of the Embassy of Italy in Washington',
        states: ['DC', 'MD', 'VA'],
        coverage: 'The District of Columbia. In Maryland, Montgomery and Prince George\u2019s counties. In Virginia, Arlington and Fairfax counties and the cities of Alexandria, Falls Church and Fairfax.',
        url: 'https://ambwashingtondc.esteri.it/en/', source: ITALY_SOURCE
      },
      /* Germany */
      {
        country: 'Germany', office: 'Embassy of Germany in Washington, Legal and Consular Section',
        states: ['DE', 'MD', 'VA', 'WV', 'DC'],
        coverage: 'Delaware, Maryland, Virginia, West Virginia and the District of Columbia.',
        url: 'https://www.germany.info/us-en/embassy-consulates',
        source: 'German Missions in the United States, Embassy and Consulates page (germany.info), checked December 16, 2026'
      },
      {
        country: 'Germany', office: 'Consulate General of Germany in Atlanta',
        states: ['AL', 'GA', 'MS', 'NC', 'SC', 'TN'],
        coverage: 'Alabama, Georgia, Mississippi, North Carolina, South Carolina and Tennessee.',
        url: 'https://www.germany.info/us-en/embassy-consulates/atlanta',
        source: 'Consulate General of Germany in Atlanta, jurisdiction page (germany.info), checked December 16, 2026'
      },
      {
        country: 'Germany', office: 'Consulate General of Germany in Boston',
        states: ['CT', 'ME', 'MA', 'NH', 'RI', 'VT'],
        coverage: 'Maine, Massachusetts, New Hampshire, Rhode Island and Vermont. In Connecticut, every county except Fairfield County.',
        url: 'https://www.germany.info/us-en/embassy-consulates/boston',
        source: 'Consulate General of Germany in Boston, jurisdiction page (germany.info), checked December 16, 2026'
      },
      {
        country: 'Germany', office: 'Consulate General of Germany in Chicago',
        states: ['IL', 'IN', 'IA', 'KS', 'KY', 'MI', 'MN', 'MO', 'NE', 'OH', 'ND', 'SD', 'WI'],
        coverage: 'Illinois, Indiana, Iowa, Kansas, Kentucky, Michigan, Minnesota, Missouri, Nebraska, Ohio, North Dakota, South Dakota and Wisconsin.',
        url: 'https://www.germany.info/us-en/embassy-consulates/generalkonsulat3',
        source: 'Consulate General of Germany in Chicago, jurisdiction page (germany.info), checked December 16, 2026'
      },
      {
        country: 'Germany', office: 'Consulate General of Germany in Houston',
        states: ['AR', 'LA', 'NM', 'OK', 'TX'],
        coverage: 'Arkansas, Louisiana, New Mexico, Oklahoma and Texas.',
        url: 'https://www.germany.info/us-en/embassy-consulates',
        source: 'German Missions in the United States, Embassy and Consulates page (germany.info), checked December 16, 2026'
      },
      {
        country: 'Germany', office: 'Consulate General of Germany in Los Angeles',
        states: ['AZ', 'CA', 'CO', 'NV', 'UT'],
        coverage: 'Arizona, Colorado, Nevada and Utah. In California, the counties of Imperial, Kern, Los Angeles, Orange, Riverside, San Bernardino, San Diego, San Luis Obispo, Santa Barbara and Ventura.',
        url: 'https://www.germany.info/us-en/embassy-consulates/losangeles',
        source: 'Consulate General of Germany in Los Angeles, jurisdiction page (germany.info), checked December 16, 2026'
      },
      {
        country: 'Germany', office: 'Consulate General of Germany in Miami',
        states: ['FL', 'PR', 'VI'],
        coverage: 'Florida, Puerto Rico and the U.S. Virgin Islands.',
        url: 'https://www.germany.info/us-en/embassy-consulates/gkmiami',
        source: 'Consulate General of Germany in Miami, jurisdiction page (germany.info), checked December 16, 2026'
      },
      {
        country: 'Germany', office: 'Consulate General of Germany in New York',
        states: ['NY', 'NJ', 'PA', 'CT'],
        coverage: 'New York, New Jersey and Pennsylvania. In Connecticut, Fairfield County only. The district also covers Bermuda.',
        url: 'https://www.germany.info/us-en/embassy-consulates/newyork',
        source: 'Consulate General of Germany in New York, jurisdiction page (germany.info), checked December 16, 2026'
      },
      {
        country: 'Germany', office: 'Consulate General of Germany in San Francisco',
        states: ['AK', 'CA', 'HI', 'ID', 'MT', 'OR', 'WA', 'WY', 'AS'],
        coverage: 'Alaska, Hawaii, Idaho, Montana, Oregon, Washington and Wyoming. In California, every county except the ten southern counties listed under Los Angeles. The district also covers American Samoa.',
        url: 'https://www.germany.info/us-en/embassy-consulates/san-francisco',
        source: 'Consulate General of Germany in San Francisco, jurisdiction page (germany.info), checked December 16, 2026'
      },
      /* Ireland */
      {
        country: 'Ireland', office: 'Embassy of Ireland in Washington',
        states: ['DC', 'MD', 'VA', 'WV'],
        coverage: 'District of Columbia, Maryland, Virginia and West Virginia.',
        url: 'https://www.ireland.ie/en/usa/washington/', source: IRELAND_SOURCE
      },
      {
        country: 'Ireland', office: 'Consulate General of Ireland in Atlanta',
        states: ['GA', 'KY', 'NC', 'SC', 'TN'],
        coverage: 'Georgia, Kentucky, North Carolina, South Carolina and Tennessee.',
        url: 'https://www.ireland.ie/en/usa/atlanta/', source: IRELAND_SOURCE
      },
      {
        country: 'Ireland', office: 'Consulate General of Ireland in Austin',
        states: ['AR', 'KS', 'LA', 'MO', 'OK', 'TX'],
        coverage: 'Arkansas, Kansas, Louisiana, Missouri, Oklahoma and Texas. The Department of Foreign Affairs notes that visa and passport services for this region are provided by the Consulate General in Chicago.',
        url: 'https://www.ireland.ie/en/usa/austin/', source: IRELAND_SOURCE
      },
      {
        country: 'Ireland', office: 'Consulate General of Ireland in Boston',
        states: ['ME', 'MA', 'NH', 'RI', 'VT'],
        coverage: 'Maine, Massachusetts, New Hampshire, Rhode Island and Vermont. The Department of Foreign Affairs notes that visa services for this region are provided by the Embassy in Washington.',
        url: 'https://www.ireland.ie/en/usa/boston/', source: IRELAND_SOURCE
      },
      {
        country: 'Ireland', office: 'Consulate General of Ireland in Chicago',
        states: ['IL', 'IN', 'IA', 'MI', 'MN', 'NE', 'ND', 'SD', 'WI'],
        coverage: 'Illinois, Indiana, Iowa, Michigan, Minnesota, Nebraska, North Dakota, South Dakota and Wisconsin.',
        url: 'https://www.ireland.ie/en/usa/chicago/',
        source: 'Consulate General of Ireland in Chicago, Consulate information page (ireland.ie), checked December 16, 2026'
      },
      {
        country: 'Ireland', office: 'Consulate General of Ireland in Los Angeles',
        states: ['AZ', 'CA', 'HI', 'NV', 'NM', 'UT'],
        coverage: 'Arizona, Hawaii, Nevada, New Mexico and Utah. In California, the part of the state south of the San Bernardino County line (Southern California). The Department of Foreign Affairs notes that visa services for this region are provided by the Consulate General in San Francisco.',
        url: 'https://www.ireland.ie/en/usa/los-angeles/', source: IRELAND_SOURCE
      },
      {
        country: 'Ireland', office: 'Consulate General of Ireland in Miami',
        states: ['AL', 'FL', 'MS', 'PR', 'VI'],
        coverage: 'Alabama, Florida and Mississippi, plus Puerto Rico and the U.S. Virgin Islands.',
        url: 'https://www.ireland.ie/en/usa/miami/', source: IRELAND_SOURCE
      },
      {
        country: 'Ireland', office: 'Consulate General of Ireland in New York',
        states: ['CT', 'DE', 'NJ', 'NY', 'OH', 'PA'],
        coverage: 'Connecticut, Delaware, New Jersey, New York, Ohio and Pennsylvania.',
        url: 'https://www.ireland.ie/en/usa/new-york/', source: IRELAND_SOURCE
      },
      {
        country: 'Ireland', office: 'Consulate General of Ireland in San Francisco',
        states: ['AK', 'CA', 'CO', 'ID', 'MT', 'OR', 'WA', 'WY'],
        coverage: 'Alaska, Colorado, Idaho, Montana, Oregon, Washington and Wyoming. In California, the part of the state north of the San Bernardino County line (Northern California).',
        url: 'https://www.ireland.ie/en/usa/san-francisco/', source: IRELAND_SOURCE
      },
      /* Poland */
      {
        country: 'Poland', office: 'Consular Section of the Embassy of Poland in Washington',
        states: ['DE', 'DC', 'GA', 'KY', 'MD', 'NC', 'PA', 'SC', 'TN', 'VA', 'WV', 'PR', 'VI'],
        coverage: 'Delaware, District of Columbia, Georgia, Kentucky, Maryland, North Carolina, Pennsylvania, South Carolina, Tennessee, Virginia and West Virginia, plus Puerto Rico, the U.S. Virgin Islands and other U.S. overseas territories.',
        url: 'https://www.gov.pl/web/usa-en/embassy-washington', source: POLAND_SOURCE
      },
      {
        country: 'Poland', office: 'Consulate General of Poland in Chicago',
        states: ['IL', 'IN', 'IA', 'MI', 'MN', 'MO', 'NE', 'ND', 'OH', 'SD', 'WI'],
        coverage: 'Illinois, Indiana, Iowa, Michigan, Minnesota, Missouri, Nebraska, North Dakota, Ohio, South Dakota and Wisconsin.',
        url: 'https://www.gov.pl/web/usa-en/consulate-chicago', source: POLAND_SOURCE
      },
      {
        country: 'Poland', office: 'Consulate General of Poland in Houston',
        states: ['AL', 'AR', 'FL', 'KS', 'LA', 'MS', 'NM', 'OK', 'TX'],
        coverage: 'Alabama, Arkansas, Florida, Kansas, Louisiana, Mississippi, New Mexico, Oklahoma and Texas.',
        url: 'https://www.gov.pl/web/usa-en/consulate-houston', source: POLAND_SOURCE
      },
      {
        country: 'Poland', office: 'Consulate General of Poland in Los Angeles',
        states: ['AK', 'AZ', 'CA', 'CO', 'HI', 'ID', 'MT', 'NV', 'OR', 'UT', 'WA', 'WY'],
        coverage: 'Alaska, Arizona, California, Colorado, Hawaii, Idaho, Montana, Nevada, Oregon, Utah, Washington and Wyoming.',
        url: 'https://www.gov.pl/web/usa-en/consulate-general-los-angeles', source: POLAND_SOURCE
      },
      {
        country: 'Poland', office: 'Consulate General of Poland in New York',
        states: ['CT', 'ME', 'MA', 'NH', 'NJ', 'NY', 'RI', 'VT'],
        coverage: 'Connecticut, Maine, Massachusetts, New Hampshire, New Jersey, New York, Rhode Island and Vermont.',
        url: 'https://www.gov.pl/web/usa-en/consulate-general-new-york', source: POLAND_SOURCE
      },
      /* Spain */
      {
        country: 'Spain', office: 'Consulate General of Spain in Boston',
        states: ['ME', 'MA', 'NH', 'RI', 'VT'],
        coverage: 'Maine, Massachusetts, New Hampshire, Rhode Island and Vermont.',
        url: 'https://www.exteriores.gob.es/Consulados/boston/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      {
        country: 'Spain', office: 'Consulate General of Spain in Chicago',
        states: ['IL', 'IN', 'IA', 'KS', 'KY', 'MI', 'MN', 'MO', 'NE', 'ND', 'OH', 'SD', 'WI'],
        coverage: 'Illinois, Indiana, Iowa, Kansas, Nebraska, North Dakota, South Dakota, Ohio, Kentucky, Michigan, Minnesota, Missouri and Wisconsin.',
        url: 'https://www.exteriores.gob.es/Consulados/chicago/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      {
        country: 'Spain', office: 'Consulate General of Spain in Houston',
        states: ['AL', 'AR', 'LA', 'MS', 'NM', 'OK', 'TN', 'TX'],
        coverage: 'Alabama, Arkansas, Louisiana, Mississippi, New Mexico, Oklahoma, Tennessee and Texas.',
        url: 'https://www.exteriores.gob.es/Consulados/houston/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      {
        country: 'Spain', office: 'Consulate General of Spain in Los Angeles',
        states: ['AZ', 'CA', 'CO', 'UT'],
        coverage: 'Arizona, Colorado and Utah. In California, the counties of Imperial, Inyo, Kern, Los Angeles, Orange, Riverside, San Bernardino, San Diego, San Luis Obispo, Santa Barbara and Ventura.',
        url: 'https://www.exteriores.gob.es/Consulados/losangeles/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      {
        country: 'Spain', office: 'Consulate General of Spain in Miami',
        states: ['FL', 'GA', 'SC'],
        coverage: 'Florida, Georgia and South Carolina.',
        url: 'https://www.exteriores.gob.es/Consulados/miami/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      {
        country: 'Spain', office: 'Consulate General of Spain in New York',
        states: ['CT', 'DE', 'NJ', 'NY', 'PA'],
        coverage: 'Connecticut, Delaware, New Jersey, New York and Pennsylvania.',
        url: 'https://www.exteriores.gob.es/Consulados/nuevayork/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      {
        country: 'Spain', office: 'Consulate General of Spain in San Francisco',
        states: ['AK', 'CA', 'GU', 'HI', 'ID', 'MT', 'NV', 'OR', 'WA', 'WY', 'AS'],
        coverage: 'Alaska, Hawaii, Idaho, Montana, Nevada, Oregon, Washington and Wyoming. In California, every county except the southern counties listed under Los Angeles. The district also covers the U.S. Pacific possessions, including Guam and American Samoa.',
        url: 'https://www.exteriores.gob.es/Consulados/sanfrancisco/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      {
        country: 'Spain', office: 'Consulate General of Spain in Washington',
        states: ['DC', 'MD', 'NC', 'VA', 'WV'],
        coverage: 'District of Columbia, Maryland, North Carolina, Virginia and West Virginia.',
        url: 'https://www.exteriores.gob.es/Consulados/washington/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      {
        country: 'Spain', office: 'Consulate General of Spain in San Juan',
        states: ['PR', 'VI'],
        coverage: 'Puerto Rico, including Culebra and Vieques, and the U.S. Virgin Islands.',
        url: 'https://www.exteriores.gob.es/Consulados/sanjuandepuertorico/en/Paginas/index.aspx', source: SPAIN_SOURCE
      },
      /* Portugal */
      {
        country: 'Portugal', office: 'Consular Section of the Embassy of Portugal in Washington',
        states: ['AL', 'AR', 'DC', 'FL', 'GA', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'MD', 'MN', 'MS', 'MO', 'NE', 'NC', 'ND', 'OH', 'OK', 'SC', 'SD', 'TN', 'TX', 'VA', 'WV', 'WI'],
        coverage: 'District of Columbia and Alabama, Arkansas, Florida, Georgia, Illinois, Indiana, Iowa, Kansas, Kentucky, Louisiana, Maryland, Minnesota, Mississippi, Missouri, Nebraska, North Carolina, North Dakota, Ohio, Oklahoma, South Carolina, South Dakota, Tennessee, Texas, Virginia, West Virginia and Wisconsin, plus the Bahamas. The section also runs a consular office in Palm Coast, Florida.',
        url: 'https://washingtondc.embaixadaportugal.mne.gov.pt/en/',
        source: 'Embassy of Portugal in Washington, Consular services general information page (embaixadaportugal.mne.gov.pt), checked December 16, 2026'
      },
      {
        country: 'Portugal', office: 'Consulate General of Portugal in Boston',
        states: ['ME', 'MA', 'NH', 'VT'],
        coverage: 'Maine, New Hampshire and Vermont. In Massachusetts, the counties of Berkshire, Essex, Franklin, Hampden, Hampshire, Middlesex, Norfolk, Suffolk and Worcester.',
        url: 'https://boston.consuladoportugal.mne.gov.pt/en/',
        source: 'Consulate General of Portugal in Boston, Jurisdiction page (consuladoportugal.mne.gov.pt), checked December 16, 2026'
      },
      {
        country: 'Portugal', office: 'Consulate of Portugal in New Bedford',
        states: ['MA'],
        coverage: 'In Massachusetts, the counties of Barnstable, Bristol, Dukes, Nantucket and Plymouth.',
        url: 'https://newbedford.consuladoportugal.mne.gov.pt/en/',
        source: 'Consulate of Portugal in New Bedford, Jurisdiction page (consuladoportugal.mne.gov.pt), checked December 16, 2026'
      },
      {
        country: 'Portugal', office: 'Consulate of Portugal in Providence',
        states: ['RI'],
        coverage: 'Rhode Island. Providence became a full consulate in August 2026; before that it was a vice-consulate. New Bedford takes Rhode Island visa applications only, so Rhode Island citizenship and registry matters belong to Providence.',
        url: 'https://providence.consuladoportugal.mne.gov.pt/en/',
        source: 'Consulate of Portugal in Providence (consuladoportugal.mne.gov.pt) and the Ministry of Foreign Affairs consular network list, checked December 16, 2026'
      },
      {
        country: 'Portugal', office: 'Consulate General of Portugal in Newark',
        states: ['DE', 'NJ', 'PA'],
        coverage: 'Delaware, New Jersey and Pennsylvania.',
        url: 'https://newark.consuladoportugal.mne.gov.pt/en/',
        source: 'Consulate General of Portugal in Newark (consuladoportugal.mne.gov.pt), checked December 16, 2026'
      },
      {
        country: 'Portugal', office: 'Consulate General of Portugal in New York',
        states: ['CT', 'MI', 'NY', 'PR', 'VI'],
        coverage: 'Connecticut, Michigan and New York, plus Puerto Rico, the U.S. Virgin Islands and the Cayman Islands.',
        url: 'https://novaiorque.consuladoportugal.mne.gov.pt/en/',
        source: 'Consulate General of Portugal in New York, Jurisdiction page (consuladoportugal.mne.gov.pt), checked December 16, 2026'
      },
      {
        country: 'Portugal', office: 'Consulate General of Portugal in San Francisco',
        states: ['AK', 'AZ', 'CA', 'CO', 'GU', 'HI', 'ID', 'MT', 'NV', 'NM', 'OR', 'UT', 'WA', 'WY', 'AS'],
        coverage: 'Alaska, Arizona, California, Colorado, Hawaii, Idaho, Montana, Nevada, New Mexico, Oregon, Utah, Washington and Wyoming, plus Guam, American Samoa and the Northern Mariana Islands.',
        url: 'https://saofrancisco.consuladoportugal.mne.gov.pt/en/',
        source: 'Consulate General of Portugal in San Francisco, General information page (consuladoportugal.mne.gov.pt), checked December 16, 2026'
      }
    ]
  };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function guideFor(countryName) {
    for (var i = 0; i < COUNTRIES.length; i++) {
      if (COUNTRIES[i].name === countryName) return COUNTRIES[i].guide;
    }
    return null;
  }

  function stateName(code) {
    for (var i = 0; i < STATES.length; i++) {
      if (STATES[i][0] === code) return STATES[i][1];
    }
    return code;
  }

  var root = document.getElementById('consulate-finder');
  if (root) {
    var countrySelect = document.getElementById('finder-country');
    var stateSelect = document.getElementById('finder-state');
    var resultWrap = document.getElementById('finder-results');
    var countWrap = document.getElementById('finder-count');

    COUNTRIES.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.name;
      opt.textContent = c.name;
      countrySelect.appendChild(opt);
    });
    STATES.forEach(function (s) {
      var opt = document.createElement('option');
      opt.value = s[0];
      opt.textContent = s[1];
      stateSelect.appendChild(opt);
    });

    function render() {
      resultWrap.innerHTML = '';
      var country = countrySelect.value;
      var state = stateSelect.value;

      if (!country || !state) {
        countWrap.textContent = 'Pick a country and the state or territory you live in, and the finder names the office that covers you.';
        resultWrap.appendChild(el('p', 'finder-prompt',
          'Choose both a country and a state above to see your consulate.'));
        return;
      }

      var matches = DATA.entries.filter(function (entry) {
        return entry.country === country && entry.states.indexOf(state) !== -1;
      });

      if (matches.length === 0) {
        countWrap.textContent = 'No verified office for ' + country + ' in ' + stateName(state) + '.';
        var empty = el('div', 'finder-empty');
        empty.appendChild(el('p', null,
          'We could not verify a ' + country + ' consulate for ' + stateName(state) +
          ' from an official source, so this finder does not guess. Jurisdictions change, and a newer office may exist.'));
        var guideLink = document.createElement('a');
        guideLink.href = guideFor(country);
        guideLink.textContent = 'Read the ' + country + ' citizenship guide';
        var p = el('p', null, 'Start with the guide, and check the embassy\u2019s consular network page for the current district map: ');
        p.appendChild(guideLink);
        p.appendChild(document.createTextNode('.'));
        empty.appendChild(p);
        resultWrap.appendChild(empty);
        return;
      }

      countWrap.textContent = matches.length === 1
        ? 'One office covers ' + stateName(state) + ' for ' + country + '.'
        : matches.length + ' offices share ' + stateName(state) + ' for ' + country +
          '. The state is split by county; check the coverage line on each card.';

      matches.forEach(function (entry) {
        var card = el('article', 'finder-card');
        card.appendChild(el('h3', null, entry.office));
        card.appendChild(el('p', 'finder-coverage', 'Covers: ' + entry.coverage));

        var links = el('p', 'finder-links');
        var site = document.createElement('a');
        site.href = entry.url;
        site.target = '_blank';
        site.rel = 'noopener';
        site.textContent = 'Official site of this office';
        links.appendChild(site);
        links.appendChild(document.createTextNode(' \u00b7 '));
        var guide = document.createElement('a');
        guide.href = guideFor(entry.country);
        guide.textContent = entry.country + ' citizenship guide on this site';
        links.appendChild(guide);
        card.appendChild(links);

        card.appendChild(el('p', 'finder-source', 'Verified from: ' + entry.source + '.'));
        resultWrap.appendChild(card);
      });
    }

    countrySelect.addEventListener('change', render);
    stateSelect.addEventListener('change', render);
    render();
  }

  /* Full directory table, rendered from the same data so the list
   * below the finder can never drift from the finder itself. */
  var dirWrap = document.getElementById('finder-directory');
  if (dirWrap) {
    var table = el('table', 'directory-table finder-table');
    var thead = el('thead');
    var headRow = el('tr');
    ['Country', 'Office', 'Area covered', 'Official site'].forEach(function (h) {
      headRow.appendChild(el('th', null, h));
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = el('tbody');
    DATA.entries.forEach(function (entry) {
      var row = el('tr');
      var countryCell = el('td');
      var g = document.createElement('a');
      g.href = guideFor(entry.country);
      g.textContent = entry.country;
      countryCell.appendChild(g);
      row.appendChild(countryCell);
      row.appendChild(el('td', null, entry.office));
      row.appendChild(el('td', null, entry.coverage));
      var siteCell = el('td');
      var s = document.createElement('a');
      s.href = entry.url;
      s.target = '_blank';
      s.rel = 'noopener';
      s.textContent = 'Official site';
      siteCell.appendChild(s);
      row.appendChild(siteCell);
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    dirWrap.appendChild(table);
  }
})();
