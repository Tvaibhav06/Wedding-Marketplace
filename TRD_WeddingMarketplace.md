# Technical Requirement Document
## Wedding Services Marketplace — V1

**Author:** Senior Backend Architect
**Based on:** PRD v1.0
**Version:** 1.0
**Status:** Draft

---

## 1. System Architecture Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                          │
│            React + TanStack Router + TanStack Query              │
│                     Deployed on Vercel                           │
└─────────────────────────────┬────────────────────────────────────┘
                              │ HTTPS / REST / JSON
                              │ Authorization: Bearer <JWT>
┌─────────────────────────────▼────────────────────────────────────┐
│                      API SERVER                                  │
│              Node.js + Express (single service)                  │
│                     Deployed on Render                           │
│                                                                  │
│    ┌─────────────┐  ┌───────────────┐  ┌──────────────────┐     │
│    │ Auth Routes │  │ Vendor Routes │  │ Inquiry Routes   │     │
│    └─────────────┘  └───────────────┘  └──────────────────┘     │
│                    JWT Middleware (shared)                        │
└─────────────────────────────┬────────────────────────────────────┘
                              │ node-postgres (pg)
                              │ Connection Pooling (pg.Pool)
┌─────────────────────────────▼────────────────────────────────────┐
│                     PostgreSQL Database                          │
│                  Hosted on Neon (free tier)                      │
│        users | vendors | categories | inquiries | vendor_images  │
└──────────────────────────────────────────────────────────────────┘
```

**Design principles:**
- Single-service backend — no microservices. One Express app, one DB connection pool.
- Stateless API — all state lives in the database or client-side JWT.
- No message queues, no caching layer, no CDN in V1. Add when traffic demands it.

---

## 2. Frontend Responsibilities

### Technology
| Concern | Tool |
|---|---|
| Framework | React 18 (Vite) |
| Routing | TanStack Router (file-based) |
| Server state | TanStack Query (data fetching, caching, loading/error states) |
| Styling | Tailwind CSS v3 |
| HTTP | Axios (with a shared instance for base URL + auth header injection) |
| Auth state | React Context + localStorage (JWT token) |

### Route Structure
```
/                    → Home (public)
/vendors             → Vendor Listing (public)
/vendors/$vendorId   → Vendor Detail (public)
/login               → Login (redirect to / if already logged in)
/signup              → Signup (redirect to / if already logged in)
/dashboard           → User Dashboard (protected — redirect to /login if no token)
```

### Auth Flow (Client Side)
1. On login/signup success → store JWT in `localStorage` under key `wsm_token`
2. Axios interceptor reads token and attaches `Authorization: Bearer <token>` to every request
3. On 401 response → clear token, redirect to `/login`
4. On app load → read token, decode expiry (using `jwt-decode`) → if expired, clear and redirect

### State Management Rules
- Server state (vendors, inquiries) → TanStack Query only. No Redux, no Zustand.
- Auth state (token, user object) → React Context. Persisted to localStorage.
- UI state (filter values, form inputs) → local component state (`useState`).

### Axios Instance Pattern
```javascript
// src/lib/axios.js
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('wsm_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('wsm_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);
```

### Frontend Environment Variables
```
VITE_API_URL=https://your-backend.onrender.com
```

---

## 3. Backend Responsibilities

### Technology
| Concern | Tool |
|---|---|
| Runtime | Node.js 20 LTS |
| Framework | Express 4 |
| Auth | jsonwebtoken + bcryptjs |
| Database client | pg (node-postgres) with `Pool` |
| Validation | express-validator |
| CORS | cors (whitelist frontend origin) |
| Env | dotenv |

### Folder Structure
```
server/
├── src/
│   ├── index.js              # Express app init, middleware, route registration
│   ├── db.js                 # pg Pool instance (singleton)
│   ├── middleware/
│   │   └── auth.js           # JWT verification middleware
│   ├── routes/
│   │   ├── auth.js           # POST /auth/signup, POST /auth/login
│   │   ├── vendors.js        # GET /vendors, GET /vendors/:id
│   │   └── inquiries.js      # POST /inquiries, GET /inquiries/mine
│   └── db/
│       ├── schema.sql         # Table definitions
│       └── seed.sql           # Sample vendor/category data
├── .env
└── package.json
```

### Middleware Stack (in order)
```javascript
app.use(cors({ origin: process.env.FRONTEND_URL }))
app.use(express.json())
// Routes
app.use('/auth',      authRoutes)
app.use('/vendors',   vendorRoutes)       // public
app.use('/inquiries', authMiddleware, inquiryRoutes)  // protected
// Global error handler (last)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});
```

### Auth Middleware
```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');
module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};
```

### Backend Environment Variables
```
PORT=3000
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
JWT_SECRET=<long random string, min 64 chars>
JWT_EXPIRES_IN=7d
FRONTEND_URL=https://your-frontend.vercel.app
```

---

## 4. Database Schema

```sql
-- categories
CREATE TABLE categories (
  id   SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE   -- 'Photography', 'Catering', 'Decor', 'Venues'
);

