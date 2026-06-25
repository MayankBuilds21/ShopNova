"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Package, ShoppingBag, Users,
  BarChart3, Settings, Shield, Zap, TrendingUp,
  TrendingDown, ArrowRight, Bell, Search,
  DollarSign, Eye, AlertTriangle, CheckCircle
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 42000, orders: 320 },
  { month: "Feb", revenue: 58000, orders: 410 },
  { month: "Mar", revenue: 51000, orders: 380 },
  { month: "Apr", revenue: 73000, orders: 520 },
  { month: "May", revenue: 68000, orders: 490 },
  { month: "Jun", revenue: 91000, orders: 640 },
  { month: "Jul", revenue: 84000, orders: 590 },
];

const recentOrders = [
  { id: "#ORD-8821", customer: "Sarah Johnson", product: "Premium Headphones", amount: "$299", status: "Delivered", time: "2m ago" },
  { id: "#ORD-8820", customer: "Mike Chen", product: "Gaming Monitor", amount: "$549", status: "Processing", time: "8m ago" },
  { id: "#ORD-8819", customer: "Emma Wilson", product: "Leather Watch", amount: "$219", status: "Shipped", time: "15m ago" },
  { id: "#ORD-8818", customer: "Alex Kumar", product: "Yoga Mat", amount: "$69", status: "Delivered", time: "22m ago" },
  { id: "#ORD-8817", customer: "Lisa Park", product: "Webcam Ultra", amount: "$129", status: "Cancelled", time: "31m ago" },
];

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Package, label: "Products" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: Users, label: "Customers" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Shield, label: "Security" },
  { icon: Settings, label: "Settings" },
];

const statusColors: Record<string, string> = {
  Delivered: "#22C55E",
  Processing: "#F59E0B",
  Shipped: "#00E5FF",
  Cancelled: "#EF4444",
};

