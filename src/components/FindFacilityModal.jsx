import { motion, AnimatePresence } from 'framer-motion';
import { X, Building2, Stethoscope, MapPin, ArrowRight } from 'lucide-react';
import { FACILITIES } from '../data/hansaiData';

export default function FindFacilityModal({ isOpen, onClose, onSelectFacility, onViewLocations }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#09264D]/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="bg-white border border-hansai-border rounded max-w-3xl w-full p-6 sm:p-8 shadow-editorial-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-hansai-red">
                  Hansai Healthcare Network
                </p>
                <h2 className="text-2xl font-extrabold text-hansai-navy mt-1">
                  Find a Hansai Facility
                </h2>
                <p className="text-sm text-hansai-muted mt-1">
                  Choose the facility suited to your medical needs in Bogor or Samarinda.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded border border-hansai-border text-hansai-muted hover:text-hansai-navy"
                aria-label="Close facility finder"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              {['bogor', 'samarinda'].map((key) => {
                const fac = FACILITIES[key];
                const isHospital = key === 'bogor';
                return (
                  <div
                    key={fac.id}
                    className="border border-hansai-border rounded overflow-hidden bg-hansai-gray/50 flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-40 overflow-hidden bg-hansai-navy relative">
                        <img
                          src={fac.heroImage}
                          alt={fac.fullName}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white rounded ${
                            isHospital ? 'bg-hansai-red' : 'bg-hansai-blue'
                          }`}
                        >
                          {fac.category}
                        </span>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center gap-2 text-xs font-bold text-hansai-blue mb-1">
                          {isHospital ? (
                            <Building2 className="w-4 h-4 text-hansai-red" />
                          ) : (
                            <Stethoscope className="w-4 h-4 text-hansai-blue" />
                          )}
                          <span>{fac.code}</span>
                        </div>
                        <h3 className="text-lg font-extrabold text-hansai-navy">{fac.name}</h3>
                        <p className="text-xs font-semibold text-hansai-muted flex items-center gap-1 mt-1 mb-3">
                          <MapPin className="w-3.5 h-3.5 text-hansai-red" />
                          {fac.location}
                        </p>
                        <p className="text-xs text-hansai-text leading-relaxed">
                          {fac.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectFacility(fac.id);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-hansai-navy hover:bg-hansai-blue text-white text-xs font-bold rounded transition-colors"
                      >
                        <span>{fac.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-hansai-border flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-hansai-muted">
                Want to view map placeholders and regional details side by side?
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewLocations();
                }}
                className="text-xs font-bold text-hansai-blue hover:text-hansai-red transition-colors"
              >
                Go to Interactive Locations Section →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
