"use client";

import { motion } from "framer-motion";
import {
  Zap, Brain, ShoppingCart, BarChart3, Shield,
  Globe, Package, Headphones, Rocket, Users
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Engine",
    desc: "Smart recommendations, demand forecasting, fraud detection and personalization — all running autonomously.",
    color: "#00E5FF",
    glow: "rgba(0,229,255,0.15)",
  },
  {
    icon: ShoppingCart,
    title: "Unified Commerce",
    desc: "Sell everywhere — web, mobile, social, wholesale — from a single intelligent dashboard.",
    color: "#7C3AED",
    glow: "rgba(124,58,237,0.15)",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    desc: "Live revenue tracking, cohort analysis, funnel metrics and conversion insights updated every second.",
    color: "#22C55E",
    glow: "rgba(34,197,94,0.15)",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "Bank-grade encryption, RBAC, fraud monitoring, audit logs and SOC2-compliant infrastructure.",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.15)",
  },
  {
    icon: Globe,
    title: "Global Scale",
    desc: "Multi-currency, multi-language, multi-warehouse. Serve customers in 150+ countries effortlessly.",
    color: "#00E5FF",
    glow: "rgba(0,229,255,0.15)",
  },
  {
    icon: Package,
    title: "Smart Inventory",
    desc: "Auto-reordering, barcode scanning, warehouse analytics and AI-driven stock forecasting built in.",
    color: "#7C3AED",
    glow: "rgba(124,58,237,0.15)",
  },
  {
    icon: Rocket,
    title: "Marketing Engine",
    desc: "Email, SMS, push, referrals, flash sales, loyalty rewards — launch campaigns in minutes.",
    color: "#22C55E",
    glow: "rgba(34,197,94,0.15)",
  },
  {
    icon: Users,
    title: "Vendor Ecosystem",
    desc: "Onboard unlimited vendors with their own dashboards, analytics, payouts and product management.",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.15)",
  },
  {
    icon: Headphones,
    title: "AI Support",
    desc: "24/7 AI customer support with human escalation, ticket management and satisfaction tracking.",
    color: "#00E5FF",
    glow: "rgba(0,229,255,0.15)",
  },
];

export default function Features() {
  return (
    <section style={{
      backgroundColor: "#050816",
      padding: "120px 32px",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Background accent */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "800px",
        height: "800px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            borderRadius: "999px",
            border: "1px solid rgba(124,58,237,0.4)",
            fontSize: "12px",
            color: "#7C3AED",
            marginBottom: "24px",
            background: "rgba(124,58,237,0.08)",
          }}>
            <Zap size={12} fill="currentColor" />
            EVERYTHING YOU NEED
          </div>

          <h2 style={{
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: 800,
            letterSpacing: "-1.5px",
            lineHeight: 1.1,
            color: "#FFFFFF",
            marginBottom: "20px",
          }}>
            One platform.
            <br />
            <span style={{
              background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Infinite possibilities.
            </span>
          </h2>

          <p style={{
            fontSize: "17px",
            color: "#94A3B8",
            maxWidth: "520px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}>
            ShopNova X replaces 10+ tools with one unified system built for the future of commerce.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}>
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "16px",
                padding: "28px",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.3s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${f.color}40`;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${f.glow}`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              {/* Glow top-left */}
              <div style={{
                position: "absolute",
                top: "-20px",
                left: "-20px",
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                background: `radial-gradient(circle, ${f.glow} 0%, transparent 70%)`,
                pointerEvents: "none",
              }} />

              {/* Icon */}
              <div style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: `${f.color}15`,
                border: `1px solid ${f.color}30`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px",
              }}>
                <f.icon size={22} color={f.color} />
              </div>

              {/* Text */}
              <h3 style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#FFFFFF",
                marginBottom: "10px",
                letterSpacing: "-0.3px",
              }}>
                {f.title}
              </h3>
              <p style={{
                fontSize: "14px",
                color: "#94A3B8",
                lineHeight: 1.65,
              }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}