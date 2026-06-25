"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Zap, ArrowLeft, Package, Truck, CheckCircle,
  MapPin, Phone, Copy, Star, MessageSquare
} from "lucide-react";

const steps = [
  {
    id: 1, title: "Order Confirmed",
    desc: "Your order has been placed and confirmed.",
    time: "Jun 17, 2025 · 10:32 AM",
    done: true, active: false,
    icon: CheckCircle, color: "#22C55E",
  },
  {
    id: 2, title: "Processing",
    desc: "Your items are being packed and prepared.",
    time: "Jun 17, 2025 · 2:15 PM",
    done: true, active: false,
    icon: Package, color: "#22C55E",
  },
  {
    id: 3, title: "Out for Delivery",
    desc: "Your package is on its way to you.",
    time: "Jun 18, 2025 · 9:00 AM",
    done: false, active: true,
    icon: Truck, color: "#00E5FF",
  },
  {
    id: 4, title: "Delivered",
    desc: "Package delivered to your address.",
    time: "Estimated Jun 20, 2025",
    done: false, active: false,
    icon: CheckCircle, color: "#94A3B8",
  },
];

const orderItems = [
  { name: "Premium Wireless Headphones", price: 299, qty: 1, image: "🎧" },
  { name: "Mechanical Keyboard Pro X", price: 189, qty: 1, image: "⌨️" },
];

