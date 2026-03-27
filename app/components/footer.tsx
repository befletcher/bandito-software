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
