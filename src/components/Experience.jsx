import { experience } from "../lib/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-[1280px] scroll-mt-20 px-6 py-16 md:px-10 md:py-24"
    >
      <div className="flex items-baseline justify-between gap-6 border-t border-[#191919]/15 pt-4">
        <h2
          id="experience-heading"
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#191919]"
        >
          03 — Experience
        </h2>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#191919]/60 sm:block">
          Research · Teaching · Leadership
        </span>
      </div>

      <ul className="mt-8 md:mt-12">
        {experience.map((item) => (
          <li
            key={`${item.period}-${item.role}`}
            className="border-b border-[#191919]/15 transition-colors duration-300 hover:bg-[#F38EBA]/10"
          >
            <div className="grid grid-cols-1 gap-1.5 px-1 py-6 md:grid-cols-12 md:items-baseline md:gap-6 md:px-3 md:py-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#191919]/65 md:col-span-3">
                {item.period}
              </p>
              <h3 className="md:col-span-5">
                <span className="block text-[1.0625rem] font-medium leading-[1.35] tracking-[-0.01em] text-[#191919]">
                  {item.role}
                </span>
                <span className="mt-1 block text-[13px] leading-[1.4] text-[#191919]/65">
                  {item.org}
                </span>
              </h3>
              <p className="max-w-[46ch] text-[13.5px] leading-[1.65] text-[#191919]/75 md:col-span-4">
                {item.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}