import React, { useEffect, useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export type PageRoute = 'home' | 'about' | 'menu' | 'contact';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenReserve: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate, onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#160007]/95 backdrop-blur-md border-b border-[#ECE2DC]/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12 py-3.5 sm:py-4">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="inline-flex items-center gap-3 text-left font-serif text-xl sm:text-2xl tracking-tight text-[#ECE2DC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7282F]"
        >
          <BrandMark size={34} />
          <span>Modern Musee</span>
        </button>

        {/* Zone 2: Concise single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#ECE2DC]/85"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              data-active={currentPage === item.id}
              aria-current={currentPage === item.id ? 'page' : undefined}
              className={`link-editorial cursor-pointer py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7282F] ${
                currentPage === item.id ? 'text-[#ECE2DC]' : 'text-[#ECE2DC]/75 hover:text-[#ECE2DC]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReserve}
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#ECE2DC]/70 px-5 py-2 text-xs font-medium tracking-wide text-[#ECE2DC] transition-all duration-300 hover:bg-[#D7282F] hover:border-[#D7282F] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7282F]"
          >
            Reserve Table
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden items-center justify-center w-10 h-10 rounded-full border border-[#ECE2DC]/35 text-[#ECE2DC] hover:border-[#D7282F] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#160007] border-t border-[#ECE2DC]/15 px-6 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-left font-serif text-3xl transition-colors cursor-pointer ${
                  currentPage === item.id ? 'italic text-[#D7282F]' : 'text-[#ECE2DC]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-[#ECE2DC]/15">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReserve();
                }}
                className="w-full rounded-full bg-[#D7282F] px-5 py-3 text-sm font-medium text-[#ECE2DC] cursor-pointer"
              >
                Reserve a Table
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
