"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Clock, ArrowRight, Zap, Tag } from "lucide-react";
import Navbar from "../components/Navbar";

const categories = ["All", "AI & Commerce", "Product Updates", "Guides", "Industry News", "Case Studies"];

const posts = [
  {
    id: 1,
    title: "How AI is Revolutionizing E-Commerce in 2025",
    excerpt: "Discover how artificial intelligence is transforming the way brands sell online — from personalized recommendations to real-time fraud detection.",
    category: "AI & Commerce",
    author: "Sarah Chen",
    authorRole: "Head of AI",
    date: "Jun 18, 2025",
    readTime: "8 min read",
    image: "🤖",
    color: "#00E5FF",
    featured: true,
    tags: ["AI", "Machine Learning", "E-Commerce"],
  },
  {
    id: 2,
    title: "ShopNova X 2.0: What's New",
    excerpt: "We're launching our biggest update yet — new vendor tools, AI-powered search, real-time analytics, and much more.",
    category: "Product Updates",
    author: "Mike Johnson",
    authorRole: "CEO",
    date: "Jun 15, 2025",
    readTime: "5 min read",
    image: "🚀",
    color: "#7C3AED",
    featured: false,
    tags: ["Product", "Updates", "Features"],
  },
  {
    id: 3,
    title: "The Ultimate Guide to Multi-Vendor Marketplaces",
    excerpt: "Everything you need to know about building and scaling a multi-vendor marketplace in 2025. From onboarding vendors to handling payouts.",
    category: "Guides",
    author: "Emma Wilson",
    authorRole: "Product Manager",
    date: "Jun 12, 2025",
    readTime: "12 min read",
    image: "📚",
    color: "#22C55E",
    featured: false,
    tags: ["Marketplace", "Vendors", "Guide"],
  },
  {
    id: 4,
    title: "How TechStore Pro Grew 300% Using ShopNova X",
    excerpt: "A deep dive into how TechStore Pro used our AI recommendations and vendor tools to triple their revenue in just 6 months.",
    category: "Case Studies",
    author: "Alex Kumar",
    authorRole: "Growth Lead",
    date: "Jun 10, 2025",
    readTime: "6 min read",
    image: "📈",
    color: "#F59E0B",
    featured: false,
    tags: ["Case Study", "Growth", "Success"],
  },
  {
    id: 5,
    title: "5 Payment Trends Shaping Commerce in 2025",
    excerpt: "From UPI dominance in India to BNPL growth globally — here's what every merchant needs to know about payments this year.",
    category: "Industry News",
    author: "Priya Sharma",
    authorRole: "Finance Lead",
    date: "Jun 8, 2025",
    readTime: "7 min read",
    image: "💳",
    color: "#EF4444",
    featured: false,
    tags: ["Payments", "Trends", "Finance"],
  },
  {
    id: 6,
    title: "Building Your First Online Store: A Complete Guide",
    excerpt: "Step-by-step guide to launching your first e-commerce store — product selection, pricing strategy, marketing, and scaling.",
    category: "Guides",
    author: "James Park",
    authorRole: "Community Lead",
    date: "Jun 5, 2025",
    readTime: "15 min read",
    image: "🏪",
    color: "#00E5FF",
    featured: false,
    tags: ["Beginner", "Guide", "Store"],
  },
  {
    id: 7,
    title: "Real-Time Analytics: Why Every Merchant Needs It",
    excerpt: "Learn how real-time data can help you make smarter decisions, catch problems early, and grow your business faster.",
    category: "AI & Commerce",
    author: "Sarah Chen",
    authorRole: "Head of AI",
    date: "Jun 2, 2025",
    readTime: "9 min read",
    image: "📊",
    color: "#7C3AED",
    featured: false,
    tags: ["Analytics", "Data", "Growth"],
  },
  {
    id: 8,
    title: "ShopNova X Raises $50M Series A",
    excerpt: "We're thrilled to announce our $50M Series A funding round led by Sequoia Capital to accelerate our AI commerce vision.",
    category: "Product Updates",
    author: "Mike Johnson",
    authorRole: "CEO",
    date: "May 28, 2025",
    readTime: "3 min read",
    image: "🎉",
    color: "#22C55E",
    featured: false,
    tags: ["Funding", "News", "Milestone"],
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = posts.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = posts.find(p => p.featured);
  const rest = filtered.filter(p => !p.featured);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#050816", color: "#fff", fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "120px 32px 80px" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: "center", marginBottom: "60px" }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 16px", borderRadius: "999px",
            border: "1px solid rgba(0,229,255,0.3)",
            background: "rgba(0,229,255,0.06)",
            fontSize: "12px", color: "#00E5FF",
            marginBottom: "20px",
          }}>
            <Zap size={12} fill="currentColor" /> THE SHOPNOVA X BLOG
          </div>
          <h1 style={{
            fontSize: "clamp(36px, 5vw, 60px)",
            fontWeight: 800, letterSpacing: "-1.5px",
            lineHeight: 1.1, marginBottom: "16px",
          }}>
            Insights for the
            <br />
            <span style={{
              background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              future of commerce
            </span>
          </h1>
          <p style={{ fontSize: "17px", color: "#94A3B8", maxWidth: "520px", margin: "0 auto 36px", lineHeight: 1.7 }}>
            Product updates, AI insights, industry news, and guides to help you grow.
          </p>

          {/* Search */}
          <div style={{ position: "relative", maxWidth: "480px", margin: "0 auto" }}>
            <Search size={16} color="#94A3B8" style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)" }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search articles..."
              style={{
                width: "100%", padding: "13px 16px 13px 44px",
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px", color: "#fff",
                fontSize: "14px", outline: "none",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
        </motion.div>

        {/* Featured post */}
        {featured && activeCategory === "All" && !search && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              background: "linear-gradient(135deg, rgba(0,229,255,0.06), rgba(124,58,237,0.06))",
              border: "1px solid rgba(0,229,255,0.2)",
              borderRadius: "24px", padding: "40px",
              marginBottom: "48px",
              display: "grid", gridTemplateColumns: "1fr 200px",
              gap: "40px", alignItems: "center",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <span style={{
                  fontSize: "11px", fontWeight: 700,
                  padding: "4px 12px", borderRadius: "999px",
                  background: "rgba(0,229,255,0.15)", color: "#00E5FF",
                  letterSpacing: "0.5px",
                }}>
                  FEATURED
                </span>
                <span style={{ fontSize: "12px", color: "#94A3B8" }}>{featured.category}</span>
              </div>
              <h2 style={{
                fontSize: "28px", fontWeight: 800,
                color: "#fff", letterSpacing: "-0.5px",
                lineHeight: 1.2, marginBottom: "16px",
              }}>
                {featured.title}
              </h2>
              <p style={{ fontSize: "15px", color: "#94A3B8", lineHeight: 1.7, marginBottom: "24px" }}>
                {featured.excerpt}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{
                    width: "32px", height: "32px", borderRadius: "50%",
                    background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "13px", fontWeight: 700, color: "#050816",
                  }}>
                    {featured.author[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>{featured.author}</div>
                    <div style={{ fontSize: "11px", color: "#94A3B8" }}>{featured.authorRole}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "#94A3B8", fontSize: "12px" }}>
                  <Clock size={12} /> {featured.readTime}
                </div>
                <div style={{ fontSize: "12px", color: "#94A3B8" }}>{featured.date}</div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0,229,255,0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = `/blog/${featured.id}`}
                style={{
                  padding: "12px 24px", background: "#00E5FF",
                  border: "none", borderRadius: "10px",
                  color: "#050816", fontSize: "14px",
                  fontWeight: 700, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "8px",
                }}
              >
                Read Article <ArrowRight size={15} />
              </motion.button>
            </div>
            <div style={{
              height: "200px", background: "#111827",
              borderRadius: "16px",
              display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "80px",
            }}>
              {featured.image}
            </div>
          </motion.div>
        )}

        {/* Categories */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "36px" }}>
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "8px 18px", borderRadius: "999px",
                border: activeCategory === cat ? "1px solid rgba(0,229,255,0.5)" : "1px solid rgba(255,255,255,0.08)",
                background: activeCategory === cat ? "rgba(0,229,255,0.1)" : "#111827",
                color: activeCategory === cat ? "#00E5FF" : "#94A3B8",
                fontSize: "13px", fontWeight: activeCategory === cat ? 600 : 400,
                cursor: "pointer",
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Posts grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "24px",
        }}>
          {(search || activeCategory !== "All" ? filtered : rest).map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => window.location.href = `/blog/${post.id}`}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px", overflow: "hidden",
                cursor: "pointer",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = `${post.color}30`;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${post.color}10`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Image */}
              <div style={{
                height: "160px",
                background: `linear-gradient(135deg, ${post.color}10, #111827)`,
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "64px",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
              }}>
                {post.image}
              </div>

              {/* Content */}
              <div style={{ padding: "24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <span style={{
                    fontSize: "11px", fontWeight: 600,
                    padding: "3px 10px", borderRadius: "999px",
                    background: `${post.color}15`,
                    color: post.color,
                  }}>
                    {post.category}
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "#94A3B8" }}>
                    <Clock size={11} /> {post.readTime}
                  </div>
                </div>

                <h3 style={{
                  fontSize: "17px", fontWeight: 700,
                  color: "#fff", lineHeight: 1.3,
                  marginBottom: "10px", letterSpacing: "-0.3px",
                }}>
                  {post.title}
                </h3>

                <p style={{
                  fontSize: "13px", color: "#94A3B8",
                  lineHeight: 1.6, marginBottom: "20px",
                }}>
                  {post.excerpt.substring(0, 100)}...
                </p>

                {/* Tags */}
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "20px" }}>
                  {post.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: "10px", padding: "3px 8px",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "999px", color: "#94A3B8",
                      display: "flex", alignItems: "center", gap: "3px",
                    }}>
                      <Tag size={9} /> {tag}
                    </span>
                  ))}
                </div>

                {/* Author */}
                <div style={{
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{
                      width: "28px", height: "28px", borderRadius: "50%",
                      background: `linear-gradient(135deg, ${post.color}, #7C3AED)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "11px", fontWeight: 700, color: "#050816",
                    }}>
                      {post.author[0]}
                    </div>
                    <div>
                      <div style={{ fontSize: "12px", fontWeight: 600, color: "#fff" }}>{post.author}</div>
                      <div style={{ fontSize: "10px", color: "#94A3B8" }}>{post.date}</div>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ x: 4 }}
                    style={{ color: post.color, display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: 600 }}
                  >
                    Read <ArrowRight size={13} />
                  </motion.div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
            <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#fff", marginBottom: "8px" }}>No articles found</h3>
            <p style={{ fontSize: "14px", color: "#94A3B8" }}>Try a different search or category</p>
          </div>
        )}

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            marginTop: "80px",
            background: "linear-gradient(135deg, rgba(0,229,255,0.08), rgba(124,58,237,0.08))",
            border: "1px solid rgba(0,229,255,0.2)",
            borderRadius: "24px", padding: "48px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "36px", marginBottom: "16px" }}>📬</div>
          <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#fff", marginBottom: "12px", letterSpacing: "-0.5px" }}>
            Stay in the loop
          </h2>
          <p style={{ fontSize: "15px", color: "#94A3B8", marginBottom: "28px", maxWidth: "400px", margin: "0 auto 28px" }}>
            Get the latest articles, product updates and commerce insights delivered to your inbox.
          </p>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
            <input
              placeholder="Enter your email"
              style={{
                padding: "13px 18px", background: "#111827",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "10px", color: "#fff",
                fontSize: "14px", outline: "none", width: "280px",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0,229,255,0.4)" }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "13px 24px", background: "#00E5FF",
                border: "none", borderRadius: "10px",
                color: "#050816", fontSize: "14px",
                fontWeight: 700, cursor: "pointer",
              }}
            >
              Subscribe
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}