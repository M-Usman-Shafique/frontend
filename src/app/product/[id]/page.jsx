// app/product/[id]/page.js
"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import EditProduct from "../../../sections/EditProduct";
import { useCart } from "../../../hooks/useCart";
import { toast } from "sonner";
import { CustomModal } from "../../../components/CustomModal";
import { HiOutlineTrash, HiOutlineShoppingCart } from "react-icons/hi2";
import { FiAlertTriangle } from "react-icons/fi";
import { MdFavoriteBorder } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { api } from "@/utils/api";
import { useSelector } from "react-redux";
import { useFavorite } from "@/hooks/useFavorite";
import { isFavoriteHelper, handleFavoriteClick } from "@/utils/favorites";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import SkeletonCard from "@/components/SkeletonCard";
import { TbFaceIdError } from "react-icons/tb";

const fetchProductById = async (id) => {
  const response = await api.get(`/api/products/${id}`);
  return response.data;
};

const updateProduct = async (updatedProduct) => {
  const formData = new FormData();

  Object.keys(updatedProduct).forEach((key) => {
    if (key === "newImages") {
      updatedProduct.newImages.forEach((file) =>
        formData.append("files", file)
      );
    } else if (key === "removedImages") {
      formData.append(
        "removedImages",
        JSON.stringify(updatedProduct.removedImages)
      );
    } else {
      formData.append(key, updatedProduct[key]);
    }
  });

  return api.put(`/api/products/${updatedProduct.id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

const deleteProduct = async (id) => {
  await api.delete(`/api/products/${id}`);
};

export default function Product() {
  const queryClient = useQueryClient();
  const { handleAddToCart, handleRemoveFromCart, isInCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector((state) => state.user.user);
  const isAdmin = user?.role === "Admin";
  const [editMode, setEditMode] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  useEffect(() => {
    if (!user) {
      setEditMode(false);
    }
  }, [user]);

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
  });

  const { favorites, addFavorite, removeFavorite } = useFavorite();

  const favoriteIds = useMemo(
    () => new Set(favorites.map((fav) => fav._id)),
    [favorites]
  );
  const [optimisticFavorites, setOptimisticFavorites] = useState(new Set());

  const isFavorite = useMemo(
    () => isFavoriteHelper(favoriteIds, optimisticFavorites),
    [favoriteIds, optimisticFavorites]
  );

  const handleFavorite = () =>
    handleFavoriteClick({
      product,
      user,
      favoriteIds,
      setOptimisticFavorites,
      addFavorite,
      removeFavorite,
      toast,
    });

  const { mutate, isLoading: isUpdating } = useMutation({
    mutationFn: updateProduct,
    onSuccess: async (data) => {
      console.log(data);
      await queryClient.invalidateQueries({
        queryKey: ["products"],
        exact: false,
      });
      await queryClient.invalidateQueries({
        queryKey: ["categories"],
        exact: false,
      });
      toast.success("Product updated successfully");
    },
    onError: (error) => {
      console.error("Error updating product:", error);
      toast.error("Failed to update product. Try again...");
    },
  });

  const handleUpdate = (updatedProduct) => {
    mutate(updatedProduct);
    setEditMode(false);
  };

  const { mutate: deleteMutate } = useMutation({
    mutationFn: deleteProduct,
    onSuccess: async (data) => {
      console.log(data);
      await queryClient.invalidateQueries({
        queryKey: ["products"],
        exact: false,
      });
      await queryClient.invalidateQueries({
        queryKey: ["categories"],
        exact: false,
      });
      toast.success("Product deleted successfully");
      router.push("/");
    },
    onError: (error) => {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete. Try again...");
    },
  });

  const handleDelete = () => {
    deleteMutate(id);
  };

  if (isLoading)
    return (
      <div className="min-h-screen ">
        <div className={`flex justify-center ${isAdmin ? "pt-14" : "pt-4"}`}>
          <SkeletonCard />
        </div>
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex flex-col gap-2 items-center justify-center text-gray-500">
        <TbFaceIdError className="text-8xl text-gray-600" />
        Failed to load product
      </div>
    );

  const mainImageUrl = selectedImage || product.images[0]?.url;

  const onChangeImg = (url) => {
    setSelectedImage(url);
  };

  return (
    <div className="min-h-screen ">
      {editMode ? (
        <EditProduct
          product={product}
          onCancel={() => setEditMode(false)}
          onUpdate={handleUpdate}
          isUpdating={isUpdating}
        />
      ) : (
        <div className={`flex justify-center ${isAdmin ? "pt-14" : "pt-4"}`}>
          <div className="product-card flex flex-col md:flex-row rounded-lg shadow-xl overflow-hidden md:bg-white/5 md:border md:border-white/10 max-w-full md:max-w-2xl lg:max-w-3xl w-full">
            {/* Left section */}
            <div className="img-box flex md:flex-col gap-3 md:gap-2 p-4">
              {product?.images?.slice(0, 3).map((image, index) => (
                <div
                  key={image._id}
                  className="w-32 h-32 rounded-lg overflow-hidden cursor-pointer"
                  onClick={() => onChangeImg(image.url)}
                >
                  <img
                    src={image.url}
                    alt={`${product.title}-thumbnail-${index + 1}`}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>

            {/* Right section */}
            <div className="flex-col w-full md:py-4 px-4 md:pl-1 md:pr-4 min-h-full">
              <div className="img-container h-56 md:h-80 mb-3">
                <img
                  src={mainImageUrl}
                  alt={product.title}
                  className="main-img object-cover w-full h-full rounded-lg"
                />
              </div>
              <div className="flex items-center justify-between mt-4">
                <h1 className="text-gray-200 text-xl font-bold">
                  {product.title}
                </h1>
                <p className="text-lg font-semibold">
                  <span className="text-green-500">${product.price}</span>
                </p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-gray-400 text-sm">
                  <span className="font-semibold">Brand:</span> {product.brand}
                </p>
                <p className="text-gray-400 text-sm">
                  <span className="font-semibold">Category:</span>{" "}
                  {product.categoryName}
                </p>
              </div>
              {user?.role === "Admin" ? (
                <div className="flex justify-between items-center gap-1 mt-3">
                  <div
                    className={`flex items-center text-xs md:font-semibold gap-1 px-2 py-1 rounded-full ${
                      product.status === "Hidden"
                        ? "bg-[#8A57E8]"
                        : "bg-indigo-800"
                    }`}
                  >
                    {product.status === "Hidden" ? (
                      <AiOutlineEyeInvisible className="text-lg" />
                    ) : (
                      <AiOutlineEye className="text-lg" />
                    )}
                    <span>{product.status}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditMode(true)}
                      className="p-2 text-lg bg-gray-700/50 rounded-lg group"
                    >
                      <IoSettingsOutline className="opacity-50 group-hover:opacity-70" />
                    </button>
                    <button
                      onClick={() => setIsOpen(true)}
                      className="p-2 text-lg bg-gray-700/50 rounded-lg group"
                    >
                      <HiOutlineTrash className="delete-icon opacity-50 group-hover:opacity-70" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col-reverse md:flex-row w-full items-center justify-between gap-1 md:gap-3 mt-4">
                  <button
                    onClick={handleFavorite}
                    className={`flex flex-1 w-full items-center justify-center gap-1 p-2 rounded-lg md:rounded bg-white/5 border border-white/10 font-semibold ${
                      isFavorite(product._id)
                        ? "text-red-500"
                        : "text-gray-400 hover:text-gray-300"
                    }`}
                  >
                    <MdFavoriteBorder className="text-xl" />
                    {isFavorite(product._id)
                      ? "REMOVE FROM FAVORITES"
                      : "ADD TO FAVORITES"}
                  </button>
                  <button
                    className={`flex flex-1 w-full items-center justify-center rounded-lg md:rounded gap-2 p-2 bg-white/5 border border-white/10 font-semibold 
    ${
      isInCart(product._id)
        ? "text-red-600 hover:text-red-500"
        : "text-gray-400 hover:text-gray-300"
    }
  `}
                    onClick={() => {
                      if (isInCart(product._id)) {
                        handleRemoveFromCart(product._id, product.title);
                      } else {
                        handleAddToCart(product);
                      }
                    }}
                  >
                    {isInCart(product._id) ? (
                      <>REMOVE FROM CART</>
                    ) : (
                      <>
                        <HiOutlineShoppingCart className="text-xl" /> ADD TO
                        CART
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <CustomModal
        isOpen={isOpen}
        closeText="No, Close"
        doneText="Yes, I'm sure"
        onClose={() => setIsOpen(false)}
        onDone={handleDelete}
        title="Delete Product"
        icon={(props) => <FiAlertTriangle {...props} />}
      >
        <p>Are you sure, you want to delete this product?</p>
      </CustomModal>
    </div>
  );
}
