/* Second Citizenship Help: dual citizenship checker.
 *
 * All logic runs in the visitor's browser from the data object
 * below. The checker stores nothing, tracks nothing, and makes no
 * network call.
 *
 * Every verdict and explanation is drawn from the matching country
 * guide on this site: the position each guide itself states about
 * dual nationality, in the guide section named in the entry's
 * `source` field. Guides that state no dual nationality position
 * are carried in the data with a null verdict, and the checker
 * shows them as not covered yet rather than answering from outside
 * sources. The checker states general information from the guides
 * only; it is not legal advice.
 *
 * Verdicts:
 *   allowed     - the guide states the country permits holding its
 *                 citizenship alongside an existing one.
 *   restricted  - the guide states a permission with conditions,
 *                 or one that covers some routes and not others.
 *   not_allowed - the guide states the country prohibits dual
 *                 nationality, or requires renunciation.
 *   special     - the guide covers a status that is not
 *                 citizenship at all (OCI, Right of Abode,
 *                 residency), so there is no dual citizenship
 *                 answer to give.
 *
 * Four entries also depend on the visitor's current citizenship,
 * because their guides make the answer depend on it: Latvia's
 * permitted-country list and Spain's renunciation exemptions
 * (originAllowed), and the statutory bars for particular origins
 * in the Kyrgyzstan and India guides (originBlocked).
 */
