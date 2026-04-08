import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Edit2, Trash2, X, Save, Package } from "lucide-react";
import { useState } from "react";
import { useStore } from "../../store/useStore";
import { sampleProducts, Product } from "../../data/sampleData";

export default function AdminProducts() {
  const { user, setPage } = useStore();
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState<Partial<Product>>({});

  if (!user || user.email !== "admin@shoplux.com") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <button onClick={() => setPage("home")} className="px-4 py-2 bg-violet-600 text-white rounded-lg text-sm hover:bg-violet-700">Go Home</button>
        </div>
      </div>
    );
  }

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setProducts(products.filter((p) => p._id !== id));
  };

  const handleEdit = (p: Product) => {
    setEditingId(p._id);
    setForm({ ...p });
  };

  const handleSave = () => {
    setProducts(products.map((p) => (p._id === editingId ? { ...p, ...form } as Product : p)));
    setEditingId(null);
    setForm({});
  };

  const handleAdd = () => {
    if (!form.name || !form.price) return;
    const newProduct: Product = {
      _id: String(Date.now()),
      name: form.name || "",
      price: Number(form.price) || 0,
      category: form.category || "Electronics",
      image: form.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      rating: 4.5,
      reviews: 0,
      stock: Number(form.stock) || 100,
      description: form.description || "",
    };
    setProducts([newProduct, ...products]);
    setShowAdd(false);
    setForm({});
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Products</h1>
            <p className="text-gray-500 text-sm">{products.length} total products</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setPage("admin")} className="px-4 py-2 border border-gray-200 text-gray-700 rounded-xl text-sm hover:bg-gray-50">
              ← Dashboard
            </button>
            <button
              onClick={() => { setShowAdd(true); setForm({}); }}
              className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-medium hover:bg-violet-700"
            >
              <Plus size={15} /> Add Product
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Add Form */}
        <AnimatePresence>
          {showAdd && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 mb-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Add New Product</h3>
                <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Name", key: "name", type: "text" },
                  { label: "Price", key: "price", type: "number" },
                  { label: "Category", key: "category", type: "text" },
                  { label: "Stock", key: "stock", type: "number" },
                  { label: "Description", key: "description", type: "text" },
                  { label: "Image URL", key: "image", type: "text" },
                ].map(({ label, key, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
                    <input
                      type={type}
                      value={(form as any)[key] || ""}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>
                ))}
              </div>
              <button onClick={handleAdd} className="mt-4 flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-medium hover:bg-violet-700">
                <Save size={14} /> Save Product
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Product", "Category", "Price", "Stock", "Rating", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      {editingId === product._id ? (
                        <input value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border border-gray-200 rounded px-2 py-1 text-sm w-40" />
                      ) : (
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                          <span className="text-sm font-medium text-gray-900 max-w-xs truncate">{product.name}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{product.category}</td>
                    <td className="px-5 py-4">
                      {editingId === product._id ? (
                        <input type="number" value={form.price || ""} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="border border-gray-200 rounded px-2 py-1 text-sm w-24" />
                      ) : (
                        <span className="text-sm font-semibold text-gray-900">${product.price}</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-medium ${product.stock < 10 ? "text-red-600 bg-red-50" : "text-green-600 bg-green-50"} px-2 py-0.5 rounded-full`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">⭐ {product.rating}</td>
                    <td className="px-5 py-4">
                      {editingId === product._id ? (
                        <div className="flex gap-2">
                          <button onClick={handleSave} className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs hover:bg-green-700">
                            <Save size={12} /> Save
                          </button>
                          <button onClick={() => setEditingId(null)} className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded-lg text-xs hover:bg-gray-50">
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button onClick={() => handleEdit(product)} className="p-1.5 text-gray-500 hover:text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => handleDelete(product._id)} className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12">
                <Package size={32} className="mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500 text-sm">No products found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
