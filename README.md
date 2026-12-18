# GovFind Nepal

![GovFind Nepal logo](assets/govfind-logo.svg)


[![GitHub Pages](https://github.com/03Lc/digital-governance-service-finder/actions/workflows/pages.yml/badge.svg)](https://github.com/03Lc/digital-governance-service-finder/actions/workflows/pages.yml)
[![Version](https://img.shields.io/badge/version-1.9.6-6c9df5)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-75cdb3.svg)](LICENSE)

**A bilingual, task-first directory for discovering public and digital government services in Nepal.**

Live demo: https://03lc.github.io/digital-governance-service-finder/

## Product approach

Citizens usually arrive with a task ("I need a passport", "Where do I check my National ID?", "How do I apply for a licence?"), not the name of the responsible ministry. The home page therefore puts search and common tasks first. Ministry information is available lower on the same page as a searchable directory; it is not a separate destination.

The shortcuts reflect common public-service journeys and published research. They are not presented as a live usage ranking or official government analytics.

## Features

- Circular government directory with exactly 18 current federal ministries/institutions, including the Office of the Prime Minister and Council of Ministers; no duplicate legacy ministries.
- Inline institution responsibility details and official links; responsive mobile card fallback.

- Direct task-specific links to verified government service portals where available.
- Province and district selector for local office discovery.
- Kaski District Administration Office service details and published passport/citizenship desk contacts.
- Province-specific official driving-licence portals.

- One-page, responsive experience; no separate ministry page.
- English and Nepali interface.
- Task-first shortcuts and searchable service catalogue.
- Category filters and service detail dialogs.
- Bilingual preparation notes and suggested steps.
- Official external links; no application processing or personal-data collection.
- Searchable federal institution directory integrated into the home page.
- Passport cover and National ID specimen imagery with attribution in the service data and prior image notes.

## Research informing the UX

- The Asia Foundation's *A Survey of the Nepali People* reports commonly accessed public services including health checkups, citizenship recommendations, land tax/revenue and identity-related services: https://asiafoundation.org/wp-content/uploads/2026/10/NPL_2025-survey-of-the-nepali-people_pdf_v4_2026-10_survey-report.pdf
- A Kathmandu University study of 119 users of the Department of Transport Management portal found that 66.4% used it to apply for a new licence and 54.6% found information difficult to locate: https://ncci.ku.edu.np/uploads/archive/1770520471675-Digital_Friction_in_Public_Services__A_UX_Assessment_of_the_DOTM_License_Platform_in_Nepal-3-Anupama-Neupane.pdf
- Nagarik App already aggregates multiple services; GovFind is intended to explain and direct users to official sources, not replace the app: https://play.google.com/store/apps/details?id=com.yajtech.nagarikapp

These sources inform information architecture, not claims about real-time search volume or a complete list of the most-used services.

## Technology

HTML5, CSS3 and vanilla JavaScript. No build step, package manager, API key or backend is required.

## Run locally

```bash
git clone https://github.com/03Lc/digital-governance-service-finder.git
cd digital-governance-service-finder
python3 -m http.server 8000
```

Open http://localhost:8000.

## Repository structure

```text
.
├── assets/
├── index.html
├── styles.css
├── services.js
├── ministries.js
├── app.js
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
├── VERSION
└── LICENSE
```

## The ministry directory follows the Government of Nepal (Work Division) Rules, 2083, which reduced the federal structure to 18 ministries/institutions. Ministry names and official domains were checked against current government ministry websites and official references. Some legacy ministry domains may redirect or remain in use after renaming; check the destination before relying on it.\n\n## Content quality

Service entries live in `services.js`; federal institution directory data lives in `ministries.js`. Before changing information, verify the official destination and avoid inventing fees, processing times, eligibility or document requirements. Add a source and date checked when updating public information.

## Images

The Passport and National ID cards use Nepal-specific document specimen imagery, not a visitor's personal document:
- Nepal e-Passport cover: https://commons.wikimedia.org/wiki/File:NepaliEpassportcover.jpg (Kinsu08, CC BY-SA 4.0).
- Nepal National Identity Card specimen: https://commons.wikimedia.org/wiki/File:National_Identity_Card_(Nepal).png (Government work; see file page for rights information).
- Passport photo requirements: follow the Department of Passports' current guidance: https://nepalpassport.gov.np/en/process/what-kind-of-photo-is-required-for-the-passport.

## Privacy and limitations

This is an independent educational project, not a government website. It does not accept applications, payments, identity numbers or document uploads. It is a guide to official sources; service rules can change and must be confirmed with the responsible authority.

## Deployment

GitHub Actions is configured to publish the static site to GitHub Pages. Enable **Settings → Pages → Build and deployment → GitHub Actions**, then check the Actions run.

## Design references

- https://www.india.gov.in/
- https://america.gov/

These are information-architecture references only. GovFind Nepal is not affiliated with either portal.

## License

MIT — see [LICENSE](LICENSE).
