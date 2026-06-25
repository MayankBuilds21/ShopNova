"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X, Search, Bell, ShoppingBag } from "lucide-react";

const navLinks = [
  { name: "Marketplace", href: "/marketplace" },
  { name: "Features", href: "/#features" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Vendors", href: "/vendor" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          transition: "all 0.3s",
          ...(scrolled && {
            background: "rgba(17,24,39,0.8)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(0,229,255,0.1)",
          }),
        }}
      >
        <div style={{
          maxWidth: "1280px", margin: "0 auto",
          padding: "0 32px", height: "72px",
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
        }}>

          {/* Logo */}
          <motion.a
            href="/"
            style={{
              display: "flex", alignItems: "center",
              gap: "10px", textDecoration: "none",
            }}
            whileHover={{ scale: 1.02 }}
          >
            <div style={{
              width: "34px", height: "34px", borderRadius: "8px",
              background: "#00E5FF",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(0,229,255,0.4)",
            }}>
              <Zap size={18} color="#050816" fill="#050816" />
            </div>
            <span style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.5px", color: "#fff" }}>
              Shop<span style={{
                background: "linear-gradient(135deg, #00E5FF, #7C3AED)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>Nova X</span>
            </span>
          </motion.a>

          {/* Desktop Nav Links */}
          <div style={{ display: "flex", alignItems: "center", gap: "36px" }} className="hidden md:flex">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                style={{
                  fontSize: "14px", color: "#94A3B8",
                  textDecoration: "none", transition: "color 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#00E5FF")}
                onMouseLeave={e => (e.currentTarget.style.color = "#94A3B8")}
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          {/* Right Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }} className="hidden md:flex">

            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = "/search"}
              style={{
                width: "38px", height: "38px", borderRadius: "8px",
                background: "transparent", border: "none",
                cursor: "pointer", display: "flex",
                alignItems: "center", justifyContent: "center",
                color: "#94A3B8",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#111827")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <Search size={17} />
            </motion.button>

            {/* Bell */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = "/dashboard"}
              style={{
                width: "38px", height: "38px", borderRadius: "8px",
                background: "transparent", border: "none",
                cursor: "pointer", display: "flex",
                alignItems: "center", justifyContent: "center",
                color: "#94A3B8", position: "relative",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#111827")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <Bell size={17} />
              <span style={{
                position: "absolute", top: "8px", right: "8px",
                width: "6px", height: "6px", borderRadius: "50%",
                background: "#00E5FF",
              }} />
            </motion.button>

            {/* Cart */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = "/checkout"}
              style={{
                width: "38px", height: "38px", borderRadius: "8px",
                background: "transparent", border: "none",
                cursor: "pointer", display: "flex",
                alignItems: "center", justifyContent: "center",
                color: "#94A3B8",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#111827")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <ShoppingBag size={17} />
            </motion.button>

            {/* Divider */}
            <div style={{
              width: "1px", height: "24px",
              background: "rgba(255,255,255,0.08)", margin: "0 4px",
            }} />

            {/* Sign In */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = "/auth/login"}
              style={{
                padding: "8px 18px", background: "transparent",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "8px", color: "#fff",
                fontSize: "14px", fontWeight: 500, cursor: "pointer",
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(0,229,255,0.4)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
            >
              Sign In
            </motion.button>

            {/* Get Started */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,229,255,0.5)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = "/auth/register"}
              style={{
                padding: "8px 20px", background: "#00E5FF",
                border: "none", borderRadius: "8px",
                color: "#050816", fontSize: "14px",
                fontWeight: 700, cursor: "pointer",
              }}
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "transparent", border: "none",
              color: "#94A3B8", cursor: "pointer",
            }}
            className="md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: "fixed", top: "72px", left: 0, right: 0, zIndex: 40,
              background: "rgba(11,17,32,0.97)",
              backdropFilter: "blur(12px)",
              borderBottom: "1px solid rgba(0,229,255,0.1)",
              padding: "24px 32px",
              display: "flex", flexDirection: "column", gap: "16px",
            }}
          >
            {navLinks.map(link => (
              <a key={link.name} href={link.href}
                style={{ color: "#94A3B8", textDecoration: "none", fontSize: "15px" }}
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div style={{
              borderTop: "1px solid rgba(255,255,255,0.06)",
              paddingTop: "16px", display: "flex",
              flexDirection: "column", gap: "10px",
            }}>
              <button
                onClick={() => window.location.href = "/auth/login"}
                style={{
                  padding: "10px", background: "transparent",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "8px", color: "#fff",
                  fontSize: "14px", cursor: "pointer",
                }}
              >
                Sign In
              </button>
              <button
                onClick={() => window.location.href = "/auth/register"}
                style={{
                  padding: "10px", background: "#00E5FF",
                  border: "none", borderRadius: "8px",
                  color: "#050816", fontSize: "14px",
                  fontWeight: 700, cursor: "pointer",
                }}
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}