import React from "react";
import { signIn } from "@/auth";
import { Chrome } from "lucide-react";

export default function SignInButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google", { redirectTo: "/profile" });
      }}
    >
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-white border-2 border-neutral-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all duration-200 font-medium text-neutral-700 hover:text-primary-700"
      >
        <Chrome className="w-5 h-5" />
        Continue with Google
      </button>
    </form>
  );
}
