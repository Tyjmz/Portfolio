# Tyler James — Portfolio

A responsive portfolio made with HTML and CSS. It is set up for the NRS Projects web server at Cal Poly Humboldt and does not need a build step.

## Pages

- `index.html` — introduction, background, areas of focus, and featured project
- `projects.html` — current Omeka S work
- `interests.html` — interests and learning goals
- `styles.css` — shared layout and responsive styling
- `me.jpg` — add your photo with this filename; the home page references it

All page and stylesheet links use relative paths, so the site works in `public_html` or a subfolder beneath it.

## Publish on NRS Projects

1. Connect to `nrs-projects-ssh.humboldt.edu` using your NRS Projects username and an SSH/SFTP client. If you are off campus, connect to the Humboldt GlobalProtect VPN first.
2. In your NRS home directory, create or open `public_html`.
3. Upload the site files directly into `public_html`, and place your `me.jpg` photo there too, beside `index.html` and `styles.css`. Do not upload the enclosing `Portfolio-main` folder itself.
4. Visit `https://nrs-projects.humboldt.edu/~YOUR_NRS_USERNAME/`, replacing the placeholder with your NRS Projects username.

If you put the files in `public_html/portfolio/`, the address will end in `/~YOUR_NRS_USERNAME/portfolio/` instead. The server needs the files to be world-readable and each directory in the public path to be world-executable; follow the permissions guidance provided for your NRS account if the site returns a permission error.

## Before sharing

- Confirm the wording, graduation date, job descriptions, and project status are current.
- Add links to your GitHub profile, project repositories, and a contact method if you want visitors to reach you.
- Add screenshots or a demo when a project is ready to share.
- The site uses Google Fonts when available and falls back to system fonts.
