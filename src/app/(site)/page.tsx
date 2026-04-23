"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  Play, 
  Star, 
  CheckCircle, 
  Globe, 
  Users, 
  Award,
  BookOpen,
  Plane,
  GraduationCap,
  Building,
  Heart,
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// Gallery slider data
const galleryImages = [
  {
    id: 1,
    url: "/assets/landing/gallery/students1.jpg",
    title: "Students Success Stories",
    description: "Our students achieving their dreams abroad"
  },
  {
    id: 2,
    url: "/assets/landing/gallery/campus1.jpg", 
    title: "University Partnerships",
    description: "Partner universities around the world"
  },
  {
    id: 3,
    url: "/assets/landing/gallery/consultation1.jpg",
    title: "Expert Consultations",
    description: "Professional visa guidance sessions"
  },
  {
    id: 4,
    url: "/assets/landing/gallery/graduation1.jpg",
    title: "Graduation Success",
    description: "Celebrating student achievements"
  },
  {
    id: 5,
    url: "/assets/landing/gallery/workshop1.jpg",
    title: "Workshop Events",
    description: "Educational workshops and seminars"
  }
];

// Countries data
const countries = [
  { name: "Canada", flag: "🇨🇦", description: "Study in top Canadian universities", route: "/study/canada", popular: true },
  { name: "USA", flag: "🇺🇸", description: "American dream education", route: "/study/usa", popular: true },
  { name: "Germany", flag: "🇩🇪", description: "Free education in Germany", route: "/study/germany" },
  { name: "Turkey", flag: "🇹🇷", description: "Affordable Turkish education", route: "/study/turkey" },
  { name: "Ireland", flag: "🇮🇪", description: "Irish education excellence", route: "/study/ireland" },
  { name: "Netherlands", flag: "🇳🇱", description: "Innovation hub of Europe", route: "/study/netherlands" },
  { name: "Poland", flag: "🇵🇱", description: "Growing education destination", route: "/study/poland" },
  { name: "Australia", flag: "🇦🇺", description: "Quality down under education", route: "/study/australia" }
];

// Services data
const services = [
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Student Visa",
    description: "Complete assistance with student visa applications for all countries",
    features: ["Document preparation", "Application filing", "Interview preparation", "Status tracking"]
  },
  {
    icon: <Plane className="w-8 h-8" />,
    title: "Study Abroad",
    description: "Comprehensive guidance for international education",
    features: ["University selection", "Application assistance", "Scholarship guidance", "Pre-departure briefing"]
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Scholarships",
    description: "Help with scholarship applications and funding opportunities",
    features: ["Scholarship search", "Application guidance", "Essay writing", "Follow-up support"]
  },
  {
    icon: <Building className="w-8 h-8" />,
    title: "Immigration",
    description: "Expert advice on permanent residency pathways",
    features: ["PR applications", "Work permits", "Family sponsorship", "Citizenship guidance"]
  }
];

// Testimonials data
const testimonials = [
  {
    id: 1,
    name: "Sarah Kagame",
    country: "Rwanda",
    university: "University of Toronto",
    message: "Parrot Canada made my dream of studying in Canada a reality. Their guidance was invaluable throughout the visa process.",
    rating: 5,
    image: "/assets/landing/testimonials/sarah.jpg"
  },
  {
    id: 2,
    name: "James Mwangi",
    country: "Kenya", 
    university: "McGill University",
    message: "Professional and reliable service. They helped me secure admission and scholarship at my dream university.",
    rating: 5,
    image: "/assets/landing/testimonials/james.jpg"
  },
  {
    id: 3,
    name: "Amina Diallo",
    country: "Ghana",
    university: "University of British Columbia",
    message: "Excellent support from application to arrival. I couldn't have done it without their expertise.",
    rating: 5,
    image: "/assets/landing/testimonials/amina.jpg"
  },
  {
    id: 4,
    name: "David Chen",
    country: "Nigeria",
    university: "Franklin University",
    message: "Great guidance for my scholarship application. Thank you Parrot for making it possible!",
    rating: 5,
    image: "/assets/landing/testimonials/david.jpg"
  }
];

