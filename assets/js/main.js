/* Pinnacle hair transplant landing page: attribution, consent, tracking, lead form. Vanilla JS. */
(function () {
  "use strict";
  var C = window.LP_CONFIG || {};
  var dl = (window.dataLayer = window.dataLayer || []);
  function gtag() { dl.push(arguments); }

  /* ---------- Consent Mode v2 (default denied, before GTM loads) ---------- */
  var CONSENT_KEY = "lp_consent";
  gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: "denied", wait_for_update: 500
  });
  function applyConsent(granted) {
    var v = granted ? "granted" : "denied";
    gtag("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  }
  var saved = null;
  try { saved = localStorage.getItem(CONSENT_KEY); } catch (e) {}
  if (saved) applyConsent(saved === "granted");

  /* ---------- Load GTM (skipped while the ID is a placeholder) ---------- */
  if (C.GTM_ID && C.GTM_ID.indexOf("XXXX") === -1) {
    dl.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(C.GTM_ID);
    document.head.appendChild(s);
  }

  /* ---------- Cookie notice (non-blocking) ---------- */
  var notice = document.getElementById("cookie-notice");
  if (notice && !saved) {
    notice.hidden = false;
    notice.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-consent]");
      if (!b) return;
      var granted = b.getAttribute("data-consent") === "granted";
      try { localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied"); } catch (err) {}
      applyConsent(granted);
      notice.hidden = true;
    });
  }

  /* ---------- Attribution: UTM + click IDs kept 90 days in first-party storage ---------- */
  var ATTR_KEY = "lp_attr";
  var KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid"];
  function readAttr() {
    try {
      var o = JSON.parse(localStorage.getItem(ATTR_KEY) || "null");
      if (o && o.exp > Date.now()) return o.data;
    } catch (e) {}
    return {};
  }
  function captureAttr() {
    var data = readAttr(), q = new URLSearchParams(location.search), fresh = false;
    KEYS.forEach(function (k) { var v = q.get(k); if (v) { data[k] = v; fresh = true; } });
    if (fresh) {
      try {
        localStorage.setItem(ATTR_KEY, JSON.stringify({
          data: data, exp: Date.now() + (C.ATTRIBUTION_DAYS || 90) * 86400000
        }));
      } catch (e) {}
    }
    return data;
  }
  var attr = captureAttr();

  /* ---------- Contact links (tel / WhatsApp) ---------- */
  var wa = "https://wa.me/" + (C.WHATSAPP_NUMBER || "") + "?text=" + encodeURIComponent(C.WHATSAPP_TEXT || "");
  Array.prototype.forEach.call(document.querySelectorAll("[data-wa]"), function (a) {
    a.href = wa; a.target = "_blank"; a.rel = "noopener";
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-tel]"), function (a) {
    a.href = "tel:" + (C.PHONE_E164 || "");
  });

  /* Click events: no health data is attached. */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-track]");
    if (!el) return;
    var t = el.getAttribute("data-track");
    var ev = t === "call" ? "click_call" : t === "whatsapp" ? "click_whatsapp" : null;
    if (ev) dl.push({ event: ev, click_location: el.getAttribute("data-loc") || "" });
  });

  /* ---------- Lead form ---------- */
  var form = document.getElementById("lead-form");
  if (!form) return;

  var startedAt = Date.now();
  var submitting = false;
  var btn = form.querySelector("button[type=submit]");
  var statusEl = document.getElementById("form-status");

  function ist() {
    var p = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var hh = p.hour === "24" ? "00" : p.hour;
    return { date: p.year + "-" + p.month + "-" + p.day, time: hh + ":" + p.minute + ":" + p.second };
  }
  function leadId(date) {
    return "PPS-" + date.replace(/-/g, "") + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  }
  function sha256(text) {
    if (!(window.crypto && crypto.subtle)) return Promise.resolve("");
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    }).catch(function () { return ""; });
  }
  function device() {
    return /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "mobile"
      : /iPad|Tablet/i.test(navigator.userAgent) ? "tablet" : "desktop";
  }
  function setErr(name, msg) {
    var f = form.elements[name];
    var out = form.querySelector('[data-err-for="' + name + '"]');
    if (out) out.textContent = msg || "";
    if (f) { if (msg) f.setAttribute("aria-invalid", "true"); else f.removeAttribute("aria-invalid"); }
    return !msg;
  }
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name."; },
    mobile: function (v) { return /^[6-9]\d{9}$/.test(v) ? "" : "Enter a 10-digit mobile number starting with 6, 7, 8 or 9."; },
    city: function (v) { return v ? "" : "Please choose your city."; },
    concern: function (v) { return v ? "" : "Please choose your main concern."; },
    preferred_time: function (v) { return v ? "" : "Please choose a time to call."; }
  };
  function validateField(name) {
    return setErr(name, rules[name](form.elements[name].value));
  }
  Object.keys(rules).forEach(function (n) {
    var f = form.elements[n];
    f.addEventListener("blur", function () { validateField(n); });
    f.addEventListener("input", function () { if (f.getAttribute("aria-invalid")) validateField(n); });
  });
  form.elements.mobile.addEventListener("input", function (e) {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
  });

  function say(msg, isErr) {
    statusEl.textContent = msg || "";
    statusEl.className = "form-status" + (isErr ? " is-error" : "");
  }
  function isPreviewHost() {
    return location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (submitting) return;
    say("");

    var ok = true, firstBad = null;
    Object.keys(rules).forEach(function (n) {
      if (!validateField(n)) { ok = false; firstBad = firstBad || form.elements[n]; }
    });
    var consent = form.elements.consent;
    var consentErr = form.querySelector('[data-err-for="consent"]');
    if (!consent.checked) {
      consentErr.textContent = "Please tick the box to let the clinic contact you.";
      ok = false; firstBad = firstBad || consent;
    } else { consentErr.textContent = ""; }
    if (!ok) { firstBad.focus(); return; }
    if (form.elements.website.value) return; // honeypot: bots get silence

    submitting = true;
    btn.disabled = true;
    btn.classList.add("is-loading");
    btn.setAttribute("aria-busy", "true");
    say("Sending your request...");

    var t = ist();
    var id = leadId(t.date);
    var v = function (n) { return form.elements[n].value.trim(); };
    var payload = {
      "Lead ID": id, "Date": t.date, "Time": t.time,
      "Name": v("name"), "Mobile": "+91" + v("mobile"), "City": v("city"),
      "Concern": v("concern"), "Age group": v("age_group"), "Preferred call time": v("preferred_time"),
      "Source": attr.utm_source || (document.referrer ? "referral" : "direct"),
      "Campaign": attr.utm_campaign || "", "Keyword": attr.utm_term || "",
      "GCLID": attr.gclid || "", "Status": "", "Remarks": "",
      // extra fields (not tracker columns)
      lead_id: id, submitted_at: t.date + "T" + t.time + "+05:30",
      landing_page_url: location.href.split("#")[0],
      utm_source: attr.utm_source || "", utm_medium: attr.utm_medium || "",
      utm_campaign: attr.utm_campaign || "", utm_term: attr.utm_term || "",
      utm_content: attr.utm_content || "", gclid: attr.gclid || "",
      gbraid: attr.gbraid || "", wbraid: attr.wbraid || "",
      device_type: device(), referrer: document.referrer || "",
      form_time_ms: String(Date.now() - startedAt)
    };

    function done(hash) {
      try {
        sessionStorage.setItem("lp_lead", JSON.stringify({
          id: id, first_name: v("name").split(/\s+/)[0], phone_hash: hash
        }));
      } catch (err) {}
      location.href = "thank-you/";
    }
    function fail() {
      submitting = false;
      btn.disabled = false;
      btn.classList.remove("is-loading");
      btn.removeAttribute("aria-busy");
      say("Sorry, your request could not be sent. Please call +91 80815 98454 or use WhatsApp.", true);
    }

    sha256("+91" + v("mobile")).then(function (hash) {
      if (!C.LEAD_ENDPOINT) {
        if (isPreviewHost()) { console.info("[preview] LEAD_ENDPOINT not set. Lead payload:", payload); return done(hash); }
        return fail();
      }
      var body = new URLSearchParams();
      Object.keys(payload).forEach(function (k) { body.append(k, payload[k]); });
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 10000);
      fetch(C.LEAD_ENDPOINT, { method: "POST", mode: "no-cors", body: body, signal: ctl ? ctl.signal : undefined })
        .then(function () { clearTimeout(timer); done(hash); })
        .catch(function () { clearTimeout(timer); fail(); });
    });
  });
})();
