/* Second Citizenship Help - Shared Front-End Inquiry Form Logic */
/* Front-end validation and conditional modules only. No network calls. */

(function () {
  "use strict";

  var FORMSPREE_ENDPOINT = "https://formspree.io/f/mbgyjgje";

  var COUNTRY_ROUTES = {
    Australia: ["Descent", "Reacquisition", "Residency"],
    Italy: ["Descent", "Marriage", "Residency", "Investment"],
    Poland: ["Descent", "Marriage", "Residency"],
    Germany: ["Descent", "Marriage", "Residency"],
    Spain: ["Descent", "Marriage", "Residency"],
    Ireland: ["Descent", "Marriage", "Residency"],
    France: ["Descent", "Marriage", "Residency"],
    Greece: ["Descent", "Marriage", "Residency", "Investment"],
    Portugal: ["Descent", "Marriage", "Residency", "Investment"],
    Hungary: ["Descent", "Residency"],
    Croatia: ["Descent", "Marriage", "Residency"],
    Romania: ["Descent", "Residency"],
    Lithuania: ["Descent", "Residency"],
    Austria: ["Descent", "Residency"],
    Czechia: ["Descent", "Residency"],
    Slovakia: ["Descent", "Residency"],
    Latvia: ["Descent", "Residency"],
    Estonia: ["Descent", "Residency"],
    Bulgaria: ["Descent", "Residency"],
    Serbia: ["Descent", "Marriage", "Residency"],
    "Bosnia and Herzegovina": ["Descent", "Residency"],
    Montenegro: ["Descent", "Residency"],
    "North Macedonia": ["Descent", "Residency"],
    Albania: ["Descent", "Residency"],
    Cyprus: ["Descent", "Residency", "Investment"],
    Malta: ["Descent", "Residency"],
    Israel: ["Law of Return", "Marriage", "Residency"],
    Mexico: ["Descent", "Marriage", "Residency"],
    Brazil: ["Marriage", "Residency", "Investment"],
    Philippines: ["Reacquisition", "Residency"],
    Argentina: ["Descent", "Residency"],
    Chile: ["Descent", "Residency"],
    Ecuador: ["Descent", "Marriage", "Residency"],
    "Dominican Republic": ["Descent", "Residency"],
    Peru: ["Descent", "Residency"],
    Colombia: ["Descent", "Residency"],
    "United Arab Emirates": ["Residency"],
    "South Korea": ["Descent", "Residency", "Investment"],
    Thailand: ["Descent", "Marriage"],
    Taiwan: ["Descent", "Marriage"],
    "Sri Lanka": ["Descent", "Reacquisition", "Residency"],
    India: ["OCI Status"],
    Canada: ["Descent"],
    Jamaica: ["Descent", "Marriage"],
    "Trinidad and Tobago": ["Descent"],
    Ukraine: ["Descent"],
    Moldova: ["Descent"],
    Armenia: ["Descent"],
    Vietnam: ["Descent", "Residency", "Investment"],
    Uruguay: ["Descent", "Residency"],
    Venezuela: ["Descent", "Reacquisition"],
    "Costa Rica": ["Descent", "Residency"],
    Slovenia: ["Descent"],
    Kosovo: ["Descent"],
    Kyrgyzstan: ["Descent"],
    Belgium: ["Descent"],
    Denmark: ["Descent"],
    Finland: ["Descent"],
    Norway: ["Descent"],
    Sweden: ["Descent"],
    Switzerland: ["Descent", "Marriage"],
    Bolivia: ["Descent"],
    Guatemala: ["Descent"],
    Honduras: ["Descent"],
    Paraguay: ["Descent", "Residency", "Investment"],
    Morocco: ["Descent"],
    Egypt: ["Descent", "Marriage"],
    Tunisia: ["Descent"],
    "South Africa": ["Descent", "Residency"],
    Turkey: ["Descent", "Investment"],
    "Antigua and Barbuda": ["Investment"],
    Dominica: ["Investment"],
    Grenada: ["Investment"],
    "St. Kitts and Nevis": ["Descent", "Investment"],
    "El Salvador": ["Investment"],
    Panama: ["Residency"],
    Bahamas: ["Residency"],
    Barbados: ["Residency"],
    Belize: ["Residency"],
    Monaco: ["Residency"],
    Bahrain: ["Residency"],
    "Saudi Arabia": ["Residency"],
    "Hong Kong": ["Residency"],
    Indonesia: ["Residency"],
    Singapore: ["Residency"],
    "United Kingdom": ["Descent"],
    Netherlands: ["Descent"],
    Luxembourg: ["Descent"],
    Nicaragua: ["Descent", "Residency"],
    "New Zealand": ["Descent", "Residency"]
  };

  var CBI_COUNTRIES = [
    "Turkey",
    "Antigua and Barbuda",
    "Dominica",
    "Grenada",
    "St. Kitts and Nevis",
    "El Salvador"
  ];

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function buildDescentModule(prefix) {
    var wrapper = document.createElement("div");
    wrapper.className = "route-module";
    wrapper.setAttribute("data-route-module", "Descent");
    wrapper.hidden = true;

    wrapper.innerHTML =
      '<h3 class="route-module-heading">Descent route details</h3>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-descent-ancestor">Which ancestor connects you to this country? <span class="req-mark">*</span></label>' +
      '  <select id="' + prefix + '-descent-ancestor" name="descent_ancestor">' +
      '    <option value="">Select an ancestor</option>' +
      '    <option value="Parent">Parent</option>' +
      '    <option value="Grandparent">Grandparent</option>' +
      '    <option value="Great-grandparent">Great-grandparent</option>' +
      '    <option value="Great-great-grandparent or earlier">Great-great-grandparent or earlier</option>' +
      '    <option value="Not sure">Not sure</option>' +
      '  </select>' +
      '</div>' +
      '<fieldset class="form-group">' +
      '  <legend>That ancestor was born in the target country</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-born-yes" name="ancestor_born_in_country" value="Yes"><label for="' + prefix + '-born-yes">Yes</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-born-no" name="ancestor_born_in_country" value="No"><label for="' + prefix + '-born-no">No</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-born-ns" name="ancestor_born_in_country" value="Not sure"><label for="' + prefix + '-born-ns">Not sure</label></div>' +
      '  </div>' +
      '</fieldset>' +
      '<fieldset class="form-group">' +
      '  <legend>Did that ancestor become a citizen of another country before the next person in your line was born?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-nat-yes" name="ancestor_naturalized_before_birth" value="Yes"><label for="' + prefix + '-nat-yes">Yes</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-nat-no" name="ancestor_naturalized_before_birth" value="No"><label for="' + prefix + '-nat-no">No</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-nat-ns" name="ancestor_naturalized_before_birth" value="Not sure"><label for="' + prefix + '-nat-ns">Not sure</label></div>' +
      '  </div>' +
      '</fieldset>' +
      '<fieldset class="form-group">' +
      '  <legend>Which documents do you already have?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-anc-birth" name="documents_held" value="Ancestor\'s birth record"><label for="' + prefix + '-doc-anc-birth">Ancestor\'s birth record</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-anc-mar" name="documents_held" value="Ancestor\'s marriage record"><label for="' + prefix + '-doc-anc-mar">Ancestor\'s marriage record</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-anc-nat" name="documents_held" value="Ancestor\'s naturalization records, or proof they never naturalized"><label for="' + prefix + '-doc-anc-nat">Ancestor\'s naturalization records, or proof they never naturalized</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-gen-birth" name="documents_held" value="Birth records for each generation down to me"><label for="' + prefix + '-doc-gen-birth">Birth records for each generation down to me</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-own-birth" name="documents_held" value="My own birth certificate"><label for="' + prefix + '-doc-own-birth">My own birth certificate</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-none" name="documents_held" value="None yet"><label for="' + prefix + '-doc-none">None yet</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-ns" name="documents_held" value="Not sure"><label for="' + prefix + '-doc-ns">Not sure</label></div>' +
      '  </div>' +
      '</fieldset>' +
      '<fieldset class="form-group">' +
      '  <legend>Has anyone in your family already been recognized as a citizen of this country?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-fam-yes" name="family_already_recognized" value="Yes"><label for="' + prefix + '-fam-yes">Yes</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-fam-no" name="family_already_recognized" value="No"><label for="' + prefix + '-fam-no">No</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-fam-ns" name="family_already_recognized" value="Not sure"><label for="' + prefix + '-fam-ns">Not sure</label></div>' +
      '  </div>' +
      '</fieldset>' +
      '<fieldset class="form-group">' +
      '  <legend>Did you start any application or court case before today?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-prior-yes" name="prior_application_started" value="Yes"><label for="' + prefix + '-prior-yes">Yes</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-prior-no" name="prior_application_started" value="No"><label for="' + prefix + '-prior-no">No</label></div>' +
      '  </div>' +
      '</fieldset>';

    return wrapper;
  }

  function buildMarriageModule(prefix) {
    var wrapper = document.createElement("div");
    wrapper.className = "route-module";
    wrapper.setAttribute("data-route-module", "Marriage");
    wrapper.hidden = true;

    wrapper.innerHTML =
      '<h3 class="route-module-heading">Marriage route details</h3>' +
      '<fieldset class="form-group">' +
      '  <legend>Your spouse is a citizen of the target country</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-sp-yes" name="spouse_citizen" value="Yes"><label for="' + prefix + '-sp-yes">Yes</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-sp-eng" name="spouse_citizen" value="Not yet, we are engaged"><label for="' + prefix + '-sp-eng">Not yet, we are engaged</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-sp-no" name="spouse_citizen" value="No"><label for="' + prefix + '-sp-no">No</label></div>' +
      '  </div>' +
      '</fieldset>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-mar-len">How long have you been married?</label>' +
      '  <select id="' + prefix + '-mar-len" name="marriage_length">' +
      '    <option value="">Select duration</option>' +
      '    <option value="Under 1 year">Under 1 year</option>' +
      '    <option value="1–3 years">1–3 years</option>' +
      '    <option value="Over 3 years">Over 3 years</option>' +
      '    <option value="Not married yet">Not married yet</option>' +
      '  </select>' +
      '</div>' +
      '<fieldset class="form-group">' +
      '  <legend>Do you live in the target country now, or plan to?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-mar-live" name="marriage_residence_plan" value="Live there now"><label for="' + prefix + '-mar-live">Live there now</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-mar-move" name="marriage_residence_plan" value="Plan to move"><label for="' + prefix + '-mar-move">Plan to move</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-mar-else" name="marriage_residence_plan" value="Live elsewhere"><label for="' + prefix + '-mar-else">Live elsewhere</label></div>' +
      '  </div>' +
      '</fieldset>' +
      '<fieldset class="form-group">' +
      '  <legend>Do you have your marriage certificate and your spouse\'s birth record?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-mar-both" name="marriage_records" value="Yes, both"><label for="' + prefix + '-mar-both">Yes, both</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-mar-one" name="marriage_records" value="One of them"><label for="' + prefix + '-mar-one">One of them</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-mar-none" name="marriage_records" value="Neither yet"><label for="' + prefix + '-mar-none">Neither yet</label></div>' +
      '  </div>' +
      '</fieldset>';

    return wrapper;
  }

  function buildInvestmentModule(prefix) {
    var wrapper = document.createElement("div");
    wrapper.className = "route-module";
    wrapper.setAttribute("data-route-module", "Investment");
    wrapper.hidden = true;

    wrapper.innerHTML =
      '<h3 class="route-module-heading">Investment route details</h3>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-invest-amount">Amount you could invest</label>' +
      '  <select id="' + prefix + '-invest-amount" name="investment_amount">' +
      '    <option value="">Select a range</option>' +
      '    <option value="Under $100k">Under $100k</option>' +
      '    <option value="$100–250k">$100–250k</option>' +
      '    <option value="$250–500k">$250–500k</option>' +
      '    <option value="$500k–1M">$500k–1M</option>' +
      '    <option value="Over $1M">Over $1M</option>' +
      '  </select>' +
      '</div>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-invest-form">Preferred form</label>' +
      '  <select id="' + prefix + '-invest-form" name="investment_form">' +
      '    <option value="">Select an option</option>' +
      '    <option value="Property">Property</option>' +
      '    <option value="Fund or business">Fund or business</option>' +
      '    <option value="Government contribution">Government contribution</option>' +
      '    <option value="No preference">No preference</option>' +
      '  </select>' +
      '</div>' +
      '<fieldset class="form-group">' +
      '  <legend>Is citizenship the goal, or residency?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-invest-goal-cit" name="investment_goal" value="Citizenship"><label for="' + prefix + '-invest-goal-cit">Citizenship</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-invest-goal-res" name="investment_goal" value="Residency is enough"><label for="' + prefix + '-invest-goal-res">Residency is enough</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-invest-goal-either" name="investment_goal" value="Either"><label for="' + prefix + '-invest-goal-either">Either</label></div>' +
      '  </div>' +
      '</fieldset>';

    return wrapper;
  }

  function buildLawOfReturnModule(prefix) {
    var wrapper = document.createElement("div");
    wrapper.className = "route-module";
    wrapper.setAttribute("data-route-module", "Law of Return");
    wrapper.hidden = true;

    wrapper.innerHTML =
      '<h3 class="route-module-heading">Law of Return route details</h3>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-lor-connection">Your connection under the Law of Return <span class="req-mark">*</span></label>' +
      '  <select id="' + prefix + '-lor-connection" name="law_of_return_connection">' +
      '    <option value="">Select your connection</option>' +
      '    <option value="I am Jewish">I am Jewish</option>' +
      '    <option value="My parent is or was Jewish">My parent is or was Jewish</option>' +
      '    <option value="My grandparent is or was Jewish">My grandparent is or was Jewish</option>' +
      '    <option value="My spouse is Jewish">My spouse is Jewish</option>' +
      '    <option value="Not sure">Not sure</option>' +
      '  </select>' +
      '</div>' +
      '<fieldset class="form-group">' +
      '  <legend>Which documents do you already have?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-jewish-proof" name="lor_documents_held" value="Proof of Jewish status or ancestry records"><label for="' + prefix + '-doc-jewish-proof">Proof of Jewish status or ancestry records</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-lor-gen-birth" name="lor_documents_held" value="Birth records for each generation down to me"><label for="' + prefix + '-doc-lor-gen-birth">Birth records for each generation down to me</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-lor-mar" name="lor_documents_held" value="Marriage records"><label for="' + prefix + '-doc-lor-mar">Marriage records</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-lor-own-birth" name="lor_documents_held" value="My own birth certificate"><label for="' + prefix + '-doc-lor-own-birth">My own birth certificate</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-lor-none" name="lor_documents_held" value="None yet"><label for="' + prefix + '-doc-lor-none">None yet</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-doc-lor-ns" name="lor_documents_held" value="Not sure"><label for="' + prefix + '-doc-lor-ns">Not sure</label></div>' +
      '  </div>' +
      '</fieldset>' +
      '<fieldset class="form-group">' +
      '  <legend>Has anyone in your family already immigrated to Israel under the Law of Return?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-fam-lor-yes" name="family_already_immigrated_lor" value="Yes"><label for="' + prefix + '-fam-lor-yes">Yes</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-fam-lor-no" name="family_already_immigrated_lor" value="No"><label for="' + prefix + '-fam-lor-no">No</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-fam-lor-ns" name="family_already_immigrated_lor" value="Not sure"><label for="' + prefix + '-fam-lor-ns">Not sure</label></div>' +
      '  </div>' +
      '</fieldset>' +
      '<fieldset class="form-group">' +
      '  <legend>Did you start any application or process before today?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-lor-prior-yes" name="prior_application_started" value="Yes"><label for="' + prefix + '-lor-prior-yes">Yes</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-lor-prior-no" name="prior_application_started" value="No"><label for="' + prefix + '-lor-prior-no">No</label></div>' +
      '  </div>' +
      '</fieldset>';

    return wrapper;
  }

  function buildResidencyModule(prefix) {
    var wrapper = document.createElement("div");
    wrapper.className = "route-module";
    wrapper.setAttribute("data-route-module", "Residency");
    wrapper.hidden = true;

    wrapper.innerHTML =
      '<h3 class="route-module-heading">Residency route details</h3>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-res-purpose">What is the residency for? <span class="req-mark">*</span></label>' +
      '  <select id="' + prefix + '-res-purpose" name="residency_purpose">' +
      '    <option value="">Select a purpose</option>' +
      '    <option value="Retirement">Retirement</option>' +
      '    <option value="Remote work (digital nomad)">Remote work (digital nomad)</option>' +
      '    <option value="Employment">Employment</option>' +
      '    <option value="Joining family">Joining family</option>' +
      '    <option value="Study">Study</option>' +
      '    <option value="Other">Other</option>' +
      '  </select>' +
      '</div>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-res-income">Monthly income or savings you can document</label>' +
      '  <select id="' + prefix + '-res-income" name="residency_income">' +
      '    <option value="">Select a range</option>' +
      '    <option value="Under $1,500/mo">Under $1,500/mo</option>' +
      '    <option value="$1,500–3,000">$1,500–3,000</option>' +
      '    <option value="$3,000–5,000">$3,000–5,000</option>' +
      '    <option value="Over $5,000">Over $5,000</option>' +
      '    <option value="Prefer not to say">Prefer not to say</option>' +
      '  </select>' +
      '</div>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-res-when">When do you want to move?</label>' +
      '  <select id="' + prefix + '-res-when" name="residency_move_timing">' +
      '    <option value="">Select a timeframe</option>' +
      '    <option value="Within 3 months">Within 3 months</option>' +
      '    <option value="3–12 months">3–12 months</option>' +
      '    <option value="Over a year out">Over a year out</option>' +
      '    <option value="Not sure">Not sure</option>' +
      '  </select>' +
      '</div>' +
      '<fieldset class="form-group">' +
      '  <legend>Who is moving?</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-who-me" name="residency_who" value="Just me"><label for="' + prefix + '-who-me">Just me</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-who-part" name="residency_who" value="Me and a partner"><label for="' + prefix + '-who-part">Me and a partner</label></div>' +
      '    <div class="choice-item"><input type="radio" id="' + prefix + '-who-fam" name="residency_who" value="Family with children"><label for="' + prefix + '-who-fam">Family with children</label></div>' +
      '  </div>' +
      '</fieldset>';

    return wrapper;
  }

  function buildOciStatusModule(prefix) {
    var wrapper = document.createElement("div");
    wrapper.className = "route-module";
    wrapper.setAttribute("data-route-module", "OCI Status");
    wrapper.hidden = true;

    wrapper.innerHTML =
      '<h3 class="route-module-heading">OCI status route details</h3>' +
      '<p class="inquiry-intro">OCI is a lifelong visa status. It is not Indian citizenship, and India does not permit dual citizenship.</p>' +
      '<div class="form-field">' +
      '  <label for="' + prefix + '-oci-basis">Basis of eligibility <span class="req-mark">*</span></label>' +
      '  <select id="' + prefix + '-oci-basis" name="oci_eligibility_basis">' +
      '    <option value="">Select basis of eligibility</option>' +
      '    <option value="Former Indian citizen">Former Indian citizen</option>' +
      '    <option value="Spouse of an Indian citizen or OCI cardholder">Spouse of an Indian citizen or OCI cardholder</option>' +
      '    <option value="Child, grandchild, or great-grandchild of an Indian citizen">Child, grandchild, or great-grandchild of an Indian citizen</option>' +
      '    <option value="Other or not sure">Other or not sure</option>' +
      '  </select>' +
      '</div>' +
      '<fieldset class="form-group">' +
      '  <legend>Indian documents already held</legend>' +
      '  <div class="choice-list">' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-oci-doc-passport" name="oci_documents_held" value="A prior Indian passport (mine or my ancestor\'s)"><label for="' + prefix + '-oci-doc-passport">A prior Indian passport (mine or my ancestor\'s)</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-oci-doc-certs" name="oci_documents_held" value="Indian birth or marriage certificates"><label for="' + prefix + '-oci-doc-certs">Indian birth or marriage certificates</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-oci-doc-surrender" name="oci_documents_held" value="A surrender or renunciation certificate"><label for="' + prefix + '-oci-doc-surrender">A surrender or renunciation certificate</label></div>' +
      '    <div class="choice-item"><input type="checkbox" id="' + prefix + '-oci-doc-none" name="oci_documents_held" value="None of these yet"><label for="' + prefix + '-oci-doc-none">None of these yet</label></div>' +
      '  </div>' +
      '</fieldset>';

    return wrapper;
  }

  function setInputsDisabled(container, disabled) {
    var controls = container.querySelectorAll("input, select, textarea");
    for (var i = 0; i < controls.length; i++) {
      controls[i].disabled = disabled;
    }
  }

  function initInquiryForm(form) {
    var countrySelect = form.querySelector('select[name="target_country"]');
    var routeSelect = form.querySelector('select[name="route"]');
    var modulesHost = form.querySelector("[data-route-modules]");
    var consentBox = form.querySelector('input[name="consent"]');
    var submitBtn = form.querySelector('button[type="submit"]');
    var notesField = form.querySelector('textarea[name="notes"]');
    var notesCounter = form.querySelector("[data-notes-count]");
    var statusHint = form.querySelector("[data-form-hint]");
    var confirmationPanel = form.parentNode.querySelector("[data-confirmation-panel]");
    var confirmationText = confirmationPanel ? confirmationPanel.querySelector("[data-confirmation-text]") : null;
    var resetBtn = confirmationPanel ? confirmationPanel.querySelector("[data-reset-form]") : null;
    var prefix = form.getAttribute("data-form-prefix") || "inq";

    if (!countrySelect || !routeSelect || !consentBox || !submitBtn) {
      return;
    }

    function ensureModule(routeName, builderFn) {
      if (!modulesHost) {
        return null;
      }
      var existing = modulesHost.querySelector('[data-route-module="' + routeName + '"]');
      if (!existing) {
        existing = builderFn(prefix);
        modulesHost.appendChild(existing);
        bindChangeListeners(existing);
      }
      return existing;
    }

    function ensureModulesForCountry(country) {
      if (!modulesHost) {
        return;
      }
      var allowed = COUNTRY_ROUTES[country] || [];
      if (allowed.indexOf("Descent") !== -1 || allowed.indexOf("Reacquisition") !== -1) {
        var descMod = ensureModule("Descent", buildDescentModule);
        if (descMod) {
          var descHeading = descMod.querySelector(".route-module-heading");
          if (descHeading) {
            descHeading.textContent =
              country === "Philippines"
                ? "Reacquisition route details"
                : "Descent route details";
          }
        }
      }
      if (allowed.indexOf("Marriage") !== -1) {
        ensureModule("Marriage", buildMarriageModule);
      }
      if (allowed.indexOf("Residency") !== -1) {
        ensureModule("Residency", buildResidencyModule);
      }
      if (allowed.indexOf("Investment") !== -1) {
        var invMod = ensureModule("Investment", buildInvestmentModule);
        if (invMod) {
          var isCbi = CBI_COUNTRIES.indexOf(country) !== -1;
          var invHeading = invMod.querySelector(".route-module-heading");
          if (invHeading) {
            if (isCbi) {
              invHeading.textContent = "Citizenship by investment route details";
            } else if (
              country === "Cyprus" ||
              country === "Brazil" ||
              country === "South Korea" ||
              country === "Paraguay" ||
              country === "Vietnam"
            ) {
              invHeading.textContent = "Investment route details (residency by investment only)";
            } else {
              invHeading.textContent = "Investment route details";
            }
          }
          var cbiNote = invMod.querySelector("[data-cbi-note]");
          if (isCbi) {
            if (!cbiNote) {
              cbiNote = document.createElement("p");
              cbiNote.className = "inquiry-intro";
              cbiNote.setAttribute("data-cbi-note", "");
              cbiNote.textContent =
                "This investment route leads to citizenship, subject to the program's own due diligence and government approval.";
              if (invHeading && invHeading.parentNode === invMod) {
                invMod.insertBefore(cbiNote, invHeading.nextSibling);
              } else {
                invMod.insertBefore(cbiNote, invMod.firstChild);
              }
            }
            cbiNote.hidden = false;
          } else if (cbiNote) {
            cbiNote.hidden = true;
          }
        }
      }
      if (allowed.indexOf("Law of Return") !== -1) {
        ensureModule("Law of Return", buildLawOfReturnModule);
      }
      if (allowed.indexOf("OCI Status") !== -1) {
        ensureModule("OCI Status", buildOciStatusModule);
      }
    }

    function syncRouteOptions() {
      var selectedCountry = countrySelect.value;
      var previousRoute = routeSelect.value;
      var allowed = COUNTRY_ROUTES[selectedCountry] || [];

      ensureModulesForCountry(selectedCountry);

      while (routeSelect.options.length > 1) {
        routeSelect.remove(1);
      }

      for (var i = 0; i < allowed.length; i++) {
        var opt = document.createElement("option");
        opt.value = allowed[i];
        opt.textContent = allowed[i];
        routeSelect.appendChild(opt);
      }

      if (allowed.indexOf(previousRoute) !== -1) {
        routeSelect.value = previousRoute;
      } else {
        routeSelect.value = "";
      }

      syncActiveModule();
    }

    function syncActiveModule() {
      var activeRoute = routeSelect.value;
      var effectiveModule = activeRoute === "Reacquisition" ? "Descent" : activeRoute;
      var modules = form.querySelectorAll("[data-route-module]");
      for (var i = 0; i < modules.length; i++) {
        var mod = modules[i];
        var isMatch = effectiveModule !== "" && mod.getAttribute("data-route-module") === effectiveModule;
        mod.hidden = !isMatch;
        setInputsDisabled(mod, !isMatch);
      }
    }

    function getCheckedRadio(name) {
      var radios = form.querySelectorAll('input[type="radio"][name="' + name + '"]');
      for (var i = 0; i < radios.length; i++) {
        if (!radios[i].disabled && radios[i].checked) {
          return radios[i].value;
        }
      }
      return "";
    }

    function checkFormComplete() {
      var fullName = form.querySelector('input[name="full_name"]');
      var email = form.querySelector('input[name="email"]');
      var residence = form.querySelector('input[name="country_of_residence"]');

      if (!fullName || fullName.value.trim().length < 2) {
        return false;
      }
      if (!email || !EMAIL_PATTERN.test(email.value.trim())) {
        return false;
      }
      if (!residence || residence.value.trim().length < 2) {
        return false;
      }
      if (!countrySelect.value || !COUNTRY_ROUTES[countrySelect.value]) {
        return false;
      }
      var allowedRoutes = COUNTRY_ROUTES[countrySelect.value];
      if (!routeSelect.value || allowedRoutes.indexOf(routeSelect.value) === -1) {
        return false;
      }
      if (!getCheckedRadio("timeline")) {
        return false;
      }

      if (routeSelect.value === "Descent" || routeSelect.value === "Reacquisition") {
        var ancestor = form.querySelector('select[name="descent_ancestor"]');
        if (!ancestor || ancestor.disabled || !ancestor.value) {
          return false;
        }
      }

      if (routeSelect.value === "Law of Return") {
        var lorConnection = form.querySelector('select[name="law_of_return_connection"]');
        if (!lorConnection || lorConnection.disabled || !lorConnection.value) {
          return false;
        }
      }

      if (routeSelect.value === "Residency") {
        var purpose = form.querySelector('select[name="residency_purpose"]');
        if (!purpose || purpose.disabled || !purpose.value) {
          return false;
        }
      }

      if (routeSelect.value === "OCI Status") {
        var ociBasis = form.querySelector('select[name="oci_eligibility_basis"]');
        if (!ociBasis || ociBasis.disabled || !ociBasis.value) {
          return false;
        }
      }

      if (!consentBox.checked) {
        return false;
      }

      return true;
    }

    function updateSubmitState() {
      var valid = checkFormComplete();
      submitBtn.disabled = !valid;
      if (statusHint) {
        statusHint.textContent = valid
          ? "All required fields are complete."
          : "Complete all required fields and tick the consent box to enable submission.";
      }
    }

    function updateNotesCount() {
      if (notesField && notesCounter) {
        var max = parseInt(notesField.getAttribute("maxlength"), 10) || 500;
        var remaining = max - notesField.value.length;
        notesCounter.textContent = remaining + " characters remaining.";
      }
    }

    function bindChangeListeners(root) {
      root.addEventListener("input", function () {
        updateNotesCount();
        updateSubmitState();
      });
      root.addEventListener("change", function () {
        updateSubmitState();
      });
    }

    countrySelect.addEventListener("change", function () {
      syncRouteOptions();
      updateSubmitState();
    });

    routeSelect.addEventListener("change", function () {
      syncActiveModule();
      updateSubmitState();
    });

    bindChangeListeners(form);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!checkFormComplete()) {
        updateSubmitState();
        return;
      }

      var errorEl = form.querySelector("[data-form-error]");
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = "";
      }

      var chosenCountry = countrySelect.value;
      var chosenRoute = routeSelect.value;
      var payload = {};
      var fd = new FormData(form);
      fd.forEach(function (value, key) {
        var strVal = String(value);
        if ((key === "consent" || key === "marketing_opt_in") && strVal === "on") {
          strVal = "Yes";
        }
        if (Object.prototype.hasOwnProperty.call(payload, key)) {
          payload[key] = payload[key] + ", " + strVal;
        } else {
          payload[key] = strVal;
        }
      });
      payload._page = window.location.href;
      payload._subject =
        "New inquiry — " +
        (payload.target_country || chosenCountry) +
        " / " +
        (payload.route || chosenRoute) +
        " — " +
        (payload.full_name ? payload.full_name.trim() : "");

      submitBtn.disabled = true;

      fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Request failed");
          }
          return response.json().catch(function () {
            return { ok: true };
          });
        })
        .then(function (result) {
          if (result && (result.ok === false || (Array.isArray(result.errors) && result.errors.length > 0))) {
            throw new Error("Submission rejected");
          }
          if (confirmationPanel && confirmationText) {
            confirmationText.textContent =
              "Thank you. Your inquiry has been sent to one independent firm for " +
              chosenCountry +
              " and " +
              chosenRoute +
              ". That firm replies to you directly. Second Citizenship Help does not review or decide cases.";
            form.hidden = true;
            confirmationPanel.hidden = false;
            confirmationPanel.focus();
          }
        })
        .catch(function () {
          if (!errorEl) {
            errorEl = document.createElement("p");
            errorEl.setAttribute("role", "alert");
            errorEl.setAttribute("data-form-error", "");
            errorEl.style.color = "var(--error, #9B2226)";
            errorEl.style.fontSize = "0.9rem";
            errorEl.style.fontWeight = "600";
            errorEl.style.margin = "0.7rem 0 0";
            if (statusHint && statusHint.parentNode === form) {
              form.insertBefore(errorEl, statusHint.nextSibling);
            } else if (submitBtn && submitBtn.parentNode === form) {
              form.insertBefore(errorEl, submitBtn.nextSibling);
            } else {
              form.appendChild(errorEl);
            }
          }
          errorEl.textContent = "Something went wrong sending your inquiry — please try again.";
          errorEl.hidden = false;
          submitBtn.disabled = false;
        });
    });

    if (resetBtn && confirmationPanel) {
      resetBtn.addEventListener("click", function () {
        var defaultCountry = form.getAttribute("data-default-country") || "";
        form.reset();
        if (defaultCountry) {
          countrySelect.value = defaultCountry;
        }
        syncRouteOptions();
        updateNotesCount();
        updateSubmitState();
        confirmationPanel.hidden = true;
        form.hidden = false;
      });
    }

    function slugify(value) {
      return String(value)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }

    /* Eligibility-checker prefill. The checker's result link carries
     * the visitor's own context as query parameters:
     *   ?from=checker&country=<slug>&route=<form route value>
     *   &route_label=<checker route label>&outcome=<open|depends|closed>
     *   &summary=<compact Q&A summary>
     * When present, pre-select the country and route, pre-fill the
     * notes field with the checker result (the visitor can edit or
     * delete it before submitting), and add hidden fields so the
     * context reaches the submission even if the notes are cleared.
     * With no checker parameters this is a no-op: form behavior is
     * exactly the pre-existing behavior. */
    function applyCheckerPrefill() {
      var params;
      try {
        params = new URLSearchParams(window.location.search);
      } catch (e) {
        return;
      }
      if (params.get("from") !== "checker") {
        return;
      }
      var outcome = params.get("outcome") || "";
      var summary = params.get("summary") || "";
      var routeLabel = params.get("route_label") || "";
      var routeParam = params.get("route") || "";
      if (!outcome && !summary) {
        return;
      }

      var countrySlug = params.get("country") || "";
      if (countrySlug) {
        for (var i = 0; i < countrySelect.options.length; i++) {
          var optValue = countrySelect.options[i].value;
          if (optValue && slugify(optValue) === countrySlug) {
            if (countrySelect.value !== optValue) {
              countrySelect.value = optValue;
              syncRouteOptions();
            }
            break;
          }
        }
      }

      if (routeParam) {
        for (var j = 0; j < routeSelect.options.length; j++) {
          if (routeSelect.options[j].value === routeParam) {
            routeSelect.value = routeParam;
            break;
          }
        }
        syncActiveModule();
      }

      if (notesField) {
        var outcomeText =
          outcome === "open"
            ? "This route looks open based on the guide"
            : outcome === "closed"
              ? "This route looks closed on these facts"
              : outcome === "depends"
                ? "It depends on facts a firm needs to check"
                : outcome;
        var line = "Eligibility checker result: " + outcomeText + ".";
        if (routeLabel) {
          line += " Route checked: " + routeLabel + ".";
        }
        if (summary) {
          line += " " + summary;
        }
        var max = parseInt(notesField.getAttribute("maxlength"), 10) || 500;
        if (line.length > max - 2) {
          line = line.slice(0, max - 2);
        }
        notesField.value = line + "\n\n";
      }

      function addHidden(name, value) {
        if (!value || form.querySelector('input[name="' + name + '"]')) {
          return;
        }
        var input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.appendChild(input);
      }
      addHidden("checker_outcome", outcome);
      addHidden("checker_route", routeLabel || routeParam);
      addHidden("checker_country", countrySelect.value);
    }

    // Initialize state on page load
    var initialCountry = form.getAttribute("data-default-country") || countrySelect.value;
    if (initialCountry) {
      countrySelect.value = initialCountry;
    }
    syncRouteOptions();
    applyCheckerPrefill();
    updateNotesCount();
    updateSubmitState();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var forms = document.querySelectorAll("form[data-inquiry-form]");
    for (var i = 0; i < forms.length; i++) {
      initInquiryForm(forms[i]);
    }
  });
})();
