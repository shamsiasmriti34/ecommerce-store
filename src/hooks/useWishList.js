import { useState, useEffect } from "react";
import { getLocalStorage, setLocalStorage } from '../Services/localStorageService';

export default function useWishList() {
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

    
    return { wishlists, addToWishList, removeFromWishList };
}