export default function AdminPanel() {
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
        }}
      >
        {/* Logo */}
        <a href="/" style={{
          display: "flex", alignItems: "center",
          gap: "10px", textDecoration: "none", marginBottom: "32px", padding: "0 8px",
        }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "#7C3AED",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 15px rgba(124,58,237,0.4)",
          }}>
            <Zap size={16} color="#fff" fill="#fff" />
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff" }}>ShopNova X</div>
            <div style={{ fontSize: "10px", color: "#7C3AED", fontWeight: 600 }}>ADMIN PANEL</div>
          </div>
        </a>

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
                background: activeNav === item.label ? "rgba(124,58,237,0.15)" : "transparent",
                color: activeNav === item.label ? "#7C3AED" : "#94A3B8",
                fontSize: "14px", fontWeight: activeNav === item.label ? 600 : 400,
                cursor: "pointer", width: "100%", textAlign: "left",
                borderLeft: activeNav === item.label ? "2px solid #7C3AED" : "2px solid transparent",
              }}
            >
              <item.icon size={17} />
              {item.label}
            </motion.button>
          ))}
        </div>

        {/* Admin badge */}
        <div style={{
          background: "rgba(124,58,237,0.1)",
          border: "1px solid rgba(124,58,237,0.2)",
          borderRadius: "12px", padding: "14px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "linear-gradient(135deg, #7C3AED, #00E5FF)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "14px", fontWeight: 700, color: "#fff",
            }}>
              A
            </div>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>Super Admin</div>
              <div style={{ fontSize: "11px", color: "#94A3B8" }}>Full Access</div>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: "auto" }}>

        {/* Top bar */}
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
              Admin Dashboard
            </h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ position: "relative" }}>
              <Search size={15} color="#94A3B8" style={{
                position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)",
              }} />
              <input
                placeholder="Search..."
                style={{
                  padding: "8px 16px 8px 36px",
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px", color: "#fff",
                  fontSize: "13px", outline: "none", width: "200px",
                }}
              />
            </div>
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
            <a href="/" style={{
              padding: "8px 16px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px", color: "#94A3B8",
              fontSize: "13px", cursor: "pointer",
              textDecoration: "none",
            }}>
              ← Back to Site
            </a>
          </div>
        </div>

        <div style={{ padding: "32px" }}>

          {/* Stats */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px", marginBottom: "28px",
          }}>
            {[
              { label: "Total Revenue", value: "$467,200", change: "+18.2%", up: true, icon: DollarSign, color: "#00E5FF" },
              { label: "Total Orders", value: "3,340", change: "+12.5%", up: true, icon: ShoppingBag, color: "#7C3AED" },
              { label: "Total Customers", value: "94,210", change: "+8.1%", up: true, icon: Users, color: "#22C55E" },
              { label: "Avg Order Value", value: "$139.9", change: "-2.3%", up: false, icon: BarChart3, color: "#F59E0B" },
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
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between", marginBottom: "16px",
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
                display: "flex", alignItems: "center",
                justifyContent: "space-between", marginBottom: "24px",
              }}>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "2px" }}>
                    Revenue Overview
                  </div>
                  <div style={{ fontSize: "12px", color: "#94A3B8" }}>Last 7 months</div>
                </div>
                <div style={{
                  fontSize: "22px", fontWeight: 800, color: "#7C3AED",
                }}>
                  $467K
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="adminRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{
                    background: "#0B1120", border: "1px solid rgba(124,58,237,0.3)",
                    borderRadius: "8px", color: "#fff", fontSize: "12px",
                  }} />
                  <Area type="monotone" dataKey="revenue" stroke="#7C3AED" strokeWidth={2} fill="url(#adminRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Orders chart */}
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
              <div style={{ marginBottom: "24px" }}>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "2px" }}>
                  Orders
                </div>
                <div style={{ fontSize: "12px", color: "#94A3B8" }}>Monthly breakdown</div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={revenueData}>
                  <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{
                    background: "#0B1120", border: "1px solid rgba(0,229,255,0.3)",
                    borderRadius: "8px", color: "#fff", fontSize: "12px",
                  }} />
                  <Bar dataKey="orders" fill="#00E5FF" radius={[4, 4, 0, 0]} opacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Recent orders + Alerts */}
          <div style={{
            display: "grid", gridTemplateColumns: "2fr 1fr",
            gap: "20px",
          }}>

            {/* Recent orders */}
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
                display: "flex", alignItems: "center",
                justifyContent: "space-between", marginBottom: "20px",
              }}>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>
                  Recent Orders
                </div>
                <a href="#" style={{
                  fontSize: "12px", color: "#7C3AED",
                  textDecoration: "none", display: "flex",
                  alignItems: "center", gap: "4px",
                }}>
                  View all <ArrowRight size={12} />
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {recentOrders.map((order, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 4 }}
                    style={{
                      display: "flex", alignItems: "center",
                      justifyContent: "space-between",
                      padding: "12px 14px",
                      background: "#0B1120",
                      borderRadius: "10px", cursor: "pointer",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "36px", height: "36px", borderRadius: "50%",
                        background: "linear-gradient(135deg, #7C3AED, #00E5FF)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "13px", fontWeight: 700, color: "#fff", flexShrink: 0,
                      }}>
                        {order.customer[0]}
                      </div>
                      <div>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff", marginBottom: "2px" }}>
                          {order.customer}
                        </div>
                        <div style={{ fontSize: "11px", color: "#94A3B8" }}>
                          {order.id} · {order.product}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff", marginBottom: "4px" }}>
                        {order.amount}
                      </div>
                      <div style={{
                        fontSize: "10px", fontWeight: 600,
                        color: statusColors[order.status],
                        padding: "2px 8px",
                        background: `${statusColors[order.status]}15`,
                        borderRadius: "999px",
                      }}>
                        {order.status}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Alerts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              style={{
                background: "#111827",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "16px", padding: "24px",
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>
                System Alerts
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { icon: AlertTriangle, msg: "Low stock: Headphones (3 left)", color: "#F59E0B", time: "5m ago" },
                  { icon: CheckCircle, msg: "Payment gateway healthy", color: "#22C55E", time: "12m ago" },
                  { icon: AlertTriangle, msg: "Fraud alert: Order #8801", color: "#EF4444", time: "18m ago" },
                  { icon: CheckCircle, msg: "Backup completed", color: "#22C55E", time: "1h ago" },
                  { icon: Eye, msg: "New vendor application", color: "#00E5FF", time: "2h ago" },
                ].map((alert, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "flex-start",
                    gap: "10px", padding: "10px 12px",
                    background: "#0B1120", borderRadius: "10px",
                  }}>
                    <div style={{
                      width: "28px", height: "28px", borderRadius: "8px",
                      background: `${alert.color}15`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <alert.icon size={13} color={alert.color} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: "12px", color: "#fff",
                        marginBottom: "2px", lineHeight: 1.4,
                      }}>
                        {alert.msg}
                      </div>
                      <div style={{ fontSize: "10px", color: "#94A3B8" }}>{alert.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}