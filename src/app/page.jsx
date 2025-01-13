// app/page.jsx
"use client";
import { useEffect, useState } from "react";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import AdminProducts from "../sections/AdminProducts";
import { useCart } from "../hooks/useCart";
import { CustomModal } from "../components/CustomModal";
import Products from "../sections/Products";
import { toast } from "sonner";
import { FiAlertTriangle } from "react-icons/fi";
import { api } from "@/utils/api";
import { useInView } from "react-intersection-observer";
import { useAuth } from "@/hooks/useAuth";
import { TbFaceIdError } from "react-icons/tb";
import SkeletonCards from "@/components/SkeletonCards";
import { LuSearch } from "react-icons/lu";

const fetchProducts = async ({ pageParam, categoryId }, isAdmin) => {
  const url = isAdmin
    ? `/api/products/all?_limit=8&_page=${pageParam}${
        categoryId ? `&categoryId=${categoryId}` : ""
      }`
    : `/api/products/visible?_limit=8&_page=${pageParam}${
        categoryId ? `&categoryId=${categoryId}` : ""
      }`;

  const response = await api.get(url);
  return response.data;
};

const fetchCategories = (isAdmin) =>
  isAdmin ? api.get(`/api/category`) : api.get(`/api/category/public`);

const deleteAll = async () => {
  await api.delete(`/api/products`);
};

export default function Home() {
  const queryClient = useQueryClient();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { role, isAdmin } = useAuth();
  const { handleAddToCart, handleRemoveFromCart, isInCart } = useCart();
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const { register, watch } = useForm();
  const searchQuery = watch("search");
  const adminPassword = watch("password");

  useEffect(() => {
    fetchNextPage({ pageParam: 1 });
  }, [selectedCategory]);

  useEffect(() => {
    const handler = setTimeout(
      () => setDebouncedSearchQuery(searchQuery || ""),
      300
    );
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const {
    data: products,
    isLoading: isLoadingProducts,
    error: errorProducts,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["products", role, selectedCategory],
    queryFn: ({ pageParam }) =>
      fetchProducts({ pageParam, categoryId: selectedCategory }, isAdmin),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages) => {
      if (lastPage.meta.currentPage < lastPage.meta.totalPages) {
        return lastPage.meta.currentPage + 1;
      }
      return undefined;
    },
  });

  const { ref: observerRef, inView } = useInView({
    triggerOnce: false,
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage]);

  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: errorCategories,
  } = useQuery({
    queryKey: ["categories", role],
    queryFn: () => fetchCategories(isAdmin),
  });

  const filteredProducts = products?.pages?.map((page) =>
    page.products.filter((product) => {
      const matchesSearch = debouncedSearchQuery
        ? product.title
            .toLowerCase()
            .includes(debouncedSearchQuery.toLowerCase())
        : true;
      return matchesSearch;
    })
  );

  const { mutate: deleteMutate } = useMutation({
    mutationFn: deleteAll,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["products"],
        exact: false,
      });
      await queryClient.invalidateQueries({
        queryKey: ["categories"],
        exact: false,
      });
      toast.success("All Products are successfully deleted");
    },
    onError: (error) => {
      console.error("Error deleting products:", error);
      toast.error("Failed to delete products. Try again..");
    },
  });

  const isPasswordValid =
    adminPassword === process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

  const handleDeleteAll = () => {
    if (!isPasswordValid) {
      toast.error("Incorrect password!");
      return;
    }

    deleteMutate();
    setIsOpen(false);
  };

  if (isLoadingProducts || isLoadingCategories) {
    return (
      <div className={`py-4 ${isAdmin ? "px-4" : "px-8"}`}>
        <div className="container mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCards key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (errorProducts || errorCategories) {
    return (
      <div className="min-h-[85vh] flex flex-col gap-2 items-center justify-center text-gray-500">
        <TbFaceIdError className="text-8xl" />
        Failed to load products
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen pt-[0.1px] ${isAdmin ? "px-4" : "px-4 md:px-8"}`}
    >
      <div className="w-full mt-2 rounded-md flex flex-col gap-2 mb-4 md:flex-row md:items-center">
        <div className="relative w-full">
          <LuSearch className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            name="search"
            {...register("search")}
            className="w-full bg-[#151B23] border border-gray-800 rounded py-2 px-10 placeholder:text-gray-500 outline-none"
            placeholder="Search..."
          />
        </div>
        <select
          name="categories"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full p-2 rounded outline-none bg-[#151B23] border border-gray-800 text-gray-400 md:w-auto"
        >
          <option value="">All</option>
          {categories?.data?.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>
        {isAdmin && (
          <button
            onClick={() => setIsOpen(true)}
            className="w-full bg-[#151B23] border border-gray-800 text-red-700 hover:text-red-600 rounded p-2 font-semibold md:w-auto whitespace-nowrap"
          >
            Delete All
          </button>
        )}
      </div>

      {isAdmin ? (
        <AdminProducts filteredProducts={filteredProducts} />
      ) : (
        <Products
          addToCart={handleAddToCart}
          removeFromCart={handleRemoveFromCart}
          checkCart={isInCart}
          filteredProducts={filteredProducts}
        />
      )}
      <div ref={observerRef} className="h-10 w-full">
        {isFetchingNextPage && (
          <div className="pt-4">
            <div className="container mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <SkeletonCards key={index} />
              ))}
            </div>
          </div>
        )}
      </div>
      <CustomModal
        isOpen={isOpen}
        closeText="CANCEL"
        doneText="DELETE"
        onClose={() => setIsOpen(false)}
        onDone={handleDeleteAll}
        title="Delete Products"
        isDisabled={!isPasswordValid}
        icon={(props) => <FiAlertTriangle {...props} />}
      >
        <div className="space-y-2">
          <p>To confirm, enter the password below:</p>
          <input
            type="password"
            name="password"
            placeholder="••••••••••"
            {...register("password")}
            className="w-full py-1 px-3 bg-transparent border border-white/15 text-gray-300 placeholder-neutral-600 outline-none rounded-md"
          />
        </div>
      </CustomModal>
    </div>
  );
}
