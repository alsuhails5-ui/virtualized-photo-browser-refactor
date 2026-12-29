# Frame — Virtualized Photo Browser

A modular React + TypeScript photo browser starter with a custom virtualized grid, category filters, search, responsive layouts, and a keyboard-accessible photo viewer.

> **Important assignment note:** This package is a reconstructed implementation because the original Virtualized Photo Browser source/repository was not available. It is not possible to prove that this is a pure refactor or that every behaviour of the previous assignment is unchanged. Use it as a complete replacement baseline, not as evidence of an exact before/after refactor.

## Features
- Virtualized photo grid: only visible rows plus overscan are mounted.
- Search across photo title, photographer, and category.
- Category filtering.
- Photo viewer with previous/next buttons and keyboard navigation (← / → / Escape).
- Responsive layout and accessible button labels.
- Strict TypeScript, ESLint, and Prettier.
- Vercel-ready Vite configuration.

The demo catalogue uses Picsum image URLs and does not require an API key.

## Requirements
- Node.js 20.9+ (Node 22 LTS recommended)
- npm

## Run locally (Windows PowerShell)
```powershell
cd path\to\virtualized-photo-browser
npm install
npm run dev
```
Open the localhost URL printed by Vite.

## Quality checks
```powershell
npm run typecheck
npm run lint
npm run format:check
npm run build
```
Fix formatting with `npm run format` and lint issues with `npm run lint:fix`.

## Project structure
```text
src/
  app/
    App.tsx
  components/
    gallery/
      CategoryTabs.tsx
      PhotoCard.tsx
      VirtualizedGallery.tsx
    layout/
      TopBar.tsx
    viewer/
      PhotoViewer.tsx
  data/
    photos.ts
  hooks/
    useVirtualGrid.ts
  styles/
    global.css
  types/
    photo.ts
  main.tsx
```

## Virtualization
`useVirtualGrid` calculates the number of columns, row offsets, visible row range, and overscan. `VirtualizedGallery` renders only the returned visible items inside a spacer canvas with the full scroll height.

## Keyboard controls
- `ArrowLeft`: previous photo
- `ArrowRight`: next photo
- `Escape`: close viewer

## Deploy to Vercel
1. Push the project to GitHub.
2. In Vercel choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**.
4. Root directory: repository root.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Deploy. No environment variables are required.

## Suggested Git commit
```bash
git add .
git commit -m "refactor: improve photo browser code structure"
```

For this reconstructed baseline, that commit message should only be used if you clearly understand the source project was rebuilt rather than refactored from the unavailable original.
