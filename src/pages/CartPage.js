import React from "react";
import { ShoppingCart, Plus, Minus, Trash2} from 'lucide-react';
import { PrimaryButton } from '../components/Layout';
import { useCart } from "../contexts/CartContext";

export const CartPage = ({ navigateTo, t }) => {
  const { cart, updateCartItemQuantity, removeFromCart } = useCart();
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 50.00; 
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 flex items-center">
        <ShoppingCart size={32} className="mr-3 text-green-700" />
        {t('your_shopping_cart')}
      </h1>

      {cart.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-xl shadow-lg">
          <p className="text-2xl text-gray-600">{t('basket_empty')}</p>
          <PrimaryButton className="mt-6" onClick={() => navigateTo('Shop')}>{t('start_shopping')}</PrimaryButton>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items List */}
          <div className="lg:w-2/3 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row items-center bg-white p-4 rounded-xl shadow-md border border-gray-100 justify-between">
                <div className="flex items-center w-full sm:w-auto mb-4 sm:mb-0">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg mr-4 flex-shrink-0"
                  />
                  <div className="flex-grow min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{item.name}</h3>
                    <p className="text-gray-600 text-sm">{item.category}</p>
                    <p className="text-xl font-bold text-green-700">&#8377;{item.price.toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Quantity Control */}
                  <div className='flex items-center border border-gray-300 rounded-lg'>
                    <button 
                      onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className='p-2 text-gray-500 hover:text-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition'
                    >
                      <Minus size={18} />
                    </button>
                    <span className='w-8 text-center font-medium'>{item.quantity}</span>
                    <button 
                      onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                      className='p-2 text-gray-500 hover:text-green-700 transition'
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  
                  {/* Subtotal */}
                  <p className="text-lg font-extrabold text-gray-900 w-20 text-right hidden sm:block">&#8377;{(item.price * item.quantity).toFixed(2)}</p>
                  
                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className='text-red-500 hover:text-red-700 transition p-2'
                    aria-label={t('remove')}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:w-1/3 p-6 bg-white rounded-xl shadow-2xl sticky top-28 h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b">{t('order_summary')}</h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span>{t('subtotal')} ({cart.length} items)</span>
                <span>&#8377;{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>{t('shipping')}</span>
                <span>{shipping === 0 ? <span className='text-green-600 font-bold'>FREE</span> : `${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-gray-200">
                <span className="text-xl font-extrabold text-gray-900">{t('order_total')}</span>
                <span className="text-xl font-extrabold text-green-700">&#8377;{total.toFixed(2)}</span>
              </div>
            </div>
            {/* Navigates to the new Checkout page */}
            <PrimaryButton 
              className="w-full mt-6" 
              onClick={() => navigateTo('Checkout')}
              disabled={cart.length === 0}
            >
              {t('proceed_checkout')}
            </PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
};