export function AuthShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="shell grid gap-0 py-10 lg:grid-cols-[1fr_1.4fr] lg:py-16">
      <aside className="rounded-t-3xl bg-cell p-8 text-white sm:p-10 lg:rounded-l-3xl lg:rounded-tr-none">
        <h1 className="text-4xl font-extrabold">{title}</h1>
        <p className="mt-4 max-w-sm leading-relaxed text-white/85">{intro}</p>
        <p className="mt-10 hidden font-display text-7xl leading-none font-extrabold text-white/20 lg:block" aria-hidden="true">
          A+ B+
          <br />
          AB+ O−
        </p>
      </aside>
      <div className="rounded-b-3xl border border-line bg-white p-6 sm:p-10 lg:rounded-r-3xl lg:rounded-bl-none">{children}</div>
    </div>
  );
}
