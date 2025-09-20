"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { Card, CardContent, CardHeader } from "@/components/Card";
import {
  User,
  Mail,
  Calendar,
  Shield,
  LogOut,
  Settings,
  Activity,
  Clock,
  Loader2,
} from "lucide-react";
import { redirect } from "next/navigation";

import Image from "next/image";
import SignOutButton from "@/components/SignOutButton";

export default function ProfilePage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
          <span className="text-neutral-600">Loading profile...</span>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    redirect("/auth/signin");
    return null;
  }

  const { user } = session;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900">
            Profile
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 mt-1">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-3 bg-primary-50 text-primary-700 rounded-xl hover:bg-primary-100 transition-colors duration-200 font-medium border border-primary-200 min-h-[48px] touch-manipulation active:bg-primary-200 flex items-center justify-center"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </motion.button>
          <SignOutButton />
        </div>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card size="lg">
          <CardHeader size="lg">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Avatar */}
              <div className="relative">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "User"}
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-2xl object-cover"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {user.name?.charAt(0) || "U"}
                    </span>
                  </div>
                )}
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success-500 rounded-full border-4 border-white flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>

              {/* User Info */}
              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-bold text-neutral-900 mb-1">
                  {user.name || "Anonymous User"}
                </h2>
                <p className="text-neutral-600 mb-3">{user.email}</p>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-success-600">
                  <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                  <span className="font-medium">Active</span>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent size="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Account Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                  Account Information
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                      <User className="w-5 h-5 text-neutral-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600">Full Name</p>
                      <p className="font-medium text-neutral-900">
                        {user.name || "Not provided"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                      <Mail className="w-5 h-5 text-neutral-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600">Email Address</p>
                      <p className="font-medium text-neutral-900">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                      <Shield className="w-5 h-5 text-neutral-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600">Account ID</p>
                      <p className="font-medium text-neutral-900 font-mono text-sm">
                        {user.id || "Not available"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Session Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                  Session Details
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-neutral-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600">Last Sign In</p>
                      <p className="font-medium text-neutral-900">
                        {new Date().toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                      <Activity className="w-5 h-5 text-neutral-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600">Session Status</p>
                      <p className="font-medium text-success-600">Active</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                      <Clock className="w-5 h-5 text-neutral-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600">
                        Session Duration
                      </p>
                      <p className="font-medium text-neutral-900">
                        {Math.floor(Math.random() * 60) + 1} minutes
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardContent size="md" className="text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Settings className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="font-semibold text-neutral-900 mb-2">
              Account Settings
            </h3>
            <p className="text-sm text-neutral-600 mb-4">
              Manage your account preferences and security settings
            </p>
            <button className="w-full px-4 py-2 bg-primary-50 text-primary-700 rounded-xl hover:bg-primary-100 transition-colors duration-200 font-medium">
              Manage Settings
            </button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardContent size="md" className="text-center">
            <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Activity className="w-6 h-6 text-secondary-600" />
            </div>
            <h3 className="font-semibold text-neutral-900 mb-2">
              Activity Log
            </h3>
            <p className="text-sm text-neutral-600 mb-4">
              View your recent activity and login history
            </p>
            <button className="w-full px-4 py-2 bg-secondary-50 text-secondary-700 rounded-xl hover:bg-secondary-100 transition-colors duration-200 font-medium">
              View Activity
            </button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardContent size="md" className="text-center">
            <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-success-600" />
            </div>
            <h3 className="font-semibold text-neutral-900 mb-2">
              Privacy & Security
            </h3>
            <p className="text-sm text-neutral-600 mb-4">
              Control your privacy settings and security options
            </p>
            <button className="w-full px-4 py-2 bg-success-50 text-success-700 rounded-xl hover:bg-success-100 transition-colors duration-200 font-medium">
              Privacy Settings
            </button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
