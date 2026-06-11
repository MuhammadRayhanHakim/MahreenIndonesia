import React from "react";
import {
  X,
  MapPin,
  Trash2,
  Edit3,
  ShieldCheck,
  Ticket,
  Download,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HUBS_DATA } from "../data";

export default function ApplicantPortal({
  isOpen,
  onClose,
  registrations,
  onEdit,
  onDelete,
}) {
  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0e0e10]/95 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-4xl bg-surface-container rounded-3xl border border-outline-variant/30 overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col text-on-surface"
          >
            <div className="p-6 md:p-8 flex justify-between items-center bg-surface-container-high border-b border-outline-variant/10">
              <div className="flex items-center gap-3">
                <Ticket className="w-6 h-6 text-primary" />
                <div>
                  <h3 className="font-headline font-bold text-xl">
                    Portal Keanggotaan Anda
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Pantau status pendaftaran & tiket masuk program
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-surface-container"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-8">
              {registrations.length === 0 ? (
                <div className="text-center py-12">
                  <h4 className="font-headline font-bold text-lg">
                    Belum Ada Pendaftaran Aktif
                  </h4>
                  <button
                    onClick={onClose}
                    className="bg-primary text-on-primary font-semibold px-6 py-2.5 rounded-full text-sm mt-4"
                  >
                    Mulai Daftar Sekarang
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    {registrations.map((reg) => (
                      <div
                        key={reg.id}
                        className="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/10 space-y-4"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] text-secondary bg-secondary/10 px-2 py-0.5 rounded-full uppercase font-bold">
                              {HUBS_DATA[reg.selectedHub]?.title}
                            </span>
                            <h5 className="font-headline font-bold text-base mt-2">
                              {reg.fullName}
                            </h5>
                          </div>
                          <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-primary/15 text-primary">
                            {reg.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs text-on-surface-variant border-t border-outline-variant/5 pt-3">
                          <div className="flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5" />
                            <span className="truncate">{reg.email}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5" />
                            <span>{reg.whatsapp}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center border-t border-outline-variant/5 pt-3">
                          <div className="text-xs uppercase text-zinc-400">
                            PASS NO:{" "}
                            <span className="text-on-surface font-bold">
                              {reg.ticketNo}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => onEdit(reg)}
                              className="p-1.5 border border-outline-variant/10 rounded-lg hover:text-primary"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm("Hapus pendaftaran ini?"))
                                  onDelete(reg.id);
                              }}
                              className="p-1.5 border border-outline-variant/10 rounded-lg text-rose-400"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="lg:col-span-5">
                    <div className="glass-card rounded-3xl overflow-hidden border border-outline-variant/20 shadow-xl bg-gradient-to-b from-white/5 to-black/40 p-6 space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-xl text-primary">
                          {registrations[0].fullName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="font-headline font-bold text-base">
                            {registrations[0].fullName}
                          </h4>
                          <p className="text-xs text-on-surface-variant flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {registrations[0].domicile}
                          </p>
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-surface-container/50 text-xs border border-outline-variant/10">
                        <p className="text-[10px] font-semibold text-on-surface-variant uppercase">
                          Hub Pilihan
                        </p>
                        <h5 className="font-headline font-bold text-secondary text-sm mt-0.5">
                          {HUBS_DATA[registrations[0].selectedHub]?.title}
                        </h5>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs border-t border-b border-outline-variant/10 py-3">
                        <div>
                          <p className="text-[9px] uppercase text-on-surface-variant">
                            Tiket No.
                          </p>
                          <p className="font-bold">
                            {registrations[0].ticketNo}
                          </p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase text-on-surface-variant">
                            Verifikasi
                          </p>
                          <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                            <ShieldCheck className="w-3 h-3" /> Aktif
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 pt-1">
                        <div className="w-14 h-14 bg-white p-1 rounded-lg shrink-0">
                          <svg
                            className="w-full h-full text-black"
                            viewBox="0 0 100 100"
                            fill="currentColor"
                          >
                            <rect x="0" y="0" width="30" height="30" />
                            <rect x="70" y="0" width="30" height="30" />
                            <rect x="0" y="70" width="30" height="30" />
                            <rect x="40" y="40" width="20" height="20" />
                          </svg>
                        </div>
                        <p className="text-[11px] text-on-surface-variant">
                          Tunjukkan barcode ini kepada panitia saat pendaftaran
                          ulang.
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <button
                        onClick={() => alert("Unduh PDF Berhasil!")}
                        className="text-primary text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" /> Unduh Pass PDF
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
