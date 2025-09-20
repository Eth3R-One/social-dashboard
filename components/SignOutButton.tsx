"use client";

import React from "react";
import { motion } from "framer-motion";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function SignOutButton() {
  const handleSignOut = () => {
    signOut({ callbackUrl: "/" });
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleSignOut}
      className="px-4 py-2 bg-error-50 text-error-700 rounded-xl hover:bg-error-100 transition-colors duration-200 font-medium border border-error-200"
    >
      <LogOut className="w-4 h-4 mr-2" />
      Sign Out
    </motion.button>
  );
}
