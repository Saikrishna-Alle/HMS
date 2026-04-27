"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

import { TESTIMONIALS, BLOGS } from "@/data/testimonials";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide, isHovering]);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Section: Blog/Health Tips */}
        <div className="lg:col-span-7">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
            <div className="text-center md:text-left">
              <span className="text-medical-teal font-bold text-sm uppercase tracking-widest block mb-2">Health Tips & Medical Insights</span>
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-slate-900 leading-tight">Expert Medical <br className="hidden md:block" /> Insights & Blog</h2>
            </div>
            <button className="text-medical-teal font-bold border-b-2 border-medical-teal/30 hover:border-medical-teal transition-all pb-1 mx-auto md:mx-0 min-h-[44px] cursor-pointer">
              View All Posts
            </button>
          </div>

          <div className="space-y-6 md:space-y-8">
            {BLOGS.map((blog, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-6 items-center sm:items-start group cursor-pointer p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="relative w-full sm:w-32 h-48 sm:h-32 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={blog.image}
                    alt={blog.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover group-hover:scale-110 transition-all duration-500 will-change-transform"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-sm font-semibold text-medical-teal mb-2">{blog.date}</p>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-medical-teal transition-all line-clamp-2 leading-tight">
                    {blog.title}
                  </h3>
                </div>
              </div>
            ))}
            <div className="p-4 rounded-2xl border-2 border-dashed border-slate-100 text-center">
              <p className="text-slate-500 font-medium">Coming Soon: <span className="text-medical-teal">How Lifestyle Changes Improve Heart Health</span></p>
            </div>
          </div>
        </div>

        {/* Right Section: Testimonials Carousel */}
        <div className="lg:col-span-5">
          <div 
            className="bg-slate-900 rounded-[40px] p-8 md:p-10 h-full relative overflow-hidden shadow-2xl flex flex-col"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-medical-teal opacity-20 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-medical-teal opacity-10 blur-2xl rounded-full -translate-x-10 translate-y-10"></div>

            <div className="relative z-10 flex-1 flex flex-col">
              <span className="text-teal-400 font-bold text-sm uppercase tracking-widest block mb-4">What Our Patients Say</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-10 font-poppins leading-tight">Patient Success <br /> Stories</h3>

              <div className="relative flex-1 min-h-[200px]">
                {TESTIMONIALS.map((t, i) => (
                  <div 
                    key={i}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                      i === activeIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
                    }`}
                  >
                    <div className="mb-8">
                      <svg className="w-10 h-10 text-medical-teal/30 mb-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM3 21L3 18C3 16.8954 3.89543 16 5 16H8C9.10457 16 10 16.8954 10 18V21C10 22.1046 9.10457 23 8 23H5C3.89543 23 3 22.1046 3 21Z" />
                      </svg>
                      <p className="text-slate-300 text-lg leading-relaxed italic">
                        &quot;{t.text}&quot;
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-medical-teal flex items-center justify-center font-bold text-white shadow-lg shrink-0 text-lg">
                        {t.initials}
                      </div>
                      <div>
                        <h4 className="text-white font-bold font-poppins">{t.name}</h4>
                        <p className="text-teal-400 text-xs font-semibold uppercase tracking-wider">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between">
                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        activeIndex === i ? 'w-6 bg-medical-teal' : 'w-2 bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-medical-teal hover:border-medical-teal transition-all active:scale-95 cursor-pointer"
                  >
                    ←
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-medical-teal hover:border-medical-teal transition-all active:scale-95 cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
