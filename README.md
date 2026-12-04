# monorepo-vite-apps

A small npm-workspaces monorepo with two independent Vite + React + TypeScript apps and one shared package.

| Path | What it is |
|------|-----------|
| `apps/todo-list` | To-do list app (add, check off, delete tasks) |
| `apps/fitness-tracker` | Fitness tracker (log workouts, weekly total) |
| `packages/shared` | `@acme/shared` — `Button` component and date helpers used by both apps |

Each app has its own `package.json`, `index.html`, `vite.config.ts` and `vercel.json`, and is built and deployed on its own.

## Getting started

```bash
npm install

npm run dev:todo      # to-do list on http://localhost:5173
npm run dev:fitness   # fitness tracker on http://localhost:5174

npm run build         # build every app
npm run build:todo    # build one app
npm run build:fitness
```

## Deploying

Create one Vercel project per app and set its **Root Directory** to `apps/todo-list` or `apps/fitness-tracker`. Each folder contains its own `vercel.json`.
