import React, { useEffect } from "react";
import { motion } from "framer-motion";
import "./inter.css";

export default function App() {
  useEffect(() => {
    document.title = "Suraj Joshi — Portfolio";
  }, []);

  const navLinks = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#connect", label: "Connect" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-gray-100">

      {/* TOP BLUE STRIP */}
      <div className="h-2 w-full bg-blue-600" />

      {/* NAVBAR (ANIMATED) */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full bg-[#050816]/80 border-b border-white/10 px-12 py-4 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md"
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold">
            S
          </div>
          <span className="text-lg font-semibold tracking-wide">Suraj Joshi</span>
        </div>

        {/* Nav Items */}
        <div className="flex gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-blue-400 transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-white/10 transition"
        >
          Get in touch
        </a>
      </motion.nav>

      {/* MAIN CONTENT */}
      <main className="px-8 py-12">

        {/* HERO SECTION (ANIMATED + FIXED) */}
        <section id="hero" className="w-full flex justify-center mt-4 mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-6xl w-full bg-[#0b0f19] rounded-3xl px-12 py-12 flex items-center gap-16 shadow-[0_0_40px_rgba(0,0,0,0.7)]"
          >

            {/* IMAGE */}
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-52 h-52 rounded-full overflow-hidden border-4 border-[#050816] shadow-xl"
            >
              <img
                src="https://i.pravatar.cc/400"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* TEXT */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex-1"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-gray-400 mb-2">
                Full Stack Developer • ML Enthusiast
              </p>

              <h1 className="text-4xl md:text-5xl font-bold mb-4">Suraj Joshi</h1>

              <p className="text-gray-300 leading-relaxed max-w-xl mb-8 text-sm md:text-base">
                I’m Suraj — a CS student who turns random ideas into real projects.
                I like building full stack apps, ML models, and weird side projects
                that actually do something.
              </p>

              {/* BUTTONS */}
              <div className="flex gap-4"> 
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  href="\src\assets\ch.pdf"
                  download="ch.pdf"
                  className="px-6 py-2 rounded-full bg-blue-600 text-sm font-medium hover:bg-blue-500 transition border border-blue-500"
                >
                  Download CV
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  href="#contact"
                  className="px-6 py-2 rounded-full border border-white/40 text-sm font-medium hover:bg-white/10 transition"
                >
                  Contact
                </motion.a>
              </div>
            </motion.div>

          </motion.div>
        </section>

        {/* ABOUT */}
        <section id="about" className="w-full flex justify-center mb-16">
          <div className="max-w-6xl w-full bg-[#0b0f19] rounded-3xl px-10 py-10 shadow-[0_0_35px_rgba(0,0,0,0.6)]">
            <h2 className="text-2xl font-semibold mb-4">About Me</h2>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              I’m Suraj, a developer who enjoys building full stack products and
              experimenting with machine learning. I’ve worked on things like a
              carbon tracking app, a power outage prediction system, and custom
              assistants that automate boring tasks.
              <br /><br />
              When I’m not arguing with JavaScript or tuning an XGBoost model,
              I’m probably in the gym convincing myself my muscles WILL grow.
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="w-full flex justify-center mb-16">
          <div className="max-w-6xl w-full bg-[#0b0f19] rounded-3xl px-10 py-10 shadow-[0_0_35px_rgba(0,0,0,0.6)]">
            <h2 className="text-2xl font-semibold mb-6">Skills</h2>

            <div className="grid grid-cols-4 gap-4 text-sm">
              {[
                "Data Structures & Algorithms",
                "React",
                "HTML",
                "CSS",
                "JavaScript",
                "C++",
                "Java",
                "SQL",
                "Databases",
                "Node.js",
                "Express",
                "Machine Learning",
              ].map((skill) => (
                <div
                  key={skill}
                  className="px-4 py-3 rounded-2xl bg-[#101522] border border-white/10 text-gray-200 text-center hover:border-blue-500 hover:text-blue-300 transition"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="w-full flex justify-center mb-16">
          <div className="max-w-6xl w-full bg-[#0b0f19] rounded-3xl px-10 py-10 shadow-[0_0_35px_rgba(0,0,0,0.6)]">
            <h2 className="text-2xl font-semibold mb-8">Projects</h2>

            <div className="grid grid-cols-2 gap-8">
              <article className="p-6 rounded-2xl bg-[#101522] border border-white/10 hover:border-blue-500 transition">
                <h3 className="text-xl font-semibold mb-2">CarbonFlow AI</h3>
                <p className="text-sm text-gray-300 mb-4">
                  A carbon-tracking system using MERN + FastAPI and ML.
                </p>
                <a
                  href="https://github.com/Surajjoshi2004/Carbon_tracker_app"
                  target="_blank"
                  className="inline-block text-sm px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 transition"
                >
                  GitHub
                </a>
              </article>

              <article className="p-6 rounded-2xl bg-[#101522] border border-white/10 hover:border-blue-500 transition">
                <h3 className="text-xl font-semibold mb-2">
                  Power Outage Prediction
                </h3>
                <p className="text-sm text-gray-300 mb-4">
                  ML-powered outage prediction using XGBoost.
                </p>
                <a
                  href="https://github.com/Surajjoshi2004/mlprojec"
                  target="_blank"
                  className="inline-block text-sm px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 transition"
                >
                  GitHub
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* CONNECT */}
        <section id="connect" className="w-full flex justify-center mb-16">
          <div className="max-w-6xl w-full bg-[#0b0f19] rounded-3xl px-10 py-10 shadow-[0_0_35px_rgba(0,0,0,0.6)] text-center">
            <h2 className="text-2xl font-semibold mb-4">Connect With Me</h2>
            <p className="text-gray-300 text-sm mb-6">
              Want to see more? Stalk my commits or judge my coding style.
            </p>

            <div className="flex justify-center gap-6">
              <a
                href="https://github.com/Surajjoshi2004"
                target="_blank"
                className="px-5 py-2 rounded-full border border-white/25 hover:bg-white/10 transition"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/suraj004/"
                target="_blank"
                className="px-5 py-2 rounded-full border border-white/25 hover:bg-white/10 transition"
              >
                LinkedIn
              </a>
              <a
                href="https://codolio.com/profile/0VQxAlJj"
                target="_blank"
                className="px-5 py-2 rounded-full border border-white/25 hover:bg-white/10 transition"
              >
                Codolio
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="w-full flex justify-center mb-10">
          <div className="max-w-6xl w-full bg-[#0b0f19] rounded-3xl px-10 py-10 shadow-[0_0_35px_rgba(0,0,0,0.6)] text-center">
            <h2 className="text-2xl font-semibold mb-4">Contact</h2>
            <p className="text-gray-300 text-sm mb-6">
              Have an idea, a project, or just want to talk tech?
            </p>

            <a
              href="mailto:suraj@example.com"
              className="px-6 py-3 rounded-full border border-white/25 hover:bg-white/10 transition"
            >
              Email Me
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Suraj Joshi — Portfolio
      </footer>
    </div>
  );
}
