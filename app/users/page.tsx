"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

import Modal from "../../components/Modal";
import { ExternalLink, Eye, AlertCircle } from "lucide-react";
import Link from "next/link";
import useFetch from "@/hooks/useFetch";
import LoadingSkeleton from "@/components/LoadingSkeleton";

type UserType = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
};

export default function UsersPage() {
  const [selected, setSelected] = useState<UserType | null>(null);

  // Fetch users data from API
  const {
    data: users,
    loading,
    error,
    refetch,
  } = useFetch<UserType[]>("users");

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900">
            Users
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 mt-1">
            Manage and view user information
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-3 bg-primary-50 text-primary-700 rounded-xl hover:bg-primary-100 transition-colors duration-200 font-medium border border-primary-200 min-h-[48px] touch-manipulation active:bg-primary-200"
          >
            Add User
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-3 bg-secondary-50 text-secondary-700 rounded-xl hover:bg-secondary-100 transition-colors duration-200 font-medium border border-secondary-200 min-h-[48px] touch-manipulation active:bg-secondary-200"
          >
            Export
          </motion.button>
        </div>
      </motion.div>

      {/* Loading State */}
      {loading && (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <LoadingSkeleton key={i} variant="card" size="md" />
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="surface-elevated rounded-2xl p-6 border border-error-200 bg-error-50"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-error-100 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-error-600" />
              </div>
              <div>
                <h3 className="font-semibold text-error-900">
                  Failed to load users
                </h3>
                <p className="text-sm text-error-700">{error}</p>
              </div>
            </div>
            <button
              onClick={refetch}
              className="px-4 py-2 bg-error-600 text-white rounded-xl hover:bg-error-700 transition-colors duration-200 font-medium"
            >
              Try Again
            </button>
          </div>
        </motion.div>
      )}

      {/* Users Table */}
      {!loading && !error && users && (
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
                  <th className="text-left p-3 sm:p-4 lg:p-6 font-semibold text-neutral-900 text-sm sm:text-base">
                    User
                  </th>
                  <th className="text-left p-3 sm:p-4 lg:p-6 font-semibold text-neutral-900 hidden sm:table-cell text-sm sm:text-base">
                    Email
                  </th>
                  <th className="text-left p-3 sm:p-4 lg:p-6 font-semibold text-neutral-900 hidden md:table-cell text-sm sm:text-base">
                    Company
                  </th>
                  <th className="text-right p-3 sm:p-4 lg:p-6 font-semibold text-neutral-900 text-sm sm:text-base">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {users.map((user: UserType, index: number) => (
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
                    onClick={() => setSelected(user)}
                  >
                    <td className="p-3 sm:p-4 lg:p-6">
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
                    <td className="p-3 sm:p-4 lg:p-6 hidden sm:table-cell">
                      <div className="text-neutral-600 truncate max-w-xs text-sm sm:text-base">
                        {user.email}
                      </div>
                    </td>
                    <td className="p-3 sm:p-4 lg:p-6 hidden md:table-cell">
                      <div className="text-neutral-600 truncate max-w-xs text-sm sm:text-base">
                        {user.company.name}
                      </div>
                    </td>
                    <td className="p-3 sm:p-4 lg:p-6">
                      <div className="flex items-center justify-end gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 sm:p-3 rounded-lg hover:bg-secondary-50 transition-colors duration-200 text-neutral-400 hover:text-secondary-600 group min-h-[40px] min-w-[40px] touch-manipulation active:bg-secondary-100"
                        >
                          <Eye className="h-4 w-4" />
                        </motion.button>
                        <Link
                          href={`/users/${user.id}`}
                          className="p-2 sm:p-3 rounded-lg hover:bg-primary-50 transition-colors duration-200 text-neutral-400 hover:text-primary-600 min-h-[40px] min-w-[40px] touch-manipulation active:bg-primary-100 flex items-center justify-center"
                          onClick={(evt) => {
                            evt.stopPropagation();
                          }}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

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
                <h3 className="text-xl font-semibold text-gray-900">
                  {selected.name}
                </h3>
                <p className="text-gray-600">{selected.email}</p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-900">{selected.email}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Company
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-900">
                      {selected.company?.name || "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  User ID
                </label>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-900 font-mono">
                    {selected.id || "Not assigned"}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
              <Link
                href={`/users/${selected.id}`}
                className="px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors duration-200 font-medium"
              >
                View Details
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
