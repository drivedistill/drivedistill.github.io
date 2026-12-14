# DriveDistill project website

Static project website for [DriveDistill](https://github.com/jehrenstonemann/DriveDistill).

Website: https://drivedistill.github.io/

## Publish with GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then click **Save**.
4. Wait for the **pages build and deployment** run in **Actions** to finish.
5. Open the website URL above. The Pages settings also provide a **Visit site** link.

The site has no build step. `.nojekyll` publishes the static files directly.
Future commits pushed to `main` publish automatically after Pages is enabled.
The site is published at the root URL because the `drivedistill` organization
owns the matching `drivedistill.github.io` repository.

## Edit and preview

- `site.config.js`: authors, profile links, code link, citation and videos.
  Omit an author's `url` to show a plain name without an underline.
- `index.html`: content and static fallback labels.
- `styles.css`: appearance and responsive layouts.
- `app.js`: metadata rendering, video controls and citation copying.
- `assets/`: images and the parking-exit driving-comparison video.
- `night-driving.mp4` and `post-hoc-commentary.mp4`: published video clips.

Preview locally from this directory:

```bash
python -m http.server 8000
```

Open http://localhost:8000/. No JavaScript package installation is required.
