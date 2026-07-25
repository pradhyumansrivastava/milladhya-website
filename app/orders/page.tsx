import type { Metadata } from "next";
import { Package, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Track Your Order | Milladhya",
  description: "Track the status of your Milladhya millet milk order.",
};

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)" }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="container-custom relative z-10 text-center px-4">
          <span className="badge bg-gold-400/20 text-gold-300 border-gold-400/30 mb-6 inline-flex text-sm">
            📦 Orders
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-4">
            Track Your Order
          </h1>
          <p className="text-cream-200 text-xl max-w-2xl mx-auto">
            Enter your order ID to check the delivery status.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-custom px-4 max-w-lg mx-auto text-center">
          <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-card">
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-green-100">
              <Package className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="font-display text-2xl font-bold text-brown-500 mb-2">Coming Soon</h2>
            <p className="text-brown-400 mb-8">
              Order tracking will be available once we launch. Join our waitlist to be the first to order!
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Enter Order ID (e.g. ORD-XXXX)"
                className="input flex-1"
                disabled
              />
              <button className="btn-primary" disabled>
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
