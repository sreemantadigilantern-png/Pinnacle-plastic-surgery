#!/usr/bin/env bash
# Pre-launch checks. Run: npm run check   (or: bash scripts/check.sh)
cd "$(dirname "$0")/.." || exit 1
fail=0

echo "1. Banned advertising terms (NMC / Google Ads) in page copy"
# Negations such as "cannot be guaranteed" / "No result is guaranteed" are allowed.
hits=$(grep -rniE "best |no\.? ?1|leading|painless|scarless|permanent|testimonial|before.?after|award|renowned|state-of-the-art|starting from|per graft|discount|cashback|\bEMI\b|free (consult|prp)" \
  --include=*.html index.html thank-you privacy-policy | grep -v "<!--" || true)
[ -n "$hits" ] && { echo "$hits"; fail=1; } || echo "   none"

echo "2. Open placeholders still in config"
grep -nE "XXXX|LEAD_ENDPOINT: \"\"" assets/js/config.js && fail=1 || echo "   none"

echo "3. Placeholder images still in use"
ls assets/img/*.svg 2>/dev/null && echo "   (replace with real WebP before launch)"

echo "4. Required elements"
for s in "noindex, follow" "Reg. No. 47670" "substitute for medical advice" "privacy-policy" "FUE Hair Transplant in Lucknow"; do
  grep -q "$s" index.html && echo "   ok: $s" || { echo "   MISSING: $s"; fail=1; }
done

[ $fail -eq 0 ] && echo "PASS" || echo "ATTENTION: items above need fixing before launch"
exit 0
