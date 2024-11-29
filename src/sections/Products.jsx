// src/sections/Products.jsx
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { LuEye } from "react-icons/lu";
import { MdFavoriteBorder } from "react-icons/md";
import { useFavorite } from "@/hooks/useFavorite";
import { toast } from "sonner";
import React, { useMemo, useState, useTransition } from "react";
import { isFavoriteHelper, handleFavoriteClick } from "@/utils/favorites";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Pending from "@/components/Pending";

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
  const router = useRouter();
  const [isPending, startTransition] = useTransition(); // Global transition state
  const [selectedProduct, setSelectedProduct] = useState(null); // Per-product loading state

  const handleProductClick = (productId) => {
    setSelectedProduct(productId); // Mark the clicked product as loading
    startTransition(() => {
      router.push(`/product/${productId}`).finally(() => {
        setSelectedProduct(null); // Reset loading state after navigation
      });
    });
  };

  const favoriteIds = useMemo(
    () => new Set(favorites.map((fav) => fav._id)),
    [favorites]
  );

  const [optimisticFavorites, setOptimisticFavorites] = useState(new Set());

  // Combine server favorites and optimistic favorites
  const isFavorite = useMemo(
    () => isFavoriteHelper(favoriteIds, optimisticFavorites),
    [favoriteIds, optimisticFavorites]
  );

  return (
    <div className="container mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {filteredProducts?.length > 0 ? (
        filteredProducts.map((products) =>
          products.map((product) => {
            return (
              <div
                key={product._id}
                className="product-card bg-[#151B23] border border-gray-800 shadow-xl rounded-lg overflow-hidden group"
              >
                <img
                  src={product?.images[0]?.url}
                  alt={product.title}
                  className="h-48 w-full object-cover transition-all duration-700 group-hover:scale-110"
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
                    onClick={() =>
                      handleFavoriteClick({
                        product,
                        user,
                        favoriteIds,
                        setOptimisticFavorites,
                        addFavorite,
                        removeFavorite,
                        toast,
                      })
                    }
                  />
                  <button
                    className={`flex flex-1 text-sm font-semibold items-center justify-center gap-2 p-2 bg-[#262C36] border border-gray-700 
                    ${
                      checkCart(product._id)
                        ? "text-red-600 hover:text-red-500"
                        : "text-gray-400 hover:text-gray-300"
                    }
                     `}
                    onClick={() => {
                      if (checkCart(product._id)) {
                        removeFromCart(product._id, product.title);
                      } else {
                        addToCart(product);
                      }
                    }}
                  >
                    {checkCart(product._id) ? (
                      <>REMOVE FROM CART</>
                    ) : (
                      <>
                        <HiOutlineShoppingCart className="text-xl" /> ADD TO
                        CART
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleProductClick(product._id)}
                    className="see-product bg-[#262C36] text-gray-400 hover:text-gray-300 rounded-r p-2 border border-gray-700 flex justify-center items-center"
                  >
                    {selectedProduct === product._id ? (
                      <Pending />
                    ) : (
                      <LuEye className="text-xl" />
                    )}
                  </button>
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
