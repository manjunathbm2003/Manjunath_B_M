import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import resumePdf from "../../../Manjunath Resume Updated.pdf?url";
import profileImage from "../../../images/profile.jpg";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function HeroSection() {
  const [profileImageError, setProfileImageError] = useState(false);

  const scrollToPortfolio = () => {
    const element = document.getElementById("portfolio");
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = resumePdf;
    link.download = "Manjunath_BM_Resume.pdf";
    link.click();
  };

  return (
    <section
      id="home"
      className="min-h-[100dvh] sm:min-h-screen flex items-center gradient-bg relative overflow-hidden"
    >
      {/* UART-style data stream (STM32 / serial feel: moving dashed lines) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]" aria-hidden>
        <div
          className="absolute top-[22%] h-px w-48 border-t border-dashed border-portfolio-primary/40 animate-uart-stream"
          style={{ animationDuration: "4s" }}
        />
        <div
          className="absolute top-[78%] h-px w-40 border-t border-dashed border-white/20 animate-uart-stream"
          style={{ animationDuration: "5s", animationDelay: "1.5s" }}
        />
      </div>
      {/* Subtle scan (like display refresh) */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-1 w-full animate-scan-line pointer-events-none z-[1]"
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/20" />
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white min-h-[100dvh] flex flex-col justify-center py-20 sm:py-24"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="space-y-5 sm:space-y-8">
          {/* Status LEDs (STM32 dev-board style: PWR / STS / ACT) */}
          <motion.div
            variants={item}
            className="flex justify-center items-center gap-3 mb-2 sm:mb-4 font-mono text-[9px] sm:text-[10px] text-white/50 uppercase tracking-wider"
            aria-hidden
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 led-status-1 text-emerald-400" />
              <span>PWR</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-portfolio-primary led-status-2 text-portfolio-primary" />
              <span>STS</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 led-status-3 text-amber-400" />
              <span>ACT</span>
            </span>
          </motion.div>
          {/* Professional headshot with LED-style pulse ring */}
          <motion.div
            variants={item}
            className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full overflow-hidden border-4 border-white/30 shadow-2xl bg-white/10 flex items-center justify-center animate-pulse-glow flex-shrink-0"
          >
            {!profileImageError ? (
              <img
                src={profileImage}
                alt="Manjunath B M"
                className="w-full h-full object-cover"
                onError={() => setProfileImageError(true)}
              />
            ) : (
              <span className="text-4xl sm:text-5xl font-bold text-white/90">MB</span>
            )}
          </motion.div>

          <motion.div variants={item}>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-3 sm:mb-4 leading-tight px-1">
              Manjunath B M
            </h1>
            <p className="text-base sm:text-xl md:text-2xl font-light mb-4 sm:mb-8 text-white/90 px-0 sm:px-2">
              AI & Automation Engineer @ L&T Technology Services | Automotive Tooling, Local LLMs & ECU Validation
            </p>
            <p className="text-sm sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-white/80 px-0">
              I build Python and Jira automation, local LLM workflows, and web tools that help automotive teams plan and validate ECU software—with measurable time savings for testers.
            </p>
          </motion.div>

          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full sm:w-auto px-2"
          >
            <Button
              onClick={scrollToPortfolio}
              className="w-full sm:w-auto min-h-[44px] bg-white text-portfolio-primary px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white/90 transition-all duration-300 active:scale-[0.98] shadow-lg"
            >
              <Eye className="mr-2 h-5 w-5 flex-shrink-0" />
              View My Work
            </Button>
            <Button
              onClick={downloadResume}
              variant="outline"
              className="w-full sm:w-auto min-h-[44px] bg-white text-portfolio-primary px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white/90 transition-all duration-300 active:scale-[0.98] shadow-lg"
            >
              <Download className="mr-2 h-5 w-5 flex-shrink-0" />
              Download Resume
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Serial console boot line (STM32 / debug feel) */}
      <motion.div
        className="absolute bottom-14 sm:bottom-20 left-3 sm:left-4 md:left-8 font-mono text-[10px] sm:text-xs text-white/50 flex items-center gap-0.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-hidden
      >
        <span>&gt;&gt;</span>
        <span className="text-portfolio-primary/80"> READY</span>
        <span className="inline-block w-2 h-3.5 bg-portfolio-primary/90 ml-0.5 animate-serial-cursor" />
      </motion.div>

      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 text-white/60"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, repeat: Infinity, repeatType: "reverse", duration: 1.2 }}
      >
        <ChevronDown className="h-8 w-8" />
      </motion.div>

      {/* Oscilloscope-style trace bar at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-portfolio-primary/50 to-transparent animate-scope-trace"
        aria-hidden
      />
    </section>
  );
}
