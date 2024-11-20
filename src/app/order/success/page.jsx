// src/app/order/success/page.jsx
"use client";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { domain } from "../../../app/page";
import { FaRegCheckCircle } from "react-icons/fa";
import { clearCart } from "../../../redux/slices/cartSlice";
import { useDispatch } from "react-redux";
import { FaArrowLeft } from "react-icons/fa6";
import Link from "next/link";

export default function Success() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (sessionId) {
      // Fetch the order details using the session ID
      axios
        .get(`${domain}/api/orders/success?session_id=${sessionId}`, {
          withCredentials: true,
        })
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
  if (error) return <div>{error}</div>;

  return (
    <div className="flex items-center justify-center min-h-[90vh]">
      <div className="bg-gray-900 shadow-xl rounded-lg p-8 w-2/3 max-w-4xl">
        <div className="flex flex-col items-center gap-2 border-b border-gray-700 pb-4">
          <div className="flex items-center gap-2 text-green-500 font-bold text-3xl">
            <FaRegCheckCircle className="text-4xl" />
            <h1 className="">Order Successful</h1>
          </div>
          <p className="text-gray-400 mb-2">
            Your payment has been received successfully. Thanks for your order!
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-semibold text-gray-100">Order Summary</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {orderDetails.products.map((product) => (
              <div
                key={product.productId}
                className="flex bg-gray-800 p-4 rounded-lg shadow-sm"
              >
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div className="ml-4 flex items-center justify-between flex-1">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-gray-200">
                      {product.title}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Qty {product.quantity}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-gray-200 font-semibold">
                      ${(product.price * product.quantity).toFixed(2)}
                    </p>
                    <p className="text-gray-400 text-sm">
                      ${product.price.toFixed(2)} each
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-between items-center">
            <p className="text-sm text-gray-300">
              <strong>Session ID: </strong>
              <span className="text-gray-400">{sessionId}</span>
            </p>
            <p className="text-gray-200">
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
