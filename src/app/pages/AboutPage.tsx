import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { 
  Award, 
  Users, 
  Clock, 
  Star, 
  ShieldCheck, 
  HeartPulse,
  Phone,
  Mail,
  MapPin,
  CheckCircle
} from "lucide-react";
import { SEO } from "../components/SEO";

export function AboutPage() {
  const team = [
    {
      name: "Dr. Rajesh Mehta",
      title: "Chief Dental Surgeon",
      qualification: "BDS, MDS (Endodontics)",
      experience: "15+ Years",
      image: "RM"
    },
    {
      name: "Dr. Priya Mehta",
      title: "Orthodontist",
      qualification: "BDS, MDS (Orthodontics)",
      experience: "12+ Years",
      image: "PM"
    },
    {
      name: "Dr. Amit Sharma",
      title: "Oral Surgeon",
      qualification: "BDS, MDS (Oral Surgery)",
      experience: "10+ Years",
      image: "AS"
    },
    {
      name: "Dr. Sneha Patil",
      title: "Pediatric Dentist",
      qualification: "BDS, MDS (Pediatric Dentistry)",
      experience: "8+ Years",
      image: "SP"
    }
  ];

  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "ISO 9001 Certified",
      description: "Internationally recognized quality standards for patient safety"
    },
    {
      icon: <HeartPulse className="w-8 h-8" />,
      title: "Advanced Technology",
      description: "State-of-the-art equipment and latest treatment techniques"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Team",
      description: "Highly qualified dentists with years of experience"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Patient First",
      description: "Personalized care tailored to your unique needs"
    }
  ];

  return (
    <div className="bg-white">
      <SEO 
        title="About Us | Smile Dental Clinic Pune"
        description="Learn about Smile Dental Clinic - Pune's trusted dental care provider with 15+ years of experience."
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
                Your Trusted Dental Care Partner in Pune
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                At Smile Dental Clinic, we are committed to providing world-class dental care 
                with a personal touch. Our team of experienced dentists uses the latest technology 
                and techniques to ensure your smile stays healthy and beautiful.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/book-appointment">
                  <Button className="bg-blue-600 hover:bg-blue-700 px-8">
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <Users className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-blue-900">10,000+</div>
                <div className="text-gray-600 text-sm">Happy Patients</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <Award className="w-10 h-10 text-amber-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-blue-900">15+</div>
                <div className="text-gray-600 text-sm">Years Experience</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <Star className="w-10 h-10 text-yellow-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-blue-900">4.9</div>
                <div className="text-gray-600 text-sm">Average Rating</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <Clock className="w-10 h-10 text-green-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-blue-900">24/7</div>
                <div className="text-gray-600 text-sm">Emergency Care</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Why Choose Smile Dental Clinic?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine expertise, technology, and compassionate care to deliver 
              exceptional dental experiences for every patient.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 text-center"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Meet Our Expert Dentists
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our team of highly qualified and experienced dentists is dedicated to 
              providing you with the best possible dental care.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-3xl font-bold text-blue-600">
                    {member.image}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium text-sm mb-2">{member.title}</p>
                  <p className="text-gray-500 text-sm mb-2">{member.qualification}</p>
                  <p className="text-gray-400 text-xs">{member.experience} Experience</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Facilities */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Facilities
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We pride ourselves on maintaining a modern, clean, and comfortable 
              environment for all our patients.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Advanced Digital X-Ray",
              "Intraoral Camera",
              "3D CT Scan Imaging",
              "Laser Dentistry",
              "Sterilization Center",
              "Comfortable Waiting Area",
              "Private Treatment Rooms",
              "Kids Play Area",
              "Parking Available"
            ].map((facility, index) => (
              <div 
                key={index} 
                className="flex items-center gap-3 bg-white p-4 rounded-xl shadow border border-gray-100"
              >
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-20 px-4 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Visit Our Clinic</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-blue-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Address</h3>
                    <p className="text-blue-200">
                      Smile Dental Clinic<br />
                      123 MG Road, Koregaon Park<br />
                      Pune - 411001, Maharashtra, India
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-blue-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <p className="text-blue-200">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-blue-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-blue-200">info@smiledentalclinic.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Working Hours</h2>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-blue-800 pb-2">
                  <span className="text-blue-200">Monday - Friday</span>
                  <span className="font-semibold">9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-blue-800 pb-2">
                  <span className="text-blue-200">Saturday</span>
                  <span className="font-semibold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-blue-800 pb-2">
                  <span className="text-blue-200">Sunday</span>
                  <span className="font-semibold text-red-400">Closed</span>
                </div>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 text-green-400 font-semibold">
                    <Clock className="w-4 h-4" /> 24/7 Emergency Care Available
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Schedule your consultation today and experience the difference of 
            quality dental care at Smile Dental Clinic.
          </p>
          <Link to="/book-appointment">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-12 h-14 text-lg rounded-full">
              Book Your Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

