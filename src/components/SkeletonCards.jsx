export default function SkeletonCards() {
  return (
    <div className="product-card bg-[#151B23] border border-gray-500 shadow-xl rounded-lg overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 w-full bg-gray-500"></div>

      {/* Title and Price Skeleton */}
      <div className="p-4 flex justify-between items-center">
        <div className="h-6 w-2/3 bg-gray-500 rounded"></div>
        <div className="h-6 w-1/4 bg-gray-500 rounded"></div>
      </div>

      {/* Buttons Skeleton */}
      <div className="w-full flex mb-2 px-3 gap-1">
        <div className="h-10 w-10 bg-gray-500 rounded"></div>
        <div className="flex-1 h-10 bg-gray-500 rounded"></div>
        <div className="h-10 w-10 bg-gray-500 rounded"></div>
      </div>
    </div>
  );
}
