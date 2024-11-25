// src/sections/AdminProducts.jsx
import Link from "next/link";

export default function Products({ filteredProducts }) {
  return (
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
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
                <div className="flex items-center justify-between mt-2 text-sm">
                  <p className="font-semibold text-gray-400">Status:</p>
                  <p
                    className={`text-white text-sm rounded-full p-1${
                      product.status === "Hidden"
                        ? "bg-green-400"
                        : "bg-red-500"
                    }`}
                  >
                    {product.status}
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
