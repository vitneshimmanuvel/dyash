import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Phone, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { CartDrawer } from '../features/CartDrawer';
import { cn } from '../../utils/cn';

export const Header: React.FC = () => {
  const { cartCount, toggleCart } = useCart();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/shop?category=educational-toys' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <header 
        className={cn(
          "fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-500 ease-out",
          isScrolled 
            ? "top-2 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg shadow-black/5" 
            : "top-4 py-3 rounded-2xl bg-white/50 backdrop-blur-lg border border-white/30 shadow-sm"
        )}
      >
        <div className="px-4 md:px-6">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <div className="w-9 h-9 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
                D
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-display font-bold text-gray-900 leading-none tracking-tight">Diyash</h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/40 p-1 rounded-full border border-white/20 backdrop-blur-sm">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path} 
                  className={cn(
                    "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                    location.pathname === link.path 
                      ? "bg-white text-[var(--color-primary)] shadow-sm" 
                      : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search Trigger (Desktop) */}
              <div className="hidden md:flex items-center relative group">
                <form onSubmit={handleSearch} className={cn(
                  "flex items-center transition-all duration-300 overflow-hidden",
                  "w-8 group-hover:w-48 focus-within:w-48"
                )}>
                  <button type="submit" className="absolute left-0 z-10 p-2 text-gray-500 hover:text-[var(--color-primary)] transition-colors">
                    <Search className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-8 pr-4 py-1.5 bg-transparent border-b border-transparent focus:border-[var(--color-primary)] text-sm focus:outline-none opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-300"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </form>
              </div>

              {user ? (
                <Link to="/dashboard" className="hidden sm:block">
                  <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/50">
                    <User className="w-5 h-5 text-gray-600" />
                  </Button>
                </Link>
              ) : (
                <Link to="/login" className="hidden sm:block">
                  <Button variant="ghost" size="sm" className="rounded-full font-medium text-gray-600 hover:bg-white/50">
                    Login
                  </Button>
                </Link>
              )}

              <Button 
                variant="ghost" 
                size="icon" 
                className="relative rounded-full hover:bg-orange-50 hover:text-[var(--color-accent)] transition-colors"
                onClick={toggleCart}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-[var(--color-accent)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm border border-white">
                    {cartCount}
                  </span>
                )}
              </Button>

              {/* Mobile Menu Toggle */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="lg:hidden rounded-full hover:bg-white/50"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 mt-2 p-4 bg-white/80 backdrop-blur-xl rounded-3xl border border-white/40 shadow-xl animate-in slide-in-from-top-5 duration-300">
            <div className="space-y-4">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="Search for toys..."
                  className="pr-10 rounded-xl bg-white/50 border-white/20 focus:bg-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Search className="w-4 h-4" />
                </button>
              </form>
              
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name}
                    to={link.path} 
                    className={cn(
                      "p-3 rounded-xl font-medium transition-colors",
                      location.pathname === link.path ? "bg-blue-50/50 text-[var(--color-primary)]" : "hover:bg-white/50 text-gray-600"
                    )}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              <div className="pt-4 border-t border-gray-100/50 space-y-2">
                {user ? (
                  <>
                    <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                      <Button className="w-full justify-start gap-3 rounded-xl" variant="ghost">
                        <User className="w-4 h-4" /> Dashboard
                      </Button>
                    </Link>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start gap-3 text-red-500 hover:bg-red-50 rounded-xl"
                      onClick={() => { logout(); setIsMenuOpen(false); }}
                    >
                      <User className="w-4 h-4" /> Logout
                    </Button>
                  </>
                ) : (
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full rounded-xl bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]">Login / Register</Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Spacer for floating header */}
      <div className="h-28" />
      <CartDrawer />
    </>
  );
};
