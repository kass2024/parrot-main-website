"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { 
  Home, 
  Info, 
  Wrench,
  CreditCard, 
  Plane, 
  GraduationCap, 
  Building, 
  Book, 
  Mail,
  Menu,
  X,
  ChevronDown
} from "lucide-react";

interface HeaderProps {
  scrolled?: boolean;
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen?: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ scrolled = false, isMobileMenuOpen = false, setIsMobileMenuOpen }) => {
  const [internalIsMobileMenuOpen, setInternalIsMobileMenuOpen] = useState(false);
  const [isPayOpen, setIsPayOpen] = useState(false);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const pathname = usePathname();

  const mobileMenuOpen = isMobileMenuOpen !== undefined ? isMobileMenuOpen : internalIsMobileMenuOpen;
  const setMobileMenuOpen = setIsMobileMenuOpen || setInternalIsMobileMenuOpen;

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const isActive = (path: string) => pathname === path;

  // Fix hover instability with proper timeout management
  let payTimeout: NodeJS.Timeout;
  let applyTimeout: NodeJS.Timeout;

  const handlePayMouseEnter = () => {
    clearTimeout(payTimeout);
    setIsPayOpen(true);
  };

  const handlePayMouseLeave = () => {
    payTimeout = setTimeout(() => {
      setIsPayOpen(false);
    }, 150);
  };

  const handleApplyMouseEnter = () => {
    clearTimeout(applyTimeout);
    setIsApplyOpen(true);
  };

  const handleApplyMouseLeave = () => {
    applyTimeout = setTimeout(() => {
      setIsApplyOpen(false);
    }, 150);
  };

  return (
    <header className={`sticky top-0 transition-all shadow-lg ${scrolled ? 'shadow-2xl' : 'shadow-lg'}`} style={{ backgroundColor: '#1a3d1a', zIndex: 99999, transform: 'translateZ(0)' }}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Image 
                src="/logo.png" 
                alt="Parrot Canada Visa Consultant" 
                width={160}
                height={55}
                className="h-12 w-auto transition-transform hover:scale-105"
                style={{objectFit: 'contain'}}
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/" className={`flex items-center space-x-2 font-semibold text-base transition-all duration-300 hover:scale-105 ${isActive("/") ? "text-yellow-300" : "text-white hover:text-yellow-300"}`}>
              <Home className="w-5 h-5" />
              <span>Home</span>
            </Link>
            
            <Link href="/about" className={`flex items-center space-x-2 font-semibold text-base transition-all duration-300 hover:scale-105 ${isActive("/about") ? "text-yellow-300" : "text-white hover:text-yellow-300"}`}>
              <Info className="w-5 h-5" />
              <span>About</span>
            </Link>

            <Link href="/services" className={`flex items-center space-x-2 font-semibold text-base transition-all duration-300 hover:scale-105 ${isActive("/services") ? "text-yellow-300" : "text-white hover:text-yellow-300"}`}>
              <Wrench className="w-5 h-5" />
              <span>Services</span>
            </Link>

            {/* Pay Here Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={handlePayMouseEnter}
                onMouseLeave={handlePayMouseLeave}
                className="flex items-center space-x-2 text-white font-semibold text-base hover:text-yellow-300 transition-all duration-300 hover:scale-105"
              >
                <CreditCard className="w-5 h-5" />
                <span>Pay Here</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {isPayOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-2xl py-2 border-2"
                  style={{borderColor: '#49772a', zIndex: 10000}}
                  onMouseEnter={handlePayMouseEnter}
                  onMouseLeave={handlePayMouseLeave}
                >
                  <a href="https://payment.visaconsultantcanada.com/payment.php" target="_blank" rel="noopener noreferrer" className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors">
                    Pay Using Visa Card
                  </a>
                  <a href="https://mis.visaconsultantcanada.com/payments/checkout.php" target="_blank" rel="noopener noreferrer" className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors">
                    Pay Using Mobile Money
                  </a>
                </div>
              )}
            </div>

            <Link href="/scholarship" className={`flex items-center space-x-2 font-semibold text-base transition-all duration-300 hover:scale-105 ${isActive("/scholarship") ? "text-yellow-300" : "text-white hover:text-yellow-300"}`}>
              <Plane className="w-5 h-5" />
              <span>Scholarship</span>
            </Link>

            <Link href="/partnership-universities" className={`flex items-center space-x-2 font-semibold text-base transition-all duration-300 hover:scale-105 ${isActive("/partnership-universities") ? "text-yellow-300" : "text-white hover:text-yellow-300"}`}>
              <Building className="w-5 h-5" />
              <span>Universities</span>
            </Link>

            <Link href="/e-learning" className={`flex items-center space-x-2 font-semibold text-base transition-all duration-300 hover:scale-105 ${isActive("/e-learning") ? "text-yellow-300" : "text-white hover:text-yellow-300"}`}>
              <Book className="w-5 h-5" />
              <span>E-Learning</span>
            </Link>

            {/* Apply Now Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={handleApplyMouseEnter}
                onMouseLeave={handleApplyMouseLeave}
                className="flex items-center space-x-2 text-white font-semibold text-base hover:text-yellow-300 transition-all duration-300 hover:scale-105"
              >
                <GraduationCap className="w-5 h-5" />
                <span>Apply Now</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {isApplyOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-2xl py-2 border-2"
                  style={{borderColor: '#49772a', zIndex: 10000}}
                  onMouseEnter={handleApplyMouseEnter}
                  onMouseLeave={handleApplyMouseLeave}
                >
                  <a 
                    href="https://mis.visaconsultantcanada.com/?card=admissions" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors"
                  >
                    Apply for Admission
                  </a>
                  <a 
                    href="https://mis.visaconsultantcanada.com/?card=scholarships" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors"
                  >
                    Apply for Loan
                  </a>
                  <a 
                    href="https://mis.visaconsultantcanada.com/?card=visa" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors"
                  >
                    Apply for Visa
                  </a>
                  <a 
                    href="https://mis.visaconsultantcanada.com/?card=jobs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors"
                  >
                    Apply for Job
                  </a>
                  <a 
                    href="https://mis.visaconsultantcanada.com/?card=credit" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors"
                  >
                    Apply for Credit Transfer
                  </a>
                  <a 
                    href="https://mis.visaconsultantcanada.com/?card=medical" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors"
                  >
                    Apply for Canada Medical Exams
                  </a>
                  <a 
                    href="https://mis.visaconsultantcanada.com/?card=i20" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-100 transition-colors"
                  >
                    Apply for I 20
                  </a>
                </div>
              )}
            </div>

            <Link href="/contact" className="flex items-center space-x-2 text-white font-semibold text-base hover:text-yellow-300 transition-all duration-300 hover:scale-105">
              <Mail className="w-5 h-5" />
              <span>Contact</span>
            </Link>
          </nav>

          {/* Login Button */}
          <div className="hidden lg:block">
            <Button 
              variant="outline" 
              asChild 
              className="border-2 text-white font-bold hover:bg-white hover:text-green-800 transition-all duration-300 hover:scale-105"
              style={{borderColor: '#ffffff'}}
            >
              <Link href="/admin/login">Login</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-3 rounded-lg text-white hover:bg-white/20 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-white/20">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="flex items-center space-x-3 text-white font-semibold text-lg hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link href="/about" className="flex items-center space-x-3 text-white font-semibold text-lg hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                <Info className="w-5 h-5" />
                <span>About</span>
              </Link>
              <Link href="/services" className="flex items-center space-x-3 text-white font-semibold text-lg hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                <Wrench className="w-5 h-5" />
                <span>Services</span>
              </Link>
              <Link href="/scholarship" className="flex items-center space-x-3 text-white font-semibold text-lg hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                <Plane className="w-5 h-5" />
                <span>Scholarship</span>
              </Link>
              <Link href="/partnership-universities" className="flex items-center space-x-3 text-white font-semibold text-lg hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                <Building className="w-5 h-5" />
                <span>Universities</span>
              </Link>
              <Link href="/e-learning" className="flex items-center space-x-3 text-white font-semibold text-lg hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                <Book className="w-5 h-5" />
                <span>E-Learning</span>
              </Link>
              <Link href="/contact" className="flex items-center space-x-3 text-white font-semibold text-lg hover:text-yellow-300 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                <Mail className="w-5 h-5" />
                <span>Contact</span>
              </Link>
              <Button 
                variant="outline" 
                asChild 
                className="w-full border-2 text-white font-bold hover:bg-white hover:text-green-800 transition-all duration-300"
                style={{borderColor: '#ffffff'}}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Link href="/admin/login">Login</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
