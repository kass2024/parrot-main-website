"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// Complete list of partnership universities
const universities = [
  { name: "Arden University", website: "https://arden.ac.uk" },
  { name: "Avila University", website: "https://avila.edu" },
  { name: "Bahcesehir Cyprus University", website: "https://baucyprus.edu.tr" },
  { name: "Berlin School of Business and Innovation", website: "https://berlinsbi.com" },
  { name: "Budapest Metropolitan University", website: "https://metropolitan.hu/en" },
  { name: "Canadian College of Technology and Business (CCTB)", website: "https://cctb.ca" },
  { name: "Catholic University of America", website: "https://cua.edu" },
  { name: "Concordia University Chicago", website: "https://cuchicago.edu" },
  { name: "Cyprus International University", website: "https://ciu.edu.tr" },
  { name: "Cyprus Science University", website: "https://csu.edu.tr" },
  { name: "Distant Production House University (DPHU)", website: "#" },
  { name: "Eastern Mediterranean University", website: "https://emu.edu.tr" },
  { name: "European University of Lefke", website: "https://eul.edu.tr" },
  { name: "Final International University", website: "https://final.edu.tr" },
  { name: "Florida Atlantic University", website: "https://fau.edu" },
  { name: "Girne American University", website: "https://gau.edu.tr" },
  { name: "GISMA University of Applied Sciences", website: "https://gisma.com" },
  { name: "Health and Social Sciences, University of Cyprus", website: "https://ucy.ac.cy" },
  { name: "IBAT College Dublin", website: "https://ibat.ie" },
  { name: "IC University of Applied Sciences", website: "https://ic-university-amsterdam.com" },
  { name: "Lasalle College", website: "https://lasallecollege.lcieducation.com/en" },
  { name: "LIM College", website: "https://limcollege.edu" },
  { name: "LSBF College Malaysia", website: "https://lsbf.edu.my" },
  { name: "Malta College", website: "https://mcast.edu.mt" },
  { name: "Medical University of the Americas", website: "https://mua.edu" },
  { name: "Monroe University", website: "https://monroecollege.edu" },
  { name: "Near East University", website: "https://neu.edu.tr" },
  { name: "Penn State Dickinson Law School", website: "https://dickinsonlaw.psu.edu" },
  { name: "Pepperdine University", website: "https://pepperdine.edu" },
  { name: "Rensselaer Polytechnic Institute", website: "https://rpi.edu" },
  { name: "SABA University School of Medicine", website: "https://saba.edu" },
  { name: "Saint Louis University", website: "https://slu.edu" },
  { name: "St. Matthew's University School of Medicine", website: "https://stmatthews.edu" },
  { name: "The Language Gallery Canada", website: "https://thelanguagegallery.com" },
  { name: "The University of Law", website: "https://law.ac.uk" },
  { name: "Toronto School of Management (TSOM)", website: "https://torontosom.ca" },
  { name: "Trebas Institute", website: "https://trebas.com" },
  { name: "Université Africaine Franco-Arabe (UPAFA)", website: "https://upafa.org" },
  { name: "University Canada West", website: "https://ucanwest.ca" },
  { name: "University of Business and Science – Uzbekistan", website: "#" },
  { name: "University of Central Florida", website: "https://ucf.edu" },
  { name: "University of Europe for Applied Sciences", website: "https://ue-germany.com" },
  { name: "University of Kyrenia", website: "https://kyrenia.edu.tr" },
  { name: "University of Niagara Falls Canada", website: "https://unfc.ca" },
  { name: "University of Oklahoma", website: "https://ou.edu" },
  { name: "University of West Florida", website: "https://uwf.edu" },
  { name: "Washington State University", website: "https://wsu.edu" },
  { name: "Washington University School of Law (WashU Law)", website: "https://law.wustl.edu" },
  { name: "Webster University", website: "https://webster.edu" },
  { name: "Worcester Polytechnic Institute", website: "https://wpi.edu" },
];

const recruitmentPartners = [
  { name: "Global University System", website: "https://guscanada.com" },
  { name: "Global Group of Education", website: "https://www.globalgroupofeducation.com" },
  { name: "Apply Board", website: "https://www.applyboard.com" },
  { name: "Global Academia", website: "https://apply.globalacademia.com" },
  { name: "British Council", website: "https://agent-counsellor-ukhub.britishcouncil.org" },
  { name: "Agent Bee", website: "https://agentbee.net" },
  { name: "Coursefinder.ai", website: "https://coursefinder.ai" },
];

