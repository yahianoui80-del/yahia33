"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Truck, CheckCircle, Clock, XCircle, ChevronDown } from "lucide-react";

const mockOrders = [
  { id: "001", customer: "Alex Johnson", email: "alex@example.com", total: 349.99, status: "delivered", date: "2026-03-28", items: 2 },
  { id: "002", customer: "Sarah Williams", email: "sarah@example.com", total: 599.99, status: "shipped", date: "2026-03-30", items: 1 },
  { id: "003", customer: "Mike Chen", email: "mike@example.com", total: 279.99, status: "processing", date: "2026-03-31", items: 1 },
  { id: "004", customer: "Emma Davis", email: "emma@example.com", total: 189.99, status: "pending", date: "2026-04-01", items: 3 },
  { id: "005", customer: "James Wilson", email: "james@example.com", total: 799.99, status: "delivered", date: "2026-03-27", items: 1 },
  { id: "006", customer: "Lisa Anderson", email: "lisa@example.com", total: 129.99, status: "cancelled", date: "2026-03-26", items: 2 },
];

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];

const statusConfig: Record<string, { icon: typeof Clock; color: string; bg: string; label: string }> = {
  pending: { icon: Clock, color: "text-amber-500", bg: "bg-amber-50", label: "Pending" },
  processing: { icon: Package, color: "text-blue-500", bg: "bg-blue-50", label: "Processing" },
  shipped: { icon: Truck, color: "text-indigo-500", bg: "bg-indigo-50", label: "Shipped" },
  delivered: { icon: CheckCircle, color: "text-green-500", bg: "bg-green-50", label: "Delivered" },
  cancelled: { icon: XCircle, color: "text-red-500", bg: "bg-red-50", label: "Cancelled" },
};

export default function AdminOrders() {
  const [orders, setOrders] = useState(mockOrders);
  const [filter, setFilter] = useState("all");

  const filteredOrders = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const updateStatus = (id: string, status: string) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-serif">Orders</h1>
        <p className="text-gray-500">{orders.length} total orders</p>
      </motion.div>

      <div className="flex gap-2 flex-wrap">
        {["all", ...statusOptions].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
              filter === status ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="p-4 font-medium">Order</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Items</th>
                <th className="p-4 font-medium">Total</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => {
                const status = statusConfig[order.status];
                return (
                  <tr key={order.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-sm">#{order.id.padStart(6, "0")}</td>
                    <td className="p-4">
                      <p className="text-sm font-medium">{order.customer}</p>
                      <p className="text-xs text-gray-500">{order.email}</p>
                    </td>
                    <td className="p-4 text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</td>
                    <td className="p-4 text-sm">{order.items}</td>
                    <td className="p-4 text-sm font-semibold">${order.total.toFixed(2)}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                        <status.icon size={14} />
                        {status.label}
                      </span>
                    </td>
                    <td className="p-4">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-indigo-500"
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
