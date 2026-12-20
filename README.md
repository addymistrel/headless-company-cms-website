# headless-company-cms-website

A company website built with **Next.js 16 (App Router)** and **Tailwind CSS v4**, with every page's content
coming from a **Sanity** headless CMS.

|               | URL                                             |
| ------------- | ----------------------------------------------- |
| Website       | https://headless-company-cms-website.vercel.app |
| Sanity Studio | https://aditya-labs.sanity.studio               |

## Features

| Page                      | Rendering                                      | Content from the CMS                                                                    |
| ------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------- |
| `/` Home                  | SSG                                            | banner title, subtitle, buttons, image; at least 3 highlighted services; latest 3 posts |
| `/about` About            | SSG                                            | mission, vision, team (name, photo, designation, bio)                                   |
| `/team/[id]` Team profile | SSG                                            | one team member                                                                         |
| `/services` Services      | SSG + React Query pagination                   | title, description, pricing, image                                                      |
| `/blog` Blog              | ISR (60 s) + React Query search and pagination | title, author, date, preview                                                            |
| `/blog/[slug]` Blog post  | ISR (60 s)                                     | full post with rich text                                                                |
| `/contact` Contact        | SSG + React Query mutation                     | page text and details; submissions saved as Contact Messages                            |

Also: dark mode, server-side blog search with debounce, pagination (10 / 20 / 50), loading, empty and error states,
`sitemap.xml`, `robots.txt` and on-demand revalidation via a Sanity webhook.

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
cp .env.example .env    # one file for both Next.js and the Sanity CLI
# fill in the Sanity project id and SANITY_API_WRITE_TOKEN (see "Contact form" below)
pnpm studio:schema-deploy  # push the content models to Sanity
pnpm seed                  # import sample content
pnpm dev                   # website on http://localhost:3000
pnpm studio:dev            # Sanity Studio on http://localhost:3333
```

## Scripts

| Script                      | What it does                                                                            |
| --------------------------- | --------------------------------------------------------------------------------------- |
| `pnpm dev`                  | Start the Next.js dev server                                                            |
| `pnpm build`                | Production build                                                                        |
| `pnpm lint`                 | ESLint + Prettier check                                                                 |
| `pnpm lint:fix`             | Auto-fix lint and formatting issues                                                     |
| `pnpm typecheck`            | TypeScript type check                                                                   |
| `pnpm test`                 | Run unit tests once                                                                     |
| `pnpm test:coverage`        | Run unit tests with a coverage report                                                   |
| `pnpm studio:dev`           | Start Sanity Studio locally                                                             |
| `pnpm studio:deploy`        | Deploy Sanity Studio to `*.sanity.studio`                                               |
| `pnpm studio:schema-deploy` | Deploy the content schema to the Sanity dataset                                         |
| `pnpm seed`                 | Import sample content from `seed/content.ndjson`, skipping documents that already exist |
| `pnpm seed:reset`           | Re-import sample content, overwriting documents with the same id (loses Studio edits)   |

## Git hooks

| Hook         | Runs                                                     |
| ------------ | -------------------------------------------------------- |
| `pre-commit` | `lint-staged`: ESLint `--fix` + Prettier on staged files |
| `commit-msg` | commitlint: `<type>(<scope>): <subject>`                 |
| `pre-push`   | `pnpm lint`, `pnpm typecheck`, `pnpm test`               |

Allowed commit types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

## API routes

| Method | Path                    | Query parameters / body                | Description                                               |
| ------ | ----------------------- | -------------------------------------- | --------------------------------------------------------- |
| `GET`  | `/api/posts`            | `page`, `pageSize`, `search` (max 100) | Published blog posts, newest first                        |
| `GET`  | `/api/services`         | `page`, `pageSize`                     | Services in the order set in the CMS                      |
| `POST` | `/api/contact-messages` | JSON `{ name, email, message }`        | Stores a contact form message in the CMS                  |
| `POST` | `/api/revalidations`    | — (signed Sanity webhook body)         | Refreshes the static pages affected by a published change |

- `page` starts at `1` (default `1`). `pageSize` must be `10`, `20` or `50` (default `10`).
- `search` matches whole words or word prefixes in the title, preview text and author name; every word must match.
- Success: `{ data: Item[], meta: { page, pageSize, total, totalPages } }`.
- Errors: `{ error: { message } }` with `400` for invalid query parameters and `502` when the CMS is unreachable.
- `POST /api/contact-messages` returns `201 { data: { id, submittedAt } }`. It answers `415` when the body is not JSON, `413` over 10 KB, `400` for malformed JSON, `422 { error: { message, fields } }` for invalid fields, `429` (with `Retry-After`) after 5 messages from one IP in 10 minutes and `502` when the CMS rejects the write.

## Environment variables

| Variable                         | Where                 | Purpose                                                                                                  |
| -------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | website               | Sanity project id                                                                                        |
| `NEXT_PUBLIC_SANITY_DATASET`     | website               | dataset name (`production`)                                                                              |
| `NEXT_PUBLIC_SANITY_API_VERSION` | website               | Sanity API date (`2026-12-01`)                                                                           |
| `NEXT_PUBLIC_SITE_URL`           | website               | public URL used in the sitemap, robots and link previews; on Vercel it defaults to the production domain |
| `SANITY_REVALIDATE_SECRET`       | website (server only) | verifies the Sanity webhook signature                                                                    |
| `SANITY_API_WRITE_TOKEN`         | website (server only) | lets `POST /api/contact-messages` create documents                                                       |
| `SANITY_STUDIO_PROJECT_ID`       | Studio / CLI          | Sanity project id for Studio and `sanity` commands                                                       |
| `SANITY_STUDIO_DATASET`          | Studio / CLI          | dataset for Studio and `sanity` commands                                                                 |

## Deployment

**Website (Vercel):** import the GitHub repository in Vercel (framework preset Next.js, install `pnpm install`,
build `pnpm build`), add the website variables above for Production and Preview, and deploy. Preview deployments send
`Disallow: /` in `robots.txt` so they are not indexed.

**Studio (Sanity):** run `pnpm studio:deploy` and choose a hostname; Studio is served at `https://<hostname>.sanity.studio`.