const offices = [
  {
    country: "RWANDA",
    flag: "🇷🇼",
    address: "Town Center Building, Kigali",
    email: "infos@visaconsultantcanada.com",
  },
  {
    country: "KENYA",
    flag: "🇰🇪",
    address: "Embu Dallas, CFF Street",
    email: "info@visaconsultantcanada.co.ke",
  },
  {
    country: "GHANA",
    flag: "🇬🇭",
    address: "Ahinsah Estate - Kumasi",
    email: "admission@visaconsultantcanada.com",
  },
  {
    country: "ZAMBIA",
    flag: "🇿🇲",
    address: "Bonaventure, Lusaka",
    email: "infos@visaconsultantcanada.com",
  },
  {
    country: "TANZANIA",
    flag: "🇹🇿",
    address: "Ubungo District, Dar Es Salaam",
    email: "infos@visaconsultantcanada.com",
  },
  {
    country: "SOUTH KOREA",
    flag: "🇰🇷",
    address: "Suwon, Paldal-gu",
    phone: "+82 10 9862 0978",
  },
];

export default function PartnershipUniversities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const universitiesPerPage = 12;

  const filteredUniversities = universities.filter(uni =>
    uni.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastUniversity = currentPage * universitiesPerPage;
  const indexOfFirstUniversity = indexOfLastUniversity - universitiesPerPage;
  const currentUniversities = filteredUniversities.slice(indexOfFirstUniversity, indexOfLastUniversity);
  const totalPages = Math.ceil(filteredUniversities.length / universitiesPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f9f9f9'}}>
      {/* Hero Section */}
      <div className="relative bg-black" style={{height: '35vh'}}>
        <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Partners of Parrot Canada Visa Consultant
            </h1>
            <div className="max-w-3xl mx-auto">
              <p className="text-xl text-white mb-4">
                <span className="font-bold">Industry:</span> 
                <span style={{color: '#dd0000'}}> Educational Consulting</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Mission Section */}
        <section className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>Mission</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            To recruit international students from East Africa, across all of Africa, and around the world, 
            providing them with comprehensive guidance for their educational journey abroad.
          </p>
        </section>

        {/* Services Section */}
        <section className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-2 rounded-lg p-6 hover:shadow-lg transition-all" style={{borderColor: '#49772a'}}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-xl">📝</span>
              </div>
              <h3 className="font-bold mb-2">Admission Letter Application Assistance</h3>
              <p className="text-gray-600">Helping students choose and apply to institutions that best match their goals.</p>
            </div>
            <div className="border-2 rounded-lg p-6 hover:shadow-lg transition-all" style={{borderColor: '#49772a'}}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-xl">🛂</span>
              </div>
              <h3 className="font-bold mb-2">Visa Application Processing</h3>
              <p className="text-gray-600">Ensuring accurate visa applications with proper documentation.</p>
            </div>
            <div className="border-2 rounded-lg p-6 hover:shadow-lg transition-all" style={{borderColor: '#49772a'}}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-xl">💼</span>
              </div>
              <h3 className="font-bold mb-2">Consultation Services</h3>
              <p className="text-gray-600">Personalized guidance for every student throughout their journey.</p>
            </div>
          </div>
        </section>

        {/* Training Section */}
        <section className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>Training</h2>
          <div className="bg-gray-50 rounded-lg p-6 border-l-4" style={{borderColor: '#dd0000'}}>
            <p className="text-lg mb-2">
              We are being trained by: <span className="font-bold">Global University System (GUS)</span>
            </p>
            <p className="text-gray-700">
              This ongoing ICEF training has enabled significant progress in our consultancy services.
            </p>
          </div>
        </section>

        {/* Universities Section */}
        <section className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>Complete Partner & Affiliated Universities / Institutions</h2>
          
          {/* Search Bar */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search universities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-red-600"
              style={{borderColor: '#e5e5e5'}}
            />
          </div>

          {/* Results Info */}
          <div className="mb-4 flex justify-between items-center">
            <p className="text-gray-600">
              Showing {indexOfFirstUniversity + 1}-{Math.min(indexOfLastUniversity, filteredUniversities.length)} of {filteredUniversities.length} universities
            </p>
            <div className="flex items-center space-x-2">
              <label className="text-gray-600">Show:</label>
              <select 
                value={universitiesPerPage} 
                onChange={(e) => {
                  setCurrentPage(1);
                  // Note: You'd need to add state for universitiesPerPage if you want this to be dynamic
                }}
                className="px-3 py-1 border rounded"
                style={{borderColor: '#e5e5e5'}}
                disabled
              >
                <option value="12">12 per page</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {currentUniversities.map((university, index) => (
              <div key={index} className="border-2 rounded-lg p-4 hover:shadow-lg transition-all" style={{borderColor: '#49772a'}}>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-lg flex-1">{university.name}</h3>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ml-2" style={{backgroundColor: '#dd0000'}}>
                    <span className="text-white text-sm">🎓</span>
                  </div>
                </div>
                <a 
                  href={university.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline text-sm inline-flex items-center"
                >
                  {university.website.replace('https://', '').replace('http://', '').replace('www.', '')}
                  <span className="ml-1">↗</span>
                </a>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-2">
                <button
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: currentPage === 1 ? '#e5e5e5' : '#49772a',
                    color: currentPage === 1 ? '#999' : '#ffffff'
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== 1) e.currentTarget.style.backgroundColor = '#3a5a1f';
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== 1) e.currentTarget.style.backgroundColor = '#49772a';
                  }}
                >
                  ← Previous
                </button>
                
                <div className="flex space-x-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                    <button
                      key={number}
                      onClick={() => paginate(number)}
                      className={`w-10 h-10 rounded-lg font-medium transition-all ${
                        currentPage === number 
                          ? 'text-white' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      style={{
                        backgroundColor: currentPage === number ? '#dd0000' : undefined
                      }}
                      onMouseEnter={(e) => {
                        if (currentPage !== number) e.currentTarget.style.backgroundColor = '#e5e5e5';
                      }}
                      onMouseLeave={(e) => {
                        if (currentPage !== number) e.currentTarget.style.backgroundColor = '#f3f4f6';
                      }}
                    >
                      {number}
                    </button>
                  ))}
                </div>
                
                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: currentPage === totalPages ? '#e5e5e5' : '#49772a',
                    color: currentPage === totalPages ? '#999' : '#ffffff'
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== totalPages) e.currentTarget.style.backgroundColor = '#3a5a1f';
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== totalPages) e.currentTarget.style.backgroundColor = '#49772a';
                  }}
                >
                  Next →
                </button>
              </div>
              
              <div className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </div>
            </div>
          )}
        </section>

        {/* Recruitment Partners */}
        <section className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>Partnership with Recruitment Organizations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recruitmentPartners.map((partner, index) => (
              <div key={index} className="border-2 rounded-lg p-4 hover:shadow-lg transition-all" style={{borderColor: '#dd0000'}}>
                <h3 className="font-bold text-lg mb-2">{partner.name}</h3>
                <a 
                  href={partner.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  {partner.website.replace('https://', '').replace('http://', '').replace('www.', '')}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Offices Section */}
        <section className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>Our Offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <div key={index} className="border-2 rounded-lg p-6 hover:shadow-lg transition-all" style={{borderColor: '#000000'}}>
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">{office.flag}</span>
                  <h3 className="font-bold text-xl">{office.country}</h3>
                </div>
                <p className="text-gray-700 mb-2">
                  <span className="mr-2">📍</span> {office.address}
                </p>
                {office.email && (
                  <p className="text-gray-700 mb-2">
                    <span className="mr-2">📧</span> 
                    <a href={`mailto:${office.email}`} className="text-blue-600 hover:underline">
                      {office.email}
                    </a>
                  </p>
                )}
                {office.phone && (
                  <p className="text-gray-700">
                    <span className="mr-2">📞</span> {office.phone}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>General Contact Info</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-lg mb-3">
              <span className="mr-2">📱</span>
              <span className="font-bold">WhatsApp:</span>
              <a href="https://wa.me/14382906688" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
                +1-438-290-6688
              </a>
            </p>
            <p className="text-lg mb-3">
              <span className="mr-2">📞</span>
              <span className="font-bold">Phone:</span> +1-263-588-5750
            </p>
            <p className="text-lg mb-3">
              <span className="mr-2">📧</span>
              <span className="font-bold">Email:</span>
              <a href="mailto:infos@visaconsultantcanada.com" className="text-blue-600 hover:underline ml-2">
                infos@visaconsultantcanada.com
              </a>
            </p>
            <p className="text-lg">
              <span className="mr-2">🌐</span>
              <span className="font-bold">Website:</span>
              <a href="https://www.visaconsultantcanada.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-2">
                www.visaconsultantcanada.com
              </a>
            </p>
          </div>
        </section>

        {/* Unique Selling Points */}
        <section className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6" style={{color: '#000000'}}>Unique Selling Points</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">🎓</span>
              </div>
              <h3 className="font-bold mb-2">Expert Guidance</h3>
              <p className="text-gray-600">Deep understanding of international education systems.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">🤝</span>
              </div>
              <h3 className="font-bold mb-2">Strong Partnerships</h3>
              <p className="text-gray-600">Ties with leading global educational institutions.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">🌟</span>
              </div>
              <h3 className="font-bold mb-2">Comprehensive Support</h3>
              <p className="text-gray-600">From course selection to arrival abroad.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
