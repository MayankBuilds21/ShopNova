"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, ArrowLeft, CreditCard, Lock,
  CheckCircle, Package, Truck, ArrowRight,
  Shield, Tag, RefreshCw
} from "lucide-react";

const cartItems = [
  { id: 1, name: "Premium Wireless Headphones", price: 299, quantity: 1, image: "🎧" },
  { id: 2, name: "Mechanical Keyboard Pro X", price: 189, quantity: 1, image: "⌨️" },
];

const steps = ["Cart", "Shipping", "Payment", "Confirm"];

function PaymentStep({
  payment, setPayment, paymentMethod, setPaymentMethod
}: {
  payment: Record<string, string>;
  setPayment: (p: Record<string, string>) => void;
  paymentMethod: string;
  setPaymentMethod: (m: string) => void;
}) {
  const [upiVerified, setUpiVerified] = useState(false);
  const [upiLoading, setUpiLoading] = useState(false);
  const [couponApplied, setCouponApplied] = useState(false);

  const methods = [
    { id: "card", label: "Credit / Debit Card", icon: "💳", desc: "Visa, Mastercard, RuPay" },
    { id: "upi", label: "UPI", icon: "📱", desc: "GPay, PhonePe, Paytm, BHIM" },
    { id: "cod", label: "Cash on Delivery", icon: "💵", desc: "Pay when you receive" },
    { id: "bank", label: "Net Banking", icon: "🏦", desc: "All major banks supported" },
    { id: "coupon", label: "Gift Card / Coupon", icon: "🎁", desc: "Redeem your voucher" },
    { id: "emi", label: "EMI", icon: "📅", desc: "No-cost EMI available" },
  ];

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 14px",
    background: "#0B1120",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px", color: "#fff",
    fontSize: "14px", outline: "none",
  };

  const banks = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Bank", "Punjab National Bank", "Bank of Baroda"];

  const verifyUpi = () => {
    if (!payment.upiId?.includes("@")) return;
    setUpiLoading(true);
    setTimeout(() => { setUpiLoading(false); setUpiVerified(true); }, 1500);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

      {/* Method selector */}
      <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "24px" }}>
        <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>
          Choose Payment Method
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {methods.map(method => (
            <motion.div
              key={method.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => { setPaymentMethod(method.id); setUpiVerified(false); }}
              style={{
                padding: "14px 16px",
                background: paymentMethod === method.id ? "rgba(0,229,255,0.06)" : "#0B1120",
                border: `1px solid ${paymentMethod === method.id ? "rgba(0,229,255,0.4)" : "rgba(255,255,255,0.06)"}`,
                borderRadius: "12px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: "12px",
                transition: "all 0.2s",
              }}
            >
              <div style={{
                width: "40px", height: "40px", borderRadius: "10px",
                background: paymentMethod === method.id ? "rgba(0,229,255,0.1)" : "#111827",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px", flexShrink: 0,
              }}>
                {method.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "13px", fontWeight: 600, color: paymentMethod === method.id ? "#00E5FF" : "#fff" }}>
                  {method.label}
                </div>
                <div style={{ fontSize: "11px", color: "#94A3B8" }}>{method.desc}</div>
              </div>
              {paymentMethod === method.id && (
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00E5FF", boxShadow: "0 0 8px rgba(0,229,255,0.6)", flexShrink: 0 }} />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Payment details */}
      <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "24px" }}>

        {/* Card */}
        {paymentMethod === "card" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "20px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22C55E" }} />
              <span style={{ fontSize: "12px", color: "#22C55E", fontWeight: 600 }}>256-bit SSL Encrypted</span>
            </div>

            {/* Card preview */}
            <div style={{
              background: "linear-gradient(135deg, #7C3AED, #00E5FF)",
              borderRadius: "16px", padding: "24px",
              marginBottom: "24px", position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "120px", height: "120px", borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", marginBottom: "20px", letterSpacing: "1px" }}>SHOPNOVA X CARD</div>
              <div style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "3px", color: "#fff", marginBottom: "20px" }}>
                {payment.cardNumber || "•••• •••• •••• ••••"}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.6)" }}>CARD HOLDER</div>
                  <div style={{ fontSize: "13px", color: "#fff", fontWeight: 600 }}>{payment.cardName || "YOUR NAME"}</div>
                </div>
                <div>
                  <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.6)" }}>EXPIRES</div>
                  <div style={{ fontSize: "13px", color: "#fff", fontWeight: 600 }}>{payment.expiry || "MM/YY"}</div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Card Number</label>
                <input
                  placeholder="1234 5678 9012 3456"
                  value={payment.cardNumber || ""}
                  onChange={e => setPayment({ ...payment, cardNumber: e.target.value })}
                  maxLength={19}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Cardholder Name</label>
                <input
                  placeholder="John Doe"
                  value={payment.cardName || ""}
                  onChange={e => setPayment({ ...payment, cardName: e.target.value })}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Expiry Date</label>
                  <input
                    placeholder="MM/YY"
                    value={payment.expiry || ""}
                    onChange={e => setPayment({ ...payment, expiry: e.target.value })}
                    maxLength={5}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>CVV</label>
                  <input
                    placeholder="•••"
                    value={payment.cvv || ""}
                    onChange={e => setPayment({ ...payment, cvv: e.target.value })}
                    maxLength={3}
                    type="password"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                  />
                </div>
              </div>

              {/* Saved cards */}
              <div>
                <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "10px" }}>OR USE SAVED CARD</div>
                {[
                  { last4: "4242", brand: "Visa", expiry: "12/26" },
                  { last4: "5353", brand: "Mastercard", expiry: "08/25" },
                ].map((card, i) => (
                  <div
                    key={i}
                    onClick={() => setPayment({ ...payment, cardNumber: `•••• •••• •••• ${card.last4}`, expiry: card.expiry })}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "12px 14px", background: "#0B1120",
                      borderRadius: "10px", marginBottom: "8px", cursor: "pointer",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ fontSize: "20px" }}>💳</div>
                      <div>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>{card.brand} •••• {card.last4}</div>
                        <div style={{ fontSize: "11px", color: "#94A3B8" }}>Expires {card.expiry}</div>
                      </div>
                    </div>
                    <div style={{
                      width: "16px", height: "16px", borderRadius: "50%",
                      border: "2px solid rgba(0,229,255,0.4)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {payment.cardNumber?.includes(card.last4) && (
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00E5FF" }} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* UPI */}
        {paymentMethod === "upi" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>📱</div>
              <div style={{ fontSize: "16px", fontWeight: 700, color: "#fff", marginBottom: "4px" }}>Pay via UPI</div>
              <div style={{ fontSize: "13px", color: "#94A3B8" }}>Enter your UPI ID or scan QR code</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "20px" }}>
              {[
                { name: "GPay", icon: "🟢" },
                { name: "PhonePe", icon: "🟣" },
                { name: "Paytm", icon: "🔵" },
                { name: "BHIM", icon: "🟠" },
              ].map((app, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "12px", background: "#0B1120",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px", textAlign: "center", cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: "24px", marginBottom: "4px" }}>{app.icon}</div>
                  <div style={{ fontSize: "11px", color: "#94A3B8", fontWeight: 600 }}>{app.name}</div>
                </motion.div>
              ))}
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>UPI ID</label>
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  placeholder="yourname@upi"
                  value={payment.upiId || ""}
                  onChange={e => { setPayment({ ...payment, upiId: e.target.value }); setUpiVerified(false); }}
                  style={{ ...inputStyle, flex: 1 }}
                  onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={verifyUpi}
                  style={{
                    padding: "12px 18px",
                    background: upiVerified ? "#22C55E" : "#00E5FF",
                    border: "none", borderRadius: "10px",
                    color: "#050816", fontSize: "13px",
                    fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap",
                  }}
                >
                  {upiLoading ? "..." : upiVerified ? "✓ Verified" : "Verify"}
                </motion.button>
              </div>
              {upiVerified && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ fontSize: "12px", color: "#22C55E", marginTop: "6px" }}
                >
                  ✅ UPI ID verified successfully
                </motion.div>
              )}
            </div>

            <div style={{
              padding: "20px", background: "#0B1120",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "14px", textAlign: "center",
            }}>
              <div style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "12px" }}>OR SCAN QR CODE</div>
              <div style={{
                width: "140px", height: "140px", background: "#fff",
                borderRadius: "12px", margin: "0 auto",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "80px",
              }}>
                📲
              </div>
              <div style={{ fontSize: "12px", color: "#94A3B8", marginTop: "10px" }}>
                Scan with any UPI app to pay ₹488
              </div>
            </div>
          </motion.div>
        )}

        {/* COD */}
        {paymentMethod === "cod" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: "center", padding: "20px 0" }}
          >
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>💵</div>
            <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#fff", marginBottom: "8px" }}>Cash on Delivery</h3>
            <p style={{ fontSize: "14px", color: "#94A3B8", marginBottom: "24px", lineHeight: 1.6 }}>
              Pay in cash when your order arrives. Our delivery partner will collect the payment.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", textAlign: "left" }}>
              {[
                { icon: "✅", text: "No advance payment required" },
                { icon: "🔒", text: "100% safe and secure" },
                { icon: "📦", text: "Inspect before you pay" },
                { icon: "💰", text: "Exact change preferred" },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "12px 16px", background: "#0B1120", borderRadius: "10px",
                }}>
                  <span style={{ fontSize: "18px" }}>{item.icon}</span>
                  <span style={{ fontSize: "13px", color: "#CBD5E1" }}>{item.text}</span>
                </div>
              ))}
            </div>
            <div style={{
              marginTop: "16px", padding: "12px 16px",
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.2)",
              borderRadius: "10px", fontSize: "12px", color: "#F59E0B",
            }}>
              ⚠️ Extra ₹40 COD handling fee will be applied
            </div>
          </motion.div>
        )}

        {/* Net Banking */}
        {paymentMethod === "bank" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>Net Banking</h3>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "8px" }}>Select Your Bank</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "16px" }}>
                {banks.slice(0, 4).map((bank, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setPayment({ ...payment, bankName: bank })}
                    style={{
                      padding: "12px 14px",
                      background: payment.bankName === bank ? "rgba(0,229,255,0.08)" : "#0B1120",
                      border: `1px solid ${payment.bankName === bank ? "rgba(0,229,255,0.4)" : "rgba(255,255,255,0.06)"}`,
                      borderRadius: "10px", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "8px",
                    }}
                  >
                    <span style={{ fontSize: "18px" }}>🏦</span>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: payment.bankName === bank ? "#00E5FF" : "#fff" }}>
                      {bank.replace(" Bank", "").replace("State Bank of India", "SBI")}
                    </span>
                  </motion.div>
                ))}
              </div>
              <select
                value={payment.bankName || ""}
                onChange={e => setPayment({ ...payment, bankName: e.target.value })}
                style={{ ...inputStyle, cursor: "pointer" }}
              >
                <option value="">-- Select Other Bank --</option>
                {banks.map(bank => (
                  <option key={bank} value={bank}>{bank}</option>
                ))}
              </select>
            </div>

            {payment.bankName && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  padding: "16px", background: "rgba(0,229,255,0.06)",
                  border: "1px solid rgba(0,229,255,0.2)", borderRadius: "12px",
                }}
              >
                <div style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "4px" }}>You will be redirected to</div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{payment.bankName} secure portal</div>
                <div style={{ fontSize: "12px", color: "#22C55E", marginTop: "6px" }}>🔒 256-bit encrypted connection</div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Gift Card / Coupon */}
        {paymentMethod === "coupon" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>🎁</div>
              <div style={{ fontSize: "16px", fontWeight: 700, color: "#fff", marginBottom: "4px" }}>Gift Card / Voucher</div>
              <div style={{ fontSize: "13px", color: "#94A3B8" }}>Enter your gift card or voucher code</div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Gift Card / Coupon Code</label>
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  placeholder="e.g. NOVA50 or GIFT-XXXX"
                  value={payment.couponCode || ""}
                  onChange={e => { setPayment({ ...payment, couponCode: e.target.value }); setCouponApplied(false); }}
                  style={{ ...inputStyle, flex: 1 }}
                  onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { if ((payment.couponCode || "").length > 3) setCouponApplied(true); }}
                  style={{
                    padding: "12px 18px",
                    background: couponApplied ? "#22C55E" : "#00E5FF",
                    border: "none", borderRadius: "10px",
                    color: "#050816", fontSize: "13px",
                    fontWeight: 700, cursor: "pointer",
                  }}
                >
                  {couponApplied ? "✓ Applied" : "Apply"}
                </motion.button>
              </div>
              {couponApplied && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ fontSize: "12px", color: "#22C55E", marginTop: "8px" }}
                >
                  ✅ Coupon applied! ₹50 discount added.
                </motion.div>
              )}
            </div>

            <div>
              <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "10px" }}>YOUR AVAILABLE VOUCHERS</div>
              {[
                { code: "NOVA50", discount: "₹50 off", expiry: "Jun 30", color: "#00E5FF" },
                { code: "WELCOME100", discount: "₹100 off", expiry: "Jul 15", color: "#7C3AED" },
                { code: "FREESHIP", discount: "Free shipping", expiry: "Jun 25", color: "#22C55E" },
              ].map((v, i) => (
                <div
                  key={i}
                  onClick={() => setPayment({ ...payment, couponCode: v.code })}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "12px 16px", background: "#0B1120",
                    border: `1px solid ${v.color}20`,
                    borderLeft: `3px solid ${v.color}`,
                    borderRadius: "10px", marginBottom: "8px", cursor: "pointer",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 700, color: v.color }}>{v.code}</div>
                    <div style={{ fontSize: "11px", color: "#94A3B8" }}>{v.discount} · Expires {v.expiry}</div>
                  </div>
                  <button style={{
                    padding: "5px 12px",
                    background: `${v.color}15`,
                    border: `1px solid ${v.color}30`,
                    borderRadius: "6px", color: v.color,
                    fontSize: "11px", fontWeight: 600, cursor: "pointer",
                  }}>
                    Use
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* EMI */}
        {paymentMethod === "emi" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#fff", marginBottom: "8px" }}>No-Cost EMI</h3>
            <p style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "20px" }}>
              Split your payment into easy monthly installments at 0% interest.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              {[
                { months: 3, amount: "₹163/month", total: "₹488", bank: "All Banks" },
                { months: 6, amount: "₹82/month", total: "₹492 (+₹4)", bank: "HDFC, ICICI" },
                { months: 9, amount: "₹55/month", total: "₹495 (+₹7)", bank: "Axis, Kotak" },
                { months: 12, amount: "₹41/month", total: "₹498 (+₹10)", bank: "SBI, PNB" },
              ].map((plan, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setPayment({ ...payment, bankName: `${plan.months}months` })}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "14px 16px",
                    background: payment.bankName === `${plan.months}months` ? "rgba(0,229,255,0.06)" : "#0B1120",
                    border: `1px solid ${payment.bankName === `${plan.months}months` ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.06)"}`,
                    borderRadius: "12px", cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{
                      width: "18px", height: "18px", borderRadius: "50%",
                      border: `2px solid ${payment.bankName === `${plan.months}months` ? "#00E5FF" : "rgba(255,255,255,0.2)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {payment.bankName === `${plan.months}months` && (
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00E5FF" }} />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>{plan.months} Months</div>
                      <div style={{ fontSize: "11px", color: "#94A3B8" }}>{plan.bank}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#00E5FF" }}>{plan.amount}</div>
                    <div style={{ fontSize: "11px", color: "#94A3B8" }}>Total: {plan.total}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div style={{
              padding: "12px 16px", background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.2)",
              borderRadius: "10px", fontSize: "12px", color: "#22C55E",
            }}>
              ✅ No-cost EMI available on HDFC, ICICI, SBI credit cards
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const [shipping, setShipping] = useState({
    name: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "India",
  });

  const [payment, setPayment] = useState<Record<string, string>>({
    cardNumber: "", expiry: "", cvv: "", cardName: "",
    upiId: "", bankName: "", accountNo: "", ifsc: "",
    couponCode: "",
  });

  const [shippingMethod, setShippingMethod] = useState("standard");

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = couponApplied ? 50 : 0;
  const shippingCost = shippingMethod === "express" ? 19 : shippingMethod === "overnight" ? 39 : 0;
  const total = subtotal - discount + shippingCost;

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setOrderPlaced(true); }, 2500);
  };

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "NOVA50") setCouponApplied(true);
  };

  const getPaymentLabel = () => {
    switch (paymentMethod) {
      case "card": return `Card ending in ${(payment.cardNumber || "").slice(-4) || "••••"}`;
      case "upi": return `UPI — ${payment.upiId || "yourname@upi"}`;
      case "cod": return "Cash on Delivery";
      case "bank": return `Net Banking — ${payment.bankName || "Selected Bank"}`;
      case "coupon": return `Gift Card / Coupon — ${payment.couponCode || ""}`;
      case "emi": return `EMI — ${(payment.bankName || "").replace("months", " months") || "Selected plan"}`;
      default: return "Payment method selected";
    }
  };

  if (orderPlaced) {
    return (
      <div style={{
        minHeight: "100vh", backgroundColor: "#050816",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Inter, sans-serif",
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          style={{ textAlign: "center", maxWidth: "480px", padding: "40px" }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            style={{
              width: "100px", height: "100px", borderRadius: "50%",
              background: "rgba(34,197,94,0.15)",
              border: "2px solid rgba(34,197,94,0.4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 32px",
              boxShadow: "0 0 40px rgba(34,197,94,0.2)",
            }}
          >
            <CheckCircle size={48} color="#22C55E" />
          </motion.div>

          <h1 style={{ fontSize: "32px", fontWeight: 800, color: "#fff", marginBottom: "12px", letterSpacing: "-0.5px" }}>
            Order Placed! 🎉
          </h1>
          <p style={{ fontSize: "15px", color: "#94A3B8", marginBottom: "8px" }}>
            Your order <span style={{ color: "#00E5FF", fontWeight: 600 }}>#ORD-9921</span> has been confirmed.
          </p>
          <p style={{ fontSize: "14px", color: "#94A3B8", marginBottom: "40px" }}>
            You'll receive a confirmation email shortly.
          </p>

          <div style={{
            background: "#111827", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "16px", padding: "24px", marginBottom: "28px", textAlign: "left",
          }}>
            {[
              { icon: Package, label: "Order Confirmed", time: "Just now", done: true },
              { icon: Package, label: "Processing", time: "~1 hour", done: false },
              { icon: Truck, label: "Out for Delivery", time: "2-3 days", done: false },
              { icon: CheckCircle, label: "Delivered", time: "Estimated Jun 20", done: false },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: "14px",
                paddingBottom: i < 3 ? "16px" : "0",
                marginBottom: i < 3 ? "16px" : "0",
                borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
              }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "50%", flexShrink: 0,
                  background: s.done ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${s.done ? "rgba(34,197,94,0.4)" : "rgba(255,255,255,0.1)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <s.icon size={16} color={s.done ? "#22C55E" : "#94A3B8"} />
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: s.done ? "#22C55E" : "#fff" }}>{s.label}</div>
                  <div style={{ fontSize: "12px", color: "#94A3B8" }}>{s.time}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              onClick={() => window.location.href = "/dashboard"}
              style={{ flex: 1, padding: "13px", background: "#00E5FF", border: "none", borderRadius: "12px", color: "#050816", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}
            >
              View Orders
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              onClick={() => window.location.href = "/marketplace"}
              style={{ flex: 1, padding: "13px", background: "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
            >
              Shop More
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#050816", color: "#fff", fontFamily: "Inter, sans-serif" }}>

      {/* Navbar */}
      <nav style={{
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 32px", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(5,8,22,0.9)", backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#00E5FF", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 15px rgba(0,229,255,0.4)" }}>
            <Zap size={16} color="#050816" fill="#050816" />
          </div>
          <span style={{ fontSize: "16px", fontWeight: 700, color: "#fff" }}>
            Shop<span style={{ background: "linear-gradient(135deg, #00E5FF, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Nova X</span>
          </span>
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Lock size={14} color="#22C55E" />
          <span style={{ fontSize: "13px", color: "#22C55E", fontWeight: 600 }}>Secure Checkout</span>
        </div>
        <a href="/marketplace" style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#94A3B8", textDecoration: "none" }}>
          <ArrowLeft size={14} /> Back
        </a>
      </nav>

      {/* Step indicator */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "32px 32px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0", marginBottom: "40px" }}>
          {steps.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: i <= step ? "#00E5FF" : "#111827",
                  border: i <= step ? "none" : "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", fontWeight: 700,
                  color: i <= step ? "#050816" : "#94A3B8",
                  boxShadow: i === step ? "0 0 20px rgba(0,229,255,0.4)" : "none",
                  transition: "all 0.3s",
                }}>
                  {i < step ? <CheckCircle size={16} /> : i + 1}
                </div>
                <span style={{ fontSize: "11px", fontWeight: i === step ? 600 : 400, color: i === step ? "#00E5FF" : "#94A3B8" }}>
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div style={{
                  width: "80px", height: "1px", margin: "0 8px", marginBottom: "18px",
                  background: i < step ? "#00E5FF" : "rgba(255,255,255,0.1)",
                  transition: "background 0.3s",
                }} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{
        maxWidth: "1100px", margin: "0 auto",
        padding: "0 32px 60px",
        display: "grid", gridTemplateColumns: "1fr 380px",
        gap: "28px", alignItems: "start",
      }}>

        {/* Left — Steps */}
        <div>
          <AnimatePresence mode="wait">

            {/* Step 0 — Cart */}
            {step === 0 && (
              <motion.div key="cart" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "28px", marginBottom: "16px" }}>
                  <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "24px" }}>
                    Your Cart ({cartItems.length} items)
                  </h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {cartItems.map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px", background: "#0B1120", borderRadius: "12px" }}>
                        <div style={{ width: "60px", height: "60px", background: "#111827", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", flexShrink: 0 }}>
                          {item.image}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff", marginBottom: "4px" }}>{item.name}</div>
                          <div style={{ fontSize: "12px", color: "#94A3B8" }}>Qty: {item.quantity}</div>
                        </div>
                        <div style={{ fontSize: "18px", fontWeight: 800, color: "#fff" }}>${item.price}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coupon */}
                <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px", padding: "20px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <Tag size={15} color="#00E5FF" /> Coupon Code
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <input
                      value={coupon}
                      onChange={e => setCoupon(e.target.value)}
                      placeholder='Try "NOVA50"'
                      style={{ flex: 1, padding: "11px 14px", background: "#0B1120", border: `1px solid ${couponApplied ? "rgba(34,197,94,0.4)" : "rgba(255,255,255,0.08)"}`, borderRadius: "10px", color: "#fff", fontSize: "14px", outline: "none" }}
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={applyCoupon}
                      style={{ padding: "11px 20px", background: couponApplied ? "#22C55E" : "#00E5FF", border: "none", borderRadius: "10px", color: "#050816", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}
                    >
                      {couponApplied ? "Applied!" : "Apply"}
                    </motion.button>
                  </div>
                  {couponApplied && (
                    <div style={{ fontSize: "12px", color: "#22C55E", marginTop: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                      <CheckCircle size={12} /> $50 discount applied!
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 1 — Shipping */}
            {step === 1 && (
              <motion.div key="shipping" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "28px", marginBottom: "16px" }}>
                  <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "24px" }}>Shipping Information</h2>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                    {[
                      { label: "Full Name", key: "name", placeholder: "John Doe", type: "text", col: 1 },
                      { label: "Email", key: "email", placeholder: "you@example.com", type: "email", col: 1 },
                      { label: "Phone", key: "phone", placeholder: "+91 98765 43210", type: "tel", col: 1 },
                      { label: "Address", key: "address", placeholder: "123 Main Street", type: "text", col: 2 },
                      { label: "City", key: "city", placeholder: "Mumbai", type: "text", col: 1 },
                      { label: "State", key: "state", placeholder: "Maharashtra", type: "text", col: 1 },
                      { label: "ZIP Code", key: "zip", placeholder: "400001", type: "text", col: 1 },
                      { label: "Country", key: "country", placeholder: "India", type: "text", col: 1 },
                    ].map((field) => (
                      <div key={field.key} style={{ gridColumn: field.col === 2 ? "span 2" : "span 1" }}>
                        <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px", fontWeight: 500 }}>{field.label}</label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={shipping[field.key as keyof typeof shipping]}
                          onChange={e => setShipping(prev => ({ ...prev, [field.key]: e.target.value }))}
                          style={{ width: "100%", padding: "11px 14px", background: "#0B1120", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#fff", fontSize: "14px", outline: "none" }}
                          onFocus={e => e.target.style.borderColor = "rgba(0,229,255,0.4)"}
                          onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping method */}
                <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px", padding: "20px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>Shipping Method</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {[
                      { id: "standard", label: "Standard Delivery", time: "3-5 business days", price: "Free" },
                      { id: "express", label: "Express Delivery", time: "1-2 business days", price: "$19" },
                      { id: "overnight", label: "Overnight Delivery", time: "Next business day", price: "$39" },
                    ].map(method => (
                      <motion.div
                        key={method.id}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setShippingMethod(method.id)}
                        style={{
                          display: "flex", alignItems: "center", justifyContent: "space-between",
                          padding: "14px 16px",
                          background: shippingMethod === method.id ? "rgba(0,229,255,0.06)" : "#0B1120",
                          border: `1px solid ${shippingMethod === method.id ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.06)"}`,
                          borderRadius: "12px", cursor: "pointer", transition: "all 0.2s",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div style={{
                            width: "18px", height: "18px", borderRadius: "50%",
                            border: `2px solid ${shippingMethod === method.id ? "#00E5FF" : "rgba(255,255,255,0.2)"}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                          }}>
                            {shippingMethod === method.id && <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00E5FF" }} />}
                          </div>
                          <div>
                            <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>{method.label}</div>
                            <div style={{ fontSize: "12px", color: "#94A3B8" }}>{method.time}</div>
                          </div>
                        </div>
                        <span style={{ fontSize: "14px", fontWeight: 700, color: method.price === "Free" ? "#22C55E" : "#fff" }}>
                          {method.price}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2 — Payment */}
            {step === 2 && (
              <motion.div key="payment" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <PaymentStep
                  payment={payment}
                  setPayment={setPayment}
                  paymentMethod={paymentMethod}
                  setPaymentMethod={setPaymentMethod}
                />
              </motion.div>
            )}

            {/* Step 3 — Confirm */}
            {step === 3 && (
              <motion.div key="confirm" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "28px" }}>
                  <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginBottom: "24px" }}>Order Summary</h2>

                  {/* Items */}
                  <div style={{ marginBottom: "24px" }}>
                    {cartItems.map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "#0B1120", borderRadius: "10px", marginBottom: "10px" }}>
                        <div style={{ width: "44px", height: "44px", background: "#111827", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>
                          {item.image}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>{item.name}</div>
                          <div style={{ fontSize: "12px", color: "#94A3B8" }}>Qty: {item.quantity}</div>
                        </div>
                        <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>${item.price}</div>
                      </div>
                    ))}
                  </div>

                  {/* Shipping info */}
                  <div style={{ padding: "16px", background: "#0B1120", borderRadius: "12px", marginBottom: "16px" }}>
                    <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "8px", letterSpacing: "0.5px" }}>SHIPPING TO</div>
                    <div style={{ fontSize: "14px", color: "#fff", fontWeight: 600 }}>{shipping.name || "John Doe"}</div>
                    <div style={{ fontSize: "13px", color: "#94A3B8" }}>{shipping.address || "123 Main Street"}, {shipping.city || "Mumbai"}</div>
                  </div>

                  {/* Payment info */}
                  <div style={{ padding: "16px", background: "#0B1120", borderRadius: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
                    <CreditCard size={20} color="#00E5FF" />
                    <div>
                      <div style={{ fontSize: "13px", color: "#94A3B8" }}>Paying with</div>
                      <div style={{ fontSize: "14px", color: "#fff", fontWeight: 600 }}>{getPaymentLabel()}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation buttons */}
          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            {step > 0 && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(s => s - 1)}
                style={{
                  padding: "14px 24px", background: "transparent",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px", color: "#fff",
                  fontSize: "14px", fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "8px",
                }}
              >
                <ArrowLeft size={16} /> Back
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(0,229,255,0.4)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => { if (step < 3) setStep(s => s + 1); else handlePlaceOrder(); }}
              style={{
                flex: 1, padding: "14px",
                background: step === 3 ? "#7C3AED" : "#00E5FF",
                border: "none", borderRadius: "12px",
                color: step === 3 ? "#fff" : "#050816",
                fontSize: "15px", fontWeight: 700, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              }}
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  style={{ width: "20px", height: "20px", border: "2px solid #fff", borderTopColor: "transparent", borderRadius: "50%" }}
                />
              ) : step === 3 ? (
                <><Shield size={17} /> Place Order — ${total}</>
              ) : (
                <>Continue <ArrowRight size={17} /></>
              )}
            </motion.button>
          </div>
        </div>

        {/* Right — Order summary */}
        <div style={{ position: "sticky", top: "80px" }}>
          <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "24px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#fff", marginBottom: "20px" }}>Order Total</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
              {cartItems.map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "#94A3B8" }}>{item.name.substring(0, 24)}...</span>
                  <span style={{ color: "#fff", fontWeight: 600 }}>${item.price}</span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                <span style={{ color: "#94A3B8" }}>Subtotal</span>
                <span style={{ color: "#fff" }}>${subtotal}</span>
              </div>
              {couponApplied && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "#22C55E" }}>Coupon (NOVA50)</span>
                  <span style={{ color: "#22C55E" }}>-$50</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                <span style={{ color: "#94A3B8" }}>Shipping</span>
                <span style={{ color: shippingCost === 0 ? "#22C55E" : "#fff" }}>
                  {shippingCost === 0 ? "Free" : `$${shippingCost}`}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", fontWeight: 800, color: "#fff", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <span>Total</span>
                <span style={{ color: "#00E5FF" }}>${total}</span>
              </div>
            </div>

            {/* Security badges */}
            <div style={{ marginTop: "20px", padding: "14px", background: "#0B1120", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { icon: Lock, text: "SSL Secure Payment" },
                { icon: Shield, text: "Buyer Protection" },
                { icon: RefreshCw, text: "Easy Returns" },
              ].map((b, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#94A3B8" }}>
                  <b.icon size={13} color="#22C55E" />
                  {b.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}