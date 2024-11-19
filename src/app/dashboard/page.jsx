// src/app/dashboard/page.jsx
"use client";
import Image from "next/image";
import { FaArrowLeft } from "react-icons/fa6";
import { LuSearch } from "react-icons/lu";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { domain } from "../page";
import React, { useEffect, useState } from "react";
import { OrderModal } from "../../components/OrderModal";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loading } from "../../components/Loading";

const getOrders = async (userId) => {
  const { data } = await axios.get(`${domain}/api/orders/${userId}`);
  return data.orders;
};

export default function CustomerDashboard() {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState("all");
  const router = useRouter();
  const user = useSelector((state) => state.user.user);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    } else if (user.role === "ADMIN") {
      router.push("/");
    } else {
      setAuthLoading(false);
    }
  }, [user, router]);

  const { userId, username, email, avatar } = user || {};

  const {
    data: orders,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["orders", userId],
    queryFn: () => getOrders(userId),
    enabled: !!userId,
  });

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

  const totalOrderCost =
    orders?.reduce((sum, order) => sum + order.totalPrice, 0) || 0;
  const totalOrders = orders?.length;

  const statusCounts = orders?.reduce(
    (acc, order) => {
      const status = order.status.toLowerCase();
      if (status === "processing") acc.processing += 1;
      if (status === "completed") acc.completed += 1;
      if (status === "cancelled") acc.cancelled += 1;
      return acc;
    },
    { processing: 0, completed: 0, cancelled: 0 }
  ) || { processing: 0, completed: 0, cancelled: 0 };

  if (authLoading) return null;
  if (isLoading) return <Loading />;
  if (isError) return <p>Error: {error.message || "Failed to fetch orders"}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-700 to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="p-2 hover:bg-white/10 rounded-full text-white/80"
            >
              <FaArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="text-sm text-gray-400">Back to Home</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <LuSearch className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none text-white placeholder-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-3 mb-8">
          {Object.entries({
            "Total Cost": `$${totalOrderCost}`,
            "Total Orders": `${totalOrders}`,
            Processing: statusCounts.processing,
            Completed: statusCounts.completed,
            Cancelled: statusCounts.cancelled,
          }).map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between backdrop-blur-md bg-white/10 rounded-lg border border-white/20 p-4"
            >
              <div className="text-sm text-gray-400">{label}</div>
              <div className="text-lg font-semibold text-white">{value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Customer Information */}
          <div className="col-span-1 space-y-4">
            <div className="backdrop-blur-md bg-white/10 rounded-lg border border-white/20 p-4">
              <h2 className="text-lg font-semibold text-white mb-4">
                Customer Information
              </h2>
              <div className="space-y-4">
                <div className="avatar w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={
                      avatar && avatar?.trim() !== "" ? avatar : "/default.jpg"
                    }
                    alt={username || "User Avatar"}
                    width={200}
                    height={200}
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm text-gray-400">ID</div>
                  <div className="text-white text-sm">#{userId}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Name</div>
                  <div className="text-white">{username}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Email</div>
                  <div className="text-white">{email}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Orders Section */}
          <div className="col-span-2">
            <div className="backdrop-blur-md bg-white/10 rounded-lg border border-white/20 p-4">
              <div className="flex items-center gap-4 mb-4">
                {["all", "processing", "completed", "cancelled"].map(
                  (status) => (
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
                  )
                )}
              </div>

              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-400">
                    <th className="p-2">ID</th>
                    <th className="p-2">Products</th>
                    <th className="p-2">Quantity</th>
                    <th className="p-2">Date</th>
                    <th className="p-2">Status</th>
                    <th className="p-2">Total Price</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders && filteredOrders.length > 0 ? (
                    filteredOrders?.map((order) => (
                      <React.Fragment key={order._id}>
                        <tr
                          onClick={() => setSelectedOrder(order)}
                          className="border-t border-white/10 cursor-pointer"
                        >
                          <td className="p-2 text-sm text-white">
                            #{truncateText(order._id, 5)}
                          </td>
                          <td className="p-2 text-sm text-white">
                            {truncateText(
                              order.products
                                .map((product) => product.title)
                                .join(", "),
                              15
                            )}
                          </td>
                          <td className="p-2 text-sm text-white">
                            {order.products.reduce(
                              (total, product) => total + product.quantity,
                              0
                            )}
                          </td>
                          <td className="p-2 text-sm text-white">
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
        </div>
      </div>
      <OrderModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
}
