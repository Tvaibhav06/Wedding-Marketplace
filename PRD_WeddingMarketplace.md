# Product Requirement Document
## Wedding Services Marketplace — V1 (MVP)

**Author:** Senior Product Manager
**Version:** 1.0
**Status:** Draft

---

## 1. Problem Statement

Planning a wedding involves coordinating with multiple vendors across different categories — photographers, caterers, decorators, and venues. Currently, couples are forced to search across scattered platforms, social media pages, and word-of-mouth referrals to discover and contact vendors. There is no single, reliable place to browse, compare, and reach out to local wedding vendors. This fragmentation wastes time, causes missed opportunities, and creates a stressful planning experience.

This platform solves that by providing a centralized marketplace where couples can discover vendors, view their profiles, and send inquiries — all in one place.

---

## 2. Target Users

### Primary — The Couple (Buyer)
- Age 22–35, recently engaged
- Planning a wedding within the next 6–18 months
- Moderate to high digital literacy
- Overwhelmed by the number of decisions; values convenience and trust

### Secondary — The Vendor (Seller) *(acknowledged, not in V1 scope)*
- Small business owners: photographers, caterers, decorators, venue managers
- Want visibility and leads without managing their own website
- Not building vendor self-registration in V1 — vendors are seeded manually

---

## 3. Core User Flows

### Flow 1 — New User Signup & Login
```
Land on Home → Click "Sign Up" → Enter name, email, password
→ Account created → Redirected to Home (logged in state)
```

### Flow 2 — Browse & Filter Vendors
```
Home → Click category chip (e.g. "Photographer") OR use search bar
→ Vendor Listing page → Apply filters (location, price range, category)
→ Browse vendor cards → Click a card → Vendor Detail page
```

### Flow 3 — Send an Inquiry
```
Vendor Detail page → Fill inquiry form (name, date, message)
→ Submit → Inquiry stored in DB → Success confirmation shown
→ Inquiry appears in User Dashboard
```

### Flow 4 — User Dashboard
```
Login → Navigate to Dashboard
→ See list of all sent inquiries with vendor name, date sent, and status
```

---

## 4. Feature List

### MVP (V1 — Must Have)

#### Authentication
- [ ] User signup with name, email, password
- [ ] User login with email and password
- [ ] JWT-based session (stored in localStorage)
- [ ] Protected routes (dashboard, inquiry submission) require login
- [ ] Basic logout

#### Home Page
- [ ] Hero section with headline and CTA ("Explore Vendors")
- [ ] Category chips for quick filtering (Photography, Catering, Decor, Venues)
- [ ] Featured vendor cards section (static, manually curated)

#### Vendor Listing Page
- [ ] Grid of vendor cards (name, category, location, price range, cover image)
- [ ] Filter by category, location (city), price range
- [ ] Each card links to the vendor detail page

#### Vendor Detail Page
- [ ] Vendor name, category, location, description
- [ ] Image gallery (2–4 images)
- [ ] Contact/inquiry form (user name pre-filled if logged in, event date, message)
- [ ] Submit inquiry stores it in DB under logged-in user

#### User Dashboard
- [ ] List of inquiries sent by the logged-in user
- [ ] Each row shows: vendor name, message snippet, event date, submission date
- [ ] No status management in V1 (all inquiries show as "Sent")

#### General
- [ ] Fully responsive layout (mobile + desktop)
- [ ] Basic error states (form validation, empty states, 404 page)
- [ ] Environment-based config (API base URL via env vars)

---

### Future (Post-V1 — Do Not Build Now)

| Feature | Reason Deferred |
|---|---|
| Vendor self-registration & profile management | Requires vendor-side auth, admin approval flow — adds significant scope |
| Reviews & ratings | Needs moderation logic and trust system |
| Booking & payments | Payment integration, legal complexity |
| Real-time chat | Infrastructure overhead, not core to V1 |
| Save / wishlist vendors | Nice to have, not critical for first submission |
| Email notifications on inquiry | Needs email service (SendGrid etc.), deferred |
| Admin dashboard | Out of scope for internship assignment |
| Search by keyword | Simple filter is sufficient for V1 |

---

## 5. Edge Cases

| Scenario | Handling |
|---|---|
| User submits inquiry without being logged in | Redirect to login page, return to vendor page after login |
| User submits the same inquiry twice to one vendor | Allow it in V1 — no deduplication. Dashboard shows both entries. |
| Vendor has no images | Show a default placeholder image card |
| No vendors match applied filters | Show a clear empty state: "No vendors found. Try adjusting your filters." |
| JWT token expires mid-session | Redirect to login with a message: "Session expired, please log in again" |
| Form submission fails (network error) | Show inline error: "Something went wrong. Please try again." |
| User accesses /dashboard while logged out | Redirect to /login |
| Very long vendor description or message | Truncate in list views; show full text on detail page only |

---

## 6. Non-Goals (V1)

These are explicitly out of scope and should not be built:

- **Vendor accounts or vendor login** — vendors are seeded manually by the developer
- **Payment or booking system** — this is a discovery + inquiry platform only
- **Admin panel** — no content moderation, vendor approval, or analytics UI
- **Email/SMS notifications** — no external communication services
- **Social login** (Google, Facebook) — plain email/password only
- **Multi-language or multi-currency support**
- **Mobile app** — web only

---

## 7. Success Metrics (V1)

Since this is an internship assignment, success is evaluated on two levels:

### Functional Completeness
- All 6 required features are implemented and accessible via live links
- Auth flow works end-to-end (signup → login → protected routes → logout)
- Inquiry submitted by a user appears correctly in their dashboard
- Filters on the vendor listing page work correctly

### Code & Product Quality
- No broken pages or unhandled crashes on any of the 6 routes
- Mobile-responsive on at least 375px (iPhone SE) and 1280px (desktop) viewports
- API returns correct HTTP status codes (200, 201, 400, 401, 404)
- Frontend and backend live links both functional at submission time
- GitHub repo has a clear README with setup instructions and live links

### Stretch (Bonus Signal)
- Seed data covers at least 3 categories with 3+ vendors each
- UI has a distinctive, non-generic design (not a default Tailwind template)
- Loading and empty states are handled gracefully

---

*Document ends. Build only what is listed under MVP. Everything else is a distraction for V1.*
