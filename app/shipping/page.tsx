import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy | Milladhya",
  description: "Learn about Milladhya's shipping timelines, delivery areas, and charges.",
};

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)" }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="container-custom relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-4">Shipping Policy</h1>
          <p className="text-cream-200 text-lg">We deliver across India 🇮🇳</p>
        </div>
      </section>
      <section className="section">
        <div className="container-custom px-4 max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-card space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Delivery Timeline</h2>
              <p className="text-brown-400 leading-relaxed">Orders are typically dispatched within 1-2 business days. Standard delivery takes 3-7 business days depending on your location. Metro cities usually receive orders within 3-4 days.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Shipping Charges</h2>
              <p className="text-brown-400 leading-relaxed">We offer <strong className="text-green-500">free shipping</strong> on all orders above ₹399. For orders below ₹399, a flat shipping charge of ₹49 applies.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Packaging</h2>
              <p className="text-brown-400 leading-relaxed">All products are carefully packed in insulated, food-safe packaging to ensure they reach you fresh and in perfect condition. We use eco-friendly packaging materials wherever possible.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Service Areas</h2>
              <p className="text-brown-400 leading-relaxed">We currently ship across India via trusted logistics partners. Pin code serviceability can be checked during checkout.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
