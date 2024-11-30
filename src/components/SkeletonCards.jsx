export default function SkeletonCards() {
  return (
    <div className="product-card bg-[#151B23] border border-zinc-600 shadow-xl rounded-lg overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 w-full bg-zinc-600"></div>

      {/* Title and Price Skeleton */}
      <div className="p-4 pb-2 flex gap-2 items-center">
        <div className="h-4 w-2/3 flex-1  bg-zinc-600 rounded-full"></div>
      </div>
      <div className="p-4 pt-0 flex gap-2 items-center">
        <div className="h-4 w-2/3 bg-zinc-600 rounded-full"></div>
      </div>

      {/* Buttons Skeleton */}
      <div className="w-full flex mb-2 px-3 gap-1">
        <div className="h-10 w-10 bg-zinc-600 rounded"></div>
        <div className="flex-1 h-10 bg-zinc-600 rounded"></div>
        <div className="h-10 w-10 bg-zinc-600 rounded"></div>
      </div>
    </div>
  );
}
