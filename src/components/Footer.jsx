export default function Footer({ setPage }) {
  return (
    <footer className="bg-slate-900 text-gray-300 pt-16 pb-8 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12">
        
        {/* Clinic Identity */}
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-2xl font-bold text-white mb-4">
            Sakthi <span className="text-blue-400">Dental</span>
          </h3>
          <p className="text-sm leading-relaxed opacity-80">
            A trusted name in Hosur for specialized dental care since 2004. 
            Led by Dr. Anupriya with a focus on family comfort.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><button onClick={() => {setPage('home'); window.scrollTo(0,0)}} className="hover:text-blue-400">Home</button></li>
            <li><button onClick={() => setPage('treatments')} className="hover:text-blue-400">Our Treatments</button></li>
            <li><a href="#team" className="hover:text-blue-400">Specialist Team</a></li>
            <li><button onClick={() => {setPage('privacy'); window.scrollTo(0,0)}} className="hover:text-blue-400">Privacy Policy</button></li>
          </ul>
        </div>

        {/* Official Contact Info */}
        <div className="col-span-1 md:col-span-2">
          <h4 className="text-white font-bold mb-6">Official Address</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <p>
              📍 B2/8, SBM Layout, Anthivadi, <br />
              Hosur, Tamil Nadu 635109
            </p>
            <div className="space-y-2">
              <p>📞 +91 9862890897</p>
              <p>📞 +91 9363298118</p>
              <p>📧 info@sakthidentalclinic.in</p>
            </div>
          </div>
          <p className="mt-6 text-pink-400 font-bold">
             Open All Days: 9:00 AM - 7:00 PM
          </p>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="container mx-auto mt-8 flex flex-col md:row justify-between items-center text-xs opacity-50">
        <p>© 2026 Sakthi Dental Clinic. All Rights Reserved.</p>
        <p className="mt-2 md:mt-0">Designed for Shadow Fox Intern Project</p>
      </div>
    </footer>
  );
}