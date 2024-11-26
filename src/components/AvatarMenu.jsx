// src/app/components/AvatarMenu.jsx
"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useLogout } from "../hooks/useLogout";
import Image from "next/image";
import { useSelector } from "react-redux";
import { LuLogOut } from "react-icons/lu";

export default function AvatarMenu() {
  const user = useSelector((state) => state.user.user);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { logout } = useLogout();

  const avatar =
    user?.avatar && user.avatar?.url?.trim() !== ""
      ? user.avatar.url
      : "/user.jpg";

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleClickOutside = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative inline-block">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="avatar w-8 h-8 rounded-full overflow-hidden cursor-pointer"
      >
        <Image
          src={avatar}
          alt={user?.username || "User Avatar"}
          width={200}
          height={200}
          className="object-cover"
        />
      </div>

      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute right-0 m-2 w-56 bg-gray-800 text-white border border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden"
        >
          <div className="flex items-center gap-2 p-4 border-b border-gray-700/90">
            <div className="avatar w-12 h-12 rounded-full overflow-hidden border border-gray-500 cursor-pointer">
              <Image
                src={avatar}
                alt={user?.username || "User Avatar"}
                width={200}
                height={200}
                className="object-cover"
              />
            </div>
            <div>
              <p>{user?.username}</p>
              <p className="text-slate-400 truncate text-sm">{user?.email}</p>
            </div>
          </div>

          <div className="p-2 space-y-1">
            <Link
              href="/"
              className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-slate-200 rounded-lg transition-colors duration-200 hover:bg-gray-700/40 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              <span>Home</span>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-slate-200 rounded-lg transition-colors duration-200 hover:bg-gray-700/40 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              <span>Dashboard</span>
            </Link>
            <Link
              href="/favorites"
              className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-slate-200 rounded-lg transition-colors duration-200 hover:bg-gray-700/40 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              <span>Favorites</span>
            </Link>
            <Link
              href="/cart"
              className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-slate-200 rounded-lg transition-colors duration-200 hover:bg-gray-700/40 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              <span>Cart</span>
            </Link>
            <div className="flex-grow" />

            <div className="px-2">
              <div className="border-t border-gray-700/90"></div>
            </div>

            <button
              onClick={() => logout()}
              className="flex items-center justify-between text-sm font-semibold w-full px-3 py-2.5 text-red-600 rounded-lg transition-colors duration-200 hover:bg-red-500/10 hover:text-red-500"
            >
              <span>Logout</span>
              <LuLogOut className="text-lg" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
