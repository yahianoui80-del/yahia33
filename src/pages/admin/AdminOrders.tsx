import { motion } from "framer-motion";
import { CheckCircle, Truck, Clock, XCircle } from "lucide-react";
import { useState } from "react";
import { useStore } from "../../store/useStore";
import { sampleOrders } from "../../data/sampleData";

const statusConfig = {
  delivered: { icon: CheckCircle, color: "text-green-600", bg: "bg-green-50 border-green-200", label: "Delivered" },
  shipped: { icon: Truck, color: "text-blue-600", bg: "bg-blue-50 border-blue-200", label: "Shipped" },
  processing: { icon: Clock, color: "text-amber-600", bg: "bg-amber-50 border-amber-200", label: "Processing" },
  cancelled: { icon: XCircle, color: "text-red-600", bg: "bg-red-50 border-red-200", label: "Cancelled" },
};

const allStatuses = ["All", "delivered", "shipped", "processing", "cancelled"];

export default function AdminOrders() {
  const { user, setPage } = useStore();
  const [filter, setFilter] = useState("All");

  if (!user || user.email !== "admin@shoplux.com") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <button onClick={() => setPage("home")} className="px-4 py-2 bg-violet-600 text-white rounded-lg text-sm">Go Home</button>
        </div>
      </div>
    );
  }

  const filtered = filter === "All" ? sampleOrders : sampleOrders.filter((o) => o.status === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
            <p className="text-gray-500 text-sm">{sampleOrders.length} total orders</p>
          </div>
          <button onClick={() => setPage("admin")} className="px-4 py-2 border border-gray-200 text-gray-700 rounded-xl text-sm hover:bg-gray-50">
            ← Dashboard
          </button>
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap gap-2 mb-5">
          {allStatuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                filter === s ? "bg-violet-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-violet-300"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Order ID", "Date", "Items", "Total", "Status"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((order, i) => {
                  const status = statusConfig[order.status];
                  const StatusIcon = status.icon;
                  return (
                    <motion.tr
                      key={order._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-5 py-4 text-sm font-mono font-medium text-gray-900">{order._id}</td>
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {new Date(order.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">{order.items.length} item{order.items.length > 1 ? "s" : ""}</td>
                      <td className="px-5 py-4 text-sm font-bold text-gray-900">${order.total.toFixed(2)}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-xs font-semibold ${status.bg} ${status.color}`}>
                          <StatusIcon size={11} />
                          {status.label}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-500 text-sm">No orders found</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
