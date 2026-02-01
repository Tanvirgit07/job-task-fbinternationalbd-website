"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toast } from "sonner"; // optional toast

function ResetPasswordForm() {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const session = useSession();
  const TOKEN = session?.data?.user?.accessToken;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isFieldFilled = (fieldName: keyof typeof formData) => {
    return formData[fieldName] !== "";
  };

  // Reset Password mutation
  const resetPassMutation = useMutation({
    mutationFn: async () => {
      if (!TOKEN) throw new Error("Invalid session. Please login again.");
      if (!formData.password) throw new Error("Password is required.");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/auth/reset-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOKEN}`,
          },
          body: JSON.stringify({
            token: TOKEN,
            newPassword: formData.password,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to reset password");
      }

      return data;
    },
    onSuccess: (data) => {
      toast.success(data.message || "Password reset successfully");
      setFormData({ password: "", confirmPassword: "" });
    },
    onError: (error) => {
      toast.error(error?.message || "Something went wrong");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    resetPassMutation.mutate();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Reset Password
            </h1>
            <p className="text-gray-600 text-sm">
              Enter your new password below
            </p>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* New Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                className="w-full h-[48px] px-4 pr-12 text-gray-800 bg-transparent border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "password" || isFieldFilled("password")
                    ? "-top-2.5 text-xs text-black"
                    : "top-3 text-base text-gray-500"
                }`}
              >
                New Password
              </label>

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("confirmPassword")}
                onBlur={() => setFocusedField(null)}
                className="w-full h-[48px] px-4 pr-12 text-gray-800 bg-transparent border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "confirmPassword" ||
                  isFieldFilled("confirmPassword")
                    ? "-top-2.5 text-xs text-black"
                    : "top-3 text-base text-gray-500"
                }`}
              >
                Confirm Password
              </label>

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full h-[48px] bg-black hover:bg-gray-800 text-white font-medium rounded-lg transition-colors duration-200 text-base"
              disabled={resetPassMutation.isPending}
            >
              {resetPassMutation.isPending ? "Resetting..." : "Reset Password"}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Password updated?{" "}
              <a
                href="#"
                className="text-black hover:text-gray-800 font-medium"
              >
                Back to Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordForm;
