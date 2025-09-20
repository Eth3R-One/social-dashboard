"use client";
import React from "react";
import { motion } from "framer-motion";

type Props = {
  title: string;
  value: string | number;
  delta?: string;
  icon?: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  color?: "primary" | "secondary" | "success" | "warning" | "error";
};

export default function StatCard({
  title,
  value,
  delta,
  icon,
  trend = "neutral",
  color = "primary",
}: Props) {
  const colorClasses = {
    primary: {
      value: "text-indigo-700 font-bold",
      icon: "bg-primary-gradient text-white shadow-lg shadow-indigo-500/30",
      trend:
        trend === "up"
          ? "text-green-600 font-semibold"
          : trend === "down"
          ? "text-red-600 font-semibold"
          : "text-gray-500",
      card: "bg-gradient-to-br from-white via-indigo-50/50 to-purple-50/50 border-2 border-indigo-200 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20",
    },
    secondary: {
      value: "text-orange-700 font-bold",
      icon: "bg-secondary-gradient text-white shadow-lg shadow-orange-500/30",
      trend:
        trend === "up"
          ? "text-green-600 font-semibold"
          : trend === "down"
          ? "text-red-600 font-semibold"
          : "text-gray-500",
      card: "bg-gradient-to-br from-white via-orange-50/50 to-red-50/50 border-2 border-orange-200 hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-500/20",
    },
    success: {
      value: "text-green-700 font-bold",
      icon: "bg-success-gradient text-white shadow-lg shadow-green-500/30",
      trend: "text-green-600 font-semibold",
      card: "bg-gradient-to-br from-white via-green-50/50 to-emerald-50/50 border-2 border-green-200 hover:border-green-300 hover:shadow-2xl hover:shadow-green-500/20",
    },
    warning: {
      value: "text-amber-700 font-bold",
      icon: "bg-warning-gradient text-white shadow-lg shadow-amber-500/30",
      trend: "text-amber-600 font-semibold",
      card: "bg-gradient-to-br from-white via-amber-50/50 to-yellow-50/50 border-2 border-amber-200 hover:border-amber-300 hover:shadow-2xl hover:shadow-amber-500/20",
    },
    error: {
      value: "text-red-700 font-bold",
      icon: "bg-error-gradient text-white shadow-lg shadow-red-500/30",
      trend: "text-red-600 font-semibold",
      card: "bg-gradient-to-br from-white via-red-50/50 to-pink-50/50 border-2 border-red-200 hover:border-red-300 hover:shadow-2xl hover:shadow-red-500/20",
    },
  };

  const currentColors = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2, ease: "easeOut" },
      }}
      className={`group rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 transition-all duration-300 hover-lift cursor-pointer ${currentColors.card}`}
    >
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm font-medium text-neutral-600 mb-1 sm:mb-2">
            {title}
          </p>
          <div
            className={`text-xl sm:text-2xl lg:text-3xl font-bold ${currentColors.value} mb-1`}
          >
            {value}
          </div>
          {delta && (
            <div
              className={`text-sm font-medium ${currentColors.trend} flex items-center gap-1`}
            >
              {trend === "up" && (
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              {trend === "down" && (
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              <span>{delta}</span>
            </div>
          )}
        </div>

        {icon && (
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.2 }}
            className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl ${currentColors.icon} flex items-center justify-center flex-shrink-0 transition-all duration-300`}
          >
            <div className="text-lg sm:text-xl lg:text-2xl">{icon}</div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
