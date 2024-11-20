// src/sections/profile
import Image from "next/image";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { EditUser } from "@/components/EditUser";
import { FaRegPenToSquare } from "react-icons/fa6";
import { api } from "@/utils.js/api";

const updateUsername = async ({ userId, newUsername }) => {
  const response = await api.patch(`/api/users/username`, {
    userId,
    newUsername,
  });
  return response.data;
};

export default function Profile({ user }) {
  const [editMode, setEditMode] = useState(false);
  const { userId, username, email, avatar } = user || {};

  const { mutate, isLoading: isUpdatingUser } = useMutation({
    mutationFn: updateUsername,
    onSuccess: (res) => {
      toast.success("Username updated successfully");
    },
    onError: (error) => {
      console.error("Error updating username:", error);
      toast.error("Failed to update username. Try again...");
    },
  });

  const handleUpdateUsername = (updatedUsername) => {
    mutate({ userId, newUsername: updatedUsername });
    setEditMode(false);
  };

  return (
    <div className="col-span-1 space-y-4">
      <div className="backdrop-blur-md bg-white/10 rounded-lg border border-white/20 p-4">
        <h2 className="text-lg font-semibold text-white mb-4">
          Customer Information
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between group">
            <div className="relative avatar w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={avatar && avatar?.trim() !== "" ? avatar : "/default.jpg"}
                alt={username || "User Avatar"}
                width={200}
                height={200}
                className="object-cover"
              />
            </div>
            <FaRegPenToSquare className="cursor-pointer opacity-0 group-hover:opacity-70" />
          </div>
          <div className="border-t border-white/10 py-2">
            <div className="text-sm text-gray-400">ID</div>
            <div className="text-white text-sm">#{userId}</div>
          </div>
          <div className="flex items-center justify-between group border-t border-white/10 py-2">
            <div>
              <div className="text-sm text-gray-400">Name</div>
              {editMode ? (
                <EditUser
                  onCancel={() => setEditMode(false)}
                  username={username}
                  onUpdate={handleUpdateUsername}
                />
              ) : (
                <div className="text-white">{username}</div>
              )}
            </div>
            <FaRegPenToSquare
              onClick={() => setEditMode(true)}
              className="cursor-pointer opacity-0 group-hover:opacity-70"
            />
          </div>
          <div className="flex items-center justify-between group border-t border-white/10 py-2">
            <div>
              <div className="text-sm text-gray-400">Email</div>
              <div className="text-white">{email}</div>
            </div>
            <FaRegPenToSquare className="cursor-pointer opacity-0 group-hover:opacity-70" />
          </div>
        </div>
      </div>
    </div>
  );
}
