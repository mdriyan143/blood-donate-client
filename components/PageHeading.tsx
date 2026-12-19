/** The one heading style shared by every inner page. */
export function PageHeading({ title, children, action }: { title: string; children?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="section-title">{title}</h1>
        {children && <p className="mt-2 max-w-xl leading-relaxed text-ink-soft">{children}</p>}
      </div>
      {action}
    </header>
  );
}
