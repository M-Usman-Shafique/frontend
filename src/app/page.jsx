// app/page.jsx
"use client";
import { useEffect, useState } from "react";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import AdminProducts from "../sections/AdminProducts";
import { useCart } from "../hooks/useCart";
import { CustomModal } from "../components/CustomModal";
import Products from "../sections/Products";
import { toast } from "sonner";
import { FiAlertTriangle } from "react-icons/fi";
import { Loading } from "../components/Loading";
import { api } from "@/utils/api";
import { useInView } from "react-intersection-observer";
import { store } from "@/redux/store";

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
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector((state) => state.user.user);
  const { handleAddToCart, handleRemoveFromCart, isInCart } = useCart();
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const { register, watch } = useForm();
  const searchQuery = watch("search");

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.log("Dev Persist State:", store.getState());
    } else if (process.env.NODE_ENV === "production") {
      console.log("Production Persist State:", store.getState());
    }
  }, []);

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
    queryKey: ["products", user?.role, selectedCategory],
    queryFn: ({ pageParam }) =>
      fetchProducts(
        { pageParam, categoryId: selectedCategory },
        user?.role === "ADMIN"
      ),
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
    queryKey: ["categories", user?.role],
    queryFn: () => fetchCategories(user?.role === "ADMIN"),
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
    onSuccess: () => {
      toast.success("All Products are successfully deleted");
    },
    onError: (error) => {
      console.error("Error deleting products:", error);
      toast.error("Failed to delete products. Try again..");
    },
  });

  const handleDeleteAll = () => {
    deleteMutate();
  };

  if (isLoadingProducts || isLoadingCategories) return <Loading />;
  if (errorProducts || errorCategories)
    return <div>Failed to load products.</div>;

  return (
    <div className="min-h-screen px-8 pt-[0.1px]">
      <div className="w-full mt-2 rounded-md flex items-center gap-3 mb-4 flex-nowrap">
        <input
          type="text"
          name="search"
          {...register("search")}
          className="flex-1 bg-[#151B23] border border-gray-800 rounded py-1.5 pl-3 placeholder:text-gray-500 outline-none"
          placeholder="Search..."
        />
        <select
          name="categories"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="p-2 rounded outline-none bg-[#151B23] border border-gray-800 text-gray-400"
        >
          <option value="">All</option>
          {categories?.data?.map((category) => {
            return (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            );
          })}
        </select>
        {user?.role === "ADMIN" && (
          <button
            onClick={() => setIsOpen(true)}
            className="bg-[#151B23] border border-gray-800 text-red-700 hover:text-red-600 rounded p-2 font-semibold"
          >
            Delete All
          </button>
        )}
      </div>
      {user?.role === "ADMIN" ? (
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
        {isFetchingNextPage && <Loading />}
      </div>
      <CustomModal
        isOpen={isOpen}
        closeText="No, Close"
        doneText="Yes, I'm sure"
        onClose={() => setIsOpen(false)}
        onDone={handleDeleteAll}
        title="Delete Product"
        icon={(props) => <FiAlertTriangle {...props} />}
      >
        <p>Are you sure, you want to delete all the products?</p>
      </CustomModal>
    </div>
  );
}
