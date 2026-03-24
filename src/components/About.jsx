import React from 'react';
// 1. Photo ko import karo
import drImg from '../assets/anupriya.png'; 

export default function About() {
  return (
    <section className="py-20 px-6 container mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center ">
        
        {/* 2. Blue box ki jagah ye img tag daalo */}
        <div className="relative">
          <img 
            src={drImg} 
            alt="Dr. Anupriya" 
            className="w-full h-200 rounded-3xl object-cover shadow-2xl border-8 border-white"
          />
          {/* Ek aesthetic decoration (optional) */}
          <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-2xl shadow-lg hidden md:block">
            <p className="font-bold text-xl">20+ Years</p>
            <p className="text-xs">Clinical Expertise</p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Get to Know Dr. Anupriya</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            With over 20 years of expertise, Dr. Anupriya founded Sakthi Dental Clinic in 2004. 
            Her journey started with a vision to provide specialized dental care for women and 
            children in Hosur, combining warmth with modern technology. In 2004, Dr. Anupriya established Sakthi Dental Clinic in Hosur with a clear vision to make high-quality dental care accessible to all. Her dedication extends beyond private 
            practice, reflected in her long-standing service with the Primary Health Center at 
            Chandara Hospital, where she has been a trusted dental consultant for over a decade. 
            At Sakthi Dental Clinic, we believe that a healthy smile is a gateway to confidence and 
            wellbeing. Our clinic blends advanced dental technology with a warm, patient-friendly 
             environment to ensure every visit is comfortable and stress-free. From routine check-ups 
            to specialized treatments, we prioritize personalized care tailored to your unique dental 
            needs.
          </p>
          
          <div className="space-y-4">
            <div className="p-4 border-l-4 border-pink-500 bg-pink-50 rounded-r-xl">
              <h4 className="font-bold text-pink-700 text-lg">Our Vision</h4>
              <p className="text-sm text-gray-600">Our vision is to be a leading force in modern dentistry, known for setting new standards in 
patient care, innovation, and community engagement. At Sakthi Dental Clinic, we believe that 
building trust, encouraging preventive practices, and fostering a culture of excellence are key to 
making a lasting impact. We aspire to not only deliver exceptional dental outcomes but also to 
contribute positively to the community through awareness initiatives and outreach programs. 
With a focus on holistic care and a passion for brightening lives, we are dedicated to ensuring 
that every smile we treat reflects confidence, health, and happiness. </p>
            </div>
            <div className="p-4 border-l-4 border-blue-500 bg-blue-50 rounded-r-xl">
              <h4 className="font-bold text-blue-700 text-lg">Our Mission</h4>
              <p className="text-sm text-gray-600">At Sakthi Dental Clinic, our mission is to redefine oral healthcare by delivering personalized, 
compassionate, and advanced dental services. We are committed to creating a welcoming 
environment where patients feel comfortable and confident in taking charge of their dental 
health. By integrating state-of-the-art technology with patient-centric care, we ensure that every 
treatment enhances not only your smile but also your overall well-being. Continuous learning 
and innovation drive us to provide comprehensive solutions, from preventive care to complex 
dental procedures, all designed to promote long-lasting oral health.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}