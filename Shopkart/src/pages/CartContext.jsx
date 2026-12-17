
import { createContext, useReducer } from 'react';

const CartContext = createContext();

function reducer(state, action) {

    if (action.type === "ADD") {

        const existing = state.find(
            item => item.id === action.product.id
        );

        if (existing) {
            return state.map(item =>
                item.id === action.product.id
                    ? { ...item, qty: item.qty + 1 }
                    : item
            );
        }

        return [...state, { ...action.product, qty: 1 }];
    }

    if (action.type === "INCREASE") {
        return state.map(item =>
            item.id === action.id
                ? { ...item, qty: item.qty + 1 }
                : item
        );
    }

    if (action.type === "DECREASE") {
        return state.map(item =>
            item.id === action.id
                ? { ...item, qty: Math.max(1, item.qty - 1) }
                : item
        );
    }

    if (action.type === "CLEAR") {
        return [];
    }

    return state;
}

export function CartProvider({ children }) {

    const [cart, dispatch] = useReducer(reducer, []);

    return (
        <CartContext.Provider value={{ cart, dispatch }}>
            {children}
        </CartContext.Provider>
    );
}

export default CartContext;