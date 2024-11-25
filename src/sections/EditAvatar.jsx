// src/components/Avatar.js
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { FaRegPenToSquare } from "react-icons/fa6";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/utils/api";
import { useDispatch } from "react-redux";
import { setAvatar } from "@/redux/slices/userSlice";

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

export default function EditAvatar({ userId, username, currentAvatar }) {
  const dispatch = useDispatch();
  const avatarMenuRef = useRef();
  const fileInputRef = useRef(null);
  const [isAvatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [previewAvatar, setPreviewAvatar] = useState(
    currentAvatar || "/user.jpg"
  );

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

  const { mutate: mutateAvatar, isLoading: isUpdatingAvatar } = useMutation({
    mutationFn: updateAvatar,
    onSuccess: (res) => {
      const newAvatarUrl = res?.user?.avatar.url;
      if (newAvatarUrl) {
        dispatch(setAvatar({ avatar: newAvatarUrl }));
        toast.success("Avatar updated successfully");
      } else {
        toast.error("Avatar URL not found. Please try again.");
      }
    },
    onError: (error) => {
      toast.error("Error updating avatar. Please try again.");
      console.error(error);
    },
  });

  const { mutate: mutateDeleteAvatar, isLoading: isDeletingAvatar } =
    useMutation({
      mutationFn: deleteAvatar,
      onSuccess: (res) => {
        setPreviewAvatar("/user.jpg");
        dispatch(setAvatar({ avatar: res?.user?.avatar.url }));
        toast.success("Avatar deleted successfully");
      },
      onError: (error) => {
        toast.error("Error deleting avatar. Please try again.");
        console.error(error);
      },
    });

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
    setPreviewAvatar(currentAvatar || "/user.jpg");
    setAvatarFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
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
    <div className="flex items-center justify-between group relative">
      <div className="avatar w-10 h-10 rounded-full overflow-hidden">
        <Image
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
          {currentAvatar !== "/user.jpg" && (
            <button
              onClick={handleDeleteAvatar}
              className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-600/80"
            >
              Delete Photo
            </button>
          )}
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
  );
}
