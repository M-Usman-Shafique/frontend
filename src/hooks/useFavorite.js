// src/hooks/useFavorite.js
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchFavorites,
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
} from "../utils/api";
import { useSelector } from "react-redux";
import { toast } from "sonner";

export const useFavorite = () => {
  const queryClient = useQueryClient();
  const user = useSelector((state) => state.user.user);

  const {
    data: favorites = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["favorites"],
    queryFn: fetchFavorites,
    enabled: !!user,
    onError: (err) => {
      console.error("Error fetching favorites:", err);
    },
    onSuccess: (data) => {
      console.log("Fetched favorites successfully:", data);
    },
  });

  const addFavoriteMutation = useMutation({
    mutationFn: addToFavorites,
    onMutate: async (newProduct) => {
      await queryClient.cancelQueries(["favorites"]);
      const previousFavorites = queryClient.getQueryData(["favorites"]);

      queryClient.setQueryData(["favorites"], (old = []) => [
        ...old,
        newProduct,
      ]);

      return { previousFavorites };
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["favorites"], data);
      toast.success("A product is added to favorites.");
    },
    onError: (err, _, context) => {
      queryClient.setQueryData(["favorites"], context.previousFavorites);
      toast.error(`Failed to add product to favorites.`);
      console.error(`Failed to add product to favorites:`, err);
    },
    onSettled: () => {
      queryClient.invalidateQueries(["favorites"]);
    },
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: removeFromFavorites,
    onMutate: async (productId) => {
      await queryClient.cancelQueries(["favorites"]);
      const previousFavorites = queryClient.getQueryData(["favorites"]);

      queryClient.setQueryData(["favorites"], (old = []) =>
        old.filter((fav) => fav._id !== productId)
      );

      return { previousFavorites };
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["favorites"], data);
      toast.success("A product is removed from favorites.");
    },
    onError: (err, _, context) => {
      queryClient.setQueryData(["favorites"], context.previousFavorites);
      toast.error("Failed to remove product from favorites.");
      console.error("Failed to remove product from favorites:", err);
    },
    onSettled: () => {
      queryClient.invalidateQueries(["favorites"]);
    },
  });

  const clearAllFavoritesMutation = useMutation({
    mutationFn: clearFavorites,
    onMutate: async () => {
      await queryClient.cancelQueries(["favorites"]);
      const previousFavorites = queryClient.getQueryData(["favorites"]);

      queryClient.setQueryData(["favorites"], []);

      return { previousFavorites };
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["favorites"], data);
      console.log("Favorites successfully cleared:", data);
      toast.success("All favorites are successfully removed.");
    },
    onError: (err, _, context) => {
      queryClient.setQueryData(["favorites"], context.previousFavorites);
      toast.error("Failed to clear all favorites.");
      console.error("Failed to clear all favorites:", err);
    },
    onSettled: () => {
      queryClient.invalidateQueries(["favorites"]);
    },
  });

  return {
    favorites,
    isLoading,
    error,
    addFavorite: addFavoriteMutation.mutate,
    removeFavorite: removeFavoriteMutation.mutate,
    clearAllFavorites: clearAllFavoritesMutation.mutate,
  };
};
