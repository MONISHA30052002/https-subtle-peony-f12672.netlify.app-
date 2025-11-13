import React from 'react';

const Certification = () => {
  return (
    <section id="certification" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Professional Certification
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
              <h3 className="text-3xl font-bold mb-2">UI/UX Designing Certification</h3>
              <p className="text-lg opacity-90">TRYST, IIT Delhi</p>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-1">Issuing Organization</p>
                  <p className="text-lg text-gray-900">TRYST, IIT Delhi</p>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-1">Certification Provider</p>
                  <p className="text-lg text-gray-900">Course Central</p>
                </div>
                
                <div className="md:col-span-2">
                  <p className="text-sm font-semibold text-gray-600 mb-1">Credential ID</p>
                  <p className="text-lg text-blue-600 font-mono">#2980699b2259c34c</p>
                </div>
              </div>
              
              <div className="border-t pt-6">
                <p className="text-gray-700 leading-relaxed mb-4">
                  This comprehensive certification program covered fundamental and advanced UI/UX design 
                  principles, including user research methodologies, information architecture, interaction 
                  design, visual design principles, and usability testing practices. The coursework emphasized 
                  hands-on project experience and real-world application of design thinking frameworks.
                </p>
                
                <p className="text-gray-700 leading-relaxed">
                  Completed with distinction from one of India's premier technical institutions, this 
                  certification validates my commitment to professional development and mastery of 
                  industry-standard design practices.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 text-center">
                <p className="text-gray-700 font-semibold">Course Completion Certificate</p>
                <p className="text-sm text-gray-600 mt-2">My course completion certificate for UI UX Designing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certification;
