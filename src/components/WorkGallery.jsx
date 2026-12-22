import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Share2, X } from "lucide-react";
import { Image } from "./ui/image";
import { projects } from "../lib/portfolio";
import "./work-gallery.css";

const PAPER = [253, 248, 250];
const INK = [25, 25, 25];

function relLum(rgb) {
  const c = rgb.map((v) => {
    const n = v / 255;
    return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function contrast(a, b) {
  const x = relLum(a);
  const y = relLum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function mix(a, b, t) {
  return a.map((v, i) => Math.round(v * (1 - t) + b[i] * t));
}

function isDark(rgb) {
  // "Dark" means the cream reads better than the ink.
  return contrast(rgb, PAPER) > contrast(rgb, INK);
}

// Average a downscaled copy of the image to get its dominant tone. Pixels are
// read from a SEPARATE request made with CORS, never from the visible image: if
// the host disallows CORS only this hidden request fails, and the photograph on
// screen is untouched. null means "no colour" — the resting background stays.
function sampleColor(imgEl) {
  return new Promise((resolve) => {
    const src = imgEl?.currentSrc || imgEl?.src;
    if (!src) return resolve(null);
    const probe = new window.Image();
    probe.crossOrigin = "anonymous";
    probe.addEventListener(
      "load",
      () => {
        try {
          const size = 20;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(probe, 0, 0, size, size);
          const data = ctx.getImageData(0, 0, size, size).data;
          let r = 0;
          let g = 0;
          let b = 0;
          let n = 0;
          for (let i = 0; i < data.length; i += 4) {
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
            n += 1;
          }
          resolve([r / n, g / n, b / n]);
        } catch {
          resolve(null);
        }
      },
      { once: true }
    );
    probe.addEventListener("error", () => resolve(null), { once: true });
    probe.src = src;
  });
}

export default function WorkGallery() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const colorsRef = useRef(new Map());
  const hoveredRef = useRef(null);
  const lightRef = useRef(null);
  const lastFocusRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const [lightBg, setLightBg] = useState("#191919");
  const [fgLight, setFgLight] = useState(true);

  // Entrance reveal, with a fallback so the resting state never depends on the
  // observer having fired.
  useEffect(() => {
    const items = itemRefs.current.filter(Boolean);
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("wg-in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      items.forEach((el) => observer.observe(el));
    } else {
      items.forEach((el) => el.classList.add("wg-in"));
    }
    const fallback = setTimeout(
      () => items.forEach((el) => el.classList.add("wg-in")),
      1500
    );
    return () => {
      observer?.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  const colorFor = useCallback(async (project, index) => {
    if (colorsRef.current.has(project.id)) return colorsRef.current.get(project.id);
    const img = itemRefs.current[index]?.querySelector("img");
    const rgb = await sampleColor(img);
    colorsRef.current.set(project.id, rgb);
    return rgb;
  }, []);

  const clearWash = () => {
    const section = sectionRef.current;
    if (!section) return;
    section.style.removeProperty("--wg-bg");
    section.classList.remove("wg-on-dark");
  };

  const applyWash = (rgb) => {
    const section = sectionRef.current;
    if (!section) return;
    if (!rgb) {
      clearWash();
      return;
    }
    // Tinted toward the paper so the ink keeps a comfortable contrast ratio on
    // the wash — the sampled tone still drives the hue.
    const wash = mix(rgb, PAPER, 0.72);
    section.style.setProperty("--wg-bg", `rgb(${wash.join(",")})`);
    section.classList.toggle("wg-on-dark", isDark(wash));
  };

  const handleEnter = async (project, index) => {
    hoveredRef.current = project.id;
    const cached = colorsRef.current.get(project.id);
    if (cached !== undefined) {
      applyWash(cached);
      return;
    }
    const rgb = await colorFor(project, index);
    if (hoveredRef.current === project.id) applyWash(rgb);
  };

  const handleLeave = () => {
    hoveredRef.current = null;
    clearWash();
  };

  const closeLight = () => {
    setOpenIndex(null);
    lastFocusRef.current?.focus?.({ preventScroll: true });
  };

  const openAt = async (project, index) => {
    lastFocusRef.current = document.activeElement;
    // A tap can leave the hover wash behind once the overlay closes.
    clearWash();
    setOpenIndex(index);
    setLightBg("#191919");
    setFgLight(true);
    const rgb = await colorFor(project, index);
    if (rgb) {
      // Darkened toward the ink so the caption always has a readable ground.
      const backdrop = mix(rgb, INK, 0.72);
      setLightBg(`rgb(${backdrop.join(",")})`);
      setFgLight(isDark(backdrop));
    }
  };

  const share = () => {
    if (typeof window === "undefined") return;
    const data = {
      title: projects[openIndex]?.name ?? "Catherine Zou — selected work",
      url: window.location.href,
    };
    if (navigator.share) {
      navigator.share(data).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  useEffect(() => {
    if (openIndex === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") closeLight();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex]);

  const active = openIndex === null ? null : projects[openIndex];

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-heading"
      className="wg-section scroll-mt-20 py-10 md:py-16"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex items-baseline justify-between gap-6 border-t border-[#191919]/15 pt-4">
          <h2
            id="work-heading"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#191919] wg-label"
          >
            02 — Selected Work
          </h2>
          <span className="wg-label font-mono text-[11px] uppercase tracking-[0.12em]">
            {projects.length} Projects
          </span>
        </div>

        <p className="mt-4 text-sm text-[#191919]/80">Project details and technology stacks are awaiting confirmation.</p>

        <div className="wg-grid mt-7 md:mt-9" onMouseLeave={handleLeave}>
          {projects.map((project, index) => (
            <article
              key={project.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="wg-item"
              style={{ "--wg-i": index % 2, "--wg-ar": "4 / 3" }}
              onMouseEnter={() => handleEnter(project, index)}
            >
              <button
                type="button"
                className="wg-media"
                onClick={() => openAt(project, index)}
                aria-label={`View ${project.name} larger`}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fittingType="fill"
                  className="wg-img"
                />
                <span className="wg-cue">View</span>
              </button>

              <div className="wg-details">
                <div className="wg-meta">
                  <span className="wg-counter">
                    {project.number} — {project.kind}
                  </span>
                  {project.href ? (
                    <a
                      className="wg-link"
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Repository
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
                <h3 className="wg-title">{project.name}</h3>
                <p className="wg-desc">{project.description}</p>
                <p className="wg-tech">Stack to confirm: {project.tech.join(" / ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        ref={lightRef}
        className={`wg-light${openIndex !== null ? " wg-open" : ""}${
          fgLight ? " wg-fg-light" : ""
        }`}
        style={{ backgroundColor: lightBg }}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={active ? `${active.name} — enlarged artwork` : "Enlarged artwork"}
        aria-hidden={openIndex === null}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeLight();
        }}
      >
        <div className="wg-light-actions">
          <button
            type="button"
            className="wg-light-btn"
            onClick={share}
            aria-label="Share this page"
          >
            <Share2 aria-hidden="true" />
          </button>
          <button
            type="button"
            className="wg-light-btn"
            onClick={closeLight}
            aria-label="Close"
          >
            <X aria-hidden="true" />
          </button>
        </div>

        {active ? (
          <div className="wg-light-inner">
            <Image
              key={active.id}
              src={active.image}
              alt={active.alt}
              fittingType="fit"
              className="wg-light-img"
            />
            <p className="wg-light-cap">
              {active.number} — {active.name}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}