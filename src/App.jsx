import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import FAQs from './components/FAQs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Treatments from './pages/Treatments';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Home from './pages/Home';

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="min-h-screen bg-white">
      <Navbar setPage={setPage} />
      
      {page === 'home' ? (
        <>
          
          <Hero />
          <div className="bg-blue-600 py-4 text-white text-center italic">"You are always in safe hands."</div>
          <About />
          <Team />
          <FAQs />
          <Home />
          <Contact />
           
        </>
      ) : page === 'treatments' ? (
        <Treatments />
      ) : (
        <PrivacyPolicy />
      )}

      <Footer setPage={setPage} />
    </div>
  );
}