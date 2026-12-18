# GovFind Nepal — Digital Governance Service Finder

A responsive student-built directory that helps people discover digital and public services in Nepal, understand where to start, and navigate to official government websites.

## Features
- Search service names, categories and descriptions
- Filter by service category
- Service detail dialogs with preparation notes and suggested steps
- Links to relevant government websites
- Responsive desktop and mobile layout
- Service data separated from the interface in `services.js`
- No login, tracking, or collection of identity documents

## Run locally
This is a static HTML/CSS/JavaScript project. No build tools or package installation are required.

1. Clone or download this repository.
2. Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
```

3. Visit http://localhost:8000.

## Deploy with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Select **Deploy from a branch**.
3. Choose `main` and `/ (root)`, then save.
4. Wait for GitHub Pages to publish the site.

## Project structure
- `index.html` — page structure
- `styles.css` — responsive visual design
- `services.js` — starter service directory
- `app.js` — search, filters and detail dialogs
- `LICENSE` — MIT License

## Add or edit a service
Add an object to the `SERVICES` array in `services.js`:

```js
{
  id: "example-service",
  name: "Example service",
  category: "Other services",
  icon: "▤",
  summary: "A short description.",
  description: "More information about the service.",
  requirements: ["Requirement to verify with the authority."],
  steps: ["Step to verify with the authority."],
  url: "https://example.gov.np/",
  urlLabel: "Relevant government office"
}
```

Use official government sources only. Verify links, fees, requirements and procedures before publishing changes.

## Important limitations
- GovFind Nepal is an independent educational project, not a government website.
- It does not submit applications, issue documents, accept payments, or verify identity.
- Service requirements and fees may change. Users must confirm details with the relevant government authority.
- The starter directory is informational. Review each entry and link before public deployment.

## Future improvements
- Nepali / English language toggle
- Municipality-level service directory
- Admin dashboard and database
- User-submitted corrections with moderation
- Last-verified dates and source references for every service
- Accessibility improvements and automated link checks

## License
MIT — see [LICENSE](LICENSE).
