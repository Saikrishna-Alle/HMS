"use client";
import Image from "next/image";
import Link from "next/link";

import { DOCTORS } from "@/data/doctors";

export default function Doctors() {
  return (
    <section className="py-24 px-6 bg-medical-bg">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins text-slate-900 mb-4">
            Meet Our Experienced Doctors
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8">
            Our team includes highly skilled specialists dedicated to providing accurate diagnosis, effective treatment, and compassionate care.
          </p>
          <div className="w-24 h-1 bg-medical-teal mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOCTORS.map((doctor, i) => (
            <div key={i} className="card-neumorph p-6 text-center group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
              <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <Image
                  src={doctor.image}
                  alt={`${doctor.name} - Specialist at Pulse Life Hospital Tirupati`}
                  fill
                  sizes="(max-width: 768px) 160px, 160px"
                  className="object-cover group-hover:scale-110 transition-transform duration-500 will-change-transform"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-poppins mb-1">{doctor.name}</h3>
              <p className="text-medical-teal text-sm font-semibold mb-6 tracking-wide uppercase">{doctor.role}</p>

              <div className="flex justify-center gap-3">
                {/* Instagram Icon */}
                <button
                  className="w-10 h-10 rounded-full bg-white shadow-soft-neumorph flex items-center justify-center hover:bg-medical-teal hover:text-white transition-all text-slate-400 group/social min-h-[44px] min-w-[44px] cursor-pointer"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5 group-hover/social:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.849-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849s.012-3.584.07-4.849c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.28-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </button>
                {/* Mail Icon */}
                <button
                  className="w-10 h-10 rounded-full bg-white shadow-soft-neumorph flex items-center justify-center hover:bg-medical-teal hover:text-white transition-all text-slate-400 group/social min-h-[44px] min-w-[44px] cursor-pointer"
                  aria-label="Email"
                >
                  <svg className="w-5 h-5 group-hover/social:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </button>
                {/* Youtube Icon */}
                <button
                  className="w-10 h-10 rounded-full bg-white shadow-soft-neumorph flex items-center justify-center hover:bg-medical-teal hover:text-white transition-all text-slate-400 group/social min-h-[44px] min-w-[44px] cursor-pointer"
                  aria-label="Youtube"
                >
                  <svg className="w-5 h-5 group-hover/social:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/doctors">
            <button className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-medical-teal hover:scale-105 transition-all shadow-lg active:scale-95 min-h-[44px] cursor-pointer">
              View All Team
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
