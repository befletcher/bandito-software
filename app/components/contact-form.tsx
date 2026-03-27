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
