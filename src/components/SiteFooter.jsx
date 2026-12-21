import { site } from "../lib/portfolio";

const links = [
  { label: "GitHub", href: site.github, external: true },
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "Email", href: `mailto:${site.email}` },
  { label: "Resume", href: "resume.html", internal: true },
];

export default function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-[#191919]/15">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#191919]/60">
              Contact
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block font-display text-[clamp(1.35rem,2.6vw,2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-[#191919] underline-offset-[6px] transition-colors hover:underline hover:decoration-[#F38EBA] hover:decoration-2"
            >
              {site.email}
            </a>
            <p className="mt-4 max-w-[34ch] text-[13px] leading-[1.6] text-[#191919]/70">
              {site.degree}. Open to software engineering, data science, and
              research work.
            </p>
          </div>

          <nav aria-label="Elsewhere" className="md:col-span-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#191919]/60">
              Elsewhere
            </p>
            <ul className="mt-3 space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  {link.internal ? (
                    <a
                      href={link.href}
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#191919] underline-offset-4 transition-colors hover:underline hover:decoration-[#F38EBA] hover:decoration-2"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#191919] underline-offset-4 transition-colors hover:underline hover:decoration-[#F38EBA] hover:decoration-2"
                      {...(link.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 md:text-right">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#191919]/60">
              Colophon
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase leading-[1.9] tracking-[0.16em] text-[#191919]/70">
              &copy; 2026 {site.name}
              <br />
              {site.location}
              <br />
              Set in Space Grotesk &amp; JetBrains Mono
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}