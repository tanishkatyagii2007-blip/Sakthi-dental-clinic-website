import React from 'react';
// Icons ke liye (Optional: pehle 'npm install lucide-react' kar lena)
import { Stethoscope, Sparkles, Smile, ShieldCheck, Activity } from 'lucide-react';

// src/pages/Treatments.jsx mein ye update karo:
import cleaningImg from '../assets/Cleaning.jpg.png';
import rctImg from '../assets/rtc.jpg.png'; 
import orthoImg from '../assets/ortho.jpg.png';
import implantImg from '../assets/implant.jpg.png';

export default function Treatments() {
  const detailedTreatments = [
    {
      title: "Teeth Cleaning & Scaling",
      img: cleaningImg,
      icon: <Sparkles className="text-blue-500" />,
      desc: "Hum advanced LASER technology ka use karte hain non-surgical gum care ke liye. Scaling se wo tartar aur plaque saaf hota hai jo normal brushing se nahi nikalta. Isse masoodon (gums) ki health bani rehti hai aur bad breath ki problem khatam hoti hai. Sakthi Dental Clinic mein hum painless scaling ensure karte hain."
    },
    {
      title: "Root Canal Treatment (RCT)",
      img: rctImg,
      icon: <Activity className="text-red-500" />,
      desc: "Jab daant andar se sadne lagta hai (infection), toh RCT hi use bachane ka rasta hai. Hum modern rotary systems ka use karte hain taaki single-visit mein painless treatment ho sake. Infected pulp ko nikal kar bio-compatible material bhara jata hai aur upar se dental crown lagaya jata hai."
    },
    {
      title: "Orthodontics (Braces & Aligners)",
      img: orthoImg,
      icon: <Smile className="text-pink-500" />,
      desc: "Teerhe-merhe daanton ko seedha karne ke liye hum Metal Braces, Ceramic Braces aur Invisible Aligners provide karte hain. 12-14 saal ki umar braces ke liye best hai, par adults ke liye Aligners ek behtareen aesthetic option hai. Hum Dr. Vikram Raj Kishore (Aligners Partner) ke saath milkar best results dete hain."
    },
    {
      title: "Dental Implants",
      img: implantImg,
      icon: <ShieldCheck className="text-green-500" />,
      desc: "Missing teeth ke liye Implants sabse permanent aur reliable solution hai. Hum biocompatible Titanium roots ka use karte hain jo natural bone ke saath mix ho jate hain. Isse aap natural daanton ki tarah kha sakte hain aur muskura sakte hain. Ye bridges ke muqable zyada durable hota hai."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-black text-center text-gray-900 mb-4 uppercase tracking-tighter">
          Our Specialized <span className="text-blue-600">Treatments</span>
        </h1>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto italic">
          "At Sakthi Dental Clinic, we combine 20 years of experience with 
          latest technology to provide over 15+ specialized dental procedures."
        </p>

        {/* Detailed Description Section (20+ Lines Content) */}
        <div className="space-y-20">
          {detailedTreatments.map((t, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-10 items-center bg-white p-8 rounded-4xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100`}>
              
              {/* Image Side */}
              <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-inner bg-gray-200 aspect-video relative">
                <img 
                  src={t.img} 
                  alt={t.title} 
                  className="w-full h-full object-cover hover:scale-110 transition duration-700" 
                />
                <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-lg shadow-sm">
                   {t.icon}
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 space-y-4 text-left">
                <h2 className="text-2xl font-bold text-blue-900">{t.title}</h2>
                <p className="text-gray-700 leading-relaxed text-md">
                  {t.desc}
                </p>
                <div className="pt-4 flex gap-4">
                   <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-md">Book Consultation</button>
                   <span className="text-xs text-gray-400 font-medium self-center underline">Sakthi Care Standard ✓</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Short List of Other 15+ Services */}
        <div className="mt-24 text-center">
          <h3 className="text-2xl font-bold mb-10 text-gray-800">Additional Services</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Pediatric Care", "Wisdom Tooth Surgery", "Tooth Filling", "Cosmetic Dentistry", "Digital X-Ray", "Complete Dentures", "Gum Treatment", "Laser Dentistry"].map((item, index) => (
              <div key={index} className="p-4 bg-blue-50 text-blue-700 font-bold rounded-xl text-sm border border-blue-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}