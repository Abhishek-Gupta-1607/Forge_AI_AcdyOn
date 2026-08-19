import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Describe',
    description: 'Tell ForgeAI what you want to build in plain English or technical specifications.'
  },
  {
    number: '02',
    title: 'Design',
    description: 'Turn requirements into an understandable technical architecture and database schema.'
  },
  {
    number: '03',
    title: 'Build',
    description: 'Follow a structured implementation and deployment plan to ship your product faster.'
  }
];

export default function Flow() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative" id="how-it-works">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">From idea to implementation.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A streamlined workflow designed to eliminate decision fatigue and get you to production.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent z-0" />

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-[#0a0f1c] border border-gray-800 flex items-center justify-center mb-6 shadow-xl relative group">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-full bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors duration-500" />
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">
                  {step.number}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
