"use client";

export default function ELearningPage() {
  const features = [
    {
      icon: "📚",
      title: "Course Materials",
      description: "Access comprehensive study materials, guides, and immigration resources"
    },
    {
      icon: "🎥",
      title: "Video Tutorials",
      description: "Step-by-step video guides for visa applications and immigration processes"
    },
    {
      icon: "💬",
      title: "Expert Support",
      description: "Direct communication with immigration consultants and support staff"
    },
    {
      icon: "🌍",
      title: "Learn Anywhere",
      description: "Access your courses from anywhere at any time"
    },
    {
      icon: "📱",
      title: "Mobile Friendly",
      description: "Optimized platform for all devices and screen sizes"
    },
    {
      icon: "🎓",
      title: "Professional Training",
      description: "Quality education from certified immigration consultants"
    }
  ];

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f9f9f9'}}>
      {/* Hero Section */}
      <div className="relative bg-black" style={{height: '35vh'}}>
        <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{backgroundColor: '#dd0000'}}>
              <span className="text-white text-4xl">🎓</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              E-Learning Platform
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Parrot Canada Visa Consultant Co. Ltd - Digital Immigration Learning
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{color: '#000000'}}>Parrot Canada Visa Consultant E-Learning Platform</h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              We are proud to present our comprehensive E-learning Platform for immigration and visa consultation courses
            </p>
          </div>

          {/* Platform Description */}
          <div className="bg-gray-50 rounded-xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center" style={{color: '#000000'}}>
              Welcome to the Parrot Canada Visa Consultant E-learning Platform
            </h3>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                This is a customized platform designed specifically for immigration education. It serves as a portal for our expert consultants to upload comprehensive course materials (visa guides, application tutorials, video instructions, audio resources...) so that exchange between students and consultants is possible from anywhere and at any time.
              </p>
              <p>
                Our platform provides a seamless learning experience with cutting-edge educational technology, ensuring that students have access to quality immigration education regardless of their location.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center" style={{color: '#000000'}}>Platform Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="group bg-white border-2 rounded-xl p-6 hover:shadow-xl transition-all duration-300" style={{borderColor: '#e5e5e5'}}>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto transition-all group-hover:scale-110" style={{backgroundColor: '#49772a'}}>
                    <span className="text-white text-2xl">{feature.icon}</span>
                  </div>
                  <h4 className="font-bold text-lg mb-3 text-center" style={{color: '#000000'}}>{feature.title}</h4>
                  <p className="text-gray-600 text-center leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Access Section */}
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-6" style={{color: '#000000'}}>Access Your Learning Platform</h3>
            <p className="text-lg text-gray-700 mb-8">
              Please follow the link below to access the Parrot Canada Visa Consultant E-learning website
            </p>
            
            <div className="max-w-md mx-auto">
              <a
                href="https://parrotglobalstudyacademy.ca/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-8 py-4 font-bold rounded-lg transition-all hover:scale-105 group"
                style={{backgroundColor: '#dd0000', color: '#ffffff'}}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#bb0000'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dd0000'}
              >
                <span className="mr-3">🚀</span>
                Access E-Learning Platform
                <span className="ml-3 transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border-2" style={{borderColor: '#49772a'}}>
              <p className="text-sm" style={{color: '#49772a'}}>
                <strong>Platform URL:</strong> https://parrotglobalstudyacademy.ca/
              </p>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center" style={{color: '#000000'}}>Why Choose Our E-Learning Platform?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-xl">⏰</span>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2" style={{color: '#000000'}}>Flexible Learning</h4>
                <p className="text-gray-600">Study at your own pace, anytime and anywhere that suits you best</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-xl">👥</span>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2" style={{color: '#000000'}}>Expert Consultants</h4>
                <p className="text-gray-600">Learn from certified immigration consultants with years of experience</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-xl">🔧</span>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2" style={{color: '#000000'}}>Advanced Platform</h4>
                <p className="text-gray-600">Modern e-learning platform with cutting-edge educational technology</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-xl">🌟</span>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2" style={{color: '#000000'}}>Quality Education</h4>
                <p className="text-gray-600">Comprehensive immigration courses designed for effective learning</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r rounded-2xl shadow-xl p-12 text-center" style={{background: 'linear-gradient(135deg, #000000 0%, #333333 100%)'}}>
          <h2 className="text-3xl font-bold mb-6 text-white">Need Help Getting Started?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our support team is here to help you make the most of your e-learning experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 font-bold rounded-lg transition-all hover:scale-105 inline-block"
              style={{backgroundColor: '#dd0000', color: '#ffffff'}}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#bb0000'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dd0000'}
            >
              Contact Support
            </a>
            <a
              href="mailto:infos@visaconsultantcanada.com"
              className="px-8 py-4 font-bold rounded-lg transition-all hover:scale-105 inline-block border-2"
              style={{borderColor: '#49772a', color: '#49772a'}}
              onMouseEnter={(e) => {e.currentTarget.style.backgroundColor = '#49772a'; e.currentTarget.style.color = '#ffffff';}}
              onMouseLeave={(e) => {e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#49772a';}}
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
