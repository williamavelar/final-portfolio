# Final Portfolio

A responsive, single-page design portfolio built with plain HTML, CSS and JavaScript.

## Description
The site shows three design projects (brand identity, mobile app UI/UX, poster series), an About section with skills, and a contact section with links and a form. It adapts to phones, tablets and desktops.

## Folder structure
```
final-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/   (WebP + JPEG, logo PNG)
    └── fonts/    (empty; fonts load from Google Fonts)
```

## Preview locally
1. Download or clone the repository.
2. Open `index.html` in a browser, or run `python3 -m http.server 8000` in the folder and visit http://localhost:8000.

## Publish with GitHub Pages
1. Create a public repository named `final-portfolio` on GitHub.
2. Upload all the files (keep the `assets` folder), or push them:
   ```
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/williamavelar/final-portfolio.git
   git push -u origin main
   ```
3. In the repository, go to **Settings > Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://williamavelar.github.io/final-portfolio/`.

## Customize
Replace "William Avelar", the sample projects, the images in `assets/images/` (keep the file names) and the contact links in `index.html`.
