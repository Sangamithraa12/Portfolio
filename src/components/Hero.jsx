import { motion } from "framer-motion";
import { ArrowRight, Download, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 flex flex-col items-center justify-center min-h-[90vh] text-center">
      


      {/* Heading */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-4xl"
      >
        Hi, I'm <span className="text-gradient">SANGAMITHRA.P</span> <br className="hidden md:block" />
        Software Developer <br />
        <span className="text-3xl md:text-5xl text-slate-400 mt-2 block">Full Stack (MERN)</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed"
      >
        Aspiring full-stack developer pursuing B.Tech in IT, with a strong command of MERN stack, Angular, and .NET. Driven by a passion for turning complex problems into elegant, scalable solutions through thoughtful and efficient engineering.
      </motion.p>

      {/* CTAs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
      >
        <a 
          href="#projects" 
          className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(99,102,241,0.4)]"
        >
          View My Work
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>

        <a 
          href="/resume.pdf" 
          className="w-full sm:w-auto px-8 py-4 glass-card hover:bg-white/10 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Download size={18} />
          Download Resume
        </a>
      </motion.div>



    </section>
  );
}