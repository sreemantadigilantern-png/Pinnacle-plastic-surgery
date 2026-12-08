# Open items

## [PLACEHOLDER]
- Pinnacle logo, high-res (`assets/img/logo.svg` is grey)
- Brand colours (navy #1F2A44 / teal #2A7F7A / off-white #FAF8F5 used in the meantime)
- Clinic photo 1 (hero), clinic / OT photos 1 and 2
- Doctor photo (plain background, professional attire)
- Confirmed facility details (procedure room, sterilisation); none shown yet
- Lead destination: `LEAD_ENDPOINT` in `config.js` (webhook / Google Sheet / CRM)
- Email recipients for lead alerts: clinic + agency inbox (set in the receiving script)
- GTM container `GTM-XXXX`, GA4 `G-XXXX`, Google Ads `AW-XXXX` + conversion labels (configured inside GTM)
- WhatsApp number (interim: clinic phone 918081598454 in `config.js`; confirm it is a WhatsApp number)
- Final treatment details from the clinic (page uses only the facts supplied)
- Privacy policy: clinic/legal review, "last updated" date
- Optional consultation fee line (commented out in the Cost section; doctor must approve)

## [CONFIRM]
- Platform (static folder vs WordPress) and final URL `pinnaclecosmeticsurgery.com/lp/hair-transplant-lucknow/`
- Hindi: only short Hindi lines added; confirm if a full Hindi version is wanted
- Consultation hours apply to hair transplant consultations (Mon-Sat 6-8 PM, Sun closed)
- (Resolved) Beard / eyebrow restoration is NOT offered: removed from the page and the form.
- Session length "around 4 hours": page says "a few hours"
- FUT stitch removal at about 10 days (stated in Risks section)
- Typical time off work: page says the doctor advises at consultation, no number given
- Timeline conflict: brief gives visible growth "4 to 6 months" (clinic facts) and "3-4 months / 9-12 months" (step 5). Page uses the clinic facts: "around 4 to 6 months, fuller results take longer". Doctor to confirm.
- (Resolved) Call-back time: not stated on the thank-you page.
- Clinic map coordinates for schema `geo`: omitted, not invented
- Privacy: name of agency and storage provider, retention period, grievance officer
- Location of `/thank-you`: page is at `/lp/hair-transplant-lucknow/thank-you/` (relative), not site-root `/thank-you`

## Copy update (Dec 2026)
- Page text replaced with the supplied factual patient-information copy. Confirmed by the clinic: Dr. Shree Harsh performs both FUE and FUT; no beard/eyebrow; call-back time and privacy-policy arrangements to be ignored for now (privacy policy is still a draft).
- The supplied copy states that the paid Search campaign, its calls to action and the enquiry form need separate regulatory (NMC / legal) and Google Ads healthcare-policy clearance before activation. The form is built but should not be switched on in a live campaign until that is obtained.
- Form fields now: Full Name, Phone Number, Preferred Contact Method, Area of Concern (optional). City, preferred call time and age group are no longer collected; those tracker columns are sent empty, and the contact method is sent as `Preferred contact method`.
- Doctor paragraph rewritten without a gendered pronoun ("The surgeon's medical qualifications include...").
- Hero shows the registration line as supplied (M.Ch. only); the footer still lists M.Ch. and DNB.
- Image credits in the supplied copy (ifaas.co, hairbro.com) were not used; no images are included.
