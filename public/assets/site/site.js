/* Static replacements for the old WordPress features: booking, forms, search. */
(function () {
  /* ------------------------------------------------------------ settings */
  // Free access key from https://web3forms.com (enter sharon@reikimaster.ca there;
  // the key arrives by email). Messages from the contact and newsletter forms are
  // then emailed to that address.
  var WEB3FORMS_ACCESS_KEY = "746ad8cb-3adf-4b4d-a0ec-321089193a10";

  /* ------------------------------------------------------------ booking */
  var links = window.BOOKING_LINKS || {};
  document.querySelectorAll("[data-booking]").forEach(function (a) {
    var url = links[a.getAttribute("data-booking")] || links._default || a.href;
    a.href = url;
    a.addEventListener("click", function (e) {
      if (window.Calendly && Calendly.initPopupWidget) {
        e.preventDefault();
        Calendly.initPopupWidget({ url: url });
      }
    });
  });
  if (document.querySelector("[data-booking]") && !window.Calendly) {
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(css);
    var js = document.createElement("script");
    js.src = "https://assets.calendly.com/assets/external/widget.js";
    js.async = true;
    document.head.appendChild(js);
  }

  /* ------------------------------------------------------------ forms */
  function labelFor(form, field) {
    var l = field.id && form.querySelector('label[for="' + field.id + '"]');
    var t = (l && l.textContent) || field.placeholder || field.name;
    return t.replace(/\s+/g, " ").trim();
  }

  document.querySelectorAll("form[data-static-form]").forEach(function (form) {
    // honeypot against spam bots
    var hp = document.createElement("input");
    hp.type = "checkbox"; hp.name = "botcheck"; hp.tabIndex = -1;
    hp.style.display = "none"; hp.setAttribute("aria-hidden", "true");
    form.appendChild(hp);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      // Stop Elementor's own (WordPress-only) form handler from also running.
      e.stopImmediatePropagation();

      var data = { access_key: WEB3FORMS_ACCESS_KEY, botcheck: hp.checked };
      var fields = form.querySelectorAll("input[name^='form_fields'], textarea[name^='form_fields'], select[name^='form_fields']");
      var isNewsletter = fields.length === 1;
      fields.forEach(function (f) { data[labelFor(form, f)] = f.value; });
      var email = form.querySelector("input[type=email]");
      if (email) data.email = email.value;
      var subj = form.querySelector("[name='form_fields[field_9f7624b]']");
      data.subject = isNewsletter
        ? "New newsletter signup - reikimaster.ca"
        : "Website message: " + (subj ? subj.value : "Contact form");
      data.from_name = "reikimaster.ca";
      data.page = location.pathname;

      var btn = form.querySelector("button[type=submit]");
      if (btn) btn.disabled = true;
      var old = form.querySelector(".elementor-message");
      if (old) old.remove();

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.success !== false; }); })
        .catch(function () { return false; })
        .then(function (ok) {
          var msg = document.createElement("div");
          msg.className = "elementor-message " + (ok ? "elementor-message-success" : "elementor-message-danger");
          msg.setAttribute("role", "alert");
          msg.textContent = ok
            ? (isNewsletter ? "Thank you for subscribing!" : "Thank you! Your message has been sent. You will receive a response within 24 hours.")
            : "Sorry, your message could not be sent. Please email sharon@reikimaster.ca or call (647) 470-9311.";
          form.appendChild(msg);
          if (ok) form.reset();
          if (btn) btn.disabled = false;
        });
    }, true);
  });

  /* ------------------------------------------------------------ search */
  var out = document.getElementById("static-search-results");
  if (out) {
    var q = (new URLSearchParams(location.search).get("s") || "").trim();
    var input = document.querySelector(".static-search__form input[name=s]");
    if (input) input.value = q;
    if (!q) return;
    fetch("/search-index.json").then(function (r) { return r.json(); }).then(function (pages) {
      var words = q.toLowerCase().split(/\s+/).filter(Boolean);
      var hits = pages.map(function (p) {
        var t = p.t.toLowerCase(), x = p.x.toLowerCase(), score = 0;
        for (var i = 0; i < words.length; i++) {
          if (t.indexOf(words[i]) < 0 && x.indexOf(words[i]) < 0) return null;
          score += (t.indexOf(words[i]) >= 0 ? 10 : 0) + x.split(words[i]).length - 1;
        }
        return { p: p, score: score };
      }).filter(Boolean).sort(function (a, b) { return b.score - a.score; });

      var h = document.createElement("p");
      h.className = "static-search__count";
      h.textContent = hits.length ? hits.length + " result" + (hits.length > 1 ? "s" : "") + " for “" + q + "”" : "Nothing found for “" + q + "”. Try different words.";
      out.appendChild(h);
      hits.slice(0, 30).forEach(function (hit) {
        var x = hit.p.x, i = x.toLowerCase().indexOf(words[0]);
        var snip = x.slice(Math.max(0, i - 80), i + 160);
        var art = document.createElement("article");
        art.className = "static-search__hit";
        var a = document.createElement("a");
        a.href = hit.p.u; a.textContent = hit.p.t;
        var h2 = document.createElement("h2"); h2.appendChild(a);
        var p = document.createElement("p"); p.textContent = (i > 80 ? "…" : "") + snip + "…";
        art.appendChild(h2); art.appendChild(p);
        out.appendChild(art);
      });
    });
  }
})();
