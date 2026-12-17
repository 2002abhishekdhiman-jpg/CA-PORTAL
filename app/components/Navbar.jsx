"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X, ChevronDown, LayoutDashboard, LogIn } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { useTheme } from "../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";
import Image from "next/image";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [authDropdownOpen, setAuthDropdownOpen] = useState(false);

  const menuRef = useRef(null);
  const navRef = useRef(null);
  const authDropdownRef = useRef(null);

  const { darkMode, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);

        const res = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (data.success) {
          setUser(data.data);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Navbar auth error:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);


  useEffect(() => {
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
    });

    gsap.from("#navList", {
      duration: 1,
      stagger: 0.3,
    });
  }, []);

  // Click Outside Handler
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
      if (authDropdownRef.current && !authDropdownRef.current.contains(e.target)) {
        setAuthDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Escape key handler
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setAuthDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await res.json();

      if (data.success) {
        setUser(null);
        setAuthDropdownOpen(false);
        router.push("/");
      } else {
        console.error("Logout failed:", data.message);
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav ref={navRef} className="mt-5 fixed top-0 left-0 z-50 w-full rounded-full border border-white/10 dark:border-slate-700/50 bg-white/30 dark:bg-black/10 backdrop-blur-xs shadow-[0_8px_32px_rgba(31,38,135,0.25)] transition-colors duration-300">
      <div
        ref={menuRef}
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >

        {/* LEFT SIDE: Brand Logo Only */}
        <Link href="/">
          <h2 className="text-3xl font-extrabold flex justify-center items-center gap-2.5 text-black dark:text-white cursor-pointer select-none">
            <Image
              src="/favicon.ico"
              alt="Favicon"
              width={30}
              height={30}
            />Pro<span className="text-blue-500">CA</span>
          </h2>
        </Link>

        {/* DESKTOP NAV ITEMS & ACTIONS (RIGHT SIDE) */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item, index) => (
            <motion.li
              key={item.name}
              id="navList"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              className="list-none"
            >
              <Link
                href={item.href}
                className={`block rounded-lg font-medium transition-all ${pathname === item.href
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-slate-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
                  }`}
              >
                {item.name}
              </Link>

            </motion.li>
          ))}


          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-300 hover:scale-110 dark:border-slate-700 dark:bg-black dark:text-yellow-400"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={darkMode ? "sun" : "moon"}
                initial={{ rotate: -90, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                exit={{ rotate: 90, scale: 0 }}
                transition={{ duration: 0.25 }}
              >
                {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
              </motion.div>
            </AnimatePresence>
          </button>

          {/* =========================================================
    DESKTOP AUTH BUTTON
    Dashboard if logged in
    Sign In if logged out
========================================================= */}

          <Link
            href={user ? "/dashboard" : "/auth/login"}
            onClick={() => setAuthDropdownOpen(false)}
            className="group inline-flex"
          >
            <div className="relative w-[180px] h-[52px]">

              <motion.div
                initial={{ width: 52 }}
                whileHover={user ? { width: 150 } : { width: 120 }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute right-0 top-0 h-[52px] rounded-full overflow-hidden flex flex-row-reverse items-center bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-blue-500/20 cursor-pointer " >
                {/* Icon - RIGHT SIDE */}
                <div
                  className="w-[52px] h-[52px] shrink-0 flex items-center justify-center relative z-10 "
                >
                  {user ? (
                    <LayoutDashboard
                      size={20}
                      className="animate-pulse"
                    />
                  ) : (
                    <LogIn
                      size={20}
                      className="animate-pulse"
                    />
                  )}
                </div>

                {/* Text */}
                <span
                  className="whitespace-nowrap font-bold text-sm tracking-wide opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-200 relative z-10 "
                >
                  {user ? "Dashboard" : "Sign In"}
                </span>
              </motion.div>
            </div>
          </Link>


          {/* =========================================================
    CONTACT US
    Expands LEFT → RIGHT
========================================================= */}
          <motion.a
            href="tel:+919520936655"
            className="inline-flex group"
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative w-[180px] h-[52px]">

              <motion.div
                initial={{ width: 52 }}
                whileHover={{ width: 180 }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-0 top-0 h-[52px] rounded-full overflow-hidden flex items-center bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-blue-500/20 cursor-pointer">
                {/* Phone Icon */}
                <div
                  className="w-[52px] h-[52px] shrink-0 flex items-center justify-center relative z-10"
                >
                  <Phone
                    size={20}
                    className="animate-pulse"
                  />
                </div>
                {/* Contact Us */}
                <span
                  className="whitespace-nowrap font-bold text-sm tracking-wide opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-200 relative z-10">
                  Contact Us
                </span>
                {/* Arrow */}
                <svg
                  className="w-4 h-4 ml-2 mr-4 shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-300 relative z-10"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.div>
            </div>
          </motion.a>
        </div>

        {/* MOBILE ACTIONS & TOGGLE (RIGHT SIDE) */}
        <div className="flex items-center gap-3 md:hidden">

          {/* MOBILE: Auth Dropdown */}
          {!loading && (
            <div className="relative" ref={authDropdownRef}>
              <button
                onClick={() => setAuthDropdownOpen(!authDropdownOpen)}
                className="p-1.5 hover:bg-slate-200/50 dark:hover:bg-slate-800/60 rounded-full transition-colors flex items-center justify-center text-black dark:text-white focus:outline-none"
              >
                <ChevronDown
                  size={22}
                  className={`transition-transform duration-200 ${authDropdownOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <AnimatePresence>
                {authDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-3 w-40 rounded-2xl border border-slate-200 bg-white shadow-xl py-2 z-50 text-slate-800 dark:bg-black dark:border-slate-700 dark:text-slate-200"
                  >
                    {user ? (
                      <>
                        <Link
                          href="/dashboard"
                          onClick={() => setAuthDropdownOpen(false)}
                          className="block px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          Dashboard
                        </Link>

                        <hr className="border-slate-100 dark:border-slate-800 my-1" />

                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          href="/auth/login"
                          onClick={() => setAuthDropdownOpen(false)}
                          className="block px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          Login
                        </Link>

                        <Link
                          href="/auth/signup"
                          onClick={() => setAuthDropdownOpen(false)}
                          className="block px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          Sign Up
                        </Link>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setOpen(!open)}
            className="relative flex h-8 w-8 items-center justify-center"
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.25 }}
                >
                  <X size={30} className="text-black dark:text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.25 }}
                >
                  <Menu size={30} className="text-black dark:text-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden bg-white shadow-xl md:hidden"
          >
            <ul className="flex flex-col rounded-2xl">
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden bg-white dark:bg-black shadow-xl md:hidden"
              >
                <ul className="flex flex-col p-6">
                  {navItems.map((item, index) => (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="list-none"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`block rounded-lg px-4 py-3 font-medium transition-all ${pathname === item.href
                          ? "bg-blue-600 text-white"
                          : "text-slate-700 hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800"
                          }`}
                      >
                        {item.name}
                      </Link>
                    </motion.li>
                  ))}

                  <motion.a
                    href="tel:+919520936655"
                    whileTap={{ scale: 0.95 }}
                    className="mt-4 flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white"
                  >
                    <Phone size={18} />
                    Contact Us
                  </motion.a>
                </ul>

                <div
                  onClick={toggleTheme}
                  className="flex justify-center items-center p-2 rounded-2xl mx-5 mb-5 bg-white dark:bg-black text-slate-700 dark:text-yellow-400 cursor-pointer transition border border-transparent dark:border-slate-700"
                >
                  <span className="mr-2 font-medium">Change Theme</span>
                  <button className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-black dark:text-yellow-400">
                    {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
                  </button>
                </div>
              </motion.div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;