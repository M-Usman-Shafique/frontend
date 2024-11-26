// app/components/Navbar.jsx
"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { selectCartItems } from "../redux/slices/cartSlice";
import AvatarMenu from "../components/AvatarMenu";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { BsStack } from "react-icons/bs";
import { MdFavoriteBorder } from "react-icons/md";
import { useFavorite } from "@/hooks/useFavorite";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { RiShoppingCart2Line } from "react-icons/ri";

export default function page() {
  const router = useRouter();
  const [totalCartItemCount, setTotalCartItemCount] = useState(0);
  const cartItems = useSelector(selectCartItems);
  const { favorites } = useFavorite();
  const { isAdmin, isAuthentic } = useAuth();

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalFavoriteItems = favorites.length;

  useEffect(() => {
    setTotalCartItemCount(totalCartItems);
  }, [totalCartItems]);

  return (
    <div className="glass-nav fixed top-0 flex items-center justify-between px-4 py-3 z-50 w-full max-w-full text-zinc-400">
      <Link href="/" className="flex items-center gap-2">
        <BsStack className="text-xl" />
        <h1 className="text-lg font-bold">E-store</h1>
      </Link>
      <div className="flex items-center gap-5">
        {!isAdmin && (
          <>
            <button
              // href={isAuthentic ? "/favorites" : "#"}
              onClick={(e) => {
                if (!isAuthentic) {
                  e.preventDefault();
                  toast.message("You are not logged in.", {
                    description:
                      "Please log in to see your favorite collections.",
                  });
                } else router.push("/favorites");
              }}
              className="relative flex items-center active:scale-95"
            >
              <MdFavoriteBorder className="text-2xl" />
              {totalFavoriteItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-xs rounded-full w-4 h-4 flex items-center justify-center text-white">
                  {totalFavoriteItems}
                  <span className="sr-only">items in favorites</span>
                </span>
              )}
            </button>
            <Link
              href="/cart"
              className="relative flex items-center active:scale-95"
            >
              <RiShoppingCart2Line className="text-2xl" />
              {totalCartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-xs rounded-full w-4 h-4 flex items-center justify-center text-white">
                  {totalCartItemCount}
                  <span className="sr-only">items in cart</span>
                </span>
              )}
            </Link>
          </>
        )}
        {isAuthentic ? (
          <div className="flex items-center">
            <AvatarMenu />
          </div>
        ) : (
          <Link
            href="/login"
            className="text-sm font-semibold rounded-full px-3 py-1.5 border border-gray-700 active:scale-95 ml-1"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
}
