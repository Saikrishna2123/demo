import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Smartphone } from "lucide-react";

// Custom hook for a typing effect on the hero text
const useTypingEffect = (strings, typeSpeed, backSpeed, loop) => {
  const [displayText, setDisplayText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timeout;
    const currentString = strings[stringIndex];

    if (isTyping) {
      if (displayText.length < currentString.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentString.substring(0, displayText.length + 1));
        }, typeSpeed);
      } else {
        setIsTyping(false);
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 1000); // Pause at end of string
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentString.substring(0, displayText.length - 1));
        }, backSpeed);
      } else {
        setIsTyping(true);
        if (loop) {
          setStringIndex((prevIndex) => (prevIndex + 1) % strings.length);
        }
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, stringIndex, strings, typeSpeed, backSpeed, loop]);

  return displayText;
};

const projects = [
  {
    title: "Power Supply Demand Forecasting",
    desc: "Forecasted hourly electrical demand using Decision Tree and Random Forest models.",
    tech: ["Python", "ML", "Decision Tree", "Random Forest"],
    link: "#",
  },
  {
    title: "Automated Blood Group Detection",
    desc: "AI-powered system using YOLOv8 and CNN for non-invasive blood group detection.",
    tech: ["YOLOv8", "CNN", "Deep Learning"],
    link: "#",
  },
  {
    title: "Color Recognition Tool",
    desc: "Web app that generates color palettes from images with real-time visualization.",
    tech: ["JavaScript", "Web App", "Image Processing"],
    link: "#",
  },
];

export default function Portfolio() {
  const typedStrings = ["Hello 👋, I'm Sai Krishna", "Aspiring Software Engineer", "Java | HTML | CSS | SQL"];
  const typedText = useTypingEffect(typedStrings, 60, 40, true);
  
  return (
    <>
      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .blinking-cursor::after {
            content: '|';
            animation: blink-caret .75s step-end infinite;
        }
        @keyframes blink-caret {
            from, to { opacity: 0 }
            50% { opacity: 1 }
        }
        `}
      </style>
      <div className="min-h-screen bg-gray-100 text-gray-800">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          {/* Header */}
          <header className="flex items-center justify-between py-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl font-extrabold text-gray-900">Sai Krishna Gajawada</h1>
              <p className="text-sm text-gray-500">Software Engineer</p>
            </motion.div>
            <nav className="hidden md:flex items-center space-x-6 text-gray-600 font-medium">
              <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
              <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
              <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
            </nav>
          </header>

          {/* Hero Section */}
          <section className="py-20 text-center">
            <motion.h2
              className="text-4xl sm:text-5xl font-bold leading-tight text-gray-900"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="blinking-cursor">{typedText}</span>
            </motion.h2>
            <motion.p
              className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Passionate about building efficient, reliable applications. Skilled in <span className="text-blue-600 font-semibold">Java, HTML, CSS, SQL</span>, and eager to contribute to impactful projects.
            </motion.p>
            <motion.div
              className="flex justify-center flex-wrap gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <a href="mailto:ashokgajawada49@gmail.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-700 transition-colors">
                <Mail size={18} /> Email
              </a>
              <a href="/GajavadaSaiKrishna.pdf" download className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-400 text-gray-800 font-medium hover:bg-gray-200 transition-colors">
                Resume
              </a>
            </motion.div>
          </section>
          
          <hr className="my-12 border-gray-300" />

          {/* Projects Section */}
          <section id="projects" className="py-12">
            <h3 className="text-3xl font-bold mb-8 text-gray-900">Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((p) => (
                <motion.article
                  key={p.title}
                  whileHover={{ scale: 1.03, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
                >
                  <h4 className="font-semibold text-lg text-gray-900">{p.title}</h4>
                  <p className="text-sm text-gray-500 mt-2">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {p.tech.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-600 font-medium">{t}</span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <hr className="my-12 border-gray-300" />

          {/* About Section */}
          <section id="about" className="py-12">
            <h3 className="text-3xl font-bold mb-6 text-gray-900">About Me</h3>
            <p className="text-gray-600 max-w-2xl">
              I am a recent graduate with a B.E. in Computer Science (AI & ML) from <span className="text-blue-600 font-semibold">Sathyabama University</span> with a CGPA of 8.60. My focus is on leveraging <span className="text-blue-600 font-semibold">Java, HTML, CSS, and SQL</span> to build clean, user-friendly applications. I am now eager to meet with fellow graduates and contribute my skills to impactful projects.
            </p>
          </section>

          <hr className="my-12 border-gray-300" />

          {/* Contact Section */}
          <section id="contact" className="py-12">
            <h3 className="text-3xl font-bold mb-6 text-gray-900">Contact</h3>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 max-w-2xl">
              <p className="text-gray-600">Want to collaborate? Let’s connect on any platform below:</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href="mailto:ashokgajawada49@gmail.com" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-400 hover:bg-gray-200 transition-colors">
                  <Mail size={18} /> Email
                </a>
                <a href="https://github.com/yourname" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-400 hover:bg-gray-200 transition-colors">
                  <Github size={18} /> GitHub
                </a>
                <a href="https://linkedin.com/in/yourname" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-400 hover:bg-gray-200 transition-colors">
                  <Linkedin size={18} /> LinkedIn
                </a>
                <a href="https://wa.me/916302491293" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-400 hover:bg-gray-200 transition-colors">
                  <Smartphone size={18} /> WhatsApp
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-200">
          <span>© {new Date().getFullYear()} Sai Krishna Gajawada</span>
        </footer>
      </div>
    </>
  );
}
