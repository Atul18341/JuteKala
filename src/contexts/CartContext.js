import React,{ useContext,useState } from "react";
import { ShoppingCart } from 'lucide-react';

const CartContext = React.createContext({
  cart: [],
  cartCount: 0,
  addToCart: () => {},
  updateCartItemQuantity: () => {},
  removeFromCart: () => {},
  clearCart: () => {}, // New function for post-checkout
});


const Notification = ({ message, isVisible }) => (
  <div
    className={`fixed bottom-5 right-5 z-50 p-4 bg-green-600 text-white rounded-lg shadow-xl transition-transform duration-500 ease-in-out flex items-center ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
    }`}
  >
    <ShoppingCart size={20} className="mr-2" />
    {message}
  </div>
);
export const CartProvider = ({ children, t }) => {
  const [cart, setCart] = useState([]);
  const [notification, setNotification] = useState({ isVisible: false, message: '' });

  const showNotification = (message) => {
    setNotification({ isVisible: true, message });
    setTimeout(() => {
      setNotification({ isVisible: false, message: '' });
    }, 2000);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);

      if (existingItem) {
        // Item exists, increment quantity
        showNotification(`${product.name} +1`);
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // New item, add to cart
        showNotification(t('item_added'));
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const updateCartItemQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      // If quantity drops below 1, remove the item
      removeFromCart(productId);
      return;
    }

    setCart(prevCart => {
      return prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  };
  
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const contextValue = {
    cart,
    cartCount,
    addToCart,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
    t, // Passing t to CartProvider children (not strictly necessary but useful for CartPage/Header)
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
      <Notification message={notification.message} isVisible={notification.isVisible} />
    </CartContext.Provider>
  );
  
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
