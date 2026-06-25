"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";

export default function Hero() {
  return (
    <section style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      backgroundColor: "#050816",
      backgroundImage: `
        linear-gradient(rgba(0,229,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,229,255,0.04) 1px, transparent 1px)
      `,
      backgroundSize: "50px 50px",
    }}>

      {/* Background blobs */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute", top: "-160px", left: "-160px",
            width: "500px", height: "500px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,229,255,0.15) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{
            position: "absolute", bottom: "-160px", right: "-160px",
            width: "600px", height: "600px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Main Content */}
      <div style={{
        position: "relative",
        zIndex: 10,
        maxWidth: "1280px",
        width: "100%",
        margin: "0 auto",
        padding: "140px 32px 80px",
        textAlign: "center",
      }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 18px",
            borderRadius: "999px",
            border: "1px solid rgba(0,229,255,0.3)",
            boxShadow: "0 0 15px rgba(0,229,255,0.1)",
            fontSize: "13px",
            color: "#00E5FF",
            marginBottom: "40px",
          }}
        >
          <Star size={13} fill="currentColor" />
          Introducing ShopNova X — The Future of Commerce
          <ArrowRight size={13} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontSize: "clamp(48px, 8vw, 88px)",
            fontWeight: 800,
            letterSpacing: "-2px",
            lineHeight: 1.05,
            color: "#FFFFFF",
            marginBottom: "28px",
          }}
        >
          The AI Commerce
          <br />
          <span style={{
            background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Operating System
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontSize: "18px",
            color: "#94A3B8",
            maxWidth: "560px",
            margin: "0 auto 48px",
            lineHeight: 1.7,
          }}
        >
          One platform to run your entire commerce operation.
          AI-powered, real-time, enterprise-grade.
          Built for the next generation of brands.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
        // Start for Free button
        onClick={() => window.location.href = "/auth/register"}
        
        // Watch Demo button  
        onClick={() => window.location.href = "/marketplace"}

          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            flexWrap: "wrap",
            marginBottom: "56px",
          }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,229,255,0.5)" }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "14px 32px",
              background: "#00E5FF",
              border: "none",
              borderRadius: "12px",
              color: "#050816",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Start for Free <ArrowRight size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "14px 32px",
              background: "rgba(17,24,39,0.6)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(0,229,255,0.3)",
              borderRadius: "12px",
              color: "#FFFFFF",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div style={{
              width: "26px", height: "26px", borderRadius: "50%",
              background: "#00E5FF",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Play size={10} fill="#050816" color="#050816" style={{ marginLeft: "2px" }} />
            </div>
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "24px",
            flexWrap: "wrap",
            fontSize: "13px",
            color: "#94A3B8",
            marginBottom: "72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ display: "flex" }}>
              {["A","B","C","D","E"].map((l, i) => (
                <div key={i} style={{
                  width: "28px", height: "28px", borderRadius: "50%",
                  border: "2px solid #050816",
                  background: i % 2 === 0 ? "#00E5FF" : "#7C3AED",
                  color: "#050816",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "10px", fontWeight: 700,
                  marginLeft: i === 0 ? 0 : "-8px",
                }}>
                  {l}
                </div>
              ))}
            </div>
            <span>10,000+ brands trust ShopNova X</span>
          </div>

          <div style={{ width: "1px", height: "16px", background: "rgba(148,163,184,0.3)" }} />

          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={13} fill="#F59E0B" color="#F59E0B" />
            ))}
            <span style={{ marginLeft: "4px" }}>4.9/5 from 2,000+ reviews</span>
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ position: "relative", maxWidth: "900px", margin: "0 auto" }}
        >
          <div style={{
            border: "1px solid rgba(0,229,255,0.25)",
            borderRadius: "20px",
            boxShadow: "0 0 60px rgba(0,229,255,0.08), inset 0 0 30px rgba(0,229,255,0.03)",
            background: "rgba(17,24,39,0.6)",
            backdropFilter: "blur(12px)",
            padding: "6px",
          }}>
            <div style={{
              background: "#111827",
              borderRadius: "16px",
              padding: "28px",
            }}>
              {/* Window dots */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  {["#EF4444","#F59E0B","#22C55E"].map((c, i) => (
                    <div key={i} style={{ width: "12px", height: "12px", borderRadius: "50%", background: c }} />
                  ))}
                </div>
                <div style={{ height: "20px", width: "180px", background: "#0B1120", borderRadius: "6px" }} />
                <div style={{ height: "20px", width: "70px", background: "#0B1120", borderRadius: "6px" }} />
              </div>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px", marginBottom: "20px" }}>
                {[
                  { label: "Revenue", value: "$2.4M", color: "#00E5FF" },
                  { label: "Orders", value: "18,420", color: "#7C3AED" },
                  { label: "Customers", value: "94,210", color: "#22C55E" },
                  { label: "Conversion", value: "4.8%", color: "#F59E0B" },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    style={{
                      background: "#0B1120",
                      borderRadius: "12px",
                      padding: "16px",
                    }}
                  >
                    <div style={{ fontSize: "11px", color: "#94A3B8", marginBottom: "6px" }}>{s.label}</div>
                    <div style={{ fontSize: "22px", fontWeight: 700, color: s.color }}>{s.value}</div>
                  </motion.div>
                ))}
              </div>

              {/* Chart */}
              <div style={{ background: "#0B1120", borderRadius: "12px", padding: "20px" }}>
                <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "16px" }}>Revenue Overview</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "80px" }}>
                  {[40,65,45,80,55,90,70,85,60,95,75,100].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.9 + i * 0.05, duration: 0.5 }}
                      style={{
                        flex: 1,
                        borderRadius: "4px 4px 0 0",
                        background: i === 11 ? "#00E5FF" : `rgba(0,229,255,${0.15 + h/300})`,
                        boxShadow: i === 11 ? "0 0 12px rgba(0,229,255,0.5)" : "none",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Glow under */}
          <div style={{
            position: "absolute", bottom: "-40px",
            left: "50%", transform: "translateX(-50%)",
            width: "70%", height: "60px",
            background: "linear-gradient(90deg, #00E5FF, #7C3AED)",
            filter: "blur(40px)",
            opacity: 0.2,
            pointerEvents: "none",
          }} />
        </motion.div>
      </div>
    </section>
  );
}