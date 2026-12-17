"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
export default function FixedBottomDock({ onExploreClick }) {
  const containerRef = useRef(null);
  const pathname = usePathname();
  const isWorkflow = pathname === "/workflow";

  // Local state to sync document's dark mode class directly
  const [isDark, setIsDark] = useState(false);

  // Hide state with small delay after route change
  const [shouldHide, setShouldHide] = useState(false);

  useEffect(() => {
    if (isWorkflow) {
      // Small delay so we can see transition
      const t = setTimeout(() => setShouldHide(true), 100);
      return () => clearTimeout(t);
    } else {
      setShouldHide(false);
    }
  }, [isWorkflow]);

  useEffect(() => {
    // 1. Initial configuration check
    const checkTheme = () => {
      const isHtmlDark = document.documentElement.classList.contains("dark");
      setIsDark(isHtmlDark);
    };

    checkTheme();

    // 2. Observer to track manual runtime layout updates seamlessly
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          checkTheme();
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.to(containerRef.current, {
      y: shouldHide ? "100px" : 0, // Screen ke niche chala jayega
      opacity: shouldHide ? 0 : 1,
      duration: 1,
      pointerEvents: shouldHide ? "none" : "auto",
    });
  }, [shouldHide]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
    >
      <div
        className={`max-w-5xl mx-auto w-full pointer-events-auto rounded-2xl sm:rounded-3xl border backdrop-blur-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.3)] ${isDark
          ? "bg-[#0b0f19]/70 border-slate-800/80 text-white shadow-black/40"
          : "bg-white/80 border-slate-200 text-slate-800 shadow-slate-200/50"
          }`}
      >
        {/* Left Side: Text and Context */}
        <div className="flex items-center space-x-4 text-center sm:text-left">
          {/* Animated Pulse Indicator Icon */}
          <div className="relative hidden sm:flex items-center justify-center h-10 w-10 rounded-xl bg-blue-500/10 text-blue-500 shrink-0">
            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-blue-400 opacity-75 top-2 right-2" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500 top-[-3px] right-[-3px]" />
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>

          <div>
            <h4 className="font-bold text-sm sm:text-base tracking-tight">
              Ready to optimize your finances?
            </h4>
            <p
              className={[
                "text-xs sm:text-sm mt-0.5 transition-colors duration-300",
                isDark ? "text-slate-400" : "text-slate-500"
              ].join(" ")}
            >
              Discover our structured 5-step process for seamless compliance.
            </p>
          </div>
        </div>

        {/* Right Side: Animated Call To Action Button */}
        <button
          onClick={onExploreClick}
          className="w-full sm:w-auto relative group overflow-hidden px-6 py-3 rounded-xl sm:rounded-2xl font-bold text-sm tracking-wide text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] hover:bg-right transition-all duration-500 shadow-lg shadow-blue-500/20 active:scale-95 flex items-center justify-center space-x-2 shrink-0"
        >
          {/* Subtle internal shine animation effect */}
          <div className="absolute inset-0 w-1/2 h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-shine-effect pointer-events-none" />
          <Link href="/workflow">
            <span>Explore Workflow</span>
          </Link>

          {/* Animated Arrow */}
          <svg
            className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      {/* Pure CSS Animations Injector */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes shine {
            100% { transform: skewX(-12deg) translateX(300%); }
          }
          .group:hover .group-hover\\:animate-shine-effect {
            animation: shine 0.75s ease-in-out;
          }
        `}}
      />
    </div>
  );
}