-- users
CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(150) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- vendors
CREATE TABLE vendors (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(200) NOT NULL,
  category_id   INT          NOT NULL REFERENCES categories(id),
  location      VARCHAR(150) NOT NULL,   -- city name, free text in V1
  price_range   VARCHAR(50)  NOT NULL,   -- e.g. '₹50K–₹1L', 'Budget', 'Premium'
  description   TEXT,
  contact_email VARCHAR(255),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- vendor_images
CREATE TABLE vendor_images (
  id         SERIAL PRIMARY KEY,
  vendor_id  INT          NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  image_url  VARCHAR(500) NOT NULL,
  is_cover   BOOLEAN      NOT NULL DEFAULT FALSE   -- one cover per vendor for listing cards
);

-- inquiries
CREATE TABLE inquiries (
  id          SERIAL PRIMARY KEY,
  user_id     INT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  vendor_id   INT          NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  event_date  DATE,
  message     TEXT         NOT NULL,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
```

### Indexes
```sql
-- Support vendor listing filters
CREATE INDEX idx_vendors_category ON vendors(category_id);
CREATE INDEX idx_vendors_location  ON vendors(location);

-- Support dashboard query
CREATE INDEX idx_inquiries_user ON inquiries(user_id);

-- Support vendor images lookup
CREATE INDEX idx_vendor_images_vendor ON vendor_images(vendor_id);

-- Unique email enforced by UNIQUE constraint on users.email
```

### Seed Data Shape
Minimum viable seed: 4 categories × 3 vendors each = 12 vendors, each with 1 cover image + 2 gallery images.
Use `db/seed.sql` — run once after schema creation.

---

## 5. API Structure

All responses follow a consistent envelope:
```json
// Success
{ "data": <payload> }

// Error
{ "error": "<human-readable message>" }
```

### Auth Routes — `/auth`

#### `POST /auth/signup`
**Body:** `{ name, email, password }`
**Validation:** email format, password min 8 chars
**Logic:** check email uniqueness → bcrypt hash (rounds: 12) → insert user → return JWT
**Response 201:**
```json
{ "data": { "token": "<jwt>", "user": { "id", "name", "email" } } }
```
**Errors:** 409 email taken, 400 validation fail

#### `POST /auth/login`
**Body:** `{ email, password }`
**Logic:** find user by email → bcrypt compare → return JWT
**Response 200:** same envelope as signup
**Errors:** 401 invalid credentials (do not reveal which field is wrong)

---

### Vendor Routes — `/vendors`

#### `GET /vendors`
**Auth:** public
**Query params:** `category` (id), `location` (string), `priceRange` (string)
**Logic:** build parameterised WHERE clause dynamically; always return cover image URL
**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Lens & Love Studio",
      "category": "Photography",
      "location": "Jaipur",
      "price_range": "₹80K–₹1.5L",
      "cover_image": "https://..."
    }
  ]
}
```

#### `GET /vendors/:id`
**Auth:** public
**Logic:** fetch vendor + all images + category name via JOIN
**Response 200:**
```json
{
  "data": {
    "id": 1,
    "name": "Lens & Love Studio",
    "category": "Photography",
    "location": "Jaipur",
    "price_range": "₹80K–₹1.5L",
    "description": "...",
    "contact_email": "...",
    "images": [
      { "url": "https://...", "is_cover": true },
      { "url": "https://...", "is_cover": false }
    ]
  }
}
```
**Errors:** 404 if vendor not found

---

### Inquiry Routes — `/inquiries` (all protected)

#### `POST /inquiries`
**Auth:** required
**Body:** `{ vendor_id, event_date (optional), message }`
**Logic:** validate vendor exists → insert inquiry with `req.user.id`
**Response 201:**
```json
{ "data": { "id": 7, "vendor_id": 1, "created_at": "..." } }
```
**Errors:** 400 validation, 404 vendor not found

#### `GET /inquiries/mine`
**Auth:** required
**Logic:** SELECT inquiries WHERE user_id = req.user.id, JOIN vendors for name
**Response 200:**
```json
{
  "data": [
    {
      "id": 7,
      "vendor_name": "Lens & Love Studio",
      "vendor_category": "Photography",
      "message_snippet": "Hi, I'm looking for...",
      "event_date": "2025-11-15",
      "created_at": "2025-03-10T14:22:00Z"
    }
  ]
}
```

---

### Utility

#### `GET /health`
**Auth:** none
**Response 200:** `{ "status": "ok" }` — used by Render for health checks

---

## 6. Authentication Strategy

### Mechanism: Stateless JWT

- Tokens signed with **HS256** using `JWT_SECRET` (env var, never committed)
- Token payload: `{ sub: user.id, name: user.name, email: user.email, iat, exp }`
- Expiry: **7 days** (`JWT_EXPIRES_IN=7d`)
- Storage: `localStorage` on client — acceptable for this internship scope. Note: in a production app, `HttpOnly` cookies are preferable to guard against XSS.
- No refresh token in V1. On expiry, user re-authenticates.

### Password Storage

- bcrypt with **12 rounds** — the V1 appropriate balance of security vs server cost
- Never return `password_hash` from any API endpoint

### What Is NOT in V1

- No refresh tokens
- No token revocation / blacklisting
- No rate limiting on login (add via `express-rate-limit` post-V1)
- No HTTPS enforced server-side (handled by Render's proxy)

---

## 7. Third-Party Dependencies

### Production Dependencies (Backend)
```json
{
  "express":           "^4.18",
  "pg":                "^8.11",
  "bcryptjs":          "^2.4",
  "jsonwebtoken":      "^9.0",
  "express-validator": "^7.0",
  "cors":              "^2.8",
  "dotenv":            "^16.0"
}
```

### Production Dependencies (Frontend)
```json
{
  "react":                  "^18",
  "react-dom":              "^18",
  "@tanstack/react-router": "^1",
  "@tanstack/react-query":  "^5",
  "axios":                  "^1.6",
  "jwt-decode":             "^4.0"
}
```

### Dev / Tooling
```
Vite              — frontend build
ESLint + Prettier — code quality
Tailwind CSS v3   — styling
```

### Hosting / Infrastructure
| Service | Provider | Cost |
|---|---|---|
| Frontend | Vercel | Free |
| Backend API | Render | Free (spins down after 15min idle) |
| Database | Neon | Free (0.5 GB, 1 branch) |
| Images | Direct URLs (Unsplash/Cloudinary) | Free for seeded data |

> **Render cold start note:** Free tier instances sleep after inactivity. First request after sleep takes ~30s. Acceptable for an internship demo; document this in README.

---

## 8. Scalability Considerations

These are documented for awareness only — none need to be built in V1.

### What will break first (and the fix)

| Bottleneck | When it breaks | V2 fix |
|---|---|---|
| Render free tier cold starts | Always on free plan | Upgrade to paid ($7/mo) or add a ping cron |
| No DB connection pooling config | ~20 concurrent users | Set `pg.Pool` max to 10, already in `db.js` |
| Images stored as external URLs | When seeded URLs die | Integrate Cloudinary or Supabase Storage |
| No pagination on vendor listing | >100 vendors | Add `LIMIT` + `OFFSET`, expose `?page=` param |
| JWT in localStorage | XSS attack surface | Move to `HttpOnly` cookie with CSRF token |
| Single Express server | High traffic | Add PM2 cluster mode or containerise with Docker |

### What is already designed for scale (no extra work needed)

- **Stateless API** — horizontal scaling is possible without session sharing
- **pg.Pool** — connection pool handles burst without overwhelming Postgres
- **Indexed foreign keys** — vendor/inquiry queries stay fast up to thousands of rows
- **Env-var config** — moving to a different hosting provider requires zero code changes

---

## 9. Security Checklist (V1 Minimum)

- [x] Passwords hashed with bcrypt (rounds: 12) — never stored plain
- [x] JWT secret in env var — never hardcoded
- [x] CORS restricted to known frontend origin
- [x] SQL via parameterised queries only — no string concatenation
- [x] User can only read their own inquiries (`WHERE user_id = req.user.id`)
- [x] Vendor routes are read-only for all users — no write access to vendor data
- [ ] Rate limiting on `/auth/login` — deferred, add `express-rate-limit` post-submission
- [ ] Input sanitisation beyond validation — deferred
- [ ] HTTPS enforcement — handled by Render/Vercel proxies at infra level

---

*Document ends. Implement strictly against V1 scope. Scalability and security sections are reference material — do not gold-plate V1 around them.*
