// src/hooks/useFavorite.js
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchFavorites,
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
} from "../utils/api";

export const useFavorite = () => {
  const queryClient = useQueryClient();

  const {
    data: favorites = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["favorites"],
    queryFn: fetchFavorites,
    // enabled: !!queryClient.getQueryData(["user"]),
    onError: (err) => {
      console.error("Error fetching favorites:", err);
    },
    onSuccess: (data) => {
      console.log("Fetched favorites successfully:", data);
    },
  });

  const addFavoriteMutation = useMutation({
    mutationFn: addToFavorites,
    onMutate: async (newProductId) => {
      await queryClient.cancelQueries(["favorites"]);
      const previousFavorites = queryClient.getQueryData(["favorites"]);

      queryClient.setQueryData(["favorites"], (old = []) => [
        ...old,
        newProductId,
      ]);

      return { previousFavorites };
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["favorites"], data);
      console.log("Favorites successfully updated after adding:", data);
    },
    onError: (err, _, context) => {
      queryClient.setQueryData(["favorites"], context.previousFavorites);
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
        old.filter((id) => id !== productId)
      );

      return { previousFavorites };
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["favorites"], data);
      console.log("Favorites successfully updated after removal:", data);
    },
    onError: (err, _, context) => {
      queryClient.setQueryData(["favorites"], context.previousFavorites);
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
    },
    onError: (err, _, context) => {
      queryClient.setQueryData(["favorites"], context.previousFavorites);
      console.error("Failed to clear all favorites:", err);
    },
    onSettled: (_data, err, _variables, _context) => {
      if (err) {
        console.error("Error clearing favorites:", err);
      } else {
        console.log("Favorites cleared successfully and cache synced.");
      }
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
