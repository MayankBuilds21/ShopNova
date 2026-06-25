"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "$2.4B+", label: "Total GMV Processed", color: "#00E5FF" },
  { value: "150K+", label: "Active Brands", color: "#7C3AED" },
  { value: "99.99%", label: "Uptime SLA", color: "#22C55E" },
  { value: "180+", label: "Countries Supported", color: "#F59E0B" },
];

export default function Stats() {
  return (
    <section style={{
      backgroundColor: "#0B1120",
      padding: "80px 32px",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "40px",
        }}>
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ textAlign: "center" }}
            >
              <div style={{
                fontSize: "clamp(36px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-2px",
                color: s.color,
                marginBottom: "10px",
                textShadow: `0 0 30px ${s.color}60`,
              }}>
                {s.value}
              </div>
              <div style={{ fontSize: "14px", color: "#94A3B8", letterSpacing: "0.5px" }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}