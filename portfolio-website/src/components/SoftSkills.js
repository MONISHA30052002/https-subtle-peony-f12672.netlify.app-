import React from 'react';

const SoftSkills = () => {
  const softSkills = [
    {
      title: 'Communication',
      description: 'Articulating design decisions clearly to stakeholders, gathering feedback effectively, and presenting concepts in ways that resonate with diverse audiences.',
    },
    {
      title: 'Creativity',
      description: 'Thinking outside the box to solve design challenges, exploring innovative solutions, and bringing fresh perspectives to every project.',
    },
    {
      title: 'Problem Solving',
      description: 'Breaking down complex user experience challenges into manageable solutions through analytical thinking and user-centered approaches.',
    },
    {
      title: 'Collaboration',
      description: 'Working seamlessly with cross-functional teams, incorporating feedback constructively, and contributing to a positive team dynamic.',
    },
    {
      title: 'Detail-Oriented',
      description: 'Maintaining pixel-perfect precision, ensuring consistency across all design elements, and never compromising on quality in the pursuit of perfection.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Soft Skills That Drive Success
        </h2>
        
        <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          Technical skills create the foundation, but soft skills bring designs to life. I believe effective design 
          is as much about communication and collaboration as it is about pixels and prototypes.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {softSkills.map((skill, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-3">{skill.title}</h3>
              <p className="text-gray-700 leading-relaxed text-sm">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftSkills;
