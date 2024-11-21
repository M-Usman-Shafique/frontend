// src/app/@leftbar/page.jsx
"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { GoHome } from "react-icons/go";
import { MdOutlineLibraryAdd } from "react-icons/md";
import { RxDashboard } from "react-icons/rx";
import { useSelector } from "react-redux";
import Image from "next/image";
import { useLogout } from "@/hooks/useLogout";
import { LuLogOut } from "react-icons/lu";

export default function Lefbar() {
  const { logout } = useLogout();
  const pathname = usePathname();
  const user = useSelector((state) => state.user.user);
  const isActive = (path) => pathname === path;
  const avatar =
    user?.avatar && user.avatar.url.trim() !== ""
      ? user.avatar.url
      : "/default.jpg";

  return (
    <>
      <div className="hidden sm:block">
        <div className="bg-[#0D1117] rounded-r border border-gray-800 border-l-0 fixed left-0 top-0 h-screen overflow-y-auto hide-scroll p-4 min-w-56">
          <nav className="flex flex-col space-y-3 text-gray-300 text-sm h-full">
            <div className="flex flex-col items-center gap-1 mb-3">
              <div className="avatar w-16 h-16 rounded-full cursor-pointer">
                <Image
                  src={avatar}
                  alt={user.username || "User Avatar"}
                  width={200}
                  height={200}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-center">
                <p className="font-bold">{user?.username}</p>
                <p className="text-slate-500 truncate">{user?.email}</p>
              </div>
            </div>
            <Link
              href="/"
              className={`flex items-center gap-2 px-2 py-2 rounded-sm ${
                isActive("/") ? "bg-[#1f2733]" : "hover:bg-[#1f2733]"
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
              className={`flex items-center gap-2 px-2 py-2 rounded-sm ${
                isActive("/addProduct") ? "bg-[#1f2733]" : "hover:bg-[#1f2733]"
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
              className={`flex items-center gap-2 px-2 py-2 rounded-sm ${
                isActive("/dashbord") ? "bg-[#1f2733]" : "hover:bg-[#1f2733]"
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
              className="flex items-center gap-2 font-semibold hover:text-red-600 px-2 py-2 rounded-sm"
            >
              <LuLogOut className="text-xl" />
              Logout
            </button>
          </nav>
        </div>
      </div>
    </>
  );
}
