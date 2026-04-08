import { motion } from "framer-motion";
import { Users, Shield, User } from "lucide-react";
import { useStore } from "../../store/useStore";

const mockUsers = [
  { id: "1", name: "Admin User", email: "admin@shoplux.com", role: "admin", orders: 0, joined: "2024-01-01" },
  { id: "2", name: "John Smith", email: "john@example.com", role: "user", orders: 5, joined: "2024-03-15" },
  { id: "3", name: "Sarah Johnson", email: "sarah@example.com", role: "user", orders: 12, joined: "2024-05-20" },
  { id: "4", name: "Mike Chen", email: "mike@example.com", role: "user", orders: 3, joined: "2024-06-10" },
  { id: "5", name: "Emma Davis", email: "emma@example.com", role: "user", orders: 8, joined: "2024-07-22" },
  { id: "6", name: "Alex Wilson", email: "alex@example.com", role: "user", orders: 1, joined: "2024-12-01" },
];

export default function AdminUsers() {
  const { user, setPage } = useStore();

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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Users</h1>
            <p className="text-gray-500 text-sm">{mockUsers.length} registered users</p>
          </div>
          <button onClick={() => setPage("admin")} className="px-4 py-2 border border-gray-200 text-gray-700 rounded-xl text-sm hover:bg-gray-50">
            ← Dashboard
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Total Users", value: mockUsers.length, icon: Users },
            { label: "Admins", value: mockUsers.filter((u) => u.role === "admin").length, icon: Shield },
            { label: "Active", value: mockUsers.filter((u) => u.orders > 0).length, icon: User },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">
                <Icon size={18} className="text-violet-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
                <p className="text-gray-500 text-xs">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["User", "Email", "Role", "Orders", "Joined"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {mockUsers.map((u, i) => (
                  <motion.tr
                    key={u.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.06 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                          {u.name[0]}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{u.email}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${u.role === "admin" ? "bg-violet-100 text-violet-700" : "bg-gray-100 text-gray-600"}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700 font-medium">{u.orders}</td>
                    <td className="px-5 py-4 text-sm text-gray-500">
                      {new Date(u.joined).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
