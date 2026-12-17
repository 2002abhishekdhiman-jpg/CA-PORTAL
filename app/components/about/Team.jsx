"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
const teamMembers = [
  {
    name: "CA Rahul Sharma",
    role: "Founder & Managing Partner",
    experience: "15+ Years Experience",
    image: "/team/team1.jpg",
  },
  {
    name: "CA Neha Gupta",
    role: "GST & Tax Consultant",
    experience: "10+ Years Experience",
    image: "/team/team2.jpg",
  },
  {
    name: "CA Amit Verma",
    role: "Audit & Assurance Head",
    experience: "12+ Years Experience",
    image: "/team/team3.jpg",
  },
  {
    name: "CA Priya Singh",
    role: "Financial Advisory Expert",
    experience: "8+ Years Experience",
    image: "/team/team4.jpg",
  },
];

export default function Team() {

  const [activeIndex, setActiveIndex] = useState(0);

  const scrollRef = useRef(null);

  // Scroll Handler for Left/Right Desktop Buttons
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Scrolls approx 1-2 cards width depending on screen size
      const scrollAmount = clientWidth * 0.75;

      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % teamMembers.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-10 transition-colors duration-300 dark:bg-slate-950 sm:py-16 lg:py-24">
      {/* Background Blur */}
      <div className="absolute -left-20 top-10 h-60 w-60 rounded-full bg-blue-100 blur-3xl dark:bg-blue-900/30 sm:-left-24 sm:h-80 sm:w-80" />
      <div className="absolute -right-20 bottom-10 h-60 w-60 rounded-full bg-cyan-100 blur-3xl dark:bg-cyan-900/30 sm:-right-24 sm:h-80 sm:w-80" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
        >
          <span className="rounded-full bg-blue-100 px-3.5 py-1.5 text-xs font-semibold text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 sm:px-4 sm:py-2 sm:text-sm">
            Meet Our Experts
          </span>

          <h2 className="mt-4 text-2xl font-bold text-black dark:text-white sm:mt-5 sm:text-4xl lg:text-5xl">
            Dedicated Chartered{" "}
            <span className="block text-blue-600">
              Accountant Professionals
            </span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-base sm:leading-7">
            Our experienced Chartered Accountants and financial professionals
            are committed to providing reliable taxation, audit, accounting,
            GST, and business advisory services.
          </p>
        </motion.div>

        {/* CAROUSEL WRAPPER */}
        <div className="relative mx-auto max-w-6xl px-2 sm:px-8">

          {/* Left Scroll Button (Desktop) */}
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll Left"
            className="absolute -left-2 top-1/2 z-30 hidden -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 p-3.5 text-slate-700 shadow-xl backdrop-blur-md transition-all duration-200 hover:bg-blue-600 hover:text-white dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-blue-600 sm:flex"
          >
            <FaChevronLeft size={16} />
          </button>

          {/* Right Scroll Button (Desktop) */}
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll Right"
            className="absolute -right-2 top-1/2 z-30 hidden -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 p-3.5 text-slate-700 shadow-xl backdrop-blur-md transition-all duration-200 hover:bg-blue-600 hover:text-white dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-blue-600 sm:flex"
          >
            <FaChevronRight size={16} />
          </button>

          {/* Scrollable Track */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scroll-smooth py-4 px-1 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="group w-[250px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:border-blue-500 hover:shadow-xl dark:border-slate-700 dark:bg-black dark:hover:border-blue-400 sm:w-[270px]"
              >
                {/* Compact Image */}
                <div className="relative aspect-[3/3.6] overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 250px, 270px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Social Icons */}
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 translate-y-6 gap-2.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <a
                      href={member.linkedin || '#'}
                      aria-label={`${member.name} LinkedIn`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-blue-600 hover:text-white dark:bg-slate-900 dark:text-slate-200"
                    >
                      <FaLinkedinIn size={13} />
                    </a>

                    <a
                      href={`mailto:${member.email || ''}`}
                      aria-label={`Email ${member.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-blue-600 hover:text-white dark:bg-slate-900 dark:text-slate-200"
                    >
                      <FaEnvelope size={13} />
                    </a>

                    <a
                      href={`tel:${member.phone || ''}`}
                      aria-label={`Call ${member.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-blue-600 hover:text-white dark:bg-slate-900 dark:text-slate-200"
                    >
                      <FaPhoneAlt size={12} />
                    </a>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-4 text-center">
                  <h3 className="text-base font-bold text-black dark:text-white sm:text-lg">
                    {member.name}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {member.role}
                  </p>

                  {member.experience && (
                    <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {member.experience}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-5xl rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-center shadow-xl dark:shadow-blue-900/40 sm:mt-16 sm:rounded-3xl sm:p-8"
        >
          <h3 className="text-lg font-bold text-white sm:text-2xl lg:text-3xl">
            Experienced Professionals. Trusted Financial Guidance.
          </h3>

          <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-5 text-blue-100 sm:mt-4 sm:text-base sm:leading-7">
            Our team combines years of industry experience with deep knowledge
            of taxation, auditing, GST, compliance, and financial planning to
            help individuals and businesses achieve long-term success.
          </p>
        </motion.div>
      </div>
    </section>
  );
}