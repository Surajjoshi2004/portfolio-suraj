import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0F1F] text-white font-sans scroll-smooth">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-[#0A0F1F]/80 backdrop-blur-xl z-50 border-b border-white/10 px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-semibold tracking-wide">Suraj</h1>

        <div className="flex gap-8 text-lg opacity-90">
          <a href="#hero" className="hover:text-gray-300 transition">Home</a>
          <a href="#about" className="hover:text-gray-300 transition">About</a>
          <a href="#projects" className="hover:text-gray-300 transition">Projects</a>
          <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="hero"
        className="h-screen flex flex-col justify-center items-center text-center px-6 relative"
      >
        {/* Subtle gradient glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/20 via-transparent to-transparent blur-3xl"></div>

        <h1 className="text-6xl font-bold mb-4 tracking-tight">
          Suraj Joshi
        </h1>

        <p className="text-xl opacity-80 max-w-2xl">
          Full Stack Developer • ML Enthusiast  
          <br />Focused on building scalable, beautiful, and efficient products.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-400 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl border border-white/20 font-medium hover:bg-white/10 transition"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>
        <p className="text-lg opacity-80 leading-relaxed">
          I'm Suraj, a Computer Science student and full-stack developer who enjoys
          building clean UI and ML-backed projects.  
          I focus on logic, design, and creating meaningful technical solutions.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Project 1 */}
          <div className="p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
            <h3 className="text-2xl font-bold mb-3">CarbonFlow AI</h3>
            <p className="opacity-80 mb-6">
              A carbon-tracking system using MERN + FastAPI and ML models to
              analyze and reduce emissions.
            </p>

            <a
              href="https://github.com/Surajjoshi2004/Carbon_tracker_app"
              target="_blank"
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition"
            >
              GitHub
            </a>
          </div>

          {/* Project 2 */}
          <div className="p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
            <h3 className="text-2xl font-bold mb-3">Power Outage Prediction</h3>
            <p className="opacity-80 mb-6">
              ML-powered outage prediction using XGBoost and real-world weather + energy data.
            </p>

            <a
              href="https://github.com/Surajjoshi2004/mlprojec"
              target="_blank"
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition"
            >
              GitHub
            </a>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 max-w-xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
        <p className="opacity-80 mb-6">
          Want to collaborate? I’m always open to discussions.
        </p>

        <a
          href="mailto:suraj@example.com"
          className="px-6 py-3 border border-white/20 rounded-xl hover:bg-white/10 transition"
        >
          Email Me
        </a>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm opacity-50">
        © {new Date().getFullYear()} Suraj Joshi — Portfolio
      </footer>
    </div>
  );
}
