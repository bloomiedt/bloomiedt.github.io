# BLOOMiE

Website for BLOOMiE, a dance cover group from Porto Alegre, Brazil: for now only a linktree at `/links`; every other path redirects to it.

## Stack

React, React Router, TypeScript and Vite. Requires Node.js 22.22 or newer.

## Getting started

```bash
npm install
npm run dev
```

| Script            | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the development server        |
| `npm run build`   | Type-check and build for production |
| `npm run lint`    | Run ESLint                          |
| `npm run preview` | Preview the production build        |

## Editing content

Links, covers and labels are in [src/data/linktree.ts](src/data/linktree.ts).

To add a cover, save a 16:9 image (about 720 px wide) in `public/img/covers/` and add an entry at the top of `covers`. The first entry gets the "NOVO" badge.

## Deploying

`npm run build` writes the site to `dist/`. The host must serve `index.html` for every path, so that opening `/links` directly works.

## Structure

```
public/img/      Logo, banner and cover thumbnails
src/components/  One component per file, with its CSS Module
src/data/        Editable content (links, covers, labels)
src/pages/       One component per route
src/styles/      Design tokens and global styles
src/routes.tsx   Route definitions
```
