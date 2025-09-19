"use client";
import React from "react";
import { motion } from "framer-motion";

type Props = {
  title: string;
  value: string | number;
  delta?: string;
  icon?: React.ReactNode;
};

export default function StatCard({ title, value, delta, icon }: Props) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(16,24,40,0.08)" }}
      className="rounded-2xl bg-white p-4 shadow-soft border"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm text-gray-500">{title}</div>
          <div className="text-2xl font-extrabold text-primary-600">
            {value}
          </div>
          {delta && <div className="text-xs text-gray-400 mt-1">{delta}</div>}
        </div>
        {icon && (
          <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
