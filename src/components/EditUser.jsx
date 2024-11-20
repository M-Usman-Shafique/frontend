// src/components/EditUser.jsx
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const usernameSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username cannot exceed 20 characters"),
});

export const EditUser = ({ username, onCancel, onUpdate }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(usernameSchema),
    defaultValues: { username },
  });



  const onSubmit = (data) => {
    onUpdate(data.username);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="username-form">
      <div className="form-group">
        <input
          id="username"
          type="text"
          {...register("username")}
          className="bg-transparent outline-none"
        />
        {errors.username && (
          <div className="invalid-feedback">{errors.username.message}</div>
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
