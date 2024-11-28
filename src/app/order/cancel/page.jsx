// src/app/order/cancel/page.jsx
"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function Cancel() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4">
      <div className="card bg-white/10 border border-white/20 shadow-xl rounded-lg p-8 md:p-6 w-full max-w-3xl">
        <div className="flex flex-col md:items-center gap-2 border-b border-white/15 pb-4">
          <div className="flex items-center gap-2 text-red-600 font-bold text-2xl sm:text-3xl">
            <MdOutlineErrorOutline className="text-4xl sm:text-5xl" />
            <h1 className="">Order Cancelled</h1>
          </div>
          <p className="text-gray-400 md:text-center text-sm sm:text-base mb-2">
            Your payment was not completed. Please try again!
          </p>
        </div>

        <div className="mt-6 flex-col">
          <p className="text-sm text-gray-300">
            <strong>Session ID: </strong>
            <span
              className="text-gray-400 break-words"
            >
              {sessionId}
            </span>
          </p>
          <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-2 md:gap-4 mt-8">
            <Link
              href="/"
              className="w-full sm:flex-1 p-2 md:p-3 text-center text-gray-200 rounded-lg bg-white/10 border border-white/20 active:opacity-60"
            >
              Back to Home
            </Link>
            <Link
              href="/cart"
              className="w-full sm:flex-1 p-2 md:p-3 text-center text-black bg-zinc-300 rounded-lg active:opacity-60 hover:opacity-80"
            >
              Back to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
