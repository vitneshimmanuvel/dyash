import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any toys yet.</p>
        <Link to="/shop">
          <Button size="lg">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b text-sm font-medium text-gray-500">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <div className="divide-y">
              {cart.map((item) => (
                <div key={item.id} className="p-4 flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                  {/* Product Info */}
                  <div className="col-span-6 flex items-center gap-4 w-full">
                    <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <Link to={`/product/${item.id}`} className="font-medium hover:text-[var(--color-primary)] line-clamp-1">
                        {item.name}
                      </Link>
                      <p className="text-sm text-gray-500">{item.category}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 text-sm hover:underline mt-1 flex items-center gap-1 md:hidden"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2 text-center font-medium hidden md:block">
                    ₹{item.price.toLocaleString()}
                  </div>

                  {/* Quantity */}
                  <div className="col-span-2 flex justify-center w-full md:w-auto mt-4 md:mt-0">
                    <div className="flex items-center border rounded-md">
                      <button 
                        className="p-2 hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button 
                        className="p-2 hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal & Remove Desktop */}
                  <div className="col-span-2 text-right font-bold w-full md:w-auto flex justify-between md:block items-center mt-4 md:mt-0">
                    <span className="md:hidden text-gray-500 font-normal">Subtotal:</span>
                    <div className="flex items-center justify-end gap-4">
                      <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 hidden md:block"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <Link to="/shop" className="flex items-center gap-2 text-gray-600 hover:text-[var(--color-primary)]">
              <ArrowLeft className="w-4 h-4" /> Continue Shopping
            </Link>
            <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={clearCart}>
              Clear Cart
            </Button>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:w-96">
          <div className="bg-white rounded-xl border shadow-sm p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                <span>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (GST 18%)</span>
                <span>₹{Math.round(cartTotal * 0.18).toLocaleString()}</span>
              </div>
              <div className="border-t pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-[var(--color-primary)]">₹{Math.round(cartTotal * 1.18).toLocaleString()}</span>
              </div>
            </div>

            <Button className="w-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white" size="lg" onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </Button>
            
            <div className="mt-6 text-xs text-gray-500 text-center">
              <p>Secure Checkout - SSL Encrypted</p>
              <div className="flex justify-center gap-2 mt-2 opacity-50">
                {/* Mock Payment Icons */}
                <div className="w-8 h-5 bg-gray-200 rounded"></div>
                <div className="w-8 h-5 bg-gray-200 rounded"></div>
                <div className="w-8 h-5 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
