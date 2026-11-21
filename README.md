# Tyler James — Portfolio

A responsive portfolio built with HTML and CSS. It is ready to publish with
GitHub Pages and does not need a build step.

## Pages and shared files

- `index.html` — introduction, background, areas of focus, and featured project
- `projects.html` — project descriptions, skills, and links
- `areas_of_interest.html` — current interests page used by the main navigation
- `interests.html` — an alternate interests page, not linked from the main navigation
- `contact.html` — LinkedIn and GitHub profiles, plus the contact form
- `styles.css` — shared layout and responsive styling
- `contact.js` — contact form submission and status messages

## Contact form

The static site uses Formspree to deliver contact-form submissions. Confirm that
the form at `https://formspree.io/f/xzerjzel` is active and that its recipient
address is configured in the Formspree dashboard. Do not put recipient
addresses, passwords, or API keys in the portfolio files.

The form submits `name`, `email`, and `message` with a `POST` request. The page
shows a success message only after Formspree returns a successful response. If
submission fails, the entered message remains in the form and the page offers
LinkedIn as an alternative.

## Publish with GitHub Pages

1. Create a GitHub repository for the portfolio. For a personal site at
   `https://YOUR-USERNAME.github.io/`, name it `YOUR-USERNAME.github.io`.
2. Upload the files in this folder to the repository's top level; do not nest
   them inside another `Portfolio-main` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose
   `main` and `/(root)`, then save.
5. Wait for GitHub Pages to publish the site. The Pages settings screen will
   show the published address.

For a project repository with a URL such as
`https://YOUR-USERNAME.github.io/portfolio/`, the relative page links still
work.

## Before sharing

- Confirm that the wording, graduation date, job descriptions, and project
  statuses are current.
- Confirm the LinkedIn link, and configure and test the contact form endpoint.
- Add screenshots or a demo when a project is ready to share.
- Google Fonts are used when available; the site falls back to system fonts.
