'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Cart, CartItem, getCart, addToCart, removeFromCart, updateCartItemQuantity, clearCart } from '@/lib/cart';

interface CartContextType {
  cart: Cart;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCartItems: () => void;
  isItemInCart: (itemId: number) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0, itemCount: 0 });

  // Load cart from localStorage on mount
  useEffect(() => {
    setCart(getCart());
  }, []);

  // Update localStorage when cart changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('nepal-tea-cart', JSON.stringify(cart));
    }
  }, [cart]);

  const addItem = (item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    const updatedCart = addToCart(item, quantity);
    setCart(updatedCart);
  };

  const removeItem = (itemId: number) => {
    const updatedCart = removeFromCart(itemId);
    setCart(updatedCart);
  };

  const updateQuantity = (itemId: number, quantity: number) => {
    const updatedCart = updateCartItemQuantity(itemId, quantity);
    setCart(updatedCart);
  };

  const clearCartItems = () => {
    const updatedCart = clearCart();
    setCart(updatedCart);
  };

  const isItemInCart = (itemId: number) => {
    return cart.items.some(item => item.id === itemId);
  };

  const value: CartContextType = {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCartItems,
    isItemInCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
