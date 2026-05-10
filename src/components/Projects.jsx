// components/Projects.jsx
import React from "react";
import { PROJECTS } from "../constants/index"; // Pastikan path dan export sesuai

const Projects = () => {
  // Jika data tidak ada, tampilkan pesan fallback
  if (!PROJECTS || PROJECTS.length === 0) {
    return (
      <section className="bg-gray-900 py-16 px-6 text-white text-center">
        <h2 className="text-3xl font-bold mb-8">Proyek Saya</h2>
        <p className="text-gray-400">Belum ada proyek yang ditampilkan.</p>
      </section>
    );
  }

  return (
    <section id="projects" className="bg-gray-900 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Proyek Unggulan
        </h2>

        {/* Grid: 1 kolom di mobile, 2 di tablet, 3 di desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              {/* Judul proyek */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {project.title}
              </h3>

              {/* Deskripsi */}
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Tech stack badges */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 py-1 text-xs font-mono bg-gray-800 text-indigo-300 rounded-md border border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Tombol / link GitHub */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-github"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 19c-4.3 1.4-5.3-2.4-7-3" />
                </svg>
                GitHub
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;