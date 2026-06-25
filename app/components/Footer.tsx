"use client";

import { motion } from "framer-motion";
import { Zap, ArrowRight, ExternalLink } from "lucide-react";

const links = {
  Product: ["Marketplace", "Features", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Developers: ["Documentation", "API Reference", "SDKs", "Status", "Community"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR", "Security"],
};

const socials = [
  { label: "Twitter" },
  { label: "GitHub" },
  { label: "LinkedIn" },
  { label: "YouTube" },
];

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: "#0B1120",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Top glow */}
      <div style={{
        position: "absolute",
        top: 0, left: "50%",
        transform: "translateX(-50%)",
        width: "600px", height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(0,229,255,0.5), transparent)",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px" }}>

        {/* Newsletter bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
            padding: "48px 0",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div>
            <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>
              Stay ahead of commerce.
            </h3>
            <p style={{ fontSize: "14px", color: "#94A3B8" }}>
              Get product updates, industry insights and early access.
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                padding: "12px 18px",
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "10px",
                color: "#fff",
                fontSize: "14px",
                outline: "none",
                width: "260px",
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0,229,255,0.4)" }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "12px 20px",
                background: "#00E5FF",
                border: "none",
                borderRadius: "10px",
                color: "#050816",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              Subscribe <ArrowRight size={15} />
            </motion.button>
          </div>
        </motion.div>

        {/* Main footer grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr repeat(4, 1fr)",
          gap: "48px",
          padding: "64px 0 48px",
        }}>

          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <div style={{
                width: "34px", height: "34px", borderRadius: "8px",
                background: "#00E5FF",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 20px rgba(0,229,255,0.4)",
              }}>
                <Zap size={18} color="#050816" fill="#050816" />
              </div>
              <span style={{ fontSize: "18px", fontWeight: 700, color: "#fff" }}>
                Shop<span style={{
                  background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>Nova X</span>
              </span>
            </div>

            <p style={{
              fontSize: "14px", color: "#94A3B8",
              lineHeight: 1.7, marginBottom: "28px", maxWidth: "240px",
            }}>
              The next-generation AI-powered Commerce Operating System built for ambitious brands.
            </p>

            {/* Socials */}
            <div style={{ display: "flex", gap: "10px" }}>
              {socials.map((s, i) => (
                <motion.button
                key={i}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: "36px", height: "36px", borderRadius: "8px",
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", color: "#94A3B8",
                  fontSize: "11px", fontWeight: 600,
                }}
                >
                  {s.label.slice(0, 2)}
                  </motion.button>
                ))}
                </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <div style={{
                fontSize: "12px", fontWeight: 600,
                color: "#fff", letterSpacing: "1px",
                marginBottom: "20px",
              }}>
                {category.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {items.map((item) => (
                  <motion.a
                    key={item}
                    href="#"
                    whileHover={{ x: 4, color: "#00E5FF" }}
                    style={{
                      fontSize: "14px", color: "#94A3B8",
                      textDecoration: "none", transition: "color 0.2s",
                      display: "inline-block",
                    }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "24px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}>
          <div style={{ fontSize: "13px", color: "#94A3B8" }}>
            © 2025 ShopNova X. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <div style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: "#22C55E",
              boxShadow: "0 0 8px rgba(34,197,94,0.8)",
            }} />
            <span style={{ fontSize: "13px", color: "#94A3B8" }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}