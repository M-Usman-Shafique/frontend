// app/QueryProvider.tsx
"use client";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { loadUser } from "../redux/slices/userSlice";
import { useSelector, useDispatch } from "react-redux";
import { Toaster } from "sonner";

export default function QueryProvider({ children, navbar, leftbar }) {
  const [queryClient] = useState(() => new QueryClient());
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="bottom-right" />
      <main className={user?.role === "ADMIN" ? "ml-[200px] mt-12" : "mt-12"}>
        {navbar}
        {user?.role === "ADMIN" && leftbar}
        {children}
      </main>
    </QueryClientProvider>
  );
}
