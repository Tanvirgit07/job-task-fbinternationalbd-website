"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Forgot Password Email:", email);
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
          <div className="space-y-6">
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                className="w-full h-[48px] px-4 text-gray-800 bg-transparent border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all duration-200"
                required
              />
              <label
                className={`absolute left-3 px-1 bg-white transition-all duration-200 pointer-events-none ${
                  focusedField === "email" || isFieldFilled()
                    ? "-top-2.5 text-xs text-blue-500"
                    : "top-3 text-base text-gray-500"
                }`}
              >
                Email
              </label>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              onClick={handleSubmit}
              className="w-full h-[48px] bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 text-base"
            >
              Send Reset Link
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Remember your password?{" "}
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 font-medium"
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

export default ForgotPasswordForm;
