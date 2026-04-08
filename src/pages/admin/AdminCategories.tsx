import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, X, Save } from "lucide-react";
import { useState } from "react";
import { useStore } from "../../store/useStore";
import { sampleCategories, Category } from "../../data/sampleData";

export default function AdminCategories() {
  const { user, setPage } = useStore();
  const [categories, setCategories] = useState<Category[]>(sampleCategories);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState<Partial<Category>>({});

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

  const handleDelete = (id: string) => setCategories(categories.filter((c) => c._id !== id));

  const handleSave = () => {
    setCategories(categories.map((c) => (c._id === editingId ? { ...c, ...form } as Category : c)));
    setEditingId(null);
    setForm({});
  };

  const handleAdd = () => {
    if (!form.name) return;
    const newCat: Category = {
      _id: String(Date.now()),
      name: form.name || "",
      slug: (form.name || "").toLowerCase().replace(/\s+/g, "-"),
      icon: form.icon || "📦",
      productCount: 0,
      color: "from-gray-500 to-slate-600",
    };
    setCategories([...categories, newCat]);
    setShowAdd(false);
    setForm({});
  };

  const colorOptions = [
    "from-blue-500 to-indigo-600",
    "from-pink-500 to-rose-600",
    "from-amber-500 to-orange-600",
    "from-green-500 to-emerald-600",
    "from-purple-500 to-violet-600",
    "from-teal-500 to-cyan-600",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
            <p className="text-gray-500 text-sm">{categories.length} categories</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setPage("admin")} className="px-4 py-2 border border-gray-200 text-gray-700 rounded-xl text-sm hover:bg-gray-50">
              ← Dashboard
            </button>
            <button onClick={() => { setShowAdd(true); setForm({}); }} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-medium hover:bg-violet-700">
              <Plus size={15} /> Add Category
            </button>
          </div>
        </div>

        {/* Add Form */}
        <AnimatePresence>
          {showAdd && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Add New Category</h3>
                <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Name</label>
                  <input
                    value={form.name || ""}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Icon (emoji)</label>
                  <input
                    value={form.icon || ""}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Color</label>
                  <select
                    value={form.color || ""}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    <option value="">Select color</option>
                    {colorOptions.map((c) => (
                      <option key={c} value={c}>{c.replace("from-", "").split(" ")[0]}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button onClick={handleAdd} className="mt-4 flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-medium hover:bg-violet-700">
                <Save size={14} /> Save Category
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat._id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
            >
              {editingId === cat._id ? (
                <div className="space-y-3">
                  <input
                    value={form.name || ""}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Category name"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                  <input
                    value={form.icon || ""}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    placeholder="Emoji icon"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                  <div className="flex gap-2">
                    <button onClick={handleSave} className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs hover:bg-green-700">
                      <Save size={12} /> Save
                    </button>
                    <button onClick={() => setEditingId(null)} className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded-lg text-xs hover:bg-gray-50">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl`}>
                      {cat.icon}
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => { setEditingId(cat._id); setForm({ ...cat }); }}
                        className="p-1.5 text-gray-400 hover:text-violet-600 hover:bg-violet-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(cat._id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900">{cat.name}</h3>
                  <p className="text-gray-500 text-sm">{cat.productCount} products</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
