import React from "react";
import { Card, CardContent, CardHeader } from "@/components/Card";
import { Chrome, ArrowLeft } from "lucide-react";
import Link from "next/link";
import SignInButton from "@/components/SignInButton";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md">
        {/* Back to Home */}
        <div className="mb-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-neutral-600 hover:text-primary-600 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </Link>
        </div>

        <Card className="shadow-2xl border-0">
          <CardHeader size="lg" className="text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-xl sm:text-2xl font-bold text-white">
                SD
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-sm sm:text-base text-neutral-600">
              Sign in to access your Social Dashboard
            </p>
          </CardHeader>

          <CardContent size="lg">
            <div className="space-y-4">
              <SignInButton />

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-neutral-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-neutral-500">
                    Secure authentication
                  </span>
                </div>
              </div>

              <div className="text-center text-sm text-neutral-500">
                <p>
                  By signing in, you agree to our{" "}
                  <a
                    href="#"
                    className="text-primary-600 hover:text-primary-700"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-primary-600 hover:text-primary-700"
                  >
                    Privacy Policy
                  </a>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-sm text-neutral-600">
          <p>
            Don't have an account?{" "}
            <span className="text-primary-600 font-medium">
              Sign up with Google to get started
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
