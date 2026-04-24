import { motion } from "framer-motion";
import { ExternalLink, Folder } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "ProjectHub",
      description: "A comprehensive project management platform with robust backend security. Features include a modern clean-tech aesthetic UI, secure authentication utilizing BCrypt hashing, and optimized data mapping.",
      tech: ["Angular", "ASP.NET Core", "SQL Server", "BCrypt"],
      github: "https://github.com/Sangamithraa12/PROJECT-HUB",
      live: "#"
    },
    {
      title: "TaskSphere",
      description: "A robust task management system featuring secure authentication with JWT and BCrypt, full CRUD functionalities, and RESTful APIs for seamless frontend-backend integration.",
      tech: ["Angular", "ASP.NET Core", "SQL Server", "JWT"],
      github: "https://github.com/Sangamithraa12/TaskSphere",
      live: "#"
    },
    {
      title: "E-Store Book Management",
      description: "A comprehensive e-commerce platform for book management. Implemented full CRUD operations and integrated frontend and backend systems for smooth data flow and user experience.",
      tech: ["MongoDB", "Express.js", "React", "Node.js"],
      github: "#",
      live: "#"
    },
    {
      title: "Climate Analytics Dashboard",
      description: "A real-time weather data visualization platform built using the OpenWeather API. Features dynamic charts and responsive design for monitoring global climate metrics.",
      tech: ["React", "OpenWeather API", "Tailwind CSS"],
      github: "#",
      live: "#"
    },
    {
      title: "Real-Time Chat App",
      description: "An interactive chat application supporting real-time messaging, user authentication, and secure data transmission.",
      tech: ["React", "Node.js", "Socket.io", "MongoDB"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-12 scroll-mt-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Things I've <span className="text-gradient">Built</span></h2>
        <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-8 rounded-2xl border border-white/5 group hover:border-indigo-500/30 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] transition-all duration-300 flex flex-col h-full relative overflow-hidden"
          >
            {/* Background Glow on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                <Folder size={28} />
              </div>
              <div className="flex gap-4">
                <a href={project.github} className="text-slate-400 hover:text-white transition-colors" title="GitHub Repo">
                  <FaGithub size={20} />
                </a>
                <a href={project.live} className="text-slate-400 hover:text-cyan-400 transition-colors" title="Live Demo">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors relative z-10">{project.title}</h3>
            
            <p className="text-slate-400 leading-relaxed mb-6 flex-grow relative z-10">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto relative z-10 pt-4 border-t border-white/10">
              {project.tech.map((tech, tIndex) => (
                <span key={tIndex} className="text-xs font-medium text-cyan-300/80 bg-cyan-900/20 px-2 py-1 rounded">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}