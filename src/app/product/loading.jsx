"use client";
import SkeletonCard from "@/components/SkeletonCard";
import { useAuth } from "@/hooks/useAuth";

export default function Loading() {
  const { isAdmin } = useAuth();

  return (
    <div className="min-h-screen ">
      <div className={`flex justify-center ${isAdmin ? "pt-14" : "pt-4"}`}>
        <SkeletonCard />
      </div>
    </div>
  );
}
