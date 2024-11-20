// src/sections/profile
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { EditUser } from "@/components/EditUser";
import { FaRegPenToSquare } from "react-icons/fa6";
import { api } from "@/utils.js/api";
import { toast } from "sonner";
import { EditEmail } from "@/components/EditEmail";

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

export default function Profile({ user }) {
  const avatarMenuRef = useRef();
  const fileInputRef = useRef(null);
  const [isAvatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const [editMode, setEditMode] = useState({
    username: false,
    email: false,
  });
  const { userId, username, email, avatar } = user || {};

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        avatarMenuRef.current &&
        !avatarMenuRef.current.contains(event.target)
      ) {
        setAvatarMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const { mutate: mutateUsername, isLoading: isUpdatingUser } = useMutation({
    mutationFn: updateUsername,
    onSuccess: (res) => toast.success("Username updated successfully"),
    onError: (error) => {
      console.error("Error updating username:", error);
      toast.error("Failed to update username. Try again...");
    },
  });

  const { mutate: mutateEmail, isLoading: isUpdatingEmail } = useMutation({
    mutationFn: updateEmail,
    onSuccess: (res) => {
      toast.success("Email updated successfully");
    },
    onError: (error) => {
      console.error("Error updating email:", error);
      toast.error("Failed to update email. Try again...");
    },
  });

  const handleUpdateUsername = (updatedUsername) => {
    mutateUsername({ userId, newUsername: updatedUsername });
    setEditMode((prev) => ({ ...prev, username: false }));
  };

  const handleUpdateEmail = (updatedEmail) => {
    mutateEmail({ userId, newEmail: updatedEmail });
    setEditMode((prev) => ({ ...prev, email: false }));
  };

  const handleFileInputClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log("Selected file:", file);
    }
  };

  const toggleEditMode = (field) => {
    setEditMode((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const toggleAvatarMenu = () => {
    setAvatarMenuOpen((prev) => !prev);
  };

  return (
    <div className="col-span-1 space-y-4">
      <div className="backdrop-blur-md bg-white/10 rounded-lg border border-white/20 p-4">
        <h2 className="text-lg font-semibold text-white mb-4">
          Customer Information
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between group relative">
            <div className="avatar w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={avatar && avatar.trim() !== "" ? avatar : "/default.jpg"}
                alt={username || "User Avatar"}
                width={200}
                height={200}
                className="object-cover"
              />
            </div>
            <FaRegPenToSquare
              onClick={toggleAvatarMenu}
              className="cursor-pointer opacity-0 group-hover:opacity-70"
            />
            {isAvatarMenuOpen && (
              <div
                ref={avatarMenuRef}
                className="absolute top-8 right-0 w-32 bg-gray-700/95 backdrop-blur-3xl border border-gray-500/70 rounded-md shadow-lg z-10"
              >
                <button
                  onClick={handleFileInputClick}
                  className="w-full px-4 py-2 text-left text-sm border-b border-gray-600/80 hover:bg-gray-600/80 text-gray-300 hover:text-gray-200"
                >
                  Select Photo
                </button>
                <button
                  onClick={() => {
                    setAvatarMenuOpen(false);
                    console.log("Delete Photo clicked");
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-600/80"
                >
                  Delete Photo
                </button>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>

          <div className="border-t border-white/10 py-2">
            <div className="text-sm text-gray-400">ID</div>
            <div className="text-white text-sm">#{userId}</div>
          </div>
          <div className="flex items-center justify-between group border-t border-white/10 py-2">
            <div>
              <div className="text-sm text-gray-400">Name</div>
              {editMode.username ? (
                <EditUser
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
