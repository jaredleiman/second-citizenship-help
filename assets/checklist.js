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
      },
      {
        id: 'serbia',
        name: 'Serbia',
        guide: 'serbia.html',
        source: 'Serbia guide, "Descent: Article 18 emigrant descendants and Article 23 ethnic Serbs"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Archival or historical records proving the emigrant ancestor\u2019s permanent emigration from Serbian territory (Article 18)',
              'Official historical documents explicitly recording Serbian ethnicity \u2014 such as church baptism or marriage registries, census extracts, or earlier public documents stating Serbian nationality (Article 23)'
            ]
          },
          {
            title: 'Linking documents \u2014 each generation',
            items: [
              'Civil birth certificates tracing every generation down from the emigrant',
              'Civil marriage certificates tracing every generation down from the emigrant'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Apostilled vital records (Article 23 files)'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Identity documents',
              'A signed written declaration affirming that you consider the Republic of Serbia your own state'
            ]
          }
        ]
      },
      {
        id: 'montenegro',
        name: 'Montenegro',
        guide: 'montenegro.html',
        source: 'Montenegro guide, "Citizenship by origin and emigrant descendants"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Montenegrin civil registry birth extracts confirming the parent\u2019s or emigrant ancestor\u2019s status',
              'Montenegrin civil registry citizenship extracts confirming the parent\u2019s or emigrant ancestor\u2019s status'
            ]
          },
          {
            title: 'Linking documents \u2014 every link',
            items: [
              'Apostilled foreign civil birth certificates tracing every link without gaps',
              'Apostilled foreign civil marriage certificates tracing every link without gaps'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Official translations'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Criminal background clearances',
              'Identity records'
            ]
          }
        ]
      },
      {
        id: 'slovakia',
        name: 'Slovakia',
        guide: 'slovakia.html',
        source: 'Slovakia guide, "Citizenship by descent up to the third generation"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Slovak archival birth extracts confirming the ancestor\u2019s birthplace within modern Slovakia',
              'Evidence the ancestor actually held Czechoslovak citizenship \u2014 such as a historical Czechoslovak passport, census sheets (such as the 1930 or 1940 census), a domicile certificate (domovsk\u00fd list), or a citizenship confirmation'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Apostilled civil birth records for every generation connecting the applicant to the ancestor',
              'Apostilled civil marriage records for every generation connecting the applicant to the ancestor'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Clean criminal clearances from countries of citizenship and long-term residence'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified Slovak translations'
            ]
          }
        ]
      },
      {
        id: 'slovenia',
        name: 'Slovenia',
        guide: 'slovenia.html',
        source: 'Slovenia guide, "Descent: parental origin, fourth-generation residence, and Article 13 ties"',
        groups: [
          {
            title: 'Parent documents \u2014 origin (Articles 4 to 6)',
            items: [
              'Civil-register extracts proving the parent\u2019s Slovenian citizenship at birth',
              'A legalized and translated full birth certificate',
              'Registration or declaration paperwork filed at a Slovenian diplomatic mission or administrative unit (upravna enota)'
            ]
          },
          {
            title: 'Linking documents \u2014 Article 12 lineage chain',
            items: [
              'A complete civil-registry lineage chain to the emigrant ancestor'
            ]
          },
          {
            title: 'Applicant documents \u2014 Article 12',
            items: [
              'Proof of regulated foreigner status and one year of continuous Slovenian residence',
              'A basic Slovene language certificate',
              'Subsistence records',
              'Police clearances'
            ]
          },
          {
            title: 'Article 13 national-grounds files',
            items: [
              'Second-generation lineage records',
              'Verifiable five-year organizational activity records and cultural-tie evidence'
            ]
          }
        ]
      },
      {
        id: 'bulgaria',
        name: 'Bulgaria',
        guide: 'bulgaria.html',
        source: 'Bulgaria guide, "Citizenship by descent and Bulgarian origin"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Official municipal, civil, archival, or historical documents verifying the ancestor\u2019s Bulgarian citizenship or Bulgarian ethnic origin'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Official civil birth certificates connecting every generation up to the third degree',
              'Official civil marriage certificates connecting every generation up to the third degree',
              'Official civil death certificates connecting every generation up to the third degree'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Clean criminal record clearances',
              'Medical certification',
              'Autobiographical details'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified Bulgarian translations'
            ]
          }
        ]
      },
      {
        id: 'ukraine',
        name: 'Ukraine',
        guide: 'ukraine.html',
        source: 'Ukraine guide, "Citizenship by territorial origin and regulated dual status"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Archival or civil birth records substantiating the pre-August 24, 1991 territorial link',
              'Archival or civil residence records substantiating the pre-August 24, 1991 territorial link'
            ]
          },
          {
            title: 'Linking documents',
            items: [
              'Unbroken lineage vital records connecting the applicant to the qualifying relative'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Ukrainian state language proficiency certificate at minimum B1 level (certificate series \u0423\u041c\u0406)',
              'Examination certificate in the fundamentals of the Constitution of Ukraine',
              'Examination certificate in the history of Ukraine',
              'Declaration of recognition as a citizen of Ukraine, for citizens of approved partner states'
            ]
          }
        ]
      },
      {
        id: 'luxembourg',
        name: 'Luxembourg',
        guide: 'luxembourg.html',
        source: 'Luxembourg guide, "Law of 8 March 2017: Article 23 Case 1 option and Article 7"',
        groups: [
          {
            title: 'Parent or grandparent documents',
            items: [
              'Evidence that the parent, adoptive parent, or grandparent is or was a Luxembourgish national'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Foreign criminal record certificates from the country of origin and countries of residence, for Ministry of Justice honourability vetting',
              'The nationality declaration, signed in person before the civil registrar in Luxembourg (the City of Luxembourg registrar for applicants living abroad)'
            ]
          }
        ]
      },
      {
        id: 'latvia',
        name: 'Latvia',
        guide: 'latvia.html',
        source: 'Latvia guide, "Citizenship by descent and pre-1940 exile registration"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Archival records from the Latvian State Historical Archives confirming the ancestor\u2019s citizenship before June 17, 1940 \u2014 such as interwar passports, census sheets, or house-register entries',
              'Historical documentation showing flight, deportation, or displacement during the occupation era \u2014 such as displaced-persons camp records or immigration files'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Legalized birth records for every generation',
              'Legalized marriage records for every generation'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified Latvian translations'
            ]
          }
        ]
      },
      {
        id: 'czechia',
        name: 'Czechia',
        guide: 'czechia.html',
        source: 'Czechia guide, \"Citizenship by declaration and descent\"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Czech or historical Czechoslovak vital records',
              'Archival citizenship and loss confirmations establishing how and when the parent or grandparent ceased to be a citizen prior to January 1, 2014'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Apostilled foreign birth and marriage certificates linking every generation'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified Czech translations'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Valid identity records'
            ]
          }
        ]
      },
      {
        id: 'cyprus',
        name: 'Cyprus',
        guide: 'cyprus.html',
        source: 'Cyprus guide, \"Citizenship by descent and consular registration\"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Official Cypriot birth and citizenship records for the parent or qualifying ancestor'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Apostilled foreign civil birth and marriage certificates tracing uninterrupted parentage'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified translations where non-English or non-Greek records appear'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Parental identity copies',
              'Valid identity documents'
            ]
          }
        ]
      },
      {
        id: 'estonia',
        name: 'Estonia',
        guide: 'estonia.html',
        source: 'Estonia guide, \"Citizenship by birth and pre-1940 legal continuity\"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'National Archives of Estonia records proving the ancestor\u2019s pre-June 16, 1940 Estonian citizenship \u2014 such as population lists, pre-war passports, or parish records'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Unbroken civil birth and marriage certificates connecting every generation'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified translations'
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
        id: 'north-macedonia',
        name: 'North Macedonia',
        guide: 'north-macedonia.html',
        source: 'North Macedonia guide, \"Citizenship by origin and Article 8 emigrant descendants\"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Domestic civil registry birth and citizenship extracts proving the parent\u2019s historical status and emigration from North Macedonia'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Apostilled foreign civil birth and marriage certificates linking the child directly to the emigrant'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified Macedonian translations'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Clean criminal record clearances',
              'Identity documents'
            ]
          }
        ]
      },
      {
        id: 'armenia',
        name: 'Armenia',
        guide: 'armenia.html',
        source: 'Armenia guide, \"Simplified acquisition under Article 13(3)\"',
        groups: [
          {
            title: 'Proof of Armenian ethnicity',
            items: [
              'A baptism certificate from a church body listed in Armenian government regulations \u2014 such as a recognized Armenian Apostolic, Armenian Evangelical, or Armenian Catholic church \u2014 explicitly stating the Armenian ethnicity of the applicant or their parent',
              'Official civil status records \u2014 such as birth or marriage certificates of the applicant, a parent, a grandparent, or a sibling \u2014 expressly listing Armenian ethnicity or nationality',
              'Official foreign-state documents confirming Armenian ethnicity'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Apostille or consular legalization for documents issued abroad, paired with notarized Armenian translations'
            ]
          }
        ]
      },
      {
        id: 'bosnia',
        name: 'Bosnia and Herzegovina',
        guide: 'bosnia.html',
        source: 'Bosnia and Herzegovina guide, \"Citizenship by origin and diaspora registration\"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Municipal civil extracts confirming the BiH parent\u2019s registered citizenship and entity record'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Apostilled foreign birth certificates for the child',
              'Marriage records where relevant'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified translations into an official language of BiH'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Valid identity records'
            ]
          }
        ]
      },
      {
        id: 'albania',
        name: 'Albania',
        guide: 'albania.html',
        source: 'Albania guide, \"Citizenship by birth and by Albanian origin (Article 6)\"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Official Albanian civil-status registry or archival records confirming the ancestor\u2019s Albanian citizenship or origin'
            ]
          },
          {
            title: 'Linking documents \u2014 every link',
            items: [
              'Apostilled civil birth, marriage, and death certificates tracing every link down from the ancestor'
            ]
          },
          {
            title: 'Translations and legalization',
            items: [
              'Certified Albanian translations'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Criminal record clearances',
              'Identity documents'
            ]
          }
        ]
      },
      {
        id: 'malta',
        name: 'Malta',
        guide: 'malta.html',
        source: 'Malta guide, \"Citizenship by descent and registration\"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'Public Registry Malta birth and marriage extracts confirming both consecutive Malta-born generations'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Apostilled foreign civil birth and marriage certificates connecting every intervening generation'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'Proof of any living parent\u2019s Maltese registration',
              'Identity documentation'
            ]
          }
        ]
      },
      {
        id: 'st-kitts-and-nevis',
        name: 'St. Kitts and Nevis',
        guide: 'st-kitts-and-nevis.html',
        source: 'St. Kitts and Nevis guide, "Citizenship by descent: section 3A registration (2026)"',
        groups: [
          {
            title: 'Ancestor documents',
            items: [
              'For a grandparent born in the Federation before September 19, 1983, the grandparent\u2019s Federation birth certificate, which the Regulations accept as evidence of the required British citizen status',
              'Where the qualifying ancestor\u2019s citizenship came from a registration or naturalisation, that certificate of registration or naturalisation, or a certified extract from the register'
            ]
          },
          {
            title: 'Linking documents \u2014 every generation',
            items: [
              'Your own birth certificate, showing both parents\u2019 names',
              'The birth certificate of each parent through whom you claim',
              'For a grandparent claim, the birth certificate of that grandparent',
              'A marriage certificate, deed poll, adoption order or other official record for every change of name of any person in the line'
            ]
          },
          {
            title: 'Applicant documents',
            items: [
              'A current passport or national identity document',
              'Two passport-size photographs taken within the last six months',
              'Police certificates from the countries you have lived in'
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
