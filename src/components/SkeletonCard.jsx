export default function SkeletonCard() {
  return (
    <div className="product-card flex flex-col md:flex-row animate-pulse rounded-lg shadow-xl overflow-hidden md:bg-white/5 md:border md:border-white/10 max-w-full md:max-w-2xl lg:max-w-3xl w-full">
      {/* Left section (Skeleton for thumbnails) */}
      <div className="img-box flex md:flex-col gap-3 md:gap-2 p-4">
        {[...Array(3)].map((_, index) => (
          <div
            key={index}
            className="w-32 h-32 bg-gray-500/50 rounded-lg"
          ></div>
        ))}
      </div>

      {/* Right section */}
      <div className="card flex-col w-full md:py-4 px-4 md:pl-1 md:pr-4 min-h-full">
        {/* Skeleton for main image */}
        <div className="img-container h-56 md:h-80 mb-3 bg-gray-500/50 rounded-lg"></div>

        {/* Skeleton for title and price */}
        <div className="flex items-center justify-between mt-4">
          <div className="w-1/2 h-6 bg-gray-500/50 rounded-md"></div>
          <div className="w-1/4 h-6 bg-gray-500/50 rounded-md"></div>
        </div>

        {/* Skeleton for brand and category */}
        <div className="flex items-center justify-between mt-2">
          <div className="w-1/3 h-4 bg-gray-500/50 rounded-md"></div>
          <div className="w-1/3 h-4 bg-gray-500/50 rounded-md"></div>
        </div>

        {/* Skeleton for action buttons */}
        <div className="flex flex-col-reverse md:flex-row w-full items-center justify-between gap-1 md:gap-3 mt-4">
          <div className="flex flex-1 w-full h-10 bg-gray-500/50 rounded-lg"></div>
          <div className="flex flex-1 w-full h-10 bg-gray-500/50 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}
