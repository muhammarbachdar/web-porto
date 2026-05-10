// components/Contact.jsx
import React from "react";

const Contact = () => {
  const contacts = [
    {
      name: "Email",
      url: "mailto:muhammarbachdar@gmail.com",
      // Kita tambahin properti target khusus di sini
      target: "_self", 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      url: "https://github.com/muhammarbachdar",
      target: "_blank",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.698.83.578C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/muhammarbchdr",
      target: "_blank",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.205 0 22.225 0z" />
        </svg>
      ),
    },
  ];

  return (
    // Tambahin id="contact" di sini
    <footer id="contact" className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Mari Berkolaborasi!
        </h2>
        <p className="text-gray-300 max-w-lg mx-auto mb-10">
          Siap membantu mewujudkan ide Anda menjadi solusi backend yang tangguh.
          Hubungi saya melalui salah satu platform di bawah ini.
        </p>

        <div className="flex justify-center gap-6 md:gap-8 mb-12">
          {contacts.map((item, idx) => (
            <a
              key={idx}
              href={item.url}
              target={item.target} // Pakai target dari data di atas
              rel={item.target === "_blank" ? "noopener noreferrer" : ""}
              className="text-gray-400 hover:text-indigo-400 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
              aria-label={item.name}
            >
              {item.icon}
            </a>
          ))}
        </div>

        <div className="text-gray-500 text-sm border-t border-gray-800 pt-8 mt-4">
          © {new Date().getFullYear()} Muhammad Ammar Ramadan Bachdar. 
          All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Contact;