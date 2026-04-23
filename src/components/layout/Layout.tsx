"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Header from "./Header";
import { Phone, MapPin, Mail } from "lucide-react";

declare global {
  interface Window {
    Tawk_API?: any;
    Tawk_LoadStart?: Date;
  }
}

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const newsItems = [
    { id: "1", title: "Book your visa consultation appointment today - Expert guidance available", link: "/contact", badge: "Available" },
    { id: "2", title: "Schedule your free assessment call with our immigration consultants", link: "/contact", badge: "Book Now" },
    { id: "3", title: "Walk-in consultations available at our Kigali office - Visit us today!", link: "/contact", badge: "Open" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.Tawk_API) {
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_LoadStart = new Date();
      
      const s1 = document.createElement("script");
      const s0 = document.getElementsByTagName("script")[0];
      s1.async = true;
      s1.src = 'https://embed.tawk.to/6707887ceec6d0125df476cc/1i9qmq8ju';
      s1.charset = 'UTF-8';
      s1.setAttribute('crossorigin', '*');
      if (s0.parentNode) {
        s0.parentNode.insertBefore(s1, s0);
      }
    }
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f8f0' }}>
      <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>

      <Header scrolled={scrolled} isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />

      <section className="bg-white shadow-lg sticky-top" style={{ zIndex: 800, top: '80px', position: 'sticky' }}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between py-3 space-y-3 sm:space-y-0">
            <div className="flex items-center w-full sm:w-auto">
              <div className="flex items-center mr-4">
                <span className="bg-green-600 text-white px-3 py-2 rounded text-sm font-medium mr-3">📅 Book Appointments</span>
                <span className="text-gray-600 text-sm hidden md:inline">Available Daily - Expert Guidance</span>
              </div>
            </div>

            <div className="flex-1 w-full sm:w-auto overflow-hidden">
              <div className="animate-scroll flex whitespace-nowrap">
                {newsItems.map((item) => (
                  <span key={item.id} className="inline-flex items-center px-4">
                    <a href={item.link} className="text-blue-700 hover:underline font-medium">{item.title}</a>
                    <span className="ml-2 text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">{item.badge}</span>
                    <span className="mx-4 text-gray-400">•</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full sm:w-auto">
              <a href="/contact" className="inline-flex items-center justify-center px-6 py-3 font-bold rounded-lg transition-all hover:scale-105 text-white w-full sm:w-auto" style={{ backgroundColor: '#dd0000' }}>
                <span className="mr-2">📅</span>
                <span className="hidden sm:inline">Book Now</span>
                <span className="ml-1 hidden sm:inline">→</span>
              </a>
            </div>

            <div className="md:hidden">
              <a href="/contact" className="inline-flex items-center justify-center px-4 py-2 font-bold rounded-lg transition-all hover:scale-105 text-white text-sm" style={{ backgroundColor: '#dd0000' }}>
                <span className="mr-1">📅</span>
                <span>Book</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {children}
      </main>

      <footer style={{ backgroundColor: '#000000', color: '#ffffff' }}>
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image src="/logo.png" alt="Parrot Canada Visa Consultant" width={120} height={40} />
              </div>
              <p className="text-gray-300 mb-4">
                Your trusted partner for international education and visa services. We provide comprehensive guidance for students and professionals looking to study, work, or immigrate to Canada and other countries.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="transition-colors hover:scale-105 inline-block text-white hover:text-green-600">About Us</Link></li>
                <li><Link href="/services" className="transition-colors hover:scale-105 inline-block text-white hover:text-green-600">Services</Link></li>
                <li><Link href="/scholarship" className="transition-colors hover:scale-105 inline-block text-white hover:text-green-600">Scholarships</Link></li>
                <li><Link href="/partnership-universities" className="transition-colors hover:scale-105 inline-block text-white hover:text-green-600">Partner Universities</Link></li>
                <li><Link href="/e-learning" className="transition-colors hover:scale-105 inline-block text-white hover:text-green-600">E-Learning</Link></li>
                <li><Link href="/contact" className="transition-colors hover:scale-105 inline-block text-white hover:text-green-600">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Our Services</h3>
              <ul className="space-y-2">
                <li><Link href="/services/visa-application" className="text-gray-300 hover:text-white transition-colors">Visa Application</Link></li>
                <li><Link href="/services/study-abroad" className="text-gray-300 hover:text-white transition-colors">Study Abroad</Link></li>
                <li><Link href="/services/scholarship" className="text-gray-300 hover:text-white transition-colors">Scholarship Assistance</Link></li>
                <li><Link href="/services/test-preparation" className="text-gray-300 hover:text-white transition-colors">Test Preparation</Link></li>
                <li><Link href="/services/career-counseling" className="text-gray-300 hover:text-white transition-colors">Career Counseling</Link></li>
                <li><Link href="/services/settlement-services" className="text-gray-300 hover:text-white transition-colors">Settlement Services</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-gray-300">+1 (431) 302-0226</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-gray-300">infos@visaconsultantcanada.com</span>
                </div>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 mt-1" />
                  <span className="text-gray-300 text-sm">
                    Town Center Building (near Simba Supermarket),<br/>2nd Floor, Door: F2B-022C, Nyarugenge
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-300">&copy; 2024 Parrot Canada Visa Consultant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
