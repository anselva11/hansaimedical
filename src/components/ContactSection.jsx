import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, AlertCircle, Building2, Stethoscope, Send } from 'lucide-react';
import { FACILITIES } from '../data/hansaiData';

export default function ContactSection({ preselectedFacility, preselectedService }) {
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    facility: preselectedFacility || 'bogor',
    preferredDate: '',
    medicalService: '',
    message: '',
  });
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  const selectedFacilityObj = FACILITIES[formData.facility];
  const facilityServiceOptions = selectedFacilityObj.services.map((s) => s.name);

  useEffect(() => {
    if (preselectedFacility && FACILITIES[preselectedFacility]) {
      const validServices = FACILITIES[preselectedFacility].services.map((s) => s.name);
      setFormData((prev) => ({
        ...prev,
        facility: preselectedFacility,
        medicalService:
          preselectedService && validServices.includes(preselectedService)
            ? preselectedService
            : validServices[0] || '',
      }));
    }
  }, [preselectedFacility, preselectedService]);

  const handleFacilityChange = (newFacilityId) => {
    const newOptions = FACILITIES[newFacilityId].services.map((s) => s.name);
    setFormData((prev) => ({
      ...prev,
      facility: newFacilityId,
      medicalService: newOptions.includes(prev.medicalService) ? prev.medicalService : newOptions[0],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedReceipt({
      ...formData,
      facilityLabel: FACILITIES[formData.facility].fullName,
      serviceLabel: formData.medicalService || facilityServiceOptions[0],
      submittedAt: new Date().toLocaleString(),
    });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-hansai-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Context & Facility Contact Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-hansai-red mb-3">
                <span className="w-6 h-0.5 bg-hansai-red" />
                <span>Contact &amp; Appointment</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-hansai-navy tracking-tight mb-4">
                Request an Appointment Inquiry.
              </h2>
              <p className="text-base text-hansai-muted leading-relaxed">
                Select your preferred Hansai facility and medical service below. Our patient
                coordination team reviews every inquiry prior to confirming a schedule.
              </p>
            </div>

            {/* Facility Contact Placeholder Cards */}
            <div className="space-y-4">
              <div className="bg-white border border-hansai-border rounded p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-hansai-red mb-1.5">
                  <Building2 className="w-4 h-4" />
                  <span>Hospital Facility</span>
                </div>
                <h3 className="text-base font-bold text-hansai-navy">Hansai Hospital — Bogor</h3>
                <p className="text-xs text-hansai-muted mt-1.5">
                  {FACILITIES.bogor.contactPlaceholder.address}
                </p>
                <p className="text-xs text-hansai-muted mt-1">
                  {FACILITIES.bogor.contactPlaceholder.phone}
                </p>
                <p className="text-xs text-hansai-muted mt-1">
                  {FACILITIES.bogor.contactPlaceholder.hours}
                </p>
              </div>

              <div className="bg-white border border-hansai-border rounded p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-hansai-blue mb-1.5">
                  <Stethoscope className="w-4 h-4" />
                  <span>Outpatient Clinic Facility</span>
                </div>
                <h3 className="text-base font-bold text-hansai-navy">
                  Hansai Medical Clinic — Samarinda
                </h3>
                <p className="text-xs text-hansai-muted mt-1.5">
                  {FACILITIES.samarinda.contactPlaceholder.address}
                </p>
                <p className="text-xs text-hansai-muted mt-1">
                  {FACILITIES.samarinda.contactPlaceholder.phone}
                </p>
                <p className="text-xs text-hansai-muted mt-1">
                  {FACILITIES.samarinda.contactPlaceholder.hours}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Appointment Request Demonstration Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 bg-white border border-hansai-border rounded p-6 sm:p-10 shadow-editorial"
          >
            {/* Demonstration Form Notice */}
            <div className="mb-6 px-4 py-3 bg-[#F0F4F9] border border-hansai-blue/25 rounded flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-hansai-blue shrink-0 mt-0.5" />
              <div className="text-xs text-hansai-text leading-relaxed">
                <strong className="text-hansai-navy">Demonstration Form Preview:</strong> This
                appointment request interface demonstrates structured patient intake before backend
                scheduling integration is connected.
              </div>
            </div>

            {submittedReceipt ? (
              <div className="py-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Demonstration Request Recorded Locally
                    </p>
                    <h3 className="text-xl font-extrabold text-hansai-navy">
                      Appointment Request Preview
                    </h3>
                  </div>
                </div>

                <div className="bg-hansai-gray border border-hansai-border rounded p-5 text-sm space-y-2.5">
                  <div className="flex justify-between gap-4 border-b border-hansai-border pb-2">
                    <span className="text-hansai-muted">Patient Name</span>
                    <span className="font-bold text-hansai-navy">{submittedReceipt.patientName}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-hansai-border pb-2">
                    <span className="text-hansai-muted">Selected Facility</span>
                    <span className="font-bold text-hansai-navy">
                      {submittedReceipt.facilityLabel}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-hansai-border pb-2">
                    <span className="text-hansai-muted">Medical Service</span>
                    <span className="font-bold text-hansai-navy">
                      {submittedReceipt.serviceLabel}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-hansai-border pb-2">
                    <span className="text-hansai-muted">Preferred Date</span>
                    <span className="font-bold text-hansai-navy">
                      {submittedReceipt.preferredDate}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-hansai-muted">Contact Email / Phone</span>
                    <span className="font-semibold text-hansai-text text-right">
                      {submittedReceipt.email} · {submittedReceipt.phone}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-hansai-muted leading-relaxed">
                  <strong>Important Disclaimer:</strong> Submitting this demonstration form does not
                  create a confirmed medical booking. All actual appointment requests require direct
                  confirmation from {submittedReceipt.facilityLabel}.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedReceipt(null);
                    setFormData((prev) => ({
                      ...prev,
                      patientName: '',
                      email: '',
                      phone: '',
                      preferredDate: '',
                      message: '',
                    }));
                  }}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-hansai-navy hover:bg-hansai-blue rounded transition-colors"
                >
                  Submit Another Demonstration Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patientName"
                      className="block text-xs font-bold uppercase tracking-wider text-hansai-navy mb-2"
                    >
                      Patient Name *
                    </label>
                    <input
                      id="patientName"
                      type="text"
                      required
                      placeholder="Full name of patient"
                      value={formData.patientName}
                      onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-white border border-hansai-border rounded focus:outline-none focus:border-hansai-blue"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-hansai-navy mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="patient@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-white border border-hansai-border rounded focus:outline-none focus:border-hansai-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-hansai-navy mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="+62 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-white border border-hansai-border rounded focus:outline-none focus:border-hansai-blue"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs font-bold uppercase tracking-wider text-hansai-navy mb-2"
                    >
                      Preferred Appointment Date *
                    </label>
                    <div className="relative">
                      <input
                        id="preferredDate"
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-white border border-hansai-border rounded focus:outline-none focus:border-hansai-blue"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="facility"
                      className="block text-xs font-bold uppercase tracking-wider text-hansai-navy mb-2"
                    >
                      Select Facility *
                    </label>
                    <select
                      id="facility"
                      value={formData.facility}
                      onChange={(e) => handleFacilityChange(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-white border border-hansai-border rounded focus:outline-none focus:border-hansai-blue font-semibold text-hansai-navy"
                    >
                      <option value="bogor">Hansai Hospital — Bogor</option>
                      <option value="samarinda">Hansai Medical Clinic — Samarinda</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="medicalService"
                      className="block text-xs font-bold uppercase tracking-wider text-hansai-navy mb-2"
                    >
                      Medical Service ({selectedFacilityObj.category}) *
                    </label>
                    <select
                      id="medicalService"
                      required
                      value={formData.medicalService || facilityServiceOptions[0]}
                      onChange={(e) => setFormData({ ...formData, medicalService: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-white border border-hansai-border rounded focus:outline-none focus:border-hansai-blue"
                    >
                      {facilityServiceOptions.map((serviceName) => (
                        <option key={serviceName} value={serviceName}>
                          {serviceName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-hansai-navy mb-2"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="Share preferred consultation time, symptoms, or inquiry notes..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-sm bg-white border border-hansai-border rounded focus:outline-none focus:border-hansai-blue resize-none"
                  />
                </div>

                <div className="pt-2 space-y-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-hansai-red hover:bg-hansai-red-dark text-white text-sm font-bold px-8 py-3.5 rounded transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Request an Appointment</span>
                  </button>

                  <p className="text-xs text-hansai-muted leading-relaxed flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-hansai-blue shrink-0 mt-0.5" />
                    <span>
                      <strong>Confirmation Notice:</strong> All appointment requests require direct
                      confirmation from the selected Hansai facility before your visit is finalized.
                    </span>
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
