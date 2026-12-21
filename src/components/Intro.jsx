import { site } from "../lib/portfolio";

const status = [
  { label: "Field", value: site.degree },
  { label: "School", value: site.school },
  { label: "Year", value: site.year },
  { label: "Based in", value: site.location },
  { label: "Seeking", value: site.seeking },
];

const footnotes = [
  { label: "GitHub", href: site.github, external: true },
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "Email", href: `mailto:${site.email}` },
  { label: "Resume", href: "resume.html", internal: true },
];

export default function Intro() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="mx-auto w-full max-w-[1280px] px-6 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#191919]/65">
            Statistics B.S. · Computer Science Minor · UIUC
          </p>

          <h1
            id="intro-heading"
            className="mt-6 font-display text-[clamp(2.75rem,8vw,6.5rem)] font-medium leading-[0.88] tracking-[-0.045em] text-[#191919]"
          >
            Catherine Zou<span className="text-[#F38EBA]">.</span>
          </h1>

          <p className="mt-8 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-[#191919] md:text-[1.1875rem]">
            I study statistics and computer science at the University of Illinois
            Urbana-Champaign, working between statistical inference, machine
            learning, and the software that makes quantitative work usable.
          </p>

          <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-[1.7] text-[#191919]/75">
            Second-year undergraduate, currently looking for software engineering
            internships, data science internships, and research positions.
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
            {footnotes.map((item, index) => {
              const content = (
                <>
                  <span aria-hidden="true" className="text-[#191919]/45">
                    [{String(index + 1).padStart(2, "0")}]
                  </span>
                  <span className="border-b border-[#191919]/30 pb-0.5 transition-colors group-hover:border-[#F38EBA] group-hover:text-[#191919]">
                    {item.label}
                  </span>
                </>
              );
              const className =
                "group inline-flex items-baseline gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#191919]/80 transition-colors";

              return (
                <li key={item.label}>
                  {item.internal ? (
                    <a href={item.href} className={className}>
                      {content}
                    </a>
                  ) : (
                    <a
                      href={item.href}
                      className={className}
                      {...(item.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      {content}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="md:col-span-4 md:pt-1">
          <dl className="border-t border-[#191919]/15">
            {status.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-5 border-b border-[#191919]/15 py-3"
              >
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#191919]/60">
                  {item.label}
                </dt>
                <dd className="max-w-[62%] text-right text-[13px] leading-[1.45] text-[#191919]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}