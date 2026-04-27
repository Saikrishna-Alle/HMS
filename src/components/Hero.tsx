"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/config";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 px-6 relative overflow-hidden bg-white">
      {/* Emergency Sticky Bar */}
      <div className="fixed top-0 left-0 w-full bg-red-600 text-white text-center py-2 text-xs font-bold z-[60] shadow-md">
        EMERGENCY CONTACT: {SITE_CONFIG.CONTACT.PHONE} | 24/7 MEDICAL ASSISTANCE
      </div>

      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div
          className="relative z-10 text-center lg:text-left order-2 lg:order-1"
          style={{ transform: `translateY(${scrollY * 0.05}px)` }}
        >
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-4 animate-fade-up">
            <div className="w-8 h-[2px] bg-medical-teal"></div>
            <span className="text-medical-teal font-semibold tracking-wider text-sm uppercase">
              Trusted leader in Healthcare
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-slate-900 leading-tight mb-6 animate-fade-up [animation-delay:200ms]">
            Advanced Cardiac Care & <br />
            <span className="text-medical-teal">Multispeciality Hospital in {SITE_CONFIG.LOCATION}</span>
          </h1>

          <p className="text-slate-600 text-base md:text-lg mb-4 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-up [animation-delay:400ms]">
            Trusted by thousands of patients for heart care, diagnostics, and advanced treatments. Delivering expert medical care with compassion and modern technology.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10 animate-fade-up [animation-delay:600ms]">
            <Link href="/book-appointment">
              <button className="btn-medical px-10 py-4 text-lg hover:scale-105 hover:shadow-lg transition-all active:scale-95 min-h-[44px] cursor-pointer">
                Book Appointment
              </button>
            </Link>
            <button className="flex items-center gap-3 font-semibold text-slate-800 hover:text-medical-teal transition-colors px-6 group min-h-[44px]">
              <div className="w-12 h-12 rounded-full bg-white shadow-soft-neumorph flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 fill-medical-teal" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              Watch Our Facilities
            </button>
          </div>

          {/* Quick Info / Trust Badges */}
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0 animate-fade-up [animation-delay:800ms]">
            {[
              "10,000+ Successful Treatments",
              "NABH-Standard Care Protocols",
              "24/7 Emergency Support"
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2 text-left">
                <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-medical-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xs md:text-sm font-semibold text-slate-700">{badge}</span>
              </div>
            ))}
          </div>

          {/* ECG Line Background */}
          <div
            className="absolute -bottom-20 -left-20 w-full opacity-20 pointer-events-none -z-10 transition-transform duration-75"
            style={{ transform: `translateX(${scrollY * 0.1}px)` }}
          >
            <svg viewBox="0 0 1000 200" className="w-full">
              <path
                d="M0,100 L100,100 L120,100 L130,50 L140,150 L150,100 L200,100 L250,100 L260,80 L270,120 L280,100 L350,100 L450,100 L470,100 L480,20 L490,180 L500,100 L550,100 L600,100 L610,80 L620,120 L630,100 L700,100 L1000,100"
                fill="none"
                stroke="#0f766e"
                strokeWidth="2"
                className="animate-ecg"
              />
            </svg>
          </div>
        </div>

        {/* Right Content - 3D Illustration */}
        <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
          {/* Decorative Floating Objects (Background Layer) */}
          <div className="absolute inset-0 pointer-events-none overflow-visible z-0">
            <div
              className="absolute top-[10%] right-[10%] w-12 h-12 rounded-full bg-teal-200/40 blur-sm animate-rotate-slow"
              style={{ transform: `translateY(${scrollY * -0.15}px) scale(0.8)` }}
            ></div>
            <div
              className="absolute bottom-[20%] left-[5%] w-16 h-16 rounded-full bg-blue-100/50 blur-sm animate-rotate-slow-reverse"
              style={{ transform: `translateY(${scrollY * -0.2}px) scale(0.9)` }}
            ></div>
            <div
              className="absolute top-[40%] -left-[15%] w-8 h-8 bg-medical-teal/20 blur-[2px] rotate-45 animate-bounce-slow"
              style={{ transform: `translateY(${scrollY * -0.1}px)` }}
            ></div>
          </div>

          <div
            className="relative z-10 animate-float-pulse will-change-transform"
            style={{ transform: `translateY(${scrollY * -0.05}px)` }}
          >
            <Image
              src="/hero-heart.webp"
              alt="Advanced 3D Medical Heart Illustration - Pulse Life Hospital Tirupati"
              width={600}
              height={600}
              className="object-contain w-full max-w-[400px] lg:max-w-none"
              priority={true}
              loading="eager"
            />
          </div>

          {/* Floating Cards (Foreground Layer) */}
          <div
            className="absolute top-0 -left-4 md:top-10 md:-left-10 z-20 glass-card p-4 shadow-xl animate-bounce-slow flex items-center gap-4 max-w-[180px] md:max-w-[200px] transition-transform duration-75"
            style={{ transform: `translateY(${scrollY * -0.1}px)` }}
          >
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-medical-teal" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] md:text-xs font-bold text-slate-800">Heart Rate</p>
              <p className="text-xs md:text-sm font-medium text-slate-500">Normal 80 bpm</p>
            </div>
          </div>

          <div
            className="absolute bottom-4 -right-4 md:bottom-10 md:-right-10 z-20 glass-card p-4 shadow-xl animate-bounce-slow-delay flex items-center gap-4 max-w-[180px] md:max-w-[200px] transition-transform duration-75"
            style={{ transform: `translateY(${scrollY * -0.15}px)` }}
          >
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] md:text-xs font-bold text-slate-800">Verified Result</p>
              <p className="text-xs md:text-sm font-medium text-slate-500">Healthy Profile</p>
            </div>
          </div>

          {/* Background Decorative Circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-medical-teal/5 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>

      {/* Trust Signals / Partners */}
      <div
        className="max-w-[1200px] mx-auto mt-16 md:mt-24 pt-12 border-t border-slate-100 flex flex-wrap justify-center lg:justify-between items-center gap-8 md:gap-12 grayscale opacity-40 animate-fade-up [animation-delay:800ms]"
      >
        <span className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] w-full lg:w-auto text-center">Our Insurance Partners</span>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 items-center">
          <div className="text-lg md:text-xl font-bold font-poppins">Allianz</div>
          <div className="text-lg md:text-xl font-bold font-poppins">MetLife</div>
          <div className="text-lg md:text-xl font-bold font-poppins">Cigna</div>
          <div className="text-lg md:text-xl font-bold font-poppins">Bupa</div>
          <div className="text-lg md:text-xl font-bold font-poppins">Aetna</div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-pulse {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.03); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes bounce-slow-delay {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes rotate-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes ecg {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-ecg {
          stroke-dasharray: 1000;
          animation: ecg 4s linear infinite;
        }
        .animate-float-pulse { animation: float-pulse 6s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
        .animate-bounce-slow-delay { animation: bounce-slow-delay 4s ease-in-out infinite; animation-delay: 1s; }
        .animate-rotate-slow { animation: rotate-slow 20s linear infinite; }
        .animate-rotate-slow-reverse { animation: rotate-slow-reverse 25s linear infinite; }
        .animate-fade-up { 
          opacity: 0;
          animation: fade-up 0.8s ease-out forwards; 
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-float-pulse, .animate-bounce-slow, .animate-bounce-slow-delay, .animate-rotate-slow, .animate-rotate-slow-reverse, .animate-ecg {
            animation: none !important;
          }
          .animate-fade-up {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
