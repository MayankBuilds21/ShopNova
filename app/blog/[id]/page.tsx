"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag, Share2, Heart, Bookmark, Zap, ArrowRight } from "lucide-react";
import Navbar from "../../components/Navbar";

const posts: Record<string, {
  title: string; excerpt: string; category: string;
  author: string; authorRole: string; date: string;
  readTime: string; image: string; color: string; tags: string[];
  content: string[];
}> = {
  "1": {
    title: "How AI is Revolutionizing E-Commerce in 2025",
    excerpt: "Discover how artificial intelligence is transforming the way brands sell online.",
    category: "AI & Commerce",
    author: "Sarah Chen",
    authorRole: "Head of AI",
    date: "Jun 18, 2025",
    readTime: "8 min read",
    image: "🤖",
    color: "#00E5FF",
    tags: ["AI", "Machine Learning", "E-Commerce"],
    content: [
      "Artificial intelligence has moved from buzzword to backbone in modern e-commerce. In 2025, AI isn't just a competitive advantage — it's table stakes for any serious online retailer.",
      "The most impactful application has been in personalization. AI models can now analyze thousands of signals in real time — browsing history, purchase patterns, time of day, device type — and serve each customer a uniquely tailored shopping experience. The result? Conversion rates that are 3-5x higher than generic storefronts.",
      "Demand forecasting has also been transformed. Where merchants once relied on gut instinct and spreadsheets, they now have AI systems that predict inventory needs weeks in advance, automatically trigger reorders, and flag anomalies before they become stockouts.",
      "Fraud detection is another frontier where AI shines. Modern fraud models can evaluate hundreds of signals in milliseconds, identifying suspicious patterns that would take human analysts hours to spot — all without adding friction to legitimate transactions.",
      "Perhaps most exciting is the emergence of conversational commerce. AI assistants like Nova on ShopNova X can understand natural language queries, help customers find products, answer questions, and even complete purchases — all within a chat interface.",
      "The merchants winning in 2025 are those who embrace AI not as a tool, but as a core part of their operations. The gap between AI-native commerce businesses and traditional retailers is widening every month.",
    ],
  },
};

const relatedPosts = [
  { id: 2, title: "ShopNova X 2.0: What's New", image: "🚀", category: "Product Updates", readTime: "5 min" },
  { id: 3, title: "The Ultimate Guide to Multi-Vendor Marketplaces", image: "📚", category: "Guides", readTime: "12 min" },
  { id: 7, title: "Real-Time Analytics: Why Every Merchant Needs It", image: "📊", category: "AI & Commerce", readTime: "9 min" },
];

export default function BlogPost({ params }: { params: { id: string } }) {
  const post = posts[params.id] || posts["1"];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#050816", color: "#fff", fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "120px 32px 80px" }}>

        {/* Back */}
        <motion.a
          href="/blog"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            color: "#94A3B8", textDecoration: "none",
            fontSize: "14px", marginBottom: "40px",
          }}
          onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#00E5FF"}
          onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "#94A3B8"}
        >
          <ArrowLeft size={16} /> Back to Blog
        </motion.a>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <span style={{
              fontSize: "12px", fontWeight: 600,
              padding: "4px 12px", borderRadius: "999px",
              background: `${post.color}15`, color: post.color,
            }}>
              {post.category}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#94A3B8" }}>
              <Clock size={12} /> {post.readTime}
            </div>
          </div>

          <h1 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800, letterSpacing: "-1px",
            lineHeight: 1.15, marginBottom: "20px",
          }}>
            {post.title}
          </h1>

          <p style={{ fontSize: "18px", color: "#94A3B8", lineHeight: 1.7, marginBottom: "28px" }}>
            {post.excerpt}
          </p>

          {/* Author + actions */}
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 24px",
            background: "#111827",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "14px", marginBottom: "40px",
            flexWrap: "wrap", gap: "16px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{
                width: "44px", height: "44px", borderRadius: "50%",
                background: `linear-gradient(135deg, ${post.color}, #7C3AED)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "18px", fontWeight: 700, color: "#050816",
              }}>
                {post.author[0]}
              </div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{post.author}</div>
                <div style={{ fontSize: "12px", color: "#94A3B8" }}>{post.authorRole} · {post.date}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              {[
                { icon: Heart, label: "Like" },
                { icon: Bookmark, label: "Save" },
                { icon: Share2, label: "Share" },
              ].map((action, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    width: "36px", height: "36px", borderRadius: "8px",
                    background: "#0B1120",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer", color: "#94A3B8",
                  }}
                >
                  <action.icon size={15} />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div style={{
            height: "280px", background: `linear-gradient(135deg, ${post.color}15, #111827)`,
            borderRadius: "20px", marginBottom: "48px",
            display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: "100px",
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            {post.image}
          </div>
        </motion.div>

        {/* Article content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {post.content.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              style={{
                fontSize: "17px", color: "#CBD5E1",
                lineHeight: 1.8, marginBottom: "24px",
              }}
            >
              {paragraph}
            </motion.p>
          ))}

          {/* Tags */}
          <div style={{
            display: "flex", gap: "8px", flexWrap: "wrap",
            marginTop: "40px", paddingTop: "32px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}>
            {post.tags.map(tag => (
              <span key={tag} style={{
                fontSize: "12px", padding: "5px 14px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "999px", color: "#94A3B8",
                display: "flex", alignItems: "center", gap: "4px",
              }}>
                <Tag size={11} /> {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            marginTop: "60px",
            background: "linear-gradient(135deg, rgba(0,229,255,0.08), rgba(124,58,237,0.08))",
            border: "1px solid rgba(0,229,255,0.2)",
            borderRadius: "20px", padding: "36px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "40px", marginBottom: "16px" }}>
            <Zap size={40} color="#00E5FF" />
          </div>
          <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#fff", marginBottom: "10px" }}>
            Ready to try ShopNova X?
          </h3>
          <p style={{ fontSize: "14px", color: "#94A3B8", marginBottom: "24px" }}>
            Join 10,000+ brands already using AI to power their commerce.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0,229,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = "/auth/register"}
            style={{
              padding: "13px 28px", background: "#00E5FF",
              border: "none", borderRadius: "10px",
              color: "#050816", fontSize: "15px",
              fontWeight: 700, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: "8px",
            }}
          >
            Start for Free <ArrowRight size={16} />
          </motion.button>
        </motion.div>

        {/* Related posts */}
        <div style={{ marginTop: "60px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#fff", marginBottom: "24px", letterSpacing: "-0.5px" }}>
            Related Articles
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
            {relatedPosts.map((p, i) => (
              <motion.a
                key={i}
                href={`/blog/${p.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "16px", overflow: "hidden",
                  textDecoration: "none", display: "block",
                }}
              >
                <div style={{
                  height: "100px", background: "#0B1120",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "40px",
                }}>
                  {p.image}
                </div>
                <div style={{ padding: "14px" }}>
                  <div style={{ fontSize: "10px", color: "#94A3B8", marginBottom: "6px" }}>{p.category} · {p.readTime}</div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff", lineHeight: 1.4 }}>{p.title}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}