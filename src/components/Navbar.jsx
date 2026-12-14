import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Building2, ChevronRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/hansaiData';

export default function Navbar({ activeView, onNavigateSection, onOpenFacility, onFindFacility }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-hansai-border'
          : 'bg-white border-b border-hansai-border'
      }`}
    >
      {/* Corporate Utility Bar */}
      <div className="hidden lg:block bg-hansai-navy text-white text-xs">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6 text-white/85">
            <span className="font-medium tracking-wide text-white">{BRAND.tagline}</span>
            <span className="h-3 w-px bg-white/20" />
            <button
              type="button"
              onClick={() => onOpenFacility('bogor')}
              className={`inline-flex items-center gap-1.5 hover:text-white transition-colors ${
                activeView === 'bogor' ? 'text-white font-semibold underline underline-offset-4' : ''
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-hansai-red" />
              <span>Hansai Hospital — Bogor</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenFacility('samarinda')}
              className={`inline-flex items-center gap-1.5 hover:text-white transition-colors ${
                activeView === 'samarinda' ? 'text-white font-semibold underline underline-offset-4' : ''
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-sky-300" />
              <span>Hansai Medical Clinic — Samarinda</span>
            </button>
          </div>
          <div className="text-white/75 tracking-wide">
            Healthcare Network · Indonesia
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 text-left focus:outline-none group"
          aria-label="Hansai Medical Center Home"
        >
          <img
            src={BRAND.logoUrl}
            alt="Hansai Medical Center Official Logo"
            className="h-14 w-auto object-contain"
          />
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="text-sm font-semibold text-hansai-text hover:text-hansai-blue transition-colors py-2 relative group"
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-hansai-red scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
            </button>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onFindFacility}
            className="hidden sm:inline-flex items-center gap-2 bg-hansai-red hover:bg-hansai-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors shadow-sm"
          >
            <MapPin className="w-4 h-4" />
            <span>Find a Facility</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2.5 rounded border border-hansai-border text-hansai-navy hover:bg-hansai-gray transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-white border-t border-hansai-border overflow-hidden"
          >
            <div className="px-4 py-5 space-y-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="w-full flex items-center justify-between px-3 py-3 text-left text-sm font-semibold text-hansai-text hover:bg-hansai-gray hover:text-hansai-navy rounded transition-colors"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-hansai-muted" />
                </button>
              ))}

              <div className="pt-4 mt-3 border-t border-hansai-border space-y-2">
                <p className="px-3 text-xs font-bold uppercase tracking-wider text-hansai-muted">
                  Our Facilities
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenFacility('bogor');
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-hansai-navy bg-hansai-gray rounded"
                >
                  <span>Hansai Hospital — Bogor</span>
                  <span className="text-xs font-semibold text-hansai-blue">Hospital</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenFacility('samarinda');
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-hansai-navy bg-hansai-gray rounded"
                >
                  <span>Hansai Medical Clinic — Samarinda</span>
                  <span className="text-xs font-semibold text-hansai-blue">Clinic</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onFindFacility();
                  }}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-hansai-red hover:bg-hansai-red-dark text-white text-sm font-semibold px-5 py-3 rounded transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Find a Facility</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
