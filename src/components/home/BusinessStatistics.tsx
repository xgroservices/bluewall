"use client";
import { translate } from "@/data/ayLocale";


import { useEffect, useRef, useState } from "react";

const statistics = [
  {
    value: 10,
    title: "Core Business Activities",
    description: "Integrated solutions across marine, industrial and engineering sectors."
  },
  {
    value: 4,
    title: "Business Divisions",
    description: "Connecting technical capabilities and industrial expertise."
  },
  {
    value: 17, title: "International Target Markets", description: "Named expansion markets beyond Egypt; not physical office locations."
  }
];

export default function BusinessStatistics({ar=false}:{ar?:boolean} = {}) {
 const t=(value:string)=>translate(ar,value);
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    let frame = 0;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;

        started = true;
        observer.disconnect();

        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
          setProgress(1);
          return;
        }

        const duration = 1800;
        const start = performance.now();

        const animate = (now: number) => {
          const elapsed = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);

          setProgress(eased);

          if (elapsed < 1) {
            frame = requestAnimationFrame(animate);
          }
        };

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.25 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      className="aydinix-statistics"
      ref={sectionRef}
      aria-label={t("Business highlights")}
    >
      <div className="ce-container aydinix-statistics-grid">

        {statistics.map((item) => (
          <article
            className="aydinix-statistic"
            key={item.title}
          >
            <div className="aydinix-statistic-number">
              <span aria-hidden="true">
                {Math.round(item.value * progress)}
              </span>
              <span className="sr-only">{item.value}</span>
            </div>

            <h3>{t(item.title)}</h3>
            <p>{t(item.description)}</p>
          </article>
        ))}

      </div>
    </section>
  );
}