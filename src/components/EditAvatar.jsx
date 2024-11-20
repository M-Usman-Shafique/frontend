import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const avatarSchema = z.object({
  avatar: z
    .any()
    .refine(
      (file) => file && file.type.startsWith("image/"),
      "Please upload a valid image file"
    ),
});

export const EditAvatar = ({ avatar, onCancel, onUpdate }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(avatarSchema),
    defaultValues: { avatar: avatar },
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setValue("avatar", file);
    }
  };

  const onSubmit = async (data) => {
    onUpdate(data.avatar);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input
          id="avatar"
          type="file"
          {...register("avatar")}
          accept="image/*"
          onChange={handleFileChange}
        />
        {errors.avatar && (
          <div className="text-xs text-red-500">{errors.avatar.message}</div>
        )}
      </div>
      <div className="flex gap-1 mt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 text-xs bg-white/10 p-0.5 rounded-lg"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 text-xs bg-white/10 p-0.5 rounded-lg"
        >
          Update
        </button>
      </div>
    </form>
  );
};
