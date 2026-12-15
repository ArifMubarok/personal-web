import { experience } from "@/data/profile";
import { renderBold } from "@/lib/text";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 sm:py-28" style={{ paddingInline: "var(--margin-outer)" }}>
      <div className="mx-auto max-w-6xl">
        <p className="prompt mb-3 font-mono text-sm text-muted">cat experience.md</p>
        <h2 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-medium tracking-[-0.015em]">Experience</h2>
        <p className="mt-2 text-muted">Three companies since 2023, most recent first.</p>

        <ol className="mt-12">
          {experience.map((entry) =>
            entry.roles.map((role) => (
              <li
                key={`${entry.company}-${role.role}`}
                className="grid gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12"
              >
                <div className="text-[15px] text-muted">
                  <p className="font-mono text-sm text-accent tabular-nums">{role.duration}</p>
                  <p>{entry.location}</p>
                </div>

                <div className="max-w-[70ch]">
                  <h3 className="font-serif text-2xl font-medium leading-tight">
                    {role.role}, {entry.company}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-muted">
                    {role.description.map((d) => (
                      <li key={d}>{d}.</li>
                    ))}
                  </ul>

                  {role.achievements && (
                    <>
                      <h4 className="mt-7 font-mono text-sm text-accent">// what I delivered</h4>
                      <ul className="mt-3 space-y-3 text-muted">
                        {role.achievements.map((a) => (
                          <li key={a} className="relative pl-5">
                            <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-accent/60" />
                            {renderBold(a)}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {role.techStack && (
                    <p className="mt-6 text-[15px] text-muted">
                      <span className="font-mono text-accent">stack:</span> <span className="font-mono text-sm">{role.techStack.join(", ")}</span>
                    </p>
                  )}
                </div>
              </li>
            )),
          )}
        </ol>
      </div>
    </section>
  );
}
