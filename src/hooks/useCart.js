// src/hooks/useCart.js
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartTotalPrice,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/slices/cartSlice";
import { toast } from "sonner";

export const useCart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalPrice = useSelector(selectCartTotalPrice);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.title} is added to cart`);
  };

  const handleRemoveFromCart = (id, title) => {
    dispatch(removeFromCart(id));
    toast.success(`${title} is removed from Cart`);
  };

  const isInCart = (id) => {
    return cartItems.some((item) => item._id === id);
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success("Cart has been cleared");
  };

  const handleIncreaseQuantity = (id) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecreaseQuantity = (id) => {
    dispatch(decreaseQuantity(id));
  };

  return {
    cartItems,
    totalPrice,
    handleAddToCart,
    handleRemoveFromCart,
    isInCart,
    handleClearCart,
    handleIncreaseQuantity,
    handleDecreaseQuantity,
  };
};
