"use client";

import { useState } from "react";
import Link from "next/link";

export default function ScholarshipPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const scholarships = [
    {
      id: 1,
      title: "PHD PARTIAL SCHOLARSHIP EMPLOYMENT PROGRAM AT USA",
      category: "phd",
      amount: "Partial Funding + Employment",
      deadline: "Varies",
      description: "PhD program with partial scholarship and employment opportunities in USA.",
      eligibility: "Master's degree required, research experience preferred.",
      link: "/phd-scholarship"
    },
    {
      id: 2,
      title: "MASTERS PARTIAL SCHOLARSHIP EMPLOYMENT PROGRAM AT USA",
      category: "masters",
      amount: "Partial Funding + Employment",
      deadline: "Varies",
      description: "Master's program with partial scholarship and employment opportunities in USA.",
      eligibility: "Bachelor's degree required, relevant work experience preferred.",
      link: "/masters-scholarship"
    },
    {
      id: 3,
      title: "CHINESE GOVERNMENT SCHOLARSHIP APPLICATION NOTICES FOR HIGH-LEVEL POSTGRADUATE PROGRAM",
      category: "chinese",
      amount: "Full Funding",
      deadline: "March 20th, 2024",
      description: "Chinese Government Scholarship for high-level postgraduate programs.",
      eligibility: "Bachelor's or Master's degree, excellent academic record.",
      link: "/chinese-scholarship"
    },
    {
      id: 4,
      title: "AUSTRALIA'S FULL FUNDED SCHOLARSHIP MASTERS AND PHD PROGRAM",
      category: "australia",
      amount: "Full Funding",
      deadline: "Varies",
      description: "Fully funded scholarship programs for Master's and PhD studies in Australia.",
      eligibility: "Strong academic background, research proposal for PhD.",
      link: "/australia-scholarship"
    }
  ];

  const filteredScholarships = selectedCategory === "all" 
    ? scholarships 
    : scholarships.filter(s => s.category === selectedCategory);

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f0f0f0'}}>
      {/* Hero Section */}
      <div className="relative bg-black" style={{height: '35vh'}}>
        <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Available Scholarships
            </h1>
            <p className="text-xl text-white">
              Find funding opportunities for your education abroad
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-sm p-1 flex space-x-1">
            {["all", "phd", "masters", "chinese", "australia"].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-md transition-all font-medium ${
                  selectedCategory === category
                    ? "text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                style={{
                  backgroundColor: selectedCategory === category ? '#dd0000' : 'transparent'
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== category) e.currentTarget.style.backgroundColor = '#f0f0f0';
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== category) e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Scholarship Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredScholarships.map((scholarship) => (
            <div key={scholarship.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all p-8">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 text-sm rounded-full mb-4 font-medium"
                  style={{backgroundColor: '#49772a', color: '#ffffff'}}
                >
                  {scholarship.category.toUpperCase()}
                </span>
                <h3 className="text-2xl font-bold mb-4" style={{color: '#000000'}}>
                  {scholarship.title}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">{scholarship.description}</p>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">Amount:</span>
                  <span className="font-bold text-lg" style={{color: '#49772a'}}>{scholarship.amount}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">Deadline:</span>
                  <span className="font-bold text-lg" style={{color: '#dd0000'}}>{scholarship.deadline}</span>
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Eligibility Requirements:</h4>
                <p className="text-gray-600">{scholarship.eligibility}</p>
              </div>
              
              <Link
                href={scholarship.link}
                className="block w-full text-center py-3 rounded-lg font-bold transition-all hover:scale-105"
                style={{backgroundColor: '#dd0000', color: '#ffffff'}}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#bb0000'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dd0000'}
              >
                Apply Now
              </Link>
            </div>
          ))}
        </div>

        {/* Application Process Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{color: '#000000'}}>Scholarship Application Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-2xl">1</span>
              </div>
              <h3 className="font-bold mb-2">Choose Scholarship</h3>
              <p className="text-gray-600">Select the scholarship that matches your academic goals</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#49772a'}}>
                <span className="text-white text-2xl">2</span>
              </div>
              <h3 className="font-bold mb-2">Prepare Documents</h3>
              <p className="text-gray-600">Gather all required academic and personal documents</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#000000'}}>
                <span className="text-white text-2xl">3</span>
              </div>
              <h3 className="font-bold mb-2">Submit Application</h3>
              <p className="text-gray-600">Complete and submit your application before deadline</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto" style={{backgroundColor: '#dd0000'}}>
                <span className="text-white text-2xl">4</span>
              </div>
              <h3 className="font-bold mb-2">Wait for Response</h3>
              <p className="text-gray-600">Receive notification about your application status</p>
            </div>
          </div>
        </div>

        {/* Required Documents */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{color: '#000000'}}>Required Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-4" style={{color: '#dd0000'}}>Academic Documents</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-3">📄</span>
                  <span>Academic transcripts and certificates</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">📜</span>
                  <span>Degree certificates (Bachelor's/Master's)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">📊</span>
                  <span>Academic CV/Resume</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">🎯</span>
                  <span>Research proposal (for PhD programs)</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-4" style={{color: '#49772a'}}>Personal Documents</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-3">📧</span>
                  <span>Personal statement or motivation letter</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">👥</span>
                  <span>Letters of recommendation (2-3)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">🌍</span>
                  <span>Proof of language proficiency (IELTS/TOEFL)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">📱</span>
                  <span>Valid passport copy</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact for Assistance */}
        <div className="mt-12 text-center bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-4" style={{color: '#000000'}}>Need Help with Your Application?</h2>
          <p className="text-xl text-gray-700 mb-6">
            Our experienced consultants are here to guide you through the scholarship application process.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 font-bold rounded-lg transition-all hover:scale-105"
            style={{backgroundColor: '#dd0000', color: '#ffffff'}}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#bb0000'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#dd0000'}
          >
            Get Scholarship Assistance
          </Link>
        </div>
      </div>
    </div>
  );
}
