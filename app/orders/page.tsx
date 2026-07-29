import type { Metadata } from "next";
import { Package, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Track Your Order | Milladhya",
  description: "Track the status of your Milladhya millet milk order.",
};

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section
        className="relative py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)",
        }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

        <div className="container-custom relative z-10 px-4 text-center">
          <span className="badge inline-flex mb-6 border-gold-400/30 bg-gold-400/20 text-gold-300 text-sm">
            📦 Orders
          </span>

          <h1 className="font-display mb-4 text-5xl font-bold text-cream-50 md:text-6xl">
            Track Your Order
          </h1>

          <p className="mx-auto max-w-2xl text-xl text-cream-200">
            Enter your order ID to check the delivery status.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container-custom mx-auto max-w-lg px-4">
          <div className="rounded-3xl border border-cream-200 bg-white p-10 text-center shadow-card">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-green-100 bg-green-50">
              <Package className="h-8 w-8 text-green-500" />
            </div>

            <h2 className="font-display mb-2 text-2xl font-bold text-brown-500">
              Coming Soon
            </h2>

            <p className="mb-8 text-brown-400">
              Order tracking will be available once we launch. Join our waitlist
              to be among the first to order.
            </p>

            {/* Display-only form */}
            <form className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Order ID (e.g. ORD-XXXX)"
                className="input flex-1"
                disabled
              />

              <button
                type="button"
                className="btn-primary"
                disabled
                aria-label="Track Order"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
