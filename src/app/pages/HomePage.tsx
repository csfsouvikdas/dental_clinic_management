import { useState, useEffect } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/button";
import { 
  ArrowRight, 
  Award, 
  Users, 
  Clock, 
  Star,
  Phone,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Smile,
  Sparkles,
  Drill,
  HeartPulse,
  ShieldCheck
} from "lucide-react";
import { SEO } from "../components/SEO";

const HERO_IMAGES = [
  "dist/assets/hero-1.jpg",
  "dist/assets/hero-2.png",
  "dist/assets/hero-3.jpg",
  "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=2000"
];

export function HomePage() {
  const [[page, direction], setPage] = useState([0, 0]);

  const slideIndex = (page % HERO_IMAGES.length + HERO_IMAGES.length) % HERO_IMAGES.length;
  const prevIndex = ((slideIndex - 1) + HERO_IMAGES.length) % HERO_IMAGES.length;
  const nextIndex = (slideIndex + 1) % HERO_IMAGES.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 5000);
    return () => clearInterval(timer);
  }, [page]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 1.1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    })
  };

  const services = [
    { image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800", title: "Root Canal Treatment", description: "Painless therapy with advanced rotary technology.", link: "/services#root-canal" },
    { image: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&q=80&w=800", title: "Dental Braces", description: "Modern aligners and braces for a perfect smile.", link: "/services#braces" },
    { image: "https://images.unsplash.com/photo-1609839560245-1c5dd38eb66e?auto=format&fit=crop&q=80&w=800", title: "Teeth Whitening", description: "Laser whitening for instant, brilliant results.", link: "/services#whitening" },
    { image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800", title: "Dental Implants", description: "Lifelong replacement for missing teeth.", link: "/services#implants" },
    { image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800", title: "Teeth Cleaning", description: "Ultrasonic scaling and deep polishing.", link: "/services#cleaning" },
    { image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800", title: "Preventive Care", description: "Regular check-ups to maintain oral health.", link: "/services#preventive" },
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: "10,000+", label: "Happy Patients", color: "text-blue-500" },
    { icon: <Award className="w-8 h-8" />, value: "15+", label: "Years Experience", color: "text-amber-500" },
    { icon: <Clock className="w-8 h-8" />, value: "24/7", label: "Emergency Care", color: "text-emerald-500" },
    { icon: <Star className="w-8 h-8" />, value: "4.9", label: "Average Rating", color: "text-rose-500" },
  ];

  return (
    <div className="bg-white overflow-hidden">
      <SEO 
        title="Best Dentist in Pune | Smile Dental Clinic"
        description="Leading dental clinic in Pune offering root canal, braces, and implants."
      />

      {/* --- PREMIUM SLIDING HERO --- */}
      <section className="relative pt-8 pb-12">
        <div className="flex items-center justify-center gap-4 px-4 h-[400px] md:h-[500px] lg:h-[550px]">
          
          {/* Peeking Left Image */}
          <div className="hidden lg:block w-16 h-[85%] rounded-2xl overflow-hidden opacity-40 blur-[2px]">
            <img src={HERO_IMAGES[prevIndex]} className="w-full h-full object-cover" alt="prev" />
          </div>

          {/* Main Content Container */}
          <div className="relative flex-1 max-w-[1550px] h-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-900">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="absolute inset-0"
              >
                <img
                  src={HERO_IMAGES[slideIndex]}
                  alt="Clinic"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Glassmorphism Content Box */}
            <div className="absolute inset-0 z-20 flex items-center px-8 md:px-20">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-[2rem] max-w-xl text-white shadow-2xl"
              >
                <h2 className="text-blue-300 font-bold tracking-widest uppercase mb-3 text-xs md:text-sm">
                  Most Trusted Dental Care
                </h2>
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
                  UPTO <span className="text-blue-400">30% OFF</span> on <br />
                  <span className="text-white font-light italic">1st Appointment</span>
                </h1>
                <p className="text-gray-200 mb-8 hidden md:block text-lg">
                  World-class dental treatments with pain-free technology. 
                  Book your slot at Koregaon Park today.
                </p>
                <div className="flex items-center gap-6">
                  <Link to="/book-appointment">
                    <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-100 px-8 rounded-full font-bold h-14 shadow-lg">
                      Book Now
                    </Button>
                  </Link>
                  <div className="hidden sm:block">
                    <p className="text-[10px] uppercase opacity-60">Call Doctor</p>
                    <p className="font-bold">+91 98765 43210</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Manual Navigation */}
            <button className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full text-white" onClick={() => paginate(-1)}>
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-sm p-3 rounded-full text-white" onClick={() => paginate(1)}>
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Peeking Right Image */}
          <div className="hidden lg:block w-16 h-[85%] rounded-2xl overflow-hidden opacity-40 blur-[2px]">
            <img src={HERO_IMAGES[nextIndex]} className="w-full h-full object-cover" alt="next" />
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setPage([idx, idx > slideIndex ? 1 : -1])}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                slideIndex === idx ? "w-10 bg-blue-600" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </section>

      {/* --- VIBRANT STATS --- */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div 
              whileHover={{ y: -5 }}
              key={index} 
              className="text-center group"
            >
              <div className={`flex justify-center mb-4 ${stat.color} transition-transform duration-500 group-hover:rotate-[360deg]`}>
                {stat.icon}
              </div>
              <div className="text-4xl font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-slate-400 text-xs font-black uppercase tracking-[0.2em]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- TREATMENT SECTION (LOCAL ASSET IMAGES) --- */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center mb-20">
          <h2 className="text-5xl font-black text-slate-900 mb-6">Our Treatments</h2>
          <div className="w-24 h-2 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 group overflow-hidden flex flex-col">
              <div className="h-64 w-full overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-10 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-slate-500 mb-8 leading-relaxed">{service.description}</p>
                </div>
                <Link to={service.link} className="text-cyan-600 font-black inline-flex items-center tracking-wider hover:gap-3 transition-all">
                  VIEW DETAILS <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">Your Elite Smile <br/><span className="text-cyan-400 italic">Starts Here</span></h2>
          <Link to="/book-appointment">
            <Button size="lg" className="bg-white text-slate-950 hover:bg-cyan-400 px-16 h-20 text-xl rounded-full font-black shadow-2xl transition-all">
              SECURE YOUR APPOINTMENT
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}


