// src/sections/Orders.jsx
import { OrderModal } from "@/components/OrderModal";
import React, { useState } from "react";

export default function Orders({ orders, isAdmin }) {
  const [filter, setFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = orders?.filter((order) => {
    if (filter === "all") return true;
    return order.status.toLowerCase() === filter;
  });

  const handleFilterChange = (status) => {
    setFilter(status);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "text-green-400";
      case "cancelled":
        return "text-red-400";
      case "processing":
        return "text-orange-400";
      default:
        return "text-gray-400";
    }
  };

  const truncateText = (text, maxLength) =>
    text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

  return (
    <div className="col-span-2">
      <div className="backdrop-blur-md bg-white/10 rounded-lg border border-white/20 p-4">
        <div className="flex flex-wrap gap-2 md:gap-4 mb-4">
          {["all", "processing", "completed", "cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => handleFilterChange(status)}
              className={`px-4 py-2 ${
                filter === status
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {status === "all"
                ? "All Orders"
                : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-400">
                <th className={`p-2 ${isAdmin && "hidden"}`}>Sr.</th>
                <th className="p-2 whitespace-nowrap">
                  {isAdmin ? "Order ID" : "ID"}
                </th>
                {isAdmin && <th className="p-2">Customer</th>}
                <th className="p-2">Products</th>
                <th className="p-2 hidden sm:table-cell">Date</th>
                <th className="p-2">Status</th>
                <th className="p-2 whitespace-nowrap">Total Price</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders?.length > 0 ? (
                filteredOrders?.map((order, index) => (
                  <React.Fragment key={order._id}>
                    <tr
                      onClick={() => setSelectedOrder(order)}
                      className="border-t border-white/10 cursor-pointer hover:bg-gray-900/10"
                    >
                      <td className={`p-2 text-sm ${isAdmin && "hidden"}`}>
                        {index + 1}.
                      </td>
                      <td className="p-2 text-sm text-white">
                        #{truncateText(order._id, 5)}
                      </td>
                      {isAdmin && (
                        <td className="p-2 text-sm text-white">
                          {order.user?.username}
                        </td>
                      )}
                      <td className="p-2 text-sm text-white">
                        {truncateText(
                          order.products
                            .map((product) => product.title)
                            .join(", "),
                          15
                        )}
                      </td>
                      <td className="p-2 text-sm text-white hidden sm:table-cell">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td
                        className={`p-2 text-sm ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </td>
                      <td className="p-2 text-sm text-white">
                        ${order.totalPrice.toFixed(2)}
                      </td>
                    </tr>
                  </React.Fragment>
                ))
              ) : (
                <tr className="border-t border-white/20">
                  <td colSpan="6" className="p-4 text-center text-gray-400">
                    No orders.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <OrderModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
}
