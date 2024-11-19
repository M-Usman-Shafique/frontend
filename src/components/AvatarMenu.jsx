// src/app/components/AvatarMenu.jsx
"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../redux/slices/userSlice";
import axios from "axios";
import Cookies from "js-cookie";
import { domain } from "../app/page";
import Image from "next/image";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const logoutUser = async () => {
  const response = await axios.post(`${domain}/api/auth/logout`, {
    withCredentials: true,
  });
  return response.data;
};

export default function AvatarMenu() {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  const { mutate } = useMutation({
    mutationFn: logoutUser,
    onSuccess: (data) => {
      Cookies.set("token", "", { expires: 0 });
      dispatch(clearUser());
      Cookies.remove("token");
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Error logging out:", error);
      toast.error("Logout failed... Try again!");
    },
  });

  return (
    <div className="relative inline-block">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="avatar w-10 h-10 rounded-full overflow-hidden hover:bg-gray-600 cursor-pointer"
      >
        <Image
          src={
            user.role === "ADMIN"
              ? "/admin.png"
              : user?.avatar && user.avatar.trim() !== ""
              ? user.avatar
              : "/default.jpg"
          }
          alt={user.username || "User Avatar"}
          width={200}
          height={200}
          className="object-cover"
        />
      </div>

      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute right-0 m-2 w-72 bg-gray-800 text-white border border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden"
        >
          <div className="flex items-center gap-2 p-4 border-b border-gray-700/90">
            <div className="avatar w-12 h-12 rounded-full overflow-hidden hover:bg-gray-600 cursor-pointer">
              <Image
                src={
                  user.role === "ADMIN"
                    ? "/admin.png"
                    : user?.avatar && user.avatar.trim() !== ""
                    ? user.avatar
                    : "/default.jpg"
                }
                alt={user.username || "User Avatar"}
                width={200}
                height={200}
                className="object-cover"
              />
            </div>
            <div>
              <p>{user?.username}</p>
              <p className="text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>

          <div className="p-2 space-y-1">
            <Link
              href="/dashboard"
              className="flex items-center w-full px-3 py-2.5 text-sm text-slate-200 rounded-lg transition-colors duration-200 hover:bg-gray-700/40 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              <span>Dashboard</span>
            </Link>

            <div className="px-2">
              <div className="border-t border-gray-700/90"></div>
            </div>

            <button
              onClick={() => mutate()}
              className="flex items-center w-full px-3 py-2.5 text-sm text-red-600 rounded-lg transition-colors duration-200 hover:bg-red-500/10 hover:text-red-500"
            >
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
