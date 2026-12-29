/* Service photo registry: official passport gallery and National ID sample photo.
   Local SVG fallbacks are kept in this folder. */
const SERVICE_MEDIA = {
 passport: {
  src:"https://verification1.nepalpassport.gov.np/uploads/epassport1_ebaa799e1a.jpg",
  alt:{en:"Nepal e-Passport from the Department of Passports gallery",ne:"राहदानी विभागको ई-पासपोर्ट तस्बिर"},
  source:"https://nepalpassport.gov.np/en/gallery",
  fallback:"assets/service-media/passport-fallback.svg"
 },
 "national-id": {
  src:"https://republicaimg.nagariknewscdn.com/shared/web/uploads/media/1776255909_NID-1200x560-1776335977.webp",
  alt:{en:"Photograph of a Nepal National Identity Card sample at the National ID department",ne:"राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभागमा देखाइएको राष्ट्रिय परिचयपत्रको नमुना तस्बिर"},
  source:"https://myrepublica.nagariknetwork.com/news/national-id-system-eliminates-fraud-saves-state-rs-5-billion-36-65.html",
  officialReference:"https://daodang.moha.gov.np/assets/25/NID1.pdf/file",
  fallback:"assets/service-media/nid-fallback.svg"
 }
};