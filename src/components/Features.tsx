"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Features() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const featuresLeft = [
    {
      title: "Cutting-edge diagnostic equipment",
      desc: "Advanced imaging and diagnostic tools for precise medical assessments and early detection."
    },
    {
      title: "Advanced surgical infrastructure",
      desc: "Modern operation theaters equipped with state-of-the-art surgical technology for safe procedures."
    }
  ];

  const featuresRight = [
    {
      title: "Patient-friendly environment",
      desc: "Compassionate care delivered in a comfortable, healing-focused hospital setting."
    },
    {
      title: "Digital monitoring & precision care",
      desc: "Real-time health monitoring systems ensuring accurate and continuous patient care."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-medical-teal">
      {/* Dark Teal Background Wrapper */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins text-white mb-4">
            Modern Technology for Better Healthcare
          </h2>
          <div className="w-24 h-1 bg-white/30 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8 items-center">
          {/* Left Features */}
          <div className="space-y-8 md:space-y-12 order-2 lg:order-1">
            {featuresLeft.map((f, i) => (
              <div key={i} className="glass-card p-6 md:p-8 border-white/10 hover:bg-white/20 transition-all group hover:translate-y-[-4px] hover:shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-3 font-poppins">{f.title}</h3>
                <p className="text-teal-50/80 mb-6 leading-relaxed text-sm md:text-base">{f.desc}</p>
                <Link href="/services">
                  <button className="text-sm font-bold text-white border-b border-white/30 pb-1 hover:border-white transition-all min-h-[44px] cursor-pointer">
                    Know More
                  </button>
                </Link>
              </div>
            ))}
          </div>

          {/* Center Illustration */}
          <div className="relative group flex justify-center order-1 lg:order-2 py-12 lg:py-0">
            <div className="absolute inset-0 bg-white/20 blur-[100px] group-hover:bg-white/30 transition-all"></div>
            <div
              className="relative z-10 w-[280px] h-[280px] md:w-[350px] md:h-[350px] flex items-center justify-center"
            >
              {/* Square glass container for the heart */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
              </div>
              <Image
                src="/hero-heart.webp"
                alt="3D Cardiac Technology Visualization - Advanced Heart Care at Pulse Life Hospital Tirupati"
                width={300}
                height={300}
                className="object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] w-2/3"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Features */}
          <div className="space-y-8 md:space-y-12 order-3 lg:order-3">
            {featuresRight.map((f, i) => (
              <div key={i} className="glass-card p-6 md:p-8 border-white/10 hover:bg-white/20 transition-all group hover:translate-y-[-4px] hover:shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-3 font-poppins">{f.title}</h3>
                <p className="text-teal-50/80 mb-6 leading-relaxed text-sm md:text-base">{f.desc}</p>
                <Link href="/services">
                  <button className="text-sm font-bold text-white border-b border-white/30 pb-1 hover:border-white transition-all min-h-[44px] cursor-pointer">
                    Know More
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-gentle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }
        .animate-pulse-gentle { animation: pulse-gentle 4s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .will-change-transform, .animate-pulse-gentle {
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
