# isaacdelalama.dev

Personal portfolio for Isaac De La Lama. A responsive, dependency-free static site.

## Preview locally

From the repository root:

```sh
python -m http.server 8765 --directory site
```

Open http://localhost:8765. No build step or package installation is required.

## Content

- Watchtower and KOBRA professional case study.
- Wisp and Agent Pixel Art independent projects.
- Experience, technical background, and contact details.
- Downloadable resume at site/Isaac-De-La-Lama-Resume.pdf.

Edit site/index.html for content, site/styles.css for layout, and site/print.css for print styling. Replace the PDF when updating the resume. Project diagrams are conceptual illustrations, not application screenshots.

## Container

The existing Dockerfile serves site/ using NGINX:

```sh
docker build -t isaacdelalama-portfolio .
docker run --rm -p 8080:80 isaacdelalama-portfolio
```

## Checks

```sh
node --check site/script.js
git diff --check
```

Check navigation, the PDF download, and narrow-screen layouts when changing the site. All core content and navigation work without JavaScript; the script only updates the footer year.
