# Bandito Software Landing Page — Design Spec

## Purpose

Create a simple landing page for Bandito Software, LLC that satisfies Stripe's KYC/account activation requirements and provides a legitimate web presence for the business. The site will be hosted on Vercel using the default Vercel-provided domain.

## Background

Bandito Software, LLC is a registered LLC with an EIN that uses Stripe to collect payments across various software products, apps, and games. Stripe requires a business website that displays: business name, description of products/services, customer support contact, pricing information, refund policy, privacy policy, and terms of service.

## Site Structure

Single-page landing site with three additional legal pages:

```
/ (landing page)
  ├── Hero — "Bandito Software" wordmark, tagline, brief description
  ├── About — what the company does
  ├── Contact — Formspree-powered contact form
  └── Footer — copyright, LLC info, links to legal pages

/privacy — Privacy Policy
/terms — Terms of Service
/refund — Refund Policy
```

All routes are fully static (no dynamic data, no SSR).

## Tech Stack

- **Framework**: Next.js (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 (utility classes only, no custom CSS)
- **Contact form**: Formspree (free tier) — standard HTML form with `action` URL, no API keys or backend code required
- **Hosting**: Vercel (default domain)
- **No UI library** — the site is simple enough to style with Tailwind directly

## Pages & Content

### Landing Page (`/`)

**Hero Section**
- Large, bold "Bandito Software" text wordmark (no logo image)
- Tagline — something with personality but not silly (e.g., "Independent software studio")
- Brief one-liner description of the business

**About Section**
- Short paragraph explaining what Bandito Software does: builds and sells various software products, apps, and games
- Satisfies Stripe's "description of products/services" requirement
- Mentions that pricing varies per product (satisfies Stripe's pricing requirement)

**Contact Section**
- Formspree-powered form with fields: Name, Email, Message
- Form submits via Formspree's `action` URL (POST to `https://formspree.io/f/{form_id}`)
- No email address displayed publicly — the form is the contact method
- Satisfies Stripe's "customer support contact" requirement

**Footer**
- "Bandito Software, LLC" with current year copyright
- Links to /privacy, /terms, /refund

### Privacy Policy (`/privacy`)

Covers:
- What data is collected (contact form submissions only: name, email, message)
- No cookies or tracking scripts
- No selling or sharing of personal data with third parties
- Data is used solely to respond to inquiries
- Contact method for privacy questions (the contact form itself)

### Terms of Service (`/terms`)

Covers:
- Services/products provided as-is
- Limitation of liability
- Intellectual property (software remains property of Bandito Software, LLC)
- Governing law (generic — "the state in which the company is registered")
- Right to modify terms

### Refund Policy (`/refund`)

Covers:
- Refunds handled on a case-by-case basis
- Customers should use the contact form to request a refund
- Timeframe: requests should be made within 30 days of purchase
- Digital products may have different refund eligibility

## Visual Design

**Direction**: Bold with personality, professional but not corporate. The "Bandito" name has character — lean into it without being silly.

**Color palette**:
- Dark background (near-black or very dark warm gray)
- Light text (off-white/warm white)
- Warm accent color (amber/orange tones)
- Used sparingly for emphasis: buttons, links, subtle highlights

**Typography**:
- System font stack or a single Google Font with personality (bold weight for headings)
- Large, confident heading sizes
- Comfortable body text size

**Layout**:
- Generous whitespace
- Centered content, max-width constraint
- Clean section separation
- Mobile-responsive (single column on small screens)

**Legal pages**:
- Simple prose layout — shared wrapper component
- Same header/footer as landing page
- Readable line length, comfortable spacing

## Contact Form Implementation

Using Formspree free tier:
1. Create a Formspree account and form (done manually by the user)
2. Get the form endpoint URL (`https://formspree.io/f/{form_id}`)
3. Standard HTML form with `method="POST"` and `action` pointing to the Formspree URL
4. Formspree handles spam filtering, email delivery, and a thank-you redirect
5. No API keys in the codebase — the form ID is not sensitive

The form ID will be configured as an environment variable (`NEXT_PUBLIC_FORMSPREE_ID`) so it's easy to update.

## What This Does NOT Include

- Analytics or tracking
- CMS or blog
- Product listings or individual product pages
- Authentication
- Database
- Custom domain setup (can be added later)
- Logo or brand imagery

## Legal Disclaimer

The legal page content (privacy policy, terms of service, refund policy) is generic boilerplate appropriate for a small software LLC. It satisfies Stripe's requirements but is not a substitute for legal counsel. The user should have a lawyer review these documents if they want full legal protection.
