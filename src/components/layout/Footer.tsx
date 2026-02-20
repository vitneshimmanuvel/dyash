import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--color-dark)] text-gray-300 pt-24 pb-12 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-[var(--color-primary)]" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--color-primary)] rounded-full mix-blend-screen filter blur-[100px] opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
                D
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-white leading-none tracking-tight">Diyash</h3>
                <p className="text-[10px] font-bold text-[var(--color-accent)] tracking-[0.2em] uppercase mt-0.5">Enterprises</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-sm">
              Your trusted partner for high-quality wholesale toys. We bring smiles to children's faces through our extensive collection of safe, educational, and fun toys.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-display font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Shop Collection', 'About Us', 'Contact Support', 'Retailer Login'].map((item) => (
                <li key={item}>
                  <Link to="/" className="hover:text-[var(--color-primary)] transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-display font-bold mb-6">Categories</h4>
            <ul className="space-y-4">
              {['Educational Toys', 'Action Figures', 'Remote Control', 'Soft Toys', 'Board Games'].map((item) => (
                <li key={item}>
                  <Link to="/shop" className="hover:text-[var(--color-primary)] transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-display font-bold mb-6">Stay Updated</h4>
            <p className="text-gray-400 mb-6">Subscribe to our newsletter for the latest products and exclusive wholesale offers.</p>
            <form className="flex gap-2">
              <Input 
                placeholder="Enter your email" 
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[var(--color-primary)] rounded-full h-12"
              />
              <Button size="icon" className="rounded-full h-12 w-12 shrink-0 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Diyash Enterprises. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
