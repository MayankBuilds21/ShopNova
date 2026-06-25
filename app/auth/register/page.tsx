"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight, User } from "lucide-react";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleRegister = async () => {
    if (!agreed) return;
    setLoading(true);
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 1500);
  };

  const strength = password.length === 0 ? 0
    : password.length < 6 ? 1
    : password.length < 10 ? 2
    : 3;

  const strengthColors = ["transparent", "#EF4444", "#F59E0B", "#22C55E"];
  const strengthLabels = ["", "Weak", "Fair", "Strong"];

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
    }}>

      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{
          position: "absolute", top: "-100px", right: "-100px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        style={{
          position: "absolute", bottom: "-100px", left: "-100px",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%)",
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
          border: "1px solid rgba(124,58,237,0.2)",
          borderRadius: "24px",
          padding: "40px",
          boxShadow: "0 0 60px rgba(124,58,237,0.06)",
        }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <h1 style={{
              fontSize: "26px", fontWeight: 800,
              color: "#fff", marginBottom: "8px", letterSpacing: "-0.5px",
            }}>
              Create your account
            </h1>
            <p style={{ fontSize: "14px", color: "#94A3B8" }}>
              Join 10,000+ brands on ShopNova X
            </p>
          </div>

          {/* Google */}
          <motion.button
            onClick={() => signIn("google", { redirectTo: "/dashboard" })}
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
              marginBottom: "24px",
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
            gap: "12px", marginBottom: "24px",
          }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
            <span style={{ fontSize: "12px", color: "#94A3B8" }}>or sign up with email</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
          </div>

          {/* Name */}
          <div style={{ marginBottom: "16px" }}>
            <label style={{
              display: "block", fontSize: "13px",
              color: "#94A3B8", marginBottom: "8px", fontWeight: 500,
            }}>
              Full name
            </label>
            <div style={{ position: "relative" }}>
              <User size={16} color="#94A3B8" style={{
                position: "absolute", left: "14px",
                top: "50%", transform: "translateY(-50%)",
              }} />
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="John Doe"
                style={{
                  width: "100%", padding: "13px 14px 13px 42px",
                  background: "#0B1120",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", color: "#fff",
                  fontSize: "14px", outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(124,58,237,0.6)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            </div>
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
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: "100%", padding: "13px 14px 13px 42px",
                  background: "#0B1120",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", color: "#fff",
                  fontSize: "14px", outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(124,58,237,0.6)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: "8px" }}>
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
                onChange={e => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                style={{
                  width: "100%", padding: "13px 42px 13px 42px",
                  background: "#0B1120",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", color: "#fff",
                  fontSize: "14px", outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(124,58,237,0.6)"}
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

          {/* Password strength */}
          {password.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ marginBottom: "20px" }}
            >
              <div style={{ display: "flex", gap: "4px", marginBottom: "6px" }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{
                    flex: 1, height: "3px", borderRadius: "2px",
                    background: i <= strength ? strengthColors[strength] : "rgba(255,255,255,0.1)",
                    transition: "background 0.3s",
                  }} />
                ))}
              </div>
              <div style={{ fontSize: "12px", color: strengthColors[strength] }}>
                {strengthLabels[strength]} password
              </div>
            </motion.div>
          )}

          {/* Terms */}
          <div style={{
            display: "flex", alignItems: "flex-start",
            gap: "10px", marginBottom: "28px",
            marginTop: password.length === 0 ? "20px" : "0",
          }}>
            <div
              onClick={() => setAgreed(!agreed)}
              style={{
                width: "18px", height: "18px", borderRadius: "5px",
                flexShrink: 0,
                border: `2px solid ${agreed ? "#7C3AED" : "rgba(255,255,255,0.2)"}`,
                background: agreed ? "#7C3AED" : "transparent",
                cursor: "pointer", marginTop: "1px",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.2s",
              }}
            >
              {agreed && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </div>
            <span style={{ fontSize: "13px", color: "#94A3B8", lineHeight: 1.5 }}>
              I agree to the{" "}
              <a href="#" style={{ color: "#00E5FF", textDecoration: "none" }}>Terms of Service</a>
              {" "}and{" "}
              <a href="#" style={{ color: "#00E5FF", textDecoration: "none" }}>Privacy Policy</a>
            </span>
          </div>

          {/* Submit */}
          <motion.button
            onClick={handleRegister}
            whileHover={{ scale: agreed ? 1.02 : 1, boxShadow: agreed ? "0 0 30px rgba(124,58,237,0.5)" : "none" }}
            whileTap={{ scale: agreed ? 0.98 : 1 }}
            style={{
              width: "100%", padding: "14px",
              background: !agreed ? "rgba(124,58,237,0.3)" : loading ? "rgba(124,58,237,0.6)" : "#7C3AED",
              border: "none", borderRadius: "12px",
              color: "#fff", fontSize: "15px",
              fontWeight: 700, cursor: !agreed ? "not-allowed" : "pointer",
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
                  border: "2px solid #fff",
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                }}
              />
            ) : (
              <>Create Account <ArrowRight size={17} /></>
            )}
          </motion.button>

          <p style={{
            textAlign: "center", marginTop: "24px",
            fontSize: "14px", color: "#94A3B8",
          }}>
            Already have an account?{" "}
            <a href="/auth/login" style={{ color: "#00E5FF", textDecoration: "none", fontWeight: 600 }}>
              Sign in
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}