"use client";

import { useState, useEffect, useCallback } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

function getStoredCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem("luxe-cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem("luxe-cart", JSON.stringify(items));
}

// Global state so all hooks share the same cart
let listeners: Array<() => void> = [];
let cartState: CartItem[] = [];
let initialized = false;

function emitChange() {
  saveCart(cartState);
  listeners.forEach((l) => l());
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(cartState);

  useEffect(() => {
    if (!initialized) {
      cartState = getStoredCart();
      initialized = true;
    }
    setItems(cartState);
    const listener = () => setItems([...cartState]);
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  const addItem = useCallback(
    (product: { id: string; name: string; price: number; image: string }) => {
      const existing = cartState.find((i) => i.id === product.id);
      if (existing) {
        cartState = cartState.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        cartState = [...cartState, { ...product, quantity: 1 }];
      }
      emitChange();
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    cartState = cartState.filter((i) => i.id !== id);
    emitChange();
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      cartState = cartState.filter((i) => i.id !== id);
    } else {
      cartState = cartState.map((i) =>
        i.id === id ? { ...i, quantity } : i
      );
    }
    emitChange();
  }, []);

  const clearCart = useCallback(() => {
    cartState = [];
    emitChange();
  }, []);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return { items, addItem, removeItem, updateQuantity, clearCart, total, count };
}
