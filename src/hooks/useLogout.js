// src/app/hooks/useLogout.js
import { useDispatch } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
// import Cookies from "js-cookie";
import { clearUser } from "../redux/slices/userSlice";
import { api } from "@/utils/api";

const logoutUser = async () => {
  const response = await api.post(`/api/auth/logout`);
  return response.data;
};

export const useLogout = () => {
  const dispatch = useDispatch();

  const { mutate } = useMutation({
    mutationFn: logoutUser,
    onSuccess: (data) => {
      // Cookies.set("token", "", { expires: 0 });
      dispatch(clearUser());
      // Cookies.remove("token");
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Error logging out:", error);
      toast.error("Logout failed... Try again!");
    },
  });

  return { logout: mutate };
};
