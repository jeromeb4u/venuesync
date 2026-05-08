# VenueSync — SPEC.md

## 1. Concept & Vision

**What it does:** Booking and management tool for small event venues — rooftop spaces, photography studios, garden party venues, community halls, Airbnb-style event rooms. Handles the full workflow: availability calendar, deposit collection via Stripe, contract generation, and day-of-day management.

**What makes it different:** Enterprise venue software (Tripleseat, Perfect Venue) starts at $79-150/month and was built for hotel banquet halls. Small solo operators running weekend party spaces, pop-up venues, or photography studios don't need catering modules and banquet order forms. VenueSync is built for 1-5 venues at $29-49/month. Everything they need, nothing they don't.

**Emotional tone:** Calm, professional, trustworthy. Feels like a well-designed boutique brand — not enterprise software. Warm neutrals with a rich amber accent.

---

## 2. Design Language

**Aesthetic:** Boutique hospitality meets modern SaaS. Warm, trustworthy, premium. Think Airbnb meets Squarespace Appointments.

**Color palette:**
- Background: `#fafaf8`
- Surface: `#ffffff`
- Border: `#e8e5e0`
- Primary: `#b45309` (amber — warm, premium)
- Primary Light: `#fef3c7`
- Success: `#059669`
- Danger: `#dc2626`
- Text: `#1c1917`
- Muted: `#78716c`

**Typography:**
- Headings: `DM Serif Display` — elegant, warm
- Body: `Inter` — clean, readable
- Mono: `JetBrains Mono`

**Motion:** Gentle fade-ins on page load. Cards lift softly on hover. Calendar transitions are smooth.

---

## 3. Layout & Structure

**Page structure:**
```
[Top Nav] Logo | Features | Pricing | Login | Get Started
[Hero] — Warm headline, sub, CTA, venue illustration
[Problem/Solution] — "Traditional venue management is broken" → "VenueSync fixes it"
[Features Grid] — 6 core features
[How It Works] — 4-step flow
[Calendar Preview] — Interactive availability calendar screenshot
[Pricing] — Single focused tier + annual discount
[CTA] — Start 14-day free trial
[Footer]
```

**Dashboard (app view when logged in):**
- Venue selector (for multi-venue owners)
- Availability calendar (month view, color-coded bookings)
- Booking detail drawer (slide-in panel)
- New booking form

---

## 4. Features & Interactions

### Core Features:

1. **Availability Calendar** — Month/week/day views. Bookings shown as colored blocks. Click to view details. Easy date range picking.

2. **Booking Management** — Create, edit, cancel bookings. Each booking shows: client name, event type, date/time, deposit status, final payment due.

3. **Stripe Deposit Collection** — Connect Stripe, set deposit % per booking (default 50%). Automatic deposit invoicing. Payment link sent via email.

4. **Contract Builder** — Auto-generate PDF contracts from booking details. Pre-filled with venue T&Cs. Client e-signature field.

5. **Pricing Configuration** — Set hourly/daily rates per venue. Peak pricing for weekends. Minimum booking hours.

6. **Client Overview** — Track repeat clients. See booking history, total spend, notes.

### Interactions:
- Calendar: click empty date → new booking form. Click booking block → detail drawer.
- Booking form: auto-calculates total based on hours × rate
- Deposit: shows "Deposit paid ✓" badge when Stripe confirms
- Contract: "Generate & Send" button → creates PDF, opens email with pre-filled body

### Error states:
- Double-booking attempt: red warning, shows conflicting booking
- Payment failed: deposit badge turns red with retry option
- Offline: banner with reconnection status

### Empty state:
- Calendar with no bookings: ghost blocks and "Your first booking is one click away" CTA

---

## 5. Component Inventory

**NavBar:** Logo | Features | Pricing | Login | CTA button (right aligned)
**HeroSection:** 2-col layout (text left, illustration right), badge, headline, sub, two CTAs
**FeatureCard:** Icon, title, description — white card with subtle shadow
**HowItWorksStep:** Number, icon, title, description — alternating layout
**CalendarPreview:** Styled month calendar showing colored booking blocks
**PricingCard:** Single tier, price breakdown, feature list, CTA
**TestimonialCard:** Quote, avatar, name, venue type
**BookingCard:** Client name, date, event type, deposit status badge, actions
**ContractBuilder:** Form fields, preview panel, generate button
**Footer:** Logo, links, social, copyright

---

## 6. Technical Approach

**Framework:** Next.js 15 (App Router)
**Language:** TypeScript
**Styling:** Tailwind CSS v4
**Icons:** Lucide React
**Fonts:** Google Fonts (DM Serif Display + Inter)

**Architecture:**
- `/` — Marketing landing page
- `/app` — Dashboard (auth-gated, full booking management)

**v1 Scope:**
- Full marketing landing page (production-ready)
- Fully functional calendar UI
- Booking form with pricing calculation
- Stripe deposit integration labels
- Contract builder UI

**Build:** `vercel build && vercel deploy --prebuilt`
**GitHub repo:** `jeromeb4u/venuesync`