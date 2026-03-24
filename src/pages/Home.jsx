import React from 'react';
import { 
  ShieldCheck, Users, Cpu, Heart, 
  Star, MapPin, Clock, Car, 
  Accessibility, PhoneCall 
} from 'lucide-react';

export default function Home() {
  return (
    /* Background yahan se white kiya hai: bg-white */
    <div className="bg-white transition-colors duration-300 min-h-screen">
      
      {/* 1. ASSURANCE BANNER (Blue bar for trust) */}
      <div className="bg-blue-600 py-8 text-white shadow-md">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <h2 className="text-2xl font-bold italic">"Your Smile, Our Priority."</h2>
          <p className="text-blue-100 font-medium text-lg flex items-center gap-2 justify-center">
            <PhoneCall size={20} /> We are ready to help, anytime.
          </p>
        </div>
      </div>

      {/* 2. WHY CHOOSE US (White background section) */}
      <section className="py-24 px-6 container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Why Choose Sakthi Dental Clinic?</h2>
        <p className="text-slate-500 mb-16 max-w-2xl mx-auto font-medium">
          We combine decades of experience with modern technology to provide the best dental care in Hosur.
        </p>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { 
              icon: <Users />, 
              title: "All-in-One Care", 
              desc: "From general dentistry to specialized treatments, everything under one roof." 
            },
            { 
              icon: <ShieldCheck />, 
              title: "Experienced Doctors", 
              desc: "Our dentists are professionally trained and committed to personalized patient care." 
            },
            { 
              icon: <Heart />, 
              title: "Patient-Centric", 
              desc: "We prioritize comfort, safety, and transparency in every treatment we offer." 
            },
            { 
              icon: <Cpu />, 
              title: "Technology-Driven", 
              desc: "Modern tools and equipment ensure precision and safety in every procedure." 
            }
          ].map((item, i) => (
            /* Cards with light border and white bg */
            <div key={i} className="p-8 rounded-3xl bg-white hover:shadow-2xl transition-all group border border-slate-100 hover:border-blue-200 hover:-translate-y-2">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TESTIMONIALS (Soft gray section for separation) */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-16 text-slate-900">What Our Patients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Manisha M", text: "The doctors are extremely kind and attentive. My braces treatment is progressing really well. 5/5." },
              { name: "Mr. Arun Kumar", text: "I got my teeth cleaned and whitened here, and the results were amazing. The staff is so humble." },
              { name: "Mrs. Revathi S.", text: "Their attention to detail is outstanding. My daughter needed braces and the process has been so smooth." }
            ].map((t, i) => (
              <div key={i} className="p-8 bg-white shadow-lg rounded-3xl relative border border-slate-100 text-left">
                <Star className="text-yellow-400 fill-yellow-400 mb-4" size={20} />
                <p className="italic text-slate-700 mb-6 leading-relaxed">"{t.text}"</p>
                <h4 className="font-bold text-blue-600">- {t.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLINIC FACILITIES (White section) */}
      <section className="py-24 px-6 container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-16 text-slate-900">Clinic Facilities</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
           {[
             { icon: <MapPin />, text: "Central Location" },
             { icon: <Car />, text: "Hassle-free Parking" },
             { icon: <Clock />, text: "9 AM - 9 PM Daily" },
             { icon: <Users />, text: "Pickup & Drop Support" },
             { icon: <Accessibility />, text: "Wheelchair Access" }
           ].map((a, i) => (
             <div key={i} className="text-center space-y-3 group">
               <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                 {a.icon}
               </div>
               <p className="font-bold text-sm text-slate-700">{a.text}</p>
             </div>
           ))}
        </div>
      </section>

    </div>
  );
}