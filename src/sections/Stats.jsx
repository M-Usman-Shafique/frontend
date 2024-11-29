import { useAuth } from "@/hooks/useAuth";

export default function Stats({ orders }) {
  const { isAdmin } = useAuth();

  const totalOrderCost =
    orders?.reduce((sum, order) => sum + order.totalPrice, 0).toFixed(2) ||
    "0.00";
  const totalOrders = orders?.length;

  const statusCounts = orders?.reduce(
    (acc, order) => {
      const status = order.status.toLowerCase();
      if (status === "processing") acc.processing += 1;
      if (status === "completed") acc.completed += 1;
      if (status === "cancelled") acc.cancelled += 1;
      return acc;
    },
    { processing: 0, completed: 0, cancelled: 0 }
  ) || { processing: 0, completed: 0, cancelled: 0 };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-8">
      {Object.entries({
        [isAdmin ? "Total Sales" : "Total Cost"]: `$${totalOrderCost}`,
        "Total Orders": `${totalOrders}`,
        Processing: statusCounts.processing,
        Completed: statusCounts.completed,
        Cancelled: statusCounts.cancelled,
      }).map(([label, value]) => (
        <div
          key={label}
          className="flex items-center justify-between backdrop-blur-md bg-white/10 rounded-lg border border-white/20 p-4"
        >
          <div className="text-sm text-gray-400">{label}</div>
          <div className="text-lg font-semibold text-white">{value}</div>
        </div>
      ))}
    </div>
  );
}
