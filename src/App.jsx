import React, { useState, useEffect } from "react";
import {
  Rocket,
  Clock,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  Briefcase,
  Cpu,
  HeartHandshake,
  ChevronRight,
  ArrowRight,
  BookOpen,
  Users2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import QuizModal from "./components/QuizModal";
import RegisterModal from "./components/RegisterModal";
import ApplicantPortal from "./components/ApplicantPortal";
import { HUBS_DATA, FAQS } from "./data";

export default function App() {
  // Modal states
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);

  // Selected Hub for direct route
  const [preselectedHub, setPreselectedHub] = useState(null);

  // Edit intent
  const [editRegistration, setEditRegistration] = useState(null);

  // Persistence
  const [registrations, setRegistrations] = useState([]);
  const [activeSection, setActiveSection] = useState("hero");

  // Interactive Hub Details Drawer
  const [activeHubTab, setActiveHubTab] = useState("business");

  // FAQ Accordion State
  const [openFAQIdx, setOpenFAQIdx] = useState(0);

  // Load submissions dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem("mahreen_registrations");
    if (saved) {
      try {
        setRegistrations(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse registrations", err);
      }
    }
  }, []);

  // Sync scroll sections untuk indikator Navbar aktif
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "ekosistem", "program", "faq"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle submit pendaftaran baru atau update edit data pendaftar
  const handleRegistrationSubmit = (data) => {
    let updated;

    // Check jika sedang mengedit data yang sudah ada
    const index = registrations.findIndex((r) => r.id === data.id);
    if (index > -1) {
      updated = [...registrations];
      updated[index] = data;
      alert("Perubahan pendaftaran Anda berhasil disimpan!");
    } else {
      updated = [data, ...registrations];
      alert(
        `Pendaftaran Berhasil!\n\nNama: ${data.fullName}\nNo. Tiket: ${data.ticketNo}\nHub: ${HUBS_DATA[data.selectedHub].title}`,
      );
    }

    setRegistrations(updated);
    localStorage.setItem("mahreen_registrations", JSON.stringify(updated));
    setIsRegisterOpen(false);
    setEditRegistration(null);
    setPreselectedHub(null);

    // Auto-open portal agar tiket pendaftaran langsung muncul
    setTimeout(() => {
      setIsPortalOpen(true);
    }, 400);
  };

  // Batalkan / Hapus pendaftaran
  const handleDeleteRegistration = (id) => {
    const updated = registrations.filter((r) => r.id !== id);
    setRegistrations(updated);
    localStorage.setItem("mahreen_registrations", JSON.stringify(updated));
    alert("Pendaftaran Anda telah dibatalkan.");
  };

  // Mulai registrasi langsung pada hub spesifik
  const handleStartRegistration = (hub) => {
    setPreselectedHub(hub);
    setIsQuizOpen(false);
    setIsRegisterOpen(true);
  };

  // Trigger edit data dari dalam portal keanggotaan
  const handleEditIntent = (reg) => {
    setEditRegistration(reg);
    setIsPortalOpen(false);
    setIsRegisterOpen(true);
  };

  // Navigasi scroll halus ke ID section
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-background text-on-surface selection:bg-primary-container selection:text-white font-sans overflow-x-hidden min-h-screen">
      {/* Floating Glassmorphic Nav */}
      <Navbar
        onRegisterClick={() => {
          setPreselectedHub(null);
          setEditRegistration(null);
          setIsRegisterOpen(true);
        }}
        onPortalClick={() => setIsPortalOpen(true)}
        hasSubmissions={registrations.length > 0}
        activeSection={activeSection}
      />

      <main>
        {/* A) HERO SECTION */}
        <section
          id="hero"
          className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-surface-container-lowest"
        >
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 grid-pattern pointer-events-none"></div>

          {/* Gradient Spotlights */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/8 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-tertiary/8 rounded-full blur-[110px] pointer-events-none"></div>
          <div className="absolute top-2/3 left-10 w-[350px] h-[350px] bg-secondary/8 rounded-full blur-[110px] pointer-events-none"></div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 text-center">
            {/* National Badge Tag */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 mb-8 select-none"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-ping"></div>
              <span className="font-label text-xs tracking-widest uppercase font-semibold text-primary">
                Berkarya Untuk Indonesia
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-gradient max-w-5xl mx-auto leading-tight"
            >
              Sinergi Kreativitas &amp; Teknologi Untuk Negeri
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-sans text-base sm:text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-10 mt-6 leading-relaxed"
            >
              Mahreen Indonesia menghadirkan wadah kolaboratif bagi talenta muda
              untuk bertransformasi melalui Business Hub, Inovasi Digital, dan
              Pemberdayaan Sosial yang berkelanjutan.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
            >
              <button
                onClick={() => scrollToId("ekosistem")}
                className="w-full sm:w-auto bg-primary text-on-primary font-headline font-bold px-10 py-4 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary/20 text-sm md:text-base cursor-pointer"
              >
                Jelajahi Ekosistem
              </button>
              <button
                onClick={() => scrollToId("program")}
                className="w-full sm:w-auto glass-card text-on-surface font-headline font-bold px-10 py-4 rounded-full hover:bg-surface-container-high/60 active:scale-95 transition-all duration-300 text-sm md:text-base border border-outline-variant/30 cursor-pointer"
              >
                Lihat Program
              </button>
            </motion.div>

            {/* Quiz Banner Teaser */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-12 max-w-xl mx-auto p-4 rounded-2xl bg-surface-container/40 border border-outline-variant/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-left"
            >
              <div>
                <p className="font-headline font-semibold text-xs sm:text-sm text-on-surface flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-secondary" /> Bingung
                  memilih jalur terbaik?
                </p>
                <p className="text-[11px] sm:text-xs text-on-surface-variant mt-0.5">
                  Ikuti kuis kecocokan bakat dalam 1 menit kami!
                </p>
              </div>
              <button
                onClick={() => setIsQuizOpen(true)}
                className="text-xs font-bold text-secondary hover:text-white flex items-center gap-1 shrink-0 bg-secondary/10 px-3.5 py-2 border border-secondary/20 rounded-xl transition hover:bg-secondary/20 cursor-pointer"
              >
                Mulai Kuis <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* B) TENTANG PROGRAM (MAIN EKOSISTEM SECTORS) */}
        <section
          id="ekosistem"
          className="py-24 bg-surface text-on-surface position-relative"
        >
          <div className="max-w-[1280px] mx-auto px-4 md:px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface">
                Berkarya di Berbagai Sektor Utama
              </h2>
              <p className="font-sans text-sm sm:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
                Pilih jalur pengembangan diri yang sesuai dengan passion Anda
                dan berikan kontribusi nyata bagi ekosistem industri kreatif
                Indonesia melalui kurikulum inovatif berkearifan lokal.
              </p>
            </div>

            {/* 3 Pillar Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Pilar 1: Business Hub */}
              <motion.div
                whileHover={{ y: -8 }}
                onClick={() => {
                  setActiveHubTab("business");
                  scrollToId("program-details");
                }}
                className="group p-8 rounded-3xl border border-outline-variant/25 bg-surface-container hover:border-secondary/50 hover:bg-surface-container-high transition-all duration-300 flex flex-col justify-between h-full cursor-pointer relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-secondary/10 rounded-full group-hover:scale-150 transition-transform duration-500 blur-xl pointer-events-none"></div>
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-secondary/15 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-secondary">
                    <Briefcase className="w-7 h-7" />
                  </div>
                  <h3 className="font-headline font-bold text-xl md:text-2xl text-on-surface mb-3">
                    Business Hub
                  </h3>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-6">
                    Fokus pada manajemen operasional modern, strategi pemasaran
                    kreatif, dan optimasi bisnis di era digital yang kompetitif.
                  </p>
                  <ul className="space-y-2.5 mb-8 border-t border-outline-variant/5 pt-4">
                    <li className="flex items-center gap-2.5 text-on-surface text-xs font-semibold">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                      <span>Operational Management</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-on-surface text-xs font-semibold">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                      <span>Growth Marketing</span>
                    </li>
                  </ul>
                </div>
                <div className="text-secondary font-headline font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 group-hover:translate-x-1 transition-transform pt-2">
                  Buka Jadwal &amp; Silabus <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>

              {/* Pilar 2: Digital & Fashion Hub */}
              <motion.div
                whileHover={{ y: -8 }}
                onClick={() => {
                  setActiveHubTab("digital_fashion");
                  scrollToId("program-details");
                }}
                className="group p-8 rounded-3xl border border-outline-variant/25 bg-surface-container hover:border-primary/50 hover:bg-surface-container-high transition-all duration-300 flex flex-col justify-between h-full cursor-pointer relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 rounded-full group-hover:scale-150 transition-transform duration-500 blur-xl pointer-events-none"></div>
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-primary">
                    <Cpu className="w-7 h-7" />
                  </div>
                  <h3 className="font-headline font-bold text-xl md:text-2xl text-on-surface mb-3">
                    Digital &amp; Fashion Hub
                  </h3>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-6">
                    Pengembangan solusi teknologi terintegrasi dan eksplorasi
                    tren fashion kontemporer dengan sentuhan kearifan lokal.
                  </p>
                  <ul className="space-y-2.5 mb-8 border-t border-outline-variant/5 pt-4">
                    <li className="flex items-center gap-2.5 text-on-surface text-xs font-semibold">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span>Tech Solutions Development</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-on-surface text-xs font-semibold">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span>Creative Fashion Design</span>
                    </li>
                  </ul>
                </div>
                <div className="text-primary font-headline font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 group-hover:translate-x-1 transition-transform pt-2">
                  Buka Jadwal &amp; Silabus <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>

              {/* Pilar 3: Social CSR */}
              <motion.div
                whileHover={{ y: -8 }}
                onClick={() => {
                  setActiveHubTab("social_csr");
                  scrollToId("program-details");
                }}
                className="group p-8 rounded-3xl border border-outline-variant/25 bg-surface-container hover:border-tertiary/50 hover:bg-surface-container-high transition-all duration-300 flex flex-col justify-between h-full cursor-pointer relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-tertiary/10 rounded-full group-hover:scale-150 transition-transform duration-500 blur-xl pointer-events-none"></div>
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-tertiary/15 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-tertiary">
                    <HeartHandshake className="w-7 h-7" />
                  </div>
                  <h3 className="font-headline font-bold text-xl md:text-2xl text-on-surface mb-3">
                    Social CSR
                  </h3>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-6">
                    Pemberdayaan masyarakat melalui inisiatif sosial yang
                    inklusif untuk menciptakan dampak positif yang berkelanjutan
                    di Indonesia.
                  </p>
                  <ul className="space-y-2.5 mb-8 border-t border-outline-variant/5 pt-4">
                    <li className="flex items-center gap-2.5 text-on-surface text-xs font-semibold">
                      <div className="w-1.5 h-1.5 rounded-full bg-tertiary"></div>
                      <span>Community Empowerment</span>
                    </li>
                    <li className="flex items-center gap-2.5 text-on-surface text-xs font-semibold">
                      <div className="w-1.5 h-1.5 rounded-full bg-tertiary"></div>
                      <span>Social Impact Strategy</span>
                    </li>
                  </ul>
                </div>
                <div className="text-tertiary font-headline font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 group-hover:translate-x-1 transition-transform pt-2">
                  Buka Jadwal &amp; Silabus <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE COMPONENT: CURRICULUM EXPLORER */}
        <section
          id="program"
          className="py-20 bg-surface-container-lowest border-t border-b border-outline-variant/10 relative"
        >
          <div
            className="max-w-[1280px] mx-auto px-4 md:px-6"
            id="program-details"
          >
            <div className="text-center sm:text-left mb-12 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <span className="text-xs font-label uppercase tracking-widest text-[#ffb4ab] font-bold">
                  Interaktif Detail Hub
                </span>
                <h3 className="font-headline text-2xl sm:text-3xl font-bold mt-2">
                  Jelajahi Kurikulum &amp; Mentor Utama
                </h3>
              </div>

              {/* Tabs Switcher Selector */}
              <div className="flex bg-surface-container rounded-full p-1 border border-outline-variant/10">
                {["business", "digital_fashion", "social_csr"].map((hKey) => (
                  <button
                    key={hKey}
                    onClick={() => setActiveHubTab(hKey)}
                    className={`px-4 sm:px-5 py-2 rounded-full font-headline font-bold text-xs sm:text-sm transition-all duration-300 pointer-events-auto cursor-pointer ${
                      activeHubTab === hKey
                        ? "bg-gradient-to-r from-primary to-secondary text-black shadow"
                        : "text-on-surface-variant hover:text-white"
                    }`}
                  >
                    {HUBS_DATA[hKey].title.replace(" Hub", "")}
                  </button>
                ))}
              </div>
            </div>

            {/* Curriculum Detail Board */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-surface-container rounded-[2rem] p-6 sm:p-10 border border-outline-variant/10 relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

              {/* Left Column: Timeline Silabus Pembelajaran */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center font-bold">
                    <BookOpen className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-lg sm:text-xl text-on-surface">
                      Timeline Pembelajaran (8 Minggu)
                    </h4>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Modul pembelajaran komprehensif terstruktur
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {HUBS_DATA[activeHubTab].curriculum.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition border border-outline-variant/10"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <span className="text-xs font-label uppercase tracking-widest text-[#ffb95f] font-bold">
                          {item.week}
                        </span>
                        <h5 className="font-headline font-semibold text-sm sm:text-base text-on-surface">
                          {item.topic}
                        </h5>
                      </div>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        {item.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Portfolio Capstone Output & Mentor Data */}
              <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
                <div className="p-5 rounded-2xl bg-[#1c1b1d] border border-outline-variant/15 space-y-3">
                  <h4 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block">
                    Portofolio Hasil Akhir (Capstone)
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm">
                    {HUBS_DATA[activeHubTab].outputs.map((out, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <div className="w-5 h-5 rounded-md bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20 text-emerald-400">
                          ✓
                        </div>
                        <span className="text-on-surface leading-snug">
                          {out}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block flex items-center gap-1">
                    <Users2 className="w-4 h-4 text-primary" /> Pengajar Utama
                    &amp; Ahli Industri
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {HUBS_DATA[activeHubTab].mentors.map((mentor, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-[#131315]/80 border border-outline-variant/10 rounded-xl flex items-center gap-3"
                      >
                        <img
                          src={mentor.avatarUrl}
                          alt={mentor.name}
                          className="w-10 h-10 rounded-lg object-cover bg-neutral-800"
                        />
                        <div className="min-w-0">
                          <p className="font-headline font-bold text-xs sm:text-sm text-on-surface truncate">
                            {mentor.name}
                          </p>
                          <p className="text-[10px] text-on-surface-variant truncate mt-0.5">
                            {mentor.role}
                          </p>
                          <p className="text-[9px] text-secondary font-semibold uppercase truncate mt-0.5">
                            {mentor.company}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleStartRegistration(activeHubTab)}
                  className="w-full bg-[#dc2626] text-white font-headline font-bold hover:bg-neutral-100 hover:text-black py-4 rounded-xl text-center text-xs sm:text-sm uppercase tracking-wider shadow transition-all flex items-center justify-center gap-2 pointer-events-auto cursor-pointer"
                >
                  Daftar Jalur Ini <ArrowRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CHRONOLOGICAL TIMELINE PATHWAY */}
        <section className="py-20 bg-surface relative">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6">
            <div className="text-center mb-16 space-y-3">
              <h3 className="font-headline text-2xl sm:text-3xl font-bold">
                Timeline Perjalanan Pendaftar
              </h3>
              <p className="text-sm text-on-surface-variant max-w-lg mx-auto">
                Catat tanggal krusial berikut untuk memudahkan persiapan diri
                Anda
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              <div className="p-6 rounded-2xl bg-surface-container border border-outline-variant/10 relative">
                <span className="font-label text-xs uppercase text-primary font-bold">
                  TAHAP 1
                </span>
                <h4 className="font-headline font-semibold text-base text-on-surface mt-2">
                  Registrasi Online
                </h4>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                  Pendaftaran resmi dibuka hingga akhir bulan ini. Kirim profil,
                  pilihan hub utama, dan motivasi terbaik Anda.
                </p>
                <div className="text-xs text-[#ffb95f] mt-4 font-semibold flex items-center gap-1 bg-[#ffb95f]/10 px-2 py-0.5 rounded-full w-max">
                  <Clock className="w-3 h-3" /> Sedang Berlangsung
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container border border-outline-variant/10 relative">
                <span className="font-label text-xs uppercase text-secondary font-bold">
                  TAHAP 2
                </span>
                <h4 className="font-headline font-semibold text-base text-on-surface mt-2">
                  Uji Kelayakan Admin
                </h4>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                  Pengecekan kelengkapan profil, motivasi, serta tautan
                  portofolio pendukung yang dikirim oleh pendaftar.
                </p>
                <div className="text-xs text-zinc-500 mt-4 font-semibold flex items-center gap-1">
                  Pengumuman: Minggu ke-2 Depan
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container border border-outline-variant/10 relative">
                <span className="font-label text-xs uppercase text-tertiary font-bold">
                  TAHAP 3
                </span>
                <h4 className="font-headline font-semibold text-base text-on-surface mt-2">
                  Seleksi Wawancara
                </h4>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                  Wawancara interaktif singkat bersama tim mentor utama pilihan
                  Mahreen untuk menyelaraskan ekspektasi & komitmen.
                </p>
                <div className="text-xs text-zinc-500 mt-4 font-semibold flex items-center gap-1">
                  Format: Online G-Meet
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-surface-container border border-outline-variant/10 relative">
                <span className="font-label text-xs uppercase text-emerald-400 font-bold">
                  TAHAP 4
                </span>
                <h4 className="font-headline font-semibold text-base text-on-surface mt-2">
                  Inisiasi Bootcamp
                </h4>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                  Peserta terpilih resmi mendapat onboarding dan memulai
                  pelatihan intensif terstruktur 8 minggu secara gratis.
                </p>
                <div className="text-xs text-zinc-500 mt-4 font-semibold flex items-center gap-1">
                  Mulai: Awal Bulan Depan
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* C) CONVERTING CALL TO ACTION SECTION */}
        <section className="py-24 relative overflow-hidden bg-surface-container-lowest">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-surface-container-lowest to-tertiary/15 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[110px] pointer-events-none"></div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6">
            <div className="glass-card rounded-[3rem] p-8 sm:p-16 md:p-20 flex flex-col items-center text-center relative overflow-hidden border border-outline-variant/20">
              <div className="absolute top-10 left-10 text-primary opacity-3 w-8 h-8 animate-pulse">
                <Rocket />
              </div>

              <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 text-on-surface max-w-3xl leading-tight">
                Siap Menjadi Bagian dari Mahreen?
              </h2>
              <p className="font-sans text-sm sm:text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed">
                Wujudkan ide kreatifmu dan asah kemampuan profesionalmu bersama
                Mahreen Indonesia Batch 1. Pendaftaran kini telah dibuka untuk
                seluruh talenta muda terbaik bangsa.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setPreselectedHub(null);
                  setEditRegistration(null);
                  setIsRegisterOpen(true);
                }}
                className="group bg-primary text-on-primary font-headline font-bold px-12 py-5 rounded-full text-sm sm:text-base md:text-lg hover:brightness-110 active:scale-95 transition-all duration-300 flex items-center gap-3 shadow-xl shadow-primary/20 cursor-pointer"
              >
                Daftar Sekarang
                <Rocket className="w-5 h-5 text-on-primary group-hover:translate-x-1.5 transition-transform" />
              </motion.button>

              <div className="mt-12 flex flex-wrap justify-center gap-8 text-on-surface-variant/80 text-xs sm:text-sm font-semibold border-t border-outline-variant/5 pt-8 w-full max-w-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-secondary" />
                  <span>Limited Slots Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-tertiary" />
                  <span>Professional Mentorship</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACCORDION ACCESSIBLE FAQ SECTION */}
        <section id="faq" className="py-24 bg-surface text-on-surface">
          <div className="max-w-[800px] mx-auto px-4 md:px-6">
            <div className="text-center mb-16 space-y-3">
              <h3 className="font-headline text-2xl sm:text-3xl font-bold">
                Pertanyaan yang Sering Diajukan
              </h3>
              <p className="text-sm text-on-surface-variant">
                Segala hal yang perlu Anda ketahui mengenai pendaftaran, materi
                kelas, dan kurikulum
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFAQIdx === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-outline-variant/15 bg-surface-container overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFAQIdx(isOpen ? null : idx)}
                      className="w-full flex justify-between items-center p-5 text-left font-headline font-bold text-sm sm:text-base text-on-surface hover:text-primary transition-colors cursor-pointer pointer-events-auto"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-on-surface-variant transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : ""}`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-on-surface-variant leading-relaxed font-sans border-t border-outline-variant/5">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* D) FOOTER */}
      <footer className="bg-surface-container-lowest w-full py-16 border-t border-outline-variant/20 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-6 max-w-[1280px] mx-auto gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-sm text-on-primary">
                M
              </div>
              <div className="font-headline font-extrabold text-lg text-primary">
                Mahreen Indonesia
              </div>
            </div>
            <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-sm text-center md:text-left leading-relaxed">
              Pusat pengembangan ekosistem kreatif dan teknologi yang
              berdedikasi untuk kemajuan bangsa Indonesia.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-5">
            <div className="flex gap-6 text-xs sm:text-sm font-semibold text-on-surface-variant">
              <a
                href="https://instagram.com/mahreenindonesia"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors hover:scale-105 duration-200"
              >
                Instagram
              </a>
              <a
                href="#"
                className="hover:text-tertiary transition-colors hover:scale-105 duration-200"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="hover:text-secondary transition-colors hover:scale-105 duration-200"
              >
                WhatsApp
              </a>
            </div>
            <p className="text-zinc-500 text-xs text-center md:text-right font-sans">
              &copy; {new Date().getFullYear()} Mahreen Indonesia. Berkarya
              Untuk Indonesia.
            </p>
          </div>
        </div>
      </footer>

      {/* Dynamic Popups/Modals Controllers */}
      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onStartRegistration={handleStartRegistration}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => {
          setIsRegisterOpen(false);
          setEditRegistration(null);
          setPreselectedHub(null);
        }}
        onSubmitSuccess={handleRegistrationSubmit}
        preselectedHub={preselectedHub}
        editRegistration={editRegistration}
      />

      <ApplicantPortal
        isOpen={isPortalOpen}
        onClose={() => setIsPortalOpen(false)}
        registrations={registrations}
        onEdit={handleEditIntent}
        onDelete={handleDeleteRegistration}
      />
    </div>
  );
}
