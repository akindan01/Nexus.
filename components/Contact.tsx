"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const options = ['New Business', 'Careers', 'Press Enquiry', 'General Enquiry'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <motion.section id="contact" className="py-24 bg-[#fafafa] font-[family-name:var(--font-plus-jakarta-sans)]"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}>
      <motion.div className="max-w-[1400px] mx-auto px-4 md:px-8"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.8, ease: "easeOut" }}>
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column */}
          <motion.div className="w-full lg:w-1/2 flex flex-col gap-12"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
                Contact us<span className="text-red-500">.</span>
              </h2>
              <p className="text-gray-800 font-medium text-[15px] leading-relaxed max-w-[95%]">
                Gapy Nexus Is A Creative Design And Digital Solutions Agency Dedicated To Helping Businesses Bring Their Ideas To Life Through Thoughtful Design And Technology. We Work With Brands To Create Strong Visual Identities, Functional Digital Products, And Engaging Experiences That Connect With People.
              </p>
            </div>

            <div className="flex flex-col gap-10">
              <div>
                <h3 className="text-sm font-bold text-black mb-2 tracking-wide">Send email</h3>
                <p className="text-2xl md:text-3xl font-light text-black tracking-tight">gapynexusinc@gmail.com</p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-black mb-2 tracking-wide">Call now</h3>
                <p className="text-2xl md:text-3xl font-light text-black tracking-tight">+1 587 000 0000</p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-black mb-2 tracking-wide">Our location</h3>
                <p className="text-2xl md:text-3xl font-light text-black tracking-tight">Calgary Alberta</p>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-sm font-bold text-black mb-4 tracking-wide">Find us</h3>
              <div className="flex flex-wrap gap-3">
                {['Instagram', 'Linkedin', 'Facebook', 'X'].map((social) => (
                  <button key={social} className="px-6 py-2 border border-gray-300 rounded-full text-sm font-medium text-black hover:bg-black hover:text-white transition-colors duration-300 hover:border-black">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column (Form) */}
          <motion.div className="w-full lg:w-1/2"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}>
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col gap-8">
              <h2 className="text-3xl md:text-4xl font-bold text-black tracking-tight">
                Send A Message<span className="text-red-500">.</span>
              </h2>
              
              <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col md:flex-row gap-5">
                  <input type="text" placeholder="Name" className="w-full bg-[#f4f4f4] px-5 py-4 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all font-light" />
                  <input type="tel" placeholder="Phone" className="w-full bg-[#f4f4f4] px-5 py-4 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all font-light" />
                </div>
                
                <input type="text" placeholder="Company" className="w-full bg-[#f4f4f4] px-5 py-4 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all font-light" />
                
                {/* Custom Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <div 
                    className="w-full bg-[#f4f4f4] px-5 py-4 rounded-xl flex justify-between items-center cursor-pointer text-black focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <span className={`font-light ${selectedOption ? "text-black" : "text-gray-500"}`}>
                      {selectedOption || 'Enquiry type'}
                    </span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}>
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-[#7a7a7a] rounded-xl overflow-hidden shadow-2xl z-50 py-2">
                      <div 
                        className="px-5 py-3 text-white cursor-pointer hover:bg-white/10 flex items-center gap-3 border-b border-white/20 mx-3 font-light text-[15px]"
                        onClick={() => { setSelectedOption(''); setIsDropdownOpen(false); }}
                      >
                        <div className="w-4 flex justify-center">
                          {!selectedOption && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white"><path d="M20 6L9 17l-5-5"/></svg>}
                        </div>
                        <span>Select one...</span>
                      </div>
                      {options.map((option) => (
                        <div
                          key={option}
                          className="px-5 py-3 text-white cursor-pointer hover:bg-white/10 flex items-center gap-3 border-b border-white/20 mx-3 last:border-0 font-light text-[15px]"
                          onClick={() => { setSelectedOption(option); setIsDropdownOpen(false); }}
                        >
                          <div className="w-4 flex justify-center">
                            {selectedOption === option && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white"><path d="M20 6L9 17l-5-5"/></svg>}
                          </div>
                          <span>{option}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <input type="email" placeholder="Email address" className="w-full bg-[#f4f4f4] px-5 py-4 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all font-light" />

                <textarea placeholder="Message" rows={5} className="w-full bg-[#f4f4f4] px-5 py-4 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all resize-none font-light" />

                <button type="submit" className="mt-4 w-full md:w-auto px-14 py-4 bg-black text-white font-medium rounded-xl hover:bg-gray-800 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 place-self-start">
                  Submit
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </motion.section>
  );
}
