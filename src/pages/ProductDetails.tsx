import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, Star, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProductCard } from '../components/features/ProductCard';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-display font-bold mb-4">Product Not Found</h2>
        <Link to="/shop">
          <Button size="lg">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleQuantityChange = (val: number) => {
    if (val < 1) return;
    if (val > product.stock) return;
    setQuantity(val);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="flex text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-[var(--color-primary)] transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-[var(--color-primary)] transition-colors">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
        {/* Gallery */}
        <div className="space-y-6">
          <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 shadow-sm relative group">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {product.stock < 10 && product.stock > 0 && (
              <Badge variant="warning" className="absolute top-6 left-6 backdrop-blur-md bg-yellow-500/90 text-white border-0 shadow-lg px-4 py-1.5 text-sm">
                Low Stock
              </Badge>
            )}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[product.image, product.image, product.image, product.image].map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300 ${activeImage === idx ? 'border-[var(--color-primary)] ring-4 ring-blue-50' : 'border-transparent hover:border-gray-200'}`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <Badge variant="secondary" className="bg-blue-50 text-[var(--color-primary)] hover:bg-blue-100 px-3 py-1">{product.category}</Badge>
              <div className="flex items-center text-yellow-400 gap-1">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-gray-900 font-bold ml-1">{product.rating}</span>
                <span className="text-gray-400 font-medium text-sm">({product.reviews} reviews)</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-end gap-4 mb-6">
              <p className="text-4xl font-bold text-[var(--color-primary)]">₹{product.price.toLocaleString()}</p>
              {product.wholesalePrice && (
                <div className="mb-1.5 px-3 py-1 bg-green-50 rounded-lg border border-green-100">
                  <p className="text-sm text-green-700 font-medium">
                    Wholesale: ₹{product.wholesalePrice.toLocaleString()} (MOQ: {product.moq})
                  </p>
                </div>
              )}
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Specifications */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-8 border border-gray-100">
            <h3 className="font-display font-bold text-gray-900 mb-6 text-lg">Product Specifications</h3>
            <div className="grid grid-cols-2 gap-y-6 gap-x-8">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key}>
                  <span className="text-sm text-gray-500 block mb-1">{key}</span>
                  <span className="font-medium text-gray-900">{value}</span>
                </div>
              ))}
              <div>
                <span className="text-sm text-gray-500 block mb-1">SKU</span>
                <span className="font-medium text-gray-900">{product.sku}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-auto space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border border-gray-200 rounded-full p-1 w-fit bg-white shadow-sm">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors text-gray-600"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors text-gray-600"
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              
              <Button
                size="lg"
                className="flex-1 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white gap-3 rounded-full h-14 text-lg shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1 transition-all"
                onClick={() => addToCart(product, quantity)}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="w-6 h-6" />
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              
              <Button variant="outline" size="icon" className="shrink-0 h-14 w-14 rounded-full border-2">
                <Share2 className="w-6 h-6" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100">
              {[
                { icon: ShieldCheck, text: 'Secure Payment' },
                { icon: Truck, text: 'Fast Delivery' },
                { icon: RotateCcw, text: 'Easy Returns' },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-[var(--color-primary)] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 border-t border-gray-100">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-display font-bold text-gray-900">Related Products</h2>
            <Link to="/shop">
              <Button variant="link">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
