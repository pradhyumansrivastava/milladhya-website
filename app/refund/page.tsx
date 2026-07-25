import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Refund Policy | Milladhya",
  description: "Learn about Milladhya's refund process and timelines.",
};

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)" }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="container-custom relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-4">Refund Policy</h1>
          <p className="text-cream-200 text-lg">We want you to be 100% satisfied.</p>
        </div>
      </section>
      <section className="section">
        <div className="container-custom px-4 max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-card space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Refund Eligibility</h2>
              <p className="text-brown-400 leading-relaxed">Refunds are issued for damaged, expired, or incorrect products reported within 48 hours of delivery. Please include your order ID and photos of the issue when contacting us.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Refund Process</h2>
              <p className="text-brown-400 leading-relaxed">Once your refund request is approved, the amount will be credited to your original payment method within 5-7 business days. You will receive an email confirmation once the refund is processed.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Pre-Order Cancellations</h2>
              <p className="text-brown-400 leading-relaxed">Pre-orders can be cancelled at any time before the product ships for a full refund. Once dispatched, our standard returns policy applies.</p>
            </div>
            <div className="pt-4 border-t border-cream-200">
              <p className="text-brown-400 mb-4">Need help? We're here for you.</p>
              <Link href="/contact" className="btn-primary inline-flex">
                Contact Support <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
