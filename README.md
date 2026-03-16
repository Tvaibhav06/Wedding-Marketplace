## Project Title and One-Line Value Proposition
**Wedding Services Marketplace (Vivah)** — an MVP full-stack marketplace for engaged couples to discover wedding vendors and send inquiries from a single place.

## Table of Contents
- [Project Title and One-Line Value Proposition](#project-title-and-one-line-value-proposition)
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Functional Workflow End-to-End](#functional-workflow-end-to-end)
  - [User authentication flow](#user-authentication-flow)
  - [Vendor discovery and filtering flow](#vendor-discovery-and-filtering-flow)
  - [Vendor detail and inquiry flow](#vendor-detail-and-inquiry-flow)
  - [Dashboard inquiry history flow](#dashboard-inquiry-history-flow)
- [Tech Stack](#tech-stack)
  - [Frontend stack](#frontend-stack)
  - [Backend stack](#backend-stack)
  - [Database](#database)
  - [Tooling and build system](#tooling-and-build-system)
- [Architecture Summary](#architecture-summary)
  - [High-level client-server-data interaction](#high-level-client-server-data-interaction)
  - [Request lifecycle in brief](#request-lifecycle-in-brief)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
  - [Root app variables](#root-app-variables)
  - [Server variables](#server-variables)
- [Local Development Setup](#local-development-setup)
  - [Backend setup and run](#backend-setup-and-run)
  - [Frontend setup and run](#frontend-setup-and-run)
  - [Correct command order](#correct-command-order)
- [Available Scripts](#available-scripts)
  - [Root scripts](#root-scripts)
  - [Server scripts](#server-scripts)
- [API Overview](#api-overview)
  - [Auth endpoints](#auth-endpoints)
  - [Vendor endpoints](#vendor-endpoints)
  - [Inquiry endpoints](#inquiry-endpoints)
- [Data Model Overview](#data-model-overview)
- [Filtering and Budget Logic Notes](#filtering-and-budget-logic-notes)
- [Error Handling and Edge Cases](#error-handling-and-edge-cases)
- [Testing and Verification Steps](#testing-and-verification-steps)
  - [Manual smoke-test checklist](#manual-smoke-test-checklist)
- [Deployment Notes](#deployment-notes)
  - [Frontend hosting](#frontend-hosting)
  - [Backend hosting](#backend-hosting)
  - [Database hosting](#database-hosting)
- [Current Limitations](#current-limitations)
- [Future Improvements](#future-improvements)
- [Troubleshooting](#troubleshooting)
- [Contribution Guidelines](#contribution-guidelines)
- [License or Assignment Notice](#license-or-assignment-notice)

## Project Overview
Wedding Services Marketplace (“Vivah”) is a centralized discovery + inquiry platform inspired by [The Weddings Chapter](http://www.theweddingschapter.com) (concept inspiration only). It was built as a full-stack internship assignment (see `Assignment.md`) to demonstrate:
- **Buyer-side UX**: browse vendors by category/city/budget and view vendor profiles
- **Authentication**: email/password signup and login
- **Inquiry workflow**: send an inquiry to a vendor and view inquiry history on a dashboard

**V1 scope note:** Vendors are **seeded** by the developer; there is **no vendor self-registration**, **no payments/booking**, and **no real-time chat**.

## Key Features
- **Auth (JWT)**: signup/login with hashed passwords (bcrypt) and a stateless JWT.
- **Vendor marketplace**: vendor listing with category, city, and budget filtering.
- **Vendor profiles**: details page with gallery images, description, and contact email.
- **Inquiry system**: authenticated users can submit inquiries with an event date + message.
- **Dashboard**: view a history of inquiries for the logged-in user.
- **Resilient UI states**: loading spinners, empty state when filters return no results, and a 404 page.

## Functional Workflow End-to-End

### User authentication flow
- **Sign up** (`/signup`)
  - Frontend POSTs to `POST /auth/signup`
  - On success stores:
    - `wsm_token` (JWT) in `localStorage`
    - `wsm_user` (user JSON) in `localStorage`
- **Login** (`/login`)
  - Frontend POSTs to `POST /auth/login`
  - Same token + user persistence as signup
- **Session handling**
  - Frontend decodes JWT expiry on app boot; expired tokens are cleared.
  - Axios interceptor attaches `Authorization: Bearer <token>` to API requests.
  - On API `401`, the interceptor clears auth and redirects to `/login`.
- **Logout**
  - Clears `wsm_token` and `wsm_user` from `localStorage`.

### Vendor discovery and filtering flow
- **Home** (`/`)
  - Category buttons navigate to `/vendors?category=<CategoryName>`
  - “Featured Vendors” are fetched from the API using `GET /vendors?limit=3`
- **Vendor listing** (`/vendors`)
  - Filters:
    - **Category**: `All | Photography | Catering | Decor | Venues`
    - **City**: `All | Jaipur | Mumbai | Delhi | Bangalore`
    - **Budget**: `any | under50k | 50k-1l | 1l-2l | above2l`
  - API query params (only sent when not “All/any”):
    - `category=<CategoryName>`
    - `location=<CityName>`
    - `priceRange=<BudgetKey>`

### Vendor detail and inquiry flow
- **Vendor detail** (`/vendors/:id`)
  - Fetches vendor + gallery images from `GET /vendors/:id`
- **Inquiry**
  - If logged out, UI routes to `/login`
  - If logged in, POSTs to `POST /inquiries` with `{ vendor_id, event_date, message }`
  - On success, shows a “Inquiry Sent!” state and links to `/dashboard`

### Dashboard inquiry history flow
- **Dashboard** (`/dashboard`)
  - If logged out, shows a login gate (link to `/login`)
  - If logged in, fetches `GET /inquiries/mine` and displays inquiries
  - Clicking an inquiry navigates back to the vendor detail page

## Tech Stack

### Frontend stack
- **React 18** + **TypeScript**
- **Vite** (dev server + build)
- **TanStack Router** (file-based routing in `src/app/routes`)
- **TanStack Query** (API fetching and caching)
- **Axios** (shared instance with auth interceptors)
- **Tailwind CSS** (styling) + UI primitives (Radix + MUI dependencies are present)

### Backend stack
- **Node.js** + **Express** (see `server/src/index.js`)
- **jsonwebtoken** (JWT auth) + **bcryptjs** (password hashing)
- **express-validator** (request validation for auth)
- **cors** (CORS origin from env)
- **dotenv** (environment variables)

### Database
- **SQLite** (file-based DB)
  - Schema: `server/src/db/schema.sql`
  - Seed: `server/src/db/seed.sql`
  - DB file (runtime): `server/src/database.sqlite`
  - Initialization: `server/init.js` runs schema and seeds once (only if `categories` is empty)

> Note: The assignment mentions PostgreSQL, but the **current implemented backend uses SQLite**. This README documents what the source code actually runs today.

### Tooling and build system
- Root project: Vite build (`npm run build`) and dev (`npm run dev`)
- Server project: Node scripts with `node --watch` for dev (`npm run dev`)

## Architecture Summary

### High-level client-server-data interaction
- Browser loads the React app (Vite dev server in local dev)
- React calls the Express API via Axios (`VITE_API_URL`)
- Express reads/writes data in a local SQLite DB file
- Authenticated requests include `Authorization: Bearer <JWT>`

### Request lifecycle in brief
1. User action triggers a TanStack Query fetch or mutation.
2. Axios attaches the JWT (if present) via request interceptor.
3. Express routes handle the request:
   - `/auth/*` validates input and issues JWT on success
   - `/vendors/*` serves public vendor data and images
   - `/inquiries/*` is protected by JWT middleware and uses `req.user.sub` as user id
4. On `401`, the frontend clears auth and redirects to `/login`.

## Project Structure
- **`src/`**: frontend application
  - **`src/app/routes/`**: TanStack Router file routes (`/`, `/vendors`, `/vendors/$id`, `/login`, `/signup`, `/dashboard`, and a catch-all 404)
  - **`src/app/pages/`**: page-level UI (Home, Vendors, VendorDetail, Login, Signup, Dashboard)
  - **`src/app/services/`**: React Query hooks + API calls (auth, vendors, inquiries)
  - **`src/app/context/`**: auth context (localStorage persistence + JWT expiry checks)
  - **`src/lib/axios.ts`**: Axios instance + auth interceptors
  - **`src/lib/constants.ts`**: filter options and budget labels
- **`server/`**: backend application
  - **`server/src/index.js`**: Express app bootstrap + route registration
  - **`server/src/routes/`**: route handlers (`auth.js`, `vendors.js`, `inquiries.js`)
  - **`server/src/middleware/auth.js`**: JWT verification middleware
  - **`server/src/db/`**: SQL schema and seed scripts
  - **`server/init.js`**: initializes schema + seeds DB on first run
  - **`server/src/database.sqlite`**: SQLite DB file created/used at runtime

## Prerequisites
- **Node.js 18+** (recommended: Node 20 LTS)
  - `node --watch` is used by the backend dev script
- **npm** (project includes `package-lock.json`)

## Environment Variables

### Root app variables
Create `./.env.local` (at repo root).

| Name | Required | Example | Purpose |
|---|---:|---|---|
| `VITE_API_URL` | Yes | `http://localhost:3000` | Base URL for the backend API used by Axios |

### Server variables
Create `./server/.env`.

| Name | Required | Example | Purpose |
|---|---:|---|---|
| `PORT` | No | `3000` | Backend listen port (defaults to 3000) |
| `JWT_SECRET` | Yes | `change-me-to-a-long-random-string` | Secret used to sign/verify JWTs |
| `JWT_EXPIRES_IN` | No | `7d` | JWT expiry (defaults to `7d`) |
| `FRONTEND_URL` | No | `http://localhost:5173` | Allowed origin for CORS (defaults to `http://localhost:5173`) |

## Local Development Setup

### Backend setup and run
From the repo root:

```bash
   cd server
   npm install
```

Create `server/.env` (see table above), then run:

```bash
   npm run dev
```

What happens on start:
- `npm run dev` runs `node init.js` first:
  - applies `server/src/db/schema.sql`
  - seeds `server/src/db/seed.sql` **only if** `categories` is empty
- then starts Express (`server/src/index.js`)

Backend is available at:
- `GET http://localhost:3000/health` → `{ "status": "ok" }`

### Frontend setup and run
In a separate terminal, from the repo root:

```bash
   npm install
```

Create `.env.local` at the repo root:

```env
   VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
   npm run dev
```

Frontend is available at:
- `http://localhost:5173`

### Correct command order
1. Start backend (`server/`) first: `npm run dev`
2. Start frontend (repo root) next: `npm run dev`
3. Visit `http://localhost:5173`

## Available Scripts

### Root scripts
- **`npm run dev`**: starts the Vite dev server
- **`npm run build`**: builds the frontend for production (outputs to `dist/`)

### Server scripts
- **`npm run dev`**: initializes SQLite DB then starts the server with file watch
- **`npm start`**: initializes SQLite DB then starts the server (no watch)

## API Overview
Base URL: `VITE_API_URL` (default `http://localhost:3000`)

### Auth endpoints
| Method | Path | Auth | Purpose |
|---|---|---:|---|
| `POST` | `/auth/signup` | No | Create user and return JWT + user |
| `POST` | `/auth/login` | No | Login and return JWT + user |

### Vendor endpoints
| Method | Path | Auth | Purpose |
|---|---|---:|---|
| `GET` | `/vendors` | No | List vendors (supports filters + `limit`) |
| `GET` | `/vendors/:id` | No | Get a vendor with full image gallery |

### Inquiry endpoints
All inquiry routes require `Authorization: Bearer <JWT>`.

| Method | Path | Auth | Purpose |
|---|---|---:|---|
| `POST` | `/inquiries` | Yes | Create a new inquiry for the logged-in user |
| `GET` | `/inquiries/mine` | Yes | List inquiries for the logged-in user (dashboard) |

## Data Model Overview
Database schema is defined in `server/src/db/schema.sql`.

Core tables and relationships:
- **`categories`** (1) → (many) **`vendors`**
- **`vendors`** (1) → (many) **`vendor_images`**
- **`users`** (1) → (many) **`inquiries`**
- **`vendors`** (1) → (many) **`inquiries`**

## Filtering and Budget Logic Notes

### Category and location filtering
On `GET /vendors`, the server supports optional query params:
- **`category`**: matches category name exactly (e.g., `Photography`)
- **`location`**: matches vendor location exactly (e.g., `Delhi`)

### Budget filtering (`priceRange`)
The UI sends `priceRange` as a **budget key**:
- `under50k`, `50k-1l`, `1l-2l`, `above2l`, or `any`

Server behavior:
- Category/location filtering happens in SQL.
- Budget filtering happens in **application code** after the SQL query:
  - The server parses `vendors.price_range` using a regex that extracts numeric values and optional `k` (thousand) / `l` (lakh) units.
  - It then checks whether the vendor’s parsed min/max overlaps the target range for the budget key.

Frontend display behavior:
- The UI maps known keys to clean labels (e.g., `50k-1l` → `₹50,000 - ₹1,00,000`).
- The frontend also includes a small “cleanup” for legacy/garbled seed strings so they still display as a rupee range.

## Error Handling and Edge Cases
- **Auth validation**: signup/login return `400` with the first validation error message.
- **Duplicate email**: signup returns `409`.
- **Unauthorized API access**: `401` triggers an automatic logout + redirect to `/login`.
- **Vendor not found**: `GET /vendors/:id` returns `404`; frontend shows a “Vendor not found” page state.
- **Empty vendor results**: listing shows an explicit empty state with “clear filters”.
- **Inquiry submission while logged out**: UI routes user to `/login` before submitting.

## Testing and Verification Steps

### Manual smoke-test checklist
- **Backend health**
  - `GET /health` returns `{ "status": "ok" }`
- **Signup/Login**
  - Create a new user via `/signup`
  - Log out and log back in via `/login`
- **Vendor browsing**
  - Open `/vendors` and verify the grid renders
  - Apply each filter (category/city/budget) and confirm the list updates
  - Confirm “Clear filters” resets results
- **Vendor detail**
  - Open any vendor card and verify images/description/email render
- **Inquiry**
  - While logged in, submit an inquiry and confirm success state appears
- **Dashboard**
  - Open `/dashboard` and confirm the inquiry appears
  - Click an inquiry row/card and confirm it navigates to the vendor detail page

## Deployment Notes

### Frontend hosting
- Any static hosting that supports single-page apps (e.g., Vercel/Netlify) will work.
- Ensure the deployment sets `VITE_API_URL` to your backend URL at build time.

**Placeholder (update with real URL):**
- Frontend live URL: **TODO**

### Backend hosting
- Any Node.js hosting that supports long-running HTTP servers (e.g., Render/Railway/Fly) will work.
- Set `FRONTEND_URL` to your frontend origin to allow CORS.
- Set `JWT_SECRET` and optionally `JWT_EXPIRES_IN`.

**SQLite note:** This backend uses a **file-based SQLite DB**, so you need persistent disk (or you’ll lose data on redeploy/restart).

**Placeholder (update with real URL):**
- Backend live URL: **TODO**

### Database hosting
- Current implementation uses SQLite (local file).
- If you migrate to Postgres later (as suggested in the assignment), you’ll need to:
  - replace the SQLite adapter in `server/src/db.js`
  - update initialization/seeding strategy
  - update query placeholder handling (currently `$1`, `$2` are translated to SQLite `?`)

## Current Limitations
- **SQLite persistence depends on host**: some platforms have ephemeral filesystems; data may reset on redeploy.
- **No server-side validation for inquiry payloads**: `POST /inquiries` currently does not validate required fields (e.g., missing `message`).
- **No deduplication**: sending multiple inquiries to the same vendor is allowed.
- **Dashboard “status” is static**: inquiries are always returned with `'Pending'` (no status workflow in V1).
- **Seed data encoding artifacts**: some seeded `price_range` entries contain garbled currency symbols; the UI attempts to normalize them for display.

## Future Improvements
- Add request validation for inquiries (and return `400` with actionable messages).
- Add pagination to `GET /vendors` (`?page=`, `?limit=`) and/or infinite scroll.
- Move auth from `localStorage` to `HttpOnly` cookies (reduce XSS risk).
- Add keyword search across vendor name/description.
- Add vendor/admin workflows (out of scope for V1).
- Consider migrating to Postgres for production deployments and multi-instance scaling.

## Troubleshooting
- **CORS errors in the browser**
  - Ensure `server/.env` has `FRONTEND_URL=http://localhost:5173` (or your deployed frontend origin)
  - Restart the backend after changing env vars
- **401 loops / instant redirect to login**
  - Clear `localStorage` keys `wsm_token` and `wsm_user` and log in again
  - Ensure `JWT_SECRET` is set and consistent across restarts
- **Backend starts but no vendors appear**
  - Confirm the DB seeded: `server/src/database.sqlite` should exist after starting the server
  - Re-run `npm run dev` in `server/` (it runs `init.js` each time, but seeds only when categories are empty)
- **Port conflicts**
  - Change `PORT` in `server/.env` and update `.env.local` `VITE_API_URL` accordingly

## Contribution Guidelines
- Keep changes within V1 scope unless explicitly extending the product.
- Prefer small PRs with a clear description and screenshots for UI changes.
- Update this README if you change environment variables, routes, or scripts.

## License or Assignment Notice
- This project was created as part of a **Full Stack Internship Assignment** for **AppDost Complete IT Solution Pvt. Ltd.** (see `Assignment.md`).
- Third-party attributions are listed in `ATTRIBUTIONS.md` (shadcn/ui components, Unsplash photos).
- **License:** TODO (no explicit license file found in the repository).
