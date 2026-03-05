import Slider from "react-slick";
import { Star, Quote } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export function TestimonialsPage() {
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      location: "Koregaon Park, Pune",
      rating: 5,
      image: "PS",
      text: "Best dental clinic in Pune! Dr. Mehta is very professional and caring. Got my root canal done without any pain. The clinic is very clean and the staff is extremely friendly. Highly recommend!",
      service: "Root Canal Treatment"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      location: "Viman Nagar, Pune",
      rating: 5,
      image: "RK",
      text: "Excellent service and modern equipment. The staff is friendly and the clinic is very clean. Dr. Mehta explained everything clearly before starting my dental implant procedure. Very satisfied with the results!",
      service: "Dental Implants"
    },
    {
      id: 3,
      name: "Sneha Patil",
      location: "Kothrud, Pune",
      rating: 5,
      image: "SP",
      text: "Very happy with my teeth whitening results. The procedure was quick and painless. I can see a significant difference in just one session. Thank you Smile Dental Clinic!",
      service: "Teeth Whitening"
    },
    {
      id: 4,
      name: "Amit Deshmukh",
      location: "Hadapsar, Pune",
      rating: 5,
      image: "AD",
      text: "I was very nervous about getting braces, but Dr. Mehta made the whole process comfortable. The clinic has a great atmosphere and the results are amazing. My confidence has improved so much!",
      service: "Dental Braces"
    },
    {
      id: 5,
      name: "Kavita Joshi",
      location: "Aundh, Pune",
      rating: 5,
      image: "KJ",
      text: "Professional and caring dental care. I've been coming here for 3 years for regular check-ups and cleaning. The team is wonderful and always takes time to answer all my questions.",
      service: "Preventive Care"
    },
    {
      id: 6,
      name: "Sanjay Rao",
      location: "Camp, Pune",
      rating: 5,
      image: "SR",
      text: "Exceptional emergency care! I had severe tooth pain at night and they attended to me immediately. The treatment was effective and I felt relief instantly. Thank you for the 24/7 service!",
      service: "Emergency Care"
    },
    {
      id: 7,
      name: "Pooja Kulkarni",
      location: "Baner, Pune",
      rating: 5,
      image: "PK",
      text: "Best experience ever! The clinic is equipped with latest technology. Dr. Mehta is very skilled and gentle. My entire family now visits Smile Dental Clinic. Highly recommended!",
      service: "General Dentistry"
    },
    {
      id: 8,
      name: "Vikram Singh",
      location: "Wakad, Pune",
      rating: 5,
      image: "VS",
      text: "Great dental clinic with affordable prices. Got my wisdom tooth extracted without any complications. The post-treatment care instructions were very clear. Very professional service!",
      service: "Tooth Extraction"
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  const stats = [
    { value: "10,000+", label: "Happy Patients" },
    { value: "4.9/5", label: "Average Rating" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "15+", label: "Years of Service" },
  ];

  return (
    <div className="py-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 py-16 px-4 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Patient Testimonials
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear what our satisfied patients have to say
            about their experience at Smile Dental Clinic
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 text-center mb-4">
            What Our Patients Say
          </h2>
        </div>

        <Slider {...sliderSettings} className="testimonials-slider">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="px-3">
              <div className="bg-white rounded-xl shadow-lg p-6 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.image}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-blue-900 text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                  </div>
                </div>

                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="mb-4">
                  <Quote className="w-8 h-8 text-blue-200 mb-2" />
                  <p className="text-gray-700 italic">{testimonial.text}</p>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm text-blue-600 font-semibold">
                    Service: {testimonial.service}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* All Testimonials Grid */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            All Reviews
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-blue-900">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">{testimonial.location}</div>
                </div>
              </div>

              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 text-sm mb-3">{testimonial.text}</p>

              <div className="text-xs text-blue-600 font-semibold bg-blue-50 px-3 py-1 rounded-full inline-block">
                {testimonial.service}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Google Reviews CTA */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            Had a Great Experience?
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Share your experience with us and help others discover quality dental care.
            Your feedback helps us improve and serve you better!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Write a Review on Google
            </button>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-400 transition-colors">
              Share on Facebook
            </button>
          </div>
        </div>
      </section>

      {/* Custom Styles for Slider */}
      <style>{`
        .testimonials-slider .slick-dots {
          bottom: -40px;
        }
        .testimonials-slider .slick-dots li button:before {
          font-size: 12px;
          color: #2563eb;
        }
        .testimonials-slider .slick-dots li.slick-active button:before {
          color: #2563eb;
        }
        .testimonials-slider .slick-prev,
        .testimonials-slider .slick-next {
          width: 40px;
          height: 40px;
          z-index: 10;
        }
        .testimonials-slider .slick-prev {
          left: -50px;
        }
        .testimonials-slider .slick-next {
          right: -50px;
        }
        .testimonials-slider .slick-prev:before,
        .testimonials-slider .slick-next:before {
          font-size: 40px;
          color: #2563eb;
        }
        @media (max-width: 768px) {
          .testimonials-slider .slick-prev {
            left: -25px;
          }
          .testimonials-slider .slick-next {
            right: -25px;
          }
        }
      `}</style>
    </div>
  );
}
