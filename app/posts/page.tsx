"use client";
import React from "react";
import { motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/Card";

const postsData = [
  {
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi",
    content:
      "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto",
  },
  {
    id: 2,
    title: "qui est esse",
    content:
      "est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores neque fugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis qui aperiam non debitis possimus qui neque nisi nulla",
  },
  {
    id: 3,
    title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
    content:
      "et iusto sed quo iure voluptatem occaecati omnis eligendi aut ad voluptatem doloribus vel accusantium quis pariatur molestiae porro eius odio et labore et velit aut",
  },
  {
    id: 4,
    title: "eum et est occaecati",
    content:
      "ullam et saepe reiciendis voluptatem adipisci sit amet autem assumenda provident rerum culpa quis hic commodi nesciunt rem tenetur doloremque ipsam iure quis sunt voluptatem rerum illo velit",
  },
];

export default function PostsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Posts</h2>
      </div>

      <motion.div
        key="posts"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {postsData.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.1 } }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            <Card hover className="h-full flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 sm:px-3 py-1 rounded-full">
                    #{post.id}
                  </span>
                  <button className="p-1 rounded-lg hover:bg-slate-100 transition-colors duration-200">
                    <MoreHorizontal className="h-4 w-4 text-slate-400" />
                  </button>
                </div>
                <CardTitle className="text-base sm:text-lg line-clamp-2">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-slate-600 text-sm line-clamp-3 text-pretty leading-relaxed">
                  {post.content}
                </p>
              </CardContent>
              <CardFooter>
                <button className="w-full px-4 py-2 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 font-medium rounded-lg transition-all duration-200 border border-slate-200 hover:border-emerald-200 text-sm sm:text-base">
                  Read More
                </button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
