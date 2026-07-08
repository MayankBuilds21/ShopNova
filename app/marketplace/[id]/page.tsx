"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Star, Heart, ShoppingCart, ArrowLeft,
  Shield, Truck, RefreshCw, Zap,
  Plus, Minus, Share2, CheckCircle
} from "lucide-react";
import Navbar from "../../components/Navbar";

const products: Record<string, {
  name: string; price: number; original: number;
  rating: number; reviews: number; category: string;
  badge: string; badgeColor: string; image: string;
  description: string; features: string[];
  specs: Record<string, string>;
}> = {
  "1": {
    name: "Premium Wireless Headphones",
    price: 299, original: 399,
    rating: 4.8, reviews: 2341,
    category: "Electronics",
    badge: "Best Seller", badgeColor: "#00E5FF",
    image: "🎧",
    description: "Experience studio-quality sound with our Premium Wireless Headphones. Featuring 40mm dynamic drivers, active noise cancellation, and 30-hour battery life. Designed for audiophiles and professionals who demand the best.",
    features: [
      "Active Noise Cancellation (ANC)",
      "30-hour battery life",
      "Bluetooth 5.2 connectivity",
      "Premium 40mm dynamic drivers",
      "Foldable design with carry case",
      "Multipoint connection — 2 devices",
    ],
    specs: {
      "Driver Size": "40mm Dynamic",
      "Frequency": "20Hz - 20kHz",
      "Battery": "30 hours ANC on",
      "Charging": "USB-C, 10min = 3hrs",
      "Weight": "250g",
      "Connectivity": "Bluetooth 5.2",
    },
  },
  "2": {
    name: "Mechanical Keyboard Pro X",
    price: 189, original: 249,
    rating: 4.7, reviews: 1823,
    category: "Electronics",
    badge: "New", badgeColor: "#7C3AED",
    image: "⌨️",
    description: "The ultimate typing experience for professionals and gamers alike. Features Cherry MX switches, per-key RGB lighting, and aircraft-grade aluminum construction.",
    features: [
      "Cherry MX Red switches",
      "Per-key RGB backlighting",
      "Aircraft-grade aluminum body",
      "Detachable USB-C cable",
      "N-Key rollover",
      "Programmable macros",
    ],
    specs: {
      "Switch Type": "Cherry MX Red",
      "Layout": "TKL (87 keys)",
      "Backlight": "Per-key RGB",
      "Connection": "USB-C detachable",
      "Material": "Aluminum + PBT",
      "Polling Rate": "1000Hz",
    },
  },
};

