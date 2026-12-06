export function PlainPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main id="content" className="plain">
      <h1>{title}</h1>
      {children}
    </main>
  );
}
