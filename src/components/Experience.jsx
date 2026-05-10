// components/Experience.jsx
import React from "react";
import { EXPERIENCE } from "../constants/index";

const Experience = () => {
  return (
    <section id="experience" className="bg-gray-900 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Pengalaman Magang
        </h2>

        {/* Timeline vertikal dengan garis di sisi kiri (untuk mobile & desktop) */}
        <div className="relative border-l-2 border-indigo-500/50 ml-4 md:ml-8 pl-6 md:pl-8 space-y-10">
          {EXPERIENCE && EXPERIENCE.length > 0 ? (
            EXPERIENCE.map((exp, index) => (
              <div key={index} className="relative">
                {/* Bullet point pada garis timeline */}
                <div className="absolute -left-[34px] md:-left-[42px] top-1 w-4 h-4 rounded-full bg-indigo-500 border-2 border-gray-900"></div>
                
                {/* Konten experience */}
                <div className="bg-gray-800/40 rounded-lg p-5 border border-gray-700 hover:border-indigo-500/50 transition-all duration-300">
                  <span className="text-sm font-mono text-indigo-400 bg-indigo-950/50 px-3 py-1 rounded-full inline-block mb-3">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                  <p className="text-indigo-300 font-medium mb-3">{exp.company}</p>
                  <p className="text-gray-300 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400">Belum ada data pengalaman.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;