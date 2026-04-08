"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, X, Save } from "lucide-react";
import { sampleCategories } from "@/data/sample-data";

interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>(
    sampleCategories.map((c, i) => ({ ...c, _id: `cat-${i}` }))
  );
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleSave = (category: Category) => {
    if (editingCategory) {
      setCategories(categories.map((c) => (c._id === category._id ? category : c)));
      setEditingCategory(null);
    } else {
      setCategories([...categories, { ...category, _id: `cat-${Date.now()}` }]);
      setShowAddForm(false);
    }
  };

  const handleDelete = (id: string) => {
    setCategories(categories.filter((c) => c._id !== id));
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-serif">Categories</h1>
          <p className="text-gray-500">{categories.length} categories</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus size={18} />
          Add Category
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {(showAddForm || editingCategory) && (
          <CategoryForm
            category={editingCategory}
            onSave={handleSave}
            onCancel={() => {
              setShowAddForm(false);
              setEditingCategory(null);
            }}
          />
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, i) => (
          <motion.div
            key={category._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-premium transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.slug}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setEditingCategory(category)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-indigo-600 transition-colors">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => handleDelete(category._id)} className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600">{category.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CategoryForm({
  category,
  onSave,
  onCancel,
}: {
  category: Category | null;
  onSave: (category: Category) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    name: category?.name || "",
    slug: category?.slug || "",
    description: category?.description || "",
    image: category?.image || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      _id: category?._id || "",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-white rounded-2xl p-6 shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">{category ? "Edit Category" : "Add Category"}</h3>
        <button onClick={onCancel} className="p-2 rounded-full hover:bg-gray-100">
          <X size={20} />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })} className="input-field" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
          <input value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className="input-field" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field h-20 resize-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
          <input value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} className="input-field" />
        </div>
        <div className="flex gap-3">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium">
            <Save size={18} />
            {category ? "Update" : "Create"}
          </motion.button>
          <button type="button" onClick={onCancel} className="px-6 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </form>
    </motion.div>
  );
}
