# Pinnacle hair transplant landing page

Google Ads landing page for FUE / FUT hair transplant at Pinnacle Plastic Surgery & Women's Health Clinic, Gomti Nagar, Lucknow. Plain HTML, CSS and vanilla JS. No build step, no dependencies.

## Quick start
```bash
npm start          # serves http://localhost:8000 (needs Python 3)
npm run check      # pre-launch checks (banned terms, placeholders, required elements)
```
Without npm: `python3 -m http.server 8000`.
Test attribution: `http://localhost:8000/?utm_source=google&utm_campaign=test&utm_term=hair+transplant+lucknow&gclid=TEST`

## Layout
| Path | What it is |
|---|---|
| `index.html` | Landing page (hero + lead form, FUE/FUT, surgeon, steps, clinic, risks, cost, FAQ) |
| `thank-you/` | Conversion page, fires `generate_lead` once |
| `privacy-policy/` | DRAFT policy; clinic must review |
| `assets/js/config.js` | **The only file you normally edit**: GTM id, lead endpoint, WhatsApp number |
| `assets/js/main.js` | Consent Mode v2, UTM/click-ID storage (90 days), tracking events, form |
| `assets/css/styles.css` | All styles |
| `assets/img/` | Grey placeholder SVGs; replace with real WebP |
| `docs/OPEN-ITEMS.md` | Every placeholder / confirmation still open |
| `docs/COMPLIANCE-CHECK.md` | Self-check against NMC and Google Ads rules |

## Go-live checklist
1. Set `GTM_ID`, `LEAD_ENDPOINT`, confirmed `WHATSAPP_NUMBER` in `assets/js/config.js`.
2. Replace images in `assets/img/` (WebP, width/height set, page under 1.5 MB).
3. Clear `docs/OPEN-ITEMS.md`; clinic approves the privacy policy.
4. In GTM, create GA4 + Google Ads tags on dataLayer events `generate_lead`, `click_call`, `click_whatsapp`; enable enhanced conversions using `user_data.sha256_phone_number`; gate on Consent Mode.
5. `npm run check`, then deploy the repo root (Netlify, or upload to `/lp/hair-transplant-lucknow/` on the main site).

## Lead form
Fields: name, phone, preferred contact method, optional area of concern. POSTs URL-encoded to `LEAD_ENDPOINT` with tracker keys `Lead ID, Date, Time, Name, Mobile, City, Concern, Age group, Preferred call time, Source, Campaign, Keyword, GCLID, Status, Remarks`, plus `lead_id, submitted_at, landing_page_url, utm_*, gclid, gbraid, wbraid, device_type, referrer, form_time_ms`. The receiving script must also email the clinic and agency inbox. On localhost with no endpoint, a valid submit logs the payload to the console; on any other host it shows an error so leads are never silently lost.

## Compliance rules for any edit
No superlatives, guarantees, patient photos/reviews, price hooks or offers, and keep the doctor's registration number, risks, "results vary" and the medical disclaimer. See `docs/COMPLIANCE-CHECK.md`.
