"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Product = {
  name: string;
  size: string;
  price: string;
  priceNum: number;
  image: string;
  category: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product) => void;
  updateQuantity: (productName: string, change: number) => void;
  removeFromCart: (productName: string) => void;
  formatPrice: (amount: number) => string;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.priceNum * item.quantity, 0);

  const formatPrice = (amount: number) =>
    `R ${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const addToCart = (product: Product) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.product.name === product.name);

      if (existing) {
        return items.map((item) =>
          item.product.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...items, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productName: string, change: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.product.name === productName
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productName: string) => {
    setCartItems((items) => items.filter((item) => item.product.name !== productName));
  };

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    formatPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
