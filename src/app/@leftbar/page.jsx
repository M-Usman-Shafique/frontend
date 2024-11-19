// app/@leftbar/page.jsx
"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { GoHome } from "react-icons/go";
import { MdOutlineLibraryAdd } from "react-icons/md";

export default function page() {
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <>
      {/* Sidebar for large screens */}
      <div className="hidden sm:block">
        <div className="bg-[#0D1117] rounded-r border border-gray-800 border-l-0 fixed left-0 top-14 h-screen overflow-y-auto hide-scroll p-4 min-w-56">
          <nav className="flex flex-col space-y-2 text-gray-300 text-sm">
            <Link
              href="/"
              className={`flex items-center gap-2 px-2 py-2 rounded-sm ${
                isActive("/") ? "bg-[#1f2733]" : "hover:bg-[#1f2733]"
              } group font-semibold`}
            >
              <GoHome
                className={`group-hover:text-neutral-300 text-xl ${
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
                className={`group-hover:text-neutral-300 text-xl ${
                  isActive("/addProduct") ? "text-gray-300" : "text-gray-300"
                }`}
              />
              Add Product
            </Link>
          </nav>
        </div>
      </div>

      {/* Footer for small screens */}
      <footer className="sm:hidden bg-[#101012] fixed bottom-0 left-0 w-full flex overflow-x-auto justify-between items-center p-2 z-50">
        <Link
          href="/"
          className={`flex flex-col items-center ${
            isActive("/") ? "bg-gray-200" : "hover:bg-gray-200"
          } group p-2 rounded-md`}
        >
          <GoHome
            className={`group-hover:text-white text-4xl ${
              isActive("/") ? "text-neutral-900" : "text-gray-200"
            }`}
          />
        </Link>
        <Link
          href="/addProduct"
          className={`flex flex-col items-center ${
            isActive("/") ? "bg-gray-200" : "hover:bg-gray-200"
          } group p-2 rounded-md`}
        >
          <MdOutlineLibraryAdd
            className={`group-hover:text-white text-4xl ${
              isActive("/") ? "text-neutral-900" : "text-gray-200"
            }`}
          />
        </Link>
      </footer>
    </>
  );
}
