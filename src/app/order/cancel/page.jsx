// src/app/order/success/page.jsx
"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function SuccessPage() {
  const searchParams = useSearchParams();
    const sessionId = searchParams.get("session_id");

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="bg-gray-900 shadow-xl rounded-lg p-8 w-1/2 max-w-4xl">
        <div className="flex flex-col items-center gap-2 border-b border-gray-700 pb-4">
          <div className="flex items-center gap-2 text-red-600 font-bold text-3xl">
            <MdOutlineErrorOutline className="text-5xl" />
            <h1 className="">Order Cancelled</h1>
          </div>
          <p className="text-gray-400 mb-2">
            Your payment was not completed. Please try again!
          </p>
        </div>

        <div className="mt-6 flex-col">
          <p className="text-sm text-gray-300">
            <strong>Session ID: </strong>
            <span className="text-gray-400">{sessionId}</span>
          </p>
          <div className="flex items-center justify-between gap-2 mt-8">
            <Link
              href="/"
              className="flex-1 p-2 text-center text-gray-200 rounded-lg border border-gray-500 active:opacity-60"
            >
              Back to Home
            </Link>
            <Link
              href="/cart"
              className="flex-1 p-2 text-center text-black bg-gray-300 rounded-lg border border-gray-500 active:opacity-60 hover:opacity-80"
            >
              Back to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
