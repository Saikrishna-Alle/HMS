import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Features from "@/components/Features";
import Doctors from "@/components/Doctors";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-medical-bg py-12 px-4 lg:px-8">
      {/* Centered Main Container Wrapper */}
      <div className="max-w-[1440px] mx-auto relative">
        <Navbar />

        {/* Rounded & Clipped Content Box */}
        <div className="bg-white rounded-[32px] shadow-2xl overflow-hidden">
          <div className="flex flex-col">
            <div id="home"><Hero /></div>
            <div id="about"><About /></div>
            <div id="services"><Services /></div>
            <Features />
            <div id="doctors"><Doctors /></div>
            <Testimonials />
            <CTA />
            <div id="contact"><Footer /></div>
          </div>
        </div>
      </div>
    </main>
  );
}
