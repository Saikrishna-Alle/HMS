import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-16 md:py-24 px-6 bg-medical-teal relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

      <div className="max-w-[1200px] mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-poppins text-white mb-6 leading-tight">
          Book Your Appointment Today
        </h2>
        <p className="text-teal-50 text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90">
          Get expert consultation from experienced doctors in Tirupati. Early diagnosis can save lives.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link href="/book-appointment">
            <button className="bg-white text-medical-teal px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 hover:scale-105 hover:shadow-2xl transition-all active:scale-95 shadow-xl min-h-[44px] cursor-pointer">
              👉 Book Appointment
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
