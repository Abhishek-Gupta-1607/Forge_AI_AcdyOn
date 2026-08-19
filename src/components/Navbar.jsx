import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
    <path d="M9 18c-4.5 1.5-5-2.5-7-3" />
  </svg>
);

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const handleLogoClick = () => {
    const newCount = logoClicks + 1;
    setLogoClicks(newCount);
    if (newCount === 5) {
      setShowEasterEgg(true);
      setTimeout(() => setShowEasterEgg(false), 3000);
      setLogoClicks(0);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={handleLogoClick}>
            <span className="text-xl font-semibold tracking-tight text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-lg">F</span>
              ForgeAI
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#product" className="text-sm text-gray-300 hover:text-white transition-colors">Product</a>
              <a href="#how-it-works" className="text-sm text-gray-300 hover:text-white transition-colors">How It Works</a>
              <a href="#features" className="text-sm text-gray-300 hover:text-white transition-colors">Features</a>
            </div>
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
              <GithubIcon size={20} />
              <span className="sr-only">GitHub</span>
            </a>
            <button className="bg-white text-black hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Start Building
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-card mx-4 mb-4 mt-2 p-4 border-white/10">
          <div className="flex flex-col space-y-4">
            <a href="#product" onClick={() => setIsMobileMenuOpen(false)} className="text-sm text-gray-300 hover:text-white">Product</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-sm text-gray-300 hover:text-white">How It Works</a>
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-sm text-gray-300 hover:text-white">Features</a>
            <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
              <a href="https://github.com" className="text-gray-400 hover:text-white flex items-center gap-2 text-sm">
                <GithubIcon size={20} /> GitHub
              </a>
              <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium">
                Start Building
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Easter Egg Toast */}
      {showEasterEgg && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-medium shadow-xl border border-gray-700 animate-in fade-in slide-in-from-top-4">
          👀 You found the ForgeAI secret.
        </div>
      )}
    </nav>
  );
}
