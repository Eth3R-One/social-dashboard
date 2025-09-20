"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/Card";
import useFetch from "@/hooks/useFetch";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import Link from "next/link";
import Modal from "@/components/Modal";

type PostType = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function PostsPage() {
  const { data, loading, error, refetch } = useFetch<PostType[]>("posts");
  const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
  const [open, setOpen] = useState(false);

  const PostsLoading = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <LoadingSkeleton key={i} variant="card" size="lg" />
      ))}
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Posts</h1>
          <p className="text-neutral-600 mt-1">
            Explore our latest articles and insights
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-medium shadow-lg shadow-primary-500/25"
          >
            Create Post
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-secondary-50 text-secondary-700 rounded-xl hover:bg-secondary-100 transition-colors duration-200 font-medium border border-secondary-200"
          >
            Filter
          </motion.button>
        </div>
      </motion.div>

      {/* Loading State */}
      {loading && <PostsLoading />}

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="surface-elevated rounded-2xl p-6 border border-error-200 bg-error-50"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-error-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-error-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-error-900">
                  Failed to load posts
                </h3>
                <p className="text-sm text-error-700">{error}</p>
              </div>
            </div>
            <button
              onClick={refetch}
              className="px-4 py-2 bg-error-600 text-white rounded-xl hover:bg-error-700 transition-colors duration-200 font-medium"
            >
              Try Again
            </button>
          </div>
        </motion.div>
      )}

      {/* Posts Grid */}
      {!loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data?.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                hover
                variant={
                  index % 4 === 0
                    ? "primary"
                    : index % 4 === 1
                    ? "secondary"
                    : index % 4 === 2
                    ? "success"
                    : "warning"
                }
                className={`h-full flex flex-col border-l-4 ${
                  index % 4 === 0
                    ? "border-l-primary-500"
                    : index % 4 === 1
                    ? "border-l-secondary-500"
                    : index % 4 === 2
                    ? "border-l-success-500"
                    : "border-l-warning-500"
                }`}
              >
                <CardHeader size="md">
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full border ${
                        index % 4 === 0
                          ? "text-primary-600 bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200"
                          : index % 4 === 1
                          ? "text-secondary-600 bg-gradient-to-r from-secondary-50 to-secondary-100 border-secondary-200"
                          : index % 4 === 2
                          ? "text-success-600 bg-gradient-to-r from-success-50 to-success-100 border-success-200"
                          : "text-warning-600 bg-gradient-to-r from-warning-50 to-warning-100 border-warning-200"
                      }`}
                    >
                      #{post.id}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        setSelectedPost(post);
                        setOpen(true);
                      }}
                      className="p-2 rounded-lg hover:bg-secondary-50 transition-colors duration-200 group"
                    >
                      <Eye className="h-5 w-5 text-neutral-400 group-hover:text-secondary-600" />
                    </motion.button>
                  </div>
                  <CardTitle size="md" className="line-clamp-2">
                    {post.title}
                  </CardTitle>
                </CardHeader>

                <CardContent size="md" className="flex-1">
                  <p className="text-neutral-600 text-sm line-clamp-3 text-pretty leading-relaxed">
                    {post.body}
                  </p>
                </CardContent>

                <CardFooter size="md">
                  <Link
                    href={`/posts/${post.id}`}
                    className={`w-full px-4 py-2.5 font-medium rounded-xl transition-all duration-200 text-center shadow-sm hover:shadow-md ${
                      index % 4 === 0
                        ? "bg-gradient-to-r from-primary-50 to-primary-100 hover:from-primary-500 hover:to-primary-600 text-primary-700 hover:text-white border border-primary-200 hover:border-primary-500"
                        : index % 4 === 1
                        ? "bg-gradient-to-r from-secondary-50 to-secondary-100 hover:from-secondary-500 hover:to-secondary-600 text-secondary-700 hover:text-white border border-secondary-200 hover:border-secondary-500"
                        : index % 4 === 2
                        ? "bg-gradient-to-r from-success-50 to-success-100 hover:from-success-500 hover:to-success-600 text-success-700 hover:text-white border border-success-200 hover:border-success-500"
                        : "bg-gradient-to-r from-warning-50 to-warning-100 hover:from-warning-500 hover:to-warning-600 text-warning-700 hover:text-white border border-warning-200 hover:border-warning-500"
                    }`}
                  >
                    Read More
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Modal */}
      {selectedPost && (
        <Modal
          isOpen={open}
          onClose={() => {
            setOpen(false);
            setSelectedPost(null);
          }}
          title={selectedPost.title}
          description={`Post #${selectedPost.id}`}
          size="lg"
        >
          <div className="space-y-4">
            <div className="prose prose-neutral max-w-none">
              <p className="text-neutral-700 leading-relaxed">
                {selectedPost.body}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-neutral-200">
              <button className="px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors duration-200 font-medium">
                Edit Post
              </button>
              <button className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-xl hover:bg-neutral-200 transition-colors duration-200 font-medium">
                Share
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
