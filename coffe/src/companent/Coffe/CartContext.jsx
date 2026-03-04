import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Добавление в корзину
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item => 
          item.id === product.id 
          ? { ...item, quantity: item.quantity + product.quantity } 
          : item
        );
      }
      return [...prev, product];
    });
  };

  // Удаление товара (нужно для кнопки REMOVER в корзине)
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Изменение количества (нужно для кнопок +/- в корзине)
  const updateQuantity = (id, amount) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id 
          ? { ...item, quantity: Math.max(1, amount) } 
          : item
      )
    );
  };

  // Общее количество товаров для иконки в хедере
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      totalQuantity 
    }}>
      {children}
    </CartContext.Provider>
  );
};

// Хук для использования в компонентах
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider'); // Твоя ошибка из логов исправлена
  }
  return context;
};
