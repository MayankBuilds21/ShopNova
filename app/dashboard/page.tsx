"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, ShoppingBag, Heart, ShoppingCart,
  Star, MapPin, Bell, Settings, LogOut, Zap,
  TrendingUp, ArrowRight, ChevronRight,
  Trash2, CheckCircle
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const spendingData = [
  { month: "Jan", amount: 1200 },
  { month: "Feb", amount: 1900 },
  { month: "Mar", amount: 800 },
  { month: "Apr", amount: 2400 },
  { month: "May", amount: 1800 },
  { month: "Jun", amount: 3200 },
  { month: "Jul", amount: 2800 },
];

const recentOrders = [
  { id: "#ORD-001", product: "Premium Wireless Headphones", status: "Delivered", amount: "$299", date: "Jun 12", color: "#22C55E" },
  { id: "#ORD-002", product: "Mechanical Keyboard Pro", status: "Shipped", amount: "$189", date: "Jun 15", color: "#00E5FF" },
  { id: "#ORD-003", product: "4K Webcam Ultra", status: "Processing", amount: "$129", date: "Jun 17", color: "#F59E0B" },
  { id: "#ORD-004", product: "Ergonomic Mouse X1", status: "Delivered", amount: "$79", date: "Jun 10", color: "#22C55E" },
];

const wishlistItems = [
  { id: 1, name: "Gaming Monitor 165Hz", price: "$549", original: "$699", image: "🖥️" },
  { id: 2, name: "Smart Running Shoes", price: "$159", original: "$199", image: "👟" },
  { id: 3, name: "Minimalist Leather Watch", price: "$219", original: "$299", image: "⌚" },
  { id: 4, name: "Skincare Glow Kit", price: "$89", original: "$129", image: "✨" },
];

const cartItems = [
  { id: 1, name: "Premium Wireless Headphones", price: 299, qty: 1, image: "🎧" },
  { id: 2, name: "Mechanical Keyboard Pro X", price: 189, qty: 1, image: "⌨️" },
];

const notifications = [
  { title: "Order Delivered!", desc: "Your order #ORD-001 has been delivered.", time: "2h ago", color: "#22C55E", read: false },
  { title: "Shipment Update", desc: "Order #ORD-002 is out for delivery.", time: "5h ago", color: "#00E5FF", read: false },
  { title: "Flash Sale!", desc: "50% off on Electronics — Today only!", time: "1d ago", color: "#F59E0B", read: true },
  { title: "Reward Points", desc: "You earned 120 XP points this week.", time: "2d ago", color: "#7C3AED", read: true },
];

const navItems = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: Heart, label: "Wishlist" },
  { icon: ShoppingCart, label: "Cart" },
  { icon: Star, label: "Rewards" },
  { icon: MapPin, label: "Addresses" },
  { icon: Bell, label: "Notifications" },
];

