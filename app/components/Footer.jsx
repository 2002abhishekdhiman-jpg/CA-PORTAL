"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import Image from "next/image";
export default function Footer() {
  const services = [
    "GST Registration",
    "Income Tax Filing",
    "Company Registration",
    "Accounting Services",
    "ROC Compliance",
    "Payroll Management",
  ];

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Pricing", path: "/pricing" },
  ];

  return (
    <footer className="relative overflow-hidden bg-white text-black dark:bg-slate-950 dark:text-white transition-colors duration-500">

      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute -top-40 -left-40 h-96 w-96 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl flex justify-center gap-2.5 items-center font-extrabold">
              <Image
                src="/favicon.ico"
                alt="Favicon"
                width={30}
                height={30}
              />
              Pro<span className="text-blue-500">CA</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
              Trusted tax and compliance partner helping businesses grow with professional financial solutions.
            </p>

            <div className="mt-6 flex gap-3">
              {[FaFacebookF,
                FaInstagram,
                FaLinkedinIn,
                FaTwitter,].map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{
                      scale: 1.2,
                      y: -5,
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 dark:bg-white/10 transition hover:bg-blue-600 hover:text-white"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
            </div>
          </motion.div>


          {/* Services */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold">
              Our Services
            </h3>

            <ul className="mt-5 space-y-3">
              {services.map((item, index) => (
                <li
                  key={index}
                  className="group flex items-center gap-2 text-slate-600 dark:text-slate-400 transition hover:text-blue-500 dark:hover:text-blue-400"
                >
                  <ArrowRight
                    size={15}
                    className="transition group-hover:translate-x-2"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>


          {/* Quick Links */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              {links.map((link, index) => (
                <li
                  key={index}
                  className="cursor-pointer text-slate-600 dark:text-slate-400 transition hover:text-blue-500 dark:hover:text-blue-400"
                >
                  <Link href={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </motion.div>


          {/* Contact */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold">
              Contact Us
            </h3>

            <div className="mt-5 space-y-5 text-slate-600 dark:text-slate-400">

              <a
                href="tel:+919520936655"
                className="flex items-center gap-3 hover:text-blue-400"
              >
                <Phone size={20} />
                +91 9520936655
              </a>

              <a
                href="cybershoora@gmail.com"
                className="flex items-center gap-3 hover:text-blue-400"
              >
                <Mail size={20} />
                cybershoora@gmail.com
              </a>

              <p className="flex items-start gap-3">
                <MapPin size={20} />
                Uttar Pradesh, Khatauli - (India)
              </p>

            </div>
          </motion.div>

        </div>


        {/* Bottom */}

        <div className="mt-16 border-t border-slate-300 dark:border-white/10 pt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} FinancePro. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}