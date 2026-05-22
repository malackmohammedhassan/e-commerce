# REVUP Image Agent

This agent creates the `public/_reference/` board folders and downloads **reference images only** for REVUP using the queries from `docs/image-sourcing-reference.md`.

## Place these files here

Copy the whole `tools/image-agent/` folder into:

`E:\PROJECTS\e-commerce\ecom_1\tools\image-agent\`

The markdown source file should exist at:

`E:\PROJECTS\e-commerce\ecom_1\docs\image-sourcing-reference.md`

## What it does

- Reads the board file names and queries from the markdown reference.
- Creates folders under `public/_reference/`.
- Downloads images from **Pexels** and **Unsplash** when keys are provided.
- Skips Pinterest/fashion-archive pages because those usually need manual review and often do not expose direct image files safely.
- Saves a `manifest.json` in each board folder and a global `_manifest.json` in `public/_reference/`.

## Supported providers

- **Pexels API**: recommended, simple and solid.
- **Unsplash API**: optional secondary source.

## API keys

PowerShell session variables:

```powershell
$env:PEXELS_API_KEY="YOUR_PEXELS_KEY"
$env:UNSPLASH_ACCESS_KEY="YOUR_UNSPLASH_KEY"
```

## Install

```powershell
cd "E:\PROJECTS\e-commerce\ecom_1\tools\image-agent"
npm install
```

## Run

```powershell
node .\search-and-download.mjs --project-root "E:\PROJECTS\e-commerce\ecom_1" --reference-md "E:\PROJECTS\e-commerce\ecom_1\docs\image-sourcing-reference.md" --per-board 6
```

## Output

- `public\_reference\01-mood-lighting\ref-light-01.jpg`
- `public\_reference\02-architecture-environment\ref-arch-01.jpg`
- etc.
- `public\_reference\_manifest.json`

## Important

These images are **reference boards only**, not production assets.
