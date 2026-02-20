import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { User, Briefcase } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'customer' | 'retailer'>('customer');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, role);
    navigate(role === 'retailer' ? '/dashboard' : '/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full border">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-500">Sign in to your Diyash Enterprises account</p>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-lg mb-8">
          <button
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'customer' ? 'bg-white shadow-sm text-[var(--color-primary)]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setRole('customer')}
          >
            <div className="flex items-center justify-center gap-2">
              <User className="w-4 h-4" /> Customer
            </div>
          </button>
          <button
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'retailer' ? 'bg-white shadow-sm text-[var(--color-primary)]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setRole('retailer')}
          >
            <div className="flex items-center justify-center gap-2">
              <Briefcase className="w-4 h-4" /> Retailer
            </div>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)]" />
              <span className="text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-[var(--color-primary)] hover:underline">Forgot password?</a>
          </div>

          <Button type="submit" className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]" size="lg">
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          Don't have an account? <Link to="/register" className="text-[var(--color-primary)] font-medium hover:underline">Create one</Link>
        </div>
      </div>
    </div>
  );
};
