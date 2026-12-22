import { ArrowUpRight } from "lucide-react";
import { coursework, interests, site } from "../lib/portfolio";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1280px] scroll-mt-20 px-6 py-10 md:px-10 md:py-16"
    >
      <div className="flex items-baseline justify-between gap-6 border-t border-[#191919]/15 pt-4">
        <h2
          id="about-heading"
          className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#191919]"
        >
          04 — About
        </h2>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-[#191919]/75 sm:block">
          Urbana, Illinois
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
        <div className="space-y-5 md:col-span-7">
          <p className="max-w-[58ch] text-[1.0625rem] leading-[1.7] text-[#191919]">
            I&rsquo;m a second-year Statistics student at the University of
            Illinois Urbana-Champaign, minoring in Computer Science & Business. I&rsquo;m
            interested in the intersection of mathematics, statistics, and
            computing.
          </p>

          <p className="max-w-[58ch] text-[1.0625rem] leading-[1.7] text-[#191919]/85">
            My experience spans AI/ML development, data analysis, and
            software engineering. I enjoy building practical software, exploring statistical methods,
            and working with data. I&rsquo;m particularly interested in
            statistical machine learning, computational statistics, and
            software development.
          </p>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-b border-[#191919] pb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#191919] transition-colors hover:border-[#F38EBA]"
          >
            LinkedIn
            <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
          </a>
        </div>

        <aside className="md:col-span-5 md:pl-8">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#191919]/75">
            Research interests
          </h3>

          <ul className="mt-3 border-t border-[#191919]/15">
            {interests.map((item) => (
              <li
                key={item}
                className="border-b border-[#191919]/15 py-2 text-sm leading-relaxed text-[#191919]"
              >
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-[#191919]/75">
            Suggested coursework (completion to confirm)
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#191919]/80">
            {coursework.join(" · ")}
          </p>
        </aside>
      </div>
    </section>
  );
}