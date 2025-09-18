import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Activity } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Navigation = ({ activeSection, onSectionChange }: NavigationProps) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <Activity className="h-8 w-8 text-red-400 drop-shadow-md" />
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Activity className="h-8 w-8 text-red-400 opacity-40" />
              </motion.div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-wide">COVID-19</h1>
              <p className="text-xs text-blue-200">Data Analytics</p>
            </div>
          </motion.div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
                  activeSection === item.id
                    ? 'bg-white/20 text-white border-b-2 border-blue-300 shadow-md'
                    : 'text-blue-200 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Contact Details (Desktop only) */}
          <motion.div 
            className="hidden lg:flex items-center space-x-6 text-sm font-medium"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center space-x-1 text-blue-200 hover:text-white transition-colors">
              <Phone className="h-4 w-4" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-1 text-blue-200 hover:text-white transition-colors">
              <Mail className="h-4 w-4" />
              <span>info@covidanalytics.com</span>
            </div>
          </motion.div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              className="text-blue-200 hover:text-white p-2 rounded-md hover:bg-white/10 transition"
              onClick={() => { /* Add mobile menu toggle here */ }}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Contact Info */}
        <div className="md:hidden pb-4 space-y-2 text-sm text-blue-200">
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4" />
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4" />
            <span>info@covidanalytics.com</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
