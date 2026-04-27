/**
 * Services data for the hospital.
 */

export const SERVICES = [
  {
    title: "Cardiology",
    description: "Expert heart care including diagnostics, treatment, and preventive programs for cardiovascular health.",
    icon: "/heart-card.png"
  },
  {
    title: "General Medicine",
    description: "Comprehensive primary care for common health conditions, infections, and routine checkups.",
    icon: "/doctor-card.png"
  },
  {
    title: "Advanced Surgery",
    description: "Specialized surgical procedures with advanced technology and experienced surgical teams.",
    icon: "/surgery-card.png"
  },
  {
    title: "24/7 Emergency",
    description: "Round-the-clock emergency medical support with rapid response and critical care facilities.",
    icon: "/emergency-card.png"
  }
] as const;

export const SERVICES_TIMELINE = [
  {
    id: "01",
    title: "Heart Surgery",
    description: "We provide advanced cardiac surgery solutions including bypass surgery, minimally invasive procedures, and post-operative care. Our expert surgeons ensure safe and effective outcomes.",
    image: "/surgery.png",
    category: "Advanced Cardiac Surgery",
  },
  {
    id: "02",
    title: "Valve Disease Treatment",
    description: "Accurate diagnosis and treatment for all types of heart valve disorders using modern imaging and surgical techniques.",
    image: "/hero-heart.png",
    category: "Cardiology Care",
  },
  {
    id: "03",
    title: "Vascular Surgery",
    description: "Specialized treatment for vascular conditions including varicose veins, arterial blockages, and circulation disorders.",
    image: "/hospital-exterior.png",
    category: "Vascular Specialists",
  }
] as const;

export const CORE_SERVICES_DETAILED = [
  {
    title: "Cardiology & Heart Care",
    h3: "Advanced Cardiac Care & Preventive Heart Health",
    content: "Our cardiology department focuses on the prevention, diagnosis, and treatment of heart-related conditions. With advanced diagnostic tools and experienced specialists, we provide accurate evaluation and customized treatment plans for each patient.\n\nWe emphasize early detection and preventive care to reduce the risk of serious heart conditions. Our goal is to help patients maintain a healthy heart through continuous monitoring, lifestyle guidance, and timely intervention.",
    servicesInclude: [
      "ECG (Electrocardiogram)",
      "2D Echo & Heart Function Analysis",
      "Hypertension & BP Management",
      "Cholesterol & Risk Assessment",
      "Preventive Cardiology Programs"
    ],
    cta: "Book Cardiology Consultation",
    image: "/hero-heart.webp",
    category: "Cardiology"
  },
  {
    title: "Cardiac Surgery (Heart Surgery)",
    h3: "Safe & Advanced Heart Surgery with Expert Care",
    content: "Pulse Life Hospital offers advanced cardiac surgical procedures performed by experienced surgeons using modern techniques. We specialize in both traditional and minimally invasive surgeries to ensure faster recovery and reduced complications.\n\nOur surgical team follows strict safety protocols and provides complete pre-operative and post-operative care to ensure the best outcomes.",
    servicesInclude: [
      "Coronary Artery Bypass Surgery (CABG)",
      "Heart Valve Replacement & Repair",
      "Minimally Invasive Cardiac Surgery",
      "Congenital Heart Defect Correction",
      "Post-Surgical Cardiac Rehabilitation"
    ],
    cta: "Consult Cardiac Surgeon",
    image: "/surgery.webp",
    category: "Surgical Care"
  },
  {
    title: "Vascular Surgery",
    h3: "Specialized Treatment for Blood Vessel Disorders",
    content: "Our vascular surgery department provides advanced care for diseases affecting blood vessels, including arteries and veins. We focus on restoring proper blood flow and preventing complications through both surgical and non-surgical treatments.\n\nOur approach ensures long-term recovery, improved circulation, and better quality of life for patients.",
    servicesInclude: [
      "Varicose Vein Treatment",
      "Peripheral Artery Disease Management",
      "Blood Clot Treatment",
      "Endovascular Procedures",
      "Non-Invasive Vascular Therapies"
    ],
    cta: "Book Vascular Consultation",
    image: "/vascular.webp",
    category: "Vascular Care"
  },
  {
    title: "Diagnostics & Laboratory Services",
    h3: "Accurate Diagnosis with Modern Laboratory Facilities",
    content: "Accurate diagnosis is the foundation of effective treatment. Our in-house diagnostic lab is equipped with advanced technology to provide fast, reliable, and precise test results.\n\nWe offer a wide range of diagnostic services to support early detection and continuous monitoring of health conditions.",
    servicesInclude: [
      "Blood Tests & Routine Investigations",
      "ECG & Imaging Support",
      "Health Checkup Packages",
      "Preventive Screening Programs",
      "Diagnostic Reports with Expert Review"
    ],
    cta: "Book Diagnostic Test",
    image: "/diagnostics.webp",
    category: "Diagnostics"
  },
  {
    title: "General Medicine",
    h3: "Primary Healthcare for Everyday Medical Needs",
    content: "Our general medicine department provides comprehensive care for common illnesses and chronic conditions. Our physicians focus on early diagnosis, effective treatment, and preventive healthcare.\n\nWe ensure that every patient receives personalized care and proper guidance for maintaining long-term health.",
    servicesInclude: [
      "Fever & Infection Treatment",
      "Diabetes Management",
      "Blood Pressure Control",
      "Routine Health Checkups",
      "Lifestyle Disease Management"
    ],
    cta: "Book General Consultation",
    image: "/doctor2.webp",
    category: "General Care"
  },
  {
    title: "Emergency & Critical Care",
    h3: "24/7 Emergency Services with Rapid Response",
    content: "Medical emergencies require immediate attention. Our emergency and critical care unit operates 24/7 to provide timely and life-saving medical support.\n\nOur trained emergency team ensures quick response, stabilization, and continuous monitoring for critical conditions.",
    servicesInclude: [
      "Emergency Stabilization",
      "Trauma & Accident Care",
      "ICU & Critical Care Support",
      "Ambulance Services",
      "Continuous Patient Monitoring"
    ],
    cta: "Call Emergency Now",
    image: "/emergency.webp",
    category: "Emergency"
  },
  {
    title: "Pharmacy Services",
    h3: "Reliable Access to Medicines with Expert Support",
    content: "Our in-house pharmacy ensures that patients receive genuine medicines conveniently within the hospital. We provide proper guidance on medication usage and ensure availability of essential drugs.",
    servicesInclude: [
      "Prescription Medicines",
      "Quality Assurance",
      "Pharmacist Guidance",
      "Convenient Access"
    ],
    cta: "Visit Pharmacy",
    image: "/pharmacy.webp",
    category: "Pharmacy"
  }
] as const;
