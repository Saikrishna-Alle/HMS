"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { SERVICES_TIMELINE } from "@/data/services";

export default function Services() {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = document.querySelectorAll(".service-item");
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 overflow-hidden bg-medical-bg/30">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold font-poppins text-slate-900 mb-4">
            Our Specialized Healthcare Services
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8">
            Comprehensive medical solutions in Tirupati, ranging from advanced cardiac surgery to non-invasive cardiology care.
          </p>
          <div className="w-24 h-1 bg-medical-teal mx-auto rounded-full"></div>
        </div>

        <div className="relative" ref={sectionRef}>
          {/* Dotted Curved Connection Lines (SVG) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full hidden lg:block opacity-20 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 1000 1200" fill="none">
              <path
                d="M500 50 C500 200, 800 300, 800 450 C 800 600, 200 700, 200 850"
                stroke="#0f766e"
                strokeWidth="4"
                strokeDasharray="12 12"
                className="animate-draw-path"
              />
            </svg>
          </div>

          {SERVICES_TIMELINE.map((service, index) => (
            <div
              key={service.id}
              id={`service-${service.id}`}
              className={`service-item flex flex-col lg:flex-row items-center gap-12 lg:gap-24 mb-24 md:mb-32 last:mb-0 transition-all duration-1000 ease-out ${visibleItems.has(`service-${service.id}`)
                ? "opacity-100 translate-x-0"
                : index % 2 === 0 ? "opacity-0 -translate-x-20" : "opacity-0 translate-x-20"
                } ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
            >
              {/* Image Card */}
              <div className="flex-1 w-full relative">
                <div className="card-neumorph p-3 md:p-4 overflow-hidden group hover:shadow-2xl transition-all duration-500">
                  <div className="relative h-[300px] md:h-[400px] rounded-medical overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`${service.title} - ${service.category} Specialist treatment at Pulse Life Hospital Tirupati`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <span className="text-4xl font-bold opacity-30">{service.id}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <span className="text-medical-teal font-bold tracking-widest text-sm uppercase mb-2 block">
                  {service.category}
                </span>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold font-poppins text-slate-900 mb-6">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
                  {service.description}
                </p>
                <Link href="/services">
                  <button className="flex items-center justify-center lg:justify-start gap-2 font-bold text-slate-900 hover:text-medical-teal transition-all group mx-auto lg:mx-0 min-h-[44px]">
                    <span>Read More</span>
                    <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes draw-path {
          from { stroke-dashoffset: 1000; }
          to { stroke-dashoffset: 0; }
        }
        .animate-draw-path {
          stroke-dasharray: 1000;
          animation: draw-path 10s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .service-item {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
          .animate-draw-path {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
