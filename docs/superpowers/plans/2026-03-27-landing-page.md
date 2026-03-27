# Bandito Software Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page landing site for Bandito Software, LLC that satisfies Stripe's KYC requirements, with a contact form and legal pages.

**Architecture:** Next.js App Router with static pages. Single landing page with Hero, About, Contact sections. Three legal page routes sharing a layout component. Contact form uses a server action with Resend to email submissions. Deployed on Vercel.

**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS v4, Resend

---

## File Structure

```
app/
├── layout.tsx              — Root layout: font config, metadata, shared header/footer
├── page.tsx                — Landing page: Hero, About, Contact sections
├── globals.css             — Tailwind v4 import + custom theme tokens (colors, fonts)
├── actions/
│   └── contact.ts          — Server action: send contact form email via Resend
├── (legal)/
│   ├── layout.tsx          — Shared prose wrapper for legal pages
│   ├── privacy/
│   │   └── page.tsx        — Privacy Policy
│   ├── terms/
│   │   └── page.tsx        — Terms of Service
│   └── refund/
│       └── page.tsx        — Refund Policy
├── components/
│   ├── header.tsx          — Site header with wordmark
│   ├── footer.tsx          — Footer with copyright + legal links
│   ├── hero.tsx            — Hero section
│   ├── about.tsx           — About section
│   └── contact-form.tsx    — Contact form (calls server action)
.env.local                  — RESEND_API_KEY (user provides)
```

---

### Task 1: Scaffold Next.js Project

**Files:**
- Create: entire project scaffold via `create-next-app`
- Modify: `app/globals.css` (replace default styles)
- Modify: `app/layout.tsx` (strip default content)
- Modify: `app/page.tsx` (strip default content)
- Delete: any default SVG/image assets

- [ ] **Step 1: Create the Next.js project**

Run from the parent directory (`_dev/`). Since the `bandito-software` directory already exists with git history, we'll scaffold into a temp directory and move files in.

```bash
cd /Users/bfletcher/_dev
pnpm create next-app bandito-software-tmp --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --turbopack
```

When prompted, accept defaults. Then move the scaffolded files into the existing repo:

```bash
cd /Users/bfletcher/_dev
rsync -av --exclude='.git' bandito-software-tmp/ bandito-software/
rm -rf bandito-software-tmp
```

- [ ] **Step 2: Install Resend SDK**

```bash
cd /Users/bfletcher/_dev/bandito-software
pnpm add resend
```

- [ ] **Step 3: Clean up default scaffold content**

Replace `app/globals.css` with minimal Tailwind v4 config:

```css
@import "tailwindcss";

@theme {
  --color-background: #1a1a1a;
  --color-foreground: #f5f0eb;
  --color-accent: #e8943a;
  --color-accent-hover: #f0a850;
  --color-muted: #a0998f;
  --color-surface: #242424;
  --color-border: #333333;

  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-heading: "Inter", ui-sans-serif, system-ui, sans-serif;
}
```

Replace `app/layout.tsx` with a minimal shell:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bandito Software",
  description:
    "Independent software studio building apps, games, and digital products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

Replace `app/page.tsx` with a placeholder:

```tsx
export default function Home() {
  return <main>Bandito Software</main>;
}
```

Delete the default Next.js SVG files:

```bash
rm -f public/next.svg public/vercel.svg public/file.svg public/globe.svg public/window.svg
```

- [ ] **Step 4: Verify the dev server starts**

```bash
cd /Users/bfletcher/_dev/bandito-software
pnpm dev
```

Open `http://localhost:3000` — should show "Bandito Software" on a dark background with warm white text.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "chore: scaffold Next.js project with Tailwind v4 and Resend"
```

---

### Task 2: Header and Footer Components

**Files:**
- Create: `app/components/header.tsx`
- Create: `app/components/footer.tsx`
- Modify: `app/layout.tsx` (add Header and Footer)

- [ ] **Step 1: Create the header component**

Create `app/components/header.tsx`:

```tsx
import Link from "next/link";

