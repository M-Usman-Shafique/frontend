// src/app/dashboard/page.jsx
"use client";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { Loading } from "../../components/Loading";
import Header from "@/sections/Header";
import Stats from "@/sections/Stats";
import Profile from "@/sections/Profile";
import Orders from "@/sections/Orders";
import { api } from "@/utils/api";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

const getOrders = async (userId, isAdmin) => {
  const endpoint = isAdmin ? "/api/orders" : `/api/orders/${userId}`;
  const { data } = await api.get(endpoint);
  return data.orders;
};

export default function Dashboard() {
  const { userId, username, email, role, avatar, isAuthentic, isAdmin } =
    useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthentic) {
      redirect("/login");
    } else {
      setLoading(false);
    }
  }, [isAuthentic]);

  const {
    data: orders,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["orders", userId, role],
    queryFn: () => getOrders(userId, isAdmin),
    enabled: !!role && (isAdmin || !!userId),
  });

  if (loading) return null;
  if (isLoading) return <Loading />;
  if (isError) return <p>Error: {error.message || "Failed to fetch orders"}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-700 to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        <Header />
        <Stats orders={orders} />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <Profile
            userId={userId}
            username={username}
            email={email}
            avatar={avatar}
            role={role}
          />
          <Orders orders={orders} isAdmin={isAdmin} />
        </div>
      </div>
    </div>
  );
}
