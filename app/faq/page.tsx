import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQs | Milladhya",
  description: "Frequently asked questions about Milladhya millet milk — ingredients, shelf life, usage, and more.",
};

const faqs = [
  {
    q: "What is millet milk?",
    a: "Millet milk is a 100% plant-based dairy alternative made from sustainably grown Indian millets like pearl millet (bajra), foxtail millet, and finger millet (ragi). It's naturally lactose-free, rich in protein, and packed with essential minerals.",
  },
  {
    q: "Is Milladhya millet milk heat-stable?",
    a: "Yes! This is one of our biggest USPs. Unlike most plant-based milks, our formula does NOT curdle or split when boiled — making it perfect for chai, coffee, and Indian cooking.",
  },
  {
    q: "What certifications do you have?",
    a: "Milladhya is FSSAI Licensed (Government of India) and all our batches are tested in NABL Accredited Labs for purity, safety, and nutritional accuracy.",
  },
  {
    q: "Is it safe for people with allergies?",
    a: "Milladhya has the least chance of causing allergies compared to dairy, soy, or nut-based milks. It is 100% plant-based, gluten-free, and hypoallergenic. However, if you have specific grain allergies, please consult your doctor.",
  },
  {
    q: "How should I store it?",
    a: "Store unopened packs in a cool, dry place. Once opened, refrigerate and consume within 3-4 days for the best freshness and taste.",
  },
  {
    q: "What is the shelf life?",
    a: "Unopened packs have a shelf life of 6 months from the date of manufacture when stored properly at room temperature.",
  },
  {
    q: "Can children drink millet milk?",
    a: "Absolutely! Our Chocolate variant is especially popular with kids. It's naturally sweetened, highly nutritious, and free from refined sugars and artificial preservatives.",
  },
  {
    q: "When are you launching?",
    a: "We are finalizing our packaging and preparing for market launch very soon. Join our waitlist to be the first to know and secure an early-access trial box!",
  },
  {
    q: "What happens to the waste from production?",
    a: "Zero waste! For every 1 litre of millet milk produced, the 300-400g of residue is fully upcycled into biofertilizers and animal feed — making our process completely sustainable.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)" }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="container-custom relative z-10 text-center px-4">
          <span className="badge bg-gold-400/20 text-gold-300 border-gold-400/30 mb-6 inline-flex text-sm">
            ❓ Help Center
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-cream-200 text-xl max-w-2xl mx-auto">
            Everything you need to know about Milladhya millet milk.
          </p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="section bg-cream-50">
        <div className="container-custom px-4 max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-white rounded-2xl border border-cream-200 shadow-sm overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-display text-lg font-bold text-brown-500 hover:text-green-500 transition-colors">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-brown-300 group-open:rotate-180 transition-transform duration-200 flex-shrink-0 ml-4" />
                </summary>
                <div className="px-6 pb-6 text-brown-400 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
