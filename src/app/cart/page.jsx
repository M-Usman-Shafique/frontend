// app/cart/page.jsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { redirect, useRouter } from "next/navigation";
import { useCart } from "../../hooks/useCart";
import { MdDeleteForever } from "react-icons/md";
import { BsCartPlus, BsCartDash } from "react-icons/bs";
import { api } from "@/utils/api";
import { useAuth } from "@/hooks/useAuth";
import Lottie from "lottie-react";
import cartLottie from "../../../public/lottie.json";
import { IoClose } from "react-icons/io5";

export default function Cart() {
  const { userId, isCustomer, isAdmin } = useAuth();
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const {
    cartItems,
    totalPrice,
    handleRemoveFromCart,
    handleIncreaseQuantity,
    handleDecreaseQuantity,
    handleClearCart,
  } = useCart();
  const shipping = 10;
  const tax = 5;

  const grandTotal = (totalPrice + shipping + tax).toFixed(2);
  console.log(grandTotal);

  useEffect(() => {
    if (isAdmin) {
      redirect("/");
    } else {
      setLoading(false);
    }
  }, [isAdmin]);

  const handleCheckout = async () => {
    if (!isCustomer) {
      return redirect("/login");
    }

    try {
      const response = await api.post(`/api/orders/checkout`, {
        userId,
        cartItems,
        totalPrice: grandTotal,
      });

      // Receive session URL from server to redirect to Stripe checkout page
      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error("Error during checkout:", error);
      console.log("Checkout failed. Please try again.");
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-screen">
      <div>
        {cartItems.length === 0 ? (
          <div className="min-h-screen flex flex-col items-center justify-center gap-12">
            <Lottie
              animationData={cartLottie}
              loop={true}
              className="w-56 h-56"
            />
            <div className="flex flex-col items-center justify-center gap-2">
              <h2 className="text-xl md:text-2xl font-bold text-gray-400">
                Cart is empty 🥺
              </h2>
              {/* <Link href="/" className="text-blue-400 hover:underline">
                Continue Shopping
              </Link> */}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 px-6 py-2 md:p-6">
            {/* Item's Table */}
            <div className="lg:col-span-2">
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg shadow-xl overflow-x-auto hidden md:block">
                <table className="w-full table-auto">
                  <thead className="bg-white/5">
                    <tr className="text-white/80">
                      <th className="py-2 pl-6 text-left">Product Details</th>
                      <th className="py-2 pr-4">Price</th>
                      <th className="py-2 pl-28 text-left">Quantity</th>
                      <th className="py-2 pr-4 text-left">Total Price</th>
                      <th className="py-2 px-4"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item._id} className="border-b border-white/10">
                        <td className="pl-6 py-4 flex flex-col gap-1">
                          <Link href={`/product/${item._id}`}>
                            <img
                              src={item.images[0].url}
                              alt={item.title}
                              className="w-24 h-24 object-cover rounded-lg hover:scale-105 transition-transform"
                            />
                            <span className="text-sm font-semibold text-white/90">
                              {item.title}
                            </span>
                          </Link>
                        </td>
                        <td className="py-4 pl-6 text-lg font-semibold text-white/90">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="py-4 pl-20">
                          <div className="qty-box flex items-center gap-2">
                            <button
                              onClick={() => handleDecreaseQuantity(item._id)}
                              className="border border-white/20 p-1 rounded hover:bg-white/10 transition-colors"
                            >
                              <BsCartDash className="text-xl text-white/80" />
                            </button>
                            <div className="border border-white/20 py-[3px] px-3 rounded text-center text-white/90 bg-white/5">
                              {item.quantity}
                            </div>
                            <button
                              onClick={() => handleIncreaseQuantity(item._id)}
                              className="border border-white/20 p-1 rounded hover:bg-white/10 transition-colors"
                            >
                              <BsCartPlus className="text-xl text-white/80" />
                            </button>
                          </div>
                        </td>
                        <td className="py-4 pl-4 text-lg font-semibold text-white/90">
                          ${(item.price * item.quantity).toFixed(2)}
                        </td>
                        <td>
                          <button
                            onClick={() =>
                              handleRemoveFromCart(item._id, item.title)
                            }
                            className="p-2 text-white/40 hover:text-white/70 rounded-full font-bold"
                          >
                            <MdDeleteForever className="h-[23px] w-[23px]" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile View*/}
            <div className="block md:hidden">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="product-card bg-white/10 border border-white/15 rounded-lg shadow-lg p-4 flex flex-col items-center justify-center gap-4 mb-4"
                >
                  {/* <div className="flex flex-col items-center"> */}
                  <img
                    src={item.images[0]?.url}
                    alt={item.title}
                    className="h-48 w-full object-cover rounded-lg"
                  />
                  <div className="flex flex-col gap-1 items-center justify-center">
                    <span className="text-lg font-semibold text-gray-200">
                      {item.title}
                    </span>
                    <span className="text-lg font-semibold text-green-500">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                  {/* </div> */}
                  {/* <div className="flex flex-col justify-between items-center gap-3"> */}
                  <div className="qty-box flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleDecreaseQuantity(item._id)}
                      className="bg-white/5 border border-white/10 p-2 rounded"
                    >
                      <BsCartDash className="text-xl text-gray-300" />
                    </button>
                    <div className="bg-white/5 border border-white/10 px-4 py-2 rounded text-center text-gray-300">
                      {item.quantity}
                    </div>
                    <button
                      onClick={() => handleIncreaseQuantity(item._id)}
                      className="bg-white/5 border border-white/10 p-2 rounded"
                    >
                      <BsCartPlus className="text-xl text-gray-300" />
                    </button>
                  </div>
                  <button
                    onClick={() => handleRemoveFromCart(item._id)}
                    className="bg-white/5 border border-white/10 text-red-600 font-semibold rounded-lg hover:bg-red-700 hover:text-gray-300 px-14 py-1 text-sm"
                  >
                    Remove
                  </button>
                  {/* <button
                      onClick={() => handleRemoveFromCart(item._id)}
                      className="text-red-600 bg-white/5 hover:bg-white/10 rounded-full p-1 font-semibold text-xl hover:underline"
                    >
                      <IoClose />
                    </button> */}
                  {/* </div> */}
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:fixed lg:top-18 lg:right-6 lg:max-w-sm backdrop-blur-md bg-white/10 border border-white/20 rounded-lg shadow-xl p-6 pb-12">
              <h2 className="text-2xl font-semibold mb-6 text-center md:text-left text-white/90">
                Order Summary
              </h2>

              <div className="space-y-4 text-white/90">
                <div className="flex justify-between text-lg">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span>Shipping</span>
                  <span>$10.00</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span>Tax</span>
                  <span>$5.00</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between text-xl font-semibold">
                  <span>Total</span>
                  <span>${grandTotal}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-2">
                <button
                  onClick={() => router.push("/")}
                  className="w-full text-center bg-gray-300 text-black px-4 py-2 md:py-3 rounded-lg font-semibold hover:bg-gray-300/90 active:opacity-70"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={handleCheckout}
                  className="w-full text-center bg-blue-800 text-white px-4 py-2 md:py-3 rounded-lg font-semibold hover:bg-blue-700 active:opacity-70"
                >
                  Checkout
                </button>
                <button
                  className="w-full text-center bg-red-700 text-white px-4 py-2 md:py-3 rounded-lg font-semibold hover:bg-red-600 active:opacity-70"
                  onClick={handleClearCart}
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
