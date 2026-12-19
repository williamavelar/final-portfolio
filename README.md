# Final Portfolio

A responsive, single-page design portfolio built with HTML, CSS and JavaScript.

**Live site:** https://williamavelar.github.io/final-portfolio/

## Description
The site shows three design projects (brand identity, mobile app UI/UX, poster series), an About section with skills, and a contact section with links and a validated form. It adapts to phones, tablets and desktops.

## Features
- Responsive layout with a mobile menu
- Smooth scrolling, hover effects and fade-in transitions (self-running motion is turned off for visitors who prefer reduced motion)
- Contact form with live validation, clear error messages and a success state
- Active menu link, header shadow and back-to-top button
- Accessibility: semantic HTML, alt text on every image, labelled form fields, skip link, keyboard focus styles, ARIA live messages, WCAG AA colour contrast
- Images in WebP with JPEG fallbacks

## Folder structure
```
final-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── REFLECTION.md
├── docs/screenshots/    screenshots used in the reflection
└── assets/
    ├── images/          WebP + JPEG images, logo PNG
    └── fonts/           (fonts load from Google Fonts)
```

## Preview locally
1. Download or clone the repository.
2. Open `index.html` in a browser, or run `python -m http.server 8000` in the folder and visit http://localhost:8000.

## Publish with GitHub Pages
1. Push the files to a public repository named `final-portfolio`.
2. In the repository, open **Settings > Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, then Save.
3. The site goes live at `https://your-username.github.io/final-portfolio/`.

## Testing
Checked at 1280px, 768px and 390px wide: no horizontal scrolling, no JavaScript errors, working menu and form validation, all internal links and image files present, keyboard navigation working. See `REFLECTION.md` for details.

## Notes
The projects are sample designs. The contact form opens the visitor's email app, because GitHub Pages has no server to receive messages.

## Seeing the effects
Hover a project card (it lifts, tilts up, glows and zooms), hover buttons (colour sweep), scroll (progress bar, staggered fade-ins), and submit the empty form (fields shake). If nothing moves, turn on Windows Settings > Accessibility > Visual effects > Animation effects, then reload.
