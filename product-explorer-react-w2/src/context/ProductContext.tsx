import { createContext, useCallback, useMemo } from "react";
import type { ReactNode } from "react";
import type { ProductContextType } from "../types";
import useLocalStorage from "../hooks/useLocalStorage";

export const ProductContext = createContext<ProductContextType | undefined>(
  undefined,
);

interface ProductProviderProps {
  children: ReactNode;
}

//Provider component
export const ProductProvider = ({ children }: ProductProviderProps) => {
  //Favourite product state using the custom hook useLocalStorage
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

  // Add product to recently viewed
  const addRecentlyViewed = useCallback(
    (id: number) => {
      setRecentlyViewed((previousIds) => {
        const updatedList = [
          id,
          ...previousIds.filter((productId) => productId !== id),
        ];

        return updatedList.slice(0, 10);
      });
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
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
};

//useCallback - keeps togglefavourite function reference stable between the renders and remembers the function's reference rather than creating it on every render

//useMemo - avoids creating new contextValue object on every render, when its dependencies have not changed.
