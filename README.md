# Ghani · Software portfolio

[**Open live demo**](https://ghaaani.github.io/) · [Français](README.fr.md) · [Code](./app.js) · [Test](tests/smoke.py)

A bilingual portfolio of seven software projects for creative work, education, administration and e-commerce. Six cards link to a working browser demo. Every card has source code and a case study with a suggested test.

![Ghani · Software portfolio — desktop preview](preview.webp)

## Try it in a minute

1. Browse the [English](https://ghaaani.github.io/?lang=en) or [French](https://ghaaani.github.io/?lang=fr) edition. Use the arrow buttons to preview the seven projects.
2. Filter by Creative, Automation, Education or E-commerce. Open **Case study** to see the problem, design choice and a quick task to try. Press Escape to return.
3. Compare [CreatorFlow](https://ghaaani.github.io/creatorflow/) and [VisionForge](https://ghaaani.github.io/visionforge-ai/) for media workflows. Explore [Course Automation](https://ghaaani.github.io/epg-course-automation/) and [OmniDesk](https://ghaaani.github.io/omnidesk-ai/) for review workflows. Try [EduCore](https://ghaaani.github.io/educore-lms/) and [CampusOS](https://ghaaani.github.io/campus-os/) for academic workflows. The [Laravel storefront](https://github.com/Ghaaani/siteweb-ecommerce) needs PHP and a database, so its card opens the source code and install guide.

## How it works

- The static HTML contains the navigation, introduction, featured project and profile. CSS handles responsive cards and reduced-motion preferences. The native dialog supports keyboard dismissal.
- In `app.js`, each entry holds a repository slug, category, technology list, background color and four strings per language. The first describes the project. The remaining three form the case study.
- To add a project, append an entry, copy its approved screenshot into `images/<slug>.webp`, and verify its live URL and guide paths. Set `codeOnly: true` for a project without a browser demo. The course repository uses French as its default README. Adjust the expected catalog size in the test.
- Language is encoded in the URL. The site loads local screenshots without authentication, tracking scripts, or third-party fonts.

## Run locally

Clone the repository and serve the static files with Python 3. No build step or API key is required for the web app.

```sh
git clone https://github.com/Ghaaani/ghaaani.github.io.git
cd ghaaani.github.io
python -m http.server 8080 --bind 127.0.0.1 --directory .
```

Open [localhost:8080](http://127.0.0.1:8080/). GitHub Pages serves `main` → `/`.

## Verification

The smoke test checks screenshot loading, carousel controls, all seven case studies, category filters, navigation to the correct French guide, language persistence and phone-width overflow. It runs locally without following external links.

In a second terminal at the repository root, run the browser test against the local site.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

## Scope and limitations

This is a portfolio of working browser demonstrations. Application scope varies by project. The demos avoid production credentials and real student records. Read the individual guides for optional desktop and server components. Screenshots are static snapshots and should be refreshed when the applications change.

## Design reference

[GitHub · Profile and résumé](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume) — each featured project includes a concrete problem and a small, verifiable task.
