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
