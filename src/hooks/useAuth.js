// src/hooks/useAuth.js
"use client";
import { useSelector } from "react-redux";

export const useAuth = () => {
  const user = useSelector((state) => state.user.user);
  const { userId, username, role, avatar } = user || {};

  const isAdmin = role === "ADMIN";
  const isCustomer = role === "CUSTOMER";
  const isAuthentic = isAdmin || isCustomer;

  // console.log("Auth hook User:", user);

  return {
    user,
    userId,
    username,
    role,
    avatar,
    isAdmin,
    isCustomer,
    isAuthentic,
  };
};
