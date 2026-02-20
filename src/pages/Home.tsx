import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Truck, ShieldCheck, Users, Clock, PlayCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CategoryCard } from '../components/features/CategoryCard';
import { ProductCard } from '../components/features/ProductCard';
import { categories } from '../data/categories';
import { products } from '../data/products';

export const Home: React.FC = () => {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-[var(--color-dark)] text-white overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-[var(--color-primary)] rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-float" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-[var(--color-accent)] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-purple-500 rounded-full mix-blend-screen filter blur-[80px] opacity-20 animate-float" style={{ animationDelay: '4s' }} />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
                India's #1 Wholesale Toy Distributor
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-[1.1] tracking-tight"
              >
                Sparking <br />
                <span className="text-gradient-accent">Joy & Wonder</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
              >
                Discover a curated collection of premium toys that inspire creativity, learning, and endless fun for children of all ages.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link to="/shop">
                  <Button size="lg" className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white px-8 h-14 text-lg rounded-full shadow-lg hover:shadow-[var(--shadow-glow)] transition-all w-full sm:w-auto">
                    Shop Collection
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-14 text-lg rounded-full w-full sm:w-auto gap-2">
                    <PlayCircle className="w-5 h-5" /> Our Story
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-400"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[var(--color-accent)]" />
                  <span>Certified Safe</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-[var(--color-accent)]" />
                  <span>Fast Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[var(--color-accent)]" />
                  <span>B2B Ready</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Image/Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="flex-1 relative hidden lg:block"
            >
              <div className="relative w-full aspect-square max-w-[600px] mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-accent)] rounded-full opacity-20 animate-pulse blur-3xl" />
                <img 
                  src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=1000" 
                  alt="Happy Kids Playing" 
                  className="relative z-10 w-full h-full object-cover rounded-[3rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 ease-out"
                />
                
                {/* Floating Cards */}
                <div className="absolute -left-12 top-1/4 z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">4.9/5 Rating</p>
                      <p className="text-xs text-gray-500">From 10k+ Parents</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-8 bottom-1/4 z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '2.5s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Truck className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Free Shipping</p>
                      <p className="text-xs text-gray-500">On Bulk Orders</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-[var(--color-light)]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-2 block">Collections</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900">Explore by Category</h2>
            </div>
            <Link to="/shop">
              <Button variant="outline" className="rounded-full">View All Categories</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[var(--color-primary)] font-bold tracking-wider uppercase text-sm mb-2 block">Trending Now</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">Featured Products</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">Handpicked bestsellers that are flying off the shelves. Quality guaranteed.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/shop">
              <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-10 h-14 text-lg shadow-xl hover:shadow-2xl transition-all">
                View All Products <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[var(--color-dark)] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-2 block">Why Diyash?</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
                We Don't Just Sell Toys, <br />
                <span className="text-gray-400">We Build Partnerships.</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Join over 500+ successful retailers who trust Diyash Enterprises for their inventory needs. We offer competitive wholesale pricing, reliable logistics, and a product range that keeps customers coming back.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: ShieldCheck, title: 'Quality Assured', desc: 'Strict safety checks on every item.' },
                  { icon: Truck, title: 'Fast Delivery', desc: '3-5 day nationwide shipping.' },
                  { icon: Users, title: '500+ Retailers', desc: 'Trusted partner network.' },
                  { icon: Clock, title: '24/7 Support', desc: 'Always here to help you grow.' },
                ].map((feature, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <feature.icon className="w-6 h-6 text-[var(--color-accent)]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-500">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-3xl rotate-6 opacity-20 blur-2xl" />
              <img 
                src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=1000" 
                alt="Warehouse" 
                className="relative rounded-3xl shadow-2xl border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Ready to Scale Your Business?</h2>
              <p className="text-xl text-blue-100 mb-10">
                Register as a retailer today and unlock exclusive wholesale pricing, bulk discounts, and priority support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/login">
                  <Button size="lg" className="bg-white text-[var(--color-primary)] hover:bg-gray-100 px-12 h-16 text-lg rounded-full shadow-xl w-full sm:w-auto font-bold">
                    Become a Partner
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-12 h-16 text-lg rounded-full w-full sm:w-auto">
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
