# Figma Design Prompts — Wedding Services Marketplace V1
## Complete Page-by-Page Specification

> Use these prompts in Figma AI, or as a brief for a designer.
> Frame size for all desktop designs: **1440 × Auto (expand to content)**
> Frame size for all mobile designs: **390 × Auto (expand to content)**
> Grid: 12-column, 80px gutter, 160px margin (desktop) | 4-column, 16px gutter, 16px margin (mobile)

---

## 0. Design System & Tokens (Build First)

Before starting any page, define these in Figma as local styles and components.

### Color Palette

```
Primary       #B5886B   (warm rose-brown — used for CTAs, active states)
Primary Dark  #8C6149   (hover state of primary)
Primary Light #F5EDE6   (backgrounds, chips, soft highlights)

Neutral 900   #1A1A1A   (headings)
Neutral 700   #3D3D3D   (body text)
Neutral 500   #717171   (muted text, labels)
Neutral 300   #C4C4C4   (borders, dividers)
Neutral 100   #F7F5F3   (page background)
White         #FFFFFF   (card backgrounds)

Success       #2D7A4F   (text) / #E8F5EE (bg)
Error         #B91C1C   (text) / #FEE2E2 (bg)
```

> Aesthetic direction: warm ivory + rose-brown. Feels bridal, editorial, trustworthy.
> Avoid anything that looks like a generic SaaS template.

### Typography

```
Font Family: "Cormorant Garamond" (headings) + "Inter" (body/UI)
  — Both free on Google Fonts

H1:  Cormorant Garamond, 56px, weight 600, line-height 1.15
H2:  Cormorant Garamond, 40px, weight 600, line-height 1.2
H3:  Cormorant Garamond, 28px, weight 500, line-height 1.3
H4:  Inter, 20px, weight 600, line-height 1.4
Body Large:  Inter, 18px, weight 400, line-height 1.7
Body:        Inter, 16px, weight 400, line-height 1.7
Small:       Inter, 14px, weight 400, line-height 1.5
Label:       Inter, 12px, weight 500, letter-spacing 0.08em, UPPERCASE
```

### Spacing Scale
```
4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80 / 96 / 128px
```

### Border Radius
```
sm: 4px   (tags, badges)
md: 8px   (inputs, buttons)
lg: 12px  (cards)
xl: 20px  (modal panels, hero pill)
full: 9999px (category chips)
```

### Elevation / Shadow
```
Card:   0 2px 12px rgba(0,0,0,0.07)
Navbar: 0 1px 0 #E8E4DF (bottom border only, no shadow)
Modal:  0 20px 60px rgba(0,0,0,0.18)
```

---

### Shared Components (Build as Figma Components)

**C-01: Navbar**
- Height: 72px, full-width, white background, bottom border #E8E4DF
- Left: Logo — "Vivah" in Cormorant Garamond 24px weight 600, color Neutral 900. A small decorative dot (●) in Primary color between "Vi" and "vah" is optional.
- Center: Nav links — "Vendors", "About" in Inter 15px Neutral 700. Hover: Primary color underline.
- Right (logged out): "Log In" ghost button + "Sign Up" filled primary button
- Right (logged in): User avatar circle (32px, initials, Primary bg) + user name (Inter 14px) + "Dashboard" link
- Mobile: Logo left, hamburger icon right. Drawer slides in from right.

**C-02: Primary Button**
- Background: Primary #B5886B, text White, Inter 15px weight 500
- Padding: 12px 28px, border-radius 8px
- Hover: Primary Dark #8C6149
- Disabled: Neutral 300 bg, Neutral 500 text

**C-03: Ghost Button**
- Border: 1.5px solid Primary, text Primary, same padding
- Hover: Primary Light bg

**C-04: Input Field**
- Height: 48px, border: 1.5px solid Neutral 300, border-radius 8px
- Padding: 0 16px, placeholder Neutral 500, value Neutral 900
- Focus: border Primary, subtle Primary Light outline (2px offset)
- Error: border Error red, error message below in 12px red

**C-05: Vendor Card**
- Width: 360px (desktop), 100% (mobile)
- Cover image: 360×220px, object-fit cover, border-radius 12px 12px 0 0
- Card body: white bg, padding 20px
  - Category label: Label style, Primary color
  - Vendor name: H4 Inter 18px weight 600, Neutral 900
  - Location row: 📍 icon (14px) + "Jaipur" Inter 14px Neutral 500
  - Price range: "₹80K–₹1.5L" Inter 14px Neutral 700, right-aligned
  - Bottom: "View Profile →" link in Primary color, 14px weight 500
