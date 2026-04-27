"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { DOCTORS, SPECIALITIES } from "@/data/doctors";

const whyChoose = [
  { title: "Highly Qualified & Experienced Specialists", icon: "🏆" },
  { title: "Patient-Centered Approach", icon: "🤝" },
  { title: "Advanced Diagnostic Support", icon: "🔬" },
  { title: "Transparent Treatment Plans", icon: "📝" },
  { title: "Compassionate Care", icon: "💖" }
];

export default function DoctorsPage() {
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
          {/* Hero Section */}
          <section className="pt-32 pb-16 lg:pt-48 lg:pb-24 px-6 relative overflow-hidden bg-white">
            <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative z-10 text-center lg:text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-slate-900 leading-tight mb-6">
                  Meet Our Expert <br />
                  <span className="text-medical-teal">Doctors in Tirupati</span>
                </h1>
                <p className="text-slate-600 text-lg md:text-xl mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Our team of experienced and qualified doctors is dedicated to providing accurate diagnosis, advanced treatment, and compassionate care for every patient.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <Link href="/book-appointment">
                    <button className="btn-medical px-8 py-4 text-lg cursor-pointer">Book Appointment</button>
                  </Link>
                  <Link href="/services" className="flex items-center gap-2 font-semibold text-slate-800 hover:text-medical-teal transition-colors px-6 min-h-[44px]">
                    View Specialities →
                  </Link>
                </div>
              </div>

              {/* Background Graphic - Reusing Hero Heart style */}
              <div className="relative hidden lg:flex justify-end">
                <div className="relative w-[400px] h-[400px] opacity-10 grayscale">
                  <Image src="/hero-heart.webp" alt="Medical Background - Pulse Life Hospital" fill sizes="400px" className="object-contain" />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-medical-teal/5 rounded-full blur-3xl -z-10"></div>
              </div>
            </div>
          </section>

          {/* Intro Section */}
          <section className="py-20 px-6 bg-slate-50">
            <div className="max-w-[800px] mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-slate-900 mb-6">
                Experienced Specialists You Can Trust
              </h2>
              <div className="text-slate-600 text-base md:text-lg space-y-4 leading-relaxed">
                <p>
                  At Pulse Life Hospital, our doctors bring years of clinical experience and specialized expertise across multiple medical fields. From routine consultations to complex procedures, our team ensures every patient receives personalized care with the highest medical standards.
                </p>
                <p>
                  We focus on patient safety, transparency, and effective treatment outcomes, making us one of the most trusted hospitals in Tirupati.
                </p>
              </div>
            </div>
          </section>

          {/* Doctors Grid Section */}
          <section id="doctors-list" className="py-24 px-6">
            <div className="max-w-[1200px] mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {DOCTORS.map((doctor, i) => (
                  <div key={i} className="card-neumorph p-6 flex flex-col group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
                    <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg">
                      <Image
                        src={doctor.image}
                        alt={`${doctor.role} in Tirupati - ${doctor.name}`}
                        fill
                        sizes="(max-width: 768px) 160px, 160px"
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="mb-2 inline-block px-3 py-1 rounded-full bg-teal-50 text-medical-teal text-[10px] font-bold uppercase tracking-wider">
                        {doctor.exp}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 font-poppins mb-1">{doctor.name}</h3>
                      <p className="text-medical-teal text-sm font-semibold mb-3">{doctor.role} | {doctor.qual}</p>
                      <p className="text-slate-500 text-sm mb-6 leading-relaxed line-clamp-3">
                        {doctor.desc}
                      </p>

                      <div className="space-y-2 mb-8">
                        {doctor.highlights.map((h, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                            <div className="w-1.5 h-1.5 rounded-full bg-medical-teal/40"></div>
                            {h}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link href="/book-appointment">
                      <button className="w-full btn-medical mt-auto cursor-pointer">Book Appointment</button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Specialities Section */}
          <section id="specialities" className="py-24 px-6 bg-medical-teal">
            <div className="max-w-[1200px] mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white text-center mb-16">
                Our Medical Specialities
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {SPECIALITIES.map((spec, i) => (
                  <div key={i} className="glass-card p-8 flex flex-col items-center gap-4 text-center hover:bg-white/20 transition-all border-white/10 group">
                    <span className="text-4xl grayscale group-hover:grayscale-0 transition-all">{spec.icon}</span>
                    <span className="text-white font-bold font-poppins">{spec.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="py-24 px-6 bg-slate-50">
            <div className="max-w-[1200px] mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-slate-900 text-center mb-16">
                Why Choose Pulse Life Doctors?
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {whyChoose.map((point, i) => (
                  <div key={i} className="card-neumorph p-8 flex items-start gap-5 hover:translate-x-2 transition-transform">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-2xl shrink-0">
                      {point.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 font-poppins">{point.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Combined Posts and Testimonials section like home page */}
          <Testimonials />

          {/* Local SEO Section */}
          <section className="py-12 px-6 bg-slate-50 text-center border-t border-slate-100">
            <div className="max-w-[800px] mx-auto">
              <h2 className="text-sm font-bold text-medical-teal uppercase tracking-[0.2em] mb-4">Serving Patients Across Tirupati</h2>
              <p className="text-slate-500 text-sm">
                Pulse Life Hospital proudly serves patients from **Tirupati** and nearby areas, offering expert medical care and advanced treatment facilities. Looking for the **Best cardiologist in Tirupati** or a **Heart specialist Tirupati**? **Book doctor appointment Tirupati** today at our **Multispeciality hospital**.
              </p>
            </div>
          </section>

          <Footer />
        </div>
      </div>
    </main>
  );
}
