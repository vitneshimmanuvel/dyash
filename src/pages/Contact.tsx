import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">Get in Touch</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[var(--color-primary)]/10 rounded-full flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-[var(--color-primary)]" />
            </div>
            <div>
              <h3 className="font-medium text-lg">Our Office</h3>
              <p className="text-gray-500">123 Toy Street, Industrial Area,<br />Mumbai, Maharashtra 400001</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[var(--color-primary)]/10 rounded-full flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-[var(--color-primary)]" />
            </div>
            <div>
              <h3 className="font-medium text-lg">Phone</h3>
              <p className="text-gray-500">+91 98765 43210</p>
              <p className="text-gray-500 text-sm">Mon-Sat, 9am - 6pm</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[var(--color-primary)]/10 rounded-full flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-[var(--color-primary)]" />
            </div>
            <div>
              <h3 className="font-medium text-lg">Email</h3>
              <p className="text-gray-500">sales@diyashenterprises.com</p>
              <p className="text-gray-500">support@diyashenterprises.com</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border">
          <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="First Name" />
              <Input placeholder="Last Name" />
            </div>
            <Input type="email" placeholder="Email Address" />
            <Input placeholder="Subject" />
            <textarea 
              className="w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              placeholder="Your Message"
            ></textarea>
            <Button className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
};
