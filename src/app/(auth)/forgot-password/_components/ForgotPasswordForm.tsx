"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner"; // optional, toast notification
import Link from "next/link";

function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Forgot password mutation
  const forgotMutation = useMutation({
    mutationFn: async () => {
      if (!email) throw new Error("Please enter your email");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/auth/forgot-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to send reset link");
      }

      return data;
    },
    onSuccess: (data) => {
      toast.success(data.message || "Reset link sent successfully");
      setEmail(""); // clear field
    },
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    forgotMutation.mutate();
  };

  const isFieldFilled = () => email !== "";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Forgot Password
            </h1>
            <p className="text-gray-600 text-sm">
              Enter your email to reset your password
            </p>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                className="w-full h-[48px] px-4 text-gray-800 bg-transparent border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "email" || isFieldFilled()
                    ? "-top-2.5 text-xs text-black"
                    : "top-3 text-base text-gray-500"
                }`}
              >
                Email
              </label>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full h-[48px] bg-black hover:bg-gray-800 text-white font-medium rounded-lg transition-colors duration-200 text-base"
              disabled={forgotMutation.isPending}
            >
              {forgotMutation.isPending ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Remember your password?{" "}
              <Link
                href="/login"
                className="text-black hover:text-gray-800 font-medium"
              >
                Back to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordForm;
