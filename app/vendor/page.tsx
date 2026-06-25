"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Package, ShoppingBag, BarChart3,
  Settings, Zap, TrendingUp, TrendingDown,
  ArrowRight, Bell, Plus, Star, Eye,
  DollarSign, Users, Tag, LogOut
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 24000 },
  { month: "May", revenue: 21000 },
  { month: "Jun", revenue: 31000 },
  { month: "Jul", revenue: 28000 },
];

const topProducts = [
  { name: "Premium Headphones", sales: 234, revenue: "$69,966", stock: 45, rating: 4.8 },
  { name: "Mechanical Keyboard", sales: 189, revenue: "$35,721", stock: 23, rating: 4.7 },
  { name: "4K Webcam", sales: 156, revenue: "$20,124", stock: 67, rating: 4.6 },
  { name: "Wireless Charger", sales: 312, revenue: "$15,288", stock: 12, rating: 4.4 },
  { name: "Gaming Mouse", sales: 98, revenue: "$9,702", stock: 89, rating: 4.5 },
];

const recentOrders = [
  { id: "#V-4421", customer: "Sarah J.", amount: "$299", status: "Delivered", time: "2m ago" },
  { id: "#V-4420", customer: "Mike C.", amount: "$189", status: "Processing", time: "15m ago" },
  { id: "#V-4419", customer: "Emma W.", amount: "$129", status: "Shipped", time: "1h ago" },
  { id: "#V-4418", customer: "Alex K.", amount: "$49", status: "Delivered", time: "2h ago" },
];

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Package, label: "Products" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Users, label: "Customers" },
  { icon: Tag, label: "Coupons" },
  { icon: Settings, label: "Settings" },
];

const statusColors: Record<string, string> = {
  Delivered: "#22C55E",
  Processing: "#F59E0B",
  Shipped: "#00E5FF",
  Cancelled: "#EF4444",
};

