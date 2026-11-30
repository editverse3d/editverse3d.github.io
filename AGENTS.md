# EditVerse3D project website

This repository inherits [pages/AGENTS.md](../AGENTS.md).

## Maintenance

- Maintain this website locally and publish through GitHub Pages, independently
  of the research server.
- Author information follows the user-confirmed version: Guosheng Lin is the
  corresponding author. Keep this convention when reconciling external metadata.
- Keep the paper and supplementary PDFs on Google Drive, outside this repository. To publish a
  revised PDF, upload it as a new version of the file linked by the corresponding
  Paper or Supp button. Open the same link while signed out and verify that it
  displays the revised PDF.
- When changing shared resource links or formal citation information, check
  consistency with `../cuteyyt.github.io/`.

## Local preview

Run this command from the repository root:

```text
python -m http.server 0 --bind 127.0.0.1
```

Port `0` selects an available port; use the URL printed in the terminal.
No build step is needed.

Keep temporary review artifacts in the ignored `output/` directory, outside Git
and published content.

## Publication

- GitHub Pages automatically publishes the root directory of `main`; no local
  build or deployment script is needed. Pushing `main` triggers publication.
- Obtain explicit user authorization before pushing or publishing. After
  publication, check the deployment result and live website.
