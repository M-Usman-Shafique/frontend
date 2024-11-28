// src/app/@leftbar/page.jsx
"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { GoHome } from "react-icons/go";
import { MdOutlineLibraryAdd } from "react-icons/md";
import { RxDashboard } from "react-icons/rx";
import Image from "next/image";
import { useLogout } from "@/hooks/useLogout";
import { LuLogOut } from "react-icons/lu";
import { useAuth } from "@/hooks/useAuth";
import { useRef, useState } from "react";
import useClickOutside from "@/hooks/useClickOutside";

export default function Lefbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { logout } = useLogout();
  const pathname = usePathname();
  const dropdownRef = useRef(null);
  const { username, email, avatar } = useAuth();
  const isActive = (path) => pathname === path;

  const avt = avatar?.url?.trim() !== "" ? avatar.url : "/user.jpg";

  useClickOutside(dropdownRef, () => setDropdownOpen(false));

  return (
    <>
      <div className="hidden md:block">
        <div className="bg-white/5 rounded-r border border-white/10 border-l-0 fixed left-0 top-0 h-screen overflow-y-auto hide-scroll p-4 min-w-56">
          <nav className="flex flex-col space-y-3 text-gray-300 text-sm h-full">
            <div className="flex flex-col items-center gap-1 mb-3">
              <div className="avatar w-16 h-16 rounded-full cursor-pointer">
                <Image
                  src={avt}
                  alt={username || "User Avatar"}
                  width={200}
                  height={200}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-center">
                <p className="font-bold">{username}</p>
                <p className="text-slate-500 truncate">{email}</p>
              </div>
            </div>
            <Link
              href="/"
              className={`flex items-center gap-2 px-2 py-2 rounded ${
                isActive("/") ? "bg-white/5" : "hover:bg-white/5"
              } group font-semibold`}
            >
              <GoHome
                className={`group-hover:text-neutral-300 text-[22px] ${
                  isActive("/") ? "text-gray-300" : "text-gray-300"
                }`}
              />
              Home
            </Link>
            <Link
              href="/addProduct"
              className={`flex items-center gap-2 px-2 py-2 rounded ${
                isActive("/addProduct") ? "bg-white/5" : "hover:bg-white/5"
              } group font-semibold`}
            >
              <MdOutlineLibraryAdd
                className={`group-hover:text-neutral-300 text-[22px] ${
                  isActive("/addProduct") ? "text-gray-300" : "text-gray-300"
                }`}
              />
              Add Product
            </Link>
            <Link
              href="/dashboard"
              className={`flex items-center gap-2 px-2 py-2 rounded ${
                isActive("/dashbord") ? "bg-white/5" : "hover:bg-white/5"
              } group font-semibold`}
            >
              <RxDashboard
                className={`group-hover:text-neutral-300 text-xl ${
                  isActive("/dashboard") ? "text-gray-300" : "text-gray-300"
                }`}
              />
              Dashboard
            </Link>
            <div className="flex-grow" />
            <button
              onClick={() => logout()}
              className="flex items-center gap-2 font-semibold hover:text-red-600 px-2 py-2 rounded"
            >
              <LuLogOut className="text-xl" />
              Logout
            </button>
          </nav>
        </div>
      </div>
      {/* Footer menu for small screens */}
      <footer className="md:hidden bg-black/90 fixed text-gray-400 bottom-0 left-0 w-full flex overflow-x-auto justify-around items-center p-2 z-10">
        <Link
          href="/"
          className={`flex flex-col items-center gap-2 px-2 py-2 group font-semibold text-xs
            ${isActive("/") ? "text-indigo-600" : ""}`}
        >
          <GoHome
            className={`text-3xl ${
              isActive("/") ? "text-indigo-600" : "group-hover:text-indigo-600"
            }`}
          />
          Home
        </Link>
        <Link
          href="/addProduct"
          className={`flex flex-col items-center gap-2 px-2 py-2 group font-semibold text-xs
            ${isActive("/addProduct") ? "text-indigo-600" : ""}`}
        >
          <MdOutlineLibraryAdd
            className={`text-[28px] ${
              isActive("/addProduct")
                ? "text-indigo-600"
                : "group-hover:text-indigo-600"
            }`}
          />
          Add Product
        </Link>
        <Link
          href="/dashboard"
          className={`flex flex-col items-center gap-2 px-2 pb-2 pt-3 group font-semibold text-xs
            ${isActive("/dashboard") ? "text-indigo-600" : ""}`}
        >
          <RxDashboard
            className={`text-[26px] ${
              isActive("/dashboard")
                ? "text-indigo-600"
                : "group-hover:text-indigo-600"
            }`}
          />
          Dashboard
        </Link>
        <div className="relative">
          <div
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="avatar w-12 h-12 rounded-full cursor-pointer"
          >
            <Image
              src={avt}
              alt={username || "User Avatar"}
              width={200}
              height={200}
              className="object-cover"
            />
          </div>
          <p className="text-xs font-semibold text-center">{username}</p>
          {dropdownOpen && (
            <div
              ref={dropdownRef}
              className="fixed z-40 bottom-20 right-4 bg-gray-800 border border-gray-600 rounded-lg shadow-md mt-2 p-2 w-64"
            >
              <div className="flex items-center gap-1 border-b border-gray-700/90 pb-4">
                <div className="avatar rounded-full overflow-hidden">
                  <Image
                    src={avt}
                    alt={username || "User Avatar"}
                    width={200}
                    height={200}
                    className="object-cover h-16 w-16"
                  />
                </div>
                <div>
                  <p className="font-semibold text-gray-300">{username}</p>
                  <p className="text-slate-400 truncate text-sm">{email}</p>
                </div>
              </div>
              <button
                onClick={() => logout()}
                className="flex items-center gap-2 font-semibold text-red-600 hover:text-red-400 px-2 py-3"
              >
                <LuLogOut className="text-lg" />
                Logout
              </button>
            </div>
          )}
        </div>
      </footer>
    </>
  );
}
