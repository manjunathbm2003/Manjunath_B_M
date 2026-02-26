import { useState } from "react";
import { ChevronDown, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    link.href = "/resume.pdf"; // Ensure this file is in the 'public' directory
    link.download = "Manjunath_BM_Resume.pdf";
    link.click();
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center gradient-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="space-y-8">
          
          {/* Professional headshot */}
          <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-white/30 shadow-2xl bg-white/10 flex items-center justify-center">
            {!profileImageError ? (
              <img
                src="/images/profile.jpg"
                alt="Manjunath B M"
                className="w-full h-full object-cover"
                onError={() => setProfileImageError(true)}
              />
            ) : (
              <span className="text-5xl font-bold text-white/90">MB</span>
            )}
          </div>

          <div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
              Manjunath B M
            </h1>
            <p className="text-xl md:text-2xl font-light mb-8 text-white/90">
             Infotainment Software Test Engineer @ BMW-LTTS | Building AI-Powered Automation Tools | Aspiring Embedded Product Engineer
            </p>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-white/80">
            I test automotive systems by day, build AI-powered tools to make work smarter, and spend the rest of my time working toward a world where I'm building the hardware itself.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={scrollToPortfolio}
              className="bg-white text-portfolio-primary px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <Eye className="mr-2 h-5 w-5" />
              View My Work
            </Button>
            <Button
              onClick={downloadResume}
              variant="outline"
              className="bg-white text-portfolio-primary px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <ChevronDown className="h-8 w-8" />
      </div>
    </section>
  );
}
