'use client';

export default function CategoryFilter({ categories, activeCategory, onSelect, className = '' }) {
  return (
    <div className={`flex gap-3 overflow-x-auto hide-scrollbar pb-2 ${className}`}>
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-label-md whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
              isActive
                ? 'bg-primary text-on-primary shadow-md'
                : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
            }`}
          >
            {cat.icon && (
              <span className={`material-symbols-outlined text-sm ${isActive ? 'filled' : ''}`}>
                {cat.icon}
              </span>
            )}
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
