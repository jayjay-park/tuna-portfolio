# Huseyin Tuna Erdinc — research portfolio

A separate, responsive portfolio for Huseyin Tuna Erdinc, built from the supplied CV. It does not modify the Jayjay Park or Yongsoo Park sites.

## Preview

Requires Node.js (no package installation):

```sh
node build.mjs
node serve.mjs
```

Open http://localhost:4175. Use the `PORT` environment variable for another port.

## Edit

- `content.mjs`: identity, nine selected publications, research summaries, and experience.
- `build.mjs`: home page, archive page, metadata, research gallery cards, and accessible research dialogs.
- `styles.css`: responsive layout and typography (18px body text on desktop).
- `site.js`: mobile menu, publication filters, and research dialogs with full-figure zoom and keyboard dismissal.
- `assets/`: user-provided portrait, favicon, supplied CV, and original paper figures.

The static website is generated into `dist/`. The pages and filters work without a backend. External Google Fonts are optional: local system-font fallbacks are included. The main content and publications remain readable without JavaScript.

## Clone and collaborate

Clone this repository using its GitHub URL, then open the cloned folder in your editor. Run `node build.mjs` and `node serve.mjs` from that folder to preview it locally.

Edit the source files listed above. The generated `dist/` folder is ignored by Git; it is rebuilt from the source.

For a change you want someone else to review:

```sh
git switch -c update-portfolio
# Edit the files, then check the local preview.
git add .
git commit -m "Update portfolio"
git push -u origin update-portfolio
```

Open a pull request on GitHub to review and merge the change. A collaborator needs repository access to push branches to the same repository. Before starting later work, switch to `main` and run `git pull --ff-only` to get the latest version.

## GitHub Pages

The included workflow checks the build on pushes to `main`, or by manual dispatch. To publish the website, select **Settings → Pages → Build and deployment → GitHub Actions**, then create the repository variable `ENABLE_GITHUB_PAGES` with value `true` under **Settings → Secrets and variables → Actions → Variables**. Deployment is skipped until that variable is enabled.

Set the repository variable `SITE_URL` to `https://jayjay-park.github.io/tuna-portfolio` to generate canonical metadata and a sitemap. No GitHub username is embedded in the website source, so it can also be hosted in another repository.

All local links are relative and support both root and project GitHub Pages sites. The static ZIP contains the contents of `dist/`; the source ZIP includes the build files and workflow.

## Content provenance

- Primary source: `cv-erdinc (1).pdf`, supplied by the user.
- Portrait: user-provided `tuna.JPG`, displayed in the profile card.
- SAGE: https://arxiv.org/abs/2604.00307 and https://github.com/slimgroup/SAGE
- OpenSeisML: https://arxiv.org/abs/2605.20539
- 2024 geostatistics: https://slimgroup.github.io/IMAGE2024/erdinc2024SEG/abstract.html
- 2023 leakage augmentation: https://slimgroup.github.io/IMAGE2023/DetectabilityWithVision/abstract.html
- Other paper links follow the CV's DOI/arXiv records.

The research gallery uses cropped previews of the paper figures as image cards. Hover or keyboard focus reveals a short preview; clicking opens a brief research description, paper links, and the complete figure with zoom. On touchscreens, the preview is always visible and the card banner scrolls horizontally. Without JavaScript, the cards link directly to the papers.

Full figures in the research dialogs retain the original panels, colors, axes, and legends. Each has a caption and source credit. The captions on the website are summaries; the paper links provide the original captions and context. `researchFigures` in `content.mjs` stores the asset metadata.

| Asset | Figure and source | License / credit |
| --- | --- | --- |
| `assets/research/sage-field-results.png` | [SAGE, Figure 4](https://arxiv.org/html/2604.00307v1#S3.F4) | Erdinc et al. (2026), CC BY 4.0; preliminary field-data results |
| `assets/research/openseisml-well-tied-seismic.png` | [OpenSeisML, Figure 7](https://arxiv.org/html/2605.20539v1) | Bhar et al. (2026), CC BY 4.0 |
| `assets/research/co2-leakage-workflow.png` | [Enhancing CO₂ Leakage Detectability via Dataset Augmentation, Figure 1](https://slimgroup.github.io/IMAGE2023/DetectabilityWithVision/abstract.html) | Erdinc et al. (2023), original author-hosted figure |

SAGE and OpenSeisML figures contain information provided by the North Sea Transition Authority and/or other third parties, acknowledged in their source papers. The source image files and the complete figures in the dialogs are unchanged; gallery previews are cropped with CSS. Original download URLs are stored in `content.mjs`.

SAGE's distribution is described as a **proxy posterior**. The NeurIPS 2023 contribution is explicitly a **workshop spotlight**. The selection follows the nine CV entries; it is not presented as a complete bibliography. No unprovided performance metrics or industry-confidential figures are included. Internship descriptions and educational dates follow the CV. Check that the supplied CV is the version intended for public download before deploying publicly.
