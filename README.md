# headless-company-cms-website

A company website built with **Next.js 16 (App Router)** and **Tailwind CSS v4**, with every page's content
coming from a **Sanity** headless CMS.

## Tech stack

| Concern         | Choice                                                                        |
| --------------- | ----------------------------------------------------------------------------- |
| Framework       | Next.js 16, App Router (React Server Components, `generateStaticParams`, ISR) |
| Styling         | Tailwind CSS v4                                                               |
| CMS             | Sanity (Studio config lives in this repo: `sanity.config.ts`)                 |
| Client data     | TanStack React Query                                                          |
| Icons           | lucide-react                                                                  |
| Quality         | ESLint (flat config) + Prettier, Vitest + Testing Library                     |
| Git hooks       | Husky + lint-staged + commitlint (conventional commits)                       |
| Package manager | pnpm                                                                          |

## Getting started

```bash
pnpm install
cp .env.example .env.local   # Next.js app
cp .env.example .env         # Sanity Studio
# fill in the Sanity project id in both files
pnpm dev          # website on http://localhost:3000
pnpm studio:dev   # Sanity Studio on http://localhost:3333
```

## Scripts

| Script               | What it does                              |
| -------------------- | ----------------------------------------- |
| `pnpm dev`           | Start the Next.js dev server              |
| `pnpm build`         | Production build                          |
| `pnpm lint`          | ESLint + Prettier check                   |
| `pnpm lint:fix`      | Auto-fix lint and formatting issues       |
| `pnpm typecheck`     | TypeScript type check                     |
| `pnpm test`          | Run unit tests once                       |
| `pnpm test:coverage` | Run unit tests with a coverage report     |
| `pnpm studio:dev`    | Start Sanity Studio locally               |
| `pnpm studio:deploy` | Deploy Sanity Studio to `*.sanity.studio` |

## Git hooks

| Hook         | Runs                                                     |
| ------------ | -------------------------------------------------------- |
| `pre-commit` | `lint-staged`: ESLint `--fix` + Prettier on staged files |
| `commit-msg` | commitlint: `<type>(<scope>): <subject>`                 |
| `pre-push`   | `pnpm lint`, `pnpm typecheck`, `pnpm test`               |

Allowed commit types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

## Project structure

```
src/
  app/          Next.js routes, layouts and route handlers (App Router)
  lib/
    cms/        Sanity client, GROQ fetch wrapper, image URL builder
    errors/     custom error classes
    query/      React Query client factory
  providers/    app-wide React providers
  sanity/       CMS content models (schema types) for the Studio
  test/         test setup
```
