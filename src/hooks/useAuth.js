// src/hooks/useAuth.js
"use client";
import { useSelector } from "react-redux";

export const useAuth = () => {
  const user = useSelector((state) => state.user.user);
  const { userId, username, email, role, avatar } = user || {};

  const isAdmin = role === "Admin";
  const isCustomer = role === "Customer";
  const isAuthentic = isAdmin || isCustomer;

  return {
    user,
    userId,
    username,
    email,
    role,
    avatar,
    isAdmin,
    isCustomer,
    isAuthentic,
  };
};
