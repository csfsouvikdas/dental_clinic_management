// Constants and reusable data for the dental clinic website

export const CLINIC_INFO = {
  name: "Smile Dental Clinic",
  tagline: "Pune's Trusted Dental Care",
  description: "Leading dental clinic in Pune offering comprehensive dental care",
  
  contact: {
    phone: {
      main: "+91 98765 43210",
      display: "+91 98765 43210",
      emergency: "+91 87654 32109",
      landline: "020-2612 3456",
      whatsapp: "919876543210" // Without + or spaces for WhatsApp URL
    },
    email: {
      main: "info@smiledentalclinic.com",
      appointments: "appointments@smiledentalclinic.com",
      support: "support@smiledentalclinic.com"
    },
    address: {
      street: "123 MG Road, Koregaon Park",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001",
      country: "India",
      full: "123 MG Road, Koregaon Park, Pune - 411001, Maharashtra, India"
    }
  },
  
  workingHours: {
    weekday: {
      days: "Monday - Friday",
      hours: "9:00 AM - 8:00 PM"
    },
    saturday: {
      days: "Saturday",
      hours: "9:00 AM - 6:00 PM"
    },
    sunday: {
      days: "Sunday",
      hours: "Closed"
    },
    emergency: "24/7 Emergency Care Available"
  },
  
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    twitter: "",
    youtube: ""
  },
  
  stats: {
    yearsExperience: "15+",
    happyPatients: "10,000+",
    rating: "4.9",
    emergencyCare: "24/7"
  }
};

export const SERVICES = [
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    slug: "root-canal",
    description: "Painless root canal therapy using advanced rotary endodontics. Save your natural tooth from extraction with our gentle and effective treatment.",
    priceRange: "₹3,000 - ₹8,000",
    duration: "1-2 visits",
    icon: "Stethoscope",
    features: [
      "Single-sitting root canal available",
      "Digital X-rays for precise diagnosis",
      "Painless procedure with local anesthesia",
      "High success rate with advanced technology"
    ]
  },
  {
    id: "braces",
    title: "Dental Braces & Orthodontics",
    slug: "braces",
    description: "Get perfectly aligned teeth with our modern orthodontic solutions. We offer metal braces, ceramic braces, and invisible aligners.",
    priceRange: "₹25,000 - ₹80,000",
    duration: "12-24 months",
    icon: "Smile",
    features: [
      "Metal and ceramic braces available",
      "Invisible aligners (Clear Path)",
      "Regular monitoring and adjustments",
      "Treatment for all age groups"
    ]
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    slug: "whitening",
    description: "Professional teeth whitening for a brighter, more confident smile. Our advanced whitening system provides instant results.",
    priceRange: "₹8,000 - ₹15,000",
    duration: "1 session",
    icon: "Sparkles",
    features: [
      "In-clinic laser whitening",
      "Take-home whitening kits",
      "Instant visible results",
      "Safe and long-lasting"
    ]
  },
  {
    id: "implants",
    title: "Dental Implants",
    slug: "implants",
    description: "Permanent solution for missing teeth. Our titanium implants look, feel, and function like natural teeth.",
    priceRange: "₹25,000 - ₹50,000",
    duration: "3-6 months",
    icon: "Drill",
    features: [
      "German/Korean implant systems",
      "3D planning and placement",
      "Lifetime durability",
      "Single tooth to full mouth restoration"
    ]
  },
  {
    id: "cleaning",
    title: "Teeth Cleaning & Scaling",
    slug: "cleaning",
    description: "Professional deep cleaning to remove plaque, tartar, and stains. Essential for maintaining healthy gums and preventing dental diseases.",
    priceRange: "₹1,000 - ₹2,500",
    duration: "30-45 minutes",
    icon: "HeartPulse",
    features: [
      "Ultrasonic scaling",
      "Polishing and fluoride treatment",
      "Gum disease prevention",
      "Fresh breath and clean feeling"
    ]
  },
  {
    id: "preventive",
    title: "Preventive Care",
    slug: "preventive",
    description: "Regular check-ups and preventive care to keep your teeth healthy. Early detection can save you from major dental problems.",
    priceRange: "₹500 - ₹2,000",
    duration: "30 minutes",
    icon: "ShieldCheck",
    features: [
      "Comprehensive oral examination",
      "Digital X-rays and scans",
      "Cavity detection and filling",
      "Oral hygiene counseling"
    ]
  }
];