export default function VendorPanel() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <div style={{
      minHeight: "100vh", backgroundColor: "#050816",
      display: "flex", fontFamily: "Inter, sans-serif",
    }}>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        style={{
          width: "240px", flexShrink: 0,
          background: "#0B1120",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          display: "flex", flexDirection: "column",
          padding: "24px 16px",
          position: "sticky", top: 0, height: "100vh",
          overflowY: "auto",
        }}
      >
        {/* Logo */}
        <a href="/" style={{
          display: "flex", alignItems: "center",
          gap: "10px", textDecoration: "none",
          marginBottom: "32px", padding: "0 8px",
        }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "#22C55E",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 15px rgba(34,197,94,0.4)",
          }}>
            <Zap size={16} color="#fff" fill="#fff" />
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff" }}>ShopNova X</div>
            <div style={{ fontSize: "10px", color: "#22C55E", fontWeight: 600 }}>VENDOR PANEL</div>
          </div>
        </a>

        {/* Vendor card */}
        <div style={{
          background: "#111827",
          border: "1px solid rgba(34,197,94,0.2)",
          borderRadius: "14px", padding: "16px",
          marginBottom: "24px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <div style={{
              width: "40px", height: "40px", borderRadius: "50%",
              background: "linear-gradient(135deg, #22C55E, #00E5FF)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "16px", fontWeight: 700, color: "#050816",
            }}>
              T
            </div>
            <div>
              <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>TechStore Pro</div>
              <div style={{ fontSize: "11px", color: "#94A3B8" }}>Verified Vendor</div>
            </div>
          </div>
          <div style={{
            padding: "8px 12px",
            background: "rgba(34,197,94,0.08)",
            border: "1px solid rgba(34,197,94,0.15)",
            borderRadius: "8px",
            display: "flex", justifyContent: "space-between",
            alignItems: "center",
          }}>
            <span style={{ fontSize: "12px", color: "#94A3B8" }}>Rating</span>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Star size={12} fill="#F59E0B" color="#F59E0B" />
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#fff" }}>4.8</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
          {navItems.map(item => (
            <motion.button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              whileHover={{ x: 4 }}
              style={{
                display: "flex", alignItems: "center",
                gap: "12px", padding: "10px 12px",
                borderRadius: "10px", border: "none",
                background: activeNav === item.label ? "rgba(34,197,94,0.1)" : "transparent",
                color: activeNav === item.label ? "#22C55E" : "#94A3B8",
                fontSize: "14px", fontWeight: activeNav === item.label ? 600 : 400,
                cursor: "pointer", width: "100%", textAlign: "left",
                borderLeft: activeNav === item.label ? "2px solid #22C55E" : "2px solid transparent",
              }}
            >
              <item.icon size={17} />
              {item.label}
            </motion.button>
          ))}
        </div>

        <motion.button
          whileHover={{ x: 4 }}
          onClick={() => window.location.href = "/"}
          style={{
            display: "flex", alignItems: "center",
            gap: "12px", padding: "10px 12px",
            borderRadius: "10px", border: "none",
            background: "transparent", color: "#EF4444",
            fontSize: "14px", cursor: "pointer",
            marginTop: "16px", width: "100%",
          }}
        >
          <LogOut size={17} /> Exit Panel
        </motion.button>
      </motion.aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: "auto" }}>

        {/* Topbar */}
        <div style={{
          position: "sticky", top: 0, zIndex: 40,
          background: "rgba(5,8,22,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "0 32px", height: "64px",
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div>
            <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#fff" }}>
              Vendor Dashboard
            </h2>
            <p style={{ fontSize: "12px", color: "#94A3B8" }}>
              Welcome back, TechStore Pro
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34,197,94,0.4)" }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "9px 18px",
                background: "#22C55E", border: "none",
                borderRadius: "8px", color: "#050816",
                fontSize: "13px", fontWeight: 700,
                cursor: "pointer",
                display: "flex", alignItems: "center", gap: "6px",
              }}
            >
              <Plus size={15} /> Add Product
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              style={{
                width: "36px", height: "36px", borderRadius: "8px",
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", color: "#94A3B8", position: "relative",
              }}
            >
              <Bell size={16} />
              <span style={{
                position: "absolute", top: "8px", right: "8px",
                width: "6px", height: "6px", borderRadius: "50%",
                background: "#EF4444",
              }} />
            </motion.button>
          </div>
        </div>

        <div style={{ padding: "32px" }}>

          {/* Stats */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px", marginBottom: "28px",
          }}>
            {[
              { label: "Total Revenue", value: "$149,801", change: "+22.4%", up: true, icon: DollarSign, color: "#22C55E" },
              { label: "Total Orders", value: "989", change: "+14.2%", up: true, icon: ShoppingBag, color: "#00E5FF" },
              { label: "Total Products", value: "48", change: "+3 this month", up: true, icon: Package, color: "#7C3AED" },
              { label: "Avg Rating", value: "4.8 ★", change: "+0.2 this month", up: true, icon: Star, color: "#F59E0B" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "16px", padding: "20px",
                }}
              >
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "center", marginBottom: "16px",
                }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "10px",
                    background: `${stat.color}15`,
                    border: `1px solid ${stat.color}25`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <stat.icon size={18} color={stat.color} />
                  </div>
                  <div style={{
                    display: "flex", alignItems: "center", gap: "4px",
                    fontSize: "12px", fontWeight: 600,
                    color: stat.up ? "#22C55E" : "#EF4444",
                  }}>
                    {stat.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                    {stat.change}
                  </div>
                </div>
                <div style={{
                  fontSize: "26px", fontWeight: 800,
                  color: "#fff", letterSpacing: "-0.5px", marginBottom: "4px",
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "13px", color: "#94A3B8" }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Charts row */}
          <div style={{
            display: "grid", gridTemplateColumns: "2fr 1fr",
            gap: "20px", marginBottom: "24px",
          }}>

            {/* Revenue chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "16px", padding: "24px",
              }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: "24px",
              }}>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "2px" }}>
                    Revenue Overview
                  </div>
                  <div style={{ fontSize: "12px", color: "#94A3B8" }}>Last 7 months</div>
                </div>
                <div style={{ fontSize: "22px", fontWeight: 800, color: "#22C55E" }}>
                  $149K
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="vendorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{
                    background: "#0B1120", border: "1px solid rgba(34,197,94,0.3)",
                    borderRadius: "8px", color: "#fff", fontSize: "12px",
                  }} />
                  <Area type="monotone" dataKey="revenue" stroke="#22C55E" strokeWidth={2} fill="url(#vendorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Recent orders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "16px", padding: "24px",
              }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: "20px",
              }}>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>
                  Recent Orders
                </div>
                <a href="#" style={{
                  fontSize: "12px", color: "#22C55E",
                  textDecoration: "none",
                  display: "flex", alignItems: "center", gap: "4px",
                }}>
                  All <ArrowRight size={12} />
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {recentOrders.map((order, i) => (
                  <div key={i} style={{
                    padding: "10px 12px",
                    background: "#0B1120", borderRadius: "10px",
                  }}>
                    <div style={{
                      display: "flex", justifyContent: "space-between",
                      marginBottom: "4px",
                    }}>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>
                        {order.customer}
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: 700, color: "#fff" }}>
                        {order.amount}
                      </span>
                    </div>
                    <div style={{
                      display: "flex", justifyContent: "space-between",
                      alignItems: "center",
                    }}>
                      <span style={{ fontSize: "11px", color: "#94A3B8" }}>
                        {order.id} · {order.time}
                      </span>
                      <span style={{
                        fontSize: "10px", fontWeight: 600,
                        color: statusColors[order.status],
                        padding: "2px 8px",
                        background: `${statusColors[order.status]}15`,
                        borderRadius: "999px",
                      }}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Top products table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              background: "#111827",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "16px", padding: "24px",
            }}
          >
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", marginBottom: "20px",
            }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>
                Top Products
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                style={{
                  padding: "7px 14px",
                  background: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: "8px", color: "#22C55E",
                  fontSize: "12px", fontWeight: 600,
                  cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "6px",
                }}
              >
                <Plus size={13} /> Add Product
              </motion.button>
            </div>

            {/* Table header */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
              gap: "16px", padding: "10px 16px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              marginBottom: "8px",
            }}>
              {["Product", "Sales", "Revenue", "Stock", "Rating"].map(h => (
                <div key={h} style={{ fontSize: "11px", color: "#94A3B8", fontWeight: 600, letterSpacing: "0.5px" }}>
                  {h.toUpperCase()}
                </div>
              ))}
            </div>

            {/* Table rows */}
            {topProducts.map((product, i) => (
              <motion.div
                key={i}
                whileHover={{ background: "rgba(255,255,255,0.02)" }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
                  gap: "16px", padding: "14px 16px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{
                    width: "32px", height: "32px", borderRadius: "8px",
                    background: "rgba(34,197,94,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "16px",
                  }}>
                    📦
                  </div>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>
                    {product.name}
                  </span>
                </div>
                <div style={{ fontSize: "13px", color: "#fff", display: "flex", alignItems: "center" }}>
                  {product.sales}
                </div>
                <div style={{ fontSize: "13px", color: "#22C55E", fontWeight: 600, display: "flex", alignItems: "center" }}>
                  {product.revenue}
                </div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <span style={{
                    fontSize: "12px", fontWeight: 600,
                    color: product.stock < 20 ? "#EF4444" : product.stock < 50 ? "#F59E0B" : "#22C55E",
                    padding: "3px 10px",
                    background: product.stock < 20 ? "rgba(239,68,68,0.1)" : product.stock < 50 ? "rgba(245,158,11,0.1)" : "rgba(34,197,94,0.1)",
                    borderRadius: "999px",
                  }}>
                    {product.stock} left
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <Star size={13} fill="#F59E0B" color="#F59E0B" />
                  <span style={{ fontSize: "13px", color: "#fff" }}>{product.rating}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  );
}