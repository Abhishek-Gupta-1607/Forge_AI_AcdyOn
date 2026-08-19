import React from 'react';
import { motion } from 'framer-motion';
import { Layout, FileText, Share2, Code2, Rocket, CheckCircle2, Server, Database, Brain } from 'lucide-react';

export default function ProductPreview() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pb-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card rounded-2xl md:rounded-[2rem] overflow-hidden border border-gray-700/50 shadow-2xl bg-[#0a0f1c]"
        >
          {/* Dashboard Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-800 bg-gray-900/40">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5 mr-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="text-sm font-medium text-gray-300">ForgeAI Workspace</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-green-400 bg-green-400/10 px-2 sm:px-3 py-1 rounded-full border border-green-400/20">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="hidden sm:inline">System Ready</span>
              <span className="sm:hidden">Ready</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row h-auto md:h-[500px]">
            {/* Sidebar */}
            <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-800 bg-gray-900/20 p-4 hidden sm:flex sm:flex-row md:flex-col gap-2 overflow-x-auto">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 hidden md:block px-3">
                Workspace
              </div>
              {[
                { icon: Layout, label: 'Overview' },
                { icon: Share2, label: 'Architecture', active: true },
                { icon: FileText, label: 'Requirements' },
                { icon: Code2, label: 'Implementation' },
                { icon: Rocket, label: 'Deploy' },
              ].map((item, i) => (
                <button
                  key={i}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    item.active 
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <item.icon size={16} className={item.active ? 'text-blue-400' : 'text-gray-500'} />
                  {item.label}
                </button>
              ))}
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-4 sm:p-6 lg:p-8 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed" style={{ backgroundSize: '40px 40px', backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
              <div className="mb-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">Build a RAG application</h2>
                <p className="text-sm text-gray-400">Generated architecture based on your requirements.</p>
              </div>

              {/* Architecture Diagram Visualization */}
              <div className="flex flex-col items-center justify-center max-w-lg mx-auto py-8">
                
                {/* Node 1 */}
                <div className="w-full sm:w-64 glass p-4 rounded-xl flex items-center gap-4 border border-blue-500/30 bg-blue-500/5 relative">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Server size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">FastAPI</div>
                    <div className="text-xs text-gray-400">API Gateway</div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="h-8 w-px bg-gradient-to-b from-blue-500/50 to-purple-500/50 my-1 relative">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rotate-45 border-r border-b border-purple-500/50"></div>
                </div>

                {/* Node 2 */}
                <div className="w-full sm:w-64 glass p-4 rounded-xl flex items-center gap-4 border border-purple-500/30 bg-purple-500/5 relative">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                    <Brain size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">FAISS / LangChain</div>
                    <div className="text-xs text-gray-400">Vector Store & Retrieval</div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="h-8 w-px bg-gradient-to-b from-purple-500/50 to-green-500/50 my-1 relative">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rotate-45 border-r border-b border-green-500/50"></div>
                </div>

                {/* Node 3 */}
                <div className="w-full sm:w-64 glass p-4 rounded-xl flex items-center gap-4 border border-green-500/30 bg-green-500/5 relative">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
                    <Database size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">PostgreSQL</div>
                    <div className="text-xs text-gray-400">Relational Database</div>
                  </div>
                </div>

              </div>

              {/* Status */}
              <div className="mt-8 flex justify-center md:justify-start">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg backdrop-blur-md">
                  <CheckCircle2 size={16} className="text-green-400" />
                  <span className="text-sm text-gray-300">Architecture ready</span>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
