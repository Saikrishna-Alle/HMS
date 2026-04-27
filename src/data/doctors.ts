/**
 * Doctors data for the hospital.
 * Includes both summarized data for cards and detailed data for the Doctors page.
 */

export const DOCTORS = [
  {
    id: 1,
    name: "Dr. Rohan Kumar",
    role: "Cardiologist",
    qual: "MD, DM (Cardiology)",
    desc: "Specialist in diagnosing and treating heart conditions with expertise in preventive cardiology and advanced cardiac procedures.",
    exp: "10+ Years Experience",
    highlights: ["Heart disease management", "ECG & Echo analysis", "Preventive cardiac care"],
    image: "/doctor1.webp",
    specialization: "Cardiology"
  },
  {
    id: 2,
    name: "Dr. Ananya Reddy",
    role: "General Physician",
    qual: "MBBS, MD",
    desc: "Experienced in managing general health conditions with a focus on early diagnosis and preventive healthcare.",
    exp: "8+ Years Experience",
    highlights: ["Fever & infections", "Lifestyle diseases", "Routine health checkups"],
    image: "/doctor2.webp",
    specialization: "General Medicine"
  },
  {
    id: 3,
    name: "Dr. Arjun Varma",
    role: "Cardiac Surgeon",
    qual: "MS, MCh (Cardiothoracic Surgery)",
    desc: "Expert in performing advanced heart surgeries with a focus on minimally invasive techniques and patient recovery.",
    exp: "12+ Years Experience",
    highlights: ["Bypass surgery", "Valve replacement", "Minimally invasive surgery"],
    image: "/doctor3.webp",
    specialization: "Cardiac Surgery"
  },
  {
    id: 4,
    name: "Dr. Priya Sharma",
    role: "Vascular Specialist",
    qual: "MD, DNB",
    desc: "Focused on diagnosing and treating vascular conditions including varicose veins and circulation disorders.",
    exp: "9+ Years Experience",
    highlights: ["Vascular treatments", "Blood circulation disorders", "Non-invasive procedures"],
    image: "/doctor4.webp",
    specialization: "Vascular Care"
  }
] as const;

export const SPECIALITIES = [
  { name: "Cardiology", icon: "❤️" },
  { name: "General Medicine", icon: "🩺" },
  { name: "Cardiac Surgery", icon: "✂️" },
  { name: "Vascular Care", icon: "🩸" },
  { name: "Diagnostics & Preventive Care", icon: "🧪" }
] as const;
