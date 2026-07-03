'use client';

import { useState } from 'react';
import GalleryItem from '@/components/ui/GalleryItem';
import CategoryFilter from '@/components/ui/CategoryFilter';
import StaggerContainer, { StaggerItem } from '@/components/motion/StaggerContainer';

const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'interior', label: 'Interior' },
  { id: 'printing', label: 'Printing' },
  { id: 'finishing', label: 'Finishing' },
];

const GALLERY_ITEMS = [
  {
    image: '/img/HeroSection.jpeg',
    title: 'Professional Workspace',
    category: 'interior',
    variant: 'tall',
  },
  {
    image: '/img/annual-report.jpg',
    title: 'Annual Report Print',
    category: 'printing',
    variant: 'normal',
  },
  {
    image: '/img/binding-buku.jpg',
    title: 'Hardcover Binding',
    category: 'finishing',
    variant: 'normal',
  },
  {
    image: '/img/area-kasir.jpeg',
    title: 'Modern Studio',
    category: 'interior',
    variant: 'wide',
  },
  {
    image: '/img/mesin-potong.png',
    title: 'Printing Area',
    category: 'printing',
    variant: 'normal',
  },
];

export default function MasonryGrid() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="px-gutter py-8">
      <div className="max-w-[1280px] mx-auto">
        <CategoryFilter
          categories={GALLERY_CATEGORIES}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          className="mb-8"
        />

        <StaggerContainer className="masonry-grid">
          {filteredItems.map((item, index) => (
            <GalleryItem
              key={index}
              image={item.image}
              title={item.title}
              category={item.category}
              variant={item.variant}
            />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
