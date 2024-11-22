// src/utils/api.js
import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_DOMAIN,
  withCredentials: true,
});

export const fetchFavorites = async () => {
  const { data } = await api.get("/api/users/favorites");
  return data.favorites;
};

export const addToFavorites = async (productId) => {
  const { data } = await api.post("/api/users/favorites", { productId });
  return data.favorites;
};

export const removeFromFavorites = async (productId) => {
  const { data } = await api.delete(`/api/users/favorites/${productId}`);
  return data.favorites;
};

export const clearFavorites = async () => {
  const { data } = await api.delete("/api/users/favorites");
  return data.favorites;
};
