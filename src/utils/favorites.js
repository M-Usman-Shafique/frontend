// src/utils/favorites.js
export const isFavoriteHelper = (favorites, optimisticFavorites) => {
    const combinedFavorites = new Set([...favorites, ...optimisticFavorites]);
    return (productId) => combinedFavorites.has(productId);
  };
  
  export const handleFavoriteClick = ({
    product,
    user,
    favoriteIds,
    setOptimisticFavorites,
    addFavorite,
    removeFavorite,
    toast,
  }) => {
    if (!user) {
      toast.message("You are not logged in.", {
        description: "Please log in to add favorites.",
      });
      return;
    }
  
    const isFav = favoriteIds.has(product._id);
    if (isFav) {
      setOptimisticFavorites((prev) => {
        const updated = new Set(prev);
        updated.delete(product._id);
        return updated;
      });
      removeFavorite(product._id);
    } else {
      setOptimisticFavorites((prev) => {
        const updated = new Set(prev);
        updated.add(product._id);
        return updated;
      });
      addFavorite(product);
    }
  };
  