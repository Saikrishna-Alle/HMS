"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";

import { DOCTORS } from "@/data/doctors";
import { SITE_CONFIG } from "@/data/config";

interface Doctor {
  id: number;
  name: string;
  role: string;
  qual: string;
  image: string;
  specialization: string;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  gender: string;
  age: string;
  selectedDoctor: Doctor | null;
  selectedDate: string;
  selectedSlot: string;
}

interface Errors {
  [key: string]: string;
}

export default function AppointmentPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const consultationFee = SITE_CONFIG.CONSULTATION_FEE;

  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    gender: "",
    age: "",
    selectedDoctor: null,
    selectedDate: "",
    selectedSlot: "",
  });

  const [errors, setErrors] = useState<Errors>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const nextStep = () => {
    if (currentStep === 1) {
      const newErrors: Errors = {};
      if (!formData.name) newErrors.name = "Full name is required";
      if (!formData.phone) newErrors.phone = "Phone number is required";
      
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }

    if (currentStep === 2 && !formData.selectedDoctor) return;
    if (currentStep === 3 && (!formData.selectedDate || !formData.selectedSlot)) return;

    setCurrentStep(prev => Math.min(prev + 1, 5));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const steps = [
    { id: 1, title: "Patient Details" },
    { id: 2, title: "Select Doctor" },
    { id: 3, title: "Date & Time" },
    { id: 4, title: "Payment" },
    { id: 5, title: "Confirmation" },
  ];

  return (
    <main className="min-h-screen bg-medical-bg py-12 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto relative">
        <Navbar />

        <div className="bg-white rounded-[32px] shadow-2xl overflow-hidden mt-8">
          {/* Hero Section */}
          <section className="py-16 px-6 bg-slate-50 text-center border-b border-slate-100">
            <div className="max-w-[800px] mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold font-poppins text-slate-900 mb-6">
                Book Your Appointment <span className="text-medical-teal">in Minutes</span>
              </h1>
              <p className="text-slate-600 text-lg leading-relaxed">
                Schedule your consultation with our expert doctors. Select your preferred date, time slot, and complete your booking securely.
              </p>
            </div>
          </section>

          {/* Stepper */}
          <div className="px-6 py-8 bg-white border-b border-slate-100 overflow-x-auto scrollbar-hide">
            <div className="max-w-[1000px] mx-auto flex items-center justify-between min-w-[600px] px-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center relative z-10">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                      currentStep >= step.id ? 'bg-medical-teal text-white shadow-lg' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {currentStep > step.id ? "✓" : step.id}
                    </div>
                    <span className={`absolute top-12 whitespace-nowrap text-[10px] font-bold uppercase tracking-wider ${
                      currentStep >= step.id ? 'text-medical-teal' : 'text-slate-400'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="flex-1 mx-4 h-[2px] bg-slate-100 relative">
                      <div 
                        className="absolute top-0 left-0 h-full bg-medical-teal transition-all duration-500" 
                        style={{ width: currentStep > step.id ? "100%" : "0%" }}
                      ></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <section className="py-16 px-6 lg:px-12">
            <div className="max-w-[1200px] mx-auto grid lg:grid-cols-3 gap-12">
              
              {/* Form Area */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Step 1: Patient Details */}
                {currentStep === 1 && (
                  <div className="card-neumorph p-8 md:p-10 animate-step-in">
                    <h2 className="text-2xl font-bold font-poppins text-slate-900 mb-8">Patient Information</h2>
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Full Name *</label>
                          <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-slate-50 border outline-none transition-all ${
                              errors.name ? 'border-red-500' : 'border-slate-200 focus:border-medical-teal focus:ring-1 focus:ring-medical-teal'
                            }`}
                            placeholder="Enter your full name" 
                          />
                          {errors.name && <p className="text-red-500 text-xs italic">{errors.name}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Phone Number *</label>
                          <input 
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-slate-50 border outline-none transition-all ${
                              errors.phone ? 'border-red-500' : 'border-slate-200 focus:border-medical-teal focus:ring-1 focus:ring-medical-teal'
                            }`}
                            placeholder="+91..." 
                          />
                          {errors.phone && <p className="text-red-500 text-xs italic">{errors.phone}</p>}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Email Address (Optional)</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-teal focus:ring-1 focus:ring-medical-teal outline-none transition-all" 
                          placeholder="john@example.com" 
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Gender</label>
                          <select 
                            name="gender"
                            value={formData.gender}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-teal focus:ring-1 focus:ring-medical-teal outline-none transition-all"
                          >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Age</label>
                          <input 
                            type="number" 
                            name="age"
                            value={formData.age}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-teal focus:ring-1 focus:ring-medical-teal outline-none transition-all" 
                            placeholder="Age" 
                          />
                        </div>
                      </div>
                    </form>
                  </div>
                )}

                {/* Step 2: Select Doctor */}
                {currentStep === 2 && (
                  <div className="animate-step-in">
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold font-poppins text-slate-900">Choose Your Doctor</h2>
                      <p className="text-slate-500">Select a doctor based on specialization and availability.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      {DOCTORS.map((doctor) => (
                        <div 
                          key={doctor.id}
                          onClick={() => setFormData(prev => ({ ...prev, selectedDoctor: doctor }))}
                          className={`card-neumorph p-6 cursor-pointer border-2 transition-all duration-300 flex items-center gap-4 ${
                            formData.selectedDoctor?.id === doctor.id 
                            ? 'border-medical-teal ring-4 ring-medical-teal/10 scale-[1.02]' 
                            : 'border-transparent hover:border-slate-200 hover:scale-[1.01]'
                          }`}
                        >
                          <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-md">
                            <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900">{doctor.name}</h3>
                            <p className="text-medical-teal text-xs font-bold uppercase">{doctor.role}</p>
                            <p className="text-slate-500 text-[10px] mt-1">{doctor.qual}</p>
                          </div>
                          {formData.selectedDoctor?.id === doctor.id && (
                            <div className="ml-auto w-6 h-6 bg-medical-teal rounded-full flex items-center justify-center text-white text-xs">
                              ✓
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Select Date & Time */}
                {currentStep === 3 && (
                  <div className="card-neumorph p-8 md:p-10 animate-step-in">
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold font-poppins text-slate-900">Choose Appointment Slot</h2>
                      <p className="text-slate-500">Pick a convenient date and time for your consultation.</p>
                    </div>
                    
                    <div className="space-y-8">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Select Date</label>
                        <input 
                          type="date" 
                          name="selectedDate"
                          value={formData.selectedDate}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-medical-teal focus:ring-1 focus:ring-medical-teal outline-none transition-all" 
                        />
                      </div>

                      <div className="space-y-4">
                        <label className="text-sm font-bold text-slate-700">Available Time Slots</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                          {SITE_CONFIG.TIME_SLOTS.map((slot, i) => (
                            <button
                              key={i}
                              disabled={!slot.available}
                              onClick={() => setFormData(prev => ({ ...prev, selectedSlot: slot.time }))}
                              className={`py-3 px-2 rounded-xl text-sm font-bold transition-all border ${
                                !slot.available 
                                  ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed line-through' 
                                  : formData.selectedSlot === slot.time
                                    ? 'bg-medical-teal text-white border-medical-teal shadow-lg scale-105'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-medical-teal hover:text-medical-teal'
                              }`}
                            >
                              {slot.time}
                              {!slot.available && <span className="block text-[8px] mt-1 font-normal uppercase">Booked</span>}
                              {slot.available && <span className="block text-[8px] mt-1 font-normal uppercase opacity-60">Available</span>}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Payment */}
                {currentStep === 4 && (
                  <div className="card-neumorph p-8 md:p-10 animate-step-in">
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold font-poppins text-slate-900">Secure Payment</h2>
                      <p className="text-slate-500">A consultation fee of ₹{consultationFee} is required to confirm your appointment.</p>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4 mb-8">
                      <div className="flex justify-between items-center text-slate-600">
                        <span>Consultation Fee</span>
                        <span className="font-bold text-slate-900">₹{consultationFee}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-600 pt-4 border-t border-slate-200">
                        <span className="font-bold">Total Amount</span>
                        <span className="text-2xl font-bold text-medical-teal">₹{consultationFee}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-sm font-bold text-slate-700">Payment Method: Razorpay</p>
                      <div className="flex gap-4 items-center p-4 rounded-xl border border-medical-teal bg-teal-50/50">
                        <div className="text-2xl">💳</div>
                        <div>
                          <p className="font-bold text-slate-900">UPI / Card / Net Banking</p>
                          <p className="text-xs text-slate-500">Fast and Secure Payment powered by Razorpay</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 5: Confirmation */}
                {currentStep === 5 && (
                  <div className="card-neumorph p-8 md:p-12 text-center animate-step-in">
                    <div className="w-20 h-20 bg-teal-50 text-medical-teal rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-inner">
                      🎉
                    </div>
                    <h2 className="text-3xl font-bold font-poppins text-slate-900 mb-2">Appointment Confirmed</h2>
                    <p className="text-slate-500 mb-8">Your appointment has been successfully booked.</p>
                    
                    <div className="max-w-[400px] mx-auto bg-slate-50 rounded-2xl p-8 text-left border border-slate-100 space-y-4 mb-10">
                      <div className="grid grid-cols-2 gap-2">
                        <span className="text-slate-500 text-sm">Patient Name:</span>
                        <span className="text-slate-900 font-bold text-sm text-right">{formData.name}</span>
                        
                        <span className="text-slate-500 text-sm">Doctor:</span>
                        <span className="text-slate-900 font-bold text-sm text-right">{formData.selectedDoctor?.name}</span>
                        
                        <span className="text-slate-500 text-sm">Date:</span>
                        <span className="text-slate-900 font-bold text-sm text-right">{formData.selectedDate}</span>
                        
                        <span className="text-slate-500 text-sm">Time:</span>
                        <span className="text-slate-900 font-bold text-sm text-right">{formData.selectedSlot}</span>
                        
                        <span className="text-slate-500 text-sm">Payment Status:</span>
                        <span className="text-medical-teal font-bold text-sm text-right flex items-center justify-end gap-1">
                          <span className="w-2 h-2 rounded-full bg-medical-teal animate-pulse"></span>
                          Paid
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button className="btn-medical px-8 py-4 cursor-pointer">Download Receipt</button>
                      <Link href="/" className="px-8 py-4 bg-slate-100 text-slate-900 rounded-full font-bold hover:bg-slate-200 transition-all flex items-center justify-center">
                        Go to Home
                      </Link>
                    </div>
                    <button 
                      onClick={() => {
                        setCurrentStep(1);
                        setFormData({
                          name: "",
                          phone: "",
                          email: "",
                          gender: "",
                          age: "",
                          selectedDoctor: null,
                          selectedDate: "",
                          selectedSlot: "",
                        });
                      }}
                      className="mt-6 text-medical-teal font-bold hover:underline cursor-pointer"
                    >
                      Book Another Appointment
                    </button>
                  </div>
                )}

                {/* Navigation Buttons */}
                {currentStep < 5 && (
                  <div className="flex justify-between items-center pt-8">
                    <button 
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      className={`px-8 py-4 rounded-full font-bold transition-all ${
                        currentStep === 1 
                        ? 'text-slate-300 cursor-not-allowed' 
                        : 'text-slate-600 hover:bg-slate-100 cursor-pointer'
                      }`}
                    >
                      ← Back
                    </button>
                    <button 
                      onClick={nextStep}
                      className="btn-medical px-10 py-4 text-lg cursor-pointer"
                    >
                      {currentStep === 4 ? "Proceed to Payment" : "Next Step →"}
                    </button>
                  </div>
                )}
              </div>

              {/* Side Info Section */}
              <div className="space-y-8">
                {/* Summary Card (Visible from Step 2) */}
                {currentStep > 1 && currentStep < 5 && (
                  <div className="card-neumorph p-6 border-l-4 border-l-medical-teal bg-teal-50/10 animate-step-in">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2 font-poppins">Booking Summary</h3>
                    <div className="space-y-4">
                      {formData.selectedDoctor && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-sm shrink-0">👨‍⚕️</div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-slate-400">Selected Doctor</p>
                            <p className="text-sm font-bold text-slate-900">{formData.selectedDoctor.name}</p>
                          </div>
                        </div>
                      )}
                      {formData.selectedDate && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-sm shrink-0">📅</div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-slate-400">Appointment Date</p>
                            <p className="text-sm font-bold text-slate-900">{formData.selectedDate}</p>
                          </div>
                        </div>
                      )}
                      {formData.selectedSlot && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-sm shrink-0">🕒</div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-slate-400">Time Slot</p>
                            <p className="text-sm font-bold text-slate-900">{formData.selectedSlot}</p>
                          </div>
                        </div>
                      )}
                      <div className="flex items-start gap-3 pt-4 border-t border-slate-100">
                        <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-sm shrink-0">💰</div>
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-400">Consultation Fee</p>
                          <p className="text-lg font-bold text-medical-teal">₹{consultationFee}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Location & Info */}
                <div className="card-neumorph p-8 space-y-8">
                  <div className="space-y-6">
                    <div className="flex items-start gap-5">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-xl shrink-0">📍</div>
                      <div>
                        <h4 className="text-base font-bold text-slate-900 font-poppins mb-1">Our Location</h4>
                        <p className="text-slate-500 text-sm leading-relaxed">
                          {SITE_CONFIG.CONTACT.ADDRESS}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-5">
                      <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-xl shrink-0">🚑</div>
                      <div>
                        <h4 className="text-base font-bold text-slate-900 font-poppins mb-1">Emergency Contact</h4>
                        <p className="text-medical-teal font-bold text-lg">{SITE_CONFIG.CONTACT.EMERGENCY}</p>
                        <p className="text-slate-400 text-xs">Available 24/7</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-5">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-xl shrink-0">🕒</div>
                      <div>
                        <h4 className="text-base font-bold text-slate-900 font-poppins mb-1">Working Hours</h4>
                        <p className="text-slate-500 text-sm">{SITE_CONFIG.WORKING_HOURS.WEEKDAYS}</p>
                        <p className="text-slate-400 text-xs mt-1 italic">{SITE_CONFIG.WORKING_HOURS.SUNDAY}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>

          <Footer />
        </div>
      </div>
    </main>
  );
}
