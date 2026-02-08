'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-6 w-6 text-rose-500" />
              <h3 className="text-white font-bold text-lg">Kalai Mehandi Art</h3>
            </div>
            <p className="text-sm leading-relaxed">
              Professional mehandi artist with over 15+ years of experience. Specializing in bridal, Arabic, and traditional designs.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-rose-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-rose-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-rose-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="hover:text-rose-500 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-rose-500 transition-colors cursor-pointer">Bridal Mehandi</li>
              <li className="hover:text-rose-500 transition-colors cursor-pointer">Arabic Mehandi</li>
              <li className="hover:text-rose-500 transition-colors cursor-pointer">Rajasthani Mehandi</li>
              <li className="hover:text-rose-500 transition-colors cursor-pointer">Hand Mehandi</li>
              <li className="hover:text-rose-500 transition-colors cursor-pointer">Foot Mehandi</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">+91-9999999999</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">info@anujmehandiart.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {currentYear} Kalai Mehandi Art. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
