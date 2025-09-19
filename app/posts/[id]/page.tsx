"use client";
import React from "react";
import { Card } from "@/components/Card";

export default function PostDetail() {
  return (
    <div>
      <Card>
        <h2 className="text-2xl font-bold">Post title</h2>
        <p className="muted mt-2">Post ID: Post id • User: user details</p>
        <div className="mt-4 text-gray-700">Post</div>
      </Card>
    </div>
  );
}
