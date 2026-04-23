"use client";

export default function AboutPage() {
  // Exact content from the CI4 about page
  const mainContent = `Canada visa consultant, also known as an immigration consultant, plays a crucial role in helping individuals and families navigate the Canadian immigration process. Their main duties typically include:`;

  const duties = [
    {
      title: "Assessment:",
      description: "Conducting a thorough assessment of the client's eligibility for various Canadian immigration programs and visa categories, such as Express Entry, Provincial Nominee Programs (PNPs), family sponsorships, or study and work permits."
    },
    {
      title: "Documentation:",
      description: "Assisting clients in gathering and preparing the necessary documentation, including visa application forms, supporting documents, and any required translations or notarizations."
    },
    {
      title: "Application Submission:",
      description: "Submitting visa applications on behalf of the client to the appropriate Canadian immigration authorities, such as Immigration, Refugees, and Citizenship Canada (IRCC)."
    },
    {
      title: "Communication:",
      description: "Acting as a liaison between the client and immigration authorities, ensuring that all communications are clear and timely."
    },
    {
      title: "Advice and Guidance:",
      description: "Providing expert advice and guidance on the selection of the most suitable immigration program or visa category based on the client's qualifications and goals."
    },
    {
      title: "Regulations and Compliance:",
      description: "Staying up-to-date with changes in Canadian immigration laws, regulations, and policies to ensure that the client's application remains compliant."
    },
    {
      title: "Interview Preparation:",
      description: "Preparing clients for interviews or meetings with immigration officials, if required."
    },
    {
      title: "Appeal Process:",
      description: "Assisting clients with appeals or reapplications in case of visa refusals or delays."
    },
    {
      title: "Eligibility Assessment:",
      description: "Conducting a preliminary assessment of the client's eligibility for Canadian immigration programs to determine the most suitable path."
    },
    {
      title: "Job Search Assistance:",
      description: "Offering job search assistance and guidance for clients seeking employment in Canada, which may include creating resumes, providing job market information, and connecting clients with potential employers."
    },
    {
      title: "Educational Pathways:",
      description: "Providing information and assistance to clients pursuing study permits for education in Canada, including advising on educational institutions and programs."
    },
    {
      title: "Settlement Services:",
      description: "Offering support and information regarding settlement in Canada, such as housing, healthcare, and social services."
    }
  ];

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f0f0f0'}}>
      {/* Hero Section */}
      <div className="relative bg-black" style={{height: '35vh'}}>
        <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About Canada Visa Consultant
            </h1>
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{backgroundColor: '#dd0000'}}>
              <span className="text-white text-4xl">🇨🇦</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Main Content Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>Canada Visa Consultant Duties</h2>
            <p className="text-xl text-gray-700 leading-relaxed text-left max-w-4xl mx-auto" style={{lineHeight: '1.8'}}>
              <span style={{fontWeight: 'bold', color: '#000000'}}>{mainContent}</span>
            </p>
          </div>
        </div>

        {/* Duties List */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {duties.map((duty, index) => (
                <div key={index} className="border-l-4 pl-6 py-4 hover:bg-gray-50 transition-all" style={{borderColor: '#dd0000'}}>
                  <h3 className="font-bold text-xl mb-3" style={{color: '#000000'}}>{duty.title}</h3>
                  <p className="text-gray-700 leading-relaxed" style={{lineHeight: '1.8'}}>{duty.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{color: '#000000'}}>Why Choose Parrot Canada Visa Consultant?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">🎓</span>
              </div>
              <h3 className="font-bold mb-2" style={{color: '#000000'}}>Expert Knowledge</h3>
              <p className="text-gray-600">Deep understanding of Canadian immigration laws and policies</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">🤝</span>
              </div>
              <h3 className="font-bold mb-2" style={{color: '#000000'}}>Personalized Service</h3>
              <p className="text-gray-600">Tailored immigration solutions for your unique situation</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">🌟</span>
              </div>
              <h3 className="font-bold mb-2" style={{color: '#000000'}}>Proven Track Record</h3>
              <p className="text-gray-600">High success rate in visa applications and approvals</p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-4" style={{color: '#000000'}}>Ready to Start Your Canadian Journey?</h2>
          <p className="text-xl text-gray-700 mb-6">
            Let our expert consultants guide you through the immigration process.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 font-bold rounded-lg transition-all hover:scale-105"
            style={{backgroundColor: '#dd0000', color: '#ffffff'}}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#bb0000'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dd0000'}
          >
            Get Started Today
          </a>
        </div>
      </div>
    </div>
  );
}
