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

const updateAvatar = async (formData) => {
  const response = await api.patch("/api/users/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

const deleteAvatar = async ({ userId }) => {
  const response = await api.delete("/api/users/avatar", {
    data: { userId },
  });
  return response.data;
};

export default function Profile({ user }) {
  const avatarMenuRef = useRef();
  const fileInputRef = useRef(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [previewAvatar, setPreviewAvatar] = useState(
    user?.avatar?.url || "/default.jpg"
  );
  const [isAvatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const [editMode, setEditMode] = useState({
    username: false,
    email: false,
  });
  const { userId, username, email, avatar } = user || {};

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (avatarMenuRef.current && !avatarMenuRef.current.contains(e.target)) {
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
    onSuccess: (res) => toast.success("Email updated successfully"),
    onError: (error) => {
      console.error("Error updating email:", error);
      toast.error("Failed to update email. Try again...");
    },
  });

  const { mutate: mutateAvatar, isLoading: isUpdatingAvatar } = useMutation({
    mutationFn: updateAvatar,
    onSuccess: (data) => toast.success("Avatar updated successfully"),
    onError: (error) => {
      toast.error("Error updating avatar. Please try again.");
      console.error(error);
    },
  });

  const { mutate: mutateDeleteAvatar, isLoading: isDeletingAvatar } =
    useMutation({
      mutationFn: deleteAvatar,
      onSuccess: () => {
        toast.success("Avatar deleted successfully");
        setPreviewAvatar(user?.avatar?.url || "/default.jpg");
      },
      onError: (error) => {
        toast.error("Error deleting avatar. Please try again.");
        console.error(error);
      },
    });

  const toggleEditMode = (field) => {
    setEditMode((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const toggleAvatarMenu = () => {
    setAvatarMenuOpen((prev) => !prev);
  };

  const handleFileInputClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreviewAvatar(objectUrl);
      setAvatarFile(file);
    }
    setAvatarMenuOpen(false);
  };

  const handleCancelAvatar = () => {
    setPreviewAvatar(user?.avatar?.url || "/default.jpg");
    setAvatarFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUpdateUsername = (updatedUsername) => {
    mutateUsername({ userId, newUsername: updatedUsername });
    setEditMode((prev) => ({ ...prev, username: false }));
  };

  const handleUpdateEmail = (updatedEmail) => {
    mutateEmail({ userId, newEmail: updatedEmail });
    setEditMode((prev) => ({ ...prev, email: false }));
  };

  const handleUpdateAvatar = () => {
    if (avatarFile) {
      const formData = new FormData();
      formData.append("avatar", avatarFile);
      formData.append("userId", userId);

      mutateAvatar(formData);
      setAvatarFile(null);
    }
  };

  const handleDeleteAvatar = () => {
    if (userId) {
      mutateDeleteAvatar({ userId });
      setAvatarMenuOpen(false);
    }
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
                // src={avatar && avatar.trim() !== "" ? avatar : "/default.jpg"}
                src={previewAvatar}
                alt={username || "User Avatar"}
                width={200}
                height={200}
                className="object-cover"
              />
            </div>
            {!avatarFile && (
              <FaRegPenToSquare
                onClick={toggleAvatarMenu}
                className="cursor-pointer opacity-0 group-hover:opacity-70"
              />
            )}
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
                  onClick={handleDeleteAvatar}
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
            {avatarFile && (
              <div className="flex gap-2">
                <button
                  onClick={handleCancelAvatar}
                  className="text-xs px-2 py-1 text-gray-200 rounded bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateAvatar}
                  className="text-xs px-2 py-1 text-gray-200 rounded bg-gray-600"
                >
                  Update
                </button>
              </div>
            )}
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
