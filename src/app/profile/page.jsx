// src/app/profile/page.jsx
"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../../redux/slices/userSlice";
import { useRouter } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";
import { domain } from "../page";

export default function Profile() {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  const handleLogout = async () => {
    try {
      const res = await axios.post(`${domain}/api/auth/logout`);

      if (res.status === 200) {
        dispatch(clearUser());
        // Cookies.set("token", "", { expires: 0 });
        Cookies.remove("token");
        console.log(res.data.message);
        router.push("/");
      } else {
        console.warn("Logout failed.");
      }
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  if (!user) return null;

  return (
    <div>
      <h1>{user?.username}'s Profile</h1>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
