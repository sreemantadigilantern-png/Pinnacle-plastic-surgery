/* Page settings. Edit this file only; the page and thank-you page both read it. */
window.LP_CONFIG = {
  // [PLACEHOLDER] Google Tag Manager container. GA4 and the Google Ads tags are set up inside GTM.
  // While this contains "XXXX", no tracking script is loaded.
  GTM_ID: "GTM-XXXX",

  // [PLACEHOLDER] Lead destination: a Google Apps Script / webhook / CRM URL that accepts a URL-encoded POST.
  // Must also email the clinic + agency inbox (done by the receiving script). Leave "" until ready.
  LEAD_ENDPOINT: "",

  // Clinic phone (given). Used for tel: links.
  PHONE_E164: "+918081598454",

  // [CONFIRM] WhatsApp number, digits only with country code. Interim value = the clinic phone.
  // Replace with the clinic's confirmed WhatsApp number before launch.
  WHATSAPP_NUMBER: "918081598454",
  WHATSAPP_TEXT: "Hello, I would like to ask about a hair transplant consultation.",

  // Days to keep UTM / click IDs in first-party storage.
  ATTRIBUTION_DAYS: 90
};
