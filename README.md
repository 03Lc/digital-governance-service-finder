# GovFind Nepal

[![GitHub Pages](https://github.com/03Lc/digital-governance-service-finder/actions/workflows/pages.yml/badge.svg)](https://github.com/03Lc/digital-governance-service-finder/actions/workflows/pages.yml)
[![Version](https://img.shields.io/badge/version-1.5.0-6c9df5)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-75cdb3.svg)](LICENSE)

**A bilingual directory that helps people discover public and digital government services in Nepal.**

GovFind Nepal brings service discovery, introductory guidance and official destination links into one simple interface. It is an independent educational project, not a government platform.

**Live demo:** https://03lc.github.io/digital-governance-service-finder/

## Project overview

Finding the right government website or understanding where to begin can be confusing. GovFind Nepal is a student-built prototype exploring how a clear, searchable, bilingual service directory could improve public awareness and access to digital government information.

### Core features

- English and Nepali interface and service summaries.
- Searchable service directory with category filters.
- Image-led service cards and detail dialogs.
- Introductory requirements and suggested steps.
- Links to relevant official Nepal government portals.
- Responsive layout for desktop, tablet and mobile.
- Static architecture: no account, database or personal-data collection.
- Interactive bilingual government ministry directory (18 federal institutions).\n- GitHub Pages deployment workflow.

### Screens and interface

The site is organized around three simple tasks:
1. **Discover** — search for a service or browse by category.
2. **Understand** — read the overview, preparation notes and suggested steps.
3. **Continue** — open the responsible official government portal.

## Technology

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 |
| Interactions | Vanilla JavaScript |
| Content | JavaScript data objects |
| Hosting | GitHub Pages |
| Version control | Git and GitHub |

No framework, build step, package manager or API key is required.

## Run locally

Requirements: a modern browser and Python 3 (optional, for a local server).

```bash
git clone https://github.com/03Lc/digital-governance-service-finder.git
cd digital-governance-service-finder
python3 -m http.server 8000
```

Open http://localhost:8000.

You can also open `index.html` directly, although a local server is recommended for consistent browser behaviour.

## Deployment

The repository includes a GitHub Actions workflow that publishes the static site to GitHub Pages when changes are pushed to `main`.

To enable it:
1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push a commit to `main` or manually run the workflow from the Actions tab.
4. Check the workflow result and visit the Pages URL.

## Repository structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── assets/
│   └── favicon.svg
├── ministries.html\n├── ministries.css\n├── ministries.js\n├── index.html
├── styles.css
├── services.js
├── app.js
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
├── VERSION
├── LICENSE
└── README.md
```

## Service content and quality

Service entries are maintained in `services.js`. Each entry contains bilingual names, categories, summaries, descriptions, preparation notes, suggested steps, an illustrative image and an official destination URL.

Before adding or changing service information:
- Prefer the responsible Nepal government department or office as the primary source.
- Verify the destination URL and whether it is still operational.
- Do not invent fees, processing times, eligibility or required documents.
- Include the source and date checked in the pull request description.
- Clearly label uncertain or case-specific requirements.
- Never request or publish personal identity numbers or private documents.

The current directory is a starter dataset. Its content should be reviewed against official sources before it is relied upon or presented as comprehensive.

## Images

The Passport and National ID service cards use Nepal-specific specimen imagery instead of generic stock photos:

- **Nepal e-Passport cover:** [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:NepaliEpassportcover.jpg), by Kinsu08, licensed CC BY-SA 4.0.
- **National Identity Card specimen:** [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:National_Identity_Card_(Nepal).png), Government work, marked public domain in Nepal.

These are illustrative document images, not scans of a user's identity documents. The National ID image is a specimen layout. The passport cover image is not an application photo. Nepal's Department of Passports says applicants are generally photographed at the enrolment centre; check its [official photo guidance](https://nepalpassport.gov.np/en/process/what-kind-of-photo-is-required-for-the-passport).

Other service cards continue to use illustrative remote photography. Image availability depends on the external host.

## Privacy and security

- The current prototype has no login or backend.
- It does not process applications, payments or identity verification.
- Do not enter citizenship, passport, National ID, tax or other sensitive personal details into this demo.
- External service links open the relevant third-party government website.
- Read [SECURITY.md](SECURITY.md) to report a security concern.

## Roadmap

- [x] Search and category filters
- [x] Bilingual English/Nepali interface
- [x] Service detail views and official portal links
- [x] Responsive static website
- [x] Project documentation and contribution templates\n- [x] Interactive ministry directory based on the 2083 Work Division Rules
- [ ] Verify and expand the service catalogue with source dates
- [ ] Add municipality-specific service discovery
- [ ] Add an accessible language and text-size preference
- [ ] Add automated link and content checks
- [ ] Evaluate a moderated admin workflow and database
- [ ] Conduct usability testing with students and community users

## Project status

**Version:** 1.5.0  
**Status:** Educational MVP / active development  
**Maintainer:** [03Lc](https://github.com/03Lc)

## Design references

The project studies public-service navigation and information architecture from:
- [India.gov.in](https://www.india.gov.in/)
- [America.gov](https://america.gov/)

These are references only. GovFind Nepal is not affiliated with, endorsed by or operated by these sites or any government body.

## Contributing

Suggestions and corrections are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and use the issue templates. For government service corrections, provide an official source URL and the date it was checked.

## License

Released under the [MIT License](LICENSE).
