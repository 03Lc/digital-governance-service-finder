# Changelog

## 1.9.8
- Fixed the 1366×768 landing-page overflow: the hero search is now fully contained above the carved divider.
- Rebalanced the six shortcut cards so their illustrations, descriptions and arrows remain inside the cards at desktop and mobile sizes.
- Adjusted tablet navigation spacing and mobile heading wrapping.
- Tested the first-screen layout with headless Chromium at desktop, tablet and mobile viewport sizes.
- Enlarged the homepage hero, headline, search, navigation and six service shortcuts using viewport-aware sizing so the full first-screen composition fits desktop displays more effectively.
- Rebuilt the homepage to match the selected Newari-inspired mockup: slim notice, translucent navigation, panoramic Himalayan/pagoda hero, carved divider, six illustrated service arches and paired directory/office feature panels.
- Extended the same carved-wood and parchment visual system across directory, office finder, government listings and service-guide cards.
- Fixed the hero-photo stacking order so the Himalayan background renders behind hero content.
- Slimmed the independent-project identity strip and adjusted navigation offset.
- Redesigned the local office finder and federal directory into compact responsive layouts.
- Added an assets/service-media image registry and local fallback illustrations for Passport and National ID service images.
- Removed the design-reference strip.
- Refined the landing page to the selected Himalayan Civic Editorial direction, with a directly rendered hero photograph and Newari-inspired pagoda skyline divider.
- Rebuilt all service cards with one consistent arched-top template, aligned content and stronger accessible contrast; category colours vary without changing card geometry.
- Applied the supplied GovFind Nepal mountain-and-magnifier logo to the header, footer, brand favicon and directory hub.
- Unified the full single-page experience around the logo's cyan and navy, with Nepal-inspired terracotta, jade, marigold and carved-wood accents.
- Reworked service cards into distinct colour families, refreshed office and ministry directories, and styled guides, steps, notices and footer consistently.
- Reframed the project publicly as a fun, independent student side project built to experiment with ideas and learn by making.
- Rewrote the README around the project's origin, learning goals, technology, structure, local setup and limitations.
- Updated website About copy, footer tagline and social metadata to make the student-experiment identity clear.
- Replaced the footer's leftover placeholder letter with the actual inline logo.
- Clarified that the project is not an official government service and does not handle applications, payments or identity documents.


## 1.9.7
- Fixed the brand mark by embedding the compact SVG directly in the header and footer, avoiding a separate image request for visible site branding.
- Simplified the saved SVG logo and retained it as the browser favicon and repository asset.
- Added consistent logo sizing and improved small-screen brand rendering.
- Completed static checks for JavaScript syntax, local asset references, version consistency and ministry directory count.


## 1.9.6
- Introduced the GovFind Nepal brand mark: a magnifying glass framing Himalayan peaks, Nepal's flag and a public-service building.
- Replaced the placeholder letter mark in the header and footer with the new logo.
- Updated the site favicon and versioned branding assets; kept the independent-project identity clear.


## 1.9.5
- Increased dark overlay and foreground text contrast over the animated Himalayan hero background.
- Improved search field, quick-search chips and metadata readability.
- Kept the existing animation and layout intact.


## 1.9.4
- Added a Nepal-inspired animated Himalayan landscape to the hero area, with layered mountain silhouettes, drifting clouds, warm sunrise glow and a subtle Nepal flag motif.
- Kept the hero text and service search legible with a dark cinematic overlay.
- Added responsive styling and reduced-motion support; animation uses lightweight CSS rather than a large autoplay video.
- Versioned static assets and synchronized footer/version file.


## 1.9.3
- Replaced the outdated federal directory with Nepal's current 18 ministries/institutions, counting the Office of the Prime Minister and Council of Ministers within the 18.
- Removed obsolete and duplicate standalone ministry entries and corrected merged ministry names and responsibilities.
- Updated official destination domains for the restructured ministries, including Science, Technology and Innovation; Information and Communication; Land Management; Agriculture, Forests and Environment; and Women, Children, Gender and Sexual Minorities, and Social Security.
- Updated the Government directory introduction, README and asset cache versions.

## 1.9.2
- Added a prominent website-identity banner inspired by public-sector transparency notices.
- Clearly states GovFind Nepal is an independent student project, not a Government of Nepal website or an endorsed service.
- Added an expandable "Here's how you know" panel with guidance on checking .gov.np domains, HTTPS and official destinations.
- Added English and Nepali text and responsive, keyboard-accessible disclosure controls.
- Versioned static assets and synchronized footer/version file.

## 1.9.1
- Removed nine unused remote service-image and alt-text fields after the image-free card redesign, reducing data size and eliminating unnecessary image dependencies.
- Precomputed bilingual service search text once at startup instead of serializing service records on every keystroke.
- Added versioned asset URLs to help browsers load the latest CSS and JavaScript after updates.
- Synchronized the repository VERSION file and footer at 1.9.1.

## 1.9.0
- Replaced large service photos with compact emoji-led service cards.
- Added short, bilingual, action-oriented service hooks.
- Removed the large image from service detail dialogs.
- Added Nepal's national emblem to the Government directory hub and ministry cards.
- Ministry cards now open each institution's listed official website directly in a new tab.
- Preserved the independent-project disclaimer; the emblem is used as a visual identifier, not a claim of government affiliation.

## [1.8.1] - 2026-12-19
### Improved
- Added compact, recognizable emoji icons and distinct accent colours for each institution node.
- Shortened node labels for faster scanning, improved contrast and gave selected institution details a matching accent.


## [1.8.0] - 2026-12-19
### Added
- Reintroduced the circular/radial Government of Nepal directory with a central government hub and orbiting clickable federal institutions.
- Selecting an institution reveals its responsibilities and official website inline, without opening an extra GovFind page.
- Search filters the radial directory; responsive mobile layout converts nodes into a compact two-column/one-column list.
### Improved
- Matched the radial directory to GovFind's navy, blue-glass cards, typography, borders and spacing.
- Added accessible button labels, selected states and empty-search feedback.


## [1.7.0] - 2026-12-19
### Added
- Direct links to verified task-specific government portals for passport pre-enrolment, NID status, PAN registration, driving licence portal selection and company e-service registration.
- Province and district selector for finding relevant district administration and transport offices.
- Direct Kaski DAO service information and published branch contact numbers; other district DAO results route to the official Ministry of Home Affairs office directory and map search.
### Changed
- Service detail primary actions now open task-specific portals rather than ministry homepages wherever a verified direct destination is available.
- Clearly labels office directory and map links as office discovery, not online application.


All notable project changes are documented here. GovFind Nepal follows Semantic Versioning.

## [1.6.0] - 2026-12-19
### Changed
- Consolidated service discovery and the government/ministry directory into one responsive page.
- Removed the separate ministry-page navigation and radial diagram.
- Reorganized the home page around citizen tasks and common service journeys.
- Added quick task shortcuts for passport, National ID, driving licence, PAN/tax, citizenship information and local services.
- Added an in-page searchable directory of federal institutions.
- Improved mobile layout and kept service detail guidance in an accessible dialog.
- Added a research note distinguishing common tasks from a live popularity ranking.

## [1.5.0] - 2026-12-19
### Changed
- Replaced generic passport and National ID stock photos with Nepal-specific document specimen imagery.
- Added image credits, licence details and official passport photo guidance to the README.

## [1.4.0] - 2026-12-19
### Added
- Government of Nepal ministry directory and bilingual institution information.
