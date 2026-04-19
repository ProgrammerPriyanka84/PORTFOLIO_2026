"use client";

import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section className="relative z-20 w-full bg-[#121212] py-24 px-6 md:px-20 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Experience & Certification.</h2>
        </motion.div>

        <div className="space-y-20 block lg:flex lg:space-y-0 lg:space-x-12 xl:space-x-20">
          {/* Left Side: Internship Timeline */}
          <div className="flex-1 space-y-12">
            <h3 className="text-2xl font-semibold border-b border-orange-500/30 pb-4 flex items-center">
              Internship Experience
            </h3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-8 border-l border-white/10 hover:border-orange-500/50 transition-colors duration-300"
            >
              <div className="absolute w-4 h-4 bg-orange-500 rounded-full -left-[8.5px] top-1.5 shadow-[0_0_15px_rgba(249,115,22,0.8)]"></div>
              <h4 className="text-xl md:text-2xl font-bold">1-Month Internship</h4>
              <p className="text-orange-400 mb-2 mt-1 font-medium">Ardent Computech Pvt. Ltd.</p>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">Student Internship</span>
                <span className="text-xs font-bold tracking-wider text-green-300 bg-green-500/10 px-3 py-1.5 rounded border border-green-500/30 uppercase">Completed</span>
              </div>
              <ul className="list-none space-y-3 pl-2 text-gray-300 font-light leading-relaxed">
                <li className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-orange-500/60 before:rounded-full">Topic: Robotics and Embedded System</li>
                <li className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-orange-500/60 before:rounded-full">Completed hands-on training as part of student development</li>
              </ul>
            </motion.div>
          </div>

          {/* Right Side: Certification Card */}
          <div className="flex-1 space-y-12">
            <h3 className="text-2xl font-semibold border-b border-orange-500/30 pb-4 mt-16 md:mt-0">Professional Certification</h3>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/[0.06] hover:border-orange-500/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(249,115,22,0.1)] group"
              >
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-orange-500/10 group-hover:text-orange-400 group-hover:border-orange-500/30 transition-colors">
                    <i className="fa-solid fa-trophy" style={{ color: 'inherit', fontSize: '24px', marginRight: '8px', verticalAlign: 'middle' }}></i>
                  </div>
                  <div className="w-full">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-1">
                      <h4 className="text-xl font-bold xl:max-w-[200px] 2xl:max-w-none">CITA, C & C++</h4>
                      <span className="shrink-0 max-w-max text-xs font-bold tracking-wider text-orange-300 bg-orange-500/10 px-3 py-1.5 rounded-full border border-orange-500/30 uppercase">
                        Certified
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mt-2">Institute: NYCTA, Bandel</p>
                    <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                      Professional certification completed in CITA, C and C++ as part of technical skill development.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
