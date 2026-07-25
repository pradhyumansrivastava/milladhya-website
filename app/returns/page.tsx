import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Returns Policy | Milladhya",
  description: "Learn about Milladhya's returns and exchange policy for millet milk products.",
};

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)" }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="container-custom relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-4">
            Returns Policy
          </h1>
          <p className="text-cream-200 text-xl max-w-2xl mx-auto">
            Your satisfaction is our priority.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-custom px-4 max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-card space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Our Promise</h2>
              <p className="text-brown-400 leading-relaxed">
                At Milladhya, we stand behind the quality of our products. If you receive a damaged, expired, or incorrect product, we will replace it or issue a full refund — no questions asked.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Eligibility</h2>
              <ul className="list-disc list-inside text-brown-400 space-y-2">
                <li>Return requests must be raised within <strong>48 hours</strong> of delivery.</li>
                <li>The product must be in its original packaging with the seal intact (for unopened returns).</li>
                <li>Opened products are eligible only if there is a quality defect or contamination.</li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">How to Request a Return</h2>
              <p className="text-brown-400 leading-relaxed">
                Email us at <a href="mailto:milladhyashree@gmail.com" className="text-green-500 font-semibold hover:underline">milladhyashree@gmail.com</a> or call <a href="tel:+917357190784" className="text-green-500 font-semibold hover:underline">+91 73571 90784</a> with your order ID and a photo of the product. We will process your return within 3-5 business days.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Refund Timeline</h2>
              <p className="text-brown-400 leading-relaxed">
                Once approved, refunds are processed within 5-7 business days to your original payment method.
              </p>
            </div>
            <div className="pt-4 border-t border-cream-200">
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
