"use client";

export default function ServicesPage() {
  const services = [
    {
      title: "Visa Application",
      description: "We help you to apply for your visa to immigrate to Canada with expert guidance and support throughout the entire process.",
      icon: "🛂",
      features: ["Expert consultation", "Document preparation", "Application submission", "Follow-up support"]
    },
    {
      title: "Housing Guidance",
      description: "We provide advice and guidance in looking for apartment address, getting out your temporary residence (shelter) and renting your own place.",
      icon: "🏠",
      features: ["Apartment search", "Temporary housing", "Rental assistance", "Location guidance"]
    },
    {
      title: "Permanent Residence & Citizenship",
      description: "We provide advice and guidance in applying for your PERMANENT RESIDENCE and later your CANADIAN CITIZENSHIP.",
      icon: "🇨🇦",
      features: ["PR application", "Citizenship guidance", "Document review", "Process tracking"]
    }
  ];

  const paymentSchedule = [
    {
      phase: "First Payment",
      amount: "1,000 CAD",
      timing: "Immediately after requesting our consulting services and signing contract",
      icon: "💰",
      status: "Due at signing"
    },
    {
      phase: "Second Payment", 
      amount: "500 CAD",
      timing: "Immediately when we start visa application in Canadian Portal",
      icon: "💰",
      status: "Due at application start"
    }
  ];

  const studyVisaDocuments = [
    "Photo passport (Embassy Profile)",
    "Passport which is valid",
    "Birth Certificate",
    "Admission letter or Acceptance letter from school",
    "Marriage or Single certificate",
    "Proof of sufficient funds to cover tuition fees and living fees",
    "Application fees 150$ CAD + 85$ CAD Biometric Datas"
  ];

  const visitVisaDocuments = [
    "Photo passport (Embassy Profile)",
    "Passport which is valid", 
    "Birth Certificate",
    "Marriage or Single Certificate",
    "Air ticket reservation & Hotel Reservation proof",
    "Conference Invitation letter of 600$",
    "Proof of sufficient funds to cover your stay and living fees",
    "Application fees 100$ CAD + 85$ CAD Biometric Datas"
  ];

  const requirements = [
    {
      type: "Study Visa",
      amount: "80,000 CAD",
      description: "Most recent bank statements (last 3 months) showing required funds for tuition and living expenses",
      mandatory: true,
      icon: "🎓"
    },
    {
      type: "Visit Visa", 
      amount: "12,000 CAD",
      description: "Most recent bank statements (last 3 months) showing required funds for visit duration",
      mandatory: true,
      icon: "✈️"
    },
    {
      type: "Education",
      amount: "High School Diploma",
      description: "School transcripts for the last 3 years with certified translations if needed",
      mandatory: true,
      icon: "📚"
    },
    {
      type: "Optional Documents",
      amount: "Various",
      description: "Resume/CV, Proof of financial assets (residential house, commercial house, land, forest, car, etc)",
      mandatory: false,
      icon: "📄"
    }
  ];

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f9f9f9'}}>
      {/* Hero Section */}
      <div className="relative bg-black" style={{height: '35vh'}}>
        <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{backgroundColor: '#dd0000'}}>
              <span className="text-white text-4xl">🇨🇦</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              PARROT CANADA VISA CONSULTING COMPANY (PCVCC) - Complete Immigration Solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 font-bold rounded-lg transition-all hover:scale-105 inline-block"
                style={{backgroundColor: '#dd0000', color: '#ffffff'}}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#bb0000'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dd0000'}
              >
                Get Started
              </a>
              <a
                href="#services"
                className="px-8 py-4 font-bold rounded-lg transition-all hover:scale-105 inline-block border-2"
                style={{borderColor: '#49772a', color: '#49772a'}}
                onMouseEnter={(e) => {e.currentTarget.style.backgroundColor = '#49772a'; e.currentTarget.style.color = '#ffffff';}}
                onMouseLeave={(e) => {e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#49772a';}}
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Contact Information */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{color: '#000000'}}>Get In Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all group-hover:scale-110" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">📧</span>
              </div>
              <h3 className="font-bold mb-2 text-lg">Email</h3>
              <a href="mailto:infos@visaconsultantcanada.com" className="text-blue-600 hover:text-blue-800 transition-colors">
                infos@visaconsultantcanada.com
              </a>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all group-hover:scale-110" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">💬</span>
              </div>
              <h3 className="font-bold mb-2 text-lg">WhatsApp</h3>
              <a href="tel:+13026328709" className="text-blue-600 hover:text-blue-800 transition-colors">
                +1 (302) 632-8709
              </a>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all group-hover:scale-110" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">🏢</span>
              </div>
              <h3 className="font-bold mb-2 text-lg">Company</h3>
              <span className="text-gray-700">PARROT CANADA VISA CONSULTING</span>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div id="services" className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{color: '#000000'}}>Our Premium Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive immigration solutions tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 hover:border-red-600" style={{borderColor: '#e5e5e5'}}>
                <div className="p-8">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto transition-all group-hover:scale-110" style={{backgroundColor: '#dd0000'}}>
                    <span className="text-white text-3xl">{service.icon}</span>
                  </div>
                  <h3 className="font-bold text-xl mb-4 text-center">{service.title}</h3>
                  <p className="text-gray-600 mb-6 text-center leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <span className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: '#49772a'}}></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{color: '#000000'}}>Transparent Pricing</h2>
            <p className="text-xl text-gray-600">No hidden fees - clear payment structure</p>
          </div>
          
          <div className="text-center mb-12">
            <div className="inline-block">
              <div className="text-6xl font-bold mb-2" style={{color: '#49772a'}}>$1,500</div>
              <div className="text-xl text-gray-600">CANADIAN DOLLARS</div>
              <div className="mt-4 px-4 py-2 rounded-full inline-block" style={{backgroundColor: '#dd0000', color: '#ffffff'}}>
                Total Service Fee
              </div>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold mb-8 text-center" style={{color: '#000000'}}>Payment Schedule</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {paymentSchedule.map((payment, index) => (
              <div key={index} className="relative bg-gray-50 rounded-xl p-6 border-2 hover:shadow-lg transition-all" style={{borderColor: '#e5e5e5'}}>
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium" style={{backgroundColor: '#49772a', color: '#ffffff'}}>
                  {payment.status}
                </div>
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-4">{payment.icon}</span>
                  <h4 className="font-bold text-xl">{payment.phase}</h4>
                </div>
                <div className="mb-3">
                  <span className="text-2xl font-bold" style={{color: '#dd0000'}}>{payment.amount}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{payment.timing}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{color: '#000000'}}>Processing Timeline</h2>
            <p className="text-xl text-gray-600">From application to decision</p>
          </div>
          <div className="text-center">
            <div className="inline-block px-8 py-6 rounded-2xl bg-gradient-to-r" style={{background: 'linear-gradient(135deg, #49772a 0%, #5a8a3a 100%)', color: '#ffffff'}}>
              <div className="text-5xl font-bold mb-2">1-12</div>
              <div className="text-xl">Months</div>
            </div>
            <p className="mt-6 text-lg text-gray-700 max-w-2xl mx-auto">
              From DAY 1 of signing contract with us to the time of your Visa issuance/Refusal. 
              Processing times may vary based on individual circumstances and immigration office workload.
            </p>
          </div>
        </div>

        {/* Requirements Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{color: '#000000'}}>Requirements & Documentation</h2>
            <p className="text-xl text-gray-600">Everything you need to prepare</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {requirements.map((req, index) => (
              <div key={index} className="group bg-gray-50 rounded-xl p-6 border-2 hover:shadow-lg transition-all" style={{borderColor: req.mandatory ? '#dd0000' : '#49772a'}}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{req.icon}</span>
                    <h3 className="font-bold text-lg">{req.type}</h3>
                  </div>
                  {req.mandatory && (
                    <span className="px-3 py-1 rounded-full text-sm font-medium transition-all group-hover:scale-105" style={{backgroundColor: '#dd0000', color: '#ffffff'}}>
                      Required
                    </span>
                  )}
                </div>
                <div className="mb-3">
                  <span className="text-xl font-bold" style={{color: '#49772a'}}>{req.amount}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{req.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Documents Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{color: '#000000'}}>Document Checklists</h2>
            <p className="text-xl text-gray-600">Complete documentation requirements</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{backgroundColor: '#dd0000'}}>
                  <span className="text-white text-xl">🎓</span>
                </div>
                <h3 className="text-xl font-bold">Study Visa Documents</h3>
              </div>
              <ul className="space-y-3">
                {studyVisaDocuments.map((doc, index) => (
                  <li key={index} className="flex items-start group">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0" style={{backgroundColor: '#49772a'}}>
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4" style={{backgroundColor: '#dd0000'}}>
                  <span className="text-white text-xl">✈️</span>
                </div>
                <h3 className="text-xl font-bold">Visit Visa Documents</h3>
              </div>
              <ul className="space-y-3">
                {visitVisaDocuments.map((doc, index) => (
                  <li key={index} className="flex items-start group">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0" style={{backgroundColor: '#49772a'}}>
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r rounded-2xl shadow-xl p-12 text-center" style={{background: 'linear-gradient(135deg, #000000 0%, #333333 100%)'}}>
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Start Your Canadian Journey?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our expert team is here to guide you through every step of the immigration process. 
            Contact us today for a personalized consultation.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <div className="text-2xl mb-2">📧</div>
              <div className="font-bold text-white mb-1">Email Us</div>
              <a href="mailto:infos@visaconsultantcanada.com" className="text-white/80 hover:text-white transition-colors">
                infos@visaconsultantcanada.com
              </a>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <div className="text-2xl mb-2">💬</div>
              <div className="font-bold text-white mb-1">WhatsApp</div>
              <a href="tel:+13026328709" className="text-white/80 hover:text-white transition-colors">
                +1 (302) 632-8709
              </a>
            </div>
          </div>
          
          <div className="space-y-4">
            <p className="text-lg text-white/90">
              We believe in providing outstanding customer service experience to our customers' satisfaction.
            </p>
            <p className="text-xl font-bold" style={{color: '#49772a'}}>
              We look forward to hearing from you. Wish you all Success!
            </p>
          </div>
          
          <a
            href="/contact"
            className="inline-block mt-8 px-8 py-4 font-bold rounded-lg transition-all hover:scale-105"
            style={{backgroundColor: '#dd0000', color: '#ffffff'}}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#bb0000'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dd0000'}
          >
            Contact Us Now
          </a>
        </div>
      </div>
    </div>
  );
}

