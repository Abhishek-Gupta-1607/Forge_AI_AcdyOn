import React from 'react';
import { Network, Sparkles, ServerCog, Code2 } from 'lucide-react';

const features = [
  {
    icon: Network,
    title: 'Architecture-first',
    description: 'Design robust systems and data models before writing thousands of lines of unmaintainable code.'
  },
  {
    icon: Sparkles,
    title: 'AI-assisted',
    description: 'Use AI to accelerate complex engineering decisions without hiding the underlying reasoning.'
  },
  {
    icon: ServerCog,
    title: 'Production-minded',
    description: 'Think about APIs, load balancing, testing, and deployment from the very beginning.'
  },
  {
    icon: Code2,
    title: 'Developer-focused',
    description: 'Keep technical workflows understandable, actionable, and integrated with your tools.'
  }
];

export default function Features() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0f1c]" id="features">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Built for engineering scale.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Everything you need to plan and execute complex software projects with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-card p-8 group hover:border-gray-600 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gray-800/80 border border-gray-700 flex items-center justify-center mb-6 group-hover:bg-blue-500/10 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-all">
                <feature.icon size={24} className="text-gray-300 group-hover:text-blue-400 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
