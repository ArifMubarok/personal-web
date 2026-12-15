import Image from "next/image";
import { basicInfo, intro, socials, stats } from "@/data/profile";

const figures = stats.filter((s) => s.label);

export default function Intro() {
  const { headline } = intro;
  return (
    <section id="top" className="pt-14 pb-20 sm:pt-20 sm:pb-28" style={{ paddingInline: "var(--margin-outer)" }}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
        <div>
          <p className="text-[15px] text-muted">
            {basicInfo.name} · {basicInfo.tagline} · {basicInfo.location}
          </p>
          <h1 className="mt-5 max-w-[19ch] font-serif text-[clamp(2.4rem,5.2vw,4.4rem)] font-medium leading-[1.04] tracking-[-0.02em]">
            {headline.before} <span className="text-accent italic">{headline.accent}</span> {headline.after}
          </h1>
          <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-muted">{intro.summary}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${basicInfo.email}`}
              className="inline-flex min-h-12 items-center rounded-md bg-accent px-6 font-medium text-white hover:bg-[#0a5c42]"
            >
              Email me
            </a>
            <a
              href={socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-md border border-ink px-6 font-medium hover:bg-ink hover:text-white"
            >
              Read my résumé (PDF)
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center px-3 font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
            >
              LinkedIn
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center px-3 font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
            >
              GitHub
            </a>
          </div>
          <p className="mt-5 text-[15px] text-muted">{intro.availability}</p>
        </div>

        {/* The key figures, set as invoice line items: the page's one repeated motif. */}
        <aside aria-labelledby="figures-title" className="self-center rounded-xl border border-line bg-surface p-6 sm:p-7">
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
              <h2 id="figures-title" className="font-serif text-xl font-medium">
                At a glance
              </h2>
              <p className="text-sm text-muted">From my work at Alturian Indonesia</p>
            </div>
          </div>
          <dl className="mt-6 space-y-4">
            {figures.map((s) => (
              <div key={s.caption} className="line-item">
                <dt className="text-[15px] leading-snug">{s.label}</dt>
                <dd className="font-serif text-2xl font-medium tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
