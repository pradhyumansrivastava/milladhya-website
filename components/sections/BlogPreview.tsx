"use client";

import Link from "next/link";
import { useInView } from "react-intersection-observer";
import { cn, formatDate } from "@/lib/utils";
import { ArrowRight, Clock } from "lucide-react";

const posts = [
  {
    slug: "millet-milk-vs-oat-milk",
    title: "Millet Milk vs Oat Milk: Which is Right for You?",
    excerpt:
      "A deep dive into the nutritional profiles, sustainability metrics, and cooking suitability of both plant-based alternatives.",
    category: "Nutrition",
    readTime: 6,
    date: new Date("2024-03-15"),
    emoji: "🥛",
  },
  {
    slug: "gut-health-and-plant-milks",
    title: "The Gut Health Revolution: Why Plant Milks Are Winning",
    excerpt:
      "Learn how prebiotic fiber in millet supports your microbiome, reduces bloating, and improves nutrient absorption.",
    category: "Health",
    readTime: 8,
    date: new Date("2024-03-08"),
    emoji: "🫀",
  },
  {
    slug: "millet-farming-sustainability",
    title: "How Millet Farming Is Saving India's Soil",
    excerpt:
      "Millets grow in poor soils, need almost no water, and sequester carbon. Here's why they're the future of Indian agriculture.",
    category: "Sustainability",
    readTime: 5,
    date: new Date("2024-02-28"),
    emoji: "🌱",
  },
];

const categoryColors: Record<string, string> = {
  Nutrition: "badge-gold",
  Health: "badge-green",
  Sustainability: "badge-cream",
};

export function BlogPreview() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section bg-cream-100" id="blog-preview" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <div
          className={cn(
            "flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 reveal",
            inView && "in-view",
          )}
        >
          <div>
            <span className="badge-green mb-4 inline-flex">
              📖 From Our Journal
            </span>
            <h2 className="section-title">
              Science & Stories of{" "}
              <span className="text-gradient-gold">Good Nutrition</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="btn-secondary btn-sm whitespace-nowrap shrink-0"
            id="view-all-blogs"
          >
            All Articles
            <ArrowRight className="ml-1.5 w-4 h-4" />
          </Link>
        </div>

        {/* Blog Cards */}
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children",
            inView && "in-view",
          )}
        >
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card-hover group block overflow-hidden bg-white"
              id={`blog-post-${post.slug}`}
            >
              {/* Cover */}
              <div className="h-48 bg-gradient-to-br from-cream-100 to-cream-200 flex items-center justify-center relative overflow-hidden">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {post.emoji}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-cream-200/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={cn(
                      "badge",
                      categoryColors[post.category] || "badge-cream",
                    )}
                  >
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-brown-300 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime} min read
                  </div>
                </div>

                <h3 className="font-display text-lg font-semibold text-green-500 mb-2 leading-tight group-hover:text-green-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-brown-400 text-sm leading-relaxed line-clamp-3 mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-brown-300">
                    {formatDate(post.date)}
                  </span>
                  <span className="text-green-500 text-sm font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Read more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
