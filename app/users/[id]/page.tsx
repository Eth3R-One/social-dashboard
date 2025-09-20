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
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/Card";
import StatCard from "@/components/StatCard";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import useFetch from "@/hooks/useFetch";
import LoadingSkeleton from "@/components/LoadingSkeleton";

type UserType = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
};

type PostType = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function UserDetail() {
  const router = useRouter();
  const params = useParams();
  const userId = params?.id as string;

  // Fetch user data
  const {
    data: user,
    loading: userLoading,
    error: userError,
  } = useFetch<UserType>(userId ? `users/${userId}` : null);

  // Fetch user's posts
  const {
    data: userPosts,
    loading: postsLoading,
    error: postsError,
  } = useFetch<PostType[]>(userId ? `posts?userId=${userId}` : null);

  const loading = userLoading || postsLoading;
  const error = userError || postsError;

  if (loading) {
    return (
      <div className="space-y-8 max-w-6xl mx-auto">
        <LoadingSkeleton variant="card" size="lg" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <LoadingSkeleton variant="card" size="md" />
          <LoadingSkeleton variant="card" size="md" />
          <LoadingSkeleton variant="card" size="md" />
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="space-y-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="surface-elevated rounded-2xl p-8 border border-error-200 bg-error-50 text-center"
        >
          <div className="w-16 h-16 bg-error-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-error-600" />
          </div>
          <h3 className="text-xl font-semibold text-error-900 mb-2">
            User Not Found
          </h3>
          <p className="text-error-700 mb-6">
            {error || "The user you're looking for doesn't exist."}
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => router.back()}
              className="px-4 py-2 bg-error-600 text-white rounded-xl hover:bg-error-700 transition-colors duration-200 font-medium"
            >
              Go Back
            </button>
            <Link
              href="/users"
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors duration-200 font-medium"
            >
              All Users
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Mock stats for demonstration (could be calculated from userPosts)
  const mockStats = {
    posts: userPosts?.length || 0,
    followers: 1247,
    following: 89,
  };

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
          className="p-2 hover:bg-neutral-100 rounded-xl transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5 text-neutral-600" />
        </button>
        <div className="flex items-center gap-2 text-sm text-neutral-600">
          <Link
            href="/users"
            className="hover:text-primary-600 transition-colors"
          >
            Users
          </Link>
          <span>/</span>
          <span className="text-neutral-900 font-medium">{user.name}</span>
        </div>
      </motion.div>

      {/* User Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card size="lg" className="overflow-hidden">
          <CardContent size="lg">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              {/* Avatar */}
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {user.name.charAt(0)}
                </span>
              </div>

              {/* User Info */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-neutral-900">
                      {user.name}
                    </h1>
                    <p className="text-lg text-neutral-600 mt-1">
                      @{user.username}
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-sm text-neutral-600">
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        <span>{user.phone}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Globe className="w-4 h-4" />
                        <a
                          href={`https://${user.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-700 transition-colors"
                        >
                          {user.website}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors duration-200 font-medium"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-4 py-2 bg-secondary-50 text-secondary-700 rounded-xl hover:bg-secondary-100 transition-colors duration-200 font-medium border border-secondary-200"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </motion.button>
                    <button className="p-2 hover:bg-neutral-100 rounded-xl transition-colors duration-200">
                      <MoreHorizontal className="w-5 h-5 text-neutral-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <StatCard
          title="Posts"
          value={mockStats.posts.toString()}
          delta={`${mockStats.posts} total posts`}
          trend="up"
          color="primary"
          icon={<FileText className="w-6 h-6" />}
        />
        <StatCard
          title="Followers"
          value={mockStats.followers.toLocaleString()}
          delta="+12% this month"
          trend="up"
          color="secondary"
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          title="Following"
          value={mockStats.following.toString()}
          delta="Active connections"
          trend="up"
          color="success"
          icon={<Activity className="w-6 h-6" />}
        />
      </motion.div>

      {/* User Details and Posts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardContent size="lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-6">
                User Information
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-neutral-700">
                    Company
                  </label>
                  <p className="text-neutral-900 mt-1">{user.company.name}</p>
                  <p className="text-sm text-neutral-600">
                    {user.company.catchPhrase}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-neutral-700">
                    Address
                  </label>
                  <p className="text-neutral-900 mt-1">
                    {user.address.suite}, {user.address.street}
                  </p>
                  <p className="text-sm text-neutral-600">
                    {user.address.city}, {user.address.zipcode}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-neutral-700">
                    Contact
                  </label>
                  <p className="text-neutral-900 mt-1">{user.phone}</p>
                  <p className="text-sm text-neutral-600">{user.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* User Posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardContent size="lg">
              <h3 className="text-xl font-semibold text-neutral-900 mb-6">
                Recent Posts ({userPosts?.length || 0})
              </h3>

              <div className="space-y-4">
                {userPosts && userPosts.length > 0 ? (
                  userPosts.slice(0, 5).map((post) => (
                    <div key={post.id} className="p-4 bg-neutral-50 rounded-xl">
                      <h4 className="font-medium text-neutral-900 mb-2 line-clamp-2">
                        {post.title}
                      </h4>
                      <p className="text-sm text-neutral-600 line-clamp-3">
                        {post.body}
                      </p>
                      <Link
                        href={`/posts/${post.id}`}
                        className="text-sm text-primary-600 hover:text-primary-700 transition-colors mt-2 inline-block"
                      >
                        Read more →
                      </Link>
                    </div>
                  ))
                ) : (
                  <p className="text-neutral-600 text-center py-8">
                    No posts available
                  </p>
                )}
              </div>

              {userPosts && userPosts.length > 5 && (
                <div className="mt-6 text-center">
                  <Link
                    href={`/posts?userId=${user.id}`}
                    className="px-4 py-2 bg-primary-50 text-primary-700 rounded-xl hover:bg-primary-100 transition-colors duration-200 font-medium"
                  >
                    View All Posts
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
