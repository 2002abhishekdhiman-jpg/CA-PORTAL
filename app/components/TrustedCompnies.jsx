"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Landmark,
  BriefcaseBusiness,
  Factory,
  Store,
  BadgeCheck,
} from "lucide-react";
import google from '../../public/companies/google.svg'
import microsoft from '../../public/companies/microsoft.svg'
import amazon from '../../public/companies/amazon.svg'
import apple from '../../public/companies/apple.svg'
import netflix from '../../public/companies/netflix.svg'
import adobe from '../../public/companies/adobe.svg'
import meta from '../../public/companies/meta.svg'
import ibm from '../../public/companies/ibm.svg'
import intel from '../../public/companies/intel.svg'
import oracle from '../../public/companies/oracle.svg'
import samsung from '../../public/companies/samsung.svg'
import cisco from '../../public/companies/cisco.svg'
import Image from "next/image";

const companies = [
  {
    id: 1,
    name: "Google",
    logo: google,
  },
  {
    id: 2,
    name: "Microsoft",
    logo: microsoft,
  },
  {
    id: 3,
    name: "Amazon",
    logo: amazon,
  },
  {
    id: 4,
    name: "Apple",
    logo: apple,
  },
  {
    id: 5,
    name: "Adobe",
    logo: adobe,
  },
  {
    id: 6,
    name: "Meta",
    logo: meta,
  },
  {
    id: 7,
    name: "Netflix",
    logo: netflix,
  },
  {
    id: 8,
    name: "IBM",
    logo: ibm,
  },
  {
    id: 9,
    name: "Intel",
    logo: intel,
  },
  {
    id: 10,
    name: "Oracle",
    logo: oracle,
  },
  {
    id: 11,
    name: "Samsung",
    logo: samsung,
  },
  {
    id: 12,
    name: "Cisco",
    logo: cisco,
  },
];


export default function TrustedCompanies() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 h-screen transition-colors duration-500">
      <div className="container mx-auto px-6 flex flex-col gap-[4rem]">

        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.9,
            type: "spring",
            stiffness: 80,
            damping: 15,
          }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-blue-600 font-bold uppercase tracking-[5px] text-lg md:text-xl"
          >
            Trusted by Businesses
          </motion.p>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-5 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-black dark:text-white"
          >
            Helping Companies <br />
            <span className="text-blue-600">Across India</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="mt-8 max-w-3xl mx-auto text-lg md:text-xl leading-8 text-slate-600 dark:text-slate-300"
          >
            We proudly serve startups, MSMEs, private limited companies,
            retailers and enterprises with reliable tax and compliance
            solutions.
          </motion.p>
        </motion.div>


        <div className="relative overflow-hidden py-10">

          <motion.div
            className="flex gap-8 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            }}
          >
            {[...companies, ...companies].map((company, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.08,
                  y: -4,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                className="group flex min-w-[180px] items-center justify-center rounded-2xl bg-white border border-transparent p-6 dark:bg-black dark:border-slate-700"
              >
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={120}
                  height={60}
                  className="object-contain grayscale transition-all duration-300 group-hover:grayscale-0 dark:invert"
                />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}