// src/app/dashboard/page.jsx
"use client";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Loading } from "../../components/Loading";
import Header from "@/sections/Header";
import Stats from "@/sections/Stats";
import Profile from "@/sections/Profile";
import Orders from "@/sections/Orders";
import { api } from "@/utils/api";

const getOrders = async (userId, role) => {
  const endpoint = role === "ADMIN" ? "/api/orders" : `/api/orders/${userId}`;
  const { data } = await api.get(endpoint);
  return data.orders;
};

export default function Dashboard() {
  const user = useSelector((state) => state.user.user);

  const { userId, role } = user || {};

  const {
    data: orders,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["orders", userId, role],
    queryFn: () => getOrders(userId, role),
    enabled: !!role && (role === "ADMIN" || !!userId),
  });

  if (isLoading) return <Loading />;
  if (isError) return <p>Error: {error.message || "Failed to fetch orders"}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-700 to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        <Header />
        <Stats orders={orders} />
        <div className="grid grid-cols-3 gap-4">
          <Profile user={user} />
          <Orders orders={orders} isAdmin={user.role === "ADMIN"}/>
        </div>
      </div>
    </div>
  );
}
