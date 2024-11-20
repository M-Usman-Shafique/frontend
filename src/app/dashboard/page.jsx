// src/app/dashboard/page.jsx
"use client";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { domain } from "../page";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loading } from "../../components/Loading";
import Header from "@/sections/Header";
import Stats from "@/sections/Stats";
import Profile from "@/sections/Profile";
import Orders from "@/sections/Orders";

const getOrders = async (userId) => {
  const { data } = await axios.get(`${domain}/api/orders/${userId}`);
  return data.orders;
};

export default function CustomerDashboard() {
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

  const { userId } = user || {};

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

  if (authLoading) return null;
  if (isLoading) return <Loading />;
  if (isError) return <p>Error: {error.message || "Failed to fetch orders"}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-700 to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <Header />
        {/* Stats Cards */}
        <Stats orders={orders} />
        <div className="grid grid-cols-3 gap-4">
          {/* Customer Profile */}
          <Profile user={user} />
          {/* Orders Section */}
          <Orders orders={orders}/>
        </div>
      </div>
    </div>
  );
}
