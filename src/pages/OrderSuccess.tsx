import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const OrderSuccess: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-12">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-500">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-md">
        Thank you for your order. We have received your request and will process it shortly.
      </p>
      <div className="bg-gray-50 p-6 rounded-xl border max-w-md w-full mb-8 text-left">
        <div className="flex justify-between mb-2">
          <span className="text-gray-500">Order ID:</span>
          <span className="font-medium">#ORD-{Math.floor(Math.random() * 100000)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-500">Date:</span>
          <span className="font-medium">{new Date().toLocaleDateString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Email:</span>
          <span className="font-medium">Sent to your inbox</span>
        </div>
      </div>
      <div className="flex gap-4">
        <Link to="/dashboard">
          <Button variant="outline">View Order</Button>
        </Link>
        <Link to="/shop">
          <Button className="gap-2">
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
};
