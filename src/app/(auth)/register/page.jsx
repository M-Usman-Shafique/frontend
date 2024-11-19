// src/auth/register/page.jsx
"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../../redux/slices/userSlice";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { domain } from "@/app/page";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const schema = z.object({
  username: z.string().trim().min(3, "At least 3 characters required"),
  email: z.string().trim().email("Invalid email"),
  password: z
    .string()
    .trim()
    .min(6, "Password must be at least 6 characters long"),
});

export default function Register() {
  const router = useRouter();
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      router.push("/");
    } else {
      setLoading(false);
    }
  }, [user]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const { mutate, isLoading } = useMutation({
    mutationFn: async (data) => {
      try {
        const response = await axios.post(`${domain}/api/auth/register`, data, {
          withCredentials: true,
        });
        if (response.status === 201) {
          return response.data;
        } else {
          throw new Error("Registration failed. Please try again..");
        }
      } catch (error) {
        throw error;
      }
    },
    onSuccess: (res) => {
      // console.log(res);
      Cookies.set("token", res.token);
      dispatch(setUser({ user: res.user }));
      // console.log(res.message);
      toast.success(res.message);
    },
    onError: (error) => {
      console.warn(error.message);
      toast.error(`Registration Failed: ${error.response?.data}`);
    },
  });

  const onSubmit = (data) => {
    mutate(data);
  };

  if (loading) return null;

  return (
    <div className="min-h-[85vh] flex items-center justify-center">
      <div className="w-full max-w-md bg-[#161b22] p-6 rounded-lg border border-gray-800 shadow-md">
        <h1 className="text-2xl font-bold text-gray-300 mb-6 text-center">
          Create New Account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-gray-400 font-semibold mb-1">
              Username
            </label>
            <input
              type="text"
              {...register("username")}
              className="w-full bg-[#0D1117] text-gray-200 border border-gray-700 rounded-lg py-2 px-3 placeholder-gray-500 focus:outline-none focus:border-gray-500"
              placeholder="Enter your username"
            />
            {errors.username && (
              <p className="text-sm text-red-500 mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-400 font-semibold mb-1">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full bg-[#0D1117] text-gray-200 border border-gray-700 rounded-lg py-2 px-3 placeholder-gray-500 focus:outline-none focus:border-gray-500"
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-400 font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              {...register("password")}
              className="w-full bg-[#0D1117] text-gray-200 border border-gray-700 rounded-lg py-2 px-3 placeholder-gray-500 focus:outline-none focus:border-gray-500"
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-800 text-gray-200 font-semibold py-2 rounded-lg hover:bg-gray-700 transition-opacity duration-150 active:opacity-80"
          >
            {isLoading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <div className="mt-4 text-center text-gray-400">
          <span>Already have an account?</span>{" "}
          <Link href="/login" className="text-gray-300 hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
