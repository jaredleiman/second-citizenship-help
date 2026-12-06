/* Second Citizenship Help — eligibility checker.
 *
 * All logic runs in the visitor's browser from the data object below.
 * The checker itself stores nothing, tracks nothing, and makes no
 * network call. If the visitor clicks a result's inquiry link, the
 * outcome and a short summary of the answers they gave travel in that
 * link (as URL query parameters) and are pre-filled into the country
 * guide's inquiry form, where the visitor can review, edit, or delete
 * them before anything is submitted. Nothing is carried anywhere
 * unless the visitor chooses to follow that link.
 *
 * Every question, gate, and explanatory note is drawn from the matching
 * country guide on this site (the section each flow was taken from is
 * named in the flow's `source` field). The checker states general
 * information from the guides only; it is not legal advice.
 *
 * Question effects:
 *   openIf: 'yes'|'no'    - that answer settles the flow as OPEN.
 *   failIf: 'yes'|'no'    - that answer settles the flow as CLOSED,
 *                           or as DEPENDS when failOutcome is 'depends'.
 *   dependsIf: 'yes'|'no' - that answer flags a fact a firm must check.
 *   anyOf: '<group>'      - at least one question in the group must be
 *                           answered 'yes' for the route to stay open.
 *   showIf: { q, is }     - ask only when question q was answered `is`.
 * An 'unsure' answer to any question flags DEPENDS unless a hard
 * OPEN/CLOSED result was already reached.
 */
