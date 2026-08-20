import { createContext, useContext, useState, useEffect } from "react";
import { getLocalStorage, setLocalStorage } from '../Services/localStorageService';

const WishListContext = createContext();

export function WishListProvider({ children }) {
    const [wishlists, setWishlists] = useState(() => {
        const saved = getLocalStorage("wishlists");
        return saved ? saved : [];
    });

    useEffect(() => {
        setLocalStorage("wishlists", wishlists);
    }, [wishlists]);

    const addToWishList = (product) => {
        setWishlists((prevList) => {
            const existingItem = prevList.find((item) => item.id === product.id);

            if (!existingItem) {
                return [...prevList, product];
            }

            return prevList;
        });
    };

    const removeFromWishList = (id) => {
        setWishlists((prevList) => prevList.filter((item) => item.id !== id));
    };
     const clearWishlist = () => {
        setWishlists([]);
    }

    const isInWishlist =(productId)=>{
        return wishlists.some((item) => item.id === productId);
    } 

    return (
        <WishListContext.Provider
            value={{ wishlists, addToWishList, removeFromWishList, clearWishlist,isInWishlist }}
        >
            {children}
        </WishListContext.Provider>
    );
}

export function useWishList() {
    const context = useContext(WishListContext);

    if (!context) {
        throw new Error("useWishList must be used within a WishListProvider");
    }

    return context;
}