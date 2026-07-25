"use client";

import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  {
    title: "Zero Adulteration Guarantee",
    body: "Did you know that 68.2% of dairy milk in the market is found to be contaminated? Our millet milk is crafted with total transparency—no synthetic additives, no hidden dairy.",
  },
  {
    title: "Eco-Friendly & Sustainable",
    body: "The environmental impact is clear: 250ml of dairy milk production causes 0.65kg of CO₂ emissions. Producing 250ml of Milladhya causes only 0.35kg, halving your carbon footprint.",
  },
  {
    title: "Complete Nutrition Profile",
    body: "Rich in Iron, Calcium, B-vitamins, and amino acids. It provides an incredibly lean profile with just 0.35g of fat per 250ml serving to support cholesterol levels.",
  },
  {
    title: "Heat Stable Formula",
    body: "Unlike oat or almond milk, our millet milk doesn't separate when boiled. Use it freely in your morning chai, coffee, or any cooked dish.",
  },
];

const compareData = [
  {
    label: "Protein",
    milladhya: "9.17g",
    dairy: "7.5g",
    almond: "1.55g",
  },
  {
    label: "Carbs",
    milladhya: "78.7g",
    dairy: "1.17g",
    almond: "1.52g",
  },
  {
    label: "Fat",
    milladhya: "0.68g",
    dairy: "8.0g",
    almond: "2.88g",
  },
  { label: "Lactose Free", milladhya: "✓ Yes", dairy: "✗ No", almond: "✓ Yes" },
  { label: "Heat Stable", milladhya: "✓ Yes", dairy: "✓ Yes", almond: "✗ No" },
  {
    label: "CO₂ Emission",
    milladhya: "0.35 kg",
    dairy: "0.65 kg",
    almond: "0.40 kg",
  },
];

export function WhyMilletMilk() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      className="section bg-cream-50 relative overflow-hidden"
      id="why-millet-milk"
      ref={ref}
    >
      <div className="container-custom">
        {/* Header */}
        <div className={cn("text-center mb-14 reveal", inView && "in-view")}>
          <span className="badge-green mb-4 inline-flex">🌾 The Science</span>
          <h2 className="section-title mb-4">Why Millet Milk?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            The world is shifting to plant-based nutrition. Millet milk is the
            most nutritious, most sustainable, and most culturally rooted choice
            for India.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left: Reasons */}
          <div
            className={cn("space-y-6 stagger-children", inView && "in-view")}
          >
            {reasons.map((reason) => (
              <div key={reason.title} className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-green-500 mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-brown-400 leading-relaxed text-sm">
                    {reason.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Comparison Table */}
          <div
            className={cn("reveal", inView && "in-view")}
            style={{ transitionDelay: "200ms" }}
          >
            <h3 className="font-display text-2xl font-semibold text-green-500 mb-6">
              How We Compare
            </h3>
            <div className="rounded-3xl overflow-hidden border border-cream-200 shadow-card">
              {/* Table Header */}
              <div className="grid grid-cols-4 bg-green-500 text-cream-50 text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                <div className="p-4 leading-tight">Nutrient<br /><span className="text-[8px] opacity-80">(per 250ml)</span></div>
                <div className="p-4 text-center bg-gold-400">Milladhya</div>
                <div className="p-4 text-center">Dairy</div>
                <div className="p-4 text-center">Almond</div>
              </div>

              {/* Rows */}
              {compareData.map((row, i) => (
                <div
                  key={row.label}
                  className={cn(
                    "grid grid-cols-4 text-sm border-t border-cream-200",
                    i % 2 === 0 ? "bg-white" : "bg-cream-50",
                  )}
                >
                  <div className="p-3.5 text-brown-500 font-medium text-xs leading-tight">
                    {row.label}
                  </div>
                  <div className="p-3.5 text-center font-semibold text-green-500 text-xs bg-gold-50/50">
                    {row.milladhya}
                  </div>
                  <div className="p-3.5 text-center text-brown-400 text-xs">
                    {row.dairy}
                  </div>
                  <div className="p-3.5 text-center text-brown-400 text-xs">
                    {row.almond}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-brown-300 mt-3 text-center">
              * Data based on independent lab analysis. Values may vary by
              batch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
