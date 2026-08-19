import React from 'react';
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

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-[#030712] pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
        
        <div>
          <div className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center font-bold text-sm">F</span>
            ForgeAI
          </div>
          <p className="text-gray-400 text-sm">
            AI-assisted engineering for ambitious builders.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#product" className="text-sm text-gray-400 hover:text-white transition-colors">Product</a>
          <a href="#how-it-works" className="text-sm text-gray-400 hover:text-white transition-colors">How It Works</a>
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
          <a href="https://github.com" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
            <GithubIcon size={16} /> GitHub
          </a>
        </div>
        
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2026 ForgeAI</p>
        <p>A fictional project for the AcdyOn Technologies Frontend Challenge.</p>
      </div>
    </footer>
  );
}
