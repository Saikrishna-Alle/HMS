"use client";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/config";

export default function Navbar() {
  const nameParts = SITE_CONFIG.NAME.split(' ');
  return (
    <nav className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-24px)] md:w-[calc(100%-48px)] max-w-[1200px] z-50">
      <div className="glass-card px-4 md:px-8 py-3 md:py-4 flex items-center justify-between shadow-soft-neumorph border-white/20">
        <Link href="/" className="flex items-center gap-2 group transition-transform hover:scale-105 active:scale-95">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-medical-teal rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
            <svg
              className="w-5 h-5 md:w-6 md:h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <span className="text-xl md:text-2xl font-bold font-poppins text-medical-teal">
            {nameParts[0]} <span className="text-slate-800">{nameParts.slice(1).join(' ')}</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8 font-medium text-slate-600">
          <Link href="/" className="hover:text-medical-teal transition-all relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-medical-teal transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/services" className="hover:text-medical-teal transition-all relative group">
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-medical-teal transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/doctors" className="hover:text-medical-teal transition-all relative group">
            Doctors
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-medical-teal transition-all group-hover:w-full"></span>
          </Link>
        </div>

        <Link href="/book-appointment">
          <button className="btn-medical text-xs md:text-sm px-4 md:px-8 min-h-[40px] md:min-h-[44px] cursor-pointer">
            Book Appointment
          </button>
        </Link>
      </div>
    </nav>
  );
}
