import React from "react";
import { PrimaryButton } from "./Layout";

export const HeroSection = ({ navigateTo, t }) => (
  <section className="bg-amber-50 py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
      <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          {t('tagline').split(': ')[0]}: <span className="text-green-700">{t('tagline').split(': ')[1]}</span>
        </h1>
        <p className="mt-4 text-xl text-gray-600 max-w-lg mx-auto md:mx-0">
          {t('description')}
        </p>
        <div className="mt-8 flex justify-center md:justify-start space-x-4">
          <PrimaryButton onClick={() => navigateTo('Shop')}>{t('shop_all_collections')}</PrimaryButton>
          <button
            onClick={() => navigateTo('About')}
            className="bg-white text-green-700 border border-green-700 font-semibold py-3 px-6 rounded-xl transition duration-300 hover:bg-amber-100 shadow-md focus:outline-none focus:ring-4 focus:ring-green-600 focus:ring-opacity-50"
          >
            {t('learn_about_jute')}
          </button>
        </div>
      </div>
      <div className="md:w-1/2">
        <img
          src="https://placehold.co/600x400/8B4513/ffffff?text=Featured+Jute+Rug+Image"
          alt="Featured Jute Product Collection"
          className="rounded-3xl shadow-2xl w-full max-w-md mx-auto transform hover:scale-[1.02] transition-transform duration-500"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/9ca3af/ffffff?text=Hero+Image+Error"; }}
        />
      </div>
    </div>
  </section>
);


