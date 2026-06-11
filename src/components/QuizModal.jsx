import React, { useState } from "react";
import { X, Sparkles, ArrowRight, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { QUIZ_QUESTIONS, HUBS_DATA } from "../data";

export default function QuizModal({ isOpen, onClose, onStartRegistration }) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [scores, setScores] = useState({
    business: 0,
    digital_fashion: 0,
    social_csr: 0,
  });
  const [showResult, setShowResult] = useState(false);
  const [recommendedHub, setRecommendedHub] = useState("business");

  const handleAnswerSelect = (weights) => {
    const newScores = { ...scores };
    Object.keys(weights).forEach((key) => {
      newScores[key] = (newScores[key] || 0) + (weights[key] || 0);
    });
    setScores(newScores);

    if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      let winner = "business";
      let maxScore = -1;
      ["business", "digital_fashion", "social_csr"].forEach((key) => {
        if (newScores[key] > maxScore) {
          maxScore = newScores[key];
          winner = key;
        }
      });
      setRecommendedHub(winner);
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setScores({ business: 0, digital_fashion: 0, social_csr: 0 });
    setShowResult(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0e0e10]/95 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-surface-container rounded-3xl border border-outline-variant/30 overflow-hidden shadow-2xl z-10"
          >
            <div className="p-6 md:p-8 flex justify-between items-center bg-surface-container-high border-b border-outline-variant/10">
              <div className="flex items-center gap-2 text-on-surface">
                <Sparkles className="w-5 h-5 text-secondary animate-bounce" />
                <h3 className="font-headline font-bold text-lg md:text-xl">
                  {!showResult
                    ? "Temukan Jalur Karir Kreatif-Teknologimu"
                    : "Hasil Rekomendasi Jalur"}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 md:p-8">
              {!showResult ? (
                <div>
                  <div className="w-full bg-surface-container-low h-1.5 rounded-full mb-6">
                    <div
                      className="bg-gradient-to-r from-primary to-secondary h-1.5 rounded-full transition-all duration-300"
                      style={{
                        width: `${(currentQuestionIdx / QUIZ_QUESTIONS.length) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="font-label text-xs uppercase text-primary font-medium tracking-widest mb-2">
                    Pertanyaan {currentQuestionIdx + 1} dari{" "}
                    {QUIZ_QUESTIONS.length}
                  </p>
                  <h4 className="font-headline font-bold text-lg md:text-xl text-on-surface mb-6">
                    {QUIZ_QUESTIONS[currentQuestionIdx].question}
                  </h4>
                  <div className="space-y-3">
                    {QUIZ_QUESTIONS[currentQuestionIdx].options.map(
                      (option, idx) => (
                        <motion.button
                          key={idx}
                          whileHover={{ scale: 1.01, x: 4 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => handleAnswerSelect(option.hubWeights)}
                          className="w-full text-left p-4 rounded-2xl bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/10 text-sm md:text-base text-on-surface-variant hover:text-white flex items-center justify-between"
                        >
                          <span>{option.text}</span>
                          <ArrowRight className="w-4 h-4 ml-3 shrink-0" />
                        </motion.button>
                      ),
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-6 text-center">
                  <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-label uppercase tracking-widest text-secondary px-3 py-1 bg-secondary/10 rounded-full border border-secondary/20">
                      Ideal Untuk Anda
                    </span>
                    <h4 className="font-headline font-extrabold text-2xl md:text-3xl text-gradient mt-4">
                      {HUBS_DATA[recommendedHub].title}
                    </h4>
                    <p className="text-on-surface-variant text-sm md:text-base max-w-lg mx-auto mt-3">
                      {HUBS_DATA[recommendedHub].subtitle} —{" "}
                      {HUBS_DATA[recommendedHub].description}
                    </p>
                  </div>
                  <div className="bg-surface-container-high/50 rounded-2xl p-4 max-w-md mx-auto text-left border border-outline-variant/10 text-xs md:text-sm">
                    <div className="flex gap-2.5">
                      <Lightbulb className="w-5 h-5 text-secondary shrink-0" />
                      <div>
                        <p className="font-semibold text-on-surface mb-1">
                          Kenapa ini cocok?
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-on-surface-variant">
                          <li>Berdasarkan minat pemecahan masalah Anda.</li>
                          <li>
                            Mendukung peningkatan skill kriya, teknologi, &
                            bisnis.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
                    <button
                      onClick={resetQuiz}
                      className="border border-outline-variant hover:bg-surface-container-high text-on-surface px-6 py-3 rounded-full text-sm font-semibold"
                    >
                      Ulangi Kuis
                    </button>
                    <button
                      onClick={() => onStartRegistration(recommendedHub)}
                      className="bg-gradient-to-r from-primary to-secondary text-black font-bold px-8 py-3 rounded-full text-sm shadow-lg"
                    >
                      Lanjut Registrasi Hub ini{" "}
                      <ArrowRight className="inline ml-1 w-4 h-4" />
                    </button>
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
