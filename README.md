# Sakthivel M | Portfolio

React, TypeScript, Vite and Tailwind CSS. Use Node.js 22.12+ or Node.js 24 with npm.

## Local development

Open the directory containing package.json in VS Code. Run these commands in its terminal.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The source index.html requires the development server.

## Production

```sh
npm run build
npm run preview
```

The build checks TypeScript and writes the deployable site to dist.

## Deploy on Vercel

1. Extract the ZIP and push the contents to a new GitHub repository. Keep package.json and vercel.json at the repository root.
2. In Vercel, create a new project and import that repository.
3. Use the Vite preset, npm run build and dist. These settings are included in vercel.json.
4. Deploy. No environment variables are required.

Alternatively, run `npx vercel` from this directory for a preview, then `npx vercel --prod` when ready to publish.

## Editing

- Update personal details, projects and links in src/data/profile.ts.
- Replace the portrait and thumbnails in public/images.
- Edit sections in src/components and page order in src/App.tsx.
- Update styles in src/index.css and the scroll palette in src/hooks/useScrollTheme.ts.

The contact form opens the visitor's email app. Your phone number and email are public on the deployed site.
