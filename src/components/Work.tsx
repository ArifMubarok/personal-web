import { work } from "@/data/profile";

export default function Work() {
  const [flagship, ...rest] = work;
  return (
    <section id="work" className="border-t border-line bg-surface py-20 sm:py-28" style={{ paddingInline: "var(--margin-outer)" }}>
      <div className="mx-auto max-w-6xl">
        <p className="prompt mb-3 font-mono text-sm text-muted">ls selected-work/</p>
        <h2 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium tracking-[-0.015em]">Selected work</h2>
        <p className="mt-2 text-muted">The e-Invoice pipeline is the work I&rsquo;m known for. The rest shows the scale I build for.</p>

        {/* Flagship: given the room because it is the differentiator on the CV. */}
        <article className="mt-12 grid overflow-hidden rounded-xl border border-line bg-bg">
          <div className="border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-xs text-muted sm:px-8">
            <span aria-hidden className="mr-2 text-accent">●</span>flagship / {flagship.context}
          </div>
          <div className="p-7 sm:p-10">
            <h3 className="mt-2 font-serif text-[clamp(1.6rem,2.6vw,2.1rem)] font-medium leading-tight">{flagship.title}</h3>
            <p className="mt-4 text-muted">{flagship.summary}</p>
            <ul className="mt-6 border-t border-line">
              {flagship.points.map((p) => (
                <li key={p} className="border-b border-line py-3">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="font-mono text-5xl font-medium tabular-nums text-accent">50</span>
              <span className="text-muted">invoices per request, instead of filing one by one</span>
            </p>
          </div>
        </article>

        <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
          {rest.map((item) => (
            <li key={item.title} className="border-t border-line py-7">
              <p className="text-[15px] text-muted">{item.context}</p>
              <h3 className="mt-1 font-serif text-xl font-medium">{item.title}</h3>
              <p className="mt-2 text-muted">{item.summary}</p>
              {item.link && (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center font-mono text-sm underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
                >
                  {item.link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
