import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Add product to cart
  const addToCart = (product, size, activeImage = 0) => {
    // Check if product + size already exists
    const existingIndex = cartItems.findIndex(
      (item) => item.id === product.id && item.size === size
    );

    if (existingIndex >= 0) {
      // Increment qty if exists
      const updatedCart = [...cartItems];
      updatedCart[existingIndex].qty += 1;
      setCartItems(updatedCart);
    } else {
      // Add new product
      setCartItems([
        ...cartItems,
        { ...product, size, activeImage, qty: 1 },
      ]);
    }
  };

  // Remove product
  const removeFromCart = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
  };

  // Update qty
  const updateQty = (index, qty) => {
    const updatedCart = [...cartItems];
    updatedCart[index].qty = qty;
    setCartItems(updatedCart);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQty }}
    >
      {children}
    </CartContext.Provider>
  );
}
