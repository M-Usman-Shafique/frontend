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
    <form onSubmit={handleSubmit(onSubmit)} className="avatar-form">
      <div className="form-group">
        <label htmlFor="avatar">Avatar</label>
        {avatar && (
          <img src={avatar} alt="Current Avatar" className="avatar-preview" />
        )}
        <input
          id="avatar"
          type="file"
          {...register("avatar")}
          accept="image/*"
          onChange={handleFileChange}
          className={`form-control ${errors.avatar ? "is-invalid" : ""}`}
        />
        {errors.avatar && (
          <div className="invalid-feedback">{errors.avatar.message}</div>
        )}
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Update
        </button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
};
