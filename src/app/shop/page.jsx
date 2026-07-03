'use client';

import { useState } from 'react';
import ShopHeader from '@/features/shop/ShopHeader';
import FilterBar from '@/features/shop/FilterBar';
import ProductGrid from '@/features/shop/ProductGrid';
import { SimpleFooter } from '@/components/layout/Footer';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <>
      <ShopHeader />
      <FilterBar activeCategory={activeCategory} onSelect={setActiveCategory} />
      <ProductGrid activeCategory={activeCategory} />
      <SimpleFooter />
    </>
  );
}
