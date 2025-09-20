"use client";
import React from "react";
import { motion } from "framer-motion";
import StatCard from "../components/StatCard";
import {
  Users,
  Activity,
  DollarSign,
  UserPlus,
  TrendingUp,
  Eye,
  MessageSquare,
  Heart,
} from "lucide-react";

export default function Home() {
  const stats = [
    {
      title: "Total Visitors",
      value: "12,345",
      delta: "+12% vs last week",
      trend: "up" as const,
      color: "primary" as const,
      icon: <Users className="w-6 h-6" />,
    },
    {
      title: "Active Users",
      value: "2,847",
      delta: "-2% vs last hour",
      trend: "down" as const,
      color: "secondary" as const,
      icon: <Activity className="w-6 h-6" />,
    },
    {
      title: "Revenue",
      value: "$45,678",
      delta: "+18% this month",
      trend: "up" as const,
      color: "success" as const,
      icon: <DollarSign className="w-6 h-6" />,
    },
    {
      title: "New Signups",
      value: "284",
      delta: "+24 today",
      trend: "up" as const,
      color: "warning" as const,
      icon: <UserPlus className="w-6 h-6" />,
    },
  ];

  const additionalStats = [
    {
      title: "Page Views",
      value: "89,432",
      delta: "+8% vs yesterday",
      trend: "up" as const,
      color: "primary" as const,
      icon: <Eye className="w-6 h-6" />,
    },
    {
      title: "Comments",
      value: "1,247",
      delta: "+15% this week",
      trend: "up" as const,
      color: "secondary" as const,
      icon: <MessageSquare className="w-6 h-6" />,
    },
    {
      title: "Likes",
      value: "8,934",
      delta: "+22% this week",
      trend: "up" as const,
      color: "error" as const,
      icon: <Heart className="w-6 h-6" />,
    },
    {
      title: "Growth Rate",
      value: "23.5%",
      delta: "+3.2% vs last month",
      trend: "up" as const,
      color: "success" as const,
      icon: <TrendingUp className="w-6 h-6" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 mb-2">
            Welcome to Dashboard
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl">
            A modern, responsive dashboard built with Next.js, Tailwind CSS, and
            Framer Motion. Monitor your key metrics and insights in real-time.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-medium shadow-lg shadow-primary-500/25 min-h-[48px] touch-manipulation active:from-primary-700 active:to-primary-800"
          >
            View Analytics
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-secondary-50 text-secondary-700 rounded-xl hover:bg-secondary-100 transition-colors duration-200 font-medium border border-secondary-200 min-h-[48px] touch-manipulation active:bg-secondary-200"
          >
            Export Data
          </motion.button>
        </div>
      </motion.div>

      {/* Main Stats Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">
          Key Metrics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Additional Stats Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-success-gradient rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/30">
            <span className="text-lg sm:text-2xl">💚</span>
          </div>
          <span className="text-primary-gradient">Engagement Metrics</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {additionalStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/30"
      >
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">
          Recent Activity
        </h2>
        <div className="space-y-4">
          {[
            {
              action: "New user registered",
              time: "2 minutes ago",
              type: "success",
            },
            {
              action: "Payment received",
              time: "5 minutes ago",
              type: "success",
            },
            {
              action: "Server maintenance scheduled",
              time: "1 hour ago",
              type: "warning",
            },
            { action: "New comment posted", time: "2 hours ago", type: "info" },
          ].map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 hover:bg-neutral-50 cursor-pointer border ${
                activity.type === "success"
                  ? "border-success-200 bg-success-50/30"
                  : activity.type === "warning"
                  ? "border-warning-200 bg-warning-50/30"
                  : "border-neutral-200 bg-white"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  activity.type === "success"
                    ? "bg-success-100 text-success-600"
                    : activity.type === "warning"
                    ? "bg-warning-100 text-warning-600"
                    : "bg-primary-100 text-primary-600"
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-current"></div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-900">
                  {activity.action}
                </p>
                <p className="text-xs text-neutral-500">{activity.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
