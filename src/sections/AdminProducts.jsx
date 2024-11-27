// src/sections/AdminProducts.jsx
import Link from "next/link";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function Products({ filteredProducts }) {
  return (
    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {filteredProducts?.length > 0 ? (
        filteredProducts.map((products) =>
          products.map((product) => (
            <Link
              href={`/product/${product._id}`}
              key={product._id}
              className="bg-[#151B23] border border-gray-800 shadow-xl rounded-lg overflow-hidden transition-transform transform hover:scale-100"
            >
              <img
                src={product.images[0].url}
                alt={product.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-300">
                    {product.title}
                  </h3>
                  <p className="text-green-500 font-bold">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
                <div className="mt-3 flex justify-end">
                  <p
                    className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold rounded-full ${
                      product.status === "Hidden"
                        ? "bg-red-800/50 text-red-300 border border-red-600"
                        : "bg-blue-800/50 text-blue-300 border border-blue-700"
                    }`}
                  >
                    {product.status === "Hidden" ? (
                      <AiOutlineEyeInvisible className="text-red-300 text-[16px]" />
                    ) : (
                      <AiOutlineEye className="text-blue-400 text-[16px]" />
                    )}
                    <span>{product.status}</span>
                  </p>
                </div>
              </div>
            </Link>
          ))
        )
      ) : (
        <div className="text-gray-400 text-center col-span-full">
          No results
        </div>
      )}
    </div>
  );
}
