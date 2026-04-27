"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function About() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    { title: "Advanced Medical Treatments", icon: "🏥" },
    { title: "24/7 Emergency Services", icon: "🚑" },
    { title: "In-House Lab & Pharmacy", icon: "🧪" },
    { title: "Expert Medical Professionals", icon: "🧑‍⚕️" },
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-white/50 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left - Overlapping Images */}
        <div className="relative h-[400px] md:h-[500px] w-full max-w-[500px] mx-auto lg:mx-0">
          <div
            className="absolute top-0 left-0 w-2/3 h-2/3 rounded-full overflow-hidden border-8 border-white shadow-xl z-20 transition-transform duration-75 will-change-transform"
            style={{ transform: `translateY(${(scrollY - 500) * 0.05}px)` }}
          >
            <Image
              src="/hospital-exterior.webp"
              alt="Pulse Life Hospital Exterior Building in Tirupati"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div
            className="absolute bottom-0 right-0 w-2/3 h-2/3 rounded-full overflow-hidden border-8 border-white shadow-xl z-10 transition-transform duration-75 will-change-transform"
            style={{ transform: `translateY(${(scrollY - 500) * -0.05}px)` }}
          >
            <Image
              src="/surgery.webp"
              alt="Advanced Surgical Procedures at Pulse Life Hospital"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right - Content */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
            <div className="w-8 h-[2px] bg-medical-teal"></div>
            <span className="text-medical-teal font-semibold tracking-wider text-sm uppercase">
              About Hospital
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins text-slate-900 leading-tight mb-6">
            Welcome to <span className="text-medical-teal">Pulse Life Hospital</span> – Your Trusted Healthcare Partner
          </h2>

          <div className="text-slate-600 text-base md:text-lg mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 space-y-4">
            <p>
              Pulse Life Hospital is a leading multispeciality healthcare center in Tirupati, dedicated to delivering high-quality, patient-centered medical care. Our team of experienced doctors, surgeons, and healthcare professionals uses advanced medical technology to provide accurate diagnosis and effective treatment.
            </p>
            <p>
              We specialize in cardiac care, vascular treatments, and comprehensive diagnostics, ensuring every patient receives personalized attention and the best possible outcomes.
            </p>
          </div>
        </div>
      </div>

      {/* Realigned Feature Blocks Container */}
      <div className="max-w-[1200px] mx-auto mt-16 md:mt-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-neumorph p-6 flex items-center gap-4 hover:scale-105 transition-transform group min-h-[80px]"
            >
              <span className="text-3xl md:text-4xl grayscale group-hover:grayscale-0 transition-all">
                {feature.icon}
              </span>
              <span className="text-sm md:text-base font-bold text-slate-800 leading-tight">
                {feature.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.05); }
        }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        
        @media (prefers-reduced-motion: reduce) {
          .will-change-transform, .animate-pulse-slow {
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
