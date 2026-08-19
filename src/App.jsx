import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductPreview from './components/ProductPreview';
import Flow from './components/Flow';
import Features from './components/Features';
import Demo from './components/Demo';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-blue-500/30">
      <Navbar />
      
      <main>
        <Hero />
        <ProductPreview />
        <Flow />
        <Features />
        <Demo />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