(function () {
  'use strict';

  var DATA = {
    countries: [
      {
        id: 'austria',
        name: 'Austria',
        guide: 'austria.html',
        routes: [
          {
            id: 'section-58c',
            name: 'Restoration by declaration (Section 58c StbG)',
            source: 'Austria guide, "Descent: Section 58c restoration and ordinary transmission"',
            summary: 'Citizenship by declaration for direct descendants of victims of Nazi persecution who left Austria on or before May 15, 1955.',
            openWhy: 'Section 58c StbG lets direct descendants of Nazi-persecution victims who left Austria on or before May 15, 1955 obtain Austrian citizenship by declaration (Anzeige) — no generational cap, no residence in Austria, no German language test, and existing citizenship may be kept.',
            questions: [
              {
                id: 'direct-descendant',
                text: 'Are you a direct-line descendant of the persecuted person — their child, grandchild, great-grandchild, or a further direct-line descendant (including adoption as a minor)?',
                failIf: 'no',
                note: 'Section 58c covers direct-line descendants only. Siblings, cousins, nieces, and nephews of a persecuted individual do not satisfy the statutory direct-descendant test.'
              },
              {
                id: 'persecuted',
                text: 'Was your ancestor persecuted by the National Socialist regime, or did they have a well-founded fear of persecution, or were they persecuted for supporting the democratic Republic of Austria?',
                failIf: 'no',
                note: 'Section 58c is a persecution-restoration route. An ancestor who emigrated voluntarily for work or family reasons does not open it; such cases fall under ordinary descent, where the ancestor\u2019s voluntary naturalization abroad typically ended Austrian citizenship for subsequent generations.'
              },
              {
                id: 'residence-departure',
                text: 'Did that ancestor have their principal residence in the territory of the Republic of Austria, and did they leave Austria on or before May 15, 1955?',
                failIf: 'no',
                note: 'The statute requires the persecuted ancestor\u2019s principal residence in the territory of the Republic of Austria and departure on or before May 15, 1955, the date of the Austrian State Treaty.'
              },
              {
                id: 'ancestor-status',
                text: 'Did the ancestor hold Austrian citizenship, citizenship of a successor state of the former Austro-Hungarian monarchy, or stateless status?',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Section 58c covers ancestors who held Austrian citizenship, citizenship of an Austro-Hungarian successor state, or who were stateless. Historical residence registration extracts (Meldezettel) and archival records may be needed to establish which status applied.'
              }
            ]
          }
        ]
      },
      {
        id: 'canada',
        name: 'Canada',
        guide: 'canada.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (Bill C-3)',
            source: 'Canada guide, "Citizenship by descent and Form CIT 0001"',
            summary: 'Proof of Canadian citizenship for descendants born or adopted abroad, under the Citizenship Act as amended by Bill C-3 on December 15, 2025.',
            openWhy: 'Since Bill C-3 took effect on December 15, 2025, descendants born or adopted abroad before that date hold Canadian citizenship automatically, with no generational ceiling, no physical-presence test, and no filing deadline. They apply for proof with Form CIT 0001 at a government fee of CA$75 per person, and Canada places no restriction on dual or multiple nationality.',
            questions: [
              {
                id: 'canadian-ancestor',
                text: 'Do you have a parent, grandparent, or more distant direct ancestor who was a Canadian citizen (born or naturalized in Canada)?',
                failIf: 'no',
                note: 'Descent claims trace back to a Canadian-born or naturalized ancestor in the direct line; without one, there is no line for Bill C-3 to recognize.'
              },
              {
                id: 'born-before-cutoff',
                text: 'Were you born or adopted outside Canada before December 15, 2025?',
                openIf: 'yes',
                note: 'Anyone born or adopted outside Canada before December 15, 2025 who would have held citizenship but for the former first-generation limit became a Canadian citizen automatically when Bill C-3 took effect — no generational cap, no presence test, and no filing deadline.'
              },
              {
                id: 'parent-born-in-canada',
                text: 'Was your Canadian parent born in Canada, rather than also born or adopted abroad?',
                showIf: { q: 'born-before-cutoff', is: 'no' },
                openIf: 'yes',
                note: 'A child born abroad to a parent born in Canada is a first-generation citizen at birth. The substantial-connection test applies only from the second generation born abroad onward, and only to births or adoptions on or after December 15, 2025.'
              },
              {
                id: 'presence-test',
                text: 'Can your parent document at least 1,095 cumulative days of physical presence in Canada before your birth or adoption — or were they serving abroad in Canadian government or Armed Forces Crown service at the time?',
                showIf: { q: 'parent-born-in-canada', is: 'no' },
                failIf: 'no',
                note: 'For second-generation-or-later births or adoptions on or after December 15, 2025, the transmitting parent who was also born or adopted outside Canada must document at least 1,095 cumulative days of physical presence in Canada before the child\u2019s birth or adoption. Canadian parents serving abroad in government or Armed Forces Crown service are exempt.'
              },
              {
                id: 'records',
                text: 'Can you obtain long-form civil records issued directly by the original vital statistics offices or government archives, rather than genealogy website printouts?',
                dependsIf: 'no',
                note: 'IRCC requires long-form civil birth, marriage, and name-change records issued directly by the original issuing authority. Commercial genealogy printouts lack official provenance, and lineages beyond grandparents require paper filing with structured lineage addendums because Form CIT 0001 only covers up to grandparents.'
              }
            ]
          }
        ]
      },
      {
        id: 'croatia',
        name: 'Croatia',
        guide: 'croatia.html',
        routes: [
          {
            id: 'article-11',
            name: 'Emigrant descendants (Article 11)',
            source: 'Croatia guide, "Descent: Article 11 emigrants and Article 16 ethnic Croats"',
            summary: 'Naturalisation for emigrants who left Croatian territory permanently before October 8, 1991, and their direct lineal descendants.',
            openWhy: 'Article 11 lets an emigrant who permanently left the territory of the present-day Republic of Croatia before October 8, 1991 — and that emigrant\u2019s direct lineal descendants — naturalise with no fixed generational cap since January 1, 2020, no residence in Croatia, no Croatian language or culture exam, and no renunciation of existing citizenship.',
            questions: [
              {
                id: 'emigrant',
                text: 'Did your ancestor permanently leave the territory of the present-day Republic of Croatia before October 8, 1991, intending to settle permanently abroad?',
                failIf: 'no',
                note: 'Article 11 turns on the statutory emigrant definition: permanent departure from the territory of the present-day Republic of Croatia before October 8, 1991. An ancestor who left later, departed from outside modern Croatia\u2019s borders, or moved only to another republic within the former Yugoslavia does not meet it. Ethnic Croats without such an emigrant ancestor are assessed under Article 16 instead, which turns on declared Croatian ethnicity in historical records.'
              },
              {
                id: 'lineal-descendant',
                text: 'Are you a direct lineal descendant of that emigrant — child, grandchild, great-grandchild, or further in a direct line?',
                failIf: 'no',
                note: 'Article 11 covers the emigrant and their direct lineal descendants. Spouses of qualifying Article 11 applicants have their own derivative eligibility under Article 11, which the guide explains.'
              },
              {
                id: 'records',
                text: 'Can you document every generation with apostilled birth, marriage, and death certificates, plus records confirming the permanent emigration before October 8, 1991?',
                dependsIf: 'no',
                note: 'Article 11 evidence turns on apostilled civil certificates connecting every generation, archival or passenger records confirming permanent emigration from Croatian territory before October 8, 1991, criminal background clearances, and a biographical narrative.'
              }
            ]
          }
        ]
      },
      {
        id: 'germany',
        name: 'Germany',
        guide: 'germany.html',
        routes: [
          {
            id: 'restoration',
            name: 'Restoration for Nazi persecution (Article 116(2) / Section 15 StAG)',
            source: 'Germany guide, "Citizenship by descent, declaration, and restoration"',
            summary: 'Restoration of German citizenship for people persecuted by the Nazi regime between 1933 and 1945, and their descendants.',
            openWhy: 'Article 116(2) of the Basic Law and Section 15 StAG restore citizenship to people persecuted by the Nazi regime and their descendants, with no expiration deadline, no language exam, and no German residency requirement. Germany permits dual citizenship under its current Nationality Act.',
            questions: [
              {
                id: 'persecuted',
                text: 'Was your ancestor a German citizen who was persecuted by the Nazi regime on political, racial, or religious grounds between January 30, 1933 and May 8, 1945?',
                failIf: 'no',
                note: 'Restoration under Article 116(2) and Section 15 StAG is limited to ancestors persecuted on political, racial, or religious grounds during the Nazi period. Other German ancestry cases fall under ordinary descent under Section 4 StAG or the Section 5 declaration instead.'
              },
              {
                id: 'loss',
                text: 'Did your ancestor lose German citizenship, or was it withheld from them, in connection with that persecution — for example, formally deprived of it, or lost through flight, naturalization abroad, or marriage?',
                dependsIf: 'no',
                note: 'Article 116(2) applies where the ancestor was formally stripped of German citizenship; Section 15 StAG covers persecuted ancestors and descendants who lost or were excluded from citizenship outside the formal deprivation lists, such as refugees who naturalized abroad or women who lost status through marriage before February 26, 1955. If your ancestor kept German citizenship and passed it on, ordinary descent may be the controlling route — a firm needs to identify the right statute, because filing under the wrong one delays evaluation.'
              },
              {
                id: 'descendant',
                text: 'Are you a descendant of that persecuted ancestor?',
                failIf: 'no',
                note: 'Both Article 116(2) of the Basic Law and Section 15 StAG extend the restoration entitlement to the victim\u2019s descendants.'
              },
              {
                id: 'records',
                text: 'Can you document the line with records such as German population registers (Melderegister), historical German identity records, and birth and marriage certificates for each generation?',
                dependsIf: 'no',
                note: 'Restoration files rely on German population registers (Melderegister), historical German identity records, multi-generation birth and marriage certificates, emigration or naturalization records, and police clearances.'
              }
            ]
          },
          {
            id: 'section-5',
            name: 'Declaration for gender-discrimination cases (Section 5 StAG)',
            source: 'Germany guide, "Citizenship by descent, declaration, and restoration"',
            summary: 'Acquisition by declaration for people excluded by past gender-discriminatory citizenship rules, and their descendants. The declaration window closes August 19, 2031.',
            openWhy: 'Section 5 StAG grants acquisition by declaration to persons born after May 23, 1949 who were affected by historical gender discrimination, and to their descendants — provided the declaration reaches the authority by August 19, 2031. Germany permits dual citizenship under its current Nationality Act.',
            questions: [
              {
                id: 'born-after-1949',
                text: 'Does your claim run through a person born after May 23, 1949 — you, or the ancestor whose exclusion from German citizenship you inherit?',
                failIf: 'no',
                note: 'Section 5 StAG covers persons born after May 23, 1949 who were affected by the historical gender-discrimination rules, and their descendants.'
              },
              {
                id: 'category',
                text: 'Does your family match one of the Section 5 situations: a child born in wedlock before January 1, 1975 to a German mother and a foreign father; a child born out of wedlock before July 1, 1993 to a German father and a foreign mother; or a German mother who lost her citizenship by marrying a foreigner before the child was born?',
                failIf: 'no',
                note: 'Section 5 is limited to the statutory gender-discrimination categories. Families outside them must look to ordinary descent under Section 4 StAG or, in persecution cases, to Article 116(2) or Section 15 StAG.'
              },
              {
                id: 'deadline',
                text: 'Can you get your declaration filed so that it reaches the German authority by August 19, 2031?',
                dependsIf: 'no',
                note: 'Unlike Nazi-era restoration, Section 5 declarations expire by statute on August 19, 2031. Archival retrieval across German and foreign registries can take considerable time, so waiting until late in the decade risks missing the statutory receipt deadline.'
              }
            ]
          }
        ]
      },
      {
        id: 'greece',
        name: 'Greece',
        guide: 'greece.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent',
            source: 'Greece guide, "Citizenship by descent and municipal rolls"',
            summary: 'Recognition of Greek citizenship for descendants of Greek nationals under the Greek Nationality Code (Law 3284/2004), turning on municipal registration.',
            openWhy: 'The Greek Nationality Code (Law 3284/2004) sets no statutory cap on generations for citizenship by descent: grandchildren, great-grandchildren, and further descendants may assert citizenship so long as each generation in the lineage is recognized in sequence and the ancestor is registered in a Greek municipal roll.',
            questions: [
              {
                id: 'descendant',
                text: 'Are you a direct descendant — child, grandchild, great-grandchild, or further — of a Greek citizen?',
                failIf: 'no',
                note: 'Greek citizenship by descent runs from a Greek mother or father down the direct line, with no fixed generational cap under the Nationality Code.'
              },
              {
                id: 'municipal-roll',
                text: 'Does your Greek ancestor appear in a Greek Municipality\u2019s Municipal Roll (Dimotologio) or, in historical male lines, the Municipal Male Registry (Mitroo Arrenon)?',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Recognition hinges on municipal registration rather than foreign vital certificates standing alone. Without a verified entry in the Dimotologio or Mitroo Arrenon, citizenship by descent cannot be recorded until the underlying municipal record is located or reconstructed — the guide identifies this as the decisive hurdle in Greek cases.'
              },
              {
                id: 'chain-recorded',
                text: 'Has every intervening marriage and birth in your line been recorded in Greek civil registers (through a consulate and the Special Civil Registry, the Eidiko Lixiarcheio), or can those recordings still be made?',
                dependsIf: 'no',
                note: 'Where an ancestor emigrated generations ago, every subsequent marriage and birth down to the applicant must be recorded through Greek consular channels and the Special Civil Registry (Eidiko Lixiarcheio) so the municipality can register the family status continuously.'
              }
            ]
          }
        ]
      },
      {
        id: 'ireland',
        name: 'Ireland',
        guide: 'ireland.html',
        routes: [
          {
            id: 'descent-fbr',
            name: 'Citizenship by descent and the Foreign Births Register',
            source: 'Ireland guide, "Citizenship by descent and the Foreign Births Register"',
            summary: 'Irish citizenship through a parent or grandparent born on the island of Ireland, including registration on the Foreign Births Register.',
            openWhy: 'Under the Irish Nationality and Citizenship Act 1956, a parent born on the island of Ireland makes you a citizen by birth, and a grandparent born on the island of Ireland opens entry on the Foreign Births Register. Ireland permits dual citizenship, so registration does not require giving up an existing nationality under Irish law.',
            questions: [
              {
                id: 'parent-born',
                text: 'Was your parent born on the island of Ireland (the Republic of Ireland or Northern Ireland)?',
                openIf: 'yes',
                note: 'A person born outside Ireland whose father or mother was born on the island of Ireland is automatically an Irish citizen by birth. No citizenship registration is needed in that case; civil records linking you to the Irish-born parent establish entitlement directly.'
              },
              {
                id: 'grandparent-born',
                text: 'Was at least one of your grandparents born on the island of Ireland?',
                openIf: 'yes',
                note: 'Where both you and your linking parent were born outside Ireland but a grandparent was born on the island of Ireland, you may secure entry in the Foreign Births Register kept by the Department of Foreign Affairs. Citizenship runs from the registration date forward, not from birth.'
              },
              {
                id: 'great-grandparent-born',
                text: 'Was at least one of your great-grandparents born on the island of Ireland?',
                showIf: { q: 'grandparent-born', is: 'no' },
                failIf: 'no',
                note: 'Beyond the grandparent generation, the Foreign Births Register route works only where the intervening parent was already entered on the Register before the next generation was born.'
              },
              {
                id: 'parent-registered-first',
                text: 'Was your parent entered on the Foreign Births Register before you were born?',
                showIf: { q: 'great-grandparent-born', is: 'yes' },
                failIf: 'no',
                note: 'Foreign Birth Registration confers citizenship only from the date the entry is recorded, not retroactively. A child born before the parent\u2019s entry date falls outside the descent chain — the guide lists this as the most common way Irish claims fail.'
              },
              {
                id: 'records',
                text: 'Can you document every link in the chain with full long-form civil records — birth certificates, marriage certificates where surnames changed, and death certificates where an ancestor is deceased?',
                dependsIf: 'no',
                note: 'Descent files turn on full long-form civil records for every link in the chain connecting the Irish-born ancestor through each intervening parent to you, supported by current identity documents and proof of residential address.'
              }
            ]
          }
        ]
      },
      {
        id: 'italy',
        name: 'Italy',
        guide: 'italy.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (iure sanguinis)',
            source: 'Italy guide, "Citizenship by descent (iure sanguinis)"',
            summary: 'Recognition of Italian citizenship by descent under Law 91/1992 as amended by Law 74/2025, which inserted Article 3-bis and narrowed claims by dual citizens born abroad.',
            openWhy: 'Under amended Law 91/1992, a person born abroad who holds another citizenship is recognized by descent only through the Article 3-bis tests: a parent or grandparent who held exclusively Italian citizenship, an Italian parent who resided legally in Italy for at least two consecutive years before the birth, or an application, confirmed consular appointment, or court petition initiated by March 27, 2025 — and the line must not have been severed by an ancestor\u2019s naturalization before the next generation\u2019s birth.',
            questions: [
              {
                id: 'pre-cutoff-filing',
                text: 'Did you initiate an application, obtain a confirmed consular appointment, or file an Italian court petition for recognition by March 27, 2025?',
                anyOf: 'article-3bis',
                note: 'An application, confirmed consular appointment, or Italian court petition initiated by March 27, 2025 keeps a claim under the pre-reform rules.'
              },
              {
                id: 'exclusive-parent-grandparent',
                text: 'Did your parent or grandparent hold exclusively Italian citizenship — that is, no other nationality at the same time?',
                anyOf: 'article-3bis',
                note: 'A parent or grandparent who held (or held at death) exclusively Italian citizenship satisfies one of the Article 3-bis tests.'
              },
              {
                id: 'parent-residence',
                text: 'Did your Italian parent live legally and continuously in Italy for at least two consecutive years before you were born?',
                anyOf: 'article-3bis',
                note: 'An Italian parent who resided legally and continuously in Italy for at least two consecutive years after acquiring citizenship and before the child\u2019s birth satisfies one of the Article 3-bis tests.'
              },
              {
                id: 'naturalization-break',
                text: 'Did any ancestor in your line voluntarily naturalize in another country before the next generation in your line was born?',
                failIf: 'yes',
                note: 'An ancestor\u2019s voluntary foreign naturalization prior to the next generation\u2019s birth severed Italian citizenship transmission. This applies even to pre-March 27, 2025 filings and otherwise qualifying lineages, and incomplete naturalization archive searches frequently derail files.'
              }
            ],
            anyGroups: {
              'article-3bis': {
                note: 'For a dual citizen born abroad, Article 3-bis of Law 91/1992 (inserted by Law 74/2025 and upheld by Constitutional Court Judgment 63/2026) allows recognition only if at least one of these is true: a pre-March 27, 2025 application, appointment, or court filing; a parent or grandparent who held exclusively Italian citizenship; or an Italian parent who lived legally in Italy for at least two consecutive years before your birth. None of the three was answered yes.'
              }
            }
          }
        ]
      },
      {
        id: 'lithuania',
        name: 'Lithuania',
        guide: 'lithuania.html',
        routes: [
          {
            id: 'reinstatement',
            name: 'Reinstatement of citizenship by descent',
            source: 'Lithuania guide, "Reinstatement of citizenship by descent"',
            summary: 'Reinstatement of Lithuanian citizenship for children, grandchildren, and great-grandchildren of people who held it before June 15, 1940.',
            openWhy: 'Under the Law on Citizenship, a person who held citizenship of the Republic of Lithuania before June 15, 1940, and their children, grandchildren, and great-grandchildren, hold an indefinite right to reinstate Lithuanian citizenship — without residing in Lithuania and without a Lithuanian language or constitutional examination.',
            questions: [
              {
                id: 'pre-1940-citizen',
                text: 'Did your ancestor hold citizenship of the Republic of Lithuania before June 15, 1940?',
                failIf: 'no',
                note: 'Only citizenship of the independent Republic of Lithuania held prior to June 15, 1940 (the date of Soviet occupation) opens the reinstatement pathway. An ancestor who acquired citizenship only after that date does not satisfy the statutory threshold.'
              },
              {
                id: 'within-three-generations',
                text: 'Are you within three generations of that ancestor — their child, grandchild, or great-grandchild?',
                failIf: 'no',
                note: 'Reinstatement ends strictly at the third generation: great-grandchildren are the last generation that can apply directly, and fourth-generation descendants cannot apply.'
              },
              {
                id: 'archival-proof',
                text: 'Can your ancestor\u2019s pre-1940 citizenship be confirmed in Lithuanian archival records, such as an interwar passport, census or population register entry, or military or state-service records?',
                dependsIf: 'no',
                note: 'Claims depend on archival documentation from Lithuanian state archives confirming the ancestor\u2019s pre-June 15, 1940 citizenship, paired with legalized civil vital records linking every generation down to you.'
              },
              {
                id: 'dual-exception',
                text: 'If you intend to keep your current citizenship: was your ancestor deported from occupied Lithuania before March 11, 1990, or did they leave before that date and settle permanently outside the former Soviet Union?',
                dependsIf: 'no',
                note: 'Lithuania constitutionally restricts dual citizenship. Keeping an existing nationality on reinstatement is permitted only under the statutory exceptions for people deported from occupied Lithuania before March 11, 1990, or who left before that date and settled outside the former Soviet Union (and their descendants). Without an exception, reinstatement generally requires renouncing your prior nationality — and the 2024 constitutional referendum did not change this.'
              }
            ]
          }
        ]
      },
      {
        id: 'mexico',
        name: 'Mexico',
        guide: 'mexico.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by birth abroad (descent)',
            source: 'Mexico guide, "Mexican nationality by birth abroad (descent)"',
            summary: 'Mexican nationality by birth for people born abroad to a Mexican mother or father, under Article 30 of the Constitution as reformed on May 18, 2021.',
            openWhy: 'Since the May 18, 2021 reform of Article 30 of the Mexican Constitution, anyone born abroad to a Mexican mother or father is a Mexican national by birth, even if that parent was also born abroad — provided each generation\u2019s registration is completed in order. Article 37(A) protects Mexicans by birth from losing nationality when holding another passport.',
            questions: [
              {
                id: 'parent-national',
                text: 'Does at least one of your parents hold (or did they hold) Mexican nationality?',
                openIf: 'yes',
                note: 'A person born outside Mexico to a Mexican mother or father is a Mexican national by birth under Article 30. Since the 2021 reform, the parent no longer needs to have been born in Mexico.'
              },
              {
                id: 'mexican-ancestor',
                text: 'Do you have a Mexican-born grandparent, or another Mexican ancestor, in your direct line?',
                showIf: { q: 'parent-national', is: 'no' },
                failIf: 'no',
                note: 'Beyond the first generation born abroad, Mexican nationality still transmits, but only through sequential registration starting from the Mexican ancestor in the line.'
              },
              {
                id: 'parent-registered',
                text: 'Has the parent between you and that ancestor already documented and registered their own Mexican nationality — for example, holding a Mexican birth certificate (acta de nacimiento) or a recognized nationality record?',
                showIf: { q: 'mexican-ancestor', is: 'yes' },
                failIf: 'no',
                failOutcome: 'depends',
                note: 'A grandchild cannot skip an unregistered foreign-born parent. That parent must register their own Mexican birth record first; only then can the child\u2019s claim be recorded. This is a sequencing requirement, not a bar — but the parent\u2019s registration has to happen first.'
              },
              {
                id: 'records',
                text: 'Can you produce certified proof of the Mexican parent\u2019s nationality (a Mexican birth certificate, nationality certificate, or valid Mexican passport) and your own apostilled or legalized birth record showing parentage?',
                dependsIf: 'no',
                note: 'Consular and civil-registry files turn on certified proof of the parent\u2019s Mexican nationality and the applicant\u2019s apostilled or legalized foreign birth record showing parentage, with valid photo identification for the parties.'
              }
            ]
          }
        ]
      },
      {
        id: 'philippines',
        name: 'Philippines',
        guide: 'philippines.html',
        routes: [
          {
            id: 'ra-9225',
            name: 'Citizenship reacquisition (Republic Act No. 9225)',
            source: 'Philippines guide, "Citizenship reacquisition under Republic Act No. 9225"',
            summary: 'Reacquisition of Philippine citizenship by former natural-born Filipino citizens who lost it by naturalizing abroad, by taking the Oath of Allegiance.',
            openWhy: 'Republic Act No. 9225 lets a natural-born Filipino citizen who lost Philippine citizenship by naturalizing in another country reacquire it by taking the statutory Oath of Allegiance, while retaining the foreign citizenship as a dual citizen. Under Section 4, unmarried children under 18 may acquire derivative citizenship when included in the parent\u2019s petition.',
            questions: [
              {
                id: 'natural-born',
                text: 'Were you yourself a natural-born citizen of the Philippines?',
                failIf: 'no',
                note: 'RA 9225 applies strictly to individuals who were themselves natural-born citizens of the Philippines. It is not a first-time ancestry route: a person who was never a Philippine citizen cannot use it on the strength of a Filipino-born grandparent or distant relative.'
              },
              {
                id: 'lost-by-naturalization',
                text: 'Did you lose Philippine citizenship by becoming a naturalized citizen of another country?',
                dependsIf: 'no',
                note: 'RA 9225 addresses citizenship lost through foreign naturalization. If you never naturalized abroad, you may never have lost Philippine citizenship at all — a different question that a firm or consulate needs to confirm before any filing.'
              },
              {
                id: 'records',
                text: 'Can you document your former natural-born status (for example, a Philippine Statistics Authority birth certificate or a prior Philippine passport) and produce your foreign naturalization certificate?',
                dependsIf: 'no',
                note: 'Reacquisition petitions rest on documentary evidence of prior natural-born Philippine citizenship (such as a PSA birth certificate or prior Philippine passport), the foreign naturalization certificate and valid foreign passport, and marriage or name-change certificates where surnames changed.'
              }
            ]
          }
        ]
      },
      {
        id: 'poland',
        name: 'Poland',
        guide: 'poland.html',
        routes: [
          {
            id: 'descent',
            name: 'Confirmation of citizenship by descent',
            source: 'Poland guide, "Confirmation of Polish citizenship by descent"',
            summary: 'Administrative confirmation that you already hold Polish citizenship by descent, decided by a provincial governor (voivode) under the Act of April 2, 2009 on Polish Citizenship.',
            openWhy: 'Polish statute sets no fixed generational ceiling: grandchildren, great-grandchildren, and further descendants may be confirmed as citizens provided the qualifying ancestor held Polish citizenship under or after the Citizenship Act of January 20, 1920 and every link in the chain remained legally unbroken. Confirmation is recognition of an existing status, not a new grant of nationality.',
            questions: [
              {
                id: 'ancestor-post-1920',
                text: 'Did your Polish ancestor hold Polish citizenship on or after January 31, 1920, under or after the Citizenship Act of January 20, 1920?',
                failIf: 'no',
                note: 'Confirmation requires an ancestor who possessed Polish citizenship on or after January 31, 1920, when the Second Polish Republic\u2019s first unified nationality statute entered into force. Birth within modern Polish borders does not by itself establish citizenship: an ancestor who emigrated before 1920 and never acquired citizenship under the 1920 Act\u2019s rules generally held no Polish nationality to pass down.'
              },
              {
                id: 'loss-events',
                text: 'Did your ancestor, or any parent in the line after them, lose Polish citizenship before the next generation was born — for example, by naturalizing abroad before January 19, 1951, entering foreign military service, or accepting foreign public office without Polish government consent?',
                failIf: 'yes',
                note: 'Under Article 11 of the 1920 Act, voluntary acquisition of foreign citizenship, entry into foreign military service, or acceptance of foreign public office without Polish government consent triggered automatic loss of Polish nationality prior to January 19, 1951, severing the line for all subsequent descendants. Statutory exceptions — most notably the military conscription rule for men of draft age, and date-specific marital transmission rules for women — depend on exact birth and naturalization dates, and naturalizing abroad after January 19, 1951 generally did not cause automatic loss under the 1951 Act.'
              },
              {
                id: 'records',
                text: 'Can you document every generation with civil birth and marriage records, plus Polish archival records and naturalization files or official proof that no naturalization occurred?',
                dependsIf: 'no',
                note: 'The applicant bears the burden of assembling the evidence: Polish state archival holdings or municipal registry extracts, civil birth and marriage certificates connecting each generation, and foreign naturalization files or official non-naturalization certifications. Foreign documents require an apostille or consular legalization and translation into Polish by a sworn translator on the Polish Ministry of Justice register.'
              }
            ]
          }
        ]
      }
    ]
  };

  /* ---------- inquiry-form handoff ---------- */

  /* The inquiry form's route values (assets/form.js COUNTRY_ROUTES).
   * Every checker flow maps to "Descent" except Philippine
   * reacquisition, whose form route value is "Reacquisition". */
  var FORM_ROUTES = {
    'philippines/ra-9225': 'Reacquisition'
  };

  function formRouteFor(countryId, routeId) {
    return FORM_ROUTES[countryId + '/' + routeId] || 'Descent';
  }

  /* Short plain-English labels for each question, used to build the
   * compact answers summary carried in the inquiry link. Keyed by
   * country id / route id / question id. */
  var SHORT_LABELS = {
    'austria/section-58c': {
      'direct-descendant': 'Direct-line descendant of the persecuted person',
      'persecuted': 'Ancestor persecuted by the Nazi regime',
      'residence-departure': 'Ancestor lived in Austria and left by May 15, 1955',
      'ancestor-status': 'Ancestor held Austrian or successor-state citizenship, or was stateless'
    },
    'canada/descent': {
      'canadian-ancestor': 'Canadian citizen ancestor in the direct line',
      'born-before-cutoff': 'Born or adopted outside Canada before Dec 15, 2025',
      'parent-born-in-canada': 'Canadian parent born in Canada',
      'presence-test': 'Parent can document 1,095 days in Canada, or was in Crown service',
      'records': 'Can obtain long-form civil records from the original offices'
    },
    'croatia/article-11': {
      'emigrant': 'Ancestor permanently left Croatia before Oct 8, 1991',
      'lineal-descendant': 'Direct lineal descendant of that emigrant',
      'records': 'Can document every generation with apostilled records'
    },
    'germany/restoration': {
      'persecuted': 'Ancestor persecuted by the Nazi regime, 1933-45',
      'loss': 'Ancestor lost, or was denied, citizenship through that persecution',
      'descendant': 'Descendant of that persecuted ancestor',
      'records': 'Can document the line with German records and certificates'
    },
    'germany/section-5': {
      'born-after-1949': 'Claim runs through a person born after May 23, 1949',
      'category': 'Family matches one of the Section 5 situations',
      'deadline': 'Can file so the declaration arrives by Aug 19, 2031'
    },
    'greece/descent': {
      'descendant': 'Direct descendant of a Greek citizen',
      'municipal-roll': 'Ancestor appears on a Greek municipal roll',
      'chain-recorded': 'Every generation recorded in Greek civil registers, or recordable'
    },
    'ireland/descent-fbr': {
      'parent-born': 'Parent born on the island of Ireland',
      'grandparent-born': 'Grandparent born on the island of Ireland',
      'great-grandparent-born': 'Great-grandparent born on the island of Ireland',
      'parent-registered-first': 'Parent was on the Foreign Births Register before your birth',
      'records': 'Can document every link with long-form civil records'
    },
    'italy/descent': {
      'pre-cutoff-filing': 'Filed, booked, or petitioned by Mar 27, 2025',
      'exclusive-parent-grandparent': 'Parent or grandparent held only Italian citizenship',
      'parent-residence': 'Italian parent lived in Italy 2+ years before your birth',
      'naturalization-break': 'Ancestor naturalized abroad before the next generation was born'
    },
    'lithuania/reinstatement': {
      'pre-1940-citizen': 'Ancestor held Lithuanian citizenship before Jun 15, 1940',
      'within-three-generations': 'Within three generations of that ancestor',
      'archival-proof': 'Pre-1940 citizenship confirmable in Lithuanian archives',
      'dual-exception': 'Ancestor was deported, or left, before Mar 11, 1990 (dual-citizenship exception)'
    },
    'mexico/descent': {
      'parent-national': 'Parent holds or held Mexican nationality',
      'mexican-ancestor': 'Mexican-born grandparent or other direct-line Mexican ancestor',
      'parent-registered': 'Parent already documented their own Mexican nationality',
      'records': 'Can produce certified proof of the parent\u2019s nationality and own birth record'
    },
    'philippines/ra-9225': {
      'natural-born': 'Was a natural-born citizen of the Philippines',
      'lost-by-naturalization': 'Lost Philippine citizenship by naturalizing in another country',
      'records': 'Can document former natural-born status and the naturalization certificate'
    },
    'poland/descent': {
      'ancestor-post-1920': 'Ancestor held Polish citizenship on or after Jan 31, 1920',
      'loss-events': 'Ancestor lost Polish citizenship before the next generation was born',
      'records': 'Can document every generation with civil and archival records'
    }
  };

  function answerLabel(a) {
    return a === 'yes' ? 'Yes' : a === 'no' ? 'No' : 'Not sure';
  }

  /* Compact plain-English summary of the questions actually answered,
   * e.g. "Parent born on the island of Ireland: No; Grandparent born
   * on the island of Ireland: Yes". Capped so the URL stays short. */
  function buildSummaryText(country, route, answers) {
    var labels = SHORT_LABELS[country.id + '/' + route.id] || {};
    var parts = [];
    route.questions.forEach(function (q) {
      if (!isVisible(q, answers)) return;
      var a = answers[q.id];
      if (a !== 'yes' && a !== 'no' && a !== 'unsure') return;
      parts.push((labels[q.id] || q.id) + ': ' + answerLabel(a));
    });
    var text = parts.join('; ');
    while (text.length > 320 && parts.length > 1) {
      parts.pop();
      text = parts.join('; ');
    }
    if (text.length > 320) text = text.slice(0, 317) + '...';
    return text;
  }

  /* ---------- evaluation ---------- */

  function findCountry(id) {
    for (var i = 0; i < DATA.countries.length; i++) {
      if (DATA.countries[i].id === id) return DATA.countries[i];
    }
    return null;
  }

  function findRoute(country, id) {
    for (var i = 0; i < country.routes.length; i++) {
      if (country.routes[i].id === id) return country.routes[i];
    }
    return null;
  }

  function isVisible(q, answers) {
    if (!q.showIf) return true;
    return answers[q.showIf.q] === q.showIf.is;
  }

  /* Walk the route's questions in order against the answers given.
   * Returns one of:
   *   { state: 'pending' }                                  - more answers needed
   *   { state: 'open'|'closed'|'depends', reasons: [...] }  - a result
   */
  function evaluate(route, answers) {
    var dependsReasons = [];
    var groups = {}; // anyOf group -> { yes: bool, unsure: bool }
    var i, q, a;

    for (i = 0; i < route.questions.length; i++) {
      q = route.questions[i];
      if (!isVisible(q, answers)) continue;
      a = answers[q.id];
      if (a !== 'yes' && a !== 'no' && a !== 'unsure') {
        return { state: 'pending' };
      }
      if (q.anyOf) {
        if (!groups[q.anyOf]) groups[q.anyOf] = { yes: false, unsure: false };
        if (a === 'yes') groups[q.anyOf].yes = true;
        if (a === 'unsure') groups[q.anyOf].unsure = true;
      }
      if (q.openIf && a === q.openIf) {
        return { state: 'open', reasons: [q.note, route.openWhy] };
      }
      if (q.failIf && a === q.failIf) {
        if (q.failOutcome === 'depends') {
          return { state: 'depends', reasons: [q.note] };
        }
        return { state: 'closed', reasons: [q.note] };
      }
      if (q.dependsIf && a === q.dependsIf) {
        dependsReasons.push(q.note);
      }
      if (a === 'unsure' && !q.anyOf) {
        dependsReasons.push(q.note);
      }
    }

    if (route.anyGroups) {
      for (var g in route.anyGroups) {
        if (!Object.prototype.hasOwnProperty.call(route.anyGroups, g)) continue;
        var grp = groups[g] || { yes: false, unsure: false };
        if (!grp.yes) {
          if (grp.unsure) {
            return { state: 'depends', reasons: [route.anyGroups[g].note] };
          }
          return { state: 'closed', reasons: [route.anyGroups[g].note] };
        }
      }
    }

    if (dependsReasons.length) {
      return { state: 'depends', reasons: dependsReasons };
    }
    return { state: 'open', reasons: [route.openWhy] };
  }

  /* ---------- rendering ---------- */

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function init() {
    var root = document.getElementById('eligibility-checker');
    if (!root) return;

    var countrySelect = document.getElementById('checker-country');
    var routeWrap = document.getElementById('checker-route-wrap');
    var routeSelect = document.getElementById('checker-route');
    var routeSummary = document.getElementById('checker-route-summary');
    var questionsWrap = document.getElementById('checker-questions');
    var resultWrap = document.getElementById('checker-result');
    var restartBtn = document.getElementById('checker-restart');

    var answers = {};

    DATA.countries.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name;
      countrySelect.appendChild(opt);
    });

    function currentRoute() {
      var country = findCountry(countrySelect.value);
      if (!country) return null;
      return findRoute(country, routeSelect.value);
    }

    function renderRoutes() {
      var country = findCountry(countrySelect.value);
      routeSelect.innerHTML = '';
      answers = {};
      questionsWrap.innerHTML = '';
      resultWrap.innerHTML = '';
      resultWrap.hidden = true;
      restartBtn.hidden = true;
      if (!country) {
        routeWrap.hidden = true;
        routeSummary.textContent = '';
        return;
      }
      country.routes.forEach(function (r) {
        var opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = r.name;
        routeSelect.appendChild(opt);
      });
      routeWrap.hidden = false;
      renderQuestions();
    }

    function renderQuestions() {
      var route = currentRoute();
      questionsWrap.innerHTML = '';
      resultWrap.innerHTML = '';
      resultWrap.hidden = true;
      restartBtn.hidden = true;
      if (!route) {
        routeSummary.textContent = '';
        return;
      }
      routeSummary.textContent = route.summary;

      var shown = 0;
      for (var qi = 0; qi < route.questions.length; qi++) {
        var q = route.questions[qi];
        if (!isVisible(q, answers)) continue;
        shown++;
        var block = el('fieldset', 'checker-question');
        var legend = el('legend', 'checker-question-text', shown + '. ' + q.text);
        block.appendChild(legend);
        ['yes', 'no', 'unsure'].forEach(function (val) {
          var label = el('label', 'checker-answer');
          var input = document.createElement('input');
          input.type = 'radio';
          input.name = 'q-' + q.id;
          input.value = val;
          if (answers[q.id] === val) input.checked = true;
          input.addEventListener('change', function () {
            answers[q.id] = val;
            renderQuestions();
          });
          label.appendChild(input);
          label.appendChild(document.createTextNode(
            val === 'yes' ? ' Yes' : val === 'no' ? ' No' : ' Not sure'
          ));
          block.appendChild(label);
        });
        questionsWrap.appendChild(block);

        /* Progressive disclosure: stop revealing further questions once
         * one is unanswered, or once an answer settles the flow. */
        var a = answers[q.id];
        if (a !== 'yes' && a !== 'no' && a !== 'unsure') break;
        if (q.openIf && a === q.openIf) break;
        if (q.failIf && a === q.failIf) break;
      }

      var result = evaluate(route, answers);
      if (result.state !== 'pending') {
        renderResult(route, result);
      }
    }

    function renderResult(route, result) {
      var country = findCountry(countrySelect.value);
      resultWrap.innerHTML = '';

      var headingText = result.state === 'open'
        ? 'This route looks open to you based on the guide'
        : result.state === 'closed'
          ? 'This route looks closed on these facts'
          : 'It depends on facts a firm needs to check';
      resultWrap.appendChild(el('h3', 'checker-result-heading checker-result-' + result.state, headingText));

      var whyTitle = el('p', 'checker-result-why-title', 'Why:');
      resultWrap.appendChild(whyTitle);
      var list = el('ul', 'checker-result-reasons');
      result.reasons.forEach(function (r) {
        list.appendChild(el('li', null, r));
      });
      resultWrap.appendChild(list);

      var links = el('p', 'checker-result-links');
      var guideLink = document.createElement('a');
      guideLink.href = country.guide;
      guideLink.textContent = 'Read the full ' + country.name + ' guide';
      links.appendChild(guideLink);
      resultWrap.appendChild(links);

      var cta = document.createElement('a');
      cta.className = 'checker-cta';
      /* Carry the visitor's own context to the guide's inquiry form:
       * country slug, the form's route value, the checker's route
       * label, the outcome state, and a compact summary of the
       * answers they gave. assets/form.js reads these parameters and
       * pre-fills the form. If the visitor never clicks, nothing
       * leaves this page. */
      cta.href = country.guide +
        '?from=checker' +
        '&country=' + encodeURIComponent(country.id) +
        '&route=' + encodeURIComponent(formRouteFor(country.id, route.id)) +
        '&route_label=' + encodeURIComponent(route.name) +
        '&outcome=' + encodeURIComponent(result.state) +
        '&summary=' + encodeURIComponent(buildSummaryText(country, route, answers)) +
        '#inquiry';
      cta.textContent = 'Ask about ' + country.name + ' \u2014 send an inquiry';
      resultWrap.appendChild(cta);

      resultWrap.hidden = false;
      restartBtn.hidden = false;
    }

    countrySelect.addEventListener('change', renderRoutes);
    routeSelect.addEventListener('change', function () {
      answers = {};
      renderQuestions();
    });
    restartBtn.addEventListener('click', function () {
      answers = {};
      countrySelect.value = '';
      renderRoutes();
      countrySelect.focus();
    });

    routeWrap.hidden = true;
    resultWrap.hidden = true;
    restartBtn.hidden = true;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      DATA: DATA,
      evaluate: evaluate,
      formRouteFor: formRouteFor,
      buildSummaryText: buildSummaryText
    };
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
