"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section id="about" className="py-24 bg-[#fafafa] font-[family-name:var(--font-plus-jakarta-sans)]" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* Top Header */}
        <motion.h2 
          className="text-4xl md:text-5xl font-bold mb-40 text-black tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          About Gapy Nexus<span className="text-red-500">.</span>
        </motion.h2>

        {/* Second Header */}
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-12 text-black tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Why Gapy Nexus<span className="text-red-500">.</span>
        </motion.h2>

        {/* Cards Row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          
          {/* Card 1 */}
          <motion.div 
            className="w-full md:w-1/3 h-[380px] bg-[#828282] flex flex-col items-center justify-center p-8 text-center text-white transition-transform hover:-translate-y-2 duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            <svg
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mb-8"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M8 16l4-8 4 8" />
              <path d="M9.5 13h5" />
            </svg>
            <h3 className="font-bold text-lg mb-4 tracking-wider">WHY GAPY NEXUS</h3>
            <p className="text-[13px] leading-relaxed text-gray-100 font-light">
              The best agency for all your brand design needs contact us today and you would be glad you did thank you for your coperation reach out for your design today and thank
            </p>
          </motion.div>

          {/* Card 2 (Taller) */}
          <motion.div 
            className="w-full md:w-1/3 h-[450px] bg-[#333333] flex flex-col items-center justify-center p-8 text-center text-white shadow-2xl transition-transform hover:-translate-y-2 duration-300 z-10"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <svg
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mb-8"
            >
              <path d="M9 18h6" />
              <path d="M10 22h4" />
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5" />
              <path d="M12 2v2" />
              <path d="M5 5l1.5 1.5" />
              <path d="M19 5l-1.5 1.5" />
              <path d="M2 10h2" />
              <path d="M20 10h2" />
            </svg>
            <h3 className="font-bold text-lg mb-4 tracking-wider">WHY GAPY NEXUS</h3>
            <p className="text-[13px] leading-relaxed text-gray-300 font-light">
              The best agency for all your brand design needs contact us today and you would be glad you did thank you for your coperation reach out for your design today and thank
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            className="w-full md:w-1/3 h-[380px] bg-[#828282] flex flex-col items-center justify-center p-8 text-center text-white transition-transform hover:-translate-y-2 duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <svg
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mb-8"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <h3 className="font-bold text-lg mb-4 tracking-wider">WHY GAPY NEXUS</h3>
            <p className="text-[13px] leading-relaxed text-gray-100 font-light">
              The best agency for all your brand design needs contact us today and you would be glad you did thank you for your coperation reach out for your design today and thank
            </p>
          </motion.div>

        </div>

        {/* Stats Row */}
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 mt-32 px-4 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          
          <div className="flex flex-col items-center">
            <h3 className="text-6xl md:text-7xl font-black text-black tracking-tighter mb-2">150+</h3>
            <p className="text-black font-bold text-sm tracking-tight">PROJECTS DELIVERED</p>
          </div>

          <div className="flex flex-col items-center">
            <h3 className="text-6xl md:text-7xl font-black text-black tracking-tighter mb-2">100%</h3>
            <p className="text-black font-bold text-sm tracking-tight">PASSION</p>
          </div>

          <div className="flex flex-col items-center">
            <h3 className="text-6xl md:text-7xl font-black text-black tracking-tighter mb-2">24</h3>
            <p className="text-black font-bold text-sm tracking-tight">GLOBAL CLIENT</p>
          </div>

          <div className="flex flex-col items-center">
            <h3 className="text-6xl md:text-7xl font-black text-black tracking-tighter mb-2">12+</h3>
            <p className="text-black font-bold text-sm tracking-tight">DESIGN AWARD</p>
          </div>

        </motion.div>

      </div>
    </motion.section>
  );
}
