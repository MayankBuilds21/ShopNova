"use client";

import { motion } from "framer-motion";
import { Zap, ArrowRight, Home, Search, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh", backgroundColor: "#050816",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "Inter, sans-serif", color: "#fff",
      position: "relative", overflow: "hidden",
      backgroundImage: `
        linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)
      `,
      backgroundSize: "50px 50px",
    }}>

      {/* Background blobs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{
          position: "absolute", top: "-100px", left: "-100px",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,229,255,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        style={{
          position: "absolute", bottom: "-100px", right: "-100px",
          width: "600px", height: "600px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ textAlign: "center", padding: "32px", position: "relative", zIndex: 10 }}>

        {/* Logo */}
        <motion.a
          href="/"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: "inline-flex", alignItems: "center",
            gap: "10px", textDecoration: "none", marginBottom: "60px",
          }}
        >
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: "#00E5FF",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 20px rgba(0,229,255,0.4)",
          }}>
            <Zap size={18} color="#050816" fill="#050816" />
          </div>
          <span style={{ fontSize: "20px", fontWeight: 700, color: "#fff" }}>
            Shop<span style={{
              background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Nova X</span>
          </span>
        </motion.a>

        {/* 404 number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          style={{ marginBottom: "24px" }}
        >
          <div style={{
            fontSize: "clamp(100px, 20vw, 200px)",
            fontWeight: 900,
            letterSpacing: "-8px",
            lineHeight: 1,
            background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 40px rgba(0,229,255,0.3))",
          }}>
            404
          </div>
        </motion.div>

        {/* Glitch effect emoji */}
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          style={{ fontSize: "64px", marginBottom: "24px" }}
        >
          🛸
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            fontWeight: 800, letterSpacing: "-0.5px",
            color: "#fff", marginBottom: "16px",
          }}
        >
          Houston, we have a problem.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: "16px", color: "#94A3B8",
            maxWidth: "400px", margin: "0 auto 48px",
            lineHeight: 1.7,
          }}
        >
          The page you're looking for has gone to the moon. Let's get you back on track.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "flex", gap: "12px",
            justifyContent: "center", flexWrap: "wrap",
            marginBottom: "60px",
          }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,229,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = "/"}
            style={{
              padding: "13px 24px", background: "#00E5FF",
              border: "none", borderRadius: "12px",
              color: "#050816", fontSize: "14px",
              fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", gap: "8px",
            }}
          >
            <Home size={16} /> Go Home
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = "/marketplace"}
            style={{
              padding: "13px 24px", background: "transparent",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "12px", color: "#fff",
              fontSize: "14px", fontWeight: 600, cursor: "pointer",
              display: "flex", alignItems: "center", gap: "8px",
            }}
          >
            <ShoppingBag size={16} /> Browse Products
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = "/search"}
            style={{
              padding: "13px 24px", background: "transparent",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "12px", color: "#fff",
              fontSize: "14px", fontWeight: 600, cursor: "pointer",
              display: "flex", alignItems: "center", gap: "8px",
            }}
          >
            <Search size={16} /> Search
          </motion.button>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "16px", letterSpacing: "0.5px" }}>
            POPULAR PAGES
          </div>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { label: "Marketplace", href: "/marketplace" },
              { label: "Dashboard", href: "/dashboard" },
              { label: "Blog", href: "/blog" },
              { label: "Pricing", href: "/#pricing" },
              { label: "Sign In", href: "/auth/login" },
            ].map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                whileHover={{ scale: 1.05 }}
                style={{
                  padding: "7px 16px",
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "999px", color: "#94A3B8",
                  fontSize: "13px", textDecoration: "none",
                  display: "flex", alignItems: "center", gap: "4px",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "#00E5FF";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(0,229,255,0.3)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "#94A3B8";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                {link.label} <ArrowRight size={11} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}