// app/components/Editable.js
import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TbPhotoEdit } from "react-icons/tb";
import { IoMdCloseCircle } from "react-icons/io";

const productSchema = z
  .object({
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
    images: z.any(),
    newImages: z.any(),
  })
  .refine(
    (data) => {
      const hasExistingImages = data?.images?.length > 0;
      const hasNewImages = data?.newImages?.length > 0;
      return hasExistingImages || hasNewImages;
    },
    {
      path: ["images"],
      message: "At least one image is required",
    }
  );

export default function EditProduct({ product, onCancel, onUpdate, isUpdating }) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: product.title,
      description: product.description,
      brand: product.brand,
      price: product.price,
      stock: product.stock,
      categoryName: product.categoryName,
      status: product.status,
      images: product.images,
    },
  });

  const watchedImages = watch("images");
  const newImages = watch("newImages") || [];
  const [removedImages, setRemovedImages] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setValue("newImages", [...newImages, ...selectedFiles]);
    e.target.value = "";
  };

  const handleImageRemove = (index) => {
    const removed = watchedImages[index];
    setRemovedImages([
      ...removedImages,
      {
        _id: removed._id,
        public_id: removed.public_id,
        url: removed.url,
      },
    ]);
    const updatedImages = watchedImages.filter((_, i) => i !== index);
    setValue("images", updatedImages);
  };

  const handleNewImageRemove = (index) => {
    const updatedNewImages = newImages.filter((_, i) => i !== index);
    setValue("newImages", updatedNewImages);
  };

  const onSubmit = (data) => {
    onUpdate({
      id: product._id,
      ...data,
      newImages,
      removedImages,
    });
  };

  return (
    <div className="flex-col min-h-screen max-w-full px-10 pt-8">
      <div className="flex items-center gap-1 text-3xl text-gray-300">
        <TbPhotoEdit />
        <h1 className="text-2xl font-bold">Edit Product</h1>
      </div>
      <div className="w-full flex justify-center items-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="product-card flex overflow-hidden bg-transparent w-full"
        >
          {/* Old Images Preview */}
          <div className="old-images-preview flex flex-col gap-2 p-4">
            {watchedImages.map((image, index) => (
              <div
                key={image._id}
                className="existing-images relative w-36 h-36 rounded-lg overflow-hidden cursor-pointer"
              >
                <img
                  src={image.url}
                  alt={`${product.title}-thumbnail-${index + 1}`}
                  className="object-cover w-full h-full"
                />
                <button
                  className="absolute top-0 right-0 text-gray-800 text-[29px] rounded-full"
                  onClick={() => handleImageRemove(index)}
                >
                  <IoMdCloseCircle />
                </button>
              </div>
            ))}
          </div>

          {/* Right section with input fields */}
          <div className="card flex-col w-full py-4 pl-1 pr-4 min-h-full">
            <div className="pairs-container">
              <div className="container-inputs">
                <label htmlFor="title" className="edit-label">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  placeholder="Enter title..."
                  {...register("title")}
                  className="edit-inputs"
                />
                {errors.title && (
                  <p className="text-sm text-red-500">{errors.title.message}</p>
                )}
              </div>
              <div className="container-inputs">
                <label htmlFor="description" className="edit-label">
                  Description
                </label>
                <input
                  type="text"
                  id="description"
                  placeholder="Enter description..."
                  {...register("description")}
                  className="edit-inputs"
                />
                {errors.description && (
                  <p className="text-sm text-red-500">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>
            <div className="pairs-container">
              <div className="container-inputs">
                <label htmlFor="brand" className="edit-label">
                  Brand
                </label>
                <input
                  type="text"
                  id="brand"
                  placeholder="Enter brand name..."
                  {...register("brand")}
                  className="edit-inputs"
                />
                {errors.brand && (
                  <p className="text-sm text-red-500">{errors.brand.message}</p>
                )}
              </div>
              <div className="container-inputs">
                <label htmlFor="category" className="edit-label">
                  Category
                </label>
                <input
                  type="text"
                  id="category"
                  placeholder="Enter category..."
                  {...register("categoryName")}
                  className="edit-inputs"
                />
                {errors.categoryName && (
                  <p className="text-sm text-red-500">
                    {errors.categoryName.message}
                  </p>
                )}
              </div>
            </div>
            <div className="pairs-container">
              <div className="container-inputs">
                <label htmlFor="price" className="edit-label">
                  Price
                </label>
                <input
                  type="number"
                  id="price"
                  step="0.01"
                  placeholder="Enter price..."
                  {...register("price", { valueAsNumber: true })}
                  className="edit-inputs"
                />
                {errors.price && (
                  <p className="text-sm text-red-500">{errors.price.message}</p>
                )}
              </div>
              <div className="container-inputs">
                <label htmlFor="stock" className="edit-label">
                  Stock
                </label>
                <input
                  type="number"
                  id="stock"
                  placeholder="Enter stock..."
                  {...register("stock", { valueAsNumber: true })}
                  className="edit-inputs"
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
            {/* New Images Preview */}
            {newImages.length > 0 && (
              <div className="new-images-preview flex flex-wrap gap-2 mb-4">
                {newImages.map((file, index) => (
                  <div
                    key={index}
                    className="new-images relative w-32 h-32 overflow-hidden rounded-lg"
                  >
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`new-image-preview-${index}`}
                      className="object-cover w-full h-full"
                    />
                    <button
                      type="button"
                      className="absolute top-0 right-0 text-gray-800 text-[27px] rounded-full"
                      onClick={() => handleNewImageRemove(index)}
                    >
                      <IoMdCloseCircle />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-2">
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
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              {errors.images && (
                <p className="text-sm text-red-500">{errors.images.message}</p>
              )}
            </div>

            <div className="flex justify-between items-center gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-[#0D1117] border border-gray-800 text-red-800 hover:text-red-700 font-semibold p-2 text-sm rounded active:opacity-70"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#0D1117] border border-gray-800 text-gray-400 hover:text-gray-300 font-semibold p-2 text-sm rounded active:opacity-70"
              >
                {isUpdating ? "Updating..." : "Done"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
