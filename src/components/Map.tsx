"use client";

export default function Map() {
  return (
    <section className="w-full h-[400px] bg-slate-100 relative grayscale hover:grayscale-0 transition-all duration-700">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62057.2458428841!2d79.37341851953125!3d13.6273356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d4b0f32630223%3A0x69a3045600ac11f!2sTirupati%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1714041000000!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Pulse Life Hospital Location - Tirupati"
        className="opacity-80 hover:opacity-100 transition-opacity"
      ></iframe>

      {/* Overlay for aesthetic */}
      <div className="absolute top-8 left-8 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-2xl border border-white/20 max-w-xs hidden md:block">
        <h3 className="text-xl font-bold text-slate-900 mb-2 font-poppins">Our Location</h3>
        <p className="text-slate-600 text-sm mb-4">
          123 Medical Plaza, Tirupati, <br />
          Andhra Pradesh 517501
        </p>
        <button className="text-medical-teal font-bold text-sm hover:underline">
          Get Directions →
        </button>
      </div>
    </section>
  );
}
