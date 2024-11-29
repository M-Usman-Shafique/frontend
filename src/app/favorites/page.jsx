// src/sections/Products.jsx
"use client";
import Link from "next/link";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { LuEye, LuSearch } from "react-icons/lu";
import { MdFavoriteBorder } from "react-icons/md";
import { useFavorite } from "@/hooks/useFavorite";
import { useCart } from "@/hooks/useCart";
import { CustomModal } from "@/components/CustomModal";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { TbFaceIdError } from "react-icons/tb";

export default function Favorites() {
  const { isCustomer } = useAuth();
  const [loading, setLoading] = useState(true);
  const { register, watch } = useForm();
  const searchQuery = watch("search")?.toLowerCase() || "";
  const [isOpen, setIsOpen] = useState(false);
  const { handleAddToCart, handleRemoveFromCart, isInCart } = useCart();
  const { favorites, removeFavorite, clearAllFavorites } = useFavorite();

  useEffect(() => {
    if (!isCustomer) {
      redirect("/");
    } else {
      setLoading(false);
    }
  }, [isCustomer]);

  const filteredFavorites = favorites.filter((product) =>
    product?.title?.toLowerCase().includes(searchQuery)
  );

  if (loading) return null;

  return (
    <div className="min-h-screen pt-3 px-8">
      {filteredFavorites?.length > 0 && (
        <div className="w-full mt-2 rounded-md flex items-center gap-1 md:gap-2 mb-4 flex-nowrap">
          <div className="relative w-full ">
            <LuSearch className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              name="search"
              {...register("search")}
              className="w-full bg-[#151B23] border border-gray-800 rounded py-2 px-10 placeholder:text-gray-500 outline-none"
              placeholder="Search..."
            />
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="bg-[#151B23] border border-gray-800 text-red-700 hover:text-red-600 rounded p-2 font-semibold whitespace-nowrap"
          >
            Delete All
          </button>
        </div>
      )}
      <div className="container mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredFavorites?.length > 0 ? (
          filteredFavorites?.map((product) => (
            <div
              key={product._id}
              className="bg-[#151B23] border border-gray-800 shadow-xl rounded-lg overflow-hidden transition-transform transform hover:scale-100"
            >
              <img
                src={product.images[0].url}
                alt={product.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-300">
                  {product.title}
                </h3>
                <p className="text-green-500 font-bold">
                  ${product.price.toFixed(2)}
                </p>
              </div>
              <div className="w-full flex mb-2 px-3 gap-1">
                <button
                  onClick={() => removeFavorite(product._id)}
                  className="bg-[#262C36] text-gray-400 hover:text-gray-300 rounded-l p-2 border border-gray-700 text-xl"
                >
                  <MdFavoriteBorder className="text-red-500" />
                </button>
                {isInCart(product._id) ? (
                  <button
                    className="flex flex-1 text-sm font-semibold items-center justify-center gap-2 p-2 bg-[#262C36] border border-gray-700 text-red-600 hover:text-red-500"
                    onClick={() =>
                      handleRemoveFromCart(product._id, product.title)
                    }
                  >
                    REMOVE FROM CART
                  </button>
                ) : (
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex flex-1 text-sm font-semibold items-center justify-center gap-2 p-2 bg-[#262C36] border border-gray-700 text-gray-400 hover:text-gray-300"
                  >
                    <HiOutlineShoppingCart className="text-xl" /> ADD TO CART
                  </button>
                )}
                <Link
                  href={`/product/${product._id}`}
                  className="bg-[#262C36] text-gray-400 hover:text-gray-300 rounded-r p-2 border border-gray-700"
                >
                  <LuEye className="text-xl" />
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-600 text-center col-span-full min-h-[70vh] flex flex-col items-center justify-center">
            <TbFaceIdError className="text-8xl text-gray-700" />
            No favorites
          </div>
        )}
      </div>
      <CustomModal
        isOpen={isOpen}
        closeText="No, Close"
        doneText="Yes, I'm sure"
        onClose={() => setIsOpen(false)}
        onDone={clearAllFavorites}
        title="Delete Favorites"
        icon={(props) => <FiAlertTriangle {...props} />}
      >
        <p>Are you sure to delete all the favorite products?</p>
      </CustomModal>
    </div>
  );
}
