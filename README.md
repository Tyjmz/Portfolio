# Tyler James — Portfolio

A responsive portfolio built with HTML and CSS. It is ready to publish with
GitHub Pages and does not need a build step.

## Pages and shared files

- `index.html`: introduction and the projects
- `projects.html`: project details, skills, and links
- `about.html`: background, interests, and tools
- `contact.html`: contact form, plus LinkedIn and GitHub links
- `areas_of_interest.html` and `interests.html`: send old links to `about.html`
- `styles.css`: shared layout and responsive styling
- `contact.js`: contact form submission and status messages
- `fonts/`: Schibsted Grotesk, hosted with the site (SIL Open Font License)

The site colors come from `images/tyler-and-dog.jpg`. `images/beach-edge.png`
and `images/beach-sky.png` are the edges of that photo, stretched so the beach
fills the homepage. If you replace the photo, remake those two files.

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
