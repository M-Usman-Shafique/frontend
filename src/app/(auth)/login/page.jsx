// src/auth/login/page.jsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../../../redux/slices/userSlice";
import Cookies from "js-cookie";
import { domain } from "@/app/page";
import { toast } from "sonner";
import { useEffect, useState } from "react";

const schema = z.object({
  role: z.enum(["CUSTOMER", "ADMIN"], { required_error: "Role is required" }),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 characters required"),
});

const login = async (data) => {
  try {
    const response = await axios.post(`${domain}/api/auth/login`, data, {
      withCredentials: true,
    });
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
  const user = useSelector((state) => state.user.user);
  const router = useRouter();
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
    defaultValues: { role: "CUSTOMER" },
  });

  const { mutate, isLoading } = useMutation({
    mutationFn: login,
    onSuccess: (res) => {
      // console.log(res.user);
      Cookies.set("token", res.token);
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
      console.warn(error.message);
      toast.error(`Login Failed: ${error.response?.data}`);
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
          Login
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          <div>
            <label className="block text-gray-400 font-semibold mb-1">
              Select Role
            </label>
            <select
              {...register("role")}
              className="w-full bg-[#0D1117] text-gray-200 border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:border-gray-500"
            >
              <option value="CUSTOMER">Customer</option>
              <option value="ADMIN">Admin</option>
            </select>
            {errors.role && (
              <p className="text-sm text-red-500 mt-1">{errors.role.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-800 text-gray-200 font-semibold py-2 rounded-lg hover:bg-gray-700 transition-opacity duration-150 active:opacity-80"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-4 text-center text-gray-400">
          <span>Don't have an account?</span>{" "}
          <Link href="/register" className="text-gray-300 hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
