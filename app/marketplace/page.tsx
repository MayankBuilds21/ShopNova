"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search, Filter, Star, Heart, ShoppingCart,
  Zap, Grid, List, ChevronDown
} from "lucide-react";

const categories = ["All", "Electronics", "Fashion", "Home", "Sports", "Beauty", "Gaming", "Books"];

const products = [
  { id: 1, name: "Premium Wireless Headphones", price: 299, original: 399, rating: 4.8, reviews: 2341, category: "Electronics", badge: "Best Seller", badgeColor: "#00E5FF", image: "🎧" },
  { id: 2, name: "Mechanical Keyboard Pro X", price: 189, original: 249, rating: 4.7, reviews: 1823, category: "Electronics", badge: "New", badgeColor: "#7C3AED", image: "⌨️" },
  { id: 3, name: "Ultra 4K Webcam", price: 129, original: 179, rating: 4.6, reviews: 982, category: "Electronics", badge: "Sale", badgeColor: "#EF4444", image: "📷" },
  { id: 4, name: "Ergonomic Office Chair", price: 449, original: 599, rating: 4.9, reviews: 3210, category: "Home", badge: "Top Rated", badgeColor: "#22C55E", image: "🪑" },
  { id: 5, name: "Smart Running Shoes", price: 159, original: 199, rating: 4.5, reviews: 1456, category: "Sports", badge: "Hot", badgeColor: "#F59E0B", image: "👟" },
  { id: 6, name: "Gaming Monitor 165Hz", price: 549, original: 699, rating: 4.8, reviews: 2109, category: "Gaming", badge: "Best Seller", badgeColor: "#00E5FF", image: "🖥️" },
  { id: 7, name: "Minimalist Leather Watch", price: 219, original: 299, rating: 4.7, reviews: 876, category: "Fashion", badge: "New", badgeColor: "#7C3AED", image: "⌚" },
  { id: 8, name: "Skincare Glow Kit", price: 89, original: 129, rating: 4.6, reviews: 2543, category: "Beauty", badge: "Sale", badgeColor: "#EF4444", image: "✨" },
  { id: 9, name: "Wireless Charging Pad", price: 49, original: 79, rating: 4.4, reviews: 1234, category: "Electronics", badge: "Deal", badgeColor: "#F59E0B", image: "🔋" },
  { id: 10, name: "Noise Cancelling Earbuds", price: 179, original: 229, rating: 4.7, reviews: 3421, category: "Electronics", badge: "Top Rated", badgeColor: "#22C55E", image: "🎵" },
  { id: 11, name: "Smart Home Speaker", price: 99, original: 149, rating: 4.5, reviews: 987, category: "Electronics", badge: "Hot", badgeColor: "#F59E0B", image: "🔊" },
  { id: 12, name: "Premium Yoga Mat", price: 69, original: 99, rating: 4.8, reviews: 1654, category: "Sports", badge: "Best Seller", badgeColor: "#00E5FF", image: "🧘" },
];

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggleWishlist = (id: number) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleCart = (id: number) => {
    setCart(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#050816", color: "#fff", fontFamily: "Inter, sans-serif" }}>

      {/* Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(5,8,22,0.9)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 32px", height: "64px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
      }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "#00E5FF", display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 15px rgba(0,229,255,0.4)",
          }}>
            <Zap size={16} color="#050816" fill="#050816" />
          </div>
          <span style={{ fontSize: "16px", fontWeight: 700, color: "#fff" }}>
            Shop<span style={{
              background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Nova X</span>
          </span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ position: "relative" }}>
            <Search size={15} color="#94A3B8" style={{
              position: "absolute", left: "12px",
              top: "50%", transform: "translateY(-50%)",
            }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{
                padding: "9px 16px 9px 36px",
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "10px", color: "#fff",
                fontSize: "14px", outline: "none", width: "240px",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>

          <div style={{ position: "relative" }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => window.location.href = "/dashboard"}
              style={{
                width: "36px", height: "36px", borderRadius: "8px",
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", color: "#94A3B8",
              }}
            >
              <ShoppingCart size={16} />
            </motion.button>
            {cart.length > 0 && (
              <div style={{
                position: "absolute", top: "-6px", right: "-6px",
                width: "18px", height: "18px", borderRadius: "50%",
                background: "#00E5FF", color: "#050816",
                fontSize: "10px", fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {cart.length}
              </div>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => window.location.href = "/dashboard"}
            style={{
              padding: "8px 16px",
              background: "#00E5FF", border: "none",
              borderRadius: "8px", color: "#050816",
              fontSize: "13px", fontWeight: 700, cursor: "pointer",
            }}
          >
            Dashboard
          </motion.button>
        </div>
      </nav>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 32px" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: "36px" }}
        >
          <h1 style={{
            fontSize: "36px", fontWeight: 800,
            letterSpacing: "-1px", marginBottom: "8px",
          }}>
            Marketplace
          </h1>
          <p style={{ fontSize: "15px", color: "#94A3B8" }}>
            {filtered.length} products available · AI-curated for you
          </p>
        </motion.div>

        {/* Categories */}
        <div style={{
          display: "flex", gap: "8px",
          flexWrap: "wrap", marginBottom: "24px",
        }}>
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "8px 18px",
                borderRadius: "999px",
                border: activeCategory === cat
                  ? "1px solid rgba(0,229,255,0.5)"
                  : "1px solid rgba(255,255,255,0.08)",
                background: activeCategory === cat
                  ? "rgba(0,229,255,0.1)"
                  : "#111827",
                color: activeCategory === cat ? "#00E5FF" : "#94A3B8",
                fontSize: "13px", fontWeight: activeCategory === cat ? 600 : 400,
                cursor: "pointer",
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "24px", flexWrap: "wrap", gap: "12px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Filter size={15} color="#94A3B8" />
            <span style={{ fontSize: "13px", color: "#94A3B8" }}>
              Showing {filtered.length} results
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: "6px",
              padding: "7px 14px",
              background: "#111827",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "8px", fontSize: "13px", color: "#94A3B8",
              cursor: "pointer",
            }}>
              Sort: Popular <ChevronDown size={13} />
            </div>
            <div style={{ display: "flex", gap: "4px" }}>
              {[
                { mode: "grid" as const, icon: Grid },
                { mode: "list" as const, icon: List },
              ].map(({ mode, icon: Icon }) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  style={{
                    width: "34px", height: "34px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: viewMode === mode ? "rgba(0,229,255,0.1)" : "#111827",
                    color: viewMode === mode ? "#00E5FF" : "#94A3B8",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: viewMode === "grid"
            ? "repeat(auto-fill, minmax(260px, 1fr))"
            : "1fr",
          gap: "20px",
        }}>
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              onClick={() => window.location.href = `/marketplace/${product.id}`}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "16px",
                overflow: "hidden",
                cursor: "pointer",
                display: viewMode === "list" ? "flex" : "block",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,229,255,0.25)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(0,229,255,0.08)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              {/* Product Image */}
              <div style={{
                background: "linear-gradient(135deg, #0B1120, #111827)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "64px",
                height: viewMode === "list" ? "120px" : "180px",
                width: viewMode === "list" ? "160px" : "100%",
                flexShrink: 0,
                position: "relative",
              }}>
                {product.image}
                <div style={{
                  position: "absolute", top: "12px", left: "12px",
                  padding: "3px 10px", borderRadius: "999px",
                  background: `${product.badgeColor}20`,
                  border: `1px solid ${product.badgeColor}40`,
                  color: product.badgeColor,
                  fontSize: "11px", fontWeight: 600,
                }}>
                  {product.badge}
                </div>
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
                  style={{
                    position: "absolute", top: "12px", right: "12px",
                    width: "32px", height: "32px", borderRadius: "50%",
                    background: "rgba(17,24,39,0.8)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer",
                    color: wishlist.includes(product.id) ? "#EF4444" : "#94A3B8",
                  }}
                >
                  <Heart size={14} fill={wishlist.includes(product.id) ? "#EF4444" : "none"} />
                </motion.button>
              </div>

              {/* Product Info */}
              <div style={{ padding: "16px", flex: 1 }}>
                <div style={{
                  fontSize: "11px", color: "#94A3B8",
                  marginBottom: "6px", textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}>
                  {product.category}
                </div>
                <h3 style={{
                  fontSize: "15px", fontWeight: 600,
                  color: "#fff", marginBottom: "8px", lineHeight: 1.3,
                }}>
                  {product.name}
                </h3>

                <div style={{
                  display: "flex", alignItems: "center",
                  gap: "6px", marginBottom: "12px",
                }}>
                  <div style={{ display: "flex", gap: "2px" }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11}
                        fill={i < Math.floor(product.rating) ? "#F59E0B" : "none"}
                        color="#F59E0B"
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: "12px", color: "#94A3B8" }}>
                    {product.rating} ({product.reviews.toLocaleString()})
                  </span>
                </div>

                <div style={{
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between",
                }}>
                  <div>
                    <div style={{
                      fontSize: "20px", fontWeight: 800,
                      color: "#fff", letterSpacing: "-0.5px",
                    }}>
                      ${product.price}
                    </div>
                    <div style={{
                      fontSize: "12px", color: "#94A3B8",
                      textDecoration: "line-through",
                    }}>
                      ${product.original}
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0,229,255,0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={e => { e.stopPropagation(); toggleCart(product.id); }}
                    style={{
                      padding: "9px 16px",
                      background: cart.includes(product.id) ? "#22C55E" : "#00E5FF",
                      border: "none", borderRadius: "10px",
                      color: "#050816", fontSize: "13px",
                      fontWeight: 700, cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "6px",
                    }}
                  >
                    <ShoppingCart size={13} />
                    {cart.includes(product.id) ? "Added!" : "Add to Cart"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
            <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#fff", marginBottom: "8px" }}>
              No products found
            </h3>
            <p style={{ fontSize: "14px", color: "#94A3B8" }}>
              Try a different search or category
            </p>
          </div>
        )}
      </div>
    </div>
  );
}