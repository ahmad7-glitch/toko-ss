'use client';

import ProductCard from '@/components/ui/ProductCard';
import StaggerContainer, { StaggerItem } from '@/components/motion/StaggerContainer';

const ALL_PRODUCTS = [
  {
    id: 1,
    name: 'Mochi Assorted',
    description: 'Durian, Strawberry, Vanilla',
    price: 3500,
    image: '/img/Mochi.png',
    stock: 'Tersedia',
    badge: 'TOP SELLER',
    category: 'mochi',
  },
  {
    id: 2,
    name: 'Chocolate Lucky Stick',
    description: 'Double Chocolate Coating',
    price: 5000,
    image: '/img/chocolate-lucky-stick.png',
    stock: 'Tersedia',
    category: 'stick',
  },
  {
    id: 3,
    name: 'Mango Slush',
    description: 'Real Mango Puree',
    price: 4000,
    image: '/img/mango-slush.png',
    stock: 'Tersedia',
    category: 'stick',
  },
  {
    id: 4,
    name: 'Coffee Crispy',
    description: 'Arabica Coffee Blend',
    price: 5000,
    image: '/img/coffee-crispy.png',
    stock: 'Tersedia',
    category: 'stick',
  },
  {
    id: 5,
    name: 'Sweet Corn',
    description: 'Classic Corn Flavor',
    price: 4000,
    image: '/img/sweeet-corn.png',
    stock: 'Tersedia',
    category: 'cup',
  },
  {
    id: 6,
    name: 'Chocolate Sundae',
    description: 'Creamy Cup 100ml',
    price: 6000,
    image: '/img/chocolate-sundae.png',
    stock: 'Tersedia',
    category: 'cup',
  },
  {
    id: 7,
    name: 'Milk Melon',
    description: 'Refreshing Honeydew',
    price: 3000,
    image: '/img/milk-melon.png',
    stock: 'Tersedia',
    category: 'stick',
  },
  {
    id: 8,
    name: 'Taro Cone',
    description: 'Crispy Waffle Cone',
    price: 7000,
    image: '/img/taro-cone.png',
    stock: 'Habis',
    category: 'cone',
  },
];

export default function ProductGrid({ activeCategory }) {
  const products =
    activeCategory === 'all'
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section className="px-gutter py-8">
      <div className="max-w-[1280px] mx-auto">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard
                image={product.image}
                name={product.name}
                description={product.description}
                price={product.price}
                stock={product.stock}
                badge={product.badge}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
