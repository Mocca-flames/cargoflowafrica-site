"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { INDUSTRIES } from "@/lib/data/industries";
import { withBase } from "@/lib/withBase";
import { ARROW_RIGHT } from "./icons";
import styles from "./IndustriesMobile.module.css";

const DOCK_LABELS: Record<string, string> = {
  "mining-minerals": "Mining",
  agriculture: "Agriculture",
  construction: "Construction",
  "project-cargo": "Project Cargo",
};

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function IndustriesMobile() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // Track which slide is currently pinned so the dock can highlight it.
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const track = trackRef.current;
      const slides = slideRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!track || slides.length === 0) return;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const h = slides[0].offsetHeight || window.innerHeight;
      const raw = (window.scrollY - trackTop) / h;
      const idx = Math.max(0, Math.min(slides.length - 1, Math.round(raw)));
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const slides = slideRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!track || slides.length === 0) return;
    const next = Math.max(0, Math.min(slides.length - 1, index));
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const h = slides[0].offsetHeight || window.innerHeight;
    window.scrollTo({ top: trackTop + next * h, behavior: "smooth" });
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <section
      id="industries"
      className={styles.section}
      aria-labelledby="industries-heading-mobile"
    >
      <div className="container">
        <div className={styles.intro}>
          <span className="section-label">Cargo &amp; Industries We Support</span>
          <h2
            id="industries-heading-mobile"
            className={`font-serif ${styles.heading}`}
          >
            Moving the commodities that drive business.
          </h2>
          <p className={styles.body}>
            Supporting businesses operating across key commercial sectors in
            Southern and Central Africa.
          </p>
        </div>
      </div>

      <div className={styles.track} ref={trackRef}>
        {INDUSTRIES.map((industry, i) => {
          const flipped = i % 2 === 1;
          return (
            <div
              key={industry.id}
              id={industry.id}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className={`${styles.slide} ${flipped ? styles.slideFlip : ""}`}
            >
              {industry.mobileImage ? (
                <img
                  className={styles.image}
                  src={withBase(industry.mobileImage)}
                  alt={industry.imageAlt}
                  style={{ objectPosition: industry.focal }}
                  sizes="100vw"
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              ) : (
                <div className={styles.imagePlaceholder} aria-hidden="true">
                  <span className={styles.placeholderNum}>{pad(i)}</span>
                </div>
              )}
              <div className={styles.scrim} aria-hidden="true" />

              <div className={styles.content}>
                <span className={styles.microLabel}>
                  {pad(i)} / {industry.category}
                </span>
                <h3 className={`font-serif ${styles.title}`}>
                  {industry.title}
                </h3>
                <p className={styles.tagline}>{industry.tagline}</p>
                <a
                  className={`btn btn-cta ${styles.cta}`}
                  href={industry.cta.href}
                >
                  {industry.cta.label}
                  <span className={styles.ctaArrow} aria-hidden="true">
                    {ARROW_RIGHT}
                  </span>
                </a>
              </div>
            </div>
          );
        })}

        <nav
          className={styles.dock}
          aria-label="Jump to a sector"
          onKeyDown={handleKeyDown}
        >
          {INDUSTRIES.map((industry, i) => {
            const isActive = i === active;
            return (
              <a
                key={industry.id}
                href={`#${industry.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
              >
                <span className={styles.tabIndex} aria-hidden="true">
                  {pad(i)}
                </span>
                <span className={styles.tabLabel}>
                  {DOCK_LABELS[industry.id] ?? industry.title}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
}