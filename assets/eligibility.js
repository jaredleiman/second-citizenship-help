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
        id: 'albania',
        name: 'Albania',
        guide: 'albania.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by origin (Article 6)',
            source: 'Albania guide, "Citizenship by birth and by Albanian origin (Article 6)"',
            summary: 'Citizenship by origin under Article 6 of Law No. 113/2020 for foreign nationals who prove direct lineal kinship up to the third degree (parent, grandparent, or great-grandparent) to an ancestor of Albanian citizenship or origin — no seven-year residence and no Albanian language testing.',
            openWhy: 'Article 6 of Law No. 113/2020 "On Citizenship" grants citizenship by origin to foreign nationals who legally document direct ascending kinship up to and including the third degree (parent, grandparent, or great-grandparent) to an ancestor of Albanian citizenship or origin. Origin applicants are excused from the seven-year continuous residence requirement and from the Albanian language and constitutional-history examinations that apply to Article 8 naturalisation, and Albania permits dual citizenship.',
            questions: [
              {
                id: 'direct-line-within-third-degree',
                text: 'Is your Albanian ancestor in your direct line within the third degree — a parent, grandparent, or great-grandparent?',
                failIf: 'no',
                note: 'Article 6 caps citizenship by origin strictly at the third degree of direct ascending kinship: parent (first degree), grandparent (second degree), or great-grandparent (third degree). Fourth-generation descendants (great-great-grandparents) and collateral relatives such as aunts, uncles, or cousins do not qualify under Article 6.'
              },
              {
                id: 'ancestor-status-proof',
                text: 'Can official records substantiate that ancestor\u2019s Albanian citizenship or origin — such as Albanian civil-status registry or archival records?',
                dependsIf: 'no',
                note: 'Article 6 demands legally verifiable civil-registry or historical evidence establishing the ancestor\u2019s Albanian citizenship or origin. Family lore, surnames, or uncertified foreign records cannot substitute for official documentary proof of the ancestral link.'
              },
              {
                id: 'records',
                text: 'Can you document every link with apostilled civil birth, marriage, and death certificates tracing the line down from the ancestor, with certified Albanian translations and clean criminal record clearances?',
                dependsIf: 'no',
                note: 'Documentary proof turns on apostilled civil birth, marriage, and death certificates tracing every link down from the ancestor, official Albanian civil-status registry or archival records confirming the ancestor\u2019s Albanian citizenship or origin, certified Albanian translations, criminal record clearances, and identity documents. Every file also undergoes character and national-security vetting confirming the applicant poses no threat to public order or national security.'
              }
            ]
          }
        ]
      },
      {
        id: 'antigua-and-barbuda',
        name: 'Antigua and Barbuda',
        guide: 'antigua-and-barbuda.html',
        routes: [
          {
            id: 'investment',
            name: 'Citizenship by Investment Programme (CIP)',
            source: 'Antigua and Barbuda guide, "Four Statutory CIP Pathways and the Mandatory 5-Day Physical Presence Rule"',
            summary: 'Citizenship by investment under the Citizenship by Investment Act of 2013 and its August 2024 amendments, administered by the Citizenship by Investment Unit (CIU): NDF contribution of US$230,000, UWI Fund of US$260,000, approved real estate of US$300,000, or approved business investment of US$1,500,000 — with a mandatory five-day physical presence in the first five years.',
            openWhy: 'Principal applicants aged 18 or older with clean criminal histories who clear CIU due diligence may apply, together with eligible dependents, under the four statutory routes of the Citizenship by Investment Act and Regulations, and Antigua and Barbuda permits dual and multiple citizenship without requiring renunciation of prior nationality. Every application must be submitted through a CIU-licensed agent — direct self-filing is not permitted — and headline minimums are never all-inclusive totals: mandatory government processing, due-diligence, interview-vetting, and licensed-agent fees apply on top. Caribbean CBI minimums and vetting rules remain subject to ongoing United States and European Union regulatory scrutiny and can tighten further.',
            questions: [
              {
                id: 'inv-ndf',
                text: 'Can you make the National Development Fund (NDF) contribution of at least US$230,000 (covering a single applicant or a family of up to four)?',
                anyOf: 'investment',
                note: 'The NDF requires a minimum non-refundable contribution of US$230,000 for a single applicant or a family of up to four, effective August 1, 2024 under the amended regulations that followed the March 2024 Caribbean MOA (US$200,000 regional floor).'
              },
              {
                id: 'inv-uwi',
                text: 'Can you make the University of the West Indies (UWI) Fund contribution of at least US$260,000 (for a family of six or more)?',
                anyOf: 'investment',
                note: 'The UWI Fund requires a minimum contribution of US$260,000 for larger families of six or more members and includes a one-year tuition-only UWI scholarship for one family member.'
              },
              {
                id: 'inv-real-estate',
                text: 'Can you purchase at least US$300,000 in government-approved real estate and hold it for at least five years?',
                anyOf: 'investment',
                note: 'Approved Real Estate requires purchasing at least US$300,000 in a government-approved project held for at least five years.'
              },
              {
                id: 'inv-business',
                text: 'Can you commit at least US$1,500,000 as a sole investor in an approved business investment (or participate in an approved joint business venture subject to its higher aggregate threshold)?',
                anyOf: 'investment',
                note: 'Approved Business Investment requires at least US$1,500,000 for a sole investor or participation in an approved joint business venture subject to a higher aggregate statutory threshold.'
              },
              {
                id: 'agent-and-diligence',
                text: 'Are you aged 18 or older with a clean criminal history, and able to file through a CIU-licensed agent with certified civil-status records, police clearances, verified source-of-funds and net-worth documentation, and mandatory interview compliance as directed by the CIU?',
                dependsIf: 'no',
                note: 'Direct self-filing is not permitted: every application must be submitted through a CIU-licensed agent, accompanied by certified civil-status records, police clearances from all relevant jurisdictions, verified source-of-funds and net-worth documentation, escrow or contribution commitments, and mandatory interview compliance. Budgeting only the headline contribution or property price is one of the guide\u2019s named traps.'
              },
              {
                id: 'five-day-presence',
                text: 'Will you spend at least five days physically present in Antigua and Barbuda during the first five calendar years after acquiring citizenship?',
                dependsIf: 'no',
                note: 'Although no residency is required before filing, initial CIP passports remain valid for five years, and renewing the initial five-year passport depends on satisfying the five-day stay. Failing to comply exposes the citizen to statutory deprivation (revocation) of citizenship by the Minister with zero refund of contributions or property investments.'
              }
            ],
            anyGroups: {
              investment: {
                note: 'The CIP requires at least one of the four statutory options: an NDF contribution of US$230,000, a UWI Fund contribution of US$260,000, approved real estate of US$300,000 held five years, or an approved business investment of US$1,500,000 as a sole investor. Without one of those, the guide identifies no investment route.'
              }
            }
          }
        ]
      },
      {
        id: 'argentina',
        name: 'Argentina',
        guide: 'argentina.html',
        routes: [
          {
            id: 'option',
            name: 'Citizenship by option for children of native Argentines (Article 1(2))',
            source: 'Argentina guide, "Citizenship by option for children of native Argentines"',
            summary: 'The option (opción a la nacionalidad) under Article 1, Section 2 of Citizenship Law No. 346: foreign-born children of a native Argentine parent may opt for Argentine nationality through a consulate abroad or RENAPER in Argentina, with no minimum residence in Argentina.',
            openWhy: 'Article 1, Section 2 of Citizenship Law No. 346 grants foreign-born children of native Argentine parents the legal right to opt for Argentine nationality (opción a la nacionalidad argentina) — a civil right grounded in parentage rather than a discretionary naturalization grant, placing an approved applicant in the same legal standing as a native Argentine citizen. Applications can be initiated outside Argentina through the Argentine consulate covering the applicant\u2019s residence, or inside Argentina through RENAPER, without any minimum residence stay in Argentina, and Law 346 does not require the applicant to renounce a prior nationality.',
            questions: [
              {
                id: 'parent-native',
                text: 'Was at least one of your parents a native Argentine citizen (argentino nativo)?',
                failIf: 'no',
                note: 'The statutory hook is strictly parental and native: at least one parent must be a native Argentine citizen (argentino nativo). Having an Argentine grandparent alone does not directly trigger Article 1, Section 2 if the intervening parent never held native Argentine status.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with certified proof of your parent\u2019s native Argentine birth and identity (an Argentine birth certificate and DNI) and your own apostilled or legalized foreign birth record establishing filiation, with sworn Spanish translations where the records are not in Spanish?',
                dependsIf: 'no',
                note: 'Option files depend on certified proof of the parent\u2019s native Argentine birth and identity (an Argentine birth certificate and DNI), the applicant\u2019s apostilled or legalized foreign birth record establishing filiation, sworn Spanish translations by a public translator where foreign records are not in Spanish, and current identification documents for the parties.'
              }
            ]
          }
        ]
      },
      {
        id: 'armenia',
        name: 'Armenia',
        guide: 'armenia.html',
        routes: [
          {
            id: 'ethnic-descent',
            name: 'Simplified citizenship for ethnic Armenians (Article 13(3))',
            source: 'Armenia guide, "Simplified acquisition under Article 13(3)"',
            summary: 'Simplified acquisition of Armenian citizenship under Article 13(3) of the Law on Citizenship for persons of Armenian ethnic origin, with exemption from the three-year residence period, the Armenian language exam, and the Constitution test — eligibility turns strictly on documentary proof of Armenian ethnicity.',
            openWhy: 'Article 13(3) of Armenia\u2019s Law on Citizenship grants persons of Armenian ethnic origin simplified access to nationality: complete exemption from the three-year permanent residence mandate, waiver of the Armenian language proficiency exam, and waiver of the Constitution test. Citizenship is conferred by Presidential decree and completed on taking the citizenship oath, the state duty is 50,000 AMD, and Armenia fully permits dual citizenship. Since January 2026, intake runs through the unified electronic portal (mcs-citizenship.am) before originals are presented at an Armenian embassy or consulate abroad or in Armenia.',
            questions: [
              {
                id: 'ethnicity-document',
                text: 'Can you prove Armenian ethnicity with an official document — a civil status record (your own, a parent\u2019s, a grandparent\u2019s, or a sibling\u2019s birth or marriage certificate) that expressly lists Armenian ethnicity or nationality, an official foreign-state document confirming Armenian ethnicity, or a baptism certificate from a government-listed Armenian church that explicitly states the Armenian ethnicity of you or your parent?',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Armenian nationality law evaluates heritage strictly through documentary authority. Carrying a traditional Armenian surname, speaking fluent Armenian, or citing oral family history carries zero independent legal weight: an official civil record or a listed-church baptism document explicitly noting Armenian ethnicity is mandatory, duly apostilled or consular-legalized where issued abroad and paired with a notarized Armenian translation. Which documents exist in your family\u2019s case, and whether they carry the required ethnicity wording, is a fact a firm needs to check.'
              },
              {
                id: 'portal-filing',
                text: 'Are you able to initiate the filing electronically through the Migration and Citizenship Service portal (mcs-citizenship.am) and then present the original apostilled and translated records in person at an Armenian embassy or consulate, or in Armenia?',
                dependsIf: 'no',
                note: 'Effective January 2026 under Government Decree No. 97-N of January 22, 2026, every applicant must register, upload the required supporting files, and schedule submission digitally through mcs-citizenship.am prior to appearing with original apostilled and translated records at an Armenian embassy or consulate abroad or inside Armenia. Walk-in paper submissions without the portal step are not accepted.'
              }
            ]
          }
        ]
      },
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
        id: 'bolivia',
        name: 'Bolivia',
        guide: 'bolivia.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by birth through a Bolivian parent (Article 141)',
            source: 'Bolivia guide, "Citizenship by Descent (Nacionalidad por Nacimiento)"',
            summary: 'Bolivian nationality by birth under Article 141 of the 2009 Constitution for anyone born abroad to a Bolivian mother or father — no generational cap and no age deadline in the constitutional text, but transmission runs sequentially through each parent, and claimants over age 12 register through SERECI administrative verification rather than direct consular inscription.',
            openWhy: 'Article 141(I) of Bolivia\u2019s 2009 Constitution makes any person born outside Bolivian territory to at least one Bolivian mother or Bolivian father Bolivian by birth (nacionalidad por nacimiento), with no generational cap and no age deadline, and Article 143(I) protects dual and multiple citizenship. Because nationality flows from a parent, multi-generation claims follow a sequential chain: the intervening parent\u2019s own Bolivian birth and nationality must be formally inscribed in SERECI before that parent transmits documented status to the next generation.',
            questions: [
              {
                id: 'parent-bolivian',
                text: 'Was at least one of your parents a Bolivian citizen?',
                failIf: 'no',
                note: 'Article 141 links birthright nationality to a Bolivian mother or father, not directly to a grandparent. Without a Bolivian parent, the guide identifies no descent route; foreign nationals without Bolivian parentage fall under the Article 142 residence naturalization rules instead.'
              },
              {
                id: 'chain-registered',
                text: 'If your Bolivian connection runs through a grandparent or earlier ancestor, has the intervening parent\u2019s own Bolivian birth and nationality been formally inscribed in SERECI?',
                showIf: { q: 'parent-bolivian', is: 'yes' },
                dependsIf: 'no',
                note: 'Grandchildren born abroad cannot leapfrog straight from a Bolivian grandparent\u2019s records; the intervening parent\u2019s own Bolivian birth and nationality must be formally inscribed in SERECI first before that parent transmits documented status to the next generation. Families attempting to register a grandchild using only a grandparent\u2019s certificates stall until that step is done.'
              },
              {
                id: 'age-track',
                text: 'Are you (or is the child being registered) age 12 or younger, so the direct consular birth inscription applies?',
                showIf: { q: 'parent-bolivian', is: 'yes' },
                note: 'Although Article 141 contains no age ceiling, consular practice restricts straightforward consular birth inscription to children up to age 12, with the child, the Bolivian parent or parents, and two adult non-relative witnesses present. Claimants aged 12 to 18 and adults aged 18 or older instead complete a stricter SERECI administrative verification confirming filiation and verifying that no prior Bolivian birth entry already exists — an adult claim remains possible, but on the verification track, not same-day consular registration.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with an original or legalized foreign civil-registry birth certificate, apostilled or legalized with an official Spanish translation where issued in another language, plus proof of your Bolivian parent\u2019s nationality (a Bolivian cédula de identidad, valid Bolivian passport, or SERECI birth certificate)?',
                dependsIf: 'no',
                note: 'Core evidence centers on the applicant\u2019s foreign civil-registry birth certificate, apostilled or legalized and accompanied by an official Spanish translation whenever issued in another language, proof of the Bolivian parent\u2019s nationality such as a cédula de identidad, valid Bolivian passport, or SERECI birth certificate, together with the hospital live-birth certificate (certificado de nacido vivo) and the parents\u2019 marriage certificate where applicable. Short-form, untranslated, or un-apostilled records halt consular intake.'
              }
            ]
          }
        ]
      },
      {
        id: 'bosnia',
        name: 'Bosnia and Herzegovina',
        guide: 'bosnia.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by origin (Article 6)',
            source: 'Bosnia guide, "Citizenship by origin and diaspora registration"',
            summary: 'Citizenship by origin under Article 6 of the Law on Citizenship of Bosnia and Herzegovina for children of BiH citizens born abroad — automatic where both parents were BiH citizens, but a child born abroad to only one BiH citizen parent must be registered before turning 23.',
            openWhy: 'Under Article 6 of the Law on Citizenship of Bosnia and Herzegovina, a child born to two BiH citizen parents acquires BiH citizenship by descent regardless of birthplace, with no age bar on later entry into the citizens\u2019 register; a child born in BiH with at least one BiH citizen parent, or born abroad to one BiH citizen parent who would otherwise be stateless, likewise acquires citizenship by origin. A child born abroad to only one BiH citizen parent who holds another nationality acquires it only if registration is filed before age 23.',
            questions: [
              {
                id: 'parent-bih',
                text: 'Was at least one of your parents a citizen of Bosnia and Herzegovina when you were born?',
                failIf: 'no',
                note: 'Article 6 origin turns on a parent\u2019s BiH citizenship at the time of the birth. Beyond first-generation parental origin, Bosnia and Herzegovina does not maintain an unlimited multi-generation diaspora citizenship scheme without intervening parental registration; without a BiH parent, the guide identifies no descent route.'
              },
              {
                id: 'both-parents-or-born-in-bih',
                text: 'Were both of your parents citizens of Bosnia and Herzegovina when you were born, or were you born in Bosnia and Herzegovina?',
                showIf: { q: 'parent-bih', is: 'yes' },
                openIf: 'yes',
                note: 'A child born to two BiH citizen parents acquires BiH citizenship by descent regardless of whether the birth happened inside Bosnia and Herzegovina or abroad, and subsequent entry into the citizens\u2019 register is not barred by the age-23 cutoff. A child born inside Bosnia and Herzegovina with at least one BiH citizen parent likewise acquires citizenship by origin.'
              },
              {
                id: 'age-23-registration',
                text: 'You were born abroad to only one BiH citizen parent: has an application to record your citizenship been submitted to the competent domestic authority or a diplomatic-consular mission before your 23rd birthday — or are you still under 23 and able to file before it?',
                showIf: { q: 'both-parents-or-born-in-bih', is: 'no' },
                failIf: 'no',
                note: 'Under Article 6(1)(d), a child born abroad to only one BiH citizen parent who holds another nationality at birth acquires BiH citizenship by descent only if an application to record citizenship is submitted before the applicant reaches age 23. Failure to apply before turning 23 closes that statutory one-parent descent path permanently. (A child who would otherwise be stateless is treated differently under Article 6.)'
              },
              {
                id: 'records',
                text: 'Can you document the claim with municipal civil extracts confirming your BiH parent\u2019s registered citizenship and entity record (Federation of BiH, Republika Srpska, or Brčko District), an apostilled foreign birth certificate, and certified translations into an official language of BiH?',
                dependsIf: 'no',
                note: 'Because state-level BiH citizenship operates alongside entity citizenship, descent files depend on municipal civil extracts confirming the BiH parent\u2019s registered citizenship and entity record, apostilled foreign birth certificates for the child, marriage records where relevant, certified translations into an official language of BiH, and valid identity records. Unrecorded parental marriages, name discrepancies, or conflict-era gaps in municipal books halt applications until the underlying domestic civil records are verified or restored.'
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
        id: 'bulgaria',
        name: 'Bulgaria',
        guide: 'bulgaria.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent and Bulgarian origin (Article 15)',
            source: 'Bulgaria guide, "Citizenship by descent and Bulgarian origin"',
            summary: 'Facilitated naturalisation under Article 15 of the Bulgarian Citizenship Act for people of Bulgarian ethnic origin, people whose parent is or was a Bulgarian citizen, and people fully adopted by a Bulgarian citizen — with direct ascending kinship capped at the third degree and origin verified by the Ministry of Justice since the 2021 reform.',
            openWhy: 'Article 15 of the Bulgarian Citizenship Act establishes a facilitated naturalisation route for individuals of Bulgarian ethnic origin, individuals whose parent is a Bulgarian citizen or died as a Bulgarian citizen, and individuals adopted by a Bulgarian citizen under full adoption. Article 15 applicants need no five years of permanent residence in Bulgaria, no proof of Bulgarian income or employment, and no formal language exam certificate, and they are explicitly exempt from renouncing their existing foreign nationality. Since the March 2021 amendments (State Gazette No. 21/2021), origin is verified directly by the Ministry of Justice in a single-stage procedure — the former SABA Certificate of Bulgarian Origin stage was abolished.',
            questions: [
              {
                id: 'qualifying-link',
                text: 'Do you fall into one of the Article 15 groups — a person of Bulgarian ethnic origin, a person whose parent is or was a Bulgarian citizen, or a person fully adopted by a Bulgarian citizen?',
                failIf: 'no',
                note: 'Article 15 covers three defined groups: individuals of Bulgarian ethnic origin, individuals whose parent is a Bulgarian citizen or died as a Bulgarian citizen, and individuals adopted by a Bulgarian citizen under full adoption. A child of a Bulgarian citizen also acquires Bulgarian citizenship directly by origin at birth. Outside these groups, the guide identifies only the Article 12 residence naturalisation track.'
              },
              {
                id: 'within-third-degree',
                text: 'For an ethnic-origin claim, is the Bulgarian ancestor in your direct ascending line within the third degree — a parent, grandparent, or great-grandparent?',
                showIf: { q: 'qualifying-link', is: 'yes' },
                failIf: 'no',
                note: 'Under amended Article 15(2), ethnic-origin applicants must prove direct ascending kinship up to and including the third degree (a parent, grandparent, or great-grandparent) to at least one ancestor of Bulgarian origin. Collateral relatives such as aunts, uncles, or cousins do not qualify, nor do fourth-generation descendants.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with official civil birth, marriage, and death certificates connecting every generation up to the third degree, plus official municipal, civil, archival, or historical documents verifying the ancestor\u2019s Bulgarian citizenship or Bulgarian ethnic origin?',
                dependsIf: 'no',
                note: 'Under amended Article 15(2), family traditions or unsupported declarations of Bulgarian heritage carry no weight: the Ministry of Justice requires official public, municipal, ecclesiastical, or historical records establishing that a direct ascendant held Bulgarian citizenship or recorded Bulgarian origin. Files also include clean criminal record clearances, medical certification, autobiographical details, and certified Bulgarian translations, and Ministry of Justice and consular procedures involve an administrative interview conducted in Bulgarian.'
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
        id: 'chile',
        name: 'Chile',
        guide: 'chile.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by descent (Article 10 No. 2)',
            source: 'Chile guide, "Citizenship by descent for children and grandchildren"',
            summary: 'Chilean nationality under Article 10 No. 2 of the Constitution for people born abroad whose parent or grandparent acquired Chilean nationality by birth in Chile, by Carta de Nacionalización, or by special grace — documented by consular birth inscription, with sequential registration where the link is a grandparent.',
            openWhy: 'Under Article 10 No. 2 of Chile\u2019s Constitution, individuals born outside Chile to a Chilean mother or father hold Chilean nationality provided at least one direct ascendant in the first or second degree (a parent or a grandparent) acquired Chilean nationality by birth within Chilean territory, by Carta de Nacionalización, or by special grace. The rule covers children and grandchildren of Chile-born or naturalized Chileans, documented via consular birth inscription (Inscripción Consular de Nacimiento) at a Chilean consulate abroad or directly before the Civil Registry inside Chile, with no age-18 cutoff on the inscription itself.',
            questions: [
              {
                id: 'qualifying-ascendant',
                text: 'Do you have a parent or grandparent who acquired Chilean nationality by birth in Chile, by Carta de Nacionalización, or by special legislative grace?',
                failIf: 'no',
                note: 'Article 10 No. 2 expressly anchors descent to a direct ascendant in the first or second degree (parent or grandparent) who became Chilean by birth in Chilean territory, naturalization letter, or special grace. Great-grandchildren whose parents and grandparents were all born abroad fall outside the constitutional descent clause and must use residency routes instead.'
              },
              {
                id: 'chain-registered',
                text: 'If your qualifying link is a grandparent, has the intervening parent\u2019s own birth been inscribed in Chilean civil records? (Answer Yes if your qualifying link is a parent.)',
                showIf: { q: 'qualifying-ascendant', is: 'yes' },
                dependsIf: 'no',
                note: 'When an applicant\u2019s qualifying territorial link is a grandparent rather than a parent, the chain cannot skip a generation: the intervening parent must first have their own birth inscribed in Chilean civil records before the grandchild\u2019s inscription is processed. A grandchild claim filed while the intervening parent remains unregistered stalls until the parent\u2019s entry is established first.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with certified Chilean birth or naturalization records for the qualifying parent or grandparent, apostilled foreign birth certificates for each generation down to you, and certified Spanish translations where applicable?',
                dependsIf: 'no',
                note: 'Consular and civil-registry inscriptions turn on certified Chilean birth or naturalization records for the qualifying parent or grandparent, apostilled foreign birth certificates for each generation down to the applicant, certified Spanish translations where applicable, and valid identification documents for declarants and applicants.'
              }
            ]
          }
        ]
      },
      {
        id: 'colombia',
        name: 'Colombia',
        guide: 'colombia.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by birth abroad (Article 96)',
            source: 'Colombia guide, "Colombian nationality by birth abroad (Article 96)"',
            summary: 'Colombian nationality by birth under Article 96 of the Constitution for children born abroad to a Colombian mother or father, documented by registering the birth at a Colombian consulate or establishing domicile in Colombia.',
            openWhy: 'Article 96 of Colombia\u2019s Political Constitution establishes that children born outside Colombia to a Colombian father or mother acquire Colombian nationality by birth when they either subsequently establish domicile inside Colombian territory or register their birth at a Colombian consular office. Consular civil birth registration (Registro Civil de Nacimiento) formalizes citizenship directly at no consular fee for both minors and adults presenting in person, and Article 96 protects dual nationality: acquiring another nationality never causes loss of Colombian status.',
            questions: [
              {
                id: 'parent-colombian',
                text: 'Was at least one of your parents a Colombian citizen?',
                failIf: 'no',
                note: 'Article 96 ties birthright status abroad directly to a Colombian parent. Having a Colombian-born grandparent alone does not open the registration pathway unless the intervening parent first holds documented Colombian citizenship, and without a Colombian parent the guide identifies no descent route.'
              },
              {
                id: 'chain-documented',
                text: 'If your Colombian connection runs through a grandparent, does the intervening parent already hold documented Colombian citizenship (evidenced by an original Colombian cédula de ciudadanía)? (Answer Yes if your parent is directly the Colombian citizen.)',
                showIf: { q: 'parent-colombian', is: 'yes' },
                dependsIf: 'no',
                note: 'Where a grandparent was born in Colombia and the intervening foreign-born parent never documented Colombian citizenship, that parent must first register and obtain Colombian documentation before passing status to the next generation — a grandchild cannot bypass an undocumented parent.'
              },
              {
                id: 'records',
                text: 'Can you complete the registration step — registering your birth at a Colombian consulate or establishing domicile in Colombia — with your apostilled or legalized foreign civil birth certificate (with an official Spanish translation if issued in another language) and your Colombian parent\u2019s original cédula de ciudadanía?',
                dependsIf: 'no',
                note: 'Without one of the two legal acts — consular registration or domicile in Colombia — foreign birth to a Colombian parent does not produce documented Colombian nationality: skipping registration leaves the applicant without a Colombian civil record, cédula, or passport. Registration files turn on the applicant\u2019s apostilled or legalized foreign civil birth certificate with an official Spanish translation if issued in another language, the Colombian parent\u2019s original cédula de ciudadanía (and a valid foreign passport for any non-Colombian parent), valid identity documents for adult registrants, and the registrant\u2019s verified blood group and Rh factor.'
              }
            ]
          }
        ]
      },
      {
        id: 'costa-rica',
        name: 'Costa Rica',
        guide: 'costa-rica.html',
        routes: [
          {
            id: 'descent',
            name: 'Birthright registration before age 25 (Article 13(2))',
            source: 'Costa Rica guide, "Citizenship by descent and the age-25 constitutional cutoff"',
            summary: 'Costa Rican citizenship by birth under Article 13(2) of the Constitution for foreign-born children of a Costa Rican-by-birth parent — held only if the birth is registered with the TSE or a Costa Rican consulate before the child turns 25.',
            openWhy: 'Under Article 13(2) of Costa Rica\u2019s Political Constitution, a child born outside Costa Rica to a Costa Rican-by-birth father or mother holds Costa Rican citizenship by birth solely if officially registered before age 25 — by the Costa Rican parent while the child is a minor, or personally by the adult child via Opción de Nacionalidad through the Civil Registry and TSE Sección de Opciones y Naturalizaciones or a Costa Rican consulate before the 25th birthday. Costa Rica permits dual and multiple citizenship in full; under Articles 16 and 17, Costa Rican nationality is irrenunciable and survives foreign naturalization.',
            questions: [
              {
                id: 'parent-by-birth',
                text: 'Was at least one of your parents Costa Rican by birth?',
                failIf: 'no',
                note: 'Article 13(2) birthright registration runs through a Costa Rican-by-birth father or mother. Without one, the guide identifies no descent route; the remaining path is residence-based naturalization under Article 14.'
              },
              {
                id: 'registered-before-25',
                text: 'Was your birth registered through the Tribunal Supremo de Elecciones (TSE) or a Costa Rican consulate before your 25th birthday — or are you still under 25 and able to complete registration before it?',
                failIf: 'no',
                note: 'The age-25 ceiling is absolute: turning 25 without completing registration permanently closes the birthright track. Unregistered individuals aged 25 or older have no retroactive descent option and must instead relocate and pursue residence-based naturalization under Article 14, requiring five years of official residence for Central Americans, Ibero-Americans, and Spaniards by birth, or seven years for US citizens and other nationalities.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with official proof of your parent\u2019s Costa Rican-by-birth nationality and your own apostilled and officially translated foreign birth certificate?',
                dependsIf: 'no',
                note: 'Timely filings prior to age 25 rely on official proof of the parent\u2019s Costa Rican-by-birth nationality, the applicant\u2019s apostilled and officially translated foreign birth certificate, current identification, and formal registration documents submitted to the TSE or a consular office.'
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
        id: 'cyprus',
        name: 'Cyprus',
        guide: 'cyprus.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent and registration',
            source: 'Cyprus guide, "Citizenship by descent and consular registration"',
            summary: 'Registration as a citizen of the Republic of Cyprus under the Civil Registry Law for people born to a Cypriot citizen parent and adults of Cypriot origin descending from qualifying Cypriot ancestors — no investment and no years of residence on the island.',
            openWhy: 'Under the Civil Registry Law administered by the Civil Registry Department of the Ministry of Interior, individuals born to a Cypriot citizen parent and adults of Cypriot origin descending from qualifying Cypriot ancestors may register as citizens of the Republic of Cyprus without investing capital or completing years of residence on the island, and Cyprus permits dual citizenship. Registration categories differ by the applicant\u2019s age, birthplace, historical date of birth, and how the Cypriot parent held or acquired citizenship, so each category applies its own statutory test. Cyprus has no citizenship-by-investment program: the Cyprus Investment Programme closed permanently on November 1, 2020, and the Regulation 6(2) investment route confers permanent residence only.',
            questions: [
              {
                id: 'cypriot-parent-or-ancestor',
                text: 'Were you born to a Cypriot citizen parent, or do you descend from a qualifying Cypriot ancestor?',
                failIf: 'no',
                note: 'Descent registration under the Civil Registry Law is for individuals born to a Cypriot citizen parent and adults of Cypriot origin descending from qualifying Cypriot ancestors. Without such a parent or ancestor, the guide identifies no descent route — and no investment route to citizenship exists, since the Cyprus Investment Programme was permanently abolished on November 1, 2020.'
              },
              {
                id: 'ancestor-registry-entry',
                text: 'Can your parent\u2019s or ancestor\u2019s exact Cypriot civil registry entry be confirmed, including how they held or acquired Cypriot citizenship (for example, born in Cyprus, by descent, or through historical British-subject status tied to Cyprus)?',
                dependsIf: 'no',
                note: 'Because each registration category applies its own statutory test, confirming the parent\u2019s or ancestor\u2019s exact Cypriot civil registry entry comes first. Misidentifying the registration category is a common failure: registration depends on the applicant\u2019s age, birthplace, and whether the Cypriot parent held citizenship at the applicant\u2019s birth or through earlier historical status, and incomplete Cypriot civil registry extracts or unrecorded foreign marriages prevent the Civil Registry Department from validating the lineage.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with official Cypriot birth and citizenship records for the parent or qualifying ancestor, apostilled foreign civil birth and marriage certificates tracing uninterrupted parentage, and certified translations where records are not in English or Greek?',
                dependsIf: 'no',
                note: 'Descent files turn on official Cypriot birth and citizenship records for the parent or qualifying ancestor, apostilled foreign civil birth and marriage certificates tracing uninterrupted parentage, parental identity copies, certified translations where non-English or non-Greek records appear, and valid identity documents.'
              }
            ]
          }
        ]
      },
      {
        id: 'czechia',
        name: 'Czechia',
        guide: 'czechia.html',
        routes: [
          {
            id: 'section-31',
            name: 'Citizenship by declaration (Section 31(3))',
            source: 'Czechia guide, "Citizenship by declaration and ordinary descent"',
            summary: 'Acquisition of Czech citizenship by declaration under Section 31(3) of Act No. 186/2013 Coll. for children and grandchildren of former Czech or Czechoslovak citizens who lost nationality before January 1, 2014 — no residence in Czechia, no Czech language exam, and no renunciation.',
            openWhy: 'Since the September 2019 amendment (Act No. 207/2019 Coll.), Section 31(3) of the Czech Citizenship Act lets an individual declare Czech citizenship if at least one parent or grandparent held Czech or Czechoslovak citizenship and lost it before January 1, 2014. Declarations under Section 31 impose no prior residency period in Czechia, no Czech language examination, and no obligation to give up existing foreign citizenship. Separately, children born to at least one Czech citizen acquire Czech citizenship directly at birth under Act No. 186/2013 Coll.',
            questions: [
              {
                id: 'former-citizen-ancestor',
                text: 'Did at least one of your parents or grandparents hold Czech or Czechoslovak citizenship and lose it before January 1, 2014?',
                failIf: 'no',
                note: 'Section 31(3) ties eligibility to the original pre-2014 former citizen: the parent or grandparent must have held Czech or Czechoslovak citizenship and lost it before January 1, 2014. Great-grandchildren remain excluded under current statute and cannot bypass the two-generation cap by having a living parent declare first, because eligibility does not cascade across adult generations.'
              },
              {
                id: 'disqualifiers',
                text: 'Does any Section 31 disqualifier apply: the ancestor lost Czechoslovak citizenship under the 1945 Beneš Decrees or the 1946 Czechoslovak-Soviet treaty covering Transcarpathian Ukraine; the ancestor became, or would have become, a citizen of the Slovak Socialist Republic on January 1, 1969; or you hold Slovak citizenship?',
                failIf: 'yes',
                note: 'Section 31 expressly bars declarations where the ancestor lost Czechoslovak citizenship under the 1945 Beneš Decrees (affecting persons of German or Hungarian nationality) or the 1946 treaty, where the ancestor\u2019s legal link fell to the Slovak Socialist Republic on January 1, 1969, or where the declarant holds Slovak citizenship. Families with ancestors born in present-day Slovakia must examine Slovakia\u2019s separate Citizenship Act instead.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with Czech or historical Czechoslovak vital records and archival citizenship and loss confirmations establishing how and when the parent or grandparent ceased to be a citizen prior to January 1, 2014, plus apostilled foreign birth and marriage certificates linking every generation?',
                dependsIf: 'no',
                note: 'Proving birth in Czech territory does not alone satisfy Section 31: authorities require documentary proof establishing both that the parent or grandparent held Czech or Czechoslovak citizenship and the exact date and statutory basis on which that citizenship was lost prior to January 1, 2014. Declaration dossiers turn on Czech or historical Czechoslovak vital records, archival citizenship and loss confirmations, apostilled foreign birth and marriage certificates linking every generation, certified Czech translations, and valid identity records.'
              }
            ]
          }
        ]
      },
      {
        id: 'denmark',
        name: 'Denmark',
        guide: 'denmark.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent and age-22 retention (Sections 1 and 8)',
            source: 'Denmark guide, "Descent: Section 1 parental transmission and Section 8 retention benchmarks"',
            summary: 'Danish citizenship by descent under Section 1 of the Danish Nationality Act (Indfødsretsloven), passing automatically from a Danish parent at birth, subject to the pre-July 1, 2014 rules for unmarried Danish fathers abroad and to automatic loss at age 22 under Section 8 for born-abroad dual nationals without statutory ties to Denmark or another Nordic country.',
            openWhy: 'Under Section 1 of Indfødsretsloven, every child born on or after July 1, 2014 receives Danish citizenship at birth if their father, mother, or co-mother holds Danish citizenship, irrespective of whether the parents are married or where the birth takes place, and Denmark has permitted full dual citizenship since September 1, 2015. Born-abroad dual nationals keep that citizenship past age 22 only by meeting a Section 8 benchmark or obtaining retention from the Ministry of Immigration and Integration before the 22nd birthday.',
            questions: [
              {
                id: 'parent-danish',
                text: 'Did at least one of your parents hold Danish citizenship when you were born?',
                failIf: 'no',
                note: 'Section 1 transmits Danish citizenship from a parent at birth; there is no direct grandparent route. Former Danish nationals who voluntarily acquired another citizenship before September 1, 2015 generally forfeited Danish nationality at the time of that foreign naturalization, so a parent who lost Danish status before your birth could not transmit it.'
              },
              {
                id: 'pre-2014-father-bar',
                text: 'Were you born outside Denmark before July 1, 2014 to an unmarried Danish father and a foreign mother?',
                showIf: { q: 'parent-danish', is: 'yes' },
                failIf: 'yes',
                failOutcome: 'depends',
                note: 'Gender-neutral automatic transmission from an unmarried Danish father abroad began on July 1, 2014. A child born outside Denmark before that date to an unmarried Danish father and a foreign mother did not acquire Danish nationality automatically at birth under the historical marital rules — whether any other basis applies to such a case is a fact a firm needs to check against the rules in force at the birth.'
              },
              {
                id: 'retention-22',
                text: 'Were you born outside Denmark, and do you also hold another citizenship? If so, did you keep Danish citizenship past age 22 — before your 22nd birthday, did you complete at least three months of continuous residence in Denmark registered in the CPR, accumulate at least twelve months of visits to Denmark, live at least seven years in another Nordic country (Norway, Sweden, Finland, or Iceland), or obtain a retention decision from the Ministry of Immigration and Integration (filing is recommended between ages 20 and 21)? Answer Yes if you were born in Denmark, hold only Danish citizenship, or are still under 22.',
                showIf: { q: 'parent-danish', is: 'yes' },
                openIf: 'yes',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Under Section 8, unless losing Danish citizenship would leave the individual stateless, nationality lapses automatically on turning 22 without one of the statutory benchmarks: three months of CPR-registered residence in Denmark, twelve months of cumulative visits, or seven years of residence in another Nordic country under Section 8 stk. 3 — residence in a non-Nordic EU state does not count as statutory equivalence. However, the Court of Justice of the European Union\u2019s September 5, 2023 ruling in Case C-689/21 requires an individualized EU-law proportionality assessment in qualifying age-22 cases, allowing eligible past refusals to seek reopening — so whether your case can be reopened or assessed proportionately is a fact a firm needs to check.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with CPR extracts, a citizenship certificate, or passport history proving your parent\u2019s Danish nationality on your birthdate, paired with your full birth certificate (and, for pre-July 1, 2014 paternal lines, your parents\u2019 marriage certificate)?',
                dependsIf: 'no',
                note: 'Birthright confirmation requires CPR extracts, citizenship certificates, or passport history proving the parent\u2019s Danish nationality on the applicant\u2019s birthdate, paired with a full birth certificate and (for pre-July 1, 2014 paternal lineages) the parents\u2019 marriage certificate. Retention filings rely on CPR registration history, travel and stay logs, Nordic domicile records, Danish language documentation, and evidence of EU family or professional links where Case C-689/21 proportionality is asserted.'
              }
            ]
          }
        ]
      },
      {
        id: 'dominica',
        name: 'Dominica',
        guide: 'dominica.html',
        routes: [
          {
            id: 'investment',
            name: 'Citizenship by investment',
            source: 'Dominica guide, "Dominica citizenship by investment pathways"',
            summary: 'Direct citizenship by investment under Section 101 of the 1978 Constitution, Section 20 of the Citizenship Act, and the Citizenship by Investment Regulations 2024 (S.R.O. No. 8 of 2024): an Economic Diversification Fund contribution from US$200,000 or approved real estate from US$200,000 plus government fees — with an EU-negotiated programme conclusion scheduled for January 1, 2030.',
            openWhy: 'Dominica\u2019s scheme grants direct nationality through either an Economic Diversification Fund contribution or approved real estate, with no physical stay mandated before or after approval, and dual and multiple nationality are permitted under Chapter VII of the Constitution and the Citizenship Act, so approved investors retain prior citizenships without renunciation. On November 29, 2026, Dominica formally announced an EU-negotiated structured conclusion taking effect on January 1, 2030; existing statutory minimums, mandatory interviews, and enhanced background checks remain fully applicable throughout the transition period.',
            questions: [
              {
                id: 'inv-edf',
                text: 'Can you make the non-refundable Economic Diversification Fund (EDF) contribution — US$200,000 for a lone applicant, or US$250,000 for a main applicant with up to three qualifying dependants (with US$25,000 per additional dependant under 18 or US$40,000 per additional dependant aged 18 or older)?',
                anyOf: 'investment',
                note: 'Minimum EDF contributions under S.R.O. No. 8 of 2024 stand at US$200,000 for a lone applicant and US$250,000 for a main applicant applying alongside up to three qualifying dependants; every additional qualifying dependant adds US$25,000 if aged under 18 or US$40,000 if aged 18 or older. Brochures citing pre-2024 pricing were superseded on June 28, 2024.'
              },
              {
                id: 'inv-real-estate',
                text: 'Can you purchase an approved unit or equity interest in a CBIU-designated real estate development for at least US$200,000, plus the mandatory government administration fees on approval (US$75,000 single, or US$100,000 for a main applicant plus up to three dependants, plus extra-dependant charges), and hold the property for at least three years (five years if reselling to a subsequent CBI applicant)?',
                anyOf: 'investment',
                note: 'The US$200,000 real estate figure is the minimum qualifying purchase price only; S.R.O. No. 8 of 2024 imposes separate mandatory government administration fees upon approval, and approved property must be held for at least three years from the grant of citizenship, extending to five years if the owner plans to resell the interest to a subsequent CBI applicant.'
              },
              {
                id: 'agent-and-interview',
                text: 'Are you able to lodge the dossier through a CBIU-licensed Authorised Agent (with the US$1,000 per-application processing fee), and can every applicant aged 16 or older in the file complete the mandatory interview?',
                dependsIf: 'no',
                note: 'Direct self-filing with the CBIU is prohibited; every dossier must be lodged through a CBIU-licensed Authorised Agent alongside a US$1,000 per-application processing fee and supporting due diligence records, and every applicant aged 16 or older must complete a mandatory interview. Foreign nationals already residing in Dominica receive no reduction on CBI capital floors or Authorised Agent mandates.'
              }
            ],
            anyGroups: {
              investment: {
                note: 'Dominica\u2019s programme requires one of two qualifying capital channels: an Economic Diversification Fund contribution (from US$200,000) or an approved real estate purchase (from US$200,000 plus government administration fees). Without one of those, the guide identifies no investment route.'
              }
            }
          }
        ]
      },
      {
        id: 'dominican-republic',
        name: 'Dominican Republic',
        guide: 'dominican-republic.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by origin and birth transcription (Article 18(4))',
            source: 'Dominican Republic guide, "Nationality by origin and birth transcription (descent)"',
            summary: 'Dominican nationality by origin under Article 18(4) of the Constitution for foreign-born children of a Dominican parent, converted into Dominican civil records, a cédula, and a passport through a MIREX consular birth declaration or a JCE transcription of the foreign birth record.',
            openWhy: 'Under Article 18, numerals 1 and 4 of the Constitution, sons and daughters of a Dominican father or mother are Dominican nationals by origin regardless of whether they were born in Dominican territory or abroad, and regardless of acquiring another nationality from their country of birth; Article 20 expressly permits dual nationality. Foreign-born children of Dominican parents do not apply for residency: they record their birth through a Consular Birth Declaration at a Dominican consulate under MIREX, or by Transcription of Foreign Birth Record (Transcripción de Acta de Nacimiento Extranjera) filed with the Central Electoral Board (JCE), after which the JCE issues the transcribed Dominican birth extract used to obtain a cédula de identidad y electoral and a Dominican passport.',
            questions: [
              {
                id: 'parent-dominican',
                text: 'Was at least one of your parents a Dominican national?',
                failIf: 'no',
                note: 'The constitutional link runs through a Dominican parent: Article 18(4) ties foreign-born nationality by origin to having a Dominican father or mother. Having a Dominican-born grandparent does not open Article 18(4) directly when the parent in between never held documented Dominican nationality.'
              },
              {
                id: 'chain-documented',
                text: 'If your Dominican connection runs through a grandparent, has the intervening parent\u2019s own Dominican nationality been transcribed and documented in JCE records? (Answer Yes if your parent is directly the Dominican national.)',
                showIf: { q: 'parent-dominican', is: 'yes' },
                dependsIf: 'no',
                note: 'An intervening foreign-born parent generally needs to transcribe and document their own Dominican nationality with the JCE before their child\u2019s birth can be recorded as a child of a Dominican citizen.'
              },
              {
                id: 'records',
                text: 'Can you complete the documentation step — a consular birth declaration or a JCE transcription — with an updated, original foreign birth certificate bearing an apostille (or consular and MIREX legalization for non-Hague jurisdictions), an official Spanish translation where the record is not in Spanish, and your Dominican parent\u2019s valid cédula or Dominican passport?',
                dependsIf: 'no',
                note: 'Constitutional status and official identity documentation are distinct: Article 18(4) status alone does not issue travel or identity documents. Without first completing a MIREX consular birth declaration or a JCE transcription of the apostilled foreign birth record, an applicant cannot obtain a Dominican cédula or passport. Files also turn on the Dominican parent\u2019s Dominican birth extract where needed, foreign identity proof for registrants over 15, and a witness holding a Dominican cédula when declaring through a consulate.'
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
        id: 'el-salvador',
        name: 'El Salvador',
        guide: 'el-salvador.html',
        routes: [
          {
            id: 'investment',
            name: 'Freedom Visa contribution naturalization (Article 156)',
            source: 'El Salvador guide, "Adopting El Salvador Freedom Visa terms"',
            summary: 'Accelerated naturalization by financial contribution through the Adopting El Salvador Freedom Visa, grounded in Article 156 of the Ley Especial de Migración y Extranjería as amended by Legislative Decree No. 918: a US$1,000,000 non-refundable contribution in Bitcoin (BTC) or Tether (USDT), capped at 1,000 grants per year — with no published implementing regulation, so operational specifics are confirmed case by case.',
            openWhy: 'The Freedom Visa is a contribution-based naturalization mechanism administered through adoptingelsalvador.gob.sv under reformed Article 156: a US$1,000,000 non-refundable contribution in BTC or USDT covering the principal applicant, a spouse, and dependent children under 18, subject to a hard annual cap of 1,000 participants per year. Salvadoran law does not require Freedom Visa naturalization candidates to renounce existing citizenships. Two cautions from the guide frame the whole route: El Salvador has published no comprehensive implementing regulation (reglamento), so procedural mechanics, documentary lists, and vetting expectations are clarified strictly case by case; and naturalized citizens fall under Constitution Article 94\u2019s irrevocable loss rules.',
            questions: [
              {
                id: 'contribution',
                text: 'Can you make the US$1,000,000 non-refundable contribution in Bitcoin (BTC) or Tether (USDT)?',
                failIf: 'no',
                note: 'The statute and portal establish a US$1,000,000 non-refundable contribution covering the principal applicant, a spouse, and dependent children under 18, subject to a hard annual cap of 1,000 participants per year. Both the deposit and the primary contribution are denominated on the portal strictly in BTC or USDT, notwithstanding the January 29, 2025 Bitcoin Law reform (Legislative Decree No. 199).'
              },
              {
                id: 'deposit-and-thin-rules',
                text: 'Can you start with the non-refundable US$999 initial application and processing deposit in BTC or USDT (credited toward the US$1,000,000 if approved), accepting that no codified public rulebook, binding processing durations, or exhaustive fee tables exist and that vetting requirements are confirmed case by case during intake?',
                dependsIf: 'no',
                note: 'Filing opens with an online submission and a non-refundable US$999 deposit payable in BTC or USDT. Beyond the statutory amendment in Decree No. 918 and the brief summary on adoptingelsalvador.gob.sv, Salvadoran authorities have not published codified eligibility sub-rules, binding processing durations, or exhaustive secondary fee tables; any third-party claim of fixed processing weeks or unpublished exemptions lacks official regulatory backing.'
              },
              {
                id: 'article-94-loss',
                text: 'Can you avoid the Constitution Article 94 loss triggers for naturalized citizens — residing for more than two consecutive years in your country of origin, or staying outside El Salvador for more than five consecutive years without legal permission?',
                dependsIf: 'no',
                note: 'Naturalized Salvadorans do not share the permanent protection Article 91 affords Salvadorans by birth: under Article 94, naturalized citizenship is permanently and unrecoverably forfeited if the holder resides more than two consecutive years in their country of origin or remains absent from El Salvador for more than five consecutive years without legal permission, with no right to recover it.'
              }
            ]
          }
        ]
      },
      {
        id: 'estonia',
        name: 'Estonia',
        guide: 'estonia.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by birth and pre-1940 legal continuity',
            source: 'Estonia guide, "Citizenship by birth and pre-1940 legal continuity"',
            summary: 'Confirmation of Estonian citizenship by birth through unbroken legal continuity from citizens of the Republic of Estonia before the Soviet occupation on June 16, 1940 — no fixed generational limit, established before the Police and Border Guard Board (PPA) rather than by naturalisation.',
            openWhy: 'Estonian nationality law rests on the state-continuity doctrine linking the modern Republic of Estonia directly to the independent republic that existed before June 16, 1940: a child acquires Estonian citizenship at birth whenever at least one parent held Estonian citizenship at the moment of the child\u2019s birth, so pre-1940 citizens and their descendants form an unbroken chain of citizens by birth with no fixed numerical generation limit. Eligible descendants do not apply for naturalisation; they establish their preexisting birthright status before the Police and Border Guard Board (PPA) in order to obtain an Estonian passport or identity card.',
            questions: [
              {
                id: 'pre-1940-chain',
                text: 'Do you descend in an unbroken line from a citizen of the Republic of Estonia before June 16, 1940 — meaning each generation\u2019s parent held Estonian citizenship at the next child\u2019s birth?',
                failIf: 'no',
                note: 'The legal continuity route applies strictly to individuals who were citizens of the Republic of Estonia prior to June 16, 1940 and their unbroken descendants. Ancestors who moved into Estonia during the Soviet occupation without pre-1940 Estonian citizenship do not open the birthright descent path, and a break in the chain — a generation whose parent did not hold Estonian citizenship at their birth — breaks birthright transmission.'
              },
              {
                id: 'dual-status',
                text: 'Do you also hold another nationality?',
                note: 'Dual citizenship requires careful legal precision in Estonia. The Citizenship Act states that an Estonian citizen may not hold another country\u2019s citizenship, but the Constitution provides that citizenship acquired by birth cannot be taken away — so a person who holds Estonian citizenship by birth alongside another nationality acquired at birth cannot be forcibly deprived of Estonian citizenship. Estonia does not, however, endorse voluntary acquisition of additional nationalities outside that by-birth safeguard, and naturalisation in Estonia strictly requires giving up prior nationality. Never assume dual status applies identically across every personal history.'
              },
              {
                id: 'records',
                text: 'Can you document the chain with National Archives of Estonia records proving your ancestor\u2019s pre-June 16, 1940 Estonian citizenship (such as population lists, pre-war passports, or parish records) and unbroken civil birth and marriage certificates connecting every generation?',
                dependsIf: 'no',
                note: 'Archival evidence centers on National Archives of Estonia records proving the ancestor\u2019s pre-June 16, 1940 Estonian citizenship (such as population lists, pre-war passports, or parish records), unbroken civil birth and marriage certificates connecting every generation, certified translations, and identity documents. Note that Estonia\u2019s e-Residency program provides digital business authentication only and confers neither physical residence rights nor any path to citizenship.'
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
        id: 'grenada',
        name: 'Grenada',
        guide: 'grenada.html',
        routes: [
          {
            id: 'investment',
            name: 'Citizenship by investment',
            source: 'Grenada guide, "Grenada citizenship by investment categories"',
            summary: 'Direct citizenship by investment under the Citizenship by Investment Act, 2013 and Section 99 of the 1973 Constitution, administered by the Investment Migration Agency (IMA Grenada): a National Transformation Fund contribution of US$235,000, or IMA-approved real estate from US$270,000 (shared) or US$350,000 (sole ownership) plus a US$50,000 government contribution and a five-year hold.',
            openWhy: 'Grenada provides citizenship directly upon approval rather than an interim residence card, and Section 99 of the Grenada Constitution Order 1973 together with the Citizenship Act explicitly allows dual and multiple nationality, so successful candidates keep existing citizenships without renunciation and face no prior residency prerequisite. One limit the guide states plainly: under Section 5902 of the US AMIGOS Act (Pub. L. 117-263), an individual who acquired Grenadian nationality by financial investment and never previously held US E status must establish continuous domicile in Grenada for at least three years before qualifying for a US E-1 or E-2 treaty visa. IMA Grenada Circular No. 4 of 2026 (December 1, 2026) also reports the European Commission\u2019s proposed transition timetable (intake through January 31, 2029, file completion through December 31, 2029, proposed closure January 1, 2030), while bilateral discussions continue without a finalized wind-down agreement.',
            questions: [
              {
                id: 'inv-ntf',
                text: 'Can you make the one-time, non-refundable National Transformation Fund (NTF) contribution of US$235,000 (covering a single applicant or a household of up to four, with supplemental charges for extra dependants)?',
                anyOf: 'investment',
                note: 'The NTF route entails a one-time, non-refundable transfer of US$235,000 covering either a single applicant or a household of up to four people (main applicant plus up to three dependants), with supplemental charges for extra dependants, under the July 1, 2024 amendment regulations (S.R.O. No. 12 and No. 15 of 2024).'
              },
              {
                id: 'inv-real-estate',
                text: 'Can you invest in an IMA-approved tourism accommodation or real estate project — a shared or fractional co-investment unit from US$270,000, or a sole-ownership unit from US$350,000 — plus the separate mandatory government contribution of US$50,000 (for the principal investor and up to three dependants), and hold the asset for five years?',
                anyOf: 'investment',
                note: 'US$270,000 applies strictly to approved shared or fractional co-investment units, whereas sole ownership begins at US$350,000; both options require an additional US$50,000 government contribution for up to four applicants and a binding five-year holding period. Confusing the share tier, sole ownership, and the US$50,000 state fee is one of the guide\u2019s named pitfalls.'
              },
              {
                id: 'agent-and-interview',
                text: 'Are you able to file exclusively through an IMA-registered Authorised Local Agent, and can the main applicant, spouse, financial sponsors, and dependants aged 17 and older complete the mandatory online interviews?',
                dependsIf: 'no',
                note: 'IMA Grenada does not accept direct filings from private individuals; every submission passes through IMA-registered Authorised Local Agents. Under IMA Grenada Circular No. 9 of 2023, mandatory online interviews apply to main applicants, spouses, financial sponsors, and dependants aged 17 and older. Required records encompass identity and civil-status papers, dependency proofs, police clearance certificates, source-of-funds evidence, and escrow or purchase contracts for approved developments.'
              }
            ],
            anyGroups: {
              investment: {
                note: 'Grenada\u2019s programme requires one of two statutory routes: a National Transformation Fund contribution of US$235,000, or an IMA-approved real estate investment (from US$270,000 shared or US$350,000 sole ownership, plus a US$50,000 government contribution and a five-year hold). Without one of those, the guide identifies no investment route.'
              }
            }
          }
        ]
      },
      {
        id: 'guatemala',
        name: 'Guatemala',
        guide: 'guatemala.html',
        routes: [
          {
            id: 'descent',
            name: 'Guatemalteco de origen registration (Article 144)',
            source: 'Guatemala guide, "Guatemalteco de Origen Registration Through MINEX and RENAP"',
            summary: 'Registration of Guatemalan nationality of origin under Article 144 of the Constitution for children born abroad to a Guatemalan father or mother, entered into RENAP in Guatemala or via diplomatic transmission through MINEX consulates — no age cutoff, though filings after 60 business days become extemporaneous registration.',
            openWhy: 'Article 144 of Guatemala\u2019s Constitution designates children born abroad to a Guatemalan father or Guatemalan mother as guatemaltecos de origen who cannot be deprived of that nationality, and no constitutional age cutoff extinguishes the status. Births are entered into the Registro Nacional de las Personas (RENAP) either in Guatemala or via diplomatic transmission through Ministry of Foreign Affairs (MINEX) consulates, which assign a Código Único de Identificación (CUI). Dual citizenship is safeguarded for guatemaltecos de origen under Article 144 and Articles 3 and 5 of the Ley de Nacionalidad (Decree 1613, as amended by Decree 86-96).',
            questions: [
              {
                id: 'parent-guatemalan',
                text: 'Was at least one of your parents a Guatemalan citizen?',
                failIf: 'no',
                note: 'The constitutional grant operates strictly from parent to child under Article 144. A grandchild cannot register directly off a Guatemalan grandparent\u2019s civil entry; without a Guatemalan parent, the guide identifies no descent route.'
              },
              {
                id: 'chain-inscribed',
                text: 'If your Guatemalan connection runs through a grandparent, has the intervening parent already been inscribed with RENAP as a Guatemalan citizen? (Answer Yes if your parent is directly the Guatemalan citizen.)',
                showIf: { q: 'parent-guatemalan', is: 'yes' },
                dependsIf: 'no',
                note: 'Grandchildren born abroad must build an unbroken sequential registry chain: the intervening parent must first be inscribed with RENAP as a Guatemalan citizen so that a registered Guatemalan parent appears in official records. Submitting a grandchild\u2019s foreign birth certificate alongside a grandparent\u2019s RENAP record fails unless the intervening parent has already completed RENAP registration.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with a full long-form foreign birth certificate, apostilled or legalized with an official sworn Spanish translation where required, plus a recent RENAP birth certification and valid Guatemalan DPI or passport for your Guatemalan parent?',
                dependsIf: 'no',
                note: 'RENAP and MINEX require a recent RENAP birth certification and valid Guatemalan DPI or passport for the Guatemalan parent, plus a valid foreign passport (and birth certificate where requested) for the non-Guatemalan parent. Timing governs procedure even though it never revokes nationality: births submitted within 60 business days follow ordinary inscription, while later filings are extemporaneous (inscripción extemporánea), carrying a Q25.00 RENAP base late-registration fee and frequently requiring notarial protocolization (testimonio de protocolización) by a Guatemalan notary for adult claimants before RENAP enters the birth. Short-form abstracts lacking full parental details, missing apostilles, or spelling discrepancies routinely halt inscription until corrected.'
              }
            ]
          }
        ]
      },
      {
        id: 'honduras',
        name: 'Honduras',
        guide: 'honduras.html',
        routes: [
          {
            id: 'descent',
            name: 'Birthright descent (Article 23(2))',
            source: 'Honduras guide, "Birthright Descent (Por Nacimiento) and the Age-21 RNP Cutoff"',
            summary: 'Honduran nationality by birth under Article 23(2) of the 1982 Constitution for children born abroad to a father or mother who is Honduran by birth — consulates register applicants under 21, while adults 21 and older file directly before the RNP Secretaría General in Honduras.',
            openWhy: 'Article 23(2) of the 1982 Constitution grants birthright nationality (hondureño por nacimiento) to children born abroad when at least one parent is Honduran by birth, and Interpretative Decree No. 13-2001 confirms that a parent who was themselves born abroad can transmit that status onward once they legally accredit their own jus sanguinis standing as Honduran by birth. Under Article 28, no Honduran by birth can be deprived of nationality, and birthright citizens retain Honduran citizenship even after acquiring foreign nationality.',
            questions: [
              {
                id: 'parent-by-birth',
                text: 'Was at least one of your parents Honduran by birth (por nacimiento) — including a parent born abroad who has legally accredited their own Honduran-by-birth status under Decree No. 13-2001?',
                failIf: 'no',
                note: 'Article 23(2) restricts overseas birthright transmission strictly to children of a Honduran father or mother por nacimiento. Children born abroad to a parent who obtained Honduran nationality solely through naturalization under Article 24 are barred from birthright descent and do not qualify for birthright registration.'
              },
              {
                id: 'filing-jurisdiction',
                text: 'Are you under age 21?',
                note: 'Age determines where an application must be lodged, not whether the birthright exists. Honduran consulates abroad handle ordinary birth registration for applicants under age 21 and remit those entries to the central Registro Nacional de las Personas (RNP). Once an applicant turns 21, ordinary consular intake closes: claimants aged 21 and older must petition the Secretaría General of the RNP inside Honduras, appearing personally or acting through a licensed Honduran attorney authorized via power of attorney (carta poder).'
              },
              {
                id: 'records',
                text: 'Can you document the claim with an apostilled or legalized foreign birth certificate (with an official Spanish translation authenticated by the SRECI where submitted in Honduras) and a certified Honduran birth certificate (certificación de acta de nacimiento) proving your parent\u2019s por nacimiento status?',
                dependsIf: 'no',
                note: 'Supporting files require an apostilled or legalized foreign birth certificate, an official Spanish translation authenticated by the Secretaría de Relaciones Exteriores y Cooperación Internacional (SRECI) whenever submitted in Honduras, a certified Honduran birth certificate proving the parent\u2019s por nacimiento status, valid Honduran DNI or passport copies for the Honduran parent, a passport copy for the foreign parent, and a formal petition addressed to the RNP Commissioners (with carta poder if represented at 21 or older).'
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
        id: 'india',
        name: 'India',
        guide: 'india.html',
        routes: [
          {
            id: 'oci',
            name: 'Overseas Citizen of India (OCI) registration — a status, not citizenship',
            source: 'India guide, "Overseas Citizen of India (OCI) status under Section 7A"',
            summary: 'Registration as an Overseas Citizen of India (OCI) cardholder under Section 7A of the Citizenship Act, 1955 — a lifelong multiple-entry visa status, not Indian citizenship. India strictly prohibits dual citizenship, and no citizenship-by-descent, marriage, residency, or investment track appears in the guide.',
            openWhy: 'Despite its title, OCI is a lifelong multiple-entry visa status rather than Indian citizenship: under Section 7B, an OCI cardholder remains a foreign citizen rather than an Indian national, with broad parity with Non-Resident Indians (NRIs) in economic, financial, and educational fields, but no right to vote, no eligibility for Indian constitutional or government offices, and an express bar on purchasing agricultural land, plantation properties, or farmhouses in India. India strictly prohibits dual citizenship under Article 9 of the Constitution and Section 9 of the Citizenship Act, so acquiring foreign nationality terminates Indian citizenship. OCI registration is administered by the Ministry of Home Affairs (MHA) through Indian diplomatic missions and the official OCI Services portal.',
            questions: [
              {
                id: 'cat-former-citizen',
                text: 'Were you a citizen of India on or after January 26, 1950, eligible to become a citizen of India on January 26, 1950, or did you belong to a territory that became part of India after August 15, 1947?',
                anyOf: 'category',
                note: 'The first Section 7A category covers former Indian citizens and the 1950-baseline origin class. Former Indian citizens who naturalized abroad without formally surrendering their old Indian passport also face compliance delays before OCI approval.'
              },
              {
                id: 'cat-descendant',
                text: 'Are you a child, grandchild, or great-grandchild of a person in that 1950-baseline class — or a minor child whose parents are Indian citizens (or where one parent is an Indian citizen)?',
                anyOf: 'category',
                note: 'Section 7A covers lineal descendants up to great-grandchildren, plus qualifying minor children. OCI status never transfers automatically by birth: every eligible child, grandchild, or great-grandchild must submit an individual Section 7A application with complete generational proof.'
              },
              {
                id: 'cat-spouse',
                text: 'Are you the foreign-origin spouse of an Indian citizen or of an OCI cardholder, whose marriage has been legally registered and has subsisted continuously for at least two years immediately before the application?',
                anyOf: 'category',
                note: 'Section 7A(1)(d) mandates that a foreign spouse\u2019s marriage be legally registered and have subsisted continuously for at least two full years prior to filing; recent marriages do not qualify, and dissolution triggers cancellation risk under Section 7D.'
              },
              {
                id: 'pakistan-bangladesh-exclusion',
                text: 'Are you, or have you ever been, a citizen of Pakistan or Bangladesh?',
                failIf: 'yes',
                note: 'Section 7A contains a strict statutory exclusion: no person who is or has ever been a citizen of Pakistan or Bangladesh (nor categories excluded by statute through those countries) is eligible for OCI registration.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with a current foreign passport and the category evidence — a prior Indian passport with a surrender or renunciation certificate (for former citizens), civil birth records linking each generation cleanly back to the qualifying Indian ancestor (for descendants), or a legally registered marriage certificate proving at least two continuous years of subsisting marriage (for spouses)?',
                dependsIf: 'no',
                note: 'OCI applications rest on current foreign passports, documentary evidence of former Indian citizenship, civil birth records linking each generation for descendant claims, registered marriage certificates for spouse filings, and legacy PIO booklets where converting an old PIO card — legacy PIO booklets issued prior to the January 2015 merger are no longer valid for international travel and must be replaced with an OCI card.'
              }
            ],
            anyGroups: {
              category: {
                note: 'Section 7A registration requires fitting at least one category: a former Indian citizen or 1950-baseline origin; a child, grandchild, or great-grandchild of such a person (or a qualifying minor child of Indian citizens); or a foreign-origin spouse of an Indian citizen or OCI cardholder with a registered marriage subsisting continuously for at least two years. Without one of those, the guide identifies no OCI route — and no Indian citizenship route at all.'
              }
            }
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
        id: 'kosovo',
        name: 'Kosovo',
        guide: 'kosovo.html',
        routes: [
          {
            id: 'article-6',
            name: 'Registration by parentage (Article 6)',
            source: 'Kosovo guide, "Descent: Article 6 birth registration and Article 15 diaspora naturalization"',
            summary: 'Birth registration under Article 6 of Law No. 10/L-023 for children born to at least one Kosovo citizen parent — standard registration applies under age 18 (extended to 23 only where the child would otherwise be stateless), with written consent of both parents where one parent is a foreign national.',
            openWhy: 'Article 6 of Law No. 10/L-023 on Citizenship of the Republic of Kosovo (published May 6, 2026) covers children born to at least one Kosovo citizen parent, as well as children entitled to register where a parent held permanent resident status acquired by origin. Filings can be lodged through Kosovo diplomatic or consular missions abroad or directly with the Ministry of Internal Affairs and Civil Registration Agency in Kosovo, and Article 4 permits full multiple citizenship.',
            questions: [
              {
                id: 'parent-kosovar',
                text: 'Was at least one of your parents a citizen of Kosovo (or held permanent resident status in Kosovo acquired by origin) when you were born?',
                failIf: 'no',
                note: 'Parental acquisition under Article 6 covers children born to at least one Kosovo citizen parent (Article 6(1)) and children entitled to register where a parent held permanent resident status acquired by origin (Article 6(2)). Without such a parent, the guide\u2019s remaining descent ground is Article 15 diaspora naturalization or Article 31 — not Article 6 registration.'
              },
              {
                id: 'under-18',
                text: 'Are you under age 18 — or under 23 and would otherwise remain stateless?',
                showIf: { q: 'parent-kosovar', is: 'yes' },
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Standard Article 6 registration applies while the person is still a child under age 18, with an extension to age 23 exclusively when the person would otherwise remain stateless. Birth-abroad registration under Article 6 closes at that ceiling; adults and descendants who were not registered by parentage during childhood may instead qualify for diaspora naturalization under Article 15 — a firm needs to check which ground fits.'
              },
              {
                id: 'consents',
                text: 'Where one parent is a foreign national, can both parents consent in writing — and, if you are aged 14 to 18, can you also give your own personal written consent?',
                showIf: { q: 'parent-kosovar', is: 'yes' },
                dependsIf: 'no',
                note: 'Where a child is born outside Kosovo to one Kosovar parent and one foreign parent, Article 6(3) enforces strict consent safeguards: both parents must consent in writing, and any child aged 14 to 18 must also provide personal written consent. A unilateral filing by one parent stalls. Article 6 registrations also require proof of the parent\u2019s Kosovo citizenship or origin-based permanent residence at the child\u2019s birth and the apostilled or legalized foreign birth certificate with translation.'
              }
            ]
          },
          {
            id: 'article-15',
            name: 'Diaspora naturalization (Article 15)',
            source: 'Kosovo guide, "Descent: Article 6 birth registration and Article 15 diaspora naturalization"',
            summary: 'Diaspora naturalization under Article 15 of Law No. 10/L-023 for Kosovo-born emigrants and their direct descendants living lawfully abroad, exempt from the standard Article 10 in-country permanent residence requirements — but requiring documented ongoing family or economic relations with Kosovo.',
            openWhy: 'Article 15 of Law No. 10/L-023, read with the statutory definition of diaspora in Article 1(1.9), lets a person who maintains lawful domicile or residence outside Kosovo — and who proves either personal birth in Kosovo or direct descent from a person born in Kosovo, combined with ongoing family or economic relations with Kosovo — naturalize without the standard Article 10 in-country permanent residence requirements. Article 4 permits full multiple citizenship. Note the practical limit the guide flags: Kosovo is not diplomatically recognized by Serbia, Russia, China, and several additional states, including five European Union member states, and non-recognizing countries do not accept a Kosovo passport for border entry.',
            questions: [
              {
                id: 'born-or-descendant',
                text: 'Were you born in Kosovo, or are you a direct descendant of a person born in Kosovo?',
                failIf: 'no',
                note: 'The Article 1(1.9) diaspora definition requires proof of either personal birth in Kosovo or direct descent from a person born in Kosovo. Without one of those, the guide identifies no diaspora route.'
              },
              {
                id: 'lawful-abroad-and-ties',
                text: 'Do you maintain lawful domicile or residence outside Kosovo, and can you document ongoing family or economic relations with Kosovo?',
                failIf: 'no',
                note: 'Article 1(1.9) and Article 15 require more than an ancestor\u2019s Kosovo birth certificate: diaspora applicants must substantiate lawful domicile abroad together with verifiable ongoing family or economic ties with Kosovo, alongside clean background clearances. Applying without documenting active family or economic relations is one of the guide\u2019s named failure modes.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with civil-registry proof of birth in Kosovo for you or your direct ancestor, an unbroken lineage chain, evidence of your lawful residence abroad, and clean criminal background clearances?',
                dependsIf: 'no',
                note: 'Article 15 diaspora petitions require civil-registry proof of birth in Kosovo for the applicant or direct ancestor, an unbroken lineage chain, evidence of lawful residence abroad, documentary proof of active family or economic links with Kosovo, and clean criminal background clearances.'
              }
            ]
          },
          {
            id: 'article-31',
            name: 'Former SFRY permanent residents and descendants (Article 31)',
            source: 'Kosovo guide, "Descent: Article 6 birth registration and Article 15 diaspora naturalization"',
            summary: 'The dedicated statutory ground under Article 31 of Law No. 10/L-023 for individuals who held permanent residence in Kosovo as former SFRY citizens on January 1, 1998, along with their direct descendants.',
            openWhy: 'Law No. 10/L-023 preserves a dedicated statutory ground under Article 31 for individuals who held permanent residence in Kosovo as former Socialist Federal Republic of Yugoslavia (SFRY) citizens on January 1, 1998, along with their direct descendants. Applicants can file through Kosovo diplomatic or consular missions abroad or directly with the Ministry of Internal Affairs and Civil Registration Agency in Kosovo, and Article 4 permits full multiple citizenship.',
            questions: [
              {
                id: 'sfrj-1998-resident',
                text: 'Did you — or your direct ancestor — hold permanent residence in Kosovo as a citizen of the former SFRY on January 1, 1998?',
                failIf: 'no',
                note: 'Article 31 is a dedicated ground for individuals who held permanent residence in Kosovo as former SFRY citizens on January 1, 1998 and their direct descendants. Without that 1998 permanent-residence anchor, the guide\u2019s descent grounds are Article 6 registration and Article 15 diaspora naturalization instead.'
              },
              {
                id: 'records',
                text: 'Can you document the 1998 permanent residence and, for a descendant claim, the unbroken direct line from that resident, with verifiable civil records?',
                dependsIf: 'no',
                note: 'Across all of the guide\u2019s descent categories, documentary preparation centers on verifiable civil records proving the qualifying status and each generational link; which historical records survive for a 1998 residence claim is a fact a firm needs to check.'
              }
            ]
          }
        ]
      },
      {
        id: 'kyrgyzstan',
        name: 'Kyrgyzstan',
        guide: 'kyrgyzstan.html',
        routes: [
          {
            id: 'parental',
            name: 'Parental citizenship and simplified naturalization (Articles 12 and 14(1))',
            source: 'Kyrgyzstan guide, "Descent: kairylman ethnic repatriation and parental nationality"',
            summary: 'Kyrgyz citizenship at birth under Article 12 of Law No. 70 for a child born to Kyrgyz citizen parents or a sole Kyrgyz citizen parent, regardless of birthplace — and simplified naturalization under Article 14(1) for adult foreign nationals with at least one Kyrgyz citizen parent, with the residence period reduced to one year.',
            openWhy: 'Under Article 12 of Law No. 70 of May 21, 2007, a child born to Kyrgyz citizen parents or a sole Kyrgyz citizen parent acquires Kyrgyz citizenship at birth regardless of birthplace or another nationality, except when the child holds citizenship of a state bordering Kyrgyzstan. Adult foreign nationals aged 18 or older who have at least one Kyrgyz citizen parent qualify for simplified naturalization under Article 14(1), which lowers the residence period to one year.',
            questions: [
              {
                id: 'parent-kyrgyz',
                text: 'Do you have at least one parent who is a Kyrgyz citizen?',
                failIf: 'no',
                note: 'Direct parental descent is governed by Articles 12 and 14(1) of Law No. 70 and runs through a Kyrgyz citizen parent. Without one, the guide\u2019s remaining descent track is ethnic-Kyrgyz repatriation under Article 14(2), which turns on documented ethnic Kyrgyz origin rather than a citizen parent.'
              },
              {
                id: 'border-state-bar',
                text: 'Do you hold citizenship of a state bordering Kyrgyzstan — Kazakhstan, Uzbekistan, Tajikistan, or China?',
                failIf: 'yes',
                note: 'Under Articles 22(2)(1) and 26(2) of Law No. 70, dual citizenship with bordering states (Kazakhstan, Uzbekistan, Tajikistan, and China) is prohibited and triggers automatic loss of Kyrgyz nationality, and Article 12\u2019s at-birth acquisition does not apply when the child holds citizenship of a bordering state. Non-border citizens may hold dual nationality in practice, though Article 6(1) treats dual nationals solely as Kyrgyz citizens inside Kyrgyzstan.'
              },
              {
                id: 'adult-one-year-residence',
                text: 'If you are an adult (18 or older) relying on Article 14(1) rather than citizenship at birth under Article 12, can you complete the reduced one-year residence period in Kyrgyzstan with residence registration?',
                dependsIf: 'no',
                note: 'Article 14(1) simplified naturalization for adult children of Kyrgyz citizens lowers the residence period to one year and requires proof of the parent\u2019s Kyrgyz citizenship, birth and identity records, and residence registration.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with proof of your parent\u2019s Kyrgyz citizenship and your own birth and identity records?',
                dependsIf: 'no',
                note: 'Article 14(1) requires proof of the parent\u2019s Kyrgyz citizenship, birth and identity records, and residence registration.'
              }
            ]
          },
          {
            id: 'kairylman',
            name: 'Ethnic-Kyrgyz repatriation (kairylman, Article 14(2))',
            source: 'Kyrgyzstan guide, "Descent: kairylman ethnic repatriation and parental nationality"',
            summary: 'Simplified admission to citizenship under Article 14(2) of Law No. 70 for foreign citizens and stateless persons of documented ethnic Kyrgyz origin, via temporary kairylman returnee status under Law No. 175 — zero prior residence requirement and exemption from state and consular fees, with strict documentary proof of ethnicity and border-state dual-citizenship bars.',
            openWhy: 'For foreign citizens and stateless persons of ethnic Kyrgyz origin, Law No. 175 of November 26, 2007 establishes temporary kairylman returnee status (evidenced by an udostoverenie kairylmana, or kairylman certificate), which provides legal identity, social guarantees, and grounds for residence registration in Kyrgyzstan. Holding documented ethnic Kyrgyz status then opens simplified admission to citizenship under Article 14(2) of Law No. 70 with zero prior residence requirement and full exemption from state and consular fees. No fixed numerical generation ceiling appears in the statute, provided the documentary civil chain confirms ethnic Kyrgyz origin.',
            questions: [
              {
                id: 'ethnicity-documented',
                text: 'Can you prove ethnic Kyrgyz origin with civil-registry records — your own, your parents\u2019, or close relatives\u2019 birth, marriage, or civil extracts — that explicitly record ethnic Kyrgyz nationality?',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Proof of ethnic Kyrgyz nationality is strictly documentary under Presidential Decree No. 174 and related regulations: carrying a Kyrgyz surname or speaking Kyrgyz is insufficient on its own, and a family name or spoken Kyrgyz cannot substitute for civil-registry records stating ethnicity. Which records exist in your family\u2019s case is a fact a firm needs to check.'
              },
              {
                id: 'kairylman-certificate',
                text: 'Can you obtain the temporary kairylman certificate under Law No. 175 (issued independently from age 18; children under 18 are inscribed in a parent\u2019s certificate) as your identity document and ground for residence registration in Kyrgyzstan?',
                dependsIf: 'no',
                note: 'Ethnic Kyrgyz resettling to Kyrgyzstan need the temporary kairylman certificate as their primary identity document and legal ground for residence registration; attempting to bypass kairylman status when filing domestically stalls administrative processing.'
              },
              {
                id: 'border-state-bar',
                text: 'Do you hold citizenship of a state bordering Kyrgyzstan — Kazakhstan, Uzbekistan, Tajikistan, or China?',
                failIf: 'yes',
                note: 'Citizens of the four bordering states are barred from dual citizenship under Article 22(2) and lose Kyrgyz nationality under Article 26(2) if they acquire border-state nationality. Non-border applicants face a different wrinkle instead: Article 14(2) stipulates that ethnic Kyrgyz are admitted without prior formal exit from foreign citizenship on the basis of a written application indicating renunciation of the other state\u2019s citizenship. Although that Kyrgyz written-application wording does not by itself terminate US citizenship under US law, applicants should understand both that statutory text and Article 6(1), under which Kyrgyz authorities recognize only Kyrgyz citizenship within the country.'
              },
              {
                id: 'records',
                text: 'Can you document the filing with the civil-registry ethnicity records, a valid foreign passport with notarized translation, the kairylman certificate, and notarized written consent for any minor aged 14 to 18 included in the filing?',
                dependsIf: 'no',
                note: 'Applicants submit civil-registry records explicitly recording ethnic Kyrgyz nationality, a valid foreign passport with notarized translation, the kairylman certificate, and notarized written consent for any minor aged 14 to 18 included in the citizenship filing.'
              }
            ]
          }
        ]
      },
      {
        id: 'latvia',
        name: 'Latvia',
        guide: 'latvia.html',
        routes: [
          {
            id: 'exile-descent',
            name: 'Exile-descendant registration (pre-1940 citizens)',
            source: 'Latvia guide, "Citizenship by descent and pre-1940 exile registration"',
            summary: 'Registration as a Latvian exile or descendant of a Latvian exile under the Citizenship Law, for lineages tied to citizens of the Republic of Latvia on June 17, 1940 who fled, were deported, or could not return between June 17, 1940 and May 4, 1990 — no residence in Latvia, no language or constitutional exams, and unrestricted dual citizenship for this category.',
            openWhy: 'Under the Latvian Citizenship Law administered by the Office of Citizenship and Migration Affairs (PMLP), descendants of qualifying exiles may register Latvian citizenship without residing in Latvia and without taking the Latvian language or constitutional examinations. Uniquely within Latvian law, applicants who prove exile-descendant status are allowed to keep dual citizenship with any country, even if that country is not on Latvia\u2019s general permitted list (EU, EFTA, and NATO member states plus Australia, Brazil, and New Zealand).',
            questions: [
              {
                id: 'citizen-1940',
                text: 'Did your ancestor hold citizenship of the independent Republic of Latvia on June 17, 1940?',
                failIf: 'no',
                note: 'Exile registration turns on proving the ancestor held citizenship of the Republic of Latvia on June 17, 1940, the date of Soviet occupation. Families whose ancestors emigrated in the late 1800s or early 1900s before the Republic of Latvia existed do not satisfy the exile test.'
              },
              {
                id: 'flight-deportation',
                text: 'Did that ancestor flee the Soviet or German occupation regimes, get deported, or become unable to return to Latvia between June 17, 1940 and May 4, 1990?',
                failIf: 'no',
                note: 'The exile provision requires both elements: citizenship on June 17, 1940 and departure or deportation due to occupation between June 17, 1940 and May 4, 1990. Ancestors who left voluntarily after independence was restored in 1990 do not satisfy the exile test.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with Latvian State Historical Archives records confirming pre-June 17, 1940 citizenship (such as interwar passports, census sheets, or house-register entries), historical documentation showing flight, deportation, or displacement during the occupation era, and legalized birth and marriage records for every generation with certified Latvian translations?',
                dependsIf: 'no',
                note: 'PMLP requires archival records from the Latvian State Historical Archives confirming pre-June 17, 1940 citizenship, historical documentation showing flight, deportation, or displacement during the occupation era (such as displaced-persons camp records or immigration files), legalized birth and marriage records for every generation, and certified Latvian translations. A distinct registration avenue exists for ethnic Latvians and Livs whose ancestors lived in Latvia in 1881 or later, but that route carries its own language and dual-citizenship conditions and does not confer the unrestricted dual-citizenship exception attached to occupation-era exile lineages.'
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
        id: 'malta',
        name: 'Malta',
        guide: 'malta.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent and registration (Article 5(3))',
            source: 'Malta guide, "Citizenship by descent and registration"',
            summary: 'Maltese citizenship by descent under the Maltese Citizenship Act (Chapter 188): direct descent for children born abroad to a parent born in Malta, and registration under Article 5(3) for later generations who prove two consecutive Malta-born generations, with living intervening parents required to register by August 1, 2028 to keep the chain alive.',
            openWhy: 'Under the Maltese Citizenship Act (Chapter 188), administered by Aġenzija Komunità Malta, children born outside Malta to a parent born in Malta qualify for Maltese citizenship under direct descent rules, and second and subsequent generations born abroad may register under Article 5(3) on a two-generation Maltese-birth foundation — no residency in Malta and no Maltese language exam are required, and Malta permits dual citizenship. Malta has no investment citizenship route: on April 29, 2025, the Court of Justice of the European Union struck down Malta\u2019s investor-citizenship scheme in Case C-181/23, and no successor investor or merit-citizenship route is offered.',
            questions: [
              {
                id: 'parent-born-in-malta',
                text: 'Were you born outside Malta to a parent who was born in Malta?',
                note: 'Children born outside Malta to a parent born in Malta qualify for Maltese citizenship under direct descent rules. Later generations born abroad rely on Article 5(3) registration instead.'
              },
              {
                id: 'two-generation-foundation',
                text: 'Do you descend in the direct line from an ascendant born in Malta whose own parent was also born in Malta (for example, a grandparent born in Malta whose father or mother was also born in Malta)?',
                showIf: { q: 'parent-born-in-malta', is: 'no' },
                failIf: 'no',
                note: 'Article 5(3) requires a strict two-generation Maltese-birth foundation: an ascendant born in Malta of a parent who was also born in Malta. Showing only a single Malta-born grandparent whose own parents were born outside Malta fails the statutory test.'
              },
              {
                id: 'living-parent-registration',
                text: 'Where a parent in your direct line is living, has that parent registered as a Maltese citizen — or will they do so before August 1, 2028 — to keep the descent chain alive for you?',
                showIf: { q: 'two-generation-foundation', is: 'yes' },
                dependsIf: 'no',
                note: 'Intervening parental status is strictly policed: where a relevant parent in the direct line is alive, that parent must themselves register as a Maltese citizen to keep the descent chain alive for their children, and following Act XXI of 2025, August 1, 2028 serves as a hard deadline for living parents in the line to preserve continuity for younger generations. Failure of a living relevant parent to acquire Maltese citizenship before that deadline breaks the descent link for descendants.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with Public Registry Malta birth and marriage extracts confirming the Malta-born generations, apostilled foreign civil birth and marriage certificates connecting every intervening generation, and proof of any living parent\u2019s Maltese registration?',
                dependsIf: 'no',
                note: 'Documentary files turn on Public Registry Malta birth and marriage extracts confirming both consecutive Malta-born generations, apostilled foreign civil birth and marriage certificates connecting every intervening generation, proof of any living parent\u2019s Maltese registration, and identity documentation.'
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
        id: 'moldova',
        name: 'Moldova',
        guide: 'moldova.html',
        routes: [
          {
            id: 'recognition',
            name: 'Citizenship by recognition (Article 10, Law No. 253/2025)',
            source: 'Moldova guide, "Citizenship by recognition and historical territorial lineage"',
            summary: 'Recognition (recunoaștere) of Moldovan citizenship under Article 10 of Law No. 253/2025 for adults with a parent, grandparent, or great-grandparent born on the territory of the Republic of Moldova, or with pre-June 28, 1940 roots in Bessarabia, Northern Bukovina, the Hertsa region, or the Moldavian ASSR — now requiring Romanian language and Constitution evaluations and strictly in-person filing.',
            openWhy: 'Article 10 of Law No. 253/2025 (in force December 24, 2025) structures recognition for adults aged 18 or older across three ancestral grounds: a parent, grandparent, or great-grandparent born on the territory of the Republic of Moldova (capped at the great-grandparent generation); birth and domicile, or descent from a person born and domiciled, before June 28, 1940 in Bessarabia, Northern Bukovina, the Hertsa region, or the Moldavian ASSR, with no fixed generational ceiling; and deportation or forced flight as a refugee from Moldovan territory beginning June 28, 1940, including descendants. No prior residency in Moldova is required, and Moldova permits dual and multiple nationality. Moldova\u2019s former Citizenship by Investment program was permanently repealed in 2020 and has no replacement under the 2025 statute.',
            questions: [
              {
                id: 'adult',
                text: 'Are you aged 18 or older?',
                failIf: 'no',
                note: 'Article 10 structures recognition (recunoaștere) for adults aged 18 or older lacking proof of Moldovan citizenship. The recognition grounds below are adult grounds; the guide states no parallel recognition track for minors.'
              },
              {
                id: 'ground-modern',
                text: 'Do you have at least one parent, grandparent, or great-grandparent born on the territory of the Republic of Moldova?',
                anyOf: 'ground',
                note: 'The modern territorial track covers foreign-born adults with at least one parent, grandparent, or great-grandparent born on the territory of the Republic of Moldova, capped strictly at the great-grandparent generation.'
              },
              {
                id: 'ground-historical',
                text: 'Were you born and domiciled, or do you descend from an ancestor born and domiciled, before June 28, 1940 in Bessarabia, Northern Bukovina, the Hertsa region, or the Moldavian ASSR?',
                anyOf: 'ground',
                note: 'This historical provision reaches deeper across regional borders and is formulated without a fixed generational ceiling: it covers people born and domiciled before June 28, 1940 in Bessarabia, Northern Bukovina, the Hertsa region, or the Moldavian ASSR, and their descendants.'
              },
              {
                id: 'ground-deportee',
                text: 'Were you, or was your ancestor, deported or forced to flee as a refugee from Moldovan territory beginning June 28, 1940?',
                anyOf: 'ground',
                note: 'A parallel clause encompasses individuals deported or forced to flee as refugees from Moldovan territory beginning June 28, 1940, along with their descendants.'
              },
              {
                id: 'language-constitution',
                text: 'Can you pass the official evaluations proving knowledge of the Romanian language and the provisions of the Constitution of the Republic of Moldova?',
                dependsIf: 'no',
                note: 'Articles 10 and 15 of Law No. 253/2025 ended Moldova\u2019s former exam-free recognition framework: adult recognition petitioners must now prove knowledge of the Romanian language and the Constitution. Statutory waivers are tightly restricted to severe or accentuated disabilities impeding learning, state-interest grants, and narrow statelessness-prevention cases.'
              },
              {
                id: 'in-person',
                text: 'Can you lodge the application personally — at a Public Services Agency (ASP) multifunctional center in Moldova or at a Moldovan embassy or consulate abroad — rather than through a lawyer or power of attorney?',
                dependsIf: 'no',
                note: 'Personal appearance is non-negotiable under Law No. 253/2025: ASP multifunctional centers inside Moldova and Moldovan embassies or consulates abroad reject all power-of-attorney or third-party agent filings. Hiring a proxy to file by power of attorney is one of the guide\u2019s named failure modes.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with unbroken civil status records (including fresh Romanian-language duplicates issued by Moldovan civil registries where Soviet-era certificates need authentication), detailed criminal background clearances from Moldova and every country of your citizenship or residence, and identity documents for every citizenship you currently hold?',
                dependsIf: 'no',
                note: 'Qualifying files rely on unbroken civil status records — frequently requiring fresh Romanian-language duplicates issued by Moldovan civil registries to authenticate Soviet-era certificates — detailed criminal background clearances from Moldova and every country of citizenship or residence for persons over age 14, and official language and Constitution certificates. Law No. 253/2025 obligates claimants to disclose and present identity documents for every citizenship currently held. Statutory examination lasts up to one year, extendable by up to six months.'
              }
            ],
            anyGroups: {
              ground: {
                note: 'Article 10 recognition requires at least one of the three ancestral grounds: a parent, grandparent, or great-grandparent born on the territory of the Republic of Moldova; birth and domicile (or descent from a person born and domiciled) before June 28, 1940 in Bessarabia, Northern Bukovina, the Hertsa region, or the Moldavian ASSR; or deportation or forced flight as a refugee from Moldovan territory beginning June 28, 1940, including descendants. Without one of those grounds, the guide identifies no recognition route.'
              }
            }
          }
        ]
      },
      {
        id: 'montenegro',
        name: 'Montenegro',
        guide: 'montenegro.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by origin and emigrant descendants',
            source: 'Montenegro guide, "Citizenship by origin and emigrant descendants"',
            summary: 'Citizenship by origin under the Montenegrin Citizenship Act for children of a Montenegrin parent, and facilitated admission for Montenegrin emigrants and their close descendants within defined statutory degrees of kinship — subject to Montenegro\u2019s strict dual-citizenship restrictions. Montenegro\u2019s economic citizenship scheme closed permanently on December 31, 2022.',
            openWhy: 'Under the Montenegrin Citizenship Act, children born to at least one Montenegrin parent acquire citizenship by origin (ius sanguinis), subject to statutory civil registration requirements when born outside Montenegro. For diaspora families beyond immediate parental birth registration, the Act contains facilitated naturalisation provisions addressing Montenegrin emigrants and their close descendants within defined statutory degrees of kinship — facilitated admission rather than an automatic birthright entitlement, requiring documented ancestral ties to Montenegro and clean criminal standing.',
            questions: [
              {
                id: 'parent-montenegrin',
                text: 'Was at least one of your parents a Montenegrin citizen?',
                note: 'Children born to at least one Montenegrin parent acquire citizenship by origin, subject to statutory civil registration requirements when born outside Montenegro. Where a child acquires dual citizenship automatically at birth through mixed-nationality parents, that by-birth status does not trigger automatic loss under Montenegrin law.'
              },
              {
                id: 'emigrant-ancestor',
                text: 'Do you have a Montenegrin emigrant ancestor, and are you within the defined statutory degrees of kinship for the Act\u2019s facilitated admission of emigrants\u2019 descendants?',
                showIf: { q: 'parent-montenegrin', is: 'no' },
                failIf: 'no',
                note: 'Montenegro treats emigrant-descendant claims as facilitated naturalisation subject to kinship limits, documentary verification in Montenegrin municipal books, and dual-nationality scrutiny rather than an unlimited automatic descent confirmation. Without a Montenegrin parent or a qualifying emigrant line, the guide identifies no descent route — and no investment route exists, since the economic citizenship program closed permanently on December 31, 2022.'
              },
              {
                id: 'dual-position',
                text: 'Do you hold another citizenship that you intend to keep?',
                note: 'Montenegro generally prohibits dual citizenship outside narrow exceptions or ratified bilateral treaties: under Article 8, ordinary naturalisation applicants must formally renounce their prior foreign citizenship, and under Article 24, an adult Montenegrin citizen who voluntarily acquires another nationality risks losing Montenegrin citizenship by operation of law absent an applicable bilateral agreement or statutory exception. Dual-citizenship analysis must be done carefully before filing.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with Montenegrin civil registry birth and citizenship extracts confirming your parent\u2019s or emigrant ancestor\u2019s status, apostilled foreign civil birth and marriage certificates tracing every link without gaps, official translations, and criminal background clearances?',
                dependsIf: 'no',
                note: 'Descent dossiers center on Montenegrin civil registry birth and citizenship extracts confirming the parent\u2019s or emigrant ancestor\u2019s status, apostilled foreign civil birth and marriage certificates tracing every link without gaps, official translations, criminal background clearances, and identity records.'
              }
            ]
          }
        ]
      },
      {
        id: 'morocco',
        name: 'Morocco',
        guide: 'morocco.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by origin through filiation (Article 6)',
            source: 'Morocco guide, "Nationality by Origin Through Filiation (Code Article 6)"',
            summary: 'Moroccan nationality by origin under Article 6 of the Nationality Code for any child born in Morocco or abroad to a Moroccan father or Moroccan mother — with maternal equality retroactive under Law 62-06, though maternal-line claimants born before April 2, 2007 generally need a formal Certificat de nationalité marocaine before consular birth transcription.',
            openWhy: 'Article 6 of the Moroccan Nationality Code (Dahir n° 1-58-250, reformed by Law n° 62-06 effective April 2, 2007) grants Moroccan nationality by origin (nationalité d\u2019origine par filiation) to any child of a Moroccan father or a Moroccan mother, irrespective of place of birth, and Law 62-06 equalized maternal and paternal transmission with retroactive force for children born before its entry into force. Morocco permits dual citizenship: under Article 19(1°), acquiring a foreign nationality voluntarily abroad does not trigger automatic loss of Moroccan citizenship. Morocco offers no citizenship-by-investment program.',
            questions: [
              {
                id: 'parent-moroccan',
                text: 'Was at least one of your parents a Moroccan national?',
                failIf: 'no',
                note: 'Transmission attaches at the parent generation: Article 6 confers nationality on the child of a Moroccan father or mother. A grandchild born abroad cannot assert a standalone claim directly from a Moroccan grandparent\u2019s archives unless the intervening parent is or was Moroccan and the parental lineage is legally documented through civil records.'
              },
              {
                id: 'chain-documented',
                text: 'If your Moroccan connection runs through a grandparent, is the intervening parent\u2019s Moroccan nationality legally proved and documented in civil records? (Answer Yes if your parent is directly the Moroccan national.)',
                showIf: { q: 'parent-moroccan', is: 'yes' },
                dependsIf: 'no',
                note: 'Grandchildren cannot bypass an undocumented generation: the intervening parent\u2019s Moroccan nationality must be legally proved and documented first.'
              },
              {
                id: 'pre-2007-maternal',
                text: 'Is your claim through a Moroccan mother, and were you born before April 2, 2007?',
                showIf: { q: 'parent-moroccan', is: 'yes' },
                dependsIf: 'yes',
                note: 'Although Law n° 62-06 operates retroactively, applicants born before April 2, 2007 claiming through a Moroccan mother generally cannot complete direct consular birth transcription right away: they typically must first secure a formal Certificat de nationalité marocaine through a Moroccan consulate or a Moroccan Court of First Instance before civil-status transcription proceeds. Children born after April 2, 2007 to a Moroccan parent can ordinarily initiate birth transcription directly through a Moroccan consulate.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with a full-copy foreign birth certificate (apostilled or legalized and rendered into Arabic by a sworn translator where required), a full-copy Moroccan birth certificate and Moroccan national identity card (CNIE) of your Moroccan parent, and your parents\u2019 marriage certificate or formal legal filiation documentation?',
                dependsIf: 'no',
                note: 'Documentary files center on the applicant\u2019s full-copy foreign birth certificate, the Moroccan parent\u2019s full-copy Moroccan birth certificate and CNIE, and the parents\u2019 marriage certificate (acte de mariage) or formal legal filiation documentation. Consular transcription and court nationality certificates depend closely on legally recognized filiation records, alongside apostilled, sworn Arabic translations of foreign civil extracts; omitting recognized marriage or legal filiation proof is one of the guide\u2019s named failure modes.'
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
        id: 'nicaragua',
        name: 'Nicaragua',
        guide: 'nicaragua.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by descent (Article 16(2)) — read the Ley No. 1268 warning first',
            source: 'Nicaragua guide, "Citizenship by descent under Ley No. 1268 constraints"',
            summary: 'Nicaraguan nationality by descent (ius sanguinis) under Article 16(2) of the Constitution for children of a Nicaraguan father or mother — but since January 16, 2026, Ley No. 1268 provides that Nicaraguan nationality is lost upon acquiring another citizenship, and enforcement and retroactivity for dual nationals remain unsettled, making any descent filing legally sensitive.',
            openWhy: 'Nicaragua\u2019s Constitution historically recognizes nationality by descent (ius sanguinis, under Article 16(2)) for children of a Nicaraguan father or mother, and parental lineage continues to define Nicaraguan birthright descent rather than multi-generational ancestry. The controlling warning: effective January 16, 2026, Ley No. 1268 (La Gaceta No. 9) amended Article 25 to read \u201cLa nacionalidad nicaragüense se perderá al momento de adquirir otra nacionalidad\u201d — Nicaraguan nationality is lost upon acquiring another nationality — and amended Article 23 so naturalization in Nicaragua requires renouncing prior nationality, except for Central Americans by origin residing in Nicaragua. Nobody should file or formalize Nicaraguan nationality without prior specialized legal counsel assessing how Ley No. 1268 applies to their circumstances.',
            questions: [
              {
                id: 'parent-nicaraguan',
                text: 'Was at least one of your parents a Nicaraguan national?',
                failIf: 'no',
                note: 'In statutory text, parental lineage defines Nicaraguan birthright descent under Article 16(2) rather than multi-generational ancestry: the guide states no grandparent route. Without a Nicaraguan parent, the guide identifies no descent route.'
              },
              {
                id: 'other-citizenship',
                text: 'Do you hold US citizenship or any other foreign citizenship alongside the Nicaraguan nationality you would assert or register?',
                dependsIf: 'yes',
                note: 'Since January 16, 2026, Constitution Article 25 provides that Nicaraguan nationality is lost upon acquiring another citizenship. Although legislative leaders stated the amendment was not intended to operate retroactively, actual enforcement and retroactivity for US-born dual nationals and existing dual citizens remain strictly unsettled; per U.S. Embassy in Nicaragua guidance, Nicaragua lacks authority to revoke US citizenship, yet can strip or decline to recognize Nicaraguan nationality. Asserting or registering Nicaraguan nationality as a dual national carries unresolved legal exposure.'
              },
              {
                id: 'legal-counsel',
                text: 'Have you obtained independent specialized legal advice on how Ley No. 1268 applies to your circumstances before filing or formalizing any Nicaraguan nationality registration?',
                dependsIf: 'no',
                note: 'The guide\u2019s controlling warning is that nobody should file or formalize Nicaraguan nationality without prior specialized legal counsel assessing how Ley No. 1268 applies to their circumstances. Separately, pre-2026 guides promising dual-citizenship naturalization in Nicaragua are legally obsolete: reformed Article 23 requires renouncing prior nationality on naturalization, with Central Americans by origin residing in Nicaragua as the sole exception.'
              }
            ]
          }
        ]
      },
      {
        id: 'north-macedonia',
        name: 'North Macedonia',
        guide: 'north-macedonia.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by origin and Article 8 emigrant descendants',
            source: 'North Macedonia guide, "Citizenship by origin and Article 8 emigrant descendants"',
            summary: 'North Macedonian citizenship by origin from a citizen parent under the Law on Citizenship, and facilitated naturalisation under Article 8 for emigrants from North Macedonia and their first-degree descendants (the emigrant\u2019s own children) — exempt from the residence period, the Macedonian language test, and releasing foreign nationality.',
            openWhy: 'Under the Law on Citizenship of the Republic of North Macedonia, a child acquires citizenship by origin when both parents are North Macedonian citizens at birth, or under defined statutory rules when one parent is a citizen and the child is born in North Macedonia or timely registered from abroad before statutory age limits expire. Separately, Article 8 establishes a facilitated naturalisation track for an emigrant from North Macedonia together with their direct descendants strictly up to the first degree: Article 8 applicants are excused from the multi-year continuous residence period inside North Macedonia, from the Macedonian language examination, and from giving up their existing foreign citizenship.',
            questions: [
              {
                id: 'parent-citizen',
                text: 'Was at least one of your parents a citizen of North Macedonia when you were born?',
                note: 'A child acquires North Macedonian citizenship by origin when both parents are North Macedonian citizens at birth, or under defined statutory rules when one parent is a citizen and the child is born in North Macedonia or timely registered from abroad before statutory age limits expire. Historical border shifts across the Ottoman, Kingdom of Yugoslavia, and SFRY eras mean a birth record from territory inside modern North Macedonia does not automatically prove North Macedonian republican citizenship; official citizenship registry entries or archival emigration records are essential.'
              },
              {
                id: 'emigrant-child',
                text: 'Are you an emigrant from North Macedonia, or the child (first-degree descendant) of an emigrant from North Macedonia?',
                showIf: { q: 'parent-citizen', is: 'no' },
                failIf: 'no',
                note: 'Article 8 limits facilitated emigrant-descendant naturalisation strictly to the first degree (children of an emigrant). Grandchildren and great-grandchildren cannot invoke Article 8 directly unless an intervening citizenship line was legally maintained and documented; a grandchild whose parent never held or registered North Macedonian citizenship faces a break in eligibility. Outside origin and Article 8, the guide identifies only standard residence naturalisation.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with domestic civil registry birth and citizenship extracts proving the parent\u2019s or emigrant\u2019s historical status and emigration from North Macedonia, apostilled foreign civil birth and marriage certificates linking you directly to the parent or emigrant, certified Macedonian translations, and clean criminal record clearances?',
                dependsIf: 'no',
                note: 'Evidentiary files submitted through the Ministry of Internal Affairs or consulates turn on domestic civil registry birth and citizenship extracts proving the parent\u2019s historical status and emigration from North Macedonia, apostilled foreign civil birth and marriage certificates linking the child directly to the emigrant, certified Macedonian translations, clean criminal record clearances, and identity documents.'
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
        id: 'panama',
        name: 'Panama',
        guide: 'panama.html',
        routes: [
          {
            id: 'residency',
            name: 'Residency tracks (Qualified Investor, Friendly Nations, Pensionado, Reforestation)',
            source: 'Panama guide, "Panama statutory residency programs"',
            summary: 'Panamanian residency only — Panama sells residency, never a direct passport, and maintains no citizenship-by-investment scheme. Four statutory tracks under Decree-Law No. 3 of 2008: Qualified Investor permanent residence (overhauled by Executive Decree No. 17 of September 8, 2026), Friendly Nations, Pensionado, and Reforestation Investor.',
            openWhy: 'Foreign nationals relocating to Panama select among statutory residence visas administered by the Servicio Nacional de Migración and MICI under Decree-Law No. 3 of 2008. Holding Panamanian residency does not alter prior nationality: residence-based naturalization sits strictly outside these visas, under Title II, Article 10 of the Constitution, and only after five consecutive years of permanent residence (or three years with a Panamanian spouse or child), subject to Spanish language and civics, history, and geography exams plus an express constitutional declaration renouncing prior nationality under Article 10(1).',
            questions: [
              {
                id: 'track-qualified-investor',
                text: 'Can you make a Qualified Investor allocation with foreign-sourced capital and hold it for five years (with annual MICI compliance certifications): US$300,000 in new, first-sale real estate bought directly from a developer; US$500,000 in resale real estate; US$500,000 in a five-year fixed-term deposit at a state-owned bank (or US$750,000 at a licensed private bank); or US$500,000 in Panama Stock Exchange securities via a licensed brokerage?',
                anyOf: 'track',
                note: 'The Qualified Investor Permanent Residence permit (Inversionista Calificado), governed by Executive Decree No. 17 of September 8, 2026, grants immediate permanent residence without a provisional phase using foreign-sourced capital, with a five-year holding mandate backed by annual MICI compliance certifications.'
              },
              {
                id: 'track-friendly-nations',
                text: 'Are you a national of one of the 51 designated Friendly Nations countries, and can you prove economic or professional ties through US$200,000 in Panamanian real estate, a US$200,000 three-year fixed-term deposit in a general-license bank, or a registered Panamanian employment contract paired with a work permit?',
                anyOf: 'track',
                note: 'The Friendly Nations Visa (Países Amigos, Executive Decree No. 416 of 2012 as amended, with the roster expanded to 51 countries by Decree No. 16 of 2026, adding Ecuador effective September 1, 2026) issues a two-year provisional permit first before conversion to permanent residence — it no longer awards instant permanent residency.'
              },
              {
                id: 'track-pensionado',
                text: 'Are you a retiree with a guaranteed lifetime pension of at least US$1,000 per month (B/.1,000.00) from a foreign government, international body, or private pension provider?',
                anyOf: 'track',
                note: 'The Pensionado program (Jubilado y Pensionado, Law 9 of 1987 and Migration Article 200) confers direct permanent residence on retirees demonstrating a guaranteed lifetime pension of at least US$1,000 per month from a foreign government, international body, or private pension provider.'
              },
              {
                id: 'track-reforestation',
                text: 'Can you invest in Ministry of Environment (MiAMBIENTE)-certified forestry plantations — B/.100,000 (US$100,000) for two-year provisional residence leading to permanent status, or B/.350,000 (US$350,000) for immediate permanent residence (plus B/.2,000 per dependant evidenced by a local bank reference)?',
                anyOf: 'track',
                note: 'The Reforestation Investor category (Inversionista Forestal, Executive Decree No. 199 of May 7, 2021) requires investment in MiAMBIENTE-certified forestry plantations at the stated tiers.'
              },
              {
                id: 'qi-property-tier',
                text: 'If you are using real estate for the Qualified Investor permit: is it either new, first-sale property bought directly from a developer (US$300,000 floor) or resale / secondary-market property of US$500,000 or more? (Answer Yes if you are using the bank-deposit or securities tier instead.)',
                showIf: { q: 'track-qualified-investor', is: 'yes' },
                failIf: 'no',
                note: 'Under Executive Decree No. 17 of September 8, 2026, the US$300,000 real estate floor applies strictly to new, first-sale units bought directly from a developer. Buyers acquiring secondary-market or resale real estate must meet the US$500,000 minimum. Purchasing US$300,000 resale property for Qualified Investor status is one of the guide\u2019s named mistakes.'
              },
              {
                id: 'records',
                text: 'Can you document the filing with police clearance certificates, medical certificates, apostilled civil-status papers, and the track-specific proofs (MICI certifications, title deeds, bank CD receipts, certified pension letters, MiAMBIENTE certificates, or registered labor contracts)?',
                dependsIf: 'no',
                note: 'Standard filing documentation across Panamanian residence permits includes police clearance certificates, medical certificates, apostilled civil-status papers, and track-specific proofs. Treating Panamanian residency as citizenship is a named mistake: no Panamanian visa confers direct citizenship.'
              }
            ],
            anyGroups: {
              track: {
                note: 'Panamanian residency requires qualifying under at least one statutory track: Qualified Investor, Friendly Nations, Pensionado, or Reforestation Investor. Without one of those, the guide identifies no residency route — and no track confers citizenship.'
              }
            }
          }
        ]
      },
      {
        id: 'paraguay',
        name: 'Paraguay',
        guide: 'paraguay.html',
        routes: [
          {
            id: 'descent-option',
            name: 'Nationality by option for children of Paraguayans (Article 146(3))',
            source: 'Paraguay guide, "Citizenship by Descent: Option of Nationality Requires Permanent Residence"',
            summary: 'Natural Paraguayan nationality by option under Article 146(3) of the Constitution for children born abroad to a Paraguayan mother or father — available only after establishing permanent residence (radicación permanente) in Paraguay and declaring before a Paraguayan court; consulates abroad cannot complete the claim.',
            openWhy: 'Constitution Article 146(3), implemented by Ley N° 582/95 and Ley N° 7052/2023, grants natural Paraguayan nationality to children born abroad to a Paraguayan mother or father strictly on condition that they establish permanent residence (radicación permanente) in Paraguay, after which adults aged 18 or older formalize natural nationality by judicial declaration before a Civil and Commercial Court of First Instance. Under Article 147 and Ley N° 7052, natural Paraguayans cannot be deprived of nationality and retain it after acquiring another citizenship; only express voluntary renunciation before the Supreme Court ends it.',
            questions: [
              {
                id: 'parent-paraguayan',
                text: 'Was at least one of your parents a Paraguayan citizen?',
                failIf: 'no',
                note: 'Article 146(3) runs from a Paraguayan mother or father to their foreign-born children. Without a Paraguayan parent, the guide identifies no descent route; other foreign residents follow the Ley N° 6984/2022 residency track or SUACE investor residency, neither of which is immediate citizenship.'
              },
              {
                id: 'permanent-residence',
                text: 'Have you established permanent residence (radicación permanente) in Paraguay?',
                failIf: 'no',
                note: 'Paraguay breaks from consular descent models: permanent residence inside Paraguay is mandatory before the option can be completed, and consulates abroad cannot complete this claim. Under Ley N° 6984/2022, general applicants first hold Temporary Residency (up to two years) before transitioning to Permanent Residency; SUACE investor residency (USD 70,000 minimum plus five direct formal jobs) bypasses the temporary stage for direct permanent residency, but it grants residency only, not immediate citizenship.'
              },
              {
                id: 'judicial-declaration',
                text: 'Are you aged 18 or older and able to formalize the nationality by judicial declaration before a Civil and Commercial Court of First Instance in Paraguay — or, if a declaration was filed for you as a minor by a legal representative, able to ratify it in court at 18?',
                dependsIf: 'no',
                note: 'Once permanently resident in Paraguay, adults aged 18 or older formalize natural nationality by judicial declaration before a Civil and Commercial Court of First Instance; declarations filed by a legal representative for minors under 18 remain valid until age 18 and must then be ratified in court.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with an apostilled or legalized foreign birth certificate translated into Spanish by a CSJ-registered Paraguayan public translator, your Paraguayan parent\u2019s Paraguayan birth certificate and ID, and proof of your permanent residence?',
                dependsIf: 'no',
                note: 'Required filings include an apostilled or legalized foreign birth certificate translated into Spanish by a CSJ-registered Paraguayan public translator, the Paraguayan parent\u2019s Paraguayan birth certificate and ID, and proof of permanent residence.'
              }
            ]
          }
        ]
      },
      {
        id: 'peru',
        name: 'Peru',
        guide: 'peru.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by birth abroad (Article 52)',
            source: 'Peru guide, "Peruvian nationality by birth abroad (registration)"',
            summary: 'Peruvian nationality by birth under Article 52 of the Constitution, as amended by Law No. 30738 in March 2018, for people born abroad to a Peruvian mother or father by birth — registered at a Peruvian consulate or RENIEC at any age, within the third-generation lineage ceiling, with no residence in Peru required first.',
            openWhy: 'Under amended Article 52 of the Constitution and Nationality Law No. 26574, individuals born outside Peru to a Peruvian mother or father by birth acquire Peruvian nationality by birth upon inscribing the foreign birth in the designated civil register. Since Law No. 30738 (March 14, 2018) deleted the former minor-age clause, adult children may register even after reaching age 18, and consular birth inscription imposes no minimum residence stay inside Peru; registration and the first certified copy are issued without fee through the Peruvian consulate holding jurisdiction.',
            questions: [
              {
                id: 'parent-by-birth',
                text: 'Was at least one of your parents Peruvian by birth?',
                failIf: 'no',
                note: 'The qualifying parent must be Peruvian by birth: children of naturalized Peruvian parents and minors adopted abroad follow distinct statutory tracks rather than ordinary parental birth inscription. Without a Peruvian-by-birth parent, the guide identifies no birthright registration route.'
              },
              {
                id: 'third-generation',
                text: 'Does your lineage stay within the third generation from a Peru-born citizen — that is, are you a child or grandchild in line from a Peru-born ancestor?',
                showIf: { q: 'parent-by-birth', is: 'yes' },
                failIf: 'no',
                note: 'Peruvian consular guidance applies a third-generation lineage ceiling from a Peru-born citizen, and adult registration affidavits confirm that the lineage does not exceed the third generation. Claims beyond that boundary fall outside birthright consular inscription.'
              },
              {
                id: 'records',
                text: 'Can you complete the inscription — at a Peruvian consulate abroad, or through RENIEC if you now reside in Peru — with an original foreign birth certificate bearing an apostille or consular legalization (with Spanish translation where issued in another language) and proof of your parent\u2019s birthright nationality, such as a valid Peruvian DNI or Peruvian birth extract?',
                dependsIf: 'no',
                note: 'Parentage alone does not document Peruvian nationality: Article 52 ties nationality by birth abroad to being inscribed in the corresponding civil register, and an unregistered person cannot receive a Peruvian DNI or passport until consular or RENIEC birth inscription is completed. Registration dossiers also turn on a sworn declaration that the birth was not already inscribed elsewhere and, for adult applicants, a lineage affidavit confirming third-generation compliance.'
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
        id: 'slovenia',
        name: 'Slovenia',
        guide: 'slovenia.html',
        routes: [
          {
            id: 'origin',
            name: 'Citizenship by origin (Articles 4 to 6 ZDRS)',
            source: 'Slovenia guide, "Descent: parental origin, fourth-generation residence, and Article 13 ties"',
            summary: 'Slovenian citizenship by origin under Articles 4 to 6 of the Citizenship Act (ZDRS) at the parent generation: automatic where both parents are Slovenian or the child is born in Slovenia, otherwise by parental registration before age 18 or the individual\u2019s own declaration between ages 18 and 36.',
            openWhy: 'Citizenship by origin under Articles 4 to 6 ZDRS applies strictly at the parent generation. A child acquires Slovenian citizenship automatically at birth under Article 4 if both parents are Slovenian citizens, or if one parent is Slovenian and the child is born in Slovenia. When a child is born outside Slovenia to one Slovenian parent and one foreign parent, citizenship is acquired through parental registration before the child turns 18 under Article 5, or through the individual\u2019s own formal declaration between ages 18 and 36 under Article 6, provided citizenship was not previously terminated. Origin applicants are exempt from renouncing prior foreign nationality.',
            questions: [
              {
                id: 'parent-slovenian',
                text: 'Was at least one of your parents a Slovenian citizen when you were born?',
                failIf: 'no',
                note: 'Citizenship by origin under Articles 4 to 6 applies strictly at the parent generation. More distant descendants are addressed instead by Article 12 facilitated expatriate naturalization (up to the fourth generation, with one year of residence in Slovenia) and Article 13 national-grounds naturalization (up to the second generation).'
              },
              {
                id: 'automatic-origin',
                text: 'Were both of your parents Slovenian citizens at your birth, or were you born in Slovenia?',
                showIf: { q: 'parent-slovenian', is: 'yes' },
                openIf: 'yes',
                note: 'A child acquires Slovenian citizenship automatically at birth under Article 4 if both parents are Slovenian citizens, or if one parent is Slovenian and the child is born in Slovenia. The registration and declaration windows below matter only for a child born outside Slovenia to one Slovenian parent and one foreign parent.'
              },
              {
                id: 'declaration-window',
                text: 'Were you registered by your Slovenian parent before you turned 18 — or are you now between ages 18 and 36 and able to file your own declaration (with your Slovenian citizenship never previously terminated)?',
                showIf: { q: 'automatic-origin', is: 'no' },
                failIf: 'no',
                note: 'A person born abroad to one Slovenian citizen parent must be registered by a parent before age 18 under Article 5 or submit their own declaration between ages 18 and 36 under Article 6. Once the 36th birthday passes without a filing, the origin-by-declaration window closes permanently — though Article 12 or Article 13 may still apply.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with civil-register extracts proving your parent\u2019s Slovenian citizenship at your birth and a legalized and translated full birth certificate?',
                dependsIf: 'no',
                note: 'Origin filings under Articles 4 to 6 depend on civil-register extracts proving the parent\u2019s Slovenian citizenship at birth, a legalized and translated full birth certificate, and registration or declaration paperwork filed at a Slovenian diplomatic mission or administrative unit (upravna enota).'
              }
            ]
          },
          {
            id: 'article-12',
            name: 'Facilitated expatriate naturalization (Article 12)',
            source: 'Slovenia guide, "Descent: parental origin, fourth-generation residence, and Article 13 ties"',
            summary: 'Facilitated naturalization under Article 12 ZDRS for descendants of Slovenian emigrants up to the fourth direct generation, reducing the standard ten-year residence floor to at least one year of continuous actual residence in Slovenia with regulated foreigner status — it cannot be completed from abroad.',
            openWhy: 'Distant descendants up to the fourth direct generation (children, grandchildren, great-grandchildren, and great-great-grandchildren of Slovenian emigrants, known as izseljenci) may apply for facilitated naturalization under Article 12 ZDRS, which reduces the standard ten-year residence floor to at least one year of continuous actual residence in Slovenia with regulated foreigner status immediately prior to applying. Article 12 is a discretionary grant rather than an automatic entitlement, and applicants are exempt from renouncing prior foreign nationality.',
            questions: [
              {
                id: 'within-fourth-generation',
                text: 'Are you a direct-line descendant of a Slovenian emigrant within the fourth generation — a child, grandchild, great-grandchild, or great-great-grandchild?',
                failIf: 'no',
                note: 'Article 12 extends to the fourth direct generation of Slovenian emigrants and no further. Collateral relatives and fifth-generation descendants fall outside it.'
              },
              {
                id: 'one-year-residence',
                text: 'Have you completed — or will you complete — at least one year of continuous actual residence in Slovenia with regulated foreigner status immediately prior to applying?',
                failIf: 'no',
                note: 'Article 12 requires establishing regulated foreigner status and completing at least one year of continuous actual residence in Slovenia: great-grandchildren and great-great-grandchildren cannot complete an Article 12 application solely through a consulate.'
              },
              {
                id: 'article-10-standards',
                text: 'Can you meet the designated Article 10 standards Article 12 still applies — basic Slovene language proficiency, documented means of subsistence, and a clean criminal record?',
                dependsIf: 'no',
                note: 'Article 12 applicants must still satisfy designated Article 10 standards, including basic Slovene language proficiency, documented means of subsistence, and a clean criminal record, documented with a basic Slovene certificate, subsistence records, and police clearances.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with a complete civil-registry lineage chain to the emigrant ancestor and proof of your regulated foreigner status and one year of continuous Slovenian residence?',
                dependsIf: 'no',
                note: 'Article 12 files require a complete civil-registry lineage chain to the emigrant ancestor, proof of regulated foreigner status and one year of continuous Slovenian residence, a basic Slovene certificate, subsistence records, and police clearances.'
              }
            ]
          },
          {
            id: 'article-13',
            name: 'Extraordinary naturalization on national grounds (Article 13)',
            source: 'Slovenia guide, "Descent: parental origin, fourth-generation residence, and Article 13 ties"',
            summary: 'Discretionary extraordinary naturalization under Article 13 ZDRS for emigrants and direct-line descendants up to the second generation, and members of the autochthonous Slovene national minority abroad — capable of waiving residence in Slovenia, but requiring at least five years of active involvement in Slovenian organizations abroad and a government national-interest determination.',
            openWhy: 'For emigrants and direct-line descendants up to the second generation (children and grandchildren), or members of the autochthonous Slovene national minority abroad, Article 13 ZDRS and Article 3 of Decree URED4413 create an extraordinary naturalization pathway on national grounds that can waive physical residence in Slovenia, income, and tax obligations. Approval depends on a national-interest determination by the Government of Slovenia following an opinion from the Government Office for Slovenes Abroad, and Article 13 applicants are exempt from renouncing prior foreign nationality.',
            questions: [
              {
                id: 'within-second-generation',
                text: 'Are you an emigrant, a direct-line descendant of a Slovenian emigrant within the second generation (child or grandchild), or a member of the autochthonous Slovene national minority abroad?',
                failIf: 'no',
                note: 'Article 13 extraordinary naturalization on national grounds is capped at the second direct generation under Decree URED4413 Article 3. More distant descendants are addressed by Article 12 instead, which reaches the fourth generation but requires a year of residence in Slovenia.'
              },
              {
                id: 'five-years-active-ties',
                text: 'Can you document multi-year active personal ties with Slovenia, including at least five years of active involvement in Slovenian associations, language schools, or expatriate and minority organizations abroad?',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Filing under Article 13 on family ancestry alone fails: Decree URED4413 Article 3 demands at least five years of documented active participation in Slovenian expatriate associations, schools, or minority organizations abroad, plus a discretionary national-interest finding by the Government of Slovenia following an opinion from the Government Office for Slovenes Abroad. Mere proof of a Slovenian grandparent does not satisfy the statutory criteria, and because the grant is discretionary, whether the national-interest determination would be made in your case is a fact a firm needs to assess.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with second-generation lineage records together with verifiable five-year organizational activity records and cultural-tie evidence?',
                dependsIf: 'no',
                note: 'Article 13 files combine second-generation lineage records with verifiable five-year organizational activity records and cultural-tie evidence.'
              }
            ]
          }
        ]
      },
      {
        id: 'south-africa',
        name: 'South Africa',
        guide: 'south-africa.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by birth abroad (Section 2(1)(b))',
            source: 'South Africa guide, "Citizenship by Birth Abroad Through a South African Parent (Section 2(1)(b))"',
            summary: 'South African citizenship by birth under Section 2(1)(b) of the Citizenship Act 88 of 1995 for a person born abroad whose mother or father held South African citizenship at the birth, effective once the birth is formally registered with the Department of Home Affairs — there is no grandparent route.',
            openWhy: 'Under Section 2(1)(b) of the Citizenship Act 88 of 1995 (as amended by Act 17 of 2010 effective January 1, 2013, and applied retrospectively to pre-2013 births in Chisuse [2020] ZACC 20), a person born outside South Africa whose mother or father held South African citizenship at the birth is a South African citizen by birth once formally registered under the Births and Deaths Registration Act. Following Democratic Alliance v Minister of Home Affairs [2025] ZACC 8 (May 6, 2025), parents who automatically lost citizenship under Section 6(1)(a) by naturalizing abroad on or after October 6, 1995 without prior permission are deemed never to have lost it. Dual citizenship is protected under Constitution Section 20 without prior retention permission.',
            questions: [
              {
                id: 'parent-citizen-at-birth',
                text: 'Did at least one of your parents hold South African citizenship at the time of your birth (counting a parent who is deemed never to have lost it under the May 2025 Constitutional Court ruling)?',
                failIf: 'no',
                note: 'Section 2(1)(b) requires at least one parent to have held South African citizenship when the applicant was born. South Africa has no grandparent descent route, so a South African grandparent whose own child was not a citizen at your birth transmits nothing under this section.'
              },
              {
                id: 'parent-loss-not-reversed',
                text: 'Did that parent lose South African citizenship by formal voluntary renunciation (Section 7), by deprivation (Section 8), or before October 6, 1995 under the 1949 Act?',
                showIf: { q: 'parent-citizen-at-birth', is: 'yes' },
                failIf: 'yes',
                note: 'The May 6, 2025 judgment in Democratic Alliance [2025] ZACC 8 voided only automatic Section 6(1)(a) losses back to October 6, 1995. Formal Section 7 renunciation, Section 8 deprivation, and losses prior to October 6, 1995 under the 1949 Act remain unreversed and still sever parental transmission.'
              },
              {
                id: 'registration-records',
                text: 'Can you complete the formal registration — Form DHA-24 (or BI-24) and Determination of Citizenship Status Form BI-529 at the Department of Home Affairs or a South African mission — with an unabridged foreign birth certificate and proof of your parent\u2019s South African status at your birth (ID, passport, vault birth certificate, or reinstatement confirmation)?',
                dependsIf: 'no',
                note: 'Overseas births do not enter the Department of Home Affairs\u2019 Population Register automatically: even with a qualifying South African parent, a foreign-born child cannot obtain an ID number or passport until formal birth registration (DHA-24 / BI-24 and BI-529) completes. Parents previously affected by automatic post-October 6, 1995 loss under Section 6(1)(a) are deemed never to have lost citizenship, though DHA reinstatement confirmation through the My Home Affairs Online Citizenship Reinstatement Portal may be needed to update Population Register records.'
              }
            ]
          }
        ]
      },
      {
        id: 'south-korea',
        name: 'South Korea',
        guide: 'south-korea.html',
        routes: [
          {
            id: 'restoration',
            name: 'Nationality restoration (Article 9)',
            source: 'South Korea guide, "Limited descent: nationality restoration and F-4 status"',
            summary: 'Nationality Restoration (Gukjeok Hoebok) under Article 9 of the Nationality Act, strictly for people who previously held South Korean nationality and lost it — with a dual-nationality exception for former nationals aged 65 or older who restore with permanent residence intent and sign the Foreign Nationality Non-Exercise Vow. The Overseas Korean (F-4) visa is a residence permit, never citizenship.',
            openWhy: 'Nationality Restoration under Article 9 of the Nationality Act is available strictly to individuals who previously held South Korean nationality and lost it, commonly after naturalizing in another country. Under Article 10, former Korean citizens aged 65 or older at the time of filing who enter South Korea with intent to reside permanently may restore Korean citizenship while keeping their foreign citizenship, provided they first update their family records through a Report of Loss of Korean Nationality, establish domestic residence (typically entering on an Overseas Korean F-4 visa and obtaining a Domestic Residence Card), obtain Ministry of Justice approval, and sign a Foreign Nationality Non-Exercise Vow within one year of approval pledging not to exercise foreign nationality inside South Korea.',
            questions: [
              {
                id: 'personally-held',
                text: 'Did you personally hold South Korean nationality in the past and lose it (for example, by naturalizing in another country)?',
                failIf: 'no',
                note: 'Nationality Restoration applies strictly to individuals who previously held Korean citizenship themselves. A foreign national who merely has Korean ancestry but never held Korean nationality cannot use Nationality Restoration — descendants who never held Korean nationality cannot claim restoration solely through a Korean-born grandparent or parent, and typically look instead to the Overseas Korean (F-4) residence framework, which is a residence permit rather than citizenship.'
              },
              {
                id: 'age-65-dual-exception',
                text: 'Are you aged 65 or older, entering South Korea intending to reside permanently, and able to sign the Foreign Nationality Non-Exercise Vow within one year of approval — the exception that lets a restoring former national keep their foreign citizenship?',
                dependsIf: 'no',
                note: 'South Korea generally restricts dual nationality outside narrow statutory exceptions: under Articles 9 and 10, general naturalization or restoration requires renouncing foreign nationality unless a specific exception applies, such as former nationals aged 65 or older restoring with permanent residence intent. Former nationals under 65 generally face renunciation rules unless fitting a narrow statutory exception — which exception, if any, fits is a fact a firm needs to check. Missing the one-year Non-Exercise Vow deadline is one of the guide\u2019s named failure modes for those who do restore under the exception.'
              },
              {
                id: 'restoration-steps',
                text: 'Can you complete the restoration steps: update your family records through a Report of Loss of Korean Nationality (if your foreign naturalization was never registered), establish domestic residence in Korea (typically entering on an Overseas Korean F-4 visa and obtaining a Domestic Residence Card), and obtain Ministry of Justice approval?',
                dependsIf: 'no',
                note: 'Under Article 10, restoring former nationals first update their family records through a Report of Loss of Korean Nationality, establish domestic residence, and obtain Ministry of Justice approval. Acquiring a foreign citizenship automatically terminates Korean nationality under the Act, requiring the administrative Report of Loss to update family registries.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with Korean Family Relations Certificates, Basic Certificates, or archival Family Registry extracts (Jejok-deungbon), your Report of Loss of Korean Nationality, apostilled foreign naturalization certificates and criminal background clearances, and a valid foreign passport?',
                dependsIf: 'no',
                note: 'Key record categories across restoration files include Korean Family Relations Certificates, Basic Certificates, or archival Family Registry extracts (Jejok-deungbon), Reports of Loss of Korean Nationality, apostilled foreign naturalization certificates and criminal background clearances, and valid foreign passports.'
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
        id: 'st-kitts-and-nevis',
        name: 'St. Kitts and Nevis',
        guide: 'st-kitts-and-nevis.html',
        routes: [
          {
            id: 'descent',
            name: 'Descent registration (section 3A)',
            source: 'St. Kitts and Nevis guide, "Citizenship by descent: section 3A registration (2026)"',
            summary: 'Registration as a citizen under section 3A of the Citizenship Act, Cap. 1.05, inserted by the Citizenship (Amendment) Act, 2026, for adults born abroad on or after September 19, 1983: a parent pathway (Form D.2) and a grandparent pathway (Form D.1) under the Citizenship (Adult Applications and Forms) Regulations, 2026 (S.R.O. No. 27 of 2026), with a non-refundable fee of XCD 1,350 covering the oath of allegiance and one certificate of registration, lineage documents, and a national security review. Applications are received from November 2, 2026.',
            openWhy: 'Section 3A closed a gap that had stood since Independence in 1983: many people born abroad to Kittitian and Nevisian parents had no route to citizenship where a parent had never registered them as children. Section 93 of the Constitution protects dual citizenship, so registration does not require giving up another nationality, and a person refused registration before the 2026 Regulations because no provision applied to them may apply under section 3A with the earlier refusal disregarded.',
            questions: [
              {
                id: 'born-1983',
                text: 'Were you born outside St. Kitts and Nevis on or after September 19, 1983?',
                failIf: 'no',
                note: 'Section 3A reaches only adults born abroad on or after September 19, 1983, Independence Day. Anyone born before that date is outside the route whatever their parentage, and the guide documents no other descent registration route for that case.'
              },
              {
                id: 'adult',
                text: 'Are you 18 or older?',
                failIf: 'no',
                note: 'Section 3A is an adult route: Regulation 8 of the 2026 Regulations requires an applicant of full age and capacity. Children of citizens are registered instead under the Citizenship (Marriage and Child Applications) Regulations, 2024 (S.R.O. No. 21 of 2024).'
              },
              {
                id: 'parent-qualifies',
                text: 'Is at least one of your parents a citizen of St. Kitts and Nevis because they became one at Independence under section 90(a), (b), (c) or (f) or section 91 of the Constitution, or because they were registered under section 3(2) of the Citizenship Act?',
                anyOf: 'ancestor',
                note: 'This is the parent pathway, filed on Form D.2. A parent born in the Federation after 1983 can qualify you. A parent who became a citizen only by marriage registration, naturalisation, investment, or section 3A itself does not.'
              },
              {
                id: 'grandparent-qualifies',
                text: 'Did at least one of your grandparents become a citizen of St. Kitts and Nevis at Independence under section 90(a) or (b) of the Constitution, for example a grandparent born in St. Kitts and Nevis, or born outside it to a parent born there?',
                anyOf: 'ancestor',
                note: 'This is the grandparent pathway, filed on Form D.1. Your parent does not need to hold or have held citizenship. A grandparent born in the Federation before September 19, 1983 is presumed to have held the British citizen or British Dependent Territories citizen status the section requires, and their Federation birth certificate is accepted as evidence of it.'
              },
              {
                id: 'records',
                text: 'Can you assemble the lineage file: your own birth certificate showing both parents\u2019 names, the birth certificate of each parent in the line and, for a grandparent claim, the grandparent\u2019s birth certificate, a record for every change of name in the line, your current passport or national identity document, two passport-size photographs from the last six months, and police certificates from the countries you have lived in?',
                dependsIf: 'no',
                note: 'Regulation 10 of the 2026 Regulations sets the document list, and the burden of proving the lineage rests on the applicant throughout: the Ministry does not accept an unsupported assertion of descent. The fee is XCD 1,350, non-refundable in any circumstance, and the application is not treated as received until the fee is paid.'
              }
            ],
            anyGroups: {
              ancestor: {
                note: 'At least one qualifying ancestor is required: a parent on the section 90, 91 or 3(2) grounds, or a grandparent under section 90(a) or (b). Regulation 8(4) of the 2026 Regulations excludes ancestors who became citizens only by registration under section 92 of the Constitution, by naturalisation under section 6 of the Act, by investment under section 3(5), or under section 3A itself.'
              }
            }
          },
          {
            id: 'investment',
            name: 'Citizenship by investment',
            source: 'St. Kitts and Nevis guide, "St. Kitts and Nevis direct citizenship options"',
            summary: 'Direct citizenship by investment under the Saint Christopher and Nevis Citizenship Act and S.R.O. Nos. 20 and 43 of 2024, administered by the statutory Citizenship by Investment Unit: a Sustainable Island State Contribution or Public Benefit Option contribution of US$250,000, or approved real estate from US$325,000 (developer/condominium) or US$600,000 (single-family home) with a seven-year hold — new intake closes January 31, 2029 and the programme terminates January 1, 2030.',
            openWhy: 'St. Kitts and Nevis awards direct nationality upon approval rather than staged residency, and Section 93 of the 1983 Constitution explicitly protects dual citizenship, so applicants are neither forced to give up existing nationalities nor compelled to surrender foreign passports; no physical residency requirement is currently enforced. In late November 2026 the Federation announced an EU-agreed structured closure: new dossiers will be received through January 31, 2029, processing of lodged files will conclude by December 31, 2029, and the programme will terminate permanently on January 1, 2030 — existing citizens are unaffected, and official policy bars fee discounts or reduced pricing during the transition.',
            questions: [
              {
                id: 'inv-sisc',
                text: 'Can you make the Sustainable Island State Contribution (SISC) of US$250,000 (covering a lone applicant or a family of up to four, with tiered additions for extra dependants)?',
                anyOf: 'investment',
                note: 'The SISC replaced the retired Sustainable Growth Fund (SGF) and requires a US$250,000 non-refundable payment to the Federal Consolidated Fund covering a lone applicant or a family of up to four, with tiered additions for extra dependants. Citing the retired SGF or pre-2024 family pricing is one of the guide\u2019s named errors.'
              },
              {
                id: 'inv-pbo',
                text: 'Can you make the Public Benefit Option (PBO) contribution of at least US$250,000 toward a government-designated Public Benefit Project?',
                anyOf: 'investment',
                note: 'The Public Benefit Option requires a minimum US$250,000 non-refundable contribution toward a government-designated Public Benefit Project in local infrastructure, housing, or domestic industry.'
              },
              {
                id: 'inv-real-estate',
                text: 'Can you purchase approved real estate at the applicable floor — US$325,000 for Developer\u2019s Real Estate or an approved private condominium unit, or US$600,000 for a single-family private home — and maintain ownership for seven full years?',
                anyOf: 'investment',
                note: 'Both property tiers carry a mandatory seven-year holding requirement before resale, under S.R.O. No. 43 of 2024.'
              },
              {
                id: 'agent-interview-biometrics',
                text: 'Are you able to lodge the dossier solely via a CIU-licensed local Authorised Agent, and can the main applicant and qualifying dependants aged 16 or older complete the mandatory interviews and biometric enrollment?',
                dependsIf: 'no',
                note: 'All dossiers must be lodged solely via a CIU-licensed local Authorised Agent; private self-submission is unavailable. The statutory CIU enforces enhanced due diligence, mandatory interviews for the main applicant and qualifying dependants aged 16 or older, and mandatory biometric enrollment. Supporting documentation encompasses identity and civil-status papers (with qualifying parents eligible from age 55 under the 2024 amendments), police clearance certificates, and verified source-of-funds proofs.'
              }
            ],
            anyGroups: {
              investment: {
                note: 'The programme requires at least one of three investment tracks under S.R.O. Nos. 20 and 43 of 2024: a Sustainable Island State Contribution of US$250,000, a Public Benefit Option contribution of US$250,000, or approved real estate from US$325,000 (developer/condominium) or US$600,000 (single-family home) with a seven-year hold. Without one of those, the guide identifies no investment route.'
              }
            }
          }
        ]
      },
      {
        id: 'sweden',
        name: 'Sweden',
        guide: 'sweden.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent and age-22 retention (Sections 2 and 14)',
            source: 'Sweden guide, "Descent: Section 2 parentage, ages 18 to 22 retention, and EU regaining"',
            summary: 'Swedish citizenship by descent under Section 2 of the Citizenship Act (Lag (2001:82)), passing at birth from a Swedish parent — unconditionally for births on or after April 1, 2015 — subject to automatic loss at age 22 under Section 14 for born-abroad citizens who never resided in Sweden or established affinity, with a narrow EU-law regaining pathway added June 6, 2026.',
            openWhy: 'Under Section 2 of Lag (2001:82), since April 1, 2015 any child with at least one Swedish citizen parent receives Swedish citizenship automatically at birth irrespective of country of birth or parental marriage, and Sweden has permitted dual and multiple citizenship since July 1, 2001. Born-abroad citizens keep that citizenship past age 22 by residing in Sweden, establishing affinity (samhörighet), living seven years in another Nordic country, or filing the fee-free retention application between ages 18 and 22.',
            questions: [
              {
                id: 'parent-swedish',
                text: 'Did at least one of your parents hold Swedish citizenship when you were born?',
                failIf: 'no',
                note: 'Section 2 transmits Swedish citizenship from a parent at birth; the guide identifies no direct grandparent route. What matters is the parent\u2019s own status at the birth, including whether the parent\u2019s own position survived the Section 14 age-22 rule.'
              },
              {
                id: 'pre-2015-father-bar',
                text: 'Were you born outside Sweden before April 1, 2015 to an unmarried Swedish father and a foreign mother?',
                showIf: { q: 'parent-swedish', is: 'yes' },
                failIf: 'yes',
                failOutcome: 'depends',
                note: 'Prior to April 1, 2015, a Swedish mother transmitted citizenship automatically, whereas a child born outside Sweden to an unmarried Swedish father and a foreign mother did not acquire Swedish nationality at birth automatically. Gender-neutral automatic transmission from an unmarried Swedish father abroad took effect on April 1, 2015 under Section 2 — whether any other basis applies to a pre-2015 case is a fact a firm needs to check against the rules in force at the birth.'
              },
              {
                id: 'retention-22',
                text: 'Were you born outside Sweden, and have you never resided in Sweden or spent time there demonstrating affinity (samhörighet — lengthy stays or regular shorter visits)? If so, did you keep Swedish citizenship past age 22 — living in Sweden before 22, residing at least seven years in Denmark, Finland, Iceland, or Norway, or filing the fee-free retention application (Ansökan om att få behålla svenskt medborgarskap) strictly between ages 18 and 22? Answer Yes if you were born in Sweden, have lived in Sweden or established affinity, hold only Swedish citizenship and would be stateless on loss, or are still under 22.',
                showIf: { q: 'parent-swedish', is: 'yes' },
                openIf: 'yes',
                failIf: 'no',
                failOutcome: 'depends',
                note: 'Under Section 14, a person born outside Sweden who has never resided in Sweden and never spent time there under circumstances demonstrating affinity loses Swedish citizenship automatically on reaching age 22, unless forfeiture would cause statelessness or the individual lived at least seven years in Denmark, Finland, Iceland, or Norway. Brief, irregular trips rarely satisfy samhörighet on their own, and Migrationsverket does not accept retention applications before the 18th birthday or after the 22nd. However, the June 6, 2026 reform opened a narrow regaining channel for people who lost citizenship at 22 where forfeiture produced disproportionate consequences under EU law for them or family members in Sweden or another EU member state — Migrationsverket evaluates strictly circumstances existing up to the 22nd birthday, so whether that channel fits is a fact a firm needs to check.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with Swedish Population Register (Skatteverket) records or prior passport documentation proving your parent\u2019s Swedish citizenship at your birth, and your full birth certificate (plus your parents\u2019 marriage certificate for a pre-April 1, 2015 paternal line)?',
                dependsIf: 'no',
                note: 'Verifying a Swedish descent or retention file depends on Swedish Population Register (Skatteverket) records or prior passport documentation proving the parent\u2019s Swedish citizenship at birth, the applicant\u2019s full birth certificate, and the parents\u2019 marriage certificate when evaluating a pre-April 1, 2015 paternal birth. Retention applicants submit certified passport or identity copies and citizenship proof with no application fee; post-22 regaining applicants must assemble dated pre-22 records evidencing disproportionate EU-law impact.'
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
        id: 'trinidad-and-tobago',
        name: 'Trinidad and Tobago',
        guide: 'trinidad-and-tobago.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (Section 17(3), as amended 2025)',
            source: 'Trinidad and Tobago guide, "Constitutional citizenship by descent (Section 17(3))"',
            summary: 'Citizenship by descent under Section 17(3) of the Constitution and Section 5 of the Citizenship Act (Chap. 1:50), as expanded by the Constitution (Amendment) Act, 2025 (Act No. 6 of 2025, in force October 10, 2025): a person born abroad on or after August 1, 1976 qualifies when either a parent or a grandparent held Trinidad and Tobago citizenship at the time of their birth — including citizenship by descent. There is no route for great-grandchildren.',
            openWhy: 'Under Section 17(3) of the Constitution as amended by Act No. 6 of 2025, any person born outside Trinidad and Tobago on or after August 1, 1976 may acquire citizenship by descent if at least one parent or grandparent was a citizen of Trinidad and Tobago on the applicant\u2019s date of birth; because the 2025 Act deleted the former \u201cotherwise than by descent\u201d bar, a qualifying parent or grandparent who themselves held citizenship by descent can now pass status onward within the permitted generational scope. Formal recognition takes the form of a certificate of citizenship granted by the Minister under amended Section 5 of Chap. 1:50, no residence inside Trinidad and Tobago is required, and dual citizenship is protected for citizens by birth or by descent under Act No. 8 of 1988.',
            questions: [
              {
                id: 'parent-or-grandparent-citizen',
                text: 'Did at least one of your parents or grandparents hold Trinidad and Tobago citizenship on the date you were born (including citizenship they themselves held by descent)?',
                failIf: 'no',
                note: 'Section 17(3) tests the ancestor\u2019s status at the moment of the applicant\u2019s birth: if the ancestor had renounced nationality or had not yet acquired citizenship prior to that birth date, eligibility fails. The amended text is deliberately confined to parents and grandparents — great-grandchildren have no constitutional or statutory descent route under Act No. 6 of 2025.'
              },
              {
                id: 'born-after-1976',
                text: 'Were you born outside Trinidad and Tobago on or after August 1, 1976?',
                failIf: 'no',
                note: 'Section 17(3) applies to foreign births on or after August 1, 1976, the commencement date of the Republican Constitution of Trinidad and Tobago. Births before that date fall outside the descent provision the guide states.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with unbroken civil vital records linking every generation — official birth certificates and marriage or name-change records connecting you to the transmitting parent or grandparent — plus documentary proof that the ancestor held Trinidad and Tobago citizenship on the date you were born?',
                dependsIf: 'no',
                note: 'Supporting documentation centers on unbroken civil vital records linking every generation, coupled with documentary proof that the ancestor held Trinidad and Tobago citizenship on the date the applicant was born. Prescribed filings may be submitted by a responsible parent, guardian, or grandparent on behalf of a minor, or directly by the applicant upon attaining full legal age; overseas claimants lodge files through Trinidad and Tobago embassies or consulates abroad, while applicants on the islands apply through the Immigration Division and Ministry of National Security.'
              }
            ]
          }
        ]
      },
      {
        id: 'tunisia',
        name: 'Tunisia',
        guide: 'tunisia.html',
        routes: [
          {
            id: 'descent',
            name: 'Nationality by origin through filiation (Article 6)',
            source: 'Tunisia guide, "Parent-Generation Filiation (Article 6) and Ordinary Residency Context"',
            summary: 'Tunisian nationality by origin under Article 6 (Nouveau) of the Nationality Code, as amended by Law n° 2010-55, for any child born in Tunisia or overseas to a Tunisian father or a Tunisian mother — descent operates strictly at the parent generation, documented through consular birth transcription.',
            openWhy: 'Article 6 (Nouveau) of the Tunisian Nationality Code, amended by Law n° 2010-55 on December 1, 2010, confers Tunisian nationality by origin (nationalité d\u2019origine par filiation) equally through a Tunisian father or a Tunisian mother, whether the child is born inside Tunisia or abroad. Under Article 30 (Nouveau, Law n° 75-79), there is no prior-authorization rule and no automatic loss of Tunisian nationality when a Tunisian naturalizes abroad; loss can occur only by Presidential decree. Tunisia offers neither a golden visa nor a citizenship-by-investment track.',
            questions: [
              {
                id: 'parent-tunisian',
                text: 'Was at least one of your parents a Tunisian national?',
                failIf: 'no',
                note: 'Eligibility stops at the parent tier: Article 6 covers the child of a Tunisian father or Tunisian mother, and Tunisian law provides no standalone grandparent route. Without a Tunisian parent, the guide identifies no descent route.'
              },
              {
                id: 'chain-documented',
                text: 'If your Tunisian connection runs through a grandparent, has the intervening parent\u2019s Tunisian citizenship first been documented and transcribed? (Answer Yes if your parent is directly the Tunisian national.)',
                showIf: { q: 'parent-tunisian', is: 'yes' },
                dependsIf: 'no',
                note: 'A grandchild born overseas cannot claim off a Tunisian grandparent\u2019s file unless the intervening parent\u2019s Tunisian citizenship is first documented and transcribed.'
              },
              {
                id: 'records',
                text: 'Can you complete consular birth transcription (transcription d\u2019acte de naissance) with a full foreign birth certificate (apostilled or legalized and translated where required), a Tunisian birth extract together with the Tunisian national identity card (CIN) or passport of your Tunisian parent, and your parents\u2019 marriage certificate or recognized civil-status filiation records?',
                dependsIf: 'no',
                note: 'Consular birth transcription relies on the applicant\u2019s full foreign birth certificate, the Tunisian parent\u2019s Tunisian birth extract and CIN or passport, and the parents\u2019 marriage certificate or recognized civil-status filiation records. One caution from the guide: under Article 32, a Tunisian citizen employed in a foreign state\u2019s public service or military loses Tunisian nationality by decree if they remain in that post more than one month after an official Tunisian government injunction ordering resignation.'
              }
            ]
          }
        ]
      },
      {
        id: 'turkey',
        name: 'Turkey',
        guide: 'turkey.html',
        routes: [
          {
            id: 'descent',
            name: 'Citizenship by descent (Article 7)',
            source: 'Turkey guide, "Citizenship by Descent Through Filiation (Law 5901 Article 7)"',
            summary: 'Turkish citizenship by descent under Article 7 of Turkish Citizenship Law No. 5901: a child born in Turkey or abroad to a Turkish mother or father is automatically Turkish at birth, with an added legal-paternity (soy bağı) step for a child born out of wedlock to a Turkish father and a foreign mother.',
            openWhy: 'Under Article 7(1) of Law No. 5901, a child born in Turkey or abroad within wedlock to a Turkish mother or father is automatically Turkish at birth, as is a child born out of wedlock to a Turkish mother and foreign father under Article 7(2). Dual citizenship is fully permitted under Articles 3 and 44, provided Turkish citizens report any new nationality with documentary proof to the NVI or a Turkish consulate.',
            questions: [
              {
                id: 'parent-turkish',
                text: 'Was at least one of your parents a Turkish citizen when you were born?',
                failIf: 'no',
                note: 'Article 7 transmits Turkish citizenship from a Turkish mother or father at birth. Without a Turkish parent, the guide\u2019s remaining route is the exceptional citizenship-by-investment program under Article 12(1)(b), not descent.'
              },
              {
                id: 'paternity-established',
                text: 'If your claim runs through a Turkish father and you were born out of wedlock, has legal paternity (soy bağı) been established via recognition (tanıma), subsequent marriage of your parents, or court judgment? (Answer Yes if your claim runs through a Turkish mother, or you were born within wedlock.)',
                showIf: { q: 'parent-turkish', is: 'yes' },
                failIf: 'no',
                note: 'Under Article 7(3), a child born outside marriage to a Turkish father and foreign mother acquires Turkish citizenship only after legal paternity (soy bağı) is established via recognition (tanıma), subsequent marriage, or court judgment. Assuming out-of-wedlock paternal descent happens automatically is one of the guide\u2019s named failure modes.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with an apostilled, Turkish-translated foreign birth certificate, your Turkish parent\u2019s T.C. Kimlik Kartı or nüfus kaydı (civil registry record), and marriage or paternity records?',
                dependsIf: 'no',
                note: 'Registration through the NVI or a Turkish consulate requires an apostilled, Turkish-translated foreign birth certificate, the Turkish parent\u2019s T.C. Kimlik Kartı / nüfus kaydı, and marriage or paternity records.'
              }
            ]
          },
          {
            id: 'investment',
            name: 'Exceptional citizenship by investment (Article 12(1)(b))',
            source: 'Turkey guide, "Exceptional Citizenship by Investment (Article 12(1)(b) & Regulation Article 20)"',
            summary: 'Exceptional citizenship by investment under Article 12(1)(b) of Law No. 5901 and Article 20 of the Implementing Regulation: US$400,000 in eligible real estate, US$500,000 in fixed capital, deposits, bonds, fund shares, or private pension funds, or creating 50 jobs — always subject to a discretionary Presidential decision.',
            openWhy: 'Foreign investors who clear national-security and public-order vetting may apply for exceptional citizenship under Article 12(1)(b) of Law No. 5901, covering a spouse and minor children under 18, on the strength of a qualifying investment certified by a Certificate of Conformity (Uygunluk Belgesi) from the supervising ministry or regulator, together with a short-term investor residence permit under Law 6458 Article 31(1)(j). Final approval is always a discretionary Presidential decision, never automatic, and the thresholds sit in executive regulation and can change by Presidential Decision.',
            questions: [
              {
                id: 'inv-real-estate',
                text: 'Have you invested at least US$400,000 (or equivalent foreign currency) in eligible Turkish real estate, with a three-year no-sale annotation?',
                anyOf: 'investment',
                note: 'Qualifying real estate requires at least US$400,000 attested by the Ministry of Environment, Urbanization and Climate Change, an official valuation report, a bank foreign-currency purchase receipt (Döviz Alım Belgesi), and a three-year no-sale annotation on the deed (or a notarized promise-to-sell contract with US$400,000 paid upfront).'
              },
              {
                id: 'inv-500k',
                text: 'Have you invested at least US$500,000 in one of the financial or capital routes — fixed capital, a bank deposit held three years in Turkish banks, Turkish government bonds held three years, REIT or venture capital fund shares held three years, or Private Pension System (BES) funds held three years?',
                anyOf: 'investment',
                note: 'Five pathways share a US$500,000 minimum: fixed capital (Ministry of Industry and Technology); a bank deposit held three years in Turkish banks (BDDK); Turkish government bonds held three years (Ministry of Treasury and Finance); REIT or venture capital fund shares held three years (SPK); and Private Pension System (BES) funds held three years in SEDDK-designated funds.'
              },
              {
                id: 'inv-jobs',
                text: 'Have you created at least 50 jobs in Turkey?',
                anyOf: 'investment',
                note: 'Creating at least 50 jobs (Ministry of Labor and Social Security) also qualifies under Regulation Article 20.'
              },
              {
                id: 'property-type',
                text: 'If your route is real estate: does the property hold condominium ownership (kat mülkiyeti), construction servitude (kat irtifakı), or zoned land with an existing standing building — rather than raw land (boş arsa/arazi) or agricultural land (tarla)?',
                showIf: { q: 'inv-real-estate', is: 'yes' },
                failIf: 'no',
                note: 'Presidential Decision No. 7938 (effective December 12, 2023) restricted qualifying real estate to condominium ownership (kat mülkiyeti), construction servitude (kat irtifakı), or zoned land with a standing building, excluding raw and agricultural land. Buying excluded land, or breaching the three-year annotation, is one of the guide\u2019s named failure modes.'
              },
              {
                id: 'conformity-and-discretion',
                text: 'Can you obtain the Certificate of Conformity (Uygunluk Belgesi) from the supervising ministry or regulator and a short-term investor residence permit under Law 6458 Article 31(1)(j), with apostilled civil-status and vetting records for Presidential adjudication?',
                dependsIf: 'no',
                note: 'Filings require a Certificate of Conformity (Uygunluk Belgesi), a short-term investor residence permit (Law 6458 Article 31(1)(j)), and apostilled civil-status and vetting records, with no statutory processing deadline. Treating a US$400,000 or US$500,000 investment as a guaranteed grant fails: under Article 12(1)(b), exceptional citizenship is granted strictly by discretionary Presidential decision after security vetting, and executive minimums can change without parliamentary legislation.'
              }
            ],
            anyGroups: {
              investment: {
                note: 'Exceptional citizenship by investment under Regulation Article 20 requires at least one qualifying investment: US$400,000 in eligible real estate with a three-year no-sale annotation; US$500,000 in fixed capital, a three-year bank deposit, three-year government bonds, three-year REIT or venture capital fund shares, or three-year BES private pension funds; or creating at least 50 jobs. Without one of those, the guide identifies no investment route.'
              }
            }
          }
        ]
      },
      {
        id: 'uae',
        name: 'United Arab Emirates',
        guide: 'uae.html',
        routes: [
          {
            id: 'golden-visa',
            name: 'Golden Visa and long-term residency (residency only — no citizenship route)',
            source: 'UAE guide, "UAE Golden Visa and long-term residency categories"',
            summary: 'Residency only: the United Arab Emirates does not offer a citizenship route for foreign nationals in practice, regardless of years of residence. The flagship category is the 10-year renewable, self-sponsored Golden Visa — including real-estate investment valued at 2 million AED or more — alongside employment, company-formation, property-linked, and retirement residence visas.',
            openWhy: 'Long-term residence permits, including the 10-year Golden Visa, confer renewable rights to live, work, and study in the UAE without conferring Emirati citizenship or an Emirati passport, regardless of how many years a foreign national resides in the Emirates. The Golden Visa allows qualifying foreign nationals to live, work, and study without needing a local employer or Emirati sponsor; holders may sponsor spouses, children of all ages, and dependent parents, and retain an extended-absence privilege allowing stays outside the UAE beyond the six-month ceiling that ordinarily cancels standard residence visas. Any intermediary pitching a Golden Visa or real-estate purchase as a stepping stone to an Emirati passport misstates UAE law.',
            questions: [
              {
                id: 'gv-real-estate',
                text: 'Do you own UAE property with a total valuation of at least 2 million AED — completed property, qualifying off-plan units from approved developers, or mortgaged properties meeting official equity rules (individual or combined portfolio, with spousal joint ownership subject to valuation and share rules)?',
                anyOf: 'category',
                note: 'Under official UAE government portal (u.ae) and Dubai Land Department criteria, Golden Visa real-estate investors qualify by owning property meeting the 2 million AED valuation threshold under the stated conditions.'
              },
              {
                id: 'gv-other-categories',
                text: 'Do you fit another Golden Visa category — public or fund investor, company founder or entrepreneur, or specialized talent or skilled professional holding a qualifying employment contract and academic degree (with exact financial and salary floors set by federal and emirate directives and verified through ICP, GDRFA, or DLD schedules before filing)?',
                anyOf: 'category',
                note: 'Separate Golden Visa categories cover public and fund investors, company founders and entrepreneurs, and specialized talents or skilled professionals. Because financial floors for the public-fund, salary, and retirement tracks are set by federal and emirate directives and adjusted periodically, exact non-real-estate thresholds are verified directly through ICP, GDRFA, or DLD schedules prior to filing — the guide states no fixed figures for them.'
              },
              {
                id: 'maintain-basis',
                text: 'Can you maintain the underlying qualifying basis — property, company, or employment contract — for as long as you hold the residence permit?',
                dependsIf: 'no',
                note: 'UAE residency remains conditional on maintaining the qualifying basis at renewal and during validity: selling qualifying 2 million AED property without replacing it, dissolving a sponsoring company, or ending an employment contract without transitioning to a new visa class causes residence status to lapse or face renewal refusal.'
              },
              {
                id: 'records',
                text: 'Can you document the filing with a valid passport, official property title deeds or developer/bank equity letters (for property-linked permits), attested university degrees and employment contracts or commercial trade licenses, attested marriage and birth certificates for family sponsorship, a UAE medical fitness clearance, Emirates ID biometric enrollment, and qualifying health insurance coverage?',
                dependsIf: 'no',
                note: 'UAE residence files turn on valid passports, official property title deeds or developer/bank equity letters, attested university degrees and employment contracts or commercial trade licenses, attested marriage and birth certificates for family sponsorship, UAE medical fitness clearances, Emirates ID biometric enrollment, and qualifying health insurance coverage.'
              }
            ],
            anyGroups: {
              category: {
                note: 'The Golden Visa requires fitting at least one category: real-estate investment valued at 2 million AED or more, or another category such as public or fund investor, company founder or entrepreneur, or specialized talent or skilled professional. Without one of those, the guide identifies only the standard employment, company-formation, property-linked, and retirement residence visas — all residency only, never citizenship.'
              }
            }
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
        id: 'uruguay',
        name: 'Uruguay',
        guide: 'uruguay.html',
        routes: [
          {
            id: 'descent',
            name: 'Natural nationality by descent (Laws 16.021 and 19.362)',
            source: 'Uruguay guide, "Children and grandchildren under Laws 16.021 and 19.362"',
            summary: 'Irrevocable natural nationality under Law No. 16.021 and Law No. 19.362 for children and grandchildren born abroad to natural-born Uruguayans, documented by inscribing the foreign birth in Uruguay\u2019s Civil Registry (Libro de Extranjeros) — no move to Uruguay required for a cédula and passport, though voting requires avecinamiento.',
            openWhy: 'Interpreting Article 74 of the Constitution, Law No. 16.021 recognized foreign-born children of natural-born Uruguayans as natural nationals, and Law No. 19.362 (December 31, 2015) extended the same status to grandchildren of natural-born Uruguayans. Once the foreign birth is formally inscribed in Uruguay\u2019s Civil Registry (Libro de Extranjeros), the descendant may request a Uruguayan cédula de identidad and first-time passport from the DNIC or a consular post without residing in Uruguay, and under Article 81 natural nationality is constitutionally irrevocable and never lost by naturalizing in another country.',
            questions: [
              {
                id: 'parent-or-grandparent-natural-born',
                text: 'Was at least one of your parents or grandparents a natural-born Uruguayan?',
                failIf: 'no',
                note: 'Generational reach halts at the grandchild level: great-grandchildren do not acquire automatic descent status under Law No. 19.362, and the ancestor must be a natural-born Uruguayan — legal citizens under Article 75 hold ciudadanía legal rather than natural nationality and do not transmit it under these laws.'
              },
              {
                id: 'inscription',
                text: 'Has your foreign birth been formally inscribed in Uruguay\u2019s Civil Registry (Libro de Extranjeros), either inside Uruguay or through a Uruguayan consulate?',
                dependsIf: 'no',
                note: 'Inscribing the foreign birth in the Libro de Extranjeros is a mandatory precondition before the DNIC or a consulate will issue a cédula or passport. Holding a consular passport satisfies nationality recognition without automatically granting suffrage: voting and Civic Register enrollment (Credencial Cívica) require a Certificado de Avecinamiento from the Corte Electoral proving at least two statutory domicile ties in Uruguay.'
              },
              {
                id: 'records',
                text: 'Can you document the claim with your Uruguayan parent\u2019s or grandparent\u2019s Uruguayan birth certificate, apostilled and Spanish-translated foreign birth records across the family line, and a recent Civil Registry inscription testimonio (issued within 30 days for document issuance)?',
                dependsIf: 'no',
                note: 'Essential documentation includes the Uruguayan parent\u2019s or grandparent\u2019s Uruguayan birth certificate, apostilled and Spanish-translated foreign birth records across the family line, a recent Civil Registry inscription testimonio (issued within 30 days for document issuance), valid identification, and for adult applicants over 18 abroad, an apostilled and translated police background check such as an FBI check in the United States. The standard consular passport fee is USD $72.'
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
      },
      {
        id: 'vietnam',
        name: 'Vietnam',
        guide: 'vietnam.html',
        routes: [
          {
            id: 'facilitated',
            name: 'Facilitated naturalization and restoration (Articles 19 and 23, Law No. 79/2025/QH15)',
            source: 'Vietnam guide, "Parent and grandparent lineage routes under Law No. 79/2025/QH15"',
            summary: 'Facilitated naturalization under amended Article 19 and restoration under amended Article 23 of the Law on Nationality, as reformed by Law No. 79/2025/QH15 (effective July 1, 2025), for overseas Vietnamese and applicants with a biological parent or grandparent who is or was a Vietnamese citizen — waiving the five-year residence, Vietnamese language, and financial-means tests, but never guaranteeing retention of a foreign passport.',
            openWhy: 'Amended Articles 19 (facilitated naturalization) and 23 (restoration) open nationality filings to overseas Vietnamese and applicants who document a biological parent or paternal or maternal grandparent (as well as a spouse or child) who currently holds or previously held Vietnamese citizenship. Qualifying descendants bypass standard five-year permanent residency, Vietnamese language proficiency, and financial self-sufficiency rules, and may lodge files either at Vietnamese embassies or consulates abroad or at provincial Departments of Justice inside Vietnam.',
            questions: [
              {
                id: 'parent-or-grandparent-citizen',
                text: 'Do you have a biological parent, or a paternal or maternal grandparent, who currently holds or previously held Vietnamese citizenship?',
                failIf: 'no',
                note: 'The facilitated Articles 19 and 23 routes run through a biological parent or grandparent who is or was a Vietnamese citizen (the amended articles also reach a spouse or child of a Vietnamese citizen). Without such a link, the guide identifies only residency-only pathways — DT1-DT4 investor visas and Temporary Residence Cards confer residency, never nationality, and Vietnam operates no citizenship-by-investment program.'
              },
              {
                id: 'dual-retention',
                text: 'If you intend to keep an existing foreign nationality alongside Vietnamese nationality, does your other state permit dual nationality?',
                dependsIf: 'no',
                note: 'Vietnam maintains a baseline single-nationality framework, and keeping a foreign passport is never automatic: retaining existing foreign nationality requires satisfying three cumulative legal tests — the applicant\u2019s other state must permit dual nationality, the applicant must not use foreign nationality to harm Vietnam\u2019s national security, interests, or legal rights, and the President of Vietnam must grant explicit discretionary approval. Within Vietnam, authorities recognize Vietnamese nationality exclusively. Assuming dual nationality is guaranteed under Law No. 79/2025/QH15 is one of the guide\u2019s named failure modes.'
              },
              {
                id: 'records',
                text: 'Can you document that your parent or grandparent is or was a Vietnamese citizen, and lodge the file at a Vietnamese embassy or consulate abroad or a provincial Department of Justice inside Vietnam?',
                dependsIf: 'no',
                note: 'Qualifying descendants may lodge files either at Vietnamese embassies or consulates abroad or at provincial Departments of Justice inside Vietnam. The claim turns on documenting the parent\u2019s or grandparent\u2019s Vietnamese citizenship, past or present; which records establish that status in your family\u2019s case is a fact a firm needs to check.'
              }
            ]
          },
          {
            id: 'birth-registration',
            name: 'Nationality for a child of a mixed-nationality couple (Article 16(2))',
            source: 'Vietnam guide, "Parent and grandparent lineage routes under Law No. 79/2025/QH15"',
            summary: 'Vietnamese nationality for a child born abroad to one Vietnamese parent and one foreign parent under amended Article 16(2): it requires documented parental agreement choosing Vietnamese citizenship at birth registration — the automatic fallback where parents disagree applies only to children born inside Vietnam.',
            openWhy: 'Amended Article 16(2) governs children of mixed-nationality couples (one Vietnamese parent and one foreign parent): when the child is born abroad, Vietnamese nationality follows where the parents formally agree to choose Vietnamese citizenship at birth registration.',
            questions: [
              {
                id: 'one-vietnamese-parent',
                text: 'Was the child born abroad to one parent who is a Vietnamese citizen and one foreign parent?',
                failIf: 'no',
                note: 'Article 16(2) addresses mixed-nationality couples — one Vietnamese parent and one foreign parent. Children with a Vietnamese parent or grandparent in other configurations are addressed by the facilitated naturalization and restoration routes under Articles 19 and 23 instead.'
              },
              {
                id: 'parental-agreement',
                text: 'Did both parents formally agree to choose Vietnamese citizenship for the child at birth registration?',
                failIf: 'no',
                note: 'Under amended Article 16(2), a child born outside Vietnam to one Vietnamese parent and one foreign parent requires recorded parental agreement selecting Vietnamese nationality at birth registration. The automatic statutory fallback granting Vietnamese nationality when parents disagree applies only to children born inside Vietnamese territory; omitting the parental nationality election for a mixed-couple child born abroad is one of the guide\u2019s named failure modes.'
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
   * Article 36), whose form route value is "Reacquisition", the
   * marriage flows, whose form route value is "Marriage" (every
   * country with a marriage flow offers "Marriage" on its own form),
   * the citizenship-by-investment flows, whose form route value is
   * "Investment", the Panama and UAE residency flows, whose form
   * route value is "Residency", and the India OCI flow, whose form
   * route value is "OCI Status". */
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
    'switzerland/marriage': 'Marriage',
    'turkey/investment': 'Investment',
    'antigua-and-barbuda/investment': 'Investment',
    'dominica/investment': 'Investment',
    'grenada/investment': 'Investment',
    'st-kitts-and-nevis/investment': 'Investment',
    'el-salvador/investment': 'Investment',
    'panama/residency': 'Residency',
    'uae/golden-visa': 'Residency',
    'india/oci': 'OCI Status'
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
    },
    'albania/descent': {
      'direct-line-within-third-degree': 'Albanian ancestor within the third degree (parent, grandparent, great-grandparent)',
      'ancestor-status-proof': 'Official records prove the ancestor\u2019s Albanian citizenship or origin',
      'records': 'Can document every link with apostilled records and Albanian translations'
    },
    'antigua-and-barbuda/investment': {
      'inv-ndf': 'Can contribute US$230,000 to the National Development Fund',
      'inv-uwi': 'Can contribute US$260,000 to the UWI Fund (family of 6+)',
      'inv-real-estate': 'Can buy US$300,000 in approved real estate and hold it 5 years',
      'inv-business': 'Can invest US$1,500,000 in an approved business (sole investor)',
      'agent-and-diligence': 'Adult with clean record, filing through a CIU-licensed agent',
      'five-day-presence': 'Will spend 5 days in Antigua and Barbuda within the first 5 years'
    },
    'argentina/option': {
      'parent-native': 'Parent was a native Argentine citizen (argentino nativo)',
      'records': 'Can prove the parent\u2019s native birth/DNI and filiation with apostilled records'
    },
    'armenia/ethnic-descent': {
      'ethnicity-document': 'Has an official record or listed-church baptism certificate stating Armenian ethnicity',
      'portal-filing': 'Can file via mcs-citizenship.am and present originals in person'
    },
    'bolivia/descent': {
      'parent-bolivian': 'Parent was a Bolivian citizen',
      'chain-registered': 'Intervening parent\u2019s Bolivian status inscribed in SERECI first',
      'age-track': 'Applicant is age 12 or younger (direct consular inscription)',
      'records': 'Can document with apostilled, Spanish-translated birth records and parent\u2019s Bolivian ID'
    },
    'bosnia/descent': {
      'parent-bih': 'Parent was a BiH citizen at your birth',
      'both-parents-or-born-in-bih': 'Both parents were BiH citizens, or you were born in BiH',
      'age-23-registration': 'One-parent birth abroad: registration filed (or fileable) before age 23',
      'records': 'Can document with municipal/entity registry extracts and apostilled records'
    },
    'bulgaria/descent': {
      'qualifying-link': 'Fits an Article 15 group (Bulgarian origin, Bulgarian parent, or full adoption)',
      'within-third-degree': 'Bulgarian ancestor within the third degree in the direct line',
      'records': 'Can prove the line with official civil/archival records'
    },
    'chile/descent': {
      'qualifying-ascendant': 'Parent or grandparent became Chilean by birth in Chile, naturalization letter, or grace',
      'chain-registered': 'Intervening parent\u2019s birth inscribed in Chilean records first',
      'records': 'Can document with Chilean records and apostilled generation-by-generation certificates'
    },
    'colombia/descent': {
      'parent-colombian': 'Parent was a Colombian citizen',
      'chain-documented': 'Intervening parent holds documented Colombian citizenship (cédula)',
      'records': 'Can complete consular registration or domicile with apostilled records'
    },
    'costa-rica/descent': {
      'parent-by-birth': 'Parent was Costa Rican by birth',
      'registered-before-25': 'Birth registered with TSE/consulate before age 25 (or still under 25)',
      'records': 'Can document with proof of parent\u2019s status and apostilled birth certificate'
    },
    'cyprus/descent': {
      'cypriot-parent-or-ancestor': 'Born to a Cypriot parent or descends from a qualifying Cypriot ancestor',
      'ancestor-registry-entry': 'Parent\u2019s/ancestor\u2019s exact Cypriot civil registry entry can be confirmed',
      'records': 'Can document with Cypriot records and apostilled certificates'
    },
    'czechia/section-31': {
      'former-citizen-ancestor': 'Parent or grandparent held Czech/Czechoslovak citizenship and lost it before Jan 1, 2014',
      'disqualifiers': 'A Section 31 disqualifier applies (Beneš Decrees, 1946 treaty, Slovak line, Slovak citizenship)',
      'records': 'Can prove citizenship and its pre-2014 loss with archival records'
    },
    'denmark/descent': {
      'parent-danish': 'Parent held Danish citizenship at your birth',
      'pre-2014-father-bar': 'Born abroad before Jul 1, 2014 to an unmarried Danish father and foreign mother',
      'retention-22': 'Kept Danish citizenship past 22 (Section 8 benchmark or retention decision)',
      'records': 'Can document with CPR extracts/citizenship proof and a full birth certificate'
    },
    'dominica/investment': {
      'inv-edf': 'Can contribute to the EDF (US$200,000 single / US$250,000 family of 4)',
      'inv-real-estate': 'Can buy US$200,000 approved real estate plus government fees, 3-year hold',
      'agent-and-interview': 'Filing via CBIU Authorised Agent; applicants 16+ complete the interview'
    },
    'dominican-republic/descent': {
      'parent-dominican': 'Parent was a Dominican national',
      'chain-documented': 'Intervening parent\u2019s Dominican nationality documented in JCE records',
      'records': 'Can complete consular declaration or JCE transcription with apostilled records'
    },
    'el-salvador/investment': {
      'contribution': 'Can make the US$1,000,000 contribution in BTC or USDT',
      'deposit-and-thin-rules': 'Can pay the US$999 deposit and accept case-by-case (unregulated) process',
      'article-94-loss': 'Can avoid the Article 94 loss triggers for naturalized citizens'
    },
    'estonia/descent': {
      'pre-1940-chain': 'Unbroken line from a pre-June 16, 1940 Estonian citizen',
      'dual-status': 'Also holds another nationality',
      'records': 'Can document with National Archives records and unbroken certificates'
    },
    'grenada/investment': {
      'inv-ntf': 'Can contribute US$235,000 to the National Transformation Fund',
      'inv-real-estate': 'Can invest in approved real estate (US$270,000 shared / US$350,000 sole) plus US$50,000 fee',
      'agent-and-interview': 'Filing via IMA Authorised Local Agent; interviews for applicants 17+'
    },
    'guatemala/descent': {
      'parent-guatemalan': 'Parent was a Guatemalan citizen',
      'chain-inscribed': 'Intervening parent inscribed with RENAP first',
      'records': 'Can document with long-form apostilled birth certificate and parent\u2019s RENAP certification/DPI'
    },
    'honduras/descent': {
      'parent-by-birth': 'Parent was Honduran by birth (por nacimiento), incl. accredited Decree 13-2001 status',
      'filing-jurisdiction': 'Applicant is under age 21 (consular filing)',
      'records': 'Can document with apostilled records and parent\u2019s certified Honduran birth certificate'
    },
    'india/oci': {
      'cat-former-citizen': 'Former Indian citizen or 1950-baseline origin',
      'cat-descendant': 'Child/grandchild/great-grandchild of the 1950-baseline class, or qualifying minor',
      'cat-spouse': 'Foreign spouse of an Indian citizen/OCI holder, registered marriage of 2+ years',
      'pakistan-bangladesh-exclusion': 'Is or has ever been a citizen of Pakistan or Bangladesh',
      'records': 'Can document the category with passport, surrender certificate, lineage, or marriage records'
    },
    'kosovo/article-6': {
      'parent-kosovar': 'Parent was a Kosovo citizen (or held origin-based permanent residence) at your birth',
      'under-18': 'Under 18 (or under 23 and otherwise stateless)',
      'consents': 'Both parents\u2019 written consent (plus child\u2019s consent at 14-18) obtainable'
    },
    'kosovo/article-15': {
      'born-or-descendant': 'Born in Kosovo or a direct descendant of a person born in Kosovo',
      'lawful-abroad-and-ties': 'Lawfully resident abroad with documented ongoing family/economic ties to Kosovo',
      'records': 'Can document lineage, lawful residence abroad, and clean criminal record'
    },
    'kosovo/article-31': {
      'sfrj-1998-resident': 'You or your direct ancestor held SFRY permanent residence in Kosovo on Jan 1, 1998',
      'records': 'Can document the 1998 residence and the direct line with civil records'
    },
    'kyrgyzstan/parental': {
      'parent-kyrgyz': 'Parent is a Kyrgyz citizen',
      'border-state-bar': 'Holds citizenship of a bordering state (Kazakhstan, Uzbekistan, Tajikistan, China)',
      'adult-one-year-residence': 'Adult on Article 14(1): can complete the one-year residence period',
      'records': 'Can prove the parent\u2019s Kyrgyz citizenship with birth/identity records'
    },
    'kyrgyzstan/kairylman': {
      'ethnicity-documented': 'Civil-registry records explicitly state ethnic Kyrgyz nationality',
      'kairylman-certificate': 'Can obtain the kairylman certificate under Law No. 175',
      'border-state-bar': 'Holds citizenship of a bordering state (Kazakhstan, Uzbekistan, Tajikistan, China)',
      'records': 'Can document with ethnicity records, translated passport, and kairylman certificate'
    },
    'latvia/exile-descent': {
      'citizen-1940': 'Ancestor held Latvian citizenship on June 17, 1940',
      'flight-deportation': 'Ancestor fled, was deported, or could not return, 1940-1990',
      'records': 'Can document with State Historical Archives records and legalized generation records'
    },
    'malta/descent': {
      'parent-born-in-malta': 'Parent was born in Malta',
      'two-generation-foundation': 'Direct-line ascendant born in Malta whose own parent was also born in Malta',
      'living-parent-registration': 'Living intervening parent registered (or will register by Aug 1, 2028)',
      'records': 'Can document with Public Registry extracts and apostilled certificates'
    },
    'moldova/recognition': {
      'adult': 'Applicant is aged 18 or older',
      'ground-modern': 'Parent, grandparent, or great-grandparent born in the Republic of Moldova',
      'ground-historical': 'Pre-June 28, 1940 birth/domicile line in Bessarabia, N. Bukovina, Hertsa, or Moldavian ASSR',
      'ground-deportee': 'Deported or refugee from Moldovan territory from June 28, 1940 (or descendant)',
      'language-constitution': 'Can pass the Romanian language and Constitution evaluations',
      'in-person': 'Can file in person at ASP or a Moldovan consulate (no power of attorney)',
      'records': 'Can document with unbroken civil records and criminal clearances'
    },
    'montenegro/descent': {
      'parent-montenegrin': 'Parent was a Montenegrin citizen',
      'emigrant-ancestor': 'Montenegrin emigrant ancestor within the Act\u2019s kinship degrees',
      'dual-position': 'Holds another citizenship they intend to keep',
      'records': 'Can document with Montenegrin registry extracts and apostilled certificates'
    },
    'morocco/descent': {
      'parent-moroccan': 'Parent was a Moroccan national',
      'chain-documented': 'Intervening parent\u2019s Moroccan nationality documented in civil records',
      'pre-2007-maternal': 'Claim through a Moroccan mother and born before April 2, 2007',
      'records': 'Can document with full-copy certificates, parent\u2019s CNIE, and filiation proof'
    },
    'nicaragua/descent': {
      'parent-nicaraguan': 'Parent was a Nicaraguan national',
      'other-citizenship': 'Also holds US or another foreign citizenship',
      'legal-counsel': 'Has obtained specialized legal advice on Ley No. 1268 before filing'
    },
    'north-macedonia/descent': {
      'parent-citizen': 'Parent was a North Macedonian citizen at your birth',
      'emigrant-child': 'Emigrant from North Macedonia, or the emigrant\u2019s child (first degree)',
      'records': 'Can document with registry extracts and apostilled certificates'
    },
    'panama/residency': {
      'track-qualified-investor': 'Can make a Qualified Investor allocation and hold it 5 years',
      'track-friendly-nations': 'Friendly Nations national with US$200,000 property, deposit, or employment ties',
      'track-pensionado': 'Retiree with a guaranteed lifetime pension of US$1,000+/month',
      'track-reforestation': 'Can invest B/.100,000 (provisional) or B/.350,000 (immediate PR) in certified forestry',
      'qi-property-tier': 'Qualified Investor real estate meets the correct tier (US$300,000 new / US$500,000 resale)',
      'records': 'Can document with police/medical certificates and track-specific proofs'
    },
    'paraguay/descent-option': {
      'parent-paraguayan': 'Parent was a Paraguayan citizen',
      'permanent-residence': 'Has established permanent residence (radicación permanente) in Paraguay',
      'judicial-declaration': 'Adult able to declare before a Paraguayan court (or ratify at 18)',
      'records': 'Can document with apostilled, CSJ-translated birth certificate and parent\u2019s records'
    },
    'peru/descent': {
      'parent-by-birth': 'Parent was Peruvian by birth',
      'third-generation': 'Lineage within the third generation from a Peru-born citizen',
      'records': 'Can complete consular/RENIEC inscription with apostilled records and parent\u2019s DNI'
    },
    'slovenia/origin': {
      'parent-slovenian': 'Parent was a Slovenian citizen at your birth',
      'automatic-origin': 'Both parents Slovenian, or you were born in Slovenia',
      'declaration-window': 'Registered before 18, or can declare between ages 18 and 36',
      'records': 'Can document with civil-register extracts and a legalized birth certificate'
    },
    'slovenia/article-12': {
      'within-fourth-generation': 'Direct descendant of a Slovenian emigrant within the fourth generation',
      'one-year-residence': 'Can complete one year of continuous residence in Slovenia with regulated status',
      'article-10-standards': 'Can meet basic Slovene, subsistence, and clean-record standards',
      'records': 'Can document the full lineage chain and the residence year'
    },
    'slovenia/article-13': {
      'within-second-generation': 'Emigrant, descendant within the second generation, or autochthonous minority member',
      'five-years-active-ties': 'Can document 5 years of active involvement in Slovenian organizations abroad',
      'records': 'Can document lineage plus 5-year organizational activity records'
    },
    'south-africa/descent': {
      'parent-citizen-at-birth': 'Parent held South African citizenship at your birth (incl. ZACC 8 deemed-never-lost)',
      'parent-loss-not-reversed': 'Parent lost citizenship by Section 7 renunciation, Section 8 deprivation, or pre-Oct 6, 1995',
      'registration-records': 'Can complete DHA-24/BI-24 and BI-529 registration with status proof'
    },
    'south-korea/restoration': {
      'personally-held': 'Personally held Korean nationality in the past and lost it',
      'age-65-dual-exception': 'Aged 65+, restoring with permanent residence intent, can sign the Non-Exercise Vow',
      'restoration-steps': 'Can complete Report of Loss, domestic residence, and MOJ approval steps',
      'records': 'Can document with family registry extracts, loss report, and apostilled clearances'
    },
    'st-kitts-and-nevis/descent': {
      'born-1983': 'Born abroad on or after Sep 19, 1983',
      'adult': 'Aged 18 or older',
      'parent-qualifies': 'Parent is a citizen under s.90/91 of the Constitution or an s.3(2) registration',
      'grandparent-qualifies': 'Grandparent became a citizen at Independence under s.90(a) or (b)',
      'records': 'Can assemble the lineage file (birth certificates, name-change records, passport, photos, police certificates)'
    },
    'st-kitts-and-nevis/investment': {
      'inv-sisc': 'Can contribute US$250,000 to the Sustainable Island State Contribution',
      'inv-pbo': 'Can contribute US$250,000 to a Public Benefit Project',
      'inv-real-estate': 'Can buy approved real estate (US$325,000 condo/developer or US$600,000 home), 7-year hold',
      'agent-interview-biometrics': 'Filing via CIU Authorised Agent; interviews (16+) and biometrics completed'
    },
    'sweden/descent': {
      'parent-swedish': 'Parent held Swedish citizenship at your birth',
      'pre-2015-father-bar': 'Born abroad before Apr 1, 2015 to an unmarried Swedish father and foreign mother',
      'retention-22': 'Kept Swedish citizenship past 22 (residence, affinity, Nordic years, or retention filing)',
      'records': 'Can document with Population Register/passport proof and a full birth certificate'
    },
    'trinidad-and-tobago/descent': {
      'parent-or-grandparent-citizen': 'Parent or grandparent held T&T citizenship on your birth date',
      'born-after-1976': 'Born outside Trinidad and Tobago on or after Aug 1, 1976',
      'records': 'Can document the unbroken line and the ancestor\u2019s status at your birth'
    },
    'tunisia/descent': {
      'parent-tunisian': 'Parent was a Tunisian national',
      'chain-documented': 'Intervening parent\u2019s Tunisian citizenship documented and transcribed',
      'records': 'Can complete consular transcription with full birth certificate and parent\u2019s CIN/passport'
    },
    'turkey/descent': {
      'parent-turkish': 'Parent was a Turkish citizen at your birth',
      'paternity-established': 'Out-of-wedlock paternal claim: legal paternity (soy bağı) established',
      'records': 'Can document with apostilled, Turkish-translated birth certificate and parent\u2019s Kimlik/nüfus kaydı'
    },
    'turkey/investment': {
      'inv-real-estate': 'Can invest US$400,000 in eligible real estate (3-year no-sale annotation)',
      'inv-500k': 'Can invest US$500,000 in capital, deposit, bonds, fund shares, or BES pension',
      'inv-jobs': 'Can create at least 50 jobs in Turkey',
      'property-type': 'Property is kat mülkiyeti / kat irtifakı / zoned with building (not raw or agricultural land)',
      'conformity-and-discretion': 'Can obtain Certificate of Conformity and investor residence permit'
    },
    'uae/golden-visa': {
      'gv-real-estate': 'Owns UAE property valued at 2 million AED or more',
      'gv-other-categories': 'Fits another Golden Visa category (investor, founder, talent, skilled professional)',
      'maintain-basis': 'Can maintain the qualifying property, company, or employment basis',
      'records': 'Can document with title deeds, attested records, medical clearance, and Emirates ID enrollment'
    },
    'uruguay/descent': {
      'parent-or-grandparent-natural-born': 'Parent or grandparent was a natural-born Uruguayan',
      'inscription': 'Foreign birth inscribed in the Civil Registry (Libro de Extranjeros)',
      'records': 'Can document with the ancestor\u2019s Uruguayan birth certificate and apostilled records'
    },
    'vietnam/facilitated': {
      'parent-or-grandparent-citizen': 'Biological parent or grandparent is or was a Vietnamese citizen',
      'dual-retention': 'Other state permits dual nationality (for keeping a foreign passport)',
      'records': 'Can document the parent\u2019s/grandparent\u2019s Vietnamese citizenship and lodge the file'
    },
    'vietnam/birth-registration': {
      'one-vietnamese-parent': 'Child born abroad to one Vietnamese and one foreign parent',
      'parental-agreement': 'Both parents formally agreed to choose Vietnamese citizenship at birth registration'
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
