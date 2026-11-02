# isaacdelalama.dev

Isaac De La Lama’s personal portfolio. A responsive, dependency-free static site, designed as a collection of engineering work rather than a copy of the resume.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8765 --directory site
```

Open http://localhost:8765. No build step or package installation is required.

## Content and design

- Professional work: Watchtower, KOBRA, and payment systems at InvoiceCloud.
- Independent projects: Wisp, Agent Pixel Art, and Agent Canvas, with expandable implementation notes.
- Self-hosted infrastructure: container image delivery, routing, monitoring, and scoped recovery practices.
- Background, technical tools, contact details, and a downloadable resume.

The layout uses a restrained paper-and-ink palette, blue annotations, serif headings, and a desktop contents rail that becomes inline navigation on small screens. All content, anchor navigation, and expandable notes work without JavaScript. The small script updates the footer year and highlights the visible section in the index. Typography uses system fonts; there are no third-party font, script, or analytics requests.

Edit `site/index.html` for content, `site/styles.css` for layout, and `site/print.css` for print styling. Project diagrams and the sprite are illustrative, not application screenshots. Project descriptions are based on their READMEs; infrastructure descriptions reflect documented deployments and intentionally scope recovery claims to Wisp.

## Resume source and PDF

The editable resume is `resume/index.html`. The downloadable copy is `site/Isaac-De-La-Lama-Resume.pdf`. Keep both updated together. The PDF is exported with Chromium’s print renderer, using the source’s Letter page size and margins. It should remain one page with selectable text.

To export with `playwright-cli` installed, serve the repository root in a separate terminal:

```sh
python3 -m http.server 8766 --bind 127.0.0.1
```

Then run the following from the repository root:

```sh
playwright-cli -s=resume-export open http://127.0.0.1:8766/resume/
playwright-cli -s=resume-export run-code 'async page => { await page.pdf({path: "site/Isaac-De-La-Lama-Resume.pdf", preferCSSPageSize: true, printBackground: true}); }'
playwright-cli -s=resume-export close
```

Inspect the result for pagination, complete content, and working contact links before publishing.

## Container

The existing Dockerfile serves `site/` using NGINX:

```sh
docker build -t isaacdelalama-portfolio .
docker run --rm -p 8080:80 isaacdelalama-portfolio
```

The resume source is kept outside the published site directory; only its exported PDF is served.

## Checks

```sh
node --check site/script.js
git diff --check
```

Check section navigation, keyboard access to implementation notes, the PDF download, print layout, and narrow-screen overflow when changing the site. Browser verification for this revision covered widths 320, 375, 390, 760, 768, 1024, and 1440 pixels; all four expandable notes; anchor targets; and the PDF response. The exported resume was checked for a single Letter page and complete text.
