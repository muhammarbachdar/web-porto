// components/About.jsx
import React from "react";
import { SKILLS } from "../constants/index";

const About = () => {
  return (
    <section id="about" className="bg-gray-900 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Tentang Saya
        </h2>

        {/* Grid 1 kolom di mobile, 2 kolom di desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Kolom kiri: Teks perkenalan */}
          <div className="text-gray-300 space-y-4">
            <p className="text-lg leading-relaxed">
              Saya adalah <span className="text-indigo-400 font-semibold">Backend Developer</span> dengan pengalaman membangun 
              sistem yang scalable, aman, dan efisien. Fokus utama saya pada pengembangan API menggunakan 
              <span className="text-white"> FastAPI</span> dan <span className="text-white">Python</span>.
            </p>
            <p className="leading-relaxed">
              Selain backend, saya juga mengembangkan aplikasi mobile lintas platform dengan 
              <span className="text-white"> Flutter</span> untuk memberikan solusi end-to-end. 
              Saya percaya bahwa kode yang bersih dan dokumentasi yang baik adalah kunci kolaborasi tim yang sukses.
            </p>
            <p className="leading-relaxed">
              Saat ini saya terus mendalami arsitektur microservices, message brokers (RabbitMQ/Kafka), 
              dan cloud deployment (AWS/GCP).
            </p>
          </div>

          {/* Kolom kanan: Grid Skill Badges */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Tech Stack & Tools</h3>
            <div className="flex flex-wrap gap-3">
              {SKILLS && SKILLS.length > 0 ? (
                SKILLS.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-800 text-indigo-300 rounded-full text-sm font-mono border border-gray-700 hover:border-indigo-500 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-gray-400">Belum ada data skill.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;