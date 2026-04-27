"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Testimonials from "@/components/Testimonials";

import { CORE_SERVICES_DETAILED } from "@/data/services";

const technologyHighlights = [
  "State-of-the-art operation theatres",
  "Advanced diagnostic equipment",
  "Digital patient monitoring systems",
  "Clean and patient-friendly environment",
  "Modern surgical and ICU facilities"
];

const whyChooseUs = [
  {
    title: "Experienced Doctors",
    desc: "Our team consists of highly qualified and experienced specialists dedicated to your health.",
    icon: "🧑‍⚕️"
  },
  {
    title: "Advanced Technology",
    desc: "We use the latest medical technology for accurate diagnosis and effective treatments.",
    icon: "🔬"
  },
  {
    title: "Affordable Pricing",
    desc: "High-quality healthcare shouldn't be a burden. We offer transparent and affordable pricing.",
    icon: "💳"
  },
  {
    title: "Personalized Care",
    desc: "Every patient is unique. We provide customized treatment plans tailored to your needs.",
    icon: "🤝"
  }
];

export default function ServicesPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-medical-bg py-12 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto relative">
        <Navbar />

        <div className="bg-white rounded-[32px] shadow-2xl overflow-hidden">
          {/* HERO SECTION */}
          <section className="pt-32 pb-16 lg:pt-48 lg:pb-24 px-6 relative overflow-hidden bg-white">
            <div className="max-w-[1200px] mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold font-poppins text-slate-900 leading-tight mb-8">
                Comprehensive Medical <br />
                <span className="text-medical-teal">Services in Tirupati</span>
              </h1>
              <p className="text-slate-600 text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed">
                From preventive health checkups to advanced surgical procedures, Pulse Life Hospital provides complete healthcare solutions with experienced doctors, modern technology, and patient-first care.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link href="/book-appointment">
                  <button className="btn-medical px-10 py-4 text-lg cursor-pointer">Book Appointment</button>
                </Link>
                <button className="px-10 py-4 text-lg font-bold text-slate-800 border-2 border-slate-200 rounded-full hover:border-medical-teal hover:text-medical-teal transition-all min-h-[44px] cursor-pointer">
                  Talk to a Specialist
                </button>
              </div>
            </div>

            {/* Subtle Background visual */}
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-medical-teal/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-medical-teal/5 rounded-full blur-3xl -z-10"></div>
          </section>

          {/* INTRO SECTION */}
          <section className="py-24 px-6 bg-slate-50 border-y border-slate-100">
            <div className="max-w-[800px] mx-auto text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins text-slate-900 mb-8">
                Complete Healthcare Services Under One Roof
              </h2>
              <div className="text-slate-600 text-lg space-y-6 leading-relaxed">
                <p>
                  At Pulse Life Hospital, we are committed to delivering high-quality healthcare services tailored to the needs of every patient. Our multispeciality approach ensures that you receive accurate diagnosis, advanced treatment, and continuous care — all in one place.
                </p>
                <p>
                  Whether you are visiting for a routine consultation or require specialized medical treatment, our team ensures personalized care, transparent communication, and the best possible outcomes. We proudly serve patients across Tirupati and nearby regions with reliable, affordable, and effective healthcare solutions.
                </p>
              </div>
              <div className="w-24 h-1 bg-medical-teal mx-auto rounded-full mt-12"></div>
            </div>
          </section>

          {/* CORE SERVICES SECTION */}
          <section className="py-24 px-6">
            <div className="max-w-[1200px] mx-auto">
              <div className="space-y-32">
                {CORE_SERVICES_DETAILED.map((service, index) => (
                  <div
                    key={index}
                    className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                  >
                    {/* Image Side */}
                    <div className="flex-1 w-full relative group">
                      <div className="card-neumorph p-4 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                        <div className="relative h-[350px] md:h-[450px] rounded-medical overflow-hidden">
                          <Image
                            src={service.image}
                            alt={service.title === "Vascular Surgery" ? "Vascular surgery treatment in Tirupati hospital" : `${service.title} - Specialist medical service at Pulse Life Hospital`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                          <div className="absolute bottom-6 left-6 text-white">
                            <span className="text-medical-teal bg-white/90 backdrop-blur px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-2 block w-fit">
                              {service.category}
                            </span>
                            <h3 className="text-2xl md:text-3xl font-bold font-poppins">{service.title}</h3>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="flex-1 text-center lg:text-left">
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold font-poppins text-slate-900 mb-6 leading-tight">
                        {service.h3}
                      </h3>
                      <div className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 whitespace-pre-line">
                        {service.content}
                      </div>

                      <div className="mb-10">
                        <h4 className="text-medical-teal font-bold text-lg mb-4 flex items-center justify-center lg:justify-start gap-2">
                          <span className="w-8 h-[2px] bg-medical-teal/30"></span>
                          Services Include
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {service.servicesInclude.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                              <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center text-medical-teal text-xs shrink-0">
                                ✔
                              </div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link href="/book-appointment">
                        <button className="btn-medical w-full md:w-auto px-10 py-4 text-lg cursor-pointer">
                          Book Appointment
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TECHNOLOGY SECTION */}
          <section className="py-24 px-6 bg-medical-teal relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(255,255,255,0.1),_transparent)]"></div>
            <div className="max-w-[1200px] mx-auto relative z-10">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-8 leading-tight">
                    Advanced Technology for <br /> Better Healthcare Outcomes
                  </h2>
                  <p className="text-teal-50/80 text-lg md:text-xl mb-12 leading-relaxed">
                    Pulse Life Hospital is equipped with modern medical infrastructure designed to support accurate diagnosis and effective treatment. Our facilities ensure patient safety, comfort, and high-quality care at every stage.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {technologyHighlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white shrink-0">
                          ⚡
                        </div>
                        <p className="text-white font-medium">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="card-neumorph p-4 bg-white/10 backdrop-blur-xl border-white/20">
                    <div className="relative h-[400px] rounded-medical overflow-hidden">
                      <Image
                        src="/hospital-exterior.webp"
                        alt="Advanced Medical Infrastructure and Facilities at Pulse Life Hospital"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-medical-teal to-transparent opacity-60"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* WHY CHOOSE US SECTION */}
          <section className="py-24 px-6 bg-slate-50">
            <div className="max-w-[1200px] mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold font-poppins text-slate-900 mb-6">
                  Why Choose Pulse Life Hospital?
                </h2>
                <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                  We are committed to delivering reliable healthcare services with a focus on quality, safety, and patient satisfaction.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {whyChooseUs.map((item, i) => (
                  <div key={i} className="card-neumorph p-8 text-center group hover:-translate-y-2 transition-all duration-300">
                    <div className="w-20 h-20 rounded-[32px] bg-teal-50 flex items-center justify-center text-4xl mb-6 mx-auto group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 font-poppins mb-4">{item.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* LOCAL SEO SECTION */}
          <section className="py-16 px-6 bg-slate-50 border-t border-slate-100">
            <div className="max-w-[1000px] mx-auto text-center">
              <h2 className="text-sm font-bold text-medical-teal uppercase tracking-[0.3em] mb-6">
                Serving Patients Across Tirupati & Nearby Areas
              </h2>
              <p className="text-slate-500 text-base leading-relaxed">
                Pulse Life Hospital proudly provides high-quality medical services to patients in **Tirupati** and surrounding regions including **Renigunta**, **Chandragiri**, **Yerpedu**, and beyond. We are dedicated to delivering reliable, accessible, and advanced healthcare solutions for every patient. Whether you need a **Heart specialist in Tirupati**, **Advanced surgery**, or **Routine checkups**, we are here to serve you.
              </p>
            </div>
          </section>

          <Footer />
        </div>
      </div>

      <style jsx>{`
        .btn-medical {
          min-height: 44px;
        }
        @media (prefers-reduced-motion: reduce) {
          .hover:-translate-y-2 {
            transform: none !important;
          }
        }
      `}</style>
    </main>
  );
}
