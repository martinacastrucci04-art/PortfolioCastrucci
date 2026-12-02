# CI/CD pipeline

This document describes how the portfolio is checked, built and published to GitHub Pages. The pipeline is a single GitHub Actions workflow: [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml).

## Overview

```
push / pull request to main
          │
          ▼
┌───────────────────────────┐        push to main or manual run only
│ build: lint and build     │ ───────────────────────────────────────┐
│  checkout → Node 22 →     │                                        ▼
│  npm ci → lint → build →  │                          ┌──────────────────────────┐
│  404 fallback → check →   │                          │ deploy: GitHub Pages     │
│  upload artifact          │                          │  actions/deploy-pages    │
└───────────────────────────┘                          └──────────────────────────┘
```

- **Continuous integration:** every push and pull request to `main` is linted and built. A failing lint, type error or build marks the run as failed, so a broken change is caught before it is published.
- **Continuous deployment:** a push to `main` (or a manual run) also publishes the built site.

## Triggers

| Trigger | Runs build | Runs deploy |
| --- | --- | --- |
| Push to `main` | yes | yes |
| Pull request to `main` | yes | no |
| Manual run (Actions tab → Run workflow) | yes | yes |

## Jobs and steps

### `build` – Lint and build

All commands run inside the `MarsProject` folder.

| Step | What it does |
| --- | --- |
| Check out the repository | `actions/checkout` downloads the code. |
| Set up Node.js | `actions/setup-node` installs Node 22 and caches npm downloads, keyed on `package-lock.json`. Vite 8 needs Node 20.19+ or 22.12+. |
| Install dependencies | `npm ci` installs exactly the versions in `package-lock.json`, so builds are repeatable. |
| Lint | `npm run lint` runs ESLint on the TypeScript and React code. |
| Type-check and build | `npm run build` runs `tsc -b` (type check) and `vite build`, writing the site to `MarsProject/dist`. |
| Add the 404 fallback page | Copies `dist/index.html` to `dist/404.html` (see below). |
| Check the build output | Fails the run if `index.html` or `404.html` is missing, or if `index.html` does not contain the expected base path. |
| Upload the site | `actions/upload-pages-artifact` packages `dist` as the Pages artifact. Skipped for pull requests. |

### `deploy` – Deploy to GitHub Pages

Runs only after `build` succeeds, and not for pull requests. It uses `actions/deploy-pages` to publish the artifact to the `github-pages` environment; the environment's URL is the address of the live site.

## Design decisions

**Base path.** GitHub Pages serves a project site from `https://<user>.github.io/<repository-name>/`, not from the domain root. The workflow sets `BASE_PATH` to `/<repository-name>/`, taken from the repository name, and `vite.config.ts` passes it to Vite as `base`. In the code, every internal link goes through `withBase()` in `src/paths.ts`, and `getRoute()` removes the base before choosing the page. Without `BASE_PATH` the base is `/`, which is what Vercel and the local development server use, so the same code works in all three places.

**404 fallback.** The site is a single-page app: the browser loads `index.html` and the app picks the page from the URL. GitHub Pages cannot rewrite URLs, so opening `/about` directly would normally show a 404 page. Copying `index.html` to `404.html` makes Pages serve the app for unknown paths, and the app then shows the right page. Vercel does the same with the rewrite in `MarsProject/vercel.json`.

**Least privilege.** The workflow has read-only access to the repository by default. Only the `deploy` job gets the `pages: write` and `id-token: write` permissions that publishing needs.

**One deployment at a time.** The `deploy` job uses a `pages` concurrency group without cancelling, so two pushes in quick succession are deployed in order and never overlap.

**Official actions only.** The workflow uses only actions published by GitHub (`actions/checkout`, `actions/setup-node`, `actions/upload-pages-artifact`, `actions/deploy-pages`), pinned to major versions.

## One-time setup

1. Push the repository to GitHub, including the `.github` folder.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. The workflow starts on the next push to `main`, or run it by hand with **Run workflow**.
5. When the `deploy` job is green, the site is live at `https://<user>.github.io/<repository-name>/`.

## Checking a run

- Open the **Actions** tab and select the run. Each job lists its steps; open a step to read its log.
- A green tick on the commit in the repository means the workflow passed.
- Pull requests show the `build` result at the bottom of the conversation.

## Troubleshooting

| Symptom | Likely cause and fix |
| --- | --- |
| `deploy` fails with a Pages error | Pages is not set to **GitHub Actions** (setup step 3). |
| The site loads without styles or images | The build ran without the right `BASE_PATH`. Check the "Check the build output" step and the `BASE_PATH` value at the top of the workflow. |
| Opening a page URL directly shows a GitHub 404 page | `dist/404.html` is missing. Check the "Add the 404 fallback page" step. |
| `npm ci` fails | `package.json` and `package-lock.json` are out of sync. Run `npm install` in `MarsProject` and commit the updated lock file. |
| Lint step fails | Run `npm run lint` locally and fix the reported lines. |

## Reproducing the pipeline locally

```bash
cd MarsProject
npm ci
npm run lint
BASE_PATH=/PortfolioCastrucci/ npm run build
cp dist/index.html dist/404.html
npm run preview
```

`npm run preview` serves the result; with this base path the site is at `http://localhost:4173/PortfolioCastrucci/`.
