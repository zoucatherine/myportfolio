const links = [
  { label: "Work", hash: "work" },
  { label: "About", hash: "about" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#191919]/15 bg-[#FDF8FA]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-4 md:px-10 md:py-5">
        <a href="#top" className="flex items-baseline gap-1">
          <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-[#191919] md:text-[17px]">
            Catherine Zou
          </span>
          <span aria-hidden="true" className="font-display text-[15px] font-bold text-[#F38EBA] md:text-[17px]">
            *
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-5 md:gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={`#${link.hash}`}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#191919]/75 underline-offset-4 transition-colors hover:text-[#191919] hover:underline hover:decoration-[#F38EBA] hover:decoration-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="Catherine_Zou_Resume.pdf"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#191919]/75 underline-offset-4 transition-colors hover:text-[#191919] hover:underline hover:decoration-[#F38EBA] hover:decoration-2"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}