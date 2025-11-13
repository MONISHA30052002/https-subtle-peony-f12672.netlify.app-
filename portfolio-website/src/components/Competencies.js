import React from 'react';

const Competencies = () => {
  const tools = [
    { category: 'Design Tools', items: ['Figma', 'Adobe XD'] },
    { category: 'Productivity', items: ['Microsoft Office Suite (Excel, Word, PowerPoint)'] },
    { category: 'Development', items: ['HTML'] },
    { category: 'Design Skills', items: ['Wireframing', 'Mock-Ups', 'User Flow Mapping', 'Prototyping', 'Accessibility Design'] },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Core Competencies
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Design & Prototyping</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              I excel at translating abstract concepts into interactive, tangible designs 
              with a strong focus on accessibility and performance optimization. My 
              prototyping process includes iterative testing and refinement to ensure the 
              final product meets both user needs and business objectives.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With a detail-oriented approach, I pay meticulous attention to typography, 
              spacing, and visual hierarchy—the subtle elements that distinguish good 
              design from great design.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Tools & Technologies</h3>
            <div className="space-y-4">
              {tools.map((tool, index) => (
                <div key={index}>
                  <h4 className="font-semibold text-blue-600 mb-2">{tool.category}:</h4>
                  <div className="flex flex-wrap gap-2">
                    {tool.items.map((item, idx) => (
                      <span
                        key={idx}
                        className="bg-gradient-to-r from-blue-100 to-purple-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Competencies;
