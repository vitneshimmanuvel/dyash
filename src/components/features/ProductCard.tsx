import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-3xl shadow-[var(--shadow-soft)] hover:shadow-xl hover:-translate-y-1 transition-all duration-500 overflow-hidden flex flex-col h-full border border-transparent hover:border-gray-100">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        
        {product.stock < 10 && product.stock > 0 && (
          <Badge variant="warning" className="absolute top-4 left-4 backdrop-blur-md bg-yellow-500/90 text-white border-0 shadow-lg">
            Low Stock
          </Badge>
        )}
        {product.stock === 0 && (
          <Badge variant="destructive" className="absolute top-4 left-4 backdrop-blur-md bg-red-500/90 text-white border-0 shadow-lg">
            Out of Stock
          </Badge>
        )}

        {/* Quick Action Overlay */}
        <div className="absolute bottom-4 right-4 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
          <Button
            size="icon"
            className="rounded-full bg-white text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white shadow-lg w-12 h-12"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, 1);
            }}
            disabled={product.stock === 0}
          >
            <ShoppingCart className="w-5 h-5" />
          </Button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <p className="text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-widest mb-2">{product.category}</p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-[var(--color-primary)] transition-colors line-clamp-2 leading-tight">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-center gap-1 mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'}`} />
            ))}
          </div>
          <span className="text-xs text-gray-400 font-medium ml-2">({product.reviews} reviews)</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-gray-50 pt-4">
          <div>
            <p className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</p>
            {product.wholesalePrice && (
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                Wholesale: <span className="text-green-600">₹{product.wholesalePrice.toLocaleString()}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
