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