export const Header = () => {
  return (
    <header className="w-full py-6 px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-xl font-bold tracking-tight text-foreground hover:text-accent transition-colors">
          Bandito Software
        </Link>
      </div>
    </header>
  );
};
```

- [ ] **Step 2: Create the footer component**

Create `app/components/footer.tsx`:

```tsx
import Link from "next/link";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12 px-6 border-t border-border">
      <div className="mx-auto max-w-4xl flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          &copy; {currentYear} Bandito Software, LLC. All rights reserved.
        </p>
        <nav className="flex gap-6">
          <Link href="/privacy" className="text-sm text-muted hover:text-accent transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-sm text-muted hover:text-accent transition-colors">
            Terms of Service
          </Link>
          <Link href="/refund" className="text-sm text-muted hover:text-accent transition-colors">
            Refund Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
};
```

- [ ] **Step 3: Add Header and Footer to root layout**

Update `app/layout.tsx` — add the imports and wrap `{children}`:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/app/components/header";
import { Footer } from "@/app/components/footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bandito Software",
  description:
    "Independent software studio building apps, games, and digital products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-background text-foreground antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Verify**

Run `pnpm dev` — page should show the header wordmark at top, "Bandito Software" placeholder content, and footer with legal links at bottom.

- [ ] **Step 5: Commit**

```bash
git add app/components/header.tsx app/components/footer.tsx app/layout.tsx
git commit -m "feat: add header and footer components"
```

---

### Task 3: Hero Section

**Files:**
- Create: `app/components/hero.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create the hero component**

Create `app/components/hero.tsx`:

```tsx
export const Hero = () => {
  return (
    <section className="py-24 px-6 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
          Bandito Software
        </h1>
        <p className="mt-4 text-xl text-accent font-medium sm:text-2xl">
          Independent software studio
        </p>
        <p className="mt-6 max-w-2xl text-lg text-muted leading-relaxed">
          We build apps, games, and digital products. Each project is crafted
          with care — from concept to launch.
        </p>
      </div>
    </section>
  );
};
```

- [ ] **Step 2: Wire up the landing page**

Replace `app/page.tsx`:

```tsx
import { Hero } from "@/app/components/hero";

export default function Home() {
  return (
    <>
      <Hero />
    </>
  );
}
```

- [ ] **Step 3: Verify**

Run `pnpm dev` — hero should show the large wordmark, accent-colored tagline, and muted description text.

- [ ] **Step 4: Commit**

```bash
git add app/components/hero.tsx app/page.tsx
git commit -m "feat: add hero section"
```

---

### Task 4: About Section

**Files:**
- Create: `app/components/about.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create the about component**

Create `app/components/about.tsx`:

```tsx
export const About = () => {
  return (
    <section className="py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          What We Do
        </h2>
        <div className="mt-6 space-y-4 max-w-2xl text-muted leading-relaxed">
          <p>
            Bandito Software, LLC is an independent software studio that designs,
            builds, and publishes a range of digital products — from mobile apps
            and web applications to games and developer tools.
          </p>
          <p>
            Our products are sold individually, and pricing varies by product.
            Visit each product&apos;s page for specific details and pricing
            information.
          </p>
        </div>
      </div>
    </section>
  );
};
```

- [ ] **Step 2: Add About to the landing page**

Update `app/page.tsx`:

```tsx
import { Hero } from "@/app/components/hero";
import { About } from "@/app/components/about";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
    </>
  );
}
```

- [ ] **Step 3: Verify**

Run `pnpm dev` — About section should appear below the hero.

- [ ] **Step 4: Commit**

```bash
git add app/components/about.tsx app/page.tsx
git commit -m "feat: add about section"
```

---

### Task 5: Contact Form with Resend

**Files:**
- Create: `app/actions/contact.ts`
- Create: `app/components/contact-form.tsx`
- Create: `.env.local`
- Create: `.env.example`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create the env files**

Create `.env.example`:

```
RESEND_API_KEY=re_your_api_key_here
```

Create `.env.local` (this won't be committed):

```
RESEND_API_KEY=
```

- [ ] **Step 2: Create the server action**

Create `app/actions/contact.ts`:

```ts
"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type ContactFormState = {
  success: boolean;
  error?: string;
};