**After the first deploy:**

1. Sanity Manage → API → CORS origins: add the Vercel URL (no credentials needed).
2. Create the revalidation webhook described in "Content updates" with the Vercel URL.
3. Set `NEXT_PUBLIC_SITE_URL` if you use a custom domain, then redeploy.

## Contact form

Messages are saved as **Contact Message** documents, so they appear in Studio under "Contact Message" with a New / Read / Replied status. Saving needs a server-only token with write access:

1. Sanity Manage → your project → API → Tokens → **Add API token**.
2. Name it `website-contact-form`, choose the **Editor** permission and copy the token.
3. Put it in `.env` as `SANITY_API_WRITE_TOKEN=<token>` (and in the hosting provider's environment variables). Never prefix it with `NEXT_PUBLIC_`.

Without the token the API answers `500 The contact form is not configured`. A hidden honeypot field silently drops bot submissions. The rate limit is kept in memory per server instance.

## Content updates (on-demand revalidation)

Pages are static. `/blog` and `/blog/[slug]` also refresh every 60 seconds (ISR). To update every affected page as soon as an editor publishes, create a Sanity webhook (Sanity Manage → API → Webhooks):

| Setting     | Value                                                               |
| ----------- | ------------------------------------------------------------------- |
| URL         | `https://headless-company-cms-website.vercel.app/api/revalidations` |
| Trigger on  | Create, Update, Delete                                              |
| Projection  | `{ _type }`                                                         |
| HTTP method | `POST`                                                              |
| Secret      | the value of `SANITY_REVALIDATE_SECRET`                             |

Requests without a valid signature are rejected with `401`.

## Project structure

```
seed/           sample CMS content (NDJSON) for `pnpm seed`
src/
  app/          Next.js routes, layouts, loading/error/not-found states (App Router)
  components/
    about/      mission and vision section
    blog/       blog list, search box, post cards, post page, empty states
    contact/    contact form, form fields, submit states and contact details
    feedback/   status messages, skeletons, load errors, paginated results
    home/       home page banner, featured services and latest posts sections
    layout/     header, footer, navigation, theme toggle
    portable-text/ rich text (Portable Text) rendering for blog posts
    services/   service cards, price and feature list
    team/       team grid, member cards and profile
    ui/         shared UI: page header, pagination, page size select, safe links, button styles
  hooks/        reusable React hooks
  lib/
    api/        API response helpers, JSON body reader, client IP (server) and typed fetch clients (browser)
    contact/    contact message validation shared by the form and the API
    rate-limit/ in-memory sliding-window rate limiter
    seo/        site URL helpers for the sitemap, robots and link previews
    revalidation/ which pages to refresh for each content type
    pagination/ page size options, query parameter parsing, page number helpers
    search/     converts a search string into CMS search terms
    cms/        Sanity client, GROQ queries, data loaders, image URL builder
    errors/     custom error classes
    format/     display formatting helpers (prices, dates, reading time)
    logging/    error logging helper
    navigation/ site navigation links and helpers
    query/      React Query client factory
  providers/    app-wide React providers (theme, React Query)
  sanity/       CMS content models (schema types) and Studio structure
  test/         test setup
  types/        shared TypeScript types
```
