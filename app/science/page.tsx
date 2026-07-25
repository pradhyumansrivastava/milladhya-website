import type { Metadata } from "next";
import { ShieldCheck, Thermometer, FlaskConical, Dna } from "lucide-react";
import { WhyMilletMilk } from "@/components/sections/WhyMilletMilk";

export const metadata: Metadata = {
  title: "Our Science | Milladhya",
  description:
    "Deep dive into the science behind Milladhya millet milk. Learn about heat stability, nutritional comparison, and NABL-accredited lab testing.",
};

export default function SciencePage() {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <div className="bg-green-500 text-cream-50 py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />
        <div className="container-custom relative z-10 text-center">
          <span className="badge bg-gold-400/20 text-gold-300 border-gold-400/30 mb-4 inline-flex">
            🔬 Clinical & Lab Data
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-4">
            The Science of Milladhya
          </h1>
          <p className="text-cream-200 text-lg max-w-2xl mx-auto">
            We don't just rely on ancient wisdom. Every claim we make is backed
            by rigorous food science and independent laboratory testing.
          </p>
        </div>
      </div>

      {/* Reused Section from Homepage */}
      <div className="pt-8">
        <WhyMilletMilk />
      </div>

      {/* The Heat Stability Tech */}
      <section className="section bg-white">
        <div className="container-custom px-4">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 md:order-1">
              <h2 className="font-display text-3xl font-bold text-green-500 mb-6">
                Cracking the Heat Stability Problem
              </h2>
              <div className="space-y-4 text-brown-500 text-sm leading-relaxed">
                <p>
                  A major pain point with commercial plant milks perfectly
                  summarizes the Indian consumer experience:{" "}
                  <strong>"It curdled in my chai."</strong>
                </p>
                <p>
                  Plant proteins behave differently under heat and acidity (like
                  tannin-rich tea) compared to casein and whey in dairy. They
                  unfold quickly and clump together.
                </p>
                <p>
                  Through proprietary enzymatic treatments during our
                  cold-pressing phase, we gently modify the structure of millet
                  proteins. This prevents rapid denaturation when exposed to
                  boiling temperatures.
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-4 text-brown-400">
                  <li>
                    <strong>Boiling Point Tested:</strong> Stable at 100°C for
                    over 15 minutes.
                  </li>
                  <li>
                    <strong>Acidity Tested:</strong> Stable in pH levels typical
                    of strong acidic coffees.
                  </li>
                  <li>
                    <strong>No Chemical Emulsifiers:</strong> We achieve this
                    without relying on heavy doses of harsh synthetic
                    stabilizers.
                  </li>
                </ul>
              </div>
            </div>
            <div className="order-1 md:order-2 bg-cream-100 rounded-3xl p-8 flex items-center justify-center min-h-[300px]">
              <div className="relative w-40 h-40">
                {/* Visual rep of heat stability */}
                <div className="absolute inset-0 bg-green-500/10 rounded-full animate-ping" />
                <div className="absolute inset-4 bg-green-500/20 rounded-full animate-pulse" />
                <div className="absolute inset-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <Thermometer className="w-10 h-10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lab Certification Block */}
      <section className="py-16 bg-cream-100">
        <div className="container-custom px-4 text-center max-w-3xl mx-auto">
          <ShieldCheck className="w-12 h-12 text-gold-500 mx-auto mb-4" />
          <h3 className="font-display text-2xl font-bold text-green-500 mb-3">
            NABL Accredited Testing
          </h3>
          <p className="text-brown-400 mb-6">
            Our nutritional panels aren't estimates. Every batch undergoes
            testing at independent laboratories to verify protein content,
            detect any contaminants, and ensure absolute zero lactose presence.
          </p>
          <a
            href="/documents/NABL_lab_report.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-green-50 rounded-lg border border-cream-200 text-sm font-bold text-green-600 shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
          >
            <Dna className="w-4 h-4" />
            View Sample Lab Report (PDF)
          </a>
        </div>
      </section>
    </div>
  );
}
