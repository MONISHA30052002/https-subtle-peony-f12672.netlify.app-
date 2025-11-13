import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a UI/UX designer with a strong foundation in Electronics and Communication 
              Engineering from G.B. Pant Government Engineering College, GGSIPU. My technical 
              background gives me a unique perspective on digital design, allowing me to bridge the gap 
              between user needs and technical feasibility.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              With expertise in user research, wireframing, and prototyping, I focus on creating interfaces 
              that are not only visually appealing but also highly functional and accessible. I believe great 
              design is invisible—it just works. My approach combines analytical thinking with creative 
              problem-solving to deliver experiences that users love.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Based in Haryana, India, I'm eager to contribute to innovative teams that value user-centered 
              design and continuous improvement.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1">Email</p>
                <a 
                  href="mailto:monisha30052002@gmail.com"
                  className="text-blue-600 hover:text-blue-700 transition-colors break-all"
                >
                  monisha30052002@gmail.com
                </a>
              </div>
              
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1">Location</p>
                <p className="text-gray-700">Haryana, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
