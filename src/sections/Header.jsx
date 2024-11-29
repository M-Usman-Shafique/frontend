import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa6";
import { LuSearch } from "react-icons/lu";

export default function Header() {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="p-2 hover:bg-white/10 rounded-full text-white/80"
        >
          <FaArrowLeft className="w-5 h-5" />
        </Link>
        <div className="hidden md:block">
          <div className="text-sm text-gray-400">Back to Home</div>
        </div>
      </div>
      <div className="flex items-center">
        <div className="relative">
          <LuSearch className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none text-white placeholder-gray-400"
          />
        </div>
      </div>
    </div>
  );
}
