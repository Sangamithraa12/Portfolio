import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      company: "Pantech eLearning Pvt. Ltd.",
      roles: [
        {
          title: "Full Stack Developer (MERN) Intern",
          date: "Jan 2026",
          description: [
            "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
            "Built responsive and interactive user interfaces using React.js.",
            "Designed and implemented RESTful APIs for frontend-backend integration.",
            "Managed and structured data using MongoDB.",
            "Performed debugging, testing, and performance optimization."
          ]
        },
        {
          title: "Full Stack Web Development Intern",
          date: "Jun 2025 – Jul 2025",
          description: [
            "Developed responsive web applications using HTML5, CSS3, and JavaScript.",
            "Integrated RESTful services with backend systems.",
            "Participated in Agile sprint discussions and requirement analysis.",
            "Performed debugging, testing, and performance optimization."
          ]
        }
      ]
    },
    {
      company: "Vnet",
      roles: [
        {
          title: "Web Development Intern",
          date: "May 2024 – Jun 2024",
          description: [
            "Built responsive web applications based on client requirements.",
            "Assisted in testing, deployment, and documentation.",
            "Collaborated with team members to ensure timely delivery."
          ]
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-12 scroll-mt-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Professional <span className="text-gradient">Experience</span></h2>
        <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <div className="relative border-l-2 border-indigo-500/30 ml-4 md:ml-0 md:pl-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="absolute -left-[41px] md:-left-[41px] top-1 w-6 h-6 rounded-full bg-slate-900 border-4 border-indigo-500 flex items-center justify-center">
                <Briefcase size={10} className="text-white hidden" />
              </div>
              
              <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 hover:border-indigo-500/20 transition-all">
                <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4 inline-block">{exp.company}</h3>
                
                <div className="space-y-6">
                  {exp.roles.map((role, rIndex) => (
                    <div key={rIndex} className="relative">
                      {rIndex !== 0 && <div className="absolute -top-4 left-0 w-full h-px bg-white/5"></div>}
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-lg font-semibold text-indigo-300">{role.title}</h4>
                        <span className="text-sm font-medium text-cyan-400 bg-cyan-900/20 px-3 py-1 rounded-full whitespace-nowrap ml-4">{role.date}</span>
                      </div>
                      <ul className="list-disc list-outside ml-5 text-slate-400 text-sm leading-relaxed space-y-2">
                        {role.description.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
