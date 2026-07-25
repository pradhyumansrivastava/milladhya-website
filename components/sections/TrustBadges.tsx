"use client";

import {
  ShieldCheck,
  FlaskConical,
  Leaf,
  Award,
  Zap,
  Heart,
} from "lucide-react";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

const badges = [
  { icon: ShieldCheck, label: "FSSAI Licensed", sub: "Govt. of India Certified" },
  { icon: FlaskConical, label: "NABL Accredited", sub: "Lab-tested quality" },
  { icon: Leaf, label: "100% Natural", sub: "No preservatives" },
  { icon: Award, label: "Heat Stable", sub: "Never splits in chai" },
  { icon: Zap, label: "Nutrient Dense", sub: "High protein & iron" },
  { icon: Heart, label: "Gut Friendly", sub: "Prebiotic-rich" },
];

export function TrustBadges() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="py-10 bg-green-500 relative overflow-hidden" ref={ref}>
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5 bg-grid pointer-events-none" />

      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 stagger-children",
            inView && "in-view",
          )}
        >
          {badges.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 group cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-400/20 flex items-center justify-center group-hover:bg-gold-400/30 transition-colors">
                <Icon className="w-5 h-5 text-gold-300" />
              </div>
              <div className="text-center">
                <p className="text-cream-50 text-xs font-semibold leading-tight">
                  {label}
                </p>
                <p className="text-cream-300 text-xs mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
