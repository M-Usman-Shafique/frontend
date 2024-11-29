import { IoMdClose } from "react-icons/io";

export const OrderModal = ({ order, onClose }) => {
  if (!order) return null;

  const subtotal = order.products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );
  const shipping = 10;
  const tax = 5;
  const total = subtotal + shipping + tax;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-950 via-slate-700 to-gray-900 flex items-center justify-center z-50">
      <div className="bg-white/10 border border-white/20 rounded-lg shadow-lg w-11/12 md:w-4/5 p-6 space-y-6">
        {/* Modal Header */}
        <div className="header flex justify-between items-center border-b border-gray-600 pb-4">
          <h2 className="text-sm text-gray-400 font-semibold">
            Order ID: {order._id}
          </h2>
          <button
            className="text-gray-400 hover:text-gray-300 hover:bg-white/10 p-1 rounded-full"
            onClick={onClose}
          >
            <IoMdClose className="text-2xl" />
          </button>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Product Details Table (Card) */}
          <div className="col-span-1 md:col-span-2 bg-white/10 border border-white/20 rounded-lg p-4 pr-0 shadow-lg">
            <h3 className="text-lg font-semibold text-white mb-4">
              Product Details
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm text-gray-400">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-2">Image</th>
                    <th className="p-2">Title</th>
                    <th className="p-2">Qty.</th>
                    <th className="p-2">Price</th>
                    <th className="p-2 text-center whitespace-nowrap">
                      Net. Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {order.products.map((product) => (
                    <tr
                      key={product.productId}
                      className="border-b border-white/10 text-gray-300"
                    >
                      <td className="p-2">
                        <img
                          src={product.imageUrl}
                          alt={product.title}
                          className="w-20 h-20 rounded-lg"
                        />
                      </td>
                      <td className="p-2 whitespace-nowrap">{product.title}</td>
                      <td className="p-2">{product.quantity}</td>
                      <td className="p-2">${product.price.toFixed(2)}</td>
                      <td className="p-2 text-center">
                        ${(product.price * product.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-span-1 bg-white/10 border border-white/20 rounded-lg p-4 shadow-lg">
            <h3 className="text-lg font-semibold text-white mb-4">
              Order Summary
            </h3>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex justify-between">
                <span className="font-semibold">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-white/20 pt-4 font-semibold text-white">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
