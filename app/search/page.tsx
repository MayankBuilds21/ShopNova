"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Zap, Sparkles, ArrowRight,
  Star, ShoppingCart, Heart, X, Loader
} from "lucide-react";

const suggestions = [
  "wireless headphones under $300",
  "best gaming setup 2025",
  "ergonomic office chair",
  "minimalist watch for men",
  "skincare routine for beginners",
];

const allProducts = [
  { id: 1, name: "Premium Wireless Headphones", price: 299, rating: 4.8, reviews: 2341, category: "Electronics", image: "🎧", tags: ["wireless", "headphones", "audio", "noise cancelling"] },
  { id: 2, name: "Mechanical Keyboard Pro X", price: 189, rating: 4.7, reviews: 1823, category: "Electronics", image: "⌨️", tags: ["keyboard", "mechanical", "gaming", "typing"] },
  { id: 3, name: "Ultra 4K Webcam", price: 129, rating: 4.6, reviews: 982, category: "Electronics", image: "📷", tags: ["webcam", "camera", "streaming", "4k"] },
  { id: 4, name: "Ergonomic Office Chair", price: 449, rating: 4.9, reviews: 3210, category: "Home", image: "🪑", tags: ["chair", "office", "ergonomic", "comfort"] },
  { id: 5, name: "Smart Running Shoes", price: 159, rating: 4.5, reviews: 1456, category: "Sports", image: "👟", tags: ["shoes", "running", "sports", "fitness"] },
  { id: 6, name: "Gaming Monitor 165Hz", price: 549, rating: 4.8, reviews: 2109, category: "Gaming", image: "🖥️", tags: ["monitor", "gaming", "display", "165hz"] },
  { id: 7, name: "Minimalist Leather Watch", price: 219, rating: 4.7, reviews: 876, category: "Fashion", image: "⌚", tags: ["watch", "leather", "minimalist", "fashion"] },
  { id: 8, name: "Skincare Glow Kit", price: 89, rating: 4.6, reviews: 2543, category: "Beauty", image: "✨", tags: ["skincare", "beauty", "glow", "routine"] },
  { id: 9, name: "Wireless Charging Pad", price: 49, rating: 4.4, reviews: 1234, category: "Electronics", image: "🔋", tags: ["wireless", "charging", "pad", "fast charge"] },
  { id: 10, name: "Noise Cancelling Earbuds", price: 179, rating: 4.7, reviews: 3421, category: "Electronics", image: "🎵", tags: ["earbuds", "noise cancelling", "wireless", "audio"] },
  { id: 11, name: "Smart Home Speaker", price: 99, rating: 4.5, reviews: 987, category: "Electronics", image: "🔊", tags: ["speaker", "smart home", "audio", "alexa"] },
  { id: 12, name: "Premium Yoga Mat", price: 69, rating: 4.8, reviews: 1654, category: "Sports", image: "🧘", tags: ["yoga", "mat", "fitness", "exercise"] },
];

export default function AISearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof allProducts>([]);
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const handleSearch = async (searchQuery?: string) => {
    const q = searchQuery || query;
    if (!q.trim()) return;

    setQuery(q);
    setLoading(true);
    setSearched(true);
    setAiResponse("");
    setResults([]);

    // Filter products locally
    const filtered = allProducts.filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.category.toLowerCase().includes(q.toLowerCase()) ||
      p.tags.some(t => t.includes(q.toLowerCase())) ||
      q.toLowerCase().split(" ").some(word =>
        p.tags.some(t => t.includes(word)) ||
        p.name.toLowerCase().includes(word)
      )
    );

    // Call Claude AI
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are ShopNova X's AI shopping assistant. A customer searched for: "${q}". 
            
Available products: ${JSON.stringify(filtered.map(p => ({ name: p.name, price: p.price, category: p.category, rating: p.rating })))}

