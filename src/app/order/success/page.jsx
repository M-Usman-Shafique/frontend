// src/app/order/success/page.jsx
"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaRegCheckCircle } from "react-icons/fa";
import { clearCart } from "../../../redux/slices/cartSlice";
import { useDispatch } from "react-redux";
import { api } from "@/utils/api";
import { TbFaceIdError } from "react-icons/tb";

export default function Success() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (sessionId) {
      api
        .get(`/api/orders/success?session_id=${sessionId}`)
        .then((response) => {
          setOrderDetails(response.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching order details:", err);
          setError("Failed to retrieve order details.");
          setLoading(false);
        });
    } else {
      setError("No session ID found.");
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    if (orderDetails && !loading && !error) {
      dispatch(clearCart());
      console.log("Cart is cleared...");
    }
  }, [orderDetails, loading, error]);

  if (loading) return null;
  if (error)
    return (
      <div className="text-gray-500 text-center col-span-full min-h-[70vh] flex flex-col items-center justify-center">
        <TbFaceIdError className="text-8xl" />
        Something went wrong...
      </div>
    );

  return (
<div className="flex items-center justify-center min-h-[85vh] py-4 md:py-0 px-4 sm:px-8 lg:px-14">
  <div className="bg-white/10 border border-white/20 shadow-xl rounded-lg p-6 sm:p-8 w-full max-w-4xl">
    <div className="flex flex-col items-center gap-4 border-b border-gray-700 pb-4">
      <div className="flex items-center gap-2 text-green-500 font-bold text-2xl sm:text-3xl">
        <FaRegCheckCircle className="text-3xl sm:text-4xl" />
        <h1>Order Successful</h1>
      </div>
      <p className="text-gray-400 text-sm sm:text-base text-center">
        Your payment has been received successfully. Thanks for your order!
      </p>
    </div>

    <div className="mt-6">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-100">
        Order Summary
      </h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {orderDetails.products.map((product) => (
          <div
            key={product.productId}
            className="flex bg-white/10 border border-white/10 p-4 rounded-lg shadow-sm"
          >
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md"
            />
            <div className="ml-4 flex items-center justify-between flex-1">
              <div className="flex flex-col gap-2">
                <h3 className="text-sm sm:text-base font-semibold text-gray-200">
                  {product.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm">Qty {product.quantity}</p>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-gray-200 font-semibold text-sm sm:text-base">
                  ${(product.price * product.quantity).toFixed(2)}
                </p>
                <p className="text-gray-400 text-xs sm:text-sm">
                  ${product.price.toFixed(2)} each
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p className="text-sm text-gray-300 break-words w-full sm:w-auto">
          <strong>Session ID: </strong>
          <span className="text-gray-400">{sessionId}</span>
        </p>
        <p className="text-sm sm:text-base text-gray-200 w-full sm:w-auto text-right sm:text-left">
          <strong>Total Price:</strong>{" "}
          <span className="text-green-500 font-bold">
            ${orderDetails.totalPrice.toFixed(2)}
          </span>
        </p>
      </div>
    </div>
  </div>
</div>

  );
}
