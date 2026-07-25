import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Milladhya",
  description: "Privacy policy for the Milladhya website and products.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1A2F0C 0%, #2D5016 60%, #3A6B1A 100%)" }}
      >
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="container-custom relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-4">Privacy Policy</h1>
          <p className="text-cream-200 text-lg">Last updated: April 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container-custom px-4 max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-card prose prose-brown max-w-none space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Information We Collect</h2>
              <p className="text-brown-400 leading-relaxed">We collect information you provide directly — such as your name, email, phone number, and shipping address when you join our waitlist, create an account, or place a pre-order. We also collect usage data like IP addresses and browser type through cookies.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">How We Use Your Information</h2>
              <p className="text-brown-400 leading-relaxed">Your information is used to process orders, send product updates, improve our services, and communicate with you about launches and promotions. We never sell your personal data to third parties.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Data Security</h2>
              <p className="text-brown-400 leading-relaxed">We implement industry-standard encryption and secure protocols to protect your personal information. All payment data is processed through secure, PCI-compliant payment gateways.</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-green-500 mb-3">Contact</h2>
              <p className="text-brown-400 leading-relaxed">For any privacy-related queries, reach us at <a href="mailto:milladhyashree@gmail.com" className="text-green-500 font-semibold hover:underline">milladhyashree@gmail.com</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
