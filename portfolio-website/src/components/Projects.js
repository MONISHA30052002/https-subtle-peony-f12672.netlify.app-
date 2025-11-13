import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Creating Frames — UI Design Components',
      date: 'August 2025',
      description: 'Developed consistent web and mobile design frameworks demonstrating hierarchy and accessibility principles. This project focused on creating reusable component libraries that improve design flow and interaction based on research insights and visual balance principles.',
      outcomes: 'Established scalable design systems, improved workflow efficiency, and ensured cross-platform consistency.',
    },
    {
      title: 'Laundry App — UI/UX Case Study',
      date: 'August 2025',
      description: 'A comprehensive case study documenting the design journey of a modern laundry and ironing service app. The focus was on creating a clean, intuitive interface that helps users schedule pickups, choose services, and track orders with ease—delivering a smooth, time-saving digital experience.',
      outcomes: 'Increased user engagement through streamlined workflows and intuitive navigation patterns.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Additional Projects & Case Studies
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900 flex-grow">{project.title}</h3>
              </div>
              
              <p className="text-blue-600 font-semibold mb-4">{project.date}</p>
              
              <p className="text-gray-700 leading-relaxed mb-4">{project.description}</p>
              
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm font-semibold text-gray-600 mb-2">Key Outcomes:</p>
                <p className="text-gray-700 text-sm">{project.outcomes}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
