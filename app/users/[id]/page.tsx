"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Mail,
  Phone,
  Globe,
  Calendar,
  Edit,
  MessageCircle,
  MoreHorizontal,
  Activity,
  FileText,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/Card";
import StatCard from "@/components/StatCard";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Mock data - in a real app, this would come from an API
const mockUser = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  phone: "1-770-736-8031 x56442",
  website: "hildegard.org",
  company: {
    name: "Romaguera-Crona",
    catchPhrase: "Multi-layered client-server neural-net",
    bs: "harness real-time e-markets",
  },
  address: {
    street: "Kulas Light",
    suite: "Apt. 556",
    city: "Gwenborough",
    zipcode: "92998-3874",
    geo: {
      lat: "-37.3159",
      lng: "81.1496",
    },
  },
  joinedAt: "2023-01-15",
  status: "active",
  avatar: "LG",
  stats: {
    posts: 12,
    followers: 1247,
    following: 89,
    likes: 2341,
  },
  recentActivity: [
    { type: "post", title: "Published a new article", time: "2 hours ago" },
    { type: "comment", title: "Commented on a post", time: "5 hours ago" },
    { type: "like", title: "Liked 3 posts", time: "1 day ago" },
  ],
};

export default function UserDetail() {
  const router = useRouter();

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Back Navigation */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-3"
      >
        <button
          onClick={() => router.back()}
          className="p-2 rounded-xl hover:bg-neutral-100 transition-colors duration-200 text-neutral-600 hover:text-neutral-900"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Link
          href="/users"
          className="text-sm text-neutral-600 hover:text-primary-600 transition-colors duration-200"
        >
          Back to Users
        </Link>
      </motion.div>

      {/* User Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card variant="elevated" className="overflow-hidden">
          <CardContent size="lg">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Avatar and Basic Info */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-center lg:items-start gap-6">
                <div className="relative">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center shadow-elevated">
                    <span className="text-4xl font-bold text-white">
                      {mockUser.avatar}
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success-500 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>

                <div className="text-center lg:text-left">
                  <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                    {mockUser.name}
                  </h1>
                  <p className="text-lg text-neutral-600 mb-1">
                    @{mockUser.username}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-success-600 mb-4">
                    <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                    <span className="font-medium capitalize">
                      {mockUser.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                    <button className="px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors duration-200 font-medium">
                      <MessageCircle className="h-4 w-4 inline mr-2" />
                      Message
                    </button>
                    <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-xl hover:bg-neutral-200 transition-colors duration-200 font-medium">
                      <Edit className="h-4 w-4 inline mr-2" />
                      Edit
                    </button>
                    <button className="p-2 bg-neutral-100 text-neutral-700 rounded-xl hover:bg-neutral-200 transition-colors duration-200">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="flex-1">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <StatCard
                    title="Posts"
                    value={mockUser.stats.posts.toString()}
                    icon={<FileText className="h-5 w-5" />}
                    color="primary"
                  />
                  <StatCard
                    title="Followers"
                    value={mockUser.stats.followers.toLocaleString()}
                    icon={<Users className="h-5 w-5" />}
                    color="secondary"
                  />
                  <StatCard
                    title="Following"
                    value={mockUser.stats.following.toString()}
                    icon={<Users className="h-5 w-5" />}
                    color="success"
                  />
                  <StatCard
                    title="Likes"
                    value={mockUser.stats.likes.toLocaleString()}
                    icon={<Activity className="h-5 w-5" />}
                    color="warning"
                  />
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                        <Mail className="h-5 w-5 text-neutral-600" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Email</p>
                        <p className="font-medium text-neutral-900">
                          {mockUser.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                        <Phone className="h-5 w-5 text-neutral-600" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Phone</p>
                        <p className="font-medium text-neutral-900">
                          {mockUser.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                        <Globe className="h-5 w-5 text-neutral-600" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Website</p>
                        <p className="font-medium text-neutral-900">
                          {mockUser.website}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-neutral-100 rounded-xl flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-neutral-600" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600">Joined</p>
                        <p className="font-medium text-neutral-900">
                          {mockUser.joinedAt}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Additional Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Company Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card variant="default">
            <CardContent size="lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-6">
                Company Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl flex items-center justify-center">
                    <span className="text-lg font-bold text-white">
                      {mockUser.company.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-neutral-900 mb-1">
                      {mockUser.company.name}
                    </h4>
                    <p className="text-sm text-neutral-600 mb-2">
                      {mockUser.company.catchPhrase}
                    </p>
                    <p className="text-xs text-neutral-500 bg-neutral-50 px-3 py-1 rounded-full inline-block">
                      {mockUser.company.bs}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200">
                  <h5 className="font-medium text-neutral-900 mb-3">Address</h5>
                  <div className="text-sm text-neutral-600 space-y-1">
                    <p>
                      {mockUser.address.street}, {mockUser.address.suite}
                    </p>
                    <p>
                      {mockUser.address.city}, {mockUser.address.zipcode}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card variant="default">
            <CardContent size="lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-6">
                Recent Activity
              </h3>

              <div className="space-y-4">
                {mockUser.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        activity.type === "post"
                          ? "bg-primary-50 text-primary-600"
                          : activity.type === "comment"
                          ? "bg-secondary-50 text-secondary-600"
                          : "bg-error-50 text-error-600"
                      }`}
                    >
                      {activity.type === "post" && (
                        <FileText className="h-4 w-4" />
                      )}
                      {activity.type === "comment" && (
                        <MessageCircle className="h-4 w-4" />
                      )}
                      {activity.type === "like" && (
                        <Activity className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-neutral-900">
                        {activity.title}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200">
                <button className="w-full px-4 py-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-xl transition-colors duration-200">
                  View All Activity
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
