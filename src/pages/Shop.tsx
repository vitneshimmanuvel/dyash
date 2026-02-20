import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, ChevronDown } from 'lucide-react';
import { ProductCard } from '../components/features/ProductCard';
import { Button } from '../components/ui/Button';
import { products } from '../data/products';
import { categories } from '../data/categories';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const currentCategory = searchParams.get('category');
  const searchQuery = searchParams.get('search') || '';
  const sortOption = searchParams.get('sort') || 'featured';

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category
    if (currentCategory) {
      const categoryName = categories.find(c => c.slug === currentCategory)?.name;
      if (categoryName) {
        result = result.filter(p => p.category === categoryName);
      }
    }

    // Filter by Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (sortOption) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Featured (default order)
        break;
    }

    return result;
  }, [currentCategory, searchQuery, sortOption]);

  const handleCategoryChange = (slug: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (slug) {
      newParams.set('category', slug);
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams);
    setIsFilterOpen(false);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('sort', e.target.value);
    setSearchParams(newParams);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
          {currentCategory 
            ? categories.find(c => c.slug === currentCategory)?.name 
            : searchQuery ? `Search results for "${searchQuery}"` : 'Shop Collection'}
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Explore our wide range of premium toys, carefully curated for quality and fun.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className={`
          fixed inset-0 z-40 bg-white p-6 lg:static lg:block lg:w-72 lg:p-0 overflow-y-auto transition-transform duration-300 ease-in-out
          ${isFilterOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="flex justify-between items-center lg:hidden mb-6">
            <h2 className="text-xl font-bold font-display">Filters</h2>
            <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-8 sticky top-24">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="font-display font-bold mb-4 text-lg">Categories</h3>
              <div className="space-y-2">
                <button
                  onClick={() => handleCategoryChange(null)}
                  className={`block w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${!currentCategory ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-blue-500/30' : 'text-gray-600 hover:bg-white hover:shadow-sm'}`}
                >
                  All Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={`block w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${currentCategory === cat.slug ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-blue-500/30' : 'text-gray-600 hover:bg-white hover:shadow-sm'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Mock */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="font-display font-bold mb-4 text-lg">Price Range</h3>
              <div className="space-y-3">
                {['Under ₹500', '₹500 - ₹1000', '₹1000 - ₹2000', 'Above ₹2000'].map((range, idx) => (
                  <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center">
                      <input type="checkbox" className="peer w-5 h-5 rounded border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)]" />
                    </div>
                    <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{range}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {isFilterOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-sm"
            onClick={() => setIsFilterOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 font-medium">
              Showing <span className="text-gray-900 font-bold">{filteredProducts.length}</span> results
            </p>
            
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <Button 
                variant="outline" 
                className="lg:hidden flex-1 rounded-full"
                onClick={() => setIsFilterOpen(true)}
              >
                <Filter className="w-4 h-4 mr-2" /> Filters
              </Button>
              
              <div className="relative flex-1 sm:flex-none">
                <select 
                  className="w-full sm:w-48 appearance-none border rounded-full px-4 py-2.5 bg-gray-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer hover:bg-gray-100 transition-colors"
                  value={sortOption}
                  onChange={handleSortChange}
                >
                  <option value="featured">Sort by: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">No products found</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">We couldn't find any products matching your current filters. Try adjusting your search or categories.</p>
              <Button 
                onClick={() => {
                  setSearchParams(new URLSearchParams());
                }}
                size="lg"
                className="rounded-full"
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
