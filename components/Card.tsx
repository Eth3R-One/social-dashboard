"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  variant?:
    | "default"
    | "elevated"
    | "outlined"
    | "ghost"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error";
  size?: "sm" | "md" | "lg";
}

export function Card({
  children,
  className = "",
  hover = false,
  variant = "default",
  size = "md",
}: CardProps) {
  const variantClasses = {
    default: "surface-elevated border border-neutral-200/50 shadow-card",
    elevated: "surface-elevated border border-neutral-200/50 shadow-elevated",
    outlined: "bg-transparent border-2 border-neutral-200",
    ghost: "bg-transparent",
    primary:
      "bg-gradient-to-br from-white to-primary-50/50 border border-primary-200/50 shadow-card hover:border-primary-300",
    secondary:
      "bg-gradient-to-br from-white to-secondary-50/50 border border-secondary-200/50 shadow-card hover:border-secondary-300",
    success:
      "bg-gradient-to-br from-white to-success-50/50 border border-success-200/50 shadow-card hover:border-success-300",
    warning:
      "bg-gradient-to-br from-white to-warning-50/50 border border-warning-200/50 shadow-card hover:border-warning-300",
    error:
      "bg-gradient-to-br from-white to-error-50/50 border border-error-200/50 shadow-card hover:border-error-300",
  };

  const sizeClasses = {
    sm: "rounded-lg sm:rounded-xl",
    md: "rounded-xl sm:rounded-2xl",
    lg: "rounded-xl sm:rounded-2xl lg:rounded-3xl",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={
        hover
          ? {
              y: -4,
              boxShadow:
                variant === "default" ? "var(--shadow-elevated)" : undefined,
              transition: { duration: 0.2, ease: "easeOut" },
            }
          : {}
      }
      className={`
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${hover ? "transition-all duration-300 cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function CardHeader({
  children,
  className = "",
  size = "md",
}: CardHeaderProps) {
  const sizeClasses = {
    sm: "p-3 sm:p-4 border-b border-neutral-100",
    md: "p-4 sm:p-6 border-b border-neutral-100",
    lg: "p-5 sm:p-6 lg:p-8 border-b border-neutral-100",
  };

  return <div className={`${sizeClasses[size]} ${className}`}>{children}</div>;
}

interface CardTitleProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function CardTitle({
  children,
  className = "",
  size = "md",
}: CardTitleProps) {
  const sizeClasses = {
    sm: "text-sm sm:text-base font-semibold",
    md: "text-base sm:text-lg font-semibold",
    lg: "text-lg sm:text-xl font-semibold",
  };

  return (
    <h3
      className={`${sizeClasses[size]} text-neutral-900 text-balance leading-tight ${className}`}
    >
      {children}
    </h3>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function CardContent({
  children,
  className = "",
  size = "md",
}: CardContentProps) {
  const sizeClasses = {
    sm: "p-3 sm:p-4",
    md: "p-4 sm:p-6",
    lg: "p-5 sm:p-6 lg:p-8",
  };

  return <div className={`${sizeClasses[size]} ${className}`}>{children}</div>;
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function CardFooter({
  children,
  className = "",
  size = "md",
}: CardFooterProps) {
  const sizeClasses = {
    sm: "p-3 sm:p-4 pt-2 sm:pt-3 border-t border-neutral-100",
    md: "p-4 sm:p-6 pt-3 sm:pt-4 border-t border-neutral-100",
    lg: "p-5 sm:p-6 lg:p-8 pt-4 sm:pt-5 lg:pt-6 border-t border-neutral-100",
  };

  return <div className={`${sizeClasses[size]} ${className}`}>{children}</div>;
}

interface CardDescriptionProps {
  children: ReactNode;
  className?: string;
}

export function CardDescription({
  children,
  className = "",
}: CardDescriptionProps) {
  return (
    <p className={`text-sm text-neutral-600 mt-2 ${className}`}>{children}</p>
  );
}
