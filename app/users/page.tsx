"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

import Modal from "../../components/Modal";
import { Eye } from "lucide-react";
import Link from "next/link";
const userData = [
  {
    id: 1,
    name: "Leanne Graham",
    email: "Sincere@april.biz",
    company: "Romaguera-Crona",
  },
  { name: "Ervin Howell", email: "Shanna@melissa.tv", company: "Deckow-Crist" },
  {
    id: 2,
    name: "Clementine Bauch",
    email: "Nathan@yesenia.net",
    company: "Romaguera-Jacobson",
  },
  {
    id: 3,
    name: "Patricia Lebsack",
    email: "Julianne.OConner@kory.org",
    company: "Robel-Corkery",
  },
];

export default function UsersPage() {
  const [selected, setSelected] = useState<{
    name: string;
    email: string;
    company: string;
    id?: number;
  } | null>(null);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Users</h1>
          <p className="text-neutral-600 mt-1">
            Manage and view user information
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-primary-50 text-primary-700 rounded-xl hover:bg-primary-100 transition-colors duration-200 font-medium border border-primary-200"
          >
            Add User
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-secondary-50 text-secondary-700 rounded-xl hover:bg-secondary-100 transition-colors duration-200 font-medium border border-secondary-200"
          >
            Export
          </motion.button>
        </div>
      </motion.div>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="surface-elevated rounded-2xl border border-neutral-200/50 shadow-card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="text-left p-6 font-semibold text-neutral-900">
                  User
                </th>
                <th className="text-left p-6 font-semibold text-neutral-900 hidden sm:table-cell">
                  Email
                </th>
                <th className="text-left p-6 font-semibold text-neutral-900 hidden md:table-cell">
                  Company
                </th>
                <th className="text-right p-6 font-semibold text-neutral-900">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {userData.map((user, index) => (
                <motion.tr
                  key={user.email}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`transition-all duration-200 group cursor-pointer ${
                    index % 4 === 0
                      ? "hover:bg-primary-50/50 hover:border-l-4 hover:border-l-primary-500"
                      : index % 4 === 1
                      ? "hover:bg-secondary-50/50 hover:border-l-4 hover:border-l-secondary-500"
                      : index % 4 === 2
                      ? "hover:bg-success-50/50 hover:border-l-4 hover:border-l-success-500"
                      : "hover:bg-warning-50/50 hover:border-l-4 hover:border-l-warning-500"
                  }`}
                >
                  <td className="p-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          index % 4 === 0
                            ? "bg-gradient-to-br from-primary-500 to-primary-600"
                            : index % 4 === 1
                            ? "bg-gradient-to-br from-secondary-500 to-secondary-600"
                            : index % 4 === 2
                            ? "bg-gradient-to-br from-success-500 to-success-600"
                            : "bg-gradient-to-br from-warning-500 to-warning-600"
                        }`}
                      >
                        <span className="text-sm font-bold text-white">
                          {user.name.charAt(0)}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-neutral-900 truncate">
                          {user.name}
                        </div>
                        <div className="text-sm text-neutral-600 truncate sm:hidden">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-6 hidden sm:table-cell">
                    <div className="text-neutral-600 truncate max-w-xs">
                      {user.email}
                    </div>
                  </td>
                  <td className="p-6 hidden md:table-cell">
                    <div className="text-neutral-600 truncate max-w-xs">
                      {user.company}
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center justify-end gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelected(user)}
                        className="p-2 rounded-lg hover:bg-secondary-50 transition-colors duration-200 text-neutral-400 hover:text-secondary-600 group"
                      >
                        <Eye className="h-4 w-4" />
                      </motion.button>
                      <Link
                        href={`/users/${user.id}`}
                        className="p-2 rounded-lg hover:bg-primary-50 transition-colors duration-200 text-neutral-400 hover:text-primary-600"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </Link>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* User Details Modal */}
      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name}
        description="User Details"
        size="md"
      >
        {selected && (
          <div className="space-y-6">
            {/* User Avatar & Basic Info */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
                <span className="text-xl font-bold text-white">
                  {selected.name.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral-900">
                  {selected.name}
                </h3>
                <p className="text-neutral-600">{selected.email}</p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">
                    Email Address
                  </label>
                  <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                    <p className="text-sm text-neutral-900">{selected.email}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">
                    Company
                  </label>
                  <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                    <p className="text-sm text-neutral-900">
                      {selected.company || "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700">
                  User ID
                </label>
                <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200">
                  <p className="text-sm text-neutral-900 font-mono">
                    {selected.id || "Not assigned"}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-neutral-200">
              <button className="px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors duration-200 font-medium">
                Edit User
              </button>
              <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-xl hover:bg-neutral-200 transition-colors duration-200 font-medium">
                Send Message
              </button>
              <button className="px-4 py-2 bg-error-100 text-error-700 rounded-xl hover:bg-error-200 transition-colors duration-200 font-medium ml-auto">
                Delete User
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
