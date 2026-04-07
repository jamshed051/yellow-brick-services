'use client';

import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Tagline */}
          <div className="flex-shrink-0">
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-primary">Prestige</h1>
              <p className="text-xs text-muted-foreground">Licensed • Insured • PPW-Powered</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-foreground hover:text-primary">
              Services
            </a>
            <a href="#coverage" className="text-sm font-medium text-foreground hover:text-primary">
              Coverage
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-foreground hover:text-primary">
              How It Works
            </a>
            <a href="#vendors" className="text-sm font-medium text-foreground hover:text-primary">
              Vendors
            </a>
            <a href="#contact" className="text-sm font-medium text-foreground hover:text-primary">
              Contact
            </a>
          </div>

          {/* Right Side: Phone & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+18005551234" className="text-sm font-medium text-foreground">
              (800) 555-1234
            </a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Request Work Order
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-border pt-4">
            <a href="#services" className="block text-sm font-medium text-foreground hover:text-primary py-2">
              Services
            </a>
            <a href="#coverage" className="block text-sm font-medium text-foreground hover:text-primary py-2">
              Coverage
            </a>
            <a href="#how-it-works" className="block text-sm font-medium text-foreground hover:text-primary py-2">
              How It Works
            </a>
            <a href="#vendors" className="block text-sm font-medium text-foreground hover:text-primary py-2">
              Vendors
            </a>
            <a href="#contact" className="block text-sm font-medium text-foreground hover:text-primary py-2">
              Contact
            </a>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-4">
              Request Work Order
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
