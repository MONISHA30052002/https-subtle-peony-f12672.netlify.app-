import React from 'react';

const FeaturedProject = () => {
  const phases = [
    {
      number: '01',
      title: 'Research & Discovery',
      description: 'Conducted user research to identify pain points in traditional laundry services and understand user expectations for digital solutions.',
    },
    {
      number: '02',
      title: 'Wireframing & Structure',
      description: 'Created detailed wireframes and user flows to define the structure and behavior of each screen, ensuring logical navigation and clear information architecture.',
    },
    {
      number: '03',
      title: 'High-Fidelity Design',
      description: 'Developed interactive mock-ups with a focus on visual clarity, maintaining pixel-perfect accuracy and detail-oriented consistency in every component.',
    },
    {
      number: '04',
      title: 'Testing & Iteration',
      description: 'Conducted usability testing sessions and applied user feedback to enhance the overall user experience, refining interactions and visual elements.',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
          Featured Project: Laundry & Ironing Services App
        </h2>
        
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold mb-4">Design Challenge</h3>
          <p className="text-lg leading-relaxed mb-6">
            Modern urban professionals struggle to manage laundry tasks efficiently. The 
            challenge was to create a mobile application that simplifies the entire laundry 
            service experience—from scheduling pickups to tracking order status—while 
            maintaining a clean, intuitive interface.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-sm opacity-80 mb-1">Project Timeline</p>
              <p className="text-xl font-bold">August 2025</p>
            </div>
            <div>
              <p className="text-sm opacity-80 mb-1">Role</p>
              <p className="text-xl font-bold">UI/UX Designer</p>
            </div>
            <div>
              <p className="text-sm opacity-80 mb-1">Tools</p>
              <p className="text-xl font-bold">Figma</p>
            </div>
          </div>
        </div>
        
        <h3 className="text-3xl font-bold text-center mb-12">Design Process & Solutions</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {phases.map((phase) => (
            <div
              key={phase.number}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
            >
              <div className="text-5xl font-bold opacity-50 mb-4">{phase.number}</div>
              <h4 className="text-xl font-bold mb-3">{phase.title}</h4>
              <p className="leading-relaxed opacity-90">{phase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;
