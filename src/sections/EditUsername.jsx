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

export const EditUsername = ({ username, onCancel, onUpdate }) => {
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
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input
          id="username"
          type="text"
          {...register("username")}
          className="bg-transparent outline-none"
        />
        {errors.username && (
          <div className="text-xs text-red-500">{errors.username.message}</div>
        )}
      </div>
      <div className="flex gap-1 mt-2">
        <button
          type="button"
          onClick={onCancel}
          className="text-xs bg-white/10 px-2 py-1 rounded"
        >
          Cancel
        </button>
        <button type="submit" className="text-xs bg-white/10 px-2 py-1 rounded">
          Update
        </button>
      </div>
    </form>
  );
};
