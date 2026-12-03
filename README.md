# NESSEE website

Website for **NESSEE**, the Network for Exploration and Study of Solar Energetic Events.
Published at <https://nessee-sun.github.io/>. 

## Where things live

| What | File |
|---|---|
| Site title, contact details, logo | `_config.yml` |
| Top-bar menu | `_data/navigation.yml` |
| About page text | `index.html` |
| Aims (cards on About) | `_data/aims.yml` |
| Workshops | `_data/workshops.yml` |
| News (and tags) | `_data/news.yml`, `_data/news_tags.yml` |
| Guides (public resources) | `_data/guides.yml` (item kinds/icons: `_data/guide_types.yml`) |
| Organisers (Contact page) | `_data/organisers.yml` (photo links can point at any web image) |
| Logo (by Dr. Iain Hannah) | original: `images/logo/NESSEE-logo.png`/`.pdf`; web copy `NESSEE-logo-web.png`; round emblem `nessee-emblem.png` (top bar, page headers, favicon) |
| Styles | `assets/css/site.css` |
| **Presentation links** | **`presentations.yml` in the private repo `nessee-private`**, never in this repo |

## How publishing works

Every push to `main` runs `.github/workflows/deploy.yml`, which:

1. fetches `presentations.yml` from the private repo `nessee-private`;
2. builds the site with Jekyll;
3. encrypts `presentations.html` with [StatiCrypt](https://github.com/robinmoisson/staticrypt)
   using the `NESSEE_PASSWORD` secret (visitors type the password to unlock it);
4. publishes the result to GitHub Pages.

If the password secret is missing, or a plain Drive link is found in the published page,
the workflow stops rather than publish the links unprotected.

To link a workshop to its slides: give the workshop an `id:` in `presentations.yml` (private repo)
and the same value as `presentations:` in `_data/workshops.yml`. Its card then gets a
"Presentations" button that opens that workshop's box (after the password).

To update the slides list: edit `presentations.yml` in `nessee-private`, then go to this
repo's **Actions** tab → **Build and deploy NESSEE** → **Run workflow**.


