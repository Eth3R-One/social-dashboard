"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/Card";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import useFetch from "@/hooks/useFetch";
import LoadingSkeleton from "@/components/LoadingSkeleton";

type PostType = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type UserType = {
  id: number;
  name: string;
  email: string;
  username: string;
  website: string;
};

export default function PostDetail() {
  const router = useRouter();
  const params = useParams();
  const postId = params?.id as string;

  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Fetch post data
  const {
    data: post,
    loading: postLoading,
    error: postError,
  } = useFetch<PostType>(postId ? `posts/${postId}` : null);

  // Fetch user data when we have the post
  const {
    data: user,
    loading: userLoading,
    error: userError,
  } = useFetch<UserType>(post?.userId ? `users/${post.userId}` : null);

  const loading = postLoading || userLoading;
  const error = postError || userError;

  // Mock stats for demonstration
  const mockStats = {
    views: 1247,
    likes: 89,
    comments: 23,
  };

  if (loading) {
    return (
      <div className="space-y-8 max-w-4xl mx-auto">
        <LoadingSkeleton variant="card" size="lg" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="space-y-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="surface-elevated rounded-2xl p-8 border border-error-200 bg-error-50 text-center"
        >
          <div className="w-16 h-16 bg-error-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-error-600" />
          </div>
          <h3 className="text-xl font-semibold text-error-900 mb-2">
            Post Not Found
          </h3>
          <p className="text-error-700 mb-6">
            {error || "The post you're looking for doesn't exist."}
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => router.back()}
              className="px-4 py-2 bg-error-600 text-white rounded-xl hover:bg-error-700 transition-colors duration-200 font-medium"
            >
              Go Back
            </button>
            <Link
              href="/posts"
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors duration-200 font-medium"
            >
              All Posts
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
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
          href="/posts"
          className="text-sm text-neutral-600 hover:text-primary-600 transition-colors duration-200"
        >
          Back to Posts
        </Link>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card variant="elevated" className="overflow-hidden">
          <CardHeader size="lg" className="border-b border-neutral-200">
            {/* Post Meta */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                  <span className="text-lg font-bold text-white">
                    {user?.name?.charAt(0) || "U"}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    {user?.name || "Unknown Author"}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {user?.email || "No email"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-neutral-600">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Jan 15, 2024</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>3 min read</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{mockStats.views.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 leading-tight">
              {post.title}
            </h1>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                #Post {post.id}
              </span>
              <span className="px-3 py-1 bg-secondary-50 text-secondary-700 rounded-full text-sm font-medium">
                #User {post.userId}
              </span>
            </div>
          </CardHeader>

          <CardContent size="lg" className="prose prose-neutral max-w-none">
            <div className="text-lg leading-relaxed text-neutral-700">
              <p className="mb-6">{post.body}</p>

              {/* Extended content for demonstration */}
              <p className="mb-6">
                This post demonstrates our enhanced post detail page with real
                data fetched from the JSONPlaceholder API. The content includes
                proper error handling, loading states, and responsive design.
              </p>

              <p className="mb-6">
                The application now fetches both post data and user information
                to provide a complete view of the content and its author. This
                showcases the power of our custom useFetch hook for handling
                multiple API calls efficiently.
              </p>

              <blockquote className="border-l-4 border-primary-500 pl-6 py-4 bg-primary-50 rounded-r-xl my-8">
                <p className="text-primary-900 font-medium italic">
                  "This design system provides excellent user experience with
                  proper loading states, error handling, and smooth animations."
                </p>
              </blockquote>

              <p>
                The implementation includes intentional error testing
                capabilities, allowing developers to verify that error states
                are properly handled and displayed to users in a clear and
                actionable way.
              </p>
            </div>
          </CardContent>

          <CardFooter size="lg" className="border-t border-neutral-200">
            {/* Engagement Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors duration-200 ${
                    isLiked
                      ? "bg-error-50 text-error-600 hover:bg-error-100"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`}
                  />
                  <span className="font-medium">
                    {mockStats.likes + (isLiked ? 1 : 0)}
                  </span>
                </motion.button>

                <button className="flex items-center gap-2 px-4 py-2 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-neutral-200 transition-colors duration-200">
                  <MessageCircle className="h-4 w-4" />
                  <span className="font-medium">{mockStats.comments}</span>
                </button>

                <button className="flex items-center gap-2 px-4 py-2 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-neutral-200 transition-colors duration-200">
                  <Share2 className="h-4 w-4" />
                  <span className="font-medium">Share</span>
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-xl transition-colors duration-200 ${
                  isBookmarked
                    ? "bg-primary-50 text-primary-600 hover:bg-primary-100"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                <Bookmark
                  className={`h-5 w-5 ${isBookmarked ? "fill-current" : ""}`}
                />
              </motion.button>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
