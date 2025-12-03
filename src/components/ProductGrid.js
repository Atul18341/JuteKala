import React, { useState } from "react";
import { Heart, Star, ShoppingCart, } from "lucide-react";
import { PrimaryButton } from "./Layout";
import { useCart } from "../contexts/CartContext";
const ProductCard = ({ product, t }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } =useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };
  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden h-72">
        <img
          src={product.imageUrl}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-105' : 'scale-100'}`}
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x500/8B4513/ffffff?text=Image+Error"; }}
        />
        <div className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md text-gray-800 hover:text-red-500 transition-colors">
          <Heart size={20} className='hover:fill-red-500' />
        </div>
      </div>
      <div className="p-4 flex flex-col justify-between flex-grow">
        <div>
          <span className="text-xs font-medium text-green-700 uppercase tracking-widest">{product.category}</span>
          <h3 className="text-lg font-bold text-gray-900 mt-1 truncate">{product.name}</h3>
          <div className="flex items-center mt-1">
            {Array(5).fill(0).map((_, i) => (
              <Star
                key={i}
                size={16}
                className={`transition-colors ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
                strokeWidth={1.5}
                fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
              />
            ))}
            <span className="ml-2 text-sm text-gray-500">({product.rating})</span>
          </div>
          <p className="text-2xl font-extrabold text-gray-900 mt-2"> &#8377;{product.price.toFixed(2)}</p>
        </div>
        <div className="mt-4">
          <PrimaryButton onClick={handleAddToCart} className="w-full text-sm py-2 flex items-center justify-center">
            <ShoppingCart size={18} className="mr-2" />
            {t('add_to_cart')}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

// Product Grid Component (now accepts optional showButton)
const ProductGrid = ({ products, title, subtitle, id, showButton = true, navigateTo, t }) => (
  <section id={id} className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900">{title}</h2>
        <p className="mt-3 text-xl text-gray-600">{subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 xl:gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} t={t} />
        ))}
      </div>

      {showButton && (
        <div className="mt-12 text-center">
          <button
            onClick={() => navigateTo('Shop')}
            className="text-green-700 hover:text-green-800 font-medium border border-green-700 px-6 py-3 rounded-xl transition duration-150 hover:bg-green-50"
          >
            {t('view_all_products')}
          </button>
        </div>
      )}
    </div>
  </section>
);
export default ProductGrid;