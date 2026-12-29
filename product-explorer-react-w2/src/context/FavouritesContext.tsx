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

//Favourite state variables using the custom hook useLocalStorage
export const FavouritesProvider = ({ children }: FavouritesProviderProps) => {
  const [favouriteIds, setFavouriteIds] = useLocalStorage<number[]>(
    "favourite-product",
    [],
  );

  // Recently viewed products state uing the custom hook useLocalStorage
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage<number[]>(
    "recently-viewed",
    [],
  );

  // Function to add or remove the favourites
  const toggleFavourite = useCallback(
    (id: number) => {
      setFavouriteIds((previousIds) => {
        if (previousIds.includes(id)) {
          return previousIds.filter((productId) => productId !== id);
        }

        return [...previousIds, id];
      });
    },
    [setFavouriteIds],
  );

  //Add product to recently viewed
  const addRecentlyViewed = useCallback(
    (id: number) => {
      setRecentlyViewed((previousIds) => [
        id,
        ...previousIds.filter((productId) => productId !== id),
      ]);
    },
    [setRecentlyViewed],
  );

  //Undo the recently viewed product
  const undoLastViewed = useCallback(() => {
    setRecentlyViewed((previousIds) => previousIds.slice(1));
  }, [setRecentlyViewed]);

  //Shared context value
  const contextValue = useMemo(
    () => ({
      favouriteIds,
      toggleFavourite,
      recentlyViewed,
      addRecentlyViewed,
      undoLastViewed,
    }),
    [
      favouriteIds,
      toggleFavourite,
      recentlyViewed,
      addRecentlyViewed,
      undoLastViewed,
    ],
  );

  return (
    // Makes the shared Context state available to all child components of the application
    <FavouritesContext.Provider value={contextValue}>
      {children}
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

//useCallback - keeps togglefavourite function reference stable between the renders and remembers the function's reference rather than creating it on every render

//useMemo - avoids creating new contextValue object on every render, when its dependencies have not changed.
