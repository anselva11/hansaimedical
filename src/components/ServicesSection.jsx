import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Stethoscope,
  UserCheck,
  Ambulance,
  BedDouble,
  ClipboardList,
  HeartPulse,
  Microscope,
  ShieldPlus,
  ArrowRight,
  X,
  Building2,
  MapPin,
} from 'lucide-react';
import { MEDICAL_SERVICES, FACILITIES } from '../data/hansaiData';

const SERVICE_ICONS = {
  Stethoscope,
  UserCheck,
  Ambulance,
  BedDouble,
  ClipboardList,
  HeartPulse,
  Microscope,
  ShieldPlus,
};

export default function ServicesSection({ onOpenFacility, onBookService }) {
  const [filter, setFilter] = useState('all');
  const [selectedService, setSelectedService] = useState(null);

  const visibleServices = MEDICAL_SERVICES.filter((service) => {
    if (filter === 'all') return true;
    return service.availableAt.includes(filter);
  });

  return (
    <section id="services" className="py-20 lg:py-28 bg-white border-b border-hansai-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-red mb-3">
              <span className="w-6 h-0.5 bg-hansai-red" />
              <span>Medical Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-hansai-navy tracking-tight mb-4">
              Clinical Services Aligned to Each Facility.
            </h2>
            <p className="text-base text-hansai-muted leading-relaxed">
              Every service listed below reflects the confirmed scope of either{' '}
              <strong className="text-hansai-navy">Hansai Hospital — Bogor</strong> or{' '}
              <strong className="text-hansai-navy">Hansai Medical Clinic — Samarinda</strong>.
              Filter by facility to view available care pathways.
            </p>
          </motion.div>

          {/* Facility Filter Tabs */}
          <div
            className="inline-flex flex-wrap gap-1.5 p-1.5 bg-hansai-gray border border-hansai-border rounded self-start lg:self-auto"
            role="tablist"
            aria-label="Filter medical services by facility"
          >
            {[
              { id: 'all', label: 'All Services' },
              { id: 'bogor', label: 'Hansai Hospital — Bogor' },
              { id: 'samarinda', label: 'Hansai Clinic — Samarinda' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs font-bold rounded transition-colors ${
                  filter === tab.id
                    ? 'bg-hansai-navy text-white shadow-sm'
                    : 'text-hansai-text hover:text-hansai-navy hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service) => {
              const Icon = SERVICE_ICONS[service.icon] || Stethoscope;
              const atBogor = service.availableAt.includes('bogor');
              const atSamarinda = service.availableAt.includes('samarinda');

              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white border border-hansai-border hover:border-hansai-blue/50 rounded p-6 flex flex-col justify-between shadow-sm hover:shadow-editorial transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded bg-hansai-gray group-hover:bg-hansai-navy text-hansai-navy group-hover:text-white border border-hansai-border flex items-center justify-center transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        {atBogor && (
                          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-hansai-navy/5 text-hansai-navy border border-hansai-navy/15 rounded">
                            Bogor Hospital
                          </span>
                        )}
                        {atSamarinda && (
                          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-hansai-blue/10 text-hansai-blue border border-hansai-blue/20 rounded">
                            Samarinda Clinic
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-hansai-navy mb-2.5">{service.title}</h3>
                    <p className="text-sm text-hansai-muted leading-relaxed mb-6">
                      {service.shortDescription}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-hansai-blue hover:text-hansai-red transition-colors pt-4 border-t border-hansai-border/80 w-full justify-between"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#09264D]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-hansai-border rounded max-w-lg w-full p-6 sm:p-8 shadow-editorial-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-hansai-red">
                    Medical Service Scope
                  </span>
                  <h3 className="text-2xl font-extrabold text-hansai-navy mt-1">
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="p-2 rounded border border-hansai-border text-hansai-muted hover:text-hansai-navy"
                  aria-label="Close service details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-hansai-text leading-relaxed mb-6">
                {selectedService.shortDescription}
              </p>

              <div className="space-y-3 mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-hansai-navy">
                  Facility Availability
                </p>

                {selectedService.availableAt.map((facId) => {
                  const fac = FACILITIES[facId];
                  return (
                    <div
                      key={facId}
                      className="p-4 rounded bg-hansai-gray border border-hansai-border flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        {facId === 'bogor' ? (
                          <Building2 className="w-4 h-4 text-hansai-red shrink-0 mt-0.5" />
                        ) : (
                          <MapPin className="w-4 h-4 text-hansai-blue shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="text-sm font-bold text-hansai-navy">{fac.fullName}</p>
                          <p className="text-xs text-hansai-muted mt-0.5">
                            {selectedService.facilityNotes[facId]}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedService(null);
                          onOpenFacility(facId);
                        }}
                        className="text-xs font-bold text-hansai-blue hover:underline shrink-0"
                      >
                        View Facility
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-hansai-border">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2.5 text-xs font-bold text-hansai-text border border-hansai-border rounded hover:bg-hansai-gray"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const defaultFacility = selectedService.availableAt[0];
                    setSelectedService(null);
                    onBookService(defaultFacility, selectedService.title);
                  }}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-hansai-red hover:bg-hansai-red-dark rounded transition-colors"
                >
                  Request Consultation
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
