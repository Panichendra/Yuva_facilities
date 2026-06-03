'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

interface DropdownItem {
  label: string;
  href: string;
}

interface NavLink {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    }
  };

  const handleDropdownItemClick = (href: string) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-primary border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-28">
          {/* Logo */}
          <Link href="#hero" onClick={(e) => handleSmoothScroll(e, '#hero')} className="flex items-center animate-fade-in">
            <img src="/logo-white.png" alt="Yuva Security and Facility Management Services" className="h-[105px] w-auto object-contain mix-blend-screen" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <div key={idx} className="relative group">
                {link.href ? (
                  <Link
                    href={link.href || '#'}
                    onClick={(e) => handleSmoothScroll(e, link.href || '#')}
                    className="text-white hover:text-white/80 font-semibold text-[15px] tracking-wide transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === link.label ? null : link.label
                      )
                    }
                    className="text-white hover:text-white/80 font-semibold text-[15px] tracking-wide flex items-center gap-1"
                  >
                    {link.label}
                    <span className="text-xs">▼</span>
                  </button>
                )}
                {link.dropdown && activeDropdown === link.label && (
                  <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    {link.dropdown.map((item, itemIdx) => (
                      <button
                        key={itemIdx}
                        onClick={() => handleDropdownItemClick(item.href)}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <Link
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, '#contact')}
            className="hidden md:block bg-accent hover:bg-accent/90 text-white px-7 py-2.5 rounded-full font-semibold text-sm shadow-md hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Let's Talk
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-primary/20 py-4 space-y-4 bg-primary">
            {navLinks.map((link, idx) => (
              <div key={idx}>
                {link.href ? (
                  <Link
                    href={link.href || '#'}
                    onClick={(e) => {
                      handleSmoothScroll(e, link.href || '#');
                    }}
                    className="block text-white font-medium py-2"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === link.label ? null : link.label
                        )
                      }
                      className="w-full text-left text-white font-medium py-2 flex justify-between items-center"
                    >
                      {link.label}
                      <span className="text-xs">
                        {activeDropdown === link.label ? '▲' : '▼'}
                      </span>
                    </button>
                    {activeDropdown === link.label && (
                      <div className="pl-4 space-y-2">
                        {link.dropdown?.map((item, itemIdx) => (
                          <button
                            key={itemIdx}
                            onClick={() => handleDropdownItemClick(item.href)}
                            className="block w-full text-left text-white/80 py-1 text-sm hover:text-white"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
            <Link
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              className="block bg-accent hover:bg-accent/90 text-white px-5 py-3 rounded-full font-semibold text-center mt-4 shadow-md transition-all duration-300"
            >
              Let's Talk
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
