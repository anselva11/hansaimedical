import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, CheckCircle2, Building2, Stethoscope } from 'lucide-react';
import { FACILITIES } from '../data/hansaiData';

function FacilityCard({ facility, onOpenFacility, index }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentShowcase = facility.showcase[activeSlide] || facility.showcase[0];
  const isHospital = facility.id === 'bogor';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="bg-white border border-hansai-border rounded overflow-hidden shadow-editorial"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive Showcase Photography */}
        <div className={`lg:col-span-6 flex flex-col bg-hansai-gray ${!isHospital ? 'lg:order-2' : ''}`}>
          <div className="relative h-[300px] sm:h-[380px] lg:h-[420px] overflow-hidden bg-hansai-navy">
            <motion.img
              key={currentShowcase.title}
              src={currentShowcase.image}
              alt={`${facility.name} — ${currentShowcase.title}`}
              initial={{ opacity: 0.5, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09264D]/85 via-transparent to-transparent" />

            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span
                className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white rounded ${
                  isHospital ? 'bg-hansai-red' : 'bg-hansai-blue'
                }`}
              >
                {facility.code} · {facility.category}
              </span>
            </div>

            <div className="absolute bottom-4 inset-x-4 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                {currentShowcase.title}
              </p>
              <p className="text-sm text-white/90 mt-0.5 line-clamp-2">{currentShowcase.caption}</p>
            </div>
          </div>

          {/* Showcase Selector Strip */}
          <div className="p-4 border-t border-hansai-border bg-white">
            <p className="text-[11px] font-bold uppercase tracking-wider text-hansai-muted mb-2.5">
              Facility Spaces Showcase ({facility.showcase.length} Areas)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {facility.showcase.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded border transition-colors ${
                    activeSlide === idx
                      ? 'bg-hansai-navy text-white border-hansai-navy'
                      : 'bg-hansai-gray text-hansai-text border-hansai-border hover:border-hansai-blue/50'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Facility Identity & Services */}
        <div className={`lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between ${!isHospital ? 'lg:order-1' : ''}`}>
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-blue mb-2">
              {isHospital ? (
                <Building2 className="w-4 h-4 text-hansai-red" />
              ) : (
                <Stethoscope className="w-4 h-4 text-hansai-blue" />
              )}
              <span>{facility.category}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-hansai-navy tracking-tight">
              {facility.name}
            </h3>

            <div className="flex items-center gap-1.5 text-sm font-semibold text-hansai-muted mt-1.5 mb-5">
              <MapPin className="w-4 h-4 text-hansai-red shrink-0" />
              <span>{facility.location}</span>
            </div>

            <p className="text-base text-hansai-text leading-relaxed mb-7">{facility.description}</p>

            {/* Facility Services */}
            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-widest text-hansai-navy mb-3.5">
                Services Available at {facility.name}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {facility.services.map((service) => (
                  <div
                    key={service.name}
                    className="flex items-center gap-2.5 px-3 py-2 bg-hansai-gray rounded border border-hansai-border/70"
                  >
                    <CheckCircle2 className="w-4 h-4 text-hansai-blue shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-hansai-text">
                      {service.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-hansai-border flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-hansai-muted">
              Dedicated {facility.category.toLowerCase()} profile &amp; service directory
            </span>
            <button
              type="button"
              onClick={() => onOpenFacility(facility.id)}
              className={`inline-flex items-center gap-2 text-sm font-semibold text-white px-6 py-3 rounded transition-colors ${
                isHospital
                  ? 'bg-hansai-navy hover:bg-hansai-blue'
                  : 'bg-hansai-blue hover:bg-hansai-navy'
              }`}
            >
              <span>{facility.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function FacilitiesSection({ onOpenFacility }) {
  return (
    <section id="facilities" className="py-20 lg:py-28 bg-hansai-gray border-b border-hansai-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-red mb-3">
            <span className="w-6 h-0.5 bg-hansai-red" />
            <span>Our Healthcare Facilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-hansai-navy tracking-tight mb-4">
            Two Distinct Facilities Serving Bogor &amp; Samarinda.
          </h2>
          <p className="text-base text-hansai-muted leading-relaxed">
            Hansai Medical Center operates a comprehensive hospital in Bogor, West Java and a
            dedicated outpatient medical clinic in Samarinda, East Kalimantan—each structured around
            the clinical services appropriate to its setting.
          </p>
        </motion.div>

        {/* Facility Showcase Cards */}
        <div className="space-y-10">
          <FacilityCard facility={FACILITIES.bogor} onOpenFacility={onOpenFacility} index={0} />
          <FacilityCard facility={FACILITIES.samarinda} onOpenFacility={onOpenFacility} index={1} />
        </div>
      </div>
    </section>
  );
}
