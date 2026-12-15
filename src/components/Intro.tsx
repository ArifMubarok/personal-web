import Image from "next/image";
import { basicInfo, intro, socials, stats } from "@/data/profile";

const figures = stats.filter((s) => s.label);

export default function Intro() {
  const { headline } = intro;
  return (
    <section id="top" className="pt-14 pb-20 sm:pt-20 sm:pb-28" style={{ paddingInline: "var(--margin-outer)" }}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
        <div>
          <p className="font-mono text-sm text-muted">
            <span className="text-accent">arif@jakarta</span> ~ $ whoami
          </p>
          <p className="mt-2 font-mono text-sm text-muted">
            {basicInfo.name} · {basicInfo.tagline} · {basicInfo.location}
          </p>
          <h1 className="mt-5 max-w-[19ch] font-serif text-[clamp(2.4rem,5.2vw,4.4rem)] font-medium leading-[1.04] tracking-[-0.02em]">
            {headline.before} <span className="text-accent italic">{headline.accent}</span> {headline.after}
          </h1>
          <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-muted">{intro.summary}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${basicInfo.email}`}
              className="inline-flex min-h-12 items-center rounded-md bg-accent px-6 font-mono text-sm font-medium text-bg hover:bg-accent-hover"
            >
              Email me
            </a>
            <a
              href={socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-md border border-line px-6 font-mono text-sm hover:border-accent hover:text-accent"
            >
              Read my resume (PDF)
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center px-3 font-mono text-sm underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
            >
              LinkedIn
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center px-3 font-mono text-sm underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
            >
              GitHub
            </a>
          </div>
          <p className="mt-5 text-[15px] text-muted">{intro.availability}</p>
        </div>

        {/* Dashboard panel: key figures as metric tiles under a terminal-style title bar. */}
        <aside aria-labelledby="figures-title" className="panel self-center overflow-hidden">
          <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5 font-mono text-xs text-muted">
            <span aria-hidden className="size-2 rounded-full bg-accent" />
            <h2 id="figures-title" className="font-mono text-xs font-normal text-muted">
              metrics / alturian-indonesia
            </h2>
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <Image
                src={basicInfo.photo}
                alt={`Portrait of ${basicInfo.name}`}
                width={240}
                height={320}
                priority
                fetchPriority="high"
                className="h-20 w-[60px] rounded-md object-cover"
              />
              <div>
                <p className="font-serif text-xl font-medium">At a glance</p>
                <p className="text-sm text-muted">From my work at Alturian Indonesia</p>
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              {figures.map((s) => (
                <div key={s.caption} className="rounded-lg border border-line bg-bg p-3.5">
                  <dd className="font-mono text-2xl font-medium tabular-nums text-accent">{s.value}</dd>
                  <dt className="mt-1 text-[13px] leading-snug text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
