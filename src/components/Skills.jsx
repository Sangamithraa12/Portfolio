import { motion } from "framer-motion";
import { Code2, Database, Layout, Terminal, Wrench, Users } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Layout className="text-cyan-400" size={20} />,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Angular"]
    },
    {
      title: "Backend",
      icon: <Terminal className="text-indigo-400" size={20} />,
      skills: ["Node.js", "Express.js", "ASP.NET Core"]
    },
    {
      title: "Databases",
      icon: <Database className="text-purple-400" size={20} />,
      skills: ["MongoDB", "MySQL", "SQL Server"]
    },
    {
      title: "Languages",
      icon: <Code2 className="text-green-400" size={20} />,
      skills: ["Python", "Java", "C#"]
    },
    {
      title: "Tools & Concepts",
      icon: <Wrench className="text-orange-400" size={20} />,
      skills: ["Git", "GitHub", "Postman", "VS Code", "REST APIs", "OOP", "SDLC", "Agile"]
    },
    {
      title: "Soft Skills",
      icon: <Users className="text-pink-400" size={20} />,
      skills: ["Problem Solving", "Analytical Thinking", "Communication", "Teamwork"]
    }
  ];

  return (
    <section id="skills" className="py-12 scroll-mt-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical <span className="text-gradient">Skills</span></h2>
        <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 rounded-2xl border border-white/5 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="p-2 rounded-lg bg-slate-800/50 border border-white/5">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-white">{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIndex) => (
                <span 
                  key={sIndex} 
                  className="px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-800/50 rounded-lg border border-white/5 hover:border-indigo-500/50 hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
