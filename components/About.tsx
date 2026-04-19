"use client";

import { motion } from "framer-motion";

const TECH_STACK = [
  { category: "PROGRAMMING", items: ["C", "C++", "Python", "SQL"] },
  { category: "TOOLS & PLATFORMS", items: ["GitHub", "Power BI", "Generative AI"] }
];

export default function About() {
  return (
    <section className="relative z-20 w-full bg-[#121212] py-24 px-6 md:px-20 text-white border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6 text-gray-400 font-light leading-relaxed text-lg"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2">About Me.</h2>
            
            <p className="text-xl text-white font-medium border-l-2 border-orange-500 pl-4">
              Electronics student preparing for Data Science in AI.
            </p>
            
            <p>
              I am <strong className="text-white font-medium">Priyanka Dutta</strong>, a 2nd year diploma student in Electronic and Telecommunication Engineering at Women's Polytechnic Chandannagar College.
            </p>
            
            <p>
              My focus is building strong technical fundamentals through C, C++, Python, SQL, Power BI, and GitHub while exploring how AI can solve real-world problems.
            </p>
            
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 relative overflow-hidden group hover:border-orange-500/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(249,115,22,0.1)]">
              <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
              <p className="text-sm md:text-base leading-relaxed">
                Completed a <strong>1-month internship at Ardent Computech Pvt. Ltd.</strong> on <strong>Robotics and Embedded System</strong>, which strengthened my practical understanding of hardware-software integration.
              </p>
            </div>
            
            <p>
              I am actively building my portfolio and aiming to grow into <strong>Data Science in AI</strong> through consistent project work, certifications, and hands-on learning.
            </p>
            
            <ul className="space-y-3 mt-4 text-gray-300 bg-black/20 p-6 rounded-2xl border border-white/5">
              <li className="flex items-start">
                <i className="fa-solid fa-location-dot" style={{ color: 'inherit', fontSize: 'inherit', marginRight: '8px', verticalAlign: 'middle', marginTop: '4px' }}></i>
                <span><strong>Kundu Ghat</strong> · Chandannagar, Hooghly</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-bullseye" style={{ color: 'inherit', fontSize: 'inherit', marginRight: '8px', verticalAlign: 'middle', marginTop: '4px' }}></i>
                <span><strong>Career Goal</strong> · Data Science in AI</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-earth-europe" style={{ color: 'inherit', fontSize: 'inherit', marginRight: '8px', verticalAlign: 'middle', marginTop: '4px' }}></i>
                <span>Department: Electronic and Telecommunication Engineering</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-circle-check" style={{ color: 'inherit', fontSize: 'inherit', marginRight: '8px', verticalAlign: 'middle', marginTop: '4px' }}></i>
                <span>Certification: CITA, C & C++ (NYCTA, Bandel)</span>
              </li>
            </ul>
            
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col"
          >
            <h3 className="text-2xl font-semibold mb-8 flex items-center">
              Tech Stack & Expertise <span className="ml-4 h-[1px] flex-1 bg-white/10"></span>
            </h3>
            <div className="space-y-8">
              {TECH_STACK.map((group, idx) => (
                <div key={idx} className="group cursor-default">
                  <h4 className="text-xs font-bold tracking-[0.2em] text-orange-400 uppercase mb-4 opacity-80 group-hover:opacity-100 transition-opacity">{group.category}</h4>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((tech, tIdx) => {
                      const isCert = false;
                      return (
                        <span 
                          key={tIdx} 
                          className={`px-4 py-2 text-sm font-medium border rounded-full transition-all duration-300 ${
                            isCert 
                            ? "bg-orange-500/10 border-orange-500/30 text-orange-200" 
                            : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-orange-500/40 hover:text-white hover:shadow-[0_0_15px_rgba(249,115,22,0.2)]"
                          }`}
                        >
                          {tech}
                        </span>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
