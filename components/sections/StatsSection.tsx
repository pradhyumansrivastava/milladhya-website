"use client";

import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 9.17,
    suffix: "g",
    label: "Protein per 100g",
    description: "vs 3.4g in 100ml cow milk",
  },
  {
    value: 68.2,
    suffix: "%",
    label: "Dairy is Contaminated",
    description: "FSSAI 2023 study",
  },
  {
    value: 70,
    suffix: "%",
    label: "Less Water Used",
    description: "vs rice cultivation",
  },
  {
    value: 383,
    suffix: " kcal",
    label: "Energy per 100g",
    description: "vs 62 kcal in 100ml cow milk",
  },
];

function CountUp({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.round(current));
      if (current >= target) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="py-20 bg-green-500 relative overflow-hidden"
      id="stats"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-grid" />
      </div>
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-custom px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn("text-center reveal", inView && "in-view")}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-1">
                {inView ? (
                  <CountUp
                    target={stat.value}
                    suffix={stat.suffix}
                    inView={inView}
                  />
                ) : (
                  `0${stat.suffix}`
                )}
              </div>
              <p className="text-cream-100 font-semibold text-lg mb-1">
                {stat.label}
              </p>
              <p className="text-cream-300 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
