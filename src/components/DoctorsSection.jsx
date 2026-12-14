import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Building2, MapPin, Info } from 'lucide-react';
import { DOCTOR_PROFILES } from '../data/hansaiData';

export default function DoctorsSection({ onRequestAppointment }) {
  const scrollRef = useRef(null);
  const [facilityFilter, setFacilityFilter] = useState('all');

  const filteredDoctors = DOCTOR_PROFILES.filter((doc) => {
    if (facilityFilter === 'all') return true;
    return doc.facilityId === facilityFilter;
  });

  const scrollByCard = (direction) => {
    if (!scrollRef.current) return;
    const offset = direction === 'next' ? 360 : -360;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section id="doctors" className="py-20 lg:py-28 bg-hansai-gray border-b border-hansai-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-red mb-3">
              <span className="w-6 h-0.5 bg-hansai-red" />
              <span>Our Medical Professionals</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-hansai-navy tracking-tight mb-3">
              Dedicated Doctors &amp; Specialists.
            </h2>
            <p className="text-base text-hansai-muted leading-relaxed">
              Meet the medical professionals across Hansai Hospital Bogor and Hansai Medical Clinic
              Samarinda committed to attentive, patient-centered care.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 bg-white border border-hansai-border rounded">
              {[
                { id: 'all', label: 'All Doctors' },
                { id: 'bogor', label: 'Bogor Hospital' },
                { id: 'samarinda', label: 'Samarinda Clinic' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFacilityFilter(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded transition-colors ${
                    facilityFilter === tab.id
                      ? 'bg-hansai-navy text-white'
                      : 'text-hansai-text hover:bg-hansai-gray'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard('prev')}
                className="w-10 h-10 rounded bg-white border border-hansai-border hover:border-hansai-navy text-hansai-navy flex items-center justify-center transition-colors"
                aria-label="Scroll previous doctors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard('next')}
                className="w-10 h-10 rounded bg-white border border-hansai-border hover:border-hansai-navy text-hansai-navy flex items-center justify-center transition-colors"
                aria-label="Scroll next doctors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Credentials & Schedule Placeholder Notice */}
        <div className="mb-8 px-4 py-3 bg-white border border-hansai-border rounded flex items-start sm:items-center gap-3 text-xs text-hansai-muted">
          <Info className="w-4 h-4 text-hansai-blue shrink-0 mt-0.5 sm:mt-0" />
          <p>
            Physician portraits and badge profiles are displayed below. Official license numbers
            (STR/SIP) and detailed consultation hours remain marked as placeholders until confirmed
            by facility administration.
          </p>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-4"
        >
          {filteredDoctors.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="snap-start shrink-0 w-[300px] sm:w-[325px] bg-white border border-hansai-border rounded overflow-hidden shadow-sm hover:shadow-editorial transition-shadow flex flex-col group"
            >
              {/* Doctor Portrait Photography */}
              <div className="relative h-80 bg-[#EEF2F7] overflow-hidden border-b border-hansai-border">
                <img
                  src={doc.photo}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#09264D]/65 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-hansai-navy/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider rounded">
                  {doc.slotLabel}
                </span>
              </div>

              {/* Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-hansai-navy leading-snug">
                    {doc.name}
                  </h3>
                  <p className="text-sm font-semibold text-hansai-blue mt-1">
                    {doc.specialization}
                  </p>
                  <p className="text-xs text-hansai-muted mt-2 leading-relaxed">
                    {doc.credentials}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-hansai-border space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-hansai-text">
                    {doc.facilityId === 'bogor' ? (
                      <Building2 className="w-4 h-4 text-hansai-red shrink-0" />
                    ) : (
                      <MapPin className="w-4 h-4 text-hansai-blue shrink-0" />
                    )}
                    <span>{doc.facilityName}</span>
                  </div>
                  <p className="text-[11px] text-hansai-muted">{doc.schedulePlaceholder}</p>
                  <button
                    type="button"
                    onClick={() => onRequestAppointment(doc.facilityId)}
                    className="w-full mt-2 py-2.5 text-xs font-bold text-hansai-navy bg-hansai-gray hover:bg-hansai-navy hover:text-white border border-hansai-border rounded transition-colors"
                  >
                    Inquire Consultation
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