// University partners data
const partners = [
  { name: "University of Toronto", logo: "/assets/partners/uoft.png", country: "Canada" },
  { name: "McGill University", logo: "/assets/partners/mcgill.png", country: "Canada" },
  { name: "University of British Columbia", logo: "/assets/partners/ubc.png", country: "Canada" },
  { name: "Franklin University", logo: "/assets/partners/franklin.png", country: "USA" },
  { name: "Technical University of Munich", logo: "/assets/partners/tum.png", country: "Germany" },
  { name: "University of Amsterdam", logo: "/assets/partners/uva.png", country: "Netherlands" }
];

// Stats data
const stats = [
  { number: "5000+", label: "Students Helped", icon: <Users className="w-6 h-6" /> },
  { number: "50+", label: "Partner Universities", icon: <Building className="w-6 h-6" /> },
  { number: "15+", label: "Countries", icon: <Globe className="w-6 h-6" /> },
  { number: "98%", label: "Success Rate", icon: <Award className="w-6 h-6" /> }
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Auto-play gallery
  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-700 to-green-900"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
        </div>

        <div className="relative container mx-auto px-4 z-10">
          <div className="text-center max-w-5xl mx-auto">
            <div className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Your Gateway to
                <span className="block text-yellow-400">Global Education</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
                Parrot Canada Visa Consultant - Your trusted partner for international education, 
                visa services, and study abroad opportunities worldwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Link
                href="/contact"
                className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 border-2 border-yellow-400 text-yellow-400 font-bold rounded-lg hover:bg-yellow-400 hover:text-green-900 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Our Services
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-all duration-300">
                  <div className="flex items-center justify-center mb-2 text-yellow-400">
                    {stat.icon}
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-white">{stat.number}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Gallery Slider Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Success <span className="text-green-600">Gallery</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our journey of helping students achieve their dreams abroad
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Main Slider */}
            <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              {galleryImages.map((image, index) => (
                <div
                  key={image.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={image.url}
                      alt={image.title}
                      fill
                      className="object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://picsum.photos/seed/${image.title}/800/500.jpg`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <h3 className="text-3xl font-bold mb-2">{image.title}</h3>
                      <p className="text-lg">{image.description}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Slider Controls */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Play/Pause Button */}
              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-all duration-300"
              >
                <Play className={`w-4 h-4 ${isAutoPlay ? 'hidden' : 'block'}`} />
                <div className={`w-4 h-4 flex flex-col justify-center items-center ${!isAutoPlay ? 'hidden' : 'block'}`}>
                  <div className="w-1 h-3 bg-white mr-1"></div>
                  <div className="w-1 h-3 bg-white"></div>
                </div>
              </button>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex gap-2 mt-6 justify-center">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-green-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Study Destinations Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Popular Study <span className="text-green-600">Destinations</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our wide range of study destinations worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {countries.map((country, index) => (
              <div
                key={country.name}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden cursor-pointer"
              >
                <div className="relative h-48 bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                  <span className="text-6xl">{country.flag}</span>
                  {country.popular && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      POPULAR
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{country.name}</h3>
                  <p className="text-gray-600 mb-4">{country.description}</p>
                  <Link
                    href={country.route}
                    className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-green-600">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive services to support your international education journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-green-500 hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Student <span className="text-green-600">Testimonials</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from our successful students around the world
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 p-6"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-sm leading-relaxed">
                  "{testimonial.message}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.country}</p>
                    <p className="text-xs text-green-600">{testimonial.university}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* University Partners Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our University <span className="text-green-600">Partners</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We partner with prestigious universities worldwide
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="bg-gray-50 rounded-lg p-6 hover:bg-green-50 transition-all duration-300 hover:scale-105 flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-3 mx-auto shadow-sm">
                    <Building className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">{partner.name}</p>
                  <p className="text-xs text-gray-500">{partner.country}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/partnership-universities"
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              View All Partners
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Join thousands of students who have successfully studied abroad with our help
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Contact Us</span>
              </Link>
              <Link
                href="/apply"
                className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-green-700 transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <GraduationCap className="w-5 h-5" />
                <span>Apply Now</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Quick Info */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
              <p className="text-gray-300">+1 (431) 302-0226</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-300">infos@visaconsultantcanada.com</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Office</h3>
              <p className="text-gray-300">Town Center Building, Kigali, Rwanda</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
