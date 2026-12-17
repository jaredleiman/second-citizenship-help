/* Trace Your Line: line-tracer.js
 *
 * A browser-only lineage tracer. It applies only the chain rules stated in
 * the country guides on this site. Every rule below carries a comment naming
 * the guide and section it traces to. Where a guide's stated rules do not
 * settle a fact pattern, the tool returns "cannot be decided from these
 * answers" instead of guessing. No answers leave the browser; nothing is
 * submitted anywhere.
 */
(function () {
  "use strict";

  var CHECKER = "eligibility-checker.html";

  function links(guide, hub) {
    var out = [{ href: guide, label: "Read the country guide" },
               { href: CHECKER, label: "Run the eligibility checker" }];
    if (hub) { out.push({ href: hub.href, label: hub.label }); }
    return out;
  }

  function genLabel(i, ancestorLabel) {
    return i === 1 ? ancestorLabel : "generation " + i;
  }

  /* ------------------------------------------------------------------ */
  /* ITALY                                                               */
  /* Sources: italy.html, "Citizenship by descent (iure sanguinis)",     */
  /* "The minor issue reversal (2026)", "Specific traps in Italian       */
  /* cases", and the descent FAQ. Hub: italy-citizenship-by-descent.html */
  /* ------------------------------------------------------------------ */

  function italyChainSteps(n) {
    var steps = [];
    for (var i = 1; i <= n - 1; i++) {
      (function (i) {
        var me = genLabel(i, "your ancestor (generation 1)");
        var next = "generation " + (i + 1) + (i + 1 === n ? " (you)" : "");
        steps.push({
          id: "it-nat-" + i,
          question: "Did " + me + " become a citizen of another country by naturalization?",
          help: "Naturalization records, or an official certificate of non-naturalization, are the records this link turns on.",
          options: [
            { label: "No", value: "no", next: true },
            { label: "Yes, after " + next + " was born", value: "after", next: true,
              insert: [{
                id: "it-minor-" + i,
                /* Trace: italy.html, "The minor issue reversal (2026)".
                   Judgment 24045/2026: a child who was a dual citizen from
                   birth did not lose Italian citizenship when a parent
                   naturalised during the child's minority, and the line is
                   not interrupted. The ruling covers parental naturalisations
                   between July 1, 1912 and August 15, 1992. Article 12 of
                   Law 555/1912 applies only to a minor who held Italian
                   citizenship exclusively. */
                question: "One more question about that naturalization. Which of these fits " + next + "?",
                options: [
                  { label: next + " was already an adult when it happened", value: "adult", next: true },
                  { label: next + " was a minor living with " + me + ", held the citizenship of their birth country from birth as well as Italian citizenship, and the naturalization happened between July 1, 1912 and August 15, 1992", value: "dual", next: true },
                  { label: next + " was a minor and held only Italian citizenship, not the citizenship of their birth country from birth", value: "exclusive", verdict: "it-undecided-minor" },
                  { label: "The naturalization happened before July 1, 1912 or after August 15, 1992", value: "outside", verdict: "it-undecided-minor-dates" },
                  { label: "Not sure", value: "unsure", verdict: "it-undecided-minor" }
                ]
              }] },
            /* Trace: italy.html, traps section, "Pre-birth foreign
               naturalization breaking the lineage": an ancestor's voluntary
               foreign naturalization prior to the next generation's birth
               severed Italian citizenship transmission. */
            { label: "Yes, before " + next + " was born", value: "before",
              verdict: function () { return italyBreakNat(i); } },
            { label: "Not sure", value: "unsure", verdict: "it-undecided-nat" }
          ]
        });
        steps.push({
          id: "it-link-" + i,
          question: "How does " + next + " connect to " + me + "?",
          options: [
            { label: me + " is their father", value: "father", next: true },
            { label: me + " is their mother, and " + next + " was born in 1948 or later", value: "mother-late", next: true },
            /* Trace: italy.html, descent section: Italian civil court
               proceedings remain relevant for historical 1948 maternal-line
               claims, where an Italian mother gave birth before January 1,
               1948. The line is not broken; the route is the court. */
            { label: me + " is their mother, and " + next + " was born before January 1, 1948", value: "mother-early", next: true,
              effect: function (state) { state.flags.court1948 = true; } },
            { label: "Not sure", value: "unsure", verdict: "it-undecided-link" }
          ]
        });
      })(i);
    }
    steps.push({
      id: "it-final",
      auto: function (state) {
        return state.flags.court1948 ? "it-holds-court" : "it-holds-consular";
      }
    });
    return steps;
  }

  function italyBreakNat(i) {
    return {
      type: "breaks",
      nodeIndex: i - 1,
      title: "The line breaks at generation " + i,
      body: "<p>An ancestor's voluntary foreign naturalization before the next generation's birth severed Italian citizenship transmission, so citizenship never passed to generation " + (i + 1) + " or beyond. The Italy guide names this as a failure point even for lineages that meet the current Article 3-bis tests.</p>"
    };
  }

  var ITALY = {
    name: "Italy",
    guide: "italy.html",
    hub: { href: "italy-citizenship-by-descent.html", label: "Italy descent hub" },
    build: function () {
      return [
        {
          id: "it-born",
          /* Trace: italy.html, descent section and lead. Article 3-bis of
             Law 91/1992 (inserted by Law 74/2025) governs a person born
             outside Italy who holds another citizenship. */
          question: "Were you born outside Italy, and do you hold another citizenship?",
          options: [
            { label: "Yes, both", value: "yes", next: true },
            { label: "No, I was born in Italy", value: "born-italy", verdict: "it-undecided-outside" },
            { label: "No, I hold only Italian citizenship", value: "only-italian", verdict: "it-undecided-outside" },
            { label: "Not sure", value: "unsure", verdict: "it-undecided-outside" }
          ]
        },
        {
          id: "it-test1",
          /* Trace: italy.html, descent section, first Article 3-bis test:
             a parent or grandparent holds (or held at death) exclusively
             Italian citizenship. */
          question: "Did your parent or grandparent hold exclusively Italian citizenship, with no other citizenship alongside it?",
          options: [
            { label: "Yes", value: "yes", jump: "it-gens", effect: function (s) { s.flags.gate = true; } },
            { label: "No", value: "no", next: true },
            { label: "Not sure", value: "unsure", next: true, effect: function (s) { s.flags.gateUnsure = true; } }
          ]
        },
        {
          id: "it-test2",
          /* Trace: italy.html, descent section, second Article 3-bis test:
             an Italian parent resided legally and continuously in Italy for
             at least two consecutive years after acquiring citizenship and
             before the child's birth. */
          question: "Did your Italian parent live legally and continuously in Italy for at least two consecutive years after acquiring Italian citizenship, and before you were born?",
          options: [
            { label: "Yes", value: "yes", jump: "it-gens", effect: function (s) { s.flags.gate = true; } },
            { label: "No", value: "no", next: true },
            { label: "Not sure", value: "unsure", next: true, effect: function (s) { s.flags.gateUnsure = true; } }
          ]
        },
        {
          id: "it-test3",
          /* Trace: italy.html, descent section, third Article 3-bis test:
             an application, confirmed consular appointment, or court
             petition initiated by March 27, 2025 (23:59). */
          question: "Was an application, a confirmed consular appointment, or an Italian court petition for your claim started by March 27, 2025?",
          options: [
            { label: "Yes", value: "yes", jump: "it-gens", effect: function (s) { s.flags.gate = true; } },
            { label: "No", value: "no",
              verdict: function (s) { return s.flags.gateUnsure ? "it-undecided-gate" : "it-breaks-3bis"; } },
            { label: "Not sure", value: "unsure", verdict: "it-undecided-gate" }
          ]
        },
        {
          id: "it-gens",
          question: "Counting your Italian ancestor as generation 1 and yourself as the last generation, how many generations are in your line?",
          help: "A grandparent claim has 3 generations: your grandparent, your parent, and you.",
          options: [2, 3, 4, 5, 6].map(function (n) {
            return {
              label: n === 6 ? "6 or more" : String(n),
              value: String(n),
              insert: italyChainSteps(n),
              effect: function (s) {
                s.nodes = [];
                for (var i = 1; i <= n - 1; i++) {
                  s.nodes.push({ label: i === 1 ? "Generation 1: your Italian ancestor" : "Generation " + i });
                }
                s.nodes.push({ label: "You" });
              }
            };
          })
        }
      ];
    },
    verdicts: {
      /* Trace: italy.html, descent section and FAQ: for dual citizens born
         abroad, claims through distant ancestors are barred by Article 3-bis
         unless one of the three tests is met. */
      "it-breaks-3bis": {
        type: "breaks",
        title: "The line does not reach you under the current tests",
        body: "<p>Under Article 3-bis of Law 91/1992, a person born abroad who holds another citizenship is recognized by descent only if a parent or grandparent held exclusively Italian citizenship, an Italian parent met the two-year residence test before the birth, or a claim was started by March 27, 2025. On these answers, none of the three tests is met, so the chain cannot be completed under the rules the Italy guide states, however far back the Italian ancestor is.</p>"
      },
      "it-undecided-gate": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>One of the three Article 3-bis tests might be met, but the answer is not certain. Whether a parent or grandparent held exclusively Italian citizenship, whether the two-year parental residence test is met, or whether a filing or appointment predates March 27, 2025 decides the claim before the family chain is even examined. The Italy guide sets out the three tests in full.</p>"
      },
      "it-undecided-outside": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>The Article 3-bis tests this tool applies govern a person born outside Italy who holds another citizenship. A person born in Italy, or holding only Italian citizenship, sits under different provisions of Law 91/1992 that the Italy guide does not reduce to chain rules, so this tool does not decide that case.</p>"
      },
      "it-undecided-nat": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>Whether this link holds turns on the date of that naturalization relative to the next generation's birth. A naturalization before the birth severed transmission; one after it did not. Naturalization records, or an official certificate of non-naturalization, are what settle it, and the Italy guide lists them among the records a descent file stands on.</p>"
      },
      "it-undecided-minor": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>This is the minor issue area. Judgment 24045/2026 holds that a child who was a dual citizen from birth did not lose Italian citizenship when a parent naturalised during the child's minority. Article 12 of Law 555/1912 applies only to a minor who held Italian citizenship exclusively. Which of those two positions the child was in decides this link, and the Italy guide's minor issue section explains both.</p>"
      },
      "it-undecided-minor-dates": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>Judgment 24045/2026, as the Italy guide states it, covers parental naturalisations between July 1, 1912 and August 15, 1992. A naturalization outside that window is not covered by the ruling as stated, so this tool does not decide what it does to the line.</p>"
      },
      "it-undecided-link": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>Whether a link runs through a mother, and whether the child was born before January 1, 1948, decides whether that link follows the consular route or the Italian civil court route. Birth and marriage records for the generations in the line are what settle it.</p>"
      },
      /* Trace: italy.html, descent section: recognition by descent under
         the stated tests, with documents proved through municipal registry
         extracts and certified records for each generation. */
      "it-holds-consular": {
        type: "holds",
        title: "Your line holds",
        body: "<p>On these answers, one of the Article 3-bis tests is met and no generation broke transmission: no ancestor naturalized before the next generation was born, and no link falls under the 1948 maternal-line rule. That points to recognition of Italian citizenship by descent through the consular route. An office still decides on documents: municipal registry extracts for the ancestor and certified records for every generation, with naturalization records or certificates of non-naturalization.</p>"
      },
      /* Trace: italy.html, descent section: Italian civil court proceedings
         remain relevant for historical 1948 maternal-line claims, where an
         Italian mother gave birth before January 1, 1948. */
      "it-holds-court": {
        type: "holds",
        title: "Your line holds, through the court route",
        body: "<p>On these answers, the chain itself is unbroken and one of the Article 3-bis tests is met, but the line passes through an Italian mother whose child was born before January 1, 1948. That link cannot be recognized through the consulate, because the statutory bar on female transmission was still in force for that birth. The Italy guide states that Italian civil court proceedings are the route for historical 1948 maternal-line claims.</p>"
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* IRELAND                                                             */
  /* Sources: ireland.html, "Citizenship by descent and Foreign Births   */
  /* Register", "Three ways Irish claims fail", and the descent FAQ.     */
  /* Hub: ireland-foreign-births-register.html                           */
  /* ------------------------------------------------------------------ */

  var IRELAND = {
    name: "Ireland",
    guide: "ireland.html",
    hub: { href: "ireland-foreign-births-register.html", label: "Foreign Births Register hub" },
    build: function () {
      return [
        {
          id: "ie-closest",
          /* Trace: ireland.html, descent section: a person born outside
             Ireland whose parent was born on the island of Ireland is
             automatically a citizen; where the parent was also born abroad
             but a grandparent was born on the island, the applicant must
             enter the Foreign Births Register. */
          question: "Who is the closest person in your line who was born on the island of Ireland (the Republic of Ireland or Northern Ireland)?",
          options: [
            { label: "My parent", value: "parent", verdict: "ie-holds-automatic",
              effect: function (s) { s.nodes = [{ label: "Your Irish-born parent" }, { label: "You" }]; } },
            { label: "My grandparent", value: "grandparent", verdict: "ie-holds-fbr",
              effect: function (s) { s.nodes = [{ label: "Your Irish-born grandparent" }, { label: "Your parent" }, { label: "You" }]; } },
            { label: "My great-grandparent, or someone further back", value: "great", next: true,
              effect: function (s) { s.nodes = [{ label: "Your Irish-born ancestor" }, { label: "The generations between" }, { label: "Your parent" }, { label: "You" }]; } },
            { label: "No one in my line was born on the island of Ireland", value: "none", verdict: "ie-breaks-none" },
            { label: "Not sure", value: "unsure", verdict: "ie-undecided" }
          ]
        },
        {
          id: "ie-parentreg",
          /* Trace: ireland.html, descent section and traps section: a
             further generation born abroad qualifies only if their own
             parent was already entered on the Foreign Births Register prior
             to the applicant's birth; registration confers citizenship from
             the date of entry, not retroactively, so any child born before
             the parent's entry date falls outside the descent chain. */
          question: "Was your parent entered on the Foreign Births Register before you were born?",
          options: [
            { label: "Yes, before I was born", value: "yes", verdict: "ie-holds-fbr-parent" },
            { label: "No, they registered after I was born, or have never registered", value: "no",
              verdict: { type: "breaks", nodeIndex: 2,
                title: "The line breaks at your parent",
                body: "<p>Foreign Birth Registration confers citizenship from the date of entry, not retroactively. A child born before the parent's entry date falls outside the descent chain, so even a parent who registers now cannot pass the status back to a child who was already born. The Ireland guide names this as the most common way Irish claims fail.</p>" } },
            { label: "Not sure", value: "unsure", verdict: "ie-undecided-fbr" }
          ]
        }
      ];
    },
    verdicts: {
      "ie-holds-automatic": {
        type: "holds",
        title: "Your line holds, with no registration needed",
        body: "<p>A person born outside Ireland whose father or mother was born on the island of Ireland is automatically an Irish citizen by birth. No entry on the Foreign Births Register is needed in that single-generation case; civil records linking you to your Irish-born parent establish the entitlement directly.</p>"
      },
      "ie-holds-fbr": {
        type: "holds",
        title: "Your line holds, through the Foreign Births Register",
        body: "<p>Where both you and your linking parent were born outside Ireland but a grandparent was born on the island of Ireland, citizenship is not automatic. You secure it by entry in the Foreign Births Register kept by the Department of Foreign Affairs, and you hold Irish citizenship from that registration date forward.</p>"
      },
      "ie-holds-fbr-parent": {
        type: "holds",
        title: "Your line holds, through the Foreign Births Register",
        body: "<p>Because your parent was already entered on the Foreign Births Register before you were born, the chain reaches you: you qualify to seek your own entry on the Register, and your Irish citizenship will run from your registration date forward.</p>"
      },
      "ie-breaks-none": {
        type: "breaks",
        title: "The descent route does not reach you",
        body: "<p>The descent rules the Ireland guide states all start from an ancestor born on the island of Ireland: a parent for automatic citizenship, a grandparent for the Foreign Births Register. With no Irish-born ancestor in the line, there is no descent chain for this tool to trace. Other Irish routes, such as naturalisation after reckonable residence, work on different rules and are covered in the guide.</p>"
      },
      "ie-undecided": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>Everything in the Irish descent rules turns on which generation was born on the island of Ireland. Birth records for your parent and grandparents are what settle it, and the Ireland guide lists the long-form civil records a descent file stands on.</p>"
      },
      "ie-undecided-fbr": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>Whether the chain reaches you turns on one date: your parent's entry on the Foreign Births Register against your date of birth. Registration before your birth keeps the chain intact; registration after it breaks the chain. The Register entry itself is the record that settles it.</p>"
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* GERMANY                                                             */
  /* Sources: germany.html, "Citizenship by descent, declaration, and    */
  /* restoration", "Specific traps in German applications", and the FAQ. */
  /* Hub: germany-section-5-citizenship.html                             */
  /* ------------------------------------------------------------------ */

  var GERMANY = {
    name: "Germany",
    initialNodes: [{ label: "Your German ancestor" }, { label: "The generations between" }, { label: "You" }],
    guide: "germany.html",
    hub: { href: "germany-section-5-citizenship.html", label: "Section 5 declaration hub" },
    build: function () {
      return [
        {
          id: "de-persecution",
          /* Trace: germany.html, descent section and FAQ: Article 116(2)
             of the Basic Law restores citizenship to victims formally
             deprived of German nationality on political, racial, or
             religious grounds between January 30, 1933 and May 8, 1945, and
             their descendants. Section 15 StAG covers persecuted ancestors
             and descendants who lost or were excluded from German status
             outside formal deprivation rolls, such as refugees who
             naturalized abroad or women losing status through marriage
             before February 26, 1955. */
          question: "Was your German ancestor deprived of German citizenship by the Nazi regime, or did they lose it through persecution between 1933 and 1945?",
          options: [
            { label: "Yes, they were formally stripped of German citizenship between January 30, 1933 and May 8, 1945", value: "formal", verdict: "de-holds-116" },
            { label: "Yes, they lost or were excluded from German status through persecution without a formal deprivation, for example fleeing and naturalizing abroad, or a woman losing status through marriage before February 26, 1955", value: "outside", verdict: "de-holds-15" },
            { label: "No", value: "no", next: true },
            { label: "Not sure", value: "unsure", verdict: "de-undecided-persecution" }
          ]
        },
        {
          id: "de-section5",
          /* Trace: germany.html, descent section: Section 5 StAG grants
             acquisition by declaration to persons born after May 23, 1949
             (and their descendants) affected by historical gender
             discrimination, including the three categories below.
             Declarations must reach the authority by August 19, 2031. */
          question: "Does any link in your line match one of these three patterns?",
          help: "The patterns: a child born in wedlock before January 1, 1975 to a German mother and a foreign father; a child born out of wedlock before July 1, 1993 to a German father and a foreign mother; a German mother who lost her German status by marrying a foreigner before her child was born.",
          options: [
            { label: "Yes, the child born in wedlock before 1975 to a German mother", value: "wedlock", verdict: "de-holds-s5" },
            { label: "Yes, the child born out of wedlock before 1993 to a German father", value: "oow", verdict: "de-holds-s5" },
            { label: "Yes, the German mother who lost her status by marrying a foreigner", value: "marriage", verdict: "de-holds-s5" },
            { label: "No, none of them", value: "no", next: true },
            { label: "Not sure", value: "unsure", verdict: "de-undecided-s5" }
          ]
        },
        {
          id: "de-natbreak",
          /* Trace: germany.html, traps section: prior to June 2024,
             voluntary foreign naturalization without a retention permit
             normally forfeited German nationality, so an ancestor who
             naturalized abroad before the next child's birth did not pass
             citizenship on under ordinary descent. */
          question: "Did your German ancestor, or any later person in the line, voluntarily take another citizenship before the next generation in the line was born, at a time before June 2024 and without a German retention permit?",
          options: [
            { label: "Yes", value: "yes",
              verdict: { type: "breaks", nodeIndex: 0,
                title: "Ordinary descent breaks at that naturalization",
                body: "<p>Before June 2024, voluntary foreign naturalization without a retention permit normally forfeited German nationality. An ancestor who naturalized abroad before the next generation was born therefore did not pass German citizenship on under ordinary descent under Section 4 StAG. The Germany guide warns that many families in this position belong under a corrective statute instead, Article 116(2), Section 15, or Section 5, so check those answers above before treating the line as closed.</p>" } },
            { label: "No", value: "no", next: true },
            { label: "Not sure", value: "unsure", verdict: "de-undecided-nat" }
          ]
        },
        {
          id: "de-s44",
          /* Trace: germany.html, descent section: under Section 4(4) StAG,
             when both parent and child were born abroad after December 31,
             1999, automatic transmission is cut off unless the birth is
             registered within one year. */
          question: "Is there a link in your line where the German parent was born outside Germany after December 31, 1999, and their child was also born outside Germany?",
          options: [
            { label: "Yes", value: "yes", next: true },
            { label: "No", value: "no", jump: "de-paternity" },
            { label: "Not sure", value: "unsure", verdict: "de-undecided-s44" }
          ]
        },
        {
          id: "de-s44reg",
          /* Trace: germany.html, traps section: allowing the twelve-month
             window to pass permanently blocks automatic descent for that
             generation unless statelessness would result. */
          question: "Was that child's birth registered with a German diplomatic mission or civil registry within one year of the birth?",
          options: [
            { label: "Yes, within one year", value: "yes", jump: "de-paternity" },
            { label: "No", value: "no",
              verdict: { type: "breaks", nodeIndex: 1,
                title: "The line breaks at that generation",
                body: "<p>Under Section 4(4) StAG, where a German parent was born outside Germany after December 31, 1999, a child born abroad does not inherit German citizenship automatically unless the birth is registered within one year. The Germany guide states that letting that window pass permanently blocks automatic descent for that generation, unless statelessness would result.</p>" } },
            { label: "The child would have been stateless without German citizenship", value: "stateless", verdict: "de-undecided-s44s" },
            { label: "Not sure", value: "unsure", verdict: "de-undecided-s44" }
          ]
        },
        {
          id: "de-paternity",
          /* Trace: germany.html, descent section: under Section 4(1) StAG,
             unmarried German fathers must complete legal paternity
             recognition under German law before the child turns
             twenty-three. Children born out of wedlock before July 1, 1993
             are a Section 5 category instead, asked about above. */
          question: "Does your line pass through a German father who was not married to the child's mother, where the child was born on or after July 1, 1993?",
          options: [
            { label: "Yes", value: "yes", next: true },
            { label: "No", value: "no", verdict: "de-holds-descent" },
            { label: "Not sure", value: "unsure", verdict: "de-undecided-pat" }
          ]
        },
        {
          id: "de-patrec",
          question: "Was legal paternity recognition under German law completed before that child turned 23?",
          options: [
            { label: "Yes", value: "yes", verdict: "de-holds-descent" },
            { label: "No", value: "no",
              verdict: { type: "breaks", nodeIndex: 1,
                title: "The line breaks at that link",
                body: "<p>Under Section 4(1) StAG, a child of an unmarried German father acquires German nationality at birth only if legal paternity recognition under German law is completed before the child turns twenty-three. Without it, that link does not transmit citizenship by ordinary descent.</p>" } },
            { label: "Not sure", value: "unsure", verdict: "de-undecided-pat" }
          ]
        }
      ];
    },
    verdicts: {
      "de-holds-116": {
        type: "holds",
        title: "Your line points to restoration under Article 116(2)",
        body: "<p>Article 116(2) of the Basic Law restores citizenship to victims formally deprived of German nationality on political, racial, or religious grounds between January 30, 1933 and May 8, 1945, and to their descendants. The Germany guide states this route has no expiration deadline, no language exam, and no German residency requirement.</p>"
      },
      "de-holds-15": {
        type: "holds",
        title: "Your line points to restoration under Section 15 StAG",
        body: "<p>Section 15 of the Nationality Act extends the restoration entitlement to persecuted ancestors and their descendants who lost or were excluded from German status outside the formal deprivation rolls, including refugees who naturalized abroad and women who lost status through marriage before February 26, 1955. The Germany guide states this route has no expiration deadline, no language exam, and no German residency requirement.</p>"
      },
      "de-holds-s5": {
        type: "holds",
        title: "Your line points to the Section 5 declaration",
        body: "<p>Section 5 StAG grants acquisition by declaration to persons born after May 23, 1949, and their descendants, who were excluded by the historical gender rules in that pattern. The declaration is handled for overseas applicants by the Federal Office of Administration (Bundesverwaltungsamt), and it must reach the authority by August 19, 2031. The Germany guide warns that archival retrieval can take considerable time, so this is not a deadline to approach late.</p>"
      },
      "de-holds-descent": {
        type: "holds",
        title: "Your line holds under ordinary descent",
        body: "<p>On these answers, no corrective statute is needed and no link breaks transmission: under Section 4(1) StAG, a child acquires German nationality at birth if at least one parent holds German citizenship then. A formal determination file still stands on records: German population registers, historical identity records, and birth and marriage certificates for each generation.</p>"
      },
      "de-undecided-persecution": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>Which restoration track applies turns on how the ancestor lost German status: formal deprivation between 1933 and 1945 points to Article 116(2), while loss or exclusion outside the formal rolls points to Section 15 StAG. The Germany guide's FAQ separates the two, and German population registers and historical identity records are what settle which one a family belongs under.</p>"
      },
      "de-undecided-s5": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>The Section 5 categories turn on exact facts: the parents' marital status, which parent was German, and birth dates against January 1, 1975 and July 1, 1993. Birth and marriage certificates for the generations in the line are what settle whether a link matches one of the three patterns.</p>"
      },
      "de-undecided-nat": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>Whether ordinary descent survived turns on whether any person in the line naturalized abroad before the next generation was born, and whether a retention permit was in place. Emigration and naturalization records are among the documents the Germany guide names for these files.</p>"
      },
      "de-undecided-s44": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>The Section 4(4) question turns on two birthplaces and one date: a German parent born abroad after December 31, 1999, a child also born abroad, and registration of that birth within one year. Birth records and any registration confirmation are what settle it.</p>"
      },
      "de-undecided-s44s": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>The Germany guide states that missing the Section 4(4) one-year registration window permanently blocks automatic descent for that generation unless statelessness would result. Whether the child would in fact have been stateless depends on the other citizenship rules applying to the child, which the guide does not state, so this tool does not decide that case.</p>"
      },
      "de-undecided-pat": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>For a child of an unmarried German father, Section 4(1) StAG turns on whether legal paternity recognition under German law was completed before the child turned twenty-three. The recognition record is what settles it.</p>"
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* POLAND                                                              */
  /* Sources: poland.html, "Statutory baseline", "Confirmation of Polish */
  /* citizenship by descent", "Where Polish claims commonly fail", and  */
  /* the descent FAQ. No hub exists for Poland; verdicts link the guide */
  /* and the eligibility checker.                                       */
  /* ------------------------------------------------------------------ */

  function polandChainSteps(n) {
    var steps = [];
    for (var i = 1; i <= n - 1; i++) {
      (function (i) {
        var me = genLabel(i, "your ancestor (generation 1)");
        var next = "generation " + (i + 1) + (i + 1 === n ? " (you)" : "");
        steps.push({
          id: "pl-loss-" + i,
          /* Trace: poland.html, descent section: under Article 11 of the
             1920 Act, voluntary acquisition of foreign citizenship, entry
             into foreign military service, or acceptance of foreign public
             office without Polish government consent triggered automatic
             loss of Polish nationality prior to January 19, 1951. */
          question: "Before " + next + " was born, did " + me + " do any of the following: take another citizenship voluntarily, join a foreign army, or take a foreign public office without Polish government consent?",
          options: [
            { label: "None of these", value: "none", next: true },
            { label: "Took another citizenship voluntarily", value: "nat", next: true,
              insert: [{
                id: "pl-natwhen-" + i,
                /* Trace: poland.html, FAQ "Does foreign naturalization
                   always break a Polish citizenship line?": naturalizing
                   abroad after January 19, 1951 generally did not cause
                   automatic loss under the 1951 Act; before that date it
                   triggered loss under Article 11 of the 1920 Act unless a
                   statutory exception applied. */
                question: "When did " + me + " take the other citizenship?",
                options: [
                  { label: "On or after January 19, 1951", value: "after", next: true },
                  { label: "Before January 19, 1951", value: "before", next: true,
                    insert: [polandExceptionStep(i, me)] },
                  { label: "Not sure", value: "unsure", verdict: "pl-undecided-loss" }
                ]
              }] },
            { label: "Joined a foreign army, or took a foreign public office", value: "service", next: true,
              insert: [{
                id: "pl-svcwhen-" + i,
                question: "When did that service or office happen?",
                options: [
                  { label: "Before January 19, 1951", value: "before", next: true,
                    insert: [polandExceptionStep(i, me)] },
                  /* The guide states the Article 11 loss rule for foreign
                     military service and public office for the period
                     before January 19, 1951 and does not state its
                     treatment after that date, so the tool does not
                     decide the post-1951 case. */
                  { label: "On or after January 19, 1951", value: "after", verdict: "pl-undecided-service" },
                  { label: "Not sure", value: "unsure", verdict: "pl-undecided-loss" }
                ]
              }] },
            { label: "Not sure", value: "unsure", verdict: "pl-undecided-loss" }
          ]
        });
      })(i);
    }
    steps.push({
      id: "pl-final",
      auto: function () { return "pl-holds"; }
    });
    return steps;
  }

  function polandExceptionStep(i, me) {
    /* Trace: poland.html, descent section, traps section, and FAQ:
       statutory exceptions to the pre-1951 loss rule depend on exact dates,
       most notably the Polish military conscription rule that prevented men
       subject to draft obligations from losing citizenship without military
       release; historical marriage rules governing women's nationality
       before 1951 also require date-specific statutory verification. */
    return {
      id: "pl-exc-" + i,
      question: "Did an exception of this kind apply to " + me + ": a man still subject to Polish military draft obligations who had not been released from them, or an event involving a woman's marriage before 1951?",
      options: [
        { label: "Yes, one of those applied", value: "yes", verdict: "pl-undecided-exception" },
        { label: "No, neither applied", value: "no",
          verdict: { type: "breaks", nodeIndex: i - 1,
            title: "The line breaks at generation " + i,
            body: "<p>Under Article 11 of the 1920 Citizenship Act, voluntary acquisition of foreign citizenship, entry into foreign military service, or acceptance of foreign public office without Polish government consent triggered automatic loss of Polish nationality before January 19, 1951. A loss at generation " + i + " means citizenship was never transmitted to generation " + (i + 1) + ", and the Poland guide names an unexamined event of this kind as the classic way Polish claims fail.</p>" } },
        { label: "Not sure", value: "unsure", verdict: "pl-undecided-exception" }
      ]
    };
  }

  var POLAND = {
    name: "Poland",
    guide: "poland.html",
    hub: null,
    build: function () {
      return [
        {
          id: "pl-held",
          /* Trace: poland.html, descent section: the qualifying ancestor
             must have possessed Polish citizenship on or after January 31,
             1920. Traps section: an ancestor who emigrated prior to 1920
             and never acquired citizenship under the 1920 Act's rules
             generally never held Polish nationality to pass down. */
          question: "Did your Polish ancestor hold Polish citizenship on or after January 31, 1920, when Poland's first unified citizenship act took effect?",
          help: "An ancestor who left before 1920 and never acquired citizenship under the 1920 Act's residency or treaty rules generally never held Polish citizenship.",
          options: [
            { label: "Yes", value: "yes", next: true },
            { label: "No", value: "no",
              effect: function (s) { s.nodes = [{ label: "Generation 1: your Polish ancestor" }, { label: "You" }]; },
              verdict: { type: "breaks", nodeIndex: 0,
                title: "The line never starts",
                body: "<p>The first part of the test the Poland guide states is that the qualifying ancestor possessed Polish citizenship on or after January 31, 1920. Birth within Polish borders alone does not establish it: before 1920, Polish lands were partitioned among three empires, and an ancestor who emigrated before 1920 and never acquired citizenship under the 1920 Act generally never held Polish nationality to pass down.</p>" } },
            { label: "Not sure", value: "unsure", verdict: "pl-undecided-ancestor" }
          ]
        },
        {
          id: "pl-gens",
          question: "Counting your Polish ancestor as generation 1 and yourself as the last generation, how many generations are in your line?",
          help: "A grandparent claim has 3 generations: your grandparent, your parent, and you.",
          options: [2, 3, 4, 5, 6].map(function (n) {
            return {
              label: n === 6 ? "6 or more" : String(n),
              value: String(n),
              insert: polandChainSteps(n),
              effect: function (s) {
                s.nodes = [];
                for (var i = 1; i <= n - 1; i++) {
                  s.nodes.push({ label: i === 1 ? "Generation 1: your Polish ancestor" : "Generation " + i });
                }
                s.nodes.push({ label: "You" });
              }
            };
          })
        }
      ];
    },
    verdicts: {
      /* Trace: poland.html, descent section and FAQ: no fixed generational
         ceiling; provided the ancestor held Polish citizenship under or
         after the 1920 Act and no intermediate generation lost citizenship
         before the next descendant's birth, a voivode can confirm
         citizenship under Article 55 of the 2009 Act. */
      "pl-holds": {
        type: "holds",
        title: "Your line holds",
        body: "<p>On these answers, your ancestor held Polish citizenship on or after January 31, 1920, and no generation lost it before passing it on: no pre-1951 loss event under Article 11 of the 1920 Act, and any later naturalization falls under the 1951 Act, under which naturalizing abroad generally did not cause automatic loss. Polish law sets no generational ceiling, so the route this points to is administrative confirmation of Polish citizenship by a provincial governor (voivode) under Article 55 of the 2009 Citizenship Act, proved with archival records and civil certificates for each link.</p>"
      },
      "pl-undecided-ancestor": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>The whole claim turns on whether the ancestor held Polish citizenship on or after January 31, 1920. Poland has no single historical registry of interwar citizens, so the answer sits in archival records: population registers, old Polish passports, military booklets, or interwar residence records of the kind the Poland guide lists.</p>"
      },
      "pl-undecided-loss": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>Whether this link holds turns on whether a loss event happened before the next generation's birth, and on its date against January 19, 1951. Foreign naturalization files, or official certifications that no naturalization occurred, are among the records the Poland guide names for settling exactly this question.</p>"
      },
      "pl-undecided-exception": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>The pre-1951 loss rule in Article 11 of the 1920 Act has statutory exceptions that turn on exact dates, most notably the military conscription rule for men subject to draft obligations, and the historical marriage rules for women before 1951 require date-specific statutory verification. The Poland guide flags both, so this tool does not decide a link where one of them may apply.</p>"
      },
      "pl-undecided-service": {
        type: "undecided",
        title: "Cannot be decided from these answers",
        body: "<p>The Poland guide states the Article 11 loss rule for foreign military service and foreign public office for the period before January 19, 1951. It does not state how those events were treated under the 1951 Act, so this tool does not decide a post-1951 service or office link.</p>"
      }
    }
  };

  var COUNTRIES = { italy: ITALY, ireland: IRELAND, germany: GERMANY, poland: POLAND };

  /* ------------------------------------------------------------------ */
  /* Runner                                                              */
  /* ------------------------------------------------------------------ */

  var els = {};
  var state = null;

  function el(id) { return document.getElementById(id); }

  function reset(countryKey) {
    state = {
      country: COUNTRIES[countryKey],
      steps: COUNTRIES[countryKey].build(),
      idx: 0,
      flags: {},
      nodes: COUNTRIES[countryKey].initialNodes || null,
      history: []
    };
    render();
  }

  function renderChain() {
    var wrap = els.chainWrap;
    if (!state.nodes) { wrap.hidden = true; wrap.innerHTML = ""; return; }
    var html = "<h3 class=\"tracer-chain-title\">Your line</h3><ol class=\"tracer-chain\">";
    state.nodes.forEach(function (node, i) {
      html += "<li class=\"tracer-node" + (node.state ? " tracer-node-" + node.state : "") + "\">" + node.label + "</li>";
      if (i < state.nodes.length - 1) { html += "<li class=\"tracer-link\" aria-hidden=\"true\"></li>"; }
    });
    html += "</ol>";
    wrap.innerHTML = html;
    wrap.hidden = false;
  }

  function render() {
    renderChain();
    var step = state.steps[state.idx];
    if (!step) { return; }
    if (step.auto) {
      showVerdict(resolveVerdict(step.auto(state)));
      return;
    }
    els.verdict.hidden = true;
    els.stepBox.hidden = false;
    els.question.textContent = step.question;
    els.help.textContent = step.help || "";
    els.help.hidden = !step.help;
    var html = "";
    step.options.forEach(function (opt, i) {
      html += "<label class=\"tracer-option\"><input type=\"radio\" name=\"tracer-answer\" value=\"" + i + "\"> <span>" + opt.label + "</span></label>";
    });
    els.options.innerHTML = html;
    els.continueBtn.disabled = false;
    els.error.hidden = true;
  }

  function resolveVerdict(v) {
    if (typeof v === "string") { return state.country.verdicts[v]; }
    return v;
  }

  function showVerdict(verdict) {
    if (!verdict) { return; }
    if (state.nodes) {
      state.nodes.forEach(function (node) { node.state = "ok"; });
      if (verdict.type === "breaks" && typeof verdict.nodeIndex === "number" && state.nodes[verdict.nodeIndex]) {
        state.nodes[verdict.nodeIndex].state = "break";
        for (var i = verdict.nodeIndex + 1; i < state.nodes.length; i++) { state.nodes[i].state = "cut"; }
      }
      renderChain();
    }
    els.stepBox.hidden = true;
    var box = els.verdict;
    box.className = "tracer-verdict tracer-verdict-" + verdict.type;
    var heading = verdict.type === "holds" ? "Result: the line holds"
      : verdict.type === "breaks" ? "Result: the line breaks" : "Result: cannot be decided";
    var html = "<p class=\"tracer-verdict-kind\">" + heading + "</p><h3>" + verdict.title + "</h3>" + verdict.body;
    html += "<ul class=\"tracer-verdict-links\">";
    links(state.country.guide, state.country.hub).forEach(function (l) {
      html += "<li><a href=\"" + l.href + "\">" + l.label + "</a></li>";
    });
    html += "</ul>";
    html += "<p><button type=\"button\" class=\"tracer-button\" id=\"tracer-restart\">Start again</button></p>";
    box.innerHTML = html;
    box.hidden = false;
    var restart = el("tracer-restart");
    if (restart) { restart.addEventListener("click", function () { reset(currentCountryKey()); }); }
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function currentCountryKey() {
    return els.country.value;
  }

  function onContinue() {
    var checked = els.options.querySelector("input[name=\"tracer-answer\"]:checked");
    if (!checked) { els.error.hidden = false; return; }
    var step = state.steps[state.idx];
    var opt = step.options[parseInt(checked.value, 10)];
    if (opt.effect) { opt.effect(state); }
    if (opt.verdict) {
      showVerdict(resolveVerdict(typeof opt.verdict === "function" ? opt.verdict(state) : opt.verdict));
      return;
    }
    if (opt.insert) {
      var insertSteps = typeof opt.insert === "function" ? opt.insert(state) : opt.insert;
      state.steps.splice.apply(state.steps, [state.idx + 1, 0].concat(insertSteps));
    }
    if (opt.jump) {
      var target = -1;
      state.steps.forEach(function (s, i) { if (s.id === opt.jump) { target = i; } });
      state.idx = target >= 0 ? target : state.idx + 1;
    } else {
      state.idx += 1;
    }
    render();
  }

  function init() {
    els.country = el("tracer-country");
    els.chainWrap = el("tracer-chain-wrap");
    els.stepBox = el("tracer-step");
    els.question = el("tracer-question");
    els.help = el("tracer-help");
    els.options = el("tracer-options");
    els.continueBtn = el("tracer-continue");
    els.error = el("tracer-error");
    els.verdict = el("tracer-verdict");
    if (!els.country) { return; }
    els.country.addEventListener("change", function () {
      if (els.country.value) { reset(els.country.value); }
    });
    els.continueBtn.addEventListener("click", onContinue);
    if (els.country.value) { reset(els.country.value); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
