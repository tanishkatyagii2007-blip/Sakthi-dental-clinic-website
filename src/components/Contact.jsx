import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-500 italic">The Contact Us page is a vital section of the Sakthi Dental Clinic website. It serves as a point of interaction for both new and existing patients who may wish to ask questions, book 
          appointments, or learn how to reach the clinic. This section must be clean, professional, 
          user-friendly, and fully responsive on all devices. </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side: Contact Information (Exact from PDF) */}
          <div className="space-y-10">
            <div className="flex items-start space-x-5">
              <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                <span className="text-2xl">📍</span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-1">Our Location</h4>
                <p className="text-gray-600 leading-relaxed">
                  B2/8, SBM Layout, Anthivadi, <br />
                  Hosur, Tamil Nadu 635109, India
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-5">
              <div className="bg-pink-100 p-3 rounded-xl text-pink-600">
                <span className="text-2xl">📞</span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-1">Phone & Email</h4>
                <p className="text-gray-600">+91 9862890897</p>
                <p className="text-gray-600">+91 9363298118</p>
                <p className="text-blue-600 mt-1">info@sakthidentalclinic.in</p>
              </div>
            </div>

            <div className="flex items-start space-x-5">
              <div className="bg-green-100 p-3 rounded-xl text-green-600">
                <span className="text-2xl">⏰</span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-1">Working Hours</h4>
                <p className="text-gray-600 font-medium">Monday - Sunday</p>
                <p className="text-gray-600 italic">9:00 AM - 7:00 PM</p>
                <p className="text-xs text-pink-500 mt-2 font-bold uppercase tracking-wider">
                  *Open All Days for Your Care
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Appointment / Inquiry Form */}
          <div className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Fix an Appointment</h3>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name"
                  className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="Mobile number"
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                  <input 
                    type="date" 
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message / Treatment Needed</label>
                <textarea 
                  rows="3" 
                  placeholder="How can we help you?"
                  className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                ></textarea>
              </div>
              <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-1">
                Confirm Appointment Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}