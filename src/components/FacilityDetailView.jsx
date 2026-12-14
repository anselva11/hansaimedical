import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Clock,
  Building2,
  Stethoscope,
  CheckCircle2,
  Calendar,
  ArrowRight,
  UserRound,
} from 'lucide-react';
import { FACILITIES, DOCTOR_PROFILES } from '../data/hansaiData';

export default function FacilityDetailView({
  facilityId,
  onBackHome,
  onSwitchFacility,
  onRequestAppointment,
}) {
  const facility = FACILITIES[facilityId];
  const siblingFacility = FACILITIES[facilityId === 'bogor' ? 'samarinda' : 'bogor'];
  const isHospital = facilityId === 'bogor';

  const [selectedSpaceIdx, setSelectedSpaceIdx] = useState(0);
  const activeSpace = facility.showcase[selectedSpaceIdx] || facility.showcase[0];
  const facilityDoctors = DOCTOR_PROFILES.filter((d) => d.facilityId === facilityId);

  return (
    <motion.div
      key={facilityId}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="bg-white"
    >
      {/* Facility Hero Banner */}
      <section className="relative bg-hansai-navy text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={facility.heroImage}
            alt={facility.fullName}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09264D]/95 via-[#09264D]/88 to-[#09264D]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          {/* Breadcrumb & Facility Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/85 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Hansai Medical Center Home</span>
            </button>

            <button
              type="button"
              onClick={() => onSwitchFacility(siblingFacility.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/20 rounded transition-colors"
            >
              <span>Switch to {siblingFacility.fullName}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest rounded mb-4">
              {isHospital ? (
                <Building2 className="w-3.5 h-3.5 text-hansai-red" />
              ) : (
                <Stethoscope className="w-3.5 h-3.5 text-sky-300" />
              )}
              <span>
                {facility.code} · {facility.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
              {facility.name}
            </h1>

            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-sky-200 mb-6">
              <MapPin className="w-4 h-4 text-hansai-red shrink-0" />
              <span>{facility.location}</span>
            </div>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8">
              {facility.extendedOverview}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onRequestAppointment(facility.id)}
                className="inline-flex items-center gap-2 bg-hansai-red hover:bg-hansai-red-dark text-white text-sm font-bold px-6 py-3.5 rounded transition-colors shadow"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Appointment at {facility.name}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Spaces Gallery */}
      <section className="py-16 lg:py-24 bg-hansai-gray border-b border-hansai-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-hansai-red mb-2">
              {facility.category} Environment
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-hansai-navy">
              Facility Showcase &amp; Clinical Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 bg-white border border-hansai-border rounded overflow-hidden shadow-editorial">
              <div className="relative h-[320px] sm:h-[460px] bg-hansai-navy">
                <img
                  src={activeSpace.image}
                  alt={`${facility.name} — ${activeSpace.title}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#09264D]/90 via-[#09264D]/45 to-transparent p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    {facility.name}
                  </p>
                  <h3 className="text-xl font-bold mt-0.5">{activeSpace.title}</h3>
                  <p className="text-sm text-white/90 mt-1">{activeSpace.caption}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-2.5">
              {facility.showcase.map((space, idx) => (
                <button
                  key={space.title}
                  type="button"
                  onClick={() => setSelectedSpaceIdx(idx)}
                  className={`w-full text-left p-4 rounded border transition-all ${
                    selectedSpaceIdx === idx
                      ? 'bg-hansai-navy text-white border-hansai-navy shadow-sm'
                      : 'bg-white text-hansai-text border-hansai-border hover:border-hansai-blue/50'
                  }`}
                >
                  <p className="text-sm font-bold">{space.title}</p>
                  <p
                    className={`text-xs mt-1 line-clamp-2 ${
                      selectedSpaceIdx === idx ? 'text-white/80' : 'text-hansai-muted'
                    }`}
                  >
                    {space.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facility-Specific Medical Services */}
      <section className="py-16 lg:py-24 bg-white border-b border-hansai-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-hansai-red mb-2">
              {facility.category} Scope of Care
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-hansai-navy mb-3">
              Services Provided at {facility.fullName}
            </h2>
            <p className="text-sm sm:text-base text-hansai-muted">
              {isHospital
                ? 'Comprehensive hospital services encompassing general medicine, specialist consultations, inpatient care, outpatient clinics, emergency care, check-ups, and diagnostics.'
                : 'Dedicated outpatient medical clinic services tailored for primary care consultations, basic medical examinations, preventive screenings, and family and corporate healthcare.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {facility.services.map((service) => (
              <div
                key={service.name}
                className="p-6 rounded border border-hansai-border bg-hansai-gray/60 hover:bg-white hover:shadow-editorial transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-hansai-blue shrink-0" />
                    <h3 className="text-base font-bold text-hansai-navy">{service.name}</h3>
                  </div>
                  <p className="text-sm text-hansai-muted leading-relaxed mb-5">{service.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestAppointment(facility.id, service.name)}
                  className="text-xs font-bold text-hansai-blue hover:text-hansai-red text-left inline-flex items-center gap-1"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Doctors (Placeholder Slots) + Location Details */}
      <section className="py-16 lg:py-24 bg-hansai-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Assigned Doctors */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-hansai-red mb-2">
              Medical Professionals
            </p>
            <h2 className="text-2xl font-extrabold text-hansai-navy mb-6">
              Physicians Assigned to {facility.name}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {facilityDoctors.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white border border-hansai-border rounded p-4 flex items-start gap-4"
                >
                  <div className="w-16 h-20 rounded bg-hansai-gray border border-hansai-border overflow-hidden shrink-0">
                    {doc.photo ? (
                      <img
                        src={doc.photo}
                        alt={doc.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-hansai-navy/50">
                        <UserRound className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-hansai-blue">
                      {doc.slotLabel}
                    </span>
                    <h3 className="text-sm font-bold text-hansai-navy mt-0.5">{doc.name}</h3>
                    <p className="text-xs font-medium text-hansai-text mt-1">
                      {doc.specialization}
                    </p>
                    <p className="text-[11px] text-hansai-muted mt-1">{doc.credentials}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Facility Contact & Map Placeholder */}
          <div className="lg:col-span-5 bg-white border border-hansai-border rounded p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-hansai-red mb-2">
              Location &amp; Contact Placeholders
            </p>
            <h3 className="text-xl font-extrabold text-hansai-navy mb-5">{facility.fullName}</h3>

            <div className="space-y-4 text-sm text-hansai-text mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-hansai-red shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-hansai-navy uppercase">Address</p>
                  <p className="text-xs text-hansai-muted mt-0.5">
                    {facility.contactPlaceholder.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-hansai-blue shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-hansai-navy uppercase">Telephone</p>
                  <p className="text-xs text-hansai-muted mt-0.5">
                    {facility.contactPlaceholder.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-hansai-blue shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-hansai-navy uppercase">Email</p>
                  <p className="text-xs text-hansai-muted mt-0.5">
                    {facility.contactPlaceholder.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-hansai-blue shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-hansai-navy uppercase">Operating Hours</p>
                  <p className="text-xs text-hansai-muted mt-0.5">
                    {facility.contactPlaceholder.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded bg-hansai-gray border border-hansai-border text-xs text-hansai-muted mb-6">
              <strong className="text-hansai-navy block mb-1">
                {facility.contactPlaceholder.mapLabel}
              </strong>
              {facility.contactPlaceholder.coordinatesNote}
            </div>

            <button
              type="button"
              onClick={() => onRequestAppointment(facility.id)}
              className="w-full py-3 bg-hansai-red hover:bg-hansai-red-dark text-white text-sm font-bold rounded transition-colors"
            >
              Request Appointment at {facility.name}
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
