"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const offices = [
    {
      country: "RWANDA - Kigali",
      flag: "🇷🇼",
      address: "Town Center Building (near Simba Supermarket), 2nd Floor, Door: F2B-022C, Nyarugenge",
      email: "infos@visaconsultantcanada.com",
      phones: ["+250 788 284 544", "+250 789 515 593"]
    },
    {
      country: "RWANDA - Musanze",
      flag: "🇷🇼",
      address: "Rubanda House, Near Bus Station, 3rd Floor, NM 153 Street, Musanze City",
      phones: ["+250 785 569 141", "+250 780 320 970", "+250 782 102 752", "+250 783 314 265"]
    },
    {
      country: "KENYA",
      flag: "🇰🇪",
      address: "Embu Dallas, CFF Street",
      email: "info@visaconsultantcanada.co.ke",
      phones: ["+254 798 854944", "+254 745 277231"]
    },
    {
      country: "GHANA",
      flag: "🇬🇭",
      address: "Ahinsah Estate - Kumasi",
      email: "admission@visaconsultantcanada.com",
      phones: ["+233 55 990 8144", "+233 59 340 0478"]
    },
    {
      country: "ZAMBIA",
      flag: "🇿🇲",
      address: "Plot No. 40, Saint Francis Road, Bonaventure, LUSAKA",
      email: "infos@visaconsultantcanada.com",
      phones: ["+260 972 968 285"]
    },
    {
      country: "TANZANIA",
      flag: "🇹🇿",
      address: "Dar Es Salaam Region, Ubungo District, Ward Mbezi, Postal Code 16113, Mbezi Luis",
      email: "infos@visaconsultantcanada.com",
      phones: ["+1-263-588-5750", "+255 762 880 745"],
      whatsapp: "+1-438-290-6688"
    },
    {
      country: "SOUTH KOREA",
      flag: "🇰🇷",
      address: "Gasan-dong, Geumcheon-gu, Seoul, Republic of Korea",
      phones: ["+82 10-9632-1984"]
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      // Simulate form submission - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (formData.name && formData.email && formData.message) {
        setSuccessMsg(`✅ Thank you, ${formData.name}. Your message has been sent successfully!`);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setErrorMsg("❌ Please fill in all required fields.");
      }
    } catch (error) {
      setErrorMsg("❌ Oops! Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f9f9f9'}}>
      {/* Hero Section */}
      <div className="relative bg-black" style={{height: '35vh'}}>
        <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              <span className="mr-4">🎧</span> Contact Us
            </h1>
            <p className="text-xl text-white">
              Get in touch with our expert visa consultants
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Success or Error Messages */}
        {successMsg && (
          <div className="mb-6 p-4 rounded-lg text-center font-medium" style={{backgroundColor: '#d4edda', color: '#155724'}}>
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-lg text-center font-medium" style={{backgroundColor: '#f8d7da', color: '#721c24'}}>
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6" style={{color: '#000000'}}>Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-red-600"
                  style={{borderColor: '#e5e5e5'}}
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-red-600"
                  style={{borderColor: '#e5e5e5'}}
                />
              </div>
              <div>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:border-red-600 resize-none"
                  style={{borderColor: '#e5e5e5'}}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg font-bold transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{backgroundColor: '#dd0000', color: '#ffffff'}}
                onMouseEnter={(e) => {
                  if (!isSubmitting) e.currentTarget.style.backgroundColor = '#bb0000';
                }}
                onMouseLeave={(e) => {
                  if (!isSubmitting) e.currentTarget.style.backgroundColor = '#dd0000';
                }}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Office Contacts */}
          <div className="space-y-6">
            {offices.map((office, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 border-l-4" style={{borderColor: '#dd0000'}}>
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">{office.flag}</span>
                  <h3 className="font-bold text-xl">{office.country}</h3>
                </div>
                <div className="space-y-3">
                  <p className="flex items-start text-gray-700">
                    <span className="mr-3 text-red-500">📍</span>
                    {office.address}
                  </p>
                  {office.email && (
                    <p className="flex items-center text-gray-700">
                      <span className="mr-3 text-blue-500">📧</span>
                      <a href={`mailto:${office.email}`} className="text-blue-600 hover:underline">
                        {office.email}
                      </a>
                    </p>
                  )}
                  <p className="flex items-start text-gray-700">
                    <span className="mr-3 text-green-500">📞</span>
                    <span>{office.phones.join(", ")}</span>
                  </p>
                  {office.whatsapp && (
                    <p className="flex items-center text-gray-700">
                      <span className="mr-3 text-green-500">💬</span>
                      <a href={`https://wa.me/${office.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">
                        {office.whatsapp}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* General Contact Info */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center" style={{color: '#000000'}}>General Contact Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded-lg" style={{backgroundColor: '#f8f9fa'}}>
              <div className="text-3xl mb-3">📱</div>
              <h3 className="font-bold mb-2">WhatsApp</h3>
              <a href="https://wa.me/14382906688" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                +1-438-290-6688
              </a>
            </div>
            <div className="p-4 rounded-lg" style={{backgroundColor: '#f8f9fa'}}>
              <div className="text-3xl mb-3">📞</div>
              <h3 className="font-bold mb-2">Phone</h3>
              <span className="text-gray-700">+1-263-588-5750</span>
            </div>
            <div className="p-4 rounded-lg" style={{backgroundColor: '#f8f9fa'}}>
              <div className="text-3xl mb-3">📧</div>
              <h3 className="font-bold mb-2">Email</h3>
              <a href="mailto:infos@visaconsultantcanada.com" className="text-blue-600 hover:underline">
                infos@visaconsultantcanada.com
              </a>
            </div>
            <div className="p-4 rounded-lg" style={{backgroundColor: '#f8f9fa'}}>
              <div className="text-3xl mb-3">🌐</div>
              <h3 className="font-bold mb-2">Website</h3>
              <a href="https://www.visaconsultantcanada.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                www.visaconsultantcanada.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
