"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Shield, User, Trash2, ChevronDown } from "lucide-react";

const mockUsers = [
  { id: "1", name: "Admin User", email: "admin@luxe.com", role: "admin", orders: 0, joined: "2025-01-15" },
  { id: "2", name: "John Doe", email: "john@example.com", role: "user", orders: 12, joined: "2025-06-20" },
  { id: "3", name: "Sarah Williams", email: "sarah@example.com", role: "user", orders: 8, joined: "2025-08-10" },
  { id: "4", name: "Mike Chen", email: "mike@example.com", role: "user", orders: 5, joined: "2025-10-05" },
  { id: "5", name: "Emma Davis", email: "emma@example.com", role: "user", orders: 15, joined: "2025-04-12" },
  { id: "6", name: "James Wilson", email: "james@example.com", role: "user", orders: 3, joined: "2025-12-01" },
];

export default function AdminUsers() {
  const [users, setUsers] = useState(mockUsers);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleRole = (id: string) => {
    setUsers(users.map((u) => u.id === id ? { ...u, role: u.role === "admin" ? "user" : "admin" } : u));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-serif">Users</h1>
        <p className="text-gray-500">{users.length} registered users</p>
      </motion.div>

      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 shadow-sm"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="p-4 font-medium">User</th>
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium">Orders</th>
                <th className="p-4 font-medium">Joined</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">{user.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleRole(user.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        user.role === "admin" ? "bg-purple-50 text-purple-600" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {user.role === "admin" ? <Shield size={12} /> : <User size={12} />}
                      {user.role}
                    </button>
                  </td>
                  <td className="p-4 text-sm">{user.orders}</td>
                  <td className="p-4 text-sm text-gray-500">{new Date(user.joined).toLocaleDateString()}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => deleteUser(user.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