- Hover: card lifts slightly (transform: translateY(-3px)), shadow increases

**C-06: Category Chip**
- Pill shape (border-radius 9999px), padding 10px 20px
- Default: Neutral 100 bg, Neutral 700 text, 1px solid Neutral 300
- Active/selected: Primary Light bg, Primary text, 1px solid Primary
- Small icon to the left (16px) for the category
- Text: Inter 14px weight 500

**C-07: Badge / Tag**
- Tiny pill: 6px 12px padding, border-radius 4px
- "Sent" status: Success color scheme
- "Photography" category: Primary Light bg, Primary text

**C-08: Page Section Wrapper**
- Max-width: 1200px, centered, horizontal padding 40px (desktop) 16px (mobile)

**C-09: Footer**
- Background: Neutral 900 (#1A1A1A)
- Content: Logo (white) + tagline + minimal nav links (Vendors, About, Contact) + copyright line
- Height: ~200px
- Text: Inter 14px, color Neutral 300

---

## Page 1: Home Page — `/`

**Frame name:** `Home — Desktop` and `Home — Mobile`

### Section 1: Navbar
Use C-01 (logged-out state). Transparent on load, white on scroll (add scrolled variant).

### Section 2: Hero
- Full-width, height: 640px (desktop)
- Background: a full-bleed, desaturated warm-toned wedding photo (couple, mandap, or venue). Apply a linear gradient overlay: `rgba(26,26,26,0.45)` at bottom, transparent at top — so text is readable.
- Content (centered, vertically centered in frame):
  - Overline label: "India's Most Trusted Wedding Marketplace" in Label style, white, letter-spacing wide
  - H1 heading: "Find the perfect vendors for your perfect day" — Cormorant Garamond 64px white, max-width 700px, centered
  - Subheading: "Browse photographers, caterers, decorators, and venues — all in one place." — Inter 18px, white 85% opacity, centered
  - Gap: 40px
  - CTA Button: "Explore Vendors" — Primary Button (C-02), slightly larger padding 14px 36px
  - Below button: small text "Trusted by 10,000+ couples across India" in Inter 13px white 60% opacity
- Decorative: subtle thin horizontal lines (like ruled paper) across the hero at very low opacity (4%) add texture without distraction.

### Section 3: Category Chips
- Background: White
- Padding: 48px 0
- Title: "What are you looking for?" — H3 Cormorant Garamond, centered, Neutral 900
- 4 chips in a row (centered), large format (not the small pill — use a card chip style):
  - Each chip: 200×100px card, centered icon (32px emoji or SVG) + label below, border 1.5px solid Neutral 300, border-radius 12px
  - Labels: Photography 📷 | Catering 🍽️ | Decor 🌸 | Venues 🏛️
  - Hover/active: Primary Light bg, Primary border
- Mobile: 2×2 grid

### Section 4: Featured Vendors
- Background: Neutral 100 (#F7F5F3)
- Padding: 80px 0
- Section header row:
  - Left: H2 "Featured Vendors", Neutral 900
  - Right: "View all →" link in Primary color, Inter 15px
- Vendor card grid: 3 cards in a row using C-05
  - Use real placeholder vendor names: "Lens & Love Studio" (Photography, Jaipur), "The Grand Mandap" (Venues, Mumbai), "Bloom & Blossom Decor" (Decor, Delhi)
  - Each card has a realistic wedding cover photo placeholder
- Mobile: vertical single-column scroll

### Section 5: Trust Strip
- Background: White
- Padding: 64px 0
- 3 stats in a row, centered, separated by vertical dividers:
  - "500+" vendors | "10,000+" couples | "4 cities" — each with a large H2 number in Primary and Inter 14px label below
- Below stats: a single line of 5 small circular couple avatar placeholders + text "Join thousands of happy couples"

### Section 6: How It Works
- Background: White
- Padding: 80px 0
- Title: "How it works" — H2, centered
- 3 steps in a row with large step numbers (1, 2, 3) in Cormorant Garamond 80px Primary Light color (decorative background), on top of which sits the step title and description:
  - Step 1: "Browse vendors" — explore by category and city
  - Step 2: "View profiles" — see portfolios, packages, and pricing
  - Step 3: "Send an inquiry" — connect directly with the vendor
- Arrow icon (→) between steps, Neutral 300

### Section 7: Footer
Use C-09.

---

## Page 2: Vendor Listing Page — `/vendors`

**Frame name:** `Vendor Listing — Desktop` and `Vendor Listing — Mobile`

### Navbar
C-01, white, opaque (no transparent variant here).

### Page Header
- Background: Primary Light (#F5EDE6)
- Padding: 48px 0
- H2: "Browse Wedding Vendors" — Cormorant Garamond, Neutral 900
- Subtext: "Discover photographers, caterers, decorators and venues across India." — Inter 16px Neutral 500
- Breadcrumb above heading: "Home / Vendors" — Inter 13px Neutral 500

### Filter Bar
- Background: White
- Sticky at top below navbar when scrolling
- Height: 72px, full-width, bottom border Neutral 300
- Contains 3 filter controls in a row + a "Clear filters" text link (shown only when a filter is active):

  **Filter 1 — Category (dropdown select)**
  - Label: "Category", dropdown showing: All, Photography, Catering, Decor, Venues
  - Width: 200px

  **Filter 2 — Location (dropdown select)**
  - Label: "City", dropdown showing: All, Jaipur, Mumbai, Delhi, Bangalore
  - Width: 180px

  **Filter 3 — Price Range (dropdown select)**
  - Label: "Budget", options: Any, Under ₹50K, ₹50K–₹1L, ₹1L–₹2L, Above ₹2L
  - Width: 200px

- Mobile: filters collapse behind a "Filters" button (top-right). Tapping opens a bottom sheet drawer with the 3 filters stacked vertically + "Apply" primary button.

### Results Area
- Layout: left sidebar (260px) + main content area (flexible)

  **Left Sidebar (desktop only)**
  - "Results" count: "Showing 12 vendors" — Inter 14px Neutral 500
  - Repeat the 3 filter groups as stacked sections with checkboxes (category) and radio buttons (price, location). More detailed than the top bar.
  - Section title: Label style, Neutral 500, uppercase

  **Main Content Grid**
  - 3-column grid of C-05 Vendor Cards (vendor name, category, location, price range, cover image, "View Profile" link)
  - Spacing: 24px gap
  - Below last row: simple "Showing 12 of 12 vendors" text. No pagination in V1.

  **Empty State (design as a variant)**
  - Centered illustration placeholder (simple SVG of a magnifying glass, 120px)
  - H3: "No vendors found"
  - Body: "Try adjusting your filters to see more results."
  - Ghost button: "Clear all filters"

- Mobile: single column stack. No sidebar — filters in bottom sheet only.

### Footer
C-09.

---

## Page 3: Vendor Detail Page — `/vendors/:id`

**Frame name:** `Vendor Detail — Desktop` and `Vendor Detail — Mobile`

### Navbar
C-01, opaque white.

### Breadcrumb
- "Home / Vendors / Photography / Lens & Love Studio" — Inter 13px, Neutral 500. Padding-top 24px.

### Hero Image Strip
- Full-width image gallery strip, height 420px
- Layout: 1 large image (60% width) + 2 stacked smaller images (40% width each 50% height) side by side
- Object-fit: cover on all. Border-radius: 12px on each image. Gap: 8px.
- Bottom-right of the strip: "View all 4 photos" button — ghost small button overlaid on the bottom-right of the last image
- Mobile: single full-width image with dot pagination indicators below

### Vendor Info Block (2-column layout)
**Left column (65% width)**

  **Vendor Identity**
  - Category badge: C-07 chip, "Photography", Primary Light bg
  - H2: Vendor name — "Lens & Love Studio"
  - Row: 📍 "Jaipur, Rajasthan" (Inter 15px Neutral 500) + separator · + "₹80K–₹1.5L" (Inter 15px Neutral 700 weight 500)
  - Divider line: 1px Neutral 300, margin 24px 0

  **About Section**
  - H4: "About"
  - Body text: 3–4 lines of vendor description placeholder text. Inter 16px Neutral 700, line-height 1.8.

  **What's Included Section**
  - H4: "Services Offered"
  - Bulleted list (use • custom bullet in Primary color):
    - Full-day wedding coverage
    - Edited digital album (500+ photos)
    - Pre-wedding shoot
    - 2 professional photographers

  **Contact Detail (subtle)**
  - Show contact email with a small envelope icon. Inter 14px Neutral 500.
  - "📧 studio@lensandlove.in"

**Right column (35% width) — Sticky Inquiry Card**
  - White card, border 1.5px Neutral 300, border-radius 16px, padding 28px, box-shadow Card
  - Card header: H4 "Send an Inquiry"
  - Subtext: Inter 14px Neutral 500 "Connect directly with this vendor"
  - Divider

  **Inquiry Form (within card)**
  - Field 1: "Your Name" — Input C-04, pre-filled if logged in (show filled state with user's name)
  - Field 2: "Event Date" — Date input C-04 with calendar icon right-aligned
  - Field 3: "Message" — Textarea (same style as C-04 but 120px height), placeholder "Tell them about your wedding…"
  - Primary Button full-width: "Send Inquiry"
  - Below button: small text "Your message goes directly to the vendor." Inter 12px Neutral 500, centered

  **Logged-out variant of the card:**
  - Show the form fields greyed out / disabled
  - Yellow soft info banner at top of card: "Please log in to send an inquiry"
  - Button changes to: "Log in to Inquire" (still Primary style, full-width)

  **Success state variant:**
  - Replace form with: ✅ icon (32px, Success green) + H4 "Inquiry Sent!" + Body "Lens & Love Studio will get back to you soon." + Ghost button "View in Dashboard"

### Footer
C-09.

---

## Page 4: Login Page — `/login`

**Frame name:** `Login — Desktop` and `Login — Mobile`

### Layout
- 2-column split layout (desktop only):
  - **Left (50%):** Full-height warm wedding photo (portrait orientation). Gradient overlay bottom-to-top. White italic quote overlaid: *"Every love story deserves a beautiful beginning."* — Cormorant Garamond 22px. Bottom: app logo in white.
  - **Right (50%):** Centered vertically, white background, contains the form.

- Mobile: no image. Just white bg, logo at top, form centered.

### Right Panel — Form Content
- Logo: "Vivah" — Cormorant Garamond 28px, Neutral 900. Centered at top.
- Gap: 48px
- H2: "Welcome back" — Cormorant Garamond 36px, Neutral 900
- Subtext: "Don't have an account? **Sign up**" — Inter 15px, "Sign up" in Primary, underlined, links to /signup
- Gap: 32px

**Form Fields**
- Label: "Email address" — Inter 13px weight 500, Neutral 700, above field
- Input: C-04 email input
- Gap: 20px
- Label: "Password"
- Input: C-04 password input with show/hide toggle (eye icon right)
- Gap: 8px (tight)
- Right-aligned link: "Forgot password?" — Inter 13px Primary color (non-functional in V1, just designed)
- Gap: 28px
- Primary Button full-width: "Log In"

**Error State Variant**
- Below the button: error banner — red bg (#FEE2E2), red text, "Invalid email or password. Please try again." — Inter 14px, border-radius 8px, padding 12px 16px.

**Loading State Variant**
- Button shows spinner (white, 18px) + "Logging in…" text, disabled.

---

## Page 5: Signup Page — `/signup`

**Frame name:** `Signup — Desktop` and `Signup — Mobile`

### Layout
Same 2-column split as Login. Left photo panel stays identical. Right panel differs:

### Right Panel — Form Content
- Logo at top
- H2: "Create your account"
- Subtext: "Already have an account? **Log in**" → links to /login

**Form Fields**
- "Full name" — C-04 input
- "Email address" — C-04 email input
- "Password" — C-04 password with show/hide toggle
- Helper text below password: "Minimum 8 characters" — Inter 12px Neutral 500
- Gap: 28px
- Primary Button full-width: "Create Account"

**Error State Variant (email taken)**
- Inline error below the email field: "This email is already registered." — Inter 13px Error red, with a small ⚠ icon. Not a banner — sits right under the field.

**Terms text (small, below button)**
- "By creating an account, you agree to our Terms of Service." — Inter 12px Neutral 500, centered.

---

## Page 6: User Dashboard — `/dashboard`

**Frame name:** `Dashboard — Desktop` and `Dashboard — Mobile`

### Navbar
C-01, logged-in state. Show user avatar + name + active "Dashboard" nav link underlined.

### Page Header
- Background: Primary Light (#F5EDE6)
- Padding: 48px 0
- H2: "Your Dashboard" — Cormorant Garamond
- Subtext: "Hi, Vaibhav 👋 Here are all your sent inquiries." — Inter 16px Neutral 500

### Dashboard Layout (Single column, centered, max-width 900px)

**Summary Strip (3 stat cards in a row)**
- Card 1: "3" — large number + "Inquiries Sent" label
- Card 2: "2" — "Vendors Contacted"
- Card 3: "Nov 2025" — "Next Event Date"
- Each card: white bg, border Neutral 300, border-radius 12px, padding 24px, centered text
- Number: Cormorant Garamond 40px Primary
- Label: Inter 13px Neutral 500 uppercase Letter-spacing

**Inquiries Table / List**
- Section title row: H4 "Sent Inquiries" (left) + small "3 total" badge (right, Neutral 500 13px)
- Divider below
- Each inquiry row (white card, border-bottom Neutral 300, padding 20px 0):

  **Row layout (5 columns):**
  | Vendor Name + Category badge | Message snippet | Event Date | Sent On | Status badge |
  |---|---|---|---|---|
  | "Lens & Love Studio" H4 16px + "Photography" C-07 chip below | "Hi, I'm looking for a wedding ph…" Inter 14px Neutral 500, max 60 chars truncated | "15 Nov 2025" Inter 14px | "10 Mar 2025" Inter 13px Neutral 500 | "Sent" C-07 Success badge |

  - First column: also shows a 40×40px vendor cover image thumbnail (rounded square, object-fit cover)
  - Hover on row: very subtle Neutral 100 bg tint

**Empty State Variant**
- Centered, large soft illustration (simple SVG of an envelope, 96px, Neutral 300 tint)
- H3: "No inquiries yet"
- Body: "Browse vendors and send your first inquiry."
- Primary Button: "Browse Vendors" (links to /vendors)

**Mobile**
- Summary strip: 3 cards stacked or 1-row horizontal scroll
- Each inquiry: card layout instead of table row. Vendor name + badge on top, message below, event date + sent date side by side, status badge bottom-right.

### Footer
C-09, simplified (just logo + copyright on one line for dashboard).

---

## Page 7: 404 — Not Found

**Frame name:** `404 Page — Desktop`

### Navbar
C-01, opaque.

### Center Content (vertically + horizontally centered, min-height 70vh)
- Large decorative number: "404" — Cormorant Garamond 160px, color Neutral 200 (very light, decorative)
- Overlaid on it: H2 "Page not found" — Cormorant Garamond 36px Neutral 900
- Body: "The page you're looking for doesn't exist or has been moved." — Inter 16px Neutral 500
- Gap: 32px
- 2 buttons side by side (centered):
  - Primary: "Go to Home"
  - Ghost: "Browse Vendors"

### Footer
C-09.

---

## Bonus: Loading & Skeleton States

Design these as component variants for Vendor Listing and Dashboard:

**Skeleton Vendor Card**
- Replace cover image with a Neutral 200 rounded rect, animated shimmer (linear gradient sweep)
- Replace text lines with Neutral 200 rounded rects of varying widths (mimicking text)
- Show 6 skeleton cards in the grid while fetching

**Skeleton Inquiry Row**
- 5-column skeleton row with shimmer rectangles, 3 rows visible

---

## Prototype Flows to Set Up in Figma

1. **Auth Flow:** Home → Click "Sign Up" → Signup page → (success) → Home (logged in state)
2. **Browse Flow:** Home → Click "Explore Vendors" → Vendor Listing → Click a card → Vendor Detail
3. **Inquiry Flow:** Vendor Detail (logged out) → Click "Log in to Inquire" → Login → (back to Vendor Detail, logged in) → Fill form → Submit → Success state
4. **Dashboard Flow:** Navbar "Dashboard" → Dashboard with inquiries list
5. **Filter Flow:** Vendor Listing → Apply category filter → List updates (show filtered variant)

---

## Design Checklist Before Handoff

- [ ] All text uses defined type styles (no rogue font sizes)
- [ ] All colors use defined color styles (no hex literals outside styles)
- [ ] All interactive components have Default, Hover, Focus, Disabled, Error variants
- [ ] Desktop and Mobile frames exist for every page
- [ ] Navbar and Footer are real component instances (not copies)
- [ ] All cards use the C-05 Vendor Card component
- [ ] Images use Fill (object-fit cover) not Fit
- [ ] All prototype connections are set up for the 5 flows above
- [ ] Every page has a proper Figma page name (matching the route)