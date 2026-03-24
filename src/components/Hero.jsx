export default function Hero() {
  return (
    <section className="relative bg-linear-to-b from-blue-50 to-white py-20 px-6 overflow-hidden">
      <div className="container mx-auto text-center relative z-10">
        {/* Main Headline from PDF */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          Specialized Dental Care for <br />
          <span className="text-blue-600">Women, Children & Families</span>
        </h1>
        
        {/* Sub-text */}
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Experience compassionate, expert-led dental services tailored to your needs in Hosur, 
          all in a modern and welcoming environment.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <button className="bg-pink-500 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-pink-600 transition transform hover:scale-105">
            Fix an Appointment
          </button>
          <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition">
            Emergency Dental Support
          </button>
        </div>

        {/* Assurance Banner */}
        <div className="inline-block bg-blue-600 text-white px-6 py-3 rounded-2xl shadow-xl transform -rotate-1">
          <p className="italic font-medium text-lg">
            "You are always in safe hands. We are ready to help, anytime."
          </p>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-pink-100 rounded-full blur-3xl opacity-50 z-0"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 z-0"></div>
    </section>
  );
}