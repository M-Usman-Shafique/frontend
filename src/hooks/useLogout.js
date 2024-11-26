// src/app/hooks/useLogout.js
import { useDispatch } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { clearUser } from "../redux/slices/userSlice";
import { api } from "@/utils/api";
import Cookies from "js-cookie";

const logoutUser = async () => {
  const response = await api.post(`/api/auth/logout`);
  return response.data;
};

export const useLogout = () => {
  const dispatch = useDispatch();

  const { mutate } = useMutation({
    mutationFn: logoutUser,
    onSuccess: (data) => {
      dispatch(clearUser());
      if (process.env.NODE_ENV === "development") {
        Cookies.set("token", "", { expires: 0 });
        Cookies.remove("token");
      }
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Error logging out:", error);
      toast.error("Logout failed... Try again!");
    },
  });

  return { logout: mutate };
};
