import { motion } from "framer-motion";
import { User, Mail, MapPin, Package, LogOut, Edit2, Save, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "../store/useStore";

export default function AccountPage() {
  const { user, logout, setPage, setAuthOpen } = useStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "+1 (555) 000-0000",
    address: "123 Main Street, New York, NY 10001",
  });
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <User size={32} className="text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Sign in to view your account</h2>
          <p className="text-gray-500 mb-4">You need to be logged in to access this page.</p>
          <button
            onClick={() => setAuthOpen(true, "login")}
            className="px-6 py-3 bg-violet-600 text-white rounded-xl font-semibold hover:bg-violet-700 transition-colors"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold">
                  {user.name?.[0]?.toUpperCase()}
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">{user.name}</h1>
                  <p className="text-gray-500 text-sm">{user.email}</p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full mt-1">
                    ✓ Verified Account
                  </span>
                </div>
              </div>
              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                {editing ? <X size={15} /> : <Edit2 size={15} />}
                {editing ? "Cancel" : "Edit"}
              </button>
            </div>

            {saved && (
              <div className="mb-4 px-4 py-2.5 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                ✓ Profile updated successfully!
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { label: "Full Name", key: "name", icon: User },
                { label: "Email Address", key: "email", icon: Mail },
                { label: "Phone Number", key: "phone", icon: User },
                { label: "Address", key: "address", icon: MapPin },
              ].map(({ label, key, icon: Icon }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1">
                    <Icon size={12} /> {label}
                  </label>
                  {editing ? (
                    <input
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  ) : (
                    <p className="text-gray-900 text-sm font-medium px-3 py-2.5 bg-gray-50 rounded-lg">
                      {form[key as keyof typeof form]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {editing && (
              <button
                onClick={handleSave}
                className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-violet-600 text-white rounded-lg font-medium text-sm hover:bg-violet-700 transition-colors"
              >
                <Save size={15} /> Save Changes
              </button>
            )}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => setPage("orders")}
              className="flex items-center gap-3 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all text-left group"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
                <Package size={22} className="text-violet-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">My Orders</p>
                <p className="text-gray-500 text-sm">View order history</p>
              </div>
            </button>
            <button
              onClick={() => { logout(); setPage("home"); }}
              className="flex items-center gap-3 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-red-200 hover:shadow-md transition-all text-left group"
            >
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                <LogOut size={22} className="text-red-500" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Sign Out</p>
                <p className="text-gray-500 text-sm">Log out of your account</p>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
