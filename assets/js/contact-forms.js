(function () {
  "use strict";

  var recipient = "contact@ruddernation.com";

  document.querySelectorAll("[data-mailto-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      var subject = form.getAttribute("data-mailto-subject") || "Website message";
      var lines = [];
      new FormData(form).forEach(function (value, key) {
        lines.push(key + ": " + String(value).trim());
      });

      var mailto = "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n\n"));

      window.location.href = mailto;
    });
  });
}());
