import { createContext, useContext, useState } from "react";

const FavouritesContext = createContext();

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const toggleFavourite = (recipe) => {
    setFavourites((prev) => {
      const exists = prev.some((item) => item.idMeal === recipe.idMeal);
      if (exists) {
        return prev.filter((item) => item.idMeal !== recipe.idMeal);
      }
      return [...prev, recipe];
    });
  };

  const isFavourite = (id) => {
    return favourites.some((item) => item.idMeal === id);
  };

  return (
    <FavouritesContext.Provider
      value={{ favourites, toggleFavourite, isFavourite }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  return useContext(FavouritesContext);
}