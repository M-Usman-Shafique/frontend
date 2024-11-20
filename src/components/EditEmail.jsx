import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const emailSchema = z.object({
  email: z.string().trim().email("Invalid email address"),
});

export const EditEmail = ({ email, onCancel, onUpdate }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(emailSchema),
    defaultValues: { email },
  });

  const onSubmit = (data) => {
    onUpdate(data.email);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="bg-transparent outline-none"
        />
        {errors.email && (
          <div className="text-xs text-red-500">{errors.email.message}</div>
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
