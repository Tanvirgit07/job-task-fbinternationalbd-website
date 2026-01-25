"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";

function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login Data:", formData);
  };

  const isFieldFilled = (fieldName: keyof typeof formData) => {
    return formData[fieldName] !== "";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600 text-sm">
              Login to your account
            </p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                className="w-full h-[48px] px-4 text-gray-800 bg-transparent border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "email" || isFieldFilled("email")
                    ? "-top-2.5 text-xs text-blue-500"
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
                className="w-full h-[48px] px-4 pr-12 text-gray-800 bg-transparent border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "password" || isFieldFilled("password")
                    ? "-top-2.5 text-xs text-blue-500"
                    : "top-3 text-base text-gray-500"
                }`}
              >
                Password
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

            {/* Forgot password */}
            <div className="text-right -mt-2">
              <a
                href="#"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Forgot Password?
              </a>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              onClick={handleSubmit}
              className="w-full h-[48px] bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 text-base"
            >
              Login
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Don’t have an account?{" "}
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
