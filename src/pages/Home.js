import React,{useState} from "react";
import { HeroSection } from "../components/HeroSection";
import ProductGrid from "../components/ProductGrid";
import { mockProducts } from "../mockdata";

export const HomePage = ({ navigateTo, t }) => {

  return(
    <>
    <HeroSection navigateTo={navigateTo} t={t} />
    <ProductGrid
      products={mockProducts.slice(0, 4)} // Featured 4 products on home page
      title={t('featured_essentials')}
      subtitle={t('featured_subtitle')}
      id="featured-products"
      navigateTo={navigateTo}
      t={t}
    />
  </>
  )
};





