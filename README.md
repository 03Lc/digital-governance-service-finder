# 🇳🇵 GovFind Nepal

![GovFind Nepal logo](assets/govfind-logo.svg)

[![GitHub Pages](https://github.com/03Lc/digital-governance-service-finder/actions/workflows/pages.yml/badge.svg)](https://github.com/03Lc/digital-governance-service-finder/actions/workflows/pages.yml)
[![Version](https://img.shields.io/badge/version-1.9.8-6c9df5)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-75cdb3.svg)](LICENSE)

> **A fun student side project — built during my school/college days to experiment with ideas, test designs, learn by building and explore Nepal's digital public services.**

🌐 **Live experiment:** https://03lc.github.io/digital-governance-service-finder/

---

## The story behind it

GovFind Nepal is not a startup, government project, official portal or polished commercial product. It is a personal learning playground.

I wanted to test a simple idea: what if finding a government service in Nepal felt a little less confusing? So I started building a small directory, tried different layouts, played with bilingual content, experimented with a Nepal-inspired visual identity and kept improving it as I learned.

Some ideas work, some need another attempt — that's part of the fun. This repository is where I keep those experiments and the things I learn along the way.

**The goal is learning and exploration, not pretending to replace an official service.**

## What you can play with

- Searchable service directory with English and Nepali content.
- Quick shortcuts for common public-service journeys.
- Service summaries, preparation notes and document checklists.
- Official destination links where available.
- Province and district based office discovery.
- Searchable directory of Nepal's federal ministries and institutions.
- Responsive one-page layout with a Nepal-inspired animated hero.
- Custom logo, visual experiments and small UX improvements.

The ministry directory currently contains 18 federal entries, including the Office of the Prime Minister and Council of Ministers. Government structures and official links can change, so the information should always be checked against current official sources.

## Built with

- HTML
- CSS
- Vanilla JavaScript
- GitHub Pages

No framework, build system, backend, database or API key is required for the current static demo.

## Run it locally

```bash
git clone https://github.com/03Lc/digital-governance-service-finder.git
cd digital-governance-service-finder
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project map

```text
.
├── assets/          # Logo and project assets
├── index.html       # Main one-page experience
├── styles.css       # Layout, theme and animations
├── app.js           # Search, filters and interactions
├── services.js      # Service guide content
├── ministries.js    # Federal institution directory
├── CHANGELOG.md     # What changed between experiments
├── CONTRIBUTING.md  # Notes for suggestions and contributions
├── SECURITY.md      # Safety and reporting notes
├── VERSION          # Current project version
└── LICENSE          # MIT License
```

## Important: this is not a government website

GovFind Nepal is an **independent student-made experiment**. It is not operated, approved, sponsored or endorsed by the Government of Nepal or any government agency.

- It does not process applications or payments.
- It does not collect or store citizenship, National ID, passport or other identity documents.
- Service guides are informational and may become outdated.
- Always verify fees, requirements, eligibility and procedures with the responsible official authority.
- Check the destination URL before entering personal information.

The Nepal emblem and government names are shown only to help identify public institutions; they do not imply affiliation or endorsement.

## Ideas, issues and contributions

Found a broken link, typo or something worth experimenting with? Feel free to open an issue or suggest an improvement. This is a learning project, so constructive ideas are welcome. Please do not post private identity details or sensitive personal information.

See [CONTRIBUTING.md](CONTRIBUTING.md) for simple guidelines.

## Design inspiration

I looked at public information portals such as [India.gov.in](https://www.india.gov.in/) and [America.gov](https://america.gov/) for ideas about navigation and information presentation. GovFind Nepal is independently made and is not affiliated with those websites.

## License

Released under the [MIT License](LICENSE).
