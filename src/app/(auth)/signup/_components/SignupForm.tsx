"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, EyeOff } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";

// TypeScript type for form data
interface SignupFormData {
  username: string;
  email: string;
  password: string;
  role: string;
}

function SignupForm() {
  const [formData, setFormData] = useState<SignupFormData>({
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const router = useRouter();

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle role change
  const handleRoleChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      role: value,
    }));
  };

  // Mutation for creating user
  const createUserMutation = useMutation({
    mutationFn: async (data: SignupFormData) => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Registration failed");
      }

      return result;
    },

    onSuccess: (data) => {
      console.log("User created successfully:", data);
      toast.success("User created successfully!");
      router.push("/login")
    },

    onError: (error) => {
      console.error("Signup error:", error.message);
      toast.error(error.message); // temporary feedback
    },
  });

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createUserMutation.mutate(formData);
  };

  // Check if field has value (for floating label)
  const isFieldFilled = (fieldName: keyof SignupFormData) => {
    return formData[fieldName] !== "";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Create Account
            </h1>
            <p className="text-gray-600 text-sm">
              Fill in the details to get started
            </p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            {/* Username */}
            <div className="relative">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("username")}
                onBlur={() => setFocusedField(null)}
                className="w-full h-[48px] px-4 text-gray-900 bg-transparent border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "username" || isFieldFilled("username")
                    ? "-top-2.5 text-xs text-black"
                    : "top-3 text-base text-gray-500"
                }`}
              >
                Username
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                className="w-full h-[48px] px-4 text-gray-900 bg-transparent border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "email" || isFieldFilled("email")
                    ? "-top-2.5 text-xs text-black"
                    : "top-3 text-base text-gray-500"
                }`}
              >
                Email
              </label>
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                className="w-full h-[48px] px-4 pr-12 text-gray-900 bg-transparent border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "password" || isFieldFilled("password")
                    ? "-top-2.5 text-xs text-black"
                    : "top-3 text-base text-gray-500"
                }`}
              >
                Password
              </label>

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Role */}
            <Select value={formData.role} onValueChange={handleRoleChange}>
              <SelectTrigger className="w-full h-[48px] border-2 border-gray-300 focus:border-black">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="inspector">Inspector</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>

            {/* Submit */}
            <Button
              type="submit"
              onClick={handleSubmit}
              disabled={createUserMutation.isPending}
              className="w-full h-[48px] bg-black hover:bg-gray-900 text-white font-medium rounded-lg transition-colors duration-200 text-base"
            >
              {createUserMutation.isPending
                ? "Creating..."
                : "Create Account"}
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-black hover:underline font-medium"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupForm;
