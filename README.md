# Snuffelmarkt UI

The web frontend of Snuffelmarkt, a second-hand marketplace inspired by Marktplaats. It talks to the [Snuffelmarkt API](https://github.com/snuffelmarkt/snuffelmarkt-api).

Right now you can browse, create, edit and delete fixed-price listings. Auctions, accounts, messaging and payments are planned.

![The listings page with the form for a new listing](docs/screenshot.png)

*The current app: the listings page and the form for a new listing. It still uses the default shadcn/ui styling; the design it's working towards is in Figma.*

## Tech stack

- React 19 with Vite 8
- Tailwind CSS 4 and shadcn/ui (Radix)
- Cypress 16 for end-to-end tests
- ESLint and Prettier
- nginx for deployment

## Getting started

Requires Node.js 24 and the [API](https://github.com/snuffelmarkt/snuffelmarkt-api) running on `http://localhost:8080`.

```bash
npm ci
npm run dev
```

The app runs on `http://localhost:5173`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build the app into `dist/` |
| `npm run preview` | Serve the built app locally |
| `npm run lint` | Run ESLint |
| `npx cypress open` | Open Cypress (with the dev server running) |
| `npx cypress run` | Run the Cypress tests headless |

The Cypress tests replace the API responses with fixtures (`cy.intercept`), so they don't need the backend.

## Configuration

The API address comes from `VITE_API_URL`. Without it, the app uses `http://localhost:8080/api`. The production build sets it to `/api` in `.env.production`, so the browser calls the same server that serves the app.

## Project structure

```
src/
├── features/listings/   pages and components for listings
├── components/ui/       shadcn/ui components
└── lib/api.js           small wrapper around fetch
cypress/                 end-to-end tests and fixtures
deploy/                  Dockerfile and nginx config for production
```

## Deployment

The pipeline in `.gitlab-ci.yml` runs on the university's GitLab: build, Cypress tests, then deploy (on `main` only). The deploy job copies `dist/`, the Dockerfile and `nginx.conf` to the server over SSH and starts the container with Docker Compose. In production, nginx serves the app and forwards `/api/` requests to the backend container. The server is a university VM that's only reachable over the university VPN, so there's no public demo.
