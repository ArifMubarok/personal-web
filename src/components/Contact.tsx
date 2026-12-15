import { basicInfo, intro, socials } from "@/data/profile";

export default function Contact() {
  return (
    <>
      <section id="contact" className="bg-ink py-20 text-white sm:py-28" style={{ paddingInline: "var(--margin-outer)" }}>
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
          <div>
            <h2 className="max-w-[18ch] font-serif text-[clamp(2.1rem,4.4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.015em]">
              Hiring for backend or retail systems work?
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg text-white/80">{intro.availability}</p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${basicInfo.email}`}
              className="flex min-h-14 items-center justify-between gap-4 rounded-md bg-white px-6 font-medium text-ink hover:bg-[#e9f3ee]"
            >
              <span>Email me</span>
              <span className="text-[15px] text-muted">{basicInfo.email}</span>
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center rounded-md border border-white/40 px-6 font-medium hover:border-white hover:bg-white/10"
            >
              Message me on LinkedIn
            </a>
            <a
              href={socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center rounded-md border border-white/40 px-6 font-normal hover:border-white hover:bg-white/10"
            >
              Read my résumé (PDF)
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 text-[15px] text-muted" style={{ paddingInline: "var(--margin-outer)" }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {basicInfo.name}
          </p>
        </div>
      </footer>
    </>
  );
}
