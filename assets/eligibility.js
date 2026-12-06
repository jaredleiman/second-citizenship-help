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
        id: 'australia',
        name: 'Australia',
        guide: 'australia.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (Section 16)',
            source: 'Australia guide, "Citizenship by descent and Form 118"',
            summary: 'Australian citizenship by descent under Section 16 of the Citizenship Act 2007: a person born outside Australia on or after January 26, 1949 whose parent was an Australian citizen at the time of the birth may apply at any age on Form 118, with an added two-year presence condition where the parent was themselves a citizen by descent or under the adoption provisions.',
            openWhy: 'Section 16 of the Australian Citizenship Act 2007 lets a person born outside Australia on or after January 26, 1949 whose parent was an Australian citizen at the time of the birth apply for citizenship by descent at any age, on Form 118 for a fee of AUD 380; citizenship begins when the application is approved and registered. Australia permits dual and multiple citizenship, so no renunciation of another citizenship is required.',
            questions: [
              {
                id: 'parent-citizen-at-birth',
                text: 'Was at least one of your parents an Australian citizen at the time of your birth?',
                failIf: 'no',
                note: 'Section 16(2) tests the parent\u2019s status at the moment of the birth, not at the date of application: a parent who became an Australian citizen only after the birth does not transmit citizenship by descent to that child. A separate limb of Section 16 covers people born outside Australia or New Guinea before January 26, 1949 whose parent was an Australian citizen on January 26, 1949.'
              },
              {
                id: 'parent-by-descent',
                text: 'Was that parent themselves an Australian citizen by descent, or a citizen under the Act\u2019s adoption provisions, at the time of your birth?',
                showIf: { q: 'parent-citizen-at-birth', is: 'yes' },
                note: 'The added Section 16(2)(b) presence condition applies only where the parent held citizenship by descent or under the adoption provisions. A parent who was a citizen in another way \u2014 for example by birth in Australia or by conferral \u2014 transmits descent without it.'
              },
              {
                id: 'parent-two-years',
                text: 'Has that parent been present in Australia, other than as an unlawful non-citizen, for a total of at least two years at any time before the application is made?',
                showIf: { q: 'parent-by-descent', is: 'yes' },
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Section 16(2)(b) conditions a second-generation claim on the parent having spent a total of at least two years present in Australia (the years need not be continuous), and filing without evidence of that presence invites refusal. The condition falls away only where the applicant has never been a national or citizen of any country, so whether that stateless exception applies, or how the parent\u2019s presence can be evidenced, is a fact a firm needs to check.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with your full birth certificate naming your parents and evidence that a parent was an Australian citizen when you were born \u2014 such as the parent\u2019s citizenship or naturalisation certificate, or the parent\u2019s full Australian birth certificate?',
                dependsIf: 'no',
                note: 'The Department of Home Affairs evidence guidance calls for the applicant\u2019s full birth certificate and proof of the parent\u2019s citizenship at the time of the birth. Where the parent was born in Australia on or after August 20, 1986, the file must also show the parent was a citizen at birth, through the grandparent\u2019s citizenship certificate or Australian birth certificate; where a parent\u2019s own status is uncertain, an application for evidence of citizenship on Form 119 (fee AUD 290) can establish it first.'
              }
            ]
          }
        ]
      },
      {
        id: 'belgium',
        name: 'Belgium',
        guide: 'belgium.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent and age-28 retention (Articles 8 and 22)',
            source: 'Belgium guide, "Descent: Article 8 parentage and Article 22 age-28 conservation"',
            summary: 'Belgian citizenship by descent under the Belgian Nationality Code: automatic transmission from a Belgian parent under Article 8 (with a declaration of attribution before age 5 where the parent was also born abroad), and automatic loss at age 28 for born-abroad dual nationals who take no retention step between ages 18 and 28 under Article 22.',
            openWhy: 'Under Article 8 of the Belgian Nationality Code, a child born in Belgium to a Belgian parent, or born abroad to a Belgian parent who was born in Belgium, is Belgian automatically at birth; where the Belgian parent was also born abroad, a declaration of attribution signed before the child\u2019s fifth birthday achieves the same result. Born-abroad dual nationals keep that citizenship past age 28 only by taking one of the Article 22 retention steps between ages 18 and 28. Belgium has permitted full dual nationality since April 28, 2008.',
            questions: [
              {
                id: 'parent-belgian',
                text: 'Was at least one of your parents a Belgian citizen when you were born?',
                note: 'Belgian citizenship by descent is anchored at the parent generation under Article 8. A Belgian grandparent confers nothing directly; what matters is the parent\u2019s own status and, where the parent was born abroad, whether the parent\u2019s own position was secured.'
              },
              {
                id: 'parent-born-in-belgium',
                text: 'Was your Belgian parent born in Belgium, or were you born in Belgium?',
                showIf: { q: 'parent-belgian', is: 'yes' },
                note: 'A child born in Belgium to a Belgian parent, or born abroad to a Belgian parent who was personally born in Belgium, is Belgian automatically at birth under Article 8 — no declaration is needed. The declaration of attribution matters only where the Belgian parent was also born outside Belgium.'
              },
              {
                id: 'attribution-declaration',
                text: 'Did your Belgian parent sign a formal declaration of attribution at a Belgian consulate or Belgian municipality before your fifth birthday?',
                showIf: { q: 'parent-born-in-belgium', is: 'no' },
                failIf: 'no',
                note: 'Where the Belgian parent was also born outside Belgium (after January 1, 1985) and the child is born abroad, automatic transmission stops: the parent must sign a declaration of attribution strictly before the child\u2019s fifth birthday. Once the child reaches age 5 without that declaration, the administrative attribution route disappears.'
              },
              {
                id: 'retention-28-parent',
                text: 'Were you born outside Belgium after January 1, 1967, and do you also hold another citizenship? If so, did you keep Belgian nationality past age 28 — between your 18th and 28th birthdays, did you live mainly in Belgium, work abroad for the Belgian government or a Belgian-law company or association, sign a declaration of retention at a Belgian consulate, or obtain a Belgian passport or eID (the passport/eID step counts only if you had not yet turned 28 on July 12, 2018)? Answer Yes if you were born in Belgium, hold only Belgian citizenship, or are still under 28.',
                showIf: { q: 'parent-born-in-belgium', is: 'yes' },
                openIf: 'yes',
                failIf: 'no',
                note: 'Under Article 22 paragraph 1(5), dual nationals born abroad after January 1, 1967 automatically lose Belgian nationality on their 28th birthday unless they took one of the retention steps between ages 18 and 28. The Law of June 18, 2018 made a Belgian passport or eID obtained in that window a valid retention step, but only for people who had not yet turned 28 on July 12, 2018; anyone who turned 28 before that date without Belgian residence, qualifying Belgian-entity employment, or a conservation declaration lost nationality automatically even if they held a Belgian passport.'
              },
              {
                id: 'retention-28-attribution',
                text: 'Were you born outside Belgium after January 1, 1967, and do you also hold another citizenship? If so, did you keep Belgian nationality past age 28 — between your 18th and 28th birthdays, did you live mainly in Belgium, work abroad for the Belgian government or a Belgian-law company or association, sign a declaration of retention at a Belgian consulate, or obtain a Belgian passport or eID (the passport/eID step counts only if you had not yet turned 28 on July 12, 2018)? Answer Yes if you were born in Belgium, hold only Belgian citizenship, or are still under 28.',
                showIf: { q: 'attribution-declaration', is: 'yes' },
                openIf: 'yes',
                failIf: 'no',
                note: 'Under Article 22 paragraph 1(5), dual nationals born abroad after January 1, 1967 automatically lose Belgian nationality on their 28th birthday unless they took one of the retention steps between ages 18 and 28. The Law of June 18, 2018 made a Belgian passport or eID obtained in that window a valid retention step, but only for people who had not yet turned 28 on July 12, 2018; anyone who turned 28 before that date without Belgian residence, qualifying Belgian-entity employment, or a conservation declaration lost nationality automatically even if they held a Belgian passport.'
              },
              {
                id: 'grandparent-belgian',
                text: 'Was at least one of your grandparents a Belgian citizen?',
                showIf: { q: 'parent-belgian', is: 'no' },
                failIf: 'no',
                note: 'Without a Belgian parent or a Belgian grandparent, the Belgium guide identifies no descent route. Belgium has no grandparent or emigrant-descendant pathway of its own; a grandparent matters only through the parent\u2019s status.'
              },
              {
                id: 'parent-held-at-birth',
                text: 'Did your parent — the child of that Belgian grandparent — hold Belgian citizenship when you were born (including citizenship they held because an attribution declaration was made for them as a child, or because they took their own Article 22 retention steps)?',
                showIf: { q: 'grandparent-belgian', is: 'yes' },
                failIf: 'no',
                note: 'Article 8 transmits citizenship from a parent who held it at the child\u2019s birth. A Belgian grandparent whose own child never held Belgian citizenship — or who lost it at 28 under Article 22 before you were born — passes nothing to you, and the guide identifies no direct grandparent route.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with Belgian civil-registry extracts proving the parent\u2019s nationality and place of birth, and your own birth certificate legalized or apostilled and translated into French, Dutch, or German?',
                showIf: { q: 'parent-held-at-birth', is: 'yes' },
                dependsIf: 'no',
                note: 'Article 8 dossiers rest on Belgian civil-registry extracts proving the parent\u2019s nationality and place of birth, the child\u2019s full foreign birth certificate legalized or apostilled and translated into French, Dutch, or German, and, for retention cases, a passport or eID issued between ages 18 and 28, a consular conservation declaration, or municipal and employment proof.'
              }
            ]
          }
        ]
      },
      {
        id: 'brazil',
        name: 'Brazil',
        guide: 'brazil.html',
        routes: [
          {
            id: 'marriage',
            name: 'Naturalization through marriage or stable union',
            source: 'Brazil guide, "Naturalization through marriage or stable union"',
            summary: 'Ordinary naturalization shortened from four years to one year of indefinite-term residence in Brazil for spouses and stable-union partners of Brazilian citizens.',
            openWhy: 'Under Law No. 13.445/2017, an applicant legally married to, or living in a recognised stable union (união estável) with, a Brazilian citizen — with the couple neither judicially nor de facto separated at the time nationality is granted — needs only one year of indefinite-term residence in Brazil instead of the ordinary four, counted from the date Federal Police records reflect indefinite-term residence status (residência por prazo indeterminado), documented through the National Migratory Registry Card (CRNM). The applicant must also have full civil capacity, clean criminal clearances, and the capacity to communicate in Portuguese; citizens of Portuguese-speaking nations are exempt from language testing and likewise qualify for the one-year reduction.',
            questions: [
              {
                id: 'indefinite-residence',
                text: 'Have you held indefinite-term residence in Brazil for at least one year, as shown in Federal Police records and on your National Migratory Registry Card (CRNM)?',
                failIf: 'no',
                note: 'The one-year spousal clock runs strictly from the date Federal Police records reflect indefinite-term residence status (residência por prazo indeterminado), documented through the CRNM. Time in Brazil on a temporary status does not start it, and marriage alone without that residence year opens nothing.'
              },
              {
                id: 'union-standing',
                text: 'Are you legally married to, or living in a recognised stable union (união estável) with, a Brazilian citizen — and are you neither judicially nor de facto separated?',
                failIf: 'no',
                note: 'The reduction applies when the foreign applicant is legally married to or living in a recognized stable union (uniao estavel) with a Brazilian citizen, and the couple is neither judicially nor de facto separated at the time nationality is granted.'
              },
              {
                id: 'portuguese',
                text: 'Can you communicate in Portuguese, proven by an accepted credential such as the Celpe-Bras exam or an accredited Brazilian higher-education course certificate — or are you a citizen of a Portuguese-speaking nation?',
                dependsIf: 'no',
                note: 'Beyond the residence year, the applicant must prove capacity to communicate in Portuguese through an accepted credential such as the Celpe-Bras exam or an accredited Brazilian higher-education course certificate. Citizens of Portuguese-speaking nations are exempted from language testing.'
              },
              {
                id: 'criminal-record',
                text: 'Can you provide clean criminal clearances from Brazil and from your country of origin?',
                dependsIf: 'no',
                note: 'Spousal naturalization records center on the CRNM card verifying indefinite residence, an up-to-date Brazilian marriage certificate or public deed of stable union, Brazilian and foreign criminal record clearances duly legalized or apostilled and sworn-translated into Portuguese, proof of Portuguese proficiency, and local residence records.'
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
          },
          {
            id: 'marriage',
            name: 'Citizenship through marriage (Article 10)',
            source: 'Croatia guide, "Citizenship through marriage"',
            summary: 'Spousal naturalisation under Article 10 for a foreign spouse who holds approved permanent residence in Croatia and lives in the country.',
            openWhy: 'Under Article 10 of the Croatian Citizenship Act, a foreign spouse who has secured approved permanent residence in the Republic of Croatia and physically lives in the country qualifies for naturalisation with meaningful relief from standard naturalisation: exemption from the eight-year continuous residence requirement, exemption from releasing foreign nationality, and exemption from the Croatian language and culture examination — while still facing clean legal-standing and constitutional-order checks.',
            questions: [
              {
                id: 'permanent-residence',
                text: 'Have you secured approved permanent residence in Croatia, and do you physically live in Croatia?',
                failIf: 'no',
                note: 'Marriage to a Croatian citizen does not grant citizenship automatically and does not permit naturalisation from outside Croatia. A foreign spouse qualifies under Article 10 only after securing approved permanent residence in the Republic of Croatia and physically living in the country.'
              },
              {
                id: 'marriage-registered',
                text: 'Is your marriage officially registered in Croatia, and can you document your spouse\u2019s Croatian citizenship?',
                dependsIf: 'no',
                note: 'Key records for an Article 10 filing include the official marriage certificate registered in Croatia, proof of the spouse\u2019s Croatian citizenship, permanent residence approval and local address registration inside Croatia, criminal clearances, and identity documents.'
              },
              {
                id: 'legal-standing',
                text: 'Can you clear the clean legal-standing and constitutional-order checks that Article 10 still applies?',
                dependsIf: 'no',
                note: 'Article 10 exempts the spouse from the eight-year residence requirement, from releasing foreign nationality, and from the Croatian language and culture examination, while still facing clean legal-standing and constitutional-order checks.'
              }
            ]
          }
        ]
      },
      {
        id: 'ecuador',
        name: 'Ecuador',
        guide: 'ecuador.html',
        routes: [
          {
            id: 'marriage',
            name: 'Naturalization through marriage or de facto union',
            source: 'Ecuador guide, "Naturalization by marriage or de facto union"',
            summary: 'Ecuadorian nationality by marriage or registered de facto union under the Organic Law of Human Mobility: two years from the marriage or union inscription, principal domicile in Ecuador, and a valid regular residence status.',
            openWhy: 'Under the Organic Law of Human Mobility (LOMH), administered by the Cancilleria, a foreign national married to an Ecuadorian citizen, or joined in a legally registered de facto union (union de hecho), may petition for Ecuadorian nationality once at least two years have elapsed since the marriage ceremony or the civil-registry inscription of the union \u2014 provided the couple\u2019s principal domicile is inside Ecuador and the foreign spouse holds a valid regular migratory status at filing. The process includes formal document vetting and a personal interview with the Cancilleria, and Ecuadorian nationality is never forfeited by acquiring another nationality.',
            questions: [
              {
                id: 'two-years',
                text: 'Have at least two years passed since your marriage to an Ecuadorian citizen, or since the civil-registry inscription of your registered de facto union (union de hecho) with an Ecuadorian citizen?',
                failIf: 'no',
                note: 'The LOMH two-year span runs from the marriage ceremony or the civil-registry inscription of the union de hecho. Marriage to an Ecuadorian citizen alone, before that span elapses, confers nothing, and naturalization cannot be claimed from overseas.'
              },
              {
                id: 'domicile-ecuador',
                text: 'Is your principal domicile \u2014 yours and your spouse\u2019s \u2014 inside Ecuador?',
                failIf: 'no',
                note: 'Marriage to an Ecuadorian citizen does not confer naturalization from overseas. The couple must maintain their principal domicile inside Ecuador.'
              },
              {
                id: 'regular-status',
                text: 'Do you hold a valid regular migratory status under the LOMH \u2014 not a temporary visitor stay, and not an asylum or international-protection-seeker category?',
                failIf: 'no',
                note: 'The foreign applicant must hold a valid regular residence category under the LOMH at filing. Temporary visitor stays and asylum or international-protection-seeker categories are expressly excluded from eligibility.'
              },
              {
                id: 'interview-records',
                text: 'Can you complete the Cancilleria\u2019s formal document vetting and personal interview, with a dossier of an updated Ecuadorian marriage certificate or registered union record, proof of your residence status and domicile, apostilled and translated foreign birth certificates, clean criminal clearances, and identity documents for both spouses?',
                dependsIf: 'no',
                note: 'Applicants complete formal document vetting and a personal interview conducted by the Cancilleria; once the administrative naturalization act issues, registration for an Ecuadorian cedula with the Civil Registry is mandatory. Dossiers depend on the updated marriage or union record showing two years elapsed, residence and domicile proof, apostilled and translated birth certificates, clean criminal clearances, and identity documents for both spouses.'
              }
            ]
          }
        ]
      },
      {
        id: 'finland',
        name: 'Finland',
        guide: 'finland.html',
        routes: [
          {
            id: 'descent',
            name: 'Descent, age-22 retention, and former-citizen declaration (Sections 9, 34, and 29)',
            source: 'Finland guide, "Descent: Section 9 parentage, Section 34 age-22 retention, and Section 29 scope"',
            summary: 'Finnish citizenship by descent under Kansalaisuuslaki 359/2003: transmission confined to the parent generation under Section 9, automatic loss at age 22 for born-abroad dual citizens without a sufficient connection under Section 34, and reacquisition by declaration under Section 29 for former Finnish citizens only. Adult grandchildren have no direct citizenship route; a separate Migri descendant residence permit exists instead.',
            openWhy: 'Finland\u2019s Nationality Act (Kansalaisuuslaki 359/2003) confines citizenship by descent to the parent generation under Section 9, keeps born-abroad dual citizens past age 22 only where the Section 34 sufficient connection is maintained, and lets former Finnish citizens reacquire citizenship by Section 29 declaration (form KAN_7, with no residence in Finland required). Finland has accepted dual citizenship since June 1, 2003. For descendants beyond the parent generation, the route the guide identifies is Migri\u2019s descendant residence permit, which carries unrestricted work rights in Finland and feeds into naturalisation (eight years, or five with Finnish or Swedish language skills).',
            questions: [
              {
                id: 'parent-finnish',
                text: 'Was at least one of your parents a Finnish citizen when you were born?',
                note: 'Section 9 transmits Finnish citizenship from a parent only. Transmission is automatic where the mother is Finnish, or where the Finnish father was married to the mother at birth; a child born abroad out of wedlock to a Finnish father and a foreign mother on or after June 1, 2003 is not a citizen automatically — paternity must be legally confirmed and a citizenship declaration filed with Migri (a full application for births before June 1, 2003). There is no direct descent route from a grandparent.'
              },
              {
                id: 'retention-kept',
                text: 'Were you born outside Finland, and do you also hold another citizenship? If so, did you keep your Finnish citizenship past age 22 — seven years living in Finland or another Nordic country before turning 22, or one of the steps taken between ages 18 and 21 (obtaining a Finnish passport or identity card, completing Finnish military or non-military service, or filing a written retention notice with DVV or a Finnish mission)? Answer Yes if you were born in Finland, hold only Finnish citizenship, or are still under 22.',
                showIf: { q: 'parent-finnish', is: 'yes' },
                openIf: 'yes',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Under Section 34, a dual citizen born abroad loses Finnish citizenship automatically at age 22 without a sufficient connection: seven years of residence in Finland or another Nordic country before 22, or an affirmative step between ages 18 and 21 (a Finnish passport or identity card, Finnish military or non-military service, or a written retention notice to DVV or a Finnish diplomatic mission). Losing citizenship at 22 makes you a former Finnish citizen, and former citizens can reacquire by Section 29 declaration — a firm needs to confirm your status and which filing applies.'
              },
              {
                id: 'former-citizen',
                text: 'Did you personally hold Finnish citizenship at some point in the past — for example, you were born Finnish and later lost it?',
                showIf: { q: 'parent-finnish', is: 'no' },
                openIf: 'yes',
                note: 'Section 29 reacquisition is reserved strictly for people who personally held Finnish citizenship before, including those who lost it at age 22 under Section 34. They file declaration form KAN_7 through Enter Finland or a Finnish mission, with in-person identity verification and no residence in Finland required; since December 17, 2025, declarations undergo Supo and NBI national-security screening. Minor children under 18 in the former citizen\u2019s custody may join as co-applicants, but Section 29 never reaches adult children or grandchildren.'
              },
              {
                id: 'grandparent-finnish',
                text: 'Was at least one of your grandparents a Finnish citizen by birth?',
                showIf: { q: 'former-citizen', is: 'no' },
                failIf: 'no',
                note: 'Without a Finnish parent and without former Finnish citizenship of your own, a Finnish grandparent is the only remaining connection the guide addresses — and it supports a residence permit, not citizenship. With no Finnish grandparent either, the guide identifies no route.'
              },
              {
                id: 'residence-permit',
                text: 'Would you consider moving to Finland under Migri\u2019s descendant residence permit — a paper-filed permit for descendants of a Finnish citizen by birth, with unrestricted work rights in Finland and a path to naturalisation later (eight years, or five with Finnish or Swedish language skills)?',
                showIf: { q: 'grandparent-finnish', is: 'yes' },
                failIf: 'no',
                note: 'This is a residence permit, not citizenship. Finland grants no direct citizenship by descent to adult grandchildren, and Section 29 declarations are reserved for former Finnish citizens themselves. Migri\u2019s separate descendant residence permit — for a descendant of a Finnish citizen by birth (parent or grandparent) or of a former Finnish citizen — is the only descendant route the guide identifies; it provides unrestricted work rights and feeds into naturalisation under the residence rules in force since October 1, 2024.'
              }
            ]
          }
        ]
      },
      {
        id: 'france',
        name: 'France',
        guide: 'france.html',
        routes: [
          {
            id: 'descent-cnf',
            name: 'Nationality by filiation (proof through a CNF)',
            source: 'France guide, "Nationality by filiation and proof through a CNF"',
            summary: 'French nationality transmitted by filiation from a French parent, proved for adults born abroad through a certificat de nationalité française (CNF) — subject to the Article 30-3 fifty-year non-use bar.',
            openWhy: 'Under Article 18 of the French Civil Code, a child is French at birth whenever at least one parent held French nationality on the date of birth, and French law sets no fixed generational limit on filiation itself, so long as each link in the chain remained legally French when the next child was born. Adults born abroad prove that status through a certificat de nationalité française (CNF) issued by the clerk of the competent judicial court. France permits multiple nationalities.',
            questions: [
              {
                id: 'parent-french',
                text: 'Did at least one of your parents hold French nationality on the date of your birth, with your legal parentage (filiation) established during your minority?',
                openIf: 'yes',
                note: 'Under Article 18 of the Civil Code, a child is French at birth whenever at least one parent holds French nationality on the date of birth, provided legal parentage (filiation) is validly established during the child\u2019s minority. An adult born abroad proves that status with a certificat de nationalité française (CNF); consulates rarely issue a first French passport purely on an ancestor\u2019s civil birth extract.'
              },
              {
                id: 'direct-line',
                text: 'Do you have a French ancestor in your direct line — a grandparent or earlier ancestor — from whom French nationality could have passed down, generation by generation, to you?',
                showIf: { q: 'parent-french', is: 'no' },
                failIf: 'no',
                note: 'Filiation itself has no fixed numerical generation limit, but nationality must have passed across every generation: each link in the chain must have remained legally French when the next child was born. Without a French ancestor in the direct line, there is no status for a CNF to attest.'
              },
              {
                id: 'fifty-years',
                text: 'Has your family lived continuously outside France for more than fifty years?',
                showIf: { q: 'direct-line', is: 'yes' },
                note: 'Article 30-3 of the Civil Code is engaged where the French ascendants have resided continuously outside France for over fifty years. Within that period the fifty-year bar does not apply, though the chain still has to be proved link by link before a CNF can issue.'
              },
              {
                id: 'possession-detat',
                text: 'During that time, did you, or the parent who would transmit nationality to you, show possession d\u2019état de Français — for example, holding a French passport or national identity card, or being actively registered at a French consulate?',
                showIf: { q: 'fifty-years', is: 'yes' },
                failIf: 'no',
                note: 'Where the French ascendants have resided continuously outside France for over fifty years, a descendant may not prove French nationality by filiation unless either the claimant or the parent capable of transmitting nationality demonstrated possession d\u2019état de Français during that half-century, such as holding a French passport, national identity card, or active consular registration. Without it, Article 30-3 bars proof of filiation altogether, and courts may record loss by desuetude under Article 23-6.'
              },
              {
                id: 'records',
                text: 'Can you document the chain with full French civil status extracts, proof of the transmitting parent\u2019s French nationality, and legalized foreign birth and marriage records for each generation?',
                dependsIf: 'no',
                note: 'CNF files rest on full French civil status extracts, proof of the transmitting parent\u2019s French nationality, historical consular or identity records establishing possession d\u2019état where relevant, and legalized foreign vital records. The CNF does not create citizenship; it formally attests that the holder already possesses French nationality.'
              }
            ]
          },
          {
            id: 'marriage',
            name: 'Acquisition of nationality by marriage (Article 21-2)',
            source: 'France guide, "Acquisition of French nationality by marriage"',
            summary: 'Acquisition of French nationality by declaration for the foreign spouse of a French citizen, after four or five years of marriage, fileable from France or from abroad.',
            openWhy: 'Article 21-2 of the Civil Code enables a foreign spouse of a French citizen to acquire nationality by declaration rather than discretionary naturalisation, and France allows eligible spouses to file either from inside France or from abroad. The standard waiting period is four years from the date of marriage, extended to five years where the residence or consular-registration conditions are not met, assuming an uninterrupted affective and material community of life (communauté de vie) and that the French spouse kept French nationality throughout. Foreign marriages must be transcribed into French civil status registers before declaration, and since January 1, 2026, spouses must prove B2-level French in both spoken and written form.',
            questions: [
              {
                id: 'married-four-years',
                text: 'Have you been married to your French-citizen spouse for at least four years?',
                failIf: 'no',
                note: 'The standard waiting period under Article 21-2 is four years from the date of marriage, assuming an uninterrupted affective and material community of life (communauté de vie) and confirming that the French spouse kept French nationality throughout.'
              },
              {
                id: 'married-five-years',
                text: 'Have you been married for at least five years?',
                note: 'The required period extends to five years of marriage if the foreign spouse has not lived legally and continuously in France for at least three years since the wedding, unless the couple resided abroad and the French spouse remained continuously inscribed on the consular register of French citizens abroad during that period. Five full years of marriage satisfies the duration test either way.'
              },
              {
                id: 'residence-or-consular',
                text: 'Since the wedding, have you lived legally and continuously in France for at least three years — or, if you lived abroad, did your French spouse remain continuously inscribed on the consular register of French citizens abroad during that period?',
                showIf: { q: 'married-five-years', is: 'no' },
                failIf: 'no',
                note: 'Where the marriage is under five years old, the four-year track depends on at least three years of legal, continuous residence in France since the wedding, or on the French spouse\u2019s continuous inscription on the consular register of French citizens abroad while the couple resided abroad. Without one of those, the five-year period applies instead.'
              },
              {
                id: 'community-of-life',
                text: 'Has your community of life with your spouse — affective and material — been uninterrupted since the marriage, and has your spouse kept French nationality throughout?',
                failIf: 'no',
                note: 'Article 21-2 assumes an uninterrupted affective and material community of life (communauté de vie) and confirmation that the French spouse kept French nationality throughout the marriage.'
              },
              {
                id: 'transcription-b2',
                text: 'Has your marriage been transcribed into the French civil status registers, and can you prove B2-level French in both spoken and written form?',
                dependsIf: 'no',
                note: 'Foreign marriages must be transcribed into French civil status registers before declaration. Since January 1, 2026, spouses must also prove B2-level French in both spoken and written form. Required records include the French-transcribed marriage extract, proof of the spouse\u2019s French nationality, joint residential and financial evidence of shared life, consular registration confirmation where living abroad, B2 language certification, and police clearances.'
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
          },
          {
            id: 'marriage',
            name: 'Facilitated naturalization for spouses (Section 9 StAG)',
            source: 'Germany guide, "Facilitated naturalization for spouses"',
            summary: 'Shortened naturalisation for the foreign spouse or registered civil partner of a German citizen: three years of lawful residence in Germany and two years of marriage.',
            openWhy: 'Under Section 9 StAG, the foreign spouse or registered civil partner of a German citizen qualifies for shortened naturalization after three years of lawful habitual residence in Germany and two years of marriage or partnership. Applicants must also meet the Section 10(1) StAG benchmarks: B1 German language proficiency, passing the civic naturalization exam, affirming the Basic Law, a clean criminal history, and independent household support without welfare benefits.',
            questions: [
              {
                id: 'residence-three-years',
                text: 'Have you lived lawfully and habitually in Germany for at least three years?',
                failIf: 'no',
                note: 'Marriage to a German citizen confers no automatic citizenship and requires living in Germany. Section 9 StAG shortens naturalisation for a spouse only after three years of lawful habitual residence in Germany.'
              },
              {
                id: 'married-two-years',
                text: 'Have you been married to, or in a registered civil partnership with, your German spouse for at least two years?',
                failIf: 'no',
                note: 'Section 9 StAG requires two years of marriage or registered partnership alongside the three years of lawful habitual residence in Germany.'
              },
              {
                id: 'b1-civic',
                text: 'Can you meet the language and civics benchmarks — B1 German and passing the civic naturalization exam — and affirm the Basic Law?',
                dependsIf: 'no',
                note: 'Applicants must meet the Section 10(1) StAG benchmarks: B1 German language proficiency, passing the civic naturalization exam, and affirming the Basic Law. Required documentation spans residence registration, civil marriage records, language and civics certificates, and proof of household income.'
              },
              {
                id: 'self-support',
                text: 'Can you support your household independently, without welfare benefits, and show a clean criminal history?',
                dependsIf: 'no',
                note: 'Section 10(1) StAG benchmarks carried into Section 9 include a clean criminal history and independent household support without welfare benefits.'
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
          },
          {
            id: 'marriage',
            name: 'Naturalisation through marriage',
            source: 'Greece guide, "Naturalisation through marriage"',
            summary: 'Residency-based naturalisation for spouses of Greek citizens living in Greece: a shortened three-year residence period with a common child, otherwise the standard seven years.',
            openWhy: 'Under the Greek Nationality Code, marriage interacts with Greece\u2019s residency naturalisation rules: a foreign spouse residing permanently and legally in Greece qualifies for a shortened three-year residence period only when the couple has a common child together; where there is no common child, the standard seven-year continuous legal residence period applies. In either case, the marriage must be transcribed in the Greek Special Civil Registry, and the applicant must hold an eligible residence permit, pass national examinations in Greek language (B1 level) and Greek history and civic institutions, show economic and tax integration, and clear criminal record checks.',
            questions: [
              {
                id: 'resident-greece',
                text: 'Do you live permanently and legally in Greece, holding an eligible residence permit?',
                failIf: 'no',
                note: 'Marriage to a Greek citizen never grants citizenship automatically, and Greek law does not allow foreign spouses residing abroad to naturalise through marriage. The spousal track is residency naturalisation inside Greece under the Greek Nationality Code.'
              },
              {
                id: 'common-child',
                text: 'Do you and your Greek spouse have a common child together?',
                note: 'A foreign spouse residing permanently and legally in Greece qualifies for a shortened three-year residence period only when the couple has a common child together. Where a married couple has no common child, the foreign spouse remains subject to the standard seven-year continuous legal residence period.'
              },
              {
                id: 'residence-three-years',
                text: 'Have you completed three years of legal residence in Greece?',
                showIf: { q: 'common-child', is: 'yes' },
                failIf: 'no',
                note: 'With a common child, the shortened qualifying period is three years of permanent, legal residence in Greece.'
              },
              {
                id: 'residence-seven-years',
                text: 'Have you completed seven years of continuous legal residence in Greece?',
                showIf: { q: 'common-child', is: 'no' },
                failIf: 'no',
                note: 'Without a common child, the foreign spouse remains subject to the standard seven-year continuous legal residence period.'
              },
              {
                id: 'exams-transcription',
                text: 'Has your marriage been transcribed in the Greek Special Civil Registry, and can you pass the national examinations in Greek language (B1) and Greek history and civic institutions, with economic and tax integration shown?',
                dependsIf: 'no',
                note: 'In either case, the marriage must be transcribed in the Greek Special Civil Registry, and the applicant must hold an eligible residence permit, pass national examinations in Greek language (B1 level) and Greek history and civic institutions, show economic and tax integration, and clear criminal record checks.'
              }
            ]
          }
        ]
      },
      {
        id: 'hungary',
        name: 'Hungary',
        guide: 'hungary.html',
        routes: [
          {
            id: 'simplified-naturalisation',
            name: 'Simplified naturalisation by descent',
            source: 'Hungary guide, "Citizenship by descent: simplified naturalisation and verification"',
            summary: 'Simplified naturalisation for descendants of Hungarian citizens: no residence in Hungary and no generational cap, but a non-negotiable spoken Hungarian interview and a handwritten Hungarian biography. A separate verification track confirms citizenship already held by birth, with no language interview.',
            openWhy: 'Simplified naturalisation under Act LV of 1993 (as amended in 2010) lets a non-citizen who documents descent from an ancestor who held Hungarian citizenship naturalise without residing in Hungary and without a fixed generational limit, provided the applicant can converse in Hungarian at interview and submit a handwritten Hungarian biography. Where citizenship already passed by birth through an unbroken chain, verification of Hungarian citizenship (állampolgárság megállapítása) confirms it instead, and no language interview applies. Hungary allows dual and multiple citizenship.',
            questions: [
              {
                id: 'hungarian-ancestor',
                text: 'Do you have an ancestor who held Hungarian citizenship — including an ancestor born in territory that belonged to the Kingdom of Hungary before the post-World War I border changes?',
                failIf: 'no',
                note: 'Simplified naturalisation applies to non-citizens who can document descent from an ancestor who held Hungarian citizenship, including ancestors born in territories that belonged to the Kingdom of Hungary prior to post-World War I border changes, or who credibly establish Hungarian origin. Without such an ancestor the ancestry tracks do not open; regular naturalisation is a separate route requiring eight years of continuous registered residence in Hungary.'
              },
              {
                id: 'unbroken-chain',
                text: 'Might you already be a Hungarian citizen by birth — through a Hungarian parent or grandparent whose citizenship passed to each generation without lapsing under the historical loss rules?',
                note: 'Verification of Hungarian citizenship confirms nationality already held from birth through an unbroken legal chain from a Hungarian parent or grandparent, and because it confirms preexisting nationality rather than granting naturalisation, no Hungarian language interview applies to verification cases. Whether a family line remained unbroken depends on the historical nationality rules in force at each generation\u2019s emigration, marriage, and birth dates — historical departures and pre-1957 marriage laws often break the chain.'
              },
              {
                id: 'spoken-hungarian',
                text: 'Can you hold a genuine, unscripted two-way conversation in Hungarian with a consular officer about your life and family history, and write a short autobiographical statement (önéletrajz) by hand in Hungarian?',
                showIf: { q: 'unbroken-chain', is: 'no' },
                failIf: 'no',
                note: 'The language screen in simplified naturalisation is non-negotiable: consular officials conduct a two-way conversation in Hungarian about the applicant\u2019s life and family history and require a handwritten autobiographical statement composed in Hungarian. Formal academic language certificates are not required, but an applicant who cannot hold an unscripted exchange in Hungarian will not clear intake — and where the citizenship chain was broken, simplified naturalisation is the sole ancestry path, so this gate decides the case.'
              },
              {
                id: 'records',
                text: 'Can you document every generation with civil or church birth, marriage, and death records, archival extracts showing the ancestor\u2019s Hungarian status, and official translations into Hungarian?',
                dependsIf: 'no',
                note: 'Both tracks rest on historical church or civil birth, marriage, and death records for each generation, archival registry extracts showing the ancestor\u2019s Hungarian status, official translations into Hungarian, and clean criminal record standing. Records for ancestors from pre-1920 Kingdom of Hungary territories are often stored in archives in present-day Slovakia, Romania, Serbia, Ukraine, or Croatia, and incomplete vital records or mismatched spellings stall verification of the ancestral link.'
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
          },
          {
            id: 'marriage',
            name: 'Naturalisation through marriage or civil partnership',
            source: 'Ireland guide, "Naturalisation through marriage or civil partnership"',
            summary: 'A shortened naturalisation track for spouses and civil partners of Irish citizens who reside on the island of Ireland: three years of marriage and three years of reckonable residence.',
            openWhy: 'The Irish Nationality and Citizenship Act 1956 provides a shortened naturalisation track for spouses and civil partners of Irish citizens who reside on the island of Ireland: at least three years of marriage or civil partnership, cohabitation as a couple, and three years of reckonable residence on the island of Ireland (which uniquely includes residence in Northern Ireland as well as the Republic of Ireland) within the five years preceding the application, with the final twelve months immediately before applying spent in continuous residence on the island. Applicants must also intend to continue residing on the island and satisfy good character requirements.',
            questions: [
              {
                id: 'residence-island',
                text: 'Have you built up three years of reckonable residence on the island of Ireland (the Republic or Northern Ireland) within the five years before applying, including the final twelve months continuously?',
                failIf: 'no',
                note: 'Being married to an Irish citizen does not confer citizenship automatically and does not open a consular naturalisation track from abroad. The statutory test requires three years of reckonable residence on the island of Ireland within the five years preceding the application, and within that total the final twelve months immediately before applying must be continuous residence on the island of Ireland.'
              },
              {
                id: 'married-three-years',
                text: 'Have you been married to, or in a recognised civil partnership with, your Irish-citizen spouse for at least three years, living together as a couple?',
                failIf: 'no',
                note: 'The statutory test requires at least three years of marriage or civil partnership and cohabitation as a couple, alongside the residence test.'
              },
              {
                id: 'intention-character',
                text: 'Do you intend to continue residing on the island of Ireland, and can you satisfy the good character requirements?',
                dependsIf: 'no',
                note: 'Applicants must intend to continue residing on the island and satisfy good character requirements. Supporting records consist of the civil marriage or civil partnership certificate, proof of the spouse\u2019s Irish citizenship, documentary proof of living together, residence permissions and day-count evidence across the qualifying years, and police and tax compliance records.'
              }
            ]
          }
        ]
      },
      {
        id: 'israel',
        name: 'Israel',
        guide: 'israel.html',
        routes: [
          {
            id: 'marriage',
            name: 'Status for spouses of Israeli citizens (Gradual Process)',
            source: 'Israel guide, "Status for spouses of Israeli citizens (Gradual Process)"',
            summary: 'PIBA\u2019s multi-year Gradual Process (Halich Medorag) for a foreign spouse of an Israeli citizen who does not independently qualify under the Law of Return: advance entry clearance, a preliminary B/1 stage, then four years on an A/5 temporary residence permit with the couple\u2019s center of life in Israel.',
            openWhy: 'When a foreign national marries an Israeli citizen and does not independently qualify under the Law of Return, the route is the Population and Immigration Authority\u2019s Gradual Process (Halich Medorag), applied for inside Israel with advance entry clearance obtained before the foreign spouse travels. For legally married couples it generally spans about four and a half years once approved: a preliminary stage of around six months on a B/1 work visa (which does not count toward the core clock), then four years on an A/5 temporary residence visa carrying an Israeli identity number, work authorization, and national health coverage. On satisfying the presence rules \u2014 residing in Israel for at least three of the four A/5 years, with the final two years continuous \u2014 the foreign spouse may opt for Israeli citizenship or permanent residence.',
            questions: [
              {
                id: 'law-of-return',
                text: 'Do you independently qualify under the Law of Return \u2014 for example, as a Jew, a child or grandchild of a Jew, or the spouse of one of those?',
                failIf: 'yes',
                failOutcome: 'depends',
                note: 'The Gradual Process is the route for a foreign spouse of an Israeli citizen who does not independently qualify under the Law of Return. Section 4A extends oleh rights to a child of a Jew, a grandchild of a Jew, the spouse of a Jew, and the spouses of children and grandchildren of a Jew, excluding anyone who was a Jew and voluntarily changed their religion. If that describes you, the Law of Return is the primary route and eligibility is assessed by the Jewish Agency or Nativ and finalized by the Israeli authorities \u2014 a firm needs to identify which track applies.'
              },
              {
                id: 'legally-married',
                text: 'Are you legally married to an Israeli citizen?',
                failIf: 'no',
                note: 'The Gradual Process described in the guide is for legally married couples. Marriage to an Israeli citizen never grants immediate or automatic citizenship, and the process cannot be completed from abroad as a quick consular filing.'
              },
              {
                id: 'entry-center-of-life',
                text: 'Can you obtain advance entry clearance and carry out the process inside Israel, keeping your center of life (merkaz hayim) in Israel throughout \u2014 an initial preliminary stage of around six months on a B/1 work visa, followed by four years on an A/5 temporary residence permit?',
                failIf: 'no',
                note: 'Advance entry clearance is required before a foreign spouse travels to Israel to begin the track, and the couple applies inside Israel through PIBA. The preliminary B/1 stage does not count toward the core four-year A/5 residency clock, and throughout those years PIBA verifies that the couple maintains its center of life inside Israel.'
              },
              {
                id: 'presence',
                text: 'Can you meet the physical presence rules: residing in Israel for at least three of the four A/5 years, with the final two years continuous?',
                dependsIf: 'no',
                note: 'Citizenship or permanent residence at the end of the Gradual Process turns on satisfying those presence rules across the four A/5 years.'
              },
              {
                id: 'genuine-marriage-records',
                text: 'Can you document a genuine, ongoing shared life in Israel \u2014 apostilled foreign birth, marriage, and prior single-status or divorce records translated into Hebrew, police clearances, leases, utility statements, joint bank records, correspondence, and personal affidavits \u2014 and go through PIBA\u2019s joint and separate interviews and periodic audits?',
                dependsIf: 'no',
                note: 'Throughout the A/5 years PIBA conducts joint and separate interviews and periodic audits verifying that the marriage is genuine and that the couple\u2019s center of life remains in Israel; the supporting record categories in the question are the guide\u2019s evidence list for that verification.'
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
          },
          {
            id: 'marriage',
            name: 'Citizenship by marriage (iure matrimonii)',
            source: 'Italy guide, "Citizenship by marriage (iure matrimonii)"',
            summary: 'Citizenship by marriage under Article 5 of Law 91/1992: three years of marriage abroad or two years of legal residence in Italy, halved where the couple has minor children.',
            openWhy: 'Article 5 of Law 91/1992 allows the foreign spouse of an Italian citizen to apply after three years of marriage when living abroad, or two years of legal residence in Italy after marrying; both periods drop by half (to eighteen months abroad or one year in Italy) if the couple has minor children together. The marriage must remain legally intact without separation until the decree issues, and statutory conditions include certified B1 Italian language proficiency, clean criminal clearances, transcription of the foreign marriage into an Italian municipality\u2019s civil register, and, for couples residing abroad, a current AIRE registration for the Italian spouse.',
            questions: [
              {
                id: 'duration',
                text: 'Have you been married to your Italian-citizen spouse for at least three years while living abroad, or lived legally in Italy for at least two years after the marriage — or half those periods (eighteen months abroad, one year in Italy) if you have minor children together?',
                failIf: 'no',
                note: 'Article 5 allows the foreign spouse to apply after three years of marriage when living abroad, or two years of legal residence in Italy after marrying. Both periods drop by half (to eighteen months abroad or one year in Italy) if the couple has minor children together.'
              },
              {
                id: 'marriage-intact',
                text: 'Is your marriage still legally intact, with no separation, and expected to remain so until the citizenship decree is issued?',
                failIf: 'no',
                note: 'The marriage must remain legally intact without separation until the decree issues.'
              },
              {
                id: 'b1-italian',
                text: 'Can you prove certified B1 Italian language proficiency?',
                dependsIf: 'no',
                note: 'Statutory conditions for citizenship by marriage include certified B1 Italian language proficiency.'
              },
              {
                id: 'transcription-aire',
                text: 'Has your foreign marriage been transcribed into an Italian municipality\u2019s civil register — and, if you live abroad, is your Italian spouse\u2019s AIRE registration current?',
                dependsIf: 'no',
                note: 'Statutory conditions include transcription of the foreign marriage into an Italian municipality\u2019s civil register. Couples residing abroad must also keep the Italian spouse\u2019s AIRE registration current.'
              },
              {
                id: 'criminal-record',
                text: 'Can you provide clean criminal clearances from your country of origin and every country where you have resided since age fourteen?',
                dependsIf: 'no',
                note: 'Statutory conditions include clean criminal clearances from countries of origin and residence since age fourteen.'
              }
            ]
          }
        ]
      },
      {
        id: 'jamaica',
        name: 'Jamaica',
        guide: 'jamaica.html',
        routes: [
          {
            id: 'marriage',
            name: 'Registration as a citizen by marriage (Form R1)',
            source: 'Jamaica guide, "Registration as a citizen by marriage"',
            summary: 'Registration as a Jamaican citizen by marriage on Form R1 through PICA, for husbands and wives of Jamaican citizens: no minimum marriage duration and no prior residence in Jamaica stated, with published fees of JMD $50,000 filed locally or USD $300 filed overseas.',
            openWhy: 'Marriage to a Jamaican citizen makes a spouse eligible to apply for registration as a citizen by marriage \u2014 it does not confer citizenship automatically on the wedding date. Since the 1993 gender-equal constitutional amendment, both husbands and wives petition on Form R1, submitted in duplicate either directly at PICA offices in Jamaica or through a Jamaican diplomatic or consular post abroad; no prior residence in Jamaica is required, and Jamaica permits dual citizenship. Published fees are JMD $50,000 when lodged locally at PICA or USD $300 when filed overseas through Jamaican embassies and consulates in the United States.',
            questions: [
              {
                id: 'spouse-jamaican',
                text: 'Are you married to a Jamaican citizen?',
                failIf: 'no',
                note: 'Registration by marriage is open to the husband or wife of a Jamaican citizen, and the guide states no minimum length of marriage for Form R1. Marriage alone confers eligibility to apply, not citizenship itself.'
              },
              {
                id: 'police-record',
                text: 'Can you obtain a police clearance from your country of residence issued within the last six months?',
                dependsIf: 'no',
                note: 'The Form R1 dossier requires a recent police clearance issued within the preceding six months from the applicant\u2019s country of residence; an older record does not meet the stated requirement.'
              },
              {
                id: 'dossier',
                text: 'Can you assemble the full Form R1 dossier: the application in duplicate, an original or certified marriage certificate, original birth certificates and valid passports for both spouses, two certified passport photographs, and a formal cover letter addressed to the Minister of National Security and Justice?',
                dependsIf: 'no',
                note: 'A complete Form R1 marriage dossier contains exactly those items, filed either at PICA in Jamaica (JMD $50,000) or through a Jamaican embassy or consulate abroad (USD $300 in the United States). Name differences between birth and marriage records need official marriage certificates or deed polls tying every change together, or the application stalls.'
              }
            ]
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
        id: 'luxembourg',
        name: 'Luxembourg',
        guide: 'luxembourg.html',
        routes: [
          {
            id: 'descent',
            name: 'Descent and the Article 23 Case 1 option (Article 89 recovery closed)',
            source: 'Luxembourg guide, "Law of 8 March 2017: Article 23 Case 1 option and Article 7"',
            summary: 'Luxembourgish nationality under the Law of 8 March 2017: automatic descent from a Luxembourgish parent under Article 7, and the Article 23 Case 1 option for adults whose parent, adoptive parent, or grandparent is or was a Luxembourgish national. The widely publicised Article 89 recovery programme (an ancestor holding Luxembourgish nationality on January 1, 1900) is permanently closed — its final declaration deadline expired on December 31, 2025.',
            openWhy: 'Under the Law of 8 March 2017, Article 7 recognises automatic Luxembourgish nationality by descent for children of a Luxembourgish parent, and Article 23 Case 1 gives an adult whose parent, adoptive parent, or grandparent is or was a Luxembourgish national — where nationality did not pass automatically — an option with no filing deadline, no Sproochentest language exam, no Vivre ensemble civics course, and no residence in Luxembourg required. Applicants must clear Ministry of Justice criminal-record (honourability) vetting and sign the declaration in person before the civil registrar in Luxembourg. Luxembourg permits dual and multiple nationality.',
            questions: [
              {
                id: 'parent-luxembourgish',
                text: 'Was at least one of your parents a Luxembourgish national when you were born?',
                openIf: 'yes',
                note: 'Article 7 of the Law of 8 March 2017 recognises automatic Luxembourgish nationality by descent for children born to a Luxembourgish parent, with no filing deadline and full dual-citizenship protection. If nationality passed to you automatically, no option filing is needed.'
              },
              {
                id: 'grandparent-luxembourgish',
                text: 'Was at least one of your grandparents — or an adoptive parent — a Luxembourgish national, in a case where nationality did not pass down to you automatically?',
                showIf: { q: 'parent-luxembourgish', is: 'no' },
                note: 'Article 23 Case 1 is open strictly to an adult whose parent, adoptive parent, or grandparent is or was a Luxembourgish national, where nationality was not passed down automatically. It carries no expiration deadline, but its generational reach halts at the grandparent tier.'
              },
              {
                id: 'adult-vetting-signing',
                text: 'Are you 18 or older, and can you travel to Luxembourg to sign the nationality declaration in person before the civil registrar (the City of Luxembourg registrar if you live abroad), and provide criminal-record certificates from your country of origin and countries of residence for Ministry of Justice vetting?',
                showIf: { q: 'grandparent-luxembourgish', is: 'yes' },
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Article 23 Case 1 waives the Sproochentest language exam, the Vivre ensemble civics course, and any residence in Luxembourg — but two conditions govern every file: honourability vetting on criminal-record certificates from the country of origin and countries of residence, and an in-person appearance before the civil registrar in Luxembourg to sign the declaration. Postal or consular signing is unavailable, so a case that cannot yet meet these conditions depends on facts and timing a firm must check.'
              },
              {
                id: 'great-grandparent-luxembourgish',
                text: 'Was at least one of your great-grandparents a Luxembourgish national?',
                showIf: { q: 'grandparent-luxembourgish', is: 'no' },
                failIf: 'no',
                note: 'With no Luxembourgish parent or grandparent, and no great-grandparent either, the guide identifies no surviving lineage route. The Article 89 recovery programme that once reached distant ancestors is permanently closed, and Article 23 Case 1 stops at the grandparent generation.'
              },
              {
                id: 'intervening-established',
                text: 'Has the intervening generation — your parent or grandparent — already established Luxembourgish nationality themselves, or could they establish it first (for example, under Article 23 Case 1)?',
                showIf: { q: 'great-grandparent-luxembourgish', is: 'yes' },
                failIf: 'no',
                note: 'Eligibility under Article 23 Case 1 halts squarely at the grandparent tier: a Luxembourgish great-grandparent alone cannot anchor an adult application unless an intervening parent or grandparent already holds, or first establishes, Luxembourgish nationality. The route that once reached a January 1, 1900 ancestor — Article 89 recovery — is permanently closed: Stage 1 certificates ended December 31, 2018, the final Stage 2 declaration deadline expired December 31, 2025, and the City of Luxembourg confirms no Article 89 requests are considered from January 1, 2026, with no statutory extension.'
              },
              {
                id: 'records',
                text: 'Can you document the line with civil records for each generation, plus criminal-record certificates from your country of origin and countries of residence?',
                showIf: { q: 'intervening-established', is: 'yes' },
                dependsIf: 'no',
                note: 'Article 23 Case 1 files rest on civil records proving each generation\u2019s status and foreign criminal-record certificates from the country of origin and countries of residence, examined by the Ministry of Justice under the honourability condition.'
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
          },
          {
            id: 'marriage',
            name: 'Naturalization through marriage to a Mexican citizen',
            source: 'Mexico guide, "Naturalization through marriage to a Mexican citizen"',
            summary: 'A shortened SRE naturalization track for foreign spouses of Mexican citizens: two continuous years of lawful residence in Mexico while married, instead of the standard five.',
            openWhy: 'Foreign spouses of Mexican citizens may apply to the Ministry of Foreign Affairs (Secretaría de Relaciones Exteriores, SRE) for a letter of naturalization under a shortened residence track: rather than five years under standard naturalization, a married applicant must document two continuous years of lawful physical residence inside Mexico immediately preceding the filing date while married to the Mexican spouse, on a temporary or permanent resident card issued by the National Migration Institute (INM). Applicants must also be legal adults, demonstrate Spanish language ability and pass SRE examinations on Mexican history and culture (subject to statutory exemptions), and substantiate a continuing marital household in Mexico.',
            questions: [
              {
                id: 'residence-two-years',
                text: 'Have you lived lawfully and continuously inside Mexico for the two years immediately before filing, while married to your Mexican spouse, on a temporary or permanent resident card issued by the INM (not a temporary resident student card)?',
                failIf: 'no',
                note: 'A married applicant must document two continuous years of lawful physical residence inside Mexico immediately preceding the filing date while married to the Mexican spouse. Qualifying residence must be held on a temporary resident or permanent resident card issued by the INM, with at least six months of validity left at filing; time spent in Mexico on a temporary resident student card does not count toward naturalization.'
              },
              {
                id: 'marriage-household',
                text: 'Is your marriage documented by a Mexican civil marriage certificate (or an apostilled foreign marriage certificate officially transcribed into the Mexican civil registry at least two years earlier), and can you show a continuing marital household in Mexico?',
                failIf: 'no',
                note: 'Spousal naturalization dossiers rest on a Mexican civil marriage certificate (or an apostilled foreign marriage certificate officially transcribed into the Mexican civil registry dated at least two years earlier) and sworn statements confirming marital cohabitation, alongside valid INM resident cards verifying the two-year stay.'
              },
              {
                id: 'exams-spanish',
                text: 'Are you a legal adult who can demonstrate Spanish language ability and pass the SRE examinations on Mexican history and culture, unless a statutory exemption applies to you?',
                dependsIf: 'no',
                note: 'Applicants must be legal adults, demonstrate Spanish language ability, and pass SRE examinations on Mexican history and culture, subject to statutory age or other legal exemptions.'
              },
              {
                id: 'records',
                text: 'Can you produce the dossier records: valid INM resident cards, an apostilled and officially translated foreign birth certificate, and full passport copies?',
                dependsIf: 'no',
                note: 'Spousal naturalization dossiers rest on valid INM resident cards verifying the two-year stay, an apostilled and officially translated foreign birth certificate, full passport copies, the marriage documentation, sworn statements confirming marital cohabitation, and examination clearances.'
              }
            ]
          }
        ]
      },
      {
        id: 'netherlands',
        name: 'Netherlands',
        guide: 'netherlands.html',
        routes: [
          {
            id: 'descent',
            name: 'Descent, the latent-Dutch option, and the 13-year rule (Articles 3, 6, and 15 RWN)',
            source: 'Netherlands guide, "Rijkswet op het Nederlanderschap: parent transmission, option, and retention"',
            summary: 'Dutch nationality under the Netherlands Nationality Act (RWN): automatic transmission from a parent who held Dutch nationality at the child\u2019s birth under Article 3 — with no grandparent or emigrant-descendant route — the Article 6 option procedure for narrow categories led by pre-1985 latent Dutch claimants, and automatic loss after 13 years abroad for adult dual nationals under Article 15(1)(c).',
            openWhy: 'Under Article 3 RWN, a child is Dutch automatically at birth if a parent held Dutch nationality on that date, and Dutch nationality law contains no general grandparent or multi-generational emigrant route. The Article 6 option procedure covers narrowly enumerated categories — principally latent Dutch citizens born before January 1, 1985 to a Dutch mother and a non-Dutch father — filed at a Dutch consulate or municipality with no civic integration exam and no renunciation. Adult dual nationals living outside the Kingdom of the Netherlands and the EU must reset the Article 15(1)(c) 13-year clock with a Dutch passport, identity card, or Certificate of Possession of Dutch Nationality.',
            questions: [
              {
                id: 'parent-dutch',
                text: 'Did at least one of your parents hold Dutch nationality on the day you were born? (If you were born before January 1, 1985 to a Dutch mother and a non-Dutch father, answer No — the latent-Dutch option below covers that case.)',
                note: 'Under Article 3 RWN, a child acquires Dutch citizenship automatically at birth if at least one parent held Dutch nationality on that date (either parent since January 1, 1985; a Dutch father only beforehand). The parent must not have lost Dutch nationality before the child\u2019s birth — a parent who voluntarily naturalized abroad, or who silently lost Dutch nationality under an earlier loss period, could not transmit it.'
              },
              {
                id: 'clock-reset',
                text: 'Do you hold Dutch nationality alongside another nationality and live outside the Kingdom of the Netherlands and the European Union? If so, have you reset the statutory clock within the last 13 years (10 years for periods ending before April 1, 2022) — by obtaining a Dutch passport, a Dutch identity card, or a Certificate of Possession of Dutch Nationality? Answer Yes if you live in the Kingdom or the EU, hold only Dutch nationality, or are under 18.',
                showIf: { q: 'parent-dutch', is: 'yes' },
                openIf: 'yes',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Under Article 15(1)(c) RWN, an adult Dutch dual national living continuously outside the Kingdom of the Netherlands and the EU loses Dutch citizenship automatically after 13 consecutive years (10 years before April 1, 2022) without a fresh Dutch passport, identity card, or Certificate of Possession. The April 2022 extension to 13 years did not revive losses already completed, but the same reform created an option-recovery track applying EU proportionality assessment under the CJEU Tjebbes ruling — whether it reaches your case is a fact a firm must check.'
              },
              {
                id: 'latent-dutch',
                text: 'Were you born before January 1, 1985 to a Dutch mother and a non-Dutch father?',
                showIf: { q: 'parent-dutch', is: 'no' },
                openIf: 'yes',
                note: 'Latent Dutch citizens (latente Nederlanders) — people born before January 1, 1985 to a Dutch mother and a non-Dutch father, who were excluded at birth under pre-1985 law — may declare Dutch citizenship through the Article 6(1)(i) option procedure at a Dutch consulate (Netherlands Worldwide) or municipality, without a civic integration exam and without renouncing their existing citizenship.'
              },
              {
                id: 'former-dutch-loss',
                text: 'Did you, or your parent, once hold Dutch citizenship and lose it automatically under the former 10-year rule or the current 13-year rule for living abroad?',
                showIf: { q: 'latent-dutch', is: 'no' },
                failIf: 'yes',
                failOutcome: 'depends',
                note: 'An option-recovery track added on April 1, 2022 addresses former Dutch nationals who lost citizenship automatically under the 10-year or 13-year rule, applying an EU proportionality assessment following the CJEU Tjebbes ruling. Because the assessment weighs the consequences of the loss case by case, whether recovery is available depends on facts a firm must check — the 2022 extension itself did not retroactively reverse losses completed before April 1, 2022.'
              },
              {
                id: 'grandparent-dutch',
                text: 'Was at least one of your grandparents a Dutch citizen?',
                showIf: { q: 'former-dutch-loss', is: 'no' },
                failIf: 'no',
                note: 'Dutch law contains no general grandparent or multi-generational emigrant route. Outside automatic birth transmission from a parent who was Dutch on your birthdate, eligibility is confined to the strictly enumerated Article 6 option groups. With no Dutch grandparent either, the guide identifies no route.'
              },
              {
                id: 'parent-held-at-birth',
                text: 'Did your parent — the child of that Dutch grandparent — hold Dutch nationality on the day you were born?',
                showIf: { q: 'grandparent-dutch', is: 'yes' },
                failIf: 'no',
                note: 'Article 3 transmits nationality only from a parent who held it on the child\u2019s birthdate. A Dutch grandparent whose child had already lost Dutch nationality before you were born — or who never held it — passes nothing to you, and no RWN provision grants automatic citizenship through a grandparent or remote emigrant ancestor.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with civil birth and marriage records for each generation and evidence of your parent\u2019s Dutch status on your birthdate?',
                showIf: { q: 'parent-held-at-birth', is: 'yes' },
                dependsIf: 'no',
                note: 'Dutch descent files turn on confirming the parent held Dutch nationality on the child\u2019s birthdate and never lost it beforehand through voluntary foreign naturalization or an earlier statutory loss period; the IND, Dutch municipalities, and Netherlands Worldwide administer the records and declarations involved.'
              }
            ]
          }
        ]
      },
      {
        id: 'new-zealand',
        name: 'New Zealand',
        guide: 'new-zealand.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (Section 7)',
            source: 'New Zealand guide, "Citizenship by descent under Section 7 and registration"',
            summary: 'New Zealand citizenship by descent under Section 7 of the Citizenship Act 1977 reaches exactly one generation born abroad: a person born outside New Zealand on or after January 1, 1978 is a citizen by descent only if a parent was at the time of the birth a citizen otherwise than by descent, and the status must be registered with the Department of Internal Affairs before a passport can be issued.',
            openWhy: 'Section 7(1) of the Citizenship Act 1977 makes a person born outside New Zealand on or after January 1, 1978 a citizen by descent where their mother or father was at the time of the birth a New Zealand citizen otherwise than by descent \u2014 born in New Zealand or holding citizenship by grant. The status is registered with the Department of Internal Affairs (fee NZ$278), and registration is required before a New Zealand passport can be issued. New Zealand places no restriction on dual or multiple nationality.',
            questions: [
              {
                id: 'parent-citizen',
                text: 'Was at least one of your parents a New Zealand citizen at the time of your birth?',
                failIf: 'no',
                note: 'Section 7 turns on the parent\u2019s status at the moment of your birth, and there is no general grandparent pathway: a New Zealand-born grandparent gives a grandchild born overseas no claim unless the intervening parent themselves held citizenship otherwise than by descent. The process is also different for people born before January 1, 1978, whom the Citizenship Office directs to contact it directly.'
              },
              {
                id: 'parent-otherwise-than-descent',
                text: 'Was that parent a New Zealand citizen otherwise than by descent \u2014 that is, born in New Zealand, or a citizen by grant?',
                showIf: { q: 'parent-citizen', is: 'yes' },
                note: 'A parent who was born in New Zealand, or who received citizenship by grant, is a citizen otherwise than by descent and passes citizenship by descent to a child born anywhere in the world. A parent who is themselves only a citizen by descent does not transmit the status to the next generation born abroad.'
              },
              {
                id: 'stateless-exception',
                text: 'If your parent was a citizen by descent only: would you otherwise be stateless \u2014 that is, do you hold no other citizenship at all?',
                showIf: { q: 'parent-otherwise-than-descent', is: 'no' },
                failIf: 'no',
                note: 'Section 7(1)(b) is the single statutory exception: a child born abroad to a citizen by descent is a citizen by descent if the child would otherwise be stateless. Section 6(4) also deems a person born abroad to a parent serving overseas in the State services or the Armed Forces (or the public service of Niue, Tokelau, or the Cook Islands) to be a citizen otherwise than by descent \u2014 a further fact a firm should check before treating the line as stopped.'
              },
              {
                id: 'registration',
                text: 'Have you registered your citizenship by descent with the Department of Internal Affairs, or can you do so \u2014 Form DRG002 if you are 16 or over, Form DRG001 for a child of 15 or under, at a fee of NZ$278?',
                dependsIf: 'no',
                note: 'The Department of Internal Affairs states the position plainly: you are not officially a citizen until you have registered, and no New Zealand passport can be issued on an unregistered descent claim. Registration runs on original documents \u2014 the applicant\u2019s full birth certificate showing the parents\u2019 names, a current passport or photo identification, and two passport-style photographs \u2014 and the Citizenship Office advises allowing at least 8 weeks (40 working days) plus delivery time.'
              }
            ]
          }
        ]
      },
      {
        id: 'norway',
        name: 'Norway',
        guide: 'norway.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent and age-22 retention (Sections 4 and 24)',
            source: 'Norway guide, "Descent: Section 4 parental divide and Section 24 age-22 bibehold"',
            summary: 'Norwegian citizenship by descent under Statsborgerloven: automatic transmission from a Norwegian parent under Section 4 (with a September 1, 2006 marital divide for children of Norwegian fathers), and automatic loss at age 22 for born-abroad dual nationals who meet neither the residence floors nor a UDI retention (bibehold) decision under Section 24.',
            openWhy: 'Under Section 4 of Statsborgerloven, a child born on or after September 1, 2006 is Norwegian automatically at birth whenever either parent held Norwegian citizenship, regardless of marriage or birthplace; for earlier births, automatic transmission required a Norwegian mother or a Norwegian father married to the mother. Born-abroad dual nationals keep citizenship past 22 only with two years of residence in Norway, seven years across Norway and other Nordic countries, or a UDI retention (bibehold) decision obtained before turning 22. Norway has permitted dual nationality since January 1, 2020, when a notification scheme also opened for former citizens who lost nationality by naturalizing elsewhere before 2020.',
            questions: [
              {
                id: 'parent-norwegian',
                text: 'Was at least one of your parents a Norwegian citizen when you were born?',
                note: 'Section 4 transmits Norwegian citizenship from a parent only; Norwegian law provides no grandparent route. What matters is the parent\u2019s status at your birth and, for births before September 1, 2006, the parents\u2019 marital status.'
              },
              {
                id: 'born-after-2006',
                text: 'Were you born on or after September 1, 2006?',
                showIf: { q: 'parent-norwegian', is: 'yes' },
                note: 'September 1, 2006 is the statutory divide. For births on or after that date, either Norwegian parent transmits automatically regardless of marital status or birthplace, including where a Norwegian father died before the child\u2019s birth. Earlier births follow the prior rule, asked about next.'
              },
              {
                id: 'pre-2006-transmission',
                text: 'For your birth before September 1, 2006: was your mother Norwegian, or was your Norwegian father legally married to your mother at the time of your birth?',
                showIf: { q: 'born-after-2006', is: 'no' },
                failIf: 'no',
                note: 'For births before September 1, 2006, automatic citizenship attached only if the mother was Norwegian or a Norwegian father was legally married to the mother at the time of birth. An unmarried Norwegian father did not transmit nationality automatically under the prior law.'
              },
              {
                id: 'retention-after-2006',
                text: 'Were you born outside Norway, and do you also hold another citizenship? If so, have you avoided automatic loss at age 22 — at least two years living in Norway, or at least seven years living in Norway and other Nordic countries combined, before turning 22, or a retention (bibehold) decision from UDI obtained before you turned 22? Answer Yes if you were born in Norway, hold only Norwegian citizenship, or are still under 22.',
                showIf: { q: 'born-after-2006', is: 'yes' },
                openIf: 'yes',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Under Section 24, dual nationals born outside Norway lose citizenship automatically on their 22nd birthday unless they meet the two-year Norwegian or seven-year Nordic residence floors, or obtained a UDI bibehold decision beforehand (UDI\u2019s benchmark is roughly six months of cumulative stays in Norway, or strong documented ties). Section 24 paragraph 3 lets UDI consider a late filing only where the applicant is not significantly to blame for missing the deadline — whether your case fits that exception, or the post-2020 notification scheme for former citizens, is a fact a firm must check.'
              },
              {
                id: 'retention-pre-2006',
                text: 'Were you born outside Norway, and do you also hold another citizenship? If so, have you avoided automatic loss at age 22 — at least two years living in Norway, or at least seven years living in Norway and other Nordic countries combined, before turning 22, or a retention (bibehold) decision from UDI obtained before you turned 22? Answer Yes if you were born in Norway, hold only Norwegian citizenship, or are still under 22.',
                showIf: { q: 'pre-2006-transmission', is: 'yes' },
                openIf: 'yes',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Under Section 24, dual nationals born outside Norway lose citizenship automatically on their 22nd birthday unless they meet the two-year Norwegian or seven-year Nordic residence floors, or obtained a UDI bibehold decision beforehand (UDI\u2019s benchmark is roughly six months of cumulative stays in Norway, or strong documented ties). Section 24 paragraph 3 lets UDI consider a late filing only where the applicant is not significantly to blame for missing the deadline — whether your case fits that exception, or the post-2020 notification scheme for former citizens, is a fact a firm must check.'
              },
              {
                id: 'former-citizen',
                text: 'Did you personally hold Norwegian citizenship in the past and lose it by acquiring another citizenship before January 1, 2020?',
                showIf: { q: 'parent-norwegian', is: 'no' },
                openIf: 'yes',
                note: 'When Norway permitted dual citizenship on January 1, 2020, it also established a notification scheme allowing former Norwegian citizens who lost nationality under the old single-citizenship rule — by naturalizing elsewhere before 2020 — to regain Norwegian status without renouncing their foreign passport.'
              },
              {
                id: 'grandparent-norwegian',
                text: 'Was at least one of your grandparents a Norwegian citizen?',
                showIf: { q: 'former-citizen', is: 'no' },
                failIf: 'no',
                note: 'Without a Norwegian parent and without former Norwegian citizenship of your own, a Norwegian grandparent is the only remaining connection — and Section 4 gives a grandparent no transmitting power of their own. With no Norwegian grandparent either, the guide identifies no route.'
              },
              {
                id: 'parent-held-at-birth',
                text: 'Did your parent — the child of that Norwegian grandparent — hold Norwegian citizenship when you were born (for example, because they kept it past age 22 under Section 24)?',
                showIf: { q: 'grandparent-norwegian', is: 'yes' },
                failIf: 'no',
                note: 'Section 4 turns on the parent\u2019s citizenship at your birth, not the grandparent\u2019s. A Norwegian grandparent whose child never held Norwegian citizenship, or who lost it at 22 under Section 24 before you were born, passes nothing to you, and the guide identifies no direct grandparent route or descendant permit for Norway.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with National Population Register entries or historical Norwegian passport records establishing your parent\u2019s status at your birth, your full birth certificate, and — for a pre-September 2006 paternal claim — your parents\u2019 marriage certificate?',
                showIf: { q: 'parent-held-at-birth', is: 'yes' },
                dependsIf: 'no',
                note: 'Norwegian verification records rely on National Population Register entries or historical Norwegian passport records establishing the parent\u2019s status at birth, the applicant\u2019s full birth certificate, and the parents\u2019 marriage certificate for any pre-September 1, 2006 paternal claim. Retention petitions center on travel logs, residence records, and family documentation.'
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
      },
      {
        id: 'portugal',
        name: 'Portugal',
        guide: 'portugal.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by descent (children and grandchildren)',
            source: 'Portugal guide, "Nationality by descent"',
            summary: 'Portuguese nationality by origin for children of Portuguese nationals, and conditionally for grandchildren who prove effective ties to the Portuguese community, including sufficient command of the Portuguese language.',
            openWhy: 'Under Law No. 37/81, children born abroad to a Portuguese father or mother acquire Portuguese nationality by origin once their birth is registered in the Portuguese civil registry, with no language test and no residence in Portugal. Grandchildren of an original Portuguese citizen who never lost Portuguese nationality may also claim nationality by origin from abroad, provided they establish effective ties to the Portuguese community, demonstrated primarily through sufficient command of the Portuguese language, together with clean criminal record clearances.',
            questions: [
              {
                id: 'parent-portuguese',
                text: 'Is at least one of your parents a Portuguese citizen?',
                openIf: 'yes',
                note: 'Under Law No. 37/81, children born abroad to a Portuguese father or mother acquire Portuguese nationality by origin once their birth is registered in the Portuguese civil registry or declared before civil registry authorities. No language test or residency in Portugal applies to a direct child of a Portuguese national.'
              },
              {
                id: 'grandparent-portuguese',
                text: 'Is at least one of your grandparents an original Portuguese citizen?',
                showIf: { q: 'parent-portuguese', is: 'no' },
                failIf: 'no',
                note: 'Beyond the grandchild generation there is no unconditional overseas descent path: under Organic Law No. 1/2026, great-grandchildren do not receive an unconditional overseas descent path, and their statutory provision depends on lawful residence in Portugal and additional statutory criteria. The same law repealed the former Sephardic descent route.'
              },
              {
                id: 'grandparent-kept',
                text: 'Did that grandparent keep Portuguese nationality — that is, never lose it?',
                showIf: { q: 'grandparent-portuguese', is: 'yes' },
                failIf: 'no',
                note: 'The grandchild category covers grandchildren of an original Portuguese citizen who never lost Portuguese nationality, and the guide lists verifying that the Portuguese grandparent never lost nationality among the checks a grandchild claim turns on. Where the intervening parent (the child of the Portuguese grandparent) is alive, registering that parent first often simplifies the next generation\u2019s claim into a direct parent-child filing.'
              },
              {
                id: 'language-ties',
                text: 'Can you demonstrate effective ties to the Portuguese community, in particular sufficient command of the Portuguese language?',
                showIf: { q: 'grandparent-portuguese', is: 'yes' },
                dependsIf: 'no',
                note: 'Grandchild claims are conditional rather than automatic: applicants must establish effective ties to the Portuguese community (laços de efetiva ligação), demonstrated primarily through sufficient command of the Portuguese language. Filing without language proof results in rejection or prolonged suspension.'
              },
              {
                id: 'criminal-record',
                text: 'Can you provide clean criminal record clearances from the countries where you have lived?',
                showIf: { q: 'grandparent-portuguese', is: 'yes' },
                dependsIf: 'no',
                note: 'Grandchild dossiers center on full Portuguese civil registry birth records (assentos de nascimento) for the Portuguese ancestor, apostilled foreign civil birth and marriage certificates tracing unbroken parentage, Portuguese language credentials, and criminal record certificates from countries of residence.'
              }
            ]
          },
          {
            id: 'marriage',
            name: 'Nationality through marriage or de facto union',
            source: 'Portugal guide, "Nationality through marriage or de facto union"',
            summary: 'Portuguese nationality by declaration after more than three years of marriage to a Portuguese citizen, or a judicially recognised de facto union of the same duration — no prior residence in Portugal required.',
            openWhy: 'Article 3 of the Portuguese Nationality Law permits a foreign spouse married to a Portuguese citizen for more than three years to acquire Portuguese nationality by declaration, without needing to reside in Portugal prior to applying. The same three-year duration applies to partners in a non-marital stable union (união de facto), who must first obtain a Portuguese judicial judgment (sentença judicial) formally recognizing the stable union before submitting the declaration. Foreign marriages must be transcribed into the Portuguese civil registry, and all applicants face statutory opposition checks concerning effective ties to the Portuguese community and criminal history.',
            questions: [
              {
                id: 'married-three-years',
                text: 'Have you been married to your Portuguese-citizen spouse — or in a stable de facto union with them — for more than three years?',
                failIf: 'no',
                note: 'Article 3 permits a foreign spouse married to a Portuguese citizen for more than three years to acquire Portuguese nationality by declaration. The same three-year duration applies to partners in a non-marital stable union (união de facto).'
              },
              {
                id: 'union-recognised',
                text: 'Is the union formally recognised for Portuguese purposes — your marriage transcribed into the Portuguese civil registry, or, for a de facto union, a Portuguese court judgment (sentça judicial) recognising the union?',
                dependsIf: 'no',
                note: 'Foreign marriages must be transcribed into the Portuguese civil registry so Portuguese authorities hold a domestic record of the union. Partners in a de facto union cannot rely on foreign cohabitation affidavits alone; they must first obtain a Portuguese judicial judgment (sentça judicial) formally recognizing the stable union for more than three years before submitting the nationality declaration.'
              },
              {
                id: 'ties',
                text: 'Can you show effective ties to the Portuguese community sufficient to withstand the statutory opposition checks?',
                dependsIf: 'no',
                note: 'All applicants face statutory opposition checks concerning effective ties to the Portuguese community and criminal history. Required records include documentation of ties to Portugal alongside the transcribed marriage record or court recognition ruling and proof of the partner\u2019s Portuguese nationality.'
              },
              {
                id: 'criminal-record',
                text: 'Can you provide clean criminal record clearances?',
                dependsIf: 'no',
                note: 'All applicants face statutory opposition checks concerning effective ties to the Portuguese community and criminal history, and dossiers include clean criminal record clearances and foreign civil birth certificates.'
              }
            ]
          }
        ]
      },
      {
        id: 'romania',
        name: 'Romania',
        guide: 'romania.html',
        routes: [
          {
            id: 'article-11',
            name: 'Restoration of citizenship (Article 11)',
            source: 'Romania guide, "Restoration of citizenship by descent (Article 11)"',
            summary: 'Restoration of Romanian citizenship for former citizens who lost it involuntarily — principally through the 1940 territorial separations — and their descendants up to the third degree, now with a B1 Romanian requirement for descendants aged 65 or younger.',
            openWhy: 'Article 11 of Law No. 21/1991 lets individuals who held Romanian citizenship and lost it for reasons not imputable to them, or whose citizenship was stripped against their will, regain Romanian citizenship alongside their descendants up to the third degree (children, grandchildren, and great-grandchildren). Article 11 applicants are not required to move to Romania; the statute expressly permits keeping foreign nationality and maintaining permanent domicile abroad.',
            questions: [
              {
                id: 'within-third-degree',
                text: 'Are you within three degrees of the former Romanian citizen — their child, grandchild, or great-grandchild?',
                failIf: 'no',
                note: 'Article 11 sets a hard statutory ceiling at the third degree of descent (children, grandchildren, and great-grandchildren). Great-great-grandchildren cannot claim directly under Article 11 unless an eligible parent or grandparent restores citizenship first to establish a closer qualifying link.'
              },
              {
                id: 'involuntary-loss',
                text: 'Did your ancestor lose Romanian citizenship for reasons not their fault — for example through the 1940 territorial changes affecting Bessarabia, Northern Bukovina, or the Hertza region, or by having it stripped against their will?',
                failIf: 'no',
                note: 'Article 11 does not cover every emigrant from modern Romania: it turns on proving that the ancestor held Romanian citizenship and lost it for non-imputable or involuntary reasons, such as the 1940 territorial annexations. Families whose ancestors voluntarily renounced citizenship or emigrated outside Article 11\u2019s scope face the stricter Article 10 rules, which extend only to the second degree (children and grandchildren).'
              },
              {
                id: 'language-exempt',
                text: 'Are you over 65 years old, or are you the former Romanian citizen yourself?',
                note: 'Under Law No. 14/2025, only individuals who were themselves former Romanian citizens seeking restoration and applicants older than 65 are exempt from proving B1 Romanian proficiency. Descendants aged 65 or younger must present an accredited B1 certificate or proof of at least three years of high-school or university studies in Romanian.'
              },
              {
                id: 'b1-language',
                text: 'Can you prove B1 Romanian — an accredited B1 certificate, or a transcript showing at least three years of high-school or higher education conducted in Romanian?',
                showIf: { q: 'language-exempt', is: 'no' },
                dependsIf: 'no',
                note: 'Law No. 14/2025 requires Article 11 descendants under age 65 to prove Romanian language proficiency at least at level B1, through a certificate from an accredited Romanian university, the Romanian Language Institute, or Romanian cultural institutes, or a transcript showing at least three years of high-school or higher education conducted in Romanian. Under Emergency Ordinance (OUG) No. 16/2026, transitional files may supply the B1 credential through March 14, 2027, after which incomplete files face dismissal.'
              },
              {
                id: 'records',
                text: 'Can you document the line with apostilled or superlegalized birth, marriage, and death certificates for each generation, plus archival proof of the ancestor\u2019s historical Romanian citizenship and territory?',
                dependsIf: 'no',
                note: 'Evidence submitted to the National Authority for Citizenship (ANC) or consular posts relies on apostilled or superlegalized civil birth, marriage, and death certificates tracing unbroken lineage up to the third degree back to the pre-loss ancestor, archival proof confirming the ancestor\u2019s historical Romanian citizenship and territory, translated criminal record certificates (cazier judiciar), and statutory loyalty declarations.'
              }
            ]
          }
        ]
      },
      {
        id: 'serbia',
        name: 'Serbia',
        guide: 'serbia.html',
        routes: [
          {
            id: 'marriage',
            name: 'Admission through marriage (Article 17)',
            source: 'Serbia guide, "Admission through marriage (Article 17)"',
            summary: 'Admission to Serbian citizenship for the foreign spouse of a Serbian citizen under Article 17: at least three years of marriage plus approved permanent settlement (stalno nastanjenje) in Serbia, with a certified written statement that the applicant considers Serbia their own state.',
            openWhy: 'Under Article 17 of the Law on Citizenship of the Republic of Serbia, a foreign spouse who meets two concurrent conditions \u2014 at least three years of marriage to a Serbian citizen and approved permanent settlement (stalno nastanjenje) in Serbia \u2014 may be admitted to Serbian citizenship on submitting a certified written statement declaring that they consider the Republic of Serbia their own state. Unlike standard Article 14 naturalisation, Article 17 does not require the spouse to release their prior foreign citizenship.',
            questions: [
              {
                id: 'married-three-years',
                text: 'Have you been married to your Serbian-citizen spouse for at least three years?',
                failIf: 'no',
                note: 'Article 17 requires at least three years of marriage to a Serbian citizen as one of its two concurrent conditions; the marriage threshold and the permanent-settlement condition must both be met before applying.'
              },
              {
                id: 'permanent-settlement',
                text: 'Do you hold approved permanent settlement (stalno nastanjenje) in the Republic of Serbia?',
                failIf: 'no',
                note: 'Article 17 strictly requires approved permanent settlement inside Serbia in addition to the three years of marriage. It does not open an overseas consular admission route: spouses who have been married for three years while living abroad do not qualify until permanent settlement in Serbia is approved.'
              },
              {
                id: 'statement-records',
                text: 'Can you submit the certified written statement declaring that you consider the Republic of Serbia your own state, supported by the Serbian-recognized marriage certificate, proof of your spouse\u2019s Serbian citizenship, your permanent settlement approval, and identity records?',
                dependsIf: 'no',
                note: 'Once both Article 17 conditions are satisfied, admission turns on that certified allegiance statement and the supporting documentation the guide lists. Article 17 exempts the spouse from releasing prior foreign citizenship, unlike standard Article 14 naturalisation.'
              }
            ]
          }
        ]
      },
      {
        id: 'slovakia',
        name: 'Slovakia',
        guide: 'slovakia.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (Section 7)',
            source: 'Slovakia guide, "Citizenship by descent up to the third generation"',
            summary: 'Citizenship by descent for children, grandchildren, and great-grandchildren of Czechoslovak citizens born on the territory of present-day Slovakia — no Slovak language exam, no residence requirement, and no renunciation of existing citizenship.',
            openWhy: 'Amendments to Act No. 40/1993 Coll. in force since April 1, 2022 created a direct three-generation citizenship-by-descent avenue covering children, grandchildren, and great-grandchildren of Czechoslovak citizens born on the territory of the Slovak Republic, and 2026 amendments lifted the earlier preliminary residency permit hurdle for qualifying descendants. The ancestry pathway requires no Slovak language examination, no investment, and no renunciation of existing foreign citizenship.',
            questions: [
              {
                id: 'within-three-generations',
                text: 'Is the ancestor you rely on your parent, grandparent, or great-grandparent?',
                failIf: 'no',
                note: 'Eligibility stops strictly at the third generation (great-grandchildren); fourth-generation descendants cannot file directly under Section 7 of Act No. 40/1993 Coll.'
              },
              {
                id: 'born-in-slovakia',
                text: 'Was that ancestor born within the territory of the present-day Slovak Republic?',
                failIf: 'no',
                note: 'Slovakia\u2019s descent statute requires the qualifying ancestor to have been born within the territory of the present-day Slovak Republic. Ancestors born in Bohemia, Moravia, Transcarpathian regions, or borderland districts now outside Slovakia fail the territorial condition even if they held Czechoslovak documents.'
              },
              {
                id: 'czechoslovak-citizen',
                text: 'Did that ancestor actually hold Czechoslovak citizenship — rather than emigrating permanently from the Austro-Hungarian Empire before Czechoslovakia was founded on October 28, 1918 and never acquiring it?',
                failIf: 'no',
                note: 'The qualifying ancestor must both have been born inside present-day Slovak territory and have actually held Czechoslovak citizenship. Czechoslovakia came into existence on October 28, 1918 and existed until December 31, 1992, so evidence must confirm the ancestor actually acquired Czechoslovak nationality rather than leaving the Austro-Hungarian Empire earlier and never returning or registering.'
              },
              {
                id: 'records',
                text: 'Can you prove the ancestor\u2019s Czechoslovak citizenship and Slovak birthplace with archival records — for example a historical Czechoslovak passport, a 1930 or 1940 census sheet, or a domicile certificate (domovský list) — plus apostilled birth and marriage records for every generation?',
                dependsIf: 'no',
                note: 'Proving the ancestor\u2019s Czechoslovak citizenship is central to the Ministry of the Interior\u2019s examination. Core records include Slovak archival birth extracts confirming birthplace within modern Slovakia, historical Czechoslovak passports, census sheets (such as the 1930 or 1940 census), domicile certificates (domovský list), or citizenship confirmations, apostilled civil birth and marriage records for every generation connecting the applicant to the ancestor, clean criminal clearances, and certified Slovak translations.'
              }
            ]
          }
        ]
      },
      {
        id: 'spain',
        name: 'Spain',
        guide: 'spain.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by origin and by option',
            source: 'Spain guide, "Nationality by origin and by option" and "What changed in 2025"',
            summary: 'Spanish nationality through a Spanish parent, or by option through a parent who was originally Spanish and born in Spain. A grandparent alone no longer opens a claim from abroad since the Democratic Memory Law window closed on October 22, 2025, though a reduced one-year residence track inside Spain remains.',
            openWhy: 'Under Article 17.1.a of the Spanish Civil Code, children born to a Spanish father or mother hold Spanish nationality by origin. Under Article 20.1.b, individuals whose father or mother was originally Spanish and born in Spain may claim nationality by option from abroad with no upper age limit and no prior residence in Spain. Files backed by a timely Democratic Memory Law electronic receipt from before the October 22, 2025 cutoff continue to be processed.',
            questions: [
              {
                id: 'spanish-parent',
                text: 'Is at least one of your parents a Spanish citizen?',
                openIf: 'yes',
                note: 'Under Article 17.1.a of the Spanish Civil Code, children born to a Spanish father or mother hold Spanish nationality by origin (nacionalidad de origen), acquired automatically at birth.'
              },
              {
                id: 'parent-originally-spanish',
                text: 'Was your father or mother originally Spanish and born in Spain — even if they later lost Spanish nationality?',
                showIf: { q: 'spanish-parent', is: 'no' },
                openIf: 'yes',
                note: 'Under Article 20.1.b of the Civil Code, individuals whose father or mother was originally Spanish and born in Spain may claim nationality by option (nacionalidad por opción) from abroad with no upper age limit and no prior residence in Spain.'
              },
              {
                id: 'spanish-grandparent',
                text: 'Do you have a grandparent who was originally Spanish?',
                showIf: { q: 'parent-originally-spanish', is: 'no' },
                failIf: 'no',
                note: 'With the Democratic Memory Law expired, having a Spanish grandparent alone no longer creates a general right to claim citizenship from outside Spain, and a more remote ancestor alone creates none either. Most consular descent claims from abroad now depend on having a Spanish parent.'
              },
              {
                id: 'dml-receipt',
                text: 'Did you secure an official appointment request or electronic receipt under the Democratic Memory Law before the window closed at 23:59 on October 22, 2025?',
                showIf: { q: 'spanish-grandparent', is: 'yes' },
                openIf: 'yes',
                note: 'The application window under Additional Provision 8 of the Democratic Memory Law (Law 20/2022) closed permanently to new filings at 23:59 on October 22, 2025; consulates and civil registries process only files backed by a timely electronic receipt generated before that cutoff.'
              },
              {
                id: 'one-year-residence',
                text: 'Could you first secure a lawful Spanish residence permit and then live continuously in Spain for one year?',
                showIf: { q: 'dml-receipt', is: 'no' },
                failIf: 'no',
                dependsIf: 'yes',
                note: 'Article 22.2.f of the Civil Code remains on the books: someone born outside Spain to a parent or grandparent who was originally Spanish qualifies for a reduced one-year legal residence track inside Spain, provided the applicant first secures a lawful Spanish residence permit and resides continuously in Spain for one year. Grandchildren who missed the Democratic Memory Law deadline must look to this route, so a firm would build the case around the residence step rather than a claim filed from abroad.'
              }
            ]
          },
          {
            id: 'marriage',
            name: 'Nationality through marriage',
            source: 'Spain guide, "Nationality through marriage"',
            summary: 'Marriage to a Spanish citizen shortens residence naturalisation to one year of legal residence in Spain, with at least one year of marriage at filing.',
            openWhy: 'Under Article 22.2.d of the Spanish Civil Code, marriage to a Spanish citizen shortens the residency naturalization period to one year: the applicant must hold one full year of continuous legal residence in Spain and must have been legally married to a Spanish national for at least one year at the moment of filing, without legal or de facto separation. The marriage must be recorded in the Spanish Civil Registry, applicants must prove civic conduct through clean criminal clearances, and they must pass the Instituto Cervantes civic knowledge test (CCSE) along with the DELE A2 Spanish language examination, from which native Spanish-speaking nationals of Spanish-speaking countries are exempt.',
            questions: [
              {
                id: 'residence-one-year',
                text: 'Do you hold, or will you complete, one full year of continuous legal residence in Spain?',
                failIf: 'no',
                note: 'Marrying a Spanish citizen does not grant nationality automatically, nor can a foreign spouse naturalize from outside Spain solely on the strength of the marriage. Under Article 22.2.d, marriage instead shortens the residency naturalization period to one year of continuous legal residence in Spain.'
              },
              {
                id: 'married-one-year',
                text: 'Will you have been legally married to your Spanish spouse for at least one year at the moment of filing, without legal or de facto separation?',
                failIf: 'no',
                note: 'The applicant must have been legally married to a Spanish national for at least one year at the moment of filing, without legal or de facto separation, alongside the one year of continuous legal residence in Spain.'
              },
              {
                id: 'registry-exams',
                text: 'Will your marriage be recorded in the Spanish Civil Registry, and can you pass the CCSE civic knowledge test and the DELE A2 Spanish language examination (unless you are a national of a Spanish-speaking country, who is exempt from the language exam)?',
                dependsIf: 'no',
                note: 'The marriage must be recorded in the Spanish Civil Registry. Applicants must pass the Instituto Cervantes civic knowledge test (CCSE) along with the DELE A2 Spanish language examination; native Spanish-speaking nationals from Spanish-speaking countries are exempt from the language exam.'
              },
              {
                id: 'criminal-record',
                text: 'Can you prove civic conduct through clean criminal clearances?',
                dependsIf: 'no',
                note: 'Applicants must also prove civic conduct through clean criminal clearances.'
              }
            ]
          }
        ]
      },
      {
        id: 'sri-lanka',
        name: 'Sri Lanka',
        guide: 'sri-lanka.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (Section 5(2))',
            source: 'Sri Lanka guide, "Descent: a Sri Lankan parent and the one-year registration rule"',
            summary: 'Sri Lankan citizenship by descent under Section 5(2) of the Citizenship Act, No. 18 of 1948: a person born outside Sri Lanka to a parent who was a Sri Lankan citizen at the time of the birth holds the status only if the birth is registered within one year, or within such further period as the Minister may for good cause allow.',
            openWhy: 'Section 5(2) of the Citizenship Act gives a person born outside Sri Lanka the status of a citizen by descent where either parent was a citizen of Sri Lanka at the time of the birth and the birth is registered within one year at a Sri Lankan consulate or with the Department of Immigration and Emigration (registration fee Rs. 5,750). Descent runs strictly from parent to child, and each generation born abroad depends on its own registration.',
            questions: [
              {
                id: 'parent-citizen',
                text: 'Was at least one of your parents a citizen of Sri Lanka at the time of your birth?',
                failIf: 'no',
                note: 'Descent under Section 5 passes from a parent who is a citizen at the time of the child\u2019s birth: there is no grandparent provision, and a grandparent\u2019s citizenship helps only if each intervening generation held and, where required, registered the status in turn. Where a link in the chain was never registered, Section 11 registration may be available, but it requires ordinary residence in Sri Lanka.'
              },
              {
                id: 'registered-within-year',
                text: 'Was your birth registered within one year of your birth, at a Sri Lankan consulate or with the Department of Immigration and Emigration, as Section 5(2) requires?',
                showIf: { q: 'parent-citizen', is: 'yes' },
                dependsIf: 'no',
                note: 'Citizenship by descent for a child born outside Sri Lanka is conditional on registration within one year, or within such further period as the Minister may for good cause allow. The Department accepts overseas birth registration after the first year on payment of an additional Rs. 500 for each year of delay on top of the Rs. 5,750 fee; if registration is no longer possible, Section 11(1)(b)(ii) covers a person who would have been a citizen under Section 5(2) if the birth had been registered, but that route requires ordinary residence in Sri Lanka.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with your birth certificate from the country of birth (with an English translation if the original is not in English), the consular birth certificate, both parents\u2019 original birth certificates, and your parents\u2019 marriage certificate?',
                showIf: { q: 'parent-citizen', is: 'yes' },
                dependsIf: 'no',
                note: 'The Department\u2019s document list for overseas birth registration is the child\u2019s birth certificate, the consular birth certificate issued under the Births and Deaths Registration Act, the original birth certificates of both parents, the parents\u2019 original marriage certificate, the parents\u2019 travel documents and visas held at the time of the birth, and the registration or dual citizenship certificate of any parent who holds citizenship in one of those ways.'
              }
            ]
          },
          {
            id: 'section-19',
            name: 'Dual citizenship resumption (Section 19(2))',
            source: 'Sri Lanka guide, "Dual citizenship: resumption and retention under Section 19"',
            summary: 'Resumption of Sri Lankan citizenship under Section 19(2) of the Citizenship Act by a former citizen whose citizenship ceased under Section 19, 20, or 21, allowing them to resume Sri Lankan status while remaining a citizen of the other country, within the Department\u2019s dual citizenship categories A to G and subject to ministerial approval.',
            openWhy: 'Section 19(2) of the Citizenship Act lets a person whose Sri Lankan citizenship has ceased under Section 19, 20, or 21 apply to resume the status of a citizen of Sri Lanka while remaining a citizen of the other country. The Minister may make the declaration only if satisfied that it would be of benefit to Sri Lanka, and the Department charges the fee \u2014 USD 2,000 for the main applicant and USD 500 for a spouse or an unmarried child under 22 \u2014 only after the Minister approves.',
            questions: [
              {
                id: 'former-citizen',
                text: 'Were you yourself formerly a citizen of Sri Lanka, by descent or by registration?',
                failIf: 'no',
                note: 'Section 19(2) resumption covers only a person whose own Sri Lankan citizenship has ceased under Section 19, 20, or 21. It is not a first-time ancestry route: a person who was never a Sri Lankan citizen cannot use it on the strength of a Sri Lankan parent or grandparent.'
              },
              {
                id: 'ceased-by-naturalization',
                text: 'Did your Sri Lankan citizenship cease because you voluntarily became a citizen of another country?',
                dependsIf: 'no',
                note: 'Sri Lanka\u2019s default rule is that citizenship does not survive voluntary foreign naturalization: under Section 20(5) a citizen by descent, and under Section 21(1) a citizen by registration, ceases to be a citizen on voluntarily becoming a citizen of another country. Section 19(3) retention is the companion declaration, applied for before the loss occurs; if your citizenship ceased in some other way, a firm needs to confirm which provision applies.'
              },
              {
                id: 'category-a-g',
                text: 'Do you fit one of the Department\u2019s dual citizenship categories A to G \u2014 for example, aged over 55, a one-year diploma or professional qualification, Rs. 2.5 million in Sri Lankan property or a three-year fixed deposit, a USD 25,000 three-year deposit or investment, or the spouse or unmarried child under 22 of a qualifying applicant?',
                dependsIf: 'no',
                note: 'The Department of Immigration and Emigration states that any applicant who belongs to one of the categories A to G in Form \u2018S\u2019 can apply for dual citizenship, and the Minister may make the declaration only if satisfied it would, in all the circumstances, be of benefit to Sri Lanka. Category G applications for children born outside Sri Lanka should be submitted before the child completes 21 years and 6 months.'
              },
              {
                id: 'records',
                text: 'Can you assemble the Form \u2018S\u2019 file \u2014 the application with its supporting affidavit and three passport-size colour photographs, a certified copy of your foreign citizenship certificate and foreign passport, and a police clearance report from the country of your foreign citizenship not older than twelve months?',
                dependsIf: 'no',
                note: 'Each member of a family submits a separate Form \u2018S\u2019. A resumption applicant submits a certified copy of the foreign citizenship certificate and of the bio data and observation pages of the foreign passport, a recent police clearance report (applicants above 16 only), and the previous Sri Lankan passport if available; the fee is charged only after ministerial approval, and the date of payment is the effective date of the dual citizenship.'
              }
            ]
          }
        ]
      },
      {
        id: 'switzerland',
        name: 'Switzerland',
        guide: 'switzerland.html',
        routes: [
          {
            id: 'marriage',
            name: 'Facilitated naturalisation for spouses (Article 21)',
            source: 'Switzerland guide, "Marriage: Article 21 facilitated naturalisation in Switzerland and abroad"',
            summary: 'Federal facilitated naturalisation under Article 21 SCA for spouses of Swiss citizens, on two tracks: in Switzerland, three years of marital union plus five years of Swiss residence; abroad, six years of marital union plus close ties to Switzerland.',
            openWhy: 'Article 21 of the Swiss Citizenship Act (SCA) and Ordinance SR 141.01 give the foreign spouse of a Swiss citizen a facilitated naturalisation track. Living in Switzerland, the spouse must have been married to and living in a stable marital union with the Swiss citizen for at least three years and have resided in Switzerland for a total of five years, including the entire twelve months immediately before applying, with successful integration (B1 spoken and A2 written proficiency in German, French, or Italian among it). Living abroad, the spouse must have been married and living in marital union for at least six years and prove close ties to Switzerland. Switzerland has permitted unrestricted dual citizenship since January 1, 1992.',
            questions: [
              {
                id: 'spouse-eligible',
                text: 'Did your spouse already hold Swiss citizenship when you married \u2014 that is, they did not acquire it through ordinary naturalisation after the marriage \u2014 and is your spouse still living?',
                failIf: 'no',
                note: 'Across both Article 21 tracks, facilitated naturalisation is generally excluded where the Swiss spouse acquired Swiss citizenship through ordinary naturalisation after the marriage took place, or where the Swiss spouse died before the application was filed.'
              },
              {
                id: 'lives-in-switzerland',
                text: 'Do you live in Switzerland with your Swiss spouse?',
                note: 'Article 21 runs on two tracks depending on residence: a domestic track for spouses residing in Switzerland and an abroad track for spouses residing outside it. The conditions differ, so the questions that follow track the one you are on.'
              },
              {
                id: 'union-three-years',
                text: 'Have you been married to, and living in a stable marital union with, your Swiss spouse for at least three years?',
                showIf: { q: 'lives-in-switzerland', is: 'yes' },
                failIf: 'no',
                note: 'The domestic track (Article 21(1)) requires at least three years of marriage and stable marital union alongside the Swiss residence requirement.'
              },
              {
                id: 'residence-five-years',
                text: 'Have you resided in Switzerland for a total of five years, including the entire twelve months immediately before applying?',
                showIf: { q: 'lives-in-switzerland', is: 'yes' },
                failIf: 'no',
                note: 'Article 21(1) requires five total years of residence in Switzerland, and the twelve months immediately preceding the application must be spent in Switzerland in full.'
              },
              {
                id: 'integration',
                text: 'Can you prove successful integration: respect for public order and constitutional values, B1 spoken and A2 written proficiency in German, French, or Italian, and economic participation with no unrepaid social assistance during the prior three years?',
                showIf: { q: 'lives-in-switzerland', is: 'yes' },
                dependsIf: 'no',
                note: 'Domestic applicants must prove successful integration under Ordinance SR 141.01, including the B1 oral and A2 written language levels in a Swiss national language and economic self-sufficiency. Supporting dossiers combine marriage and marital-union declarations, residence permits, language credentials, criminal, debt-enforcement, and tax compliance extracts, and integration references.'
              },
              {
                id: 'union-six-years',
                text: 'Have you been married to, and living in a marital union with, your Swiss spouse for at least six years?',
                showIf: { q: 'lives-in-switzerland', is: 'no' },
                failIf: 'no',
                note: 'The abroad track (Article 21(2)) requires at least six years of marriage and marital union for a spouse residing outside Switzerland.'
              },
              {
                id: 'close-ties',
                text: 'Can you prove close ties to Switzerland \u2014 regular visits, competence in a Swiss national language, familiarity with Swiss society, and active Swiss contacts?',
                showIf: { q: 'lives-in-switzerland', is: 'no' },
                dependsIf: 'no',
                note: 'Article 21(2) turns on provable close ties to Switzerland alongside the six years of marital union; supporting dossiers combine marriage and marital-union declarations, close-ties records, language credentials, and compliance extracts.'
              }
            ]
          }
        ]
      },
      {
        id: 'ukraine',
        name: 'Ukraine',
        guide: 'ukraine.html',
        routes: [
          {
            id: 'territorial-origin',
            name: 'Citizenship by territorial origin (Article 8)',
            source: 'Ukraine guide, "Citizenship by territorial origin and regulated dual status"',
            summary: 'Ukrainian citizenship for people with family or personal roots on Ukrainian territory before August 24, 1991. Since January 16, 2026, adult applicants must pass three state exams in person inside Ukraine.',
            openWhy: 'Article 8 of the Law on Citizenship of Ukraine allows individuals with pre-August 24, 1991 family or personal territorial roots to claim Ukrainian citizenship by territorial origin, bypassing standard multi-year residency rules. Under Law No. 4502-IX, effective January 16, 2026, and Cabinet of Ministers Resolution No. 1412, citizens of listed partner states including the United States file a declaration of recognition instead of renouncing their existing nationality.',
            questions: [
              {
                id: 'territorial-link',
                text: 'Were you, or a parent, grandparent, or great-grandparent of yours, born or permanently resident before August 24, 1991 on territory that became Ukraine, or within a listed historic Ukrainian state formation?',
                failIf: 'no',
                note: 'Article 8 defines eligibility through historical territorial ties prior to Ukrainian independence on August 24, 1991: the applicant, or a parent, grandparent, great-grandparent, full or half sibling, child, or grandchild, must have been born or permanently resided before that date on territory that became Ukraine or within listed historic Ukrainian state formations. Without that pre-1991 link, the territorial-origin route does not open.'
              },
              {
                id: 'aggressor-citizenship',
                text: 'Do you hold citizenship of the Russian Federation?',
                failIf: 'yes',
                note: 'Holding citizenship of an aggressor state such as the Russian Federation is strictly prohibited under the Law No. 4502-IX framework and triggers loss of Ukrainian nationality, so it bars this route regardless of the territorial link.'
              },
              {
                id: 'records',
                text: 'Can you document the pre-1991 territorial link and your lineage with archival or civil birth and residence records for each generation?',
                dependsIf: 'no',
                note: 'Evidentiary packets center on archival or civil birth and residence records substantiating the pre-August 24, 1991 territorial link, unbroken lineage vital records connecting the applicant to the qualifying relative, the three state examination certificates, and the declaration of recognition where applicable for approved-state citizens.'
              },
              {
                id: 'exams-travel',
                text: 'Are you able to travel in person to Ukraine to sit the three state exams — Ukrainian language at minimum B1 level, the Constitution of Ukraine, and Ukrainian history — at an authorized testing center inside Ukraine?',
                dependsIf: 'no',
                note: 'Starting January 16, 2026, adult Article 8 claimants must pass state examinations in Ukrainian language (minimum B1 level), the Constitution of Ukraine, and Ukrainian history. Official authorities confirm these computer-based exams cannot be sat at foreign embassies or consulates; applicants must travel in person to authorized testing centers inside Ukraine despite ongoing war conditions. Submitting the declaration of recognition never waives the three mandatory in-Ukraine exams.'
              }
            ]
          }
        ]
      },
      {
        id: 'united-kingdom',
        name: 'United Kingdom',
        guide: 'united-kingdom.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (Section 2, British Nationality Act 1981)',
            source: 'United Kingdom guide, "British Nationality Act 1981: Section 2 descent and Sections 3(2) and 3(5)"',
            summary: 'Automatic British citizenship passes only one generation born outside the United Kingdom: through a parent who is British otherwise than by descent. There is no general grandparent citizenship route, and the UK Ancestry visa is a Commonwealth-only visa, not a citizenship route.',
            openWhy: 'Under Section 2 of the British Nationality Act 1981, anyone born outside the United Kingdom on or after January 1, 1983 becomes a British citizen by descent automatically if at least one parent was British otherwise than by descent at their birth, and eligible adults apply directly for a British passport using civil birth records and evidence of the parent\u2019s UK status. UK law permits dual citizenship freely. Beyond that one generation, only the narrow under-18 registration provisions in Sections 3(2) and 3(5) operate.',
            questions: [
              {
                id: 'parent-otherwise-than-by-descent',
                text: 'Was at least one of your parents a British citizen otherwise than by descent when you were born — for example born, adopted, naturalized, or registered in the United Kingdom, rather than born abroad to a British parent?',
                openIf: 'yes',
                note: 'The British Nationality Act 1981 divides citizens into those British otherwise than by descent and those British by descent. Only a parent in the otherwise-than-by-descent class passes British citizenship automatically to children born outside the UK under Section 2.'
              },
              {
                id: 'parent-by-descent',
                text: 'Was at least one of your parents a British citizen by descent — born outside the United Kingdom to a British parent?',
                showIf: { q: 'parent-otherwise-than-by-descent', is: 'no' },
                failIf: 'no',
                note: 'Automatic British citizenship by descent stops strictly at one generation born outside the United Kingdom, and no general grandparent citizenship pathway exists: a UK-born grandparent alone gives an adult grandchild no automatic claim. The five-year UK Ancestry visa is not a citizenship route and is restricted to Commonwealth citizens (plus British Overseas Citizens, BOTCs, BN(O)s, and citizens of Zimbabwe), so a US-only citizen is ineligible for it unless they also hold a Commonwealth passport.'
              },
              {
                id: 'under-18-registration',
                text: 'Is the person this concerns under 18, with three continuous years of UK residence (total absences of no more than 270 days) — either by the British-by-descent parent, ending before the child\u2019s birth, with a grandparent who was British otherwise than by descent (Section 3(2)), or by the child and both parents immediately before applying (Section 3(5))?',
                showIf: { q: 'parent-by-descent', is: 'yes' },
                failIf: 'no',
                note: 'When a child is born abroad to a parent who is British solely by descent, automatic transmission ends. Sections 3(2) and 3(5) registration operates strictly before age 18, and both provisions require three continuous years of UK residence with total absences capped at 270 days; both routes close permanently at age 18.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with civil birth records and evidence of the parent\u2019s British status at the relevant time?',
                dependsIf: 'no',
                note: 'Eligible adults under Section 2 apply directly for a British passport using civil birth records and evidence of the parent\u2019s UK status. Section 3(5) registration additionally requires the written consent of both parents and good character from age 10.'
              }
            ]
          }
        ]
      },
      {
        id: 'venezuela',
        name: 'Venezuela',
        guide: 'venezuela.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by birth abroad (Article 32)',
            source: 'Venezuela guide, "Nationality by birth abroad (Article 32)"',
            summary: 'Venezuelan nationality by birth for persons born abroad under Article 32 of the Constitution of 1999: unconditional where both parents are Venezuelan by birth, conditional on residence in Venezuela or a declaration of will where one parent is, and subject to the 18/25 age windows where the parent is Venezuelan by naturalization.',
            openWhy: 'Article 32 of the Constitution makes a person born abroad Venezuelan by birth where both parents are Venezuelan by birth (Article 32(2)); where one parent is Venezuelan by birth, on establishing residence in Venezuela or declaring the will to adopt Venezuelan nationality (Article 32(3)); and where the parent is Venezuelan by naturalization, on establishing residence before eighteen and declaring the will before twenty-five (Article 32(4)). Article 34 provides that Venezuelan nationality is not lost by acquiring another nationality.',
            questions: [
              {
                id: 'both-parents-by-birth',
                text: 'Were both of your parents Venezuelan by birth?',
                note: 'Under Article 32(2), a person born in foreign territory to a father and a mother who are both Venezuelan by birth is Venezuelan by birth with no further condition. Where only one parent qualifies, Article 32(3) adds a condition, and a naturalized parent\u2019s child faces the age windows of Article 32(4).'
              },
              {
                id: 'one-parent-by-birth',
                text: 'Was at least one of your parents Venezuelan by birth?',
                showIf: { q: 'both-parents-by-birth', is: 'no' },
                note: 'Every birth-abroad category in Article 32 is defined by a parent\u2019s status. A Venezuelan grandparent does not transmit nationality on their own: the intervening parent must hold Venezuelan nationality by birth in their own right \u2014 including, where Article 32(3) applies to them, having perfected it through residence or a declaration \u2014 before the next generation can claim through them.'
              },
              {
                id: 'residence-or-declaration',
                text: 'Have you established your residence in Venezuela, or formally declared your will to adopt Venezuelan nationality?',
                showIf: { q: 'one-parent-by-birth', is: 'yes' },
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Article 32(3) conditions the status on establishing residence in Venezuela or declaring the will to adopt the nationality; skipping both acts leaves the claim unperfected. Under Article 10 of the Ley de Nacionalidad y Ciudadan\u00eda the declaration is inscribed in the Registro Civil of the jurisdiction of the parents\u2019 last domicile in Venezuela, and Venezuelan consulates register births abroad and issue a Venezuelan partida de nacimiento free of charge.'
              },
              {
                id: 'naturalized-parent',
                text: 'Was at least one of your parents Venezuelan by naturalization?',
                showIf: { q: 'one-parent-by-birth', is: 'no' },
                failIf: 'no',
                note: 'If neither parent was Venezuelan by birth or by naturalization, no Article 32 birth-abroad category applies: every category turns on a parent\u2019s status, and a grandparent transmits nothing directly. The remaining route is ordinary naturalization under Article 21 of the Ley de Nacionalidad y Ciudadan\u00eda \u2014 ten years of residence, reduced to five for nationals of Spain, Portugal, Italy, and Latin American and Caribbean countries.'
              },
              {
                id: 'age-windows',
                text: 'Did you establish residence in Venezuela before turning eighteen, and declare your will to adopt Venezuelan nationality before turning twenty-five?',
                showIf: { q: 'naturalized-parent', is: 'yes' },
                failIf: 'no',
                note: 'Article 32(4) sets both windows for the child of a naturalized Venezuelan: residence in Venezuela before eighteen and the declaration of will before twenty-five. Miss either deadline and the by-birth category closes, leaving ordinary naturalization under Article 21 of the Ley de Nacionalidad y Ciudadan\u00eda as the remaining route.'
              },
              {
                id: 'records',
                text: 'Can you document the claim for consular birth registration \u2014 your apostilled local birth certificate, the Venezuelan parent\u2019s c\u00e9dula de identidad, passport, and own partida de nacimiento (plus the naturalization gazette where a parent is naturalized), and the parents\u2019 last domicile address in Venezuela?',
                dependsIf: 'no',
                note: 'Births abroad are inscribed at Venezuelan consular offices, which exercise Registro Civil functions, and the consular registration act is free of charge under Article 55 of the Ley Org\u00e1nica de Servicio Consular. Sequence matters: the registration must be completed before a first passport appointment with SAIME, because the Venezuelan birth record is the principal requirement for issuing the passport.'
              }
            ]
          },
          {
            id: 'article-36',
            name: 'Recovery of nationality (Article 36)',
            source: 'Venezuela guide, "Renunciation and recovery of nationality"',
            summary: 'Recovery of Venezuelan nationality by birth under Article 36 of the Constitution and Article 16 of the Ley de Nacionalidad y Ciudadanía, by a person who formally renounced it, after no less than two years of domicile in Venezuela and the declaration of will to recover it.',
            openWhy: 'Article 36 of the Constitution and Article 16 of the Ley de Nacionalidad y Ciudadanía allow a person who renounced Venezuelan nationality by birth to recover it by becoming domiciled in the territory of the Republic for a period of no less than two years and manifesting the will to do so. Because Article 34 provides that nationality is not lost by acquiring another nationality, recovery is relevant only to those who completed a formal renunciation.',
            questions: [
              {
                id: 'venezuelan-by-birth',
                text: 'Were you yourself Venezuelan by birth?',
                failIf: 'no',
                note: 'Article 36 recovery restores nationality by birth to the person who renounced it; it is not an ancestry route for someone who never held it. A Venezuelan by naturalization who renounced recovers the nationality only by again meeting the naturalization requirements of Article 33 of the Constitution.'
              },
              {
                id: 'express-renunciation',
                text: 'Did you lose that nationality by an express renunciation before the competent Venezuelan authority \u2014 the Registro Civil, or a consulate if you renounced abroad?',
                dependsIf: 'no',
                note: 'Nationality by birth is lost only by express renunciation (Article 13 of the Ley), valid only once another nationality is held, and a renunciation made abroad produces no effect in Venezuela until it is inscribed in the Registro Civil (Article 15). Venezuelans who naturalized abroad without ever renouncing remain Venezuelan under Article 34 and do not need to recover anything.'
              },
              {
                id: 'two-years-domicile',
                text: 'Have you been domiciled in Venezuela for no less than two years, and are you ready to make the declaration of will to recover the nationality?',
                dependsIf: 'no',
                note: 'Article 36 of the Constitution and Article 16 of the Ley require both elements: domicile in the territory of the Republic for a period of no less than two years, followed by the declaration of will to recover the nationality, in the form the Regulation provides. The recovery cannot be completed from abroad without that residence period.'
              }
            ]
          }
        ]
      }
    ]
  };

  /* ---------- inquiry-form handoff ---------- */

  /* The inquiry form's route values (assets/form.js COUNTRY_ROUTES).
   * Every checker flow maps to "Descent" except the reacquisition
   * flows (Philippine RA 9225, Sri Lanka Section 19(2), Venezuela
   * Article 36), whose form route value is "Reacquisition", and
   * the marriage flows, whose form route value is "Marriage" (every
   * country with a marriage flow offers "Marriage" on its own form). */
  var FORM_ROUTES = {
    'philippines/ra-9225': 'Reacquisition',
    'sri-lanka/section-19': 'Reacquisition',
    'venezuela/article-36': 'Reacquisition',
    'brazil/marriage': 'Marriage',
    'croatia/marriage': 'Marriage',
    'france/marriage': 'Marriage',
    'germany/marriage': 'Marriage',
    'greece/marriage': 'Marriage',
    'ireland/marriage': 'Marriage',
    'italy/marriage': 'Marriage',
    'mexico/marriage': 'Marriage',
    'portugal/marriage': 'Marriage',
    'spain/marriage': 'Marriage',
    'ecuador/marriage': 'Marriage',
    'israel/marriage': 'Marriage',
    'jamaica/marriage': 'Marriage',
    'serbia/marriage': 'Marriage',
    'switzerland/marriage': 'Marriage'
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
    'belgium/descent': {
      'parent-belgian': 'Parent was a Belgian citizen at your birth',
      'parent-born-in-belgium': 'Belgian parent born in Belgium, or you were born in Belgium',
      'attribution-declaration': 'Parent signed a declaration of attribution before your 5th birthday',
      'retention-28-parent': 'Kept Belgian nationality past 28 (Article 22 retention step, ages 18-28)',
      'retention-28-attribution': 'Kept Belgian nationality past 28 (Article 22 retention step, ages 18-28)',
      'grandparent-belgian': 'Grandparent was a Belgian citizen',
      'parent-held-at-birth': 'Parent held Belgian citizenship when you were born',
      'records': 'Can document the claim with Belgian registry extracts and a translated birth certificate'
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
    'luxembourg/descent': {
      'parent-luxembourgish': 'Parent was a Luxembourgish national at your birth',
      'grandparent-luxembourgish': 'Grandparent (or adoptive parent) was a Luxembourgish national',
      'adult-vetting-signing': '18 or older; can sign in person in Luxembourg and provide criminal-record certificates',
      'great-grandparent-luxembourgish': 'Great-grandparent was a Luxembourgish national',
      'intervening-established': 'Parent or grandparent has established, or could first establish, Luxembourgish nationality',
      'records': 'Can document each generation and provide criminal-record certificates'
    },
    'mexico/descent': {
      'parent-national': 'Parent holds or held Mexican nationality',
      'mexican-ancestor': 'Mexican-born grandparent or other direct-line Mexican ancestor',
      'parent-registered': 'Parent already documented their own Mexican nationality',
      'records': 'Can produce certified proof of the parent\u2019s nationality and own birth record'
    },
    'netherlands/descent': {
      'parent-dutch': 'Parent held Dutch nationality on your birthdate',
      'clock-reset': '13-year clock reset with a Dutch passport, ID card, or Certificate of Possession',
      'latent-dutch': 'Born before Jan 1, 1985 to a Dutch mother and non-Dutch father (latent Dutch)',
      'former-dutch-loss': 'You or your parent lost Dutch citizenship under the 10-year or 13-year rule',
      'grandparent-dutch': 'Grandparent was a Dutch citizen',
      'parent-held-at-birth': 'Parent held Dutch nationality on your birthdate',
      'records': 'Can document each generation and the parent\u2019s Dutch status at your birth'
    },
    'norway/descent': {
      'parent-norwegian': 'Parent was a Norwegian citizen at your birth',
      'born-after-2006': 'Born on or after Sep 1, 2006',
      'pre-2006-transmission': 'Pre-2006 birth: Norwegian mother, or Norwegian father married to your mother',
      'retention-after-2006': 'Kept Norwegian citizenship past 22 (residence floors or UDI bibehold)',
      'retention-pre-2006': 'Kept Norwegian citizenship past 22 (residence floors or UDI bibehold)',
      'former-citizen': 'Personally held Norwegian citizenship and lost it before 2020',
      'grandparent-norwegian': 'Grandparent was a Norwegian citizen',
      'parent-held-at-birth': 'Parent held Norwegian citizenship when you were born',
      'records': 'Can document the claim with population-register or passport records and certificates'
    },
    'philippines/ra-9225': {
      'natural-born': 'Was a natural-born citizen of the Philippines',
      'lost-by-naturalization': 'Lost Philippine citizenship by naturalizing in another country',
      'records': 'Can document former natural-born status and the naturalization certificate'
    },
    'australia/descent': {
      'parent-citizen-at-birth': 'Parent was an Australian citizen at your birth',
      'parent-by-descent': 'Parent was a citizen by descent or under the adoption provisions',
      'parent-two-years': 'Parent spent a total of 2+ years present in Australia before the application',
      'records': 'Can document the claim with a full birth certificate and proof of the parent\u2019s citizenship at your birth'
    },
    'new-zealand/descent': {
      'parent-citizen': 'Parent was a New Zealand citizen at your birth',
      'parent-otherwise-than-descent': 'Parent was a citizen otherwise than by descent (born in NZ or by grant)',
      'stateless-exception': 'Would otherwise be stateless (Section 7(1)(b) exception)',
      'registration': 'Registered, or can register, descent with the Department of Internal Affairs (NZ$278)'
    },
    'sri-lanka/descent': {
      'parent-citizen': 'Parent was a Sri Lankan citizen at your birth',
      'registered-within-year': 'Birth registered within one year under Section 5(2)',
      'records': 'Can document the claim with birth, consular birth, and parents\u2019 certificates'
    },
    'sri-lanka/section-19': {
      'former-citizen': 'Was formerly a citizen of Sri Lanka',
      'ceased-by-naturalization': 'Citizenship ceased on voluntarily taking another citizenship',
      'category-a-g': 'Fits a dual citizenship category A to G',
      'records': 'Can assemble the Form \u2018S\u2019 file with affidavit, foreign citizenship certificate, and police clearance'
    },
    'venezuela/descent': {
      'both-parents-by-birth': 'Both parents Venezuelan by birth',
      'one-parent-by-birth': 'One parent Venezuelan by birth',
      'residence-or-declaration': 'Established residence in Venezuela or declared the will to adopt the nationality',
      'naturalized-parent': 'Parent Venezuelan by naturalization',
      'age-windows': 'Met the Article 32(4) windows (residence before 18, declaration before 25)',
      'records': 'Can document the claim for consular birth registration'
    },
    'venezuela/article-36': {
      'venezuelan-by-birth': 'Was Venezuelan by birth',
      'express-renunciation': 'Lost it by express renunciation before a Venezuelan authority',
      'two-years-domicile': 'Domiciled in Venezuela for 2+ years and ready to declare the will to recover'
    },
    'poland/descent': {
      'ancestor-post-1920': 'Ancestor held Polish citizenship on or after Jan 31, 1920',
      'loss-events': 'Ancestor lost Polish citizenship before the next generation was born',
      'records': 'Can document every generation with civil and archival records'
    },
    'finland/descent': {
      'parent-finnish': 'Parent was a Finnish citizen at your birth',
      'retention-kept': 'Kept Finnish citizenship past 22 (Section 34 connection or retention step)',
      'former-citizen': 'Personally held Finnish citizenship in the past',
      'grandparent-finnish': 'Grandparent was a Finnish citizen by birth',
      'residence-permit': 'Would consider Migri\u2019s descendant residence permit'
    },
    'france/descent-cnf': {
      'parent-french': 'Parent held French nationality at your birth',
      'direct-line': 'French ancestor in the direct line',
      'fifty-years': 'Family lived continuously outside France for over 50 years',
      'possession-detat': 'You or the transmitting parent held French documents or consular registration',
      'records': 'Can document the chain with French civil status extracts and legalized records'
    },
    'hungary/simplified-naturalisation': {
      'hungarian-ancestor': 'Ancestor held Hungarian citizenship',
      'unbroken-chain': 'May already be a citizen by birth through an unbroken chain',
      'spoken-hungarian': 'Can converse in Hungarian and write a handwritten biography in Hungarian',
      'records': 'Can document every generation with records and Hungarian translations'
    },
    'portugal/descent': {
      'parent-portuguese': 'Parent is a Portuguese citizen',
      'grandparent-portuguese': 'Grandparent is an original Portuguese citizen',
      'grandparent-kept': 'Grandparent never lost Portuguese nationality',
      'language-ties': 'Can show Portuguese language knowledge / effective ties to Portugal',
      'criminal-record': 'Can provide clean criminal record clearances'
    },
    'romania/article-11': {
      'within-third-degree': 'Within three degrees of the former Romanian citizen',
      'involuntary-loss': 'Ancestor lost Romanian citizenship involuntarily (e.g. 1940 territorial changes)',
      'language-exempt': 'Over 65, or the former Romanian citizen yourself',
      'b1-language': 'Can prove B1 Romanian or three years of study in Romanian',
      'records': 'Can document the line with apostilled certificates and archival proof'
    },
    'slovakia/descent': {
      'within-three-generations': 'Ancestor is a parent, grandparent, or great-grandparent',
      'born-in-slovakia': 'Ancestor born within present-day Slovakia',
      'czechoslovak-citizen': 'Ancestor actually held Czechoslovak citizenship',
      'records': 'Can prove it with Slovak archival records and apostilled generation records'
    },
    'spain/descent': {
      'spanish-parent': 'Parent is a Spanish citizen',
      'parent-originally-spanish': 'Parent was originally Spanish and born in Spain',
      'spanish-grandparent': 'Grandparent was originally Spanish',
      'dml-receipt': 'Democratic Memory Law receipt secured before Oct 22, 2025',
      'one-year-residence': 'Could live legally in Spain for one continuous year'
    },
    'ukraine/territorial-origin': {
      'territorial-link': 'Family born or resident on Ukrainian territory before Aug 24, 1991',
      'aggressor-citizenship': 'Holds Russian citizenship',
      'records': 'Can document the pre-1991 link and lineage with archival records',
      'exams-travel': 'Able to travel to Ukraine for the three state exams'
    },
    'united-kingdom/descent': {
      'parent-otherwise-than-by-descent': 'Parent was British otherwise than by descent',
      'parent-by-descent': 'Parent was British by descent',
      'under-18-registration': 'Under 18 with the three-year UK residence test met (Section 3(2) or 3(5))',
      'records': 'Can document the claim with birth records and evidence of the parent\u2019s status'
    },
    'brazil/marriage': {
      'indefinite-residence': 'Held indefinite-term residence in Brazil for 1+ year (CRNM)',
      'union-standing': 'Married to, or in a recognised stable union with, a Brazilian citizen, not separated',
      'portuguese': 'Can communicate in Portuguese, or exempt as a Portuguese-speaking national',
      'criminal-record': 'Can provide clean criminal clearances from Brazil and country of origin'
    },
    'croatia/marriage': {
      'permanent-residence': 'Holds approved permanent residence in Croatia and lives there',
      'marriage-registered': 'Marriage registered in Croatia; spouse\u2019s Croatian citizenship documented',
      'legal-standing': 'Can clear the legal-standing and constitutional-order checks'
    },
    'france/marriage': {
      'married-four-years': 'Married to a French citizen for 4+ years',
      'married-five-years': 'Married for 5+ years',
      'residence-or-consular': '3+ years legal residence in France since the wedding, or spouse on the consular register abroad',
      'community-of-life': 'Community of life uninterrupted; spouse kept French nationality throughout',
      'transcription-b2': 'Marriage transcribed in French registers; B2 French proven'
    },
    'germany/marriage': {
      'residence-three-years': 'Lived lawfully and habitually in Germany for 3+ years',
      'married-two-years': 'Married or in a registered partnership for 2+ years',
      'b1-civic': 'B1 German and civic exam benchmarks met',
      'self-support': 'Household self-supporting without welfare; clean criminal history'
    },
    'greece/marriage': {
      'resident-greece': 'Lives permanently and legally in Greece on an eligible permit',
      'common-child': 'Couple has a common child',
      'residence-three-years': 'Completed 3 years of legal residence in Greece',
      'residence-seven-years': 'Completed 7 years of continuous legal residence in Greece',
      'exams-transcription': 'Marriage transcribed in the Special Civil Registry; Greek B1 and civics exams passable'
    },
    'ireland/marriage': {
      'residence-island': '3 years reckonable residence on the island of Ireland in the last 5, final 12 months continuous',
      'married-three-years': 'Married or in a civil partnership for 3+ years, living together',
      'intention-character': 'Intends to keep residing on the island; good character requirements met'
    },
    'italy/marriage': {
      'duration': 'Married 3+ years abroad or 2+ years resident in Italy (halved with minor children)',
      'marriage-intact': 'Marriage legally intact, no separation, until the decree',
      'b1-italian': 'Certified B1 Italian proven',
      'transcription-aire': 'Marriage transcribed in Italy; spouse\u2019s AIRE registration current',
      'criminal-record': 'Clean criminal clearances from origin and residence countries since age 14'
    },
    'mexico/marriage': {
      'residence-two-years': '2 continuous years lawful residence in Mexico on an INM resident card',
      'marriage-household': 'Marriage documented 2+ years; continuing marital household in Mexico',
      'exams-spanish': 'Adult; Spanish ability and SRE history/culture exams passable',
      'records': 'Can produce INM cards, apostilled translated birth certificate, passport copies'
    },
    'portugal/marriage': {
      'married-three-years': 'Married or in a de facto union for more than 3 years',
      'union-recognised': 'Marriage transcribed in Portugal, or de facto union recognised by a Portuguese court',
      'ties': 'Can show effective ties to the Portuguese community',
      'criminal-record': 'Can provide clean criminal record clearances'
    },
    'spain/marriage': {
      'residence-one-year': 'Holds, or will complete, 1 year of continuous legal residence in Spain',
      'married-one-year': 'Married 1+ year at filing, no legal or de facto separation',
      'registry-exams': 'Marriage recorded in the Spanish Civil Registry; CCSE and DELE A2 passable',
      'criminal-record': 'Can prove civic conduct through clean criminal clearances'
    },
    'ecuador/marriage': {
      'two-years': '2+ years since the marriage or registered de facto union',
      'domicile-ecuador': 'Principal domicile inside Ecuador',
      'regular-status': 'Holds a valid regular LOMH residence status (not visitor or asylum categories)',
      'interview-records': 'Can complete Cancilleria vetting and interview with the full dossier'
    },
    'israel/marriage': {
      'law-of-return': 'Independently qualifies under the Law of Return',
      'legally-married': 'Legally married to an Israeli citizen',
      'entry-center-of-life': 'Can enter with advance clearance and keep center of life in Israel (B/1 stage, then 4 years A/5)',
      'presence': 'Can meet the presence rules (3 of 4 A/5 years in Israel, final 2 continuous)',
      'genuine-marriage-records': 'Can document genuine shared life and pass PIBA interviews and audits'
    },
    'jamaica/marriage': {
      'spouse-jamaican': 'Married to a Jamaican citizen',
      'police-record': 'Can obtain a police clearance issued within the last 6 months',
      'dossier': 'Can assemble the full Form R1 dossier in duplicate'
    },
    'serbia/marriage': {
      'married-three-years': 'Married to a Serbian citizen for 3+ years',
      'permanent-settlement': 'Holds approved permanent settlement (stalno nastanjenje) in Serbia',
      'statement-records': 'Can file the certified allegiance statement with the supporting records'
    },
    'switzerland/marriage': {
      'spouse-eligible': 'Spouse held Swiss citizenship at the marriage and is still living',
      'lives-in-switzerland': 'Lives in Switzerland with the Swiss spouse',
      'union-three-years': 'Married and in stable marital union for 3+ years (domestic track)',
      'residence-five-years': '5 total years of Swiss residence, incl. the full final 12 months',
      'integration': 'Integration proven: B1 spoken / A2 written language, public order, self-sufficiency',
      'union-six-years': 'Married and in marital union for 6+ years (abroad track)',
      'close-ties': 'Can prove close ties to Switzerland'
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
