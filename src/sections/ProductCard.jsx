import { MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { LuEye } from 'react-icons/lu';
import Link from 'next/link';

export default function ProductCard({
  product,
  isFavorite,
  addFavorite,
  removeFavorite,
  checkCart,
  addToCart,
  removeFromCart,
}) {
  return (
    <div className="bg-[#151B23] border border-gray-800 shadow-xl rounded-lg overflow-hidden transition-transform transform hover:scale-100">
      <img
        src={product.images[0]?.url}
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
        {isFavorite(product._id) ? (
          <button
            onClick={() => removeFavorite(product._id)}
            className="bg-[#262C36] text-gray-400 hover:text-gray-300 rounded-l p-2 border border-gray-700 text-xl"
          >
            <MdFavorite className="text-red-500" />
          </button>
        ) : (
          <button
            onClick={() => addFavorite(product._id)}
            className="bg-[#262C36] text-gray-400 hover:text-gray-300 rounded-l p-2 border border-gray-700 text-xl"
          >
            <MdFavoriteBorder className="text-red-500" />
          </button>
        )}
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
};