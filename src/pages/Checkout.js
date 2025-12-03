import React,{useState} from "react";
import { CheckCircle } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { PrimaryButton } from '../components/Layout';

export const CheckoutPage = ({ navigateTo, t }) => {
    const { cart, clearCart } = useCart();
    const [isOrderPlaced, setIsOrderPlaced] = useState(false);

    // Calculate Summary (repeated from CartPage for simplicity)
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 50.00;
    const total = subtotal + shipping;

    const handlePlaceOrder = () => {
      // Simulate order processing time
      setTimeout(() => {
        setIsOrderPlaced(true);
        clearCart(); // Clear the cart after simulated order
      }, 1000);
    };

    if (isOrderPlaced) {
      return (
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <CheckCircle size={80} className="text-green-600 mx-auto mb-6" />
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">{t('order_confirmation')}</h1>
          <p className="text-xl text-gray-600 mb-8">{t('order_success_msg')}</p>
          <PrimaryButton onClick={() => navigateTo('Home')}>
            {t('go_home')}
          </PrimaryButton>
        </div>
      );
    }

    if (cart.length === 0) {
      return (
        <div className="text-center p-12 bg-white rounded-xl shadow-lg max-w-lg mx-auto my-16">
          <p className="text-2xl text-gray-600">{t('basket_empty')}</p>
          <PrimaryButton className="mt-6" onClick={() => navigateTo('Shop')}>{t('start_shopping')}</PrimaryButton>
        </div>
      );
    }

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">{t('checkout_title')}</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Checkout Steps (Left Column) */}
          <div className="lg:w-2/3 space-y-8">
            
            {/* 1. Contact Info */}
            <div className="p-6 bg-white rounded-xl shadow-lg border-t-4 border-green-600">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('contact_info')}</h2>
              <input
                type="email"
                placeholder={t('email_or_phone')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* 2. Shipping Address */}
            <div className="p-6 bg-white rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('shipping_address')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder={t('first_name')} className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
                <input type="text" placeholder={t('last_name')} className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
                <input type="text" placeholder={t('address')} className="col-span-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
                <input type="text" placeholder={t('city')} className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
                <input type="text" placeholder={t('country')} className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
                <input type="text" placeholder={t('zip_code')} className="col-span-full sm:col-span-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
              </div>
            </div>
            
            {/* 3. Payment Method */}
            <div className="p-6 bg-white rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('payment_method')}</h2>
              <div className="space-y-3">
                <div className="flex items-center p-3 border border-green-500 bg-green-50 rounded-lg">
                  <input type="radio" id="card" name="payment" defaultChecked className="text-green-600 focus:ring-green-500 mr-3" />
                  <label htmlFor="card" className="font-medium text-gray-800">Credit Card (Simulated)</label>
                </div>
                <div className="flex items-center p-3 border border-gray-200 rounded-lg opacity-50">
                  <input type="radio" id="paypal" name="payment" disabled className="text-green-600 focus:ring-green-500 mr-3" />
                  <label htmlFor="paypal" className="font-medium text-gray-500">PayPal (Unavailable)</label>
                </div>
              </div>
            </div>

          </div>
          
          {/* Order Summary (Right Column) */}
          <div className="lg:w-1/3 space-y-6">
            <div className="p-6 bg-white rounded-xl shadow-2xl sticky top-28 h-fit">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b">{t('review_order')}</h2>
              
              {/* Items List */}
              <div className="max-h-60 overflow-y-auto space-y-3 mb-4">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-start text-sm">
                    <span className="text-gray-700">{item.name} (x{item.quantity})</span>
                    <span className="font-medium">&#8377;{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 text-gray-700 border-t pt-4 border-gray-200">
                <div className="flex justify-between">
                  <span>{t('subtotal')}</span>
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
              
              <PrimaryButton 
                className="w-full mt-6" 
                onClick={handlePlaceOrder}
              >
                {t('confirm_and_pay')}
              </PrimaryButton>

              <button
                onClick={() => navigateTo('Cart')}
                className='w-full mt-3 text-sm text-green-700 hover:text-green-900 transition font-medium'
              >
                ← {t('back_to_cart')}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
};