// src/sections/profile
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { EditUsername } from "@/sections/EditUsername";
import { EditEmail } from "@/sections/EditEmail";
import EditAvatar from "@/sections/EditAvatar";
import { FaRegPenToSquare } from "react-icons/fa6";
import { api } from "@/utils/api";
import { toast } from "sonner";
import { setUsername, setEmail } from "@/redux/slices/userSlice";
import { useDispatch } from "react-redux";

const updateUsername = async ({ userId, newUsername }) => {
  const response = await api.patch(`/api/users/username`, {
    userId,
    newUsername,
  });
  return response.data;
};

const updateEmail = async ({ userId, newEmail }) => {
  const response = await api.patch(`/api/users/email`, {
    userId,
    newEmail,
  });
  return response.data;
};

export default function Profile({ userId, username, email, avatar, role }) {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState({
    username: false,
    email: false,
  });

  const { mutate: mutateUsername, isPending: isUpdatingUser } = useMutation({
    mutationFn: updateUsername,
    onSuccess: (res) => {
      dispatch(setUsername({ username: res?.user?.username }));
      toast.success("Username updated successfully");
    },
    onError: (error) => {
      console.error("Error updating username:", error);
      toast.error("Failed to update username. Try again...");
    },
  });

  const { mutate: mutateEmail, isPending: isUpdatingEmail } = useMutation({
    mutationFn: updateEmail,
    onSuccess: (res) => {
      dispatch(setEmail({ email: res?.user?.email }));
      toast.success("Email updated successfully");
    },
    onError: (error) => {
      console.error("Error updating email:", error);
      toast.error("Failed to update email. Try again...");
    },
  });

  const toggleEditMode = (field) => {
    setEditMode((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleUpdateUsername = (updatedUsername) => {
    mutateUsername({ userId, newUsername: updatedUsername });
    setEditMode((prev) => ({ ...prev, username: false }));
  };

  const handleUpdateEmail = (updatedEmail) => {
    mutateEmail({ userId, newEmail: updatedEmail });
    setEditMode((prev) => ({ ...prev, email: false }));
  };

  return (
    <div className="col-span-2 lg:col-span-1 space-y-4">
      <div className="backdrop-blur-md bg-white/10 rounded-lg border border-white/20 p-4">
        <h2 className="text-lg font-semibold text-white mb-4">
          {role === "Customer" ? "Customer Information" : "Admin Information"}
        </h2>
        <div className="space-y-4">
          <EditAvatar
            userId={userId}
            username={username}
            currentAvatar={avatar?.url}
          />
          <div className="border-t border-white/10 py-2">
            <div className="text-sm text-gray-400">ID</div>
            <div className="text-white text-sm">#{userId}</div>
          </div>
          <div className="flex items-center justify-between group border-t border-white/10 py-2">
            <div>
              <div className="text-sm text-gray-400">Name</div>
              {editMode.username ? (
                <EditUsername
                  onCancel={() => toggleEditMode("username")}
                  username={username}
                  onUpdate={handleUpdateUsername}
                />
              ) : (
                <div className="text-white">{username}</div>
              )}
            </div>
            <FaRegPenToSquare
              onClick={() => toggleEditMode("username")}
              className="cursor-pointer opacity-0 group-hover:opacity-70"
            />
          </div>
          <div className="flex items-center justify-between group border-t border-white/10 py-2">
            <div>
              <div className="text-sm text-gray-400">Email</div>
              {editMode.email ? (
                <EditEmail
                  onCancel={() => toggleEditMode("email")}
                  email={email}
                  onUpdate={handleUpdateEmail}
                />
              ) : (
                <div className="text-white">{email}</div>
              )}
            </div>
            <FaRegPenToSquare
              onClick={() => toggleEditMode("email")}
              className="cursor-pointer opacity-0 group-hover:opacity-70"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
