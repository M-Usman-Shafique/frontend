// app/QueryProvider.tsx
"use client";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "../components/Navbar";
import { loadUser } from "../redux/slices/userSlice";
import { useSelector, useDispatch } from "react-redux";
import { Toaster } from "sonner";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function QueryProvider({ children, leftbar }) {
  const [queryClient] = useState(() => new QueryClient());
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <QueryClientProvider client={queryClient}>
      <Navbar />
      <Toaster position="bottom-right" />
      <main className={user?.role === "ADMIN" ? "ml-[200px] mt-12" : "mt-12"}>
        {user.role === "ADMIN" && leftbar}
        {children}
      </main>
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  );
}
