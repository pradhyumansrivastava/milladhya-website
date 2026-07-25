import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Leaf,
  Award,
  ShieldCheck,
  Heart,
  ArrowRight,
  Users,
  Star,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story | Milladhya",
  description:
    "Learn about Milladhya's mission to revolutionize nutrition with ancient millets, sustainably sourced and scientifically perfected.",
};

const team = [
  {
    name: "Aradhaya Roy",
    role: "Founder & Innovator",
    emoji: "👨‍🔬",
    bio: "Visionary behind the Milladhya concept, bridging ancient grains with modern nutrition.",
  },
  {
    name: "Culinary & Science Partners",
    role: "Formulation Experts",
    emoji: "🔬",
    bio: "A collective of leading food scientists perfecting our proprietary extraction process.",
  },
];

const milestones = [
  {
    year: "2023",
    title: "The Root",
    event: "We spent months in the arid fields with generational farmers, rediscovering the climate-resilient supergrains that modern industry forgot.",
  },
  {
    year: "2024",
    title: "The Breakthrough",
    event: "Millets are nutritious but notoriously hard to turn into milk. We partnered with elite food scientists and cracked the code on a creamy, fully heat-stable extraction.",
  },
  {
    year: "2025",
    title: "The Taste Test",
    event: "We put our blend to the ultimate blind test against leading oat and dairy milks. The result? An unheard-of 8.6/10 rating from independent sensory panels.",
  },
  {
    year: "Now",
    title: "The Revolution",
    event: "Zero waste. 50% lower carbon footprint. We are finalizing our eco-friendly packaging and preparing to change the way the world drinks milk.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)",
        }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-green-300/20 rounded-full blur-2xl pointer-events-none" />

        <div className="container-custom relative z-10 text-center px-4">
          <span className="badge bg-gold-400/20 text-gold-300 border-gold-400/30 mb-6 inline-flex text-sm">
            🌾 Our Story
          </span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream-50 mb-6 leading-tight max-w-4xl mx-auto">
            Rediscovering Ancient Grains for a{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C8960C, #E8B84B)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Modern World
            </span>
          </h1>
          <p className="text-cream-200 text-xl max-w-2xl mx-auto leading-relaxed">
            We started with one simple question: Why are we ignoring the
            superfoods growing right in our own backyard?
          </p>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-8 max-w-sm mx-auto mt-16 pt-12 border-t border-green-400/30">
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-gold-300 mb-1">
                8.6/10
              </p>
              <p className="text-green-200 text-xs font-medium">
                Sensory Score
              </p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-gold-300 mb-1">
                Zero
              </p>
              <p className="text-green-200 text-xs font-medium">
                Waste Generation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="section bg-white">
        <div className="container-custom px-4">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5]">
                <Image
                  src="/images/indian_millet_farmer.png"
                  alt="Millet farmers — the heart of Milladhya"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Floating caption */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-cream-200 max-w-[200px]">
                <p className="font-display text-lg font-bold text-green-500">
                  Sourced
                </p>
                <p className="text-xs text-brown-400 leading-relaxed">
                  Directly from Indian millet farmers across 5 states
                </p>
              </div>
            </div>

            <div>
              <span className="badge-green mb-6 inline-flex">The Mission</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-green-500 mb-8 leading-tight">
                The Milladhya Mission
              </h2>
              <div className="space-y-5 text-brown-500 leading-relaxed">
                <p className="text-lg">
                  For centuries, <strong>ancient millets</strong> have been the hidden supergrains of India — drought-resistant, climate-positive, and packed with vital nutrients. We realized it was time to bring them into the modern spotlight.
                </p>
                <p>
                  We recognized that while the plant-based milk market was heavily dominated by imported oats and almonds, India is the
                  world's <strong>largest producer of Millets</strong>. Yet these incredibly sustainable grains were completely absent from
                  the dairy-alternative conversation.
                </p>
                <p>
                  By collaborating with a dedicated collective of food scientists and master agronomists, we spent years perfecting India's first truly
                  heat-stable millet milk — it doesn't split in your chai, it's remarkably low in fat, and it cuts carbon emissions in half compared to traditional dairy.
                </p>
                <p className="font-semibold text-green-500 text-lg">
                  Now, we are bringing this ancient superfood from the farm to your table. 🌾
                </p>
              </div>
              <Link href="/shop" className="btn-primary mt-8 inline-flex">
                Join the Waitlist <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Founders' Notes */}
      <section className="section bg-white border-t border-cream-200">
        <div className="container-custom px-4">
          <div className="text-center mb-16">
            <span className="badge-green mb-4 inline-flex text-sm">
              Voices Behind Milladhya
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-green-500">
              A Message from the Founders
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Aradhaya Roy */}
            <div className="bg-cream-50 rounded-3xl p-8 lg:p-10 border border-cream-200 shadow-sm relative group hover:-translate-y-2 hover:shadow-xl hover:border-gold-200 transition-all duration-300">
              <div className="text-center mb-8">
                <h3 className="font-display text-2xl font-bold text-green-600">Aradhaya Roy</h3>
                <p className="text-gold-500 font-bold text-sm tracking-widest uppercase mt-2">Founder</p>
              </div>
              <div className="relative">
                <span className="absolute -top-6 -left-4 text-7xl text-green-200 opacity-40 font-serif leading-none">"</span>
                <p className="text-brown-500 leading-relaxed relative z-10 italic text-center text-lg">
                  What started as an ambitious idea at a university challenge quickly became my life's mission. I realized that to fix the broken, carbon-heavy dairy industry, we didn't need entirely new scientific creations—we just needed to look at our roots. Milladhya is my promise to bring our most powerful ancient grain back to the modern table, in its most delicious and sustainable form.
                </p>
              </div>
            </div>

            {/* Pradhyuman Srivastava */}
            <div className="bg-cream-50 rounded-3xl p-8 lg:p-10 border border-cream-200 shadow-sm relative group hover:-translate-y-2 hover:shadow-xl hover:border-gold-200 transition-all duration-300">
              <div className="text-center mb-8">
                <h3 className="font-display text-2xl font-bold text-green-600">Pradhyuman Srivastava</h3>
                <p className="text-gold-500 font-bold text-sm tracking-widest uppercase mt-2">Co-Founder</p>
              </div>
              <div className="relative">
                <span className="absolute -top-6 -left-4 text-7xl text-green-200 opacity-40 font-serif leading-none">"</span>
                <p className="text-brown-500 leading-relaxed relative z-10 italic text-center text-lg">
                  For me, the journey doesn't just stop at creating a great product; it's about the entire ecosystem. From ensuring our farmers get fair value for these climate-resilient crops to building zero-waste supply chains, we are scaling entirely responsibly. When you choose Milladhya, you aren't just taking care of your health—you are actively participating in protecting our planet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline / Journey */}
      <section className="section bg-cream-100">
        <div className="container-custom px-4">
          <div className="text-center mb-16">
            <span className="badge-gold mb-4 inline-flex text-sm shadow-sm border border-gold-200">
              How We Got Here
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-green-500">
              From Soil to Supermilk
            </h2>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-[30px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-green-200 via-green-400 to-green-100" />
            {milestones.map((m, i) => (
              <div key={m.year} className="relative flex gap-6 md:gap-8 mb-12 group">
                <div className="flex-shrink-0 w-[60px] h-[60px] rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-black z-10 shadow-lg group-hover:bg-gold-500 group-hover:scale-110 group-hover:shadow-gold-500/30 transition-all duration-300 border-4 border-cream-100">
                  {m.year === "Now" ? "🚀" : m.year.slice(2)}
                </div>
                <div className="bg-white rounded-3xl p-8 flex-1 border border-cream-200 shadow-sm group-hover:shadow-xl group-hover:border-gold-200 group-hover:-translate-y-1 transition-all duration-300">
                  <span className="text-sm font-bold text-gold-500 tracking-wider uppercase mb-2 block">{m.year}</span>
                  <h3 className="font-display text-2xl font-bold text-green-600 mb-3">{m.title}</h3>
                  <p className="text-brown-500 leading-relaxed text-lg">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section bg-white">
        <div className="container-custom px-4">
          <div className="text-center mb-16">
            <span className="badge-green mb-4 inline-flex">Our Values</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-green-500 mb-4">
              What We Stand For
            </h2>
            <p className="text-brown-400 max-w-2xl mx-auto text-lg">
              Our values dictate every decision — from sourcing raw ingredients
              to packaging the final product.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Leaf,
                title: "Planet First",
                desc: "Sustainably sourced millets directly from Indian farmers, requiring minimal water and zero synthetic fertilizers.",
                color: "#2D5016",
                bg: "#EEF5E8",
              },
              {
                icon: ShieldCheck,
                title: "Clean Label",
                desc: "No carrageenan, no artificial preservatives, zero hidden nasties. Just honest ingredients you can pronounce.",
                color: "#C8960C",
                bg: "#FDF8E7",
              },
              {
                icon: Heart,
                title: "Gut Integrity",
                desc: "Formulated to respect and nurture your microbiome with naturally occurring prebiotic fibers.",
                color: "#CC2828",
                bg: "#FEF0F0",
              },
              {
                icon: Award,
                title: "Quality First",
                desc: "Manufactured in state-of-the-art facilities with rigorous batch-level laboratory testing.",
                color: "#4A3728",
                bg: "#F5F0ED",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="group text-center p-8 rounded-3xl bg-cream-50 border border-cream-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div
                  className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{ background: value.bg }}
                >
                  <value.icon
                    className="w-8 h-8"
                    style={{ color: value.color }}
                  />
                </div>
                <h3 className="font-display text-xl font-bold text-brown-500 mb-3">
                  {value.title}
                </h3>
                <p className="text-brown-400 text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className="section bg-cream-50">
        <div className="container-custom px-4">
          <div className="text-center mb-16">
            <span className="badge-gold mb-4 inline-flex">🏅 Certifications</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-green-500 mb-4">
              Trusted & Certified
            </h2>
            <p className="text-brown-400 max-w-2xl mx-auto text-lg">
              Our products meet the highest standards of food safety and quality assurance in India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* FSSAI */}
            <div className="group relative bg-white rounded-3xl p-10 border border-cream-200 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-green-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-green-100">
                <ShieldCheck className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="font-display text-2xl font-bold text-brown-500 mb-3">
                FSSAI Licensed
              </h3>
              <p className="text-brown-400 text-sm leading-relaxed mb-4">
                Licensed by the Food Safety and Standards Authority of India — the apex body governing food safety and standards in the country.
              </p>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-green-50 text-green-500 text-xs font-bold border border-green-100">
                ✓ Government of India Certified
              </span>
            </div>

            {/* NABL */}
            <div className="group relative bg-white rounded-3xl p-10 border border-cream-200 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gold-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-gold-100">
                <Award className="w-10 h-10 text-gold-500" />
              </div>
              <h3 className="font-display text-2xl font-bold text-brown-500 mb-3">
                NABL Accredited Lab
              </h3>
              <p className="text-brown-400 text-sm leading-relaxed mb-4">
                All our formulations are rigorously tested in NABL (National Accreditation Board for Testing and Calibration Laboratories) accredited labs for purity, safety, and nutritional accuracy.
              </p>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold-50 text-gold-500 text-xs font-bold border border-gold-100">
                ✓ Lab Accredited Quality
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #2D5016, #4A8A1C)" }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="container-custom px-4 text-center relative z-10">
          <span className="text-4xl mb-4 inline-block">🌾</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-6">
            Be the First to Try Milladhya
          </h2>
          <p className="text-green-100 text-xl mb-10 max-w-2xl mx-auto">
            We are launching very soon. Join the waitlist to secure your early-access trial box.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/shop" className="btn-gold btn-lg">
              Join Waitlist <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="btn-secondary btn-lg"
              style={{ borderColor: "rgba(255,255,255,0.4)", color: "white" }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
