# GovFind Nepal — Digital Governance Service Finder

A bilingual (English / नेपाली) student-built service directory inspired by the clear public-service navigation patterns of [India.gov.in](https://www.india.gov.in/) and the public-information approach of [America.gov](https://america.gov/). This is an independent educational project and is not affiliated with either website or any government.

## Features
- English and Nepali interface and service information
- Service cards with illustrative photographs
- Search and category filters
- Detail views with preparation notes and suggested steps
- Links to relevant official Nepal government portals
- Responsive desktop and mobile layout
- Static HTML, CSS and JavaScript; no backend required

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Deploy with GitHub Pages
In repository **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Project structure
- `index.html` — page structure
- `styles.css` — responsive design
- `services.js` — bilingual service data and image references
- `app.js` — language switch, search, filters and detail dialogs

## Images and sources
The current illustrative card images are served from Unsplash Source URLs. For a formal public release, confirm image licensing and consider downloading approved images into a local `assets/images` folder. Government service information links directly to the relevant official Nepal government websites. Confirm requirements, fees, and procedures with the authority; they can change.

## Important limitations
- GovFind Nepal is not a government website.
- It does not submit applications, issue documents, accept payments or verify identity.
- Never enter sensitive identity information into this demo.
- Service guidance is introductory; the linked authority is the source of current instructions.

## References
- India National Portal: https://www.india.gov.in/
- America.gov: https://america.gov/

## License
MIT — see [LICENSE](LICENSE).
