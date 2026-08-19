import React, { useState } from 'react';
import { Sparkles, ArrowRight, Server, Database, Layers, ArrowDown } from 'lucide-react';

export default function Demo() {
  const [input, setInput] = useState('Build a customer support RAG system with FastAPI and PostgreSQL.');
  const [status, setStatus] = useState('idle'); // idle, analyzing, designing, ready, generated

  const handleGenerate = () => {
    if (!input.trim() || status !== 'idle') return;
    
    setStatus('analyzing');
    
    setTimeout(() => {
      setStatus('designing');
      
      setTimeout(() => {
        setStatus('ready');
        
        setTimeout(() => {
          setStatus('generated');
        }, 800);
      }, 1500);
    }, 1500);
  };

  const handleReset = () => {
    setStatus('idle');
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" id="demo">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience the workflow.</h2>
          <p className="text-gray-400 text-lg">
            See how ForgeAI translates intent into technical architecture instantly.
          </p>
        </div>

        <div className="glass-card p-6 md:p-8 relative z-10 border border-gray-700/50 bg-[#0f1523]/80">
          {/* Input Area */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              What do you want to build?
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={status !== 'idle'}
                className="flex-1 bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all disabled:opacity-50"
                placeholder="Describe your system..."
              />
              <button 
                onClick={handleGenerate}
                disabled={status !== 'idle'}
                className="flex items-center justify-center gap-2 bg-white text-black hover:bg-gray-100 px-6 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed min-w-[220px]"
              >
                {status === 'idle' ? (
                  <>
                    Generate Architecture <ArrowRight size={18} />
                  </>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles size={18} className="animate-pulse text-blue-600" />
                    Generating...
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Visualization Area */}
          <div className="min-h-[300px] rounded-xl bg-[#0a0f1c] border border-gray-800 p-6 flex flex-col items-center justify-center relative overflow-hidden">
            
            {status === 'idle' && (
              <div className="text-gray-500 flex flex-col items-center text-center">
                <Layers size={48} className="mb-4 opacity-20" />
                <p>Awaiting requirements to generate architecture</p>
              </div>
            )}

            {status === 'analyzing' && (
              <div className="flex flex-col items-center text-blue-400 animate-pulse">
                <Sparkles size={32} className="mb-4" />
                <p className="font-medium">Analyzing requirements...</p>
              </div>
            )}

            {status === 'designing' && (
              <div className="flex flex-col items-center text-purple-400 animate-pulse">
                <Layers size={32} className="mb-4" />
                <p className="font-medium">Designing architecture...</p>
              </div>
            )}

            {status === 'ready' && (
              <div className="flex flex-col items-center text-green-400">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <p className="font-medium">Architecture ready ✓</p>
              </div>
            )}

            {status === 'generated' && (
              <div className="w-full flex flex-col items-center animate-in fade-in zoom-in duration-500">
                
                <div className="glass px-6 py-3 rounded-lg border border-blue-500/30 flex items-center gap-3">
                  <Server className="text-blue-400" size={20} />
                  <span className="font-medium">FastAPI</span>
                </div>
                
                <ArrowDown className="text-gray-600 my-2" size={20} />
                
                <div className="glass px-6 py-3 rounded-lg border border-purple-500/30 flex items-center gap-3">
                  <Sparkles className="text-purple-400" size={20} />
                  <span className="font-medium">RAG Pipeline</span>
                </div>

                <ArrowDown className="text-gray-600 my-2" size={20} />
                
                <div className="glass px-6 py-3 rounded-lg border border-yellow-500/30 flex items-center gap-3">
                  <Layers className="text-yellow-400" size={20} />
                  <span className="font-medium">FAISS</span>
                </div>

                <ArrowDown className="text-gray-600 my-2" size={20} />
                
                <div className="glass px-6 py-3 rounded-lg border border-green-500/30 flex items-center gap-3">
                  <Database className="text-green-400" size={20} />
                  <span className="font-medium">PostgreSQL</span>
                </div>

                <button 
                  onClick={handleReset}
                  className="mt-8 text-sm text-gray-500 hover:text-white transition-colors underline underline-offset-4"
                >
                  Reset Demo
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
