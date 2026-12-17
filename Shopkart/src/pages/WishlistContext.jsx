import { createContext, useState } from 'react';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {

    const [wishlist, setWishlist] = useState([]);

    function addToWishlist(product) {

        const exists = wishlist.find(
            item => item.id === product.id
        );

        if (exists) {
            setWishlist(
                wishlist.filter(item => item.id !== product.id)
            );
        } 
        else {
            setWishlist([...wishlist, product]);
        }
    }

    return (
        <WishlistContext.Provider value={{ wishlist, addToWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
}

export default WishlistContext;