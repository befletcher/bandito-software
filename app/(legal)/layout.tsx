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