export const ADDITIONAL_SERVICES = [
  "Wisdom Tooth Extraction",
  "Dental Crowns & Bridges",
  "Dentures (Complete & Partial)",
  "Smile Makeover",
  "Pediatric Dentistry",
  "Gum Treatment (Periodontics)",
  "Oral Surgery",
  "TMJ Disorder Treatment"
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Koregaon Park, Pune",
    rating: 5,
    image: "PS",
    text: "Best dental clinic in Pune! Dr. Mehta is very professional and caring. Got my root canal done without any pain. The clinic is very clean and the staff is extremely friendly. Highly recommend!",
    service: "Root Canal Treatment",
    date: "2026-02-15"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Viman Nagar, Pune",
    rating: 5,
    image: "RK",
    text: "Excellent service and modern equipment. The staff is friendly and the clinic is very clean. Dr. Mehta explained everything clearly before starting my dental implant procedure. Very satisfied with the results!",
    service: "Dental Implants",
    date: "2026-02-10"
  },
  {
    id: 3,
    name: "Sneha Patil",
    location: "Kothrud, Pune",
    rating: 5,
    image: "SP",
    text: "Very happy with my teeth whitening results. The procedure was quick and painless. I can see a significant difference in just one session. Thank you Smile Dental Clinic!",
    service: "Teeth Whitening",
    date: "2026-02-05"
  },
  {
    id: 4,
    name: "Amit Deshmukh",
    location: "Hadapsar, Pune",
    rating: 5,
    image: "AD",
    text: "I was very nervous about getting braces, but Dr. Mehta made the whole process comfortable. The clinic has a great atmosphere and the results are amazing. My confidence has improved so much!",
    service: "Dental Braces",
    date: "2026-01-28"
  },
  {
    id: 5,
    name: "Kavita Joshi",
    location: "Aundh, Pune",
    rating: 5,
    image: "KJ",
    text: "Professional and caring dental care. I've been coming here for 3 years for regular check-ups and cleaning. The team is wonderful and always takes time to answer all my questions.",
    service: "Preventive Care",
    date: "2026-01-20"
  },
  {
    id: 6,
    name: "Sanjay Rao",
    location: "Camp, Pune",
    rating: 5,
    image: "SR",
    text: "Exceptional emergency care! I had severe tooth pain at night and they attended to me immediately. The treatment was effective and I felt relief instantly. Thank you for the 24/7 service!",
    service: "Emergency Care",
    date: "2026-01-15"
  },
  {
    id: 7,
    name: "Pooja Kulkarni",
    location: "Baner, Pune",
    rating: 5,
    image: "PK",
    text: "Best experience ever! The clinic is equipped with latest technology. Dr. Mehta is very skilled and gentle. My entire family now visits Smile Dental Clinic. Highly recommended!",
    service: "General Dentistry",
    date: "2026-01-10"
  },
  {
    id: 8,
    name: "Vikram Singh",
    location: "Wakad, Pune",
    rating: 5,
    image: "VS",
    text: "Great dental clinic with affordable prices. Got my wisdom tooth extracted without any complications. The post-treatment care instructions were very clear. Very professional service!",
    service: "Tooth Extraction",
    date: "2026-01-05"
  }
];

export const DOCTOR_INFO = {
  name: "Dr. Anjali Mehta",
  title: "Chief Dentist & Founder",
  qualifications: [
    {
      degree: "BDS, MDS (Conservative Dentistry)",
      institution: "Pune University"
    },
    {
      degree: "Fellowship in Implantology",
      institution: "International Congress of Oral Implantologists"
    },
    {
      degree: "Member - Indian Dental Association",
      institution: "Active since 2010"
    }
  ],
  specializations: [
    "Root Canal Treatments",
    "Dental Implants",
    "Cosmetic Dentistry",
    "Preventive Care"
  ],
  experience: "15+ years",
  bio: "Dr. Anjali Mehta brings over 15 years of experience in comprehensive dental care. She holds a Master's degree in Conservative Dentistry and Endodontics from Pune University and is recognized as one of the leading dentists in Pune. Dr. Mehta specializes in root canal treatments, dental implants, and cosmetic dentistry. She is known for her gentle approach and commitment to patient comfort, making even the most anxious patients feel at ease."
};

export const SEO_KEYWORDS = {
  primary: [
    "dentist in pune",
    "best dental clinic pune",
    "dental clinic koregaon park",
    "pune dentist"
  ],
  secondary: [
    "root canal pune",
    "teeth whitening pune",
    "dental implants pune",
    "braces pune",
    "teeth cleaning pune",
    "painless dentistry pune"
  ],
  location: [
    "koregaon park dentist",
    "mg road dental clinic",
    "pune dental care",
    "maharashtra dentist"
  ]
};

export const FAQ_DATA = [
  {
    question: "Do you accept insurance?",
    answer: "Yes, we accept all major dental insurance plans. Please contact us to verify your specific insurance coverage."
  },
  {
    question: "Do you offer emergency dental services?",
    answer: "Yes, we provide 24/7 emergency dental care. Call our emergency hotline at +91 87654 32109 for immediate assistance."
  },
  {
    question: "How can I book an appointment?",
    answer: "You can book an appointment online through our website, call us directly, or send us a WhatsApp message. We'll confirm your appointment within 2 hours."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, credit/debit cards, UPI, and all major digital payment methods. EMI options are also available for expensive treatments."
  },
  {
    question: "Is parking available?",
    answer: "Yes, we have dedicated parking space for our patients right in front of the clinic."
  },
  {
    question: "Do you treat children?",
    answer: "Yes, we offer pediatric dentistry services and have experience treating children of all ages."
  }
];

export const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM"
];

export const APPOINTMENT_SERVICES = [
  "Root Canal Treatment",
  "Dental Braces",
  "Teeth Whitening",
  "Dental Implants",
  "Teeth Cleaning & Scaling",
  "General Check-up",
  "Emergency Consultation",
  "Other"
];

export const APPOINTMENT_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  COMPLETED: "completed",
  CANCELLED: "cancelled"
} as const;

export const WHATSAPP_DEFAULT_MESSAGE = "Hello! I would like to book an appointment at Smile Dental Clinic.";

export const GOOGLE_MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.2555068242264!2d73.89348731489908!3d18.517760787412094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06f84f3c5cf%3A0x1e0e52e0e6c7e3!2sKoregaon%20Park%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890123";

// Helper functions
export const formatPhoneForWhatsApp = (phone: string): string => {
  return phone.replace(/[^0-9]/g, '');
};

export const formatPhoneForDisplay = (phone: string): string => {
  // Format: +91 98765 43210
  const cleaned = phone.replace(/[^0-9]/g, '');
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
};

export const getWhatsAppLink = (message?: string): string => {
  const msg = message || WHATSAPP_DEFAULT_MESSAGE;
  return `https://wa.me/${CLINIC_INFO.contact.phone.whatsapp}?text=${encodeURIComponent(msg)}`;
};
