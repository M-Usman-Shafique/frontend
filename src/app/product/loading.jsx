import SkeletonCard from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <div className="min-h-screen ">
      <div className={`flex justify-center ${isAdmin ? "pt-14" : "pt-4"}`}>
        <SkeletonCard />
      </div>
    </div>
  );
}
