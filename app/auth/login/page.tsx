"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight, ChevronDown, Shield, Store, User } from "lucide-react";
import { signIn } from "next-auth/react";

const roles = [
  {
    id: "customer",
    label: "Customer",
    icon: User,
    color: "#00E5FF",
    desc: "Shop and track orders",
    redirect: "/dashboard",
  },
  {
    id: "vendor",
    label: "Vendor",
    icon: Store,
    color: "#22C55E",
    desc: "Manage your store",
    redirect: "/vendor",
  },
  {
    id: "admin",
    label: "Super Admin",
    icon: Shield,
    color: "#7C3AED",
    desc: "Full platform control",
    redirect: "/admin",
  },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      window.location.href = selectedRole.redirect;
    }, 1500);
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#050816",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      backgroundImage: `
        linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)
      `,
      backgroundSize: "50px 50px",
      position: "relative",
      overflow: "hidden",
      fontFamily: "Inter, sans-serif",
    }}>

      {/* Background blobs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{
          position: "absolute", top: "-100px", left: "-100px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: `radial-gradient(circle, ${selectedRole.color}20 0%, transparent 70%)`,
          pointerEvents: "none", transition: "background 0.5s",
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        style={{
          position: "absolute", bottom: "-100px", right: "-100px",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{ width: "100%", maxWidth: "440px", position: "relative", zIndex: 10 }}
      >
        {/* Logo */}
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "center", gap: "10px", marginBottom: "40px",
        }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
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
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>Nova X</span>
            </span>
          </a>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(17,24,39,0.8)",
          backdropFilter: "blur(20px)",
          border: `1px solid ${selectedRole.color}25`,
          borderRadius: "24px",
          padding: "40px",
          boxShadow: `0 0 60px ${selectedRole.color}08`,
          transition: "border-color 0.3s, box-shadow 0.3s",
        }}>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <h1 style={{
              fontSize: "26px", fontWeight: 800,
              color: "#fff", marginBottom: "8px", letterSpacing: "-0.5px",
            }}>
              Welcome back
            </h1>
            <p style={{ fontSize: "14px", color: "#94A3B8" }}>
              Sign in to your ShopNova X account
            </p>
          </div>

          {/* Role Selector */}
          <div style={{ marginBottom: "24px", position: "relative" }}>
            <label style={{
              display: "block", fontSize: "12px",
              color: "#94A3B8", marginBottom: "8px",
              fontWeight: 500, letterSpacing: "0.5px",
            }}>
              SIGN IN AS
            </label>
            <motion.button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              whileTap={{ scale: 0.98 }}
              style={{
                width: "100%", padding: "13px 16px",
                background: "#0B1120",
                border: `1px solid ${selectedRole.color}40`,
                borderRadius: "12px", color: "#fff",
                fontSize: "14px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: "12px",
                boxShadow: `0 0 15px ${selectedRole.color}10`,
              }}
            >
              <div style={{
                width: "32px", height: "32px", borderRadius: "8px",
                background: `${selectedRole.color}15`,
                border: `1px solid ${selectedRole.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <selectedRole.icon size={16} color={selectedRole.color} />
              </div>
              <div style={{ flex: 1, textAlign: "left" }}>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>
                  {selectedRole.label}
                </div>
                <div style={{ fontSize: "11px", color: "#94A3B8" }}>
                  {selectedRole.desc}
                </div>
              </div>
              <motion.div
                animate={{ rotate: dropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} color="#94A3B8" />
              </motion.div>
            </motion.button>

            {/* Dropdown */}
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: "absolute", top: "calc(100% + 8px)",
                    left: 0, right: 0, zIndex: 100,
                    background: "#111827",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "14px",
                    overflow: "hidden",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                  }}
                >
                  {roles.map((role, i) => (
                    <motion.button
                      key={role.id}
                      onClick={() => {
                        setSelectedRole(role);
                        setDropdownOpen(false);
                        setError("");
                      }}
                      whileHover={{ background: "rgba(255,255,255,0.04)" }}
                      style={{
                        width: "100%", padding: "13px 16px",
                        background: selectedRole.id === role.id
                          ? `${role.color}10`
                          : "transparent",
                        border: "none",
                        borderBottom: i < roles.length - 1
                          ? "1px solid rgba(255,255,255,0.05)"
                          : "none",
                        cursor: "pointer",
                        display: "flex", alignItems: "center", gap: "12px",
                      }}
                    >
                      <div style={{
                        width: "32px", height: "32px", borderRadius: "8px",
                        background: `${role.color}15`,
                        border: `1px solid ${role.color}30`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0,
                      }}>
                        <role.icon size={16} color={role.color} />
                      </div>
                      <div style={{ flex: 1, textAlign: "left" }}>
                        <div style={{
                          fontSize: "14px", fontWeight: 600,
                          color: selectedRole.id === role.id ? role.color : "#fff",
                        }}>
                          {role.label}
                        </div>
                        <div style={{ fontSize: "11px", color: "#94A3B8" }}>
                          {role.desc}
                        </div>
                      </div>
                      {selectedRole.id === role.id && (
                        <div style={{
                          width: "6px", height: "6px", borderRadius: "50%",
                          background: role.color,
                          boxShadow: `0 0 6px ${role.color}`,
                        }} />
                      )}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Google Button */}
          <motion.button
            onClick={() => signIn("google", { redirectTo: selectedRole.redirect })}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: "100%", padding: "13px",
              background: "#111827",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px", color: "#fff",
              fontSize: "14px", fontWeight: 600,
              cursor: "pointer",
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: "10px",
              marginBottom: "20px",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
              <path d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.175 0 7.548 0 9s.348 2.825.957 4.039l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.166 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </motion.button>

          {/* Divider */}
          <div style={{
            display: "flex", alignItems: "center",
            gap: "12px", marginBottom: "20px",
          }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
            <span style={{ fontSize: "12px", color: "#94A3B8" }}>or continue with email</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
          </div>

          {/* Email */}
          <div style={{ marginBottom: "16px" }}>
            <label style={{
              display: "block", fontSize: "13px",
              color: "#94A3B8", marginBottom: "8px", fontWeight: 500,
            }}>
              Email address
            </label>
            <div style={{ position: "relative" }}>
              <Mail size={16} color="#94A3B8" style={{
                position: "absolute", left: "14px",
                top: "50%", transform: "translateY(-50%)",
              }} />
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(""); }}
                placeholder="you@example.com"
                style={{
                  width: "100%", padding: "13px 14px 13px 42px",
                  background: "#0B1120",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", color: "#fff",
                  fontSize: "14px", outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = `${selectedRole.color}60`}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: "12px" }}>
            <label style={{
              display: "block", fontSize: "13px",
              color: "#94A3B8", marginBottom: "8px", fontWeight: 500,
            }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <Lock size={16} color="#94A3B8" style={{
                position: "absolute", left: "14px",
                top: "50%", transform: "translateY(-50%)",
              }} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => { setPassword(e.target.value); setError(""); }}
                placeholder="••••••••"
                style={{
                  width: "100%", padding: "13px 42px 13px 42px",
                  background: "#0B1120",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", color: "#fff",
                  fontSize: "14px", outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = `${selectedRole.color}60`}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute", right: "14px",
                  top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none",
                  cursor: "pointer", color: "#94A3B8",
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Forgot */}
          <div style={{ textAlign: "right", marginBottom: "20px" }}>
            <a href="#" style={{
              fontSize: "13px",
              color: selectedRole.color,
              textDecoration: "none",
            }}>
              Forgot password?
            </a>
          </div>

          {/* Error message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                style={{
                  padding: "10px 14px",
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: "10px",
                  fontSize: "13px",
                  color: "#EF4444",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                ⚠️ {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <motion.button
            onClick={handleLogin}
            whileHover={{ scale: 1.02, boxShadow: `0 0 30px ${selectedRole.color}40` }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: "100%", padding: "14px",
              background: loading ? `${selectedRole.color}80` : selectedRole.color,
              border: "none", borderRadius: "12px",
              color: selectedRole.id === "admin" ? "#fff" : "#050816",
              fontSize: "15px", fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: "8px",
              transition: "all 0.2s",
            }}
          >
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                style={{
                  width: "18px", height: "18px",
                  border: `2px solid ${selectedRole.id === "admin" ? "#fff" : "#050816"}`,
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                }}
              />
            ) : (
              <>
                <selectedRole.icon size={17} />
                Sign In as {selectedRole.label}
                <ArrowRight size={17} />
              </>
            )}
          </motion.button>

          {/* Role hint */}
          <div style={{
            marginTop: "16px", padding: "12px 16px",
            background: `${selectedRole.color}08`,
            border: `1px solid ${selectedRole.color}20`,
            borderRadius: "10px",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            <selectedRole.icon size={14} color={selectedRole.color} />
            <span style={{ fontSize: "12px", color: "#94A3B8" }}>
              {selectedRole.id === "customer" && "You'll be redirected to your shopping dashboard"}
              {selectedRole.id === "vendor" && "You'll be redirected to your vendor control panel"}
              {selectedRole.id === "admin" && "You'll be redirected to the admin control center"}
            </span>
          </div>

          <p style={{
            textAlign: "center", marginTop: "24px",
            fontSize: "14px", color: "#94A3B8",
          }}>
            Don't have an account?{" "}
            <a href="/auth/register" style={{
              color: selectedRole.color,
              textDecoration: "none", fontWeight: 600,
            }}>
              Create one free
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}