export const sendContactEmail = async (
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> => {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { success: false, error: "All fields are required." };
  }

  const { error } = await resend.emails.send({
    from: "Bandito Software <onboarding@resend.dev>",
    to: ["bfletcher@gmail.com"],
    replyTo: email,
    subject: `Contact form: ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
  });

  if (error) {
    return { success: false, error: "Failed to send message. Please try again." };
  }

  return { success: true };
};
```

**Note:** The `from` address uses `onboarding@resend.dev` which is Resend's default shared sending domain. This works immediately without domain verification. Once a custom domain is set up, update this to use that domain instead.

- [ ] **Step 3: Create the contact form component**

Create `app/components/contact-form.tsx`:

```tsx
"use client";

import { useActionState } from "react";
import { sendContactEmail } from "@/app/actions/contact";

export const ContactForm = () => {
  const [state, formAction, isPending] = useActionState(sendContactEmail, {
    success: false,
  });

  return (
    <section className="py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Get in Touch
        </h2>
        <p className="mt-4 text-muted max-w-2xl">
          Have a question, need support, or want to request a refund? Send us a
          message and we&apos;ll get back to you.
        </p>

        {state.success ? (
          <div className="mt-8 rounded-lg bg-surface p-6 border border-border">
            <p className="text-accent font-medium">
              Thanks for reaching out! We&apos;ll get back to you soon.
            </p>
          </div>
        ) : (
          <form action={formAction} className="mt-8 space-y-6 max-w-xl">
            {state.error && (
              <div className="rounded-lg bg-red-950/50 border border-red-900 p-4">
                <p className="text-red-400 text-sm">{state.error}</p>
              </div>
            )}
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full rounded-lg bg-surface border border-border px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full rounded-lg bg-surface border border-border px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full rounded-lg bg-surface border border-border px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-lg bg-accent px-6 py-3 font-medium text-background hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
```

- [ ] **Step 4: Add ContactForm to the landing page**

Update `app/page.tsx`:

```tsx
import { Hero } from "@/app/components/hero";
import { About } from "@/app/components/about";
import { ContactForm } from "@/app/components/contact-form";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ContactForm />
    </>
  );
}
```

- [ ] **Step 5: Verify `.env.local` is gitignored**

Verify `.gitignore` already includes `.env*.local` (it should from the scaffold). If not, add it.

- [ ] **Step 6: Verify**

Run `pnpm dev` — contact form should render below the About section with Name, Email, and Message fields plus a "Send Message" button. The button should show "Sending..." while the form submits. Without a valid `RESEND_API_KEY`, submission will show an error — that's expected.

- [ ] **Step 7: Commit**

```bash
git add app/actions/contact.ts app/components/contact-form.tsx app/page.tsx .env.example
git commit -m "feat: add contact form with Resend email integration"
```

---

### Task 6: Legal Pages

**Files:**
- Create: `app/(legal)/layout.tsx`
- Create: `app/(legal)/privacy/page.tsx`
- Create: `app/(legal)/terms/page.tsx`
- Create: `app/(legal)/refund/page.tsx`

- [ ] **Step 1: Create the legal layout wrapper**

Create `app/(legal)/layout.tsx`:

```tsx
export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="py-20 px-6">
      <article className="mx-auto max-w-3xl prose-invert">
        {children}
      </article>
    </div>
  );
}
```

- [ ] **Step 2: Create the Privacy Policy page**

Create `app/(legal)/privacy/page.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Bandito Software",
};

export default function PrivacyPolicy() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-muted">Last updated: March 27, 2026</p>

      <div className="mt-8 space-y-6 text-muted leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Information We Collect
          </h2>
          <p className="mt-2">
            When you use our contact form, we collect the information you
            provide: your name, email address, and message content. This
            information is collected solely to respond to your inquiry.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            How We Use Your Information
          </h2>
          <p className="mt-2">
            We use the information you provide through our contact form
            exclusively to respond to your inquiries and provide customer
            support. We do not use your information for marketing purposes unless
            you explicitly opt in.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Cookies and Tracking
          </h2>
          <p className="mt-2">
            This website does not use cookies, analytics, or tracking scripts of
            any kind.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Data Sharing
          </h2>
          <p className="mt-2">
            We do not sell, trade, or share your personal information with third
            parties. Contact form submissions are processed through Resend, a
            third-party email delivery service, which is subject to its own{" "}
            <a
              href="https://resend.com/legal/privacy-policy"
              className="text-accent hover:text-accent-hover underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              privacy policy
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Data Retention
          </h2>
          <p className="mt-2">
            We retain contact form submissions only as long as necessary to
            address your inquiry. You may request deletion of your data at any
            time by contacting us through the form on our homepage.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Changes to This Policy
          </h2>
          <p className="mt-2">
            We may update this privacy policy from time to time. Changes will be
            posted on this page with an updated revision date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Contact</h2>
          <p className="mt-2">
            If you have questions about this privacy policy, please reach out
            through the contact form on our homepage.
          </p>
        </section>
      </div>
    </>
  );
}
```

- [ ] **Step 3: Create the Terms of Service page**

Create `app/(legal)/terms/page.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Bandito Software",
};

export default function TermsOfService() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-muted">Last updated: March 27, 2026</p>

      <div className="mt-8 space-y-6 text-muted leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing or using any products or services provided by Bandito
            Software, LLC (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
            &ldquo;our&rdquo;), you agree to be bound by these Terms of Service.
            If you do not agree, do not use our products or services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Products and Services
          </h2>
          <p className="mt-2">
            Bandito Software, LLC develops and sells various digital products
            including software applications, mobile apps, web applications, and
            games. Each product may have its own additional terms, which will be
            presented at the time of purchase.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Intellectual Property
          </h2>
          <p className="mt-2">
            All software, content, designs, and other materials created by
            Bandito Software, LLC remain the intellectual property of Bandito
            Software, LLC. Purchasing a product grants you a license to use it
            according to the terms provided with that product, but does not
            transfer ownership of the underlying intellectual property.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Disclaimer of Warranties
          </h2>
          <p className="mt-2">
            Our products and services are provided &ldquo;as is&rdquo; and
            &ldquo;as available&rdquo; without warranties of any kind, either
            express or implied, including but not limited to implied warranties
            of merchantability, fitness for a particular purpose, or
            non-infringement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Limitation of Liability
          </h2>
          <p className="mt-2">
            To the fullest extent permitted by law, Bandito Software, LLC shall
            not be liable for any indirect, incidental, special, consequential,
            or punitive damages, or any loss of profits or revenues, whether
            incurred directly or indirectly, arising from your use of our
            products or services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Governing Law
          </h2>
          <p className="mt-2">
            These terms shall be governed by and construed in accordance with the
            laws of the state in which Bandito Software, LLC is registered,
            without regard to its conflict of law provisions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Changes to Terms
          </h2>
          <p className="mt-2">
            We reserve the right to modify these terms at any time. Changes will
            be posted on this page with an updated revision date. Continued use
            of our products or services after changes constitutes acceptance of
            the new terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Contact</h2>
          <p className="mt-2">
            If you have questions about these terms, please reach out through the
            contact form on our homepage.
          </p>
        </section>
      </div>
    </>
  );
}
```

- [ ] **Step 4: Create the Refund Policy page**

Create `app/(legal)/refund/page.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy — Bandito Software",
};

export default function RefundPolicy() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Refund Policy
      </h1>
      <p className="mt-2 text-sm text-muted">Last updated: March 27, 2026</p>

      <div className="mt-8 space-y-6 text-muted leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground">Overview</h2>
          <p className="mt-2">
            We want you to be satisfied with your purchase. If you are not happy
            with a product from Bandito Software, LLC, we handle refunds on a
            case-by-case basis.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Requesting a Refund
          </h2>
          <p className="mt-2">
            To request a refund, please contact us through the form on our
            homepage within 30 days of your purchase. Include your order details
            and the reason for your request, and we will review it promptly.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Digital Products
          </h2>
          <p className="mt-2">
            Due to the nature of digital products, refund eligibility may vary
            depending on the product and the circumstances. We will evaluate each
            request individually and work with you to find a fair resolution.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">
            Processing Time
          </h2>
          <p className="mt-2">
            Approved refunds are processed within 5&ndash;10 business days.
            Refunds will be returned to the original payment method used at the
            time of purchase.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Contact</h2>
          <p className="mt-2">
            For refund requests or questions about this policy, please use the
            contact form on our homepage.
          </p>
        </section>
      </div>
    </>
  );
}
```

- [ ] **Step 5: Verify all legal pages**

Run `pnpm dev` and visit:
- `http://localhost:3000/privacy` — Privacy Policy renders with all sections
- `http://localhost:3000/terms` — Terms of Service renders with all sections
- `http://localhost:3000/refund` — Refund Policy renders with all sections
- Click footer links from the homepage — they navigate correctly

- [ ] **Step 6: Commit**

```bash
git add "app/(legal)"
git commit -m "feat: add privacy policy, terms of service, and refund policy pages"
```

---

### Task 7: Final Polish and Build Verification

**Files:**
- Modify: `app/page.tsx` (add section dividers)

- [ ] **Step 1: Add visual section separators on the landing page**

Update `app/page.tsx` to add subtle dividers between sections:

```tsx
import { Hero } from "@/app/components/hero";
import { About } from "@/app/components/about";
import { ContactForm } from "@/app/components/contact-form";

export default function Home() {
  return (
    <>
      <Hero />
      <hr className="mx-auto max-w-4xl border-border" />
      <About />
      <hr className="mx-auto max-w-4xl border-border" />
      <ContactForm />
    </>
  );
}
```

- [ ] **Step 2: Run the production build**

```bash
cd /Users/bfletcher/_dev/bandito-software
pnpm build
```

Expected: Build succeeds with no errors.

- [ ] **Step 3: Test the production build locally**

```bash
pnpm start
```

Visit `http://localhost:3000` and verify:
- Hero section renders with bold wordmark, tagline, description
- About section explains the business and mentions pricing varies
- Contact form renders with all fields and submit button
- Footer shows copyright and links to legal pages
- All three legal pages (`/privacy`, `/terms`, `/refund`) render correctly
- Site is responsive on mobile (resize browser or use dev tools)

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: add section dividers and verify production build"
```

---

### Task 8: Prepare for Vercel Deployment

**Files:**
- Create: `README.md` (minimal setup instructions)

- [ ] **Step 1: Create a minimal README**

Create `README.md`:

````markdown
# Bandito Software

Landing page for Bandito Software, LLC.

## Setup

```bash
pnpm install
cp .env.example .env.local
# Add your Resend API key to .env.local
pnpm dev
```

## Environment Variables

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Your Resend API key (from resend.com/api-keys) |

## Deploy

Push to GitHub and connect to Vercel. Set the `RESEND_API_KEY` environment variable in your Vercel project settings.
````

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add README with setup instructions"
```

- [ ] **Step 3: Deploy to Vercel**

The user should:
1. Create a GitHub repo and push this code
2. Go to vercel.com, import the repo
3. Set `RESEND_API_KEY` in Vercel environment variables
4. Deploy

Alternatively, from the CLI:

```bash
pnpm dlx vercel
```

Follow prompts to link the project and deploy. Set the environment variable in the Vercel dashboard afterward.
