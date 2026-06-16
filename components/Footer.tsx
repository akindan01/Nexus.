"use client";

import Image from "next/image";
import { motion } from "framer-motion";
export default function Footer() {
  return (
    <motion.footer className="bg-black text-white font-[family-name:var(--font-plus-jakarta-sans)] pt-32 pb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col justify-between min-h-[400px]">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Logo */}
          <div>
            <Image 
              src="/gapy.png" 
              alt="Gapy Nexus Logo" 
              width={880} 
              height={320} 
              className="w-[220px] h-auto object-contain"
              quality={100}
              unoptimized
              priority
            />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col text-sm tracking-wider text-white font-light text-left md:text-left">
            <p className="mb-1">GAPY NEXUS</p>
            <p>+44 1174035859</p>
            <p>HELLO@ORCA.STUDIO</p>
            <p>29 ST AUGUSTINES PARADE, BRISTOL BS1 4UL</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mt-40 text-sm text-gray-300 font-light">
          {/* Social Links */}
          <div className="flex flex-wrap gap-6 md:gap-10">
            <a href="#" className="hover:text-white transition-colors duration-300">Instagram</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Linkedin</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Facebook</a>
            <a href="#" className="hover:text-white transition-colors duration-300">X</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Newsletter</a>
          </div>

          {/* Copyright & Policy */}
          <div className="flex items-center gap-3">
            <a href="#policy" className="text-red-600 hover:text-red-500 transition-colors duration-300 font-medium">Privacy Policy</a>
            <span>©Gapy Nexus Inc. 2026</span>
          </div>
        </div>

      </div>
    </motion.footer>
  );
}
