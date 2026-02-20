import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../types';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link 
      to={`/shop?category=${category.slug}`}
      className="group relative overflow-hidden rounded-3xl aspect-[3/4] block shadow-md hover:shadow-xl transition-all duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-80 group-hover:opacity-90 transition-opacity" />
      
      <img
        src={category.image}
        alt={category.name}
        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
      />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-xl font-display font-bold mb-2 leading-tight">{category.name}</h3>
        <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
          <p className="text-sm text-gray-200 mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
            {category.description}
          </p>
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
            Shop Now <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
};
