// components/Hero.jsx
import React from "react";

const Hero = () => {
  const handleDownloadCV = () => {
    const cvUrl = "/M_Ammar_Ramadan_Bachdar_IT_CV.pdf";
    window.open(cvUrl, "_blank");
  };

  // Handler ini kita ubah jadi Smooth Scroll ke bawah
  const handleContactMe = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto py-20 md:py-32">
        <div className="text-center md:text-left md:flex md:items-center md:justify-between gap-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Muhammad Ammar <br />
              Ramadan Bachdar
            </h1>
            <p className="text-xl md:text-2xl text-indigo-400 font-mono mt-3">
              Backend Developer
            </p>
            <p className="text-gray-300 mt-6 leading-relaxed max-w-lg mx-auto md:mx-0">
              Berpengalaman membangun sistem backend yang skalabel dan performan
              menggunakan <strong className="text-white">FastAPI</strong> &{" "}
              <strong className="text-white">Python</strong>. Juga familiar
              dengan pengembangan aplikasi mobile lintas platform menggunakan{" "}
              <strong className="text-white">Flutter</strong>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">
              <button
                onClick={handleDownloadCV}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Download CV
              </button>
              <button
                onClick={handleContactMe}
                className="px-6 py-3 border border-indigo-500 text-indigo-400 hover:bg-indigo-500/10 hover:text-indigo-300 font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Contact Me
              </button>
            </div>
          </div>

          <div className="hidden md:block mt-12 md:mt-0">
            <div className="bg-gray-800/50 rounded-full p-6 w-48 h-48 flex items-center justify-center border border-gray-700">
              <span className="text-6xl">⚡</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;