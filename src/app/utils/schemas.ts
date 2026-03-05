// Schema.org JSON-LD structured data for SEO
// Add this to your index.html or create a component to inject it

export const dentalClinicSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": "https://smiledentalclinic.com",
  "name": "Smile Dental Clinic",
  "alternateName": "Smile Dental Clinic Pune",
  "description": "Leading dental clinic in Pune offering comprehensive dental care including root canal, braces, teeth whitening, dental implants, and preventive dentistry.",
  "url": "https://smiledentalclinic.com",
  "logo": "https://smiledentalclinic.com/logo.png",
  "image": "https://smiledentalclinic.com/clinic-photo.jpg",
  
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 MG Road, Koregaon Park",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "postalCode": "411001",
    "addressCountry": "IN"
  },
  
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "18.5176",
    "longitude": "73.8958"
  },
  
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-9876543210",
    "contactType": "customer service",
    "availableLanguage": ["English", "Hindi", "Marathi"],
    "areaServed": "Pune"
  },
  
  "telephone": "+91-9876543210",
  "email": "info@smiledentalclinic.com",
  
  "priceRange": "₹₹",
  
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "20:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  
  "sameAs": [
    "https://www.facebook.com/smiledentalclinic",
    "https://www.instagram.com/smiledentalclinic",
    "https://www.linkedin.com/company/smiledentalclinic"
  ],
  
  "medicalSpecialty": [
    "Endodontics",
    "Orthodontics",
    "Cosmetic Dentistry",
    "Dental Implants",
    "Preventive Dentistry"
  ],
  
  "paymentAccepted": "Cash, Credit Card, Debit Card, UPI, Insurance",
  
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "150",
    "bestRating": "5",
    "worstRating": "1"
  },
  
  "founder": {
    "@type": "Person",
    "name": "Dr. Anjali Mehta",
    "jobTitle": "Chief Dentist",
    "description": "BDS, MDS (Conservative Dentistry), 15+ years experience"
  }
};

// Medical Service Schema for specific services
export const rootCanalSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "name": "Root Canal Treatment",
  "alternateName": "Endodontic Therapy",
  "description": "Painless root canal therapy using advanced rotary endodontics",
  "procedureType": "Therapeutic",
  "bodyLocation": {
    "@type": "AnatomicalStructure",
    "name": "Tooth"
  },
  "preparation": "Local anesthesia, dental X-rays",
  "followup": "Regular check-ups recommended",
  "howPerformed": "Advanced rotary endodontic techniques with digital X-rays",
  "status": "Available",
  "provider": {
    "@type": "Dentist",
    "name": "Smile Dental Clinic"
  }
};

// Breadcrumb Schema Example
export const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://smiledentalclinic.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://smiledentalclinic.com/services"
    }
  ]
};

// FAQ Schema for Contact Page
export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do you accept insurance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we accept all major dental insurance plans. Please contact us to verify your specific insurance coverage."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer emergency dental services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we provide 24/7 emergency dental care. Call our emergency hotline at +91 87654 32109 for immediate assistance."
      }
    },
    {
      "@type": "Question",
      "name": "How can I book an appointment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can book an appointment online through our website, call us directly at +91 98765 43210, or send us a WhatsApp message. We'll confirm your appointment within 2 hours."
      }
    }
  ]
};

// Review Schema Example
export const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Review",
  "itemReviewed": {
    "@type": "Dentist",
    "name": "Smile Dental Clinic"
  },
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": "5",
    "bestRating": "5"
  },
  "author": {
    "@type": "Person",
    "name": "Priya Sharma"
  },
  "reviewBody": "Best dental clinic in Pune! Dr. Mehta is very professional and caring. Got my root canal done without any pain.",
  "datePublished": "2026-02-15"
};

// Local Business Schema with additional details
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://smiledentalclinic.com/#localbusiness",
  "name": "Smile Dental Clinic",
  "image": "https://smiledentalclinic.com/clinic-photo.jpg",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 MG Road, Koregaon Park",
    "addressLocality": "Pune",
    "addressRegion": "MH",
    "postalCode": "411001",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 18.5176,
    "longitude": 73.8958
  },
  "url": "https://smiledentalclinic.com",
  "telephone": "+919876543210",
  "email": "info@smiledentalclinic.com",
  "servesCuisine": "Medical",
  "hasMap": "https://maps.google.com/?q=Koregaon+Park+Pune",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "20:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "150"
  }
};

// How to use in your React components:
// 1. Create a component that injects these schemas
// 2. Add to the <head> of your document
// 
// Example:
// <script type="application/ld+json">
//   {JSON.stringify(dentalClinicSchema)}
// </script>
