"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const servicesData = [
  {
    id: "design",
    title: "Design",
    content: [
      {
        subtitle: "Visual Identity",
        desc: "The visual foundation of your brand—logo, typography, colour palette, and more—crafted as a complete, cohesive system. Delivered in a digital brandbook that includes robust guidelines, templates, and sample applications.",
      },
      {
        subtitle: "Verbal Identity",
        desc: "Your brand's voice, tone, and point of view come to life here. Includes naming, messaging, headlines, sample copy, rally cries, and usage guidelines.",
      },
      {
        subtitle: "Brand Platforms",
        desc: "Your brand's voice, tone, and point of view come to life here. Includes naming, messaging, headlines, sample copy, rally cries, and usage guidelines.",
      },
    ],
  },
  {
    id: "planning",
    title: "Planning & Strategy",
    content: [],
  },
  {
    id: "advertising",
    title: "Advertising",
    content: [],
  },
  {
    id: "media",
    title: "Media",
    content: [],
  },
];

export default function Services() {
  const [expandedId, setExpandedId] = useState<string>("design");

  const toggleAccordion = (id: string) => {
    setExpandedId((prev) => (prev === id ? "" : id));
  };

  return (
    <motion.section id="services" className="py-24 bg-white font-[family-name:var(--font-plus-jakarta-sans)]" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Left Column */}
          <div className="w-full lg:w-[45%] flex flex-col">
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-8 text-black tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Our Services<span className="text-red-500">.</span>
            </motion.h2>
            <motion.div
              className="flex flex-col gap-6 text-black font-medium text-[15px] leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <p>
                We Provide Creative And Digital Solutions That Help Businesses Build Strong Brands
                And Functional Digital Products. Our Work Combines Strategy, Creativity, And
                Technology To Help Companies Communicate Clearly And Grow Confidently.
              </p>
              <p>
                As A Leading Creative Design Agency In Canada, We Help Businesses Uncover And
                Express The True Purpose Of Their Brand. By Shaping And Designing A Compelling
                Brand Experience That Connects With Audiences, We Position Companies To Stand
                Out And Thrive In A World Full Of Distractions And Intense Competition.
              </p>
            </motion.div>
          </div>

          {/* Right Column - Accordion */}
          <div className="w-full lg:w-[55%] flex flex-col gap-4">
            {servicesData.map((service) => {
              const isExpanded = expandedId === service.id;

              return (
                <motion.div
                  key={service.id}
                  className={`overflow-hidden transition-colors duration-300 cursor-pointer ${
                    isExpanded ? "bg-[#f4f4f4]" : "bg-[#dbdbdb] hover:bg-[#e0e0e0]"
                  }`}
                  onClick={() => toggleAccordion(service.id)}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {/* Accordion Header */}
                  <motion.div
                    className="flex items-center justify-between p-8 md:p-10"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    <motion.h3
                      className="text-3xl md:text-4xl font-bold text-black tracking-tight"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {service.title}
                      <span className="text-red-500">.</span>
                    </motion.h3>
                    <motion.div
                      className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border border-red-500 transition-transform duration-300 shrink-0 ${
                        isExpanded ? "" : "rotate-180"
                      }`}
                      animate={{ rotate: isExpanded ? 0 : 180 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-red-500"
                      >
                        <path d="M12 19V5" />
                        <path d="M5 12l7-7 7 7" />
                      </svg>
                    </motion.div>
                  </motion.div>

                  {/* Accordion Content */}
                  <motion.div
                    className={`transition-all duration-500 ease-in-out ${
                      isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                    initial={false}
                    animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 md:px-10 pb-10 flex flex-col gap-8">
                      {service.content.map((item, idx) => (
                        <div key={idx} className="flex flex-col gap-2">
                          <h4 className="text-black font-bold text-[17px]">
                            {item.subtitle}
                          </h4>
                          <p className="text-black text-sm md:text-[15px] leading-relaxed font-light">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </motion.section>
  );
}
