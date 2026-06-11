import React, { useState, useEffect } from "react";
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  BookmarkCheck,
  Phone,
  Mail,
  User,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HUBS_DATA } from "../data";

export default function RegisterModal({
  isOpen,
  onClose,
  onSubmitSuccess,
  preselectedHub = null,
  editRegistration = null,
}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    domicile: "",
    selectedHub: "business",
    experienceLevel: "beginner",
    portfolioUrl: "",
    motivation: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editRegistration) {
      setFormData({
        fullName: editRegistration.fullName,
        email: editRegistration.email,
        whatsapp: editRegistration.whatsapp,
        domicile: editRegistration.domicile,
        selectedHub: editRegistration.selectedHub,
        experienceLevel: editRegistration.experienceLevel,
        portfolioUrl: editRegistration.portfolioUrl,
        motivation: editRegistration.motivation,
      });
      setStep(1);
    } else if (preselectedHub) {
      setFormData((prev) => ({ ...prev, selectedHub: preselectedHub }));
      setStep(1);
    } else {
      setFormData({
        fullName: "",
        email: "",
        whatsapp: "",
        domicile: "",
        selectedHub: "business",
        experienceLevel: "beginner",
        portfolioUrl: "",
        motivation: "",
      });
      setStep(1);
    }
    setErrors({});
  }, [editRegistration, preselectedHub, isOpen]);

  const validateStep = (currentStep) => {
    const newErrors = {};
    if (currentStep === 1) {
      if (!formData.fullName.trim())
        newErrors.fullName = "Nama Lengkap wajib diisi";
      if (!formData.email.trim()) {
        newErrors.email = "Email wajib diisi";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Format email tidak valid";
      }
      if (!formData.whatsapp.trim())
        newErrors.whatsapp = "Nomor WhatsApp wajib diisi";
      if (!formData.domicile.trim())
        newErrors.domicile = "Kota tempat tinggal wajib diisi";
    }
    if (currentStep === 2) {
      if (!formData.selectedHub)
        newErrors.selectedHub = "Harap pilih salah satu jalur";
    }
    if (currentStep === 3) {
      if (!formData.motivation.trim()) {
        newErrors.motivation = "Motivasi wajib diisi";
      } else if (formData.motivation.trim().length < 20) {
        newErrors.motivation =
          "Berikan penjelasan motivasi minimal 20 karakter";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) setStep((prev) => prev + 1);
  };
  const handlePrev = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(3)) {
      const randomTicketNo = `MAH-${formData.selectedHub.slice(0, 2).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
      onSubmitSuccess({
        id: editRegistration?.id || `reg-${Date.now()}`,
        fullName: formData.fullName,
        email: formData.email,
        whatsapp: formData.whatsapp,
        domicile: formData.domicile,
        selectedHub: formData.selectedHub,
        experienceLevel: formData.experienceLevel,
        portfolioUrl: formData.portfolioUrl,
        motivation: formData.motivation,
        status: editRegistration?.status || "Dalam Proses Seleksi",
        submittedAt: editRegistration?.submittedAt || new Date().toISOString(),
        ticketNo: editRegistration?.ticketNo || randomTicketNo,
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0e0e10]/95 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="relative w-full max-w-lg bg-surface-container rounded-3xl border border-outline-variant/30 overflow-hidden shadow-2xl z-10"
          >
            <div className="h-1.5 w-full bg-surface-container-low flex">
              <div
                className={`h-full ${step >= 1 ? "bg-primary" : "bg-transparent"} transition-all duration-300`}
                style={{ width: "33.33%" }}
              ></div>
              <div
                className={`h-full ${step >= 2 ? "bg-secondary" : "bg-transparent"} transition-all duration-300`}
                style={{ width: "33.33%" }}
              ></div>
              <div
                className={`h-full ${step >= 3 ? "bg-tertiary" : "bg-transparent"} transition-all duration-300`}
                style={{ width: "33.33%" }}
              ></div>
            </div>
            <div className="px-6 py-5 flex justify-between items-center bg-surface-container-high border-b border-outline-variant/10 text-on-surface">
              <div className="flex items-center gap-2">
                <BookmarkCheck className="w-5 h-5 text-primary" />
                <div>
                  <h3 className="font-headline font-bold text-base">
                    {editRegistration
                      ? "Ubah Pendaftaran"
                      : "Pendaftaran Batch 1"}
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Langkah {step} dari 3
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-on-surface-variant hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4 text-on-surface"
            >
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant uppercase block mb-1">
                      Nama Lengkap
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl text-sm pl-9 pr-4 py-2.5 focus:outline-none focus:border-primary"
                        placeholder="Ryan Rayhan"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-xs text-rose-400 mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant uppercase block mb-1">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl text-sm pl-9 pr-4 py-2.5 focus:outline-none focus:border-primary"
                        placeholder="ryan@email.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-rose-400 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant uppercase block mb-1">
                      No. WhatsApp
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                      <input
                        type="text"
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsapp: e.target.value })
                        }
                        className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl text-sm pl-9 pr-4 py-2.5 focus:outline-none focus:border-primary"
                        placeholder="081234567890"
                      />
                    </div>
                    {errors.whatsapp && (
                      <p className="text-xs text-rose-400 mt-1">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant uppercase block mb-1">
                      Domisili
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                      <input
                        type="text"
                        value={formData.domicile}
                        onChange={(e) =>
                          setFormData({ ...formData, domicile: e.target.value })
                        }
                        className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl text-sm pl-9 pr-4 py-2.5 focus:outline-none focus:border-primary"
                        placeholder="Jakarta"
                      />
                    </div>
                    {errors.domicile && (
                      <p className="text-xs text-rose-400 mt-1">
                        {errors.domicile}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-4">
                  <label className="text-xs font-semibold text-on-surface-variant uppercase block">
                    Pilih Hub Fokus Utama
                  </label>
                  <div className="space-y-2">
                    {Object.values(HUBS_DATA).map((hub) => (
                      <div
                        key={hub.id}
                        className={`cursor-pointer p-3 rounded-xl border ${formData.selectedHub === hub.id ? "bg-surface-container-high border-primary" : "bg-surface-container-low border-outline-variant/10"}`}
                        onClick={() =>
                          setFormData({ ...formData, selectedHub: hub.id })
                        }
                      >
                        <h4 className="font-headline font-bold text-sm">
                          {hub.title}
                        </h4>
                        <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-1">
                          {hub.subtitle}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant uppercase block mb-2">
                      Tingkat Pengalaman
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["beginner", "intermediate", "advanced"].map((lvl) => (
                        <div
                          key={lvl}
                          className={`cursor-pointer p-2.5 rounded-xl border text-center text-xs capitalize ${formData.experienceLevel === lvl ? "bg-primary/10 border-primary text-primary font-semibold" : "bg-surface-container-low border-outline-variant/10 text-on-surface-variant"}`}
                          onClick={() =>
                            setFormData({ ...formData, experienceLevel: lvl })
                          }
                        >
                          {lvl}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant uppercase block mb-1">
                      Link Portofolio (Opsional)
                    </label>
                    <div className="relative">
                      <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                      <input
                        type="url"
                        value={formData.portfolioUrl}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            portfolioUrl: e.target.value,
                          })
                        }
                        className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl text-sm pl-9 pr-4 py-2.5 focus:outline-none focus:border-primary"
                        placeholder="https://github.com/username"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant uppercase block mb-1">
                      Motivasi Bergabung
                    </label>
                    <textarea
                      value={formData.motivation}
                      onChange={(e) =>
                        setFormData({ ...formData, motivation: e.target.value })
                      }
                      rows={4}
                      className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl text-sm px-3 py-2 focus:outline-none focus:border-primary resize-none"
                      placeholder="Jelaskan motivasi Anda..."
                    />
                    {errors.motivation && (
                      <p className="text-xs text-rose-400 mt-1">
                        {errors.motivation}
                      </p>
                    )}
                  </div>
                </div>
              )}
              <div className="mt-6 flex justify-between gap-2 pt-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center gap-1 px-4 py-2 border border-outline-variant/30 rounded-xl text-sm font-medium hover:bg-surface-container-high"
                  >
                    <ArrowLeft className="w-4 h-4" /> Kembali
                  </button>
                ) : (
                  <div />
                )}
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-1 bg-gradient-to-r from-primary to-secondary text-black font-semibold px-6 py-2 rounded-xl text-sm"
                  >
                    Lanjut <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex items-center gap-1 bg-primary-container text-on-primary-container font-bold px-6 py-2.5 rounded-xl text-sm"
                  >
                    Kirim <Sparkles className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