export default function OrderTracking({ params }: { params: { id: string } }) {
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const orderId = params.id || "9921";

  useEffect(() => {
    const timer = setTimeout(() => setProgress(65), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(`#ORD-${orderId}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
          <a href="/dashboard" style={{
            display: "flex", alignItems: "center", gap: "6px",
            padding: "8px 16px", background: "#111827",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "8px", color: "#94A3B8",
            fontSize: "13px", textDecoration: "none",
          }}>
            <ArrowLeft size={14} /> Dashboard
          </a>
        </div>
      </nav>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 32px" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "36px", flexWrap: "wrap", gap: "16px",
          }}
        >
          <div>
            <h1 style={{
              fontSize: "28px", fontWeight: 800,
              letterSpacing: "-0.5px", marginBottom: "6px",
            }}>
              Order Tracking
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "15px", color: "#94A3B8" }}>
                Order <span style={{ color: "#00E5FF", fontWeight: 600 }}>
                  #ORD-{orderId}
                </span>
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleCopy}
                style={{
                  background: "none", border: "none",
                  cursor: "pointer", color: "#94A3B8",
                  display: "flex", alignItems: "center",
                }}
              >
                {copied
                  ? <CheckCircle size={14} color="#22C55E" />
                  : <Copy size={14} />
                }
              </motion.button>
            </div>
          </div>

          <div style={{
            padding: "8px 20px",
            background: "rgba(0,229,255,0.1)",
            border: "1px solid rgba(0,229,255,0.3)",
            borderRadius: "999px",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: "8px", height: "8px",
                borderRadius: "50%", background: "#00E5FF",
              }}
            />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#00E5FF" }}>
              Out for Delivery
            </span>
          </div>
        </motion.div>

        <div style={{
          display: "grid", gridTemplateColumns: "1fr 380px",
          gap: "24px", alignItems: "start",
        }}>

          {/* Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px", padding: "28px",
              }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: "20px",
              }}>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>
                  Delivery Progress
                </div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#00E5FF" }}>
                  {progress}%
                </div>
              </div>

              {/* Progress track */}
              <div style={{
                height: "6px", background: "rgba(255,255,255,0.08)",
                borderRadius: "999px", marginBottom: "32px",
                overflow: "hidden",
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                  style={{
                    height: "100%",
                    background: "linear-gradient(90deg, #22C55E, #00E5FF)",
                    borderRadius: "999px",
                    boxShadow: "0 0 10px rgba(0,229,255,0.5)",
                  }}
                />
              </div>

              {/* Steps */}
              <div style={{ position: "relative" }}>
                {/* Vertical line */}
                <div style={{
                  position: "absolute", left: "19px", top: "28px",
                  width: "2px",
                  height: "calc(100% - 56px)",
                  background: "rgba(255,255,255,0.08)",
                }} />

                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                  {steps.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      style={{
                        display: "flex", gap: "16px",
                        paddingBottom: i < steps.length - 1 ? "28px" : "0",
                        position: "relative",
                      }}
                    >
                      {/* Icon */}
                      <div style={{
                        width: "40px", height: "40px", borderRadius: "50%",
                        flexShrink: 0, zIndex: 1,
                        background: step.done
                          ? "rgba(34,197,94,0.15)"
                          : step.active
                          ? "rgba(0,229,255,0.15)"
                          : "rgba(255,255,255,0.05)",
                        border: `2px solid ${step.done ? "#22C55E" : step.active ? "#00E5FF" : "rgba(255,255,255,0.1)"}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: step.active ? "0 0 20px rgba(0,229,255,0.3)" : "none",
                      }}>
                        {step.active ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          >
                            <step.icon size={18} color="#00E5FF" />
                          </motion.div>
                        ) : (
                          <step.icon size={18} color={step.done ? "#22C55E" : "#94A3B8"} />
                        )}
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1, paddingTop: "8px" }}>
                        <div style={{
                          fontSize: "15px", fontWeight: 700,
                          color: step.done || step.active ? "#fff" : "#94A3B8",
                          marginBottom: "4px",
                        }}>
                          {step.title}
                          {step.active && (
                            <span style={{
                              marginLeft: "10px", fontSize: "11px",
                              fontWeight: 600, color: "#00E5FF",
                              padding: "2px 8px",
                              background: "rgba(0,229,255,0.1)",
                              borderRadius: "999px",
                            }}>
                              CURRENT
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "4px" }}>
                          {step.desc}
                        </div>
                        <div style={{ fontSize: "12px", color: step.active ? "#00E5FF" : "#94A3B8" }}>
                          {step.time}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Delivery info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px", padding: "24px",
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>
                Delivery Information
              </div>
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}>
                {[
                  {
                    icon: MapPin, label: "Delivery Address",
                    value: "123 Main Street, Mumbai, Maharashtra 400001",
                    color: "#00E5FF",
                  },
                  {
                    icon: Truck, label: "Delivery Partner",
                    value: "ShipNova Express · TRK-8821-XY",
                    color: "#7C3AED",
                  },
                  {
                    icon: Phone, label: "Driver Contact",
                    value: "+91 98765 43210",
                    color: "#22C55E",
                  },
                  {
                    icon: Package, label: "Package Details",
                    value: "2 items · 1.2 kg · Standard box",
                    color: "#F59E0B",
                  },
                ].map((info, i) => (
                  <div key={i} style={{
                    padding: "16px",
                    background: "#0B1120",
                    borderRadius: "12px",
                  }}>
                    <div style={{
                      display: "flex", alignItems: "center",
                      gap: "8px", marginBottom: "8px",
                    }}>
                      <info.icon size={15} color={info.color} />
                      <span style={{ fontSize: "11px", color: "#94A3B8", fontWeight: 600 }}>
                        {info.label.toUpperCase()}
                      </span>
                    </div>
                    <div style={{ fontSize: "13px", color: "#fff", lineHeight: 1.5 }}>
                      {info.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Rate order */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{
                background: "linear-gradient(135deg, rgba(0,229,255,0.06), rgba(124,58,237,0.06))",
                border: "1px solid rgba(0,229,255,0.15)",
                borderRadius: "20px", padding: "24px",
              }}
            >
              <div style={{
                display: "flex", alignItems: "center",
                gap: "12px", marginBottom: "16px",
              }}>
                <MessageSquare size={20} color="#00E5FF" />
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>
                  Rate Your Experience
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "16px" }}>
                How was your shopping experience so far?
              </p>
              <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
                {[1, 2, 3, 4, 5].map(star => (
                  <motion.button
                    key={star}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    style={{
                      background: "none", border: "none",
                      cursor: "pointer", padding: "4px",
                    }}
                  >
                    <Star
                      size={28}
                      fill={star <= (hoverRating || rating) ? "#F59E0B" : "none"}
                      color={star <= (hoverRating || rating) ? "#F59E0B" : "#94A3B8"}
                    />
                  </motion.button>
                ))}
              </div>
              {rating > 0 && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  style={{
                    padding: "10px 24px",
                    background: "#00E5FF", border: "none",
                    borderRadius: "10px", color: "#050816",
                    fontSize: "14px", fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Submit Review
                </motion.button>
              )}
            </motion.div>
          </div>

          {/* Right — Order details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px", padding: "24px",
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>
                Order Items
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {orderItems.map((item, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center",
                    gap: "12px", padding: "12px",
                    background: "#0B1120", borderRadius: "12px",
                  }}>
                    <div style={{
                      width: "48px", height: "48px",
                      background: "#111827", borderRadius: "10px",
                      display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: "24px",
                      flexShrink: 0,
                    }}>
                      {item.image}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: "13px", fontWeight: 600,
                        color: "#fff", marginBottom: "2px",
                      }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: "12px", color: "#94A3B8" }}>
                        Qty: {item.qty}
                      </div>
                    </div>
                    <div style={{
                      fontSize: "15px", fontWeight: 700, color: "#fff",
                    }}>
                      ${item.price}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Price breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px", padding: "24px",
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>
                Price Breakdown
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { label: "Subtotal", value: "$488" },
                  { label: "Coupon (NOVA50)", value: "-$50", color: "#22C55E" },
                  { label: "Shipping", value: "Free", color: "#22C55E" },
                  { label: "Tax (18%)", value: "$78" },
                ].map((row, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between",
                    fontSize: "13px",
                  }}>
                    <span style={{ color: "#94A3B8" }}>{row.label}</span>
                    <span style={{ color: row.color || "#fff", fontWeight: 500 }}>{row.value}</span>
                  </div>
                ))}
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  fontSize: "18px", fontWeight: 800,
                  paddingTop: "12px",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                }}>
                  <span style={{ color: "#fff" }}>Total</span>
                  <span style={{ color: "#00E5FF" }}>$516</span>
                </div>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0,229,255,0.3)" }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: "100%", padding: "13px",
                  background: "#00E5FF", border: "none",
                  borderRadius: "12px", color: "#050816",
                  fontSize: "14px", fontWeight: 700, cursor: "pointer",
                }}
              >
                Download Invoice
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: "100%", padding: "13px",
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px", color: "#fff",
                  fontSize: "14px", fontWeight: 600, cursor: "pointer",
                }}
              >
                Contact Support
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: "100%", padding: "13px",
                  background: "transparent",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: "12px", color: "#EF4444",
                  fontSize: "14px", fontWeight: 600, cursor: "pointer",
                }}
              >
                Cancel Order
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}