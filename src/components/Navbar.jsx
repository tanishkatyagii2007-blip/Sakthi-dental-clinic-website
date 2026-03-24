export default function Navbar({ setPage }) {
  return (
    <nav className="sticky dark:bg-slate-900 top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold cursor-pointer" onClick={() => setPage('home')}>
        <span className="text-blue-600">Sakthi</span> <span className="text-pink-500">Dental</span>
      </div>
      <div className="hidden md:flex space-x-6 font-medium dark:bg-slate-900 text-white text-sm">
        <button onClick={() => setPage('home')} className="hover:text-blue-600">Home</button>
        <button onClick={() => setPage('treatments')} className="hover:text-blue-600">Treatments</button>
        <a href="#team" onClick={() => setPage('home')} className="hover:text-blue-600">Our Team</a>
        <a href="#contact" onClick={() => setPage('home')} className="hover:text-blue-600">Contact Us</a>
      </div>
      <button className="bg-blue-600 dark:bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md hover:bg-blue-700">Fix Appointment</button>
    </nav>
  );
}