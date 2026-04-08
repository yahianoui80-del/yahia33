import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, Truck, RotateCcw, Zap } from "lucide-react";
import { useStore } from "../store/useStore";
import { sampleProducts, sampleCategories } from "../data/sampleData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4 },
  }),
};

export default function HomePage() {
  const { setPage, addToCart, setCartOpen } = useStore();
  const featured = sampleProducts.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-indigo-50 py-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-100/60 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-violet-100 text-violet-700 text-xs font-semibold rounded-full mb-5">
                <Zap size={12} />
                New Collection 2025
              </span>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-5">
                Discover{" "}
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  Premium
                </span>{" "}
                Products
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-md">
                Curated selection of the finest goods for the modern lifestyle. Quality, style, and value — all in one place.
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setPage("shop")}
                  className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-violet-200 active:scale-95"
                >
                  Shop Now <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => setPage("shop")}
                  className="px-6 py-3.5 border border-gray-200 hover:border-gray-300 text-gray-700 rounded-xl font-semibold transition-colors"
                >
                  Browse All
                </button>
              </div>
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-gray-100">
                {[["50K+", "Happy Customers"], ["10K+", "Products"], ["4.9★", "Average Rating"]].map(([val, label]) => (
                  <div key={label}>
                    <p className="text-2xl font-bold text-gray-900">{val}</p>
                    <p className="text-gray-500 text-xs">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {featured.slice(0, 4).map((p) => (
                <motion.div
                  key={p._id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
                  onClick={() => { addToCart(p); setCartOpen(true); }}
                >
                  <img src={p.image} alt={p.name} className="w-full h-32 object-cover" />
                  <div className="p-3">
                    <p className="text-xs font-medium text-gray-900 truncate">{p.name}</p>
                    <p className="text-violet-600 font-bold text-sm">${p.price}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
              { icon: Shield, title: "Secure Payment", desc: "100% protected" },
              { icon: RotateCcw, title: "Easy Returns", desc: "30-day policy" },
              { icon: Star, title: "Top Rated", desc: "4.9/5 average" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-violet-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{title}</p>
                  <p className="text-gray-500 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-500 mt-2">Find exactly what you're looking for</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {sampleCategories.map((cat, i) => (
              <motion.button
                key={cat._id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.04 }}
                onClick={() => setPage("shop")}
                className="flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all shadow-sm"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl`}>
                  {cat.icon}
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-900 text-sm">{cat.name}</p>
                  <p className="text-gray-400 text-xs">{cat.productCount} items</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-500 mt-1">Hand-picked for you</p>
            </div>
            <button
              onClick={() => setPage("shop")}
              className="flex items-center gap-1 text-violet-600 hover:text-violet-700 font-medium text-sm"
            >
              View All <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product, i) => (
              <motion.div
                key={product._id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.badge && (
                    <span className={`absolute top-3 left-3 px-2 py-0.5 text-xs font-bold rounded-full ${
                      product.badge === "Sale" ? "bg-red-500 text-white" :
                      product.badge === "New" ? "bg-violet-600 text-white" :
                      "bg-green-500 text-white"
                    }`}>
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                  <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-3">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs font-medium text-gray-700">{product.rating}</span>
                    <span className="text-xs text-gray-400">({product.reviews.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through ml-1">${product.originalPrice}</span>
                      )}
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-lg transition-colors active:scale-95"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-violet-600 to-indigo-600">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-3">Ready to start shopping?</h2>
          <p className="text-violet-200 mb-8">Join thousands of happy customers and discover amazing products.</p>
          <button
            onClick={() => setPage("shop")}
            className="px-8 py-4 bg-white text-violet-700 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-lg active:scale-95"
          >
            Browse All Products
          </button>
        </div>
      </section>
    </div>
  );
}
