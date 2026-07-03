'use client';

import CategoryFilter from '@/components/ui/CategoryFilter';

const SHOP_CATEGORIES = [
  { id: 'all', label: 'All Items', icon: 'filter_list' },
  { id: 'mochi', label: 'Mochi', icon: 'circle' },
  { id: 'stick', label: 'Stick', icon: 'vertical_align_bottom' },
  { id: 'cone', label: 'Cone', icon: 'change_history' },
  { id: 'cup', label: 'Cup', icon: 'inventory_2' },
];

export default function FilterBar({ activeCategory, onSelect }) {
  return (
    <div className="px-gutter py-4 border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto">
        <CategoryFilter
          categories={SHOP_CATEGORIES}
          activeCategory={activeCategory}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
}
