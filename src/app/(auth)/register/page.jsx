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
import { useRouter } from "next/navigation";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { ImSpinner3 } from "react-icons/im";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";

const schema = z.object({
  username: z.string().trim().min(3, "Username must be atleast 3 letters"),
  email: z
    .string()
    .trim()
    .min(1, { message: "Email address is required" })
    .email("Invalid email address"),
  password: z.string().trim().min(6, "Password must be at least 6 characters"),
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
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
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
      router.back();
    } else {
      setLoading(false);
    }
  }, [isAuthentic]);

  const toggleVisibility = () => {
    setIsVisible((prevState) => !prevState);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: (res) => {
      // console.log(res);
      dispatch(setUser({ user: res.user }));
      toast.success(res.message);
      router.back();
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
            <div className="relative">
              <FaUser className="auth-icons" />
              <input
                type="text"
                {...register("username")}
                className="auth-inputs"
                placeholder="John Doe"
              />
            </div>
            {errors.username && (
              <p className="auth-errors">{errors.username.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="auth-labels">
              Email
            </label>
            <div className="relative">
              <FaEnvelope className="auth-icons" />
              <input
                type="email"
                {...register("email")}
                className="auth-inputs"
                placeholder="john@example.com"
              />
            </div>
            {errors.email && (
              <p className="auth-errors">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="auth-labels">
              Password
            </label>
            <div className="relative">
              <FaLock className="auth-icons" />
              {isVisible ? (
                <AiOutlineEye
                  onClick={toggleVisibility}
                  className="absolute right-3 bottom-2.5 text-gray-600 text-xl cursor-pointer"
                />
              ) : (
                <AiOutlineEyeInvisible
                  onClick={toggleVisibility}
                  className="absolute right-3 bottom-2.5 text-gray-600 text-xl cursor-pointer"
                />
              )}
              <input
                type={isVisible ? "text" : "password"}
                {...register("password")}
                id="password"
                className="auth-inputs pr-11"
                placeholder="••••••••••••"
              />
            </div>
            {errors.password && (
              <p className="auth-errors">{errors.password.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-gray-800 text-gray-300 font-semibold py-2 rounded-lg active:opacity-70"
          >
            {isPending ? (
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
