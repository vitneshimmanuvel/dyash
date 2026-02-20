import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold mb-8">About Diyash Enterprises</h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
        Established in 2010, Diyash Enterprises has grown to become one of India's premier wholesale toy distributors. 
        Our mission is to provide high-quality, safe, and educational toys to retailers across the nation, 
        ensuring that every child has access to tools that spark creativity and joy.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 bg-gray-50 rounded-xl">
          <h3 className="text-xl font-bold mb-4">Our Vision</h3>
          <p className="text-gray-500">To be the most trusted partner in the toy industry, known for innovation and integrity.</p>
        </div>
        <div className="p-6 bg-gray-50 rounded-xl">
          <h3 className="text-xl font-bold mb-4">Our Mission</h3>
          <p className="text-gray-500">Delivering happiness through a curated selection of the world's best toys.</p>
        </div>
        <div className="p-6 bg-gray-50 rounded-xl">
          <h3 className="text-xl font-bold mb-4">Our Values</h3>
          <p className="text-gray-500">Quality, Safety, Reliability, and Customer Satisfaction.</p>
        </div>
      </div>
    </div>
  );
};
