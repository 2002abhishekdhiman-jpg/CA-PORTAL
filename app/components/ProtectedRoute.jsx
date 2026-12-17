"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, LockKeyhole, ShieldAlert } from "lucide-react";
import { useAuth } from "@/app/auth/hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#020617]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="h-12 w-12 rounded-full border-4 border-blue-500 border-t-transparent"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020617] px-6">

        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-[#07142c] to-slate-950" />

        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute -left-28 top-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -70, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
          }}
          className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: .8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: .7 }}
          className="relative w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,.45)]"
        >

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20"
          >
            <ShieldAlert className="h-12 w-12 text-red-400" />
          </motion.div>

          <h1 className="mt-8 text-4xl font-bold text-white">
            Access Restricted
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            You don't have permission to access this page.
            Please login to your account to continue.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Link
              href="/auth/login"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700"
            >
              <LockKeyhole size={18} />
              Login
            </Link>

            <Link
              href="/"
              className="flex items-center gap-2 rounded-xl border border-slate-700 bg-black/60 px-7 py-3 font-semibold text-slate-200 transition-all duration-300 hover:scale-105 hover:border-blue-500 hover:text-white"
            >
              <ArrowLeft size={18} />
              Back Home
            </Link>

          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-sm text-slate-500">
              Secure Access • Authentication Required
            </p>
          </div>

        </motion.div>

      </section>
    );
  }

  return children;
}