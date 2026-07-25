"use client";

import Link from "next/link";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { FlaskConical, ArrowRight, Thermometer, BarChart3 } from "lucide-react";

export function SciencePreview() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="section bg-cream-50 relative overflow-hidden"
      id="science-preview"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Science Data Viz */}
          <div className={cn("reveal", inView && "in-view")}>
            <div className="bg-white rounded-4xl p-8 border border-cream-200 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                  <FlaskConical className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-brown-400 font-medium uppercase tracking-wider">
                    Lab Results
                  </p>
                  <p className="font-semibold text-brown-500">
                    Nutritional Analysis Report
                  </p>
                </div>
              </div>

              {/* Bars */}
              <div className="space-y-5">
                {[
                  {
                    label: "Protein",
                    value: 76,
                    unit: "3.8g / 100ml",
                    color: "bg-green-500",
                  },
                  {
                    label: "Iron",
                    value: 85,
                    unit: "8.5mg / 100ml",
                    color: "bg-gold-400",
                  },
                  {
                    label: "Calcium",
                    value: 72,
                    unit: "120mg / 100ml",
                    color: "bg-green-400",
                  },
                  {
                    label: "Fiber",
                    value: 60,
                    unit: "2.4g / 100ml",
                    color: "bg-brown-400",
                  },
                  {
                    label: "Magnesium",
                    value: 55,
                    unit: "45mg / 100ml",
                    color: "bg-green-300",
                  },
                ].map((item, i) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-medium text-brown-500">
                        {item.label}
                      </span>
                      <span className="text-xs text-brown-400 font-semibold">
                        {item.unit}
                      </span>
                    </div>
                    <div className="h-2.5 bg-cream-200 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-1000",
                          item.color,
                        )}
                        style={{
                          width: inView ? `${item.value}%` : "0%",
                          transitionDelay: `${i * 100 + 300}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Heat Stability badge */}
              <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3">
                <Thermometer className="w-6 h-6 text-green-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-green-500">
                    Heat Stable up to 100°C
                  </p>
                  <p className="text-xs text-brown-400">
                    No separation. No curdling. Perfect for cooking.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div
            className={cn("reveal", inView && "in-view")}
            style={{ transitionDelay: "200ms" }}
          >
            <span className="badge-green mb-5 inline-flex">
              🔬 Science-Backed
            </span>
            <h2 className="section-title mb-5">
              Built on Research.{" "}
              <span className="text-gradient-gold">Tested in Labs.</span>
            </h2>
            <p className="text-brown-400 text-lg leading-relaxed mb-6">
              Every batch of Milladhya is tested at NABL-accredited laboratories
              for nutritional content, microbiological safety, and heat
              stability. No compromise. No shortcuts.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  icon: FlaskConical,
                  text: "NABL-accredited lab testing on every batch",
                },
                {
                  icon: Thermometer,
                  text: "Heat-stable formula — no curdling at 100°C",
                },
                {
                  icon: BarChart3,
                  text: "Surpasses WHO recommended protein intake limits",
                },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4.5 h-4.5 text-green-500" />
                  </div>
                  <span className="text-brown-500 text-sm font-medium">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/science"
              className="btn-primary group"
              id="science-learn-more"
            >
              Explore Our Science
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
