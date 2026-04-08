"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, ChevronRight, Truck, CheckCircle, Clock, XCircle } from "lucide-react";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import AuthModal from "@/components/ui/AuthModal";
import { SessionProvider } from "next-auth/react";

const mockOrders = [
  {
    id: "LX20260001",
    date: "2026-03-28",
    status: "delivered",
    total: 549.98,
    items: [
      { name: "Midnight Noir Wireless Headphones", quantity: 1, price: 349.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200" },
      { name: "Velvet Cloud Sneakers", quantity: 1, price: 189.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200" },
    ],
  },
  {
    id: "LX20260002",
    date: "2026-03-30",
    status: "shipped",
    total: 599.99,
    items: [
      { name: "Aurora Smart Watch Pro", quantity: 1, price: 599.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200" },
    ],
  },
  {
    id: "LX20260003",
    date: "2026-04-01",
    status: "processing",
    total: 279.99,
    items: [
      { name: "Obsidian Leather Backpack", quantity: 1, price: 279.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200" },
    ],
  },
];

const statusConfig = {
  pending: { icon: Clock, color: "text-amber-500", bg: "bg-amber-50", label: "Pending" },
  processing: { icon: Package, color: "text-blue-500", bg: "bg-blue-50", label: "Processing" },
  shipped: { icon: Truck, color: "text-indigo-500", bg: "bg-indigo-50", label: "Shipped" },
  delivered: { icon: CheckCircle, color: "text-green-500", bg: "bg-green-50", label: "Delivered" },
  cancelled: { icon: XCircle, color: "text-red-500", bg: "bg-red-50", label: "Cancelled" },
};

export default function OrdersPage() {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  return (
    <SessionProvider>
      <Header />
      <main className="min-h-screen pt-24 pb-16 bg-gray-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-4xl font-bold font-serif mb-2">My Orders</h1>
            <p className="text-gray-500">Track and manage your orders</p>
          </motion.div>

          <div className="space-y-4">
            {mockOrders.map((order, index) => {
              const status = statusConfig[order.status as keyof typeof statusConfig];
              const isExpanded = expandedOrder === order.id;

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                    className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${status.bg}`}>
                        <status.icon size={24} className={status.color} />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">Order #{order.id}</p>
                        <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                        {status.label}
                      </span>
                      <span className="font-bold">${order.total.toFixed(2)}</span>
                      <ChevronRight size={20} className={`text-gray-400 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                    </div>
                  </button>

                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="border-t border-gray-100 p-6"
                    >
                      <div className="space-y-4">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-4">
                            <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{item.name}</p>
                              <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                            </div>
                            <span className="font-semibold">${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </SessionProvider>
  );
}
