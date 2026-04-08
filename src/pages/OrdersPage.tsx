import { motion } from "framer-motion";
import { Package, Truck, CheckCircle, Clock, XCircle, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useStore } from "../store/useStore";
import { sampleOrders } from "../data/sampleData";

const statusConfig = {
  delivered: { icon: CheckCircle, color: "text-green-600", bg: "bg-green-50", label: "Delivered" },
  shipped: { icon: Truck, color: "text-blue-600", bg: "bg-blue-50", label: "Shipped" },
  processing: { icon: Clock, color: "text-amber-600", bg: "bg-amber-50", label: "Processing" },
  cancelled: { icon: XCircle, color: "text-red-600", bg: "bg-red-50", label: "Cancelled" },
};

export default function OrdersPage() {
  const { user, setAuthOpen } = useStore();
  const [expanded, setExpanded] = useState<string | null>(null);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Package size={40} className="mx-auto text-gray-300 mb-3" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Sign in to view orders</h2>
          <button onClick={() => setAuthOpen(true, "login")} className="mt-2 px-6 py-3 bg-violet-600 text-white rounded-xl font-semibold hover:bg-violet-700">
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

          {sampleOrders.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
              <Package size={40} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {sampleOrders.map((order, i) => {
                const status = statusConfig[order.status];
                const StatusIcon = status.icon;
                const isOpen = expanded === order._id;

                return (
                  <motion.div
                    key={order._id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                  >
                    {/* Order Header */}
                    <button
                      onClick={() => setExpanded(isOpen ? null : order._id)}
                      className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl ${status.bg} flex items-center justify-center`}>
                          <StatusIcon size={18} className={status.color} />
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-gray-900">{order._id}</p>
                          <p className="text-gray-500 text-sm">{new Date(order.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 ${status.bg} ${status.color} text-xs font-semibold rounded-full`}>
                          {status.label}
                        </span>
                        <span className="font-bold text-gray-900">${order.total.toFixed(2)}</span>
                        <ChevronRight
                          size={16}
                          className={`text-gray-400 transition-transform ${isOpen ? "rotate-90" : ""}`}
                        />
                      </div>
                    </button>

                    {/* Order Items */}
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-gray-100 p-5 space-y-3"
                      >
                        {order.items.map((item, j) => (
                          <div key={j} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">{item.name}</p>
                              <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                            </div>
                            <span className="text-sm font-bold text-gray-900">${item.price}</span>
                          </div>
                        ))}
                        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                          <span className="text-sm text-gray-500">Order Total</span>
                          <span className="text-lg font-bold text-violet-600">${order.total.toFixed(2)}</span>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
