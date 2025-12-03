import React, { useState,useContext } from 'react';
import { ShoppingCart, Search, Menu, X, Leaf, Languages,  } from 'lucide-react';
import logo from '../images/logo.png'
import { useCart } from '../contexts/CartContext';

import { LanguageDropdown } from './LanguagDropdown';
// Primary button component
export const PrimaryButton = ({ children, className = '', onClick }) => (
  <button
    onClick={onClick}
    className={`bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-xl transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-green-600 focus:ring-opacity-50 ${className}`}
  >
    {children}
  </button>
);

// Header component
// Logic to cycle through languages: EN -> HI -> MAI -> EN
const languageCycle = ['en', 'hi', 'mai'];

// Header now uses the useCart hook to get the count
export const Header = ({ navigateTo, currentPage, lang, setLang, t }) => {
  const [language, setLanguage] = useState('EN');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navKeys = ['Home', 'Shop', 'About', 'Contact'];
  // Get cartCount from Context
  const { cartCount } = useCart();
  
  const cycleLanguage = () => {
    const currentIndex = languageCycle.indexOf(lang);
    const nextIndex = (currentIndex + 1) % languageCycle.length;
    setLang(languageCycle[nextIndex]);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo - Leaf Icon */}
        <a onClick={() => navigateTo('Home')} className="text-3xl font-extrabold text-gray-900 flex items-center cursor-pointer">
          <img src={logo} width="50" height="50"/>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navKeys.map(key => (
            <button
              key={key}
              onClick={() => navigateTo(key)}
              className={`font-medium transition duration-150 relative pb-1 ${currentPage === key
                ? 'text-green-700 font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-green-700'
                : 'text-gray-600 hover:text-green-700'
                }`}
            >
              {t(key)}
            </button>
          ))}
        </nav>

        {/* Icons and Language Selector */}
        <div className="flex items-center space-x-4">
          {/* Language Selector (Toggles between EN, HI, MAI) */}
           <div className="hidden md:block">
            <LanguageDropdown selectedLanguage={language} setLanguage={setLanguage} />
        </div>
          <button className="text-gray-600 hover:text-green-700 p-2 rounded-full hover:bg-gray-100 transition">
            <Search size={24} />
          </button>
          <button
            onClick={() => navigateTo('Cart')}
            className="text-gray-600 hover:text-green-700 p-2 rounded-full hover:bg-gray-100 transition relative"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">{cartCount}</span>
            )}
          </button>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600 hover:text-green-700 p-2 rounded-full hover:bg-gray-100 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[...navKeys, 'Cart'].map(key => (
              <button
                key={key}
                onClick={() => { navigateTo(key); setIsMenuOpen(false); }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition ${currentPage === key
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                  }`}
              >
                {t(key)}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export const Footer = ({ t }) => (
  <footer className="bg-gray-800 text-white mt-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Column 1: Company Info - Updated for JuteKala */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-green-400">{t('JuteKala')}</h3>
          <p className="text-sm text-gray-400">
            {t('story_description').split('. ')[0]}.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-4">{t('Home')}</h3>
          <ul className="space-y-2 text-sm">
            {[t('our_ethos'), t('artisan_stories'), t('jute_care'), t('faqs')].map(item => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-white transition duration-150">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Legal & Support */}
        <div>
          <h3 className="text-lg font-bold mb-4">{t('shipping')}</h3>
          <ul className="space-y-2 text-sm">
            {[t('shipping'), t('eco_returns'), t('privacy_policy'), t('terms_of_service')].map(item => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-white transition duration-150">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h3 className="text-lg font-bold mb-4">{t('stay_updated')}</h3>
          <p className="text-sm text-gray-400 mb-4">
            {t('newsletter_desc')}
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder={t('your_email')}
              className="px-4 py-2 w-full rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-400"
              aria-label="Email for newsletter"
            />
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-800 px-4 py-2 rounded-r-lg transition duration-150 font-semibold"
            >
              {t('join')}
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-10 pt-8 text-center">
        <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} {t('JuteKala')}. {t('the_art_of_jute')}</p>
      </div>
    </div>
  </footer>

);
