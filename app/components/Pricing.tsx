"use client";

import { motion } from "framer-motion";
import { Check, Zap, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    desc: "Perfect for new brands getting started.",
    color: "#94A3B8",
    glow: "rgba(148,163,184,0.1)",
    features: [
      "Up to 500 products",
      "1 vendor account",
      "Basic analytics",
      "Email support",
      "Stripe payments",
      "Mobile storefront",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: "$149",
    period: "/month",
    desc: "For growing brands that need more power.",
    color: "#00E5FF",
    glow: "rgba(0,229,255,0.15)",
    features: [
      "Unlimited products",
      "10 vendor accounts",
      "Advanced analytics",
      "AI recommendations",
      "Priority support",
      "Multi-currency",
      "Custom domain",
      "Inventory forecasting",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large-scale operations and enterprises.",
    color: "#7C3AED",
    glow: "rgba(124,58,237,0.15)",
    features: [
      "Everything in Pro",
      "Unlimited vendors",
      "Dedicated AI engine",
      "Custom integrations",
      "SLA guarantee",
      "White-label option",
      "Dedicated manager",
      "SOC2 compliance",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section style={{
      backgroundColor: "#050816",
      padding: "120px 32px",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Background glow */}
      <div style={{
        position: "absolute",
        top: "30%",
        left: "50%",
        transform: "translateX(-50%)",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            borderRadius: "999px",
            border: "1px solid rgba(0,229,255,0.3)",
            fontSize: "12px",
            color: "#00E5FF",
            marginBottom: "24px",
            background: "rgba(0,229,255,0.06)",
          }}>
            <Zap size={12} fill="currentColor" />
            SIMPLE PRICING
          </div>

          <h2 style={{
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: 800,
            letterSpacing: "-1.5px",
            lineHeight: 1.1,
            color: "#FFFFFF",
            marginBottom: "20px",
          }}>
            Start free.
            <br />
            <span style={{
              background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Scale forever.
            </span>
          </h2>

          <p style={{
            fontSize: "17px",
            color: "#94A3B8",
            maxWidth: "480px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}>
            No hidden fees. No surprise bills. Cancel anytime.
          </p>
        </motion.div>

        {/* Plans */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
          alignItems: "start",
        }}>
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: plan.popular ? "rgba(0,229,255,0.04)" : "#111827",
                border: plan.popular
                  ? "1px solid rgba(0,229,255,0.4)"
                  : "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px",
                padding: "36px",
                position: "relative",
                boxShadow: plan.popular ? "0 0 60px rgba(0,229,255,0.1)" : "none",
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div style={{
                  position: "absolute",
                  top: "-14px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  padding: "4px 20px",
                  borderRadius: "999px",
                  background: "#00E5FF",
                  color: "#050816",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.5px",
                  whiteSpace: "nowrap",
                }}>
                  MOST POPULAR
                </div>
              )}

              {/* Plan name */}
              <div style={{
                fontSize: "13px",
                fontWeight: 600,
                color: plan.color,
                letterSpacing: "1px",
                marginBottom: "12px",
              }}>
                {plan.name.toUpperCase()}
              </div>

              {/* Price */}
              <div style={{
                display: "flex",
                alignItems: "baseline",
                gap: "4px",
                marginBottom: "12px",
              }}>
                <span style={{
                  fontSize: "52px",
                  fontWeight: 800,
                  letterSpacing: "-2px",
                  color: "#FFFFFF",
                  lineHeight: 1,
                }}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span style={{ fontSize: "16px", color: "#94A3B8" }}>{plan.period}</span>
                )}
              </div>

              <p style={{
                fontSize: "14px",
                color: "#94A3B8",
                marginBottom: "32px",
                lineHeight: 1.6,
              }}>
                {plan.desc}
              </p>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: plan.popular ? "0 0 30px rgba(0,229,255,0.4)" : "none" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "12px",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  marginBottom: "32px",
                  transition: "all 0.2s",
                  background: plan.popular ? "#00E5FF" : "transparent",
                  border: plan.popular ? "none" : `1px solid ${plan.color}40`,
                  color: plan.popular ? "#050816" : plan.color,
                }}
              >
                {plan.cta} <ArrowRight size={16} />
              </motion.button>

              {/* Features list */}
              <div style={{
                borderTop: "1px solid rgba(255,255,255,0.06)",
                paddingTop: "28px",
              }}>
                <div style={{
                  fontSize: "12px",
                  color: "#94A3B8",
                  marginBottom: "16px",
                  letterSpacing: "0.5px",
                }}>
                  WHAT'S INCLUDED
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {plan.features.map((f, j) => (
                    <div key={j} style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "14px",
                      color: "#CBD5E1",
                    }}>
                      <div style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        background: `${plan.color}20`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}>
                        <Check size={11} color={plan.color} strokeWidth={3} />
                      </div>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}