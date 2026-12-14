import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/hansaiData';

export default function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-28 bg-white border-b border-hansai-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-red mb-3">
              <span className="w-6 h-0.5 bg-hansai-red" />
              <span>Why Choose Hansai</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-hansai-navy tracking-tight mb-5">
              Committed to Better Healthcare.
            </h2>

            <p className="text-base text-hansai-muted leading-relaxed mb-8">
              Whether visiting Hansai Hospital in Bogor for specialist and inpatient care or Hansai
              Medical Clinic in Samarinda for outpatient family medicine, patients experience one
              consistent standard of clinical care and hospitality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="border-l-2 border-hansai-blue pl-4 py-1"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-hansai-red shrink-0" />
                    <h3 className="text-sm font-bold text-hansai-navy">{item.title}</h3>
                  </div>
                  <p className="text-xs text-hansai-muted leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Supporting Editorial Photography Stack */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="overflow-hidden rounded border border-hansai-border shadow-editorial">
                <img
                  src="/assets/hansai-lobby.jpeg"
                  alt="Hansai Medical Center Main Lobby and Reception"
                  className="w-full h-64 sm:h-72 object-cover"
                />
                <div className="p-4 bg-hansai-gray border-t border-hansai-border">
                  <p className="text-xs font-bold text-hansai-navy">Welcoming Patient Reception</p>
                  <p className="text-[11px] text-hansai-muted mt-0.5">
                    Organized registration and comfortable seating concourse.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 sm:mt-8">
              <div className="overflow-hidden rounded border border-hansai-border shadow-editorial">
                <img
                  src="/assets/hansai-inpatient-room.jpeg"
                  alt="Hansai Medical Center Inpatient Patient Room"
                  className="w-full h-64 sm:h-72 object-cover"
                />
                <div className="p-4 bg-hansai-gray border-t border-hansai-border">
                  <p className="text-xs font-bold text-hansai-navy">Attentive Clinical Nursing</p>
                  <p className="text-[11px] text-hansai-muted mt-0.5">
                    Patient-centered rooms designed for calm recovery.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
