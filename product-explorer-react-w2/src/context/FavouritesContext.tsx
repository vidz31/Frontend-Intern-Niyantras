import { createContext, useContext, useCallback, useMemo } from "react";
import type { ReactNode } from "react";
import type { FavouritesContextType } from "../types";
import useLocalStorage from "../hooks/useLocalStorage";

const FavouritesContext = createContext<FavouritesContextType | undefined>(
  undefined,
);

interface FavouritesProviderProps {
  children: ReactNode;
}

export const FavouritesProvider = ({ children }: FavouritesProviderProps) => {
  const [favouriteIds, setFavouriteIds] = useLocalStorage<number[]>(
    "favourite-product",
    [],
  );

  const toggleFavourite = useCallback((id: number) => {
    setFavouriteIds((previousIds) => {
      if (previousIds.includes(id)) {
        return previousIds.filter((productId) => productId !== id);
      }

      return [...previousIds, id];
    });
  }, []);

  const contextValue = useMemo(() => {
    return { favouriteIds, toggleFavourite };
  }, [favouriteIds, toggleFavourite]);

  return (
    <FavouritesContext.Provider value={contextValue}>
      {" "}
      {children}{" "}
    </FavouritesContext.Provider>
  );
};

export const useFavourites = () => {
  const context = useContext(FavouritesContext);

  if (context === undefined) {
    throw new Error("Error of context undefined");
  }

  return context;
};
