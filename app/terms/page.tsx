import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Milladhya",
  description: "Terms and conditions for using the Milladhya website and purchasing products.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)" }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="container-custom relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-4">Terms of Service</h1>
          <p className="text-cream-200 text-lg">Last updated: April 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container-custom px-4 max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-card space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Acceptance of Terms</h2>
              <p className="text-brown-400 leading-relaxed">By accessing or using the Milladhya website (milladhya.in), you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Products & Pre-Orders</h2>
              <p className="text-brown-400 leading-relaxed">All products displayed on our website are subject to availability. Pre-order prices are indicative and may change at the time of launch. We reserve the right to modify, discontinue, or update product offerings at any time.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Intellectual Property</h2>
              <p className="text-brown-400 leading-relaxed">All content on this website — including logos, text, images, and product formulations — is the intellectual property of Milladhya Wellness Pvt Ltd and may not be reproduced without written consent.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Limitation of Liability</h2>
              <p className="text-brown-400 leading-relaxed">Milladhya shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or products, to the extent permitted by applicable law.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Governing Law</h2>
              <p className="text-brown-400 leading-relaxed">These terms shall be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
