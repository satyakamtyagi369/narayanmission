# Asset manifest

All images live in `client/public/assets/images/` and are referenced by absolute path (for example `/assets/images/hospital-building.jpg`). No remote image URLs are used.

| File | Purpose | Status |
|---|---|---|
| `swami-narayan-mission-logo.jpg` | Society emblem, used in header and footer | Copied from supplied `logo_of_ashram__1_.jpg`. Black background is clipped by a circular crop. Replace with a transparent PNG/SVG if available. |
| `hospital-building.jpg` | Hospital exterior, hero and services | Copied from supplied `Hospital_Photo.jpeg`. **Confirm this is the Sheeshamjhadi building before publishing.** |
| `hospital-board-conditions-1.jpg` | Historical notice board photo (Services page) | Copied from supplied `diseasesone.jpeg`. Shows historical claims; not evidence of current treatment. |
| `hospital-board-conditions-2.jpg` | Historical notice board photo (Services page) | Copied from supplied `diseasestwo.jpeg`. Same caveat. |
| `founder-portrait-placeholder.svg` | Founder page portrait | **PLACEHOLDER.** Replace with an approved portrait named `founder-portrait.jpg` and update `FounderPage.jsx`. |
| `gallery-history-01.svg`, `gallery-history-02.svg` | Gallery: hospital history | **PLACEHOLDERS.** Replace with real photos keeping the same names, or update `data/content.js`. |
| `gallery-founder-01.svg` | Gallery: founder | **PLACEHOLDER.** |
| `gallery-ashram-01.svg`, `gallery-ashram-02.svg` | Gallery: ashram activities | **PLACEHOLDERS.** |
| `gallery-community-01.svg`, `gallery-community-02.svg` | Gallery: community activities | **PLACEHOLDERS.** |
| `favicon.svg` | Browser tab icon | Simple generated icon. Replace with the official mark if available. |

## Deliberately NOT included

| Supplied file | Reason |
|---|---|
| `HOSPITAL_LOGO.jpg` | The emblem reads "N.G.D. Homoeopathic Pharmacy College & Hospital", which appears to be a different institution. Do not use it as this hospital's logo unless the hospital confirms it. |

## How to replace a photo

1. Copy the real file into `client/public/assets/images/` using the same filename (or a new name).
2. If the filename changed, update the path in the matching page or in `client/src/data/content.js`.
3. Write descriptive alt text in the page code; do not leave alt text as a filename.
4. Run `npm run build` and check the page.
