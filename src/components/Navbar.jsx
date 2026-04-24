import { useState, useEffect } from "react";
import { Menu, X, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Close mobile menu on hash change
    const handleHashChange = () => setIsOpen(false);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? "glass py-4 shadow-lg shadow-black/20" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm group-hover:rotate-12 transition-transform duration-300">
              S
            </span>
            <span>SANGAMITHRA.P</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-slate-700">
              <a href="https://github.com/Sangamithraa12" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <FaGithub size={18} />
              </a>
              <a href="https://www.linkedin.com/in/sangamithra-palanisamy-272693310/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 -mr-2 text-slate-300 hover:text-white focus:outline-none transition-transform active:scale-90"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setTimeout(() => setIsOpen(false), 100)}
                  className="text-lg font-medium text-slate-300 hover:text-white active:text-indigo-400 py-4 block border-b border-white/5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center space-x-6 pt-4 border-t border-white/10">
                <a href="https://github.com/Sangamithraa12" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">
                  <FaGithub size={20} />
                </a>
                <a href="https://www.linkedin.com/in/sangamithra-palanisamy-272693310/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400">
                  <FaLinkedin size={20} />
                </a>
                <a href="mailto:sangamithrap4@gmail.com" className="text-slate-400 hover:text-indigo-400">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}