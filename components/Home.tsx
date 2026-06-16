"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const projects = [
    {
      id: 1,
      image: "/gapyimage1.png",
      alt: "Project One",
      size: "small",
    },
    {
      id: 2,
      image: "/gapyimage2.jpg",
      alt: "Project Two",
      size: "large",
    },
    {
      id: 3,
      image: "/gapyimage3.png",
      alt: "Project Three",
      size: "small",
    },
  ];

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, projects.length]);

  const getPrevIndex = (index: number) => (index - 1 + projects.length) % projects.length;
  const getNextIndex = (index: number) => (index + 1) % projects.length;

  return (
    <>
      <motion.section id="home" className="relative bg-black text-white py-32 min-h-screen flex flex-col items-center justify-center overflow-hidden font-[family-name:var(--font-plus-jakarta-sans)]" initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }}>
        <motion.div 
          className="max-w-7xl mx-auto px-4 w-full relative z-10 md:mb-20 mb-70"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Bridging the gap between
            <br />
            ideas and <span className="text-red-500">execution.</span>
          </h2>
        </motion.div>

        {/* Background Pattern Image */}
        <motion.div 
          className="absolute right-[-100px] top-[-50px] md:right-[-80px] md:top-[-30px] lg:right-[-20px] lg:top-[-20px] pointer-events-none"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        >
          <Image
            src="/gapypattern.png"
            alt="GAPY Pattern"
            width={3000}
            height={3000}
            className="w-[600px] md:w-[900px] lg:w-[1200px] xl:w-[1400px] h-auto max-w-none"
            priority
          />
        </motion.div>
      </motion.section>

      {/* Image Carousel Section */}
      <section className="bg-black py-16 overflow-hidden font-[family-name:var(--font-plus-jakarta-sans)] -mt-82 relative z-20">
        <div className="max-w-[1400px] mx-auto px-4">

          {/* Carousel Indicators */}
          <div className="flex items-center justify-center gap-3 md:mb-12 mb-6">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex
                  ? "bg-red-500 w-3 h-3"
                  : "bg-gray-500 hover:bg-gray-400"
                  }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          {/* Image Layout - Masonry Style */}
          <div 
            className="flex items-center justify-center gap-4 md:gap-6 px-2 md:px-10"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <AnimatePresence mode="popLayout">
              {[getPrevIndex(activeIndex), activeIndex, getNextIndex(activeIndex)].map((projectIndex, visualIndex) => {
                const project = projects[projectIndex];
                const isCenter = visualIndex === 1;

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className={`relative rounded-lg overflow-hidden shrink-0 shadow-lg ${
                      isCenter 
                        ? "w-[280px] md:w-full md:max-w-[600px] h-[280px] md:h-[410px] z-10" 
                        : "w-[200px] md:w-[260px] h-[240px] md:h-[310px] opacity-70"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      priority
                    />
                    {isCenter && <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />}
                    {!isCenter && visualIndex === 0 && <div className="absolute inset-4 border-2 border-white/40 rounded-lg pointer-events-none" />}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Featured Work Grid Section */}
      <section className="bg-white py-24 font-[family-name:var(--font-plus-jakarta-sans)] relative z-20">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { src: '/ggaa.png', title: 'Kudi Kitchen', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/ggaa2.png', title: 'Sexty Something', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/ggaa3.png', title: 'Pirate Energy', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/ggaa4.png', title: 'Lasgidi', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/ggaa5.png', title: 'NGD Prime', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/gapyimage1.png', title: 'Eudaemonia', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse' },
              { src: '/ggaa7.png', title: 'Cola Pringles', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/ggaa8.png', title: 'Daron', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/ggaa9.png', title: 'Maia', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/ggaa10.png', title: 'Mdifce', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
              { src: '/gapyimage2.jpg', title: 'Ease', desc: 'Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred Cote Korean Steakhouse.' },
            ].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (idx % 3) * 0.1, ease: "easeOut" }}
                className="group relative bg-[#0a0a0a] rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(239,68,68,0.15)]"
              >
                {/* Image Container */}
                <div className="relative h-[350px] w-full overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <div className="w-12 h-[2px] bg-red-500 mb-5 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out delay-100"></div>
                  <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">{img.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 line-clamp-3 font-light">
                    {img.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 w-full md:mb-20 mt-20">
          <h2 className="text-black font-bold text-5xl">
            Lasgidi<br /> Local Gin
          </h2>
          <p className="text-black mt-4">
            Brand identity for a Korean fried chicken restaurant from the founders of the Michelin-starred <br /> Cote Korean Steakhouse.
          </p>
          <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white p-2 md:p-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow duration-500">
            <Image
              src="/ggaa4.png"
              alt="Lasgidi"
              width={2000}
              height={2000}
              className="mt-2 object-cover"
              priority
            />
          </div>
        </div>

        <div className="mt-6 max-w-6xl mx-auto px-4 items-center justify-center">
          <p className="text-black text-2xl mb-4">
            LASGIDI
          </p>
          <p className="text-black">

            Step into the vibrant heartbeat of Lagos, Nigeria's largest city, stretching from the Gulf of Guinea inland across Lagos Lagoon. Picture Victoria Island, pulsing with the energy of its beach resorts, chic boutiques, and lively nightlife. Meanwhile, Lagos Island beckons with the National Museum Lagos, a treasure trove of cultural artifacts, and Freedom Park, a historic site transformed into a vibrant venue for concerts and public gatherings.<br /><br />

            But Lagos is more than just a bustling metropolis—it's a state teeming with life and hustle. Here, the city wakes up at 12am and doesn't rest until 12am, as its resilient inhabitants navigate the challenges of daily life. Surviving in Lagos demands grit, determination, and an unwavering spirit.<br /><br />

            Inspired by the rhythm and resilience of Lagos, this product packaging design project captures the essence of this dynamic city. With every sip of this gin, immerse yourself in the beauty, culture, and daily hustle of Lagos. Welcome to the Lagos experience—where every moment is a celebration of life's vibrancy and diversity. Enjoy the journey.
          </p>
        </div>

        <div className="mt-20 flex flex-col items-center justify-center gap-16 px-4 md:px-8 w-full max-w-[1400px] mx-auto">
          <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white p-2 md:p-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow duration-500">
            <Image
              src="/lasgidi.png"
              alt="Lasgidi"
              width={2000}
              height={3000}
              className="w-full h-auto object-cover rounded-xl"
              priority
            />
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white p-2 md:p-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow duration-500">
            <Image
              src="/lasgidi2.png"
              alt="Lasgidi2"
              width={2000}
              height={3000}
              className="w-full h-auto object-cover rounded-xl"
              priority
            />
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white p-2 md:p-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow duration-500">
            <Image
              src="/lasgidi3.png"
              alt="Lasgidi3"
              width={2000}
              height={3000}
              className="w-full h-auto object-cover rounded-xl"
              priority
            />
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white p-2 md:p-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow duration-500">
            <Image
              src="/lasgidi4.png"
              alt="Lasgidi4"
              width={2000}
              height={3000}
              className="w-full h-auto object-cover rounded-xl"
              priority
            />
          </div>
        </div>
      </section>
    </>
  );
}