(function () {
  'use strict';

  var VERDICT_LABELS = {
    allowed: 'Allowed',
    restricted: 'Restricted or conditional',
    not_allowed: 'Not allowed',
    special: 'Special status instead'
  };

  var ORIGINS = [
    { id: 'united-states', name: 'United States' },
    { id: 'canada', name: 'Canada' },
    { id: 'united-kingdom', name: 'United Kingdom' },
    { id: 'australia', name: 'Australia' },
    { id: 'new-zealand', name: 'New Zealand' },
    { id: 'brazil', name: 'Brazil' },
    { id: 'mexico', name: 'Mexico' },
    { id: 'argentina', name: 'Argentina' },
    { id: 'colombia', name: 'Colombia' },
    { id: 'philippines', name: 'Philippines' },
    { id: 'south-africa', name: 'South Africa' },
    { id: 'israel', name: 'Israel' },
    { id: 'japan', name: 'Japan' },
    { id: 'south-korea', name: 'South Korea' },
    { id: 'india', name: 'India' },
    { id: 'pakistan', name: 'Pakistan' },
    { id: 'bangladesh', name: 'Bangladesh' },
    { id: 'china', name: 'China' },
    { id: 'kazakhstan', name: 'Kazakhstan' },
    { id: 'uzbekistan', name: 'Uzbekistan' },
    { id: 'tajikistan', name: 'Tajikistan' },
    { id: 'russia', name: 'Russia' },
    { id: 'ukraine', name: 'Ukraine' }
  ];

  var DATA = {
    countries: [
      {
        id: 'albania', name: 'Albania', guide: 'albania.html', verdict: 'allowed',
        source: 'Albania guide, FAQ "Does Albania allow dual citizenship?"',
        explanation: 'Law No. 113/2020 permits dual and multiple citizenship. Acquiring Albanian citizenship by origin or by naturalisation does not require giving up an existing nationality under Albanian law.'
      },
      {
        id: 'antigua-and-barbuda', name: 'Antigua and Barbuda', guide: 'antigua-and-barbuda.html', verdict: 'allowed',
        source: 'Antigua and Barbuda guide, FAQ "Does Antigua and Barbuda allow dual citizenship for CIP applicants?"',
        explanation: 'Antigua and Barbuda permits dual and multiple citizenship. Citizenship by investment applicants do not have to renounce their existing nationality.'
      },
      {
        id: 'argentina', name: 'Argentina', guide: 'argentina.html', verdict: 'allowed',
        source: 'Argentina guide, FAQ "Does Argentina require giving up my prior citizenship when opting or naturalizing?"',
        explanation: 'Law 346 does not require applicants who exercise the option or naturalize as Argentine citizens to renounce their prior nationality. Whether the original citizenship survives depends on the home country\'s own rules.'
      },
      {
        id: 'armenia', name: 'Armenia', guide: 'armenia.html', verdict: 'allowed',
        source: 'Armenia guide, FAQ "Does Armenia require renouncing existing citizenship under Article 13(3)?"',
        explanation: 'Armenia recognizes dual and multiple nationality in full. Ethnic Armenians who receive citizenship by Presidential decree under Article 13(3) keep their existing foreign nationality after taking the oath.'
      },
      {
        id: 'australia', name: 'Australia', guide: 'australia.html', verdict: 'allowed',
        source: 'Australia guide, FAQ "Does Australia allow dual citizenship?"',
        explanation: 'Australia permits dual and multiple citizenship, so no route in the guide requires renouncing US or any other existing citizenship. Whether the other citizenship survives is decided by that country\'s own law.'
      },
      {
        id: 'austria', name: 'Austria', guide: 'austria.html', verdict: 'restricted',
        source: 'Austria guide, introductory summary and "Three ways Austrian claims fail"',
        explanation: 'Austria maintains a strict general rule against dual citizenship, and regular ten-year naturalisation under Section 10 StbG generally demands formal release from prior citizenship before Austrian nationality is conferred. The exception the guide covers is Section 58c restoration, which permits keeping prior citizenship.'
      },
      {
        id: 'bahamas', name: 'Bahamas', guide: 'bahamas.html', verdict: 'not_allowed',
        source: 'Bahamas guide, FAQ "Does The Bahamas offer citizenship by investment or permit adult dual citizenship?"',
        explanation: 'The Bahamas maintains no citizenship-by-investment scheme, and adult dual citizenship is prohibited under Bahamian nationality law. Pursuing naturalization after extended residence generally demands renouncing existing citizenships, and Economic Permanent Residence never confers Bahamian nationality or a passport.'
      },
      {
        id: 'bahrain', name: 'Bahrain', guide: 'bahrain.html', verdict: 'not_allowed',
        source: 'Bahrain guide, FAQ "Does Bahrain\'s Golden Residency Visa ever lead to Bahraini citizenship?"',
        explanation: 'Bahraini nationality is governed by the Bahraini Citizenship Act of 1963, where naturalization is discretionary and generally incompatible with dual citizenship. The Golden Residency covered in the guide never converts into citizenship, no matter how long it is held.'
      },
      {
        id: 'barbados', name: 'Barbados', guide: 'barbados.html', verdict: 'allowed',
        source: 'Barbados guide, "Active Barbados residency permits"',
        explanation: 'Barbados recognizes dual and multiple citizenship without demanding renunciation of existing nationality, though neither residency route described in the guide confers Barbadian citizenship directly.'
      },
      {
        id: 'belgium', name: 'Belgium', guide: 'belgium.html', verdict: 'allowed',
        source: 'Belgium guide, "Descent: Article 8 parentage and Article 22 age-28 conservation"',
        explanation: 'Belgium has permitted full dual nationality since April 28, 2008, and acquiring another citizenship no longer triggers renunciation issues. One retention rule remains: dual nationals born abroad after January 1, 1967 lose Belgian nationality at 28 unless they take a statutory step between ages 18 and 28, such as obtaining or renewing a Belgian passport or eID.'
      },
      {
        id: 'belize', name: 'Belize', guide: 'belize.html', verdict: 'allowed',
        source: 'Belize guide, "Belize QRP versus Department of Immigration Permanent Residence"',
        explanation: 'Belize allows dual nationality under the Belizean Nationality Act (Cap. 161), and recognizes dual citizenship. Permanent residence holders may separately seek citizenship by registration after five years of permanent residence.'
      },
      {
        id: 'bolivia', name: 'Bolivia', guide: 'bolivia.html', verdict: 'allowed',
        source: 'Bolivia guide, FAQ "Will registering Bolivian citizenship or acquiring another passport affect dual nationality?"',
        explanation: 'Dual and multiple citizenship enjoy explicit constitutional protection under Article 143(I) of the 2009 Constitution. Bolivians keep their nationality when they marry foreign nationals or acquire another citizenship.'
      },
      {
        id: 'bosnia', name: 'Bosnia and Herzegovina', guide: 'bosnia.html', verdict: 'restricted',
        source: 'Bosnia and Herzegovina guide, FAQ "Does Bosnia and Herzegovina allow dual citizenship?"',
        explanation: 'Under Article 4 of the Law on Citizenship, Bosnia and Herzegovina permits dual citizenship only with states that have a ratified bilateral dual-citizenship agreement with BiH. In standard naturalisation under Article 9, nationals of countries lacking such a treaty are generally required to renounce their previous citizenship.'
      },
      {
        id: 'brazil', name: 'Brazil', guide: 'brazil.html', verdict: 'allowed',
        source: 'Brazil guide, "Statutory baseline and October 2023 amendment"',
        explanation: 'Constitutional Amendment No. 131 of 2023 revised Article 12 of the Federal Constitution to abolish automatic loss of Brazilian citizenship when acquiring another nationality. Brazilian nationality now ends only by judicial cancellation for fraud or constitutional offenses, or upon express voluntary renunciation that does not cause statelessness.'
      },
      {
        id: 'bulgaria', name: 'Bulgaria', guide: 'bulgaria.html', verdict: 'restricted',
        source: 'Bulgaria guide, "Three ways Bulgarian claims fail"',
        explanation: 'The position splits by route. Article 15 descent and origin applicants may retain prior citizenship, while ordinary five-year permanent-residence naturalisation under Article 12 generally demands release from foreign nationality for non-EU/EEA/Swiss nationals outside narrow statutory exceptions.'
      },
      {
        id: 'canada', name: 'Canada', guide: 'canada.html', verdict: 'allowed',
        source: 'Canada guide, "Citizenship by descent and Form CIT 0001"',
        explanation: 'Canada places no restriction on dual or multiple nationality. Securing a Citizenship Certificate by descent requires no renunciation of US or other foreign citizenship.'
      },
      {
        id: 'chile', name: 'Chile', guide: 'chile.html', verdict: 'allowed',
        source: 'Chile guide, "Dual nationality under the Constitution"',
        explanation: 'Chilean consular guidance treats dual nationality as permitted, and recognizing Chilean nationality by descent does not require giving up an existing citizenship under Chilean law. Article 11 of the Constitution lists loss causes, including voluntary naturalization abroad with exceptions for Spain and treaty countries, so Chileans taking another citizenship should read those causes first.'
      },
      {
        id: 'colombia', name: 'Colombia', guide: 'colombia.html', verdict: 'allowed',
        source: 'Colombia guide, FAQ "Does Colombia allow dual citizenship, and how must dual citizens travel to Colombia?"',
        explanation: 'Article 96 of the Constitution protects dual nationality, so acquiring another nationality never causes loss of Colombian status. Once recognized or naturalized, dual citizens must use Colombian identity and passport documents when entering and leaving Colombia.'
      },
      {
        id: 'costa-rica', name: 'Costa Rica', guide: 'costa-rica.html', verdict: 'allowed',
        source: 'Costa Rica guide, "Citizenship by descent and the age-25 constitutional cutoff"',
        explanation: 'Costa Rica permits dual and multiple citizenship in full. Under Articles 16 and 17 of the Constitution, Costa Rican nationality is irrenunciable and survives foreign naturalization.'
      },
      {
        id: 'croatia', name: 'Croatia', guide: 'croatia.html', verdict: 'restricted',
        source: 'Croatia guide, introductory summary',
        explanation: 'The exemption the guide states is route-specific: Article 11 emigrant descendants are exempt from renouncing existing foreign nationality, and from the eight-year residence mandate. That exemption is stated for the emigrant route, not as a general permission across Croatian naturalisation.'
      },
      {
        id: 'cyprus', name: 'Cyprus', guide: 'cyprus.html', verdict: 'allowed',
        source: 'Cyprus guide, FAQ "Does Cyprus permit dual citizenship for descent and naturalisation applicants?"',
        explanation: 'The Republic of Cyprus permits dual citizenship, so registering citizenship by Cypriot descent or naturalising after qualifying residence does not require renouncing prior citizenship under Cypriot law.'
      },
      {
        id: 'czechia', name: 'Czechia', guide: 'czechia.html', verdict: 'allowed',
        source: 'Czechia guide, FAQ "Does Czechia allow dual citizenship?"',
        explanation: 'Since the current Citizenship Act entered into force on January 1, 2014, Czechia permits dual and multiple citizenship both for Section 31 declarants and for applicants naturalising through permanent residence.'
      },
      {
        id: 'denmark', name: 'Denmark', guide: 'denmark.html', verdict: 'allowed',
        source: 'Denmark guide, "Descent: Section 1 parental transmission and Section 8 retention benchmarks"',
        explanation: 'Denmark has permitted dual citizenship since September 1, 2015. The condition to watch is retention: dual nationals born abroad face automatic expiration at age 22 under Section 8 unless they meet the statutory residence or stay ties to Denmark or the Nordic region, or obtain a retention decision beforehand.'
      },
      {
        id: 'dominica', name: 'Dominica', guide: 'dominica.html', verdict: 'allowed',
        source: 'Dominica guide, FAQ "Does obtaining Dominica citizenship by investment require giving up existing nationality or moving to the island?"',
        explanation: 'Dual and multiple nationality are permitted under Chapter VII of the Constitution and the Citizenship Act. Approved investors retain prior citizenships without renunciation, and Dominica imposes no physical residency duty either before filing or after receiving citizenship.'
      },
      {
        id: 'dominican-republic', name: 'Dominican Republic', guide: 'dominican-republic.html', verdict: 'allowed',
        source: 'Dominican Republic guide, FAQ "Does the Dominican Republic allow dual citizenship?"',
        explanation: 'Article 20 of the Constitution expressly permits dual nationality without forfeiting Dominican citizenship, and Article 18(4) recognizes foreign-born children of a Dominican parent as nationals even where foreign birthplace nationality also attached. The only carve-out the guide names applies to candidates for President or Vice President.'
      },
      {
        id: 'ecuador', name: 'Ecuador', guide: 'ecuador.html', verdict: 'allowed',
        source: 'Ecuador guide, introductory summary',
        explanation: 'Article 6 of the Constitution guarantees that Ecuadorian nationality is never forfeited by marriage, divorce, or acquiring another nationality, permitting dual citizenship across both birthright recognition and naturalization.'
      },
      {
        id: 'egypt', name: 'Egypt', guide: 'egypt.html', verdict: 'restricted',
        source: 'Egypt guide, FAQ "Does Egypt allow dual citizenship?"',
        explanation: 'Egypt restricts dual nationality under Article 10 of Law No. 26 of 1975. An Egyptian may not acquire a foreign nationality except after obtaining permission by decree of the Minister of Interior, and retaining Egyptian nationality requires that the permission also covers retention, plus a declaration of the wish to benefit from that retention within one year of acquiring the foreign nationality.'
      },
      {
        id: 'el-salvador', name: 'El Salvador', guide: 'el-salvador.html', verdict: 'allowed',
        source: 'El Salvador guide, "Adopting El Salvador Freedom Visa terms"',
        explanation: 'Article 91 of the Constitution guarantees irrevocable dual or multiple nationality to Salvadorans by birth, and Salvadoran law does not require Freedom Visa naturalization candidates to renounce existing citizenships.'
      },
      {
        id: 'estonia', name: 'Estonia', guide: 'estonia.html', verdict: 'not_allowed',
        source: 'Estonia guide, "Statutory baseline on dual citizenship"',
        explanation: 'The Citizenship Act prohibits an Estonian citizen from simultaneously holding another nationality, and naturalising applicants must renounce prior citizenship. The one nuance is protective rather than permissive: citizenship acquired by birth cannot be stripped, so a person who holds Estonian citizenship by birth alongside another nationality acquired at birth cannot be forcibly deprived of the Estonian status.'
      },
      {
        id: 'finland', name: 'Finland', guide: 'finland.html', verdict: 'allowed',
        source: 'Finland guide, FAQ "Does Finland require renouncing a foreign passport upon reacquiring or claiming citizenship by descent?"',
        explanation: 'Finland has accepted multiple citizenship without renunciation since the Nationality Act (Kansalaisuuslaki 359/2003) took effect on June 1, 2003. Dual nationals born abroad forfeit citizenship at age 22 under Section 34 unless they establish a sufficient connection between ages 18 and 21, or through seven years of Nordic residence.'
      },
      {
        id: 'france', name: 'France', guide: 'france.html', verdict: 'allowed',
        source: 'France guide, FAQ "Does acquiring French citizenship require giving up my existing nationality?"',
        explanation: 'France permits multiple nationalities, so obtaining French citizenship by filiation, marriage declaration, or naturalisation by decree does not require renouncing prior citizenship under French law.'
      },
      {
        id: 'germany', name: 'Germany', guide: 'germany.html', verdict: 'allowed',
        source: 'Germany guide, FAQ "Do I have to give up my existing citizenship to become German?"',
        explanation: 'Under Germany\'s current Nationality Act, dual and multiple citizenships are permitted across descent, restoration, declaration, spousal naturalization, and five-year residence naturalization, though applicants must check whether their own home country restricts dual nationality.'
      },
      {
        id: 'greece', name: 'Greece', guide: 'greece.html', verdict: 'allowed',
        source: 'Greece guide, "Dual citizenship under the Citizenship Code"',
        explanation: 'Greek law treats persons with more than one nationality, one of which is Greek, as Greek citizens, and the Citizenship Code (Law 3284/2004) does not require a person recognized as Greek by descent to renounce an existing citizenship. Under Article 16 of the Code, acquiring a foreign citizenship ends Greek citizenship only with permission of the Minister of the Interior.'
      },
      {
        id: 'grenada', name: 'Grenada', guide: 'grenada.html', verdict: 'allowed',
        source: 'Grenada guide, "Grenada citizenship by investment categories"',
        explanation: 'Grenada provides citizenship directly upon approval rather than an interim residence card, and Section 99 of the Grenada Constitution Order 1973 together with the Citizenship Act explicitly allows dual and multiple nationality.'
      },
      {
        id: 'guatemala', name: 'Guatemala', guide: 'guatemala.html', verdict: 'allowed',
        source: 'Guatemala guide, "Guatemalteco de Origen Registration Through MINEX and RENAP"',
        explanation: 'Dual citizenship is safeguarded for guatemaltecos de origen under Constitution Article 144 and Articles 3 and 5 of Decree 1613, and acquiring another citizenship does not strip Guatemalan nationality of origin. Inside Guatemalan territory, however, the state recognizes exclusively Guatemalan nationality, so dual nationals cannot invoke foreign diplomatic protection against Guatemala while present there.'
      },
      {
        id: 'honduras', name: 'Honduras', guide: 'honduras.html', verdict: 'restricted',
        source: 'Honduras guide, FAQ "Which constitutional articles govern dual citizenship in Honduras?"',
        explanation: 'The rules diverge sharply depending on how citizenship was acquired. Article 28 shields Hondurans by birth against losing nationality when taking a second citizenship, while Article 29 strips Honduran nationality from naturalized citizens who naturalize in another country.'
      },
      {
        id: 'hong-kong', name: 'Hong Kong', guide: 'hong-kong.html', verdict: 'special',
        source: 'Hong Kong guide, FAQ "Does obtaining Right of Abode in Hong Kong grant an HKSAR passport?"',
        explanation: 'Hong Kong issues no separate citizenship. Right of Abode is a residency status that allows foreign nationals to retain their home citizenship, but holding an HKSAR passport requires Chinese nationality, and foreign nationals naturalizing as Chinese citizens through the Immigration Department must renounce prior nationality.'
      },
      {
        id: 'hungary', name: 'Hungary', guide: 'hungary.html', verdict: 'allowed',
        source: 'Hungary guide, FAQ "Does Hungary allow dual citizenship for simplified naturalisation applicants?"',
        explanation: 'Hungarian law allows dual and multiple citizenship, so acquiring Hungarian citizenship by simplified naturalisation, verification, or regular naturalisation does not require renouncing an existing nationality under Hungarian law.'
      },
      {
        id: 'india', name: 'India', guide: 'india.html', verdict: 'special',
        source: 'India guide, FAQ "Is an Overseas Citizen of India (OCI) card Indian citizenship or dual citizenship?"',
        explanation: 'India does not permit dual citizenship under Article 9 of the Constitution and Section 9 of the Citizenship Act, 1955: any Indian citizen who voluntarily acquires foreign citizenship ceases to be an Indian citizen. The status the guide covers instead is Overseas Citizen of India (OCI) registration under Section 7A, a lifelong multiple-entry visa status. OCI is not Indian citizenship, and it confers no voting rights.',
        originBlocked: {
          origins: ['pakistan', 'bangladesh'],
          verdict: 'not_allowed',
          note: 'With your current citizenship, this status is closed: the India guide states that anyone who is or ever was a citizen of Pakistan or Bangladesh is statutorily barred from OCI registration.'
        }
      },
      {
        id: 'indonesia', name: 'Indonesia', guide: 'indonesia.html', verdict: 'not_allowed',
        source: 'Indonesia guide, FAQ "Can a US citizen of Indonesian descent hold dual Indonesian citizenship as an adult?"',
        explanation: 'Law No. 12 of 2006 prohibits adult dual citizenship, and any separate adult naturalization path demands surrendering prior foreign nationality. A child of an Indonesian parent may hold limited dual citizenship (kewarganegaraan ganda terbatas) only while a minor under Article 6, and must formally choose one nationality within three years after turning 18, no later than age 21. The Golden Visa and stay permits in the guide confer no citizenship.'
      },
      {
        id: 'ireland', name: 'Ireland', guide: 'ireland.html', verdict: 'allowed',
        source: 'Ireland guide, FAQ "Does Ireland allow dual citizenship for descent and naturalisation applicants?"',
        explanation: 'Ireland permits dual citizenship, so obtaining Irish citizenship through the Foreign Births Register or through naturalisation does not require giving up an existing nationality under Irish law.'
      },
      {
        id: 'israel', name: 'Israel', guide: 'israel.html', verdict: 'allowed',
        source: 'Israel guide, "Residency permits and general naturalisation"',
        explanation: 'Law of Return immigrants may retain dual citizenship. The renunciation condition sits on the separate track: general naturalisation under the Nationality Law for non-Law-of-Return residents generally requires renouncing existing foreign nationality.'
      },
      {
        id: 'italy', name: 'Italy', guide: 'italy.html', verdict: 'allowed',
        source: 'Italy guide, "Dual citizenship under Law 91/1992"',
        explanation: 'Dual citizenship is permitted by Italian law. Article 11 of Law 91/1992 provides that an Italian citizen who acquires another citizenship keeps Italian citizenship unless they expressly renounce it, and claiming Italian citizenship by descent or marriage does not require giving up a current citizenship under Italian law.'
      },
      {
        id: 'jamaica', name: 'Jamaica', guide: 'jamaica.html', verdict: 'allowed',
        source: 'Jamaica guide, FAQ "Does Jamaica allow dual citizenship for descent and marriage applicants?"',
        explanation: 'Jamaica officially recognizes and accepts dual citizenship across its nationality pathways, administered by the Passport, Immigration and Citizenship Agency (PICA). Applicants are advised only to verify that their other country of nationality likewise permits holding a second passport.'
      },
      {
        id: 'kosovo', name: 'Kosovo', guide: 'kosovo.html', verdict: 'allowed',
        source: 'Kosovo guide, introductory summary',
        explanation: 'Article 4 of the Law on Citizenship permits full multiple citizenship. The caution the guide raises is practical: Kosovo\'s diplomatic recognition is partial, so dual nationals typically retain and travel on their other passport when visiting non-recognizing jurisdictions.'
      },
      {
        id: 'kyrgyzstan', name: 'Kyrgyzstan', guide: 'kyrgyzstan.html', verdict: 'restricted',
        source: 'Kyrgyzstan guide, "Statutory baseline and dual-nationality rules"',
        explanation: 'Dual citizenship with bordering states (Kazakhstan, Uzbekistan, Tajikistan, and China) is prohibited and triggers automatic loss of Kyrgyz nationality. For other nationalities, Article 14(2) still specifies a written application indicating renunciation of the foreign citizenship for ethnic-Kyrgyz admission, and Article 6(1) treats dual nationals solely as Kyrgyz citizens inside Kyrgyzstan.',
        originBlocked: {
          origins: ['kazakhstan', 'uzbekistan', 'tajikistan', 'china'],
          verdict: 'not_allowed',
          note: 'With your current citizenship, the answer is no: the Kyrgyzstan guide states that dual citizenship with the four bordering states, including yours, is prohibited under Article 22(2) and triggers automatic loss of Kyrgyz nationality under Article 26(2).'
        }
      },
      {
        id: 'latvia', name: 'Latvia', guide: 'latvia.html', verdict: 'restricted',
        source: 'Latvia guide, FAQ "Which countries are on Latvia\'s permitted dual-citizenship list?"',
        explanation: 'Dual citizenship is conditionally permitted. Descendants registering under the historical exile clause may retain any other citizenship, whereas ordinary Latvian citizens and naturalisation candidates may hold dual nationality only with EU, EFTA, or NATO member states, plus Australia, Brazil, and New Zealand. An applicant holding citizenship of a non-permitted country who applies through a non-exile category must renounce prior nationality.',
        originAllowed: {
          origins: ['united-states', 'canada', 'united-kingdom', 'australia', 'new-zealand', 'brazil'],
          verdict: 'allowed',
          note: 'Your current citizenship is on Latvia\'s permitted list for ordinary citizens and naturalisation candidates (EU, EFTA, and NATO member states, plus Australia, Brazil, and New Zealand). Separately, descendants registering under the historical exile clause may keep any other citizenship, permitted list or not.'
        }
      },
      {
        id: 'lithuania', name: 'Lithuania', guide: 'lithuania.html', verdict: 'restricted',
        source: 'Lithuania guide, FAQ "Can I keep my current citizenship if I reinstate Lithuanian citizenship?"',
        explanation: 'Lithuania\'s constitutional framework restricts dual citizenship to defined statutory exceptions rather than a general right, and the 2024 referendum did not change that. An applicant reinstating citizenship must generally renounce prior nationality unless they prove an exception, such as a pre-1940 Lithuanian ancestor who was deported or left Lithuania before March 11, 1990 for a country outside the former Soviet Union.'
      },
      {
        id: 'luxembourg', name: 'Luxembourg', guide: 'luxembourg.html', verdict: 'allowed',
        source: 'Luxembourg guide, FAQ "Does Luxembourg allow dual citizenship if I acquire nationality under Article 23 or Article 7?"',
        explanation: 'Under the Law of 8 March 2017, Luxembourg permits dual and multiple nationality, so acquiring Luxembourgish citizenship under Article 23 or Article 7 requires no renunciation of US or other existing citizenships.'
      },
      {
        id: 'malta', name: 'Malta', guide: 'malta.html', verdict: 'allowed',
        source: 'Malta guide, "Citizenship by descent and registration"',
        explanation: 'Malta permits dual citizenship. No residency in Malta and no Maltese language exam are required for Article 5(3) descent registration.'
      },
      {
        id: 'mexico', name: 'Mexico', guide: 'mexico.html', verdict: 'allowed',
        source: 'Mexico guide, FAQ "Does Mexico permit dual citizenship for descent and naturalization applicants?"',
        explanation: 'Mexican nationals by birth enjoy constitutional protection under Article 37(A) and the 1998 Nationality Law reforms, so registering Mexican birthright nationality abroad does not require giving up another passport under Mexican law. Naturalized Mexicans face stricter rules under Article 37(B), which lists loss grounds including voluntarily acquiring another nationality afterward.'
      },
      {
        id: 'moldova', name: 'Moldova', guide: 'moldova.html', verdict: 'allowed',
        source: 'Moldova guide, FAQ "Does Moldova allow dual citizenship, and which historical territories qualify?"',
        explanation: 'Moldova permits dual and multiple citizenship, provided applicants disclose and present identity documents for all citizenships held.'
      },
      {
        id: 'monaco', name: 'Monaco', guide: 'monaco.html', verdict: 'not_allowed',
        source: 'Monaco guide, "Carte de séjour tiers and evidentiary standards"',
        explanation: 'Dual nationality is not permitted for naturalized citizens. Under Loi n° 1.155 of December 18, 1992 (Article 5), naturalization requires ten years of habitual residence after age 18, renunciation or loss of prior citizenship, and a discretionary Sovereign Ordinance from the Prince.'
      },
      {
        id: 'montenegro', name: 'Montenegro', guide: 'montenegro.html', verdict: 'restricted',
        source: 'Montenegro guide, FAQ "Does Montenegro allow dual citizenship?"',
        explanation: 'The Montenegrin Citizenship Act restricts dual citizenship tightly: standard naturalisation under Article 8 requires releasing prior foreign citizenship, and an adult Montenegrin citizen who voluntarily acquires another nationality risks losing Montenegrin citizenship under Article 24 unless a bilateral treaty or specific statutory exception applies. Dual citizenship acquired automatically at birth through mixed-nationality parents does not trigger that loss.'
      },
      {
        id: 'morocco', name: 'Morocco', guide: 'morocco.html', verdict: 'allowed',
        source: 'Morocco guide, "Nationality by Origin Through Filiation (Code Article 6)"',
        explanation: 'Morocco permits dual citizenship. Under Article 19(1°) of the Nationality Code, acquiring a foreign nationality voluntarily abroad does not trigger automatic loss of Moroccan citizenship; divestiture requires express authorization by Moroccan government decree, a discretionary step rarely granted.'
      },
      {
        id: 'netherlands', name: 'Netherlands', guide: 'netherlands.html', verdict: 'restricted',
        source: 'Netherlands guide, "Rijkswet op het Nederlanderschap: parent transmission, option, and retention"',
        explanation: 'Dual nationality faces tight limits under the Rijkswet op het Nederlanderschap. Even where dual nationality was acquired lawfully at birth or through the latent-Dutch option, Article 15(1)(c) ends Dutch citizenship automatically once an adult dual national resides outside the Kingdom of the Netherlands and the European Union for 13 consecutive years, unless they reset the clock with a Dutch passport, Dutch ID card, or Declaration of Possession of Dutch Nationality.'
      },
      {
        id: 'new-zealand', name: 'New Zealand', guide: 'new-zealand.html', verdict: 'allowed',
        source: 'New Zealand guide, FAQ "Does New Zealand allow dual citizenship?"',
        explanation: 'New Zealand places no restriction on dual or multiple nationality, and neither registering citizenship by descent nor receiving a grant of citizenship requires renouncing US or any other existing citizenship. The caution runs the other way: the other country may not allow dual citizenship, so its rules should be checked before applying.'
      },
      {
        id: 'nicaragua', name: 'Nicaragua', guide: 'nicaragua.html', verdict: 'not_allowed',
        source: 'Nicaragua guide, "Controlling warning: dual nationality eliminated January 16, 2026"',
        explanation: 'Nicaragua eliminated dual nationality effective January 16, 2026 under Ley No. 1268. Naturalizing in Nicaragua now requires renouncing prior nationality for everyone except Central Americans by origin, and practical enforcement and retroactivity for US-born dual nationals and existing dual citizens remain unsettled, which makes any descent filing legally sensitive.'
      },
      {
        id: 'north-macedonia', name: 'North Macedonia', guide: 'north-macedonia.html', verdict: 'restricted',
        source: 'North Macedonia guide, FAQ "Can I keep my current citizenship if I acquire North Macedonian citizenship under Article 8?"',
        explanation: 'Applicants admitted as emigrants or first-degree descendants under Article 8 are not required by North Macedonian law to give up their existing foreign nationality. Applicants who fall outside Article 8 and apply through standard residency face the full naturalisation criteria instead.'
      },
      {
        id: 'norway', name: 'Norway', guide: 'norway.html', verdict: 'allowed',
        source: 'Norway guide, introductory summary',
        explanation: 'Dual nationality has been legal in Norway since January 1, 2020, and former citizens who lost nationality under the old single-citizenship rule can regain it by notification without renouncing their foreign passport. Dual nationals born abroad forfeit citizenship on turning 22 under Section 24 unless they resided two years in Norway, lived seven years across the Nordic region, or secured a UDI retention decision beforehand.'
      },
      {
        id: 'panama', name: 'Panama', guide: 'panama.html', verdict: 'not_allowed',
        source: 'Panama guide, FAQ "Does Panama offer citizenship by investment or dual citizenship upon naturalization?"',
        explanation: 'The Panama guide covers residency routes, and no residency status confers citizenship. The separate naturalization path under Article 10 of the Constitution requires five consecutive years of permanent residence (or three years with a Panamanian spouse or child), Spanish language and civics, history, and geography exams, and an express constitutional declaration renouncing prior nationality.'
      },
      {
        id: 'paraguay', name: 'Paraguay', guide: 'paraguay.html', verdict: 'restricted',
        source: 'Paraguay guide, "Standard Residency (Ley 6984/2022) and CSJ Naturalization"',
        explanation: 'Paraguay does not demand renunciation of prior nationality to grant a Carta de Naturalización, and Article 149 addresses multiple nationality via reciprocity treaty. But Constitution Article 150 revokes naturalized Paraguayan citizenship upon judicially declared unjustified absence from Paraguay exceeding three years, or upon voluntarily acquiring another nationality afterwards.'
      },
      {
        id: 'peru', name: 'Peru', guide: 'peru.html', verdict: 'allowed',
        source: 'Peru guide, "Dual nationality under the Constitution and Law 26574"',
        explanation: 'Peru accepts dual and even multiple nationality. Article 53 of the Constitution provides that Peruvian nationality is not lost except by express renunciation before a Peruvian authority, and Article 9 of Law No. 26574 provides that Peruvians by birth who adopt another nationality keep Peruvian nationality unless they expressly renounce it. Recognizing Peruvian nationality by descent does not require giving up a current citizenship under Peruvian law.'
      },
      {
        id: 'philippines', name: 'Philippines', guide: 'philippines.html', verdict: 'allowed',
        source: 'Philippines guide, FAQ "Does reacquiring Philippine citizenship under Republic Act No. 9225 let me keep my current citizenship?"',
        explanation: 'Republic Act No. 9225 explicitly permits former natural-born Filipino citizens who naturalized abroad to reacquire Philippine citizenship by taking the statutory Oath of Allegiance while holding dual citizenship with their foreign nationality. The route applies strictly to former natural-born citizens and their included unmarried children under 18, not as a first-time ancestry route for people who never held Philippine citizenship.'
      },
      {
        id: 'poland', name: 'Poland', guide: 'poland.html', verdict: 'allowed',
        source: 'Poland guide, "Dual citizenship under the 2009 Citizenship Act"',
        explanation: 'Article 3 of the Act of 2 April 2009 on Polish Citizenship provides that a Polish citizen who also holds another citizenship has the same rights and obligations as a person holding only Polish citizenship, and cannot invoke the other citizenship against Poland. Confirming Polish citizenship by descent does not require renouncing a current citizenship under Polish law.'
      },
      {
        id: 'portugal', name: 'Portugal', guide: 'portugal.html', verdict: 'allowed',
        source: 'Portugal guide, "Dual citizenship under the Nationality Law"',
        explanation: 'Portuguese law allows dual citizenship, and acquiring Portuguese citizenship does not imply loss of the citizenship of origin. Under Article 8 of the Nationality Law (Law No. 37/81), loss follows a declaration by a dual national that they do not want to be Portuguese, without prejudice to other provisions of the law.'
      },
      {
        id: 'romania', name: 'Romania', guide: 'romania.html', verdict: 'allowed',
        source: 'Romania guide, FAQ "Do I have to live in Romania after restoring citizenship under Article 11?"',
        explanation: 'Law No. 21/1991 expressly lets Article 11 restoration applicants elect to retain their domicile abroad and keep their existing foreign citizenship while reacquiring Romanian nationality.'
      },
      {
        id: 'saudi-arabia', name: 'Saudi Arabia', guide: 'saudi-arabia.html', verdict: 'not_allowed',
        source: 'Saudi Arabia guide, introductory summary',
        explanation: 'Saudi Arabia generally prohibits dual citizenship under the Saudi Arabian Nationality System. The guide states that prohibition in its summary and documents no route that preserves an existing nationality alongside Saudi nationality.'
      },
      {
        id: 'serbia', name: 'Serbia', guide: 'serbia.html', verdict: 'restricted',
        source: 'Serbia guide, introductory summary',
        explanation: 'Articles 17, 18, and 23 of the Law on Citizenship allow qualifying spouses, emigrant descendants, and ethnic Serbs abroad to retain dual citizenship, while standard admission through permanent residence under Article 14 requires release from prior foreign citizenship outside narrow statutory exceptions.'
      },
      {
        id: 'singapore', name: 'Singapore', guide: 'singapore.html', verdict: 'not_allowed',
        source: 'Singapore guide, FAQ "Can a US citizen acquire Singapore citizenship by descent or naturalization and keep US citizenship?"',
        explanation: 'Singapore strictly bans adult dual citizenship under Part X of the Constitution (Article 122(4) and ICA rules). The guide covers the Global Investor Programme, which leads at most to Permanent Residence; neither descent nor naturalization into dual citizenship is offered.'
      },
      {
        id: 'slovakia', name: 'Slovakia', guide: 'slovakia.html', verdict: 'allowed',
        source: 'Slovakia guide, FAQ "Can I keep my existing citizenship if Slovakia grants me citizenship by descent?"',
        explanation: 'Acquiring Slovak citizenship through the three-generation descent provision does not require renouncing your existing foreign nationality under Slovak law.'
      },
      {
        id: 'slovenia', name: 'Slovenia', guide: 'slovenia.html', verdict: 'restricted',
        source: 'Slovenia guide, introductory summary',
        explanation: 'Origin claims under Articles 4 to 6, fourth-generation facilitated expatriate naturalization under Article 12, and second-generation national-grounds naturalization under Article 13 all exempt applicants from renouncing prior foreign nationality. Ordinary residence naturalization under Article 10 requires ten years of continuous residence and generally demands release from prior citizenship.'
      },
      {
        id: 'south-africa', name: 'South Africa', guide: 'south-africa.html', verdict: 'allowed',
        source: 'South Africa guide, "Citizenship by Birth Abroad Through a South African Parent (Section 2(1)(b))"',
        explanation: 'Dual citizenship is protected under Constitution Section 20 without prior retention permission.'
      },
      {
        id: 'south-korea', name: 'South Korea', guide: 'south-korea.html', verdict: 'restricted',
        source: 'South Korea guide, FAQ "Who is permitted to hold dual citizenship when restoring South Korean nationality?"',
        explanation: 'Under Articles 9 and 10 of the Nationality Act, South Korea generally prohibits dual nationality upon restoration or naturalization. The specific exception is former Korean nationals aged 65 or older who restore nationality intending to reside permanently in South Korea, provided they submit the Foreign Nationality Non-Exercise Vow within one year of approval. The Overseas Korean F-4 visa is a residence permit, not citizenship.'
      },
      {
        id: 'spain', name: 'Spain', guide: 'spain.html', verdict: 'restricted',
        source: 'Spain guide, "Dual nationality: the general rule and its exceptions"',
        explanation: 'Spain restricts dual nationality with wide exceptions. Article 23(b) of the Civil Code generally requires renouncing a previous nationality when acquiring Spanish nationality by option, naturalization letter, or residence, but nationals of Ibero-American countries, Andorra, the Philippines, Equatorial Guinea, and Portugal, and Sephardic Jews originating from Spain, are exempt, and French nationals are covered by the 2022 Spain-France convention. Descent-based nationality of origin sits outside the renunciation condition.',
        originAllowed: {
          origins: ['argentina', 'colombia', 'mexico', 'philippines'],
          verdict: 'allowed',
          note: 'Your current citizenship is on the exempt list in Article 23(b) of the Civil Code (Ibero-American countries and the Philippines are named there, along with Andorra, Equatorial Guinea, and France), so acquiring Spanish nationality does not require renouncing it under Spanish law.'
        }
      },
      {
        id: 'sri-lanka', name: 'Sri Lanka', guide: 'sri-lanka.html', verdict: 'restricted',
        source: 'Sri Lanka guide, "Dual citizenship: resumption and retention under Section 19"',
        explanation: 'Sri Lanka does not permit dual citizenship as of right: under Sections 20 and 21, a citizen who voluntarily takes another citizenship ceases to be Sri Lankan. The exception is the dual citizenship scheme administered by the Department of Immigration and Emigration, under which the Minister can make a resumption declaration under Section 19(2) or a retention declaration under Section 19(3) for applicants in categories A to G, from age over 55 and professional qualifications to property and business categories.'
      },
      {
        id: 'st-kitts-and-nevis', name: 'St. Kitts and Nevis', guide: 'st-kitts-and-nevis.html', verdict: 'allowed',
        source: 'St. Kitts and Nevis guide, FAQ "Does St. Kitts and Nevis protect dual citizenship and allow parents as dependants?"',
        explanation: 'Section 93 of the 1983 Constitution explicitly protects dual citizenship, guaranteeing that applicants are neither forced to give up existing nationalities nor compelled to surrender foreign passports.'
      },
      {
        id: 'sweden', name: 'Sweden', guide: 'sweden.html', verdict: 'allowed',
        source: 'Sweden guide, FAQ "Did the June 6, 2026 Swedish citizenship reforms restrict dual citizenship?"',
        explanation: 'Sweden has allowed dual and multiple citizenship without renunciation since July 1, 2001 under Lag (2001:82). The June 6, 2026 legislative overhaul tightened regular residence naturalization and added narrow pre-22 regaining rules while leaving dual citizenship completely intact.'
      },
      {
        id: 'switzerland', name: 'Switzerland', guide: 'switzerland.html', verdict: 'allowed',
        source: 'Switzerland guide, "Descent: Article 1 parentage, Article 7 forfeiture, and Article 27 reinstatement"',
        explanation: 'Switzerland has permitted unrestricted dual citizenship since January 1, 1992, and federal law allows multiple citizenship without renunciation. Born-abroad dual citizens face automatic forfeiture at age 25 under Article 7 unless their birth was notified to a Swiss authority or they declared in writing before turning 25 that they wish to retain Swiss nationality.'
      },
      {
        id: 'taiwan', name: 'Taiwan', guide: 'taiwan.html', verdict: 'restricted',
        source: 'Taiwan guide, "Naturalisation Through Marriage, and Its Renunciation Condition"',
        explanation: 'Naturalisation carries a renunciation condition: under Article 9 of the Nationality Act, a foreign national approved for naturalisation must provide a certificate of loss of the original nationality within one year of permission, or of reaching the age at which renunciation is allowed under the home country\'s law. The guide\'s dual nationality warning sits on the naturalisation routes, including naturalisation through marriage.'
      },
      {
        id: 'thailand', name: 'Thailand', guide: 'thailand.html', verdict: 'restricted',
        source: 'Thailand guide, "Dual nationality: what the statute actually says"',
        explanation: 'Thai law does not recognize dual nationality as a general right. The Nationality Act B.E. 2508 provides renunciation declarations in Sections 13 to 15, loss of Thai nationality on foreign naturalization under Section 22, and revocation of naturalized Thai nationality in defined cases under Sections 16 and 19, including continued use of a former nationality. Official guidance treats cases individually, so get advice on your specific facts.'
      },
      {
        id: 'trinidad-and-tobago', name: 'Trinidad and Tobago', guide: 'trinidad-and-tobago.html', verdict: 'restricted',
        source: 'Trinidad and Tobago guide, FAQ "Does Trinidad and Tobago permit dual citizenship for descent applicants?"',
        explanation: 'Act No. 8 of 1988 granted dual-citizenship protection specifically to citizens by birth or by descent. Naturalized and registered citizens do not share that automatic dual-nationality safeguard.'
      },
      {
        id: 'tunisia', name: 'Tunisia', guide: 'tunisia.html', verdict: 'allowed',
        source: 'Tunisia guide, "Statutory Clarification: Article 30 (Law 75-79) vs. Article 32"',
        explanation: 'Article 30 of the Nationality Code imposes no prior-authorization rule and no automatic loss of nationality when a Tunisian naturalizes abroad; loss can occur only by Presidential decree. Inside Tunisia, dual nationals are treated exclusively as Tunisian citizens and do not fall under foreign-residence statutes.'
      },
      {
        id: 'turkey', name: 'Turkey', guide: 'turkey.html', verdict: 'allowed',
        source: 'Turkey guide, "Citizenship by Descent Through Filiation (Law 5901 Article 7)"',
        explanation: 'Dual citizenship is fully permitted under Articles 3 and 44 of Law 5901, provided Turkish citizens report any new nationality with documentary proof to the civil registry directorate (NVI) or a Turkish consulate.'
      },
      {
        id: 'uae', name: 'United Arab Emirates', guide: 'uae.html', verdict: 'special',
        source: 'UAE guide, FAQ "Does living in the UAE on a Golden Visa or work visa ever lead to UAE citizenship?"',
        explanation: 'The United Arab Emirates does not offer a citizenship pathway for foreign nationals through residency, property ownership, or employment. Both the 10-year Golden Visa and standard residence permits confer renewable residency rights only, so these routes produce no UAE citizenship to hold alongside an existing one.'
      },
      {
        id: 'ukraine', name: 'Ukraine', guide: 'ukraine.html', verdict: 'restricted',
        source: 'Ukraine guide, FAQ "What restrictions apply to dual citizens inside Ukraine under Law No. 4502-IX?"',
        explanation: 'Regulated multiple citizenship operates strictly within statutory limits. Multiple citizenship with an aggressor state such as the Russian Federation is forbidden and causes loss of Ukrainian citizenship, and within Ukrainian territory dual citizens are treated solely as Ukrainian citizens and remain barred from holding civil service, public official, or judicial posts.'
      },
      {
        id: 'united-kingdom', name: 'United Kingdom', guide: 'united-kingdom.html', verdict: 'allowed',
        source: 'United Kingdom guide, FAQ "Does the United Kingdom allow dual citizenship with the United States?"',
        explanation: 'Under official GOV.UK nationality rules, the United Kingdom permits dual citizenship without restriction, so recognizing British citizenship by descent or registering an eligible minor never requires renouncing US or other foreign citizenship.'
      },
      {
        id: 'uruguay', name: 'Uruguay', guide: 'uruguay.html', verdict: 'restricted',
        source: 'Uruguay guide, "Ciudadanía legal under Constitution Article 75"',
        explanation: 'Article 81 of the Constitution establishes the boundary between the two tracks. Natural nationality held by Uruguay-born citizens and qualified children or grandchildren is constitutionally irrevocable and is never lost by naturalizing in another country. Legal citizens under Article 75 hold legal citizenship rather than natural nationality and risk losing Uruguayan legal citizenship if they subsequently naturalize in another foreign state.'
      },
      {
        id: 'venezuela', name: 'Venezuela', guide: 'venezuela.html', verdict: 'allowed',
        source: 'Venezuela guide, "Dual nationality (Article 34)"',
        explanation: 'Venezuela fully permits dual nationality under Article 34 of the Constitution, and nationality by birth can be lost only by express renunciation, which Article 36 allows the person to reverse after two years of residence in Venezuela. Because acquiring another nationality never by itself causes loss, recovery is relevant only to those who completed a formal renunciation.'
      },
      {
        id: 'vietnam', name: 'Vietnam', guide: 'vietnam.html', verdict: 'restricted',
        source: 'Vietnam guide, FAQ "Is keeping foreign citizenship automatic when restoring Vietnamese nationality?"',
        explanation: 'Keeping a foreign passport is never granted automatically. Retaining existing foreign nationality alongside Vietnamese acquisition or restoration requires three cumulative legal tests: the applicant\'s other state must permit dual nationality, the applicant must not use foreign nationality to harm Vietnam\'s national security, interests, or legal rights, and the President of Vietnam must grant explicit discretionary approval.'
      }
    ]
  };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function link(href, text) {
    var a = el('a', null, text);
    a.setAttribute('href', href);
    return a;
  }

  function originName(id) {
    for (var i = 0; i < ORIGINS.length; i++) {
      if (ORIGINS[i].id === id) return ORIGINS[i].name;
    }
    return '';
  }

  function countryById(id) {
    for (var i = 0; i < DATA.countries.length; i++) {
      if (DATA.countries[i].id === id) return DATA.countries[i];
    }
    return null;
  }

  function fillSelect(select, items, placeholder) {
    var ph = el('option', null, placeholder);
    ph.value = '';
    select.appendChild(ph);
    items.forEach(function (item) {
      var opt = el('option', null, item.name);
      opt.value = item.id;
      select.appendChild(opt);
    });
  }

  function render(originId, targetId, body) {
    body.textContent = '';
    if (!targetId) {
      body.appendChild(el('p', 'dual-prompt', 'Choose the country you are looking at, and your current citizenship, to see the position its guide states.'));
      return;
    }
    var country = countryById(targetId);
    var origin = originName(originId || 'united-states');

    if (!country || !country.verdict) {
      var nc = el('div', null);
      nc.appendChild(el('p', 'dual-verdict dual-verdict-none', 'Not covered yet'));
      var ncp = el('p', null, 'The ' + country.name + ' guide on this site does not state a dual nationality position, so this checker does not answer for ' + country.name + ' rather than fill the gap from outside sources. The guide still covers the country\'s routes in full.');
      nc.appendChild(ncp);
      var ncl = el('p', null);
      ncl.appendChild(document.createTextNode('Read the '));
      ncl.appendChild(link(country.guide, country.name + ' guide'));
      ncl.appendChild(document.createTextNode(', or test your routes in the '));
      ncl.appendChild(link('eligibility-checker.html', 'eligibility checker'));
      ncl.appendChild(document.createTextNode('.'));
      nc.appendChild(ncl);
      body.appendChild(nc);
      return;
    }

    var verdict = country.verdict;
    var notes = [];
    if (country.originBlocked && country.originBlocked.origins.indexOf(originId) !== -1) {
      verdict = country.originBlocked.verdict;
      notes.push(country.originBlocked.note);
    } else if (country.originAllowed && country.originAllowed.origins.indexOf(originId) !== -1) {
      verdict = country.originAllowed.verdict;
      notes.push(country.originAllowed.note);
    }

    var wrap = el('div', null);
    var heading = el('p', 'dual-verdict dual-verdict-' + verdict,
      'Holding ' + origin + ' and ' + country.name + ' citizenship: ' + VERDICT_LABELS[verdict]);
    wrap.appendChild(heading);
    notes.forEach(function (note) {
      wrap.appendChild(el('p', 'dual-note', note));
    });
    wrap.appendChild(el('p', null, country.explanation));
    var src = el('span', 'dual-source', 'Source: ' + country.source + '.');
    var srcP = el('p', null);
    srcP.appendChild(src);
    wrap.appendChild(srcP);
    var links = el('p', null);
    links.appendChild(document.createTextNode('Read the '));
    links.appendChild(link(country.guide, country.name + ' guide'));
    links.appendChild(document.createTextNode(' for the full rules, or test whether a route is open to you in the '));
    links.appendChild(link('eligibility-checker.html', 'eligibility checker'));
    links.appendChild(document.createTextNode('.'));
    wrap.appendChild(links);
    body.appendChild(wrap);
  }

  function init() {
    var originSelect = document.getElementById('dual-origin');
    var targetSelect = document.getElementById('dual-target');
    var body = document.getElementById('dual-body');
    var count = document.getElementById('dual-count');
    if (!originSelect || !targetSelect || !body || !count) return;

    fillSelect(originSelect, ORIGINS, 'Select your current citizenship');
    originSelect.value = 'united-states';
    fillSelect(targetSelect, DATA.countries, 'Select a country');

    var covered = 0;
    DATA.countries.forEach(function (c) { if (c.verdict) covered++; });
    count.textContent = covered + ' of the ' + DATA.countries.length + ' country guides on this site state a dual nationality position.' +
      (covered < DATA.countries.length ? ' The rest are shown as not covered yet.' : '');

    function update() {
      render(originSelect.value, targetSelect.value, body);
    }
    originSelect.addEventListener('change', update);
    targetSelect.addEventListener('change', update);
    render('united-states', '', body);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
