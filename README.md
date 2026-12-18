# [Yassine Kraiem](https://yassinekraiem.com)

My personal website, with projects, experience, research, writing, and a short introduction.

## Preview locally

Run `python3 -m http.server 4173 --bind 127.0.0.1 --directory public` from the repository root and open [the local site](http://127.0.0.1:4173/). The site uses plain HTML, CSS, and JavaScript. There are no dependencies to install.

## Edit the site

- Edit the profile, projects, experience, research, writing, About section, and contact dialog in `public/index.html`. Keep existing section and article IDs stable so shared links continue to work.
- Adjust layout and theme colors in `public/site.css`. Navigation, the theme switch, the contact dialog, and the New York clock live in `public/site.js`.
- The portrait, project illustrations, and Inter font and license are in `public/assets/`. The résumé, thesis, and poster stay at their original paths in `public/`.

Vercel serves `public/` from the production branch `main`. The redirects in `vercel.json` keep links to the previous pages working on the deployed site.
