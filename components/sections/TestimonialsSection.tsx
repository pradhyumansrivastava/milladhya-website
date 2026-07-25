"use client";

import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { CheckCircle2, FlaskConical, Award } from "lucide-react";

const usps = [
  {
    title: "Zero Waste Generation",
    desc: "For every 1 liter produced, the 300-400g of waste is fully upcycled into biofertilizers and animal food.",
  },
  {
    title: "Incredible Heat Stability",
    desc: "A massive breakthrough for Indian households — it won't curdle when boiled for tea or coffee.",
  },
  {
    title: "Least Chance of Allergies",
    desc: "100% plant-based and hypoallergenic. Perfect for those with dairy or nut sensitivities.",
  },
  {
    title: "Supports Millets Farming",
    desc: "Empowering rural Indian farmers and championing drought-resistant, sustainable agricultural practices.",
  },
  {
    title: "RDA Fulfilment",
    desc: "Helps prevent anemia with high Iron/Zinc, strengthens bones via rich Calcium/Phosphorous, and supports digestion.",
  },
];

export function TestimonialsSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      className="section bg-cream-100 relative overflow-hidden"
      id="sensory-usp"
      ref={ref}
    >
      <div className="container-custom relative z-10">
        {/* Header */}
        <div className={cn("text-center mb-16 reveal", inView && "in-view")}>
          <span className="badge-gold mb-4 inline-flex">🔬 Proven in the Lab</span>
          <h2 className="section-title mb-4">
            Tested & <span className="text-gradient-gold">Tasted</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            In our official Hedonic Scale Sensory Test, our formulation received incredible scores across the board for texture, flavor, and overall satisfaction.
          </p>
        </div>

        {/* Sensory Test Highlights */}
        <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 reveal", inView && "in-view")} style={{ transitionDelay: "100ms" }}>
            <div className="bg-white rounded-3xl p-6 text-center shadow-card border border-cream-200">
                <div className="text-4xl font-display font-bold text-green-500 mb-2">8.6<span className="text-xl text-brown-300">/10</span></div>
                <div className="text-sm font-semibold text-brown-400 uppercase tracking-widest">Overall Acceptance</div>
            </div>
            <div className="bg-white rounded-3xl p-6 text-center shadow-card border border-cream-200">
                <div className="text-4xl font-display font-bold text-green-500 mb-2">9.5<span className="text-xl text-brown-300">/10</span></div>
                <div className="text-sm font-semibold text-brown-400 uppercase tracking-widest">Appearance</div>
            </div>
            <div className="bg-white rounded-3xl p-6 text-center shadow-card border border-cream-200">
                <div className="text-4xl font-display font-bold text-green-500 mb-2">8.5<span className="text-xl text-brown-300">/10</span></div>
                <div className="text-sm font-semibold text-brown-400 uppercase tracking-widest">Texture</div>
            </div>
            <div className="bg-white rounded-3xl p-6 text-center shadow-card border border-cream-200">
                <div className="text-4xl font-display font-bold text-green-500 mb-2">9.0<span className="text-xl text-brown-300">/10</span></div>
                <div className="text-sm font-semibold text-brown-400 uppercase tracking-widest">Flavors</div>
            </div>
        </div>

        {/* Bonus USPs Grid */}
        <div>
          <h3 className="font-display text-3xl font-bold text-center text-brown-500 mb-10">Our Bonus USPs</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usps.map((usp, i) => (
              <div key={i} className={cn("bg-white p-8 rounded-3xl border border-cream-200 shadow-sm stagger-children", inView && "in-view")}>
                <div className="w-12 h-12 bg-green-50 text-green-500 rounded-xl flex items-center justify-center mb-6 border border-green-100">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-display text-xl font-bold text-brown-500 mb-3">{usp.title}</h4>
                <p className="text-brown-400 text-sm leading-relaxed">{usp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
