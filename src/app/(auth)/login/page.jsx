// src/auth/login/page.jsx
"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { redirect, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { setUser } from "../../../redux/slices/userSlice";
import { toast } from "sonner";
import { api } from "@/utils/api";
import Cookies from "js-cookie";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import { ImSpinner3 } from "react-icons/im";

const schema = z.object({
  role: z.enum(["Customer", "Admin"], { required_error: "Role is required" }),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 characters required"),
});

const loginUser = async (data) => {
  try {
    const response = await api.post(`/api/auth/login`, data);
    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Login failed.");
    }
  } catch (error) {
    throw error;
  }
};

export default function Login() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const router = useRouter();
  const { isAuthentic } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { role: "Customer", email: "", password: "" },
  });

  useEffect(() => {
    if (isAuthentic) {
      redirect("/");
    } else {
      setLoading(false);
    }
  }, [isAuthentic]);

  const { mutate, isLoading } = useMutation({
    mutationFn: loginUser,
    onSuccess: (res) => {
      // console.log(res);
      if (process.env.NODE_ENV === "development") {
        Cookies.set("token", res.token);
      }
      dispatch(
        setUser({
          user: res.user,
          token: res.token,
        })
      );
      toast.success(res.message);
      router.push("/");
    },
    onError: (error) => {
      console.warn(error);
      toast.message("Login Failed:", {
        description: `${error?.response?.data}.`,
      });
    },
  });

  const onSubmit = (data) => {
    mutate(data);
  };

  const role = watch("role");

  useEffect(() => {
    if (role === "Admin") {
      setValue("email", process.env.NEXT_PUBLIC_ADMIN_EMAIL);
      setValue("password", process.env.NEXT_PUBLIC_ADMIN_PASSWORD);
    }
  }, [role, setValue]);

  if (loading) return null;

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 md:px-0">
      <div className="w-full max-w-md px-6 py-8 bg-white/5 border border-white/10 rounded-xl shadow-xl">
        <h1 className="text-2xl font-bold text-gray-400 mb-6 text-center">
          Login
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="auth-labels">Email</label>
            <input
              type="email"
              {...register("email")}
              className="auth-inputs"
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="auth-errors">{errors.email.message}</p>
            )}
          </div>

          <div className="relative">
            <label className="auth-labels">Password</label>
            <AiOutlineEyeInvisible className="absolute right-3 bottom-2.5 text-gray-700 text-lg" />
            <input
              type="password"
              {...register("password")}
              className="auth-inputs pr-11"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="auth-errors">{errors.password.message}</p>
            )}
          </div>
          <div>
            <label className="auth-labels">Select Role</label>
            <select {...register("role")} className="auth-inputs text-gray-400">
              <option value="Customer" className="bg-[#0D1117]">
                Customer
              </option>
              <option value="Admin" className="bg-[#0D1117]">
                Admin
              </option>
            </select>
            {errors.role && (
              <p className="auth-errors">{errors.role.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-800 text-gray-300 font-semibold py-2 rounded-lg active:opacity-70"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <ImSpinner3 className="animate-spin text-lg" />
                Logging in...
              </span>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-400">
          <span>Don't have an account?</span>{" "}
          <Link
            href="/register"
            className="text-gray-400 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
