"use client";

// Note: metadata export removed because this is a client component
// import type { Metadata } from 'next';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Instagram,
  Twitter,
  Facebook,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    inquiryType: "general",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Message sent! We'll reply within 24 hours. 🙏");
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      inquiryType: "general",
      message: "",
    });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Banner */}
      <div className="relative bg-green-500 overflow-hidden py-20">
        <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-green-400/30 rounded-full blur-2xl pointer-events-none" />
        <div className="container-custom px-4 text-center relative z-10">
          <span className="badge bg-gold-400/20 text-gold-300 border-gold-400/30 mb-4 inline-flex">
            💬 We're here to help
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-cream-50 mb-4">
            Get in Touch
          </h1>
          <p className="text-cream-200 text-xl max-w-2xl mx-auto">
            From orders to partnerships to just saying hi — we love hearing from
            our community.
          </p>
        </div>
      </div>

      <div className="container-custom px-4 py-16 -mt-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Mail,
                title: "Email Us",
                line1: "For all general queries:",
                line2: "milladhyashree@gmail.com",
                href: "mailto:milladhyashree@gmail.com",
                color: "#2D5016",
                bg: "#EEF5E8",
              },
              {
                icon: Phone,
                title: "Call Us",
                line1: "Mon–Sat, 9am to 7pm IST",
                line2: "+91 73571 90784",
                href: "tel:+917357190784",
                color: "#C8960C",
                bg: "#FDF8E7",
              },
              {
                icon: MapPin,
                title: "Find Us",
                line1: "Milladhya Wellness Pvt Ltd.",
                line2: "Jaipur, Rajasthan, India",
                href: "#",
                color: "#4A3728",
                bg: "#F5F0ED",
              },
            ].map(({ icon: Icon, title, line1, line2, href, color, bg }) => (
              <a
                key={title}
                href={href}
                className="group bg-white rounded-3xl p-8 border border-cream-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                  style={{ background: bg }}
                >
                  <Icon className="w-7 h-7" style={{ color }} />
                </div>
                <h3 className="font-display text-xl font-bold text-brown-500 mb-2">
                  {title}
                </h3>
                <p className="text-brown-400 text-sm mb-1">{line1}</p>
                <p className="font-semibold text-green-500 group-hover:text-gold-500 transition-colors">
                  {line2}
                </p>
              </a>
            ))}
          </div>

          {/* Main Card: Info + Form */}
          <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-cream-200">
            <div className="grid md:grid-cols-5">
              {/* Left Info Panel */}
              <div
                className="md:col-span-2 p-10 lg:p-14 relative overflow-hidden flex flex-col"
                style={{
                  background:
                    "linear-gradient(160deg, #2D5016 0%, #1A2F0C 100%)",
                }}
              >
                <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex-1">
                  <h2 className="font-display text-3xl font-bold text-cream-50 mb-3">
                    Let's Talk 👋
                  </h2>
                  <p className="text-green-100 text-sm leading-relaxed mb-10">
                    Whether you have a product question, want to partner with
                    us, or just want to share your millet milk experience — drop
                    us a message!
                  </p>

                  <div className="space-y-8">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gold-400/20 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-gold-300" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-cream-50 text-sm mb-1">
                          Email
                        </h3>
                        <a
                          href="mailto:milladhyashree@gmail.com"
                          className="text-green-100 hover:text-gold-300 transition-colors text-sm"
                        >
                          milladhyashree@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gold-400/20 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-gold-300" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-cream-50 text-sm mb-1">
                          Phone / WhatsApp
                        </h3>
                        <a
                          href="tel:+917357190784"
                          className="text-green-100 hover:text-gold-300 transition-colors text-sm"
                        >
                          +91 73571 90784
                        </a>
                        <p className="text-green-200/60 text-xs mt-0.5">
                          Mon–Sat, 9am–7pm IST
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gold-400/20 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-gold-300" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-cream-50 text-sm mb-1">
                          Office
                        </h3>
                        <p className="text-green-100 text-sm leading-relaxed">
                          Milladhya Wellness Pvt Ltd.
                          <br />
                          Jaipur, Rajasthan
                          <br />
                          India – 302001
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social links */}
                <div className="relative z-10 mt-10 pt-8 border-t border-green-400/30">
                  <p className="text-green-200 text-xs font-semibold uppercase tracking-wider mb-4">
                    Follow Us
                  </p>
                  <div className="flex gap-3">
                    {[
                      {
                        icon: Instagram,
                        href: "https://instagram.com/milladhya",
                      },
                      { icon: Twitter, href: "https://twitter.com/milladhya" },
                      {
                        icon: Facebook,
                        href: "https://facebook.com/milladhya",
                      },
                      {
                        icon: MessageCircle,
                        href: "https://wa.me/917357190784",
                      },
                    ].map(({ icon: Icon, href }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-green-400/20 flex items-center justify-center text-cream-200 hover:bg-gold-400 hover:text-white transition-all duration-200"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <div className="md:col-span-3 p-10 lg:p-14">
                <h3 className="font-display text-2xl font-bold text-green-500 mb-2">
                  Send a Message
                </h3>
                <p className="text-brown-400 text-sm mb-8">
                  We reply to every message within 24 hours.
                </p>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="firstName" className="label">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        className="input"
                        placeholder="Rahul"
                        required
                        value={form.firstName}
                        onChange={(e) =>
                          setForm({ ...form, firstName: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="label">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        className="input"
                        placeholder="Sharma"
                        required
                        value={form.lastName}
                        onChange={(e) =>
                          setForm({ ...form, lastName: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contactEmail" className="label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="contactEmail"
                      className="input"
                      placeholder="you@example.com"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiryType" className="label">
                      Inquiry Type
                    </label>
                    <select
                      id="inquiryType"
                      className="input bg-white"
                      value={form.inquiryType}
                      onChange={(e) =>
                        setForm({ ...form, inquiryType: e.target.value })
                      }
                    >
                      <option value="general">General Support</option>
                      <option value="order">Order Tracking / Issue</option>
                      <option value="distributor">Become a Distributor</option>
                      <option value="wholesale">Wholesale Inquiry</option>
                      <option value="press">Press & Media</option>
                      <option value="feedback">Product Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="label">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="input resize-none"
                      placeholder="Tell us how we can help..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 min-w-[180px]"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* FAQ Quick Links */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                q: "🚚 Track my order",
                a: "Get real-time updates on every delivery",
                href: "/orders",
              },
              {
                q: "🔄 Return policy",
                a: "100% satisfaction guarantee. No questions asked.",
                href: "/returns",
              },
              {
                q: "🤝 Become a distributor",
                a: "Partner with us and bring Milladhya to your city",
                href: "/contact?type=distributor",
              },
            ].map((item) => (
              <a
                key={item.q}
                href={item.href}
                className="bg-white rounded-2xl p-6 border border-cream-200 hover:border-green-300 hover:shadow-md transition-all duration-200 group"
              >
                <p className="font-semibold text-brown-500 group-hover:text-green-500 transition-colors mb-1">
                  {item.q}
                </p>
                <p className="text-brown-400 text-sm">{item.a}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
