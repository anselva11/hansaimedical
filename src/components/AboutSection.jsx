import { motion } from 'framer-motion';
import { HeartHandshake, Award, ShieldCheck, Activity, MapPin } from 'lucide-react';
import { CORE_VALUES } from '../data/hansaiData';

const ICON_MAP = {
  HeartHandshake,
  Award,
  ShieldCheck,
  Activity,
  MapPin,
};

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-b border-hansai-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded border border-hansai-border shadow-editorial-lg">
              <img
                src="/assets/about-medical-team.jpg"
                alt="Hansai Medical Center Doctors and Healthcare Professionals"
                className="w-full h-[380px] sm:h-[460px] object-cover object-top"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#09264D]/90 via-[#09264D]/50 to-transparent p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  Multidisciplinary Care Teams
                </p>
                <p className="text-white font-semibold text-base mt-1">
                  Dedicated physicians, nurses, and allied medical staff united by clinical integrity.
                </p>
              </div>
            </div>

            {/* Subtle architectural accent card */}
            <div className="hidden sm:block absolute -bottom-5 -right-5 bg-hansai-navy text-white px-6 py-4 rounded shadow-editorial border border-white/10">
              <p className="text-xs uppercase tracking-widest text-white/70">Network Scope</p>
              <p className="text-lg font-bold mt-0.5">Bogor · Samarinda</p>
            </div>
          </motion.div>

          {/* Content & Values Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-red mb-3">
              <span className="w-6 h-0.5 bg-hansai-red" />
              <span>About Hansai Medical Center</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-hansai-navy tracking-tight leading-tight mb-5">
              Healthcare Built Around People.
            </h2>

            <p className="text-base sm:text-lg text-hansai-muted leading-relaxed mb-8">
              Hansai Medical Center is a healthcare organization committed to delivering quality medical
              services through modern healthcare facilities, professional medical teams, and
              patient-focused care.
            </p>

            {/* Core Values Grid */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-hansai-navy">
                Our Core Organizational Values
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CORE_VALUES.map((value, idx) => {
                  const Icon = ICON_MAP[value.icon] || ShieldCheck;
                  return (
                    <motion.div
                      key={value.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className={`p-4 rounded border border-hansai-border bg-hansai-gray/70 hover:bg-white hover:border-hansai-blue/40 transition-colors ${
                        idx === CORE_VALUES.length - 1 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded bg-white border border-hansai-border flex items-center justify-center shrink-0 text-hansai-blue">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-hansai-navy">{value.title}</h4>
                          <p className="text-xs text-hansai-muted leading-relaxed mt-1">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
