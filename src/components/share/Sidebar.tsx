/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
// import { LogoutModal } from "../Modal/LogoutModal";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  {
    name: "Products Management",
    href: "/requested-product",
    icon: LayoutDashboard,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button - Only visible on mobile */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-[60] p-2 bg-[#212121] rounded-lg text-white shadow-lg"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "flex h-screen flex-col bg-[#212121] z-50 transition-all duration-300",
          // Desktop: always visible, fixed width
          "lg:sticky lg:bottom-0 lg:top-0 lg:w-[280px] xl:w-[320px]",
          // Tablet: narrower
          "md:w-[240px]",
          // Mobile: slide in from left
          "fixed top-0 bottom-0 left-0 w-[280px]",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="h-[80px] flex items-center justify-center px-4 lg:px-6">
          <div className="text-xl lg:text-2xl flex flex-col items-center font-bold text-blue-600 uppercase tracking-wider">
            <div>
              <h1 className="text-green-500 text-lg lg:text-xl text-center">
                T<span className="text-red-400">O</span>MAT
                <span className="text-red-400">O</span>
              </h1>
              <p className="text-white text-[9px] lg:text-[10px] text-center">Tomaot.LID</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 flex flex-col items-center justify-start px-3 overflow-y-auto mt-3">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex w-full items-center justify-start gap-2 rounded-lg px-3 py-2.5 lg:py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-white text-black"
                    : "text-slate-300 hover:bg-slate-600/50 hover:text-white"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 lg:h-6 lg:w-6 transition-colors duration-200 flex-shrink-0",
                    isActive ? "text-black" : ""
                  )}
                />
                <span
                  className={cn(
                    "font-normal text-sm lg:text-base leading-[120%] transition-colors duration-200",
                    isActive ? "text-black font-medium" : ""
                  )}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Logout fixed at bottom */}
        <div className="p-4 lg:p-6">
          <div
            onClick={() => setOpen(true)}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 lg:py-2 text-sm font-medium text-slate-300 transition-all duration-200 hover:bg-slate-600/50 hover:text-white cursor-pointer"
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            <span className="font-normal text-sm lg:text-base leading-none">Log Out</span>
          </div>
        </div>

        {/* Uncomment when you have LogoutModal */}
        {/* <LogoutModal
          open={open}
          onClose={() => setOpen(false)}
        /> */}
      </div>
    </>
  );
}