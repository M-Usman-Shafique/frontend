// app/addProduct/page.jsx
"use client";
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { MdOutlineLibraryAdd } from "react-icons/md";
import { IoMdCloseCircle } from "react-icons/io";
import { TfiPlus } from "react-icons/tfi";
import { toast } from "sonner";
import { api } from "@/utils/api";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { ImSpinner3 } from "react-icons/im";

const productSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().min(1, "Description is required"),
  brand: z.string().trim().min(1, "Brand name is required"),
  price: z
    .number({
      required_error: "Price is required",
      invalid_type_error: "Price is required",
    })
    .nonnegative(),
  stock: z
    .number({
      required_error: "Stock is required",
      invalid_type_error: "Stock is required",
    })
    .nonnegative(),
  categoryName: z.string().trim().min(1, "Category is required"),
  status: z.enum(["Visible", "Hidden"], {
    required_error: "Status is required",
    invalid_type_error: "Status is required",
  }),
  images: z.any().refine((files) => files && files.length > 0, {
    message: "At least one image is required",
  }),
});

const addProduct = (formData) => {
  return api.post(`/api/products`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export default function AddProduct() {
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();
  const [loading, setLoading] = useState(true);
  const {
    register,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(productSchema),
  });

  const watchedFiles = watch("images");

  useEffect(() => {
    if (!isAdmin) {
      redirect("/");
    } else {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  const handleImageRemove = (index) => {
    const files = Array.from(watch("images"));
    files.splice(index, 1);
    const newFileList = new DataTransfer();

    files.forEach((file) => newFileList.items.add(file));

    setValue("images", newFileList.files);
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const existingFiles = Array.from(watch("images") || []);

    const dataTransfer = new DataTransfer();
    [...existingFiles, ...selectedFiles].forEach((file) =>
      dataTransfer.items.add(file)
    );

    setValue("images", dataTransfer.files);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: addProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["products"],
        exact: false,
      });
      await queryClient.invalidateQueries({
        queryKey: ["categories"],
        exact: false,
      });
      toast.success("Product added successfully");
    },
    onError: (error) => {
      console.error("Error adding product:", error);
      toast.error("Failed to add product. Try again...");
    },
  });

  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description || "");
    formData.append("brand", data.brand);
    formData.append("price", parseFloat(data.price).toString());
    formData.append("stock", data.stock.toString());
    formData.append("categoryName", data.categoryName);
    formData.append("status", data.status);
    Array.from(data.images).forEach((file) => {
      formData.append("files", file);
    });

    mutate(formData);
  };

  if (loading) return null;

  return (
    <div className="min-h-screen mx-4 md:mx-10 pt-4 pb-24 md:py-8">
      <form onSubmit={handleSubmit(onSubmit)} className="flex-col">
        <div className="flex gap-2 text-gray-300 mb-4 mt-2">
          <MdOutlineLibraryAdd className="text-3xl" />
          <h1 className="text-2xl font-bold">Add New Product</h1>
        </div>
        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
          <div className="flex-1">
            <label htmlFor="title" className="create-labels">
              Title
            </label>
            <input
              type="text"
              id="title"
              {...register("title")}
              className="create-inputs"
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div className="flex-1">
            <label htmlFor="description" className="create-labels">
              Description
            </label>
            <input
              id="description"
              {...register("description")}
              className="create-inputs"
            />
            {errors.description && (
              <p className="text-sm text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
          <div className="flex-1">
            <label htmlFor="brand" className="create-labels">
              Brand
            </label>
            <input
              type="text"
              id="brand"
              {...register("brand")}
              className="create-inputs"
            />
            {errors.brand && (
              <p className="text-sm text-red-500">{errors.brand.message}</p>
            )}
          </div>
          <div className="flex-1">
            <label htmlFor="category" className="create-labels">
              Category
            </label>
            <input
              type="text"
              id="category"
              {...register("categoryName")}
              className="create-inputs"
            />
            {errors.categoryName && (
              <p className="text-sm text-red-500">
                {errors.categoryName.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
          <div className="flex-1">
            <label htmlFor="price" className="create-labels">
              Price
            </label>
            <input
              type="number"
              id="price"
              step="0.01"
              {...register("price", { valueAsNumber: true })}
              className="create-inputs"
            />
            {errors.price && (
              <p className="text-sm text-red-500">{errors.price.message}</p>
            )}
          </div>

          <div className="flex-1">
            <label htmlFor="stock" className="create-labels">
              Stock
            </label>
            <input
              type="number"
              id="stock"
              {...register("stock", { valueAsNumber: true })}
              className="create-inputs"
            />
            {errors.stock && (
              <p className="text-sm text-red-500">{errors.stock.message}</p>
            )}
          </div>
        </div>
        <div className="mb-3">
          <label className="create-labels">Status</label>
          <div className="radio-buttons-container">
            <div className="radio-button">
              <input
                {...register("status")}
                value="Visible"
                id="radio2"
                className="radio-button__input"
                type="radio"
              />
              <label htmlFor="radio2" className="radio-button__label">
                <span className="radio-button__custom"></span>
                Visible
              </label>
            </div>

            <div className="radio-button">
              <input
                {...register("status")}
                value="Hidden"
                id="radio1"
                className="radio-button__input"
                type="radio"
              />
              <label htmlFor="radio1" className="radio-button__label">
                <span className="radio-button__custom"></span>
                Hidden
              </label>
            </div>
          </div>

          {errors.status && (
            <p className="text-sm text-red-500">{errors.status.message}</p>
          )}
        </div>

        {/* Image Preview */}
        {watchedFiles?.length > 0 && (
          <div className="images-preview flex flex-wrap gap-2 mb-3">
            {Array.from(watchedFiles).map((file, index) => (
              <div
                key={index}
                className="relative w-36 h-36 overflow-hidden rounded-lg"
              >
                <img
                  src={URL.createObjectURL(file)}
                  alt={`image-preview-${index}`}
                  className="object-cover w-full h-full"
                />
                <button
                  type="button"
                  className="absolute top-0 right-0 text-gray-800 text-3xl rounded-full"
                  onClick={() => handleImageRemove(index)}
                >
                  <IoMdCloseCircle />
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="mb-3">
          <label
            htmlFor="file"
            className="flex flex-col items-center justify-center bg-[#0D1117] border border-gray-800 rounded-lg cursor-pointer"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Image
                src="/upload.svg"
                alt="upload"
                width={80}
                height={80}
                className="w-auto h-auto"
              />
              <p className="mt-3 mb-2 text-sm font-semibold text-gray-500">
                <span>Click to upload</span> or <span>Drag & drop</span>
              </p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG, GIF</p>
            </div>
            <input
              type="file"
              id="file"
              multiple
              {...register("images")}
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          {errors.images && (
            <p className="text-sm text-red-500">{errors.images.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="flex w-full md:w-auto items-center justify-center md:justify-start gap-2 py-2 px-4 text-gray-400 font-semibold rounded-md bg-[#0D1117] border border-gray-800 hover:opacity-90 active:opacity-70"
        >
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <ImSpinner3 className="animate-spin text-lg" />
              Adding...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <TfiPlus className="text-xl" />
              Add Product
            </span>
          )}
        </button>
      </form>
    </div>
  );
}