Give a helpful, concise 2-3 sentence shopping recommendation. Mention specific products if relevant. Be friendly and helpful. Don't use markdown formatting.`,
          }],
        }),
      });

      const data = await response.json();
      const text = data.content?.[0]?.text || "";

      // Animate text
      let i = 0;
      const interval = setInterval(() => {
        setAiResponse(text.slice(0, i));
        i += 3;
        if (i > text.length) {
          setAiResponse(text);
          clearInterval(interval);
        }
      }, 20);

    } catch (err) {
      setAiResponse("Here are the best matches for your search. Our AI recommends checking the top-rated products first!");
    }

    setResults(filtered.length > 0 ? filtered : allProducts.slice(0, 6));
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh", backgroundColor: "#050816",
      color: "#fff", fontFamily: "Inter, sans-serif",
    }}>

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
            background: "#00E5FF",
            display: "flex", alignItems: "center", justifyContent: "center",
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
        <div style={{ display: "flex", gap: "12px" }}>
          <a href="/marketplace" style={{
            padding: "8px 16px", background: "#111827",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "8px", color: "#94A3B8",
            fontSize: "13px", textDecoration: "none",
          }}>
            Marketplace
          </a>
          <a href="/dashboard" style={{
            padding: "8px 16px", background: "#00E5FF",
            border: "none", borderRadius: "8px",
            color: "#050816", fontSize: "13px",
            fontWeight: 700, textDecoration: "none",
          }}>
            Dashboard
          </a>
        </div>
      </nav>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 32px" }}>

        {/* Hero search */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: "center", marginBottom: "48px" }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 16px", borderRadius: "999px",
            border: "1px solid rgba(124,58,237,0.4)",
            background: "rgba(124,58,237,0.08)",
            fontSize: "12px", color: "#7C3AED",
            marginBottom: "20px",
          }}>
            <Sparkles size={12} />
            AI-POWERED SEARCH
          </div>

          <h1 style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 800, letterSpacing: "-1.5px",
            lineHeight: 1.1, marginBottom: "16px",
          }}>
            Find anything with
            <br />
            <span style={{
              background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              natural language
            </span>
          </h1>

          <p style={{ fontSize: "16px", color: "#94A3B8", marginBottom: "36px" }}>
            Ask anything — our AI understands what you're looking for.
          </p>

          {/* Search box */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <Search size={20} color="#94A3B8" style={{
              position: "absolute", left: "20px",
              top: "50%", transform: "translateY(-50%)",
            }} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              placeholder="Try: wireless headphones under $300..."
              style={{
                width: "100%", padding: "18px 130px 18px 54px",
                background: "#111827",
                border: "1px solid rgba(0,229,255,0.2)",
                borderRadius: "16px", color: "#fff",
                fontSize: "16px", outline: "none",
                boxShadow: "0 0 30px rgba(0,229,255,0.08)",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.5)"}
              onBlur={e => e.target.style.borderColor = "rgba(0,229,255,0.2)"}
            />
            {query && (
              <button
                onClick={() => { setQuery(""); setSearched(false); setResults([]); setAiResponse(""); }}
                style={{
                  position: "absolute", right: "110px",
                  top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none",
                  cursor: "pointer", color: "#94A3B8",
                }}
              >
                <X size={16} />
              </button>
            )}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,229,255,0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSearch()}
              style={{
                position: "absolute", right: "8px",
                top: "50%", transform: "translateY(-50%)",
                padding: "10px 20px",
                background: "#00E5FF", border: "none",
                borderRadius: "10px", color: "#050816",
                fontSize: "14px", fontWeight: 700,
                cursor: "pointer",
                display: "flex", alignItems: "center", gap: "6px",
              }}
            >
              <Sparkles size={15} /> Search
            </motion.button>
          </div>

          {/* Suggestions */}
          {!searched && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                display: "flex", flexWrap: "wrap",
                gap: "8px", justifyContent: "center",
              }}
            >
              {suggestions.map((s, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSearch(s)}
                  style={{
                    padding: "7px 16px",
                    background: "#111827",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "999px", color: "#94A3B8",
                    fontSize: "13px", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: "6px",
                  }}
                >
                  <Search size={12} /> {s}
                </motion.button>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Loading */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ textAlign: "center", padding: "60px 0" }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                style={{
                  width: "48px", height: "48px",
                  border: "3px solid rgba(0,229,255,0.2)",
                  borderTopColor: "#00E5FF",
                  borderRadius: "50%",
                  margin: "0 auto 16px",
                }}
              />
              <p style={{ fontSize: "14px", color: "#94A3B8" }}>
                AI is analyzing your search...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {searched && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* AI Response */}
              {aiResponse && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(0,229,255,0.08))",
                    border: "1px solid rgba(0,229,255,0.2)",
                    borderRadius: "16px", padding: "20px 24px",
                    marginBottom: "28px",
                    display: "flex", gap: "14px", alignItems: "flex-start",
                  }}
                >
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    background: "linear-gradient(135deg, #7C3AED, #00E5FF)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Sparkles size={18} color="#fff" />
                  </div>
                  <div>
                    <div style={{
                      fontSize: "12px", color: "#7C3AED",
                      fontWeight: 600, marginBottom: "6px",
                      letterSpacing: "0.5px",
                    }}>
                      AI RECOMMENDATION
                    </div>
                    <p style={{ fontSize: "14px", color: "#CBD5E1", lineHeight: 1.7 }}>
                      {aiResponse}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Results count */}
              <div style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between", marginBottom: "20px",
              }}>
                <div style={{ fontSize: "14px", color: "#94A3B8" }}>
                  <span style={{ color: "#fff", fontWeight: 600 }}>{results.length} results</span>
                  {" "}for "<span style={{ color: "#00E5FF" }}>{query}</span>"
                </div>
                <a href="/marketplace" style={{
                  fontSize: "13px", color: "#00E5FF",
                  textDecoration: "none",
                  display: "flex", alignItems: "center", gap: "4px",
                }}>
                  View all <ArrowRight size={13} />
                </a>
              </div>

              {/* Product grid */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "16px",
              }}>
                {results.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -4 }}
                    onClick={() => window.location.href = `/marketplace/${product.id}`}
                    style={{
                      background: "#111827",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "16px", overflow: "hidden",
                      cursor: "pointer",
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,229,255,0.25)";
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)";
                    }}
                  >
                    <div style={{
                      height: "140px",
                      background: "linear-gradient(135deg, #0B1120, #111827)",
                      display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: "52px",
                      position: "relative",
                    }}>
                      {product.image}
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        onClick={e => {
                          e.stopPropagation();
                          setWishlist(prev =>
                            prev.includes(product.id)
                              ? prev.filter(i => i !== product.id)
                              : [...prev, product.id]
                          );
                        }}
                        style={{
                          position: "absolute", top: "10px", right: "10px",
                          width: "30px", height: "30px", borderRadius: "50%",
                          background: "rgba(17,24,39,0.8)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          cursor: "pointer",
                          color: wishlist.includes(product.id) ? "#EF4444" : "#94A3B8",
                        }}
                      >
                        <Heart
                          size={13}
                          fill={wishlist.includes(product.id) ? "#EF4444" : "none"}
                        />
                      </motion.button>
                    </div>

                    <div style={{ padding: "14px" }}>
                      <div style={{
                        fontSize: "10px", color: "#94A3B8",
                        marginBottom: "4px", textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}>
                        {product.category}
                      </div>
                      <h3 style={{
                        fontSize: "14px", fontWeight: 600,
                        color: "#fff", marginBottom: "8px",
                      }}>
                        {product.name}
                      </h3>
                      <div style={{
                        display: "flex", alignItems: "center",
                        gap: "4px", marginBottom: "10px",
                      }}>
                        <Star size={11} fill="#F59E0B" color="#F59E0B" />
                        <span style={{ fontSize: "12px", color: "#94A3B8" }}>
                          {product.rating} ({product.reviews.toLocaleString()})
                        </span>
                      </div>
                      <div style={{
                        display: "flex", alignItems: "center",
                        justifyContent: "space-between",
                      }}>
                        <span style={{
                          fontSize: "18px", fontWeight: 800, color: "#fff",
                        }}>
                          ${product.price}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={e => {
                            e.stopPropagation();
                            setCart(prev =>
                              prev.includes(product.id)
                                ? prev.filter(i => i !== product.id)
                                : [...prev, product.id]
                            );
                          }}
                          style={{
                            padding: "7px 14px",
                            background: cart.includes(product.id) ? "#22C55E" : "#00E5FF",
                            border: "none", borderRadius: "8px",
                            color: "#050816", fontSize: "12px",
                            fontWeight: 700, cursor: "pointer",
                            display: "flex", alignItems: "center", gap: "4px",
                          }}
                        >
                          <ShoppingCart size={12} />
                          {cart.includes(product.id) ? "Added!" : "Add"}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}