"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

type LoadingSkeletonProps = {
  className?: string;
  count?: number;
  variant?: "card" | "line" | "circle" | "text" | "avatar" | "button";
  wrapperClass?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
};

export default function LoadingSkeleton({
  className,
  count = 1,
  variant = "line",
  wrapperClass,
  size = "md",
  animated = true,
}: LoadingSkeletonProps) {
  const baseClasses = "bg-neutral-200 overflow-hidden relative";

  const variantClasses = {
    card: "rounded-2xl",
    line: "rounded-md",
    circle: "rounded-full",
    text: "rounded-sm",
    avatar: "rounded-full",
    button: "rounded-xl",
  };

  const sizeClasses = {
    card: {
      sm: "h-32 w-full",
      md: "h-40 w-full",
      lg: "h-48 w-full",
    },
    line: {
      sm: "h-3 w-full",
      md: "h-4 w-full",
      lg: "h-5 w-full",
    },
    circle: {
      sm: "h-8 w-8",
      md: "h-10 w-10",
      lg: "h-12 w-12",
    },
    text: {
      sm: "h-3 w-3/4",
      md: "h-4 w-3/4",
      lg: "h-5 w-3/4",
    },
    avatar: {
      sm: "h-8 w-8",
      md: "h-10 w-10",
      lg: "h-12 w-12",
    },
    button: {
      sm: "h-8 w-20",
      md: "h-10 w-24",
      lg: "h-12 w-28",
    },
  };

  // Enhanced shimmer animation
  const shimmerTransition = {
    repeat: Infinity,
    duration: 1.8,
    ease: "easeInOut" as const,
  };

  const pulseTransition = {
    repeat: Infinity,
    duration: 2,
    ease: "easeInOut" as const,
  };

  return (
    <div className={clsx("space-y-3 w-full", wrapperClass)}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.1 }}
          className={clsx(
            baseClasses,
            variantClasses[variant],
            sizeClasses[variant][size],
            className
          )}
        >
          {/* Shimmer effect */}
          {animated && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: ["100%"] }}
              transition={shimmerTransition}
            />
          )}

          {/* Pulse effect for non-animated version */}
          {!animated && (
            <motion.div
              className="absolute inset-0 bg-neutral-300"
              initial={{ opacity: 1 }}
              animate={{ opacity: [1, 0.5, 1] }}
              transition={pulseTransition}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}

// Preset skeleton components for common use cases
export function SkeletonCard({
  className = "",
  animated = true,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <div
      className={`surface-elevated rounded-2xl p-6 border border-neutral-200/50 ${className}`}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <LoadingSkeleton variant="avatar" size="md" animated={animated} />
          <div className="flex-1 space-y-2">
            <LoadingSkeleton variant="text" size="md" animated={animated} />
            <LoadingSkeleton
              variant="text"
              size="sm"
              className="w-1/2"
              animated={animated}
            />
          </div>
        </div>
        <LoadingSkeleton variant="card" size="sm" animated={animated} />
        <div className="flex gap-2">
          <LoadingSkeleton variant="button" size="sm" animated={animated} />
          <LoadingSkeleton variant="button" size="sm" animated={animated} />
        </div>
      </div>
    </div>
  );
}

export function SkeletonTable({
  rows = 5,
  animated = true,
}: {
  rows?: number;
  animated?: boolean;
}) {
  return (
    <div className="surface-elevated rounded-2xl border border-neutral-200/50 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-neutral-200 bg-neutral-50">
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <LoadingSkeleton
              key={i}
              variant="text"
              size="sm"
              animated={animated}
            />
          ))}
        </div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-neutral-200">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="p-4">
            <div className="grid grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, j) => (
                <LoadingSkeleton
                  key={j}
                  variant="text"
                  size="md"
                  animated={animated}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
