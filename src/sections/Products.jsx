// src/sections/Products.jsx
import Link from "next/link";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { LuEye } from "react-icons/lu";
import { MdFavoriteBorder } from "react-icons/md";
import { useFavorite } from "@/hooks/useFavorite";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import React, { useMemo, useState } from "react";

const FavoriteButton = React.memo(({ isFavorite, onClick }) => (
  <button
    onClick={onClick}
    className="bg-[#262C36] text-gray-400 hover:text-gray-300 rounded-l p-2 border border-gray-700 text-xl"
  >
    <MdFavoriteBorder className={isFavorite ? "text-red-500" : ""} />
  </button>
));

export default function Products({
  filteredProducts,
  addToCart,
  removeFromCart,
  checkCart,
}) {
  const user = useSelector((state) => state.user.user);
  const { favorites, addFavorite, removeFavorite } = useFavorite();

  const favoriteIds = useMemo(
    () => new Set(favorites.map((fav) => fav._id)),
    [favorites]
  );

  const [optimisticFavorites, setOptimisticFavorites] = useState(new Set());

  // Combine server favorites and optimistic favorites
  const isFavorite = useMemo(() => {
    const combinedFavorites = new Set([...favoriteIds, ...optimisticFavorites]);
    return (productId) => combinedFavorites.has(productId);
  }, [favoriteIds, optimisticFavorites]);

  const handleFavoriteClick = (product) => {
    if (!user) {
      toast.message("You are not logged in.", {
        description: "Please log in to add favorites.",
      });
      return;
    }

    const isFav = favoriteIds.has(product._id);
    if (isFav) {
      setOptimisticFavorites((prev) => {
        const updated = new Set(prev);
        updated.delete(product._id);
        return updated;
      });
      removeFavorite(product._id);
    } else {
      setOptimisticFavorites((prev) => {
        const updated = new Set(prev);
        updated.add(product._id);
        return updated;
      });
      addFavorite(product);
    }
  };

  return (
    <div className="container mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {filteredProducts?.length > 0 ? (
        filteredProducts.map((products) =>
          products.map((product) => {
            return (
              <div
                key={product._id}
                className="bg-[#151B23] border border-gray-800 shadow-xl rounded-lg overflow-hidden transition-transform transform hover:scale-100"
              >
                <img
                  src={product?.images[0]?.url}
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
                  <FavoriteButton
                    isFavorite={isFavorite(product._id)}
                    onClick={() => handleFavoriteClick(product)}
                  />
                  {checkCart(product._id) ? (
                    <button
                      className="flex flex-1 text-sm font-semibold items-center justify-center gap-2 p-2 bg-[#262C36] border border-gray-700 text-red-600 hover:text-red-500"
                      onClick={() => removeFromCart(product._id, product.title)}
                    >
                      REMOVE FROM CART
                    </button>
                  ) : (
                    <button
                      onClick={() => addToCart(product)}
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
            );
          })
        )
      ) : (
        <div className="text-gray-400 text-center col-span-full">
          No results
        </div>
      )}
    </div>
  );
}
