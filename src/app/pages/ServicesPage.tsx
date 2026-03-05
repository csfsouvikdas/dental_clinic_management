import { 
  Stethoscope, 
  Smile, 
  Sparkles, 
  Drill, 
  HeartPulse, 
  ShieldCheck,
  CheckCircle,
  Clock,
  IndianRupee
} from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";

export function ServicesPage() {
  const services = [
    {
      id: "root-canal",
      icon: <Stethoscope className="w-12 h-12" />,
      title: "Root Canal Treatment",
      description: "Painless root canal therapy using advanced rotary endodontics. Save your natural tooth from extraction with our gentle and effective treatment.",
      features: [
        "Single-sitting root canal available",
        "Digital X-rays for precise diagnosis",
        "Painless procedure with local anesthesia",
        "High success rate with advanced technology"
      ],
      price: "₹3,000 - ₹8,000",
      duration: "1-2 visits"
    },
    {
      id: "braces",
      icon: <Smile className="w-12 h-12" />,
      title: "Dental Braces & Orthodontics",
      description: "Get perfectly aligned teeth with our modern orthodontic solutions. We offer metal braces, ceramic braces, and invisible aligners.",
      features: [
        "Metal and ceramic braces available",
        "Invisible aligners (Clear Path)",
        "Regular monitoring and adjustments",
        "Treatment for all age groups"
      ],
      price: "₹25,000 - ₹80,000",
      duration: "12-24 months"
    },
    {
      id: "whitening",
      icon: <Sparkles className="w-12 h-12" />,
      title: "Teeth Whitening",
      description: "Professional teeth whitening for a brighter, more confident smile. Our advanced whitening system provides instant results.",
      features: [
        "In-clinic laser whitening",
        "Take-home whitening kits",
        "Instant visible results",
        "Safe and long-lasting"
      ],
      price: "₹8,000 - ₹15,000",
      duration: "1 session"
    },
    {
      id: "implants",
      icon: <Drill className="w-12 h-12" />,
      title: "Dental Implants",
      description: "Permanent solution for missing teeth. Our titanium implants look, feel, and function like natural teeth.",
      features: [
        "German/Korean implant systems",
        "3D planning and placement",
        "Lifetime durability",
        "Single tooth to full mouth restoration"
      ],
      price: "₹25,000 - ₹50,000 per tooth",
      duration: "3-6 months"
    },
    {
      id: "cleaning",
      icon: <HeartPulse className="w-12 h-12" />,
      title: "Teeth Cleaning & Scaling",
      description: "Professional deep cleaning to remove plaque, tartar, and stains. Essential for maintaining healthy gums and preventing dental diseases.",
      features: [
        "Ultrasonic scaling",
        "Polishing and fluoride treatment",
        "Gum disease prevention",
        "Fresh breath and clean feeling"
      ],
      price: "₹1,000 - ₹2,500",
      duration: "30-45 minutes"
    },
    {
      id: "preventive",
      icon: <ShieldCheck className="w-12 h-12" />,
      title: "Preventive Dentistry",
      description: "Regular check-ups and preventive care to keep your teeth healthy. Early detection can save you from major dental problems.",
      features: [
        "Comprehensive oral examination",
        "Digital X-rays and scans",
        "Cavity detection and filling",
        "Oral hygiene counseling"
      ],
      price: "₹500 - ₹2,000",
      duration: "30 minutes"
    },
  ];

  const additionalServices = [
    "Wisdom Tooth Extraction",
    "Dental Crowns & Bridges",
    "Dentures (Complete & Partial)",
    "Smile Makeover",
    "Pediatric Dentistry",
    "Gum Treatment (Periodontics)",
    "Oral Surgery",
    "TMJ Disorder Treatment"
  ];

  return (
    <div className="py-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 py-16 px-4 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Our Dental Services
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive dental care tailored to your needs. From routine check-ups to
            advanced procedures, we've got you covered.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="space-y-12">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`scroll-mt-20 grid md:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-6 shadow-lg">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl font-bold text-blue-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-700 mb-6">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-blue-200">
                    <div>
                      <div className="flex items-center gap-2 text-blue-600 mb-1">
                        <IndianRupee className="w-4 h-4" />
                        <span className="text-sm font-semibold">Price Range</span>
                      </div>
                      <div className="font-semibold text-blue-900">{service.price}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-blue-600 mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-semibold">Duration</span>
                      </div>
                      <div className="font-semibold text-blue-900">{service.duration}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <div className="bg-white p-8 rounded-2xl shadow-xl">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">
                    Why Choose This Treatment?
                  </h3>
                  <p className="text-gray-700 mb-6">
                    Our {service.title.toLowerCase()} service uses the latest technology and
                    techniques to ensure the best possible outcome for your dental health.
                  </p>
                  <Link to="/book-appointment">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Book Appointment for {service.title}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Additional Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a wide range of dental treatments to address all your oral health needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center"
              >
                <div className="font-semibold text-blue-900">{service}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance & Payment */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Flexible Payment Options
                </h2>
                <p className="text-blue-100 mb-6">
                  We accept all major insurance plans and offer flexible payment options to
                  make quality dental care accessible to everyone.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>All major insurance accepted</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>EMI options available</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Corporate tie-ups</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Special packages for families</span>
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                  <div className="text-5xl font-bold mb-2">20%</div>
                  <div className="text-xl mb-4">OFF on First Visit</div>
                  <Link to="/book-appointment">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center bg-blue-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Not Sure Which Treatment You Need?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Schedule a free consultation with our expert dentists. We'll examine your dental
            health and recommend the best treatment plan for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-appointment">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Book Free Consultation
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
