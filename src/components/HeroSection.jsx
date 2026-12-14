import { motion } from 'framer-motion';
import { ArrowRight, Building2, Stethoscope, ShieldCheck } from 'lucide-react';

export default function HeroSection({ onExploreFacilities, onDiscoverServices, onOpenFacility }) {
  return (
    <section
      id="home"
      className="relative min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden bg-hansai-navy"
    >
      {/* Background Architectural Photograph */}
      <div className="absolute inset-0">
        <img
          src="/assets/hansai-hospital-bogor.jpeg"
          alt="Hansai Medical Center Modern Hospital Building"
          className="w-full h-full object-cover object-center"
        />
        {/* Rich Dark Navy Gradient Overlay for crisp corporate contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09264D]/95 via-[#09264D]/82 to-[#09264D]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09264D]/80 via-transparent to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-hansai-red" />
            <span>Hansai Medical Center · Indonesia</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.12] mb-6"
          >
            ADVANCING HEALTHCARE.
            <br />
            BUILDING A HEALTHIER FUTURE.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mb-9 font-normal"
          >
            At Hansai Medical Center, we are committed to providing accessible, professional, and
            patient-centered healthcare through modern medical facilities and dedicated healthcare
            professionals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreFacilities}
              className="inline-flex items-center gap-2.5 bg-hansai-red hover:bg-hansai-red-dark text-white font-semibold px-7 py-3.5 rounded transition-colors shadow-lg"
            >
              <span>Explore Our Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDiscoverServices}
              className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white hover:text-hansai-navy text-white border border-white/40 font-semibold px-7 py-3.5 rounded backdrop-blur-sm transition-colors"
            >
              <span>Discover Our Services</span>
            </button>
          </motion.div>
        </div>

        {/* Two-Facility Corporate Identity Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42 }}
          className="mt-14 pt-8 border-t border-white/20 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <button
            type="button"
            onClick={() => onOpenFacility('bogor')}
            className="text-left bg-white/95 hover:bg-white p-5 rounded border border-white/20 shadow-editorial transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-hansai-red">
                Facility 01 · Hospital
              </span>
              <Building2 className="w-4 h-4 text-hansai-navy group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h2 className="text-base font-bold text-hansai-navy">Hansai Hospital — Bogor</h2>
            <p className="text-xs text-hansai-muted mt-1">
              General hospital, specialist care, inpatient, outpatient &amp; emergency services in West Java.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onOpenFacility('samarinda')}
            className="text-left bg-white/95 hover:bg-white p-5 rounded border border-white/20 shadow-editorial transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-hansai-blue">
                Facility 02 · Medical Clinic
              </span>
              <Stethoscope className="w-4 h-4 text-hansai-blue group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h2 className="text-base font-bold text-hansai-navy">Hansai Medical Clinic — Samarinda</h2>
            <p className="text-xs text-hansai-muted mt-1">
              Outpatient clinic, general practitioner, health screening &amp; family care in East Kalimantan.
            </p>
          </button>

          <div className="bg-hansai-navy-dark/80 backdrop-blur-md p-5 rounded border border-white/15 text-white flex flex-col justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <ShieldCheck className="w-4 h-4" />
              <span>Corporate Standard</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-white mt-2">
                &ldquo;Your Health, Our Priority.&rdquo;
              </p>
              <p className="text-xs text-white/75 mt-1">
                One unified healthcare standard across distinct hospital and clinic care settings.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
