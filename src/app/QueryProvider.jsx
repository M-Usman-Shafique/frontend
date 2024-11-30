// app/QueryProvider.tsx
"use client";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "@/sections/Navbar";
import Leftbar from "@/sections/Leftbar";
import { loadUser } from "../redux/slices/userSlice";
import { useDispatch } from "react-redux";
import { Toaster } from "sonner";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function QueryProvider({ children }) {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { isAdmin } = useAuth();
  const isDashboard = pathname === "/dashboard";

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="bottom-right" />
      {!isAdmin && !isDashboard && <Navbar />}
      {isAdmin && !isDashboard && <Leftbar />}
      <main
        className={
          isAdmin && !isDashboard ? "md:ml-[230px]" : isDashboard ? "" : "mt-12"
        }
      >
        {children}
      </main>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
