# Martina Castrucci – Portfolio

Personal portfolio of Martina Castrucci, Interaction & Experience Designer. It was built for the CS6041 Interactive Media Project/Workshop module at the University of Limerick.

**Live site:** https://martinacastrucci04-art.github.io/PortfolioCastrucci/

The same code is also published on Vercel: https://portfolio-castrucci.vercel.app

## Pages

| Route | Content |
| --- | --- |
| `/` | Home: introduction and contact links |
| `/about` | About me, skills and CV download |
| `/projects` | Overview of the project categories |
| `/projects/Videography` | Film camera commercial with video player, credits and process |
| `/projects/plant-buddy` | Plant Buddy product and app concept, with image galleries |
| `/projects/swordmaiden` | Swordmaiden 3D character, with process |
| `/projects/modelling` | 3D modelling index (project pages still to come) |

## Built with

- [React](https://react.dev) 19 and TypeScript
- [Vite](https://vite.dev) 8 for development and builds
- ESLint with the React Hooks and TypeScript rules
- Plain CSS, with responsive layouts and hover transitions
- GitHub Actions and GitHub Pages for deployment

## Project structure

```
.
├── .github/workflows/deploy.yml   CI/CD pipeline (lint, build, deploy)
├── docs/ci-cd-pipeline.md         Technical documentation of the pipeline
└── MarsProject/                   The website
    ├── public/                    CV, favicon and video, served as they are
    ├── src/
    │   ├── Components/            Header, Footer, PageLayout and the shared project-page parts
    │   ├── Pages/                 One component per page, with its content at the top
    │   ├── assets/                Images imported by the pages
    │   ├── App.tsx                Route table: maps the URL to a page
    │   ├── paths.ts               Base-path helpers used by every internal link
    │   └── main.tsx               Entry point
    └── vite.config.ts
```

Each page is a React component. The project pages (`Videography`, `PlantBuddy`, `SwordMaiden`) keep their text and images in one `project` object at the top of the file and render it with the shared components in `Components/ProjectDetail.tsx`, so adding a project means writing a new data object rather than new markup.

## Run it locally

You need Node.js 20.19 or newer (or 22.12+).

```bash
cd MarsProject
npm install
npm run dev       # development server with hot reload
npm run lint      # ESLint
npm run build     # type-check and production build into dist/
npm run preview   # serve the production build locally
```

To check the build as GitHub Pages serves it, set the base path first:

```bash
BASE_PATH=/PortfolioCastrucci/ npm run build
```

## Deployment

Every push to `main` is built and deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`. Pull requests are built and linted but not deployed. See [docs/ci-cd-pipeline.md](docs/ci-cd-pipeline.md) for how the pipeline works, how to set it up and how to fix common problems.

## Version control

Work is committed in small steps with messages that say what changed and why, for example removing leftover notes, refactoring shared components, and adding base-path support before the pipeline. `git log` shows the history.
