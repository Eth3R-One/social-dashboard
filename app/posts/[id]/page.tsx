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
} from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/Card";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Mock data - in a real app, this would come from an API
const mockPost = {
  id: 1,
  title:
    "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
  body: "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto",
  userId: 1,
  author: {
    name: "Leanne Graham",
    email: "Sincere@april.biz",
    avatar: "LG",
  },
  publishedAt: "2024-01-15",
  readTime: "3 min read",
  tags: ["Technology", "Web Development", "React"],
  stats: {
    views: 1247,
    likes: 89,
    comments: 23,
  },
};

export default function PostDetail() {
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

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
                    {mockPost.author.avatar}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    {mockPost.author.name}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {mockPost.author.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-neutral-600">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{mockPost.publishedAt}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{mockPost.readTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{mockPost.stats.views.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 leading-tight">
              {mockPost.title}
            </h1>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {mockPost.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </CardHeader>

          <CardContent size="lg" className="prose prose-neutral max-w-none">
            <div className="text-lg leading-relaxed text-neutral-700">
              <p className="mb-6">{mockPost.body}</p>

              {/* Extended content for demonstration */}
              <p className="mb-6">
                {`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.`}
              </p>

              <p className="mb-6">
                {`Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.`}
              </p>

              <blockquote className="border-l-4 border-primary-500 pl-6 py-4 bg-primary-50 rounded-r-xl my-8">
                <p className="text-primary-900 font-medium italic">
                  This is an example of how a blockquote would look in our
                  design system with proper spacing and visual hierarchy.
                </p>
              </blockquote>

              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo.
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
                    {mockPost.stats.likes + (isLiked ? 1 : 0)}
                  </span>
                </motion.button>

                <button className="flex items-center gap-2 px-4 py-2 bg-neutral-100 text-neutral-600 rounded-xl hover:bg-neutral-200 transition-colors duration-200">
                  <MessageCircle className="h-4 w-4" />
                  <span className="font-medium">{mockPost.stats.comments}</span>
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
