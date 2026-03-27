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
