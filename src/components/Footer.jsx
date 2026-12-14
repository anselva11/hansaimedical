import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, MapPin, Mail, Phone, Globe, X } from 'lucide-react';
import { BRAND } from '../data/hansaiData';

const QUICK_LINKS = [
  { label: 'About Us', id: 'about' },
  { label: 'Our Facilities', id: 'facilities' },
  { label: 'Medical Services', id: 'services' },
  { label: 'Our Doctors', id: 'doctors' },
  { label: 'News & Updates', id: 'news' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer({ onNavigateSection, onOpenFacility }) {
  const [legalModal, setLegalModal] = useState(null);

  return (
    <footer className="bg-hansai-navy text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-block bg-white px-4 py-3 rounded shadow-sm">
              <img
                src={BRAND.logoUrl}
                alt="Hansai Medical Center Official Logo"
                className="h-14 w-auto object-contain"
              />
            </div>

            <div>
              <p className="text-sm font-bold tracking-wider uppercase text-white">
                {BRAND.name}
              </p>
              <p className="text-sm text-sky-300 font-semibold mt-1">
                &ldquo;{BRAND.tagline}&rdquo;
              </p>
            </div>

            <p className="text-xs text-white/75 leading-relaxed max-w-sm">
              Delivering trusted hospital care in Bogor, West Java and accessible outpatient clinic
              services in Samarinda, East Kalimantan under one unified healthcare standard.
            </p>

            {/* Social Media Channel Placeholders */}
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/60 mb-2.5">
                Official Channels (Links Pending Confirmation)
              </p>
              <div className="flex items-center gap-2.5">
                {['Instagram', 'LinkedIn', 'YouTube'].map((channel) => (
                  <button
                    key={channel}
                    type="button"
                    onClick={() => setLegalModal('social')}
                    className="px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/15 rounded transition-colors"
                  >
                    {channel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/70 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(item.id)}
                    className="text-white/85 hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Facilities */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/70 mb-4">
              Our Facilities
            </h3>
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => onOpenFacility('bogor')}
                className="w-full text-left p-3.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-hansai-red uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Hospital</span>
                </div>
                <p className="text-sm font-bold text-white mt-1">Hansai Hospital — Bogor</p>
                <p className="text-xs text-white/70 mt-0.5">Bogor, West Java, Indonesia</p>
              </button>

              <button
                type="button"
                onClick={() => onOpenFacility('samarinda')}
                className="w-full text-left p-3.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-sky-300 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Medical Clinic</span>
                </div>
                <p className="text-sm font-bold text-white mt-1">Hansai Medical Clinic — Samarinda</p>
                <p className="text-xs text-white/70 mt-0.5">Samarinda, East Kalimantan, Indonesia</p>
              </button>
            </div>
          </div>

          {/* Corporate Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/70 mb-4">
              Corporate Contact
            </h3>
            <ul className="space-y-3 text-xs text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-hansai-red shrink-0 mt-0.5" />
                <span>{BRAND.corporateAddressPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                <span>{BRAND.corporatePhonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                <span>{BRAND.corporateEmailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                <span>Indonesia Healthcare Network</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-hansai-navy-dark border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2026 Hansai Medical Center. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Legal / Channel Placeholder Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLegalModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="bg-white text-hansai-text rounded max-w-md w-full p-6 shadow-editorial-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-extrabold text-hansai-navy">
                  {legalModal === 'privacy'
                    ? 'Privacy Policy (Placeholder)'
                    : legalModal === 'terms'
                    ? 'Terms & Conditions (Placeholder)'
                    : 'Official Social Media Channels'}
                </h4>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="p-1 text-hansai-muted hover:text-hansai-navy"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-hansai-muted leading-relaxed mb-5">
                {legalModal === 'social'
                  ? 'Official social media URLs for Hansai Medical Center, Hansai Hospital Bogor, and Hansai Medical Clinic Samarinda will be linked here upon confirmation.'
                  : 'Full corporate legal documentation and patient data protection policies for Hansai Medical Center will be published in this section upon final compliance review.'}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="px-4 py-2 text-xs font-bold text-white bg-hansai-navy rounded"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
