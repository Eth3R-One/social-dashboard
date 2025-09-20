"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSession, signIn, signOut } from "next-auth/react";
import { User, LogIn, LogOut, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AuthStatus() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex items-center gap-2 px-3 py-3 bg-neutral-100 rounded-xl min-h-[44px]">
        <Loader2 className="w-4 h-4 animate-spin text-neutral-600" />
        <span className="text-sm text-neutral-600 hidden sm:block">
          Loading...
        </span>
      </div>
    );
  }

  if (session?.user) {
    return (
      <div className="flex items-center gap-3">
        {/* User Profile Link */}
        <Link href="/profile">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 px-3 py-3 bg-primary-50 hover:bg-primary-100 rounded-xl transition-colors duration-200 border border-primary-200 min-h-[44px] touch-manipulation active:bg-primary-200"
          >
            {session.user.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name || "User"}
                width={24}
                height={24}
                className="w-6 h-6 rounded-lg object-cover"
              />
            ) : (
              <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-xs font-bold text-white">
                  {session.user.name?.charAt(0) || "U"}
                </span>
              </div>
            )}
            <span className="text-sm font-medium text-primary-700 hidden sm:block">
              {session.user.name || "Profile"}
            </span>
          </motion.div>
        </Link>

        {/* Sign Out Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => signOut({ callbackUrl: "/" })}
          className="p-3 bg-error-50 text-error-700 rounded-xl hover:bg-error-100 transition-colors duration-200 border border-error-200 min-h-[44px] min-w-[44px] touch-manipulation active:bg-error-200"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </motion.button>
      </div>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => signIn("google", { callbackUrl: "/profile" })}
      className="flex items-center gap-2 px-4 py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors duration-200 font-medium min-h-[44px] touch-manipulation active:bg-primary-700"
    >
      <LogIn className="w-4 h-4" />
      <span className="hidden sm:block">Sign In</span>
    </motion.button>
  );
}
