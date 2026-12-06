/* Second Citizenship Help — law-change alerts signup.
 *
 * Enhances any form[data-alerts-form] (citizenship-law-changes.html,
 * eligibility-checker.html): submits to the same Formspree endpoint
 * as the inquiry form via fetch and confirms inline, without leaving
 * the page. The form itself is a plain HTML POST to Formspree, so
 * with JavaScript off — or if the fetch fails — the submission still
 * goes through and Formspree shows its own confirmation page.
 */
(function () {
  "use strict";

  var FORMSPREE_ENDPOINT = "https://formspree.io/f/mbgyjgje";
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function initAlertsForm(form) {
    var status = form.querySelector("[data-alerts-status]");
    var email = form.querySelector('input[name="email"]');
    var submitBtn = form.querySelector('button[type="submit"]');

    function showStatus(text) {
      if (status) {
        status.textContent = text;
        status.hidden = false;
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!email || !EMAIL_PATTERN.test(email.value.trim())) {
        showStatus("Please enter a valid email address.");
        if (email) {
          email.focus();
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
      }

      fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Accept": "application/json"
        },
        body: new FormData(form)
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
          form.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
          }
          showStatus("You are signed up. We will email you when a tracked citizenship law changes.");
        })
        .catch(function () {
          /* Graceful fallback: a plain POST, after which Formspree
           * shows its own confirmation page. */
          if (submitBtn) {
            submitBtn.disabled = false;
          }
          form.submit();
        });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var forms = document.querySelectorAll("form[data-alerts-form]");
    for (var i = 0; i < forms.length; i++) {
      initAlertsForm(forms[i]);
    }
  });
})();
