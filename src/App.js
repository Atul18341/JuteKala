import React, { useState,useContext } from 'react';
import {ChevronDown} from 'lucide-react';
import { HomePage } from './pages/Home';
import { AboutPage } from './pages/About';
import { ShopPage } from './pages/ShopPage';
import { ContactPage } from './pages/Contact';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/Checkout';
import { translations } from './config';
import { PrimaryButton } from './components/Layout';
import { CartProvider } from './contexts/CartContext';

import { Header } from './components/Layout';
import { Footer } from './components/Layout';

// --- TRANSLATIONS & I18N SETUP ---

// Simple mock cart state management for demonstration
const initialCart = [];

// Helper function to get translation based on current language
const useTranslation = (lang) => {
  const t = (key) => {
    // Safely attempt to get the text from the current language
    // This prevents the "Cannot read properties of undefined" error if translations[lang] is briefly undefined
    const currentLangText = translations[lang] && translations[lang][key];

    // Fallback order: Current Language -> English -> Placeholder
    return currentLangText || translations['en'][key] || `[Missing Translation: ${key}]`;
  };
  return t;
};
const LanguageDropdown = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  const [isOpen, setIsOpen] = useState(false);
  
  // Updated list of languages: English, Hindi, Maithili
  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'HI', name: 'हिन्दी' },
    { code: 'MA', name: 'मैथिली' }, // Added Maithili
  ];

  const handleSelectLanguage = (code) => {
    setSelectedLanguage(code);
    setIsOpen(false);
    // In a real application, this would trigger the actual translation logic
    console.log(`Language switched to: ${code}`);
  };

  return (
    <div className="relative inline-block text-left z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-amber-800 bg-amber-100 rounded-lg hover:bg-amber-200 transition duration-150"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {selectedLanguage}
        <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 origin-top-right bg-white border border-amber-200 divide-y divide-amber-100 rounded-lg shadow-xl" role="menu" aria-orientation="vertical" aria-labelledby="menu-button">
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelectLanguage(lang.code)}
                className={`block w-full text-left px-4 py-2 text-sm ${
                  selectedLanguage === lang.code
                    ? 'bg-green-50 text-green-700 font-semibold'
                    : 'text-amber-700 hover:bg-amber-50 hover:text-amber-900'
                }`}
                role="menuitem"
              >
                {lang.name} ({lang.code})
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
// --- MAIN APP (ROUTER) ---

const App = () => {
  // State for routing and mock cart
  const [currentPage, setCurrentPage] = useState('Home');
  const [cart, setCart] = useState(initialCart); // Using mock cart data
  const [lang, setLang] = useState('en'); // Language state
  const t = useTranslation(lang); // Get translation helper

  const navigateTo = (page) => setCurrentPage(page);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <HomePage navigateTo={navigateTo} t={t} />;
      case 'Shop':
        return <ShopPage navigateTo={navigateTo} t={t} />;
      case 'About':
        return <AboutPage t={t} />;
      case 'Contact':
        return <ContactPage t={t} />; 
      case 'Cart':
        return <CartPage cart={cart} navigateTo={navigateTo} t={t} />;
      case 'Checkout': // New route for Checkout
        return <CheckoutPage navigateTo={navigateTo} t={t} />;
      default:
        return (
          <div className="text-center py-20">
            <h1 className="text-5xl font-bold">404</h1>
            <p className="text-xl">{t('page_not_found')}</p>
            <PrimaryButton className="mt-6" onClick={() => navigateTo('Home')}>{t('go_home')}</PrimaryButton>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <CartProvider t={t}>
      <Header
        navigateTo={navigateTo}
        currentPage={currentPage}
        cartCount={cartCount}
        lang={lang}
        setLang={setLang}
        t={t}
      />

      {/* Main content with sticky header offset */}
      <main className='min-h-[70vh]'>
        {renderPage()}
      </main>

      {/* Universal Eco-Banner */}
      <section className="bg-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-2">{t('eco_banner_title')}</h2>
          <p className="text-xl text-amber-300">{t('eco_banner_subtitle')}</p>
          <PrimaryButton className="mt-6" onClick={() => navigateTo('About')}>{t('explore_our_ethos')}</PrimaryButton>
        </div>
      </section>

      <Footer t={t} />
      </CartProvider>
    </div>
  );
};
export default App;
