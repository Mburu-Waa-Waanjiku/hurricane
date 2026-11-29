'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import ContactHurricane from './ContactHurricane';
import { ShoppingBag, Info, Home as HomeIcon, Menu, X, PhoneCall } from 'lucide-react';

const Header = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Shop Catalogue', path: '/shop', icon: ShoppingBag, badge: 'Low MOQ' },
    { name: 'About Us', path: '/about', icon: Info },
  ];

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 px-4 md:px-8'
          : 'bg-white py-3.5 px-4 md:px-8 border-b border-gray-100'
        }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 overflow-hidden rounded-xl bg-orange-50 p-1 border border-orange-200 transition-transform group-hover:scale-105">
            <Image
              src="/h.png"
              alt="Hurricane Food Packaging Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-humane text-4xl text-[#db532a] leading-none">H</span>
              <span className="text-xl font-bold text-gray-900 tracking-tight leading-none">URRICANE</span>
            </div>
            <span className="text-[10px] font-semibold tracking-wider text-gray-500 uppercase -mt-0.5">
              Food Packaging
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-gray-50/80 p-1.5 rounded-full border border-gray-200/80">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${active
                    ? 'bg-[#db532a] text-white shadow-sm font-semibold'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
                  }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-gray-500'}`} />
                <span>{link.name}</span>
                {link.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase ${active ? 'bg-white/20 text-white' : 'bg-orange-100 text-[#db532a]'
                      }`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Funnel Button / Contact Modal Trigger */}
        <div className="hidden md:flex items-center gap-3">
          <ContactHurricane view="custom" />
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-gray-100 bg-white rounded-2xl p-4 shadow-xl flex flex-col gap-2 animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${active ? 'bg-[#db532a] text-white font-semibold' : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-[#db532a]'}`} />
                  <span>{link.name}</span>
                </div>
                {link.badge && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${active ? 'bg-white/20 text-white' : 'bg-orange-100 text-[#db532a]'
                      }`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-gray-100 mt-1 flex justify-center">
            <ContactHurricane view="custom" />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;