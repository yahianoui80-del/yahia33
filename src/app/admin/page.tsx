"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import Link from "next/link";
import { sampleProducts } from "@/data/sample-data";

const salesData = [
  { month: "Jan", sales: 12000, orders: 45 },
  { month: "Feb", sales: 19000, orders: 62 },
  { month: "Mar", sales: 15000, orders: 51 },
  { month: "Apr", sales: 25000, orders: 78 },
  { month: "May", sales: 22000, orders: 69 },
  { month: "Jun", sales: 30000, orders: 95 },
  { month: "Jul", sales: 28000, orders: 88 },
  { month: "Aug", sales: 35000, orders: 110 },
  { month: "Sep", sales: 32000, orders: 98 },
  { month: "Oct", sales: 40000, orders: 125 },
  { month: "Nov", sales: 45000, orders: 140 },
  { month: "Dec", sales: 52000, orders: 165 },
];

const categoryData = [
  { name: "Electronics", value: 45, color: "#6366f1" },
  { name: "Fashion", value: 30, color: "#ec4899" },
  { name: "Home", value: 15, color: "#f59e0b" },
  { name: "Sports", value: 10, color: "#10b981" },
];

const recentOrders = [
  { id: "1", customer: "Alex Johnson", total: 349.99, status: "delivered", date: "2026-03-28" },
  { id: "2", customer: "Sarah Williams", total: 599.99, status: "shipped", date: "2026-03-30" },
  { id: "3", customer: "Mike Chen", total: 279.99, status: "processing", date: "2026-03-31" },
  { id: "4", customer: "Emma Davis", total: 189.99, status: "pending", date: "2026-04-01" },
  { id: "5", customer: "James Wilson", total: 799.99, status: "delivered", date: "2026-03-27" },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    revenue: 345678.90,
    orders: 1234,
    users: 5678,
    products: sampleProducts.length,
  });

  const statCards = [
    { label: "Total Revenue", value: `$${stats.revenue.toLocaleString()}`, change: "+12.5%", up: true, icon: DollarSign, color: "bg-emerald-50 text-emerald-600" },
    { label: "Total Orders", value: stats.orders.toLocaleString(), change: "+8.2%", up: true, icon: ShoppingCart, color: "bg-blue-50 text-blue-600" },
    { label: "Total Users", value: stats.users.toLocaleString(), change: "+23.1%", up: true, icon: Users, color: "bg-purple-50 text-purple-600" },
    { label: "Products", value: stats.products.toString(), change: "+2.4%", up: true, icon: Package, color: "bg-amber-50 text-amber-600" },
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-serif mb-2">Dashboard</h1>
        <p className="text-gray-500">Welcome back! Here&apos;s your store overview.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-premium transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon size={22} />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${stat.up ? "text-green-600" : "text-red-500"}`}>
                {stat.up ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Sales Overview</h2>
            <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
              <TrendingUp size={16} />
              +15.3% from last year
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{
                  background: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                }}
                formatter={(value) => [`$${Number(value).toLocaleString()}`, "Sales"]}
              />
              <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fill="url(#salesGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold mb-6">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                }}
                formatter={(value) => [`${value}%`, "Share"]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3 mt-4">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: cat.color }} />
                  <span className="text-sm text-gray-600">{cat.name}</span>
                </div>
                <span className="text-sm font-medium">{cat.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl p-6 shadow-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-indigo-600 font-medium hover:underline">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Order ID</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-4 font-medium text-sm">#{order.id.padStart(6, "0")}</td>
                  <td className="py-4 text-sm">{order.customer}</td>
                  <td className="py-4 text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      order.status === "delivered" ? "bg-green-50 text-green-600" :
                      order.status === "shipped" ? "bg-blue-50 text-blue-600" :
                      order.status === "processing" ? "bg-amber-50 text-amber-600" :
                      "bg-gray-50 text-gray-600"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 text-sm font-semibold text-right">${order.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
