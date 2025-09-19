"use client";
import React from "react";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import { Filter, Search } from "lucide-react";
import Navbar from "./Navbar";

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="w-full">
        <Navbar />
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
