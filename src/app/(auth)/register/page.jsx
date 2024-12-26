// src/auth/register/page.jsx
"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { setUser } from "../../../redux/slices/userSlice";
import { toast } from "sonner";
import { api } from "@/utils/api";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { redirect } from "next/navigation";
import Cookies from "js-cookie";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import { ImSpinner3 } from "react-icons/im";

const schema = z.object({
  username: z.string().trim().min(3, "At least 3 characters required"),
  email: z.string().trim().email("Invalid email"),
  password: z
    .string()
    .trim()
    .min(6, "Password must be at least 6 characters long"),
});

const registerUser = async (data) => {
  try {
    const response = await api.post(`/api/auth/register`, data);
    if (response.status === 201) {
      return response.data;
    } else {
      throw new Error("Registration failed. Please try again..");
    }
  } catch (error) {
    throw error;
  }
};

export default function Register() {
  const dispatch = useDispatch();
  const { isAuthentic } = useAuth();
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (isAuthentic) {
      redirect("/");
    } else {
      setLoading(false);
    }
  }, [isAuthentic]);

  const { mutate, isLoading } = useMutation({
    mutationFn: registerUser,
    onSuccess: (res) => {
      // console.log(res);
      if (process.env.NODE_ENV === "development") {
        Cookies.set("token", res.token);
      }
      dispatch(setUser({ user: res.user }));
      toast.success(res.message);
    },
    onError: (error) => {
      console.warn(error.message);
      toast.message("Registration Failed:", {
        description: `${error?.response?.data}.`,
      });
    },
  });

  const onSubmit = (data) => {
    mutate(data);
  };

  if (loading) return null;

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 md:px-0">
      <div className="w-full max-w-md px-6 py-8 bg-white/5 border border-white/10 rounded-xl shadow-xl">
        <h1 className="text-2xl font-bold text-gray-400 mb-6 text-center">
          Create New Account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="auth-labels">Username</label>
            <input
              type="text"
              {...register("username")}
              className="auth-inputs"
              placeholder="John Doe"
            />
            {errors.username && (
              <p className="auth-errors">{errors.username.message}</p>
            )}
          </div>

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
              className="auth-inputs"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="auth-errors">{errors.password.message}</p>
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
                Signing up...
              </span>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-400">
          <span>Already have an account?</span>{" "}
          <Link
            href="/login"
            className="text-gray-400 font-semibold hover:underline"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
