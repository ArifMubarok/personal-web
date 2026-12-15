import { certifications, education, skills } from "@/data/profile";

const languages = skills.find((s) => s.category === "Languages")?.items ?? [];
const stack = skills.filter((s) => s.category !== "Languages");

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 sm:py-28" style={{ paddingInline: "var(--margin-outer)" }}>
      <div className="mx-auto max-w-6xl">
        <p className="prompt mb-3 font-mono text-sm text-muted">cat skills.json education.md</p>
        <h2 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium tracking-[-0.015em]">Skills and education</h2>

        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr]">
          <div>
            <h3 className="font-mono text-sm text-accent">// stack</h3>
            <dl className="mt-4 space-y-4">
              {stack.map((group) => (
                <div key={group.category}>
                  <dt className="text-[15px] text-muted">{group.category}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[13px]">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-[15px] text-muted">Languages</dt>
                <dd className="mt-1">{languages.join(", ")}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="font-mono text-sm text-accent">// education</h3>
            <p className="mt-4">{education.degree.split(" / ")[1] ?? education.degree}</p>
            <p className="text-muted">{education.school}</p>
            <p className="mt-3 line-item">
              <span className="text-[15px] text-muted">GPA</span>
              <span className="font-mono text-2xl font-medium tabular-nums text-accent">{education.gpa}</span>
            </p>
            <ul className="mt-5 space-y-2.5 text-[15px] text-muted">
              {education.honors.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="font-mono text-sm text-accent">// certifications</h3>
            <ul className="mt-4 space-y-4">
              {certifications.map((c) => (
                <li key={c.name}>
                  <div className="line-item">
                    <span className="leading-snug">{c.name}</span>
                    <span className="shrink-0 text-[15px] tabular-nums text-muted">{c.date.split(" · ")[0].replace("Issued ", "")}</span>
                  </div>
                  <p className="text-[15px] text-muted">{c.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
