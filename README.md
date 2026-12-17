# Harsh Pal — Portfolio (React + Vite)

Responsive React Router portfolio with Tailwind CSS v4, bundled Tabler icons, persistent light/dark mode, and project case studies.

## Run locally
```sh
npm ci
npm run dev
```

## Build and lint
```sh
npm run build
npm run lint
```
Output goes to `dist/`.

## Deploy to Netlify
Connect the repository to Netlify with build command `npm run build` and publish directory `dist`.
The `public/_redirects` file enables direct loading and refreshing of React Router URLs.
Enable Netlify Forms to receive contact submissions. The hidden static form in `index.html` enables build-time detection; the React form submits to Netlify. Local Vite does not provide a contact form backend.

## Maintain the site
- `src/data/projects.js`: edit one project object to update its home card, project list and case study. Set `featured: true` to show it on the home page. Keep assets in `public/images/`.
- `src/components/HomeSections.jsx`: hero, about, skills, experience, education, certifications and contact.
- `src/components/ui.jsx`: shared section, tags, bullet list, project grid, project image and transition link.
- `src/components/Layout.jsx`: navbar, theme switch, mobile menu and footer.
- `src/pages/`: home and project routes.
- `src/App.jsx`: routing, scroll behavior and reveal effects.
- `public/resume.pdf`: downloadable resume.

The credit-risk cover is a project data visualization, not a screenshot of the live dashboard. The student performance and NGOConnect images are the original screenshots.
