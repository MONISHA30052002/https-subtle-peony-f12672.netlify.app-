import React from 'react';

const Skills = () => {
  const skills = [
    {
      title: 'UI/UX Design & Research',
      description: 'Understanding user needs through comprehensive research, creating intuitive user flows, developing detailed wireframes, and continuously improving overall user experience based on data and feedback.',
    },
    {
      title: 'Wireframing & Mock-Ups',
      description: 'Developing detailed wireframes and high-fidelity mock-ups for both web and mobile platforms, ensuring visual consistency and functional clarity throughout the design process.',
    },
    {
      title: 'User Interface Design',
      description: 'Designing clean, interactive, and visually appealing user interface layouts that prioritize usability while maintaining strong aesthetic principles and brand consistency.',
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Design Expertise
        </h2>
        
        <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          My skill set spans the entire design process, from initial research and concept development 
          to final implementation and testing. I combine technical proficiency with creative thinking 
          to deliver impactful user experiences.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl font-bold mb-6 shadow-md">
                {index + 1}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{skill.title}</h3>
              <p className="text-gray-700 leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
