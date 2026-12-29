# Tyler James — Portfolio

A responsive portfolio built with HTML, CSS and a little JavaScript. It is
published with GitHub Pages and does not need a build step.

## Pages and shared files

- `index.html`: introduction and the projects
- `projects.html`: project details, skills, and links
- `about.html`: background, interests, and tools
- `contact.html`: contact form, plus LinkedIn and GitHub links
- `areas_of_interest.html` and `interests.html`: send old links to `about.html`
- `styles.css`: shared layout and responsive styling
- `contact.js`: contact form submission and status messages
- `files/Tyler-James-Resume.pdf`: the résumé people can download. To update it,
  replace the file and keep the same name
- `sitemap.xml`: the list of pages for search engines. Add new pages here
- `images/link-preview.jpg`: the card people see when the site is shared as a link
- `kaya.js`: Kaya the Doberman. She trots along as people scroll, fetches the ball
  and sends up hearts when petted. She is off for visitors who ask for reduced
  motion, and "Hide Kaya" in the footer turns her off
- `fonts/`: Gabarito for headings and Atkinson Hyperlegible Next for text, hosted
  with the site (SIL Open Font License)

The green comes from the forest in `images/TylerJames_headshot.jpg`. The dog and
the tennis ball are SVG drawings of Kaya, who is in
`images/tyler-and-dog.jpg`.

Project screenshots were taken from the project repositories in December 2026.
`images/floor-plan.webp` and `images/building-use-survey.webp` use the app's
built-in sample layout, not real survey data. The storm print in
`images/alt-text-draft.webp` is a public domain image from Smithsonian Open
Access.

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

GitHub Pages is already on for this repository. It publishes the `main` branch
to `https://tyjmz.github.io/Portfolio/`, so anything merged into `main` goes
live there within a few minutes. Links between pages are relative, so they work
under the `/Portfolio/` path.

## Search engines and link previews

Each page has a canonical address and link preview tags in its `<head>`.
`index.html` also has a structured profile (JSON-LD). If the site moves to a new
address, update those tags, the profile and `sitemap.xml`. Keep the profile in
step with the facts shown on the site.

## Before sharing

- Confirm that the wording, graduation date, job descriptions, and project
  statuses are current.
- Confirm the LinkedIn link, and configure and test the contact form endpoint.
- Add screenshots or a demo when a project is ready to share.
