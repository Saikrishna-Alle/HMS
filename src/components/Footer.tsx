"use client";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/config";

const socialLinks = [
  {
    name: "Facebook",
    url: SITE_CONFIG.SOCIALS.FACEBOOK,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    url: SITE_CONFIG.SOCIALS.LINKEDIN,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    )
  },
  {
    name: "Instagram",
    url: SITE_CONFIG.SOCIALS.INSTAGRAM,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.849-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849s.012-3.584.07-4.849c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.28-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    )
  },
  {
    name: "Youtube",
    url: SITE_CONFIG.SOCIALS.YOUTUBE,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
      </svg>
    )
  }
];

export default function Footer() {
  return (
    <footer className="bg-white py-12 md:py-16 px-6 border-t border-slate-100">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {/* Logo & About */}
        <div className="space-y-6 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <div className="w-8 h-8 bg-medical-teal rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          <span className="text-xl font-bold font-poppins text-medical-teal">
            {SITE_CONFIG.NAME.split(' ')[0]} <span className="text-slate-800">{SITE_CONFIG.NAME.split(' ').slice(1).join(' ')}</span>
          </span>
          </div>
          <p className="text-slate-500 leading-relaxed max-w-xs mx-auto sm:mx-0">
            {SITE_CONFIG.NAME} is the best multispeciality hospital in {SITE_CONFIG.LOCATION}, specializing in advanced cardiac care. Our heart specialists provide expert heart surgery and comprehensive treatments for patients across the region.
          </p>
          <div className="flex justify-center sm:justify-start gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${SITE_CONFIG.NAME} on ${link.name}`}
                className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-medical-teal hover:text-white transition-all hover:scale-110 active:scale-95 min-h-[44px] min-w-[44px] cursor-pointer"
              >
                {link.icon}
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="text-center sm:text-left">
          <h4 className="text-lg font-bold font-poppins text-slate-900 mb-6 underline decoration-medical-teal/30 underline-offset-8">Quick Links</h4>
          <ul className="space-y-4 text-slate-500">
            <li><Link href="/" className="hover:text-medical-teal transition-all hover:pl-2">Home</Link></li>
            <li><Link href="/doctors" className="hover:text-medical-teal transition-all hover:pl-2">Doctors</Link></li>
            <li><Link href="/services" className="hover:text-medical-teal transition-all hover:pl-2">Services</Link></li>
            <li><Link href="/book-appointment" className="hover:text-medical-teal transition-all hover:pl-2">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Facilities */}
        <div className="text-center sm:text-left">
          <h4 className="text-lg font-bold font-poppins text-slate-900 mb-6 underline decoration-medical-teal/30 underline-offset-8">Facilities</h4>
          <ul className="space-y-4 text-slate-500">
            <li><Link href="#" className="hover:text-medical-teal transition-all hover:pl-2">Invasive Procedure Unit</Link></li>
            <li><Link href="#" className="hover:text-medical-teal transition-all hover:pl-2">Other Invasive Procedures</Link></li>
            <li><Link href="#" className="hover:text-medical-teal transition-all hover:pl-2">Non-Invasive Procedures</Link></li>
            <li><Link href="#" className="hover:text-medical-teal transition-all hover:pl-2">Cardiac Surgery</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center sm:text-left">
          <h4 className="text-lg font-bold font-poppins text-slate-900 mb-6 underline decoration-medical-teal/30 underline-offset-8">Contact Us</h4>
          <ul className="space-y-6 text-slate-500">
            <li className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <span className="text-medical-teal text-xl">📍</span>
              <span>{SITE_CONFIG.CONTACT.ADDRESS}</span>
            </li>
            <li className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <span className="text-medical-teal text-xl">📞</span>
              <span>{SITE_CONFIG.CONTACT.PHONE}</span>
            </li>
            <li className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <span className="text-medical-teal text-xl">✉️</span>
              <span>{SITE_CONFIG.CONTACT.EMAIL}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-16 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-sm">
        <p>© 2024 {SITE_CONFIG.NAME}. All rights reserved.</p>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-medical-teal transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-medical-teal transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
