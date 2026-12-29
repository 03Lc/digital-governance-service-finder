# GovFind Nepal service media

The app loads `manifest.js` before rendering service cards. Passport and National ID photo sources are centralised there, with local SVG fallback images.

## Sources
- Passport photo: Department of Passports e-Passport gallery — https://nepalpassport.gov.np/en/gallery
- National ID photo: Republica editorial photograph showing the department and a sample card — https://myrepublica.nagariknetwork.com/news/national-id-system-eliminates-fraud-saves-state-rs-5-billion-36-65.html
- Official NID sample/layout reference: District Administration Office Dang, Ministry of Home Affairs — https://daodang.moha.gov.np/assets/25/NID1.pdf/file

**Important:** The original passport JPG and NID WebP are referenced from their public source URLs; the binary originals are not bundled in this commit. The SVG fallbacks are illustrations, not valid identity or travel documents.
