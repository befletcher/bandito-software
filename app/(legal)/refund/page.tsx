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
