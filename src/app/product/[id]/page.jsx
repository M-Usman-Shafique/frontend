// app/product/[id]/page.js
"use client";
import { useSelector } from "react-redux";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Editable from "../../../sections/Editable";
import { useCart } from "../../../hooks/useCart";
import { IoSettingsOutline } from "react-icons/io5";
import { HiOutlineTrash } from "react-icons/hi2";
import { toast } from "sonner";
import { CustomModal } from "../../../components/CustomModal";
import { IoCartSharp } from "react-icons/io5";
import { FiAlertTriangle } from "react-icons/fi";

const domain = process.env.NEXT_PUBLIC_API_DOMAIN;

const fetchProductById = async (id) => {
  const response = await axios.get(`${domain}/api/products/${id}`);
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

  return axios.put(`${domain}/api/products/${updatedProduct.id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    withCredentials: true,
  });
};

const deleteProduct = async (id) => {
  await axios.delete(`${domain}/api/products/${id}`, {
    withCredentials: true,
  });
};

export default function Product() {
  const { handleAddToCart, handleRemoveFromCart, isInCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector((state) => state.user.user);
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

  const { mutate, isLoading: isUpdating } = useMutation({
    mutationFn: updateProduct,
    onSuccess: (res) => {
      toast.success("Product updated successfully");
    },
    onError: (error) => {
      console.error("Error updating product:", error);
      toast.error("Failed to update. Try again...");
    },
  });

  const handleUpdate = (updatedProduct) => {
    mutate(updatedProduct);
    setEditMode(false);
  };

  const { mutate: deleteMutate } = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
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
    setIsOpen(false);
  };

  if (isLoading) return <div>Loading product details...</div>;
  if (error) return <div>Error loading product details.</div>;

  const mainImageUrl = selectedImage || product.images[0]?.url;

  const onChangeImg = (url) => {
    setSelectedImage(url);
  };

  return (
    <div className="min-h-screen">
      {editMode ? (
        <Editable
          product={product}
          onCancel={() => setEditMode(false)}
          onUpdate={handleUpdate}
          isUpdating={isUpdating}
        />
      ) : (
        <div className="flex justify-center">
          <div className="product-card flex rounded-lg shadow-xl overflow-hidden bg-[#0D1117] border border-gray-800 max-w-2xl w-full">
            {/* Left section */}
            <div className="img-box flex flex-col gap-2 p-4">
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
            <div className="card flex-col w-full py-4 pl-1 pr-4 min-h-full">
              <div className="img-container h-80 mb-3">
                <img
                  src={mainImageUrl}
                  alt={product.title}
                  className="main-img object-cover w-full h-full rounded-lg"
                />
              </div>
              <div className="flex items-center justify-between">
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
                {/* <p className="text-gray-400 text-sm">{product.description}</p> */}
                <p className="text-gray-400 text-sm">
                  <span className="font-semibold">Category:</span>{" "}
                  {product.categoryName}
                </p>
              </div>
              {user?.role === "ADMIN" ? (
                <div className="flex justify-end items-center gap-1 mt-3">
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
              ) : (
                <div className="w-full mt-3">
                  {isInCart(product._id) ? (
                    <button
                      className="flex text-sm font-semibold items-center justify-center rounded gap-2 p-2 bg-[#262C36] border border-gray-700 text-red-600 hover:text-red-500"
                      onClick={() =>
                        handleRemoveFromCart(product._id, product.title)
                      }
                    >
                      REMOVE FROM CART
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex text-sm font-semibold items-center justify-center rounded gap-1 p-2 bg-[#262C36] border border-gray-700 text-gray-400 hover:text-gray-300"
                    >
                      <IoCartSharp className="text-xl" /> ADD TO CART
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* <CustomModal
        show={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        title="Are you sure you want to delete this product?"
        confirmText="Yes, I'm sure"
        cancelText="No, Cancel"
      /> */}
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