function SettingsPanel() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [phone, setPhone] = useState("+91 9876543210");
  const [dob, setDob] = useState("March 15, 1995");
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [saved, setSaved] = useState(false);
  const [passError, setPassError] = useState("");
  const [toggles, setToggles] = useState({
    emailNotif: true,
    smsAlerts: false,
    marketing: true,
    pushNotif: false,
    darkMode: true,
  });

  const handleSave = () => {
    setPassError("");

    if (newPass && newPass.length < 6) {
      setPassError("New password must be at least 6 characters.");
      return;
    }

    if (newPass && newPass !== confirmPass) {
      setPassError("Passwords do not match.");
      return;
    }

    setSaved(true);
    setCurrentPass("");
    setNewPass("");
    setConfirmPass("");
    setTimeout(() => setSaved(false), 3000);
  };

  const toggleKey = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "11px 14px",
    background: "#0B1120",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px", color: "#fff",
    fontSize: "14px", outline: "none",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: "#111827",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "16px", padding: "24px",
      }}
    >
      <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "28px" }}>
        Account Settings
      </div>

      {/* Success banner */}
      <motion.div
        initial={false}
        animate={{
          height: saved ? "auto" : 0,
          opacity: saved ? 1 : 0,
          marginBottom: saved ? "20px" : 0,
        }}
        style={{ overflow: "hidden" }}
      >
        <div style={{
          padding: "12px 16px",
          background: "rgba(34,197,94,0.1)",
          border: "1px solid rgba(34,197,94,0.3)",
          borderRadius: "10px",
          display: "flex", alignItems: "center", gap: "8px",
          fontSize: "13px", color: "#22C55E",
        }}>
          ✅ Settings saved successfully!
        </div>
      </motion.div>

      {/* General */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ fontSize: "13px", fontWeight: 600, color: "#94A3B8", letterSpacing: "0.5px", marginBottom: "14px" }}>
          GENERAL
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Full Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Email</label>
            <input
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Phone</label>
            <input
              value={phone}
              onChange={e => setPhone(e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Date of Birth</label>
            <input
              value={dob}
              onChange={e => setDob(e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
        </div>
      </div>

      {/* Security */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ fontSize: "13px", fontWeight: 600, color: "#94A3B8", letterSpacing: "0.5px", marginBottom: "14px" }}>
          SECURITY
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Current Password</label>
            <input
              type="password"
              value={currentPass}
              onChange={e => setCurrentPass(e.target.value)}
              placeholder="••••••••"
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>New Password</label>
            <input
              type="password"
              value={newPass}
              onChange={e => { setNewPass(e.target.value); setPassError(""); }}
              placeholder="••••••••"
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
          <div style={{ gridColumn: "span 2" }}>
            <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Confirm New Password</label>
            <input
              type="password"
              value={confirmPass}
              onChange={e => { setConfirmPass(e.target.value); setPassError(""); }}
              placeholder="••••••••"
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>
        </div>

        {passError && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              marginTop: "12px", padding: "10px 14px",
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: "10px", fontSize: "13px", color: "#EF4444",
            }}
          >
            ⚠️ {passError}
          </motion.div>
        )}
      </div>

      {/* Preferences */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ fontSize: "13px", fontWeight: 600, color: "#94A3B8", letterSpacing: "0.5px", marginBottom: "14px" }}>
          PREFERENCES
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {[
            { label: "Email notifications", key: "emailNotif" as const },
            { label: "SMS alerts", key: "smsAlerts" as const },
            { label: "Marketing emails", key: "marketing" as const },
            { label: "Push notifications", key: "pushNotif" as const },
            { label: "Dark mode", key: "darkMode" as const },
          ].map(item => (
            <div
              key={item.key}
              style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", padding: "12px 16px",
                background: "#0B1120", borderRadius: "10px",
              }}
            >
              <span style={{ fontSize: "14px", color: "#fff" }}>{item.label}</span>
              <motion.div
                onClick={() => toggleKey(item.key)}
                whileTap={{ scale: 0.9 }}
                style={{
                  width: "44px", height: "24px",
                  background: toggles[item.key] ? "#00E5FF" : "#111827",
                  borderRadius: "999px", position: "relative",
                  cursor: "pointer",
                  border: toggles[item.key] ? "none" : "1px solid rgba(255,255,255,0.1)",
                  transition: "background 0.2s",
                  boxShadow: toggles[item.key] ? "0 0 10px rgba(0,229,255,0.3)" : "none",
                }}
              >
                <motion.div
                  animate={{ left: toggles[item.key] ? "22px" : "3px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  style={{
                    position: "absolute", top: "3px",
                    width: "16px", height: "16px",
                    background: "#fff", borderRadius: "50%",
                  }}
                />
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{ fontSize: "13px", fontWeight: 600, color: "#EF4444", letterSpacing: "0.5px", marginBottom: "14px" }}>
          DANGER ZONE
        </div>
        <div style={{
          padding: "16px",
          background: "rgba(239,68,68,0.05)",
          border: "1px solid rgba(239,68,68,0.2)",
          borderRadius: "12px",
          display: "flex", alignItems: "center",
          justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
        }}>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff", marginBottom: "4px" }}>Delete Account</div>
            <div style={{ fontSize: "12px", color: "#94A3B8" }}>Permanently delete your account and all data.</div>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "9px 18px",
              background: "transparent",
              border: "1px solid rgba(239,68,68,0.4)",
              borderRadius: "10px", color: "#EF4444",
              fontSize: "13px", fontWeight: 600, cursor: "pointer",
            }}
          >
            Delete Account
          </motion.button>
        </div>
      </div>

      {/* Save */}
      <motion.button
        onClick={handleSave}
        whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,229,255,0.4)" }}
        whileTap={{ scale: 0.98 }}
        style={{
          width: "100%", padding: "14px",
          background: "#00E5FF", border: "none",
          borderRadius: "12px", color: "#050816",
          fontSize: "15px", fontWeight: 700,
          cursor: "pointer",
          display: "flex", alignItems: "center",
          justifyContent: "center", gap: "8px",
        }}
      >
        <CheckCircle size={18} /> Save All Changes
      </motion.button>
    </motion.div>
  );
}

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [cartQty, setCartQty] = useState<Record<number, number>>({ 1: 1, 2: 1 });

  const card = (children: React.ReactNode, delay = 0) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      style={{
        background: "#111827",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "16px", padding: "24px",
      }}
    >
      {children}
    </motion.div>
  );

  const renderContent = () => {
    switch (activeNav) {

      case "Overview":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
              {[
                { label: "Total Orders", value: "24", icon: ShoppingBag, color: "#00E5FF", change: "+3 this month" },
                { label: "Total Spent", value: "$1,840", icon: TrendingUp, color: "#7C3AED", change: "+$320 this month" },
                { label: "Wishlist Items", value: "12", icon: Heart, color: "#EF4444", change: "2 on sale now" },
                { label: "Reward Points", value: "4,280", icon: Star, color: "#F59E0B", change: "+120 this week" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px", padding: "20px" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px" }}>
                    <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: `${stat.color}15`, border: `1px solid ${stat.color}25`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <stat.icon size={18} color={stat.color} />
                    </div>
                    <ChevronRight size={16} color="#94A3B8" />
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: 800, color: "#fff", marginBottom: "4px" }}>{stat.value}</div>
                  <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "4px" }}>{stat.label}</div>
                  <div style={{ fontSize: "11px", color: stat.color }}>{stat.change}</div>
                </motion.div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {card(
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                    <div>
                      <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>Spending Overview</div>
                      <div style={{ fontSize: "12px", color: "#94A3B8" }}>Last 7 months</div>
                    </div>
                    <div style={{ fontSize: "20px", fontWeight: 800, color: "#00E5FF" }}>$1,840</div>
                  </div>
                  <ResponsiveContainer width="100%" height={160}>
                    <AreaChart data={spendingData}>
                      <defs>
                        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#00E5FF" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis hide />
                      <Tooltip contentStyle={{ background: "#0B1120", border: "1px solid rgba(0,229,255,0.2)", borderRadius: "8px", color: "#fff" }} />
                      <Area type="monotone" dataKey="amount" stroke="#00E5FF" strokeWidth={2} fill="url(#grad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </>
              )}

              {card(
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                    <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>Recent Orders</div>
                    <button onClick={() => setActiveNav("Orders")} style={{ fontSize: "12px", color: "#00E5FF", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                      View all <ArrowRight size={12} />
                    </button>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {recentOrders.map((order, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "#0B1120", borderRadius: "10px" }}>
                        <div>
                          <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>{order.product}</div>
                          <div style={{ fontSize: "11px", color: "#94A3B8" }}>{order.id} · {order.date}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: "14px", fontWeight: 700, color: "#fff" }}>{order.amount}</div>
                          <div style={{ fontSize: "11px", color: order.color, padding: "2px 8px", background: `${order.color}15`, borderRadius: "999px" }}>{order.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{
                background: "linear-gradient(135deg, rgba(0,229,255,0.08), rgba(124,58,237,0.08))",
                border: "1px solid rgba(0,229,255,0.2)",
                borderRadius: "16px", padding: "24px",
                display: "flex", alignItems: "center",
                justifyContent: "space-between", flexWrap: "wrap", gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "linear-gradient(135deg, #00E5FF, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Zap size={20} color="#050816" fill="#050816" />
                </div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "4px" }}>AI has 8 personalized picks for you</div>
                  <div style={{ fontSize: "13px", color: "#94A3B8" }}>Based on your purchase history and browsing behavior</div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => window.location.href = "/search"}
                style={{ padding: "10px 20px", background: "#00E5FF", border: "none", borderRadius: "10px", color: "#050816", fontSize: "14px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
              >
                View Picks <ArrowRight size={15} />
              </motion.button>
            </motion.div>
          </div>
        );

      case "Orders":
        return card(
          <>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>My Orders</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {recentOrders.map((order, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px", background: "#0B1120", borderRadius: "12px", cursor: "pointer" }}
                  onClick={() => window.location.href = `/orders/9921`}
                >
                  <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#111827", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>📦</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff", marginBottom: "4px" }}>{order.product}</div>
                    <div style={{ fontSize: "12px", color: "#94A3B8" }}>{order.id} · {order.date}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>{order.amount}</div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: order.color, padding: "3px 10px", background: `${order.color}15`, borderRadius: "999px" }}>{order.status}</div>
                  </div>
                  <ChevronRight size={16} color="#94A3B8" />
                </motion.div>
              ))}
            </div>
          </>
        );

      case "Wishlist":
        return card(
          <>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>My Wishlist ({wishlistItems.length})</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px" }}>
              {wishlistItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  style={{ background: "#0B1120", borderRadius: "14px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div style={{ height: "120px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px", background: "#111827" }}>{item.image}</div>
                  <div style={{ padding: "14px" }}>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff", marginBottom: "6px" }}>{item.name}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                      <span style={{ fontSize: "16px", fontWeight: 800, color: "#fff" }}>{item.price}</span>
                      <span style={{ fontSize: "12px", color: "#94A3B8", textDecoration: "line-through" }}>{item.original}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      onClick={() => window.location.href = "/marketplace"}
                      style={{ width: "100%", padding: "8px", background: "#00E5FF", border: "none", borderRadius: "8px", color: "#050816", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        );

      case "Cart":
        const total = cartItems.reduce((s, i) => s + i.price * (cartQty[i.id] || 1), 0);
        return card(
          <>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>My Cart ({cartItems.length} items)</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "24px" }}>
              {cartItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px", background: "#0B1120", borderRadius: "12px" }}
                >
                  <div style={{ width: "52px", height: "52px", background: "#111827", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" }}>{item.image}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff", marginBottom: "6px" }}>{item.name}</div>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <button onClick={() => setCartQty(q => ({ ...q, [item.id]: Math.max(1, (q[item.id] || 1) - 1) }))} style={{ width: "28px", height: "28px", background: "#111827", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px 0 0 6px", color: "#fff", cursor: "pointer", fontSize: "16px" }}>-</button>
                      <div style={{ width: "36px", height: "28px", background: "#0B1120", border: "1px solid rgba(255,255,255,0.1)", borderLeft: "none", borderRight: "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#fff" }}>{cartQty[item.id] || 1}</div>
                      <button onClick={() => setCartQty(q => ({ ...q, [item.id]: (q[item.id] || 1) + 1 }))} style={{ width: "28px", height: "28px", background: "#111827", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "0 6px 6px 0", color: "#fff", cursor: "pointer", fontSize: "16px" }}>+</button>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "16px", fontWeight: 800, color: "#fff", marginBottom: "8px" }}>${item.price * (cartQty[item.id] || 1)}</div>
                    <button style={{ background: "none", border: "none", cursor: "pointer", color: "#EF4444" }}><Trash2 size={15} /></button>
                  </div>
                </motion.div>
              ))}
            </div>
            <div style={{ padding: "20px", background: "#0B1120", borderRadius: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#94A3B8", marginBottom: "10px" }}>
                <span>Subtotal</span><span style={{ color: "#fff" }}>${total}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#94A3B8", marginBottom: "16px" }}>
                <span>Shipping</span><span style={{ color: "#22C55E" }}>Free</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", fontWeight: 800, color: "#fff", marginBottom: "16px" }}>
                <span>Total</span><span style={{ color: "#00E5FF" }}>${total}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0,229,255,0.4)" }}
                onClick={() => window.location.href = "/checkout"}
                style={{ width: "100%", padding: "14px", background: "#00E5FF", border: "none", borderRadius: "12px", color: "#050816", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}
              >
                Proceed to Checkout
              </motion.button>
            </div>
          </>
        );

      case "Rewards":
        return card(
          <>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>Rewards & Loyalty</div>
            <div style={{ background: "linear-gradient(135deg, #7C3AED, #00E5FF)", borderRadius: "16px", padding: "28px", marginBottom: "24px", textAlign: "center" }}>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)", marginBottom: "8px", letterSpacing: "1px" }}>TOTAL XP POINTS</div>
              <div style={{ fontSize: "52px", fontWeight: 800, color: "#fff", letterSpacing: "-2px", marginBottom: "8px" }}>4,280</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>Gold Member · 720 XP to Platinum</div>
              <div style={{ height: "6px", background: "rgba(255,255,255,0.2)", borderRadius: "999px", marginTop: "16px" }}>
                <div style={{ height: "100%", width: "86%", background: "#fff", borderRadius: "999px" }} />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
              {[
                { label: "Orders", points: "+50 XP each", icon: "📦" },
                { label: "Reviews", points: "+20 XP each", icon: "⭐" },
                { label: "Referrals", points: "+200 XP each", icon: "👥" },
              ].map((r, i) => (
                <div key={i} style={{ padding: "16px", background: "#0B1120", borderRadius: "12px", textAlign: "center" }}>
                  <div style={{ fontSize: "28px", marginBottom: "8px" }}>{r.icon}</div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff", marginBottom: "4px" }}>{r.label}</div>
                  <div style={{ fontSize: "11px", color: "#7C3AED", fontWeight: 600 }}>{r.points}</div>
                </div>
              ))}
            </div>
          </>
        );

      case "Addresses":
        return card(
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff" }}>Saved Addresses</div>
              <motion.button whileHover={{ scale: 1.05 }} style={{ padding: "8px 16px", background: "#00E5FF", border: "none", borderRadius: "8px", color: "#050816", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>+ Add New</motion.button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { label: "Home", address: "123 Main Street, Andheri West, Mumbai, Maharashtra 400058", default: true },
                { label: "Office", address: "456 Business Park, BKC, Mumbai, Maharashtra 400051", default: false },
              ].map((addr, i) => (
                <div key={i} style={{ padding: "18px", background: "#0B1120", borderRadius: "12px", border: addr.default ? "1px solid rgba(0,229,255,0.3)" : "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <MapPin size={15} color="#00E5FF" />
                      <span style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>{addr.label}</span>
                      {addr.default && <span style={{ fontSize: "10px", padding: "2px 8px", background: "rgba(0,229,255,0.1)", color: "#00E5FF", borderRadius: "999px", fontWeight: 600 }}>DEFAULT</span>}
                    </div>
                    <button style={{ background: "none", border: "none", cursor: "pointer", color: "#94A3B8", fontSize: "13px" }}>Edit</button>
                  </div>
                  <div style={{ fontSize: "13px", color: "#94A3B8" }}>{addr.address}</div>
                </div>
              ))}
            </div>
          </>
        );

      case "Notifications":
        return card(
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff" }}>Notifications</div>
              <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: "13px", color: "#00E5FF" }}>Mark all read</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {notifications.map((n, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    display: "flex", gap: "14px", padding: "16px",
                    background: n.read ? "#0B1120" : `${n.color}08`,
                    borderRadius: "12px",
                    border: `1px solid ${n.read ? "rgba(255,255,255,0.06)" : `${n.color}25`}`,
                  }}
                >
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: `${n.color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Bell size={16} color={n.color} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff", marginBottom: "4px" }}>{n.title}</div>
                      {!n.read && <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: n.color, flexShrink: 0, marginTop: "4px" }} />}
                    </div>
                    <div style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "4px" }}>{n.desc}</div>
                    <div style={{ fontSize: "11px", color: "#94A3B8" }}>{n.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        );

      case "Settings":
        return <SettingsPanel />;

      default:
        return null;
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#050816", display: "flex", fontFamily: "Inter, sans-serif" }}>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        style={{
          width: "260px", background: "#0B1120",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          padding: "24px 16px", display: "flex",
          flexDirection: "column", position: "sticky",
          top: 0, height: "100vh", overflowY: "auto",
        }}
      >
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "40px", textDecoration: "none" }}>
          <div style={{ width: "32px", height: "32px", background: "#00E5FF", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 15px rgba(0,229,255,0.4)" }}>
            <Zap size={16} color="#050816" fill="#050816" />
          </div>
          <span style={{ fontSize: "16px", fontWeight: 700, color: "#fff" }}>
            Shop<span style={{ background: "linear-gradient(135deg, #00E5FF, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Nova X</span>
          </span>
        </a>

        {/* User card */}
        <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "16px", marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "linear-gradient(135deg, #00E5FF, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: 700, color: "#050816", flexShrink: 0 }}>J</div>
            <div>
              <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>John Doe</div>
              <div style={{ fontSize: "12px", color: "#94A3B8" }}>Pro Member</div>
            </div>
          </div>
          <div style={{ marginTop: "12px", padding: "8px", background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.15)", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#94A3B8" }}>XP Points</span>
            <span style={{ fontSize: "13px", fontWeight: 700, color: "#00E5FF" }}>4,280</span>
          </div>
        </div>

        {/* Nav */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
          {navItems.map(item => (
            <motion.button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "10px 12px", borderRadius: "10px", border: "none",
                background: activeNav === item.label ? "rgba(0,229,255,0.1)" : "transparent",
                color: activeNav === item.label ? "#00E5FF" : "#94A3B8",
                fontSize: "14px", fontWeight: activeNav === item.label ? 600 : 400,
                cursor: "pointer", textAlign: "left", width: "100%",
                borderLeft: activeNav === item.label ? "2px solid #00E5FF" : "2px solid transparent",
              }}
            >
              <item.icon size={17} />
              {item.label}
            </motion.button>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <motion.button
            onClick={() => setActiveNav("Settings")}
            whileHover={{ x: 4 }}
            style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "10px 12px", borderRadius: "10px", border: "none",
              background: activeNav === "Settings" ? "rgba(0,229,255,0.1)" : "transparent",
              color: activeNav === "Settings" ? "#00E5FF" : "#94A3B8",
              fontSize: "14px", cursor: "pointer", width: "100%",
              marginBottom: "4px",
              borderLeft: activeNav === "Settings" ? "2px solid #00E5FF" : "2px solid transparent",
            }}
          >
            <Settings size={17} /> Settings
          </motion.button>

          <motion.button
            whileHover={{ x: 4 }}
            onClick={() => window.location.href = "/auth/login"}
            style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "10px 12px", borderRadius: "10px", border: "none",
              background: "transparent", color: "#EF4444",
              fontSize: "14px", cursor: "pointer", width: "100%",
            }}
          >
            <LogOut size={17} /> Sign Out
          </motion.button>
        </div>
      </motion.aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: "auto", padding: "32px" }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px" }}
        >
          <div>
            <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#fff", letterSpacing: "-0.5px", marginBottom: "4px" }}>
              {activeNav === "Overview" ? "Good morning, John 👋" : activeNav}
            </h1>
            <p style={{ fontSize: "14px", color: "#94A3B8" }}>
              {activeNav === "Overview" ? "Here's what's happening with your account today." : `Manage your ${activeNav.toLowerCase()}`}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,229,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = "/marketplace"}
            style={{ padding: "10px 20px", background: "#00E5FF", border: "none", borderRadius: "10px", color: "#050816", fontSize: "14px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
          >
            <ShoppingBag size={15} /> Shop Now
          </motion.button>
        </motion.div>

        {renderContent()}
      </main>
    </div>
  );
}