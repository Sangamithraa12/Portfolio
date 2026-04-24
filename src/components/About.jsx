import { BookOpen, Award, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const cards = [
    {
      icon: <BookOpen className="text-indigo-400" size={24} />,
      title: "Education",
      details: [
        { year: "2022 – 2026", degree: "B.Tech in Information Technology", school: "Adithya Institute of Technology", score: "CGPA: 8.21" },
        { year: "2021 – 2022", degree: "HSC", school: "Sri Ragavendra Higher Secondary School", score: "83%" },
        { year: "2019 – 2020", degree: "SSLC", school: "St. John De Britto Girls High School", score: "77%" }
      ]
    },
    {
      icon: <Award className="text-purple-400" size={24} />,
      title: "Research & Innovation",
      list: [
        'Presented a research paper titled "Smart Curtain Control System" at ICAIT 2025.',
        'Published a research chapter in JSER (ISBN: 978-81-986573-4-3).',
        'Presented a research paper titled "AI-Powered Industrial Gas Leak Detection and Prediction System" at ETISE-2K26 (2026).'
      ]
    },
    {
      icon: <Zap className="text-cyan-400" size={24} />,
      title: "Achievements",
      desc: "Participated in a Web Development Hackathon conducted by CognoRise Infotech."
    }
  ];

  return (
    <section id="about" className="py-12 scroll-mt-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About <span className="text-gradient">Me</span></h2>
        <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 glass-card p-8 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <BookOpen size={100} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">My Journey</h3>
          <div className="text-slate-400 leading-relaxed relative z-10 space-y-4 text-sm md:text-base">
            <p>I started with curiosity — and turned it into code. As a B.Tech IT student specializing in the MERN stack, Angular, and .NET, I've grown from building static web pages to developing scalable, full-stack applications with real-world impact.</p>
            <p>Through internships, team projects, and international research presentations, I've honed my skills across the entire development lifecycle — from database design to deployment. I build with purpose: clean, maintainable, and efficient.</p>
            <p>Currently focused on becoming a well-rounded Full Stack Developer, I'm always learning, always building, and always looking for problems worth solving.</p>
          </div>
        </div>

        <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-6 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-colors ${index === 0 ? 'sm:col-span-2' : ''} flex flex-col h-full`}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 border border-white/10 shadow-lg">
                  {card.icon}
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">{card.title}</h4>
                {card.desc && <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>}
                {card.list && (
                  <ul className="list-disc list-outside ml-4 text-slate-400 text-sm leading-relaxed space-y-2">
                    {card.list.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                )}
                {card.details && (
                  <div className="space-y-4 mt-2">
                    {card.details.map((item, i) => (
                      <div key={i} className="border-l-2 border-indigo-500/30 pl-4 relative">
                        <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-indigo-500"></div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4">
                          <span className="text-indigo-300 font-medium text-sm leading-tight">{item.degree}</span>
                          <span className="text-xs font-semibold text-cyan-400 bg-cyan-900/20 px-2 py-0.5 rounded whitespace-nowrap self-start sm:self-auto">{item.score}</span>
                        </div>
                        <p className="text-slate-400 text-xs mt-1.5">{item.school}</p>
                        <p className="text-slate-500 text-xs mt-0.5">{item.year}</p>
                      </div>
                    ))}
                  </div>
                )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}