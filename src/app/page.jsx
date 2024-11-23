// app/page.jsx
"use client";
import { useEffect, useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

const fetchProducts = async (pageNumber, categoryId, isAdmin) => {
  const url = categoryId
    ? isAdmin
      ? `/api/category/admin-search?categoryId=${categoryId}`
      : `/api/category/public-search?categoryId=${categoryId}`
    : isAdmin
    ? `/api/products?_limit=8&_page=${pageNumber}`
    : `/api/products/visibleProducts?_limit=8&_page=${pageNumber}`;

  const response = await api.get(url);
  return response.data;
};

const fetchCategories = (isAdmin) =>
  isAdmin ? api.get(`/api/category`) : api.get(`/api/category/public`);

const deleteAll = async () => {
  await api.delete(`/api/products`);
};

export default function Home() {
  const [pageNumber, setPageNumber] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector((state) => state.user.user);
  const { handleAddToCart, handleRemoveFromCart, isInCart } = useCart();
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const queryClient = useQueryClient();
  const { register, watch } = useForm();
  const searchQuery = watch("search");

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
  } = useQuery({
    queryKey: ["products", pageNumber, selectedCategory, user?.role],
    queryFn: () =>
      fetchProducts(pageNumber, selectedCategory, user?.role === "ADMIN"),
    placeholderData: keepPreviousData,
  });

  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: errorCategories,
  } = useQuery({
    queryKey: ["categories", user?.role],
    queryFn: () => fetchCategories(user?.role === "ADMIN"),
  });

  const filteredProducts = products?.products?.filter((product) => {
    const matchesSearch = debouncedSearchQuery
      ? product.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      : true;
    return matchesSearch;
  });

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    queryClient.invalidateQueries(["products", e.target.value, user?.role]);
  };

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
          onChange={handleCategoryChange}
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
      <div className="flex justify-center gap-5">
        <button
          onClick={() => setPageNumber((page) => page - 1)}
          disabled={pageNumber === 1}
          className="bg-gray-300 p-2 rounded"
        >
          Prev
        </button>
        <button
          onClick={() => setPageNumber((page) => page + 1)}
          disabled={pageNumber === 4}
          className="bg-gray-300 p-2 rounded"
        >
          Next
        </button>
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
