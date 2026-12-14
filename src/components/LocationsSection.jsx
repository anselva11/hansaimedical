import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Building2, Stethoscope, X, Info } from 'lucide-react';
import { FACILITIES } from '../data/hansaiData';

export default function LocationsSection({ onOpenFacility }) {
  const [activeFacilityId, setActiveFacilityId] = useState('bogor');
  const [directionsModal, setDirectionsModal] = useState(null);

  const activeFacility = FACILITIES[activeFacilityId];

  return (
    <section id="locations" className="py-20 lg:py-28 bg-hansai-gray border-b border-hansai-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-red mb-3">
            <span className="w-6 h-0.5 bg-hansai-red" />
            <span>Our Locations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-hansai-navy tracking-tight mb-4">
            Two Healthcare Locations Across Indonesia.
          </h2>
          <p className="text-base text-hansai-muted leading-relaxed">
            Select a facility to review its profile and location placeholders. Verified street
            addresses, telephone numbers, operating hours, and live map embeds will be published
            here once confirmed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Facility Location Cards */}
          <div className="lg:col-span-6 space-y-5">
            {['bogor', 'samarinda'].map((facKey) => {
              const fac = FACILITIES[facKey];
              const isActive = activeFacilityId === facKey;
              const isHospital = facKey === 'bogor';

              return (
                <div
                  key={fac.id}
                  onClick={() => setActiveFacilityId(facKey)}
                  className={`cursor-pointer rounded border p-6 sm:p-7 transition-all ${
                    isActive
                      ? 'bg-white border-hansai-navy shadow-editorial ring-1 ring-hansai-navy/10'
                      : 'bg-white/80 border-hansai-border hover:bg-white hover:border-hansai-blue/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        {isHospital ? (
                          <Building2 className="w-4 h-4 text-hansai-red" />
                        ) : (
                          <Stethoscope className="w-4 h-4 text-hansai-blue" />
                        )}
                        <span className="text-[11px] font-bold uppercase tracking-wider text-hansai-blue">
                          {fac.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-extrabold text-hansai-navy uppercase tracking-tight">
                        {fac.name}
                      </h3>
                      <p className="text-sm font-semibold text-hansai-muted mt-0.5">
                        {fac.location}
                      </p>
                    </div>

                    <span
                      className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${
                        isActive ? 'bg-hansai-navy text-white' : 'bg-hansai-gray text-hansai-muted'
                      }`}
                    >
                      {isActive ? 'Selected' : 'Select'}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm text-hansai-text border-t border-hansai-border pt-4 mb-5">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-hansai-red shrink-0 mt-0.5" />
                      <span className="text-hansai-muted">{fac.contactPlaceholder.address}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-hansai-blue shrink-0 mt-0.5" />
                      <span className="text-hansai-muted">{fac.contactPlaceholder.phone}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-hansai-blue shrink-0 mt-0.5" />
                      <span className="text-hansai-muted">{fac.contactPlaceholder.hours}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDirectionsModal(fac);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-hansai-navy hover:bg-hansai-blue rounded transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenFacility(fac.id);
                      }}
                      className="px-4 py-2 text-xs font-bold text-hansai-navy border border-hansai-border hover:border-hansai-navy rounded transition-colors"
                    >
                      View Facility Page
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Google Maps Integration Placeholder */}
          <div className="lg:col-span-6 bg-white border border-hansai-border rounded overflow-hidden shadow-editorial flex flex-col">
            <div className="px-6 py-4 bg-hansai-navy text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
                  Interactive Map Integration Placeholder
                </p>
                <h3 className="text-base font-bold mt-0.5">{activeFacility.fullName}</h3>
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/10 border border-white/20 rounded">
                {activeFacility.category}
              </span>
            </div>

            <div className="relative flex-1 min-h-[340px] bg-architectural-grid bg-[#F0F4F9] flex flex-col items-center justify-center p-8 text-center">
              {/* Architectural Map Pin Preview */}
              <div className="w-16 h-16 rounded-full bg-white border-2 border-hansai-navy shadow-editorial flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7 text-hansai-red" />
              </div>

              <p className="text-base font-bold text-hansai-navy">
                {activeFacility.contactPlaceholder.mapLabel}
              </p>
              <p className="text-xs text-hansai-muted max-w-md mt-2 leading-relaxed">
                {activeFacility.contactPlaceholder.coordinatesNote}
              </p>

              <div className="mt-6 w-full max-w-md bg-white border border-hansai-border rounded p-4 text-left space-y-2 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-hansai-blue">
                  Confirmed Regional City
                </p>
                <p className="text-sm font-bold text-hansai-navy">{activeFacility.location}</p>
                <p className="text-xs text-hansai-muted">{activeFacility.contactPlaceholder.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Directions Placeholder Modal */}
      <AnimatePresence>
        {directionsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#09264D]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setDirectionsModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="bg-white border border-hansai-border rounded max-w-md w-full p-6 shadow-editorial-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded bg-hansai-gray border border-hansai-border flex items-center justify-center text-hansai-navy">
                    <Info className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-hansai-red">
                      Navigation Notice
                    </p>
                    <h3 className="text-lg font-bold text-hansai-navy">
                      {directionsModal.fullName}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDirectionsModal(null)}
                  className="p-1.5 text-hansai-muted hover:text-hansai-navy"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-hansai-muted leading-relaxed mb-4">
                Exact street address and Google Maps navigation pin for{' '}
                <strong className="text-hansai-navy">{directionsModal.fullName}</strong> are
                currently marked as placeholders pending official address confirmation.
              </p>

              <div className="p-3.5 bg-hansai-gray border border-hansai-border rounded text-xs text-hansai-text mb-5 space-y-1">
                <p className="font-bold text-hansai-navy">Region: {directionsModal.location}</p>
                <p className="text-hansai-muted">{directionsModal.contactPlaceholder.address}</p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setDirectionsModal(null)}
                  className="px-5 py-2 text-xs font-bold text-white bg-hansai-navy hover:bg-hansai-blue rounded"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
