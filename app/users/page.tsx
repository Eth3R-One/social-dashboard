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
    <div className="space-y-4 w-full">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Users</h2>
      </div>
      <motion.div
        key="users"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <div className="w-full rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="text-left p-6 font-semibold text-slate-900">
                    Name
                  </th>
                  <th className="text-left p-6 font-semibold text-slate-900">
                    Email
                  </th>
                  <th className="text-left p-6 font-semibold text-slate-900">
                    Company
                  </th>
                  <th className="text-right p-6 font-semibold text-slate-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {userData.map((user, index) => (
                  <motion.tr
                    key={user.email}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200"
                  >
                    <td className="p-6">
                      <div className="font-medium text-slate-900">
                        {user.name}
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="text-slate-600">{user.email}</div>
                    </td>
                    <td className="p-6">
                      <div className="text-slate-600">{user.company}</div>
                    </td>
                    <td className="p-6 flex items-center justify-end">
                      <Link
                        href={`/users/${user.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="p-2 rounded-lg hover:bg-slate-200 transition-colors duration-200 cursor-pointer"
                      >
                        <Eye className="h-4 w-4 text-slate-600" />
                      </Link>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <h3 className="text-xl font-bold">{selected.name}</h3>
            <p className="muted">{selected.email}</p>
            <div className="mt-4 text-sm">
              <div className="mt-2">
                <strong>Company:</strong> {selected.company ?? "N/A"}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
