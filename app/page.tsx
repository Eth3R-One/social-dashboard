"use client";
import React from "react";
import StatCard from "../components/StatCard";

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold leading-tight">
            Welcome to <span className="text-primary-600">The</span> Dashboard
          </h1>
          <p className="muted mt-1">
            A modern mini-dashboard built with Next.js, Tailwind, and Framer
            Motion.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        <StatCard
          title="Visitors"
          value="1,234"
          delta="+12% vs last week"
          icon={<span>👥</span>}
        />
        <StatCard
          title="Active"
          value="87"
          delta="-1% vs last hour"
          icon={<span>⚡</span>}
        />
        <StatCard
          title="Revenue"
          value="$4,560"
          delta="+6% month"
          icon={<span>💰</span>}
        />
        <StatCard
          title="New Signups"
          value="28"
          delta="+4 today"
          icon={<span>🆕</span>}
        />
      </div>
    </div>
  );
}
