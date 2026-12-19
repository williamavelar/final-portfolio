# Reflection: Final Portfolio

**Name:** William Avelar
**Live site:** https://williamavelar.github.io/final-portfolio/
**Repository:** https://github.com/williamavelar/final-portfolio

> Draft note: this reflection was drafted from the actual build process. Read it through and change anything that does not match your own experience before you submit it.

## What I built

A responsive one-page design portfolio with three sample projects (a coffee brand identity, a habit tracker app and a festival poster series), an About section and a contact form. It was built in three stages: collecting and optimizing assets, building the site with HTML, CSS and JavaScript on GitHub, and finally adding interaction and polish.

## What I learned

- **Preparing images for the web.** Exporting every image as WebP with a JPEG fallback, at no more than 1920px wide and 72 dpi, kept each file under about 130 KB, so the page loads quickly.
- **Responsive layout.** CSS Grid with `auto-fit` made the project cards reflow on their own. Only the navigation needed a media query, to turn into a menu button on phones.
- **Git and GitHub from the command line.** I learned to create a repository, commit, push and switch on GitHub Pages using PowerShell and the GitHub CLI, including how to work with two GitHub accounts.
- **Form validation.** I check each field when the user leaves it, show a plain error message next to it, and connect the message to the field with `aria-describedby` so screen readers read it.
- **Accessibility is more than alt text.** I tested keyboard navigation with a skip link, a logical Tab order and visible focus outlines. I also measured colour contrast, which turned up two failures I would not have spotted by eye.
- **Motion with care.** Hover effects and fade-ins make the page feel alive, but some people turn animation off, so I added a `prefers-reduced-motion` rule that turns off the animations that run by themselves (hero movement, scroll fade-ins). If Windows "Animation effects" is off, you will see less motion than other visitors.

## Challenges I faced

1. **Two GitHub accounts on one computer.** My first push went to the wrong account. I fixed it with `gh auth switch`, removed the remote and created the repository again under the right account.
2. **A stale copy of the files.** I extracted an older zip file over a newer one and ended up with a nested folder holding the old version. I checked the files with `Select-String` before committing, which is how I caught it.
3. **Colour contrast.** The orange button with white text scored 3.55:1, below the 4.5:1 that WCAG AA asks for, and the form borders scored only 1.69:1 against the 3:1 minimum for form controls. I darkened the button to `#C9402B` (4.94:1) and strengthened the borders.
4. **Contact form on a static site.** GitHub Pages has no server, so a form cannot send mail on its own. The form validates the input, then opens the visitor's email app with the subject and message already filled in. A service such as Formspree would be the next step for real submissions.
5. **Sticky header covering headings.** Anchor links scrolled the section title under the header, which I fixed with `scroll-margin-top`.

## Testing

I ran 17 automated checks in a real browser (Chromium) at desktop (1280px), tablet (768px) and phone (390px) widths, and all of them passed. They covered:

- No horizontal scrolling at any width.
- No JavaScript errors and no missing files or images.
- The phone menu opens and closes.
- Submitting the empty form shows three error messages.
- Every in-page menu link points to a real section.
- Hovering a project card lifts and enlarges it, and the scroll progress bar moves.

I did not test on Safari, Firefox or a physical phone, so check those yourself before you submit.

## Screenshots

| Desktop | Phone |
|---|---|
| ![Desktop home](docs/screenshots/desktop-top.png) | ![Phone home](docs/screenshots/mobile-top.png) |

Form validation in action:

![Form errors](docs/screenshots/form-errors.png)

Full-page views: [desktop](docs/screenshots/desktop-full.png), [phone](docs/screenshots/mobile-full.png)

## Honest notes

- The three projects and their images are original sample designs made for this portfolio, not real client work.
- I used an AI assistant (Claude) to help generate the first version of the code and the sample designs. I then tested the site, fixed the problems listed above and published it myself.
- The contact email, GitHub and LinkedIn details are examples to be replaced with real ones.

## What I would do next

Add a real form back end, add a page for each project with a longer case study, and replace the sample projects with my own work.