const relatedProducts = [
  { id: "3", name: "Ultra 4K Webcam", price: 129, image: "📷", rating: 4.6 },
  { id: "9", name: "Wireless Charging Pad", price: 49, image: "🔋", rating: 4.4 },
  { id: "10", name: "Noise Cancelling Earbuds", price: 179, image: "🎵", rating: 4.7 },
  { id: "11", name: "Smart Home Speaker", price: 99, image: "🔊", rating: 4.5 },
];

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = products[params.id] || products["1"];
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState("features");
  const [selectedColor, setSelectedColor] = useState(0);

  const colors = ["#1a1a2e", "#0f3460", "#16213e"];
  const colorNames = ["Midnight Black", "Navy Blue", "Dark Green"];

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div style={{
      minHeight: "100vh", backgroundColor: "#050816",
      color: "#fff", fontFamily: "Inter, sans-serif",
    }}>

      {/* Navbar */}
      <Navbar />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 32px" }}>

        {/* Breadcrumb */}
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          fontSize: "13px", color: "#94A3B8", marginBottom: "32px",
        }}>
          <a href="/" style={{ color: "#94A3B8", textDecoration: "none" }}>Home</a>
          <span>/</span>
          <a href="/marketplace" style={{ color: "#94A3B8", textDecoration: "none" }}>Marketplace</a>
          <span>/</span>
          <span style={{ color: "#00E5FF" }}>{product.name}</span>
        </div>

        {/* Main product section */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "48px", marginBottom: "60px",
        }}>

          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Main image */}
            <div style={{
              background: "linear-gradient(135deg, #0B1120, #111827)",
              borderRadius: "20px",
              border: "1px solid rgba(0,229,255,0.15)",
              height: "400px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "120px", marginBottom: "16px",
              position: "relative", overflow: "hidden",
              boxShadow: "0 0 60px rgba(0,229,255,0.08)",
            }}>
              {product.image}
              <div style={{
                position: "absolute", top: "16px", left: "16px",
                padding: "4px 12px", borderRadius: "999px",
                background: `${product.badgeColor}20`,
                border: `1px solid ${product.badgeColor}40`,
                color: product.badgeColor,
                fontSize: "12px", fontWeight: 600,
              }}>
                {product.badge}
              </div>
            </div>

            {/* Thumbnails */}
            <div style={{ display: "flex", gap: "12px" }}>
              {[product.image, product.image, product.image].map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  style={{
                    flex: 1, height: "80px",
                    background: "#111827",
                    border: i === 0 ? "2px solid #00E5FF" : "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "28px", cursor: "pointer",
                  }}
                >
                  {img}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Category */}
            <div style={{
              fontSize: "12px", color: "#00E5FF",
              fontWeight: 600, letterSpacing: "1px",
              marginBottom: "12px",
            }}>
              {product.category.toUpperCase()}
            </div>

            {/* Name */}
            <h1 style={{
              fontSize: "28px", fontWeight: 800,
              letterSpacing: "-0.5px", lineHeight: 1.2,
              marginBottom: "16px",
            }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{
              display: "flex", alignItems: "center",
              gap: "10px", marginBottom: "20px",
            }}>
              <div style={{ display: "flex", gap: "2px" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16}
                    fill={i < Math.floor(product.rating) ? "#F59E0B" : "none"}
                    color="#F59E0B"
                  />
                ))}
              </div>
              <span style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>
                {product.rating}
              </span>
              <span style={{ fontSize: "13px", color: "#94A3B8" }}>
                ({product.reviews.toLocaleString()} reviews)
              </span>
            </div>

            {/* Price */}
            <div style={{
              display: "flex", alignItems: "baseline",
              gap: "12px", marginBottom: "24px",
            }}>
              <span style={{
                fontSize: "40px", fontWeight: 800,
                letterSpacing: "-1px",
              }}>
                ${product.price}
              </span>
              <span style={{
                fontSize: "20px", color: "#94A3B8",
                textDecoration: "line-through",
              }}>
                ${product.original}
              </span>
              <span style={{
                fontSize: "14px", fontWeight: 700,
                color: "#22C55E",
                background: "rgba(34,197,94,0.1)",
                padding: "3px 10px", borderRadius: "999px",
              }}>
                {Math.round((1 - product.price / product.original) * 100)}% off
              </span>
            </div>

            {/* Description */}
            <p style={{
              fontSize: "14px", color: "#94A3B8",
              lineHeight: 1.7, marginBottom: "24px",
            }}>
              {product.description}
            </p>

            {/* Color picker */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{
                fontSize: "13px", color: "#94A3B8",
                marginBottom: "10px",
              }}>
                Color: <span style={{ color: "#fff", fontWeight: 600 }}>{colorNames[selectedColor]}</span>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                {colors.map((color, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedColor(i)}
                    style={{
                      width: "32px", height: "32px",
                      borderRadius: "50%", background: color,
                      border: selectedColor === i
                        ? "2px solid #00E5FF"
                        : "2px solid rgba(255,255,255,0.1)",
                      cursor: "pointer",
                      boxShadow: selectedColor === i ? "0 0 10px rgba(0,229,255,0.4)" : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "10px" }}>
                Quantity
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={{
                    width: "40px", height: "40px",
                    background: "#111827",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px 0 0 10px",
                    color: "#fff", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <Minus size={14} />
                </motion.button>
                <div style={{
                  width: "60px", height: "40px",
                  background: "#0B1120",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderLeft: "none", borderRight: "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "15px", fontWeight: 600, color: "#fff",
                }}>
                  {quantity}
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(q => q + 1)}
                  style={{
                    width: "40px", height: "40px",
                    background: "#111827",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "0 10px 10px 0",
                    color: "#fff", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <Plus size={14} />
                </motion.button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: "12px", marginBottom: "28px" }}>
              <motion.button
                onClick={handleAddToCart}
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(0,229,255,0.4)" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  flex: 1, padding: "15px",
                  background: addedToCart ? "#22C55E" : "#00E5FF",
                  border: "none", borderRadius: "12px",
                  color: "#050816", fontSize: "15px",
                  fontWeight: 700, cursor: "pointer",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", gap: "8px",
                  transition: "background 0.3s",
                }}
              >
                {addedToCart ? (
                  <><CheckCircle size={18} /> Added to Cart!</>
                ) : (
                  <><ShoppingCart size={18} /> Add to Cart</>
                )}
              </motion.button>

              <motion.button
                onClick={() => setWishlisted(!wishlisted)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: "52px", height: "52px",
                  background: wishlisted ? "rgba(239,68,68,0.1)" : "#111827",
                  border: wishlisted ? "1px solid rgba(239,68,68,0.4)" : "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: wishlisted ? "#EF4444" : "#94A3B8",
                }}
              >
                <Heart size={20} fill={wishlisted ? "#EF4444" : "none"} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                style={{
                  width: "52px", height: "52px",
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#94A3B8",
                }}
              >
                <Share2 size={18} />
              </motion.button>
            </div>

            {/* Buy Now */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(124,58,237,0.4)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: "100%", padding: "15px",
                background: "#7C3AED",
                border: "none", borderRadius: "12px",
                color: "#fff", fontSize: "15px",
                fontWeight: 700, cursor: "pointer",
                marginBottom: "28px",
              }}
            >
              Buy Now — ${(product.price * quantity).toLocaleString()}
            </motion.button>

            {/* Trust badges */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
              gap: "12px",
            }}>
              {[
                { icon: Shield, label: "2 Year Warranty" },
                { icon: Truck, label: "Free Shipping" },
                { icon: RefreshCw, label: "30-day Returns" },
              ].map((badge, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center",
                  gap: "8px", padding: "10px",
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "10px",
                }}>
                  <badge.icon size={15} color="#00E5FF" />
                  <span style={{ fontSize: "11px", color: "#94A3B8" }}>{badge.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            background: "#111827",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "20px",
            padding: "32px",
            marginBottom: "48px",
          }}
        >
          {/* Tab headers */}
          <div style={{
            display: "flex", gap: "4px",
            marginBottom: "28px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            paddingBottom: "16px",
          }}>
            {["features", "specs", "reviews"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px", border: "none",
                  background: activeTab === tab ? "rgba(0,229,255,0.1)" : "transparent",
                  color: activeTab === tab ? "#00E5FF" : "#94A3B8",
                  fontSize: "14px", fontWeight: activeTab === tab ? 600 : 400,
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === "features" && (
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}>
              {product.features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    display: "flex", alignItems: "center",
                    gap: "10px", padding: "12px 16px",
                    background: "#0B1120", borderRadius: "10px",
                  }}
                >
                  <CheckCircle size={16} color="#22C55E" />
                  <span style={{ fontSize: "14px", color: "#CBD5E1" }}>{f}</span>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "specs" && (
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}>
              {Object.entries(product.specs).map(([key, val], i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    display: "flex", justifyContent: "space-between",
                    padding: "12px 16px",
                    background: "#0B1120", borderRadius: "10px",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "#94A3B8" }}>{key}</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>{val}</span>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { name: "Sarah J.", rating: 5, comment: "Absolutely incredible sound quality. Best headphones I've ever owned.", date: "Jun 12" },
                { name: "Mike C.", rating: 5, comment: "The noise cancellation is unreal. Perfect for working in noisy environments.", date: "Jun 8" },
                { name: "Emma W.", rating: 4, comment: "Great build quality and comfort. Battery life exceeds expectations.", date: "May 30" },
              ].map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    padding: "16px",
                    background: "#0B1120", borderRadius: "12px",
                  }}
                >
                  <div style={{
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between", marginBottom: "10px",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{
                        width: "36px", height: "36px", borderRadius: "50%",
                        background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "14px", fontWeight: 700, color: "#050816",
                      }}>
                        {review.name[0]}
                      </div>
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>{review.name}</div>
                        <div style={{ display: "flex", gap: "2px", marginTop: "2px" }}>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={11}
                              fill={i < review.rating ? "#F59E0B" : "none"}
                              color="#F59E0B"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span style={{ fontSize: "12px", color: "#94A3B8" }}>{review.date}</span>
                  </div>
                  <p style={{ fontSize: "14px", color: "#94A3B8", lineHeight: 1.6 }}>
                    {review.comment}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Related products */}
        <div>
          <h2 style={{
            fontSize: "22px", fontWeight: 800,
            letterSpacing: "-0.5px", marginBottom: "24px",
          }}>
            You might also like
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "16px",
          }}>
            {relatedProducts.map((p, i) => (
              <motion.a
                key={i}
                href={`/marketplace/${p.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                style={{
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "16px", overflow: "hidden",
                  textDecoration: "none", display: "block",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(0,229,255,0.25)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.06)";
                }}
              >
                <div style={{
                  height: "140px", background: "#0B1120",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "48px",
                }}>
                  {p.image}
                </div>
                <div style={{ padding: "16px" }}>
                  <div style={{
                    fontSize: "14px", fontWeight: 600,
                    color: "#fff", marginBottom: "8px",
                  }}>
                    {p.name}
                  </div>
                  <div style={{
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between",
                  }}>
                    <span style={{
                      fontSize: "18px", fontWeight: 800, color: "#fff",
                    }}>
                      ${p.price}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <Star size={12} fill="#F59E0B" color="#F59E0B" />
                      <span style={{ fontSize: "12px", color: "#94A3B8" }}>{p.rating}</span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}