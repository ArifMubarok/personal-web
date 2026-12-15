import { basicInfo, intro, socials } from "@/data/profile";

export default function Contact() {
  return (
    <>
      <section id="contact" className="border-t border-line bg-surface py-20 sm:py-28" style={{ paddingInline: "var(--margin-outer)" }}>
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
          <div>
            <p className="prompt mb-3 font-mono text-sm text-muted">mail --to arif</p>
            <h2 className="max-w-[18ch] font-serif text-[clamp(2.1rem,4.4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.015em]">
              Hiring for backend or retail systems work?
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg text-muted">{intro.availability}</p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${basicInfo.email}`}
              className="flex min-h-14 items-center justify-between gap-4 rounded-md bg-accent px-6 font-mono text-sm font-medium text-bg hover:bg-accent-hover"
            >
              <span>Email me</span>
              <span className="text-[13px] text-bg/70">{basicInfo.email}</span>
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center rounded-md border border-line px-6 font-mono text-sm hover:border-accent hover:text-accent"
            >
              Message me on LinkedIn
            </a>
            <a
              href={socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center rounded-md border border-line px-6 font-mono text-sm hover:border-accent hover:text-accent"
            >
              Read my resume (PDF)
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line py-8 font-mono text-[13px] text-muted" style={{ paddingInline: "var(--margin-outer)" }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {basicInfo.name}
          </p>
        </div>
      </footer>
    </>
  );
}
