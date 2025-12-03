import React from "react";
import ProductGrid from "../components/ProductGrid";
import { mockProducts } from "../mockdata";

export const ShopPage = ({ navigateTo, t }) => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <ProductGrid
      products={mockProducts}
      title={t('shop_all_title')}
      subtitle={t('shop_all_subtitle')}
      id="all-products"
      showButton={false}
      navigateTo={navigateTo}
      t={t}
    />
  </div>
);